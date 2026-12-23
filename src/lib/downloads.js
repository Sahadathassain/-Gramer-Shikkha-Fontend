import { api, ApiError, isOffline, request } from "./api.js";
import { db } from "./db.js";
import { cachePdfEngine } from "./pdfEngine.js";
import { createStore } from "./store.js";

export const CHUNK = 256 * 1024;
const RETRIES = 3;

/** lessonId -> { state: "queued" | "active" | "paused" | "error", received, total, error, auto } */
export const downloads = createStore({});
/** Increases whenever the set of stored lessons changes. */
export const libraryVersion = createStore(0);

const report = (id, change) =>
  downloads.set((all) => ({ ...all, [id]: { received: 0, total: 0, ...all[id], ...change } }));
const clear = (id) => downloads.set(({ [id]: _, ...rest }) => rest);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const range = (fileId) => IDBKeyRange.bound([fileId], [fileId, []]);

class DownloadError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

async function fetchChunk(file, index, signal) {
  const start = index * CHUNK;
  const end = Math.min(start + CHUNK, file.bytes) - 1;
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await request(`/api/files/${file.fileId}`, { headers: { Range: `bytes=${start}-${end}` }, signal });
      let data;
      try {
        data = await response.arrayBuffer();
      } catch (error) {
        if (error.name === "AbortError") throw error;
        throw new ApiError(0, "offline"); // the connection dropped part-way through
      }
      // A proxy may ignore Range and send the whole file.
      if (response.status === 200) data = data.slice(start, end + 1);
      if (data.byteLength !== end - start + 1) throw new ApiError(0, "offline");
      return data;
    } catch (error) {
      const temporary = isOffline(error) || error.status >= 500 || error.status === 429;
      if (!temporary || attempt >= RETRIES) throw error;
      await wait(400 * 2 ** attempt);
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
    }
  }
}

async function verify(file) {
  const chunks = await (await db()).getAll("chunks", range(file.fileId));
  const blob = new Blob(chunks);
  if (blob.size !== file.bytes) return false;
  const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("") === file.sha256;
}

/** Deletes file parts that no stored or in-progress lesson refers to. */
async function removeUnusedChunks() {
  const d = await db();
  const used = new Set([...(await d.getAll("lessons")), ...(await d.getAll("staging"))].flatMap((l) => l.files.map((f) => f.fileId)));
  const stored = new Set((await d.getAllKeys("chunks")).map(([fileId]) => fileId));
  for (const fileId of stored) if (!used.has(fileId)) await d.delete("chunks", range(fileId));
}

export async function downloadLesson(lessonId, signal) {
  const d = await db();
  const { data: manifest } = await api(`/api/lessons/${lessonId}/manifest`, { signal });
  await d.put("staging", manifest);

  let received = 0;
  const have = new Map();
  for (const file of manifest.files) {
    const keys = await d.getAllKeys("chunks", range(file.fileId));
    have.set(file.fileId, new Set(keys.map(([, index]) => index)));
    received += keys.reduce((sum, [, index]) => sum + Math.min(CHUNK, file.bytes - index * CHUNK), 0);
  }
  report(lessonId, { received, total: manifest.totalBytes });

  const { quota, usage } = (await navigator.storage?.estimate?.()) ?? {};
  if (quota && quota - usage < (manifest.totalBytes - received) * 1.1) throw new DownloadError("space");

  for (const file of manifest.files) {
    for (let index = 0; index * CHUNK < file.bytes; index++) {
      if (have.get(file.fileId).has(index)) continue;
      const data = await fetchChunk(file, index, signal);
      await d.put("chunks", data, [file.fileId, index]);
      received += data.byteLength;
      report(lessonId, { received });
    }
    if (!(await verify(file))) {
      await d.delete("chunks", range(file.fileId));
      throw new DownloadError("damaged");
    }
  }
  if (manifest.files.some((f) => f.kind === "pdf")) {
    await cachePdfEngine().catch(() => { throw new ApiError(0, "offline"); });
  }
  // The verified copy replaces the old one in a single step.
  const tx = d.transaction(["lessons", "staging"], "readwrite");
  tx.objectStore("lessons").put({ ...manifest, savedAt: Date.now() });
  tx.objectStore("staging").delete(lessonId);
  await tx.done;
  await removeUnusedChunks();
}

const queue = [];
const controllers = new Map();
let working = false;

async function work() {
  if (working) return;
  working = true;
  // One at a time: parallel downloads only compete on a slow connection.
  while (queue.length) {
    const id = queue.shift();
    const controller = new AbortController();
    controllers.set(id, controller);
    report(id, { state: "active", error: null });
    try {
      await downloadLesson(id, controller.signal);
      clear(id);
      libraryVersion.set((n) => n + 1);
    } catch (error) {
      if (error.name === "AbortError") { if (!controller.discard) report(id, { state: "paused", auto: false }); }
      else if (isOffline(error)) report(id, { state: "paused", auto: true });
      else {
        const full = error.name === "QuotaExceededError";
        report(id, { state: "error", error: full ? "space" : error.code || (error.status === 404 ? "gone" : "failed") });
      }
    } finally {
      controllers.delete(id);
    }
  }
  working = false;
}

export function startDownload(id) {
  if (controllers.has(id) || queue.includes(id)) return;
  navigator.storage?.persist?.().catch(() => {}); // ask the browser not to evict lessons
  report(id, { state: "queued", error: null });
  queue.push(id);
  work();
}
export function pauseDownload(id) {
  const position = queue.indexOf(id);
  if (position >= 0) {
    queue.splice(position, 1);
    report(id, { state: "paused", auto: false });
  }
  controllers.get(id)?.abort();
}
export async function removeLesson(id) {
  const controller = controllers.get(id);
  if (controller) controller.discard = true;
  pauseDownload(id);
  const d = await db();
  await d.delete("lessons", id);
  await d.delete("staging", id);
  await removeUnusedChunks();
  clear(id);
  libraryVersion.set((n) => n + 1);
}

/** Shows downloads left unfinished when the app was last closed. */
export async function restoreDownloads() {
  const d = await db();
  for (const item of await d.getAll("staging")) {
    if (downloads.get()[item.lessonId]) continue;
    let received = 0;
    for (const f of item.files) {
      for (const [, i] of await d.getAllKeys("chunks", range(f.fileId))) received += Math.min(CHUNK, f.bytes - i * CHUNK);
    }
    report(item.lessonId, { state: "paused", auto: true, received, total: item.totalBytes, title: item.lesson.title });
  }
  if (navigator.onLine !== false) resumeDownloads();
  const stored = await d.getAll("lessons");
  if (stored.some((l) => l.files.some((f) => f.kind === "pdf"))) cachePdfEngine().catch(() => {});
}
export function resumeDownloads() {
  for (const [id, item] of Object.entries(downloads.get())) if (item.state === "paused" && item.auto) startDownload(id);
}

export const storedLessons = async () => (await (await db()).getAll("lessons")).sort((a, b) => b.savedAt - a.savedAt);
export const storedLesson = async (id) => (await db()).get("lessons", id);
export async function storedFile(file) {
  const chunks = await (await db()).getAll("chunks", range(file.fileId));
  const blob = new Blob(chunks, { type: file.mime });
  return blob.size === file.bytes ? blob : null;
}
