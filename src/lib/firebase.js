import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail,
  signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile,
} from "firebase/auth";

const env = import.meta.env;
const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY || "AIzaSyCIQHnocgU_9GrhKnusPfdea6poiceJU5E",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || "gramer-shikkha.firebaseapp.com",
  projectId: env.VITE_FIREBASE_PROJECT_ID || "gramer-shikkha",
  appId: env.VITE_FIREBASE_APP_ID || "1:468644742915:web:715eebac30d3cf30eecb36",
});
const auth = getAuth(app);
const pick = (user) => user && { uid: user.uid, name: user.displayName || "", email: user.email || "" };

export default {
  watch: (callback) => onAuthStateChanged(auth, (user) => callback(pick(user))),
  token: async () => (auth.currentUser ? auth.currentUser.getIdToken() : null),
  login: async (email, password) => pick((await signInWithEmailAndPassword(auth, email, password)).user),
  google: async () => pick((await signInWithPopup(auth, new GoogleAuthProvider())).user),
  async register(name, email, password) {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: name });
    await sendEmailVerification(user).catch(() => {}); // can be sent again from the profile page
    return pick(user);
  },
  confirmEmail: () => sendEmailVerification(auth.currentUser),
  reset: (email) => sendPasswordResetEmail(auth, email),
  logout: () => signOut(auth),
};
