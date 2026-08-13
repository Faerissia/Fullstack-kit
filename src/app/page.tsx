import Link from "next/link";
import { TRACKS } from "@/lib/curriculum";
import { getLessonsForTrack } from "@/lib/content";
import TrackIcon from "@/components/TrackIcon";

function countLessons(trackId: string) {
  return getLessonsForTrack(trackId).length;
}

export default function HomePage() {
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
            <span>🚀</span>
            <span>เริ่มต้นจาก 0 ได้เลย — ไม่ต้องมีพื้นฐานโค้ดเลย</span>
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
            เรียนรู้เป็น{" "}
            <span className="bg-gradient-to-r from-brand-400 to-cyan-400 bg-clip-text text-transparent">
              Fullstack Developer
            </span>{" "}
            ทีละขั้น
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            แพลตฟอร์มสอนเขียนโปรแกรมภาษาไทย ออกแบบมาให้มือใหม่อ่านรู้เรื่อง
            เรียนตั้งแต่พื้นฐาน → เลือกภาษาที่ชอบ → สร้างเว็บใช้เองได้จริง
            พร้อมติดตามความคืบหน้าและแบบทดสอบทุกบท
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tracks/foundation/"
              className="rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600"
            >
              เริ่มเรียนฟรี →
            </Link>
            <Link
              href="/tracks/"
              className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              เลือกสายเรียน
            </Link>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4">
            {[
              { n: `${TRACKS.length}`, l: "สายเรียน" },
              { n: `${TRACKS.reduce((a, t) => a + countLessons(t.id), 0)}`, l: "บทเรียน" },
              { n: "100%", l: "ภาษาไทย" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur"
              >
                <div className="text-2xl font-bold sm:text-3xl">{s.n}</div>
                <div className="text-xs text-slate-300 sm:text-sm">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          เรียนยังไง?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-500">
          ออกแบบให้คุณก้าวไปทีละก้าว ไม่ต้องรู้มาก่อน
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: "1️⃣",
              t: "เริ่มที่พื้นฐาน",
              d: "ทำความเข้าใจว่าโปรแกรมมิ่งคืออะไร และคอมพิวเตอร์ทำงานยังไง ก่อนแตะโค้ดบรรทัดแรก",
            },
            {
              icon: "2️⃣",
              t: "เลือกภาษาของคุณ",
              d: "เลือกสาย JavaScript หรือ Python แล้วเรียนรู้ทักษะให้ครบทั้ง Frontend และ Backend",
            },
            {
              icon: "3️⃣",
              t: "สร้างผลงานจริง",
              d: "นำทุกอย่างมาประกอบเป็นแอป Fullstack ที่ใช้ได้จริงของคุณเอง",
            },
          ].map((s) => (
            <div
              key={s.t}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="text-3xl">{s.icon}</div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Tracks ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            เลือกสายเรียนของคุณ
          </h2>
          <Link
            href="/tracks/"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            ดูทั้งหมด →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TRACKS.map((t) => (
            <Link
              key={t.id}
              href={`/tracks/${t.id}/`}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${t.gradient}`}
              />
              {t.recommended && (
                <span className="absolute right-4 top-4 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                  แนะนำเริ่มก่อน
                </span>
              )}
              <TrackIcon track={t} size="md" />
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                {t.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-brand-600">
                {t.tagline}
              </p>
              <p className="mt-3 text-sm text-slate-600">{t.description}</p>
              <div className="mt-5 flex items-center gap-4 text-xs text-slate-500">
                <span>📚 {countLessons(t.id)} บท</span>
                <span>💻 {t.language}</span>
              </div>
              <div className="mt-4 font-semibold text-brand-600 group-hover:text-brand-700">
                เริ่มเรียน →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
