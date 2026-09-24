import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Search,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const scholarships = [
  {
    id: 1,
    title: "মেধাবী শিক্ষার্থী সহায়তা",
    organization: "Gramer Shikkha Foundation",
    amount: "৳১০,০০০ পর্যন্ত",
    deadline: "৩০ অক্টোবর, ২০২৬",
    category: "মেধাবৃত্তি",
    location: "সারা বাংলাদেশ",
    classes: "৬–১০",
    description:
      "ভালো ফলাফল করা কিন্তু আর্থিকভাবে অসচ্ছল শিক্ষার্থীদের পড়াশোনায় সহায়তার জন্য এই বৃত্তি।",
    requirements: [
      "ষষ্ঠ থেকে দশম শ্রেণির শিক্ষার্থী হতে হবে",
      "সাম্প্রতিক পরীক্ষার ফলাফল থাকতে হবে",
      "আর্থিক প্রয়োজনের প্রমাণ দিতে হবে",
    ],
    featured: true,
  },
  {
    id: 2,
    title: "গ্রামীণ শিক্ষার্থী বৃত্তি",
    organization: "Education Support Program",
    amount: "৳৫,০০০",
    deadline: "১৫ নভেম্বর, ২০২৬",
    category: "সহায়তা",
    location: "গ্রামীণ এলাকা",
    classes: "৬–৮",
    description:
      "গ্রামীণ এলাকার শিক্ষার্থীদের নিয়মিত পড়াশোনা চালিয়ে যেতে সহায়তা করার একটি শিক্ষাবৃত্তি।",
    requirements: [
      "ষষ্ঠ থেকে অষ্টম শ্রেণির শিক্ষার্থী হতে হবে",
      "গ্রামীণ এলাকায় বসবাস করতে হবে",
      "স্কুলে নিয়মিত উপস্থিত থাকতে হবে",
    ],
    featured: false,
  },
  {
    id: 3,
    title: "কন্যাশিক্ষা সহায়তা",
    organization: "Education for All",
    amount: "৳৮,০০০ পর্যন্ত",
    deadline: "১০ ডিসেম্বর, ২০২৬",
    category: "শিক্ষা সহায়তা",
    location: "সারা বাংলাদেশ",
    classes: "৬–১০",
    description:
      "মেয়েদের পড়াশোনা চালিয়ে যেতে প্রয়োজনীয় শিক্ষা সামগ্রী ও আর্থিক সহায়তার জন্য এই প্রোগ্রাম।",
    requirements: [
      "ষষ্ঠ থেকে দশম শ্রেণির ছাত্রী হতে হবে",
      "বর্তমানে কোনো শিক্ষা প্রতিষ্ঠানে পড়তে হবে",
      "প্রয়োজনীয় কাগজপত্র জমা দিতে হবে",
    ],
    featured: false,
  },
  {
    id: 4,
    title: "শিক্ষা উপকরণ সহায়তা",
    organization: "Local Education Initiative",
    amount: "শিক্ষা সামগ্রী",
    deadline: "২০ ডিসেম্বর, ২০২৬",
    category: "উপকরণ",
    location: "নির্বাচিত জেলা",
    classes: "৬–১০",
    description:
      "বই, খাতা এবং প্রয়োজনীয় শিক্ষা উপকরণ সংগ্রহে সহায়তার একটি স্থানীয় উদ্যোগ।",
    requirements: [
      "ষষ্ঠ থেকে দশম শ্রেণির শিক্ষার্থী হতে হবে",
      "নির্বাচিত এলাকার বাসিন্দা হতে হবে",
      "বিদ্যালয়ের পরিচয়পত্র থাকতে হবে",
    ],
    featured: false,
  },
];

const categories = [
  "সব",
  "মেধাবৃত্তি",
  "সহায়তা",
  "শিক্ষা সহায়তা",
  "উপকরণ",
];

