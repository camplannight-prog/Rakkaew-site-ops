import {
  db,
  APP_CONFIG,
  DEFAULT_VENUES,
  DEFAULT_NOTICES,
  CORE_SCHEDULE,
  DEFAULT_LINKS
} from "./firebase-config.js";

import {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  arrayUnion,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ==========================================
// 0. State & Helper Functions
// ==========================================
let isAdmin = sessionStorage.getItem("rk_admin_unlocked") === "true";
let allTasks = [];
let customEvents = [];
let customNotices = [];
let customLinks = [];
let venueStates = {};
let activeTaskId = null;
let currentFilter = "all";
let searchQuery = "";

const statusLabels = {
  todo: "ยังไม่เริ่ม",
  doing: "กำลังทำ",
  done: "เสร็จแล้ว"
};

const venueStatusLabels = {
  ready: "พร้อมใช้งาน",
  survey: "กำลังสำรวจ",
  pending: "รอตรวจเช็ก"
};

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function openBackdrop(id) {
  document.getElementById(id)?.classList.remove("hidden");
  refreshIcons();
}

function closeBackdrop(id) {
  document.getElementById(id)?.classList.add("hidden");
}

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.onclick = () => closeBackdrop(btn.dataset.close);
});

document.querySelectorAll(".modal-backdrop, .drawer-backdrop").forEach((backdrop) => {
  backdrop.onclick = (e) => {
    if (e.target === backdrop) backdrop.classList.add("hidden");
  };
});

// ==========================================
// 1. Sync Status & Audit Log
// ==========================================
const syncBadge = document.getElementById("syncStatus");

function setSyncOnline() {
  if (!syncBadge) return;
  syncBadge.classList.remove("error");
  syncBadge.classList.add("online");
  const textSpan = syncBadge.querySelector("span:last-child");
  if (textSpan) textSpan.textContent = "Cloud Synced";
}

function setSyncError(msg = "Firestore Error (เช็ก Rules)") {
  if (!syncBadge) return;
  syncBadge.classList.remove("online");
  syncBadge.classList.add("error");
  const textSpan = syncBadge.querySelector("span:last-child");
  if (textSpan) textSpan.textContent = msg;
}

const activitiesCol = collection(db, "rk_activities");

