import { Download } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { startDownload } from "../lib/downloads.js";
import { bn, CLASSES, className } from "../lib/format.js";
import { useApi, useProgress, useStoredLessons } from "../lib/hooks.js";
import { LessonRow } from "../ui/lesson.jsx";
import { Empty, Loaded, Page, Section, Spinner } from "../ui/kit.jsx";

const COVERS = ["green", "blue", "red", "teal", "plum"];
export const ClassShelf = () => (
  <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
    {CLASSES.map((level, i) => (
      <li key={level}>
        <Link to={`/learn/${level}`} className={`khata s-${COVERS[i]}`}>
          <span className="plate"><span aria-hidden className="text-5xl leading-tight font-bold">{bn(level)}</span><span className="font-bold">{className(level)}</span></span>
        </Link>
      </li>
    ))}
  </ul>
);
export const Classes = () => <Page title="পড়াশোনা" intro="আপনার শ্রেণির খাতাটি খুলুন।"><ClassShelf /></Page>;

export function Subjects() {
  const { level } = useParams();
  const query = useApi(`/api/catalog?classLevel=${level}`);
  return (
    <Page title={className(level)} intro="একটি বিষয় বেছে নিন।" back={{ to: "/learn", label: "সব শ্রেণি" }}>
      <Loaded query={query}>
        {({ subjects, counts }) => {
          const list = subjects.map((s) => ({ ...s, count: counts.find((c) => c.subject === s.name)?.count ?? 0 })).sort((a, b) => Boolean(b.count) - Boolean(a.count));
          return (
            <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {list.map((s) => (
                <li key={s.slug}>
                  <Link to={`/learn/${level}/${s.slug}`} className={`khata s-${s.color} ${s.count ? "" : "saturate-[.35]"}`}>
                    <span className="plate"><span className="text-lg leading-snug font-bold">{s.name}</span><span className="text-sm text-soft">{s.count ? `${bn(s.count)}টি পাঠ` : "পাঠ আসবে"}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          );
        }}
      </Loaded>
    </Page>
  );
}

export function Lessons() {
  const { level, slug } = useParams();
  const catalog = useApi(`/api/catalog?classLevel=${level}`);
  const query = useApi(`/api/lessons?classLevel=${level}&subject=${slug}&limit=100`);
  const { data: stored = [], isPending } = useStoredLessons();
  const progress = useProgress();
  const back = { to: `/learn/${level}`, label: className(level) };
  if (catalog.isPending || isPending) return <Page back={back}><Spinner /></Page>;
  const subject = catalog.data?.data.subjects.find((s) => s.slug === slug);
  const chapters = (catalog.data?.data.chapters ?? []).filter((c) => c.subjectSlug === slug);

  return (
    <Page title={subject?.name ?? "পাঠ"} intro={className(level)} back={back}>
      <Loaded
        query={query}
        empty={<Empty title="এই বিষয়ে এখনো পাঠ নেই">শিক্ষকেরা পাঠ যোগ করলে এখানে দেখা যাবে।</Empty>}
      >
        {(lessons) => {
          const groups = [
            ...chapters.map((c) => ({ key: c._id, title: `অধ্যায় ${bn(c.order)}: ${c.title}`, lessons: lessons.filter((l) => l.chapterId === c._id) })),
            { key: "other", title: chapters.length ? "অন্যান্য পাঠ" : "সব পাঠ", lessons: lessons.filter((l) => !chapters.some((c) => c._id === l.chapterId)) },
          ].filter((g) => g.lessons.length);
          return groups.map((group) => {
            // Chapters read in the order they were written, oldest first.
            const ordered = [...group.lessons].reverse();
            const missing = ordered.filter((l) => l.isOfflineAvailable && !stored.some((s) => s.lessonId === l._id));
            return (
              <Section key={group.key} title={group.title} action={missing.length > 1 && (
                <button type="button" className="link inline-flex min-h-11 shrink-0 items-center gap-1" onClick={() => missing.forEach((l) => startDownload(l._id))}><Download size={18} aria-hidden />সব নামান</button>
              )}>
                <ul className="sheet px-4">
                  {ordered.map((l) => <LessonRow key={l._id} lesson={l} progress={progress.get(l._id)} stored={stored.find((s) => s.lessonId === l._id)} />)}
                </ul>
              </Section>
            );
          });
        }}
      </Loaded>
    </Page>
  );
}
