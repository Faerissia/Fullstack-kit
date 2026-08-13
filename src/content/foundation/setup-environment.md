---
title: "ติดตั้งเครื่องมือ (Editor & Terminal)"
description: "เตรียมเครื่องมือที่จำเป็นในการเขียนโค้ดจริง"
duration: 12
quiz:
  - question: "Code Editor ที่นิยมที่สุดและแนะนำสำหรับมือใหม่คือ?"
    options: ["Microsoft Word", "Visual Studio Code (VS Code)", "Photoshop", "Excel"]
    answer: 1
    explanation: "VS Code ฟรี ทันสมัย มี extension เยอะ เหมาะกับมือใหม่มาก"
  - question: "Terminal (Command Line) คืออะไร?"
    options:
      - "หน้าจอกราฟิกสำหรับเล่นเกม"
      - "โปรแกรมที่ให้เราพิมพ์คำสั่งเป็นข้อความเพื่อคุมคอมพิวเตอร์"
      - "อุปกรณ์เสียง"
      - "บัญชีธนาคาร"
    answer: 1
    explanation: "Terminal ให้เราสั่งงานคอมพิวเตอร์ผ่านข้อความแทนการคลิกเมาส์"
  - question: "คำสั่งใน terminal ที่ใช้ ‘เปลี่ยนโฟลเดอร์’ คือ?"
    options: ["ls", "cd", "mkdir", "rm"]
    answer: 1
    explanation: "cd (change directory) ใช้สลับไปยังโฟลเดอร์อื่น"
---

## สิ่งที่ต้องมี

ก่อนเขียนโค้ดได้จริง ต้องติดตั้ง 3 อย่างนี้ให้ครบ:

1. **Code Editor** — โปรแกรมสำหรับเขียนโค้ด
2. **Terminal** — โปรแกรมสำหรับพิมพ์คำสั่ง
3. **Node.js** (สาย JS) หรือ **Python** (สาย Python) — ตัวแปลภาษา

## 1. ติดตั้ง VS Code (Code Editor)

**Visual Studio Code** หรือ **VS Code** คือ editor ยอดนิยม ฟรี ใช้งานง่าย

- ดาวน์โหลดได้ที่: https://code.visualstudio.com
- เลือกเวอร์ชันตามระบบปฏิบัติการ (Windows / macOS / Linux)
- ติดตั้งตามปกติ กด Next ไปเรื่อย ๆ ได้เลย

> 💡 หลังติดตั้ง แนะนำให้เปิดตัวเลือก "Add 'Open with Code'" ตอนติดตั้งบน Windows
> จะได้คลิกขวาโฟลเดอร์แล้วเปิดด้วย VS Code ได้เลย

### Extension แนะนำ (ติดตั้งภายใน VS Code)

- **Live Server** — ดูผล HTML แบบเรียลไทม์ (สาย JS)
- **Python** — สนับสนุนภาษา Python (สาย Python)
- **Prettier** — จัดรูปแบบโค้ดให้สวยอัตโนมัติ

## 2. รู้จัก Terminal

**Terminal** (เรียกอีกชื่อว่า Command Prompt / PowerShell บน Windows)
คือหน้าต่างที่ให้เราพิมพ์ **คำสั่งเป็นข้อความ** เพื่อควบคุมคอมพิวเตอร์
แทนการคลิกเมาส์

### เปิด Terminal

- **Windows**: กดปุ่ม Windows พิมพ์ `cmd` หรือ `PowerShell` แล้วเปิด
  - (หรือเปิด VS Code แล้วกด `Ctrl + \``)
- **macOS**: เปิดแอป **Terminal** จากโฟลเดอร์ Utilities
  - หรือแนะนำ **iTerm2**
- **VS Code**: เปิดได้จากเมนู `Terminal → New Terminal` (ง่ายสุด!)

### คำสั่ง terminal พื้นฐาน (ใช้บ่อยมาก)

| คำสั่ง | ความหมาย |
|---|---|
| `pwd` | แสดงโฟลเดอร์ปัจจุบัน (macOS/Linux) |
| `ls` | แสดงไฟล์/โฟลเดอร์ในตำแหน่งนี้ |
| `cd ชื่อโฟลเดอร์` | เข้าไปในโฟลเดอร์ |
| `cd ..` | ออกไปโฟลเดอร์ข้างบน |
| `mkdir ชื่อ` | สร้างโฟลเดอร์ใหม่ |
| `clear` | ล้างหน้าจอ |

> บน Windows คำสั่ง `ls` อาจเป็น `dir` และ `pwd` เป็น `cd` (ไม่มี argument)
> แต่ PowerShell รองรับ `ls` ได้ แนะนำให้ใช้ PowerShell เลย

### ลองทำ

1. เปิด terminal
2. พิมพ์ `cd Desktop` (เข้าไปหน้า Desktop)
3. พิมพ์ `mkdir my-first-code` (สร้างโฟลเดอร์ใหม่)
4. พิมพ์ `cd my-first-code` (เข้าไปข้างใน)
5. พิมพ์ `code .` (เปิดโฟลเดอร์นี้ใน VS Code)

ถ้าคำสั่ง `code .` ไม่ได้ ให้เปิด VS Code แล้วเลือก `File → Open Folder` แทน

## 3. ติดตั้งตัวแปลภาษา

เลือกตามสายที่คุณสนใจ (ยังไม่ตัดสินใจก็ได้ ลงได้ทั้งสองอย่าง):

### สาย JavaScript → ติดตั้ง Node.js

- ดาวน์โหลดได้ที่: https://nodejs.org
- เลือก **LTS** (เวอร์ชันเสถียร)
- ติดตั้งแบบค่าเริ่มต้น
- ตรวจสอบใน terminal: `node -v` ควรแสดงเลขเวอร์ชัน (เช่น `v20.x.x`)

### สาย Python → ติดตั้ง Python

- ดาวน์โหลดได้ที่: https://www.python.org/downloads/
- เลือกเวอร์ชันล่าสุด
- **สำคัญมาก (Windows)**: ติ๊ก **"Add Python to PATH"** ก่อนกด Install!
- ตรวจสอบใน terminal: `python --version` (หรือ `python3 --version`)

## 4. ทดสอบว่าพร้อมแล้ว

สร้างไฟล์แรกของคุณ:

- ในโฟลเดอร์ที่สร้างไว้ สร้างไฟล์ชื่อ `hello.js` (สาย JS) หรือ `hello.py` (สาย Python)

**สาย JS** — ในไฟล์ `hello.js`:
```js
console.log("สวัสดีโลก! นี่คือโปรแกรมแรกของฉัน");
```

รันใน terminal:
```
node hello.js
```

**สาย Python** — ในไฟล์ `hello.py`:
```python
print("สวัสดีโลก! นี่คือโปรแกรมแรกของฉัน")
```

รันใน terminal:
```
python hello.py
```

ถ้าเห็นข้อความ **"สวัสดีโลก!..."** ปรากฏบนจอ แสดงว่าเครื่องมือครบและพร้อมแล้ว! 🎉

## สรุป Checklist

- [ ] ติดตั้ง VS Code
- [ ] รู้จักคำสั่ง terminal พื้นฐาน (`cd`, `ls`, `mkdir`)
- [ ] ติดตั้ง Node.js **หรือ** Python (หรือทั้งสองอย่าง)
- [ ] รันโปรแกรมแรกได้สำเร็จ

บทหน้าเราจะรู้จักว่า **อินเทอร์เน็ตและเว็บไซต์ทำงานยังไง** ซึ่งสำคัญมากสำหรับ Fullstack 🌐
