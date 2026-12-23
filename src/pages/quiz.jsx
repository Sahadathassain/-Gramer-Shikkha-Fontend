import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import { bn } from "../lib/format.js";
import { useApi } from "../lib/hooks.js";
import { saveAttempt } from "../lib/sync.js";
import { Bar, cx, Empty, ErrorBox, Page, Spinner } from "../ui/kit.jsx";
import { useLesson } from "./lesson.jsx";

const LETTERS = ["ক", "খ", "গ", "ঘ", "ঙ", "চ"];

export default function QuizPage() {
  const { id } = useParams();
  const { stored, loading } = useLesson(id);
  const remote = useApi(`/api/quizzes?lessonId=${id}`, { cache: false });
  // Chosen once, so a late server reply cannot swap the questions mid-quiz.
  const [quiz, setQuiz] = useState(undefined);
  useEffect(() => {
    if (quiz || loading) return;
    if (remote.data?.data) setQuiz(remote.data.data);
    else if (!remote.isPending) setQuiz(stored?.quiz ?? (remote.isError ? undefined : null));
  }, [quiz, loading, remote.data, remote.isPending, remote.isError, stored]);

  const back = { to: `/lesson/${id}`, label: "পাঠে ফিরুন" };
  if (quiz) return <Page back={back} title={quiz.title} narrow><Quiz key={quiz._id} quiz={quiz} lessonId={id} /></Page>;
  return (
    <Page back={back} narrow>
      {quiz === null ? <Empty title="এই পাঠে কুইজ নেই" /> : remote.isError && !loading ? <ErrorBox error={remote.error} retry={remote.refetch} /> : <Spinner />}
    </Page>
  );
}

function Quiz({ quiz, lessonId }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const heading = useRef(null);
  const total = quiz.questions.length;
  useEffect(() => { if (step || result) heading.current?.focus(); }, [step, result]);

  if (result) return <Result {...{ quiz, answers, result, lessonId, heading }} again={() => { setAnswers({}); setStep(0); setResult(null); }} />;
  const q = quiz.questions[step];
  const chosen = answers[q._id];
  const next = async () => (step + 1 < total ? setStep(step + 1) : setResult(await saveAttempt(quiz, answers)));
  return (
    <form onSubmit={(e) => { e.preventDefault(); next(); }}>
      <p className="mb-1 text-soft">প্রশ্ন {bn(step + 1)} / {bn(total)}</p>
      <Bar value={(step / total) * 100} label="কুইজের অগ্রগতি" />
      <fieldset className="mt-6">
        <legend ref={heading} tabIndex={-1} className="mb-4 text-2xl font-bold outline-none">{q.text}</legend>
        <div className="space-y-3">
          {q.options.map((option, i) => (
            <label key={i} className={cx("flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border-2 bg-white px-4 py-2 text-lg has-focus-visible:outline-3 has-focus-visible:outline-[#1f6feb]", chosen === i ? "border-cover bg-tint font-bold" : "border-line")}>
              <input type="radio" name={q._id} className="sr-only" checked={chosen === i} onChange={() => setAnswers({ ...answers, [q._id]: i })} />
              <span aria-hidden className={cx("grid size-9 shrink-0 place-items-center rounded-full border-2", chosen === i ? "border-cover bg-cover text-white" : "border-line")}>{LETTERS[i]}</span>{option}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex justify-between gap-3">
        <button type="button" className="btn btn-line" disabled={!step} onClick={() => setStep(step - 1)}>আগেরটি</button>
        <button className="btn" disabled={chosen == null}>{step + 1 < total ? "পরেরটি" : "জমা দিন"}</button>
      </div>
    </form>
  );
}

function Result({ quiz, answers, result, lessonId, heading, again }) {
  const { role } = useAuth();
  const share = result.correct / result.total;
  const best = Math.max(0, ...result.previous.map((p) => p.correct / p.total));
  return (
    <div>
      <div className="ruled rounded-xl border border-line">
        <h2 ref={heading} tabIndex={-1} className="leading-8 outline-none">
          <span className="block text-lg font-normal">আপনার নম্বর</span>
          <span data-testid="score" className="inline-block -rotate-3 text-5xl leading-[4rem] text-margin">{bn(result.correct)}/{bn(result.total)}</span>
        </h2>
        <p className="text-lg leading-8">
          {share === 1 ? "সব উত্তর ঠিক হয়েছে।" : share >= 0.6 ? "ভালো হয়েছে। ভুলগুলো একবার দেখে নিন।" : "পাঠটি আরেকবার পড়ে আবার চেষ্টা করুন।"}
          {result.previous.length > 0 && share > best && " আগের চেয়ে ভালো করেছেন।"}
        </p>
      </div>
      <ol className="mt-6 space-y-4">
        {quiz.questions.map((q, i) => {
          const right = answers[q._id] === q.correctIndex;
          return (
            <li key={q._id} className="sheet p-4">
              <p className="flex gap-2 font-bold">{right ? <Check className="shrink-0 text-cover" aria-label="ঠিক" /> : <X className="shrink-0 text-margin" aria-label="ভুল" />}{bn(i + 1)}. {q.text}</p>
              {!right && <p className="mt-1 pl-8 text-margin">আপনার উত্তর: {q.options[answers[q._id]]}</p>}
              <p className="pl-8 text-cover">সঠিক উত্তর: {q.options[q.correctIndex]}</p>
              {q.explanation && <p className="mt-1 pl-8 text-soft">{q.explanation}</p>}
            </li>
          );
        })}
      </ol>
      {role !== "student" && <p className="mt-4 text-soft">ফলাফল শুধু এই ফোনে থাকল। হিসাব জমা রাখতে শিক্ষার্থী হিসেবে লগইন করুন।</p>}
      <div className="mt-6 flex flex-wrap gap-3"><button type="button" className="btn" onClick={again}>আবার দিন</button><Link className="btn btn-line" to={`/lesson/${lessonId}`}>পাঠে ফিরুন</Link></div>
    </div>
  );
}
