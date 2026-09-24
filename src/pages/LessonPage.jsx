import React from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  Headphones,
  PlayCircle,
  Bookmark,
  MessageCircle,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

const lessons = {
  1: {
    className: "ষষ্ঠ শ্রেণি",
    subject: "গণিত",
    chapter: "অধ্যায় ১",
    title: "পূর্ণসংখ্যা",
    type: "PDF",
    duration: "১৫ মিনিট",
    description:
      "পূর্ণসংখ্যা কী, এর বিভিন্ন ধরন এবং দৈনন্দিন জীবনে পূর্ণসংখ্যার ব্যবহার সম্পর্কে সহজভাবে শিখুন।",
  },

  2: {
    className: "ষষ্ঠ শ্রেণি",
    subject: "বিজ্ঞান",
    chapter: "অধ্যায় ২",
    title: "উদ্ভিদ ও প্রাণী",
    type: "Video",
    duration: "১৮ মিনিট",
    description:
      "উদ্ভিদ ও প্রাণীর বৈশিষ্ট্য এবং তাদের পারস্পরিক পার্থক্য সহজভাবে বুঝে নিন।",
  },

  3: {
    className: "সপ্তম শ্রেণি",
    subject: "গণিত",
    chapter: "অধ্যায় ৩",
    title: "ভগ্নাংশ ও দশমিক",
    type: "PDF",
    duration: "২০ মিনিট",
    description:
      "ভগ্নাংশ ও দশমিক সংখ্যা কীভাবে বুঝতে, তুলনা করতে এবং ব্যবহার করতে হয় তা শিখুন।",
  },

  4: {
    className: "অষ্টম শ্রেণি",
    subject: "বিজ্ঞান",
    chapter: "অধ্যায় ১",
    title: "পদার্থের অবস্থা",
    type: "Video",
    duration: "২২ মিনিট",
    description:
      "কঠিন, তরল ও বায়বীয় পদার্থের বৈশিষ্ট্য এবং তাদের পরিবর্তন সম্পর্কে জানুন।",
  },

  5: {
    className: "নবম শ্রেণি",
    subject: "ইংরেজি",
    chapter: "Grammar",
    title: "Parts of Speech",
    type: "Audio",
    duration: "১২ মিনিট",
    description:
      "ইংরেজি বাক্যে Parts of Speech কীভাবে কাজ করে তা উদাহরণের মাধ্যমে শিখুন।",
  },

  6: {
    className: "দশম শ্রেণি",
    subject: "বাংলা",
    chapter: "অধ্যায় ৪",
    title: "বাংলা ব্যাকরণ",
    type: "PDF",
    duration: "১৬ মিনিট",
    description:
      "বাংলা ব্যাকরণের গুরুত্বপূর্ণ বিষয়গুলো উদাহরণসহ সহজভাবে অনুশীলন করুন।",
  },
};

const typeConfig = {
  PDF: {
    icon: FileText,
    label: "PDF Lesson",
  },

  Video: {
    icon: PlayCircle,
    label: "ভিডিও ক্লাস",
  },

  Audio: {
    icon: Headphones,
    label: "অডিও ক্লাস",
  },
};

