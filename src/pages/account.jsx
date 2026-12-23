import { BookOpen, GraduationCap, LogOut, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { api, errorText } from "../lib/api.js";
import { homeFor, useAuth, USES_DEV_LOGIN } from "../lib/auth.jsx";
import { ago, CLASSES, className, DISTRICTS } from "../lib/format.js";
import { useAction, useApi } from "../lib/hooks.js";
import { Summary } from "../ui/Summary.jsx";
import { ConfirmButton, cx, Empty, Failed, Input, Loaded, Note, Page, Section, Select, Spinner } from "../ui/kit.jsx";

const AUTH_ERRORS = {
  "auth/invalid-email": "ইমেইল ঠিকানাটি ঠিক নেই।", "auth/invalid-credential": "ইমেইল অথবা পাসওয়ার্ড ভুল।", "auth/wrong-password": "ইমেইল অথবা পাসওয়ার্ড ভুল।",
  "auth/user-not-found": "ইমেইল অথবা পাসওয়ার্ড ভুল।", "auth/email-already-in-use": "এই ইমেইলে আগেই অ্যাকাউন্ট আছে। লগইন করুন।", "auth/weak-password": "আরও শক্ত পাসওয়ার্ড দিন।",
  "auth/too-many-requests": "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আসুন।", "auth/popup-closed-by-user": "গুগল লগইন শেষ করা হয়নি।", "auth/popup-blocked": "ব্রাউজার জানালাটি আটকে দিয়েছে। অনুমতি দিন।",
  "auth/network-request-failed": "ইন্টারনেট সংযোগ নেই।", "auth/unauthorized-domain": "এই ঠিকানা থেকে গুগল লগইন চালু নেই।",
};
const authText = (error) => AUTH_ERRORS[error?.code] ?? errorText(error);
/** Only paths inside this site, so a link cannot send people elsewhere after login. */
const safeNext = (next) => (next && /^\/(?![/\\])/.test(next) ? next : null);

/** Signed-in people leave the login pages for wherever they were going. */
function useRedirect() {
  const { status, role, user, unreachable } = useAuth();
  const [params] = useSearchParams();
  if (status !== "in" || !user) return null;
  if (role) return <Navigate to={safeNext(params.get("next")) ?? homeFor(role)} replace />;
  return unreachable ? null : <Navigate to="/select-role" replace />;
}
const Or = ({ google, busy }) => (
  <>
    <p className="my-4 text-center text-soft">অথবা</p>
    <button type="button" className="btn btn-line w-full" disabled={busy} onClick={google}>গুগল দিয়ে ঢুকুন</button>
  </>
);

export function Login() {
  const auth = useAuth();
  const redirect = useRedirect();
  const [email, setEmail] = useState("");
  const enter = useAction((action) => action());
  const reset = useAction(() => auth.reset(email));
  if (redirect) return redirect;
  return (
    <Page title="লগইন" narrow>
      {USES_DEV_LOGIN && <Note>পরীক্ষার লগইন: student, parent, teacher, newteacher বা admin @example.test, যেকোনো পাসওয়ার্ড।</Note>}
      <form className="sheet space-y-4 p-5" onSubmit={(e) => { e.preventDefault(); const p = new FormData(e.currentTarget).get("password"); enter.mutate(() => auth.login(email.trim(), p)); }}>
        {enter.isError && <Note tone="error">{authText(enter.error)}</Note>}
        {reset.isError && <Note tone="error">{authText(reset.error)}</Note>}
        {reset.isSuccess && <Note tone="good">পাসওয়ার্ড বদলানোর লিংক ইমেইলে পাঠানো হয়েছে।</Note>}
        <Input label="ইমেইল" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="পাসওয়ার্ড" name="password" type="password" autoComplete="current-password" required />
        <button className="btn w-full" disabled={enter.isPending}>{enter.isPending ? "একটু অপেক্ষা করুন…" : "লগইন করুন"}</button>
        <button type="button" className="link min-h-11" disabled={!email || reset.isPending} onClick={() => reset.mutate()}>পাসওয়ার্ড ভুলে গেছি</button>
        {!email && <span className="ml-2 text-sm text-soft">আগে ইমেইল লিখুন</span>}
        <Or google={() => enter.mutate(auth.google)} busy={enter.isPending} />
      </form>
      <p className="mt-5 text-center">অ্যাকাউন্ট নেই? <Link className="link" to="/register">নতুন খুলুন</Link></p>
    </Page>
  );
}
export function Register() {
  const auth = useAuth();
  const redirect = useRedirect();
  const enter = useAction((action) => action());
  if (redirect) return redirect;
  return (
    <Page title="নতুন অ্যাকাউন্ট" intro="বিনামূল্যে। পড়া দেখতে অ্যাকাউন্ট লাগে না, প্রশ্ন করতে ও হিসাব জমা রাখতে লাগে।" narrow>
      <form className="sheet space-y-4 p-5" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); enter.mutate(() => auth.register(f.get("name").trim(), f.get("email").trim(), f.get("password"))); }}>
        {enter.isError && <Note tone="error">{authText(enter.error)}</Note>}
        <Input label="নাম" name="name" autoComplete="name" required maxLength={80} />
        <Input label="ইমেইল" name="email" type="email" autoComplete="email" required />
        <Input label="পাসওয়ার্ড" name="password" type="password" autoComplete="new-password" required minLength={8} hint="কমপক্ষে ৮ অক্ষর" />
        <button className="btn w-full" disabled={enter.isPending}>{enter.isPending ? "একটু অপেক্ষা করুন…" : "এগিয়ে যান"}</button>
        <Or google={() => enter.mutate(auth.google)} busy={enter.isPending} />
      </form>
      <p className="mt-5 text-center">আগে থেকেই আছে? <Link className="link" to="/login">লগইন করুন</Link></p>
    </Page>
  );
}

