"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { SITE_PASSWORD, UNLOCK_STORAGE_KEY } from "@/lib/auth";

export default function PasswordGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      if (window.localStorage.getItem(UNLOCK_STORAGE_KEY) === "true") {
        setUnlocked(true);
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (value === SITE_PASSWORD) {
      try {
        window.localStorage.setItem(UNLOCK_STORAGE_KEY, "true");
      } catch {
        /* ignore */
      }
      setUnlocked(true);
      setError("");
    } else {
      setError("รหัสผ่านไม่ถูกต้อง ลองอีกครั้งนะ");
    }
  }

  const showOverlay = !ready || !unlocked;

  return (
    <>
      {children}
      {showOverlay && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4">
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]" />
          <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md">
            {!ready ? (
              <div className="flex flex-col items-center gap-3 py-6 text-white/80">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                <p className="text-sm">กำลังโหลด…</p>
              </div>
            ) : (
              <>
                <div className="mb-6 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 text-2xl shadow-lg">
                    🔒
                  </div>
                  <h1 className="text-xl font-bold text-white">
                    Fullstack<span className="text-brand-400">Kit</span>
                  </h1>
                  <p className="mt-1 text-sm text-white/60">
                    ใส่รหัสผ่านเพื่อเข้าเรียน
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="password"
                    autoFocus
                    autoComplete="current-password"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="รหัสผ่าน"
                    className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-white/40 outline-none transition focus:border-brand-400 focus:bg-white/15"
                  />
                  {error && (
                    <p className="text-sm font-medium text-red-300">{error}</p>
                  )}
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-brand-500 px-4 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600"
                  >
                    เข้าสู่บทเรียน →
                  </button>
                </form>

                <p className="mt-5 text-center text-xs text-white/40">
                  ถ้ายังไม่มีรหัส ถามเจ้าของเว็บนะ 😊
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
