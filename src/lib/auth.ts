/**
 * รหัสผ่านเข้าเว็บ (client-side gate)
 *
 * ⚠️ นี่เป็น "ม่านบาง ๆ" ไม่ใช่ความปลอดภัยระดับจริงจัง
 *    เพราะเป็น static site ใครก็ดู source ใน bundle เจารหัสได้
 *    เหมาะใช้กันคนทั่วไปเข้ามาดู ไม่ใช่กันแฮกเกอร์
 *
 * เปลี่ยนรหัส: แก้ที่นี่ หรือตั้งตอน build ผ่าน env NEXT_PUBLIC_SITE_PASSWORD
 */
export const SITE_PASSWORD =
  process.env.NEXT_PUBLIC_SITE_PASSWORD || "fullstack2026";

/** key ใน localStorage สำหรับจำว่าปลดล็อกแล้ว */
export const UNLOCK_STORAGE_KEY = "fsk-unlocked-v1";
