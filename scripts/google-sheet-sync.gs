/**
 * Google Apps Script — รับข้อมูลจากเว็บ FullstackKit เข้า Google Sheet
 *
 * มี 2 แท็บ:
 *   - "Learners"    : ความคืบหน้าของผู้เรียนแต่ละคน (ซิงค์อัตโนมัติ)
 *   - "Homework"    : การบ้านที่ผู้เรียนส่ง (โค้ด + เวลา)
 *     → เจ้าของเว็บตรวจแล้วเขียนคอมเมนต์/เปลี่ยนสถานะใน Sheet ได้เลย
 *       ผู้เรียนกด "ดูคอมเมนต์" ในเว็บแล้วจะเห็น
 *
 * ===== วิธีติดตั้ง (ทำครั้งเดียว) =====
 * 1. สร้าง Google Sheet ใหม่ (https://sheets.new)
 * 2. เมนู Extensions → Apps Script
 * 3. ลบโค้ดเดิม วางโค้ดไฟล์นี้ทั้งหมด → บันทึก
 * 4. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone   ← สำคัญ!
 * 5. คัดลอก Web app URL ไปตั้งค่า:
 *      NEXT_PUBLIC_SHEET_ENDPOINT="<URL>" npm run build
 *    หรือใส่ในไฟล์ .env แล้ว docker compose up -d --build
 *
 * ⚠️ ทุกครั้งที่แก้โค้ดนี้ ต้อง Deploy → Manage deployments → Edit →
 *    Version: New version → Deploy ไม่งั้นจะยังรันโค้ดเก่า!
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    if (data.type === "homework") {
      handleHomework_(data);
    } else {
      handleLearner_(data);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// ---------- ความคืบหน้า (แท็บ Learners) ----------

function handleLearner_(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Learners") || ss.insertSheet("Learners");
  ensureLearnerHeaders_(sheet);

  var row = findRow_(sheet, 1, data.name);
  var values = [
    data.name || "ไม่ระบุชื่อ",
    data.isoTime || new Date().toLocaleString("th-TH"),
    pct_(data.overall),
    fmt_(data.overall),
    fmt_((data.tracks || {}).foundation),
    fmt_((data.tracks || {}).javascript),
    fmt_((data.tracks || {}).python),
    (data.quizAvg != null) ? data.quizAvg + "%" : "",
    (data.quizCount != null) ? data.quizCount : "",
  ];

  if (row === -1) {
    sheet.appendRow(values);
  } else {
    sheet.getRange(row, 1, 1, values.length).setValues([values]);
  }
}

function ensureLearnerHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    var headers = [
      "ชื่อ",
      "อัปเดตล่าสุด",
      "% รวม",
      "บทที่เสร็จ",
      "สายพื้นฐาน",
      "สาย JavaScript",
      "สาย Python",
      "คะแนน quiz เฉลี่ย",
      "จำนวน quiz",
    ];
    sheet
      .getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 140);
    sheet.setColumnWidth(2, 160);
  }
}

// ---------- การบ้าน (แท็บ Homework) ----------

function handleHomework_(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Homework") || ss.insertSheet("Homework");
  ensureHomeworkHeaders_(sheet);

  var row = findHomeworkRow_(sheet, data.name, data.homeworkId);
  var feedback = "";
  var status = "ส่งแล้ว";
  if (row !== -1) {
    // คงคอมเมนต์เดิมไว้ และถ้าเคยตรวจแล้ว (ผ่าน/ต้องแก้) ให้กลับเป็น "ส่งใหม่"
    feedback = String(sheet.getRange(row, 7).getValue() || "");
    var prevStatus = String(sheet.getRange(row, 5).getValue() || "");
    if (prevStatus === "ผ่าน" || prevStatus === "ต้องแก้") {
      status = "ส่งใหม่ (รอตรวจ)";
    }
  }

  var values = [
    data.name || "ไม่ระบุชื่อ",
    data.homeworkTitle || data.homeworkId,
    data.homeworkId || "",
    data.code || "",
    status,
    data.isoTime || new Date().toLocaleString("th-TH"),
    feedback,
  ];

  if (row === -1) {
    sheet.appendRow(values);
  } else {
    sheet.getRange(row, 1, 1, values.length).setValues([values]);
  }
  // จัดความกว้างคอลัมน์โค้ดให้อ่านง่าย
  sheet.setColumnWidth(4, 500);
}

function ensureHomeworkHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    var headers = [
      "ชื่อ",
      "การบ้าน",
      "รหัส",
      "โค้ด / คำตอบ",
      "สถานะ",
      "เวลาส่ง",
      "คอมเมนต์",
    ];
    sheet
      .getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 120);
    sheet.setColumnWidth(2, 240);
    sheet.setColumnWidth(4, 500);
    sheet.setColumnWidth(7, 320);
  }
}

/**
 * 📌 วิธีตรวจการบ้าน (เจ้าของเว็บ):
 *    1. เปิดแท็บ "Homework" อ่านโค้ดในคอลัมน์ "โค้ด / คำตอบ"
 *    2. เปลี่ยนคอลัมน์ "สถานะ" เป็น: ผ่าน หรือ ต้องแก้
 *    3. พิมพ์คำแนะนำในคอลัมน์ "คอมเมนต์"
 *    → ผู้เรียนกด "ดูคอมเมนต์" ในเว็บ จะเห็นข้อความนี้
 */

// ---------- อ่านข้อมูล (JSONP สำหรับเว็บเรียกกลับ) ----------

function doGet(e) {
  var p = (e && e.parameter) || {};
  var data = { learners: getRows_("Learners"), homework: getRows_("Homework") };
  if (p.callback) {
    return ContentService.createTextOutput(
      p.callback + "(" + JSON.stringify(data) + ")"
    ).setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return json_(data);
}

function getRows_(tabName) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(tabName);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var values = sheet.getDataRange().getValues();
  var headers = values.shift();
  return values.map(function (r) {
    var o = {};
    headers.forEach(function (h, i) {
      o[h] = r[i];
    });
    return o;
  });
}

// ---------- ตัวช่วยทั่วไป ----------

function findRow_(sheet, col, value) {
  var last = sheet.getLastRow();
  if (last < 2) return -1;
  var vals = sheet.getRange(2, col, last - 1, 1).getValues();
  for (var i = 0; i < vals.length; i++) {
    if (vals[i][0] === value) return i + 2;
  }
  return -1;
}

function findHomeworkRow_(sheet, name, homeworkId) {
  var last = sheet.getLastRow();
  if (last < 2) return -1;
  var vals = sheet.getRange(2, 1, last - 1, 3).getValues();
  for (var i = 0; i < vals.length; i++) {
    if (vals[i][0] === name && vals[i][2] === homeworkId) return i + 2;
  }
  return -1;
}

function fmt_(x) {
  if (!x || x.total == null) return "";
  return x.done + "/" + x.total;
}

function pct_(x) {
  if (!x || x.percent == null) return "";
  return x.percent + "%";
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
