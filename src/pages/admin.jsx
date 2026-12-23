import { useState } from "react";
import { NavLink, Link, useParams } from "react-router-dom";
import { api } from "../lib/api.js";
import { ago, bn, CLASSES, className, date, DISTRICTS } from "../lib/format.js";
import { useAction, useApi } from "../lib/hooks.js";
import { Chips, ConfirmButton, Dialog, Empty, Failed, Input, Loaded, Note, Page, SearchBox, Section, Select, Textarea } from "../ui/kit.jsx";
import { CENTER_TYPES } from "./directory.jsx";

const ALL = ["/api/"];
const send = (method, path, body) => api(path, { method, body });
const as = (query, key) => (query.data ? { ...query, data: { ...query.data, data: query.data[key] } } : query);

function Overview() {
  const query = useApi("/api/admin/stats", { personal: true });
  return (
    <Loaded query={as(query, "stats")}>
      {(s) => {
        const todo = [["review", "শিক্ষক যাচাই", s.pendingTeachers], ["review", "টিউটর যাচাই", s.pendingTutors], ["review", "পাঠ যাচাই", s.pendingLessons], ["review", "কুইজ যাচাই", s.pendingQuizzes], ["reports", "অভিযোগ", s.openReports]].filter(([, , n]) => n);
        const rows = [["এই সপ্তাহে পড়েছে", s.activeStudentsThisWeek], ["এই সপ্তাহে শেষ হওয়া পাঠ", s.lessonsCompletedThisWeek], ["এই সপ্তাহে দেওয়া কুইজ", s.quizzesTakenThisWeek], ["প্রকাশিত পাঠ", s.publishedLessons], ["উত্তর বাকি এমন প্রশ্ন", s.unansweredQuestions], ["উত্তর দেওয়া প্রশ্ন", s.answeredQuestions], ["চলতি বৃত্তি", s.activeScholarships], ["শিক্ষার্থী", s.students], ["শিক্ষক", s.teachers], ["অভিভাবক", s.parents]];
        return <>
          <Section title="আপনার জন্য কাজ">{todo.length ? <ul className="sheet divide-y divide-line">{todo.map(([tab, label, n]) => <li key={label}><Link className="flex items-center justify-between p-4 text-lg hover:bg-tint" to={`/admin/${tab}`}>{label}<strong className="text-margin">{bn(n)}টি</strong></Link></li>)}</ul> : <Empty title="সব কাজ শেষ" />}</Section>
          <Section title="প্ল্যাটফর্মের অবস্থা"><dl className="sheet divide-y divide-line px-4">{rows.map(([label, n]) => <div key={label} className="flex justify-between py-3"><dt>{label}</dt><dd className="font-bold">{bn(n)}</dd></div>)}</dl></Section>
        </>;
      }}
    </Loaded>
  );
}

