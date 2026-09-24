
import React from "react";
import { createBrowserRouter } from "react-router-dom";

import App from "../App";

import HomePage from "../pages/HomePage";
import LearnPage from "../pages/LearnPage";
import LessonPage from "../pages/LessonPage";
import OfflinePage from "../pages/OfflinePage";
import TeacherPage from "../pages/TeacherPage";
import ScholarshipsPage from "../pages/ScholarshipsPage";
import CentersPage from "../pages/CentersPage";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import StudentRegisterPage from "../pages/StudentRegisterPage";
import ParentRegisterPage from "../pages/ParentRegisterPage";
import TeacherRegisterPage from "../pages/TeacherRegisterPage";
import SelectRolePage from "../pages/SelectRolePage";

import StudentDashboard from "../pages/StudentDashboard";
import ParentDashboard from "../pages/ParentDashboard";
import TeacherDashboard from "../pages/TeacherDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import ProfilePage from "../pages/ProfilePage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "learn",
        element: <LearnPage />,
      },
      {
        path: "learn/lesson",
        element: <LessonPage />,
      },
      {
        path: "offline",
        element: <OfflinePage />,
      },
      {
        path: "teacher",
        element: <TeacherPage />,
      },
      {
        path: "scholarships",
        element: <ScholarshipsPage />,
      },
      {
        path: "centers",
        element: <CentersPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "register/student",
        element: <StudentRegisterPage />,
      },
      {
        path: "register/parent",
        element: <ParentRegisterPage />,
      },
      {
        path: "register/teacher",
        element: <TeacherRegisterPage />,
      },
      {
        path: "select-role",
        element: <SelectRolePage />,
      },
      {
  path: "student/dashboard",
  element: <StudentDashboard />,
},
{
  path: "parent/dashboard",
  element: <ParentDashboard />,
},
{
  path: "teacher/dashboard",
  element: <TeacherDashboard />,
},
{
  path: "admin/dashboard",
  element: <AdminDashboard />,
},
{
  path: "profile",
  element: <ProfilePage />,
},

    ],
  },
]);

export default router;