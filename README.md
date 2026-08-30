# FullstackKit 🚀

แพลตฟอร์มเรียนรู้ Fullstack Developer ภาษาไทย สำหรับมือใหม่ที่ไม่มีพื้นฐานเลย
ออกแบบให้เพื่อนหรือคนรอบตัวได้เรียนทีละขั้น พร้อมเลือกสายเรียน ติดตามความคืบหน้า และทำแบบทดสอบทุกบท

## ✨ ฟีเจอร์

- 🎓 **เนื้อหาครบ 39 บท** — ตั้งแต่พื้นฐานจนถึง Fullstack + Deploy ขึ้นเน็ต
- 🛤️ **3 สายเรียน** — พื้นฐาน (ทั่วไป), JavaScript Fullstack, Python Fullstack
- 📊 **ติดตามความคืบหน้า** — บันทึกใน browser (localStorage) ไม่ต้องมีบัญชี
- 🧠 **แบบทดสอบ (Quiz)** — ทุกบท พร้อมเฉลยและคำอธิบาย
- 📊 **ไดอะแกรม** — ภาพประกอบด้วย Mermaid ช่วยให้เข้าใจง่าย
- 📖 **อภิธานศัพท์** — หน้ารวมคำศัพท์พร้อมช่องค้นหา ไว้ดูตอนงง
- 📱 **Responsive** — ใช้ได้ทั้งคอมและมือถือ
- ⚡ **Static Site** — build ครั้งเดียว deploy ง่าย โหลดเร็ว
- 🔒 **ล็อกด้วยรหัสผ่าน** — กันคนทั่วไปเข้า (ปลดล็อกครั้งเดียว จำในเบราว์เซอร์)

## 🔒 รหัสผ่านเข้าเว็บ

เว็บมีประตูรหัสผ่านฝั่ง client เพื่อกันคนทั่วไป (ค่าเริ่มต้น: **`fullstack2026`**)
ผู้เรียนกรอกครั้งเดียวแล้วจำไว้ในเบราว์เซอร์ ไม่ต้องกรอกซ้ำ

**เปลี่ยนรหัสผ่าน:** แก้ที่ `src/lib/auth.ts` หรือตั้งตอน build ผ่าน env
```bash
NEXT_PUBLIC_SITE_PASSWORD="รหัสใหม่" npm run build
# หรือใน Docker:
docker compose build --build-arg NEXT_PUBLIC_SITE_PASSWORD="รหัสใหม่"
```

> ⚠️ เป็น "ม่านบาง ๆ" ไม่ใช่ความปลอดภัยจริงจัง (เพราะเป็น static site ดู source เจารหัสได้)
> เหมาะกันคนทั่วไปเข้ามาดู ไม่ได้กันแฮกเกอร์

## 📊 ติดตามความคืบหน้าของผู้เรียน (ซิงค์เข้า Google Sheet)

ปกติ progress เก็บในเบราว์เซอร์ของผู้เรียนเท่านั้น (เจ้าของเว็บมองไม่เห็น)
ถ้าอยาก **ดูว่าผู้เรียนทำไปถึงไหน** ให้เปิดระบบซิงค์เข้า Google Sheet — เมื่อผู้เรียนทำบทเสร็จ/ทำ quiz
ข้อมูลจะถูกส่งเข้า Sheet ของคุณอัตโนมัติ คุณเปิด Sheet ดูได้ทุกเมื่อ

**ติดตั้ง (ทำครั้งเดียว):**
1. สร้าง Google Sheet ใหม่ → เมนู **Extensions → Apps Script**
2. ลบโค้ดเดิม วางโค้ดจาก `scripts/google-sheet-sync.gs` ทั้งหมด → บันทึก
3. **Deploy → New deployment → Web app**
   - Execute as: **Me** · Who has access: **Anyone** ← สำคัญ
4. คัดลอก Web app URL (`https://script.google.com/macros/s/.../exec`)
5. ตั้งค่าตอน build:
   ```bash
   NEXT_PUBLIC_SHEET_ENDPOINT="<URL>" npm run build
   # Docker:
   docker compose build --build-arg NEXT_PUBLIC_SHEET_ENDPOINT="<URL>"
   ```

เสร็จแล้ว Sheet จะมีชีต "Learners" แสดง: ชื่อ · % รวม · บทที่เสร็จ · คะแนน quiz · แยกตามสาย
ผู้เรียนตั้งชื่อตัวเองได้ที่หน้า "ความคืบหน้า"