async function logTeamActivity(type, message) {
  try {
    await addDoc(activitiesCol, {
      type,
      message,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    console.error("Activity log error:", err);
  }
}

onSnapshot(
  query(activitiesCol, orderBy("createdAt", "desc"), limit(40)),
  (snap) => {
    setSyncOnline();
    const feed = document.getElementById("activityFeed");
    if (!feed) return;
    feed.innerHTML = "";

    if (snap.empty) {
      feed.innerHTML = `<div class="empty-state">ยังไม่มีประวัติความเคลื่อนไหว เมื่อทีมเริ่มอัปเดตงานหรือปฏิทิน รายการจะถูกบันทึกที่นี่อัตโนมัติ</div>`;
      return;
    }

    snap.forEach((docSnap) => {
      const act = docSnap.data();
      const timeStr = act.createdAt?.toDate
        ? act.createdAt.toDate().toLocaleString("th-TH", {
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
          })
        : "เมื่อสักครู่";

      const item = document.createElement("div");
      item.className = `act-item type-${act.type || "task"}`;
      item.innerHTML = `
        <div class="act-time">${timeStr} น.</div>
        <div class="act-msg">${act.message}</div>
      `;
      feed.appendChild(item);
    });
  },
  (err) => {
    console.error("Firestore connection error:", err);
    setSyncError("Firestore ยังไม่เปิด / Rules บล็อก");
  }
);

// ==========================================
// 2. Dual-View Mode (Public vs Team Lock)
// ==========================================
function applyRoleUI() {
  const adminElements = document.querySelectorAll(".admin-only");
  adminElements.forEach((el) => {
    el.classList.toggle("hidden", !isAdmin);
  });

  const btn = document.getElementById("btnToggleTeamMode");
  const title = document.getElementById("teamModeTitle");
  const sub = document.getElementById("teamModeSub");
  const icon = document.getElementById("teamLockIcon");

  if (isAdmin) {
    btn?.classList.add("unlocked");
    if (title) title.textContent = "โหมดทีมงาน (6 คน) • ปลดล็อกแล้ว";
    if (sub) sub.textContent = "คลิกเพื่อล็อกกลับเป็นโหมดผู้ชม";
    if (icon) icon.setAttribute("data-lucide", "unlock");
  } else {
    btn?.classList.remove("unlocked");
    if (title) title.textContent = "โหมดผู้เข้าชม (อ่านอย่างเดียว)";
    if (sub) sub.textContent = "คลิกเพื่อปลดล็อกทีมงาน";
    if (icon) icon.setAttribute("data-lucide", "lock");
  }

  renderOverview();
  renderTasks();
  renderNotices();
  renderLinks();
  refreshIcons();
}

document.getElementById("btnToggleTeamMode").onclick = () => {
  if (isAdmin) {
    isAdmin = false;
    sessionStorage.removeItem("rk_admin_unlocked");
    applyRoleUI();
  } else {
    openBackdrop("authModal");
    setTimeout(() => document.getElementById("inputAdminPasscode")?.focus(), 80);
  }
};

document.getElementById("authForm").onsubmit = (e) => {
  e.preventDefault();
  const code = document.getElementById("inputAdminPasscode").value.trim();
  if (code === APP_CONFIG.adminPasscode) {
    isAdmin = true;
    sessionStorage.setItem("rk_admin_unlocked", "true");
    e.target.reset();
    closeBackdrop("authModal");
    applyRoleUI();
  } else {
    alert("รหัสผ่านไม่ถูกต้องครับ");
  }
};

// ==========================================
// 3. Navigation & Mobile Drawer
// ==========================================
const viewMeta = {
  "view-overview": {
    title: "ภาพรวม (Overview)",
    subtitle: "รร.บรรหารแจ่มใสวิทยา 3 • ฝ่ายสถานที่และโสตทัศนูปกรณ์ (6 คน)"
  },
  "view-tasks": {
    title: "งานทีม (4 สายงาน)",
    subtitle: "ติดตามสถานะความคืบหน้าและบันทึกการทำงานของแต่ละสายงาน"
  },
  "view-map": {
    title: "แผนผังสถานที่",
    subtitle: "โครงสร้างอาคารเรียน ห้องน้ำเก่าแนวตั้งฉากหลังอาคาร 1 และห้องพยาบาลอาคาร 2"
  },
  "view-calendar": {
    title: "ปฏิทิน & นัดหมาย",
    subtitle: "ตารางลงพื้นที่สำรวจ ประชุมฝ่าย และช่วงปฏิบัติงานจริง 19–30 พ.ค. 2570"
  },
  "view-notices": {
    title: "ประกาศ & ขอบเขตงาน",
    subtitle: "คู่มือขอบเขตงานสายสถานที่ / สายโสตฯ และประกาศภายในฝ่าย"
  },
  "view-activity": {
    title: "ประวัติการอัปเดต",
    subtitle: "บันทึกความเคลื่อนไหวทั้งหมดของระบบแบบอัตโนมัติ (Real-time)"
  },
  "view-links": {
    title: "ลิงก์ & เอกสาร",
    subtitle: "คลังตาราง Google Sheets สำรวจ 7 ฝ่าย และเอกสารกลาง"
  }
};

const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function closeSidebarMobile() {
  sidebar?.classList.remove("open");
  sidebarOverlay?.classList.add("hidden");
}

document.getElementById("btnOpenSidebar").onclick = () => {
  sidebar?.classList.add("open");
  sidebarOverlay?.classList.remove("hidden");
};
document.getElementById("btnCloseSidebar").onclick = closeSidebarMobile;
sidebarOverlay.onclick = closeSidebarMobile;

function switchView(viewId) {
  document.querySelectorAll(".nav-item").forEach((n) => {
    n.classList.toggle("active", n.dataset.tab === viewId);
  });
  document.querySelectorAll(".view-panel").forEach((p) => {
    p.classList.toggle("hidden", p.id !== viewId);
  });

  const meta = viewMeta[viewId];
  if (meta) {
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.subtitle;
  }

  closeSidebarMobile();
  refreshIcons();
}

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.onclick = () => switchView(btn.dataset.tab);
});

document.getElementById("btnGoToCalendar").onclick = () => switchView("view-calendar");
document.getElementById("btnGoTasksFromOv").onclick = () => switchView("view-tasks");
document.getElementById("btnGoMapFromOv").onclick = () => switchView("view-map");

// ==========================================
// 4. Countdown & Next Milestone Banner
// ==========================================
const thaiMonths = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
  "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
];

function formatThaiDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return `${d} ${thaiMonths[m - 1]} ${y + 543}`;
}

function updateCountdownAndMilestone() {
  const now = new Date();
  const start = new Date(APP_CONFIG.campStartIso);
  const end = new Date(APP_CONFIG.campEndIso);
  const msDay = 1000 * 60 * 60 * 24;

  const cdEl = document.getElementById("cdDaysText");
  if (cdEl) {
    if (now < start) {
      const days = Math.ceil((start - now) / msDay);
      cdEl.textContent = `อีก ${days} วัน`;
    } else if (now <= end) {
      const dayNum = Math.floor((now - start) / msDay) + 1;
      cdEl.textContent = `Day ${dayNum} / 12 (ช่วงค่าย)`;
    } else {
      cdEl.textContent = "เสร็จสิ้นภารกิจค่าย";
    }
  }

  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const allEvents = [...CORE_SCHEDULE, ...customEvents].sort((a, b) => a.dateStr.localeCompare(b.dateStr));
  const nextEv = allEvents.find((ev) => (ev.endDateStr || ev.dateStr) >= todayIso);

  const bannerEl = document.getElementById("nextMilestoneBanner");
  if (bannerEl) {
    if (nextEv) {
      const [y, m, d] = nextEv.dateStr.split("-").map(Number);
      const evDate = new Date(y, m - 1, d);
      const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const diffDays = Math.ceil((evDate - todayMid) / msDay);
      const dayBadge = diffDays <= 0 ? "วันนี้!" : `อีก ${diffDays} วัน`;
      bannerEl.innerHTML = `<strong>เป้าหมายถัดไป (${dayBadge}):</strong> ${nextEv.title} — ${formatThaiDate(nextEv.dateStr)} (${nextEv.time})`;
    } else {
      bannerEl.innerHTML = `<strong>สถานะกำหนดการ:</strong> ยังไม่มีนัดหมายที่กำลังจะถึงในปฏิทิน`;
    }
  }
}

