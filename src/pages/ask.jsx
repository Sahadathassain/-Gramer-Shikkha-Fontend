import { Camera, Mic, Square, Trash2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api, uploadFile } from "../lib/api.js";
import { useAuth } from "../lib/auth.jsx";
import { ago, bn, CLASSES, className, COMMON_SUBJECTS } from "../lib/format.js";
import { useAction, useApi, useTitle } from "../lib/hooks.js";
import { online, useStore } from "../lib/store.js";
import { discardItem, enqueue, pendingItems, progressVersion, syncState } from "../lib/sync.js";
import { Attachment } from "../ui/media.jsx";
import { Empty, Failed, Loaded, Note, Page, Section, Select, Textarea } from "../ui/kit.jsx";
import { ReportButton } from "./lesson.jsx";

/** Phone photos are several megabytes; a readable page needs far less. */
export async function shrinkImage(file, max = 1400) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width * scale;
  canvas.height = bitmap.height * scale;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.72));
}

const MAX_SECONDS = 120;
export function AttachmentPicker({ items, setItems, pdf }) {
  const [recorder, setRecorder] = useState(null);
  const [error, setError] = useState("");
  const live = useRef(null);
  useEffect(() => () => live.current?.stream.getTracks().forEach((t) => t.stop()), []);
  const add = (blob, kind) => setItems((all) => [...all, { blob, kind, url: URL.createObjectURL(blob) }].slice(0, 3));

  const pick = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    if (file.type === "application/pdf") return add(file, "pdf");
    try { add(await shrinkImage(file), "image"); } catch { setError("ছবিটি খোলা গেল না। অন্য ছবি দিন।"); }
  };
  const record = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const media = new MediaRecorder(stream, { audioBitsPerSecond: 24000 });
      const parts = [];
      media.ondataavailable = (e) => parts.push(e.data);
      const timer = setTimeout(() => media.state !== "inactive" && media.stop(), MAX_SECONDS * 1000);
      media.onstop = () => {
        clearTimeout(timer);
        stream.getTracks().forEach((t) => t.stop());
        live.current = null;
        setRecorder(null);
        if (parts.length) add(new Blob(parts, { type: media.mimeType.split(";")[0] }), "audio");
      };
      media.start();
      live.current = media;
      setRecorder(media);
    } catch { setError("মাইক্রোফোন চালু করা গেল না। ব্রাউজারের অনুমতি দেখুন।"); }
  };
  return (
    <div>
      {error && <Note tone="error">{error}</Note>}
      <div className="flex flex-wrap gap-3">
        {items.length < 3 && <label className="btn btn-line btn-small has-focus-visible:outline-3"><Camera size={18} aria-hidden />{pdf ? "ছবি বা পিডিএফ" : "ছবি দিন"}<input type="file" accept={pdf ? "image/*,application/pdf" : "image/*"} className="sr-only" onChange={pick} /></label>}
        {recorder
          ? <button type="button" className="btn btn-danger btn-small" onClick={() => recorder.stop()}><Square size={18} aria-hidden />রেকর্ড শেষ করুন</button>
          : items.length < 3 && "MediaRecorder" in window && <button type="button" className="btn btn-line btn-small" onClick={record}><Mic size={18} aria-hidden />কথা বলে জানান</button>}
      </div>
      {recorder && <p role="status" className="mt-2 text-margin">রেকর্ড হচ্ছে, সর্বোচ্চ {bn(MAX_SECONDS / 60)} মিনিট।</p>}
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item.url} className="flex items-center gap-3">
            {item.kind === "image" ? <img src={item.url} alt="আপনার ছবি" className="h-24 rounded border border-line" /> : item.kind === "audio" ? <audio controls src={item.url} className="min-w-0 flex-1" /> : <span>পিডিএফ ফাইল</span>}
            <button type="button" aria-label="বাদ দিন" className="grid size-11 place-items-center text-margin" onClick={() => setItems((all) => all.filter((x) => x !== item))}><Trash2 aria-hidden /></button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export const uploadAll = (items) => Promise.all(items.map((i) => uploadFile(i.blob, "question"))).then((files) => files.map((f) => f._id));