export default function LessonPage() {
  const [searchParams] = useSearchParams();

  const lessonId = searchParams.get("id") || "1";

  const lesson = lessons[lessonId] || lessons[1];

  const TypeIcon = typeConfig[lesson.type].icon;

  return (
    <div className="min-h-screen bg-background text-text">

      {/* =========================
          TOP HEADER
      ========================== */}
      <section className="border-b border-border bg-white">

        <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6">

          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text/60 transition hover:text-primary"
          >
            <ArrowLeft size={18} />
            শেখার লাইব্রেরিতে ফিরে যান
          </Link>

        </div>

      </section>

      {/* =========================
          LESSON HEADER
      ========================== */}
      <section className="bg-white">

        <div className="mx-auto max-w-5xl px-4 pb-8 pt-6 sm:px-6">

          <div className="flex flex-wrap items-center gap-2 text-sm">

            <span className="font-semibold text-primary">
              {lesson.className}
            </span>

            <span className="text-text/30">
              /
            </span>

            <span className="text-text/55">
              {lesson.subject}
            </span>

            <span className="text-text/30">
              /
            </span>

            <span className="text-text/55">
              {lesson.chapter}
            </span>

          </div>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

            <div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {lesson.title}
              </h1>

              <p className="mt-3 max-w-2xl text-base leading-7 text-text/60">
                {lesson.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">

                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                  <TypeIcon size={14} />
                  {typeConfig[lesson.type].label}
                </span>

                <span className="rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-text/55">
                  {lesson.duration}
                </span>

              </div>

            </div>

            <button
              type="button"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold transition hover:border-primary/30 hover:text-primary"
            >
              <Bookmark size={17} />
              সংরক্ষণ করুন
            </button>

          </div>

        </div>

      </section>

      {/* =========================
          MAIN LESSON
      ========================== */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">

        {/* Lesson Viewer */}
        <section className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm">

          {lesson.type === "Video" && (

            <div className="aspect-video bg-primary">

              <div className="flex h-full flex-col items-center justify-center px-6 text-center text-white">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
                  <PlayCircle size={42} />
                </div>

                <h2 className="mt-5 text-xl font-bold">
                  ভিডিও ক্লাস
                </h2>

                <p className="mt-2 max-w-md text-sm text-white/70">
                  ভিডিও কনটেন্ট এখানে যুক্ত হবে।
                </p>

                <button
                  type="button"
                  className="mt-5 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-primary"
                >
                  ▶ ক্লাস শুরু করুন
                </button>

              </div>

            </div>

          )}

          {lesson.type === "Audio" && (

            <div className="px-6 py-14 text-center sm:px-10">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Headphones size={38} />
              </div>

              <h2 className="mt-5 text-xl font-bold">
                অডিও ক্লাস
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text/55">
                এই পাঠটি অডিও আকারে শুনুন এবং প্রয়োজন হলে পরে Offline-এও
                শুনতে পারবেন।
              </p>

              <div className="mx-auto mt-7 max-w-xl rounded-2xl bg-background p-4">

                <div className="flex items-center gap-3">

                  <button
                    type="button"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                  >
                    ▶
                  </button>

                  <div className="flex-1">

                    <div className="h-2 overflow-hidden rounded-full bg-border">

                      <div className="h-full w-[25%] rounded-full bg-primary" />

                    </div>

                    <div className="mt-2 flex justify-between text-xs text-text/45">
                      <span>03:00</span>
                      <span>{lesson.duration}</span>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          )}

          {lesson.type === "PDF" && (

            <div className="min-h-[420px] bg-background p-5 sm:p-10">

              <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-10">

                <div className="flex items-center gap-3 border-b border-border pb-5">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <FileText size={25} />
                  </div>

                  <div>
                    <h2 className="font-bold">
                      {lesson.title}
                    </h2>

                    <p className="text-xs text-text/50">
                      {lesson.chapter} • PDF Lesson
                    </p>
                  </div>

                </div>

                <div className="py-8">

                  <h3 className="text-xl font-bold">
                    পাঠের মূল বিষয়
                  </h3>

                  <p className="mt-4 leading-8 text-text/65">
                    এই জায়গায় প্রকৃত পাঠের PDF content অথবা PDF viewer
                    যুক্ত করা হবে। বর্তমানে এটি lesson interface-এর
                    একটি preview।
                  </p>

                  <div className="mt-6 rounded-2xl bg-background p-5">

                    <h4 className="font-bold">
                      কী শিখবেন?
                    </h4>

                    <ul className="mt-4 space-y-3 text-sm text-text/65">

                      <li className="flex gap-2">
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-primary"
                        />
                        বিষয়টির মূল ধারণা বুঝতে পারবেন
                      </li>

                      <li className="flex gap-2">
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-primary"
                        />
                        গুরুত্বপূর্ণ উদাহরণগুলো অনুশীলন করতে পারবেন
                      </li>

                      <li className="flex gap-2">
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-primary"
                        />
                        নিজের গতিতে পাঠটি সম্পন্ন করতে পারবেন
                      </li>

                    </ul>

                  </div>

                </div>

              </div>

            </div>

          )}

        </section>

        {/* =========================
            ACTIONS
        ========================== */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">

          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold transition hover:border-primary/30 hover:text-primary"
          >
            <Download size={18} />
            Offline-এর জন্য ডাউনলোড
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            <CheckCircle2 size={18} />
            পাঠ সম্পন্ন করেছি
          </button>

        </div>

        {/* =========================
            ASK TEACHER
        ========================== */}
        <section className="mt-8 rounded-3xl border border-border bg-white p-6 sm:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <MessageCircle size={24} />
              </div>

              <div>

                <h2 className="font-bold">
                  বুঝতে সমস্যা হচ্ছে?
                </h2>

                <p className="mt-1 text-sm leading-6 text-text/55">
                  কোনো প্রশ্ন থাকলে একজন শিক্ষকের কাছে প্রশ্ন করুন।
                </p>

              </div>

            </div>

            <Link
              to="/teacher"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90"
            >
              শিক্ষককে জিজ্ঞাসা করুন
              <ArrowRight size={17} />
            </Link>

          </div>

        </section>

        {/* =========================
            NEXT STEP
        ========================== */}
        <section className="mt-8 rounded-3xl bg-primary p-6 text-white sm:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-sm font-semibold text-white/60">
                পরবর্তী ধাপ
              </p>

              <h2 className="mt-1 text-xl font-bold">
                পাঠ শেষ হলে Quiz দিন
              </h2>

              <p className="mt-2 text-sm text-white/70">
                আপনি যা শিখেছেন তা কতটা বুঝেছেন তা যাচাই করুন।
              </p>

            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition hover:bg-background"
            >
              Quiz শুরু করুন
              <ArrowRight size={17} />
            </button>

          </div>

        </section>

      </main>
    </div>
  );
}