import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  UserRoundCheck,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function TeacherRegisterPage() {
  const navigate = useNavigate();

  const {
    registerWithEmail,
    loginWithGoogle,
    saveUserRole,
  } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (form.password !== form.confirmPassword) {
      setError(
        "Password এবং Confirm Password একই হতে হবে।"
      );
      return;
    }

    if (form.password.length < 6) {
      setError(
        "Password কমপক্ষে ৬ অক্ষরের হতে হবে।"
      );
      return;
    }

    try {
      setLoading(true);

      await registerWithEmail(
        form.name.trim(),
        form.email.trim(),
        form.password
      );

      await saveUserRole("teacher");

      navigate("/teacher/dashboard", {
        replace: true,
      });
    } catch (err) {
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      setLoading(true);
      setError("");

      await loginWithGoogle();

      await saveUserRole("teacher");

      navigate("/teacher/dashboard", {
        replace: true,
      });
    } catch (err) {
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background px-4 py-10">
      <div className="mx-auto max-w-md">

        <Link
          to="/register"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-text/60 hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to role selection
        </Link>

        <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <UserRoundCheck size={25} />
            </div>

            <h1 className="mt-5 text-2xl font-bold text-text">
              Teacher Registration
            </h1>

            <p className="mt-2 text-sm leading-6 text-text/60">
              Teacher account তৈরি করুন। পরবর্তীতে আপনার profile verification করা হবে।
            </p>

          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <Input
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="আপনার নাম"
            />

            <Input
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="teacher@example.com"
            />

            <PasswordInput
              label="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              show={showPassword}
              setShow={setShowPassword}
            />

            <PasswordInput
              label="Confirm Password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              show={showConfirm}
              setShow={setShowConfirm}
            />

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-white transition hover:bg-primary/90 disabled:opacity-60"
            >
              {loading
                ? "Creating account..."
                : "Create Teacher Account"}

              {!loading && (
                <ArrowRight size={18} />
              )}
            </button>

          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />

            <span className="text-xs text-text/40">
              OR
            </span>

            <div className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button"
            onClick={handleGoogleRegister}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-white px-5 py-3.5 font-semibold text-text hover:bg-background disabled:opacity-60"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <div className="mt-5 rounded-xl bg-background p-4 text-sm leading-6 text-text/65">
            <strong className="text-text">
              Teacher verification:
            </strong>{" "}
            Registration করার পর আপনার teacher profile verification-এর জন্য
            pending থাকবে।
          </div>

          <p className="mt-6 text-center text-sm text-text/60">
            Already have an account?{" "}

            <Link
              to="/login"
              className="font-bold text-primary hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-text">
        {label}
      </label>

      <div className="relative">

        <UserRound
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text/40"
        />

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
        />

      </div>
    </div>
  );
}

function PasswordInput({
  label,
  name,
  value,
  onChange,
  show,
  setShow,
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-semibold text-text">
        {label}
      </label>

      <div className="relative">

        <LockKeyhole
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text/40"
        />

        <input
          type={show ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          required
          className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-11 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text/40"
        >
          {show ? (
            <EyeOff size={18} />
          ) : (
            <Eye size={18} />
          )}
        </button>

      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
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

function getFirebaseError(error) {
  switch (error?.code) {
    case "auth/email-already-in-use":
      return "এই email দিয়ে ইতিমধ্যে account আছে।";

    case "auth/invalid-email":
      return "সঠিক email address দিন।";

    case "auth/weak-password":
      return "Password আরও শক্তিশালী করুন।";

    default:
      return error?.message || "Registration failed।";
  }
}