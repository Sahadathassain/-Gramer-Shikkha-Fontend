import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { api, isOffline } from "./api.js";
import { useAuth } from "./auth.jsx";
import { kvGet, kvSet } from "./db.js";
import { libraryVersion, storedLessons } from "./downloads.js";
import { useStore } from "./store.js";
import { localProgress, progressVersion, savedLessonIds } from "./sync.js";

/**
 * Loads from the API and keeps the last answer on the device, so the page still
 * opens offline. personal: true stores it under the current user only.
 */
export function useApi(path, { enabled = true, personal = false, cache = true, ...options } = {}) {
  const { user } = useAuth();
  const key = `${personal ? user?.uid : "public"}:api:${path}`;
  return useQuery({
    queryKey: [path, personal ? user?.uid : null],
    enabled: enabled && Boolean(path) && (!personal || Boolean(user)),
    queryFn: async ({ signal }) => {
      try {
        const data = await api(path, { signal });
        if (cache) await kvSet(key, data);
        return data;
      } catch (error) {
        const stored = cache && isOffline(error) ? await kvGet(key) : null;
        if (stored) return { ...stored, fromDevice: true };
        throw error;
      }
    },
    ...options,
  });
}

/** action(variables), then refreshes every list whose path starts with one of `refresh`. */
export function useAction(action, { refresh = [], onSuccess } = {}) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: action,
    onSuccess: async (...args) => {
      await client.invalidateQueries({ predicate: ({ queryKey }) => refresh.some((p) => String(queryKey[0]).startsWith(p)) });
      await onSuccess?.(...args);
    },
  });
}

const local = { networkMode: "always", staleTime: 0, gcTime: 0, placeholderData: (previous) => previous };
export function useStoredLessons() {
  const version = useStore(libraryVersion);
  return useQuery({ queryKey: ["stored", version], queryFn: storedLessons, ...local });
}
/** Map of lessonId -> progress for the person using the device. */
export function useProgress() {
  const version = useStore(progressVersion);
  const { data } = useQuery({
    queryKey: ["progress", version],
    queryFn: async () => new Map((await localProgress()).map((p) => [p.lessonId, p])),
    ...local,
  });
  return data ?? new Map();
}
export function useSavedIds() {
  const version = useStore(progressVersion);
  return useQuery({ queryKey: ["saved", version], queryFn: savedLessonIds, ...local }).data ?? [];
}
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · গ্রামের শিক্ষা` : "গ্রামের শিক্ষা";
  }, [title]);
}
