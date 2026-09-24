import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  FileText,
  PlayCircle,
  Headphones,
  Download,
  Search,
  Filter,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const classes = [
  {
    id: "6",
    label: "ষষ্ঠ শ্রেণি",
  },
  {
    id: "7",
    label: "সপ্তম শ্রেণি",
  },
  {
    id: "8",
    label: "অষ্টম শ্রেণি",
  },
  {
    id: "9",
    label: "নবম শ্রেণি",
  },
  {
    id: "10",
    label: "দশম শ্রেণি",
  },
];

const subjects = [
  {
    id: "math",
    name: "গণিত",
    description: "সহজভাবে গণিত শিখুন",
    icon: "∑",
  },
  {
    id: "science",
    name: "বিজ্ঞান",
    description: "বুঝে শিখুন, মুখস্থ নয়",
    icon: "⚗",
  },
  {
    id: "english",
    name: "ইংরেজি",
    description: "ইংরেজি ও ব্যাকরণ",
    icon: "A",
  },
  {
    id: "bangla",
    name: "বাংলা",
    description: "ভাষা ও সাহিত্য",
    icon: "অ",
  },
];

const lessons = [
  {
    id: 1,
    classId: "6",
    subject: "math",
    title: "পূর্ণসংখ্যা",
    chapter: "অধ্যায় ১",
    type: "PDF",
    duration: "১৫ মিনিট",
    progress: 70,
  },
  {
    id: 2,
    classId: "6",
    subject: "science",
    title: "উদ্ভিদ ও প্রাণী",
    chapter: "অধ্যায় ২",
    type: "Video",
    duration: "১৮ মিনিট",
    progress: 40,
  },
  {
    id: 3,
    classId: "7",
    subject: "math",
    title: "ভগ্নাংশ ও দশমিক",
    chapter: "অধ্যায় ৩",
    type: "PDF",
    duration: "২০ মিনিট",
    progress: 0,
  },
  {
    id: 4,
    classId: "8",
    subject: "science",
    title: "পদার্থের অবস্থা",
    chapter: "অধ্যায় ১",
    type: "Video",
    duration: "২২ মিনিট",
    progress: 0,
  },
  {
    id: 5,
    classId: "9",
    subject: "english",
    title: "Parts of Speech",
    chapter: "Grammar",
    type: "Audio",
    duration: "১২ মিনিট",
    progress: 25,
  },
  {
    id: 6,
    classId: "10",
    subject: "bangla",
    title: "বাংলা ব্যাকরণ",
    chapter: "অধ্যায় ৪",
    type: "PDF",
    duration: "১৬ মিনিট",
    progress: 0,
  },
];

const typeConfig = {
  PDF: {
    icon: FileText,
    label: "PDF",
  },
  Video: {
    icon: PlayCircle,
    label: "ভিডিও",
  },
  Audio: {
    icon: Headphones,
    label: "অডিও",
  },
};

