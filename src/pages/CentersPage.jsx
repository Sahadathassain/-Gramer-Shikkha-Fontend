import React, { useMemo, useState } from "react";
import {
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Search,
  UserRound,
  Users,
  Clock3,
  SlidersHorizontal,
} from "lucide-react";

const tutors = [
  {
    id: 1,
    name: "Rahim Ahmed",
    location: "Mirzapur, Tangail",
    qualification: "BSc Mathematics",
    classes: "৬–১০",
    subjects: ["Mathematics", "Science"],
    availability: "Sat–Thu",
    support: "Free / Paid",
    gender: "Male",
    verified: true,
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    location: "Sadar, Tangail",
    qualification: "BSc in Physics",
    classes: "৬–১০",
    subjects: ["Science", "Mathematics"],
    availability: "Sat–Thu",
    support: "Free",
    gender: "Female",
    verified: true,
  },
  {
    id: 3,
    name: "Sadia Rahman",
    location: "Kalihati, Tangail",
    qualification: "BA English",
    classes: "৬–৮",
    subjects: ["English", "Bangla"],
    availability: "Sun–Thu",
    support: "Free / Paid",
    gender: "Female",
    verified: true,
  },
  {
    id: 4,
    name: "Karim Hasan",
    location: "Madhupur, Tangail",
    qualification: "BSc Mathematics",
    classes: "৯–১০",
    subjects: ["Mathematics"],
    availability: "Sat–Wed",
    support: "Paid",
    gender: "Male",
    verified: true,
  },
];

const subjects = [
  "All",
  "Mathematics",
  "Science",
  "English",
  "Bangla",
];

