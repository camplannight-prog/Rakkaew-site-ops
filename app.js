/* =====================================================================
   RAKKAEW-OPS : CORE APPLICATION LOGIC & GOOGLE CALENDAR FEATURES
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  setupStaticEvents();
  initCalendarSelectors();
  connectFirebaseData();
}

// ---------------------------------------------------------------------
// 1. เชื่อมต่อ Firebase Realtime Database
// ---------------------------------------------------------------------
function connectFirebaseData() {
  if (typeof firebase === "undefined" || !firebase.database) {
    console.warn("Firebase SDK not loaded, running in offline/fallback mode.");
    renderAll();
    return;
  }

  const db = firebase.database();
  const rootRef = db.ref("rakkaew_ops");

  rootRef.on("value", (snapshot) => {
    const data = snapshot.val() || {};
    appState.tasks = normalizeArray(data.tasks);
    appState.events = normalizeArray(data.events);
    appState.links = normalizeArray(data.links);
    appState.scopes = normalizeArray(data.scopes);
    appState.members = normalizeArray(data.members).length
      ? normalizeArray(data.members)
      : (typeof DEFAULT_MEMBERS !== "undefined" ? DEFAULT_MEMBERS : []);
    appState.isFirebaseReady = true;

    updateSyncBadge(true);
    renderAll();
  }, (err) => {
    console.error("Firebase sync error:", err);
    updateSyncBadge(false);
  });
}

function normalizeArray(objOrArr) {
  if (!objOrArr) return [];
  if (Array.isArray(objOrArr)) return objOrArr.filter(Boolean);
  return Object.keys(objOrArr).map((key) => ({
    id: key,
    ...objOrArr[key]
  }));
}

function updateSyncBadge(isOnline) {
  const badge = document.getElementById("sync-status-badge");
  if (!badge) return;
  badge.innerHTML = isOnline
    ? `<span class="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1.5"></span>Cloud Synced`
    : `<span class="w-2 h-2 rounded-full bg-amber-400 inline-block mr-1.5"></span>Offline Mode`;
}

// ---------------------------------------------------------------------
// 2. การตั้งค่า Event พื้นฐานและตัวเลือกเดือน/ปีปฏิทิน
// ---------------------------------------------------------------------
function setupStaticEvents() {
  // ระบบสลับแท็บหลัก
  document.querySelectorAll("[data-tab-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab-target");
      switchTab(target);
    });
  });

  // ระบบกรองสถานะงานย่อย
  document.querySelectorAll("[data-task-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.taskFilter = btn.getAttribute("data-task-filter");
      document.querySelectorAll("[data-task-filter]").forEach((b) => {
        b.classList.remove("bg-slate-900", "text-white");
        b.classList.add("bg-white", "text-slate-600");
      });
      btn.classList.remove("bg-white", "text-slate-600");
      btn.classList.add("bg-slate-900", "text-white");
      renderTasksSection();
    });
  });

  // ช่องค้นหางานย่อย
  const searchInput = document.getElementById("task-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      appState.searchQuery = e.target.value.trim().toLowerCase();
      renderTasksSection();
    });
  }
}

function initCalendarSelectors() {
  const monthSelect = document.getElementById("calendar-month-select");
  const yearSelect = document.getElementById("calendar-year-select");
  const monthNames = [
    "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
    "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
  ];

  if (monthSelect) {
    monthSelect.innerHTML = monthNames
      .map((m, idx) => `<option value="${idx}">${m}</option>`)
      .join("");
    monthSelect.value = String(appState.calendarMonth);
    monthSelect.addEventListener("change", (e) => {
      appState.calendarMonth = parseInt(e.target.value, 10);
      renderCalendarGrid();
    });
  }

  if (yearSelect) {
    const currentYear = new Date().getFullYear();
    const years = [currentYear - 1, currentYear, currentYear + 1, currentYear + 2];
    yearSelect.innerHTML = years
      .map((y) => `<option value="${y}">พ.ศ. ${y + 543}</option>`)
      .join("");
    yearSelect.value = String(appState.calendarYear);
    yearSelect.addEventListener("change", (e) => {
      appState.calendarYear = parseInt(e.target.value, 10);
      renderCalendarGrid();
    });
  }

  // เพิ่มปุ่มลัด "วันนี้" ข้างตัวเลือกเดือน/ปี (สไตล์ Google Calendar)
  if (yearSelect && yearSelect.parentElement && !document.getElementById("cal-today-btn")) {
    const todayBtn = document.createElement("button");
    todayBtn.id = "cal-today-btn";
    todayBtn.type = "button";
    todayBtn.textContent = "วันนี้";
    todayBtn.className =
      "px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition cursor-pointer";
    todayBtn.addEventListener("click", jumpToTodayCalendar);
    yearSelect.parentElement.appendChild(todayBtn);
  }
}

function jumpToTodayCalendar() {
  const now = new Date();
  appState.calendarMonth = now.getMonth();
  appState.calendarYear = now.getFullYear();
  syncCalendarDropdowns();
  renderCalendarGrid();
}

function jumpToCampMonth() {
  // กระโดดไปเดือนพฤษภาคม 2570 (ค.ศ. 2027)
  appState.calendarMonth = 4; // พฤษภาคม
  appState.calendarYear = 2027;
  syncCalendarDropdowns();
  renderCalendarGrid();
}

function changeCalendarMonth(delta) {
  let m = appState.calendarMonth + delta;
  let y = appState.calendarYear;
  if (m < 0) {
    m = 11;
    y -= 1;
  } else if (m > 11) {
    m = 0;
    y += 1;
  }
  appState.calendarMonth = m;
  appState.calendarYear = y;
  syncCalendarDropdowns();
  renderCalendarGrid();
}

function syncCalendarDropdowns() {
  const monthSelect = document.getElementById("calendar-month-select");
  const yearSelect = document.getElementById("calendar-year-select");
  if (monthSelect) monthSelect.value = String(appState.calendarMonth);
  if (yearSelect) yearSelect.value = String(appState.calendarYear);
}

function switchTab(tabName) {
  appState.currentTab = tabName;
  document.querySelectorAll("[data-tab-target]").forEach((btn) => {
    const isActive = btn.getAttribute("data-tab-target") === tabName;
    if (isActive) {
      btn.classList.add("bg-emerald-950", "text-white", "shadow-sm");
      btn.classList.remove("bg-white", "text-slate-600");
    } else {
      btn.classList.remove("bg-emerald-950", "text-white", "shadow-sm");
      btn.classList.add("bg-white", "text-slate-600");
    }
  });

  document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
    const isTarget = panel.getAttribute("data-tab-panel") === tabName;
    panel.classList.toggle("hidden", !isTarget);
  });

  if (tabName === "calendar") {
    syncCalendarDropdowns();
    renderCalendarGrid();
    renderPlannerList();
  }
}

// ---------------------------------------------------------------------
// 3. ฟังก์ชันหลักในการเรนเดอร์ข้อมูลทั้งหมด
// ---------------------------------------------------------------------
function renderAll() {
  renderDashboardStats();
  renderAnnouncementMarquee();
  renderNextMilestone();
  renderCampCountdown();
  renderTasksSection();
  renderCalendarGrid();
  renderPlannerList();
  renderLinksSection();
  renderScopeSection();
}

function renderCampCountdown() {
  const daysEl = document.getElementById("camp-countdown-days");
  if (!daysEl) return;
  const campStart = (typeof APP_CONFIG !== "undefined" && APP_CONFIG.campStartDate)
    ? APP_CONFIG.campStartDate
    : "2027-05-19";
  const diff = getDaysDiffFromToday(campStart);
  if (diff !== null) {
    daysEl.textContent = diff > 0 ? `อีก ${diff} วัน` : (diff === 0 ? "วันนี้!" : "เริ่มค่ายแล้ว");
  }
}

function renderDashboardStats() {
  const total = appState.tasks.length;
  const done = appState.tasks.filter((t) => t.status === "done").length;
  const inProgress = appState.tasks.filter((t) => t.status === "in_progress").length;

  let avgProgress = 0;
  if (total > 0) {
    const sum = appState.tasks.reduce((acc, t) => {
      if (t.status === "done") return acc + 100;
      return acc + (Number(t.progress) || 0);
    }, 0);
    avgProgress = Math.round(sum / total);
  }

  const elProgress = document.getElementById("stat-overall-progress");
  const elProgressBar = document.getElementById("stat-overall-bar");
  const elTotal = document.getElementById("stat-total-tasks");
  const elDoneSub = document.getElementById("stat-done-sub");
  const elInProg = document.getElementById("stat-inprogress-tasks");
  const elMembers = document.getElementById("stat-member-count");

  if (elProgress) elProgress.textContent = `${avgProgress}%`;
  if (elProgressBar) elProgressBar.style.width = `${avgProgress}%`;
  if (elTotal) elTotal.textContent = `${total}`;
  if (elDoneSub) elDoneSub.textContent = `เสร็จสมบูรณ์ ${done} รายการ`;
  if (elInProg) elInProg.textContent = `${inProgress}`;
  if (elMembers) elMembers.textContent = `${appState.members.length || 6} คน`;
}

// ---------------------------------------------------------------------
// 4. แถบประกาศเลื่อน & เป้าหมายถัดไป (Next Milestone) — กรองเฉพาะงานที่ยังไม่ผ่านไป
// ---------------------------------------------------------------------
function getUpcomingEventsSorted() {
  return [...appState.events]
    .map((ev) => ({
      ...ev,
      daysDiff: getDaysDiffFromToday(ev.date)
    }))
    .filter((ev) => ev.daysDiff === null || ev.daysDiff >= 0)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

function renderAnnouncementMarquee() {
  const marqueeEl = document.getElementById("announcement-marquee-content");
  if (!marqueeEl) return;

  const upcoming = getUpcomingEventsSorted();
  if (upcoming.length === 0) {
    marqueeEl.innerHTML = `<span class="mx-4 text-slate-200">ไม่มีกำหนดการเร่งด่วนในช่วงนี้ • พร้อมลุยงานฝ่ายสถานที่และโสตทัศนูปกรณ์</span>`;
    return;
  }

  const itemsHtml = upcoming.slice(0, 6).map((ev) => {
    const shortDate = formatShortThaiDate(ev.date);
    const timeLabel = ev.time ? `(${ev.time})` : "(ทั้งวัน)";
    return `<span class="inline-flex items-center mx-6">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2"></span>
      <strong class="text-amber-300 mr-1.5">[${shortDate}]</strong>
      <span>${escapeHtml(ev.title)}</span>
      <span class="text-slate-300 ml-1.5 text-xs">${timeLabel}</span>
    </span>`;
  }).join(`<span class="text-emerald-700">|</span>`);

  marqueeEl.innerHTML = itemsHtml + itemsHtml;
}

function renderNextMilestone() {
  const titleEl = document.getElementById("next-milestone-title");
  const dateEl = document.getElementById("next-milestone-date");
  const badgeEl = document.getElementById("next-milestone-badge");
  if (!titleEl || !dateEl) return;

  const upcoming = getUpcomingEventsSorted();
  if (upcoming.length === 0) {
    titleEl.textContent = "ไม่มีกำหนดการถัดไปในระบบ";
    dateEl.textContent = "สามารถเพิ่มกำหนดการใหม่ได้จากปุ่มด้านล่าง";
    if (badgeEl) badgeEl.textContent = "ว่าง";
    return;
  }

  const next = upcoming[0];
  titleEl.textContent = next.title;
  const timeText = next.time ? ` • ${next.time}` : "";
  dateEl.textContent = `${formatThaiDate(next.date)}${timeText}`;

  if (badgeEl) {
    if (next.daysDiff === 0) {
      badgeEl.textContent = "วันนี้!";
      badgeEl.className = "px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200";
    } else if (next.daysDiff === 1) {
      badgeEl.textContent = "พรุ่งนี้";
      badgeEl.className = "px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200";
    } else {
      badgeEl.textContent = `อีก ${next.daysDiff} วัน`;
      badgeEl.className = "px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200";
    }
  }
}

// ---------------------------------------------------------------------
// 5. ระบบปฏิทิน (Calendar Grid) & รายการกำหนดการ (Planner) สไตล์ Google Calendar
// ---------------------------------------------------------------------
function getEventColorStyle(title = "") {
  const t = title.toLowerCase();
  // แยกสีตามประเภทกิจกรรม (เหมือน Color Tags ใน Google Calendar)
  if (t.includes("ค่าย") || t.includes("เตรียม") || t.includes("วันกลับ")) {
    return {
      pill: "bg-emerald-800 text-white border-emerald-900",
      dot: "bg-emerald-600",
      tag: "ช่วงค่าย"
    };
  }
  if (t.includes("ส่ง") || t.includes("เดดไลน์") || t.includes("ตรวจ") || t.includes("เปิดตัว")) {
    return {
      pill: "bg-rose-600 text-white border-rose-700",
      dot: "bg-rose-500",
      tag: "สำคัญ / เดดไลน์"
    };
  }
  return {
    pill: "bg-sky-700 text-white border-sky-800",
    dot: "bg-sky-600",
    tag: "ประชุม / ดำเนินงาน"
  };
}

function buildGoogleCalendarUrl(ev) {
  const d = normalizeDateOnly(ev.date);
  if (!d) return "https://calendar.google.com/calendar/r/eventedit";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const startStr = `${y}${m}${day}`;
  const nextDay = new Date(y, d.getMonth(), d.getDate() + 1);
  const endStr = `${nextDay.getFullYear()}${String(nextDay.getMonth() + 1).padStart(2, "0")}${String(nextDay.getDate()).padStart(2, "0")}`;

  const text = encodeURIComponent(`[RAKKAEW OPS] ${ev.title || "กำหนดการฝ่าย"}`);
  const details = encodeURIComponent(
    `${ev.desc || "กำหนดการฝ่ายสถานที่และโสตทัศนูปกรณ์ ค่ายรากแก้ว"}\nเวลา: ${ev.time || "ทั้งวัน"}`
  );
  const location = encodeURIComponent("โรงเรียนบรรหารแจ่มใสวิทยา 3 จ.สุพรรณบุรี");

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${startStr}/${endStr}&details=${details}&location=${location}`;
}

function renderCalendarGrid() {
  const gridBody = document.getElementById("calendar-grid-body");
  if (!gridBody) return;

  const year = appState.calendarYear;
  const month = appState.calendarMonth;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const now = new Date();
  const isCurrentMonthYear = now.getFullYear() === year && now.getMonth() === month;
  const todayDate = now.getDate();

  // จัดกลุ่มกิจกรรมตามวันที่ในเดือนที่เปิดดู
  const eventsByDay = {};
  appState.events.forEach((ev) => {
    const d = normalizeDateOnly(ev.date);
    if (d && d.getFullYear() === year && d.getMonth() === month) {
      const dayNum = d.getDate();
      if (!eventsByDay[dayNum]) eventsByDay[dayNum] = [];
      eventsByDay[dayNum].push(ev);
    }
  });

  let cellsHtml = "";
  const totalSlots = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  for (let slot = 0; slot < totalSlots; slot++) {
    const dayNum = slot - firstDay + 1;
    if (dayNum < 1 || dayNum > daysInMonth) {
      cellsHtml += `<div class="min-h-[88px] bg-slate-50/70 border-b border-r border-slate-100 p-2"></div>`;
      continue;
    }

    const isToday = isCurrentMonthYear && dayNum === todayDate;
    const dayEvents = eventsByDay[dayNum] || [];
    const hasCampTag = dayEvents.some((e) => (e.title || "").includes("ค่าย"));

    const cellHighlight = isToday
      ? "bg-emerald-50/50 ring-2 ring-inset ring-emerald-700"
      : "bg-white hover:bg-slate-50/80";

    const dayNumberBadge = isToday
      ? `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-800 text-white text-xs font-bold shadow-sm">${dayNum}</span>`
      : `<span class="text-xs font-semibold ${dayEvents.length ? "text-slate-800" : "text-slate-400"}">${dayNum}</span>`;

    const eventsBadgesHtml = dayEvents.map((ev) => {
      const style = getEventColorStyle(ev.title);
      return `<div class="mt-1 px-1.5 py-0.5 rounded text-[11px] font-semibold truncate border ${style.pill}" title="${escapeHtml(ev.title)}">
        ${escapeHtml(ev.title)}
      </div>`;
    }).join("");

    cellsHtml += `
      <div class="min-h-[88px] border-b border-r border-slate-100 p-2 transition ${cellHighlight}">
        <div class="flex items-center justify-between">
          ${dayNumberBadge}
          ${isToday ? `<span class="text-[10px] font-bold text-emerald-800">วันนี้</span>` : (hasCampTag ? `<span class="text-[10px] font-semibold text-emerald-700">ค่าย</span>` : "")}
        </div>
        <div class="mt-1 space-y-1">
          ${eventsBadgesHtml}
        </div>
      </div>
    `;
  }

  gridBody.innerHTML = cellsHtml;
}

function setPlannerViewMode(mode) {
  appState.plannerViewMode = mode;
  renderPlannerList();
}

function renderPlannerList() {
  const listEl = document.getElementById("planner-events-list");
  if (!listEl) return;

  // แยกกลุ่มรายการ: กำลังจะมาถึง (วันนี้ + อนาคต) vs ที่ผ่านมาแล้ว
  const allWithDiff = [...appState.events].map((ev) => ({
    ...ev,
    daysDiff: getDaysDiffFromToday(ev.date)
  }));

  const upcomingEvents = allWithDiff
    .filter((ev) => ev.daysDiff === null || ev.daysDiff >= 0)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const pastEvents = allWithDiff
    .filter((ev) => ev.daysDiff !== null && ev.daysDiff < 0)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const isPastMode = appState.plannerViewMode === "past";
  const displayList = isPastMode ? pastEvents : upcomingEvents;

  // แถบสลับโหมดด้านบนรายการ (กำลังจะมาถึง / ที่ผ่านมาแล้ว)
  const switcherHtml = `
    <div class="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-100">
      <div class="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
        <button type="button" onclick="setPlannerViewMode('upcoming')"
          class="px-2.5 py-1 rounded-md transition cursor-pointer ${!isPastMode ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-700"}">
          กำลังจะมาถึง (${upcomingEvents.length})
        </button>
        <button type="button" onclick="setPlannerViewMode('past')"
          class="px-2.5 py-1 rounded-md transition cursor-pointer ${isPastMode ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-700"}">
          ที่ผ่านมาแล้ว (${pastEvents.length})
        </button>
      </div>
    </div>
  `;

  if (displayList.length === 0) {
    listEl.innerHTML = switcherHtml + `
      <div class="text-center py-8 px-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-slate-400 text-xs">
        ${isPastMode ? "ยังไม่มีรายการกำหนดการที่ผ่านไปแล้ว" : "ไม่มีกำหนดการที่กำลังจะมาถึงในขณะนี้"}
      </div>
    `;
    return;
  }

  const cardsHtml = displayList.map((ev) => {
    const colorStyle = getEventColorStyle(ev.title);
    const gcalUrl = buildGoogleCalendarUrl(ev);

    // ป้ายบอกระยะเวลา (วันนี้!, พรุ่งนี้, อีก X วัน, หรือ ผ่านมา X วัน)
    let countdownBadge = "";
    if (ev.daysDiff === 0) {
      countdownBadge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">วันนี้!</span>`;
    } else if (ev.daysDiff === 1) {
      countdownBadge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">พรุ่งนี้</span>`;
    } else if (ev.daysDiff > 1) {
      countdownBadge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">อีก ${ev.daysDiff} วัน</span>`;
    } else if (ev.daysDiff < 0) {
      countdownBadge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-200 text-slate-600">ผ่านมา ${Math.abs(ev.daysDiff)} วัน</span>`;
    }

    const cardBg = isPastMode
      ? "bg-slate-50/80 border-slate-200 opacity-80"
      : "bg-emerald-50/40 border-emerald-100 hover:border-emerald-300";

    const deleteBtn = appState.isAuthenticated
      ? `<button type="button" onclick="deleteEventItem('${ev.id}')" class="text-xs text-rose-500 hover:text-rose-700 ml-2 cursor-pointer" title="ลบกำหนดการ">ลบ</button>`
      : "";

    return `
      <div class="p-3.5 rounded-xl border transition ${cardBg}">
        <div class="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
          <div class="flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full ${colorStyle.dot}"></span>
            <span class="font-medium text-emerald-900">${formatThaiDate(ev.date)}</span>
          </div>
          <div class="flex items-center gap-1">
            ${countdownBadge}
            <span class="text-[11px] text-slate-400 ml-1">${escapeHtml(ev.time || "ทั้งวัน")}</span>
          </div>
        </div>
        <div class="font-bold text-slate-900 text-sm leading-snug">${escapeHtml(ev.title)}</div>
        ${ev.desc ? `<p class="text-xs text-slate-500 mt-1 leading-relaxed">${escapeHtml(ev.desc)}</p>` : ""}
        <div class="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between">
          <a href="${gcalUrl}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:text-sky-900 transition">
            <span>📅 + Google Calendar</span>
          </a>
          ${deleteBtn}
        </div>
      </div>
    `;
  }).join("");

  listEl.innerHTML = switcherHtml + `<div class="space-y-2.5">${cardsHtml}</div>`;
}

// ---------------------------------------------------------------------
// 6. ระบบหมวดหมู่งานหลัก & งานย่อย (DIV-01 .. DIV-04)
// ---------------------------------------------------------------------
function renderTasksSection() {
  const container = document.getElementById("task-categories-container");
  if (!container) return;

  const categories = (typeof TASK_CATEGORIES !== "undefined") ? TASK_CATEGORIES : [
    { id: "DIV-01", title: "งานสำรวจสถานที่ & ประสานงานฝ่าย (PR & Survey)", desc: "รวบรวมความต้องการใช้ห้อง อุปกรณ์ไฟฟ้า และข้อกังวลจากทั้ง 7 ฝ่ายของค่าย" },
    { id: "DIV-02", title: "งานระบบโสตทัศนูปกรณ์ & เครื่องเสียง (Audio & Visual)", desc: "วางระบบเสียง ไมโครโฟน โปรเจกเตอร์ และคิวควบคุมเสียงตลอด 12 วัน" },
    { id: "DIV-03", title: "งานจัดเตรียมสถานที่ & ผังโซนกิจกรรม (Site Setup)", desc: "จัดวางผังห้องพัก ห้องประชุม จุดพยาบาล และป้ายบอกทางภายในโรงเรียน" },
    { id: "DIV-04", title: "งานซ่อมบำรุง & ความปลอดภัยหน้างาน (Safety & Logistics)", desc: "ตรวจสอบจุดเสี่ยง ไฟฟ้าสำรอง และดูแลความเรียบร้อยระหว่างดำเนินค่าย" }
  ];

  const html = categories.map((cat) => {
    const catTasks = appState.tasks.filter((t) => {
      const matchCat = (t.category || "DIV-01") === cat.id;
      const matchFilter = appState.taskFilter === "all" || (t.status || "pool") === appState.taskFilter;
      const matchQuery = !appState.searchQuery ||
        (t.title || "").toLowerCase().includes(appState.searchQuery) ||
        (t.assignee || "").toLowerCase().includes(appState.searchQuery);
      return matchCat && matchFilter && matchQuery;
    });

    const allCatTasks = appState.tasks.filter((t) => (t.category || "DIV-01") === cat.id);
    const catProgress = allCatTasks.length
      ? Math.round(allCatTasks.reduce((s, t) => s + (t.status === "done" ? 100 : (Number(t.progress) || 0)), 0) / allCatTasks.length)
      : 0;

    const isExpanded = !!appState.expandedCategories[cat.id];

    const subTasksHtml = catTasks.length
      ? catTasks.map((t) => renderSubTaskItem(t)).join("")
      : `<div class="text-xs text-slate-400 py-3 text-center">ไม่มีรายการงานย่อยในเงื่อนไขนี้</div>`;

    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs transition hover:border-slate-300">
        <div class="cursor-pointer" onclick="toggleCategoryExpand('${cat.id}')">
          <div class="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
            <span>${cat.id}</span>
            <span>${allCatTasks.length} งานย่อย</span>
          </div>
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-950 text-white flex items-center justify-center shrink-0 font-bold text-sm">
              ${cat.id.split("-")[1]}
            </div>
            <div>
              <h3 class="font-bold text-slate-900 text-base leading-snug">${escapeHtml(cat.title)}</h3>
              <p class="text-xs text-slate-500 mt-1">${escapeHtml(cat.desc)}</p>
            </div>
          </div>
          <div class="mt-4">
            <div class="flex justify-between text-xs font-semibold mb-1.5">
              <span class="text-slate-500">ความคืบหน้าหมวดนี้</span>
              <span class="text-slate-900">${catProgress}%</span>
            </div>
            <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-800 rounded-full transition-all duration-300" style="width: ${catProgress}%"></div>
            </div>
          </div>
        </div>

        <div class="${isExpanded ? "block" : "hidden"} mt-4 pt-4 border-t border-slate-100 space-y-2.5">
          ${subTasksHtml}
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = html;
}

function toggleCategoryExpand(catId) {
  appState.expandedCategories[catId] = !appState.expandedCategories[catId];
  renderTasksSection();
}

function renderSubTaskItem(task) {
  const statusMap = {
    pool: { label: "งานว่าง (Pool)", cls: "bg-slate-100 text-slate-600" },
    in_progress: { label: "กำลังทำ", cls: "bg-amber-100 text-amber-800" },
    done: { label: "เสร็จแล้ว", cls: "bg-emerald-100 text-emerald-800" }
  };
  const st = statusMap[task.status || "pool"] || statusMap.pool;
  const prog = task.status === "done" ? 100 : (Number(task.progress) || 0);

  return `
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
      <div class="min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${st.cls}">${st.label}</span>
          <span class="text-xs font-bold text-slate-800 truncate">${escapeHtml(task.title)}</span>
        </div>
        <div class="text-[11px] text-slate-500 mt-1">
          ผู้รับผิดชอบ: <strong>${escapeHtml(task.assignee || "ยังไม่ระบุ (Pool)")}</strong> • คืบหน้า ${prog}%
        </div>
      </div>
      ${appState.isAuthenticated ? `
        <button type="button" onclick="quickCycleTaskStatus('${task.id}')"
          class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 shrink-0 cursor-pointer">
          สลับสถานะ
        </button>
      ` : ""}
    </div>
  `;
}

// ---------------------------------------------------------------------
// 7. แท็บลิงก์ & เอกสาร และ ขอบเขตงาน & คู่มือ
// ---------------------------------------------------------------------
function renderLinksSection() {
  const container = document.getElementById("links-list-container");
  if (!container) return;
  if (!appState.links.length) {
    container.innerHTML = `<div class="text-xs text-slate-400 text-center py-6">ยังไม่มีลิงก์เอกสารในระบบ</div>`;
    return;
  }
  container.innerHTML = appState.links.map((item) => `
    <a href="${escapeHtml(item.url || "#")}" target="_blank" rel="noopener noreferrer"
      class="block p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-600 transition">
      <div class="font-bold text-sm text-slate-900">${escapeHtml(item.title)}</div>
      <div class="text-xs text-slate-500 mt-1">${escapeHtml(item.desc || item.url || "")}</div>
    </a>
  `).join("");
}

function renderScopeSection() {
  const container = document.getElementById("scope-list-container");
  if (!container) return;
  if (!appState.scopes.length) return;
  container.innerHTML = appState.scopes.map((sc) => `
    <div class="p-4 rounded-xl bg-white border border-slate-200">
      <div class="font-bold text-sm text-slate-900">${escapeHtml(sc.title)}</div>
      <p class="text-xs text-slate-600 mt-1 leading-relaxed">${escapeHtml(sc.detail || "")}</p>
    </div>
  `).join("");
}

// ---------------------------------------------------------------------
// 8. ฟังก์ชันจัดการข้อมูล Firebase (เพิ่ม/ลบ/อัปเดตสถานะในโหมดทีมงาน)
// ---------------------------------------------------------------------
function quickCycleTaskStatus(taskId) {
  if (!appState.isAuthenticated || typeof firebase === "undefined") return;
  const task = appState.tasks.find((t) => t.id === taskId);
  if (!task) return;

  const order = ["pool", "in_progress", "done"];
  const nextStatus = order[(order.indexOf(task.status || "pool") + 1) % order.length];
  const nextProgress = nextStatus === "done" ? 100 : (nextStatus === "in_progress" ? Math.max(Number(task.progress) || 25, 25) : 0);

  firebase.database().ref(`rakkaew_ops/tasks/${taskId}`).update({
    status: nextStatus,
    progress: nextProgress
  });
}

function deleteEventItem(eventId) {
  if (!appState.isAuthenticated || typeof firebase === "undefined") return;
  if (!confirm("ต้องการลบกำหนดการนี้ใช่หรือไม่?")) return;
  firebase.database().ref(`rakkaew_ops/events/${eventId}`).remove();
}

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
