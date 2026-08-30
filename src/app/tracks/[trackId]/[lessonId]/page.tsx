import Link from "next/link";
import { notFound } from "next/navigation";
import { getTrack, getModuleOfLesson, getLessonOrder } from "@/lib/curriculum";
import { getLesson } from "@/lib/content";
import Markdown from "@/components/Markdown";
import Quiz from "@/components/Quiz";
import CompleteButton from "@/components/CompleteButton";
import LessonIcon from "@/components/LessonIcon";
import { lessonIconUrl } from "@/lib/lessonIcons";
import { getHomeworkForLesson } from "@/lib/homework";
import HomeworkCard from "@/components/HomeworkCard";
import type { Metadata } from "next";

export function generateStaticParams() {
  return getLessonOrderForAll().map(({ trackId, lessonId }) => ({
    trackId,
    lessonId,
  }));
}

function getLessonOrderForAll() {
  const ids = ["foundation", "javascript", "python"];
  const out: { trackId: string; lessonId: string }[] = [];
  for (const id of ids) {
    for (const o of getLessonOrder(id)) {
      out.push({ trackId: id, lessonId: o.lessonId });
    }
  }
  return out;
}

export function generateMetadata({
  params,
}: {
  params: { trackId: string; lessonId: string };
}): Metadata {
  const lesson = getLesson(params.trackId, params.lessonId);
  return {
    title: lesson
      ? `${lesson.title} — FullstackKit`
      : "FullstackKit",
    description: lesson?.description,
  };
}

export default function LessonPage({
  params,
}: {
  params: { trackId: string; lessonId: string };
}) {
  const track = getTrack(params.trackId);
  const lesson = getLesson(params.trackId, params.lessonId);
  if (!track || !lesson) notFound();

  const mod = getModuleOfLesson(params.trackId, params.lessonId);
  const homework = getHomeworkForLesson(params.lessonId);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <Link href={`/tracks/${track.id}/`} className="hover:text-brand-600">
          {track.title}
        </Link>
        <span>/</span>
        {mod && <span className="text-slate-400">{mod.moduleTitle}</span>}
      </nav>

      {/* header */}
      <header className="mb-8">
        <div className="flex items-start gap-4">
          <LessonIcon
            iconUrl={lessonIconUrl(lesson.id)}
            fallback={track.icon}
          />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-600">
                ⏱️ ~{lesson.duration} นาที
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              {lesson.title}
            </h1>
            {lesson.description && (
              <p className="mt-2 text-lg text-slate-500">{lesson.description}</p>
            )}
          </div>
        </div>
      </header>

      {/* content */}
      <Markdown>{lesson.body}</Markdown>

      {/* mark complete */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-600">
            อ่านจบแล้ว? ทำเครื่องหมายว่าเสร็จเพื่อบันทึกความคืบหน้า
          </p>
          <CompleteButton trackId={track.id} lessonId={lesson.id} />
        </div>
      </div>

      {/* quiz */}
      {!lesson.noQuiz && lesson.quiz.length > 0 && (
        <div className="mt-8">
          <Quiz
            trackId={track.id}
            lessonId={lesson.id}
            questions={lesson.quiz}
          />
        </div>
      )}

      {/* homework */}
      {homework && (
        <div className="mt-8">
          <HomeworkCard homework={homework} />
        </div>
      )}

      {/* prev / next */}
      <nav className="mt-10 grid grid-cols-2 gap-4">
        {lesson.prev ? (
          <LessonLink
            dir="prev"
            href={`/tracks/${lesson.prev.trackId}/${lesson.prev.lessonId}/`}
            fallbackTrackId={track.id}
            fallbackLessonId={lesson.prev.lessonId}
          />
        ) : (
          <div />
        )}
        {lesson.next && (
          <LessonLink
            dir="next"
            href={`/tracks/${lesson.next.trackId}/${lesson.next.lessonId}/`}
            fallbackTrackId={track.id}
            fallbackLessonId={lesson.next.lessonId}
          />
        )}
      </nav>
    </div>
  );
}

function LessonLink({
  dir,
  href,
  fallbackTrackId,
  fallbackLessonId,
}: {
  dir: "prev" | "next";
  href: string;
  fallbackTrackId: string;
  fallbackLessonId: string;
}) {
  const l = getLesson(fallbackTrackId, fallbackLessonId);
  const isNext = dir === "next";
  return (
    <Link
      href={href}
      className={`group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm ${
        isNext ? "items-end text-right" : "items-start text-left"
      }`}
    >
      <span className="text-xs font-medium text-slate-400">
        {isNext ? "ถัดไป →" : "← ก่อนหน้า"}
      </span>
      <span className="mt-1 line-clamp-2 font-semibold text-slate-800 group-hover:text-brand-600">
        {l?.title ?? ""}
      </span>
    </Link>
  );
}
