import React, { useState } from "react";

import {
  Menu,
  X,
  Home,
  BookOpen,
  Download,
  MessageCircle,
  Award,
  MapPin,
  UserRound,
  LogOut,
  LayoutDashboard,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

// ==========================================
// Public Navigation Items
// ==========================================

const navItems = [
  {
    path: "/",
    label: "Home",
    icon: Home,
  },
  {
    path: "/learn",
    label: "Learn",
    icon: BookOpen,
  },
  {
    path: "/offline",
    label: "Offline",
    icon: Download,
  },
  {
    path: "/teacher",
    label: "Ask a Teacher",
    icon: MessageCircle,
  },
  {
    path: "/scholarships",
    label: "Scholarships",
    icon: Award,
  },
  {
    path: "/centers",
    label: "Centers",
    icon: MapPin,
  },
];

// ==========================================
// Get Dashboard By Role
// ==========================================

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

// ==========================================
// Get Role Label
// ==========================================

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

// ==========================================
// Navbar
// ==========================================

export default function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const [profileOpen, setProfileOpen] =
    useState(false);

  const navigate = useNavigate();

  const {
    user,
    userProfile,
    logout,
    loading,
  } = useAuth();

  // ========================================
  // Navigation
  // ========================================

  const handleNavigation = (path) => {
    navigate(path);

    setMenuOpen(false);
    setProfileOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ========================================
  // Dashboard Navigation
  // ========================================

  const handleDashboard = () => {
    const role = userProfile?.role;

    const dashboardPath =
      getDashboardPath(role);

    handleNavigation(dashboardPath);
  };

  // ========================================
  // Logout
  // ========================================

  const handleLogout = async () => {
    try {
      await logout();

      setMenuOpen(false);
      setProfileOpen(false);

      navigate("/login");
    } catch (error) {
      console.error(
        "Logout failed:",
        error
      );
    }
  };

  // ========================================
  // User Initial
  // ========================================

  const userInitial =
    user?.displayName
      ?.charAt(0)
      ?.toUpperCase() ||
    user?.email
      ?.charAt(0)
      ?.toUpperCase() ||
    "U";

  // ========================================
  // Role
  // ========================================

  const role =
    userProfile?.role || null;

  const roleLabel =
    getRoleLabel(role);

  // ========================================
  // Render
  // ========================================

  return (
    <>
      {/* ====================================
          Header
      ==================================== */}

      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* =================================
              Logo
          ================================= */}

          <button
            type="button"
            onClick={() =>
              handleNavigation("/")
            }
            className="flex items-center gap-3 text-left"
            aria-label="Go to Gramer Shikkha home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white shadow-sm">
              গ
            </div>

            <div>
              <div className="text-base font-bold leading-tight text-primary">
                Gramer Shikkha
              </div>

              <div className="text-[11px] leading-tight text-gray-500">
                সবার জন্য মানসম্মত শিক্ষা
              </div>
            </div>
          </button>

          {/* =================================
              Desktop Navigation
          ================================= */}

          <nav className="hidden items-center gap-1 lg:flex">

            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-text/70 hover:bg-primary/10 hover:text-primary"
                    }`
                  }
                >
                  <Icon size={17} />

                  <span>
                    {item.label}
                  </span>
                </NavLink>
              );
            })}

          </nav>

          {/* =================================
              Desktop Auth
          ================================= */}

          <div className="hidden items-center gap-2 lg:flex">

            {loading ? (
              <div className="h-10 w-32 animate-pulse rounded-xl bg-border/50" />
            ) : user ? (
              <>

                {/* =================================
                    Profile Dropdown
                ================================= */}

                <div className="relative">

                  <button
                    type="button"
                    onClick={() =>
                      setProfileOpen(
                        (prev) => !prev
                      )
                    }
                    className="flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 transition hover:border-primary hover:bg-primary/5"
                  >

                    {/* Avatar */}

                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {userInitial}
                    </div>

                    {/* Name */}

                    <div className="max-w-[140px] text-left">
                      <p className="truncate text-sm font-semibold text-text">
                        {user.displayName ||
                          user.email}
                      </p>

                      <p className="text-[11px] text-text/50">
                        {roleLabel}
                      </p>
                    </div>

                    <ChevronDown
                      size={16}
                      className={`text-text/50 transition ${
                        profileOpen
                          ? "rotate-180"
                          : ""
                      }`}
                    />

                  </button>

                  {/* =================================
                      Dropdown
                  ================================= */}

                  {profileOpen && (
                    <div className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-border bg-white shadow-xl">

                      {/* User Info */}

                      <div className="border-b border-border bg-background px-4 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                            {userInitial}
                          </div>

                          <div className="min-w-0">

                            <p className="truncate text-sm font-bold text-text">
                              {user.displayName ||
                                "User"}
                            </p>

                            <p className="truncate text-xs text-text/50">
                              {user.email}
                            </p>

                          </div>

                        </div>

                        {/* Role */}

                        <div className="mt-3 flex items-center gap-2">

                          {role === "admin" ? (
                            <ShieldCheck
                              size={14}
                              className="text-primary"
                            />
                          ) : (
                            <UserRound
                              size={14}
                              className="text-primary"
                            />
                          )}

                          <span className="text-xs font-semibold text-primary">
                            {roleLabel}
                          </span>

                        </div>

                      </div>

                      {/* Dashboard */}

                      <button
                        type="button"
                        onClick={
                          handleDashboard
                        }
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-text transition hover:bg-primary/5 hover:text-primary"
                      >

                        <LayoutDashboard
                          size={18}
                        />

                        <div>
                          <p>
                            My Dashboard
                          </p>

                          <p className="text-[11px] font-normal text-text/45">
                            Open your dashboard
                          </p>
                        </div>

                      </button>

                      {/* Profile */}

                      <button
                        type="button"
                        onClick={() =>
                          handleNavigation(
                            "/profile"
                          )
                        }
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-text transition hover:bg-primary/5 hover:text-primary"
                      >

                        <UserRound
                          size={18}
                        />

                        <div>
                          <p>
                            Profile
                          </p>

                          <p className="text-[11px] font-normal text-text/45">
                            View your profile
                          </p>
                        </div>

                      </button>

                      {/* Divider */}

                      <div className="border-t border-border" />

                      {/* Logout */}

                      <button
                        type="button"
                        onClick={
                          handleLogout
                        }
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >

                        <LogOut
                          size={18}
                        />

                        <span>
                          Logout
                        </span>

                      </button>

                    </div>
                  )}

                </div>

              </>
            ) : (
              /* =================================
                 Login
              ================================= */

              <button
                type="button"
                onClick={() =>
                  handleNavigation(
                    "/login"
                  )
                }
                className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary/5"
              >
                <UserRound size={17} />

                <span>
                  Login
                </span>
              </button>
            )}

          </div>

          {/* =================================
              Mobile Menu Button
          ================================= */}

          <button
            type="button"
            onClick={() =>
              setMenuOpen(
                (prev) => !prev
              )
            }
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white text-primary transition hover:bg-primary/5 lg:hidden"
            aria-label={
              menuOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

        </div>
      </header>

      {/* ====================================
          Mobile Navigation
      ==================================== */}

      {menuOpen && (
        <div className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background shadow-lg lg:hidden">

          <nav className="mx-auto max-w-7xl p-3">

            <div className="grid gap-1">

              {/* Public Links */}

              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => {
                      setMenuOpen(
                        false
                      );

                      window.scrollTo({
                        top: 0,
                        behavior:
                          "smooth",
                      });
                    }}
                    className={({ isActive }) =>
                      `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                        isActive
                          ? "bg-primary text-white"
                          : "text-text/80 hover:bg-primary/10 hover:text-primary"
                      }`
                    }
                  >
                    <Icon size={19} />

                    <span>
                      {item.label}
                    </span>
                  </NavLink>
                );
              })}

              {/* =================================
                  Mobile Auth
              ================================= */}

              {loading ? (
                <div className="mt-2 h-12 animate-pulse rounded-xl bg-border/50" />
              ) : user ? (
                <>

                  {/* User Info */}

                  <div className="mt-2 rounded-xl border border-border bg-white px-4 py-3">

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                        {userInitial}
                      </div>

                      <div className="min-w-0">

                        <p className="truncate text-sm font-bold text-text">
                          {user.displayName ||
                            "User"}
                        </p>

                        <p className="truncate text-xs text-text/50">
                          {user.email}
                        </p>

                      </div>

                    </div>

                    <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-primary">
                      {role ===
                      "admin" ? (
                        <ShieldCheck
                          size={14}
                        />
                      ) : (
                        <UserRound
                          size={14}
                        />
                      )}

                      {roleLabel}
                    </div>

                  </div>

                  {/* Mobile Dashboard */}

                  <button
                    type="button"
                    onClick={
                      handleDashboard
                    }
                    className="mt-1 flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-primary"
                  >
                    <LayoutDashboard
                      size={19}
                    />

                    <div className="text-left">
                      <p>
                        My Dashboard
                      </p>

                      <p className="text-[11px] font-normal text-text/45">
                        Open your dashboard
                      </p>
                    </div>
                  </button>

                  {/* Mobile Profile */}

                  <button
                    type="button"
                    onClick={() =>
                      handleNavigation(
                        "/profile"
                      )
                    }
                    className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-text"
                  >
                    <UserRound
                      size={19}
                    />

                    <span>
                      Profile
                    </span>
                  </button>

                  {/* Mobile Logout */}

                  <button
                    type="button"
                    onClick={
                      handleLogout
                    }
                    className="flex items-center gap-3 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600"
                  >
                    <LogOut
                      size={19}
                    />

                    <span>
                      Logout
                    </span>
                  </button>

                </>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-primary"
                >
                  <UserRound
                    size={19}
                  />

                  <span>
                    Login
                  </span>
                </NavLink>
              )}

            </div>

          </nav>
        </div>
      )}
    </>
  );
}