import { createBrowserRouter, Navigate, useLocation, useRouteError } from "react-router-dom";
import { homeFor, useAuth } from "./lib/auth.jsx";
import Layout from "./ui/Layout.jsx";
import { ErrorBox, Page, Spinner } from "./ui/kit.jsx";

const page = (load, name = "default") => async () => ({ Component: (await load())[name] });
const account = () => import("./pages/account.jsx");
const teacher = () => import("./pages/teacher.jsx");
const directory = () => import("./pages/directory.jsx");

function RequireRole({ roles, children }) {
  const { status, role, user, unreachable, retry } = useAuth();
  const { pathname } = useLocation();
  if (status === "loading") return <Spinner />;
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(pathname)}`} replace />;
  if (unreachable) return <Page><ErrorBox error={{ status: 0 }} retry={retry} /></Page>;
  if (!role) return <Navigate to="/select-role" replace />;
  if (roles && !roles.includes(role)) return <Navigate to={homeFor(role)} replace />;
  return children;
}
const guarded = (roles, load, name) => {
  const Lazy = page(load, name);
  return async () => {
    const { Component } = await Lazy();
    return { Component: () => <RequireRole roles={roles}><Component /></RequireRole> };
  };
};

function RouteError() {
  const error = useRouteError();
  console.error(error);
  // A page's code could not be loaded: offline, or a new version replaced it.
  const missing = /import|fetch|load/i.test(error?.message ?? "");
  return <Page><ErrorBox error={missing ? { status: 0 } : error} retry={() => location.reload()} /></Page>;
}

export default createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <Layout><RouteError /></Layout>,
    HydrateFallback: Spinner,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { path: "/", lazy: page(() => import("./pages/home.jsx")) },
          { path: "/learn", lazy: page(() => import("./pages/learn.jsx"), "Classes") },
          { path: "/learn/:level", lazy: page(() => import("./pages/learn.jsx"), "Subjects") },
          { path: "/learn/:level/:slug", lazy: page(() => import("./pages/learn.jsx"), "Lessons") },
          { path: "/lesson/:id", lazy: page(() => import("./pages/lesson.jsx")) },
          { path: "/lesson/:id/quiz", lazy: page(() => import("./pages/quiz.jsx")) },
          { path: "/offline", lazy: page(() => import("./pages/offline.jsx")) },
          { path: "/ask", lazy: page(() => import("./pages/ask.jsx")) },
          { path: "/scholarships", lazy: page(directory, "Scholarships") },
          { path: "/tutors", lazy: page(directory, "Tutors") },
          { path: "/centers", lazy: page(directory, "Centers") },
          { path: "/careers", lazy: page(() => import("./pages/careers.jsx")) },
          { path: "/login", lazy: page(account, "Login") },
          { path: "/register", lazy: page(account, "Register") },
          { path: "/select-role", lazy: page(account, "SelectRole") },
          { path: "/me", lazy: guarded(null, account, "Me") },
          { path: "/notifications", lazy: guarded(null, account, "Notifications") },
          { path: "/parent", lazy: guarded(["parent"], () => import("./pages/parent.jsx")) },
          { path: "/teacher", lazy: guarded(["teacher"], teacher, "Desk") },
          { path: "/teacher/lessons", lazy: guarded(["teacher", "admin"], teacher, "MyLessons") },
          { path: "/teacher/lessons/:id", lazy: guarded(["teacher", "admin"], teacher, "LessonForm") },
          { path: "/teacher/quiz/:id", lazy: guarded(["teacher", "admin"], teacher, "QuizForm") },
          { path: "/teacher/profile", lazy: guarded(["teacher"], teacher, "TutorForm") },
          { path: "/admin/:tab?", lazy: guarded(["admin"], () => import("./pages/admin.jsx")) },
          // Addresses from the first version
          { path: "/learn/lesson", element: <Navigate to="/learn" replace /> },
          { path: "/register/:role", element: <Navigate to="/register" replace /> },
          { path: "/student/dashboard", element: <Navigate to="/me" replace /> },
          { path: "/profile", element: <Navigate to="/me" replace /> },
          { path: "/parent/dashboard", element: <Navigate to="/parent" replace /> },
          { path: "/teacher/dashboard", element: <Navigate to="/teacher" replace /> },
          { path: "/admin/dashboard", element: <Navigate to="/admin" replace /> },
          { path: "*", element: <Page title="পাতাটি নেই"><a className="btn" href="/">হোমে ফিরে যান</a></Page> },
        ],
      },
    ],
  },
]);
