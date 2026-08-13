import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { getLessonOrder, getTrack, getModuleOfLesson } from "./curriculum";
import type { Lesson, LessonMeta, QuizQuestion } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

type RawFrontmatter = LessonMeta & {
  quiz?: QuizQuestion[];
};

/**
 * โหลดบทเรียนจากไฟล์ markdown (ทำงานตอน build time เท่านั้น)
 */
export function getLesson(
  trackId: string,
  lessonId: string
): Lesson | null {
  const track = getTrack(trackId);
  if (!track) return null;

  const filePath = path.join(CONTENT_DIR, trackId, `${lessonId}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const meta = data as RawFrontmatter;

  const order = getLessonOrder(trackId);
  const index = order.findIndex(
    (o) => o.lessonId === lessonId
  );
  const prevEntry = index > 0 ? order[index - 1] : null;
  const nextEntry =
    index >= 0 && index < order.length - 1 ? order[index + 1] : null;

  const mod = getModuleOfLesson(trackId, lessonId);

  return {
    id: lessonId,
    trackId,
    moduleId: mod?.moduleId ?? "",
    title: meta.title ?? lessonId,
    description: meta.description ?? "",
    duration: meta.duration ?? 5,
    noQuiz: meta.noQuiz,
    body: content,
    quiz: meta.quiz ?? [],
    prev: prevEntry
      ? { trackId: prevEntry.trackId, lessonId: prevEntry.lessonId }
      : null,
    next: nextEntry
      ? { trackId: nextEntry.trackId, lessonId: nextEntry.lessonId }
      : null,
  };
}

export function getLessonsForTrack(trackId: string): Lesson[] {
  const order = getLessonOrder(trackId);
  return order
    .map((o) => getLesson(o.trackId, o.lessonId))
    .filter((l): l is Lesson => l !== null);
}

export function getAllLessons(): Lesson[] {
  return TRACK_IDS.flatMap((trackId) => getLessonsForTrack(trackId));
}

const TRACK_IDS = ["foundation", "javascript", "python"];
