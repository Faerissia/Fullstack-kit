"use client";

import { useProgress } from "@/lib/progress";

export default function CompleteButton({
  trackId,
  lessonId,
}: {
  trackId: string;
  lessonId: string;
}) {
  const { isCompleted, toggleCompleted, ready } = useProgress();
  if (!ready) return null;
  const done = isCompleted(trackId, lessonId);

  return (
    <button
      type="button"
      onClick={() => toggleCompleted(trackId, lessonId)}
      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
        done
          ? "border-green-400 bg-green-50 text-green-700 hover:bg-green-100"
          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
      }`}
    >
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-md border text-xs ${
          done
            ? "border-green-500 bg-green-500 text-white"
            : "border-slate-300"
        }`}
      >
        {done ? "✓" : ""}
      </span>
      {done ? "ทำบทนี้เสร็จแล้ว" : "ทำเสร็จแล้ว (ทำเครื่องหมาย)"}
    </button>
  );
}
