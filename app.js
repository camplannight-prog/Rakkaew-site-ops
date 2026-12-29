import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, onSnapshot, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig, APP_META, SEED_DATA } from "./config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const rtdb = getDatabase(app);
const mainDocRef = doc(db, "rakkaew_ops", "main");

let workspace = { tasks: [], events: [], links: [], logs: [] };
let currentFilter = "all";
let editingTaskId = null;
let currentUser = localStorage.getItem("rk_user") || "เป้อ";

function setSyncUI(ok, label) {
  const cls = ok
    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
    : "bg-rose-500/20 text-rose-300 border-rose-500/30";
  const dot = ok ? "bg-emerald-400" : "bg-rose-400";
  ["syncBadge", "syncBadgeDesktop"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border ${cls}`;
    el.innerHTML = `<span class="w-2 h-2 rounded-full ${dot}"></span><span>${label}</span>`;
  });
}

async function persist(logText = null) {
  if (logText) {
    workspace.logs = [
      { id: "l-" + Date.now(), text: `${currentUser}: ${logText}`, time: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }) + " น." },
      ...(workspace.logs || [])
    ].slice(0, 20);
  }
  await setDoc(mainDocRef, workspace, { merge: true });
}

// ดึงข้อมูลเก่าจาก Realtime Database (rakkaew_ops_v3) หรือใช้ SEED_DATA อัตโนมัติครั้งแรก
async function bootstrapInitialData() {
  try {
    const oldSnap = await get(ref(rtdb, "rakkaew_ops_v3"));
    if (oldSnap.exists()) {
      const old = oldSnap.val();
      const divMap = { "cat-pr": "PR & Survey", "cat-av": "Audio & Visual", "cat-layout": "Site Layout & Safety", "cat-logistics": "Equipment & Logistics" };
      const tasks = Object.values(old.tasks || {}).map((t) => ({
        id: t.id || "t-" + Date.now(),
        title: t.title || "งาน",
        assignee: t.assignee || "Pool",
        division: divMap[t.catId] || "PR & Survey",
        dueDate: "2027-05-01",
        urgent: false,
        status: Number(t.progress) >= 100 ? "done" : Number(t.progress) > 0 ? "doing" : "todo",
        docUrl: t.link || "",
        updates: []
      }));
      const links = Object.values(old.quickLinks || {}).map((l) => ({
        id: l.id || "ql-" + Date.now(),
        title: l.title || "ลิงก์เอกสาร",
        url: l.url || ""
      }));
      const events = Object.values(old.events || {}).map((e) => ({
        id: e.id || "ev-" + Date.now(),
        title: e.title || "",
        date: e.date || "",
        time: e.time || "",
        note: e.note || ""
      }));
      workspace = {
        tasks: tasks.length ? tasks : SEED_DATA.tasks,
        events: events.length ? events : SEED_DATA.events,
        links: links.length ? links : SEED_DATA.links,
        logs: [{ id: "l-init", text: "ย้ายข้อมูลจากฐานข้อมูลเดิมสำเร็จ", time: "อัตโนมัติ" }]
      };
    } else {
      workspace = JSON.parse(JSON.stringify(SEED_DATA));
    }
    await persist();
  } catch {
    workspace = JSON.parse(JSON.stringify(SEED_DATA));
    await persist();
  }
}

onSnapshot(
  mainDocRef,
  async (snap) => {
    setSyncUI(true, "Cloud Synced");
    if (!snap.exists()) {
      await bootstrapInitialData();
      return;
    }
    const data = snap.data();
    workspace = {
      tasks: data.tasks || [],
      events: data.events || [],
      links: data.links || [],
      logs: data.logs || []
    };
    const seedBtn = document.getElementById("seedBtn");
    if (seedBtn) seedBtn.classList.toggle("hidden", workspace.tasks.length > 0);
    window.renderApp();
  },
  (err) => {
    console.error(err);
    setSyncUI(false, "Firestore Error (เช็ก Rules)");
  }
);

window.loadSeedData = async function () {
  workspace = JSON.parse(JSON.stringify(SEED_DATA));
  await persist("โหลดข้อมูลตั้งต้น 5 งานและ Master Survey");
};

window.changeUserName = function () {
  const name = prompt("ระบุชื่อเล่นของคุณ (แสดงบนการ์ดงานและประวัติอัปเดต):", currentUser);
  if (name && name.trim()) {
    currentUser = name.trim();
    localStorage.setItem("rk_user", currentUser);
    window.renderApp();
  }
};

window.switchView = function (view) {
  ["tasks", "calendar", "map", "rules", "links"].forEach((v) => {
    document.getElementById(`view-${v}`)?.classList.toggle("hidden", v !== view);
    const nav = document.getElementById(`nav-${v}`);
    if (nav) {
      nav.className = v === view
        ? "nav-active flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition whitespace-nowrap"
        : "text-slate-400 hover:text-white hover:bg-slate-800/60 flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition whitespace-nowrap";
    }
  });
  if (view === "map" && window.initSchoolMap) window.initSchoolMap();
  if (window.lucide) window.lucide.createIcons();
};

window.setFilter = function (f) {
  currentFilter = f;
  ["all", "mine", "todo", "doing", "done", "urgent"].forEach((k) => {
    const btn = document.getElementById(`f-${k}`);
    if (!btn) return;
    btn.className = k === f
      ? "px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#0f172a] text-white whitespace-nowrap"
      : "px-3 py-1.5 rounded-xl text-xs font-medium bg-white border border-slate-200 text-slate-600 whitespace-nowrap";
  });
  window.renderApp();
};

function formatThaiDate(iso) {
  if (!iso) return "-";
  const months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${String(y + 543).slice(-2)}`;
}

function daysUntil(iso) {
  if (!iso) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = iso.split("-").map(Number);
  return Math.ceil((new Date(y, m - 1, d) - today) / 86400000);
}

window.renderApp = function () {
  document.getElementById("currentUserLabel").innerText = currentUser;
  document.getElementById("userAvatar").innerText = currentUser.charAt(0);

  const tasks = workspace.tasks || [];
  const doneCount = tasks.filter((t) => t.status === "done").length;
  const doingCount = tasks.filter((t) => t.status === "doing").length;
  const urgentCount = tasks.filter((t) => t.urgent && t.status !== "done").length;
  const myPending = tasks.filter((t) => t.assignee?.includes(currentUser) && t.status !== "done").length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  document.getElementById("kpiPercent").innerText = `${pct}%`;
  document.getElementById("kpiBar").style.width = `${pct}%`;
  document.getElementById("kpiCountLabel").innerText = `เสร็จ ${doneCount} จาก ${tasks.length} งาน`;
  document.getElementById("kpiMyTasks").innerText = myPending;
  document.getElementById("kpiMySub").innerText = `งานค้างของ${currentUser}`;
  document.getElementById("kpiDoing").innerText = doingCount;
  document.getElementById("kpiUrgentSub").innerText = `งานด่วนค้าง ${urgentCount} รายการ`;
  document.getElementById("navTodoCount").innerText = tasks.length - doneCount;

  const campDays = daysUntil(APP_META.campStart);
  const campText = campDays > 0 ? `อีก ${campDays} วัน` : "ช่วงค่าย";
  document.getElementById("kpiCampDays").innerText = campText;
  document.getElementById("sidebarCountdown").innerText = campText;

  // Filter & Search Tasks
  const q = (document.getElementById("searchInput")?.value || "").toLowerCase();
  const filtered = tasks.filter((t) => {
    if (q && !t.title.toLowerCase().includes(q) && !t.assignee.toLowerCase().includes(q)) return false;
    if (currentFilter === "mine") return t.assignee.includes(currentUser);
    if (currentFilter === "todo") return t.status === "todo";
    if (currentFilter === "doing") return t.status === "doing";
    if (currentFilter === "done") return t.status === "done";
    if (currentFilter === "urgent") return t.urgent;
    return true;
  });

  const tbody = document.getElementById("taskTableBody");
  tbody.innerHTML = filtered.length === 0
    ? `<tr><td colspan="5" class="py-8 text-center text-slate-400">ยังไม่มีรายการงานในหมวดนี้</td></tr>`
    : filtered.map((t) => {
        const badge = t.status === "done"
          ? `<button onclick="cycleStatus('${t.id}')" class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">เสร็จแล้ว</button>`
          : t.status === "doing"
          ? `<button onclick="cycleStatus('${t.id}')" class="px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 font-semibold border border-sky-200">กำลังทำ</button>`
          : `<button onclick="cycleStatus('${t.id}')" class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-semibold">ยังไม่เริ่ม</button>`;

        return `
          <tr class="hover:bg-slate-50/80 transition">
            <td class="py-3.5 px-4">
              <div class="flex items-center gap-2">
                <span class="font-semibold text-slate-900">${t.title}</span>
                ${t.urgent ? `<span class="px-1.5 py-0.5 text-[10px] font-bold rounded bg-rose-50 text-rose-600 border border-rose-200">ด่วน</span>` : ""}
                ${t.docUrl ? `<a href="${t.docUrl}" target="_blank" class="text-emerald-600 hover:underline text-[11px]">[ไฟล์]</a>` : ""}
              </div>
            </td>
            <td class="py-3.5 px-4">
              <span class="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                <span class="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center">${(t.assignee || "P").charAt(0)}</span>
                ${t.assignee}
              </span>
            </td>
            <td class="py-3.5 px-4 text-slate-500">
              <div>${t.division}</div>
              <div class="text-[11px] text-slate-400">${formatThaiDate(t.dueDate)}</div>
            </td>
            <td class="py-3.5 px-4">${badge}</td>
            <td class="py-3.5 px-4 text-right">
              <button onclick="openTaskModal('${t.id}')" class="p-1.5 rounded-lg hover:bg-slate-200/70 text-slate-500" title="แก้ไข">
                <i data-lucide="pencil" class="w-4 h-4"></i>
              </button>
            </td>
          </tr>
        `;
      }).join("");

  // Division Progress
  document.getElementById("divisionProgressList").innerHTML = APP_META.divisions.map((div) => {
    const dt = tasks.filter((t) => t.division === div);
    const dd = dt.filter((t) => t.status === "done").length;
    const p = dt.length ? Math.round((dd / dt.length) * 100) : 0;
    return `
      <div class="space-y-1">
        <div class="flex justify-between text-xs">
          <span class="font-medium text-slate-700">${div}</span>
          <span class="text-slate-500 font-semibold">${dd}/${dt.length} (${p}%)</span>
        </div>
        <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div class="bg-emerald-600 h-full rounded-full" style="width:${p}%"></div>
        </div>
      </div>
    `;
  }).join("");

  // Events & Deadlines
  const sortedEvents = [...(workspace.events || [])].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sortedEvents.filter((e) => daysUntil(e.date) >= 0);
  document.getElementById("topNextEvent").innerText = upcoming[0]
    ? `${upcoming[0].title} วันที่ ${formatThaiDate(upcoming[0].date)}`
    : "ยังไม่มีกำหนดการถัดไป";

  document.getElementById("upcomingDeadlinesList").innerHTML = upcoming.slice(0, 3).map((e) => `
    <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
      <div>
        <div class="text-xs font-semibold text-slate-800">${e.title}</div>
        <div class="text-[11px] text-slate-400">${formatThaiDate(e.date)} ${e.time ? "• " + e.time : ""}</div>
      </div>
      <span class="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-600">อีก ${daysUntil(e.date)} วัน</span>
    </div>
  `).join("") || `<p class="text-xs text-slate-400">ไม่มีเดดไลน์เร็วๆ นี้</p>`;

  document.getElementById("calendarList").innerHTML = sortedEvents.map((e) => `
    <div class="card p-4 flex items-start justify-between gap-3">
      <div>
        <div class="text-xs font-bold text-emerald-700">${formatThaiDate(e.date)} ${e.time ? "• " + e.time : ""}</div>
        <div class="text-sm font-bold text-slate-900 mt-0.5">${e.title}</div>
        <div class="text-xs text-slate-500 mt-1">${e.note || ""}</div>
      </div>
      <button onclick="deleteEvent('${e.id}')" class="text-slate-400 hover:text-rose-600"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
    </div>
  `).join("");

  // Logs
  document.getElementById("recentLogsList").innerHTML = (workspace.logs || []).map((l) => `
    <div class="text-xs border-l-2 border-emerald-500 pl-2.5 py-0.5">
      <div class="text-slate-700 font-medium">${l.text}</div>
      <div class="text-[10px] text-slate-400">${l.time}</div>
    </div>
  `).join("");

  // Links
  document.getElementById("linksGrid").innerHTML = (workspace.links || []).map((l) => `
    <div class="card p-4 flex items-center justify-between gap-3">
      <a href="${l.url}" target="_blank" class="min-w-0 flex-1">
        <div class="text-sm font-bold text-slate-900 hover:text-emerald-700 truncate">${l.title}</div>
        <div class="text-xs text-slate-400 truncate">${l.url}</div>
      </a>
      <button onclick="deleteLink('${l.id}')" class="text-slate-400 hover:text-rose-600"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
    </div>
  `).join("");

  if (window.lucide) window.lucide.createIcons();
};

// Task Actions
window.cycleStatus = async function (id) {
  const t = workspace.tasks.find((x) => x.id === id);
  if (!t) return;
  const order = { todo: "doing", doing: "done", done: "todo" };
  t.status = order[t.status] || "doing";
  await persist(`อัปเดตสถานะ "${t.title}" เป็น ${t.status}`);
};

window.openTaskModal = function (id = null) {
  editingTaskId = id;
  const t = id ? workspace.tasks.find((x) => x.id === id) : null;
  document.getElementById("taskModalTitle").innerText = t ? "แก้ไขงาน" : "เพิ่มงานใหม่";
  document.getElementById("mTaskTitle").value = t?.title || "";
  document.getElementById("mTaskAssignee").value = t?.assignee || currentUser;
  document.getElementById("mTaskDiv").value = t?.division || "PR & Survey";
  document.getElementById("mTaskDue").value = t?.dueDate || "2027-02-20";
  document.getElementById("mTaskStatus").value = t?.status || "todo";
  document.getElementById("mTaskUrl").value = t?.docUrl || "";
  document.getElementById("mTaskUrgent").checked = !!t?.urgent;
  document.getElementById("mTaskDeleteBtn").classList.toggle("hidden", !t);
  document.getElementById("taskModal").classList.replace("hidden", "flex");
};

window.saveTask = async function () {
  const title = document.getElementById("mTaskTitle").value.trim();
  if (!title) return;
  const payload = {
    id: editingTaskId || "t-" + Date.now(),
    title,
    assignee: document.getElementById("mTaskAssignee").value.trim() || "Pool",
    division: document.getElementById("mTaskDiv").value,
    dueDate: document.getElementById("mTaskDue").value,
    status: document.getElementById("mTaskStatus").value,
    docUrl: document.getElementById("mTaskUrl").value.trim(),
    urgent: document.getElementById("mTaskUrgent").checked
  };
  if (editingTaskId) {
    const idx = workspace.tasks.findIndex((x) => x.id === editingTaskId);
    if (idx !== -1) workspace.tasks[idx] = payload;
    await persist(`แก้ไขงาน "${title}"`);
  } else {
    workspace.tasks.unshift(payload);
    await persist(`เพิ่มงานใหม่ "${title}"`);
  }
  window.closeModal("taskModal");
};

window.deleteTask = async function () {
  if (!editingTaskId) return;
  workspace.tasks = workspace.tasks.filter((x) => x.id !== editingTaskId);
  await persist("ลบรายการงาน");
  window.closeModal("taskModal");
};

// Event & Link Actions
window.openEventModal = () => document.getElementById("eventModal").classList.replace("hidden", "flex");
window.saveEvent = async function () {
  const title = document.getElementById("mEvTitle").value.trim();
  const date = document.getElementById("mEvDate").value;
  if (!title || !date) return;
  workspace.events.push({ id: "ev-" + Date.now(), title, date, time: document.getElementById("mEvTime").value.trim(), note: document.getElementById("mEvNote").value.trim() });
  await persist(`เพิ่มนัดหมาย "${title}"`);
  window.closeModal("eventModal");
};
window.deleteEvent = async function (id) {
  workspace.events = workspace.events.filter((x) => x.id !== id);
  await persist("ลบนัดหมายในปฏิทิน");
};

window.openLinkModal = () => document.getElementById("linkModal").classList.replace("hidden", "flex");
window.saveLink = async function () {
  const title = document.getElementById("mLinkTitle").value.trim();
  const url = document.getElementById("mLinkUrl").value.trim();
  if (!title || !url) return;
  workspace.links.push({ id: "ql-" + Date.now(), title, url });
  await persist(`เพิ่มลิงก์ "${title}"`);
  window.closeModal("linkModal");
};
window.deleteLink = async function (id) {
  workspace.links = workspace.links.filter((x) => x.id !== id);
  await persist("ลบลิงก์เอกสาร");
};

window.closeModal = (id) => document.getElementById(id)?.classList.replace("flex", "hidden");

window.copyLineSummary = function () {
  const pending = workspace.tasks.filter((t) => t.status !== "done").map((t, i) => `${i + 1}. ${t.title} (${t.assignee})`).join("\n");
  const text = `📋 สรุปงานฝ่ายสถานที่ & โสตฯ ค่ายรากแก้ว\n(รร.บรรหารแจ่มใสวิทยา 3)\n\nงานที่กำลังติดตาม:\n${pending || "- เสร็จครบทุกรายการ -"}`;
  navigator.clipboard?.writeText(text);
  alert("คัดลอกสรุปส่ง LINE เรียบร้อยครับ!");
};
