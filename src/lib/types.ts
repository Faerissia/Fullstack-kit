export type QuizQuestion = {
  question: string;
  options: string[];
  /** index of correct option in `options` */
  answer: number;
  explanation: string;
};

export type LessonMeta = {
  title: string;
  description: string;
  /** estimated minutes */
  duration: number;
  /** optional: hide the quiz section for this lesson */
  noQuiz?: boolean;
};

export type LessonRef = {
  id: string;
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: LessonRef[];
};

export type Track = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  /** path ไอคอนแบรนด์ใน /public/icons (ถ้ามี) — ถ้าไม่มีจะใช้ icon (emoji) */
  iconUrl?: string;
  /** tailwind gradient classes, e.g. "from-blue-500 to-indigo-600" */
  gradient: string;
  language: string;
  /** whether this is the recommended first track */
  recommended?: boolean;
  modules: Module[];
};

export type Lesson = LessonMeta & {
  id: string;
  trackId: string;
  moduleId: string;
  /** markdown body */
  body: string;
  quiz: QuizQuestion[];
  /** slugs of previous/next lesson in the whole track, null at ends */
  prev: { trackId: string; lessonId: string } | null;
  next: { trackId: string; lessonId: string } | null;
};
