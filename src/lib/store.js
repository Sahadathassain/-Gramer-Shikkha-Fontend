import { useSyncExternalStore } from "react";

/** A tiny observable value for state that lives outside React. */
export function createStore(value) {
  const listeners = new Set();
  return {
    get: () => value,
    set(next) {
      value = typeof next === "function" ? next(value) : next;
      listeners.forEach((fn) => fn());
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
export const useStore = (store) => useSyncExternalStore(store.subscribe, store.get);

export const online = createStore(typeof navigator === "undefined" ? true : navigator.onLine !== false);
if (typeof window !== "undefined") {
  window.addEventListener("online", () => online.set(true));
  window.addEventListener("offline", () => online.set(false));
}
