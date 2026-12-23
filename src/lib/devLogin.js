/** Stand-in for Firebase in development and automated tests. Not part of production builds. */
const KEY = "dev-user";
let notify = () => {};
const read = () => JSON.parse(localStorage.getItem(KEY) || "null");
const enter = (uid, name) => {
  const user = { uid, name, email: `${uid}@example.test` };
  localStorage.setItem(KEY, JSON.stringify(user));
  notify(user);
  return user;
};
export default {
  watch(callback) { notify = callback; queueMicrotask(() => callback(read())); return () => {}; },
  async token() {
    const user = read();
    return user && `dev:${encodeURIComponent(user.uid)}:${encodeURIComponent(user.name)}${user.uid === "admin" ? ":admin" : ""}`;
  },
  login: async (email) => enter(email.split("@")[0], email.split("@")[0]),
  google: async () => enter("student", "মিনা"),
  register: async (name, email) => enter(email.split("@")[0], name),
  reset: async () => {},
  confirmEmail: async () => {},
  async logout() { localStorage.removeItem(KEY); notify(null); },
};
