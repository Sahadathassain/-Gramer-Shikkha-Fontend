import { openDB } from "idb";

/**
 * lessons   lessons that are complete and verified
 * staging   downloads in progress; an existing copy stays usable meanwhile
 * chunks    file parts, keyed by [fileId, index]. A file id never changes content
 * progress  keyed by [uid, lessonId]
 * outbox    actions waiting to be sent
 * kv        small cached values
 */
let promise;
export const db = () =>
  (promise ??= openDB("gramer-shikkha", 1, {
    upgrade(d) {
      d.createObjectStore("lessons", { keyPath: "lessonId" });
      d.createObjectStore("staging", { keyPath: "lessonId" });
      d.createObjectStore("chunks");
      d.createObjectStore("progress", { keyPath: ["uid", "lessonId"] }).createIndex("uid", "uid");
      d.createObjectStore("outbox", { keyPath: "clientId" }).createIndex("uid", "uid");
      d.createObjectStore("kv");
    },
    terminated() { promise = undefined; },
  }));

export const kvGet = async (key) => (await db()).get("kv", key);
export const kvSet = async (key, value) => (await db()).put("kv", value, key);
export const kvDelete = async (key) => (await db()).delete("kv", key);

/** Removes one person's cached data from a shared phone. Unsent work is kept for their next login. */
export async function forgetUser(uid) {
  const d = await db();
  for (const key of await d.getAllKeys("kv")) if (String(key).startsWith(`${uid}:`)) await d.delete("kv", key);
}
