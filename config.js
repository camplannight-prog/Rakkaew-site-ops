export const firebaseConfig = {
  apiKey: "AIzaSyD6Kimv-61jE1ZjNCmVSaYuqI2VMNALgsE",
  authDomain: "rakkaew-ops.firebaseapp.com",
  databaseURL: "https://rakkaew-ops-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "rakkaew-ops",
  storageBucket: "rakkaew-ops.firebasestorage.app",
  messagingSenderId: "213098421680",
  appId: "1:213098421680:web:a98e7bca7e16de25b58a75"
};

export const APP_META = {
  campStart: "2027-05-19",
  campEnd: "2027-05-30",
  schoolName: "รร.บรรหารแจ่มใสวิทยา 3 จ.สุพรรณบุรี",
  divisions: [
    "PR & Survey",
    "Audio & Visual",
    "Site Layout & Safety",
    "Equipment & Logistics"
  ]
};

export const SEED_DATA = {
  tasks: [
    {
      id: "t-1",
      title: "แบบฟอร์มสำรวจความต้องการพื้นที่ 7 ฝ่าย (Master Survey)",
      assignee: "เป้อ",
      division: "PR & Survey",
      dueDate: "2027-01-15",
      urgent: false,
      status: "doing",
      docUrl: "https://docs.google.com/spreadsheets/d/1OC4NLYXjkLZpnqCHxYouG-AlOmw6xw374Apnj_udnDc/edit?usp=drivesdk",
      updates: [{ author: "เป้อ", note: "รวบรวมข้อมูลจากทั้ง 7 ฝ่ายเรียบร้อยแล้ว (85%)", time: "ข้อมูลตั้งต้น" }]
    },
    {
      id: "t-2",
      title: "สรุปจุดเสี่ยงและความปลอดภัยตามข้อกังวลของแต่ละฝ่าย",
      assignee: "Pool (รอหยิบงาน)",
      division: "PR & Survey",
      dueDate: "2027-02-15",
      urgent: true,
      status: "doing",
      docUrl: "https://docs.google.com/spreadsheets/d/1OC4NLYXjkLZpnqCHxYouG-AlOmw6xw374Apnj_udnDc/edit?usp=drivesdk",
      updates: [{ author: "ระบบ", note: "เช็กจุดอับสายตา ปลั๊กไฟ และพัดลมในหอประชุม/ห้องเรียน", time: "ข้อมูลตั้งต้น" }]
    },
    {
      id: "t-3",
      title: "เช็กสเปกเครื่องเสียงและโปรเจกเตอร์ของโรงเรียน",
      assignee: "Pool (รอหยิบงาน)",
      division: "Audio & Visual",
      dueDate: "2027-02-20",
      urgent: false,
      status: "todo",
      docUrl: "",
      updates: []
    },
    {
      id: "t-4",
      title: "ร่างแผนผังการใช้ห้องเรียนและหอประชุม (Zone Mapping)",
      assignee: "Pool (รอหยิบงาน)",
      division: "Site Layout & Safety",
      dueDate: "2027-03-15",
      urgent: false,
      status: "todo",
      docUrl: "",
      updates: []
    },
    {
      id: "t-5",
      title: "ทำบัญชีรายการอุปกรณ์กลางที่ต้องขนย้ายจากจุฬาฯ",
      assignee: "Pool (รอหยิบงาน)",
      division: "Equipment & Logistics",
      dueDate: "2027-04-30",
      urgent: false,
      status: "todo",
      docUrl: "",
      updates: []
    }
  ],
  events: [
    { id: "ev-1", title: "สรุปผลแบบฟอร์มสำรวจ 7 ฝ่าย", date: "2027-01-15", time: "18:00 น.", note: "ประชุมออนไลน์ในกลุ่มฝ่าย เตรียมข้อมูลก่อนลงพื้นที่จริง" },
    { id: "ev-2", title: "ลงพื้นที่สำรวจจริง รร.บรรหารแจ่มใสวิทยา 3", date: "2027-02-20", time: "08:00 - 16:00", note: "วัดขนาดหอประชุม เช็กปลั๊กไฟ และทดสอบเครื่องเสียง" },
    { id: "ev-3", title: "วันเปิดค่ายรากแก้ว (Day 1)", date: "2027-05-19", time: "ทั้งวัน", note: "ติดตั้งเครื่องเสียงและจัดโซนสถานที่ ณ จ.สุพรรณบุรี" },
    { id: "ev-4", title: "วันปิดค่ายรากแก้ว (Day 12)", date: "2027-05-30", time: "ทั้งวัน", note: "ตรวจเช็กความเรียบร้อยอุปกรณ์และคืนพื้นที่" }
  ],
  links: [
    {
      id: "ql-1",
      title: "ตารางสำรวจพื้นที่ 7 ฝ่าย (Master Survey)",
      url: "https://docs.google.com/spreadsheets/d/1OC4NLYXjkLZpnqCHxYouG-AlOmw6xw374Apnj_udnDc/edit?usp=drivesdk"
    }
  ],
  logs: [
    { id: "log-1", text: "เริ่มต้นระบบ RAKKAEW OPS 2027 Workspace", time: "ระบบ" }
  ]
};