/** Approve, or reject with a note that the author will see. `seen` names the version on screen. */
function Decide({ path, noteKey = "note", preview, seen }) {
  const [rejecting, setRejecting] = useState(false);
  const act = useAction(({ verdict, note = "" }) => send("PATCH", `${path}/${verdict}`, { [noteKey]: note, ...seen }), { refresh: ALL });
  return (
    <div className="mt-3">
      <div className="flex flex-wrap gap-3">
        {preview && <Link className="btn btn-line btn-small" to={preview}>দেখুন</Link>}
        <button type="button" className="btn btn-small" disabled={act.isPending} onClick={() => act.mutate({ verdict: "approve" })}>অনুমোদন</button>
        <button type="button" className="btn btn-danger btn-small" disabled={act.isPending} onClick={() => setRejecting(true)}>ফেরত দিন</button>
      </div>
      <Failed of={act} />
      {rejecting && <Dialog title="কেন ফেরত দিচ্ছেন?" onClose={() => setRejecting(false)}><form onSubmit={(e) => { e.preventDefault(); act.mutate({ verdict: "reject", note: new FormData(e.currentTarget).get("note") }); setRejecting(false); }}><Textarea label="লেখক এটি দেখবেন" name="note" required maxLength={500} /><button className="btn btn-danger mt-4">ফেরত দিন</button></form></Dialog>}
    </div>
  );
}
function Queue({ title, query, render }) {
  return <Section title={title}><Loaded query={query} empty={<p className="text-soft">কিছু বাকি নেই।</p>}>{(list) => <ul className="space-y-3">{list.map((item) => <li key={item._id} className="sheet p-4">{render(item)}</li>)}</ul>}</Loaded></Section>;
}
function Review() {
  const o = { personal: true, cache: false };
  return <>
    <Queue title="শিক্ষক" query={as(useApi("/api/admin/teachers/pending", o), "teachers")} render={(t) => <><strong>{t.name}</strong>{!t.emailVerified && <p className="text-ochre">এই ইমেইল ঠিকানাটি নিশ্চিত করা হয়নি। অনুমোদনের আগে পরিচয় মিলিয়ে নিন।</p>}<p className="text-soft">{t.email}{t.district && `, ${t.district}`}, {ago(t.createdAt)}</p><p>{[t.subjects.join(", "), t.experience].filter(Boolean).join(". ")}</p><Decide path={`/api/admin/teachers/${t._id}`} /></>} />
    <Queue title="পাঠ" query={useApi("/api/lessons/admin/pending", o)} render={(l) => <><strong>{l.title}</strong><p className="text-soft">{className(l.classLevel)}, {l.subject}, {l.teacherId?.name}</p><Decide path={`/api/lessons/admin/${l._id}`} preview={`/lesson/${l._id}`} seen={{ version: l.version }} /></>} />
    <Queue title="কুইজ" query={useApi("/api/quizzes/admin/pending", o)} render={(q) => <><strong>{q.title}</strong><p className="text-soft">{q.lessonId?.title}, {q.createdBy?.name}</p><details className="mt-2"><summary className="link min-h-11 cursor-pointer py-2">{bn(q.questions.length)}টি প্রশ্ন</summary><ol className="list-[bengali] space-y-2 pl-6">{q.questions.map((x) => <li key={x._id}>{x.text}<ul>{x.options.map((op, i) => <li key={i} className={i === x.correctIndex ? "font-bold text-cover" : ""}>{i === x.correctIndex ? "✓ " : "– "}{op}</li>)}</ul></li>)}</ol></details><Decide path={`/api/quizzes/admin/${q._id}`} seen={{ version: q.version }} /></>} />
    <Queue title="টিউটর" query={useApi("/api/tutors/admin/pending", o)} render={(t) => <><strong>{t.name}</strong><p className="text-soft">{[t.upazila, t.district].filter(Boolean).join(", ")}, {t.phone || t.email}</p><p>{t.subjects.join(", ")}. {t.qualification}</p>{t.bio && <p>{t.bio}</p>}{t.userId?.verificationStatus !== "verified" && <p className="text-ochre">এই শিক্ষকের অ্যাকাউন্ট এখনো যাচাই হয়নি।</p>}<Decide path={`/api/tutors/admin/${t._id}`} noteKey="adminNote" seen={{ updatedAt: t.updatedAt }} /></>} />
  </>;
}

const ROLE = { student: "শিক্ষার্থী", parent: "অভিভাবক", teacher: "শিক্ষক", admin: "অ্যাডমিন" };
function Users() {
  const [role, setRole] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const query = useApi(`/api/admin/users?${new URLSearchParams({ page, ...(role && { role }), ...(search && { search }) })}`, { personal: true, cache: false });
  const active = useAction(({ id, isActive }) => send("PATCH", `/api/admin/users/${id}/active`, { isActive }), { refresh: ["/api/admin/users"] });
  return (
    <>
      <div className="mb-5 space-y-3"><SearchBox label="নাম বা ইমেইল" onSearch={setSearch} /><Chips label="ভূমিকা" value={role} onChange={(v) => { setRole(v); setPage(1); }} options={[["", "সবাই"], ...Object.entries(ROLE)]} /></div>
      <Failed of={active} />
      <Loaded query={as(query, "users")} empty={<Empty title="কেউ নেই" />}>
        {(list, { pagination }) => <>
          <ul className="sheet divide-y divide-line px-4">{list.map((u) => <li key={u._id} className="flex flex-wrap items-center justify-between gap-3 py-3"><span><strong>{u.name}</strong> <span className="tag">{ROLE[u.role]}</span>{u.isActive === false && <span className="ml-2 text-margin">বন্ধ</span>}<span className="block text-sm text-soft">{u.email}, {date(u.createdAt)}</span></span>
            {u.role !== "admin" && (u.isActive === false ? <button type="button" className="btn btn-line btn-small" onClick={() => active.mutate({ id: u._id, isActive: true })}>চালু করুন</button> : <ConfirmButton question={`${u.name} আর লগইন করতে পারবেন না। বন্ধ করবেন?`} onConfirm={() => active.mutate({ id: u._id, isActive: false })}>বন্ধ করুন</ConfirmButton>)}</li>)}</ul>
          {pagination.totalPages > 1 && <p className="mt-4 flex items-center justify-between"><button type="button" className="btn btn-line btn-small" disabled={page <= 1} onClick={() => setPage(page - 1)}>আগের</button>{bn(page)} / {bn(pagination.totalPages)}<button type="button" className="btn btn-line btn-small" disabled={page >= pagination.totalPages} onClick={() => setPage(page + 1)}>পরের</button></p>}
        </>}
      </Loaded>
    </>
  );
}

