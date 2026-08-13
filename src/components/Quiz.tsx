"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";
import { useProgress } from "@/lib/progress";

export default function Quiz({
  trackId,
  lessonId,
  questions,
}: {
  trackId: string;
  lessonId: string;
  questions: QuizQuestion[];
}) {
  const { setQuizScore } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (questions.length === 0) return null;

  const correctCount = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0),
    0
  );
  const percent = Math.round((correctCount / questions.length) * 100);
  const allAnswered = questions.every((_, i) => answers[i] !== undefined);

  function handleSubmit() {
    setSubmitted(true);
    setQuizScore(trackId, lessonId, percent);
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl">
          🧠
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900">แบบทดสอบ</h2>
          <p className="text-sm text-slate-500">
            ตอบให้ครบแล้วกด “ตรวจคำตอบ” เพื่อเช็คความเข้าใจ
          </p>
        </div>
      </div>

      <ol className="space-y-6">
        {questions.map((q, i) => {
          const chosen = answers[i];
          return (
            <li key={i}>
              <p className="mb-3 font-semibold text-slate-800">
                {i + 1}. {q.question}
              </p>
              <ul className="space-y-2">
                {q.options.map((opt, oi) => {
                  const isChosen = chosen === oi;
                  const isCorrect = oi === q.answer;
                  let style =
                    "border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/40";
                  if (submitted) {
                    if (isCorrect)
                      style = "border-green-400 bg-green-50";
                    else if (isChosen && !isCorrect)
                      style = "border-red-400 bg-red-50";
                    else style = "border-slate-200 bg-white opacity-70";
                  } else if (isChosen) {
                    style = "border-brand-400 bg-brand-50";
                  }
                  return (
                    <li key={oi}>
                      <button
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((a) => ({ ...a, [i]: oi }))
                        }
                        className={`flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition ${style}`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                            isChosen
                              ? "border-brand-500 bg-brand-500 text-white"
                              : "border-slate-300 text-slate-400"
                          }`}
                        >
                          {String.fromCharCode(65 + oi)}
                        </span>
                        <span className="text-slate-700">{opt}</span>
                        {submitted && isCorrect && (
                          <span className="ml-auto text-green-600">✓</span>
                        )}
                        {submitted && isChosen && !isCorrect && (
                          <span className="ml-auto text-red-500">✗</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {submitted && (
                <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
                  💡 {q.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            ตรวจคำตอบ
          </button>
        ) : (
          <>
            <div
              className={`rounded-xl px-4 py-2 text-sm font-bold ${
                percent >= 60
                  ? "bg-green-100 text-green-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              ได้ {correctCount}/{questions.length} ({percent}%)
              {percent >= 60 ? " — ผ่าน! 🎉" : " — ลองใหม่อีกครั้งนะ"}
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              ทำอีกครั้ง
            </button>
          </>
        )}
      </div>
    </div>
  );
}
