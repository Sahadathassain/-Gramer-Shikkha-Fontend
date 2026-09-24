import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import { auth, db } from "../firebase/firebase.config";

const AuthContext = createContext(null);

const googleProvider = new GoogleAuthProvider();

const ALLOWED_ROLES = [
  "student",
  "parent",
  "teacher",
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // Listen to Firebase Authentication
  // ==========================================

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        setUser(currentUser);

        if (currentUser) {
          try {
            const profileRef = doc(
              db,
              "users",
              currentUser.uid
            );

            const profileSnapshot =
              await getDoc(profileRef);

            if (profileSnapshot.exists()) {
              setUserProfile(
                profileSnapshot.data()
              );
            } else {
              setUserProfile(null);
            }
          } catch (error) {
            console.error(
              "Failed to load user profile:",
              error
            );

            setUserProfile(null);
          }
        } else {
          setUserProfile(null);
        }

        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // ==========================================
  // Register with Email & Password
  // ==========================================

  const registerWithEmail = async (
    name,
    email,
    password
  ) => {
    const result =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    if (name) {
      await updateProfile(result.user, {
        displayName: name,
      });
    }

    return result.user;
  };

  // ==========================================
  // Login with Email & Password
  // ==========================================

  const loginWithEmail = async (
    email,
    password
  ) => {
    const result =
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

    return result.user;
  };

  // ==========================================
  // Login with Google
  // ==========================================

  const loginWithGoogle = async () => {
    const result =
      await signInWithPopup(
        auth,
        googleProvider
      );

    return result.user;
  };

  // ==========================================
  // Save User Role
  // ==========================================

  const saveUserRole = async (role) => {
    if (!auth.currentUser) {
      throw new Error(
        "No authenticated user found."
      );
    }

    // Only public roles are allowed here.
    // Admin must never be selected from the frontend.
    if (!ALLOWED_ROLES.includes(role)) {
      throw new Error(
        "Invalid user role."
      );
    }

    const currentUser = auth.currentUser;

    const profileRef = doc(
      db,
      "users",
      currentUser.uid
    );

    // Check existing profile
    const existingProfile =
      await getDoc(profileRef);

    // ========================================
    // Existing profile
    // ========================================

    if (existingProfile.exists()) {
      const existingData =
        existingProfile.data();

      const existingRole =
        existingData.role;

      // Prevent changing an existing role.
      if (
        existingRole &&
        existingRole !== role
      ) {
        throw new Error(
          "Your account already has a different role."
        );
      }

      // Keep the existing verification status.
      // Especially important for teachers.
      const profileData = {
        uid: currentUser.uid,

        name:
          currentUser.displayName || "",

        email:
          currentUser.email || "",

        role: existingRole || role,

        photoURL:
          currentUser.photoURL || "",

        provider:
          currentUser.providerData?.[0]
            ?.providerId || "password",

        updatedAt:
          serverTimestamp(),
      };

      await setDoc(
        profileRef,
        profileData,
        {
          merge: true,
        }
      );
    }

    // ========================================
    // New profile
    // ========================================

    else {
      const profileData = {
        uid: currentUser.uid,

        name:
          currentUser.displayName || "",

        email:
          currentUser.email || "",

        role,

        photoURL:
          currentUser.photoURL || "",

        provider:
          currentUser.providerData?.[0]
            ?.providerId || "password",

        createdAt:
          serverTimestamp(),

        updatedAt:
          serverTimestamp(),
      };

      // New teachers need admin verification.
      if (role === "teacher") {
        profileData.verificationStatus =
          "pending";
      }

      await setDoc(
        profileRef,
        profileData
      );
    }

    // ========================================
    // Load saved Firestore profile
    // ========================================

    const updatedSnapshot =
      await getDoc(profileRef);

    if (updatedSnapshot.exists()) {
      const updatedProfile =
        updatedSnapshot.data();

      setUserProfile(updatedProfile);

      return updatedProfile;
    }

    return null;
  };

  // ==========================================
  // Get User Role
  // ==========================================

  const getUserRole = async () => {
    if (!auth.currentUser) {
      return null;
    }

    const profileRef = doc(
      db,
      "users",
      auth.currentUser.uid
    );

    const profileSnapshot =
      await getDoc(profileRef);

    if (!profileSnapshot.exists()) {
      setUserProfile(null);
      return null;
    }

    const profileData =
      profileSnapshot.data();

    setUserProfile(profileData);

    return profileData.role || null;
  };

  // ==========================================
  // Password Reset
  // ==========================================

  const resetPassword = async (email) => {
    await sendPasswordResetEmail(
      auth,
      email
    );
  };

  // ==========================================
  // Logout
  // ==========================================

  const logout = async () => {
    await signOut(auth);

    setUser(null);
    setUserProfile(null);
  };

  // ==========================================
  // Context Value
  // ==========================================

  const value = {
    user,
    userProfile,
    loading,

    registerWithEmail,
    loginWithEmail,
    loginWithGoogle,

    saveUserRole,
    getUserRole,

    resetPassword,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ==========================================
// Custom Hook
// ==========================================

export function useAuth() {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

export default AuthContext;