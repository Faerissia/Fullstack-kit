---
title: "ตัวแปรและประเภทข้อมูล"
description: "เก็บค่าและรู้จักชนิดข้อมูลพื้นฐานใน Python"
duration: 10
quiz:
  - question: "ใน Python ต้องใช้คำสั่งใดประกาศตัวแปร?"
    options:
      - "let หรือ const"
      - "var"
      - "ไม่ต้องมีคำสั่ง แค่กำหนดค่า เช่น name = 'อร'"
      - "dim"
    answer: 2
    explanation: "Python ไม่ต้องใช้คำสั่งประกาศตัวแปร กำหนดค่าได้เลย"
  - question: "ตัวเลขที่มีทศนิยมใน Python เป็นชนิดใด?"
    options: ["int", "float", "string", "double"]
    answer: 1
    explanation: "ตัวเลขทศนิยมใน Python เป็นชนิด float"
  - question: "ฟังก์ชันใดใช้ตรวจสอบชนิดของข้อมูลใน Python?"
    options: ["typeof()", "type()", "kind()", "datatype()"]
    answer: 1
    explanation: "ใช้ type() เพื่อดูชนิดข้อมูล เช่น type(5) ได้ <class 'int'>"
---

## ตัวแปรใน Python — ง่ายกว่าที่คิด

ใน JS ต้องใช้ `let` หรือ `const`
แต่ **Python ไม่ต้องใช้คำสั่งประกาศ** — กำหนดค่าได้เลย:

```python
name = "สมชาย"
age = 25
print(name)
print(age)
```

- `name` = ชื่อตัวแปร
- `=` = กำหนดค่า
- `"สมชาย"` = ค่า

> 💡 ไม่ต้องบอกชนิดข้อมูลล่วงหน้า — Python เดาเองได้ (เรียกว่า dynamic typing)

## เปลี่ยนค่าได้ตลอด

```python
score = 10
print(score)    # 10

score = 20
print(score)    # 20

score = "ดี"     # เปลี่ยนจากตัวเลขเป็นข้อความก็ได้
print(score)    # ดี
```

## ชนิดข้อมูลพื้นฐาน

### 1. int — จำนวนเต็ม
```python
age = 25
count = -10
```

### 2. float — ทศนิยม
```python
price = 99.50
pi = 3.14
```

### 3. str — ข้อความ (string)
```python
name = "สมชาย"
greeting = 'Hi'          # ใช้ ' ก็ได้
msg = f"ชื่อ {name}"     # f-string (เหมือน template literal ใน JS)
```

> 💡 **f-string** เป็นวิธีแทรกค่าในข้อความที่สะอาดที่สุด: `f"...{ตัวแปร}..."`

### 4. bool — จริง/เท็จ
```python
is_logged_in = True
has_error = False
```

> ⚠️ Python ใช้ **`True` / `False`** ตัวใหญ่นำหน้า (ไม่ใช่ `true`/`false` แบบ JS!)

## ตรวจสอบชนิด: type()

```python
print(type(25))         # <class 'int'>
print(type(3.14))       # <class 'float'>
print(type("hello"))    # <class 'str'>
print(type(True))       # <class 'bool'>
```

## แปลงชนิดข้อมูล

```python
# string → int
age_text = "25"
age = int(age_text)
print(age + 5)          # 30

# int → string
num = 100
text = str(num)

# string → float
price = float("99.5")
```

> ⚠️ ถ้ารับค่าจาก `input()` (ผู้ใช้พิมพ์) จะได้เป็น string เสมอ ต้องแปลงก่อนคำนวณ

## รับข้อมูลจากผู้ใช้: input()

```python
name = input("ชื่ออะไร? ")
print("สวัสดี " + name)

age_text = input("อายุเท่าไหร่? ")
age = int(age_text)
print(f"ปีหน้าคุณจะอายุ {age + 1}")
```

## ตั้งชื่อตัวแปร

Python นิยมรูปแบบ **snake_case** (ตัวเล็ก คั่นด้วย underscore):

```python
# ✅ ดี (Python style)
user_age = 25
total_price = 1500
is_logged_in = True

# ❌ ไม่ตามธรรมเนียม Python
userAge = 25
```

**กฎ**:
- ใช้ได้: ตัวอักษร, ตัวเลข, `_`
- ตัวแรกห้ามเป็นตัวเลข
- ตัวพิมพ์เล็ก/ใหญ่ **ต่างกัน** (`Age` กับ `age` คนละตัว)

## การตั้งค่าหลายตัวพร้อมกัน (Python เพ้อเลอะ)

```python
x, y, z = 1, 2, 3
print(x, y, z)    # 1 2 3

a = b = c = 0     # ทั้งสามเท่ากับ 0
```

## ลองทำจริง

```python
product_name = "กาแฟ"
quantity = 2
price_per_item = 80.0

total = quantity * price_per_item

print(f"สินค้า: {product_name}")
print(f"จำนวน: {quantity}")
print(f"รวม: {total} บาท")
```

## สรุป

| แนวคิด | สรุป |
|---|---|
| ประกาศตัวแปร | ไม่ต้องมีคำสั่ง กำหนดค่าได้เลย |
| `int` / `float` | จำนวนเต็ม / ทศนิยม |
| `str` | ข้อความ (ใช้ `f"..."` แทรกค่า) |
| `bool` | `True` / `False` (ตัวใหญ่!) |
| `type()` | ตรวจสอบชนิด |
| `int()` / `str()` / `float()` | แปลงชนิด |

บทหน้า: เรียน **เงื่อนไข (if/elif/else)** ใน Python 🔀
