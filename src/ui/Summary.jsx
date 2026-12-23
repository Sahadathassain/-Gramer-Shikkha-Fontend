import { Link } from "react-router-dom";
import { ago, bn } from "../lib/format.js";

const DAYS = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহ", "শুক্র", "শনি"];
function lastSevenDays() {
  const format = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" });
  return Array.from({ length: 7 }, (_, i) => {
    const key = format.format(new Date(Date.now() - (6 - i) * 86400000));
    return { key, label: DAYS[new Date(`${key}T00:00:00Z`).getUTCDay()] };
  });
}
/** A student's progress. Used on the student's own page and by linked parents. */
export function Summary({ data, name }) {
  const studied = new Set(data.daysThisWeek);
  return (
    <div className="sheet divide-y divide-line">
      <div className="p-5">
        <p className="text-lg">{name ?? "আপনি"} এই সপ্তাহে <strong>{bn(studied.size)} দিন</strong> পড়েছেন{data.streak > 1 && <>, টানা <strong>{bn(data.streak)} দিন</strong></>}।</p>
        <ul className="mt-3 flex justify-between gap-1" aria-label="গত সাত দিন">
          {lastSevenDays().map(({ key, label }) => (
            <li key={key} className="flex min-w-0 flex-1 flex-col items-center gap-1 text-sm">
              <span className={`grid aspect-square w-full max-w-9 place-items-center rounded-full border-2 font-bold ${studied.has(key) ? "border-cover bg-cover text-white" : "border-line text-soft"}`}>{studied.has(key) ? "✓" : <span aria-hidden>·</span>}<span className="sr-only">{studied.has(key) ? "পড়েছেন" : "পড়েননি"}</span></span>{label}
            </li>
          ))}
        </ul>
      </div>
      <dl className="grid grid-cols-3 divide-x divide-line text-center">
        {[["পাঠ শেষ", bn(data.completed)], ["চলছে", bn(data.inProgress)], ["কুইজে গড়", data.quizAverage == null ? "নেই" : `${bn(data.quizAverage)}%`]].map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse p-4"><dt className="text-sm text-soft">{label}</dt><dd className="text-2xl font-bold">{value}</dd></div>
        ))}
      </dl>
      {data.subjects.length > 0 && <div className="p-5"><h3 className="mb-2">বিষয় অনুযায়ী</h3><ul>{data.subjects.map((s) => <li key={s.subject} className="flex justify-between"><span>{s.subject}</span><span>{bn(s.completed)}টি শেষ, মোট {bn(s.started)}টি শুরু</span></li>)}</ul></div>}
      {(data.recentLessons.length > 0 || data.recentQuizzes.length > 0) && (
        <div className="p-5"><h3 className="mb-2">সম্প্রতি</h3>
          <ul className="space-y-1">
            {data.recentLessons.slice(0, 5).map((r) => <li key={r.lesson._id} className="flex justify-between gap-3"><Link className="hover:underline" to={`/lesson/${r.lesson._id}`}>{r.lesson.title}</Link><span className="shrink-0 text-soft">{r.completedAt ? "শেষ" : `${bn(r.percent)}%`}, {ago(r.lastStudiedAt)}</span></li>)}
            {data.recentQuizzes.slice(0, 5).map((r) => <li key={r.takenAt} className="flex justify-between gap-3"><span>কুইজ: {r.lesson.title}</span><strong className="shrink-0">{bn(r.correct)}/{bn(r.total)}</strong></li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
