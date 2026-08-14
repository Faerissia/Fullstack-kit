import { TRACKS } from "./curriculum";

/**
 * URL ของ Google Apps Script Web App (สำหรับซิงค์เข้า Google Sheet)
 * ตั้งค่าตอน build ผ่าน env NEXT_PUBLIC_SHEET_ENDPOINT ถ้าเว้นว่าง = ปิดการซิงค์
 *
 *   NEXT_PUBLIC_SHEET_ENDPOINT="https://script.google.com/macros/s/..../exec" npm run build
 */
export const SHEET_ENDPOINT =
  process.env.NEXT_PUBLIC_SHEET_ENDPOINT?.trim() || "";

export const SYNC_NAME_KEY = "fsk-sync-name-v1";
export const SYNC_LAST_KEY = "fsk-sync-last-v1";

export const isSyncEnabled = SHEET_ENDPOINT.length > 0;

export type SyncPayload = {
  name: string;
  timestamp: number;
  isoTime: string;
  overall: { done: number; total: number; percent: number };
  tracks: Record<string, { done: number; total: number; percent: number }>;
  quizAvg: number;
  quizCount: number;
};

export function buildPayload(
  completed: Record<string, boolean>,
  quizScores: Record<string, number>,
  name: string
): SyncPayload {
  const tracks: SyncPayload["tracks"] = {};
  let done = 0;
  let total = 0;

  for (const t of TRACKS) {
    const tt = t.modules.reduce((a, m) => a + m.lessons.length, 0);
    const d = Object.keys(completed).filter(
      (k) => k.startsWith(`${t.id}/`) && completed[k]
    ).length;
    tracks[t.id] = {
      done: d,
      total: tt,
      percent: tt ? Math.round((d / tt) * 100) : 0,
    };
    done += d;
    total += tt;
  }

  const scores = Object.values(quizScores);
  const quizCount = scores.length;
  const quizAvg = quizCount
    ? Math.round(scores.reduce((a, b) => a + b, 0) / quizCount)
    : 0;

  const now = new Date();
  return {
    name: name?.trim() || "ไม่ระบุชื่อ",
    timestamp: now.getTime(),
    isoTime: now.toLocaleString("th-TH", { hour12: false }),
    overall: { done, total, percent: total ? Math.round((done / total) * 100) : 0 },
    tracks,
    quizAvg,
    quizCount,
  };
}

/**
 * ส่งข้อมูลเข้า Sheet — fire and forget
 * ใช้ mode: no-cors + text/plain เพื่อหลีกเลี่ยง CORS preflight
 * (POST ไปถึง Apps Script ได้ แต่อ่าน response ไม่ได้ ซึ่งไม่จำเป็น)
 */
export async function sendToSheet(payload: SyncPayload): Promise<boolean> {
  if (!SHEET_ENDPOINT) return false;
  try {
    await fetch(SHEET_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SYNC_LAST_KEY, String(Date.now()));
    }
    return true;
  } catch {
    return false;
  }
}
