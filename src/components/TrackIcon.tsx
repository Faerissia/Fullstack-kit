import type { Track } from "@/lib/types";

/**
 * โชว์ไอคอนของสายเรียน: ถ้ามี iconUrl (โลโก้แบรนด์) → โชว์ในกล่องขาว
 * ถ้าไม่มี → โชว์ emoji
 */
export default function TrackIcon({
  track,
  size = "md",
  onGradient = false,
}: {
  track: Track;
  size?: "sm" | "md" | "lg";
  onGradient?: boolean;
}) {
  const dims =
    size === "lg"
      ? "h-16 w-16"
      : size === "sm"
      ? "h-11 w-11"
      : "h-14 w-14";
  const img =
    size === "lg" ? "h-10 w-10" : size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const emoji =
    size === "lg" ? "text-5xl" : size === "sm" ? "text-3xl" : "text-4xl";

  if (track.iconUrl) {
    return (
      <div
        className={`flex ${dims} items-center justify-center rounded-2xl ${
          onGradient
            ? "bg-white/95 shadow-md ring-1 ring-white/40"
            : "border border-slate-200 bg-white shadow-sm"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={track.iconUrl}
          alt={track.title}
          className={`${img} w-auto object-contain`}
        />
      </div>
    );
  }

  return <div className={`${emoji} leading-none`}>{track.icon}</div>;
}