function Chapters() {
  const [level, setLevel] = useState(6);
  const query = useApi(`/api/catalog?classLevel=${level}`);
  const options = { refresh: ["/api/catalog"] };
  const add = useAction((body) => send("POST", "/api/catalog/chapters", body), options);
  const remove = useAction((id) => send("DELETE", `/api/catalog/chapters/${id}`), options);
  const subject = useAction((body) => send("POST", "/api/catalog/subjects", body), options);
  const rename = useAction(({ slug, name }) => send("PATCH", `/api/catalog/subjects/${slug}`, { name }), options);
  return (
    <>
      <Chips label="শ্রেণি" value={level} onChange={setLevel} options={CLASSES.map((c) => [c, className(c)])} />
      <Failed of={add} /><Failed of={remove} /><Failed of={rename} />
      <Loaded query={query}>
        {({ subjects, chapters }) => <div className="mt-4 space-y-3">{subjects.map((s) => {
          const own = chapters.filter((c) => c.subjectSlug === s.slug);
          return (
            <details key={s.slug} className="sheet p-4"><summary className="min-h-8 cursor-pointer font-bold">{s.name} ({bn(own.length)}টি অধ্যায়)</summary>
              <ol className="my-3 divide-y divide-line">{own.map((c) => <li key={c._id} className="flex items-center justify-between gap-3 py-2">{bn(c.order)}. {c.title}<ConfirmButton question={`“${c.title}” মুছবেন?`} onConfirm={() => remove.mutate(c._id)}>মুছুন</ConfirmButton></li>)}</ol>
              <form className="flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); const form = e.currentTarget; add.mutate({ subjectSlug: s.slug, classLevel: level, title: new FormData(form).get("title"), order: Math.max(0, ...own.map((c) => c.order)) + 1 }, { onSuccess: () => form.reset() }); }}><div className="min-w-48 flex-1"><Input label="নতুন অধ্যায়" name="title" required maxLength={150} /></div><button className="btn btn-small">যোগ করুন</button></form>
              <form className="mt-4 flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); rename.mutate({ slug: s.slug, name: new FormData(e.currentTarget).get("name") }); }}><div className="min-w-48 flex-1"><Input label="বিষয়ের নাম" name="name" defaultValue={s.name} required maxLength={60} /></div><button className="btn btn-line btn-small">নাম বদলান</button></form>
            </details>
          );
        })}</div>}
      </Loaded>
      <Section title="নতুন বিষয়">
        <form className="sheet space-y-4 p-4" onSubmit={(e) => { e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); subject.mutate({ name: f.get("name"), slug: f.get("slug"), color: f.get("color"), classLevels: [level] }, { onSuccess: () => form.reset() }); }}>
          <Input label="নাম" name="name" required maxLength={60} /><Input label="ইংরেজি সংকেত" name="slug" required pattern="[a-z0-9\-]{2,40}" hint="ছোট হাতের অক্ষর, যেমন: home-science" />
          <Select label="খাতার রং" name="color" options={[["green", "সবুজ"], ["red", "লাল"], ["blue", "নীল"], ["teal", "ফিরোজা"], ["ochre", "হলদে"], ["plum", "বেগুনি"], ["slate", "ধূসর"]]} />
          <Failed of={subject} /><button className="btn">{className(level)}তে যোগ করুন</button>
        </form>
      </Section>
    </>
  );
}

