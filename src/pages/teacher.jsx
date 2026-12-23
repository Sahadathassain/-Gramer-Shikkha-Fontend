import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, uploadFile } from "../lib/api.js";
import { useAuth } from "../lib/auth.jsx";
import { bn, CLASSES, className, DISTRICTS, fileSize, TYPES } from "../lib/format.js";
import { useAction, useApi } from "../lib/hooks.js";
import { Writing } from "../ui/lesson.jsx";
import { Check, Chips, Empty, ErrorBox, Failed, Input, Loaded, Note, Page, Select, Spinner, Textarea } from "../ui/kit.jsx";
import { AttachmentPicker, QuestionCard, shrinkImage, uploadAll } from "./ask.jsx";
import { ReportButton } from "./lesson.jsx";

function Unverified() {
  const { profile } = useAuth();
  if (profile.verificationStatus === "verified") return null;
  return <Note>{profile.verificationStatus === "rejected" ? "আপনার শিক্ষক অ্যাকাউন্ট অনুমোদিত হয়নি। কারণ জানতে নোটিশ দেখুন।" : "আপনার অ্যাকাউন্ট যাচাই হচ্ছে। অনুমোদনের পর প্রশ্নের উত্তর ও পাঠ দিতে পারবেন।"}</Note>;
}
const useVerified = () => { const { profile, role } = useAuth(); return role === "admin" || profile.verificationStatus === "verified"; };

function AnswerForm({ q }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const send = useAction(async (answer) => api(`/api/questions/${q._id}/answer`, { method: "PATCH", body: { answer, fileIds: await uploadAll(items) } }), { refresh: ["/api/questions/teacher"] });
  if (!open) return <div className="mt-3 flex items-center justify-between"><button type="button" className="btn btn-small" onClick={() => setOpen(true)}>উত্তর লিখুন</button><ReportButton targetType="question" targetId={q._id} /></div>;
  return (
    <form className="mt-4 space-y-4" onSubmit={(e) => { e.preventDefault(); send.mutate(new FormData(e.currentTarget).get("answer")); }}>
      <Textarea label="উত্তর" name="answer" required maxLength={5000} autoFocus />
      <AttachmentPicker items={items} setItems={setItems} pdf />
      <Failed of={send} />
      <button className="btn" disabled={send.isPending}>{send.isPending ? "পাঠানো হচ্ছে…" : "উত্তর পাঠান"}</button>
    </form>
  );
}
export function Desk() {
  const verified = useVerified();
  const [status, setStatus] = useState("pending");
  const query = useApi(`/api/questions/teacher?status=${status}`, { personal: true, enabled: verified });
  const list = query.data ? { ...query, data: { ...query.data, data: query.data.questions } } : query;
  return (
    <Page title="শিক্ষার্থীদের প্রশ্ন" action={<Link className="btn btn-line btn-small" to="/teacher/profile">টিউটর প্রোফাইল</Link>} narrow>
      <Unverified />
      {verified && <>
        <div className="mb-5"><Chips label="প্রশ্নের অবস্থা" value={status} onChange={setStatus} options={[["pending", "উত্তর বাকি"], ["answered", "উত্তর দিয়েছি"]]} /></div>
        <Loaded query={list} empty={<Empty title={status === "pending" ? "সব প্রশ্নের উত্তর দেওয়া হয়েছে" : "এখনো কোনো উত্তর দেননি"} />}>
          {(questions) => <ul className="space-y-4">{questions.map((q) => <QuestionCard key={q._id} q={q} student>{q.status === "pending" && <AnswerForm q={q} />}</QuestionCard>)}</ul>}
        </Loaded>
      </>}
    </Page>
  );
}

