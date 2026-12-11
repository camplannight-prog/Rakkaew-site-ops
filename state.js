import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig, APP_CONFIG, defaultData } from "./config.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const rootRef = ref(db, APP_CONFIG.dbRootPath);
const nowInit = new Date();

export const state = {
  appData: JSON.parse(JSON.stringify(defaultData)),
  currentCategoryId: null,
  selectedTaskId: null,
  selectedEventId: null,
  selectedQuickLinkId: null,
  taskStatusFilter: "all",
  agendaFilter: "upcoming", // 'upcoming' (วันนี้และอนาคต) | 'past' (ที่ผ่านมาแล้ว)
  isAdmin: false,
  viewYear: nowInit.getFullYear(),
  viewMonth: nowInit.getMonth()
};

export function setSyncStatus(status) {
  const badge = document.getElementById("syncStatusBadge");
  if (!badge) return;
  if (status === "synced") {
    badge.className = "inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span>Cloud Synced</span>`;
  } else if (status === "saving") {
    badge.className = "inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span><span>Saving...</span>`;
  } else {
    badge.className = "inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-red-400"></span><span>Sync Error</span>`;
  }
}

export function saveData() {
  setSyncStatus("saving");
  set(rootRef, {
    categories: state.appData.categories || [],
    tasks: state.appData.tasks || [],
    events: state.appData.events || [],
    quickLinks: state.appData.quickLinks || []
  })
    .then(() => setSyncStatus("synced"))
    .catch((err) => {
      console.error(err);
      setSyncStatus("error");
      alert("ไม่สามารถบันทึกข้อมูลขึ้น Firebase ได้ กรุณาตรวจสอบอินเทอร์เน็ตหรือกฎ Rules ของฐานข้อมูลครับ");
    });
}

export function initRealtimeSync(onDataUpdated) {
  onValue(
    rootRef,
    (snapshot) => {
      const val = snapshot.val();
      if (!val) {
        saveData();
      } else {
        state.appData.categories = val.categories ? Object.values(val.categories) : defaultData.categories;
        state.appData.tasks = val.tasks ? Object.values(val.tasks) : [];
        state.appData.events = val.events ? Object.values(val.events) : [];
        if (val.quickLinks !== undefined) {
          state.appData.quickLinks = Object.values(val.quickLinks);
        } else {
          state.appData.quickLinks = defaultData.quickLinks;
          saveData();
        }
        setSyncStatus("synced");
        if (onDataUpdated) onDataUpdated();
      }
    },
    (error) => {
      console.error(error);
      setSyncStatus("error");
    }
  );
}
