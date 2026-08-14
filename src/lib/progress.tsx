"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  SYNC_LAST_KEY,
  SYNC_NAME_KEY,
  buildPayload,
  isSyncEnabled,
  sendAndVerify,
} from "./sync";

const STORAGE_KEY = "fsk-progress-v1";
const ACTIVE_TRACK_KEY = "fsk-active-track-v1";

type ProgressState = {
  /** keys: `${trackId}/${lessonId}` */
  completed: Record<string, boolean>;
  /** quiz best scores: `${trackId}/${lessonId}` -> percentage 0..100 */
  quizScores: Record<string, number>;
};

type ProgressContextValue = {
  ready: boolean;
  completed: Record<string, boolean>;
  quizScores: Record<string, number>;
  activeTrack: string | null;
  setActiveTrack: (trackId: string) => void;
  isCompleted: (trackId: string, lessonId: string) => boolean;
  toggleCompleted: (trackId: string, lessonId: string) => void;
  setCompleted: (trackId: string, lessonId: string, value: boolean) => void;
  setQuizScore: (trackId: string, lessonId: string, percent: number) => void;
  resetAll: () => void;
  /** ซิงค์เข้า Google Sheet */
  syncName: string;
  setSyncName: (name: string) => void;
  lastSyncAt: number | null;
  syncNow: () => void;
  syncStatus: { state: "idle" | "sending" | "verified" | "sent" | "failed"; label: string };
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

function keyOf(trackId: string, lessonId: string) {
  return `${trackId}/${lessonId}`;
}

function loadState(): ProgressState {
  if (typeof window === "undefined")
    return { completed: {}, quizScores: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completed: {}, quizScores: {} };
    const parsed = JSON.parse(raw);
    return {
      completed: parsed.completed ?? {},
      quizScores: parsed.quizScores ?? {},
    };
  } catch {
    return { completed: {}, quizScores: {} };
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>({
    completed: {},
    quizScores: {},
  });
  const [activeTrack, setActiveTrackState] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [syncName, setSyncNameState] = useState<string>("");
  const [lastSyncAt, setLastSyncAt] = useState<number | null>(null);
  const [syncStatus, setSyncStatus] = useState<{
    state: "idle" | "sending" | "verified" | "sent" | "failed";
    label: string;
  }>({ state: "idle", label: "" });

  useEffect(() => {
    setState(loadState());
    if (typeof window !== "undefined") {
      setActiveTrackState(window.localStorage.getItem(ACTIVE_TRACK_KEY));
      setSyncNameState(window.localStorage.getItem(SYNC_NAME_KEY) || "");
      const last = window.localStorage.getItem(SYNC_LAST_KEY);
      setLastSyncAt(last ? Number(last) : null);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }, [state, ready]);

  const setActiveTrack = useCallback((trackId: string) => {
    setActiveTrackState(trackId);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(ACTIVE_TRACK_KEY, trackId);
    }
  }, []);

  const isCompleted = useCallback(
    (trackId: string, lessonId: string) =>
      !!state.completed[keyOf(trackId, lessonId)],
    [state.completed]
  );

  const setCompleted = useCallback(
    (trackId: string, lessonId: string, value: boolean) => {
      setState((s) => ({
        ...s,
        completed: { ...s.completed, [keyOf(trackId, lessonId)]: value },
      }));
    },
    []
  );

  const toggleCompleted = useCallback(
    (trackId: string, lessonId: string) => {
      setState((s) => {
        const k = keyOf(trackId, lessonId);
        return {
          ...s,
          completed: { ...s.completed, [k]: !s.completed[k] },
        };
      });
    },
    []
  );

  const setQuizScore = useCallback(
    (trackId: string, lessonId: string, percent: number) => {
      setState((s) => {
        const k = keyOf(trackId, lessonId);
        const prev = s.quizScores[k] ?? -1;
        return {
          ...s,
          quizScores: { ...s.quizScores, [k]: Math.max(prev, percent) },
        };
      });
    },
    []
  );

  const resetAll = useCallback(() => {
    setState({ completed: {}, quizScores: {} });
  }, []);

  const setSyncName = useCallback((name: string) => {
    setSyncNameState(name);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SYNC_NAME_KEY, name);
    }
  }, []);

  const doSync = useCallback(
    async (s: ProgressState, name: string) => {
      if (!isSyncEnabled || !ready) return;
      const cleanName = name.trim();
      if (!cleanName) {
        setSyncStatus({
          state: "failed",
          label: "กรุณาตั้งชื่อของคุณก่อน ไม่งั้นไม่รู้ว่าเป็นใคร",
        });
        return;
      }
      setSyncStatus({ state: "sending", label: "กำลังส่งข้อมูล…" });
      const payload = buildPayload(s.completed, s.quizScores, cleanName);
      const result = await sendAndVerify(payload);
      const now = Date.now();
      setLastSyncAt(now);
      if (result.status === "verified") {
        setSyncStatus({
          state: "verified",
          label: `✓ ซิงค์สำเร็จ — พบข้อมูล "${cleanName}" ใน Sheet แล้ว`,
        });
      } else if (result.status === "sent") {
        setSyncStatus({
          state: "sent",
          label: "✓ ส่งข้อมูลแล้ว แต่ยังยืนยันจาก Sheet ไม่ได้ (อาจต้อง deploy Apps Script เวอร์ชันล่าสุด)",
        });
      } else {
        setSyncStatus({
          state: "failed",
          label: "✗ ส่งไม่สำเร็จ — เช็คว่า NEXT_PUBLIC_SHEET_ENDPOINT ถูกตั้งตอน build ไหม",
        });
      }
    },
    [ready]
  );

  const syncNow = useCallback(() => {
    doSync(state, syncName);
  }, [doSync, state, syncName]);

  // ซิงค์อัตโนมัติ (debounce) เมื่อ progress หรือชื่อเปลี่ยน
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!ready || !isSyncEnabled) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      doSync(state, syncName);
    }, 4000);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [state, syncName, ready, doSync]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      ready,
      completed: state.completed,
      quizScores: state.quizScores,
      activeTrack,
      setActiveTrack,
      isCompleted,
      toggleCompleted,
      setCompleted,
      setQuizScore,
      resetAll,
      syncName,
      setSyncName,
      lastSyncAt,
      syncNow,
      syncStatus,
    }),
    [
      ready,
      state.completed,
      state.quizScores,
      activeTrack,
      setActiveTrack,
      isCompleted,
      toggleCompleted,
      setCompleted,
      setQuizScore,
      resetAll,
      syncName,
      setSyncName,
      lastSyncAt,
      syncNow,
      syncStatus,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx)
    throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}

/** helper สำหรับนับสถิติแบบรวดเร็ว */
export function useTrackStats(
  trackId: string,
  totalLessons: number
) {
  const { completed } = useProgress();
  const done = useMemo(() => {
    return Object.keys(completed).filter(
      (k) => k.startsWith(`${trackId}/`) && completed[k]
    ).length;
  }, [completed, trackId]);
  const percent =
    totalLessons === 0 ? 0 : Math.round((done / totalLessons) * 100);
  return { done, total: totalLessons, percent };
}
