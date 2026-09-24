import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCIQHnocgU_9GrhKnusPfdea6poiceJU5E",
  authDomain: "gramer-shikkha.firebaseapp.com",
  projectId: "gramer-shikkha",
  storageBucket: "gramer-shikkha.firebasestorage.app",
  messagingSenderId: "468644742915",
  appId: "1:468644742915:web:715eebac30d3cf30eecb36",
  measurementId: "G-HHYY0KF0MQ",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;