const STATUS = { draft: "খসড়া", pending: "যাচাই হচ্ছে", published: "প্রকাশিত", rejected: "সংশোধন দরকার" };
export function MyLessons() {
  const verified = useVerified();
  const query = useApi("/api/lessons/mine", { personal: true });
  return (
    <Page title="আমার পাঠ" action={verified && <Link className="btn" to="/teacher/lessons/new"><Plus aria-hidden />নতুন পাঠ</Link>} narrow>
      <Unverified />
      <Loaded query={query} empty={<Empty title="এখনো কোনো পাঠ লেখেননি" />}>
        {(list) => <ul className="sheet divide-y divide-line px-4">{list.map((l) => (
          <li key={l._id} className="py-4">
            <p className="flex flex-wrap items-center justify-between gap-2"><Link className="text-lg font-bold hover:underline" to={`/lesson/${l._id}`}>{l.title}</Link><span className="tag">{STATUS[l.status]}</span></p>
            <p className="text-soft">{className(l.classLevel)}, {l.subject}</p>
            {l.reviewNote && <p className="mt-1 text-margin">অ্যাডমিনের কথা: {l.reviewNote}</p>}
            <p className="flex flex-wrap gap-x-5"><Link className="link inline-flex min-h-11 items-center" to={`/teacher/lessons/${l._id}`}>সম্পাদনা</Link><Link className="link inline-flex min-h-11 items-center" to={`/teacher/quiz/${l._id}`}>{l.quizStatus ? `কুইজ (${STATUS[l.quizStatus]})` : "কুইজ যোগ করুন"}</Link></p>
          </li>
        ))}</ul>}
      </Loaded>
    </Page>
  );
}

