import Link from "next/link";
import { TRACKS } from "@/lib/curriculum";
import { getLessonsForTrack } from "@/lib/content";
import TrackIcon from "@/components/TrackIcon";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "สายเรียน — FullstackKit",
};

export default function TracksPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          เลือกสายเรียนของคุณ
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          แนะนำให้เริ่มจาก <strong>พื้นฐานสำหรับมือใหม่</strong> ก่อน
          แม้คุณจะรู้ว่าจะเลือกภาษาไหน เพราะบทนั้นปูพื้นความคิดและเครื่องมือที่ใช้ได้ทุกสาย
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {TRACKS.map((t) => {
          const lessons = getLessonsForTrack(t.id);
          return (
            <Link
              key={t.id}
              href={`/tracks/${t.id}/`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${t.gradient}`}
              />
              <div className="flex items-start gap-4">
                <TrackIcon track={t} size="lg" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-slate-900">
                      {t.title}
                    </h2>
                    {t.recommended && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        แนะนำเริ่มก่อน
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-brand-600">
                    {t.tagline}
                  </p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm text-slate-600">
                {t.description}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span>📚 {lessons.length} บท</span>
                  <span>🧩 {t.modules.length} โมดูล</span>
                  <span>💻 {t.language}</span>
                </div>
                <span className="font-semibold text-brand-600 group-hover:text-brand-700">
                  เข้าเรียน →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
