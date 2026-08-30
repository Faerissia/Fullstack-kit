export type Homework = {
  id: string;
  /** lessonId ที่การบ้านนี้ผูกอยู่ */
  lessonId: string;
  title: string;
  description: string;
  /** โจทย์ย่อยที่ต้องทำให้ครบ */
  tasks: string[];
  language: "javascript" | "python" | "text";
  starterCode: string;
  hint?: string;
};

/**
 * การบ้านทั้งหมดของหลักสูตร — แสดงท้ายบทเรียนที่ระบุใน lessonId
 */
export const HOMEWORKS: Homework[] = [
  // ---------- Foundation ----------
  {
    id: "hw-hello",
    lessonId: "setup-environment",
    title: "โปรแกรมแรกของฉัน",
    description:
      "พิสูจน์ว่าเครื่องมือของคุณพร้อมแล้ว — เขียนโปรแกรมแรกแล้วรันให้ได้",
    tasks: [
      "สร้างไฟล์ hello.js หรือ hello.py (เลือกภาษาที่สนใจ)",
      'ให้โปรแกรมแสดงชื่อของคุณ เช่น "สวัสดี ผมชื่อ บอย"',
      "เพิ่มบรรทัดที่สองแสดงอายุ เช่น \"อายุ 25 ปี\"",
      "รันใน terminal ให้สำเร็จ แล้ววางโค้ดทั้งหมด + ผลลัพธ์ที่ได้ลงด้านล่าง",
    ],
    language: "text",
    starterCode:
      "// วางโค้ดของคุณที่นี่\n\n/*\nแล้วเขียนผลลัพธ์ที่ขึ้นบน terminal ต่อท้าย เช่น\nสวัสดี ผมชื่อ บอย\nอายุ 25 ปี\n*/\n",
    hint: "ถ้าลืมคำสั่งรัน: JS ใช้ node hello.js / Python ใช้ python hello.py",
  },
  {
    id: "hw-algorithm",
    lessonId: "flowchart-algorithm",
    title: "เขียน Algorithm: โปรแกรมขึ้นบัส",
    description:
      "ฝึกคิดเป็นขั้นตอนก่อนแตะโค้ดจริง — เขียนเป็นภาษาไทยธรรมดา",
    tasks: [
      "เงื่อนไข: ขึ้นบัสได้ถ้ามีบัตร และอายุไม่เกิน 60 ปี (เด็กต้องมีผู้ปกครองมาส่ง)",
      "เขียนขั้นตอนแบบ algorithm ว่าโปรแกรมควรถามอะไร ตรวจอะไร ตอบอะไร",
      "ต้องครอบคลุม 3 กรณี: (1) ผ่านปกติ (2) อายุเกิน (3) เด็กไม่มีผู้ปกครอง",
      "เขียนเป็นข้อ ๆ ไฟล์ที่ 1. 2. 3. ... ไม่ต้องเป็นโค้ดจริง",
    ],
    language: "text",
    starterCode: "เริ่มต้น\n1. ...\n2. ...\n3. ...\n\nจบ\n",
    hint: "ทุกจุดที่มีคำว่า 'ถ้า' คือจุดที่ต้องแยกทาง (มีอย่างน้อย 3 ทาง)",
  },

  // ---------- JavaScript ----------
  {
    id: "hw-variables",
    lessonId: "variables",
    title: "ใบเสร็จสั่งกาแฟ",
    description: "ใช้ตัวแปร + template literal สร้างใบเสร็จง่าย ๆ",
    tasks: [
      "สร้างตัวแปร: ชื่อสินค้า, ราคาต่อแก้ว, จำนวนแก้ว",
      "คำนวณยอดรวมเก็บในตัวแปร total",
      "แสดงผลแบบสวย ๆ ด้วย template literal เช่น: ลาเต้ 2 แก้ว × 80 = 160 บาท",
      "ลองเปลี่ยนจำนวนแก้วแล้วรันใหม่ — ผลลัพธ์ต้องเปลี่ยนตาม",
    ],
    language: "javascript",
    starterCode:
      'const productName = "ลาเต้";\nconst price = 80;\n// สร้างตัวแปร quantity และ total ต่อจากนี้\n\n',
    hint: "total = price * quantity แล้ว console.log(`...${total}...`)",
  },
  {
    id: "hw-control-flow",
    lessonId: "control-flow",
    title: "โปรแกรมตรวจสอบส่วนลด",
    description: "ฝึก if/else if แบบมีเงื่อนไขต่อเนื่อง",
    tasks: [
      "สร้างตัวแปร total (ยอดซื้อ) เช่น 2500",
      "ถ้าซื้อเกิน 2000 ลด 15% / เกิน 1000 ลด 10% / ไม่ถึง ไม่ลด",
      "คำนวณและแสดง: ยอดเดิม, ส่วนลดกี่ %, จ่ายจริงกี่บาท",
      "ทดสอบ 3 ค่า: 500, 1500, 2500 — ผลต้องถูกทั้งหมด (เขียน comment ผลไว้เลย)",
    ],
    language: "javascript",
    starterCode:
      "const total = 2500;\nlet discountPercent = 0;\n\n// เขียนเงื่อนไข if/else if ต่อจากนี้\n\n",
    hint: "เช็คจากมากไปน้อย: if (total > 2000) ... else if (total > 1000) ... else ...",
  },
  {
    id: "hw-loops",
    lessonId: "loops",
    title: "FizzBuzz",
    description: "แบบฝึกหัดคลาสสิกที่สัมภาษณ์งานยังใช้ — วนลูป + เงื่อนไข",
    tasks: [
      "วนเลข 1 ถึง 15 ด้วย for",
      "ถ้าหารด้วย 3 ลงตัว แสดง Fizz / หารด้วย 5 ลงตัว แสดง Buzz",
      "หารทั้ง 3 และ 5 ลงตัว แสดง FizzBuzz (เช่น เลข 15)",
      "ถ้าไม่เข้าเคสไหนเลย แสดงตัวเลขนั้น",
    ],
    language: "javascript",
    starterCode: "for (let i = 1; i <= 15; i++) {\n  // เขียนต่อจากนี้\n\n}\n",
    hint: "เช็ค FizzBuzz (i % 3 === 0 && i % 5 === 0) ก่อนเคสอื่น ไม่งั้นจะโดนทับ",
  },
  {
    id: "hw-functions",
    lessonId: "functions",
    title: "ชุดเครื่องมือคิดราคา",
    description: "แพ็กฟังก์ชันให้ใช้ซ้ำได้จริง",
    tasks: [
      "เขียน applyDiscount(price, percent) คืนราคาหลังหักส่วนลด",
      "เขียน isEven(n) คืน true ถ้าเป็นเลขคู่ (ใช้ %)",
      "เขียน summarize(items) รับ array ของ { name, price } คืนข้อความสรุป + ยอดรวม",
      'ทดสอบ: summarize([{name:"กาแฟ",price:80},{name:"ชา",price:60}]) ต้องได้รวม 140',
    ],
    language: "javascript",
    starterCode:
      "function applyDiscount(price, percent) {\n  // ...\n}\n\nfunction isEven(n) {\n  // ...\n}\n\nfunction summarize(items) {\n  // ...\n}\n\n// ทดสอบ\nconsole.log(applyDiscount(200, 10)); // 180\n",
    hint: "ใน summarize ใช้ for...of วนบวกราคา แล้วต่อข้อความด้วย template literal",
  },
  {
    id: "hw-arrays",
    lessonId: "arrays",
    title: "วิเคราะห์ยอดขาย",
    description: "ฝึก map / filter / reduce กับ array จริง",
    tasks: [
      "มีข้อมูลยอดขาย: [120, 85, 430, 95, 210, 380]",
      "ใช้ filter หายอดที่เกิน 100 เก็บในตัวแปรใหม่",
      "ใช้ reduce หาผลรวมของยอดที่เกิน 100",
      "ใช้ map เปลี่ยนทุกยอดเป็นข้อความ \"฿xxx\" แล้วแสดงทั้งหมด",
    ],
    language: "javascript",
    starterCode:
      "const sales = [120, 85, 430, 95, 210, 380];\n\n// 1. filter\n\n// 2. reduce\n\n// 3. map\n\n",
    hint: "reduce เขียนแบบสั้นได้: sales.reduce((sum, s) => sum + s, 0)",
  },
  {
    id: "hw-objects",
    lessonId: "objects",
    title: "ฐานข้อมูลสินค้าในมือถือ",
    description: "จัดการ array ของ object — โครงสร้างที่ใช้ทุกวันในงานจริง",
    tasks: [
      "สร้าง products: array ของ object { name, price, inStock } อย่างน้อย 4 ชิ้น",
      "หาสินค้าที่แพงที่สุด (แสดงชื่อ + ราคา)",
      "กรองเฉพาะของที่ inStock เป็น true",
      "สร้าง array ใหม่ด้วย map: ทุกชิ้นลดราคา 10% (แสดงชื่อ + ราคาใหม่)",
    ],
    language: "javascript",
    starterCode:
      'const products = [\n  { name: "คีย์บอร์ด", price: 1200, inStock: true },\n  // เพิ่มอีก 3 ชิ้น\n];\n\n',
    hint: "หาแพงสุด: ใช้ reduce เทียบ (a, b) => a.price > b.price ? a : b",
  },
  {
    id: "hw-dom-events",
    lessonId: "dom-events",
    title: "เครื่องคิดเลขบวกลบ",
    description: "โปรเจกต์ DOM แรกของคุณ — ส่งทั้ง HTML และ JS",
    tasks: [
      "สร้างหน้าเว็บมี input ตัวเลข 2 ช่อง + ปุ่ม 'บวก' และ 'ลบ'",
      "กดปุ่มแล้วแสดงผลลัพธ์ใน <p id=\"result\">",
      "อย่าลืม Number() แปลงค่าจาก input ก่อนคำนวณ",
      "วางโค้ด HTML (เฉพาะ body) และ JS ทั้งหมดลงการบ้าน",
    ],
    language: "text",
    starterCode:
      "<!-- HTML -->\n<input id=\"a\" type=\"number\">\n<input id=\"b\" type=\"number\">\n\n<script>\n// JavaScript ของคุณ\n</script>\n",
    hint: "addEventListener(\"click\", ...) แล้วดึงค่าด้วย document.querySelector(\"#a\").value",
  },
  {
    id: "hw-express-api",
    lessonId: "express-api",
    title: "Books API",
    description: "ทำ CRUD API ครบชุดด้วยตัวเอง — เปลี่ยนจากสินค้าเป็นหนังสือ",
    tasks: [
      "GET /books — ดูทั้งหมด, GET /books/:id — ดูเล่มเดียว (404 ถ้าไม่เจอ)",
      "POST /books — เพิ่ม (รับ { title, author } ใน body)",
      "PUT /books/:id — แก้ไข, DELETE /books/:id — ลบ",
      "ทดสอบด้วย Thunder Client/Postman ให้ครบทุก route แล้ววางโค้ด index.js ทั้งไฟล์",
    ],
    language: "javascript",
    starterCode:
      'const express = require("express");\nconst app = express();\napp.use(express.json());\n\nlet books = [\n  { id: 1, title: "รักเธอเท่าฟ้า", author: "ใครสักคน" },\n];\n\n// เขียน routes ทั้ง 5 ต่อจากนี้\n\napp.listen(3000, () => console.log("http://localhost:3000"));\n',
    hint: "ลองไล่ตามบทเรียน express-api แล้วเปลี่ยน products → books ทีละส่วน",
  },
  {
    id: "hw-final-project",
    lessonId: "final-project",
    title: "ส่งลิงก์โปรเจกต์ Fullstack ของคุณ",
    description: "งานส่งประจำหลักสูตร — ลิงก์ GitHub ของแอปที่คุณสร้างเอง",
    tasks: [
      "อัปโค้ดทั้ง server/ และ client/ ขึ้น GitHub (แยกโฟลเดอร์ชัดเจน)",
      "อย่าลืม .gitignore ตัด node_modules และไฟล์ .db",
      "เขียน README สั้น ๆ: แอปชื่ออะไร ทำอะไรได้ รันยังไง",
      "วางลิงก์ repo ลงการบ้าน (ถ้า deploy แล้ว แปะลิงก์เว็บด้วยเลย)",
    ],
    language: "text",
    starterCode: "GitHub repo: https://github.com/...\n\n(DEPLOYED: https://... — ถ้ามี)\n\nอธิบายสั้น ๆ ว่าแอปทำอะไรได้บ้าง:\n",
    hint: "ยังไม่เสร็จก็ส่งได้ — บอกสถานะว่าทำถึงไหน เดี๋ยวช่วยดูให้",
  },

  // ---------- Python ----------
  {
    id: "hw-py-basics",
    lessonId: "py-loops",
    title: "FizzBuzz (Python)",
    description: "แบบฝึกหัดคลาสสิก — เขียนด้วย Python",
    tasks: [
      "วนเลข 1 ถึง 15 ด้วย for + range",
      "หาร 3 ลงตัยพิมพ์ Fizz / หาร 5 ลงตัวพิมพ์ Buzz / ทั้งคู่พิมพ์ FizzBuzz",
      "นอกนั้นพิมพ์ตัวเลข",
      "โบนัส: นับว่ามี Fizz กี่ตัว, Buzz กี่ตัว, FizzBuzz กี่ตัว",
    ],
    language: "python",
    starterCode: "for i in range(1, 16):\n    # เขียนต่อจากนี้\n    pass\n",
    hint: "อย่าลืม colon (:) ท้าย if และย่อหน้า 4 ช่องทุกบรรทัดในบล็อก",
  },
  {
    id: "hw-py-functions",
    lessonId: "py-functions",
    title: "ระบบเช็คเกรด",
    description: "แพ็กฟังก์ชันพร้อมคืนหลายค่าแบบ Python",
    tasks: [
      "เขียน get_grade(score) คืนเกรด A/B/C/D/F (80/70/60/50 เป็นเส้นแบ่ง)",
      "เขียน analyze_scores(scores) คืน 3 ค่า: ค่าเฉลี่ย, ค่ามากสุด, ค่าน้อยสุด",
      "unpack ผลลัพธ์แบบ avg, mx, mn = analyze_scores([...])",
      'ทดสอบ: analyze_scores([85, 72, 90, 68]) ต้องได้เฉลี่ย 78.75',
    ],
    language: "python",
    starterCode:
      'def get_grade(score):\n    # ...\n    pass\n\ndef analyze_scores(scores):\n    # คืน 3 ค่า: ค่าเฉลี่ย, มากสุด, น้อยสุด\n    pass\n\nprint(get_grade(85))\navg, mx, mn = analyze_scores([85, 72, 90, 68])\nprint(avg, mx, mn)\n',
    hint: "ใช้ฟังก์ชันสำเร็จรูปได้: sum(), max(), min(), len()",
  },
  {
    id: "hw-py-collections",
    lessonId: "py-collections",
    title: "รายงานผลนักเรียน",
    description: "dict + list comprehension งานจริงที่เจอบ่อย",
    tasks: [
      "มี students = [{'name': 'อร', 'score': 85}, ...] อย่างน้อย 4 คน",
      "ใช้ comprehension สร้าง list ชื่อคนที่ผ่าน (score >= 70)",
      "หาค่าเฉลี่ยของทั้งห้อง",
      "สร้าง dict ใหม่ { ชื่อ: 'ผ่าน'/'ไม่ผ่าน' } ของทุกคน",
    ],
    language: "python",
    starterCode:
      "students = [\n    {'name': 'อร', 'score': 85},\n    # เพิ่มอีก 3 คน\n]\n\npassed = [ ... ]\navg = ...\nstatus = { ... }\n",
    hint: "dict comprehension: {s['name']: 'ผ่าน' if s['score'] >= 70 else 'ไม่ผ่าน' for s in students}",
  },
  {
    id: "hw-py-final",
    lessonId: "py-final-project",
    title: "ส่งลิงก์โปรเจกต์ Fullstack ของคุณ",
    description: "งานส่งประจำหลักสูตรสาย Python — ลิงก์ GitHub ของแอปที่คุณสร้างเอง",
    tasks: [
      "อัปโค้ด FastAPI (main.py, requirements.txt) + static/ ขึ้น GitHub",
      "อย่าลืมเว้น venv/ และไฟล์ .db ด้วย .gitignore",
      "เขียน README สั้น ๆ: แอปทำอะไร รันยังไง (uvicorn main:app --reload)",
      "วางลิงก์ repo ลงการบ้าน (ถ้า deploy แล้ว แปะลิงก์เว็บด้วย)",
    ],
    language: "text",
    starterCode: "GitHub repo: https://github.com/...\n\n(DEPLOYED: https://... — ถ้ามี)\n\nอธิบายสั้น ๆ ว่าแอปทำอะไรได้บ้าง:\n",
    hint: "ยังไม่เสร็จก็ส่งได้ — บอกสถานะว่าทำถึงไหน เดี๋ยวช่วยดูให้",
  },
];

export function getHomeworkForLesson(lessonId: string): Homework | undefined {
  return HOMEWORKS.find((h) => h.lessonId === lessonId);
}

export function hasHomework(lessonId: string): boolean {
  return HOMEWORKS.some((h) => h.lessonId === lessonId);
}