updateCountdownAndMilestone();
setInterval(updateCountdownAndMilestone, 60000);

// ==========================================
// 5. Venue Readiness & Overview Bento
// ==========================================
const venuesCol = collection(db, "rk_venues");

onSnapshot(venuesCol, (snap) => {
  venueStates = {};
  snap.forEach((d) => {
    venueStates[d.id] = d.data().status;
  });
  renderOverview();
});

async function cycleVenueStatus(venueId, venueName, currentStatus) {
  if (!isAdmin) return;
  const order = ["pending", "survey", "ready"];
  const nextStatus = order[(order.indexOf(currentStatus) + 1) % order.length];
  await setDoc(doc(db, "rk_venues", venueId), { status: nextStatus, updatedAt: serverTimestamp() });
  await logTeamActivity("progress", `อัปเดตสถานะพื้นที่ <strong>"${venueName}"</strong> เป็น ${venueStatusLabels[nextStatus]}`);
}

function renderOverview() {
  const total = allTasks.length;
  const doingCount = allTasks.filter((t) => t.status === "doing").length;
  const doneCount = allTasks.filter((t) => t.status === "done").length;
  const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  document.getElementById("ovPercent").textContent = `${pct}%`;
  document.getElementById("ovBar").style.width = `${pct}%`;
  document.getElementById("ovTotal").textContent = total;
  document.getElementById("ovDoneSub").textContent = `เสร็จสมบูรณ์ ${doneCount} รายการ`;
  document.getElementById("ovDoing").textContent = doingCount;

  // Division Breakdown Bars
  const barsContainer = document.getElementById("divisionBarsContainer");
  if (barsContainer) {
    barsContainer.innerHTML = "";
    APP_CONFIG.divisions.forEach((div) => {
      const divTasks = allTasks.filter((t) => t.division === div.id);
      const divDone = divTasks.filter((t) => t.status === "done").length;
      const divPct = divTasks.length === 0 ? 0 : Math.round((divDone / divTasks.length) * 100);

      const item = document.createElement("div");
      item.className = "div-bar-item";
      item.innerHTML = `
        <div class="div-bar-meta">
          <span class="div-bar-title">
            <span class="div-dot" style="background:${div.color};"></span>
            <span>${div.id} (${div.name})</span>
          </span>
          <span class="muted" style="font-size:12px;">${divDone}/${divTasks.length} งาน (${divPct}%)</span>
        </div>
        <div class="div-bar-track">
          <div class="div-bar-fill" style="width:${divPct}%;background:${div.color};"></div>
        </div>
      `;
      barsContainer.appendChild(item);
    });
  }

  // Venue Readiness List
  const venueList = document.getElementById("venueReadinessList");
  let readyCount = 0;

  if (venueList) {
    venueList.innerHTML = "";
    DEFAULT_VENUES.forEach((v) => {
      const st = venueStates[v.id] || v.status;
      if (st === "ready") readyCount++;

      const row = document.createElement("div");
      row.className = "venue-row";
      row.style.cursor = isAdmin ? "pointer" : "default";
      if (isAdmin) row.title = "คลิกเพื่อสลับสถานะความพร้อม";

      row.innerHTML = `
        <div class="venue-info">
          <strong>${v.name}</strong>
          <span>${v.note}</span>
        </div>
        <span class="venue-badge ${st}">${venueStatusLabels[st]}</span>
      `;
      if (isAdmin) {
        row.onclick = () => cycleVenueStatus(v.id, v.name, st);
      }
      venueList.appendChild(row);
    });
  }

  const venueCountEl = document.getElementById("ovVenueReady");
  if (venueCountEl) venueCountEl.textContent = `${readyCount} / ${DEFAULT_VENUES.length}`;
}

// ==========================================
// 6. Tasks & Slide-over Detail Drawer
// ==========================================
const tasksCol = collection(db, "rk_tasks");

document.getElementById("btnOpenTaskModal").onclick = () => openBackdrop("taskModal");

document.getElementById("taskForm").onsubmit = async (e) => {
  e.preventDefault();
  if (!isAdmin) return;
  const title = document.getElementById("inputTaskTitle").value.trim();
  const assignee = document.getElementById("inputTaskAssignee").value.trim();
  const division = document.getElementById("inputTaskDivision").value;
  const status = document.getElementById("inputTaskStatus").value;
  const docUrl = document.getElementById("inputTaskDocUrl").value.trim();

  await addDoc(tasksCol, {
    title,
    assignee,
    division,
    status,
    docUrl,
    updates: [],
    createdAt: serverTimestamp()
  });

  await logTeamActivity("task", `เพิ่มงานใหม่ <strong>"${title}"</strong> [${division}]`);
  e.target.reset();
  closeBackdrop("taskModal");
};

document.getElementById("inputSearchTask").oninput = (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderTasks();
};

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.onclick = () => {
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    currentFilter = chip.dataset.filter;
    renderTasks();
  };
});

