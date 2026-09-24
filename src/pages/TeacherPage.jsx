import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Search,
  Send,
  UserRound,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const teachers = [
  {
    id: 1,
    name: "মোঃ রাকিব হাসান",
    subject: "গণিত",
    classes: "৬–১০",
    experience: "৫+ বছর",
    availability: "উপলব্ধ",
    initials: "র",
  },
  {
    id: 2,
    name: "সাদিয়া রহমান",
    subject: "বিজ্ঞান",
    classes: "৬–১০",
    experience: "৪+ বছর",
    availability: "উপলব্ধ",
    initials: "স",
  },
  {
    id: 3,
    name: "তানভীর আহমেদ",
    subject: "ইংরেজি",
    classes: "৬–১০",
    experience: "৬+ বছর",
    availability: "পরে আসবেন",
    initials: "ত",
  },
];

const subjects = [
  "গণিত",
  "বিজ্ঞান",
  "ইংরেজি",
  "বাংলা",
];

export default function TeacherPage() {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("সব");
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
      const matchesSearch =
        teacher.name.toLowerCase().includes(search.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(search.toLowerCase());

      const matchesSubject =
        selectedSubject === "সব" ||
        teacher.subject === selectedSubject;

      return matchesSearch && matchesSubject;
    });
  }, [search, selectedSubject]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question.trim()) return;

    setSubmitted(true);
    setQuestion("");
  };

  return (
    <div className="min-h-screen bg-background text-text">

      {/* =========================
          HEADER
      ========================== */}
      <section className="border-b border-border bg-white">

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <div className="max-w-3xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
              <MessageCircle size={17} />
              Ask a Teacher
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              শিক্ষকের কাছে প্রশ্ন করুন
            </h1>

            <p className="mt-3 text-base leading-7 text-text/65 sm:text-lg">
              পড়াশোনার কোনো বিষয় বুঝতে সমস্যা হলে প্রশ্ন করুন। আমাদের
              শিক্ষকরা সহজভাবে বুঝিয়ে দিতে পারবেন।
            </p>

          </div>

        </div>

      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* =========================
            QUESTION BOX
        ========================== */}
        <section className="rounded-3xl bg-primary p-6 text-white sm:p-8">

          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">

            <div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <MessageCircle size={25} />
              </div>

              <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
                আপনার প্রশ্ন লিখুন
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-white/70">
                গণিতের কোনো সমস্যা, বিজ্ঞান বিষয়ক প্রশ্ন অথবা ইংরেজি
                ব্যাকরণ—যে কোনো শিক্ষামূলক প্রশ্ন করতে পারেন।
              </p>

              <div className="mt-6 space-y-3 text-sm">

                <div className="flex items-center gap-2 text-white/80">
                  <CheckCircle2 size={17} />
                  সহজ ভাষায় উত্তর
                </div>

                <div className="flex items-center gap-2 text-white/80">
                  <CheckCircle2 size={17} />
                  বিষয়ভিত্তিক শিক্ষক
                </div>

                <div className="flex items-center gap-2 text-white/80">
                  <CheckCircle2 size={17} />
                  প্রশ্ন পরে আবার দেখতে পারবেন
                </div>

              </div>

            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-5 text-text shadow-sm sm:p-6"
            >

              <label className="text-sm font-semibold">
                আপনার প্রশ্ন
              </label>

              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={6}
                placeholder="যেমন: ভগ্নাংশ যোগ করার নিয়মটা বুঝতে পারছি না..."
                className="mt-3 w-full resize-none rounded-xl border border-border bg-background p-4 text-sm leading-6 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">

                <select
                  className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                >
                  <option>বিষয় নির্বাচন করুন</option>
                  {subjects.map((subject) => (
                    <option key={subject}>{subject}</option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
                >
                  <Send size={17} />
                  প্রশ্ন পাঠান
                </button>

              </div>

              {submitted && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-3 text-sm font-semibold text-primary">
                  <CheckCircle2 size={17} />
                  আপনার প্রশ্নটি সফলভাবে পাঠানো হয়েছে।
                </div>
              )}

            </form>

          </div>

        </section>

        {/* =========================
            QUICK STATS
        ========================== */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Users size={22} />
              </div>

              <div>
                <p className="text-xs text-text/50">
                  শিক্ষক
                </p>
                <p className="text-xl font-bold">
                  ২০+
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BookOpen size={22} />
              </div>

              <div>
                <p className="text-xs text-text/50">
                  বিষয়
                </p>
                <p className="text-xl font-bold">
                  ৮+
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Clock3 size={22} />
              </div>

              <div>
                <p className="text-xs text-text/50">
                  উত্তর
                </p>
                <p className="text-xl font-bold">
                  ২৪ ঘণ্টার মধ্যে
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* =========================
            TEACHERS
        ========================== */}
        <section className="mt-10">

          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <h2 className="text-xl font-bold sm:text-2xl">
                আমাদের শিক্ষকরা
              </h2>

              <p className="mt-1 text-sm text-text/55">
                বিষয় অনুযায়ী একজন শিক্ষক নির্বাচন করুন।
              </p>

            </div>

            <div className="relative sm:w-64">

              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text/40"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="শিক্ষক খুঁজুন..."
                className="w-full rounded-xl border border-border bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary"
              />

            </div>

          </div>

          {/* Subject Filter */}
          <div className="mb-5 flex gap-2 overflow-x-auto pb-1">

            {["সব", ...subjects].map((subject) => (

              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedSubject === subject
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-text/60 hover:border-primary/30 hover:text-primary"
                }`}
              >
                {subject}
              </button>

            ))}

          </div>

          {filteredTeachers.length > 0 ? (

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

              {filteredTeachers.map((teacher) => {

                const available =
                  teacher.availability === "উপলব্ধ";

                return (
                  <article
                    key={teacher.id}
                    className="rounded-2xl border border-border bg-white p-5 transition hover:border-primary/30 hover:shadow-sm"
                  >

                    <div className="flex items-start gap-4">

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-white">
                        {teacher.initials}
                      </div>

                      <div className="min-w-0">

                        <h3 className="font-bold">
                          {teacher.name}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-primary">
                          {teacher.subject}
                        </p>

                      </div>

                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">

                      <div className="rounded-xl bg-background p-3">
                        <p className="text-xs text-text/45">
                          শ্রেণি
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          {teacher.classes}
                        </p>
                      </div>

                      <div className="rounded-xl bg-background p-3">
                        <p className="text-xs text-text/45">
                          অভিজ্ঞতা
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          {teacher.experience}
                        </p>
                      </div>

                    </div>

                    <div className="mt-4 flex items-center justify-between">

                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          available
                            ? "text-primary"
                            : "text-text/45"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            available
                              ? "bg-primary"
                              : "bg-text/30"
                          }`}
                        />

                        {teacher.availability}

                      </span>

                      <button
                        type="button"
                        disabled={!available}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                          available
                            ? "bg-primary text-white hover:bg-primary/90"
                            : "bg-background text-text/40"
                        }`}
                      >
                        প্রশ্ন করুন
                        <ArrowRight size={14} />
                      </button>

                    </div>

                  </article>
                );
              })}

            </div>

          ) : (

            <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-12 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <UserRound size={25} />
              </div>

              <h3 className="mt-4 font-bold">
                কোনো শিক্ষক পাওয়া যায়নি
              </h3>

              <p className="mt-2 text-sm text-text/55">
                অন্য বিষয় অথবা অন্য নাম দিয়ে খুঁজে দেখুন।
              </p>

            </div>

          )}

        </section>

        {/* =========================
            MY QUESTIONS
        ========================== */}
        <section className="mt-10 rounded-3xl border border-border bg-white p-6 sm:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <MessageCircle size={24} />
              </div>

              <div>

                <h2 className="font-bold">
                  আপনার প্রশ্ন ও উত্তর
                </h2>

                <p className="mt-1 text-sm leading-6 text-text/55">
                  ভবিষ্যতে আপনার করা প্রশ্ন এবং শিক্ষকদের উত্তর এখানে
                  দেখতে পারবেন।
                </p>

              </div>

            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-text/70 transition hover:border-primary/30 hover:text-primary"
            >
              আমার প্রশ্নগুলো
              <ArrowRight size={17} />
            </button>

          </div>

        </section>

        {/* =========================
            BACK TO LEARNING
        ========================== */}
        <div className="mt-8 text-center">

          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <BookOpen size={17} />
            আবার পড়াশোনায় ফিরে যান
          </Link>

        </div>

      </main>

    </div>
  );
}