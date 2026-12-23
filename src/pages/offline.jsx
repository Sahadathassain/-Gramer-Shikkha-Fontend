import { useQuery } from "@tanstack/react-query";
import { Download, Smartphone, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { downloads, libraryVersion, removeLesson } from "../lib/downloads.js";
import { fileSize } from "../lib/format.js";
import { useApi, useProgress, useSavedIds, useStoredLessons } from "../lib/hooks.js";
import { useStore } from "../lib/store.js";
import { DownloadControl, LessonRow } from "../ui/lesson.jsx";
import { Bar, ConfirmButton, Empty, Page, Section, Spinner } from "../ui/kit.jsx";

let installEvent = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; dispatchEvent(new Event("installable")); });

function Install() {
  const [event, setEvent] = useState(installEvent);
  useEffect(() => {
    const update = () => setEvent(installEvent);
    addEventListener("installable", update);
    return () => removeEventListener("installable", update);
  }, []);
  if (matchMedia("(display-mode: standalone)").matches) return null;
  return (
    <div className="sheet flex flex-wrap items-center gap-4 p-4">
      <Smartphone className="text-cover" aria-hidden />
      <p className="min-w-52 flex-1"><strong className="block">ফোনের পর্দায় অ্যাপ হিসেবে রাখুন</strong>{event ? "ইন্টারনেট ছাড়াই এক চাপে খুলবে।" : "ব্রাউজারের মেনু থেকে “হোম স্ক্রিনে যোগ করুন” চাপুন।"}</p>
      {event && <button type="button" className="btn btn-small" onClick={async () => { await event.prompt(); installEvent = null; setEvent(null); }}>যোগ করুন</button>}
    </div>
  );
}
function Storage() {
  const version = useStore(libraryVersion);
  const { data } = useQuery({
    queryKey: ["storage", version], gcTime: 0,
    queryFn: async () => ({ ...(await navigator.storage?.estimate?.()), safe: (await navigator.storage?.persisted?.()) ?? false }),
  });
  if (!data?.quota) return null;
  return (
    <div>
      <Bar value={Math.max(1, (data.usage / data.quota) * 100)} label="ব্যবহৃত জায়গা" />
      <p className="mt-2 text-sm text-soft">এই অ্যাপ {fileSize(data.usage)} জায়গা নিয়েছে, আরও {fileSize(data.quota - data.usage)} পর্যন্ত নিতে পারবে।{!data.safe && " ফোনের জায়গা একদম শেষ হয়ে গেলে ব্রাউজার পাঠ মুছে ফেলতে পারে।"}</p>
    </div>
  );
}

export default function Offline() {
  const { data: stored, isPending } = useStoredLessons();
  const active = useStore(downloads);
  const progress = useProgress();
  const savedIds = useSavedIds();
  const ids = Object.keys(active);
  const latest = useApi("/api/lessons?limit=100");
  const known = (id) => latest.data?.data.find((l) => l._id === id);
  const saved = savedIds.filter((id) => !stored?.some((s) => s.lessonId === id)).map(known).filter(Boolean);

  return (
    <Page title="ফোনে রাখা পাঠ" intro="এগুলো ইন্টারনেট ছাড়াই খুলবে।">
      {ids.length > 0 && (
        <Section title="ডাউনলোড চলছে">
          <ul className="sheet divide-y divide-line px-4">
            {ids.map((id) => {
              const lesson = known(id) ?? stored?.find((s) => s.lessonId === id)?.lesson ?? { _id: id, title: active[id].title ?? "পাঠ", isOfflineAvailable: true };
              return <li key={id} className="flex flex-wrap items-center justify-between gap-3 py-4"><strong>{lesson.title}</strong><span className="flex items-center gap-2"><DownloadControl lesson={lesson} /><ConfirmButton question="এই ডাউনলোড বাদ দেবেন?" onConfirm={() => removeLesson(id)}>বাদ দিন</ConfirmButton></span></li>;
            })}
          </ul>
        </Section>
      )}
      <Section title={ids.length ? "তৈরি আছে" : undefined}>
        {isPending ? <Spinner /> : stored.length === 0 ? (
          <Empty icon={Download} title="ফোনে এখনো কোনো পাঠ নেই" action={<Link className="btn" to="/learn">পাঠ বেছে নিন</Link>}>পাঠের পাশের ডাউনলোড বোতাম চাপলে এখানে জমা হবে।</Empty>
        ) : (
          <ul className="sheet px-4">
            {stored.map((s) => {
              const newer = known(s.lessonId);
              return (
                <LessonRow key={s.lessonId} lesson={s.lesson} showClass progress={progress.get(s.lessonId)}>
                  <span className="flex flex-wrap items-center gap-2">
                    {newer?.version > s.version && !active[s.lessonId] && <DownloadControl lesson={newer} stored={s} />}
                    <span className="text-sm text-soft">{fileSize(s.totalBytes)}</span>
                    <ConfirmButton question={`“${s.lesson.title}” ফোন থেকে মুছবেন?`} onConfirm={() => removeLesson(s.lessonId)}><Trash2 size={18} aria-hidden />মুছুন</ConfirmButton>
                  </span>
                </LessonRow>
              );
            })}
          </ul>
        )}
      </Section>
      {saved.length > 0 && <Section title="তালিকায় রাখা পাঠ"><ul className="sheet px-4">{saved.map((l) => <LessonRow key={l._id} lesson={l} showClass progress={progress.get(l._id)} />)}</ul></Section>}
      <div className="mt-8 space-y-6"><Storage /><Install /></div>
    </Page>
  );
}