export default function CentersPage() {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All");
  const [femaleOnly, setFemaleOnly] = useState(false);

  const filteredTutors = useMemo(() => {
    return tutors.filter((tutor) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        tutor.name.toLowerCase().includes(searchText) ||
        tutor.location.toLowerCase().includes(searchText) ||
        tutor.subjects.some((item) =>
          item.toLowerCase().includes(searchText)
        );

      const matchesSubject =
        subject === "All" ||
        tutor.subjects.includes(subject);

      const matchesGender =
        !femaleOnly || tutor.gender === "Female";

      return (
        matchesSearch &&
        matchesSubject &&
        matchesGender
      );
    });
  }, [search, subject, femaleOnly]);

  return (
    <div className="min-h-screen bg-background text-text">

      {/* =========================
          HEADER
      ========================== */}
      <section className="border-b border-border bg-white">

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <div className="max-w-3xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              <Users size={17} />
              Rural Tutor Directory
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              আপনার এলাকার শিক্ষক খুঁজুন
            </h1>

            <p className="mt-3 text-base leading-7 text-text/65 sm:text-lg">
              আপনার কাছাকাছি যাচাই করা স্থানীয় শিক্ষকদের খুঁজে নিন।
              বিষয়, এলাকা এবং শিক্ষক পছন্দ অনুযায়ী তালিকা দেখুন।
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
                placeholder="শিক্ষক, বিষয় বা এলাকা খুঁজুন..."
                className="w-full rounded-2xl border border-border bg-background py-3.5 pl-12 pr-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />

            </div>

          </div>

        </div>

      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* =========================
            DIRECTORY INTRO
        ========================== */}
        <section className="rounded-3xl bg-primary p-6 text-white sm:p-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <BadgeCheck size={25} />
              </div>

              <div>

                <h2 className="text-xl font-bold">
                  Verified Local Teachers
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
                  এটি একটি verified directory। এখানে স্থানীয় শিক্ষকদের
                  পরিচয়, যোগ্যতা, বিষয় এবং availability সম্পর্কে
                  প্রাথমিক তথ্য দেখানো হবে।
                </p>

              </div>

            </div>

            <div className="shrink-0 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold">
              Marketplace নয়
            </div>

          </div>

        </section>

        {/* =========================
            QUICK INFO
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

                <p className="text-2xl font-bold">
                  {tutors.length}+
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

                <p className="text-2xl font-bold">
                  ৪+
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BadgeCheck size={22} />
              </div>

              <div>
                <p className="text-xs text-text/50">
                  Verification
                </p>

                <p className="text-2xl font-bold">
                  Verified
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* =========================
            FILTERS
        ========================== */}
        <section className="mt-10">

          <div className="mb-4 flex items-center gap-2">

            <SlidersHorizontal
              size={19}
              className="text-primary"
            />

            <h2 className="text-xl font-bold">
              শিক্ষক খুঁজুন
            </h2>

          </div>

          {/* Subject */}
          <div className="flex gap-2 overflow-x-auto pb-2">

            {subjects.map((item) => (

              <button
                key={item}
                onClick={() => setSubject(item)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  subject === item
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-text/60 hover:border-primary/30 hover:text-primary"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

          {/* Female Teacher Filter */}
          <div className="mt-4">

            <button
              onClick={() => setFemaleOnly(!femaleOnly)}
              className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition sm:w-auto sm:min-w-[280px] ${
                femaleOnly
                  ? "border-primary bg-primary/10"
                  : "border-border bg-white hover:border-primary/30"
              }`}
            >

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <UserRound size={19} />
                </div>

                <div>

                  <p className="text-sm font-bold">
                    Female Teacher
                  </p>

                  <p className="mt-0.5 text-xs text-text/50">
                    মহিলা শিক্ষক দেখান
                  </p>

                </div>

              </div>

              <div
                className={`flex h-6 w-11 items-center rounded-full p-1 transition ${
                  femaleOnly
                    ? "bg-primary"
                    : "bg-border"
                }`}
              >

                <div
                  className={`h-4 w-4 rounded-full bg-white transition ${
                    femaleOnly
                      ? "translate-x-5"
                      : "translate-x-0"
                  }`}
                />

              </div>

            </button>

          </div>

        </section>

        {/* =========================
            RESULTS
        ========================== */}
        <section className="mt-8">

          <div className="mb-5 flex items-end justify-between">

            <div>

              <h2 className="text-xl font-bold sm:text-2xl">
                স্থানীয় শিক্ষক
              </h2>

              <p className="mt-1 text-sm text-text/55">
                {filteredTutors.length} জন শিক্ষক পাওয়া গেছে
              </p>

            </div>

          </div>

          {filteredTutors.length > 0 ? (

            <div className="grid gap-5 lg:grid-cols-2">

              {filteredTutors.map((tutor) => (

                <article
                  key={tutor.id}
                  className="rounded-3xl border border-border bg-white p-5 transition hover:border-primary/30 hover:shadow-sm sm:p-6"
                >

                  {/* Tutor Header */}
                  <div className="flex items-start gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-white">
                      {tutor.name.charAt(0)}
                    </div>

                    <div className="min-w-0 flex-1">

                      <div className="flex flex-wrap items-center gap-2">

                        <h3 className="font-bold sm:text-lg">
                          {tutor.name}
                        </h3>

                        {tutor.verified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-[11px] font-bold text-primary">
                            <BadgeCheck size={13} />
                            Verified
                          </span>
                        )}

                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-sm text-text/55">

                        <MapPin
                          size={15}
                          className="text-accent"
                        />

                        {tutor.location}

                      </div>

                    </div>

                  </div>

                  {/* Qualification */}
                  <div className="mt-5 rounded-2xl bg-background p-4">

                    <div className="flex items-center gap-3">

                      <GraduationCap
                        size={20}
                        className="text-primary"
                      />

                      <div>

                        <p className="text-xs text-text/45">
                          Qualification
                        </p>

                        <p className="mt-0.5 text-sm font-semibold">
                          {tutor.qualification}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Details */}
                  <div className="mt-4 grid grid-cols-2 gap-3">

                    <div className="rounded-xl border border-border p-3">

                      <p className="text-xs text-text/45">
                        Classes
                      </p>

                      <p className="mt-1 text-sm font-bold">
                        {tutor.classes}
                      </p>

                    </div>

                    <div className="rounded-xl border border-border p-3">

                      <p className="text-xs text-text/45">
                        Support
                      </p>

                      <p className="mt-1 text-sm font-bold text-primary">
                        {tutor.support}
                      </p>

                    </div>

                  </div>

                  {/* Subjects */}
                  <div className="mt-5">

                    <p className="mb-2 text-xs font-semibold text-text/45">
                      Subjects
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {tutor.subjects.map((item) => (

                        <span
                          key={item}
                          className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
                        >
                          {item}
                        </span>

                      ))}

                    </div>

                  </div>

                  {/* Availability */}
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">

                    <div className="flex items-center gap-2">

                      <Clock3
                        size={16}
                        className="text-primary"
                      />

                      <div>

                        <p className="text-[11px] text-text/45">
                          Available
                        </p>

                        <p className="text-sm font-semibold">
                          {tutor.availability}
                        </p>

                      </div>

                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">

                      <CheckCircle2 size={15} />

                      Verified

                    </span>

                  </div>

                  {/* Contact */}
                  <button
                    type="button"
                    className="mt-5 w-full rounded-xl border border-border px-4 py-3 text-sm font-semibold text-text/70 transition hover:border-primary hover:text-primary"
                  >
                    শিক্ষক সম্পর্কে বিস্তারিত দেখুন
                  </button>

                </article>

              ))}

            </div>

          ) : (

            <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-14 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Users size={28} />
              </div>

              <h3 className="mt-5 text-lg font-bold">
                কোনো শিক্ষক পাওয়া যায়নি
              </h3>

              <p className="mt-2 text-sm text-text/55">
                অন্য বিষয়, এলাকা অথবা filter দিয়ে চেষ্টা করুন।
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setSubject("All");
                  setFemaleOnly(false);
                }}
                className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
              >
                সব শিক্ষক দেখুন
              </button>

            </div>

          )}

        </section>

        {/* =========================
            TRUST SECTION
        ========================== */}
        <section className="mt-10 rounded-3xl border border-border bg-white p-6 sm:p-8">

          <div className="grid gap-6 md:grid-cols-3">

            <div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BadgeCheck size={22} />
              </div>

              <h3 className="mt-4 font-bold">
                Verified Teachers
              </h3>

              <p className="mt-2 text-sm leading-6 text-text/55">
                শিক্ষকের পরিচয় ও যোগ্যতা যাচাই করার ব্যবস্থা থাকবে।
              </p>

            </div>

            <div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin size={22} />
              </div>

              <h3 className="mt-4 font-bold">
                Local First
              </h3>

              <p className="mt-2 text-sm leading-6 text-text/55">
                শিক্ষার্থীরা নিজেদের এলাকার কাছাকাছি শিক্ষক খুঁজে
                পেতে পারবে।
              </p>

            </div>

            <div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <UserRound size={22} />
              </div>

              <h3 className="mt-4 font-bold">
                Female Teacher Filter
              </h3>

              <p className="mt-2 text-sm leading-6 text-text/55">
                প্রয়োজন অনুযায়ী মহিলা শিক্ষক দিয়ে filter করার
                সুবিধা থাকবে।
              </p>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}