> หากเว้นว่าง = ปิดระบบซิงค์ (ใช้งานแบบปกติ)

## 📝 การบ้าน (Homework)

บทเรียนสำคัญจะมี **การบ้านฝังท้ายบท** (มี 📝 กำกับในหน้าหลักสูตร) — รวม 15 ชิ้น ทั้งแบบฝึกหัดเขียนโค้ด และส่งลิงก์โปรเจกต์

**ผู้เรียน:**
- เขียนคำตอบในกล่อง (ร่างเซฟอัตโนมัติในเครื่อง) → กด "ส่งการบ้าน"
- ส่งแล้วกด "ดูคอมเมนต์จากเจ้าของเว็บ" เพื่อเห็นผลตรวจ

**เจ้าของเว็บ (ตรวจการบ้าน):**
1. เปิด Google Sheet → แท็บ **"Homework"** — จะเห็น: ชื่อ, การบ้าน, โค้ด, เวลาส่ง
2. เปลี่ยนคอลัมน์ **"สถานะ"** เป็น `ผ่าน` หรือ `ต้องแก้`
3. พิมพ์คำแนะนำในคอลัมน์ **"คอมเมนต์"**
4. ผู้เรียนกดดูคอมเมนต์ในเว็บ → เห็นข้อความนี้ และถ้าส่งใหม่สถานะจะกลับเป็น "ส่งใหม่ (รอตรวจ)" อัตโนมัติ

> ⚠️ การบ้านใช้ระบบเดียวกับ sync — ถ้าเพิ่งอัปเดต `scripts/google-sheet-sync.gs`
> อย่าลืม **Deploy → New version** ใน Apps Script ก่อน ไม่งั้นส่งไม่ถึง Sheet

**เพิ่ม/แก้โจทย์:** แก้ที่ `src/lib/homework.ts` (ผูกกับ lessonId ของบทเรียน)

## 🧱 เทคโนโลยี

