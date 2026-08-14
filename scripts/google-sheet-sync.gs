/**
 * Google Apps Script — รับความคืบหน้าจากเว็บ FullstackKit เข้า Google Sheet
 *
 * ===== วิธีติดตั้ง (ทำครั้งเดียว) =====
 * 1. สร้าง Google Sheet ใหม่ (https://sheets.new)
 * 2. ในเมนู เครื่องมือ (Extensions) → เลือก "Apps Script"
 * 3. ลบโค้ดเดิมใน editor แล้ววางโค้ดไฟล์นี้ทั้งหมดลงไป → กดบันทึก (💾)
 * 4. กด "ทำให้ใช้งานได้" (Deploy) → "การทำให้ใช้งานได้ใหม่" (New deployment)
 *    - เลือกประเภท: เว็บแอป (Web app)
 *    - เรียกใช้ในฐานะ: ฉัน (Me)
 *    - ผู้ที่เข้าถึงได้: ทุกคน (Anyone)   ← สำคัญ!
 *    - กด "ทำให้ใช้งานได้" แล้วอนุญาต
 * 5. คัดลอก "URL ของเว็บแอป" (ลักษณะ https://script.google.com/macros/s/.../exec)
 * 6. ตั้งค่าในโปรเจกต์:
 *      NEXT_PUBLIC_SHEET_ENDPOINT="<URL นั้น>" npm run build
 *    หรือใน Docker:
 *      docker compose build --build-arg NEXT_PUBLIC_SHEET_ENDPOINT="<URL นั้น>"
 *
 * เปิด Sheet ดูได้ตลอดเวลา — จะมีชีต "Learners" เก็บความคืบหน้าของผู้เรียนแต่ละคน
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Learners") || ss.insertSheet("Learners");
    ensureHeaders_(sheet);

    var row = findRowByName_(sheet, data.name);
    var values = buildRow_(data);

    if (row === -1) {
      sheet.appendRow(values);
    } else {
      sheet.getRange(row, 1, 1, values.length).setValues([values]);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// อ่านข้อมูลผู้เรียนทั้งหมด — รองรับ JSONP (?callback=xxx) เพื่ออ่านข้ามโดเมนได้
//   ใช้สำหรับเว็บเช็คว่าข้อมูลที่ส่งไป "ถึง Sheet จริงหรือไม่"
function doGet(e) {
  var p = (e && e.parameter) || {};
  var data = { learners: getLearners_() };
  if (p.callback) {
    // JSONP — โหลดผ่าน <script> ข้ามโดเมนได้โดยไม่ติด CORS
    return ContentService.createTextOutput(
      p.callback + "(" + JSON.stringify(data) + ")"
    ).setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return json_(data);
}

function getLearners_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Learners");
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

function ensureHeaders_(sheet) {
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

function findRowByName_(sheet, name) {
  var last = sheet.getLastRow();
  if (last < 2) return -1;
  var names = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < names.length; i++) {
    if (names[i][0] === name) return i + 2;
  }
  return -1;
}

function buildRow_(d) {
  var t = d.tracks || {};
  return [
    d.name || "ไม่ระบุชื่อ",
    d.isoTime || new Date().toLocaleString("th-TH"),
    (d.overall && d.overall.percent != null) ? d.overall.percent + "%" : "",
    fmt_(d.overall),
    fmt_(t.foundation),
    fmt_(t.javascript),
    fmt_(t.python),
    (d.quizAvg != null) ? d.quizAvg + "%" : "",
    (d.quizCount != null) ? d.quizCount : "",
  ];
}

function fmt_(x) {
  if (!x || x.total == null) return "";
  return x.done + "/" + x.total;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
