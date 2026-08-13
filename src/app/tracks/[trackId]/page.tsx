import { notFound } from "next/navigation";
import { getTrack } from "@/lib/curriculum";
import { getLessonsForTrack } from "@/lib/content";
import CurriculumView from "@/components/CurriculumView";
import type { Metadata } from "next";

export function generateStaticParams() {
  return [{ trackId: "foundation" }, { trackId: "javascript" }, { trackId: "python" }];
}

export function generateMetadata({
  params,
}: {
  params: { trackId: string };
}): Metadata {
  const track = getTrack(params.trackId);
  return {
    title: track ? `${track.title} — FullstackKit` : "FullstackKit",
  };
}

export default function TrackPage({
  params,
}: {
  params: { trackId: string };
}) {
  const track = getTrack(params.trackId);
  if (!track) notFound();
  const lessons = getLessonsForTrack(params.trackId);
  return <CurriculumView track={track} lessons={lessons} />;
}
