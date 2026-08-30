"use client";

import { useEffect, useState } from "react";
import type { Homework } from "@/lib/homework";
import { useProgress } from "@/lib/progress";
import {
  SHEET_ENDPOINT,
  readHomeworkFeedback,
  sendHomeworkAndVerify,
  type HomeworkResult,
} from "@/lib/sync";

const HW_KEY = "fsk-homework-v1";

type Saved = { code: string; submittedAt?: number };

function loadSaved(hwId: string): Saved | null {
  try {
    const raw = window.localStorage.getItem(HW_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw);
    return all[hwId] ?? null;
  } catch {
    return null;
  }
}

function saveHw(hwId: string, code: string, submittedAt?: number) {
  try {
    const raw = window.localStorage.getItem(HW_KEY);
    const all = raw ? JSON.parse(raw) : {};
    all[hwId] = { code, submittedAt };
    window.localStorage.setItem(HW_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "ok"; msg: string }
  | { state: "warn"; msg: string }
  | { state: "err"; msg: string };

export default function HomeworkCard({ homework }: { homework: Homework }) {
  const { syncName, setSyncName } = useProgress();

  const [loaded, setLoaded] = useState(false);
  const [code, setCode] = useState("");
  const [submittedAt, setSubmittedAt] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [showHint, setShowHint] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<HomeworkResult | null>(null);

  // โหลดร่างที่เซฟไว้
  useEffect(() => {
    const saved = loadSaved(homework.id);
    setCode(saved?.code ?? homework.starterCode);
    setSubmittedAt(saved?.submittedAt ?? null);
    setLoaded(true);
  }, [homework.id, homework.starterCode]);

  // auto-save ร่าง
  useEffect(() => {
    if (!loaded) return;
    saveHw(homework.id, code, submittedAt ?? undefined);
  }, [code, submittedAt, loaded, homework.id]);

  const needsName = !syncName.trim();

  async function handleSubmit() {
    if (!SHEET_ENDPOINT) {
      setStatus({
        state: "warn",
        msg: "ระบบส่งการบ้านยังไม่เปิดใช้งาน (เจ้าของเว็บยังไม่ได้ตั้งค่า) — ร่างของคุณถูกเซฟไว้ในเครื่องแล้ว",
      });
      return;
    }
    const name = syncName.trim();
    if (!name) {
      setStatus({
        state: "err",
        msg: "กรุณาใส่ชื่อของคุณก่อนส่ง (ในช่องด้านล่าง)",
      });
      return;
    }
    if (!code.trim() || code.trim() === homework.starterCode.trim()) {
      setStatus({ state: "err", msg: "ยังไม่ได้เขียนคำตอบเลยนะ เขียนก่อนแล้วค่อยส่ง 😊" });
      return;
    }
    setStatus({ state: "sending" });
    const result = await sendHomeworkAndVerify({
      type: "homework",
      name,
      homeworkId: homework.id,
      homeworkTitle: homework.title,
      code,
      isoTime: new Date().toLocaleString("th-TH", { hour12: false }),
    });
    if (result.status === "verified") {
      setSubmittedAt(Date.now());
      setStatus({ state: "ok", msg: "✓ ส่งการบ้านสำเร็จ — เจ้าของเว็บจะเข้าไปตรวจให้" });
      setFeedback(result);
    } else if (result.status === "sent") {
      setSubmittedAt(Date.now());
      setStatus({
        state: "warn",
        msg: "✓ ส่งแล้ว แต่ยืนยันจาก Sheet ไม่ได้ (อาจต้องรอสักครู่ หรือเจ้าของเว็บยังไม่ได้ deploy Apps Script เวอร์ชันล่าสุด)",
      });
    } else {
      setStatus({ state: "err", msg: "✗ ส่งไม่สำเร็จ — ลองอีกครั้ง หรือแจ้งเจ้าของเว็บ" });
    }
  }

  async function handleCheckFeedback() {
    const name = syncName.trim();
    if (!name) return;
    setChecking(true);
    const result = await readHomeworkFeedback(homework.id, name);
    setChecking(false);
    setFeedback(result);
    if (!result) {
      setStatus({
        state: "warn",
        msg: "ยังไม่พบการส่งของคุณใน Sheet — ลองกด 'ส่งการบ้าน' ก่อน",
      });
    }
  }

  return (
    <section className="rounded-2xl border-2 border-dashed border-brand-300 bg-white p-6 shadow-sm sm:p-8">
      {/* header */}
      <div className="mb-5 flex flex-wrap items-start gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-xl">
          📝
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-slate-900">
            การบ้าน: {homework.title}
          </h2>
          <p className="text-sm text-slate-500">{homework.description}</p>
        </div>
        {submittedAt && (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
            ส่งแล้ว
          </span>
        )}
      </div>

      {/* tasks */}
      <ol className="mb-5 space-y-1.5 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
        {homework.tasks.map((t, i) => (
          <li key={i} className="flex gap-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-700">
              {i + 1}
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ol>

      {/* editor */}
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
        เขียนคำตอบของคุณ
        <span className="ml-2 font-normal text-xs text-slate-400">
          (บันทึกอัตโนมัติในเครื่อง)
        </span>
      </label>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        rows={Math.max(10, Math.min(28, code.split("\n").length + 2))}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-800 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
      />

      {/* hint */}
      <div className="mt-2">
        <button
          type="button"
          onClick={() => setShowHint((s) => !s)}
          className="text-xs font-semibold text-brand-600 hover:text-brand-700"
        >
          {showHint ? "ซ่อนคำใบ้" : "💡 ดูคำใบ้"}
        </button>
        {showHint && homework.hint && (
          <p className="mt-1.5 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
            {homework.hint}
          </p>
        )}
      </div>

      {/* name (ถ้ายังไม่ได้ตั้ง) */}
      {needsName && SHEET_ENDPOINT && (
        <div className="mt-4 rounded-xl bg-slate-50 p-3">
          <label className="block text-sm font-semibold text-slate-700">
            ชื่อของคุณ (ตั้งครั้งเดียว ใช้ทุกการบ้าน)
          </label>
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onBlur={() => nameInput.trim() && setSyncName(nameInput.trim())}
            placeholder="เช่น บอย"
            className="mt-1.5 w-full max-w-xs rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-400"
          />
        </div>
      )}

      {/* actions */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={status.state === "sending"}
          className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:bg-slate-300"
        >
          {status.state === "sending" ? "กำลังส่ง…" : submittedAt ? "ส่งใหม่ (แก้ไขแล้ว)" : "ส่งการบ้าน"}
        </button>
        {submittedAt && (
          <button
            type="button"
            onClick={handleCheckFeedback}
            disabled={checking}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:text-slate-400"
          >
            {checking ? "กำลังตรวจ…" : "🔍 ดูคอมเมนต์จากเจ้าของเว็บ"}
          </button>
        )}
      </div>

      {/* status */}
      {status.state !== "idle" && (
        <p
          className={`mt-3 text-sm font-medium ${
            status.state === "ok"
              ? "text-green-600"
              : status.state === "warn"
              ? "text-amber-600"
              : status.state === "err"
              ? "text-red-500"
              : "text-slate-500"
          }`}
        >
          {status.state === "sending" ? "กำลังส่ง…" : status.msg}
        </p>
      )}

      {/* feedback */}
      {feedback && (feedback.feedback || feedback.checkedStatus) && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm font-bold text-emerald-800">
            ผลตรวจจากเจ้าของเว็บ
            {feedback.checkedStatus && (
              <span className="ml-2 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                {feedback.checkedStatus}
              </span>
            )}
          </p>
          <p className="mt-1.5 whitespace-pre-wrap text-sm text-emerald-900">
            {feedback.feedback || "(ยังไม่มีคอมเมนต์)"}
          </p>
        </div>
      )}
    </section>
  );
}
