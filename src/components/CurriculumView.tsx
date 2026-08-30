"use client";

import Link from "next/link";
import { useState } from "react";
import { useProgress, useTrackStats } from "@/lib/progress";
import { hasHomework } from "@/lib/homework";
import ProgressBar from "./ProgressBar";
import TrackIcon from "./TrackIcon";
import type { Track, Lesson } from "@/lib/types";

export default function CurriculumView({
  track,
  lessons,
}: {
  track: Track;
  lessons: Lesson[];
}) {
  const { isCompleted, ready } = useProgress();
  const { done, total, percent } = useTrackStats(track.id, lessons.length);
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(track.modules.map((m) => [m.id, true]))
  );

  // map lessonId -> lesson for quick lookup
  const lessonMap = new Map(lessons.map((l) => [l.id, l]));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {/* header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white shadow-lg sm:p-10"
        style={{}}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${track.gradient}`} />
        <div className="relative">
          <TrackIcon track={track} size="lg" onGradient />
          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            {track.title}
          </h1>
          <p className="mt-2 max-w-xl text-white/90">{track.description}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/90">
            <span>📚 {total} บท</span>
            <span>🧩 {track.modules.length} โมดูล</span>
            <span>💻 {track.language}</span>
          </div>
        </div>
      </div>

      {/* progress */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between text-sm font-medium text-slate-600">
          <span>ความคืบหน้าของคุณ</span>
          <span>
            {ready ? `${done}/${total} บท` : "—"} · {percent}%
          </span>
        </div>
        <ProgressBar percent={percent} className="mt-2" />
      </div>

      {/* modules */}
      <div className="mt-8 space-y-4">
        {track.modules.map((mod, mi) => {
          const open = openModules[mod.id];
          const modLessons = mod.lessons
            .map((lr) => lessonMap.get(lr.id))
            .filter((l): l is Lesson => Boolean(l));
          const modDone = modLessons.filter(
            (l) => ready && isCompleted(track.id, l.id)
          ).length;
          const firstId = modLessons[0]?.id;
          return (
            <div
              key={mod.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenModules((o) => ({ ...o, [mod.id]: !o[mod.id] }))
                }
                className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-slate-50"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 font-bold text-brand-600">
                  {mi + 1}
                </span>
                <div className="flex-1">
                  <h2 className="font-bold text-slate-900">{mod.title}</h2>
                  <p className="text-sm text-slate-500">{mod.description}</p>
                </div>
                <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 sm:block">
                  {modDone}/{modLessons.length}
                </span>
                <svg
                  className={`h-5 w-5 text-slate-400 transition ${
                    open ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {open && (
                <ul className="divide-y divide-slate-100 border-t border-slate-100">
                  {modLessons.map((l, li) => {
                    const done2 = ready && isCompleted(track.id, l.id);
                    return (
                      <li key={l.id}>
                        <Link
                          href={`/tracks/${track.id}/${l.id}/`}
                          className="flex items-center gap-3 px-5 py-3 transition hover:bg-brand-50/40"
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              done2
                                ? "bg-green-500 text-white"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {done2 ? "✓" : li + 1}
                          </span>
                          <div className="flex-1">
                            <p
                              className={`flex items-center gap-1.5 text-sm font-medium ${
                                done2 ? "text-slate-500" : "text-slate-800"
                              }`}
                            >
                              {l.title}
                              {hasHomework(l.id) && (
                                <span
                                  title="บทนี้มีการบ้าน"
                                  className="text-xs"
                                >
                                  📝
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-slate-400">
                              ⏱️ ~{l.duration} นาที
                            </p>
                          </div>
                          <span className="text-slate-300">→</span>
                        </Link>
                      </li>
                    );
                  })}
                  {!firstId && (
                    <li className="px-5 py-3 text-sm text-slate-400">
                      (ยังไม่มีบทเรียนในโมดูลนี้)
                    </li>
                  )}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/tracks/"
          className="text-sm font-medium text-slate-500 hover:text-slate-700"
        >
          ← ดูสายเรียนอื่น
        </Link>
      </div>
    </div>
  );
}
