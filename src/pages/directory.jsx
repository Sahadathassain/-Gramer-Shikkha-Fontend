import { BadgeCheck, Bell, BellOff, ExternalLink, MapPin, Phone } from "lucide-react";
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api.js";
import { useAuth } from "../lib/auth.jsx";
import { bn, CLASSES, className, date, daysLeft, DISTRICTS } from "../lib/format.js";
import { useAction, useApi } from "../lib/hooks.js";
import { Check, Chips, Empty, Failed, Loaded, Note, Page, SearchBox, Select } from "../ui/kit.jsx";
import { ReportButton } from "./lesson.jsx";

const Verified = ({ yes }) => yes
  ? <span className="tag"><BadgeCheck size={16} aria-hidden />যাচাই করা</span>
  : <span className="tag bg-ochre-tint text-ochre">যাচাই হয়নি</span>;
const DistrictSelect = (props) => <Select label="জেলা" placeholder="সব জেলা" options={DISTRICTS.map((d) => [d, d])} {...props} />;

function useFilters(initial = {}) {
  const [values, setValues] = useState(initial);
  const set = useCallback((name, value) => setValues((v) => (v[name] === value ? v : { ...v, [name]: value })), []);
  const search = useCallback((text) => set("search", text), [set]);
  const query = new URLSearchParams(Object.entries(values).filter(([, v]) => v)).toString();
  return { values, set, search, query, active: Boolean(query) };
}
function usePages(path, query) {
  const [state, setState] = useState({ query, limit: 20 });
  const limit = state.query === query ? state.limit : 20;
  const result = useApi(`${path}?${query}${query ? "&" : ""}limit=${limit}`);
  const total = result.data?.pagination?.total ?? 0;
  const more = total > limit && limit < 100 && (
    <button type="button" className="btn btn-line mt-5 w-full" onClick={() => setState({ query, limit: Math.min(100, limit + 20) })}>আরও দেখুন</button>
  );
  return [result, more];
}

const AMOUNT = { "one-time": "এককালীন", monthly: "প্রতি মাসে", yearly: "প্রতি বছর", "full-support": "পূর্ণ সহায়তা" };
function ScholarshipCard({ s, reminded, canRemind }) {
  const left = s.deadline && daysLeft(s.deadline);
  const remind = useAction(() => api(`/api/scholarships/${s._id}/reminder`, { method: reminded ? "DELETE" : "PUT" }), { refresh: ["/api/scholarships/reminders"] });
  return (
    <li className="sheet p-5">
      <div className="flex flex-wrap items-start justify-between gap-2"><h2 className="text-xl">{s.title}</h2><Verified yes={s.verificationStatus === "verified"} /></div>
      <p className="text-soft">{s.provider}</p>
      <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
        {(s.amount > 0 || s.amountType === "full-support") && <div><dt className="text-sm text-soft">সহায়তা</dt><dd className="font-bold">{s.amount > 0 && `৳${bn(s.amount)} `}{AMOUNT[s.amountType]}</dd></div>}
        <div><dt className="text-sm text-soft">শেষ তারিখ</dt><dd className={left != null && left <= 7 ? "font-bold text-margin" : "font-bold"}>{s.deadline ? `${date(s.deadline)} (${bn(left)} দিন বাকি)` : "উল্লেখ নেই"}</dd></div>
        <div><dt className="text-sm text-soft">শ্রেণি</dt><dd className="font-bold">{s.eligibleClasses.length ? s.eligibleClasses.map(bn).join(", ") : "সব"}</dd></div>
        <div><dt className="text-sm text-soft">এলাকা</dt><dd className="font-bold">{s.eligibleDistricts.length ? s.eligibleDistricts.join(", ") : "সারা দেশ"}</dd></div>
      </dl>
      <details className="mt-3">
        <summary className="link min-h-11 cursor-pointer py-2">যোগ্যতা ও আবেদনের নিয়ম</summary>
        <p className="whitespace-pre-wrap">{s.description}</p>
        {s.eligibility.length > 0 && <ul className="mt-2 list-disc pl-6">{s.eligibility.map((e) => <li key={e}>{e}</li>)}</ul>}
        {s.applicationMethod && <p className="mt-2 whitespace-pre-wrap"><strong>আবেদন:</strong> {s.applicationMethod}</p>}
        {s.contactInfo && <p className="mt-2"><strong>যোগাযোগ:</strong> {s.contactInfo}</p>}
        {s.sourceUrl && <p className="mt-2"><a className="link" href={s.sourceUrl} target="_blank" rel="noreferrer">তথ্যের উৎস</a></p>}
      </details>
      <Failed of={remind} />
      <div className="mt-3 flex flex-wrap gap-3">
        {s.applicationUrl && <a className="btn btn-small" href={s.applicationUrl} target="_blank" rel="noreferrer"><ExternalLink size={18} aria-hidden />আবেদনের পাতা</a>}
        {canRemind && left > 0 && <button type="button" className="btn btn-line btn-small" aria-pressed={reminded} disabled={remind.isPending} onClick={() => remind.mutate()}>{reminded ? <BellOff size={18} aria-hidden /> : <Bell size={18} aria-hidden />}{reminded ? "মনে করানো বন্ধ" : "মনে করিয়ে দিন"}</button>}
      </div>
    </li>
  );
}
export function Scholarships() {
  const { profile, role } = useAuth();
  const f = useFilters();
  const [query, more] = usePages("/api/scholarships", f.query);
  const reminders = useApi("/api/scholarships/reminders", { personal: true, enabled: Boolean(role) }).data?.data ?? [];
  return (
    <Page title="বৃত্তি" intro="আবেদনের আগে সব সময় অফিসিয়াল উৎস দেখে নিন। কোনো বৃত্তির জন্য এখানে টাকা দিতে হয় না।" narrow>
      <div className="mb-6 space-y-4">
        <SearchBox label="বৃত্তি বা প্রতিষ্ঠানের নাম" onSearch={f.search} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Select label="শ্রেণি" placeholder="সব শ্রেণি" options={CLASSES.map((c) => [c, className(c)])} onChange={(e) => f.set("classLevel", e.target.value)} />
          <DistrictSelect onChange={(e) => f.set("district", e.target.value)} />
          <Select label="ধরন" placeholder="সব ধরন" options={[["merit", "মেধাবৃত্তি"], ["need-based", "আর্থিক প্রয়োজন"], ["girl-student", "ছাত্রীদের জন্য"], ["education-support", "শিক্ষা সহায়তা"], ["general", "সাধারণ"]]} onChange={(e) => f.set("category", e.target.value)} />
        </div>
      </div>
      <Loaded query={query} empty={<Empty title={f.active ? "এই শর্তে কোনো বৃত্তি নেই" : "এখন কোনো চলতি বৃত্তি নেই"}>নতুন বৃত্তি যাচাই করে এখানে যোগ করা হবে।</Empty>}>
        {(list) => <ul className="space-y-4">{list.map((s) => <ScholarshipCard key={s._id} s={s} canRemind={Boolean(profile)} reminded={reminders.includes(s._id)} />)}</ul>}
      </Loaded>
      {more}
    </Page>
  );
}