export default function LearnPage() {
  const [selectedClass, setSelectedClass] = useState("6");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [search, setSearch] = useState("");

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const matchesClass = lesson.classId === selectedClass;

      const matchesSubject =
        selectedSubject === "all" ||
        lesson.subject === selectedSubject;

      const matchesSearch =
        lesson.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        lesson.chapter
          .toLowerCase()
          .includes(search.toLowerCase());

      return (
        matchesClass &&
        matchesSubject &&
        matchesSearch
      );
    });
  }, [selectedClass, selectedSubject, search]);

  const selectedClassLabel =
    classes.find((item) => item.id === selectedClass)?.label || "";

  return (
    <div className="min-h-screen bg-background text-text">

      {/* =========================
          HEADER
      ========================== */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <div className="max-w-3xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              <BookOpen size={17} />
              শেখার লাইব্রেরি
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              আজ কী শিখতে চান?
            </h1>

            <p className="mt-3 text-base leading-7 text-text/65 sm:text-lg">
              আপনার শ্রেণি নির্বাচন করুন এবং সহজভাবে পড়াশোনা শুরু করুন।
            </p>

          </div>

          {/* Search */}
          <div className="mt-7 max-w-2xl">
            <div className="relative">

              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text/40"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="কোনো অধ্যায় বা বিষয় খুঁজুন..."
                className="w-full rounded-2xl border border-border bg-background py-3.5 pl-12 pr-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />

            </div>
          </div>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* =========================
            CLASS SELECTION
        ========================== */}
        <section>

          <div className="mb-4 flex items-center justify-between gap-3">

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                আপনার শ্রেণি
              </h2>

              <p className="mt-1 text-sm text-text/55">
                আপনার শ্রেণির পাঠগুলো দেখুন
              </p>
            </div>

            <div className="hidden items-center gap-2 text-sm text-text/50 sm:flex">
              <Filter size={16} />
              Class নির্বাচন করুন
            </div>

          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">

            {classes.map((item) => {

              const active = selectedClass === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedClass(item.id);
                    setSelectedSubject("all");
                  }}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-primary bg-primary text-white shadow-sm"
                      : "border-border bg-white hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >

                  <div
                    className={`text-xs font-medium ${
                      active
                        ? "text-white/70"
                        : "text-text/45"
                    }`}
                  >
                    Class {item.id}
                  </div>

                  <div className="mt-1 font-bold">
                    {item.label}
                  </div>

                </button>
              );
            })}

          </div>

        </section>

        {/* =========================
            SUBJECTS
        ========================== */}
        <section className="mt-10">

          <div className="mb-4">

            <h2 className="text-xl font-bold sm:text-2xl">
              বিষয়
            </h2>

            <p className="mt-1 text-sm text-text/55">
              কোন বিষয়ে পড়তে চান?
            </p>

          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

            {/* ALL SUBJECTS */}
            <button
              onClick={() => setSelectedSubject("all")}
              className={`rounded-2xl border p-4 text-left transition ${
                selectedSubject === "all"
                  ? "border-primary bg-primary/10"
                  : "border-border bg-white hover:border-primary/40"
              }`}
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
                সব
              </div>

              <h3 className="mt-3 font-bold">
                সব বিষয়
              </h3>

              <p className="mt-1 text-xs text-text/55">
                সকল পাঠ দেখুন
              </p>

            </button>

            {/* SUBJECT CARDS */}
            {subjects.map((subject) => {

              const active =
                selectedSubject === subject.id;

              return (
                <button
                  key={subject.id}
                  onClick={() =>
                    setSelectedSubject(subject.id)
                  }
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-primary bg-primary/10"
                      : "border-border bg-white hover:border-primary/40"
                  }`}
                >

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-background text-xl font-bold text-primary">
                    {subject.icon}
                  </div>

                  <h3 className="mt-3 font-bold">
                    {subject.name}
                  </h3>

                  <p className="mt-1 text-xs text-text/55">
                    {subject.description}
                  </p>

                </button>
              );
            })}

          </div>

        </section>

        {/* =========================
            LESSONS
        ========================== */}
        <section className="mt-10">

          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

            <div>

              <div className="flex items-center gap-2">

                <h2 className="text-xl font-bold sm:text-2xl">
                  {selectedClassLabel} এর পাঠ
                </h2>

                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {filteredLessons.length} পাঠ
                </span>

              </div>

              <p className="mt-1 text-sm text-text/55">
                পড়ুন, দেখুন, শুনুন এবং পরে Offline-এও শিখুন।
              </p>

            </div>

          </div>

          {filteredLessons.length > 0 ? (

            <div className="grid gap-4 lg:grid-cols-2">

              {filteredLessons.map((lesson) => {

                const subject = subjects.find(
                  (item) =>
                    item.id === lesson.subject
                );

                const TypeIcon =
                  typeConfig[lesson.type].icon;

                return (
                  <article
                    key={lesson.id}
                    className="group rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-sm"
                  >

                    {/* Lesson Header */}
                    <div className="flex items-start justify-between gap-4">

                      <div className="flex min-w-0 gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl font-bold text-primary">
                          {subject?.icon}
                        </div>

                        <div className="min-w-0">

                          <div className="mb-1 flex flex-wrap items-center gap-2">

                            <span className="text-xs font-semibold text-primary">
                              {subject?.name}
                            </span>

                            <span className="text-xs text-text/35">
                              •
                            </span>

                            <span className="text-xs text-text/50">
                              {lesson.chapter}
                            </span>

                          </div>

                          <h3 className="text-lg font-bold">
                            {lesson.title}
                          </h3>

                          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-text/55">

                            <span className="flex items-center gap-1">
                              <TypeIcon size={14} />
                              {typeConfig[lesson.type].label}
                            </span>

                            <span>
                              {lesson.duration}
                            </span>

                          </div>

                        </div>

                      </div>

                      <ChevronRight
                        size={20}
                        className="shrink-0 text-text/25 transition group-hover:text-primary"
                      />

                    </div>

                    {/* Progress */}
                    {lesson.progress > 0 && (

                      <div className="mt-5">

                        <div className="mb-2 flex items-center justify-between text-xs">

                          <span className="flex items-center gap-1.5 font-medium text-text/55">

                            <CheckCircle2
                              size={14}
                              className="text-primary"
                            />

                            অগ্রগতি

                          </span>

                          <span className="font-semibold text-primary">
                            {lesson.progress}%
                          </span>

                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-background">

                          <div
                            className="h-full rounded-full bg-primary"
                            style={{
                              width: `${lesson.progress}%`,
                            }}
                          />

                        </div>

                      </div>

                    )}

                    {/* Buttons */}
                    <div className="mt-5 flex flex-col gap-2 sm:flex-row">

                      <Link
                        to={`/learn/lesson?id=${lesson.id}`}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
                      >

                        <BookOpen size={17} />

                        {lesson.progress > 0
                          ? "আবার পড়ুন"
                          : "শুরু করুন"}

                      </Link>

                      <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-text transition hover:border-primary/30 hover:text-primary"
                      >

                        <Download size={17} />

                        Offline

                      </button>

                    </div>

                  </article>
                );
              })}

            </div>

          ) : (

            /* NO RESULTS */
            <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-12 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpen size={26} />
              </div>

              <h3 className="mt-4 text-lg font-bold">
                কোনো পাঠ পাওয়া যায়নি
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text/55">
                অন্য কোনো বিষয় নির্বাচন করুন অথবা সার্চ পরিবর্তন করে আবার চেষ্টা করুন।
              </p>

              <button
                onClick={() => {
                  setSelectedSubject("all");
                  setSearch("");
                }}
                className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
              >
                সব পাঠ দেখুন
              </button>

            </div>

          )}

        </section>

        {/* =========================
            OFFLINE BANNER
        ========================== */}
        <section className="mt-10 overflow-hidden rounded-3xl bg-primary p-6 text-white sm:p-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="max-w-2xl">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">

                <Download size={15} />

                Offline Learning

              </div>

              <h2 className="text-2xl font-bold sm:text-3xl">
                ইন্টারনেট না থাকলেও পড়াশোনা চালিয়ে যান
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
                প্রয়োজনীয় PDF, অডিও ও অন্যান্য শিক্ষার উপকরণ আগে থেকেই ডাউনলোড করে রাখুন।
              </p>

            </div>

            <Link
              to="/offline"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition hover:bg-background"
            >

              Offline Downloads

              <ArrowRight size={17} />

            </Link>

          </div>

        </section>

      </main>

    </div>
  );
}