function renderTasks() {
  const total = allTasks.length;
  const doingCount = allTasks.filter((t) => t.status === "doing").length;
  const doneCount = allTasks.filter((t) => t.status === "done").length;
  const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  document.getElementById("kpiPercent").textContent = `${pct}%`;
  document.getElementById("kpiBar").style.width = `${pct}%`;
  document.getElementById("kpiTotalTasks").textContent = total;
  document.getElementById("kpiDoingTasks").textContent = doingCount;
  document.getElementById("kpiDoneTasks").textContent = doneCount;
  document.getElementById("navTaskCount").textContent = total - doneCount;

  const list = document.getElementById("taskList");
  if (!list) return;
  list.innerHTML = "";

  const filtered = allTasks.filter((t) => {
    const st = t.status || "todo";
    const matchFilter = currentFilter === "all" || st === currentFilter;
    const matchSearch =
      !searchQuery ||
      (t.title || "").toLowerCase().includes(searchQuery) ||
      (t.assignee || "").toLowerCase().includes(searchQuery) ||
      (t.division || "").toLowerCase().includes(searchQuery);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty-state">ไม่พบรายการงานในหมวดนี้ ${isAdmin ? 'กดปุ่ม <strong>+ เพิ่มงานใหม่</strong> มุมขวาบนเพื่อสร้างรายการแรก' : ''}</div>`;
    return;
  }

  filtered.forEach((task) => {
    const st = task.status || "todo";
    const updates = Array.isArray(task.updates) ? task.updates : [];
    const hasDoc = task.docUrl && task.docUrl.trim() !== "";

    const row = document.createElement("div");
    row.className = `task-row ${st}`;
    row.innerHTML = `
      <div class="task-title-cell">
        <strong>${task.title}</strong>
        <span class="task-sub-meta">
          <span>โน้ต ${updates.length} รายการ</span>
          ${hasDoc ? '<span class="doc-badge">• มีเอกสารแนบ</span>' : ""}
        </span>
      </div>
      <div>${task.assignee || "-"}</div>
      <div><span class="phase-tag">${task.division || "PR & Survey"}</span></div>
      <div><span class="status-pill ${st}">${statusLabels[st] || st}</span></div>
      <div class="text-right">
        <button class="btn btn-outline btn-sm" type="button">เปิดดู</button>
      </div>
    `;
    row.onclick = () => openTaskDrawer(task);
    list.appendChild(row);
  });
}

function openTaskDrawer(task) {
  activeTaskId = task.id;
  const st = task.status || "todo";
  document.getElementById("tdDivision").textContent = task.division || "PR & Survey";
  document.getElementById("tdTitle").textContent = task.title;
  document.getElementById("tdAssignee").textContent = task.assignee || "-";

  const sel = document.getElementById("tdStatusSelect");
  const ro = document.getElementById("tdStatusReadOnly");
  if (isAdmin) {
    sel.classList.remove("hidden");
    sel.value = st;
    ro.classList.add("hidden");
  } else {
    sel.classList.add("hidden");
    ro.classList.remove("hidden");
    ro.className = `status-pill ${st}`;
    ro.textContent = statusLabels[st] || st;
  }

  const docBox = document.getElementById("tdDocLinkBox");
  const docAnchor = document.getElementById("tdDocLinkAnchor");
  if (task.docUrl && task.docUrl.trim() !== "") {
    docBox.classList.remove("hidden");
    docAnchor.href = task.docUrl;
  } else {
    docBox.classList.add("hidden");
  }

  const updatesList = document.getElementById("tdUpdatesList");
  const updates = Array.isArray(task.updates) ? task.updates : [];
  if (updates.length === 0) {
    updatesList.innerHTML = `<div class="muted">ยังไม่มีบันทึกความคืบหน้าสำหรับงานนี้</div>`;
  } else {
    updatesList.innerHTML = updates
      .map((u) => `<div class="td-update-item"><strong>${u.by}:</strong> ${u.note}<small>(${u.at})</small></div>`)
      .join("");
  }

  openBackdrop("taskDrawerBackdrop");
}

document.getElementById("tdStatusSelect").onchange = async (e) => {
  if (!activeTaskId || !isAdmin) return;
  const newStatus = e.target.value;
  const task = allTasks.find((t) => t.id === activeTaskId);
  await updateDoc(doc(db, "rk_tasks", activeTaskId), { status: newStatus });
  if (task) {
    const logType = newStatus === "done" ? "done" : "progress";
    await logTeamActivity(logType, `เปลี่ยนสถานะงาน <strong>"${task.title}"</strong> เป็น ${statusLabels[newStatus]}`);
  }
};

document.getElementById("btnDeleteTask").onclick = async () => {
  if (!activeTaskId || !isAdmin) return;
  const task = allTasks.find((t) => t.id === activeTaskId);
  if (!confirm(`ยืนยันการลบงาน "${task?.title}" ใช่หรือไม่?`)) return;
  await deleteDoc(doc(db, "rk_tasks", activeTaskId));
  if (task) {
    await logTeamActivity("task", `ลบงาน <strong>"${task.title}"</strong>`);
  }
  activeTaskId = null;
  closeBackdrop("taskDrawerBackdrop");
};

document.getElementById("progressForm").onsubmit = async (e) => {
  e.preventDefault();
  if (!activeTaskId || !isAdmin) return;
  const by = document.getElementById("inputUpdaterName").value.trim();
  const note = document.getElementById("inputProgressNote").value.trim();
  const at = new Date().toLocaleString("th-TH", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
  const task = allTasks.find((t) => t.id === activeTaskId);

  await updateDoc(doc(db, "rk_tasks", activeTaskId), {
    updates: arrayUnion({ by, note, at })
  });

  if (task) {
    await logTeamActivity("progress", `<strong>${by}</strong> อัปเดตงาน "${task.title}": ${note}`);
  }

  e.target.reset();
  closeBackdrop("taskDrawerBackdrop");
};

onSnapshot(query(tasksCol, orderBy("createdAt", "desc")), (snap) => {
  setSyncOnline();
  allTasks = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderOverview();
  renderTasks();
});

// ==========================================
// 7. แผนผังสถานที่ (School Map ฉบับอัปเดต)
// ==========================================
const mapZonesData = {
  auditorium: {
    title: "หอประชุมใหญ่ (Auditorium)",
    tag: "ZONE A • กิจกรรมรวม",
    desc: "พื้นที่หลักสำหรับพิธีเปิด-ปิด ค่ายสันทนาการ และกิจกรรมรวมทั้งหมด รองรับน้องค่ายและพี่ค่ายครบทุกคน",
    checklist: [
      "ตรวจสอบจำนวนไมโครโฟนไร้สาย (ไมค์ลอย) และถ่านสำรอง",
      "เช็กจุดต่อสายสัญญาณภาพ (HDMI / VGA) เข้าโปรเจกเตอร์กลาง",
      "ตรวจสอบตำแหน่งปลั๊กไฟหลักและเดินสายไฟให้พ้นทางเดิน",
      "จัดตารางเวรฝ่ายโสตฯ ประจำจุดควบคุมเสียง (Sound Control)"
    ]
  },
  canteen: {
    title: "โรงอาหาร & จุดสวัสดิการ",
    tag: "ZONE C • โภชนาการ",
    desc: "พื้นที่รับประทานอาหารมื้อหลัก จุดตั้งถังน้ำดื่ม และจุดคัดแยกขยะ ประสานงานใกล้ชิดกับฝ่ายสวัสดิการ",
    checklist: [
      "จัดสรรโซนที่นั่งสำหรับน้องค่ายและพี่ค่าย",
      "ตรวจสอบจุดก๊อกน้ำล้างมือและระบบระบายน้ำ",
      "วางจุดตั้งถังขยะแยกประเภทและจุดล้างภาชนะ"
    ]
  },
  building_1: {
    title: "อาคารเรียนที่ 1 (Building 1)",
    tag: "ZONE B1 • อาคารหลัก",
    desc: "อาคารเรียนหลักสำหรับจัดฐานกิจกรรมกลุ่มย่อยและการเรียนการสอน ด้านหลังอาคารมีโซนห้องน้ำเก่าวางตัวในแนวตั้งฉาก",
    checklist: [
      "สำรวจจำนวนห้องเรียนที่เปิดใช้งานได้จริงและระบบกุญแจ",
      "เช็กสภาพพัดลมเพดาน แสงสว่าง และเต้ารับไฟในแต่ละห้อง",
      "ติดป้ายบอกทางไปห้องน้ำเก่าด้านหลังอาคารให้ชัดเจน"
    ]
  },
  old_restroom: {
    title: "โซนห้องน้ำเก่า (ด้านหลังอาคาร 1)",
    tag: "วางแนวตั้งฉากกับอาคาร 1",
    desc: "กลุ่มห้องน้ำเก่าตั้งอยู่ด้านหลังอาคารเรียนที่ 1 โดยวางตัวในแนวตั้งฉาก (ไม่ได้ขนานไปตามแนวตึก) แบ่งโซนชัดเจน: ห้องน้ำชายอยู่ฝั่งติดกับอาคาร 1 และห้องน้ำหญิงอยู่ถัดออกไปด้านนอก",
    checklist: [
      "ตรวจสอบระบบน้ำประปา แรงดันน้ำ และกลอนประตูทุกห้อง",
      "เช็กหลอดไฟส่องสว่างทางเดินเชื่อมระหว่างหลังอาคาร 1 กับห้องน้ำ",
      "ติดป้ายแยก 'ห้องน้ำชาย (ติดอาคาร 1)' และ 'ห้องน้ำหญิง (ด้านนอก)' ให้เห็นชัดช่วงกลางคืน"
    ]
  },
  building_2: {
    title: "อาคารเรียนที่ 2 (ที่ตั้งห้องพยาบาล)",
    tag: "ZONE B2 • + ห้องพยาบาล",
    desc: "อาคารเรียนที่ 2 ใช้สำหรับจัดฐานกิจกรรม/ห้องพัก และเป็นที่ตั้งของ 'ห้องพยาบาลประจำค่าย' (ย้ายจากอาคาร 3 มาไว้ที่นี่เพื่อความสะดวกในการเข้าถึง)",
    checklist: [
      "จัดเตรียมพื้นที่ห้องพยาบาล ชั้นล่างอาคาร 2 ให้โปร่งและเข้า-ออกง่าย",
      "ตรวจสอบปลั๊กไฟและแสงสว่างภายในห้องพยาบาล",
      "เคลียร์เส้นทางหน้าอาคาร 2 เผื่อกรณีต้องนำรถพยาบาลเข้าเทียบฉุกเฉิน"
    ]
  },
  building_3: {
    title: "อาคารเรียนที่ 3 (Building 3)",
    tag: "ZONE B3 • พื้นที่สำรอง",
    desc: "อาคารเรียนที่ 3 ปรับเป็นโซนห้องเรียนกิจกรรมย่อยและพื้นที่สำรองสำหรับฝ่ายต่างๆ (ห้องพยาบาลย้ายไปอาคาร 2 แล้ว)",
    checklist: [
      "สำรวจความพร้อมห้องเรียนและอุปกรณ์โต๊ะ-เก้าอี้",
      "ตรวจสอบจุดปิด-เปิดไฟและระบบล็อกอาคารหลังจบกิจกรรมแต่ละวัน"
    ]
  },
  hq: {
    title: "กองอำนวยการ & คลังอุปกรณ์กลาง",
    tag: "ZONE D • ศูนย์บัญชาการ",
    desc: "จุดรวมพลของฝ่ายสถานที่และโสตฯ สำหรับเก็บปลั๊กพ่วง เครื่องมือช่าง วิทยุสื่อสาร และอุปกรณ์เครื่องเสียงสำรอง",
    checklist: [
      "จัดทำจุดชาร์จวิทยุสื่อสารและแบตเตอรี่ไมค์ลอย",
      "จัดระเบียบชั้นวางอุปกรณ์กลางพร้อมสมุดเซ็นเบิก-คืน",
      "ติดแผนผังโรงเรียนและเบอร์ติดต่อฉุกเฉินไว้หน้ากองอำนวยการ"
    ]
  }
};

document.querySelectorAll("[data-zone]").forEach((el) => {
  el.onclick = () => {
    document.querySelectorAll("[data-zone]").forEach((item) => item.classList.remove("selected"));
    el.classList.add("selected");

    const info = mapZonesData[el.dataset.zone];
    if (!info) return;

    document.getElementById("mapDetailTitle").textContent = info.title;
    document.getElementById("mapDetailTag").textContent = info.tag;
    document.getElementById("mapDetailDesc").textContent = info.desc;
    document.getElementById("mapDetailChecklist").innerHTML = info.checklist
      .map((c) => `<li>${c}</li>`)
      .join("");
  };
});

// เรียกแสดงรายละเอียดเริ่มต้นของหอประชุมใหญ่
document.querySelector('[data-zone="auditorium"]')?.click();

// ==========================================
// 8. ปฏิทิน (Google Calendar 7-Column Style)
// ==========================================
let calYear = 2027;
let calMonth = 4; // พฤษภาคม 2570

const monthSel = document.getElementById("calMonthSelect");
const yearSel = document.getElementById("calYearSelect");

thaiMonths.forEach((m, idx) => {
  const opt = document.createElement("option");
  opt.value = idx;
  opt.textContent = m;
  monthSel?.appendChild(opt);
});

[2026, 2027, 2028].forEach((y) => {
  const opt = document.createElement("option");
  opt.value = y;
  opt.textContent = `พ.ศ. ${y + 543}`;
  yearSel?.appendChild(opt);
});

if (monthSel) monthSel.onchange = () => { calMonth = Number(monthSel.value); renderCalendar(); };
if (yearSel) yearSel.onchange = () => { calYear = Number(yearSel.value); renderCalendar(); };

document.getElementById("calPrevMonth").onclick = () => {
  calMonth--;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  renderCalendar();
};
document.getElementById("calNextMonth").onclick = () => {
  calMonth++;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  renderCalendar();
};
document.getElementById("calJumpCamp").onclick = () => {
  calYear = 2027;
  calMonth = 4;
  renderCalendar();
};

function openCreateEventModal(defaultIso) {
  if (!isAdmin) return;
  const iso = defaultIso || "2027-05-19";
  document.getElementById("inputEventDate").value = iso;
  document.getElementById("inputEventEndDate").value = iso;
  openBackdrop("eventModal");
}

document.getElementById("btnOpenEventModal").onclick = () => openCreateEventModal();

document.getElementById("eventForm").onsubmit = async (e) => {
  e.preventDefault();
  if (!isAdmin) return;
  const title = document.getElementById("inputEventTitle").value.trim();
  const dateStr = document.getElementById("inputEventDate").value;
  const endDateStr = document.getElementById("inputEventEndDate").value || dateStr;

  await addDoc(collection(db, "rk_events"), {
    title,
    dateStr,
    endDateStr: endDateStr < dateStr ? dateStr : endDateStr,
    time: document.getElementById("inputEventTime").value.trim() || "ทั้งวัน",
    color: document.getElementById("inputEventColor").value,
    note: document.getElementById("inputEventNote").value.trim(),
    createdAt: serverTimestamp()
  });

  await logTeamActivity("event", `เพิ่มนัดหมายในปฏิทิน: <strong>${title}</strong> (${formatThaiDate(dateStr)})`);
  e.target.reset();
  closeBackdrop("eventModal");
};

function openEventDetail(ev) {
  document.getElementById("detailTitle").textContent = ev.title;
  const dateLabel =
    ev.endDateStr && ev.endDateStr !== ev.dateStr
      ? `${formatThaiDate(ev.dateStr)} – ${formatThaiDate(ev.endDateStr)} • ${ev.time}`
      : `${formatThaiDate(ev.dateStr)} • ${ev.time}`;
  document.getElementById("detailDateTime").textContent = dateLabel;
  document.getElementById("detailNote").textContent = ev.note || "ไม่มีรายละเอียดเพิ่มเติม";
  document.getElementById("detailColorBadge").textContent = ev.id ? "กำหนดการทีม" : "กำหนดการหลัก";

  const delBtn = document.getElementById("btnDeleteEvent");
  if (ev.id && isAdmin) {
    delBtn.classList.remove("hidden");
    delBtn.onclick = async () => {
      await deleteDoc(doc(db, "rk_events", ev.id));
      closeBackdrop("eventDetailModal");
    };
  } else {
    delBtn.classList.add("hidden");
  }
  openBackdrop("eventDetailModal");
}

function renderCalendar() {
  if (monthSel) monthSel.value = calMonth;
  if (yearSel) yearSel.value = calYear;
  const titleEl = document.getElementById("gcalMonthTitle");
  if (titleEl) titleEl.textContent = `${thaiMonths[calMonth]} ${calYear + 543}`;

  const allEvents = [...CORE_SCHEDULE, ...customEvents].sort((a, b) => a.dateStr.localeCompare(b.dateStr));
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const grid = document.getElementById("calDaysGrid");
  if (!grid) return;
  grid.innerHTML = "";

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    empty.className = "gcal-cell other-month";
    grid.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const dayEvents = allEvents.filter((ev) => {
      const end = ev.endDateStr || ev.dateStr;
      return iso >= ev.dateStr && iso <= end;
    });

    const cell = document.createElement("div");
    cell.className = "gcal-cell";
    if (isAdmin) cell.onclick = () => openCreateEventModal(iso);

    const top = document.createElement("div");
    top.className = "gcal-date-top";
    top.innerHTML = `<span class="gcal-num ${iso === todayIso ? "today" : ""}">${d}</span>`;
    cell.appendChild(top);

    dayEvents.slice(0, 3).forEach((ev) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `gcal-pill ${ev.color || "neutral"}`;
      pill.textContent = ev.title;
      pill.onclick = (e) => {
        e.stopPropagation();
        openEventDetail(ev);
      };
      cell.appendChild(pill);
    });

    grid.appendChild(cell);
  }

  const planner = document.getElementById("plannerList");
  if (!planner) return;
  planner.innerHTML = "";
  allEvents.forEach((ev) => {
    const item = document.createElement("div");
    item.className = `agenda-item ${ev.color || "neutral"}`;
    const dateRange =
      ev.endDateStr && ev.endDateStr !== ev.dateStr
        ? `${formatThaiDate(ev.dateStr)} – ${formatThaiDate(ev.endDateStr)}`
        : formatThaiDate(ev.dateStr);

    item.innerHTML = `
      <div class="agenda-date">${dateRange} • ${ev.time}</div>
      <div class="agenda-title">${ev.title}</div>
      ${ev.note ? `<div class="muted" style="font-size:12px;">${ev.note}</div>` : ""}
    `;
    item.onclick = () => openEventDetail(ev);
    planner.appendChild(item);
  });
}

