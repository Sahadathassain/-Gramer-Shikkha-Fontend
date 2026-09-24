import React, { useState } from "react";

import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

// ==========================================
// Google Icon
// ==========================================

function GoogleIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M21.35 12.27c0-.78-.07-1.54-.24-2.27H12v4.3h5.22a4.47 4.47 0 0 1-1.94 2.93v2.44h3.14c1.84-1.69 2.93-4.18 2.93-7.4Z"
      />

      <path
        fill="#34A853"
        d="M12 21.5c2.63 0 4.84-.87 6.45-2.35l-3.14-2.44c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.52A9.74 9.74 0 0 0 12 21.5Z"
      />

      <path
        fill="#FBBC05"
        d="M6.54 13.6A5.85 5.85 0 0 1 6.23 12c0-.56.11-1.1.31-1.6V7.88H3.3A9.5 9.5 0 0 0 2.25 12c0 1.49.36 2.9 1.05 4.12l3.24-2.52Z"
      />

      <path
        fill="#EA4335"
        d="M12 6.37c1.43 0 2.72.49 3.73 1.45l2.8-2.8C16.83 3.45 14.63 2.5 12 2.5a9.74 9.74 0 0 0-8.7 5.38l3.24 2.52C7.31 8.09 9.46 6.37 12 6.37Z"
      />
    </svg>
  );
}

// ==========================================
// Firebase Error Handler
// ==========================================

function getFirebaseError(error) {
  switch (error?.code) {
    case "auth/invalid-email":
      return "সঠিক ইমেইল ঠিকানা দিন।";

    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।";

    case "auth/too-many-requests":
      return "অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।";

    case "auth/popup-closed-by-user":
      return "Google Login সম্পূর্ণ করা হয়নি।";

    case "auth/popup-blocked":
      return "Browser-এর popup permission চালু করুন।";

    case "auth/unauthorized-domain":
      return "Firebase Authorized Domains-এ এই domain যোগ করুন।";

    case "auth/network-request-failed":
      return "ইন্টারনেট সংযোগ পরীক্ষা করুন।";

    default:
      return (
        error?.message ||
        "Login করা যায়নি। আবার চেষ্টা করুন।"
      );
  }
}

// ==========================================
// Login Page
// ==========================================

