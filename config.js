export const firebaseConfig = {
  apiKey: "AIzaSyD6Kimv-61jE1ZjNCmVSaYuqI2VMNALgsE",
  authDomain: "rakkaew-ops.firebaseapp.com",
  databaseURL: "https://rakkaew-ops-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "rakkaew-ops",
  storageBucket: "rakkaew-ops.firebasestorage.app",
  messagingSenderId: "213098421680",
  appId: "1:213098421680:web:a98e7bca7e16de25b58a75"
};

export const APP_CONFIG = {
  dbRootPath: "rakkaew_ops_v3",
  adminPasscode: "1930",
  campStart: { year: 2027, month: 4, day: 19 }, // เดือนเริ่มนับจาก 0 (4 = พฤษภาคม)
  campEnd: { year: 2027, month: 4, day: 30 }
};

export const thaiMonths = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
  "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
];

export const thaiShortMonths = [
  "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
  "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."
];

export const defaultData = {
  categories: [
    { id: "cat-pr", code: "DIV-01", title: "งานสำรวจสถานที่ & ประสานงานฝ่าย (PR & Survey)", desc: "รวบรวมความต้องการใช้ห้อง อุปกรณ์ไฟฟ้า และข้อกังวลจากทั้ง 7 ฝ่ายของค่าย", icon: "clipboard-list" },
    { id: "cat-av", code: "DIV-02", title: "งานระบบโสตทัศนูปกรณ์ & เครื่องเสียง (Audio & Visual)", desc: "วางระบบเสียง ไมโครโฟน โปรเจกเตอร์ และคิวควบคุมเสียงตลอด 12 วัน", icon: "volume-2" },
    { id: "cat-layout", code: "DIV-03", title: "งานผังสถานที่ & ความปลอดภัย (Site Layout & Safety)", desc: "จัดโซนพื้นที่ รร.บรรหารแจ่มใสวิทยา 3 จุดปฐมพยาบาล และแผนรองรับเหตุฉุกเฉิน", icon: "map" },
    { id: "cat-logistics", code: "DIV-04", title: "งานอุปกรณ์กลาง & โลจิสติกส์ (Equipment & Logistics)", desc: "เช็กลิสต์เบิก-ยืมอุปกรณ์ การขนส่งไป-กลับ จ.สุพรรณบุรี และจุดจัดเก็บ", icon: "package" }
  ],
  tasks: [
    {
      id: "t-1",
      catId: "cat-pr",
      title: "แบบฟอร์มสำรวจความต้องการพื้นที่ 7 ฝ่าย (Master Survey)",
      desc: "รวบรวมข้อมูลจากฝ่ายวิชาการ, กิจกรรมฯ, ปฏิคมฯ, กิจการน้องค่าย, ทะเบียนฯ, สวัสดิการ และสถานที่ฯ เรียบร้อยแล้ว กดปุ่มด้านล่างเพื่อเปิดดูตารางแยกตามฝ่ายและโซนพื้นที่ใน Google Sheets",
      assignee: "เป้อ (Head)",
      progress: 85,
      link: "https://docs.google.com/spreadsheets/d/1OC4NLYXjkLZpnqCHxYouG-AlOmw6xw374Apnj_udnDc/edit?usp=drivesdk"
    },
    {
      id: "t-2",
      catId: "cat-pr",
      title: "สรุปจุดเสี่ยงและความปลอดภัยตามข้อกังวลของแต่ละฝ่าย",
      desc: "ตรวจสอบจุดอับสายตา ระบบปลั๊กไฟ และพัดลมในห้องเรียนและหอประชุมใหญ่ตามที่แต่ละฝ่ายแจ้งเข้ามา",
      assignee: "ยังไม่ระบุ (รอหยิบงาน)",
      progress: 30,
      link: "https://docs.google.com/spreadsheets/d/1OC4NLYXjkLZpnqCHxYouG-AlOmw6xw374Apnj_udnDc/edit?usp=drivesdk"
    },
    {
      id: "t-3",
      catId: "cat-av",
      title: "เช็กสเปกเครื่องเสียงและโปรเจกเตอร์ของโรงเรียน",
      desc: "ตรวจสอบจำนวนไมโครโฟน ลำโพง และพอร์ตเชื่อมต่อ (HDMI/VGA) ของหอประชุมใหญ่ รร.บรรหารแจ่มใสวิทยา 3",
      assignee: "ยังไม่ระบุ (รอหยิบงาน)",
      progress: 10,
      link: ""
    },
    {
      id: "t-4",
      catId: "cat-layout",
      title: "ร่างแผนผังการใช้ห้องเรียนและหอประชุม (Zone Mapping)",
      desc: "จัดสรรห้องพัก ห้องประชุม และจุดตั้งกองอำนวยการให้สอดคล้องกับตารางกิจกรรม 19–30 พ.ค.",
      assignee: "ยังไม่ระบุ (รอหยิบงาน)",
      progress: 15,
      link: ""
    },
    {
      id: "t-5",
      catId: "cat-logistics",
      title: "ทำบัญชีรายการอุปกรณ์กลางที่ต้องขนย้ายจากจุฬาฯ",
      desc: "รวบรวมรายการปลั๊กพ่วง สายสัญญาณ และอุปกรณ์ฉุกเฉินที่ต้องเตรียมไปเพิ่มเติม",
      assignee: "ยังไม่ระบุ (รอหยิบงาน)",
      progress: 0,
      link: ""
    }
  ],
  events: [
    { id: "ev-1", date: "2027-01-15", time: "18:00 น.", title: "สรุปผลแบบฟอร์มสำรวจ 7 ฝ่าย", type: "meeting", note: "ประชุมออนไลน์ในกลุ่มฝ่าย เตรียมข้อมูลก่อนลงพื้นที่จริง" },
    { id: "ev-2", date: "2027-02-20", time: "08:00 - 16:00", title: "ลงพื้นที่สำรวจจริง รร.บรรหารแจ่มใสวิทยา 3", type: "survey", note: "วัดขนาดหอประชุม เช็กปลั๊กไฟ และทดสอบเครื่องเสียงโรงเรียน" },
    { id: "ev-3", date: "2027-05-19", time: "ทั้งวัน", title: "วันเปิดค่ายรากแก้ว (Day 1 - เตรียมพื้นที่)", type: "camp", note: "ติดตั้งเครื่องเสียงและจัดโซนสถานที่ ณ จ.สุพรรณบุรี" },
    { id: "ev-4", date: "2027-05-30", time: "ทั้งวัน", title: "วันปิดค่ายรากแก้ว (Day 12 - เก็บพื้นที่คืนโรงเรียน)", type: "camp", note: "ตรวจเช็กความเรียบร้อยอุปกรณ์และคืนพื้นที่" }
  ],
  quickLinks: [
    {
      id: "ql-1",
      title: "ตารางสำรวจพื้นที่ 7 ฝ่าย (Master Survey)",
      url: "https://docs.google.com/spreadsheets/d/1OC4NLYXjkLZpnqCHxYouG-AlOmw6xw374Apnj_udnDc/edit?usp=drivesdk",
      icon: "file-spreadsheet"
    }
  ]
};
