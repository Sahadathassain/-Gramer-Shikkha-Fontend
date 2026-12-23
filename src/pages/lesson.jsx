import { useQuery } from "@tanstack/react-query";
import { Bookmark, CheckCircle2, ExternalLink, Flag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../lib/api.js";
import { useAuth } from "../lib/auth.jsx";
import { libraryVersion, storedLesson } from "../lib/downloads.js";
import { bn, className } from "../lib/format.js";
import { useAction, useApi, useProgress, useSavedIds } from "../lib/hooks.js";
import { useStore } from "../lib/store.js";
import { recordProgress, toggleSaved } from "../lib/sync.js";
import { DownloadControl, TypeLabel, Writing } from "../ui/lesson.jsx";
import { MediaPlayer, PdfViewer, useFile } from "../ui/media.jsx";
import { Dialog, ErrorBox, Failed, Note, Page, Spinner, Textarea } from "../ui/kit.jsx";

/** The stored copy opens at once; the server is asked only whether there is something newer. */
export function useLesson(id) {
  const version = useStore(libraryVersion);
  const stored = useQuery({ queryKey: ["stored-lesson", id, version], queryFn: async () => (await storedLesson(id)) ?? null, staleTime: 0, gcTime: 0 });
  const remote = useApi(`/api/lessons/${id}`, { cache: false });
  const copy = stored.data;
  const fresh = remote.data?.data;
  return {
    stored: copy,
    fresh,
    lesson: copy && (!fresh || fresh.version === copy.version) ? copy.lesson : fresh ?? copy?.lesson,
    usingStored: Boolean(copy && (!fresh || fresh.version === copy.version)),
    loading: stored.isPending || (!copy && remote.isPending),
    error: remote.error,
    retry: remote.refetch,
  };
}

export function ReportButton({ targetType, targetId }) {
  const [open, setOpen] = useState(false);
  const send = useAction((reason) => api("/api/reports", { method: "POST", body: { targetType, targetId, reason } }));
  return (
    <>
      <button type="button" className="inline-flex min-h-11 items-center gap-1 text-sm text-soft underline" onClick={() => setOpen(true)}><Flag size={16} aria-hidden />সমস্যা জানান</button>
      {open && (
        <Dialog title="কী সমস্যা?" onClose={() => { setOpen(false); send.reset(); }}>
          {send.isSuccess ? <Note tone="good">জানানো হয়েছে। আমরা দেখব।</Note> : (
            <form onSubmit={(e) => { e.preventDefault(); send.mutate(new FormData(e.currentTarget).get("reason")); }}>
              <Failed of={send} />
              <Textarea label="সমস্যাটি লিখুন" name="reason" required maxLength={500} />
              <button className="btn mt-4" disabled={send.isPending}>পাঠান</button>
            </form>
          )}
        </Dialog>
      )}
    </>
  );
}

function useReadingProgress(ref, enabled, onProgress) {
  useEffect(() => {
    if (!enabled) return;
    let timer;
    const measure = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const box = ref.current?.getBoundingClientRect();
        if (box) onProgress(Math.min(100, Math.max(0, ((innerHeight - box.top) / box.height) * 100)), 0);
      }, 400);
    };
    addEventListener("scroll", measure, { passive: true });
    return () => { removeEventListener("scroll", measure); clearTimeout(timer); };
  }, [enabled]); // eslint-disable-line react-hooks/exhaustive-deps
}