export default function LoginPage() {
  const navigate = useNavigate();

  const {
    loginWithEmail,
    loginWithGoogle,
    resetPassword,
    getUserRole,
  } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==========================================
  // Check Role After Login
  // ==========================================

  const handleLoginSuccess = async () => {
    try {
      const role = await getUserRole();

      // ========================================
      // ADMIN
      // ========================================

      if (role === "admin") {
        navigate("/admin/dashboard", {
          replace: true,
        });

        return;
      }

      // ========================================
      // STUDENT
      // ========================================

      if (role === "student") {
        navigate("/student/dashboard", {
          replace: true,
        });

        return;
      }

      // ========================================
      // PARENT
      // ========================================

      if (role === "parent") {
        navigate("/parent/dashboard", {
          replace: true,
        });

        return;
      }

      // ========================================
      // TEACHER
      // ========================================

      if (role === "teacher") {
        navigate("/teacher/dashboard", {
          replace: true,
        });

        return;
      }

      // ========================================
      // NO ROLE
      // ========================================

      navigate("/select-role", {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Role check failed:",
        error
      );

      navigate("/select-role", {
        replace: true,
      });
    }
  };

  // ==========================================
  // Email Login
  // ==========================================

  const handleEmailLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await loginWithEmail(
        email.trim(),
        password
      );

      await handleLoginSuccess();
    } catch (err) {
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Google Login
  // ==========================================

  const handleGoogleLogin = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await loginWithGoogle();

      await handleLoginSuccess();
    } catch (err) {
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Forgot Password
  // ==========================================

  const handleForgotPassword = async () => {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError(
        "প্রথমে আপনার ইমেইল ঠিকানা লিখুন।"
      );

      return;
    }

    setLoading(true);

    try {
      await resetPassword(
        email.trim()
      );

      setSuccess(
        "Password reset করার লিংক আপনার ইমেইলে পাঠানো হয়েছে।"
      );
    } catch (err) {
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background">
      <div className="mx-auto grid min-h-[calc(100vh-64px)] max-w-7xl lg:grid-cols-2">

        {/* ======================================
            Desktop Brand Panel
        ======================================= */}

        <div className="hidden flex-col justify-between bg-primary p-12 text-white lg:flex">

          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl font-bold text-primary">
              গ
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Gramer Shikkha
              </h2>

              <p className="text-sm text-white/70">
                সবার জন্য মানসম্মত শিক্ষা
              </p>
            </div>
          </Link>

          <div className="max-w-lg">

            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
              <BookOpen size={34} />
            </div>

            <h1 className="text-4xl font-bold leading-tight">
              শিক্ষার নতুন যাত্রায়
              <br />
              আপনাকে স্বাগতম
            </h1>

            <p className="mt-6 text-lg leading-8 text-white/75">
              Gramer Shikkha-তে লগইন করে পড়াশোনা,
              অনুশীলন এবং শিক্ষকদের সহযোগিতা নিন।
            </p>

            <div className="mt-9 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-5">
              <ShieldCheck size={26} />

              <div>
                <p className="font-bold">
                  Secure Authentication
                </p>

                <p className="text-sm text-white/70">
                  Firebase Email ও Google Login
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-white/60">
            © Gramer Shikkha
          </p>
        </div>

        {/* ======================================
            Login Form
        ======================================= */}

        <div className="flex items-center justify-center px-4 py-12 sm:px-8">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}

            <div className="mb-8 lg:hidden">
              <Link
                to="/"
                className="flex items-center gap-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
                  গ
                </div>

                <span className="text-xl font-bold text-primary">
                  Gramer Shikkha
                </span>
              </Link>
            </div>

            <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">

              <h1 className="text-3xl font-bold text-text">
                Welcome Back
              </h1>

              <p className="mt-2 text-sm text-text/60">
                আপনার অ্যাকাউন্টে লগইন করুন।
              </p>

              {/* ==================================
                  Error
              =================================== */}

              {error && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {/* ==================================
                  Success
              =================================== */}

              {success && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                >
                  {success}
                </div>
              )}

              {/* ==================================
                  Email Login Form
              =================================== */}

              <form
                onSubmit={handleEmailLogin}
                className="mt-7 space-y-5"
              >

                {/* Email */}

                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-2 block text-sm font-semibold text-text"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-text/40"
                    />

                    <input
                      id="login-email"
                      type="email"
                      value={email}
                      onChange={(e) =>
                        setEmail(
                          e.target.value
                        )
                      }
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className="w-full rounded-xl border border-border bg-background py-3.5 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                </div>

                {/* Password */}

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="text-sm font-semibold text-text"
                    >
                      Password
                    </label>

                    <button
                      type="button"
                      onClick={
                        handleForgotPassword
                      }
                      disabled={loading}
                      className="text-xs font-bold text-primary hover:underline disabled:opacity-50"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <div className="relative">

                    <LockKeyhole
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-text/40"
                    />

                    <input
                      id="login-password"
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      value={password}
                      onChange={(e) =>
                        setPassword(
                          e.target.value
                        )
                      }
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className="w-full rounded-xl border border-border bg-background py-3.5 pl-10 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          (prev) => !prev
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text/50 hover:text-primary"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>

                  </div>
                </div>

                {/* Login Button */}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? "Please wait..."
                    : "Login"}

                  {!loading && (
                    <ArrowRight size={19} />
                  )}
                </button>

              </form>

              {/* Divider */}

              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />

                <span className="text-xs font-medium text-text/40">
                  OR
                </span>

                <div className="h-px flex-1 bg-border" />
              </div>

              {/* Google */}

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-white px-5 py-3.5 font-semibold text-text transition hover:border-primary/30 hover:bg-background disabled:cursor-not-allowed disabled:opacity-60"
              >
                <GoogleIcon />

                Continue with Google
              </button>

              {/* Register */}

              <p className="mt-7 text-center text-sm text-text/60">
                Don't have an account?{" "}

                <Link
                  to="/register"
                  className="font-bold text-primary hover:underline"
                >
                  Create Account
                </Link>
              </p>

            </div>

            <p className="mt-6 text-center text-xs text-text/45">
              আপনার অ্যাকাউন্ট Firebase Authentication দিয়ে সুরক্ষিত।
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}