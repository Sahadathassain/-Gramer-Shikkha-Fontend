import { createHash } from "node:crypto";
import { beforeEach, expect, test, vi } from "vitest";

vi.mock("../src/lib/pdfEngine.js", () => ({ cachePdfEngine: async () => {} }));
const { db } = await import("../src/lib/db.js");
const dl = await import("../src/lib/downloads.js");
const sync = await import("../src/lib/sync.js");

const make = (id, size, fill = 1) => {
  const data = Buffer.alloc(size, fill);
  return { id, data, meta: { fileId: id, kind: "pdf", mime: "application/pdf", bytes: size, sha256: createHash("sha256").update(data).digest("hex") } };
};
let server;
const reply = (body, status = 200) => new Response(body, { status });
beforeEach(async () => {
  vi.stubGlobal("navigator", { onLine: true });
  const d = await db();
  for (const store of d.objectStoreNames) await d.clear(store);
  dl.downloads.set({});
  server = { files: {}, manifest: null, ranges: [], failAfter: Infinity, corrupt: false, ignoreRange: false, sync: [], syncReply: (i) => ({ clientId: i.clientId, ok: true }), down: false };
  vi.stubGlobal("fetch", async (url, { headers, body } = {}) => {
    if (server.down) throw new TypeError("network");
    const path = new URL(url).pathname;
    if (path.endsWith("/manifest")) return reply(JSON.stringify({ data: server.manifest }));
    if (path === "/api/sync") {
      const { items } = JSON.parse(body);
      server.sync.push(...items);
      return reply(JSON.stringify({ data: items.map(server.syncReply) }));
    }
    if (server.ranges.length >= server.failAfter) throw new TypeError("network");
    server.ranges.push(headers.Range);
    const [, a, b] = /bytes=(\d+)-(\d+)/.exec(headers.Range);
    const file = server.files[path.split("/").pop()];
    if (server.ignoreRange) return reply(file.data);
    const part = Buffer.from(file.data.subarray(+a, +b + 1));
    if (server.corrupt) part[0] ^= 1;
    return reply(part, 206);
  });
});
const publish = (version, ...files) => {
  for (const f of files) server.files[f.id] = f;
  server.manifest = { lessonId: "L", version, totalBytes: files.reduce((n, f) => n + f.meta.bytes, 0), files: files.map((f) => f.meta), lesson: { title: "x" }, quiz: null };
};
const SIZE = dl.CHUNK * 3 + 100;

test("downloads in parts and restores the exact file", async () => {
  const f = make("f1", SIZE, 7);
  publish(1, f);
  await dl.downloadLesson("L");
  expect(server.ranges.length).toBe(4);
  const blob = await dl.storedFile(f.meta);
  expect(Buffer.from(await blob.arrayBuffer()).equals(f.data)).toBe(true);
});

test("an interrupted download continues where it stopped", async () => {
  publish(1, make("f1", SIZE));
  server.failAfter = 2;
  await expect(dl.downloadLesson("L")).rejects.toMatchObject({ status: 0 });
  expect(await dl.storedLesson("L")).toBeUndefined();
  server.failAfter = Infinity;
  const before = server.ranges.length;
  await dl.downloadLesson("L");
  expect(server.ranges.length - before).toBe(2);
  expect(await dl.storedLesson("L")).toBeTruthy();
}, 15000);

test("a damaged file is refused and its parts deleted", async () => {
  publish(1, make("f1", SIZE));
  server.corrupt = true;
  await expect(dl.downloadLesson("L")).rejects.toMatchObject({ code: "damaged" });
  expect(await dl.storedLesson("L")).toBeUndefined();
  expect(await (await db()).count("chunks")).toBe(0);
});

test("a failed update keeps the old copy; a finished one removes old files", async () => {
  const old = make("old", 1000, 1);
  publish(1, old);
  await dl.downloadLesson("L");
  publish(2, make("new", SIZE, 2));
  server.failAfter = server.ranges.length + 1;
  await expect(dl.downloadLesson("L")).rejects.toBeTruthy();
  expect((await dl.storedLesson("L")).version).toBe(1);
  expect(await dl.storedFile(old.meta)).toBeTruthy();
  server.failAfter = Infinity;
  await dl.downloadLesson("L");
  expect((await dl.storedLesson("L")).version).toBe(2);
  expect(await dl.storedFile(old.meta)).toBeNull();
}, 15000);

test("works when a proxy ignores range requests", async () => {
  const f = make("f1", SIZE, 9);
  publish(1, f);
  server.ignoreRange = true;
  await dl.downloadLesson("L");
  expect((await dl.storedFile(f.meta)).size).toBe(SIZE);
});

test("refuses to start without enough space", async () => {
  publish(1, make("f1", SIZE));
  vi.stubGlobal("navigator", { onLine: true, storage: { estimate: async () => ({ quota: 1000, usage: 900 }) } });
  await expect(dl.downloadLesson("L")).rejects.toMatchObject({ code: "space" });
});

test("offline work waits, is sent once, and never lowers progress", async () => {
  await sync.setSyncUser("u1", true);
  server.down = true;
  await sync.recordProgress("L", 60, 5);
  await sync.recordProgress("L", 30, 2);
  await sync.recordProgress("L", 80, 6);
  await sync.flush();
  expect(sync.syncState.get().pending).toBe(1);
  server.down = false;
  await sync.flush();
  expect(server.sync.map((i) => i.payload.percent)).toEqual([80]);
  await sync.flush();
  expect(server.sync.length).toBe(1);
  expect(sync.syncState.get().pending).toBe(0);
});

test("a rejected question is kept for the student; one person's work is never sent as another's", async () => {
  await sync.setSyncUser("u1", true);
  server.down = true;
  await sync.enqueue("question", { question: "?" });
  await sync.flush();
  await sync.setSyncUser("u2", true);
  server.down = false;
  await sync.flush();
  expect(server.sync.length).toBe(0);
  await sync.setSyncUser("u1", true);
  server.syncReply = (i) => ({ clientId: i.clientId, ok: false, retry: false, message: "bad" });
  await sync.flush();
  expect(sync.syncState.get()).toMatchObject({ pending: 0, failed: 1 });
  expect((await sync.pendingItems("question"))[0].error).toBe("bad");
});

test("guests keep progress on the device and send nothing", async () => {
  await sync.setSyncUser(null, false);
  await sync.recordProgress("L", 100);
  await sync.flush();
  expect((await sync.localProgress())[0].percent).toBe(100);
  expect(server.sync.length).toBe(0);
});
