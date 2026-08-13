"use client";

import { useMemo, useState } from "react";

type Term = {
  term: string;
  en?: string;
  def: string;
};

type Group = {
  category: string;
  icon: string;
  terms: Term[];
};

const GROUPS: Group[] = [
  {
    category: "พื้นฐานการเขียนโปรแกรม",
    icon: "🧱",
    terms: [
      { term: "โค้ด", en: "code", def: "คำสั่งที่เราเขียนเป็นข้อความ เพื่อให้คอมพิวเตอร์ทำงานตาม" },
      { term: "โปรแกรม", en: "program", def: "ชุดคำสั่งที่คอมพิวเตอร์ทำงานได้ เช่น เว็บ แอพ" },
      { term: "บัก", en: "bug", def: "ข้อผิดพลาดในโค้ด ทำให้ผลลัพธ์ผิดหรือโปรแกรมพัง" },
      { term: "ดีบัก", en: "debug", def: "กระบวนการหาและแก้บัก" },
      { term: "ซินแทกซ์", en: "syntax", def: "กฎไวยากรณ์ของภาษาโปรแกรม เหมือนหลักภาษา" },
      { term: "คอมเมนต์", en: "comment", def: "ข้อความในโค้ดที่เครื่องไม่สนใจ เขียนไว้ให้คนอ่าน" },
      { term: "ตัวแปร", en: "variable", def: "กล่องที่ตั้งชื่อไว้เก็บค่า เช่น age = 25" },
      { term: "สตริง", en: "string", def: 'ข้อมูลชนิดข้อความ อยู่ในเครื่องหมายคำพูด เช่น "hello"' },
      { term: "ตัวเลข", en: "number/int/float", def: "ข้อมูลชนิดตัวเลข (จำนวนเต็มหรือทศนิยม)" },
      { term: "บูลีน", en: "boolean", def: "ข้อมูลที่มีแค่ จริง (true) หรือ เท็จ (false)" },
      { term: "ฟังก์ชัน", en: "function", def: "กล่องที่แพ็กโค้ดไว้ใช้ซ้ำ รับค่าเข้า คืนค่าออก" },
      { term: "พารามิเตอร์/อาร์กิวเมนต์", en: "parameter/argument", def: "พารามิเตอร์ = ช่องรับค่าตอนประกาศฟังก์ชัน, อาร์กิวเมนต์ = ค่าจริงที่ส่งไปตอนเรียก" },
      { term: "รีเทิร์น", en: "return", def: "ส่งค่ากลับจากฟังก์ชัน แล้วหยุดทำงาน" },
      { term: "เงื่อนไข", en: "if/else", def: "การตัดสินใจเลือกทางในโค้ด" },
      { term: "ลูป", en: "loop", def: "การทำซ้ำ ๆ อัตโนมัติ (for, while)" },
      { term: "อาร์เรย์/ลิสต์", en: "array/list", def: "ข้อมูลหลายค่าเรียงเป็นลำดับ" },
      { term: "ออบเจกต์/ดิกต์", en: "object/dict", def: "ข้อมูลแบบมีชื่อบอกหน้าที่ (key-value)" },
      { term: "ไทป์", en: "type", def: "ชนิดของข้อมูล เช่น ข้อความ ตัวเลข บูลีน" },
    ],
  },
  {
    category: "เว็บ & อินเทอร์เน็ต",
    icon: "🌐",
    terms: [
      { term: "ไคลเอนต์", en: "client", def: "ฝั่งผู้ใช้ (เบราว์เซอร์) ที่ขอข้อมูล" },
      { term: "เซิร์ฟเวอร์", en: "server", def: "เครื่องที่ให้บริการ/ส่งข้อมูลตอบ" },
      { term: "รีเควสต์/รีสปอนส์", en: "request/response", def: "การขอ/การตอบ ระหว่างเบราว์เซอร์กับเซิร์ฟเวอร์" },
      { term: "เอชทีทีพี", en: "HTTP", def: "กฎเกณฑ์การสื่อสารบนเว็บ (มี GET POST PUT DELETE)" },
      { term: "เอพีไอ", en: "API", def: "ประตูที่ให้โปรแกรมสองตัวคุยกัน ตามกติกาที่กำหนด" },
      { term: "เอนด์พอยต์", en: "endpoint", def: "URL ที่รอรับ request เช่น /products" },
      { term: "ยูอาร์แอล", en: "URL", def: "ที่อยู่ของหน้าเว็บ/ทรัพยากร" },
      { term: "โลคอลโฮสต์", en: "localhost", def: "ที่อยู่เครื่องตัวเอง (127.0.0.1) ตอนพัฒนา" },
      { term: "พอร์ต", en: "port", def: "ช่องเชื่อมบนเครื่อง เช่น :3000 :8000" },
      { term: "โดเมน", en: "domain", def: "ชื่อเว็บที่จำง่าย เช่น google.com" },
      { term: "เบราว์เซอร์", en: "browser", def: "โปรแกรมดูเว็บ เช่น Chrome" },
      { term: "ฟรอนต์เอนด์", en: "frontend", def: "ฝั่งหน้าบ้าน ที่ผู้ใช้เห็นและโต้ตอบด้วย" },
      { term: "แบ็กเอนด์", en: "backend", def: "ฝั่งหลังบ้าน บนเซิร์ฟเวอร์ ผู้ใช้ไม่เห็นโค้ด" },
      { term: "ฟูลสแตก", en: "fullstack", def: "ทำได้ทั้งหน้าบ้านและหลังบ้าน" },
    ],
  },
  {
    category: "Frontend",
    icon: "🎨",
    terms: [
      { term: "เอชทีเอ็มแอล", en: "HTML", def: "ภาษาสร้างโครงสร้าง/เนื้อหาของหน้าเว็บ" },
      { term: "ซีเอสเอส", en: "CSS", def: "ภาษาตกแต่งหน้าเว็บ สี ขนาด การจัดวาง" },
      { term: "จาวาสคริปต์", en: "JavaScript", def: "ภาษาที่ทำให้หน้าเว็บโต้ตอบ/มีชีวิต" },
      { term: "ดอม", en: "DOM", def: "ตัวแทนหน้าเว็บในรูป object ให้ JS จัดการได้" },
      { term: "รีแอกต์", en: "React", def: "ไลบรารี JS สำหรับสร้าง UI เป็น component" },
      { term: "คอมโพเนนต์", en: "component", def: "ชิ้นส่วน UI ที่นำมาใช้ซ้ำได้" },
      { term: "พรอปส์", en: "props", def: "ข้อมูลที่ส่งเข้า component" },
      { term: "สเตต", en: "state", def: "ข้อมูลใน component ที่เปลี่ยนแล้ว UI อัปเดตตาม" },
      { term: "เรสปอนซิฟ", en: "responsive", def: "ปรับหน้าจอได้ทั้งคอมและมือถือ" },
      { term: "ไวต์", en: "Vite", def: "เครื่องมือช่วยเริ่มโปรเจกต์ React เร็ว" },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    terms: [
      { term: "โหนดจีเอส", en: "Node.js", def: "ตัวรัน JavaScript ฝั่งเซิร์ฟเวอร์" },
      { term: "เอ็กซ์เพรส", en: "Express", def: "เฟรมเวิร์ก JS สำหรับทำ Backend/API" },
      { term: "เอ็นพีเอ็ม", en: "npm", def: "ตัวติดตั้งแพ็กเกจของ JavaScript" },
      { term: "ไพทอน", en: "Python", def: "ภาษาโปรแกรมที่อ่านง่าย เหมาะมือใหม่" },
      { term: "พิป", en: "pip", def: "ตัวติดตั้งแพ็กเกจของ Python" },
      { term: "ฟาสต์เอพีไอ", en: "FastAPI", def: "เฟรมเวิร์ก Python สำหรับทำ API ทันสมัย" },
      { term: "เราต์", en: "route", def: "การกำหนดว่า URL แต่ละที่จะทำงานยังไง" },
      { term: "ซีอาร์ยูดี", en: "CRUD", def: "Create Read Update Delete — 4 การกระทำหลักกับข้อมูล" },
      { term: "เจซอน", en: "JSON", def: "รูปแบบข้อมูลข้อความที่โปรแกรมทุกภาษาอ่านได้" },
      { term: "มิดเดิลแวร์", en: "middleware", def: "ฟังก์ชันกลางที่ทำงานระหว่างรับ request ถึงส่ง response" },
      { term: "คอร์ส", en: "CORS", def: "กลไกความปลอดภัยที่ควบคุมว่าโดเมนไหนเรียก API ได้" },
    ],
  },
  {
    category: "ฐานข้อมูล",
    icon: "🗄️",
    terms: [
      { term: "ดาต้าเบส", en: "database", def: "ที่เก็บข้อมูลถาวร ปิดเครื่องไม่หาย" },
      { term: "เอสคิวแอล", en: "SQL", def: "ภาษาสำหรับจัดการฐานข้อมูล" },
      { term: "ตาราง/แถว/คอลัมน์", en: "table/row/column", def: "ตาราง = กลุ่มข้อมูล, แถว = 1 รายการ, คอลัมน์ = 1 คุณสมบัติ" },
      { term: "คิวรี", en: "query", def: "คำสั่งเพื่อค้น/จัดการข้อมูลในฐานข้อมูล" },
      { term: "ซีลิกต์/อินเซิร์ต/อัปเดต/ดีลีต", en: "SELECT/INSERT/UPDATE/DELETE", def: "SQL สำหรับ อ่าน/เพิ่ม/แก้/ลบ" },
      { term: "สควาไลต์", en: "SQLite", def: "ฐานข้อมูลที่เก็บในไฟล์เดียว เหมาะฝึก" },
      { term: "โพสต์เกรสคิวแอล", en: "PostgreSQL", def: "ฐานข้อมูลระดับโปรดักชั่น แนะนำตอนเติบโต" },
      { term: "พรีมารีคีย์", en: "primary key", def: "ตัวระบุแถวที่ไม่ซ้ำกัน เช่น id" },
      { term: "โออาร์เอ็ม", en: "ORM", def: "เครื่องมือที่ให้เขียนภาษาโปรแกรมแทน SQL ตรง ๆ" },
    ],
  },
  {
    category: "เครื่องมือ & อื่น ๆ",
    icon: "🛠️",
    terms: [
      { term: "กิต", en: "Git", def: "เครื่องมือบันทึกประวัติโค้ดในเครื่อง" },
      { term: "กิตฮับ", en: "GitHub", def: "เว็บเก็บโค้ดออนไลน์ แชร์กันได้" },
      { term: "วีเอสโค้ด", en: "VS Code", def: "โปรแกรมเขียน/แก้โค้ด ยอดนิยม ฟรี" },
      { term: "เทอร์มินัล", en: "terminal", def: "หน้าต่างพิมพ์คำสั่งควบคุมเครื่อง" },
      { term: "คอนโซล", en: "console", def: "ที่แสดงผล/error ของโค้ด (กด F12 ในเบราว์เซอร์)" },
      { term: "โพสต์แมน/ธันเดอร์ไคลเอนต์", en: "Postman/Thunder Client", def: "เครื่องมือส่ง request ทดสอบ API" },
      { term: "แพ็กเกจ/ดีเพนเดนซี", en: "package/dependency", def: "โค้ดที่คนอื่นทำไว้ให้เราติดตั้งแล้วใช้" },
      { term: "เฟรมเวิร์ก/ไลบรารี", en: "framework/library", def: "โค้ดสำเร็จรูปที่ช่วยให้สร้างไม่ต้องเริ่มจากศูนย์" },
      { term: "ดีพลอย", en: "deploy", def: "เอาแอปขึ้นเซิร์ฟเวอร์สาธารณะให้คนเข้าได้" },
      { term: "เอนไวรอนเมนต์วาร์", en: "environment variable", def: "ค่าตั้งค่าที่เก็บนอกโค้ด (เช่น รหัส) เพื่อความปลอดภัย" },
      { term: "เวอร์ชันคอนโทรล", en: "version control", def: "การควบคุม/บันทึกเวอร์ชันของโค้ด (เช่น Git)" },
      { term: "เวอร์ชวลเอนไวรอนเมนต์", en: "venv", def: "สภาพแวดล้อมแยกของ Python เก็บแพ็กเกจเฉพาะโปรเจกต์" },
    ],
  },
];

export default function GlossaryClient() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GROUPS;
    return GROUPS.map((g) => ({
      ...g,
      terms: g.terms.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          (t.en || "").toLowerCase().includes(q) ||
          t.def.toLowerCase().includes(q)
      ),
    })).filter((g) => g.terms.length > 0);
  }, [query]);

  const totalTerms = GROUPS.reduce((a, g) => a + g.terms.length, 0);

  return (
    <>
      <div className="sticky top-16 z-30 mb-8">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`ค้นหาจาก ${totalTerms} คำศัพท์... เช่น API, ตัวแปร, deploy`}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          ไม่พบคำศัพท์ที่ตรงกับ “{query}”
        </div>
      ) : (
        <div className="space-y-10">
          {filtered.map((g) => (
            <section key={g.category}>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
                <span>{g.icon}</span> {g.category}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {g.terms.map((t) => (
                  <div
                    key={t.term}
                    className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300"
                  >
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-bold text-slate-900">{t.term}</h3>
                      {t.en && (
                        <span className="font-mono text-xs text-brand-500">
                          {t.en}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{t.def}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
