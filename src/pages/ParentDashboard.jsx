import React from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  MapPin,
  MessageCircle,
  Target,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const subjects = [
  {
    name: "গণিত",
    progress: 68,
    completed: 16,
    total: 24,
  },
  {
    name: "বিজ্ঞান",
    progress: 52,
    completed: 10,
    total: 20,
  },
  {
    name: "ইংরেজি",
    progress: 40,
    completed: 7,
    total: 18,
  },
  {
    name: "বাংলা",
    progress: 76,
    completed: 12,
    total: 16,
  },
];

const recentActivity = [
  {
    title: "দ্বিঘাত সমীকরণ",
    subject: "গণিত",
    time: "আজ, ৬:৩০ PM",
    status: "Lesson completed",
  },
  {
    title: "পদার্থের অবস্থা",
    subject: "বিজ্ঞান",
    time: "গতকাল, ৭:১৫ PM",
    status: "Lesson started",
  },
  {
    title: "Parts of Speech",
    subject: "ইংরেজি",
    time: "গতকাল, ৫:৪৫ PM",
    status: "Quiz completed",
  },
];

export default function ParentDashboard() {
  const { user, userProfile } = useAuth();

  const parentName =
    user?.displayName ||
    userProfile?.name ||
    "অভিভাবক";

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
                <UserRound size={18} />
                Parent Dashboard
              </div>

              <h1 className="mt-2 text-3xl font-bold text-text sm:text-4xl">
                আসসালামু আলাইকুম, {parentName} 👋
              </h1>

              <p className="mt-2 text-text/60">
                আপনার সন্তানের শেখার অগ্রগতি এক নজরে দেখুন।
              </p>
            </div>

            <div className="flex flex-wrap gap-3">

              <Link
                to="/scholarships"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary/5"
              >
                <Award size={18} />
                Scholarships
              </Link>

              <Link
                to="/centers"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary/90"
              >
                <MapPin size={18} />
                Learning Centers
              </Link>

            </div>

          </div>

        </div>
      </section>

      {/* ======================================
          Main
      ======================================= */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* ==================================
            Child Overview
        =================================== */}

        <section className="rounded-2xl border border-border bg-white p-6">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-white">
                র
              </div>

              <div>
                <p className="text-xs font-semibold text-primary">
                  Your Child
                </p>

                <h2 className="mt-1 text-xl font-bold text-text">
                  শিক্ষার্থী
                </h2>

                <p className="mt-1 text-sm text-text/50">
                  Class 9 • Bangladesh Curriculum
                </p>
              </div>

            </div>

            <div className="flex items-center gap-2 rounded-xl bg-background px-4 py-3">
              <TrendingUp
                size={19}
                className="text-primary"
              />

              <div>
                <p className="text-xs text-text/50">
                  Overall Progress
                </p>

                <p className="text-lg font-bold text-primary">
                  59%
                </p>
              </div>
            </div>

          </div>

        </section>

        {/* ==================================
            Stats
        =================================== */}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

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
            label="Average Quiz"
            value="78%"
            description="গড় স্কোর"
          />

          <StatCard
            icon={CheckCircle2}
            label="Attendance"
            value="92%"
            description="এই মাসে"
          />

        </div>

        {/* ==================================
            Progress + Performance
        =================================== */}

        <div className="mt-8 grid gap-6 lg:grid-cols-3">

          {/* Subject Progress */}

          <section className="rounded-2xl border border-border bg-white p-6 lg:col-span-2">

            <div>
              <h2 className="text-xl font-bold text-text">
                Subject Progress
              </h2>

              <p className="mt-1 text-sm text-text/55">
                প্রতিটি বিষয়ে সন্তানের অগ্রগতি
              </p>
            </div>

            <div className="mt-6 space-y-5">

              {subjects.map((subject) => (
                <div key={subject.name}>

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="font-semibold text-text">
                        {subject.name}
                      </p>

                      <p className="mt-1 text-xs text-text/45">
                        {subject.completed} / {subject.total} lessons
                      </p>
                    </div>

                    <span className="text-sm font-bold text-primary">
                      {subject.progress}%
                    </span>

                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{
                        width: `${subject.progress}%`,
                      }}
                    />
                  </div>

                </div>
              ))}

            </div>

          </section>

          {/* Weekly Summary */}

          <section className="rounded-2xl border border-border bg-primary p-6 text-white">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
              <TrendingUp size={22} />
            </div>

            <h2 className="mt-5 text-xl font-bold">
              This Week
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/70">
              এই সপ্তাহের learning summary
            </p>

            <div className="mt-6 space-y-4">

              <SummaryItem
                label="Study Days"
                value="5 days"
              />

              <SummaryItem
                label="Lessons"
                value="12"
              />

              <SummaryItem
                label="Quiz Average"
                value="81%"
              />

              <SummaryItem
                label="Study Time"
                value="6h 25m"
              />

            </div>

          </section>

        </div>

        {/* ==================================
            Recent Activity
        =================================== */}

        <section className="mt-8 rounded-2xl border border-border bg-white p-6">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-xl font-bold text-text">
                Recent Activity
              </h2>

              <p className="mt-1 text-sm text-text/55">
                সন্তানের সাম্প্রতিক learning activity
              </p>
            </div>

            <Link
              to="/learn"
              className="flex items-center gap-1 text-sm font-bold text-primary"
            >
              Learning Library
              <ArrowRight size={16} />
            </Link>

          </div>

          <div className="mt-6 divide-y divide-border">

            {recentActivity.map((activity, index) => (
              <div
                key={`${activity.title}-${index}`}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {activity.status === "Quiz completed" ? (
                      <Target size={19} />
                    ) : (
                      <BookOpen size={19} />
                    )}
                  </div>

                  <div>
                    <p className="font-semibold text-text">
                      {activity.title}
                    </p>

                    <p className="mt-1 text-xs text-text/45">
                      {activity.subject} • {activity.time}
                    </p>
                  </div>

                </div>

                <span className="w-fit rounded-full bg-background px-3 py-1 text-xs font-semibold text-text/60">
                  {activity.status}
                </span>

              </div>
            ))}

          </div>

        </section>

        {/* ==================================
            Helpful Sections
        =================================== */}

        <section className="mt-8">

          <h2 className="text-xl font-bold text-text">
            Parent Resources
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <ResourceCard
              to="/scholarships"
              icon={Award}
              title="Scholarships"
              description="যোগ্য শিক্ষার্থীদের জন্য বৃত্তির সুযোগ দেখুন।"
            />

            <ResourceCard
              to="/centers"
              icon={MapPin}
              title="Learning Centers"
              description="কাছাকাছি learning center ও tutor directory দেখুন।"
            />

            <ResourceCard
              to="/teacher"
              icon={MessageCircle}
              title="Ask a Teacher"
              description="শিক্ষকের কাছে সন্তানের পড়াশোনা সম্পর্কে প্রশ্ন করুন।"
            />

          </div>

        </section>

        {/* ==================================
            Parent Note
        =================================== */}

        <section className="mt-8 rounded-2xl border border-primary/15 bg-primary/5 p-6">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <GraduationCap size={21} />
            </div>

            <div>

              <h2 className="font-bold text-text">
                সন্তানের শেখার ক্ষেত্রে আপনার ভূমিকা
              </h2>

              <p className="mt-2 text-sm leading-6 text-text/60">
                নিয়মিত learning progress দেখুন, প্রয়োজনে শিক্ষককে
                প্রশ্ন করুন এবং সন্তানের জন্য উপযুক্ত learning resources
                ব্যবহার করতে সাহায্য করুন।
              </p>

            </div>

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

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={22} />
      </div>

      <p className="mt-5 text-sm text-text/55">
        {label}
      </p>

      <p className="mt-1 text-2xl font-bold text-text">
        {value}
      </p>

      <p className="mt-1 text-xs text-text/45">
        {description}
      </p>

    </div>
  );
}

/* ==========================================
   Summary Item
========================================== */

function SummaryItem({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">

      <span className="text-sm text-white/65">
        {label}
      </span>

      <span className="text-sm font-bold">
        {value}
      </span>

    </div>
  );
}

/* ==========================================
   Resource Card
========================================== */

function ResourceCard({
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

      <p className="mt-2 text-sm leading-6 text-text/55">
        {description}
      </p>

      <div className="mt-4 flex items-center gap-1 text-sm font-bold text-primary">
        View
        <ArrowRight size={15} />
      </div>

    </Link>
  );
}