export default function ScholarshipsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("সব");
  const [selectedScholarship, setSelectedScholarship] =
    useState(null);

  const filteredScholarships = useMemo(() => {
    return scholarships.filter((scholarship) => {
      const matchesSearch =
        scholarship.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        scholarship.organization
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        scholarship.location
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "সব" ||
        scholarship.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="min-h-screen bg-background text-text">

      {/* =========================
          HEADER
      ========================== */}
      <section className="border-b border-border bg-white">

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <div className="max-w-3xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
              <Award size={17} />
              Scholarship
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              আপনার পড়াশোনার জন্য সহায়তা খুঁজুন
            </h1>

            <p className="mt-3 text-base leading-7 text-text/65 sm:text-lg">
              শিক্ষাবৃত্তি, আর্থিক সহায়তা এবং শিক্ষা উপকরণ সংক্রান্ত
              সুযোগগুলো এক জায়গায় খুঁজে দেখুন।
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
                placeholder="বৃত্তি বা প্রতিষ্ঠান খুঁজুন..."
                className="w-full rounded-2xl border border-border bg-background py-3.5 pl-12 pr-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />

            </div>

          </div>

        </div>

      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* =========================
            IMPORTANT NOTICE
        ========================== */}
        <section className="rounded-3xl bg-primary p-6 text-white sm:p-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <GraduationCap size={25} />
              </div>

              <div>

                <h2 className="text-xl font-bold">
                  বৃত্তির জন্য প্রস্তুত?
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
                  আবেদন করার আগে যোগ্যতা, প্রয়োজনীয় কাগজপত্র এবং
                  আবেদনের শেষ তারিখ ভালোভাবে দেখে নিন।
                </p>

              </div>

            </div>

            <div className="shrink-0 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold">
              নতুন সুযোগ নিয়মিত যোগ হবে
            </div>

          </div>

        </section>

        {/* =========================
            QUICK STATS
        ========================== */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Award size={22} />
              </div>

              <div>
                <p className="text-xs text-text/50">
                  সুযোগ
                </p>

                <p className="text-2xl font-bold">
                  {scholarships.length}+
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Users size={22} />
              </div>

              <div>
                <p className="text-xs text-text/50">
                  শ্রেণি
                </p>

                <p className="text-2xl font-bold">
                  ৬–১০
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin size={22} />
              </div>

              <div>
                <p className="text-xs text-text/50">
                  এলাকা
                </p>

                <p className="text-2xl font-bold">
                  বাংলাদেশ
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* =========================
            FILTER
        ========================== */}
        <section className="mt-10">

          <div className="mb-5">

            <h2 className="text-xl font-bold sm:text-2xl">
              বৃত্তির সুযোগ
            </h2>

            <p className="mt-1 text-sm text-text/55">
              আপনার জন্য উপযুক্ত সুযোগটি খুঁজে নিন।
            </p>

          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">

            {categories.map((item) => (

              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  category === item
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-text/60 hover:border-primary/30 hover:text-primary"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

        </section>

        {/* =========================
            SCHOLARSHIP CARDS
        ========================== */}
        <section className="mt-5">

          {filteredScholarships.length > 0 ? (

            <div className="grid gap-5 lg:grid-cols-2">

              {filteredScholarships.map((scholarship) => (

                <article
                  key={scholarship.id}
                  className={`rounded-3xl border bg-white p-5 transition hover:shadow-sm sm:p-6 ${
                    scholarship.featured
                      ? "border-primary/30"
                      : "border-border"
                  }`}
                >

                  {/* Featured */}
                  {scholarship.featured && (
                    <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                      <CheckCircle2 size={14} />
                      বিশেষ সুযোগ
                    </div>
                  )}

                  {/* Title */}
                  <div className="flex items-start gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Award size={27} />
                    </div>

                    <div className="min-w-0">

                      <h3 className="text-lg font-bold sm:text-xl">
                        {scholarship.title}
                      </h3>

                      <p className="mt-1 text-sm text-text/55">
                        {scholarship.organization}
                      </p>

                    </div>

                  </div>

                  {/* Info */}
                  <div className="mt-5 grid grid-cols-2 gap-3">

                    <div className="rounded-xl bg-background p-3">

                      <p className="text-xs text-text/45">
                        সহায়তা
                      </p>

                      <p className="mt-1 text-sm font-bold text-primary">
                        {scholarship.amount}
                      </p>

                    </div>

                    <div className="rounded-xl bg-background p-3">

                      <p className="text-xs text-text/45">
                        শ্রেণি
                      </p>

                      <p className="mt-1 text-sm font-bold">
                        {scholarship.classes}
                      </p>

                    </div>

                  </div>

                  <p className="mt-5 text-sm leading-6 text-text/60">
                    {scholarship.description}
                  </p>

                  {/* Meta */}
                  <div className="mt-5 flex flex-col gap-2 border-t border-border pt-4">

                    <div className="flex items-center gap-2 text-xs text-text/55">

                      <CalendarDays
                        size={15}
                        className="text-accent"
                      />

                      আবেদনের শেষ তারিখ:
                      <span className="font-semibold text-text">
                        {scholarship.deadline}
                      </span>

                    </div>

                    <div className="flex items-center gap-2 text-xs text-text/55">

                      <MapPin
                        size={15}
                        className="text-accent"
                      />

                      {scholarship.location}

                    </div>

                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedScholarship(scholarship)
                      }
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
                    >
                      বিস্তারিত দেখুন
                      <ArrowRight size={17} />
                    </button>

                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-text/65 transition hover:border-primary/30 hover:text-primary"
                    >
                      <ExternalLink size={16} />
                      আবেদন
                    </button>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-14 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Award size={28} />
              </div>

              <h3 className="mt-5 text-lg font-bold">
                কোনো বৃত্তি পাওয়া যায়নি
              </h3>

              <p className="mt-2 text-sm text-text/55">
                অন্য category অথবা অন্য keyword দিয়ে চেষ্টা করুন।
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("সব");
                }}
                className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
              >
                সব সুযোগ দেখুন
              </button>

            </div>

          )}

        </section>

        {/* =========================
            HOW TO APPLY
        ========================== */}
        <section className="mt-10 rounded-3xl border border-border bg-white p-6 sm:p-8">

          <div className="max-w-2xl">

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              <BookOpen size={15} />
              কীভাবে আবেদন করবেন?
            </div>

            <h2 className="text-2xl font-bold">
              আবেদন করার আগে এই বিষয়গুলো দেখুন
            </h2>

          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">

            <div className="rounded-2xl bg-background p-5">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
                ১
              </div>

              <h3 className="mt-4 font-bold">
                যোগ্যতা দেখুন
              </h3>

              <p className="mt-2 text-sm leading-6 text-text/55">
                আপনার শ্রেণি, এলাকা এবং অন্যান্য যোগ্যতা মিলে কিনা
                পরীক্ষা করুন।
              </p>

            </div>

            <div className="rounded-2xl bg-background p-5">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
                ২
              </div>

              <h3 className="mt-4 font-bold">
                প্রয়োজনীয় কাগজ প্রস্তুত করুন
              </h3>

              <p className="mt-2 text-sm leading-6 text-text/55">
                ফলাফল, পরিচয়পত্র এবং প্রয়োজনীয় অন্যান্য documents
                প্রস্তুত রাখুন।
              </p>

            </div>

            <div className="rounded-2xl bg-background p-5">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
                ৩
              </div>

              <h3 className="mt-4 font-bold">
                সময়ের মধ্যে আবেদন করুন
              </h3>

              <p className="mt-2 text-sm leading-6 text-text/55">
                আবেদনের শেষ তারিখের আগে আবেদন সম্পন্ন করুন।
              </p>

            </div>

          </div>

        </section>

        {/* =========================
            CENTERS CTA
        ========================== */}
        <section className="mt-8 rounded-3xl bg-accent p-6 text-white sm:p-8">

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <div>

              <h2 className="text-xl font-bold sm:text-2xl">
                কাছাকাছি Learning Center খুঁজছেন?
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/75">
                স্থানীয় শিক্ষা কেন্দ্রের তথ্য এবং সহায়তার সুযোগ দেখুন।
              </p>

            </div>

            <Link
              to="/centers"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-accent transition hover:bg-background"
            >
              Learning Centers
              <ArrowRight size={17} />
            </Link>

          </div>

        </section>

      </main>

      {/* =========================
          DETAILS MODAL
      ========================== */}
      {selectedScholarship && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedScholarship(null)}
        >

          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-start justify-between gap-4">

              <div>

                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                  <Award size={14} />
                  {selectedScholarship.category}
                </div>

                <h2 className="text-xl font-bold sm:text-2xl">
                  {selectedScholarship.title}
                </h2>

                <p className="mt-1 text-sm text-text/55">
                  {selectedScholarship.organization}
                </p>

              </div>

              <button
                type="button"
                onClick={() => setSelectedScholarship(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background text-text/50 hover:text-text"
              >
                ×
              </button>

            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">

              <div className="rounded-xl bg-background p-4">
                <p className="text-xs text-text/45">
                  সহায়তা
                </p>
                <p className="mt-1 font-bold text-primary">
                  {selectedScholarship.amount}
                </p>
              </div>

              <div className="rounded-xl bg-background p-4">
                <p className="text-xs text-text/45">
                  শেষ তারিখ
                </p>
                <p className="mt-1 text-sm font-bold">
                  {selectedScholarship.deadline}
                </p>
              </div>

            </div>

            <div className="mt-6">

              <h3 className="font-bold">
                এই বৃত্তি সম্পর্কে
              </h3>

              <p className="mt-2 text-sm leading-7 text-text/60">
                {selectedScholarship.description}
              </p>

            </div>

            <div className="mt-6">

              <h3 className="font-bold">
                প্রাথমিক যোগ্যতা
              </h3>

              <div className="mt-3 space-y-3">

                {selectedScholarship.requirements.map(
                  (requirement, index) => (

                    <div
                      key={index}
                      className="flex items-start gap-2 text-sm text-text/60"
                    >

                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-primary"
                      />

                      <span>
                        {requirement}
                      </span>

                    </div>

                  )
                )}

              </div>

            </div>

            <div className="mt-7 flex flex-col gap-2 sm:flex-row">

              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
              >
                আবেদন করুন
                <ExternalLink size={17} />
              </button>

              <button
                type="button"
                onClick={() => setSelectedScholarship(null)}
                className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-text/60"
              >
                বন্ধ করুন
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}