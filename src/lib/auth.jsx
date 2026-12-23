import { useQueryClient } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api, setTokenSource } from "./api.js";
import { forgetUser, kvGet, kvSet } from "./db.js";
import { flush, pullProgress, setSyncUser } from "./sync.js";
import { online } from "./store.js";

export const USES_DEV_LOGIN = import.meta.env.MODE === "e2e" || (import.meta.env.DEV && import.meta.env.VITE_DEV_LOGIN === "true");
const provider = USES_DEV_LOGIN ? import("./devLogin.js") : import("./firebase.js");
const getProvider = async () => (await provider).default;
setTokenSource(async () => (await getProvider()).token());

const Context = createContext(null);
export const useAuth = () => useContext(Context);
export const homeFor = (role) => ({ parent: "/parent", teacher: "/teacher", admin: "/admin" })[role] || "/";

export function AuthProvider({ children }) {
  // status: loading | out | in.  profile is null until a role has been chosen.
  const [state, setState] = useState({ status: "loading", user: null, profile: null, unreachable: false });
  const latest = useRef(null);
  const client = useQueryClient();

  const apply = useCallback(async (user, profile, extra = {}) => {
    if (latest.current !== user?.uid) return;
    await setSyncUser(user?.uid, profile?.role === "student");
    setState({ status: user ? "in" : "out", user, profile, unreachable: false, ...extra });
  }, []);

  const load = useCallback(async (user) => {
    latest.current = user?.uid;
    if (!user) return apply(null, null);
    const key = `${user.uid}:profile`;
    const cached = await kvGet(key);
    if (cached) await apply(user, cached); // opens at once, and offline
    try {
      const { data } = await api("/api/users/me");
      await kvSet(key, data);
      await apply(user, data);
      if (data.role === "student") pullProgress().then(flush).catch(() => {});
    } catch (error) {
      if (error.status === 404) await apply(user, null);
      else if (!cached) await apply(user, null, { unreachable: true });
    }
  }, [apply]);

  useEffect(() => {
    let stop;
    getProvider().then((p) => { stop = p.watch(load); });
    return () => stop?.();
  }, [load]);
  useEffect(() => online.subscribe(() => {
    if (online.get() && state.unreachable) load(state.user);
  }), [state.unreachable, state.user, load]);

  const value = useMemo(() => ({
    ...state,
    role: state.profile?.role ?? null,
    login: async (...args) => (await getProvider()).login(...args),
    google: async () => (await getProvider()).google(),
    register: async (...args) => (await getProvider()).register(...args),
    confirmEmail: async () => (await getProvider()).confirmEmail(),
    reset: async (email) => (await getProvider()).reset(email),
    async chooseRole(fields) {
      const { data } = await api("/api/users", { method: "POST", body: fields });
      await kvSet(`${data.firebaseUid}:profile`, data);
      latest.current = data.firebaseUid;
      await apply({ uid: data.firebaseUid, name: data.name, email: data.email }, data);
      return data;
    },
    async updateProfile(fields) {
      const { data } = await api("/api/users/me", { method: "PATCH", body: fields });
      const profile = { ...data, role: state.profile.role };
      await kvSet(`${state.user.uid}:profile`, profile);
      setState((s) => ({ ...s, profile }));
    },
    retry: () => load(state.user),
    async logout() {
      const { uid } = state.user;
      await (await getProvider()).logout();
      await forgetUser(uid);
      client.clear();
    },
  }), [state, apply, load, client]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}
