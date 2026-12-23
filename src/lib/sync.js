import { api, isOffline } from "./api.js";
import { db, kvGet, kvSet } from "./db.js";
import { createStore } from "./store.js";

export const GUEST = "guest";
/** { pending, failed, syncing } for the current person. */
export const syncState = createStore({ pending: 0, failed: 0, syncing: false });
/** Increases after local progress or a sync changes something. */
export const progressVersion = createStore(0);

let current = { uid: GUEST, canSync: false };
export async function setSyncUser(uid, canSync) {
  current = { uid: uid ?? GUEST, canSync };
  await refresh();
  progressVersion.set((n) => n + 1);
}
const newId = () =>
  crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");

async function refresh() {
  const items = await (await db()).getAllFromIndex("outbox", "uid", current.uid);
  syncState.set((s) => ({ ...s, pending: items.filter((i) => !i.error).length, failed: items.filter((i) => i.error).length }));
}

export async function enqueue(type, payload) {
  if (!current.canSync) return null;
  const d = await db();
  const item = { clientId: newId(), uid: current.uid, type, payload, at: new Date().toISOString() };
  const tx = d.transaction("outbox", "readwrite");
  if (type === "progress" || type === "saved") {
    // Only the latest state of a lesson matters. An older "completed" is kept: its date counts.
    for (const old of await tx.store.index("uid").getAll(current.uid)) {
      const same = old.type === type && old.payload.lessonId === payload.lessonId;
      if (same && !(type === "progress" && old.payload.percent >= 100)) tx.store.delete(old.clientId);
    }
  }
  tx.store.put(item);
  await tx.done;
  await refresh();
  flush();
  return item.clientId;
}

let running = null;
let again = false; // asked for while a sync was already running, so look once more
/** Sends everything that is waiting. Safe to call at any time, from any tab. */
export function flush() {
  again = true;
  running ??= (async () => {
    try {
      while (again) {
        again = false;
        await (navigator.locks ? navigator.locks.request("gs-sync", send) : send());
      }
    } finally { running = null; }
  })();
  return running;
}
async function send() {
  const { uid, canSync } = current;
  if (!canSync || navigator.onLine === false) return;
  const d = await db();
  let sent = false;
  syncState.set((s) => ({ ...s, syncing: true }));
  try {
    const tried = new Set();
    for (;;) {
      const batch = (await d.getAllFromIndex("outbox", "uid", uid))
        .filter((i) => !i.error && !tried.has(i.clientId)).sort((a, b) => a.at.localeCompare(b.at)).slice(0, 50);
      if (!batch.length || current.uid !== uid) break;
      batch.forEach((i) => tried.add(i.clientId));
      const { data } = await api("/api/sync", {
        method: "POST", body: { items: batch.map(({ clientId, type, payload, at }) => ({ clientId, type, payload, at })) },
      });
      for (const result of data) {
        if (result.ok) await d.delete("outbox", result.clientId);
        else if (!result.retry) {
          const item = batch.find((i) => i.clientId === result.clientId);
          // A question is the student's own writing, so it is kept and shown. Other rejects are dropped.
          if (item?.type === "question") await d.put("outbox", { ...item, error: result.message });
          else await d.delete("outbox", result.clientId);
        }
      }
      sent = true;
    }
  } catch (error) {
    if (!isOffline(error)) console.warn("Sync postponed:", error.message);
  } finally {
    syncState.set((s) => ({ ...s, syncing: false }));
    await refresh();
    if (sent) progressVersion.set((n) => n + 1);
  }
}

export const pendingItems = async (type) =>
  (await (await db()).getAllFromIndex("outbox", "uid", current.uid)).filter((i) => i.type === type);
export async function discardItem(clientId) {
  await (await db()).delete("outbox", clientId);
  await refresh();
  progressVersion.set((n) => n + 1);
}

/** Progress only moves forward, so finishing a lesson is never undone. */
export async function recordProgress(lessonId, percent, position = 0) {
  const d = await db();
  const { uid } = current;
  const old = await d.get("progress", [uid, lessonId]);
  const best = Math.max(old?.percent ?? 0, Math.round(percent));
  if (old && best === old.percent && Math.abs((old.position ?? 0) - position) < 1) return;
  const now = new Date().toISOString();
  await d.put("progress", {
    uid, lessonId, percent: best, position, lastStudiedAt: now,
    completedAt: old?.completedAt ?? (best >= 100 ? now : null),
  });
  progressVersion.set((n) => n + 1);
  await enqueue("progress", { lessonId, percent: best, position });
}
export const localProgress = async () => (await db()).getAllFromIndex("progress", "uid", current.uid);

/** Brings in progress made on another device. */
export async function pullProgress() {
  if (!current.canSync) return;
  const { uid } = current;
  const { data } = await api("/api/progress");
  const d = await db();
  const tx = d.transaction("progress", "readwrite");
  for (const remote of data.progress) {
    const local = await tx.store.get([uid, remote.lessonId]);
    const newer = !local || remote.lastStudiedAt > local.lastStudiedAt;
    tx.store.put({
      uid, lessonId: remote.lessonId,
      percent: Math.max(remote.percent, local?.percent ?? 0),
      position: newer ? remote.position : local.position,
      lastStudiedAt: newer ? remote.lastStudiedAt : local.lastStudiedAt,
      completedAt: local?.completedAt ?? remote.completedAt ?? null,
    });
  }
  await tx.done;
  if (!(await pendingItems("saved")).length) await kvSet(`${uid}:saved`, data.saved);
  progressVersion.set((n) => n + 1);
}

export const savedLessonIds = async () => (await kvGet(`${current.uid}:saved`)) ?? [];
export async function toggleSaved(lessonId) {
  const ids = await savedLessonIds();
  const saved = !ids.includes(lessonId);
  await kvSet(`${current.uid}:saved`, saved ? [...ids, lessonId] : ids.filter((id) => id !== lessonId));
  progressVersion.set((n) => n + 1);
  await enqueue("saved", { lessonId, saved });
  return saved;
}

export async function saveAttempt(quiz, answers) {
  const correct = quiz.questions.filter((q) => answers[q._id] === q.correctIndex).length;
  const { uid } = current;
  const history = (await kvGet(`${uid}:attempts:${quiz._id}`)) ?? [];
  const attempt = { correct, total: quiz.questions.length, at: new Date().toISOString() };
  await kvSet(`${uid}:attempts:${quiz._id}`, [attempt, ...history].slice(0, 20));
  await enqueue("attempt", {
    quizId: quiz._id, quizVersion: quiz.version,
    answers: quiz.questions.map((q) => ({ questionId: q._id, selected: answers[q._id] ?? -1 })),
  });
  return { ...attempt, previous: history };
}
