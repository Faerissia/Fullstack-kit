export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 md:flex-row">
        <p>
          <span className="font-semibold text-slate-700">FullstackKit</span>{" "}
          — แพลตฟอร์มเรียนรู้ Fullstack Developer สำหรับมือใหม่
        </p>
        <p>สร้างด้วย Next.js + Tailwind CSS</p>
      </div>
    </footer>
  );
}