onSnapshot(query(collection(db, "rk_events"), orderBy("dateStr", "asc")), (snap) => {
  customEvents = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderCalendar();
  updateCountdownAndMilestone();
});

// ==========================================
// 9. ประกาศ & ขอบเขตงาน (Notices & Scope)
// ==========================================
const announceCol = collection(db, "rk_notices");
document.getElementById("btnOpenNoticeModal").onclick = () => openBackdrop("noticeModal");

document.getElementById("announceForm").onsubmit = async (e) => {
  e.preventDefault();
  if (!isAdmin) return;
  const title = document.getElementById("inputAnnounceTitle").value.trim();
  await addDoc(announceCol, {
    category: document.getElementById("inputAnnounceCategory").value,
    title,
    text: document.getElementById("inputAnnounceText").value.trim(),
    createdAt: serverTimestamp()
  });
  await logTeamActivity("task", `โพสต์ประกาศใหม่: <strong>${title}</strong>`);
  e.target.reset();
  closeBackdrop("noticeModal");
};

function renderNotices() {
  const allNotices = [...customNotices, ...DEFAULT_NOTICES];
  const countEl = document.getElementById("navNoticeCount");
  if (countEl) countEl.textContent = allNotices.length;

  const grid = document.getElementById("announceCardsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  allNotices.forEach((item) => {
    const isDef = String(item.id).startsWith("def-");
    const card = document.createElement("div");
    card.className = "notice-card";
    card.innerHTML = `
      <div class="notice-top">
        <span class="phase-tag">${item.category || "NOTICE"}</span>
        ${
          isDef
            ? `<span class="muted" style="font-size:11px;">คู่มือหลัก</span>`
            : isAdmin
            ? `<button class="btn btn-danger-ghost btn-sm" type="button">ลบ</button>`
            : ""
        }
      </div>
      <h4>${item.title}</h4>
      <p>${item.text}</p>
    `;
    if (!isDef && isAdmin) {
      card.querySelector("button").onclick = () => deleteDoc(doc(db, "rk_notices", item.id));
    }
    grid.appendChild(card);
  });
}