const CATEGORY = [["merit", "মেধাবৃত্তি"], ["need-based", "আর্থিক প্রয়োজন"], ["girl-student", "ছাত্রীদের জন্য"], ["education-support", "শিক্ষা সহায়তা"], ["general", "সাধারণ"]];
const VERIFIED = [["unverified", "যাচাই হয়নি"], ["verified", "যাচাই করা"]];
/** [name, label, type, options/extra]. "list" is comma-separated text, "lines" one item per line. */
const SCHOLARSHIP = [
  ["title", "নাম", "text", { required: true }], ["provider", "প্রতিষ্ঠান", "text", { required: true }], ["description", "বিবরণ", "area", { required: true }],
  ["category", "ধরন", CATEGORY], ["amount", "টাকা", "number"], ["amountType", "কীভাবে দেওয়া হয়", [["one-time", "এককালীন"], ["monthly", "মাসিক"], ["yearly", "বার্ষিক"], ["full-support", "পূর্ণ সহায়তা"]]],
  ["eligibleClasses", "শ্রেণি", "numbers", { hint: "যেমন: 6, 7, 8। ফাঁকা মানে সব শ্রেণি" }], ["eligibleDistricts", "জেলা", "list", { hint: "ফাঁকা মানে সারা দেশ" }], ["eligibility", "যোগ্যতা", "lines", { hint: "প্রতি লাইনে একটি" }],
  ["deadline", "শেষ তারিখ", "date"], ["applicationMethod", "আবেদনের নিয়ম", "area"], ["applicationUrl", "আবেদনের লিংক", "url"], ["sourceUrl", "অফিসিয়াল উৎসের লিংক", "url", { hint: "যাচাই করা দেখাতে হলে লাগবে" }], ["contactInfo", "যোগাযোগ", "text"],
  ["verificationStatus", "যাচাই", VERIFIED], ["status", "অবস্থা", [["draft", "খসড়া"], ["published", "প্রকাশিত"], ["closed", "বন্ধ"]]],
];
const CENTER = [
  ["name", "নাম", "text", { required: true }], ["type", "ধরন", CENTER_TYPES], ["district", "জেলা", DISTRICTS.map((d) => [d, d])], ["upazila", "উপজেলা", "text"], ["union", "ইউনিয়ন", "text"], ["address", "ঠিকানা", "text"],
  ["facilities", "সুবিধা", "list", { hint: "কমা দিয়ে আলাদা করুন" }], ["openingHours", "খোলার সময়", "text"], ["contact", "যোগাযোগ", "text"], ["verificationStatus", "যাচাই", VERIFIED], ["status", "অবস্থা", [["published", "প্রকাশিত"], ["draft", "খসড়া"]]],
];
const toText = (type, v) => (v == null ? "" : type === "date" ? new Date(v).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" }) : type === "lines" ? v.join("\n") : Array.isArray(v) ? v.join(", ") : v);
const fromText = (type, v) => {
  if (type === "number") return Number(v) || 0;
  if (type === "date") return v ? `${v}T23:59:59+06:00` : null; // open until the end of that day in Bangladesh
  if (type === "lines") return v.split("\n").map((x) => x.trim()).filter(Boolean);
  if (type === "list") return v.split(",").map((x) => x.trim()).filter(Boolean);
  if (type === "numbers") return v.split(",").map(Number).filter(Boolean);
  return v;
};
function Records({ path, fields, title }) {
  const [editing, setEditing] = useState(null);
  const query = useApi(`${path}/admin/all`, { personal: true, cache: false });
  const save = useAction((body) => send(editing._id ? "PATCH" : "POST", editing._id ? `${path}/${editing._id}` : path, body), { refresh: [path, "/api/admin/stats"], onSuccess: () => setEditing(null) });
  const remove = useAction((id) => send("DELETE", `${path}/${id}`), { refresh: [path, "/api/admin/stats"] });
  if (editing) return (
    <form className="sheet space-y-4 p-5" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); save.mutate(Object.fromEntries(fields.map(([name, , type]) => [name, fromText(type, f.get(name))]))); }}>
      <h2 className="text-xl">{editing._id ? "সম্পাদনা" : `নতুন ${title}`}</h2>
      {fields.map(([name, label, type, extra]) => {
        const props = { key: name, name, label, defaultValue: toText(type, editing[name]), ...extra };
        const { key, ...rest } = props;
        if (Array.isArray(type)) return <Select key={key} {...rest} defaultValue={editing[name] ?? type[0][0]} options={type} />;
        if (type === "area" || type === "lines") return <Textarea key={key} {...rest} />;
        return <Input key={key} {...rest} type={["number", "date", "url"].includes(type) ? type : "text"} />;
      })}
      <Failed of={save} />
      <div className="flex gap-3"><button className="btn" disabled={save.isPending}>রেখে দিন</button><button type="button" className="btn btn-line" onClick={() => { setEditing(null); save.reset(); }}>বাতিল</button></div>
    </form>
  );
  return (
    <>
      <button type="button" className="btn mb-5" onClick={() => setEditing({})}>নতুন {title} যোগ করুন</button>
      <Failed of={remove} />
      <Loaded query={query} empty={<Empty title={`এখনো কোনো ${title} নেই`} />}>
        {(list) => <ul className="sheet divide-y divide-line px-4">{list.map((r) => <li key={r._id} className="flex flex-wrap items-center justify-between gap-3 py-3"><span><strong>{r.title ?? r.name}</strong><span className="block text-sm text-soft">{fields.find(([n]) => n === "status")[2].find(([v]) => v === r.status)?.[1]}, {VERIFIED.find(([v]) => v === r.verificationStatus)?.[1] ?? "যাচাই হয়নি"}{r.deadline && `, শেষ ${date(r.deadline)}`}</span></span><span className="flex gap-2"><button type="button" className="btn btn-line btn-small" onClick={() => setEditing(r)}>সম্পাদনা</button><ConfirmButton question={`“${r.title ?? r.name}” একেবারে মুছবেন?`} onConfirm={() => remove.mutate(r._id)}>মুছুন</ConfirmButton></span></li>)}</ul>}
      </Loaded>
    </>
  );
}

