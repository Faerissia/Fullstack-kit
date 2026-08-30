"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * domain เดิมที่เก็บข้อมูลผู้เรียนไว้ (localStorage ถูกแยกตาม origin)
 * เปลี่ยนได้ตอน build ผ่าน NEXT_PUBLIC_OLD_SITE_ORIGIN
 */
const OLD_SITE_ORIGIN =
  process.env.NEXT_PUBLIC_OLD_SITE_ORIGIN?.trim() || "https://paoterm.com";

type MigrateStatus = "idle" | "loading" | "empty" | "failed";

type MigratedData = Record<string, string>;

/** เขียนข้อมูลที่ย้ายมาลง localStorage (เฉพาะ key ที่ขึ้นต้นด้วย fsk-) */
function applyMigratedData(data: MigratedData): number {
  let count = 0;
  for (const [k, v] of Object.entries(data)) {
    if (!k.startsWith("fsk-") || typeof v !== "string") continue;
    window.localStorage.setItem(k, v);
    count++;
  }
  return count;
}

function hasLocalProgress(): boolean {
  try {
    const raw = window.localStorage.getItem("fsk-progress-v1");
    const parsed = raw ? JSON.parse(raw) : null;
    const done = parsed?.completed
      ? Object.values(parsed.completed).filter(Boolean).length
      : 0;
    return done > 0;
  } catch {
    return false;
  }
}

export default function MigrateOldDomain() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<MigrateStatus>("idle");
  const [note, setNote] = useState("");
  const [manualJson, setManualJson] = useState("");
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const settleRef = useRef<((found: boolean) => void) | null>(null);

  // รับข้อมูลจาก migrate.html บน domain เก่า (ผ่าน postMessage จาก iframe)
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== OLD_SITE_ORIGIN) return;
      if (
        !e.data ||
        typeof e.data !== "object" ||
        e.data.type !== "fsk-migrate"
      )
        return;
      const data: MigratedData = e.data.data ?? {};
      const found = Object.keys(data).some((k) => k.startsWith("fsk-"));
      if (!found) {
        settleRef.current?.(false);
        return;
      }
      if (
        hasLocalProgress() &&
        !window.confirm(
          "ตอนนี้มีความคืบหน้าใหม่อยู่ในเว็บนี้ — ข้อมูลจาก domain เก่าจะบันทึกทับ ดำเนินการต่อ?"
        )
      ) {
        settleRef.current?.(false);
        return;
      }
      const count = applyMigratedData(data);
      if (count > 0) {
        setNote(`✓ ย้ายข้อมูลสำเร็จ ${count} รายการ — กำลังโหลดหน้าใหม่…`);
        setTimeout(() => window.location.reload(), 800);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // เปิด iframe ไปหน้า migrate บน domain เก่าแบบอัตโนมัติ
  const startAutoMigrate = useCallback(() => {
    setStatus("loading");
    setNote("");
    // timeout กันเคส iframe โดน block / โหลดไม่ได้
    const timer = setTimeout(() => {
      setStatus("failed");
      setNote(
        "เชื่อมต่อ domain เก่าไม่สำเร็จ — ลองวิธีคัดลอกข้อมูลด้วยตัวเองด้านล่าง"
      );
      settleRef.current = null;
    }, 10000);
    settleRef.current = (found) => {
      clearTimeout(timer);
      if (found) {
        setStatus("failed");
        setNote("ยังไม่ได้ย้ายข้อมูล ลองอีกครั้งหรือใช้วิธีคัดลอกด้านล่าง");
      } else {
        setStatus("empty");
        setNote(
          "ไม่พบข้อมูลเก่าในเบราว์เซอร์นี้ — ต้องใช้เบราว์เซอร์/อุปกรณ์เดิมที่ใช้เรียน"
        );
      }
      settleRef.current = null;
    };
    const url =
      OLD_SITE_ORIGIN +
      "/migrate.html?transfer=1&target=" +
      encodeURIComponent(window.location.origin);
    if (iframeRef.current) iframeRef.current.src = url;
  }, []);

  // วาง JSON ที่คัดลอกจากหน้า migrate ของ domain เก่า
  const importManual = useCallback(() => {
    try {
      const parsed = JSON.parse(manualJson) as MigratedData;
      const count = applyMigratedData(parsed);
      if (count === 0) {
        setNote("ไม่พบข้อมูลที่ถูกต้องในข้อความ — ต้องเป็น JSON จากหน้าย้ายข้อมูล");
        return;
      }
      setNote(`✓ นำเข้าข้อมูลสำเร็จ ${count} รายการ — กำลังโหลดหน้าใหม่…`);
      setTimeout(() => window.location.reload(), 800);
    } catch {
      setNote("JSON ไม่ถูกต้อง — ลองคัดลอกใหม่อีกครั้ง");
    }
  }, [manualJson]);

  return (
    <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="font-semibold text-slate-800">
          🔄 ย้ายความคืบหน้าจากเว็บเดิม ({OLD_SITE_ORIGIN.replace("https://", "")})
        </span>
        <span className="text-slate-400">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="mt-4">
          <p className="text-xs leading-relaxed text-slate-600">
            เว็บย้ายมาที่ domain ใหม่แล้ว ทำให้เบราว์เซอร์มองไม่เห็นข้อมูลเก่า
            กดปุ่มด้านล่างเพื่อดึงข้อมูลจากเบราว์เซอร์ของคุณกลับมา
          </p>
          <button
            type="button"
            onClick={startAutoMigrate}
            disabled={status === "loading"}
            className="mt-3 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:bg-slate-300"
          >
            {status === "loading" ? "กำลังย้ายข้อมูล…" : "ดึงข้อมูลจากเว็บเดิม"}
          </button>

          {note && (
            <p className="mt-2 text-sm font-medium text-slate-700">{note}</p>
          )}

          {(status === "failed" || status === "empty") && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-700">
                วิธีเมืองถอย: คัดลอกข้อมูลเอง
              </p>
              <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-xs text-slate-600">
                <li>
                  เปิด{" "}
                  <a
                    href={OLD_SITE_ORIGIN + "/migrate.html"}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-brand-600 underline"
                  >
                    หน้าย้ายข้อมูลของเว็บเดิม
                  </a>{" "}
                  (แท็บใหม่)
                </li>
                <li>กดปุ่ม &ldquo;คัดลอกข้อมูล&rdquo; ในหน้านั้น</li>
                <li>กลับมาวางในช่องด้านล่างแล้วกดนำเข้า</li>
              </ol>
              <textarea
                value={manualJson}
                onChange={(e) => setManualJson(e.target.value)}
                placeholder='วาง JSON ที่คัดลอกมา เช่น {"fsk-progress-v1": "…"}'
                className="mt-2 h-28 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800 outline-none focus:border-brand-400"
              />
              <button
                type="button"
                onClick={importManual}
                disabled={!manualJson.trim()}
                className="mt-2 rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900 disabled:bg-slate-300"
              >
                นำเข้าข้อมูล
              </button>
            </div>
          )}

          {/* iframe ล่องหนไปยัง domain เก่าเพื่ออ่าน localStorage แล้ว postMessage กลับ */}
          <iframe
            ref={iframeRef}
            title="migrate"
            aria-hidden="true"
            tabIndex={-1}
            className="h-0 w-0 border-0"
          />
        </div>
      )}
    </div>
  );
}