function AskForm() {
  const { profile } = useAuth();
  const [params] = useSearchParams();
  const connected = useStore(online);
  const [level, setLevel] = useState(params.get("class") || profile.classLevel || "");
  const [items, setItems] = useState([]);
  const catalog = useApi(level ? `/api/catalog?classLevel=${level}` : null);
  const teachers = useApi("/api/questions/teachers", { personal: true });
  const subjects = catalog.data?.data.subjects.map((s) => s.name) ?? (catalog.isError ? COMMON_SUBJECTS : []);
  const send = useAction(async (form) => {
    const payload = {
      question: form.get("question"), subject: form.get("subject"), classLevel: String(level),
      teacherId: form.get("teacherId") || null, lessonId: params.get("lesson") || null,
    };
    if (items.length) await api("/api/questions", { method: "POST", body: { ...payload, fileIds: await uploadAll(items) } });
    else await enqueue("question", payload); // waits on the phone when there is no connection
  }, { refresh: ["/api/questions/my"] });

  return (
    <form className="sheet space-y-5 p-4 sm:p-6" onSubmit={(e) => {
      e.preventDefault();
      const form = e.currentTarget;
      send.mutate(new FormData(form), { onSuccess: () => { form.reset(); setItems([]); } });
    }}>
      <Textarea label="আপনার প্রশ্ন" name="question" required maxLength={3000} placeholder="যেমন: আলাদা হর থাকলে ভগ্নাংশ কীভাবে যোগ করব?" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="শ্রেণি" value={level} onChange={(e) => setLevel(e.target.value)} required placeholder="বেছে নিন" options={CLASSES.map((c) => [c, className(c)])} />
        <Select label="বিষয়" name="subject" key={`${level}-${subjects.length}`} defaultValue={params.get("subject") ?? ""} required placeholder="বেছে নিন" options={subjects.map((s) => [s, s])} />
      </div>
      {teachers.data?.data.length > 0 && <Select label="শিক্ষক" name="teacherId" placeholder="যেকোনো শিক্ষক" options={teachers.data.data.map((t) => [t._id, `${t.name}${t.subjects.length ? ` (${t.subjects.join(", ")})` : ""}`])} />}
      <AttachmentPicker items={items} setItems={setItems} />
      {!connected && <Note>{items.length ? "ছবি বা অডিও পাঠাতে ইন্টারনেট লাগবে।" : "ইন্টারনেট নেই। প্রশ্নটি ফোনে থাকবে, সংযোগ পেলে নিজে থেকে যাবে।"}</Note>}
      <Failed of={send} />
      {send.isSuccess && <Note tone="good">প্রশ্নটি রাখা হয়েছে। উত্তর এলে নোটিশ পাবেন।</Note>}
      <button className="btn w-full sm:w-auto" disabled={send.isPending || (!connected && items.length > 0)}>{send.isPending ? "পাঠানো হচ্ছে…" : "প্রশ্ন পাঠান"}</button>
      <p className="text-sm text-soft">শিক্ষক শুধু আপনার প্রথম নাম ও শ্রেণি দেখবেন। প্রশ্নে ফোন নম্বর বা ঠিকানা লিখবেন না।</p>
    </form>
  );
}

