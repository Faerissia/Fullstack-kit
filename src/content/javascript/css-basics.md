---
title: "CSS พื้นฐาน"
description: "แต่งสี ขนาด และการจัดวางให้หน้าเว็บสวยงาม"
duration: 12
quiz:
  - question: "CSS ย่อมาจากอะไร?"
    options:
      - "Computer Style Sheets"
      - "Cascading Style Sheets"
      - "Creative Styling System"
      - "Colorful Style Sheets"
    answer: 1
    explanation: "CSS = Cascading Style Sheets ใช้ตกแต่งหน้าเว็บ"
  - question: "รูปแบบการเขียน CSS ที่ถูกต้องคือ?"
    options:
      - "selector { property: value; }"
      - "property = value;"
      - "<selector> property: value"
      - "selector(property, value)"
    answer: 0
    explanation: "CSS เขียนเป็น selector { property: value; }"
  - question: "เลือก element ที่มี class=‘card’ ด้วย CSS ใด?"
    options: ["card", ".card", "#card", "*card"]
    answer: 1
    explanation: "ใช้จุด (.) นำหน้าชื่อ class เช่น .card"
---

## CSS คือ "เสื้อผ้า" ของเว็บ

ถ้า HTML เป็นกระดูก **CSS** (Cascading Style Sheets) คือเสื้อผ้า ผิว หน้าตา
มันเปลี่ยน **สี ขนาด ตำแหน่ง ระยะห่าง** ของทุกอย่างบนหน้าเว็บ

## โครงสร้าง CSS

```css
selector {
  property: value;
}
```

- **selector** = เลือกว่าจะตกแต่ง **อะไร**
- **property** = คุณสมบัติที่จะแก้
- **value** = ค่าใหม่

```css
h1 {
  color: blue;
  font-size: 40px;
}
```

## วิธีเพิ่ม CSS 3 แบบ

### 1. Inline (ในแท็ก) — ไม่แนะนำให้ใช้เยอะ
```html
<p style="color: red;">ข้อความแดง</p>
```

### 2. Internal (ใน `<style>`)
```html
<head>
  <style>
    p { color: red; }
  </style>
</head>
```

### 3. External (ไฟล์ .css) — แนะนำ!
```html
<link rel="stylesheet" href="style.css" />
```
แยกไฟล์ CSS ออกมา สะอาดและใช้ซ้ำได้

## Selector ที่ใช้บ่อย

| Selector | เลือกอะไร | ตัวอย่าง |
|---|---|---|
| ชื่อแท็ก | แท็กทั้งหมด | `p`, `h1` |
| `.class` | element ที่มี class นั้น | `.card` |
| `#id` | element ที่มี id นั้น (unique) | `#header` |

```html
<p class="highlight">ข้อความ</p>
<div id="main">...</div>
```
```css
.highlight { background: yellow; }
#main { padding: 20px; }
```

## คุณสมบัติ (Properties) ที่ใช้บ่อย

### สีและข้อความ
```css
p {
  color: #333;            /* สีตัวอักษร */
  background-color: #fff; /* สีพื้นหลัง */
  font-size: 16px;        /* ขนาด */
  font-weight: bold;      /* ตัวหนา */
  text-align: center;     /* จัดกึ่งกลาง */
}
```

### ระยะห่าง: Margin & Padding
```css
.box {
  margin: 20px;     /* ระยะด้านนอก (ห่างจากขอบเขตอื่น) */
  padding: 15px;    /* ระยะด้านใน (ระหว่างเนื้อหากับขอบ) */
  border: 1px solid #ccc;  /* เส้นขอบ */
  border-radius: 8px;      /* มุมมน */
}
```

> 💡 จำง่าย ๆ: **padding** = พื้นที่ว่าง **ใน** กล่อง / **margin** = พื้นที่ว่าง **นอก** กล่อง

### ขนาด
```css
.card {
  width: 300px;
  height: 200px;
}
```

## จัดวางด้วย Flexbox (ใช้บ่อยที่สุด!)

**Flexbox** เป็นวิธีจัดวางที่ทันสมัยและใช้ง่าย:

```css
.container {
  display: flex;
  justify-content: center;   /* แนวนอน: กึ่งกลาง */
  align-items: center;       /* แนวตั้ง: กึ่งกลาง */
  gap: 16px;                 /* ระยะห่างระหว่างลูก */
}
```

```html
<div class="container">
  <div>กล่อง 1</div>
  <div>กล่อง 2</div>
  <div>กล่อง 3</div>
</div>
```

ค่า `justify-content` ที่ใช้บ่อย:
- `flex-start` (ชิดซ้าย), `center` (กึ่งกลาง), `flex-end` (ชิดขวา)
- `space-between` (กางเท่ากัน), `space-around`

## ลองทำจริง: การ์ดสวย ๆ

```html
<div class="card">
  <h2>กาแฟลาเต้</h2>
  <p class="price">80 บาท</p>
  <button>สั่งซื้อ</button>
</div>
```

```css
body {
  font-family: sans-serif;
  background: #f5f5f5;
  display: flex;
  justify-content: center;
  padding-top: 50px;
}

.card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  width: 250px;
  text-align: center;
}

.price {
  color: #16a34a;
  font-size: 24px;
  font-weight: bold;
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background: #1d4ed8;
}
```

## Hover (เมื่อเอาเมาส์ไปวาง)

```css
button:hover {
  background: darkblue;
}
```

## สีใน CSS

```css
color: red;            /* ชื่อสี */
color: #ff0000;        /* hex (แดง) */
color: rgb(255, 0, 0); /* rgb */
background: rgba(0,0,0,0.5); /* พร้อมความโปร่งใส */
```

> 💡 แนะนำเว็บดูสี: https://coolors.co

## สรุป

| แนวคิด | สรุป |
|---|---|
| `selector { property: value }` | โครงสร้าง CSS |
| `.class` / `#id` | เลือก element |
| `padding` / `margin` | ระยะใน / ระยะนอก |
| Flexbox | จัดวางแนวนอน/ตั้งแบบยืดหยุ่น |
| `:hover` | เอฟเฟกต์เมื่อเอาเมาส์วาง |

บทหน้า: ทำให้หน้าเว็บ **โต้ตอบ** ได้ด้วย **DOM & Events** ⚡
