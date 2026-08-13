import type { Track } from "./types";

/**
 * หลักสูตรทั้งหมดของเว็บ
 * - เพิ่ม/แก้บทเรียนได้ที่นี่ และสร้างไฟล์ markdown ที่ src/content/<trackId>/<lessonId>.md
 */
export const TRACKS: Track[] = [
  {
    id: "foundation",
    title: "พื้นฐานสำหรับมือใหม่",
    tagline: "เริ่มต้นที่นี่ — ไม่ต้องมีความรู้เลย",
    description:
      "บทพื้นฐานที่ทุกคนต้องรู้ไม่ว่าจะเลือกภาษาไหน: โปรแกรมมิ่งคืออะไร, คอมพิวเตอร์ทำงานยังไง, วิธีคิดเป็นนักพัฒนา, และเตรียมเครื่องมือให้พร้อม",
    icon: "🌱",
    gradient: "from-emerald-500 to-teal-600",
    language: "ไม่มี (ทั่วไป)",
    recommended: true,
    modules: [
      {
        id: "intro",
        title: "รู้จักโลกของโปรแกรมเมอร์",
        description: "ทำความเข้าใจว่าโลกใบนี้คืออะไร ก่อนจะเริ่มเขียนโค้ด",
        lessons: [
          { id: "what-is-programming" },
          { id: "how-computers-work" },
          { id: "developer-mindset" },
        ],
      },
      {
        id: "thinking",
        title: "การคิดเชิงตรรกะ",
        description: "ทักษะสำคัญที่สำคัญกว่าการจำ syntax",
        lessons: [
          { id: "computational-thinking" },
          { id: "flowchart-algorithm" },
        ],
      },
      {
        id: "tools",
        title: "เตรียมเครื่องมือและทักษะให้พร้อม",
        description: "ดูภาพรวมเครื่องมือ ลงมือติดตั้งจริง และเทคนิคเอาตัวรอดเวลาติด",
        lessons: [
          { id: "tools-map" },
          { id: "setup-environment" },
          { id: "internet-and-web" },
          { id: "git-basics" },
          { id: "getting-unstuck" },
        ],
      },
      {
        id: "choose",
        title: "เลือกทางเดินของคุณ",
        description: "เตรียมพร้อมเข้าสู่สายเรียนที่เลือก",
        lessons: [{ id: "choose-your-path" }],
      },
    ],
  },
  {
    id: "javascript",
    title: "สาย JavaScript Fullstack",
    tagline: "ภาษาเดียวจบ ทั้งหน้าบ้านและหลังบ้าน",
    description:
      "เริ่มจาก JavaScript พื้นฐาน → HTML/CSS → DOM → Node.js + Express → Database → React และปิดท้ายด้วยโปรเจกต์ Fullstack ของคุณเอง",
    icon: "🟨",
    iconUrl: "/icons/javascript.svg",
    gradient: "from-yellow-400 to-amber-500",
    language: "JavaScript / TypeScript",
    modules: [
      {
        id: "js-basics",
        title: "พื้นฐาน JavaScript",
        description: "หัวใจสำคัญที่ต้องเข้าใจก่อนทำอย่างอื่น",
        lessons: [
          { id: "js-intro" },
          { id: "variables" },
          { id: "operators" },
          { id: "control-flow" },
          { id: "loops" },
        ],
      },
      {
        id: "js-data",
        title: "ฟังก์ชันและการจัดการข้อมูล",
        description: "โครงสร้างที่ใช้ทุกวันในการเขียนโปรแกรม",
        lessons: [
          { id: "functions" },
          { id: "arrays" },
          { id: "objects" },
        ],
      },
      {
        id: "js-frontend",
        title: "สร้างหน้าเว็บ (Frontend)",
        description: "ทำให้ผู้คนเห็นสิ่งที่คุณสร้างบนเบราว์เซอร์",
        lessons: [
          { id: "html-basics" },
          { id: "css-basics" },
          { id: "dom-events" },
        ],
      },
      {
        id: "js-backend",
        title: "ทำงานฝั่งเซิร์ฟเวอร์ (Backend)",
        description: "สร้าง API และเชื่อมฐานข้อมูล",
        lessons: [
          { id: "node-npm" },
          { id: "express-api" },
          { id: "database-sql" },
        ],
      },
      {
        id: "js-fullstack",
        title: "ประกอบร่าง Fullstack",
        description: "รวมทุกอย่างเป็นแอปพลิเคชันสมบูรณ์ และขึ้นอินเทอร์เน็ตจริง",
        lessons: [
          { id: "react-intro" },
          { id: "final-project" },
          { id: "deploy" },
        ],
      },
    ],
  },
  {
    id: "python",
    title: "สาย Python Fullstack",
    tagline: "ภาษาอ่านง่าย เหมาะกับมือใหม่มาก",
    description:
      "เริ่มจาก Python พื้นฐาน → ฟังก์ชันและข้อมูล → FastAPI → Database → HTML/CSS พื้นฐาน และปิดท้ายด้วยโปรเจกต์ Fullstack",
    icon: "🐍",
    iconUrl: "/icons/python.svg",
    gradient: "from-blue-500 to-cyan-500",
    language: "Python",
    modules: [
      {
        id: "py-basics",
        title: "พื้นฐาน Python",
        description: "ไวยากรณ์ที่อ่านง่าย เริ่มต้นได้ไว",
        lessons: [
          { id: "py-intro" },
          { id: "py-variables" },
          { id: "py-control-flow" },
          { id: "py-loops" },
        ],
      },
      {
        id: "py-data",
        title: "ฟังก์ชันและการจัดการข้อมูล",
        description: "โครงสร้างข้อมูลที่ใช้บ่อยใน Python",
        lessons: [
          { id: "py-functions" },
          { id: "py-collections" },
        ],
      },
      {
        id: "py-backend",
        title: "ทำงานฝั่งเซิร์ฟเวอร์ (Backend)",
        description: "สร้าง API และเชื่อมฐานข้อมูล",
        lessons: [
          { id: "py-fastapi" },
          { id: "py-database" },
        ],
      },
      {
        id: "py-fullstack",
        title: "ประกอบร่าง Fullstack",
        description: "ทำความเข้าใจหน้าเว็บ รวมเป็นแอปสมบูรณ์ และขึ้นอินเทอร์เน็ตจริง",
        lessons: [
          { id: "py-html-css" },
          { id: "py-final-project" },
          { id: "py-deploy" },
        ],
      },
    ],
  },
];

export function getTrack(trackId: string): Track | undefined {
  return TRACKS.find((t) => t.id === trackId);
}

/** flat ordered list of {trackId, lessonId, moduleId} for a track */
export function getLessonOrder(trackId: string) {
  const track = getTrack(trackId);
  if (!track) return [];
  const out: { trackId: string; moduleId: string; lessonId: string }[] = [];
  for (const mod of track.modules) {
    for (const lesson of mod.lessons) {
      out.push({ trackId, moduleId: mod.id, lessonId: lesson.id });
    }
  }
  return out;
}

export function getModuleOfLesson(
  trackId: string,
  lessonId: string
): { moduleId: string; moduleTitle: string } | null {
  const track = getTrack(trackId);
  if (!track) return null;
  for (const mod of track.modules) {
    if (mod.lessons.some((l) => l.id === lessonId)) {
      return { moduleId: mod.id, moduleTitle: mod.title };
    }
  }
  return null;
}
