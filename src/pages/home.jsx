import { ArrowRight, BriefcaseBusiness, CircleHelp, GraduationCap, MapPin, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import { className } from "../lib/format.js";
import { useApi, useProgress, useStoredLessons, useTitle } from "../lib/hooks.js";
import { LessonRow } from "../ui/lesson.jsx";
import { Bar, Section } from "../ui/kit.jsx";
import { ClassShelf } from "./learn.jsx";

function Continue({ lessons }) {
  const progress = useProgress();
  const next = [...progress.values()].filter((p) => !p.completedAt && p.percent > 0)
    .sort((a, b) => b.lastStudiedAt.localeCompare(a.lastStudiedAt))
    .map((p) => ({ p, lesson: lessons.find((l) => l._id === p.lessonId) })).find((x) => x.lesson);
  if (!next) return null;
  return (
    <Link to={`/lesson/${next.lesson._id}`} className="sheet mt-6 flex items-center gap-4 border-l-4 border-l-margin p-4 hover:bg-tint">
      <span className="flex-1">
        <span className="text-sm text-soft">যেখানে থেমেছিলেন</span>
        <span className="mb-2 block text-xl font-bold">{next.lesson.title}</span>
        <Bar value={next.p.percent} label="পড়া হয়েছে" />
      </span>
      <ArrowRight className="text-cover" aria-hidden />
    </Link>
  );
}

const HELP = [
  ["/ask", CircleHelp, "শিক্ষককে প্রশ্ন", "না বুঝলে লিখে, ছবি তুলে বা কথা বলে জিজ্ঞেস করুন।"],
  ["/scholarships", GraduationCap, "বৃত্তি", "কোন বৃত্তিতে আবেদন করা যাবে, শেষ তারিখ কবে।"],
  ["/tutors", UsersRound, "এলাকার টিউটর", "যাচাই করা শিক্ষক, জেলা ও বিষয় ধরে।"],
  ["/centers", MapPin, "শিক্ষা কেন্দ্র", "পাঠাগার, কম্পিউটার ল্যাব ও পড়ার জায়গা।"],
  ["/careers", BriefcaseBusiness, "এসএসসির পরে", "কলেজ, ডিপ্লোমা, নার্সিং, কৃষি না কারিগরি?"],
];

export default function Home() {
  useTitle("");
  const { profile, role } = useAuth();
  const level = role === "student" ? profile.classLevel : null;
  const recent = useApi(`/api/lessons?limit=5${level ? `&classLevel=${level}` : ""}`);
  const { data: stored = [] } = useStoredLessons();
  const progress = useProgress();
  const lessons = recent.data?.data ?? [];
  const known = [...stored.map((s) => s.lesson), ...lessons];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      {level ? (
        <header>
          <h1 className="text-3xl sm:text-4xl">{profile.name}, আজ কী পড়বেন?</h1>
          <p className="mt-4 flex flex-wrap gap-3">
            <Link className="btn" to={`/learn/${level}`}>{className(level)}র বই খুলুন</Link>
            <Link className="btn btn-line" to="/offline">ফোনে রাখা পাঠ</Link>
          </p>
        </header>
      ) : (
        <header className="ruled rounded-xl border border-line">
          <h1 className="text-[2rem] leading-[3rem] sm:text-[2.75rem] sm:leading-[4rem]">ইন্টারনেট ধীর হলেও পড়াশোনা থেমে থাকবে না।</h1>
          <p className="mt-8 max-w-xl text-lg leading-8">যেকোনো জায়গায় শিখুন। একবার ডাউনলোড করুন। ইন্টারনেট ছাড়াই পড়াশোনা চালিয়ে যান।</p>
          <p className="mt-8 flex flex-wrap gap-3">
            <a className="btn" href="#classes">শ্রেণি নির্বাচন করুন</a>
            <Link className="btn btn-line" to="/learn">অফলাইনে পড়ার জন্য ডাউনলোড করুন</Link>
          </p>
        </header>
      )}
      <Continue lessons={known} />
      {!level && <Section title="আপনার শ্রেণি কোনটি?" className="scroll-mt-20"><div id="classes" className="scroll-mt-32"><ClassShelf /></div></Section>}

      {lessons.length > 0 && (
        <Section title="নতুন পাঠ">
          <ul className="sheet px-4">
            {lessons.map((l) => <LessonRow key={l._id} lesson={l} showClass={!level} progress={progress.get(l._id)} stored={stored.find((s) => s.lessonId === l._id)} />)}
          </ul>
        </Section>
      )}

      <Section title="ইন্টারনেট ছাড়া যেভাবে পড়বেন">
        <ol className="grid gap-6 sm:grid-cols-3">
          {[["ডাউনলোড করুন", "বাজারে বা স্কুলে সংযোগ পেলে পাঠের পাশের ডাউনলোড বোতাম চাপুন।"],
            ["বাড়িতে পড়ুন", "ইন্টারনেট বন্ধ থাকলেও পাঠ, অডিও আর কুইজ খুলবে।"],
            ["আপনাআপনি জমা", "লগইন করা থাকলে আবার সংযোগ পেলে আপনার পড়ার হিসাব জমা হবে।"]].map(([title, text], i) => (
            <li key={title} className="flex gap-3">
              <span aria-hidden className="text-4xl leading-none font-bold text-margin">{["১", "২", "৩"][i]}</span>
              <div><h3 className="text-lg">{title}</h3><p className="text-soft">{text}</p></div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="আরও সাহায্য">
        <ul className="sheet divide-y divide-line">
          {HELP.map(([to, Icon, title, text]) => (
            <li key={to}>
              <Link to={to} className="flex items-center gap-4 p-4 hover:bg-tint">
                <Icon size={26} className="shrink-0 text-cover" aria-hidden />
                <span className="flex-1"><span className="block text-lg font-bold">{title}</span><span className="text-soft">{text}</span></span>
                <ArrowRight size={20} className="text-soft" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