const ROLES = [["student", GraduationCap, "আমি শিক্ষার্থী", "পড়ব, কুইজ দেব, প্রশ্ন করব"], ["parent", UsersRound, "আমি অভিভাবক", "সন্তানের পড়ার খবর রাখব"], ["teacher", BookOpen, "আমি শিক্ষক", "পাঠ লিখব, প্রশ্নের উত্তর দেব"]];
export function SelectRole() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const save = useAction((fields) => auth.chooseRole(fields), { onSuccess: (data) => navigate(homeFor(data.role), { replace: true }) });
  if (auth.status === "loading") return <Spinner />;
  if (!auth.user) return <Navigate to="/login" replace />;
  if (auth.role) return <Navigate to={homeFor(auth.role)} replace />;
  return (
    <Page title="আপনি কে?" intro="পরে নিজে বদলানো যাবে না, তাই দেখে বেছে নিন।" narrow>
      <form className="space-y-5" onSubmit={(e) => {
        e.preventDefault();
        const level = new FormData(e.currentTarget).get("classLevel");
        save.mutate({ role, ...(auth.user.name && { name: auth.user.name }), ...(level && { classLevel: Number(level) }) });
      }}>
        <fieldset className="space-y-3"><legend className="sr-only">ভূমিকা</legend>
          {ROLES.map(([value, Icon, title, text]) => (
            <label key={value} className={cx("sheet flex cursor-pointer items-center gap-4 border-2 p-4 has-focus-visible:outline-3", role === value && "border-cover bg-tint")}>
              <input type="radio" name="role" className="size-5 accent-cover" checked={role === value} onChange={() => setRole(value)} />
              <Icon className="text-cover" aria-hidden /><span><strong className="block text-lg">{title}</strong>{text}</span>
            </label>
          ))}
        </fieldset>
        {role === "student" && <Select label="শ্রেণি" name="classLevel" required placeholder="বেছে নিন" options={CLASSES.map((c) => [c, className(c)])} />}
        {role === "teacher" && <Note>অ্যাডমিন যাচাই করার পর আপনি পাঠ ও উত্তর দিতে পারবেন।</Note>}
        <Failed of={save} />
        <button className="btn w-full" disabled={save.isPending}>শুরু করুন</button>
      </form>
    </Page>
  );
}

