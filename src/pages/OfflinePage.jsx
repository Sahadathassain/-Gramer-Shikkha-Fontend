import React, { useMemo, useState } from "react";
import {
  Download,
  FileText,
  PlayCircle,
  Headphones,
  Trash2,
  Search,
  HardDriveDownload,
  WifiOff,
  CheckCircle2,
  Clock3,
  BookOpen,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const downloads = [
  {
    id: 1,
    title: "পূর্ণসংখ্যা",
    subject: "গণিত",
    className: "ষষ্ঠ শ্রেণি",
    type: "PDF",
    size: "2.4 MB",
    downloaded: true,
    progress: 100,
  },
  {
    id: 2,
    title: "উদ্ভিদ ও প্রাণী",
    subject: "বিজ্ঞান",
    className: "ষষ্ঠ শ্রেণি",
    type: "Video",
    size: "18.6 MB",
    downloaded: true,
    progress: 100,
  },
  {
    id: 3,
    title: "Parts of Speech",
    subject: "ইংরেজি",
    className: "নবম শ্রেণি",
    type: "Audio",
    size: "5.2 MB",
    downloaded: true,
    progress: 100,
  },
  {
    id: 4,
    title: "ভগ্নাংশ ও দশমিক",
    subject: "গণিত",
    className: "সপ্তম শ্রেণি",
    type: "PDF",
    size: "3.1 MB",
    downloaded: false,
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

export default function OfflinePage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [items, setItems] = useState(downloads);

  const downloadedItems = items.filter(
    (item) => item.downloaded
  );

  const totalSize = downloadedItems.reduce((total, item) => {
    return total + parseFloat(item.size);
  }, 0);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.subject
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "downloaded" && item.downloaded) ||
        (filter === "available" && !item.downloaded);

      return matchesSearch && matchesFilter;
    });
  }, [items, search, filter]);

  const handleDownload = (id) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              downloaded: true,
              progress: 100,
            }
          : item
      )
    );
  };

  const handleDelete = (id) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              downloaded: false,
              progress: 0,
            }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-background text-text">

      {/* =========================
          HEADER
      ========================== */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <div className="max-w-3xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              <WifiOff size={17} />
              Offline Learning
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              ইন্টারনেট ছাড়াই পড়াশোনা করুন
            </h1>

            <p className="mt-3 text-base leading-7 text-text/65 sm:text-lg">
              প্রয়োজনীয় পাঠ আগে থেকেই ডাউনলোড করে রাখুন। পরে ইন্টারনেট
              ছাড়াই পড়াশোনা চালিয়ে যেতে পারবেন।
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
                placeholder="ডাউনলোড করা পাঠ খুঁজুন..."
                className="w-full rounded-2xl border border-border bg-background py-3.5 pl-12 pr-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />

            </div>

          </div>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* =========================
            STORAGE SUMMARY
        ========================== */}
        <section className="grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <HardDriveDownload size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-text/50">
                  ডাউনলোড করা
                </p>

                <p className="text-2xl font-bold">
                  {downloadedItems.length}
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-border bg-white p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Download size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-text/50">
                  ব্যবহার করা জায়গা
                </p>

                <p className="text-2xl font-bold">
                  {totalSize.toFixed(1)} MB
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
                <p className="text-xs font-medium text-text/50">
                  শেখার উপকরণ
                </p>

                <p className="text-2xl font-bold">
                  {items.length}
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* =========================
            OFFLINE NOTICE
        ========================== */}
        <section className="mt-8 rounded-3xl bg-primary p-6 text-white sm:p-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <WifiOff size={25} />
              </div>

              <div>

                <h2 className="text-xl font-bold">
                  Offline Mode
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
                  ডাউনলোড করা পাঠগুলো ইন্টারনেট ছাড়াই ব্যবহার করতে পারবেন।
                  নতুন পাঠ ডাউনলোড করার জন্য ইন্টারনেট সংযোগ প্রয়োজন।
                </p>

              </div>

            </div>

            <Link
              to="/learn"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition hover:bg-background"
            >
              নতুন পাঠ খুঁজুন
              <Download size={17} />
            </Link>

          </div>

        </section>

        {/* =========================
            FILTER
        ========================== */}
        <section className="mt-10">

          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                আমার Offline পাঠ
              </h2>

              <p className="mt-1 text-sm text-text/55">
                আপনার সংরক্ষণ করা শেখার উপকরণগুলো
              </p>
            </div>

            <div className="flex rounded-xl border border-border bg-white p-1">

              <button
                onClick={() => setFilter("all")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  filter === "all"
                    ? "bg-primary text-white"
                    : "text-text/55 hover:text-primary"
                }`}
              >
                সব
              </button>

              <button
                onClick={() => setFilter("downloaded")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  filter === "downloaded"
                    ? "bg-primary text-white"
                    : "text-text/55 hover:text-primary"
                }`}
              >
                ডাউনলোড করা
              </button>

              <button
                onClick={() => setFilter("available")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  filter === "available"
                    ? "bg-primary text-white"
                    : "text-text/55 hover:text-primary"
                }`}
              >
                আরও ডাউনলোড
              </button>

            </div>

          </div>

          {/* =========================
              DOWNLOAD CARDS
          ========================== */}
          {filteredItems.length > 0 ? (

            <div className="grid gap-4 lg:grid-cols-2">

              {filteredItems.map((item) => {

                const TypeIcon =
                  typeConfig[item.type].icon;

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-border bg-white p-5 transition hover:border-primary/30 hover:shadow-sm"
                  >

                    <div className="flex items-start gap-4">

                      {/* Icon */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <TypeIcon size={23} />
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1">

                        <div className="flex flex-wrap items-center gap-2">

                          <span className="text-xs font-semibold text-primary">
                            {item.subject}
                          </span>

                          <span className="text-xs text-text/30">
                            •
                          </span>

                          <span className="text-xs text-text/50">
                            {item.className}
                          </span>

                        </div>

                        <h3 className="mt-1 font-bold">
                          {item.title}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-text/50">

                          <span className="flex items-center gap-1">
                            <TypeIcon size={13} />
                            {typeConfig[item.type].label}
                          </span>

                          <span className="flex items-center gap-1">
                            <HardDriveDownload size={13} />
                            {item.size}
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* Download Status */}
                    <div className="mt-5">

                      {item.downloaded ? (

                        <div>

                          <div className="mb-2 flex items-center justify-between">

                            <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                              <CheckCircle2 size={15} />
                              Offline-এ প্রস্তুত
                            </span>

                            <span className="text-xs text-text/45">
                              {item.progress}%
                            </span>

                          </div>

                          <div className="h-1.5 overflow-hidden rounded-full bg-background">

                            <div
                              className="h-full rounded-full bg-primary"
                              style={{
                                width: `${item.progress}%`,
                              }}
                            />

                          </div>

                          <div className="mt-3 flex gap-2">

                            <button
                              type="button"
                              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
                            >
                              <BookOpen size={16} />
                              খুলুন
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(item.id)
                              }
                              className="flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-text/60 transition hover:border-accent/30 hover:text-accent"
                            >
                              <Trash2 size={16} />
                              <span className="hidden sm:inline">
                                মুছুন
                              </span>
                            </button>

                          </div>

                        </div>

                      ) : (

                        <div>

                          <div className="mb-3 flex items-center gap-2 rounded-xl bg-background px-4 py-3 text-xs text-text/55">

                            <Clock3 size={15} />

                            এখনো ডাউনলোড করা হয়নি

                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleDownload(item.id)
                            }
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
                          >

                            <Download size={17} />

                            Download করুন

                          </button>

                        </div>

                      )}

                    </div>

                  </article>
                );
              })}

            </div>

          ) : (

            /* EMPTY STATE */
            <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-14 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Download size={28} />
              </div>

              <h3 className="mt-5 text-lg font-bold">
                কোনো পাঠ পাওয়া যায়নি
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text/55">
                অন্য কোনো filter নির্বাচন করুন অথবা Learning Library থেকে
                নতুন পাঠ ডাউনলোড করুন।
              </p>

              <Link
                to="/learn"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
              >
                <BookOpen size={17} />
                Learning Library
              </Link>

            </div>

          )}

        </section>

        {/* =========================
            STORAGE INFO
        ========================== */}
        <section className="mt-8 rounded-2xl border border-border bg-white p-5">

          <div className="flex items-start gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <AlertCircle size={20} />
            </div>

            <div>

              <h3 className="font-bold">
                Offline Learning সম্পর্কে
              </h3>

              <p className="mt-1 text-sm leading-6 text-text/55">
                আপনার ডিভাইসে পর্যাপ্ত storage রাখুন। বড় ভিডিও ফাইল
                বেশি জায়গা নিতে পারে। প্রয়োজন না হলে পুরোনো downloads
                মুছে দিতে পারেন।
              </p>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}