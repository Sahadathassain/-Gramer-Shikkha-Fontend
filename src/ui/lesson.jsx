import { Check, CheckCircle2, CirclePause, Download, FileText, Headphones, PlayCircle, RotateCw, Text } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router-dom";
import { downloads, pauseDownload, startDownload } from "../lib/downloads.js";
import { bn, className, fileSize, TYPES } from "../lib/format.js";
import { useStore } from "../lib/store.js";
import { Bar, cx } from "./kit.jsx";

const ICONS = { text: Text, pdf: FileText, audio: Headphones, video: PlayCircle };
export const TypeLabel = ({ lesson }) => {
  const Icon = ICONS[lesson.contentType] ?? Text;
  return <span className="inline-flex items-center gap-1"><Icon size={16} aria-hidden />{TYPES[lesson.contentType]}</span>;
};

const PROBLEMS = {
  space: "ফোনে জায়গা কম। পুরোনো পাঠ মুছে আবার চেষ্টা করুন।",
  damaged: "ফাইলটি ঠিকমতো আসেনি। আবার চেষ্টা করুন।",
  gone: "এই পাঠটি এখন আর নেই।",
  failed: "ডাউনলোড হয়নি। আবার চেষ্টা করুন।",
};
/** One control for every download state. `stored` is the copy on this device, if any. */
export function DownloadControl({ lesson, stored, full }) {
  const id = lesson._id;
  const item = useStore(downloads)[id];
  const width = full && "w-full";
  if (item?.state === "active" || item?.state === "queued") {
    const percent = item.total ? (item.received / item.total) * 100 : 0;
    return (
      <div className={cx("min-w-44", width)}>
        <div className="mb-1 flex items-center justify-between gap-2 text-sm">
          <span aria-live="polite">{item.state === "queued" ? "অপেক্ষায় আছে" : `ডাউনলোড হচ্ছে ${bn(Math.floor(percent))}%`}</span>
          <button type="button" className="inline-flex min-h-11 items-center gap-1 font-bold text-cover" onClick={() => pauseDownload(id)}><CirclePause size={18} aria-hidden />থামান</button>
        </div>
        <Bar value={percent} label="ডাউনলোড" />
      </div>
    );
  }
  if (item) {
    return (
      <div className={cx(width)}>
        <button type="button" className={cx("btn btn-line btn-small", width)} onClick={() => startDownload(id)}>
          <RotateCw size={18} aria-hidden />
          {item.state === "error" ? "আবার চেষ্টা করুন" : `বাকিটা নামান (${bn(Math.floor(item.total ? (item.received / item.total) * 100 : 0))}% হয়েছে)`}
        </button>
        {item.state === "error" && <p role="alert" className="mt-1 text-sm text-margin">{PROBLEMS[item.error] ?? PROBLEMS.failed}</p>}
      </div>
    );
  }
  if (stored && lesson.version > stored.version) {
    return <button type="button" className={cx("btn btn-line btn-small", width)} onClick={() => startDownload(id)}><RotateCw size={18} aria-hidden />নতুন সংস্করণ নামান</button>;
  }
  if (stored) return <span className={cx("inline-flex min-h-11 items-center gap-2 font-bold text-cover", full && "justify-center w-full")}><CheckCircle2 size={20} aria-hidden />ফোনে আছে</span>;
  if (!lesson.isOfflineAvailable) return <span className="text-sm text-soft">ইন্টারনেট লাগবে</span>;
  return (
    <button type="button" className={cx("btn btn-line btn-small", width)} onClick={() => startDownload(id)} aria-label={`${lesson.title} ডাউনলোড করুন`}>
      <Download size={18} aria-hidden />ডাউনলোড ({fileSize(lesson.totalBytes)})
    </button>
  );
}

export function LessonRow({ lesson, progress, stored, showClass, children }) {
  const done = progress?.completedAt;
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-rule py-4 last:border-0">
      <span className={cx("grid size-9 shrink-0 place-items-center rounded-full border-2", done ? "border-cover bg-cover text-white" : "border-line text-transparent")}>
        <Check size={20} aria-label={done ? "শেষ হয়েছে" : undefined} aria-hidden={!done} />
      </span>
      <div className="min-w-48 flex-1">
        <Link to={`/lesson/${lesson._id}`} className="text-lg font-bold hover:underline">{lesson.title}</Link>
        <p className="flex flex-wrap gap-x-3 text-sm text-soft">
          {showClass && <span>{className(lesson.classLevel)}, {lesson.subject}</span>}
          <TypeLabel lesson={lesson} />
          {lesson.duration > 0 && <span>{bn(lesson.duration)} মিনিট</span>}
          {!done && progress?.percent > 0 && <span className="font-bold text-cover">{bn(progress.percent)}% পড়া হয়েছে</span>}
        </p>
      </div>
      {children ?? <DownloadControl lesson={lesson} stored={stored} />}
    </li>
  );
}

const inline = (text) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
/** Lesson text: "## heading", "- list", "> highlight", "**bold**". Rendered as React text, never as HTML. */
export function Writing({ text }) {
  const blocks = [];
  let open = false; // whether the next line continues the current block
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) open = false;
    else if (line.startsWith("## ")) { blocks.push(line); open = false; }
    else if (open) blocks[blocks.length - 1] += `\n${line}`;
    else { blocks.push(line); open = true; }
  }
  return (
    <div className="writing">
      {blocks.map((block, i) => {
        const lines = block.trim().split("\n");
        if (lines[0].startsWith("## ")) return <h2 key={i}>{inline(lines[0].slice(3))}</h2>;
        if (lines.every((l) => l.startsWith("- "))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
        if (lines.every((l) => l.startsWith(">"))) return <blockquote key={i}>{lines.map((l, j) => <div key={j}>{inline(l.replace(/^>\s?/, ""))}</div>)}</blockquote>;
        return <p key={i}>{lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>;
      })}
    </div>
  );
}
