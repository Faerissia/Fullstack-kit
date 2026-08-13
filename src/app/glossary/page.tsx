import type { Metadata } from "next";
import GlossaryClient from "@/components/GlossaryClient";

export const metadata: Metadata = {
  title: "อภิธานศัพท์ — FullstackKit",
  description:
    "รวมคำศัพท์เทคนิคที่เจอทั่วเว็บ อธิบายภาษาง่าย ๆ พร้อมช่องค้นหา",
};

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          📖 อภิธานศัพท์
        </h1>
        <p className="mt-2 text-slate-500">
          รวมคำศัพท์เทคนิคที่เจอทั่วเว็บ อธิบายภาษาง่าย ๆ — งงตรงไหนมากดอ่านที่นี่ได้เลย
        </p>
      </header>
      <GlossaryClient />
    </div>
  );
}
