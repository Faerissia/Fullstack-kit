"use client";

import Link from "next/link";
import { TRACKS } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { isSyncEnabled } from "@/lib/sync";
import ProgressBar from "@/components/ProgressBar";
import MigrateOldDomain from "@/components/MigrateOldDomain";

function totalLessonsInTrack(trackId: string) {
  const t = TRACKS.find((x) => x.id === trackId);
  return t ? t.modules.reduce((a, m) => a + m.lessons.length, 0) : 0;
}

export default function ProgressPage() {
  const {
    completed,
    quizScores,
    ready,
    resetAll,
    syncName,
    setSyncName,
    lastSyncAt,
    syncNow,
    syncStatus,
  } = useProgress();

  const allKeys = [
    ...new Set([
      ...Object.keys(completed),
      ...Object.keys(quizScores).map((k) => `${k}`),
    ]),
  ];

  const trackStats = TRACKS.map((t) => {
    const total = totalLessonsInTrack(t.id);
    const done = Object.keys(completed).filter(
      (k) => k.startsWith(`${t.id}/`) && completed[k]
    ).length;
    return { track: t, total, done, percent: total ? Math.round((done / total) * 100) : 0 };
  });

  const grandTotal = trackStats.reduce((a, s) => a + s.total, 0);
  const grandDone = trackStats.reduce((a, s) => a + s.done, 0);
  const grandPercent = grandTotal ? Math.round((grandDone / grandTotal) * 100) : 0;

  const quizzesTaken = Object.keys(quizScores).length;
  const avgQuiz =
    quizzesTaken > 0
      ? Math.round(
          Object.values(quizScores).reduce((a, b) => a + b, 0) / quizzesTaken
        )
      : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
        ความคืบหน้าของคุณ
      </h1>
      <p className="mt-2 text-slate-500">
        ข้อมูลบันทึกอยู่ในเบราว์เซอร์ของคุณ (localStorage) — ไม่มีบัญชี ไม่มีล็อกอิน
      </p>

      {isSyncEnabled && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-slate-700">
                ชื่อของคุณ
              </label>
              <p className="mb-2 text-xs text-slate-500">
                เพื่อให้เจ้าของเว็บรู้ว่าความคืบหน้านี้เป็นของใคร
              </p>
              <input
                value={syncName}
                onChange={(e) => setSyncName(e.target.value)}
                placeholder="เช่น บอย"
                className="w-full max-w-xs rounded-xl border border-slate-200 px-3 py-2 text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <button
              type="button"
              onClick={syncNow}
              disabled={syncStatus.state === "sending"}
              className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:bg-slate-300"
            >
              {syncStatus.state === "sending" ? "กำลังส่ง…" : "ส่งความคืบหน้าตอนนี้"}
            </button>
          </div>

          {/* สถานะ */}
          <div className="mt-3 text-sm">
            {syncStatus.state === "sending" && (
              <p className="text-slate-500">{syncStatus.label}</p>
            )}
            {syncStatus.state === "verified" && (
              <p className="font-medium text-green-600">{syncStatus.label}</p>
            )}
            {syncStatus.state === "sent" && (
              <p className="font-medium text-amber-600">{syncStatus.label}</p>
            )}
            {syncStatus.state === "failed" && (
              <p className="font-medium text-red-500">{syncStatus.label}</p>
            )}
            {syncStatus.state === "idle" && (
              <p className="text-xs text-slate-500">
                {lastSyncAt
                  ? `✓ ซิงค์ล่าสุดเมื่อ ${new Date(lastSyncAt).toLocaleString("th-TH")}`
                  : "ℹ️ ข้อมูลจะซิงค์อัตโนมัติเมื่อคุณทำบทเรียนเสร็จ"}
              </p>
            )}
          </div>
        </div>
      )}

      <MigrateOldDomain />

      {!ready ? (
        <p className="mt-8 text-slate-400">กำลังโหลด…</p>
      ) : grandDone === 0 && quizzesTaken === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <div className="text-4xl">🌱</div>
          <p className="mt-3 font-semibold text-slate-700">
            ยังไม่มีความคืบหน้า — ยังไม่ได้เริ่มเรียน
          </p>
          <p className="mt-1 text-sm text-slate-500">
            ไปเริ่มที่บทแรกกันเลย!
          </p>
          <Link
            href="/tracks/foundation/"
            className="mt-4 inline-block rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            เริ่มเรียน →
          </Link>
        </div>
      ) : (
        <>
          {/* summary cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <StatCard
              icon="📖"
              label="บทเรียนที่ทำเสร็จ"
              value={`${grandDone}/${grandTotal}`}
              sub={`${grandPercent}%`}
            />
            <StatCard
              icon="🧠"
              label="แบบทดสอบที่ทำ"
              value={`${quizzesTaken}`}
              sub={`คะแนนเฉลี่ย ${avgQuiz}%`}
            />
            <StatCard
              icon="🔥"
              label="โปรเจกต์"
              value={`${trackStats.length}`}
              sub="สายเรียน"
            />
          </div>

          {/* overall */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-sm font-medium text-slate-600">
              <span>ความคืบหน้ารวม</span>
              <span>{grandPercent}%</span>
            </div>
            <ProgressBar percent={grandPercent} className="mt-2" />
          </div>

          {/* per track */}
          <div className="mt-8 space-y-4">
            {trackStats.map(({ track, total, done, percent }) => (
              <Link
                key={track.id}
                href={`/tracks/${track.id}/`}
                className="block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-300 hover:shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{track.icon}</span>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">{track.title}</p>
                    <p className="text-xs text-slate-500">
                      {done}/{total} บทเสร็จแล้ว
                    </p>
                  </div>
                  <span className="font-bold text-brand-600">{percent}%</span>
                </div>
                <ProgressBar percent={percent} className="mt-3" />
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    "ล้างความคืบหน้าทั้งหมด? การกระทำนี้ไม่สามารถย้อนกลับได้"
                  )
                ) {
                  resetAll();
                }
              }}
              className="text-sm font-medium text-slate-400 hover:text-red-500"
            >
              ล้างความคืบหน้าทั้งหมด
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: string;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="text-2xl">{icon}</div>
      <p className="mt-2 text-2xl font-extrabold text-slate-900">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-xs font-medium text-brand-600">{sub}</p>
    </div>
  );
}