onSnapshot(query(announceCol, orderBy("createdAt", "desc")), (snap) => {
  customNotices = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderNotices();
});

// ==========================================
// 10. ลิงก์ & เอกสารกลาง (Links Hub)
// ==========================================
const linksCol = collection(db, "rk_links");
document.getElementById("btnOpenLinkModal").onclick = () => openBackdrop("linkModal");

document.getElementById("linkForm").onsubmit = async (e) => {
  e.preventDefault();
  if (!isAdmin) return;
  const label = document.getElementById("inputLinkLabel").value.trim();
  await addDoc(linksCol, {
    label,
    url: document.getElementById("inputLinkUrl").value.trim(),
    createdAt: serverTimestamp()
  });
  await logTeamActivity("task", `เพิ่มลิงก์เอกสาร: <strong>${label}</strong>`);
  e.target.reset();
  closeBackdrop("linkModal");
};

function renderLinks() {
  const grid = document.getElementById("linkGrid");
  if (!grid) return;
  grid.innerHTML = "";

  DEFAULT_LINKS.forEach((l) => {
    const div = document.createElement("div");
    div.className = "link-card";
    div.innerHTML = `
      <a href="${l.url}" target="_blank" rel="noopener noreferrer">
        <i data-lucide="file-spreadsheet" style="width:16px;height:16px;"></i>
        <span>${l.label} ↗</span>
      </a>
      <span class="phase-tag">เอกสารหลัก</span>
    `;
    grid.appendChild(div);
  });

  customLinks.forEach((l) => {
    const div = document.createElement("div");
    div.className = "link-card";
    div.innerHTML = `
      <a href="${l.url}" target="_blank" rel="noopener noreferrer">
        <i data-lucide="link-2" style="width:16px;height:16px;"></i>
        <span>${l.label} ↗</span>
      </a>
      ${isAdmin ? `<button class="btn btn-danger-ghost btn-sm" type="button">ลบ</button>` : ""}
    `;
    if (isAdmin) {
      div.querySelector("button").onclick = () => deleteDoc(doc(db, "rk_links", l.id));
    }
    grid.appendChild(div);
  });

  refreshIcons();
}