const ACCEPT = { pdf: "application/pdf", audio: "audio/*,.m4a,.ogg", video: "video/mp4,video/webm", text: "image/*" };
export function LessonForm() {
  const { id } = useParams();
  const existing = useApi(id === "new" ? null : `/api/lessons/${id}`, { cache: false, staleTime: 0 });
  const back = { to: "/teacher/lessons", label: "আমার পাঠ" };
  if (id === "new") return <Page title="নতুন পাঠ" back={back} narrow><Editor key="new" /></Page>;
  if (existing.isPending) return <Page back={back}><Spinner /></Page>;
  if (existing.isError) return <Page back={back}><ErrorBox error={existing.error} retry={existing.refetch} /></Page>;
  return <Page title="পাঠ সম্পাদনা" back={back} narrow><Editor key={id} lesson={existing.data.data} /></Page>;
}
function Editor({ lesson }) {
  const { role } = useAuth();
  const navigate = useNavigate();
  const verified = useVerified();
  const [level, setLevel] = useState(lesson?.classLevel ?? "");
  const [subject, setSubject] = useState(lesson?.subjectSlug ?? "");
  const [type, setType] = useState(lesson?.contentType ?? "text");
  const [body, setBody] = useState(lesson?.body ?? "");
  const [files, setFiles] = useState(lesson?.files.map((f) => ({ ...f, _id: f.fileId })) ?? []);
  const catalog = useApi(level ? `/api/catalog?classLevel=${level}` : null);
  const chapters = catalog.data?.data.chapters.filter((c) => c.subjectSlug === subject) ?? [];
  const upload = useAction(async (file) => uploadFile(file.type.startsWith("image/") ? await shrinkImage(file) : file, "lesson", file.name), { onSuccess: (f) => setFiles((all) => [...all, f]) });
  const save = useAction((data) => api(`/api/lessons${lesson ? `/${lesson._id}` : ""}`, { method: lesson ? "PATCH" : "POST", body: data }), {
    refresh: ["/api/lessons", "/api/catalog", "/api/admin"], onSuccess: () => navigate("/teacher/lessons"),
  });
  if (!verified) return <Unverified />;
  return (
    <form className="space-y-5" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      save.mutate({
        title: f.get("title"), description: f.get("description"), classLevel: Number(level), subject, chapterId: f.get("chapterId") || null,
        contentType: type, body, fileIds: files.map((x) => x._id), contentUrl: f.get("contentUrl"), duration: Number(f.get("duration")) || 0,
        isOfflineAvailable: f.get("offline") === "on",
      });
    }}>
      {lesson?.reviewNote && <Note>অ্যাডমিনের কথা: {lesson.reviewNote}</Note>}
      {lesson?.status === "published" && role !== "admin" && <Note>বদলালে পাঠটি আবার যাচাই হবে। ততক্ষণ শিক্ষার্থীরা দেখতে পাবে না।</Note>}
      <Input label="শিরোনাম" name="title" defaultValue={lesson?.title} required maxLength={150} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="শ্রেণি" value={level} onChange={(e) => setLevel(e.target.value)} required placeholder="বেছে নিন" options={CLASSES.map((c) => [c, className(c)])} />
        <Select label="বিষয়" value={subject} onChange={(e) => setSubject(e.target.value)} required placeholder="বেছে নিন" options={(catalog.data?.data.subjects ?? []).map((s) => [s.slug, s.name])} />
      </div>
      {chapters.length > 0 && <Select label="অধ্যায়" name="chapterId" key={`${level}${subject}`} defaultValue={lesson?.chapterId ?? ""} placeholder="কোনোটি নয়" options={chapters.map((c) => [c._id, `${bn(c.order)}. ${c.title}`])} />}
      <Textarea label="এক-দুই লাইনে পাঠের কথা" name="description" defaultValue={lesson?.description} maxLength={1000} style={{ minHeight: "5rem" }} />
      <div><p className="mb-1 font-bold">পাঠের ধরন</p><Chips label="পাঠের ধরন" value={type} onChange={setType} options={Object.entries(TYPES)} /></div>

      <div className="sheet space-y-3 p-4">
        <p className="font-bold">ফাইল</p>
        <ul>{files.map((f) => <li key={f._id} className="flex items-center justify-between gap-2"><span>{f.originalName || { ...TYPES, image: "ছবি" }[f.kind]} ({fileSize(f.bytes)})</span><button type="button" aria-label="ফাইল বাদ দিন" className="grid size-11 place-items-center text-margin" onClick={() => setFiles(files.filter((x) => x !== f))}><Trash2 aria-hidden /></button></li>)}</ul>
        {files.length < 5 && <label className="btn btn-line btn-small has-focus-visible:outline-3">{upload.isPending ? "উঠছে…" : "ফাইল যোগ করুন"}<input type="file" className="sr-only" accept={ACCEPT[type]} disabled={upload.isPending} onChange={(e) => { const [file] = e.target.files; e.target.value = ""; if (file) upload.mutate(file); }} /></label>}
        <Failed of={upload} />
        <p className="text-sm text-soft">পিডিএফ ২০, অডিও ১৫, ভিডিও ৫০, ছবি ৩ এমবি পর্যন্ত। ফাইল যত ছোট, গ্রামের শিক্ষার্থীর তত সুবিধা।</p>
      </div>

      <Textarea label="পাঠের লেখা" value={body} onChange={(e) => setBody(e.target.value)} maxLength={60000} style={{ minHeight: "18rem" }} hint="শিরোনামের আগে ## , তালিকার আগে - , গুরুত্বপূর্ণ লাইনের আগে > , মোটা লেখার দুপাশে ** দিন।" />
      {body && <details className="sheet overflow-hidden"><summary className="cursor-pointer p-4 font-bold">কেমন দেখাবে</summary><div className="ruled border-t border-line"><Writing text={body} /></div></details>}
      <Input label="বাইরের লিংক (থাকলে)" name="contentUrl" type="url" defaultValue={lesson?.contentUrl} hint="বাইরের লিংক ইন্টারনেট ছাড়া খুলবে না।" />
      <Input label="কত মিনিট লাগবে" name="duration" type="number" min={0} max={600} defaultValue={lesson?.duration || ""} />
      <Check label="ডাউনলোড করতে দিন" name="offline" defaultChecked={lesson?.isOfflineAvailable ?? true} />
      <Failed of={save} />
      <button className="btn w-full" disabled={save.isPending || upload.isPending}>{role === "admin" ? "প্রকাশ করুন" : "যাচাইয়ের জন্য পাঠান"}</button>
    </form>
  );
}