function ParentAccess() {
  const linked = useApi("/api/parents/linked", { personal: true });
  const create = useAction(() => api("/api/parents/code", { method: "POST" }));
  const remove = useAction((id) => api(`/api/parents/links/${id}`, { method: "DELETE" }), { refresh: ["/api/parents/linked"] });
  const code = create.data?.data.code;
  return (
    <Section title="অভিভাবক">
      <div className="sheet space-y-4 p-5">
        {linked.data?.data.map((p) => <p key={p._id} className="flex items-center justify-between gap-3"><span><strong>{p.name}</strong> আপনার পড়ার অগ্রগতি দেখতে পারেন</span><ConfirmButton question={`${p.name}কে বাদ দেবেন?`} onConfirm={() => remove.mutate(p._id)}>বাদ দিন</ConfirmButton></p>)}
        {code ? <p>এই কোডটি শুধু আপনার অভিভাবককে দিন। ২৪ ঘণ্টা চলবে।<strong data-testid="code" className="mt-2 block text-4xl tracking-widest">{code.slice(0, 4)} {code.slice(4)}</strong></p>
          : <><p>মা, বাবা বা অভিভাবককে অগ্রগতি দেখাতে চাইলে একটি কোড তৈরি করে দিন।</p><button type="button" className="btn btn-line" disabled={create.isPending} onClick={() => create.mutate()}>কোড তৈরি করুন</button></>}
        <Failed of={create} /><Failed of={remove} />
      </div>
    </Section>
  );
}
export function Me() {
  const { profile, role, user, updateProfile, confirmEmail, logout } = useAuth();
  const confirm = useAction(confirmEmail);
  const summary = useApi("/api/progress/summary", { personal: true, enabled: role === "student" });
  const save = useAction(updateProfile);
  return (
    <Page title={profile.name} intro={role === "student" && profile.classLevel ? className(profile.classLevel) : user.email} narrow>
      {role === "student" && <><Loaded query={summary}>{(data) => <Summary data={data} />}</Loaded><ParentAccess /></>}
      {profile.emailVerified === false && (
        <Section title="ইমেইল নিশ্চিত করুন">
          <div className="sheet space-y-3 p-5">
            <p>{user.email} ঠিকানায় পাঠানো লিংকে চাপুন, তারপর আবার লগইন করুন।</p>
            {confirm.isError && <Note tone="error">{authText(confirm.error)}</Note>}
            {confirm.isSuccess ? <Note tone="good">লিংক পাঠানো হয়েছে। স্প্যাম ফোল্ডারও দেখুন।</Note>
              : <button type="button" className="btn btn-line" disabled={confirm.isPending} onClick={() => confirm.mutate()}>লিংক আবার পাঠান</button>}
          </div>
        </Section>
      )}
      <Section title="আমার তথ্য">
        <form className="sheet space-y-4 p-5" onSubmit={(e) => {
          e.preventDefault();
          const f = Object.fromEntries(new FormData(e.currentTarget));
          if ("classLevel" in f) f.classLevel = f.classLevel ? Number(f.classLevel) : null;
          if ("subjects" in f) f.subjects = f.subjects.split(",").map((s) => s.trim()).filter(Boolean);
          save.mutate(f);
        }}>
          <Input label="নাম" name="name" defaultValue={profile.name} required maxLength={80} />
          {role === "student" && <Select label="শ্রেণি" name="classLevel" defaultValue={profile.classLevel ?? ""} placeholder="বেছে নিন" options={CLASSES.map((c) => [c, className(c)])} />}
          <Select label="জেলা" name="district" defaultValue={profile.district} placeholder="বেছে নিন" options={DISTRICTS.map((d) => [d, d])} />
          {role === "teacher" && <>
            <Input label="যেসব বিষয় পড়ান" name="subjects" defaultValue={profile.subjects?.join(", ")} hint="কমা দিয়ে আলাদা করুন" />
            <Input label="অভিজ্ঞতা" name="experience" defaultValue={profile.experience} maxLength={200} />
            <Select label="এখন প্রশ্ন নিচ্ছেন?" name="availability" defaultValue={profile.availability} options={[["available", "হ্যাঁ"], ["unavailable", "না, আপাতত নয়"]]} />
          </>}
          <Failed of={save} />{save.isSuccess && <Note tone="good">রাখা হয়েছে।</Note>}
          <button className="btn" disabled={save.isPending}>রেখে দিন</button>
        </form>
      </Section>
      <button type="button" className="btn btn-line mt-8" onClick={logout}><LogOut size={18} aria-hidden />লগআউট</button>
      <p className="mt-2 text-sm text-soft">ডাউনলোড করা পাঠ ফোনে থেকে যাবে।</p>
    </Page>
  );
}

export function Notifications() {
  const query = useApi("/api/notifications", { personal: true });
  const read = useAction(() => api("/api/notifications/read", { method: "POST", body: {} }));
  const unread = query.data?.unread;
  useEffect(() => { if (unread && !query.data.fromDevice) read.mutate(); }, [unread]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Page title="নোটিশ" narrow>
      <Loaded query={query} empty={<Empty title="কোনো নোটিশ নেই" />}>
        {(list) => <ul className="sheet divide-y divide-line">{list.map((n) => {
          const body = <><strong className="block">{n.title}</strong>{n.body && <span className="block">{n.body}</span>}<span className="text-sm text-soft">{ago(n.createdAt)}</span></>;
          const style = cx("block p-4", !n.readAt && "border-l-4 border-margin bg-tint");
          return <li key={n._id}>{n.link ? <Link className={style} to={n.link}>{body}</Link> : <div className={style}>{body}</div>}</li>;
        })}</ul>}
      </Loaded>
    </Page>
  );
}
