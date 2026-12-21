import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD6Kimv-61jE1ZjNCmVSaYuqI2VMNALgsE",
  authDomain: "rakkaew-ops.firebaseapp.com",
  databaseURL: "https://rakkaew-ops-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "rakkaew-ops",
  storageBucket: "rakkaew-ops.firebasestorage.app",
  messagingSenderId: "213098421680",
  appId: "1:213098421680:web:a98e7bca7e16de25b58a75"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// ==========================================
// ศูนย์ตั้งค่าหลักของระบบ (Template-Ready Config)
// แก้ไขส่วนนี้จุดเดียวเมื่อต้องการนำไปใช้กับโปรเจกต์อื่น
// ==========================================
export const APP_CONFIG = {
  brandCode: "RK",
  appName: "RAKKAEW OPS",
  appSubtitle: "2027 Command Center",
  locationText: "รร.บรรหารแจ่มใสวิทยา 3 • จ.สุพรรณบุรี",
  adminPasscode: "1930",
  campStartIso: "2027-05-19T08:00:00+07:00",
  campEndIso: "2027-05-30T18:00:00+07:00",
  campDateLabel: "19–30 พ.ค. 2570",
  divisions: [
    { id: "PR & Survey", code: "DIV-01", name: "สำรวจ & ประสานงานฝ่าย", color: "#0284c7" },
    { id: "Audio & Visual", code: "DIV-02", name: "โสตทัศนูปกรณ์ & เครื่องเสียง", color: "#7c3aed" },
    { id: "Site Layout & Safety", code: "DIV-03", name: "ผังสถานที่ & ความปลอดภัย", color: "#16a34a" },
    { id: "Equipment & Logistics", code: "DIV-04", name: "อุปกรณ์กลาง & โลจิสติกส์", color: "#d97706" }
  ]
};

export const DEFAULT_VENUES = [
  { id: "v-1", name: "หอประชุมใหญ่", zone: "Zone A • พิธีการและกิจกรรมรวม", status: "survey", note: "รอลงพื้นที่วัดขนาดเวทีและเช็กพอร์ตเครื่องเสียง" },
  { id: "v-2", name: "อาคารเรียน & ฐานกิจกรรม", zone: "Zone B • ห้องพักและฐานย่อย", status: "survey", note: "รวบรวมความต้องการใช้ห้องจากทั้ง 7 ฝ่าย" },
  { id: "v-3", name: "โรงอาหาร & จุดสวัสดิการ", zone: "Zone C • อาหารและน้ำดื่ม", status: "pending", note: "รอประสานงานร่วมกับฝ่ายสวัสดิการ" },
  { id: "v-4", name: "จุดปฐมพยาบาล & กองอำนวยการ", zone: "Zone D • ความปลอดภัยฉุกเฉิน", status: "pending", note: "กำหนดจุดจอดรถฉุกเฉินและทางเข้า-ออก" }
];

export const DEFAULT_NOTICES = [
  {
    id: "def-1",
    category: "SCOPE",
    title: "ขอบเขตงานสายสถานที่ (Site Operations)",
    text: "สำรวจความต้องการพื้นที่จากทั้ง 7 ฝ่าย จัดทำผังแบ่งโซน (Zone Layout) ตรวจสอบจุดเสี่ยง ระบบไฟฟ้า เต้ารับ และบริหารการขนย้ายอุปกรณ์กลาง"
  },
  {
    id: "def-2",
    category: "SCOPE",
    title: "ขอบเขตงานสายโสตทัศนูปกรณ์ (Audio & Visual)",
    text: "วางระบบเครื่องเสียง ไมโครโฟน ลำโพง โปรเจกเตอร์ จัดตารางเวรควบคุมเสียง (Sound Control) ตลอด 12 วัน และแก้ไขปัญหาเฉพาะหน้า"
  },
  {
    id: "def-3",
    category: "TEAM",
    title: "ระบบบริหารทีมงาน 6 คน (Flexible Pool)",
    text: "หน้างานมีความแรนดอมสูง ทุกคนสามารถดูภาพรวมและรับผิดชอบงานร่วมกันได้ ปลดล็อกโหมดทีมงานเพื่ออัปเดตสถานะ บันทึกโน้ต และแนบลิงก์เอกสารกลางเสมอ"
  }
];

export const CORE_SCHEDULE = [
  { dateStr: "2027-01-15", endDateStr: "2027-01-15", time: "18:00 น.", title: "สรุปผลแบบฟอร์มสำรวจ 7 ฝ่าย", note: "ประชุมออนไลน์ในกลุ่มฝ่าย เตรียมข้อมูลก่อนลงพื้นที่จริง", color: "neutral" },
  { dateStr: "2027-02-20", endDateStr: "2027-02-20", time: "08:00 - 16:00", title: "ลงพื้นที่สำรวจจริง รร.บรรหารแจ่มใสวิทยา 3", note: "วัดขนาดหอประชุม เช็กปลั๊กไฟ และทดสอบเครื่องเสียงโรงเรียน", color: "blue" },
  { dateStr: "2027-05-19", endDateStr: "2027-05-30", time: "12 วันเต็ม", title: "ช่วงปฏิบัติงานค่ายรากแก้ว 2570", note: "ดูแลระบบสถานที่และโสตทัศนูปกรณ์ ณ จ.สุพรรณบุรี", color: "emerald" },
  { dateStr: "2027-05-19", endDateStr: "2027-05-19", time: "ทั้งวัน", title: "Day 1: วันเปิดค่าย & ติดตั้งระบบ", note: "เซ็ตเครื่องเสียงและจัดโซนพื้นที่รับน้องค่าย", color: "rose" },
  { dateStr: "2027-05-30", endDateStr: "2027-05-30", time: "ทั้งวัน", title: "Day 12: วันปิดค่าย & คืนพื้นที่", note: "ตรวจเช็กอุปกรณ์กลางทั้งหมดและคืนพื้นที่โรงเรียน", color: "rose" }
];

export const DEFAULT_LINKS = [
  {
    label: "ตารางสำรวจพื้นที่ 7 ฝ่าย (Master Survey Google Sheets)",
    url: "https://docs.google.com/spreadsheets/d/1OC4NLYXjkLZpnqCHxYouG-AlOmw6xw374Apnj_udnDc/edit?usp=drivesdk"
  }
];