const blank = () => ({ key: Math.random(), text: "", options: ["", "", "", ""], correctIndex: 0, explanation: "" });
export function QuizForm() {
  const { id } = useParams();
  const query = useApi(`/api/quizzes?lessonId=${id}`, { cache: false, staleTime: 0, gcTime: 0 });
  const back = { to: "/teacher/lessons", label: "আমার পাঠ" };
  return <Page title="কুইজ" back={back} narrow>{query.isPending ? <Spinner /> : query.isError ? <ErrorBox error={query.error} retry={query.refetch} /> : <QuizEditor lessonId={id} quiz={query.data.data} />}</Page>;
}
function QuizEditor({ lessonId, quiz }) {
  const navigate = useNavigate();
  const verified = useVerified();
  const [title, setTitle] = useState(quiz?.title ?? "");
  const [questions, setQuestions] = useState(() => quiz?.questions.map((q) => ({ ...q, key: q._id })) ?? [blank()]);
  const change = (i, part) => setQuestions(questions.map((q, j) => (j === i ? { ...q, ...part } : q)));
  const save = useAction(() => api(`/api/quizzes/lesson/${lessonId}`, {
    method: "PUT",
    body: {
      title,
      questions: questions.map(({ text, options, correctIndex, explanation }) => {
        const filled = options.map((o, i) => [o.trim(), i]).filter(([o]) => o);
        return { text, explanation, options: filled.map(([o]) => o), correctIndex: filled.findIndex(([, i]) => i === correctIndex) };
      }),
    },
  }), { refresh: ["/api/lessons", "/api/quizzes", "/api/admin"], onSuccess: () => navigate("/teacher/lessons") });
  if (!verified) return <Unverified />;
  const incomplete = questions.some((q) => !q.options[q.correctIndex]?.trim() || q.options.filter((o) => o.trim()).length < 2);
  return (
    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); save.mutate(); }}>
      {quiz?.reviewNote && <Note>অ্যাডমিনের কথা: {quiz.reviewNote}</Note>}
      <Input label="কুইজের নাম" value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={150} />
      {questions.map((q, i) => (
        <fieldset key={q.key} className="sheet space-y-3 p-4">
          <legend className="sr-only">প্রশ্ন {bn(i + 1)}</legend>
          <Textarea label={`প্রশ্ন ${bn(i + 1)}`} value={q.text} onChange={(e) => change(i, { text: e.target.value })} required maxLength={500} style={{ minHeight: "4rem" }} />
          <p className="text-sm text-soft">সঠিক উত্তরের পাশের গোল ঘরে চাপ দিন।</p>
          {q.options.map((o, j) => (
            <div key={j} className="flex items-center gap-3">
              <input type="radio" name={`correct-${q.key}`} className="size-6 shrink-0 accent-cover" aria-label={`বিকল্প ${bn(j + 1)} সঠিক`} checked={q.correctIndex === j} onChange={() => change(i, { correctIndex: j })} />
              <input className="field" aria-label={`বিকল্প ${bn(j + 1)}`} value={o} maxLength={200} onChange={(e) => change(i, { options: q.options.map((x, k) => (k === j ? e.target.value : x)) })} />
            </div>
          ))}
          <Input label="ব্যাখ্যা" value={q.explanation} onChange={(e) => change(i, { explanation: e.target.value })} maxLength={600} />
          {questions.length > 1 && <button type="button" className="link min-h-11 text-margin" onClick={() => setQuestions(questions.filter((_, j) => j !== i))}>এই প্রশ্ন বাদ দিন</button>}
        </fieldset>
      ))}
      {questions.length < 50 && <button type="button" className="btn btn-line" onClick={() => setQuestions([...questions, blank()])}><Plus aria-hidden />আরেকটি প্রশ্ন</button>}
      <Failed of={save} />
      {incomplete && <p className="text-soft">প্রতিটি প্রশ্নে অন্তত দুটি বিকল্প ও সঠিক উত্তর দিন।</p>}
      <button className="btn w-full" disabled={save.isPending || incomplete}>কুইজ জমা দিন</button>
    </form>
  );
}

