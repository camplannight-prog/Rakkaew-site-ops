/* =====================================================================
   RAKKAEW-OPS : GLOBAL STATE & DATA ENGINE
   ดึงเดือน/ปีปัจจุบันเป็นค่าเริ่มต้นของปฏิทิน + รองรับโหมดกรองรายการย้อนหลัง
   ===================================================================== */

const NOW_INIT = new Date();

let appState = {
  isAuthenticated: false,
  currentTab: "tasks",         // 'tasks' | 'calendar' | 'links' | 'scope'
  taskFilter: "all",           // 'all' | 'pool' | 'in_progress' | 'done'
  searchQuery: "",
  expandedCategories: {},      // เก็บสถานะเปิด/ปิดการ์ดหมวดหมู่ DIV-01..04
  calendarMonth: NOW_INIT.getMonth(),      // เริ่มที่เดือนปัจจุบัน (0-11)
  calendarYear: NOW_INIT.getFullYear(),    // เริ่มที่ปี ค.ศ. ปัจจุบัน
  plannerViewMode: "upcoming", // 'upcoming' (วันนี้และอนาคต) | 'past' (ที่ผ่านมาแล้ว)
  tasks: [],
  events: [],
  links: [],
  scopes: [],
  members: [],
  isFirebaseReady: false
};

// ฟังก์ชันช่วยเหลือสำหรับแปลงวันที่โดยตัดเวลา (เปรียบเทียบระดับวันได้แม่นยำ)
function normalizeDateOnly(dateInput) {
  if (!dateInput) return null;
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return null;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

// คำนวณจำนวนวันที่เหลือจากวันนี้ (0 = วันนี้, 1 = พรุ่งนี้, < 0 = ผ่านไปแล้ว)
function getDaysDiffFromToday(dateStr) {
  const target = normalizeDateOnly(dateStr);
  if (!target) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

// แปลงวันที่เป็นรูปแบบภาษาไทย (พ.ศ.)
function formatThaiDate(dateStr, includeYear = true) {
  const d = normalizeDateOnly(dateStr);
  if (!d) return dateStr || "-";
  const months = [
    "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
    "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
  ];
  const thaiYear = d.getFullYear() + 543;
  return includeYear
    ? `${d.getDate()} ${months[d.getMonth()]} ${thaiYear}`
    : `${d.getDate()} ${months[d.getMonth()]}`;
}

// แปลงวันที่เป็นรูปแบบย่อสำหรับแถบประกาศ (เช่น [9 ม.ค. 70])
function formatShortThaiDate(dateStr) {
  const d = normalizeDateOnly(dateStr);
  if (!d) return "";
  const shortMonths = [
    "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
    "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."
  ];
  const shortYear = String(d.getFullYear() + 543).slice(-2);
  return `${d.getDate()} ${shortMonths[d.getMonth()]} ${shortYear}`;
}