export function QuestionCard({ q, student, children }) {
  return (
    <li className="sheet p-4">
      <p className="flex flex-wrap gap-x-3 text-sm text-soft"><span>{q.subject}, {className(q.classLevel)}</span>{student && <span>{q.studentId?.name}</span>}<span>{ago(q.createdAt)}</span></p>
      <p className="mt-1 text-lg font-bold whitespace-pre-wrap [overflow-wrap:anywhere]">{q.question}</p>
      <div className="mt-2 space-y-2">{q.attachments?.map((f) => <Attachment key={f.fileId} file={f} />)}</div>
      {q.isHidden && <p className="mt-2 text-ochre">অ্যাডমিন এই প্রশ্ন বা উত্তরটি সরিয়ে রেখেছেন।</p>}
      {q.status === "answered" && !q.isHidden && (
        <div className="mt-3 border-l-4 border-margin pl-4">
          <p className="text-sm text-soft">{q.teacherId?.name ?? "শিক্ষক"} লিখেছেন</p>
          <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{q.answer}</p>
          <div className="mt-2 space-y-2">{q.answerAttachments?.map((f) => <Attachment key={f.fileId} file={f} />)}</div>
        </div>
      )}
      {children}
    </li>
  );
}

function MyQuestions() {
  const version = useStore(progressVersion);
  const { pending, failed } = useStore(syncState);
  const waiting = useQuery({ queryKey: ["waiting", version, pending, failed], queryFn: () => pendingItems("question"), gcTime: 0, placeholderData: (p) => p }).data ?? [];
  const query = useApi("/api/questions/my", { personal: true });
  const { refetch } = query;
  useEffect(() => { if (version) refetch(); }, [version, refetch]); // a sync may have delivered one
  const list = useMemo(() => query.data && { ...query, data: { ...query.data, data: query.data.questions } }, [query]);
  return (
    <Section title="আমার প্রশ্ন">
      {waiting.length > 0 && (
        <ul className="mb-4 space-y-4">
          {waiting.map((w) => (
            <li key={w.clientId} className="sheet border-dashed p-4">
              <p className="text-sm text-ochre">{w.error ? "পাঠানো যায়নি। বিষয় ও শ্রেণি দেখে আবার লিখুন।" : "সংযোগ পেলে যাবে"}</p>
              <p className="font-bold">{w.payload.question}</p>
              <button type="button" className="link mt-1 min-h-11" onClick={() => discardItem(w.clientId)}>বাদ দিন</button>
            </li>
          ))}
        </ul>
      )}
      <Loaded query={list ?? query} empty={waiting.length ? <></> : <Empty title="এখনো কোনো প্রশ্ন করেননি" />}>
        {(questions) => <ul className="space-y-4">{questions.map((q) => (
          <QuestionCard key={q._id} q={q}>
            <div className="mt-2 flex items-center justify-between">{q.status === "pending" ? <span className="tag">উত্তরের অপেক্ষায়</span> : <span />}{q.status === "answered" && <ReportButton targetType="question" targetId={q._id} />}</div>
          </QuestionCard>
        ))}</ul>}
      </Loaded>
    </Section>
  );
}

export default function Ask() {
  useTitle("শিক্ষককে প্রশ্ন");
  const { role, status } = useAuth();
  if (status === "loading") return null;
  return (
    <Page title="শিক্ষককে প্রশ্ন" intro="যেটা বুঝতে পারছেন না, সেটাই লিখুন। ছবি তুলে বা কথা বলেও জানাতে পারেন।" narrow>
      {role === "student" ? <><AskForm /><MyQuestions /></>
        : role === "teacher" ? <Empty title="প্রশ্নের উত্তর দিতে চান?" action={<Link className="btn" to="/teacher">প্রশ্নগুলো দেখুন</Link>} />
        : role ? <Empty title="শুধু শিক্ষার্থীরা প্রশ্ন করতে পারে">সন্তানের অ্যাকাউন্ট থেকে প্রশ্ন পাঠান।</Empty>
        : <Empty title="প্রশ্ন করতে লগইন করুন" action={<span className="flex flex-wrap justify-center gap-3"><Link className="btn" to="/login?next=/ask">লগইন</Link><Link className="btn btn-line" to="/register">নতুন অ্যাকাউন্ট</Link></span>}>তাহলে উত্তর এলে আপনাকে জানানো যাবে। অ্যাকাউন্ট খুলতে টাকা লাগে না।</Empty>}
    </Page>
  );
}