export default function LessonPage() {
  const { id } = useParams();
  const { profile, role } = useAuth();
  const { lesson, stored, fresh, usingStored, loading, error, retry } = useLesson(id);
  const progress = useProgress();
  const saved = useSavedIds().includes(id);
  const quiz = useApi(`/api/quizzes?lessonId=${id}`, { cache: false, enabled: !stored?.quiz });
  const hasQuiz = stored?.quiz || quiz.data?.data;
  const text = useRef(null);
  const last = useRef(0);
  const files = lesson?.files ?? [];
  const entry = progress.get(id);
  const isPublic = lesson?.status === "published";

  // Only the button completes a lesson. Reading and playing count up to 95%.
  const track = (percent, position = 0) => {
    if (!isPublic || Date.now() - last.current < 4000) return;
    last.current = Date.now();
    recordProgress(id, Math.min(percent, 95), position);
  };
  useReadingProgress(text, Boolean(lesson?.body && !files.length && isPublic), track);

  if (loading) return <Page><Spinner /></Page>;
  if (!lesson) return <Page back={{ to: "/learn", label: "পড়াশোনা" }}><ErrorBox error={error} retry={retry} /></Page>;
  const isMine = profile && (role === "admin" || lesson.teacherId?._id === profile._id);

  return (
    <Page back={{ to: lesson.subjectSlug ? `/learn/${lesson.classLevel}/${lesson.subjectSlug}` : `/learn/${lesson.classLevel}`, label: `${className(lesson.classLevel)}, ${lesson.subject}` }} narrow>
      {!isPublic && <Note>এই পাঠটি এখনো প্রকাশিত হয়নি। শুধু আপনি দেখছেন।</Note>}
      <article>
        <header className="mb-5">
          {lesson.chapter && <p className="text-soft">{lesson.chapter}</p>}
          <h1 className="text-3xl">{lesson.title}</h1>
          <p className="mt-1 flex flex-wrap gap-x-4 text-soft"><TypeLabel lesson={lesson} />{lesson.duration > 0 && <span>{bn(lesson.duration)} মিনিট</span>}{lesson.teacherId?.name && <span>শিক্ষক: {lesson.teacherId.name}</span>}</p>
          {lesson.description && <p className="mt-3">{lesson.description}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {isPublic && <DownloadControl lesson={fresh ?? lesson} stored={stored} />}
            <button type="button" className="inline-flex min-h-11 items-center gap-2 font-bold text-cover" aria-pressed={saved} onClick={() => toggleSaved(id)}><Bookmark size={20} fill={saved ? "currentColor" : "none"} aria-hidden />{saved ? "তালিকায় আছে" : "তালিকায় রাখুন"}</button>
          </div>
        </header>

        <div className="space-y-5">
          {files.map((file, i) => {
            const props = { file, stored: usingStored, start: i === 0 ? entry?.position : 0, onProgress: i === 0 ? track : undefined };
            if (file.kind === "pdf") return <PdfViewer key={file.fileId} {...props} />;
            if (file.kind === "image") return <LessonImage key={file.fileId} {...props} />;
            return <MediaPlayer key={file.fileId} {...props} stream={isPublic} />;
          })}
          {lesson.contentUrl && (
            <p className="sheet p-4"><a className="btn btn-line" href={lesson.contentUrl} target="_blank" rel="noreferrer"><ExternalLink size={18} aria-hidden />মূল উৎসে দেখুন</a><span className="mt-2 block text-sm text-soft">এটি অন্য ওয়েবসাইটে খুলবে এবং ইন্টারনেট লাগবে।</span></p>
          )}
          {lesson.body && <div ref={text} className="ruled -mx-4 border-y border-line sm:mx-0 sm:rounded-xl sm:border"><Writing text={lesson.body} /></div>}
        </div>
      </article>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {isPublic && (entry?.completedAt
          ? <p className="flex items-center gap-2 text-lg font-bold text-cover"><CheckCircle2 aria-hidden />পড়া শেষ হয়েছে</p>
          : <button type="button" className="btn" onClick={() => recordProgress(id, 100)}>পড়া শেষ করেছি</button>)}
        {hasQuiz && <Link to={`/lesson/${id}/quiz`} className="btn btn-line">কুইজ দিন</Link>}
        {isMine && <Link to={`/teacher/lessons/${id}`} className="btn btn-line">সম্পাদনা করুন</Link>}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <Link className="link" to={`/ask?lesson=${id}&subject=${encodeURIComponent(lesson.subject)}&class=${lesson.classLevel}`}>না বুঝলে শিক্ষককে প্রশ্ন করুন</Link>
        {profile && <ReportButton targetType="lesson" targetId={id} />}
      </div>
    </Page>
  );
}

function LessonImage({ file, stored }) {
  const { url } = useFile(file, { stored });
  return url ? <img src={url} alt="পাঠের ছবি" className="w-full rounded-lg border border-line" /> : <Spinner />;
}
