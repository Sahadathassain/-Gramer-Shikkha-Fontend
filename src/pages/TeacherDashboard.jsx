import React from "react";
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FilePlus2,
  MessageCircleQuestion,
  Plus,
  Users,
  Video,
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const stats = [
  {
    label: "Questions Answered",
    value: "128",
    icon: MessageCircleQuestion,
  },
  {
    label: "Lessons Uploaded",
    value: "24",
    icon: BookOpen,
  },
  {
    label: "Students Helped",
    value: "186",
    icon: Users,
  },
  {
    label: "Quizzes Created",
    value: "16",
    icon: ClipboardList,
  },
];

const questions = [
  {
    id: 1,
    student: "রাকিব হাসান",
    subject: "গণিত",
    question: "দ্বিঘাত সমীকরণ কীভাবে সহজে সমাধান করব?",
    time: "10 মিনিট আগে",
  },
  {
    id: 2,
    student: "সুমাইয়া আক্তার",
    subject: "বিজ্ঞান",
    question: "আলোর প্রতিফলন ও প্রতিসরণের মধ্যে পার্থক্য কী?",
    time: "১ ঘণ্টা আগে",
  },
  {
    id: 3,
    student: "আরিফুল ইসলাম",
    subject: "ইংরেজি",
    question: "Present Perfect Tense কখন ব্যবহার করতে হয়?",
    time: "২ ঘণ্টা আগে",
  },
];

const lessons = [
  {
    title: "দ্বিঘাত সমীকরণ",
    subject: "গণিত",
    className: "Class 9",
    type: "ভিডিও",
    students: 42,
  },
  {
    title: "আলোর প্রতিফলন",
    subject: "বিজ্ঞান",
    className: "Class 8",
    type: "PDF",
    students: 35,
  },
  {
    title: "Tense পরিচিতি",
    subject: "ইংরেজি",
    className: "Class 7",
    type: "অডিও",
    students: 28,
  },
];