- [Next.js 14](https://nextjs.org) (App Router, Static Export)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [react-markdown](https://github.com/remarkjs/react-markdown) + [highlight.js](https://highlightjs.org) สำหรับเนื้อหา

## 🚀 เริ่มต้นใช้งาน

ต้องมี **Node.js 18+** (แนะนำ LTS)

```bash
# ติดตั้ง dependencies
npm install

# รันโหมดพัฒนา (http://localhost:3000)
npm run dev

# build เป็น static site (ออกมาในโฟลเดอร์ out/)
npm run build
```

## 📦 Deploy

เนื่องจากเป็น **Static Export** ทุกอย่างถูกสร้างเป็นไฟล์ HTML ในโฟลเดอร์ `out/`
จึง deploy ได้กับบริการ static hosting ใดก็ได้:

### Vercel (แนะนำ — ง่ายที่สุด)
1. Push โค้ดขึ้น GitHub
2. ไป [vercel.com](https://vercel.com) → New Project → เลือก repo นี้
3. Vercel จะ detect Next.js ให้อัตโนมัติ → กด Deploy

### Netlify
1. Push ขึ้น GitHub
2. ไป [netlify.com](https://netlify.com) → Add new site → Import
3. Build command: `npm run build` · Publish directory: `out`

### GitHub Pages / โฮสติ้งไฟล์ธรรมดา
1. รัน `npm run build`
2. อัปโหลดทุกอย่างในโฟลเดอร์ `out/` ขึ้นโฮสต์

### 🐳 Docker (Deploy บน Server ตัวเอง)

ใช้ Docker build เป็น nginx สำหรับ static site แล้วรันบน server ได้เลย

**วิธีรันด้วย docker compose (แนะนำ):**
```bash
docker compose up -d --build
# เปิดที่ http://<IP-server>:8080
```

**หรือใช้ docker ตรง ๆ:**
```bash
docker build -t fullstackkit .
docker run -d -p 8080:80 --name fullstackkit --restart unless-stopped fullstackkit
```

- เปลี่ยนพอร์ต: แก้ที่ `"8080:80"` ใน `docker-compose.yml` หรือ `-p` (ฝั่งซ้าย = พอร์ตโฮสต์)
- อัปเดตเว็บ: `docker compose up -d --build` อีกครั้ง
- หยุด: `docker compose down`

> ใช้ reverse proxy (เช่น Nginx Proxy Manager, Caddy, Traefik) ด้านหน้าเพื่อใส่ HTTPS และโดเมนได้

## 📁 โครงสร้างโปรเจกต์

```
src/
├── app/                        ← หน้าเว็บ (App Router)
│   ├── page.tsx                ← หน้าแรก
│   ├── tracks/
│   │   ├── page.tsx            ← หน้ารวมสายเรียน
│   │   └── [trackId]/
│   │       ├── page.tsx        ← หน้าหลักสูตรของแต่ละสาย
│   │       └── [lessonId]/
│   │           └── page.tsx    ← หน้าอ่านบทเรียน
│   └── progress/
│       └── page.tsx            ← หน้าความคืบหน้า
├── components/                 ← คอมโพเนนต์ที่ใช้ซ้ำ
│   ├── Navbar.tsx, Footer.tsx
│   ├── CurriculumView.tsx
│   ├── Markdown.tsx
│   ├── Quiz.tsx
│   ├── CompleteButton.tsx
│   └── ProgressBar.tsx
├── content/                    ← เนื้อหาบทเรียน (Markdown)
│   ├── foundation/   (11 บท)
│   ├── javascript/   (17 บท)
│   └── python/       (11 บท)
└── lib/
    ├── types.ts                ← ประเภทข้อมูล
    ├── curriculum.ts           ← โครงหลักสูตรทั้งหมด
    ├── content.ts              ← ตัวโหลด Markdown
    └── progress.tsx            ← ระบบติดตามความคืบหน้า
```

## ✏️ วิธีเพิ่ม/แก้บทเรียน

ทำได้ 2 ขั้น:

### 1) เขียนไฟล์ Markdown
สร้างไฟล์ใน `src/content/<trackId>/<lessonId>.md` รูปแบบ:

```markdown
---
title: "ชื่อบทเรียน"
description: "คำโปรยสั้น ๆ"
duration: 10
quiz:
  - question: "คำถาม?"
    options:
      - "ตัวเลือก 1"
      - "ตัวเลือก 2"
      - "ตัวเลือก 3"
      - "ตัวเลือก 4"
    answer: 0          # index ของคำตอบที่ถูก (เริ่มที่ 0)
    explanation: "คำอธิบายเมื่อเฉลย"
---

เนื้อหาเป็น **Markdown** ทั่วไป ใส่โค้ดได้:

` ` `js
console.log("hi");
` ` `
```

### 2) ลงทะเบียนในหลักสูตร
เปิด `src/lib/curriculum.ts` แล้วเพิ่ม `{ id: "lessonId" }` ในโมดูลที่ต้องการ
เสร็จแล้วบันทึก — build ครั้งถัดไปจะสร้างหน้าให้อัตโนมัติ

> 💡 หากต้องการบทเรียน "ไม่มี quiz" ใส่ `noQuiz: true` ใน frontmatter

### 🖼️ การใส่รูปประกอบ

**ไดอะแกรม (แนะนำ):** เขียนด้วย Mermaid ใน code block ภาษา `mermaid` — จะ render เป็นรูป SVG อัตโนมัติ
````
```mermaid
flowchart LR
    A[ผู้ใช้] --> B[เซิร์ฟเวอร์]
```
````
(ดูตัวอย่ามได้ในบท `foundation/tools-map`, `foundation/internet-and-web` ฯลฯ)

**รูปภาพ (เช่น ภาพหน้าจอ):** วางไฟล์ใน `public/images/` แล้วเรียกใน markdown
```markdown
![คำอธิบาย](/images/ชื่อรูป.png)
```
(ดูคู่มือเพิ่มใน `public/images/README.md`)

## 🎯 หลักสูตรทั้งหมด

| สาย | จำนวน | เนื้อหา |
|---|---|---|
| **🌱 พื้นฐาน** | 11 บท | โปรแกรมมิ่งคืออะไร, คอมพิวเตอร์, วิธีคิด, แผนที่เครื่องมือ, Flowchart, Git, ติดอยู่ทำยังไง |
| **🟨 JavaScript** | 17 บท | JS → HTML/CSS → DOM → Node/Express → Database → React → โปรเจกต์ → Deploy |
| **🐍 Python** | 11 บท | Python → FastAPI → Database → HTML/CSS → โปรเจกต์ → Deploy |

---

สร้างด้วย ❤️ เพื่อให้ทุกคนเริ่มต้นเป็น Fullstack Developer ได้
