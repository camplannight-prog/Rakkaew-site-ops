import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig, APP_CONFIG, defaultData } from "./config.js";

// เริ่มต้นเชื่อมต่อ Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const rootRef = ref(db, APP_CONFIG.dbRootPath);

// สถานะกลางของแอปพลิเคชัน (Central State)
export const state = {
  appData: JSON.parse(JSON.stringify(defaultData)),
  currentCategoryId: null,
  selectedTaskId: null,
  selectedEventId: null,
  selectedQuickLinkId: null,
  taskStatusFilter: "all",
  isAdmin: false,
  viewYear: 2027,
  viewMonth: 4 // เดือนพฤษภาคม (เริ่มนับจาก 0)
};

// อัปเดตป้ายสถานะการซิงก์มุมซ้ายบน
export function setSyncStatus(status, customMessage = "") {
  const badge = document.getElementById("syncStatusBadge");
  if (!badge) return;

  if (status === "synced") {
    badge.className = "inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/35";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span>Cloud Synced</span>`;
  } else if (status === "saving") {
    badge.className = "inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded bg-amber-500/25 text-amber-200 border border-amber-400/40";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-amber-300 animate-ping"></span><span>Saving...</span>`;
  } else {
    const label = customMessage || "Sync Error (เช็ก Rules/เน็ต)";
    badge.className = "inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded bg-red-500/25 text-red-200 border border-red-400/40";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-red-400"></span><span>${label}</span>`;
  }
}

// บันทึกข้อมูลทั้งหมดขึ้น Firebase Realtime Database
export function saveData() {
  setSyncStatus("saving");
  return set(rootRef, {
    categories: state.appData.categories || [],
    tasks: state.appData.tasks || [],
    events: state.appData.events || [],
    quickLinks: state.appData.quickLinks || []
  })
    .then(() => {
      setSyncStatus("synced");
    })
    .catch((err) => {
      console.error("Firebase save error:", err);
      const isPermissionDenied = err?.code === "PERMISSION_DENIED" || String(err).includes("Permission denied");
      setSyncStatus("error", isPermissionDenied ? "Rules หมดอายุ (ถูกบล็อก)" : "บันทึกไม่สำเร็จ");
      alert(
        isPermissionDenied
          ? "Firebase บล็อกการบันทึกข้อมูล (Rules หมดอายุ) กรุณาเข้าไปตั้งค่า .read และ .write เป็น true ใน Firebase Console ครับ"
          : "ไม่สามารถบันทึกข้อมูลขึ้น Firebase ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตครับ"
      );
    });
}

// รับข้อมูลแบบ Real-time จาก Firebase
export function initRealtimeSync(onDataUpdated) {
  onValue(
    rootRef,
    (snapshot) => {
      const val = snapshot.val();
      if (!val) {
        // กรณียังไม่มีข้อมูลในฐานข้อมูล ให้สร้างค่าเริ่มต้นขึ้นไปทันที
        saveData();
      } else {
        state.appData.categories = val.categories ? Object.values(val.categories) : defaultData.categories;
        state.appData.tasks = val.tasks ? Object.values(val.tasks) : [];
        state.appData.events = val.events ? Object.values(val.events) : [];

        if (val.quickLinks !== undefined) {
          state.appData.quickLinks = Object.values(val.quickLinks);
        } else {
          state.appData.quickLinks = defaultData.quickLinks || [];
          saveData();
        }

        setSyncStatus("synced");
        if (typeof onDataUpdated === "function") {
          onDataUpdated();
        }
      }
    },
    (error) => {
      console.error("Firebase sync error:", error);
      const isPermissionDenied = error?.code === "PERMISSION_DENIED" || String(error).includes("Permission denied");
      setSyncStatus("error", isPermissionDenied ? "Rules หมดอายุ (อ่านไม่ได้)" : "เชื่อมต่อ Firebase ไม่สำเร็จ");
    }
  );
}