export default function TeacherDashboard() {
  const { user, userProfile } = useAuth();

  const teacherName =
    userProfile?.name || user?.displayName || "শিক্ষক";

  const verificationStatus =
    userProfile?.verificationStatus || "pending";

  const isVerified = verificationStatus === "verified";

  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-2 text-sm font-medium text-primary">
                শিক্ষক ড্যাশবোর্ড
              </p>

              <h1 className="text-2xl font-bold text-text sm:text-3xl">
                স্বাগতম, {teacherName} 👋
              </h1>

              <p className="mt-2 text-sm text-gray-600 sm:text-base">
                শিক্ষার্থীদের শেখাতে, প্রশ্নের উত্তর দিতে এবং নতুন
                শিক্ষা উপকরণ তৈরি করতে এখান থেকেই শুরু করুন।
              </p>
            </div>

            <Link
              to="/teacher"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <MessageCircleQuestion size={18} />
              শিক্ষার্থীদের প্রশ্ন দেখুন
            </Link>
          </div>
        </div>

        {/* Verification Status */}
        <div
          className={`mb-8 rounded-2xl border p-5 ${
            isVerified
              ? "border-green-200 bg-green-50"
              : "border-yellow-200 bg-yellow-50"
          }`}
        >
          <div className="flex items-start gap-4">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                isVerified
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {isVerified ? (
                <ShieldCheck size={22} />
              ) : (
                <AlertCircle size={22} />
              )}
            </div>

            <div>
              <h2
                className={`font-semibold ${
                  isVerified
                    ? "text-green-800"
                    : "text-yellow-800"
                }`}
              >
                {isVerified
                  ? "আপনার শিক্ষক প্রোফাইল যাচাই করা হয়েছে"
                  : "আপনার শিক্ষক প্রোফাইল যাচাইয়ের অপেক্ষায়"}
              </h2>

              <p
                className={`mt-1 text-sm ${
                  isVerified
                    ? "text-green-700"
                    : "text-yellow-700"
                }`}
              >
                {isVerified
                  ? "আপনি এখন শিক্ষার্থীদের সহায়তা করতে এবং আপনার শিক্ষা উপকরণ পরিচালনা করতে পারবেন।"
                  : "অ্যাডমিন আপনার প্রোফাইল যাচাই করার পর শিক্ষক হিসেবে আপনার পূর্ণ সুবিধাগুলো সক্রিয় হবে।"}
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
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={20} />
                  </div>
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
              দ্রুত কাজ
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              আপনার প্রয়োজনীয় শিক্ষক টুলগুলো দ্রুত ব্যবহার করুন।
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              to="/teacher"
              className="group rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MessageCircleQuestion size={22} />
              </div>

              <h3 className="font-semibold text-text">
                প্রশ্নের উত্তর দিন
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                শিক্ষার্থীদের প্রশ্ন দেখুন ও উত্তর দিন।
              </p>

              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">
                শুরু করুন
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </div>
            </Link>

            <button
              type="button"
              className="group rounded-2xl border border-border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-accent">
                <FilePlus2 size={22} />
              </div>

              <h3 className="font-semibold text-text">
                Lesson তৈরি করুন
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                PDF, অডিও বা ভিডিও lesson যোগ করুন।
              </p>

              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-accent">
                নতুন Lesson
                <Plus size={16} />
              </div>
            </button>

            <button
              type="button"
              className="group rounded-2xl border border-border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-primary">
                <ClipboardList size={22} />
              </div>

              <h3 className="font-semibold text-text">
                Quiz তৈরি করুন
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                শিক্ষার্থীদের জন্য practice quiz তৈরি করুন।
              </p>

              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">
                Quiz তৈরি করুন
                <Plus size={16} />
              </div>
            </button>

            <Link
              to="/centers"
              className="group rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CalendarDays size={22} />
              </div>

              <h3 className="font-semibold text-text">
                Teacher Profile
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                আপনার tutor directory profile দেখুন।
              </p>

              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">
                Profile দেখুন
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-3">

          {/* Student Questions */}
          <section className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-text">
                  সাম্প্রতিক প্রশ্ন
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  শিক্ষার্থীদের সর্বশেষ প্রশ্নগুলো।
                </p>
              </div>

              <Link
                to="/teacher"
                className="text-sm font-semibold text-primary hover:underline"
              >
                সব দেখুন
              </Link>
            </div>

            <div className="space-y-4">
              {questions.map((question) => (
                <div
                  key={question.id}
                  className="rounded-2xl border border-border bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {question.student.charAt(0)}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-text">
                            {question.student}
                          </h3>

                          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                            {question.subject}
                          </span>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-gray-700">
                          {question.question}
                        </p>

                        <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                          <Clock3 size={13} />
                          {question.time}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                    >
                      উত্তর দিন
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Availability */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-text">
                আপনার Availability
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                শিক্ষার্থীরা কখন আপনার সাহায্য পেতে পারে।
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-primary">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <p className="font-semibold text-text">
                    Available
                  </p>

                  <p className="text-sm text-gray-500">
                    Sat – Thu
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  ["Saturday", "4:00 PM – 7:00 PM"],
                  ["Sunday", "4:00 PM – 7:00 PM"],
                  ["Monday", "5:00 PM – 8:00 PM"],
                  ["Tuesday", "5:00 PM – 8:00 PM"],
                ].map(([day, time]) => (
                  <div
                    key={day}
                    className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <span className="text-sm text-gray-600">
                      {day}
                    </span>

                    <span className="text-xs font-medium text-primary">
                      {time}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="mt-5 w-full rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-text transition hover:bg-background"
              >
                Availability পরিবর্তন করুন
              </button>
            </div>
          </section>
        </div>

        {/* Uploaded Lessons */}
        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-text">
                আপনার Lessons
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                আপনি যেসব শিক্ষা উপকরণ তৈরি করেছেন।
              </p>
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-text hover:bg-background"
            >
              <Plus size={16} />
              নতুন Lesson
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {lessons.map((lesson) => (
              <div
                key={lesson.title}
                className="rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {lesson.type === "ভিডিও" ? (
                      <Video size={21} />
                    ) : lesson.type === "PDF" ? (
                      <BookOpen size={21} />
                    ) : (
                      <Clock3 size={21} />
                    )}
                  </div>

                  <span className="rounded-full bg-background px-3 py-1 text-xs font-medium text-gray-600">
                    {lesson.type}
                  </span>
                </div>

                <h3 className="font-semibold text-text">
                  {lesson.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {lesson.subject} · {lesson.className}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {lesson.students} শিক্ষার্থী
                  </span>

                  <span className="flex items-center gap-1 text-green-600">
                    <CheckCircle2 size={14} />
                    Published
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-8 rounded-2xl bg-primary p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                আরও শিক্ষার্থীকে শেখাতে প্রস্তুত?
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
                সহজ ভাষায় lesson তৈরি করুন, শিক্ষার্থীদের প্রশ্নের
                উত্তর দিন এবং গ্রামের শিক্ষার্থীদের শেখার সুযোগ বাড়াতে
                সাহায্য করুন।
              </p>
            </div>

            <Link
              to="/learn"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:bg-gray-100"
            >
              Learning Library
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}