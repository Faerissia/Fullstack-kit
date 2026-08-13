export default function LessonIcon({
  iconUrl,
  fallback,
}: {
  iconUrl: string | null;
  fallback?: string;
}) {
  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 shadow-sm">
      {iconUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={iconUrl} alt="" className="h-10 w-10 object-contain" />
      ) : (
        <span className="text-3xl">{fallback ?? "📘"}</span>
      )}
    </div>
  );
}
