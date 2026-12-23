import { AlertTriangle, CloudOff, Inbox, LoaderCircle, Search, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { errorText, isOffline } from "../lib/api.js";
import { useTitle } from "../lib/hooks.js";

export const cx = (...parts) => parts.filter(Boolean).join(" ");

export function Page({ title, intro, action, children, narrow, back }) {
  useTitle(title);
  return (
    <div className={cx("mx-auto w-full px-4 py-6 sm:py-10", narrow ? "max-w-2xl" : "max-w-5xl")}>
      {back && <Link to={back.to} className="link mb-3 inline-flex min-h-11 items-center">← {back.label}</Link>}
      {title && (
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl">{title}</h1>
            {intro && <p className="mt-2 text-soft">{intro}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </div>
  );
}
export const Section = ({ title, action, children, className }) => (
  <section className={cx("mt-10 first:mt-0", className)}>
    {title && (
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl">{title}</h2>
        {action}
      </div>
    )}
    {children}
  </section>
);

export const Spinner = ({ label = "আসছে…" }) => (
  <p role="status" className="flex items-center justify-center gap-3 py-12 text-soft">
    <LoaderCircle className="animate-spin" aria-hidden /> {label}
  </p>
);
export const Empty = ({ icon: Icon = Inbox, title, children, action }) => (
  <div className="sheet flex flex-col items-center px-6 py-10 text-center">
    <Icon size={32} className="text-cover" aria-hidden />
    <p className="mt-3 text-xl font-bold">{title}</p>
    {children && <div className="mt-1 max-w-md text-soft">{children}</div>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);
export const ErrorBox = ({ error, retry }) => (
  <Empty
    icon={isOffline(error) ? CloudOff : AlertTriangle}
    title={isOffline(error) ? "ইন্টারনেট নেই" : "দেখানো গেল না"}
    action={
      <div className="flex flex-wrap justify-center gap-3">
        {retry && <button type="button" className="btn" onClick={() => retry()}>আবার চেষ্টা করুন</button>}
        {isOffline(error) && <Link className="btn btn-line" to="/offline">ডাউনলোড করা পাঠ</Link>}
      </div>
    }
  >
    {errorText(error)}
  </Empty>
);
/** Handles the loading, error and empty states of a query. */
export function Loaded({ query, empty, children }) {
  if (query.isPending) return <Spinner />;
  if (query.isError) return <ErrorBox error={query.error} retry={query.refetch} />;
  const { data } = query.data;
  if (empty && (!data || data.length === 0)) return empty;
  return (
    <>
      {query.data.fromDevice && <Note>ইন্টারনেট নেই। আগে দেখা তথ্য দেখানো হচ্ছে।</Note>}
      {children(data, query.data)}
    </>
  );
}
export const Note = ({ tone = "info", children }) => (
  <p
    role={tone === "error" ? "alert" : "status"}
    className={cx("mb-4 rounded-lg px-4 py-3",
      { info: "bg-ochre-tint text-ochre", error: "bg-margin-tint text-margin", good: "bg-tint text-cover" }[tone])}
  >
    {children}
  </p>
);
export const Failed = ({ of }) => (of.isError ? <Note tone="error">{errorText(of.error)}</Note> : null);
export const Bar = ({ value, label }) => (
  <div role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-line">
    <div className="h-full bg-cover transition-[width] duration-300" style={{ width: `${value}%` }} />
  </div>
);

export function Field({ label, hint, children }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-bold">{label}</label>
      {children({ id, className: "field", "aria-describedby": hint ? `${id}-hint` : undefined })}
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-soft">{hint}</p>}
    </div>
  );
}
export const Input = ({ label, hint, ...props }) => <Field label={label} hint={hint}>{(f) => <input {...f} {...props} />}</Field>;
export const Textarea = ({ label, hint, ...props }) => <Field label={label} hint={hint}>{(f) => <textarea {...f} {...props} />}</Field>;
/** options: [value, label] pairs */
export const Select = ({ label, hint, options, placeholder, ...props }) => (
  <Field label={label} hint={hint}>
    {(f) => (
      <select {...f} {...props}>
        {placeholder != null && <option value="">{placeholder}</option>}
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    )}
  </Field>
);
export const Check = ({ label, ...props }) => (
  <label className="flex min-h-11 cursor-pointer items-center gap-3">
    <input type="checkbox" className="size-6 accent-cover" {...props} /> {label}
  </label>
);
export const Chips = ({ label, options, value, onChange }) => (
  <div role="group" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
    {options.map(([v, text]) => (
      <button key={v} type="button" className="chip" aria-pressed={value === v} onClick={() => onChange(v)}>{text}</button>
    ))}
  </div>
);
/** Waits for a pause in typing, so a slow connection is not flooded. */
export function SearchBox({ label, onSearch }) {
  const [text, setText] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => onSearch(text.trim()), 450);
    return () => clearTimeout(timer);
  }, [text, onSearch]);
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute top-3 left-3 text-soft" aria-hidden />
      <input type="search" aria-label={label} placeholder={label} className="field" style={{ paddingLeft: "2.75rem" }} value={text} onChange={(e) => setText(e.target.value)} />
    </div>
  );
}
export function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl p-0 backdrop:bg-ink/60">
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h2 className="text-xl">{title}</h2>
          <button type="button" aria-label="বন্ধ করুন" className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center" onClick={() => ref.current.close()}><X aria-hidden /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
/** Asks once more before something that cannot be undone. */
export function ConfirmButton({ children, question, onConfirm, className = "btn btn-danger btn-small", disabled }) {
  const [asking, setAsking] = useState(false);
  return (
    <>
      <button type="button" className={className} disabled={disabled} onClick={() => setAsking(true)}>{children}</button>
      {asking && (
        <Dialog title={question} onClose={() => setAsking(false)}>
          <form method="dialog" className="flex gap-3">
            <button className="btn btn-danger" onClick={onConfirm}>হ্যাঁ</button>
            <button className="btn btn-line">না</button>
          </form>
        </Dialog>
      )}
    </>
  );
}
