
import React, { useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  BookOpen,
  GraduationCap,
  MessageCircleQuestion,
  Award,
  ShieldCheck,
  Clock3,
  CheckCircle2,
  XCircle,
  Eye,
  Search,
  FileText,
  Video,
  Headphones,
  BarChart3,
  Settings,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const stats = [
  {
    label: "Total Users",
    value: "2,486",
    icon: Users,
  },
  {
    label: "Students",
    value: "2,120",
    icon: GraduationCap,
  },
  {
    label: "Teachers",
    value: "186",
    icon: UserCheck,
  },
  {
    label: "Pending Reviews",
    value: "24",
    icon: Clock3,
  },
];

const pendingTeachers = [
  {
    id: 1,
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    location: "Mirzapur, Tangail",
    qualification: "BSc Mathematics",
    subjects: ["Mathematics", "Science"],
    classes: "6–10",
    submitted: "আজ, 10:30 AM",
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    location: "Sadar, Tangail",
    qualification: "BSc Physics",
    subjects: ["Science", "Mathematics"],
    classes: "6–10",
    submitted: "গতকাল",
  },
  {
    id: 3,
    name: "Karim Hasan",
    email: "karim@example.com",
    location: "Madhupur, Tangail",
    qualification: "BSc Mathematics",
    subjects: ["Mathematics"],
    classes: "9–10",
    submitted: "২ দিন আগে",
  },
];

const pendingContent = [
  {
    id: 1,
    title: "দ্বিঘাত সমীকরণ সহজে বুঝি",
    teacher: "Rahim Ahmed",
    subject: "গণিত",
    className: "Class 9",
    type: "ভিডিও",
    submitted: "আজ",
  },
  {
    id: 2,
    title: "আলোর প্রতিফলন",
    teacher: "Nusrat Jahan",
    subject: "বিজ্ঞান",
    className: "Class 8",
    type: "PDF",
    submitted: "গতকাল",
  },
  {
    id: 3,
    title: "Present Perfect Tense",
    teacher: "Sadia Rahman",
    subject: "ইংরেজি",
    className: "Class 7",
    type: "অডিও",
    submitted: "২ দিন আগে",
  },
];

const recentUsers = [
  {
    name: "মোঃ সাকিব",
    email: "sakib@example.com",
    role: "Student",
    status: "Active",
  },
  {
    name: "সুমাইয়া আক্তার",
    email: "sumaiya@example.com",
    role: "Student",
    status: "Active",
  },
  {
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    role: "Teacher",
    status: "Pending",
  },
  {
    name: "মোঃ রাকিব",
    email: "rakib@example.com",
    role: "Parent",
    status: "Active",
  },
];

export default function AdminDashboard() {
  const { user, userProfile } = useAuth();

  const [teacherList, setTeacherList] = useState(pendingTeachers);
  const [contentList, setContentList] = useState(pendingContent);
  const [searchTerm, setSearchTerm] = useState("");

  const adminName =
    userProfile?.name || user?.displayName || "Admin";

  const handleTeacherApprove = (id) => {
    setTeacherList((prev) =>
      prev.filter((teacher) => teacher.id !== id)
    );
  };

  const handleTeacherReject = (id) => {
    setTeacherList((prev) =>
      prev.filter((teacher) => teacher.id !== id)
    );
  };

  const handleContentApprove = (id) => {
    setContentList((prev) =>
      prev.filter((content) => content.id !== id)
    );
  };

  const handleContentReject = (id) => {
    setContentList((prev) =>
      prev.filter((content) => content.id !== id)
    );
  };

  const filteredUsers = recentUsers.filter((item) =>
    `${item.name} ${item.email} ${item.role}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-2 text-sm font-medium text-primary">
                Admin Dashboard
              </p>

              <h1 className="text-2xl font-bold text-text sm:text-3xl">
                স্বাগতম, {adminName} 👋
              </h1>

              <p className="mt-2 text-sm text-gray-600 sm:text-base">
                Gramer Shikkha platform-এর users, teachers এবং learning
                content পরিচালনা করুন।
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-3 shadow-sm">
              <ShieldCheck
                size={20}
                className="text-primary"
              />

              <div>
                <p className="text-xs text-gray-500">
                  Account
                </p>

                <p className="text-sm font-semibold text-text">
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Alert */}
        <div className="mb-8 rounded-2xl border border-yellow-200 bg-yellow-50 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle
              size={21}
              className="mt-0.5 shrink-0 text-yellow-700"
            />

            <div>
              <h2 className="font-semibold text-yellow-800">
                Admin review প্রয়োজন
              </h2>

              <p className="mt-1 text-sm leading-6 text-yellow-700">
                বর্তমানে {teacherList.length} জন teacher verification
                এবং {contentList.length}টি learning content review-এর
                অপেক্ষায় আছে।
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={20} />
                </div>

                <p className="text-2xl font-bold text-text">
                  {stat.value}
                </p>

                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-text">
              Admin Tools
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Platform পরিচালনার গুরুত্বপূর্ণ কাজগুলো।
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <button
              type="button"
              className="rounded-2xl border border-border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Users size={22} />
              </div>

              <h3 className="font-semibold text-text">
                Users Management
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Student, parent ও teacher accounts পরিচালনা করুন।
              </p>
            </button>

            <button
              type="button"
              className="rounded-2xl border border-border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-primary">
                <BookOpen size={22} />
              </div>

              <h3 className="font-semibold text-text">
                Content Management
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Lesson, PDF, video ও audio content পরিচালনা করুন।
              </p>
            </button>

            <Link
              to="/scholarships"
              className="rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-accent">
                <Award size={22} />
              </div>

              <h3 className="font-semibold text-text">
                Scholarships
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Scholarship information পরিচালনা করুন।
              </p>
            </Link>

            <button
              type="button"
              className="rounded-2xl border border-border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Settings size={22} />
              </div>

              <h3 className="font-semibold text-text">
                Platform Settings
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Platform-এর basic settings পরিবর্তন করুন।
              </p>
            </button>
          </div>
        </section>

        {/* Teacher Verification */}
        <section className="mb-8">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-text">
                Teacher Verification
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                নতুন teacher profiles review করে approve করুন।
              </p>
            </div>

            <span className="w-fit rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
              {teacherList.length} Pending
            </span>
          </div>

          <div className="space-y-4">
            {teacherList.length === 0 ? (
              <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
                <CheckCircle2
                  size={28}
                  className="mx-auto text-green-600"
                />

                <p className="mt-3 font-semibold text-green-800">
                  কোনো pending teacher নেই
                </p>

                <p className="mt-1 text-sm text-green-700">
                  সব teacher profile review করা হয়েছে।
                </p>
              </div>
            ) : (
              teacherList.map((teacher) => (
                <div
                  key={teacher.id}
                  className="rounded-2xl border border-border bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                        {teacher.name.charAt(0)}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-text">
                            {teacher.name}
                          </h3>

                          <span className="rounded-full bg-yellow-100 px-2.5 py-1 text-xs font-medium text-yellow-700">
                            Pending
                          </span>
                        </div>

                        <p className="mt-1 text-sm text-gray-500">
                          {teacher.email}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-600">
                          <span className="rounded-lg bg-background px-2.5 py-1">
                            {teacher.location}
                          </span>

                          <span className="rounded-lg bg-background px-2.5 py-1">
                            {teacher.qualification}
                          </span>

                          <span className="rounded-lg bg-background px-2.5 py-1">
                            Class {teacher.classes}
                          </span>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-1">
                          {teacher.subjects.map((subject) => (
                            <span
                              key={subject}
                              className="text-xs text-primary"
                            >
                              #{subject}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-text hover:bg-background"
                      >
                        <Eye size={16} />
                        View
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleTeacherReject(teacher.id)
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                      >
                        <XCircle size={16} />
                        Reject
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleTeacherApprove(teacher.id)
                        }
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
                      >
                        <CheckCircle2 size={16} />
                        Approve
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Content Approval */}
        <section className="mb-8">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-text">
                Content Approval
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Teacher-created learning materials review করুন।
              </p>
            </div>

            <span className="w-fit rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
              {contentList.length} Pending
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="hidden border-b border-border bg-background px-5 py-3 text-xs font-semibold text-gray-500 md:grid md:grid-cols-6">
              <span className="col-span-2">Content</span>
              <span>Teacher</span>
              <span>Class</span>
              <span>Type</span>
              <span>Action</span>
            </div>

            {contentList.length === 0 ? (
              <div className="p-8 text-center">
                <CheckCircle2
                  size={28}
                  className="mx-auto text-green-600"
                />

                <p className="mt-3 font-semibold text-text">
                  কোনো content pending নেই
                </p>
              </div>
            ) : (
              contentList.map((content) => (
                <div
                  key={content.id}
                  className="grid gap-4 border-b border-border p-5 last:border-0 md:grid-cols-6 md:items-center"
                >
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        {content.type === "ভিডিও" ? (
                          <Video size={18} />
                        ) : content.type === "PDF" ? (
                          <FileText size={18} />
                        ) : (
                          <Headphones size={18} />
                        )}
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-text">
                          {content.title}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          {content.subject}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600">
                    <span className="font-medium text-text md:hidden">
                      Teacher:{" "}
                    </span>
                    {content.teacher}
                  </div>

                  <div className="text-sm text-gray-600">
                    <span className="font-medium text-text md:hidden">
                      Class:{" "}
                    </span>
                    {content.className}
                  </div>

                  <div>
                    <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-gray-600">
                      {content.type}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-gray-600 hover:bg-background"
                      title="View"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleContentReject(content.id)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                      title="Reject"
                    >
                      <XCircle size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleContentApprove(content.id)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white hover:opacity-90"
                      title="Approve"
                    >
                      <CheckCircle2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* User Management */}
        <section className="mb-8">
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-text">
                Recent Users
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Platform-এর সাম্প্রতিক user accounts।
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                placeholder="Search users..."
                className="w-full rounded-xl border border-border bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            {filteredUsers.length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-500">
                কোনো user পাওয়া যায়নি।
              </div>
            ) : (
              filteredUsers.map((item) => (
                <div
                  key={item.email}
                  className="flex flex-col gap-4 border-b border-border p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background text-sm font-bold text-primary">
                      {item.name.charAt(0)}
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-text">
                        {item.name}
                      </h3>

                      <p className="text-xs text-gray-500">
                        {item.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {item.role}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        item.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Platform Overview */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-text">
              Platform Overview
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Gramer Shikkha-এর বর্তমান activity summary।
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen size={20} />
                </div>

                <span className="text-xs font-medium text-green-600">
                  +12%
                </span>
              </div>

              <p className="text-2xl font-bold text-text">
                348
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Published Lessons
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <MessageCircleQuestion size={20} />
                </div>

                <span className="text-xs font-medium text-green-600">
                  +18%
                </span>
              </div>

              <p className="text-2xl font-bold text-text">
                1,284
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Questions Answered
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-accent">
                  <Award size={20} />
                </div>

                <span className="text-xs font-medium text-green-600">
                  +7%
                </span>
              </div>

              <p className="text-2xl font-bold text-text">
                24
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Active Scholarships
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                  <BarChart3 size={20} />
                </div>

                <span className="text-xs font-medium text-green-600">
                  +21%
                </span>
              </div>

              <p className="text-2xl font-bold text-text">
                8,420
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Monthly Learning Sessions
              </p>
            </div>

          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-2xl bg-primary p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                Platform আরও ভালোভাবে পরিচালনা করুন
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
                Teacher verification, learning content এবং student
                support নিয়মিত review করলে Gramer Shikkha-এর learning
                library আরও নির্ভরযোগ্য হবে।
              </p>
            </div>

            <button
              type="button"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary hover:bg-gray-100"
            >
              Admin Settings
              <ArrowRight size={17} />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}