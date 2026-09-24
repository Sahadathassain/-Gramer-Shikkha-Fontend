import React from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Flame,
  GraduationCap,
  MessageCircle,
  PlayCircle,
  Target,
  Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const subjects = [
  {
    name: "গণিত",
    progress: 68,
    lessons: 24,
    completed: 16,
  },
  {
    name: "বিজ্ঞান",
    progress: 52,
    lessons: 20,
    completed: 10,
  },
  {
    name: "ইংরেজি",
    progress: 40,
    lessons: 18,
    completed: 7,
  },
  {
    name: "বাংলা",
    progress: 76,
    lessons: 16,
    completed: 12,
  },
];

const recentLessons = [
  {
    id: 1,
    title: "দ্বিঘাত সমীকরণ",
    subject: "গণিত",
    type: "ভিডিও",
    icon: PlayCircle,
    progress: 75,
  },
  {
    id: 2,
    title: "পদার্থের অবস্থা",
    subject: "বিজ্ঞান",
    type: "PDF",
    icon: FileText,
    progress: 45,
  },
  {
    id: 3,
    title: "Parts of Speech",
    subject: "ইংরেজি",
    type: "ভিডিও",
    icon: PlayCircle,
    progress: 30,
  },
];

export default function StudentDashboard() {
  const { user, userProfile } = useAuth();

  const studentName =
    user?.displayName ||
    userProfile?.name ||
    "শিক্ষার্থী";

  return (
    <div className="min-h-screen bg-background">

      {/* ======================================
          Header
      ======================================= */}

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <GraduationCap size={18} />
                Student Dashboard
              </div>

              <h1 className="mt-2 text-3xl font-bold text-text sm:text-4xl">
                আসসালামু আলাইকুম, {studentName} 👋
              </h1>

              <p className="mt-2 text-text/60">
                আজকের পড়াশোনা শুরু করার জন্য প্রস্তুত?
              </p>
            </div>

            <Link
              to="/learn"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-white transition hover:bg-primary/90"
            >
              <BookOpen size={19} />
              Learning Library
            </Link>

          </div>

        </div>
      </section>

      {/* ======================================
          Main
      ======================================= */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* ==================================
            Stats
        =================================== */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            icon={BookOpen}
            label="Completed Lessons"
            value="45"
            description="এই মাসে"
          />

          <StatCard
            icon={Clock3}
            label="Study Time"
            value="18h 40m"
            description="এই মাসে"
          />

          <StatCard
            icon={Target}
            label="Quiz Score"
            value="78%"
            description="গড় স্কোর"
          />

          <StatCard
            icon={Flame}
            label="Learning Streak"
            value="7 days"
            description="চলমান"
          />

        </div>

        {/* ==================================
            Continue Learning + Progress
        =================================== */}

        <div className="mt-8 grid gap-6 lg:grid-cols-3">

          {/* Continue Learning */}

          <div className="rounded-2xl border border-border bg-white p-6 lg:col-span-2">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-xl font-bold text-text">
                  Continue Learning
                </h2>

                <p className="mt-1 text-sm text-text/55">
                  যেখানে শেষ করেছিলেন সেখান থেকেই শুরু করুন।
                </p>
              </div>

              <Link
                to="/learn"
                className="hidden items-center gap-1 text-sm font-bold text-primary sm:flex"
              >
                সব দেখুন
                <ArrowRight size={16} />
              </Link>

            </div>

            <div className="mt-6 rounded-2xl bg-background p-5">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                  <PlayCircle size={24} />
                </div>

                <div className="min-w-0 flex-1">

                  <div className="flex flex-wrap items-center justify-between gap-2">

                    <div>
                      <p className="text-xs font-semibold text-primary">
                        গণিত
                      </p>

                      <h3 className="mt-1 text-lg font-bold text-text">
                        দ্বিঘাত সমীকরণ
                      </h3>
                    </div>

                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      75% complete
                    </span>

                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: "75%" }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                    <span className="text-xs text-text/50">
                      Lesson 6 of 8
                    </span>

                    <Link
                      to="/learn/lesson?id=1"
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white"
                    >
                      Continue
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Daily Goal */}

          <div className="rounded-2xl border border-border bg-primary p-6 text-white">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
              <Target size={22} />
            </div>

            <h2 className="mt-5 text-xl font-bold">
              Today's Goal
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/70">
              আজ ৩টি lesson complete করুন।
            </p>

            <div className="mt-6">

              <div className="flex items-center justify-between text-sm">
                <span>Progress</span>
                <span className="font-bold">
                  2 / 3
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white"
                  style={{ width: "66%" }}
                />
              </div>

            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-white/75">
              <CheckCircle2 size={17} />
              আর মাত্র ১টি lesson!
            </div>

          </div>

        </div>

        {/* ==================================
            Subject Progress
        =================================== */}

        <section className="mt-8">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-xl font-bold text-text">
                Subject Progress
              </h2>

              <p className="mt-1 text-sm text-text/55">
                প্রতিটি বিষয়ে আপনার অগ্রগতি
              </p>
            </div>

          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {subjects.map((subject) => (
              <div
                key={subject.name}
                className="rounded-2xl border border-border bg-white p-5"
              >

                <div className="flex items-center justify-between">

                  <h3 className="font-bold text-text">
                    {subject.name}
                  </h3>

                  <span className="text-sm font-bold text-primary">
                    {subject.progress}%
                  </span>

                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{
                      width: `${subject.progress}%`,
                    }}
                  />
                </div>

                <p className="mt-3 text-xs text-text/50">
                  {subject.completed} / {subject.lessons} lessons
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* ==================================
            Recent Lessons
        =================================== */}

        <section className="mt-8">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-xl font-bold text-text">
                Recent Lessons
              </h2>

              <p className="mt-1 text-sm text-text/55">
                আপনার সাম্প্রতিক পড়াশোনা
              </p>
            </div>

            <Link
              to="/learn"
              className="flex items-center gap-1 text-sm font-bold text-primary"
            >
              Browse lessons
              <ArrowRight size={16} />
            </Link>

          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">

            {recentLessons.map((lesson) => {
              const Icon = lesson.icon;

              return (
                <Link
                  key={lesson.id}
                  to={`/learn/lesson?id=${lesson.id}`}
                  className="group rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
                >

                  <div className="flex items-start justify-between">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={22} />
                    </div>

                    <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-text/55">
                      {lesson.type}
                    </span>

                  </div>

                  <p className="mt-5 text-xs font-semibold text-primary">
                    {lesson.subject}
                  </p>

                  <h3 className="mt-1 text-lg font-bold text-text">
                    {lesson.title}
                  </h3>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{
                        width: `${lesson.progress}%`,
                      }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-text/50">
                      {lesson.progress}% complete
                    </span>

                    <span className="font-bold text-primary group-hover:underline">
                      Continue →
                    </span>
                  </div>

                </Link>
              );
            })}

          </div>

        </section>

        {/* ==================================
            Quick Actions
        =================================== */}

        <section className="mt-8">

          <h2 className="text-xl font-bold text-text">
            Quick Actions
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <QuickAction
              to="/learn"
              icon={BookOpen}
              title="Learn"
              description="নতুন lesson শুরু করুন"
            />

            <QuickAction
              to="/offline"
              icon={Download}
              title="Offline"
              description="Downloaded content দেখুন"
            />

            <QuickAction
              to="/teacher"
              icon={MessageCircle}
              title="Ask a Teacher"
              description="শিক্ষকের কাছে প্রশ্ন করুন"
            />

            <QuickAction
              to="/scholarships"
              icon={Trophy}
              title="Scholarships"
              description="বৃত্তির সুযোগ দেখুন"
            />

          </div>

        </section>

      </main>
    </div>
  );
}

/* ==========================================
   Stat Card
========================================== */

function StatCard({
  icon: Icon,
  label,
  value,
  description,
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5">

      <div className="flex items-center justify-between">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={22} />
        </div>

      </div>

      <p className="mt-5 text-sm text-text/55">
        {label}
      </p>

      <div className="mt-1 flex items-end gap-2">

        <span className="text-2xl font-bold text-text">
          {value}
        </span>

      </div>

      <p className="mt-1 text-xs text-text/45">
        {description}
      </p>

    </div>
  );
}

/* ==========================================
   Quick Action
========================================== */

function QuickAction({
  to,
  icon: Icon,
  title,
  description,
}) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
    >

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
        <Icon size={21} />
      </div>

      <h3 className="mt-4 font-bold text-text">
        {title}
      </h3>

      <p className="mt-1 text-sm text-text/55">
        {description}
      </p>

    </Link>
  );
}