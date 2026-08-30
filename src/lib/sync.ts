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
 * (POST ไปถึง Apps Script ได้ แต่อ่าน response ไม่ได้ จึงใช้ verifySync ยืนยันแทน)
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

export type HomeworkPayload = {
  type: "homework";
  name: string;
  homeworkId: string;
  homeworkTitle: string;
  code: string;
  isoTime: string;
};

export type SheetData = {
  learners?: Record<string, string>[];
  homework?: Record<string, string>[];
};

/**
 * อ่านข้อมูลกลับจาก Sheet ผ่าน JSONP (ข้ามโดเมนได้)
 * คืน null ถ้าอ่านไม่ได้ (เช่น ยังไม่ได้ deploy doGet หรือเครือข่ายมีปัญหา)
 */
export function readSheetData(): Promise<SheetData | null> {
  return new Promise((resolve) => {
    if (!SHEET_ENDPOINT || typeof document === "undefined") {
      resolve(null);
      return;
    }
    const cb = "fskJsonp_" + Math.random().toString(36).slice(2);
    const sep = SHEET_ENDPOINT.includes("?") ? "&" : "?";
    const script = document.createElement("script");
    let done = false;
    const cleanup = () => {
      done = true;
      delete (window as unknown as Record<string, unknown>)[cb];
      script.remove();
    };
    const timer = setTimeout(() => {
      if (!done) {
        cleanup();
        resolve(null);
      }
    }, 8000);
    (window as unknown as Record<string, unknown>)[cb] = (data: SheetData) => {
      clearTimeout(timer);
      cleanup();
      resolve(data || null);
    };
    script.onerror = () => {
      clearTimeout(timer);
      if (!done) {
        cleanup();
        resolve(null);
      }
    };
    script.src =
      SHEET_ENDPOINT + sep + "callback=" + cb + "&_=" + Date.now();
    document.body.appendChild(script);
  });
}

export type SyncResult = {
  status: "verified" | "sent" | "failed";
  row?: Record<string, string>;
};

/**
 * ส่ง progress แล้วยืนยันกลับว่าเข้า Sheet จริงไหม
 * - verified: ส่งสำเร็จและเจอชื่อใน Sheet แล้ว
 * - sent: โพสต์ไปแล้ว แต่อ่านคืนไม่ได้ (อาจยังไม่ได้ deploy เวอร์ชันใหม่ หรือซิงค์ช้า)
 * - failed: ส่งไม่สำเร็จ (เช่น endpoint ผิด)
 */
export async function sendAndVerify(payload: SyncPayload): Promise<SyncResult> {
  const sent = await sendToSheet(payload);
  if (!sent) return { status: "failed" };
  // รอให้ Apps Script เขียน Sheet เสร็จ แล้วอ่านกลับ
  await new Promise((r) => setTimeout(r, 1500));
  const data = await readSheetData();
  const row = data?.learners?.find((l) => l["ชื่อ"] === payload.name);
  if (row) return { status: "verified", row };
  return { status: "sent" };
}

export type HomeworkResult = {
  status: "verified" | "sent" | "failed";
  /** สถานะที่เจ้าของเว็บตั้งไว้ใน Sheet เช่น ส่งแล้ว/ผ่าน/ต้องแก้ */
  checkedStatus?: string;
  /** คอมเมนต์จากเจ้าของเว็บ (เขียนใน Sheet) */
  feedback?: string;
};

/** ส่งการบ้านเข้า Sheet แล้วยืนยันกลับ (พร้อมอ่านคอมเมนต์ถ้ามี) */
export async function sendHomeworkAndVerify(
  payload: HomeworkPayload
): Promise<HomeworkResult> {
  if (!SHEET_ENDPOINT) return { status: "failed" };
  try {
    await fetch(SHEET_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
  } catch {
    return { status: "failed" };
  }
  await new Promise((r) => setTimeout(r, 1500));
  const data = await readSheetData();
  const row = data?.homework?.find(
    (h) => h["รหัส"] === payload.homeworkId && h["ชื่อ"] === payload.name
  );
  if (row) {
    return {
      status: "verified",
      checkedStatus: row["สถานะ"] || "",
      feedback: row["คอมเมนต์"] || "",
    };
  }
  return { status: "sent" };
}

/** อ่านผลตรวจล่าสุดของการบ้าน (โดยไม่ส่งใหม่) */
export async function readHomeworkFeedback(
  homeworkId: string,
  name: string
): Promise<HomeworkResult | null> {
  const data = await readSheetData();
  const row = data?.homework?.find(
    (h) => h["รหัส"] === homeworkId && h["ชื่อ"] === name
  );
  if (!row) return null;
  return {
    status: "verified",
    checkedStatus: row["สถานะ"] || "",
    feedback: row["คอมเมนต์"] || "",
  };
}