const TUTOR_STATUS = { pending: "প্রোফাইলটি যাচাই হচ্ছে।", verified: "প্রোফাইলটি তালিকায় আছে। বদলালে আবার যাচাই হবে।", rejected: "প্রোফাইলে সংশোধন দরকার।" };
export function TutorForm() {
  const { profile } = useAuth();
  const query = useApi("/api/tutors/me", { personal: true, cache: false });
  const existing = query.data?.data;
  const save = useAction((data) => api(existing ? "/api/tutors/me" : "/api/tutors", { method: existing ? "PATCH" : "POST", body: data }), { refresh: ["/api/tutors"] });
  const back = { to: "/teacher", label: "প্রশ্ন" };
  if (query.isPending) return <Page back={back}><Spinner /></Page>;
  if (query.isError && query.error.status !== 404) return <Page back={back}><ErrorBox error={query.error} retry={query.refetch} /></Page>;
  const t = existing ?? { name: profile.name, district: profile.district, subjects: profile.subjects ?? [], classLevels: [], teachingMode: ["home"], availableDays: [], medium: "Bangla", supportType: "paid", gender: "" };
  const list = (text) => text.split(",").map((s) => s.trim()).filter(Boolean);
  return (
    <Page title="টিউটর প্রোফাইল" intro="এলাকার শিক্ষার্থীরা আপনাকে খুঁজে পাবে।" back={back} narrow>
      {existing && <Note>{TUTOR_STATUS[t.verificationStatus]}{t.adminNote && ` ${t.adminNote}`}</Note>}
      <form key={existing?.updatedAt} className="space-y-4" onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const f = Object.fromEntries(form);
        save.mutate({ ...f, subjects: list(f.subjects), availableDays: list(f.availableDays), classLevels: form.getAll("classLevels").map(Number), teachingMode: form.getAll("teachingMode"), monthlyFee: Number(f.monthlyFee) || 0 });
      }}>
        <Input label="নাম" name="name" defaultValue={t.name} required maxLength={80} />
        <Textarea label="নিজের সম্পর্কে" name="bio" defaultValue={t.bio} maxLength={1000} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="জেলা" name="district" defaultValue={t.district} required placeholder="বেছে নিন" options={DISTRICTS.map((d) => [d, d])} />
          <Input label="উপজেলা" name="upazila" defaultValue={t.upazila} />
          <Select label="লিঙ্গ (ঐচ্ছিক)" name="gender" defaultValue={t.gender} options={[["", "বলতে চাই না"], ["female", "নারী"], ["male", "পুরুষ"]]} />
          <Input label="ফোন" name="phone" type="tel" defaultValue={t.phone} hint="লগইন করা ব্যবহারকারীরা দেখবেন" />
        </div>
        <Input label="বিষয়" name="subjects" defaultValue={t.subjects.join(", ")} required hint="কমা দিয়ে আলাদা করুন" />
        <fieldset><legend className="font-bold">শ্রেণি</legend><div className="flex flex-wrap gap-x-5">{CLASSES.map((c) => <Check key={c} label={bn(c)} name="classLevels" value={c} defaultChecked={t.classLevels.includes(c)} />)}</div></fieldset>
        <fieldset><legend className="font-bold">কোথায় পড়ান</legend><div className="flex flex-wrap gap-x-5">{[["home", "বাড়িতে"], ["center", "কেন্দ্রে"], ["online", "অনলাইনে"]].map(([v, l]) => <Check key={v} label={l} name="teachingMode" value={v} defaultChecked={t.teachingMode.includes(v)} />)}</div></fieldset>
        <Input label="শিক্ষাগত যোগ্যতা" name="qualification" defaultValue={t.qualification} maxLength={200} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="যেসব দিন পড়ান" name="availableDays" defaultValue={t.availableDays.join(", ")} hint="যেমন: শনি, সোম" />
          <Input label="সময়" name="availableTime" defaultValue={t.availableTime} />
          <Select label="খরচ" name="supportType" defaultValue={t.supportType} options={[["free", "বিনামূল্যে"], ["paid", "ফি লাগে"], ["both", "দুটোই"]]} />
          <Input label="মাসিক ফি (টাকা)" name="monthlyFee" type="number" min={0} defaultValue={t.monthlyFee || ""} />
        </div>
        <Failed of={save} />{save.isSuccess && <Note tone="good">যাচাইয়ের জন্য পাঠানো হয়েছে।</Note>}
        <button className="btn w-full" disabled={save.isPending}>যাচাইয়ের জন্য পাঠান</button>
      </form>
    </Page>
  );
}