const TARGET = { question: "প্রশ্ন", lesson: "পাঠ", tutor: "টিউটর" };
function Reports() {
  const query = useApi("/api/reports", { personal: true, cache: false });
  const resolve = useAction(({ id, hide }) => send("PATCH", `/api/reports/${id}/resolve`, { hide }), { refresh: ALL });
  return <><Failed of={resolve} /><Loaded query={query} empty={<Empty title="কোনো অভিযোগ নেই" />}>{(list) => <ul className="space-y-3">{list.map((r) => <li key={r._id} className="sheet p-4"><p className="text-sm text-soft">{TARGET[r.targetType]}, জানিয়েছেন {r.reporterId?.name}, {ago(r.createdAt)}</p><p className="font-bold">{r.reason}</p><blockquote className="my-2 border-l-4 border-line pl-3">{r.target ? r.target.title ?? r.target.name ?? r.target.question : "মুছে ফেলা হয়েছে"}{r.target?.answer && <span className="block text-soft">উত্তর: {r.target.answer}</span>}</blockquote><div className="flex flex-wrap gap-3">{r.target && <ConfirmButton question="এটি সবার কাছ থেকে লুকাবেন?" onConfirm={() => resolve.mutate({ id: r._id, hide: true })}>লুকিয়ে ফেলুন</ConfirmButton>}<button type="button" className="btn btn-line btn-small" onClick={() => resolve.mutate({ id: r._id, hide: false })}>সমস্যা নেই</button></div></li>)}</ul>}</Loaded></>;
}
function Announce() {
  const post = useAction((body) => send("POST", "/api/notifications/announce", body), { refresh: ["/api/notifications"] });
  return (
    <form className="sheet space-y-4 p-5" onSubmit={(e) => { e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); const [kind, value] = f.get("to").split(":"); post.mutate({ title: f.get("title"), body: f.get("body"), ...(value && { [kind]: kind === "classLevel" ? Number(value) : value }) }, { onSuccess: () => form.reset() }); }}>
      <Select label="কাদের জন্য" name="to" options={[["all", "সবাই"], ["role:student", "সব শিক্ষার্থী"], ["role:teacher", "সব শিক্ষক"], ["role:parent", "সব অভিভাবক"], ...CLASSES.map((c) => [`classLevel:${c}`, className(c)])]} />
      <Input label="শিরোনাম" name="title" required maxLength={120} /><Textarea label="বিস্তারিত" name="body" maxLength={500} />
      <Failed of={post} />{post.isSuccess && <Note tone="good">{bn(post.data.data.recipients)} জনকে পাঠানো হয়েছে।</Note>}
      <button className="btn" disabled={post.isPending}>পাঠান</button>
    </form>
  );
}

const TABS = {
  overview: ["সারসংক্ষেপ", Overview], review: ["যাচাই", Review], reports: ["অভিযোগ", Reports], users: ["ব্যবহারকারী", Users], chapters: ["বিষয় ও অধ্যায়", Chapters],
  scholarships: ["বৃত্তি", () => <Records key="s" path="/api/scholarships" fields={SCHOLARSHIP} title="বৃত্তি" />], centers: ["কেন্দ্র", () => <Records key="c" path="/api/centers" fields={CENTER} title="কেন্দ্র" />], announce: ["ঘোষণা", Announce],
};
export default function Admin() {
  const { tab = "overview" } = useParams();
  const [title, View] = TABS[tab] ?? TABS.overview;
  return (
    <Page title={title} narrow>
      <nav aria-label="পরিচালনা" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2">{Object.entries(TABS).map(([key, [label]]) => <NavLink key={key} end className="chip" to={key === "overview" ? "/admin" : `/admin/${key}`}>{label}</NavLink>)}</nav>
      <View key={tab} />
    </Page>
  );
}
