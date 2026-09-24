import React from "react";
import {
  ArrowRight,
  BookOpen,
  Download,
  MessageCircle,
  GraduationCap,
  Award,
  MapPin,
  PlayCircle,
  FileText,
  Headphones,
  CheckCircle2,
  WifiOff,
  Users,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const classes = [
  {
    className: "Class 6",
    bangla: "ষষ্ঠ শ্রেণি",
    subjects: "৮+ বিষয়",
  },
  {
    className: "Class 7",
    bangla: "সপ্তম শ্রেণি",
    subjects: "৮+ বিষয়",
  },
  {
    className: "Class 8",
    bangla: "অষ্টম শ্রেণি",
    subjects: "৮+ বিষয়",
  },
  {
    className: "Class 9",
    bangla: "নবম শ্রেণি",
    subjects: "১০+ বিষয়",
  },
  {
    className: "Class 10",
    bangla: "দশম শ্রেণি",
    subjects: "১০+ বিষয়",
  },
];

const subjects = [
  {
    name: "গণিত",
    description: "ধাপে ধাপে সহজভাবে শিখুন",
    icon: "∑",
  },
  {
    name: "বিজ্ঞান",
    description: "বুঝে শিখুন, মুখস্থ নয়",
    icon: "⚗",
  },
  {
    name: "ইংরেজি",
    description: "ভাষা ও ব্যাকরণ অনুশীলন",
    icon: "A",
  },
  {
    name: "বাংলা",
    description: "ভাষা, সাহিত্য ও ব্যাকরণ",
    icon: "অ",
  },
];

const learningFeatures = [
  {
    icon: FileText,
    title: "PDF নোট",
    description: "পাঠের গুরুত্বপূর্ণ বিষয়গুলো PDF হিসেবে পড়ুন ও সংরক্ষণ করুন।",
  },
  {
    icon: PlayCircle,
    title: "ভিডিও ক্লাস",
    description: "কম ডেটায় তৈরি সহজ ও পরিষ্কার ভিডিও ক্লাস দেখুন।",
  },
  {
    icon: Headphones,
    title: "অডিও শেখা",
    description: "ইন্টারনেট বা স্ক্রিনের সীমাবদ্ধতা থাকলেও অডিওতে শিখুন।",
  },
  {
    icon: Download,
    title: "Offline Learning",
    description: "আগে থেকে ডাউনলোড করে পরে ইন্টারনেট ছাড়াই পড়ুন।",
  },
];

const reasons = [
  "সহজ ও পরিষ্কার বাংলা ভাষায় শেখার সুযোগ",
  "কম ডেটা ব্যবহার করে পড়াশোনা",
  "PDF, অডিও ও ভিডিও—একাধিক শেখার মাধ্যম",
  "অফলাইনে পড়াশোনার সুবিধা",
  "শিক্ষকের কাছে সরাসরি প্রশ্ন করার সুযোগ",
  "স্কলারশিপ ও স্থানীয় শিক্ষা কেন্দ্রের তথ্য",
];

export default function HomePage() {
  return (
    <div className="bg-background text-text">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative overflow-hidden border-b border-border">
        {/* Decorative Bangladesh-inspired shapes */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">

          {/* Hero Content */}

          <div className="relative">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
              <GraduationCap size={17} />
              <span>বাংলাদেশের শিক্ষার্থীদের জন্য</span>
            </div>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              গ্রামের প্রতিটি শিক্ষার্থীর জন্য{" "}
              <span className="text-primary">মানসম্মত শিক্ষা</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-text/70 sm:text-lg">
              ইন্টারনেট থাকুক বা না থাকুক—শেখা চলবে।
              সহজ ভাষায় ক্লাস, নোট, অনুশীলন এবং শিক্ষকের সহায়তা
              এখন এক জায়গায়।
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/learn"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-primary/90"
              >
                পড়াশোনা শুরু করুন
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/offline"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary/5"
              >
                <Download size={18} />
                Offline পড়াশোনা
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-text/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-primary" />
                বিনামূল্যে শুরু করুন
              </div>

              <div className="flex items-center gap-2">
                <WifiOff size={17} className="text-accent" />
                Offline-friendly
              </div>
            </div>
          </div>

          {/* Hero Learning Card */}

          <div className="relative">
            <div className="rounded-3xl border border-border bg-white p-5 shadow-xl sm:p-7">

              <div className="flex items-center justify-between border-b border-border pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    আজকের পড়াশোনা
                  </p>

                  <h2 className="mt-1 text-xl font-bold">
                    আপনার শেখার যাত্রা
                  </h2>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
                  <BookOpen size={21} />
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-background p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text/60">
                      ষষ্ঠ শ্রেণি
                    </p>

                    <h3 className="mt-1 font-bold">
                      গণিত — সংখ্যা
                    </h3>
                  </div>

                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    ৪০%
                  </span>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-border">
                  <div className="h-full w-[40%] rounded-full bg-primary" />
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-text/60">
                  <span>৪ / ১০ পাঠ সম্পন্ন</span>
                  <span>চলমান</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">

                <div className="rounded-2xl border border-border p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FileText size={18} />
                  </div>

                  <p className="mt-3 text-sm font-bold">
                    PDF Notes
                  </p>

                  <p className="mt-1 text-xs text-text/60">
                    যেকোনো সময় পড়ুন
                  </p>
                </div>

                <div className="rounded-2xl border border-border p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Headphones size={18} />
                  </div>

                  <p className="mt-3 text-sm font-bold">
                    Audio
                  </p>

                  <p className="mt-1 text-xs text-text/60">
                    শুনে শিখুন
                  </p>
                </div>

              </div>

              <Link
                to="/learn"
                className="mt-5 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-primary/90"
              >
                <span>পড়াশোনা চালিয়ে যান</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Small floating card */}

            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-border bg-white p-4 shadow-lg sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                  <MessageCircle size={18} />
                </div>

                <div>
                  <p className="text-xs text-text/60">
                    সাহায্য দরকার?
                  </p>

                  <p className="text-sm font-bold">
                    শিক্ষককে প্রশ্ন করুন
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =====================================================
          CLASS SELECTION
      ====================================================== */}

      <section className="border-b border-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-accent">
                আপনার শ্রেণি
              </p>

              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                কোথা থেকে শুরু করবেন?
              </h2>

              <p className="mt-3 max-w-2xl text-text/65">
                আপনার শ্রেণি নির্বাচন করুন এবং আপনার জন্য তৈরি
                শেখার উপকরণগুলো দেখুন।
              </p>
            </div>

            <Link
              to="/learn"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              সব দেখুন
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

            {classes.map((item) => (
              <Link
                key={item.className}
                to="/learn"
                className="group rounded-2xl border border-border bg-background p-5 transition hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-lg font-extrabold text-white transition group-hover:bg-white group-hover:text-primary">
                    {item.className.replace("Class ", "")}
                  </div>

                  <ChevronRight
                    size={18}
                    className="text-text/30 transition group-hover:text-white"
                  />
                </div>

                <h3 className="mt-5 font-bold">
                  {item.bangla}
                </h3>

                <p className="mt-1 text-xs text-text/55 group-hover:text-white/70">
                  {item.subjects}
                </p>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          SUBJECTS
      ====================================================== */}

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wider text-primary">
              জনপ্রিয় বিষয়
            </p>

            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              সহজভাবে শিখুন
            </h2>

            <p className="mt-3 text-text/65">
              কঠিন বিষয়গুলোকে ছোট ছোট অংশে ভাগ করে
              শেখার সুযোগ।
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {subjects.map((subject, index) => (
              <Link
                key={subject.name}
                to="/learn"
                className="group rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl font-extrabold text-white ${
                    index % 2 === 0
                      ? "bg-primary"
                      : "bg-accent"
                  }`}
                >
                  {subject.icon}
                </div>

                <h3 className="mt-5 text-lg font-bold">
                  {subject.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-text/60">
                  {subject.description}
                </p>

                <div className="mt-5 flex items-center gap-1 text-sm font-bold text-primary">
                  পড়া শুরু করুন
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          LEARNING METHODS
      ====================================================== */}

      <section className="bg-primary py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wider text-white/60">
              শেখার স্বাধীনতা
            </p>

            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              যেভাবে আপনার জন্য সহজ
            </h2>

            <p className="mt-4 leading-7 text-white/70">
              সবার শেখার পদ্ধতি এক নয়। তাই একই পাঠের জন্য
              একাধিক শেখার মাধ্যম রাখা হয়েছে।
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {learningFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary">
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-5 font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/65">
                    {feature.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* =====================================================
          ASK TEACHER + SCHOLARSHIP
      ====================================================== */}

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">

          {/* Teacher */}

          <div className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-border sm:p-9">

            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                <MessageCircle size={22} />
              </div>

              <p className="mt-6 text-sm font-bold text-primary">
                শিক্ষকের সহায়তা
              </p>

              <h2 className="mt-2 text-2xl font-extrabold">
                বুঝতে সমস্যা হচ্ছে?
              </h2>

              <p className="mt-3 leading-7 text-text/65">
                প্রশ্নটি লিখে পাঠান। একজন শিক্ষক আপনার
                প্রশ্নের উত্তর দেওয়ার সুযোগ পাবেন।
              </p>

              <Link
                to="/teacher"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white"
              >
                শিক্ষককে প্রশ্ন করুন
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* Scholarship */}

          <div className="relative overflow-hidden rounded-3xl bg-accent p-7 text-white shadow-sm sm:p-9">

            <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-white/10" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-accent">
                <Award size={22} />
              </div>

              <p className="mt-6 text-sm font-bold text-white/70">
                শিক্ষার সুযোগ
              </p>

              <h2 className="mt-2 text-2xl font-extrabold">
                স্কলারশিপ খুঁজছেন?
              </h2>

              <p className="mt-3 leading-7 text-white/75">
                শিক্ষার্থীদের জন্য বিভিন্ন স্কলারশিপ ও
                সহায়তার তথ্য এক জায়গায় দেখুন।
              </p>

              <Link
                to="/scholarships"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-accent"
              >
                স্কলারশিপ দেখুন
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* =====================================================
          WHY GRAMER SHIKKHA
      ====================================================== */}

      <section className="border-y border-border bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-accent">
              কেন Gramer Shikkha?
            </p>

            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              শিক্ষা শুধু শহরের জন্য নয়
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-text/65">
              ভালো শিক্ষা পাওয়ার জন্য একজন শিক্ষার্থীর
              সবসময় দ্রুত ইন্টারনেট, দামি ডিভাইস বা
              কোচিং সেন্টারের প্রয়োজন হওয়া উচিত নয়।
            </p>

            <Link
              to="/learn"
              className="mt-7 inline-flex items-center gap-2 font-bold text-primary"
            >
              শেখার সুযোগগুলো দেখুন
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">

            {reasons.map((reason, index) => (
              <div
                key={reason}
                className="flex gap-3 rounded-2xl border border-border bg-background p-4"
              >
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${
                    index % 2 === 0
                      ? "bg-primary"
                      : "bg-accent"
                  }`}
                >
                  <CheckCircle2 size={16} />
                </div>

                <p className="text-sm font-medium leading-6">
                  {reason}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          LEARNING CENTER
      ====================================================== */}

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="overflow-hidden rounded-3xl bg-primary p-7 text-white sm:p-10 lg:p-12">

            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">

              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary">
                  <MapPin size={22} />
                </div>

                <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl">
                  আপনার কাছের Learning Center খুঁজুন
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-white/70">
                  যেখানে অনলাইন সুবিধা সীমিত, সেখানে স্থানীয়
                  শিক্ষা কেন্দ্র ও শিক্ষক সহায়তার তথ্য খুঁজে নিন।
                </p>
              </div>

              <Link
                to="/centers"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary"
              >
                Learning Centers
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ====================================================== */}

      <section className="border-t border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-sm">
            <Users size={25} />
          </div>

          <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl">
            আজ থেকেই শেখা শুরু করুন
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-text/65">
            আপনার শ্রেণি নির্বাচন করুন এবং নিজের গতিতে
            পড়াশোনা শুরু করুন।
          </p>

          <Link
            to="/learn"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-accent/90"
          >
            শেখা শুরু করুন
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </div>
  );
}