const MODES = { home: "বাড়িতে", center: "কেন্দ্রে", online: "অনলাইনে" };
const SUPPORT = { free: "বিনামূল্যে", paid: "ফি লাগে", both: "ফ্রি ও পেইড" };
function TutorCard({ t }) {
  const { profile } = useAuth();
  const contact = useAction(() => api(`/api/tutors/${t._id}/contact`));
  const info = contact.data?.data;
  return (
    <li className="sheet p-5">
      <div className="flex flex-wrap items-start justify-between gap-2"><h2 className="text-xl">{t.name}</h2><Verified yes /></div>
      <p className="flex items-center gap-1 text-soft"><MapPin size={16} aria-hidden />{[t.area, t.upazila, t.district].filter(Boolean).join(", ")}</p>
      {t.bio && <p className="mt-2">{t.bio}</p>}
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="text-soft">বিষয়</dt><dd>{t.subjects.join(", ") || "উল্লেখ নেই"}</dd>
        <dt className="text-soft">শ্রেণি</dt><dd>{t.classLevels.map(bn).join(", ") || "উল্লেখ নেই"}</dd>
        {t.qualification && <><dt className="text-soft">যোগ্যতা</dt><dd>{t.qualification}</dd></>}
        <dt className="text-soft">পড়ান</dt><dd>{t.teachingMode.map((m) => MODES[m]).join(", ")}</dd>
        {(t.availableDays.length > 0 || t.availableTime) && <><dt className="text-soft">সময়</dt><dd>{[t.availableDays.join(", "), t.availableTime].filter(Boolean).join(", ")}</dd></>}
        <dt className="text-soft">খরচ</dt><dd>{SUPPORT[t.supportType]}{t.monthlyFee > 0 && `, মাসে ৳${bn(t.monthlyFee)}`}{t.feeNote && ` (${t.feeNote})`}</dd>
      </dl>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {!profile ? <Link className="btn btn-line btn-small" to="/login?next=/tutors">যোগাযোগ দেখতে লগইন করুন</Link>
          : info ? <p className="flex flex-wrap gap-x-4 font-bold">{info.phone && <a className="link inline-flex min-h-11 items-center gap-1" href={`tel:${info.phone}`}><Phone size={18} aria-hidden />{info.phone}</a>}{info.email && <a className="link inline-flex min-h-11 items-center" href={`mailto:${info.email}`}>{info.email}</a>}{!info.phone && !info.email && "যোগাযোগের তথ্য দেওয়া নেই"}</p>
          : <button type="button" className="btn btn-line btn-small" disabled={contact.isPending} onClick={() => contact.mutate()}>যোগাযোগ দেখুন</button>}
        {profile && <ReportButton targetType="tutor" targetId={t._id} />}
      </div>
      <Failed of={contact} />
    </li>
  );
}
export function Tutors() {
  const f = useFilters();
  const [query, more] = usePages("/api/tutors", f.query);
  return (
    <Page title="এলাকার টিউটর" intro="তালিকার প্রত্যেককে অ্যাডমিন যাচাই করেছেন।" narrow>
      <Note>প্রথম সাক্ষাতে একজন অভিভাবক সঙ্গে রাখুন, আর পড়ার জায়গা খোলামেলা রাখুন।</Note>
      <div className="mb-6 space-y-4">
        <SearchBox label="নাম বা বিষয়" onSearch={f.search} />
        <div className="grid gap-4 sm:grid-cols-2">
          <DistrictSelect onChange={(e) => f.set("district", e.target.value)} />
          <Select label="শ্রেণি" placeholder="সব শ্রেণি" options={CLASSES.map((c) => [c, className(c)])} onChange={(e) => f.set("classLevel", e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-x-6">
          <Check label="শুধু নারী শিক্ষক" onChange={(e) => f.set("gender", e.target.checked ? "female" : "")} />
          <Check label="বিনামূল্যে পড়ান" onChange={(e) => f.set("supportType", e.target.checked ? "free" : "")} />
        </div>
      </div>
      <Loaded query={query} empty={<Empty title={f.active ? "এই শর্তে কেউ নেই" : "এখনো কোনো টিউটর যুক্ত হননি"}>{f.active ? "অন্য জেলা বা শ্রেণি দিয়ে দেখুন।" : "যাচাই শেষে শিক্ষকদের নাম এখানে আসবে।"}</Empty>}>
        {(list) => <ul className="space-y-4">{list.map((t) => <TutorCard key={t._id} t={t} />)}</ul>}
      </Loaded>
      {more}
    </Page>
  );
}

export const CENTER_TYPES = [["library", "পাঠাগার"], ["school", "বিদ্যালয়"], ["digital-center", "ডিজিটাল সেন্টার"], ["ngo-center", "এনজিও শিক্ষা কেন্দ্র"], ["computer-lab", "কম্পিউটার ল্যাব"], ["study-space", "পড়ার জায়গা"]];
export function Centers() {
  const f = useFilters();
  const [query, more] = usePages("/api/centers", f.query);
  return (
    <Page title="শিক্ষা কেন্দ্র" intro="কাছের পাঠাগার, ল্যাব ও পড়ার জায়গা। যাওয়ার আগে ফোন করে সময় জেনে নিন।" narrow>
      <div className="mb-6 space-y-4">
        <SearchBox label="কেন্দ্র, উপজেলা বা ইউনিয়ন" onSearch={f.search} />
        <DistrictSelect onChange={(e) => f.set("district", e.target.value)} />
        <Chips label="কেন্দ্রের ধরন" value={f.values.type ?? ""} onChange={(v) => f.set("type", v)} options={[["", "সব"], ...CENTER_TYPES]} />
      </div>
      <Loaded query={query} empty={<Empty icon={MapPin} title={f.active ? "এই শর্তে কোনো কেন্দ্র নেই" : "এখনো কোনো কেন্দ্র যোগ হয়নি"} />}>
        {(list) => (
          <ul className="space-y-4">{list.map((c) => (
            <li key={c._id} className="sheet p-5">
              <div className="flex flex-wrap items-start justify-between gap-2"><h2 className="text-xl">{c.name}</h2><Verified yes={c.verificationStatus === "verified"} /></div>
              <p className="text-soft">{CENTER_TYPES.find(([v]) => v === c.type)?.[1]}</p>
              <p className="mt-1">{[c.address, c.union, c.upazila, c.district].filter(Boolean).join(", ")}</p>
              {c.openingHours && <p>খোলা: {c.openingHours}</p>}
              {c.facilities.length > 0 && <p>আছে: {c.facilities.join(", ")}</p>}
              {c.contact && <p>যোগাযোগ: {c.contact}</p>}
            </li>
          ))}</ul>
        )}
      </Loaded>
      {more}
    </Page>
  );
}
