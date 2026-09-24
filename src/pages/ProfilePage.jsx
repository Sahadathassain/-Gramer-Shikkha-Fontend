import React from "react";
import {
  UserRound,
  Mail,
  ShieldCheck,
  GraduationCap,
  Users,
  BookOpen,
  LogOut,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function getRoleLabel(role) {
  switch (role) {
    case "student":
      return "Student";
    case "parent":
      return "Parent";
    case "teacher":
      return "Teacher";
    case "admin":
      return "Administrator";
    default:
      return "User";
  }
}

function getRoleIcon(role) {
  switch (role) {
    case "student":
      return GraduationCap;
    case "parent":
      return Users;
    case "teacher":
      return BookOpen;
    case "admin":
      return ShieldCheck;
    default:
      return UserRound;
  }
}

function getDashboardPath(role) {
  switch (role) {
    case "student":
      return "/student/dashboard";
    case "parent":
      return "/parent/dashboard";
    case "teacher":
      return "/teacher/dashboard";
    case "admin":
      return "/admin/dashboard";
    default:
      return "/select-role";
  }
}

export default function ProfilePage() {
  const navigate = useNavigate();

  const {
    user,
    userProfile,
    loading,
    logout,
  } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-background px-4 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="animate-pulse">
            <div className="h-8 w-40 rounded-lg bg-border/60" />

            <div className="mt-6 rounded-3xl border border-border bg-white p-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-border/60" />

                <div className="space-y-3">
                  <div className="h-5 w-48 rounded bg-border/60" />
                  <div className="h-4 w-64 rounded bg-border/60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
        <div className="w-full max-w-md rounded-3xl border border-border bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserRound size={30} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-text">
            Login Required
          </h1>

          <p className="mt-2 text-sm leading-6 text-text/60">
            Please login to view your profile.
          </p>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-6 w-full rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  const role = userProfile?.role || null;
  const roleLabel = getRoleLabel(role);
  const RoleIcon = getRoleIcon(role);

  const displayName =
    user.displayName ||
    userProfile?.name ||
    "User";

  const email =
    user.email ||
    userProfile?.email ||
    "No email available";

  const userInitial =
    displayName?.charAt(0)?.toUpperCase() ||
    email?.charAt(0)?.toUpperCase() ||
    "U";

  const provider =
    userProfile?.provider ||
    user.providerData?.[0]?.providerId ||
    "password";

  const verificationStatus =
    userProfile?.verificationStatus || null;

  const handleDashboard = () => {
    navigate(getDashboardPath(role));
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-5 flex items-center gap-2 text-sm font-medium text-text/60 transition hover:text-primary"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <div>
            <p className="text-sm font-semibold text-primary">
              Gramer Shikkha
            </p>

            <h1 className="mt-1 text-3xl font-bold text-text">
              My Profile
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-text/60">
              View your account information and learning role.
            </p>
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Profile Card */}
        <section className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
          <div className="h-28 bg-primary" />

          <div className="px-5 pb-6 sm:px-8">
            {/* Avatar */}
            <div className="-mt-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-white bg-primary text-3xl font-bold text-white shadow-md">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={displayName}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    userInitial
                  )}
                </div>

                <div className="pb-1">
                  <h2 className="text-xl font-bold text-text">
                    {displayName}
                  </h2>

                  <div className="mt-1 flex items-center gap-2 text-sm text-text/60">
                    <Mail size={15} />
                    <span>{email}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDashboard}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
              >
                <RoleIcon size={17} />
                My Dashboard
              </button>
            </div>
          </div>
        </section>

        {/* Account Information */}
        <section className="mt-6 rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-text">
              Account Information
            </h2>

            <p className="mt-1 text-sm text-text/60">
              Your account details from Firebase and Gramer Shikkha.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Name */}
            <div className="rounded-2xl border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <UserRound size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-text/50">
                    Full Name
                  </p>

                  <p className="mt-1 truncate text-sm font-semibold text-text">
                    {displayName}
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="rounded-2xl border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-text/50">
                    Email Address
                  </p>

                  <p className="mt-1 truncate text-sm font-semibold text-text">
                    {email}
                  </p>
                </div>
              </div>
            </div>

            {/* Role */}
            <div className="rounded-2xl border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <RoleIcon size={19} />
                </div>

                <div>
                  <p className="text-xs font-medium text-text/50">
                    Account Role
                  </p>

                  <p className="mt-1 text-sm font-semibold text-primary">
                    {roleLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Provider */}
            <div className="rounded-2xl border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <p className="text-xs font-medium text-text/50">
                    Login Method
                  </p>

                  <p className="mt-1 text-sm font-semibold capitalize text-text">
                    {provider === "google.com"
                      ? "Google"
                      : "Email & Password"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Role Status */}
        <section className="mt-6 rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-text">
                Account Status
              </h2>

              <p className="mt-1 text-sm text-text/60">
                Current status of your Gramer Shikkha account.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
              <CheckCircle2 size={17} />
              Account Active
            </div>
          </div>

          {/* Teacher Verification */}
          {role === "teacher" && (
            <div className="mt-6 rounded-2xl border border-border bg-background p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen size={19} />
                </div>

                <div>
                  <h3 className="font-semibold text-text">
                    Teacher Verification
                  </h3>

                  {verificationStatus === "verified" ? (
                    <p className="mt-1 text-sm text-green-700">
                      Your teacher account has been verified.
                    </p>
                  ) : (
                    <p className="mt-1 text-sm leading-6 text-text/60">
                      Your teacher account is currently waiting for
                      verification by an administrator.
                    </p>
                  )}

                  <div className="mt-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        verificationStatus === "verified"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {verificationStatus === "verified"
                        ? "Verified"
                        : "Pending Verification"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Firebase UID */}
        <section className="mt-6 rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-text">
            Account ID
          </h2>

          <p className="mt-1 text-sm text-text/60">
            Your Firebase account identifier.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl bg-background p-4">
            <code className="text-xs text-text/70">
              {user.uid}
            </code>
          </div>
        </section>

        {/* Logout */}
        <section className="mt-6 rounded-3xl border border-red-100 bg-red-50 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-red-700">
                Sign out
              </h2>

              <p className="mt-1 text-sm text-red-700/70">
                Sign out from your Gramer Shikkha account on this device.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}