onSnapshot(query(linksCol, orderBy("createdAt", "asc")), (snap) => {
  customLinks = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderLinks();
});

// ==========================================
// 11. Command Palette (⌘K) & Export JSON Backup
// ==========================================
function openCommandPalette() {
  openBackdrop("cmdModal");
  const input = document.getElementById("cmdSearchInput");
  if (input) {
    input.value = "";
    input.focus();
  }
  renderCommandResults("");
}

document.getElementById("btnOpenCmd").onclick = openCommandPalette;

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openCommandPalette();
  }
});

document.getElementById("cmdSearchInput").oninput = (e) => {
  renderCommandResults(e.target.value.trim().toLowerCase());
};

function renderCommandResults(q) {
  const container = document.getElementById("cmdResultsList");
  if (!container) return;
  container.innerHTML = "";

  const items = [];

  // Waypoints
  Object.entries(viewMeta).forEach(([id, meta]) => {
    items.push({
      type: "หน้าเมนู",
      title: meta.title,
      action: () => {
        switchView(id);
        closeBackdrop("cmdModal");
      }
    });
  });

  // Tasks
  allTasks.forEach((t) => {
    items.push({
      type: `งาน (${statusLabels[t.status] || "ยังไม่เริ่ม"})`,
      title: `${t.title} — ${t.assignee}`,
      action: () => {
        switchView("view-tasks");
        closeBackdrop("cmdModal");
        openTaskDrawer(t);
      }
    });
  });

  // Events
  [...CORE_SCHEDULE, ...customEvents].forEach((ev) => {
    items.push({
      type: "ปฏิทิน",
      title: `${ev.title} (${formatThaiDate(ev.dateStr)})`,
      action: () => {
        switchView("view-calendar");
        closeBackdrop("cmdModal");
        openEventDetail(ev);
      }
    });
  });

  // Links
  [...DEFAULT_LINKS, ...customLinks].forEach((l) => {
    items.push({
      type: "ลิงก์เอกสาร",
      title: l.label,
      action: () => {
        window.open(l.url, "_blank", "noopener,noreferrer");
        closeBackdrop("cmdModal");
      }
    });
  });

  const filtered = q ? items.filter((i) => i.title.toLowerCase().includes(q) || i.type.toLowerCase().includes(q)) : items.slice(0, 10);

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state" style="padding:1.5rem;">ไม่พบรายการที่ตรงกับ "${q}"</div>`;
    return;
  }

  filtered.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cmd-item";
    row.innerHTML = `
      <span>${item.title}</span>
      <span class="cmd-item-type">${item.type}</span>
    `;
    row.onclick = item.action;
    container.appendChild(row);
  });
}

// Export JSON Backup
document.getElementById("btnExportBackup").onclick = () => {
  const backupData = {
    exportedAt: new Date().toISOString(),
    project: APP_CONFIG.appName,
    tasks: allTasks,
    venues: venueStates,
    customEvents,
    customNotices,
    customLinks
  };
  const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `rakkaew-ops-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

// ==========================================
// 12. เริ่มต้นระบบทั้งหมด
// ==========================================
applyRoleUI();
renderCalendar();
