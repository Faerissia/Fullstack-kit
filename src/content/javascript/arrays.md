---
title: "Array (อาร์เรย์)"
description: "เก็บข้อมูลหลายค่าเป็นชุดในตัวแปรเดียว"
duration: 11
quiz:
  - question: "ลำดับของ array เริ่มนับที่ index ใด?"
    options: ["0", "1", "-1", "ไม่มี index"]
    answer: 0
    explanation: "array ใน JavaScript เริ่มนับ index ที่ 0 เสมอ"
  - question: "คำสั่งใดใช้เพิ่มค่าต่อท้าย array?"
    options: ["add()", "push()", "append()", "insert()"]
    answer: 1
    explanation: "push() เพิ่มค่าต่อท้าย array ใน JavaScript"
  - question: "ผลลัพธ์ของ `[1,2,3].length` คือ?"
    options: ["2", "3", "4", "0"]
    answer: 1
    explanation: "length บอกจำนวนสมาชิก ซึ่งมี 3 ตัว"
---

## Array คือ "ตู้ลำโพงหลายช่อง"

ถ้าตัวแปรธรรมดาเปรียบเหมือนกล่องเก็บของ 1 ชิ้น
**Array (อาร์เรย์)** คือกล่องที่เก็บของได้ **หลายชิ้นเป็นชุด**

```js
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"];
```

ตัวอย่างการใช้งาน:
- รายการสินค้าในตะกร้า
- คะแนนสอบหลายวิชา
- รายชื่อผู้ใช้

## สร้าง Array

```js
let numbers = [10, 20, 30];
let names = ["อร", "บอย", "เชียร์"];
let mixed = [1, "hello", true, 3.14];   // ผสมชนิดได้ (แต่ไม่แนะนำ)
let empty = [];                          // ว่าง
```

## อ่านค่าด้วย index

**index** คือตำแหน่ง เริ่มนับที่ **0**:

```js
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"];
//              [0]        [1]     [2]

console.log(fruits[0]);   // แอปเปิ้ล
console.log(fruits[1]);   // กล้วย
console.log(fruits[2]);   // ส้ม
```

> ⚠️ index เริ่มที่ 0 (ไม่ใช่ 1) นี่คือเหตุผลว่าตัวสุดท้ายคือ `length - 1`

## จำนวนสมาชิก: length

```js
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"];
console.log(fruits.length);   // 3
console.log(fruits[fruits.length - 1]);   // ส้ม (ตัวสุดท้าย)
```

## เปลี่ยนค่า

```js
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"];
fruits[1] = "มะม่วง";
console.log(fruits);   // ["แอปเปิ้ล", "มะม่วง", "ส้ม"]
```

## เพิ่ม/ลบสมาชิก

```js
let fruits = ["แอปเปิ้ล", "กล้วย"];

fruits.push("ส้ม");          // เพิ่มท้าย → ["แอปเปิ้ล","กล้วย","ส้ม"]
fruits.unshift("ทุเรียน");    // เพิ่มหน้า → ["ทุเรียน","แอปเปิ้ล","กล้วย","ส้ม"]

let last = fruits.pop();     // เอาออกท้าย → ได้ "ส้ม"
let first = fruits.shift();  // เอาออกหน้า → ได้ "ทุเรียน"
```

## วนลูปใน Array (ใช้บ่อยมาก!)

```js
let scores = [80, 65, 90, 55];

// วิธีที่ 1: for...of
for (let score of scores) {
  console.log(score);
}

// วิธีที่ 2: forEach
scores.forEach((score) => {
  console.log(score);
});
```

## เมธอด Array ที่ใช้บ่อย (ของยุคใหม่)

### map — แปลงทุกตัว เป็น array ใหม่
```js
let numbers = [1, 2, 3];
let doubled = numbers.map(n => n * 2);
console.log(doubled);   // [2, 4, 6]
```

### filter — คัดเฉพาะที่ผ่านเงื่อนไข
```js
let numbers = [1, 2, 3, 4, 5, 6];
let evens = numbers.filter(n => n % 2 === 0);
console.log(evens);   // [2, 4, 6]
```

### find — หาตัวแรกที่ตรง
```js
let users = ["อร", "บอย", "เชียร์"];
let found = users.find(u => u === "บอย");
console.log(found);   // บอย
```

### includes — เช็คว่ามีค่านี้ไหม
```js
let fruits = ["แอปเปิ้ล", "กล้วย"];
console.log(fruits.includes("กล้วย"));    // true
console.log(fruits.includes("มะม่วง"));   // false
```

### join — รวมเป็นข้อความ
```js
let words = ["Hello", "World"];
console.log(words.join(" "));   // "Hello World"
```

## ลองทำจริง: คำนวณค่าเฉลี่ย

```js
let scores = [80, 90, 75, 95];

let total = 0;
for (let score of scores) {
  total += score;
}
let average = total / scores.length;

console.log(`ค่าเฉลี่ย: ${average}`);   // 85
```

## ลองทำจริง: ใช้ map + filter

```js
let prices = [100, 250, 80, 500, 30];

// ราคาที่มากกว่า 100 แล้วลด 10%
let discounted = prices
  .filter(price => price > 100)
  .map(price => price * 0.9);

console.log(discounted);   // [225, 450]
```

## สรุป

| การกระทำ | เมธอด |
|---|---|
| เพิ่มท้าย | `push()` |
| เพิ่มหน้า | `unshift()` |
| ลบท้าย | `pop()` |
| ลบหน้า | `shift()` |
| แปลงทุกตัว | `map()` |
| คัดเลือก | `filter()` |
| หาตัวแรก | `find()` |
| เช็คมีไหม | `includes()` |

บทหน้า: มาเรียน **Object** — วิธีเก็บข้อมูลแบบมี "คุณสมบัติ" 🧱
