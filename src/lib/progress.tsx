"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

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

  useEffect(() => {
    setState(loadState());
    if (typeof window !== "undefined") {
      setActiveTrackState(window.localStorage.getItem(ACTIVE_TRACK_KEY));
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
