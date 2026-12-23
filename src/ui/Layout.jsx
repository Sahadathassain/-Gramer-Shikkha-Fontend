import { Bell, BookOpen, CircleHelp, CloudOff, Download, House, Menu, NotebookPen, RefreshCw, ShieldCheck, UserRound, UsersRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { useRegisterSW } from "virtual:pwa-register/react";
import { useAuth } from "../lib/auth.jsx";
import { bn } from "../lib/format.js";
import { useApi } from "../lib/hooks.js";
import { online, useStore } from "../lib/store.js";
import { syncState } from "../lib/sync.js";
import { cx } from "./kit.jsx";

const LINKS = [
  ["/learn", "পড়াশোনা"], ["/offline", "ফোনে রাখা পাঠ"], ["/ask", "শিক্ষককে প্রশ্ন"], ["/scholarships", "বৃত্তি"],
  ["/tutors", "টিউটর"], ["/centers", "শিক্ষা কেন্দ্র"], ["/careers", "এসএসসির পরে"],
];
const TABS = {
  student: [["/", "হোম", House], ["/learn", "পড়া", BookOpen], ["/offline", "ফোনে", Download], ["/ask", "প্রশ্ন", CircleHelp], ["/me", "আমি", UserRound]],
  parent: [["/parent", "সন্তান", UsersRound], ["/learn", "পড়া", BookOpen], ["/offline", "ফোনে", Download], ["/me", "আমি", UserRound]],
  teacher: [["/teacher", "প্রশ্ন", CircleHelp], ["/teacher/lessons", "আমার পাঠ", NotebookPen], ["/learn", "পড়া", BookOpen], ["/me", "আমি", UserRound]],
  admin: [["/admin", "পরিচালনা", ShieldCheck], ["/teacher/lessons", "পাঠ লিখুন", NotebookPen], ["/learn", "পড়া", BookOpen], ["/me", "আমি", UserRound]],
};

function StatusStrip() {
  const connected = useStore(online);
  const { pending, syncing } = useStore(syncState);
  if (connected && !pending) return null;
  return (
    <div role="status" className={cx("flex items-center justify-center gap-2 px-4 py-2 text-center text-sm", connected ? "bg-tint text-cover" : "bg-ochre-tint text-ochre")}>
      {connected ? <RefreshCw size={16} className={cx(syncing && "animate-spin")} aria-hidden /> : <CloudOff size={16} aria-hidden />}
      <span>
        {connected ? "আপনার পড়ার হিসাব জমা হচ্ছে" : "ইন্টারনেট নেই। ফোনে রাখা পাঠ পড়া যাবে।"}
        {!connected && pending > 0 && ` ${bn(pending)}টি হিসাব সংযোগ পেলে জমা হবে।`}
      </span>
    </div>
  );
}
function UpdatePrompt() {
  const { needRefresh: [ready, setReady], updateServiceWorker } = useRegisterSW();
  if (!ready) return null;
  return (
    <div role="status" className="fixed inset-x-4 bottom-24 z-30 mx-auto flex max-w-md items-center justify-between gap-3 rounded-lg bg-ink p-3 text-white sm:bottom-6">
      <span>অ্যাপের নতুন সংস্করণ এসেছে।</span>
      <span className="flex shrink-0 gap-1">
        <button type="button" className="min-h-11 px-3 font-bold underline" onClick={() => updateServiceWorker(true)}>চালু করুন</button>
        <button type="button" className="min-h-11 px-3" onClick={() => setReady(false)}>পরে</button>
      </span>
    </div>
  );
}
function BellLink() {
  const { profile } = useAuth();
  const { data } = useApi("/api/notifications", { personal: true, enabled: Boolean(profile), refetchInterval: 5 * 60_000 });
  const unread = data?.unread ?? 0;
  return (
    <Link to="/notifications" aria-label={unread ? `নোটিশ, ${bn(unread)}টি নতুন` : "নোটিশ"} className="relative grid size-11 place-items-center">
      <Bell aria-hidden />
      {unread > 0 && <span aria-hidden className="absolute top-0 right-0 grid min-w-5 place-items-center rounded-full bg-margin px-1 text-xs font-bold text-white">{bn(Math.min(unread, 99))}</span>}
    </Link>
  );
}

export default function Layout({ children }) {
  const { profile, role, status } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const tabs = TABS[role] ?? TABS.student;
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0">
      <a href="#main" className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:absolute">মূল অংশে যান</a>
      <header className="sticky top-0 z-20 bg-cover text-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-2 px-4">
          <Link to="/" className="mr-auto flex min-h-11 items-center gap-2 text-xl font-bold"><img src="/icon.svg" alt="" width="34" height="34" className="rounded ring-1 ring-white/40" />গ্রামের শিক্ষা</Link>
          <nav aria-label="প্রধান" className="hidden lg:block">
            <ul className="flex">
              {LINKS.map(([to, label]) => (
                <li key={to}><NavLink to={to} className={({ isActive }) => cx("flex h-16 items-center border-b-4 px-2.5 text-[0.95rem]", isActive ? "border-white font-bold" : "border-transparent hover:border-white/50")}>{label}</NavLink></li>
              ))}
            </ul>
          </nav>
          {profile && <BellLink />}
          {status !== "loading" && (profile
            ? <Link to={tabs === TABS.student ? "/me" : tabs[0][0]} aria-label="আমার পাতা" className="hidden size-11 place-items-center lg:grid"><UserRound aria-hidden /></Link>
            : <Link to="/login" className="flex min-h-11 items-center rounded-lg border-2 border-white px-3 font-bold">লগইন</Link>)}
          <button type="button" className="grid size-11 place-items-center lg:hidden" aria-label="মেনু" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <X aria-hidden /> : <Menu aria-hidden />}</button>
        </div>
        {open && (
          <nav id="menu" aria-label="সব পাতা" className="border-t border-white/25 lg:hidden">
            <ul className="mx-auto max-w-5xl px-4 pb-3">{LINKS.map(([to, label]) => <li key={to}><Link to={to} className="flex min-h-12 items-center border-b border-white/15 text-lg">{label}</Link></li>)}</ul>
          </nav>
        )}
      </header>
      <StatusStrip />
      <main id="main" className="flex-1">{children ?? <Outlet />}</main>
      <footer className="mt-10 border-t border-line px-4 py-6 text-center text-sm text-soft">
        গ্রামের শিক্ষা। যেকোনো জায়গায় শিখুন, একবার ডাউনলোড করুন।
      </footer>
      <nav aria-label="নিচের মেনু" className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        <ul className="mx-auto flex max-w-lg">
          {tabs.map(([to, label, Icon]) => (
            <li key={to} className="flex-1">
              <NavLink to={to} end={to === "/" || to === "/teacher"} className={({ isActive }) => cx("flex min-h-16 flex-col items-center justify-center text-sm", isActive ? "font-bold text-cover shadow-[inset_0_3px_0_var(--color-margin)]" : "text-soft")}><Icon size={24} aria-hidden />{label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <UpdatePrompt />
      <ScrollRestoration />
    </div>
  );
}
