import { APP_CONFIG, thaiMonths, thaiShortMonths } from "./config.js";
import { state, saveData, initRealtimeSync } from "./state.js?=3";

// ==========================================
// 1. ระบบเอฟเฟกต์ธีมคริสต์มาส (หิมะตก & ปุ่มเปิด/ปิด)
// ==========================================
let snowEnabled = true;

function initSnowEffect() {
  const container = document.getElementById("snowContainer");
  if (!container || container.children.length > 0) return;

  const flakeCount = 28;
  for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    const size = (Math.random() * 4 + 3).toFixed(1);
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${(Math.random() * 100).toFixed(2)}vw`;
    flake.style.opacity = (Math.random() * 0.45 + 0.35).toFixed(2);
    flake.style.animationDuration = `${(Math.random() * 9 + 9).toFixed(1)}s`;
    flake.style.animationDelay = `${(-Math.random() * 14).toFixed(1)}s`;
    container.appendChild(flake);
  }
}

window.toggleSnow = function () {
  snowEnabled = !snowEnabled;
  const container = document.getElementById("snowContainer");
  const statusText = document.getElementById("snowStatusText");
  if (container) container.style.opacity = snowEnabled ? "1" : "0";
  if (statusText) statusText.innerText = snowEnabled ? "หิมะ: เปิดอยู่" : "หิมะ: ปิดอยู่";
};

// ==========================================
// 2. ฟังก์ชันวาดหน้าจอหลักทั้งหมด (Main Render)
// ==========================================
function renderAll() {
  try {
    renderCountdownAndMilestones();
    renderMarquee();
    updateKPIs();
    renderQuickLinks();
    renderHierarchy();
    renderCalendar();
    renderAgenda();
    if (window.lucide) {
      window.lucide.createIcons();
    }
  } catch (err) {
    console.error("Render error:", err);
  }
}

function getTodayMidnight() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// ==========================================
// 3. ตัวนับถอยหลัง & เป้าหมายถัดไป
// ==========================================
function renderCountdownAndMilestones() {
  const today = getTodayMidnight();
  const { year: sy, month: sm, day: sd } = APP_CONFIG.campStart;
  const { year: ey, month: em, day: ed } = APP_CONFIG.campEnd;
  const campStart = new Date(sy, sm, sd);
  const campEnd = new Date(ey, em, ed);
  const msPerDay = 1000 * 60 * 60 * 24;

  const valEl = document.getElementById("countdownValue");
  const subEl = document.getElementById("countdownSub");

  if (valEl && subEl) {
    if (today < campStart) {
      const diffDays = Math.ceil((campStart - today) / msPerDay);
      valEl.innerText = `อีก ${diffDays} วัน`;
      subEl.innerText = "ถึงวันเปิดค่าย (19 พ.ค. 70)";
    } else if (today <= campEnd) {
      const campDay = Math.floor((today - campStart) / msPerDay) + 1;
      valEl.innerText = `Day ${campDay} / 12`;
      subEl.innerText = "กำลังปฏิบัติงานช่วงค่ายจริง";
    } else {
      valEl.innerText = "เสร็จสิ้นภารกิจ";
      subEl.innerText = "ปิดค่ายรากแก้ว 2570 เรียบร้อย";
    }
  }

  const events = state.appData.events || [];
  const upcoming = [...events]
    .filter((ev) => {
      if (!ev.date) return false;
      const [y, m, d] = ev.date.split("-").map(Number);
      return new Date(y, m - 1, d) >= today;
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  const titleEl = document.getElementById("nextMilestoneTitle");
  const dateEl = document.getElementById("nextMilestoneDate");
  const badgeEl = document.getElementById("nextMilestoneBadge");

  if (titleEl && dateEl && badgeEl) {
    if (upcoming.length > 0) {
      const next = upcoming[0];
      const [y, m, d] = next.date.split("-").map(Number);
      const evDate = new Date(y, m - 1, d);
      const daysLeft = Math.ceil((evDate - today) / msPerDay);
      titleEl.innerText = next.title;
      dateEl.innerText = `${d} ${thaiMonths[m - 1]} ${y + 543}${next.time ? " • " + next.time : ""}`;
      badgeEl.innerText = daysLeft === 0 ? "วันนี้!" : `อีก ${daysLeft} วัน`;
    } else {
      titleEl.innerText = "ยังไม่มีกำหนดการถัดไปในปฏิทิน";
      dateEl.innerText = "คลิกเพื่อเปิดดูปฏิทินทั้งหมด";
      badgeEl.innerText = "ว่าง";
    }
  }
}

// ==========================================
// 4. ป้ายประกาศวิ่ง (Marquee Ticker)
// ==========================================
function renderMarquee() {
  const track = document.getElementById("marqueeTrack");
  if (!track) return;
  const today = getTodayMidnight();
  const sorted = [...(state.appData.events || [])].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.filter((ev) => {
    if (!ev.date) return false;
    const [y, m, d] = ev.date.split("-").map(Number);
    return new Date(y, m - 1, d) >= today;
  });

  const listToShow = upcoming.length > 0 ? upcoming : sorted;
  if (listToShow.length === 0) {
    track.innerHTML = `<span>🎄 ยังไม่มีรายการนัดหมายในปฏิทิน • กดปลดล็อกทีมงานเพื่อเพิ่มกำหนดการใหม่</span>`;
    return;
  }

  track.innerHTML = listToShow
    .map((ev) => {
      const [y, m, d] = ev.date.split("-").map(Number);
      const dateLabel = `${d} ${thaiShortMonths[m - 1]} ${(y + 543).toString().slice(-2)}`;
      const dotColor = ev.type === "camp" ? "text-emerald-400" : ev.type === "survey" ? "text-sky-400" : "text-amber-300";
      return `<span class="inline-flex items-center gap-1.5"><span class="${dotColor} font-bold">● [${dateLabel}]</span> <span class="font-medium text-white">${ev.title}</span>${ev.time ? `<span class="text-emerald-200/70">(${ev.time})</span>` : ""}</span>`;
    })
    .join('<span class="text-emerald-700">|</span>');
}

// ==========================================
// 5. แท็บลิงก์ & เอกสาร (แถบแนวนอนเรียงชั้น)
// ==========================================
function renderQuickLinks() {
  const container = document.getElementById("quickLinksContainer");
  if (!container) return;
  const links = state.appData.quickLinks || [];

  if (links.length === 0) {
    container.innerHTML = `
      <div class="glass-card rounded-xl p-8 text-center text-slate-400 text-xs sm:text-sm">
        ยังไม่มีรายการลิงก์ในระบบ • กดปุ่ม <strong>"ปลดล็อกทีมงาน"</strong> เพื่อเพิ่มแถบลิงก์เอกสาร
      </div>
    `;
    return;
  }

  container.innerHTML = links
    .map((ql) => {
      const editBtn = state.isAdmin
        ? `<button type="button" onclick="event.preventDefault(); event.stopPropagation(); openQuickLinkModal('${ql.id}')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-medium flex items-center gap-1 shrink-0 transition" title="แก้ไขหรือลบแถบลิงก์">
            <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">แก้ไข</span>
          </button>`
        : "";

      return `
        <a href="${ql.url}" target="_blank" rel="noopener noreferrer" class="glass-card rounded-xl p-4 sm:px-5 sm:py-4 hover:border-emerald-600/60 hover:shadow-md transition flex items-center justify-between gap-4 group">
          <div class="flex items-center space-x-3.5 min-w-0">
            <div class="w-11 h-11 rounded-xl bg-[#143628] group-hover:bg-red-700 text-white flex items-center justify-center shrink-0 transition">
              <i data-lucide="${ql.icon || "link"}" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0">
              <h3 class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-800 truncate transition">${ql.title}</h3>
              <p class="text-[11px] sm:text-xs text-slate-400 truncate mt-0.5">${ql.url}</p>
            </div>
          </div>
          <div class="flex items-center space-x-2 shrink-0">
            ${editBtn}
            <div class="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-500 group-hover:text-emerald-700 flex items-center justify-center transition">
              <i data-lucide="external-link" class="w-4 h-4"></i>
            </div>
          </div>
        </a>
      `;
    })
    .join("");
}

window.openQuickLinkModal = function (qlId = null) {
  if (!state.isAdmin) return;
  state.selectedQuickLinkId = qlId;
  const delBtn = document.getElementById("qlDeleteBtn");

  if (qlId) {
    const ql = (state.appData.quickLinks || []).find((item) => item.id === qlId);
    document.getElementById("qlModalHeading").innerText = "แก้ไขแถบลิงก์";
    document.getElementById("qlTitle").value = ql.title;
    document.getElementById("qlUrl").value = ql.url;
    document.getElementById("qlIcon").value = ql.icon || "link";
    delBtn.classList.remove("hidden");
    delBtn.classList.add("flex");
  } else {
    document.getElementById("qlModalHeading").innerText = "เพิ่มแถบลิงก์ใหม่";
    document.getElementById("qlTitle").value = "";
    document.getElementById("qlUrl").value = "";
    document.getElementById("qlIcon").value = "file-spreadsheet";
    delBtn.classList.add("hidden");
    delBtn.classList.remove("flex");
  }

  const modal = document.getElementById("quickLinkModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  if (window.lucide) window.lucide.createIcons();
};

window.closeQuickLinkModal = function () {
  const modal = document.getElementById("quickLinkModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

window.saveQuickLink = function () {
  const title = document.getElementById("qlTitle").value.trim();
  const url = document.getElementById("qlUrl").value.trim();
  const icon = document.getElementById("qlIcon").value;
  if (!title || !url) return alert("กรุณากรอกชื่อหัวข้อและ URL ลิงก์ครับ");

  if (!state.appData.quickLinks) state.appData.quickLinks = [];
  const payload = {
    id: state.selectedQuickLinkId || "ql-" + Date.now(),
    title,
    url,
    icon
  };

  if (state.selectedQuickLinkId) {
    const idx = state.appData.quickLinks.findIndex((item) => item.id === state.selectedQuickLinkId);
    if (idx !== -1) state.appData.quickLinks[idx] = payload;
  } else {
    state.appData.quickLinks.push(payload);
  }

  saveData();
  closeQuickLinkModal();
};

window.deleteCurrentQuickLink = function () {
  if (!state.selectedQuickLinkId) return;
  if (confirm("ยืนยันการลบแถบลิงก์นี้ใช่หรือไม่?")) {
    state.appData.quickLinks = (state.appData.quickLinks || []).filter((item) => item.id !== state.selectedQuickLinkId);
    saveData();
    closeQuickLinkModal();
  }
};

// ==========================================
// 6. การคำนวณ KPI & โครงสร้างงาน (Hierarchy)
// ==========================================
function updateKPIs() {
  const tasks = state.appData.tasks || [];
  const total = tasks.length;
  const completed = tasks.filter((t) => Number(t.progress) === 100).length;
  const inProgress = tasks.filter((t) => Number(t.progress) > 0 && Number(t.progress) < 100).length;
  const avgProgress = total === 0 ? 0 : Math.round(tasks.reduce((sum, t) => sum + Number(t.progress), 0) / total);

  document.getElementById("kpiOverall").innerText = `${avgProgress}%`;
  document.getElementById("kpiOverallBar").style.width = `${avgProgress}%`;
  document.getElementById("kpiTotalTasks").innerText = total;
  document.getElementById("kpiCompletedText").innerText = `เสร็จสมบูรณ์ ${completed} รายการ`;
  document.getElementById("kpiInProgress").innerText = inProgress;
}

window.setTaskStatusFilter = function (status) {
  state.taskStatusFilter = status;
  ["all", "open", "progress", "done"].forEach((s) => {
    const btn = document.getElementById(`filter-${s}`);
    if (!btn) return;
    if (s === status) {
      btn.className = "px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#143628] text-white whitespace-nowrap transition";
    } else {
      btn.className = "px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 whitespace-nowrap transition";
    }
  });
  renderHierarchy();
  if (window.lucide) window.lucide.createIcons();
};

window.handleTaskFilterChange = function () {
  renderHierarchy();
  if (window.lucide) window.lucide.createIcons();
};

window.selectCategory = function (catId) {
  state.currentCategoryId = catId;
  renderHierarchy();
  if (window.lucide) window.lucide.createIcons();
};

function renderTaskCardHTML(task, showCategoryTag = false) {
  const prog = Number(task.progress);
  const cat = (state.appData.categories || []).find((c) => c.id === task.catId);
  const statusBadge =
    prog === 100
      ? `<span class="text-[11px] font-medium px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">เสร็จสมบูรณ์</span>`
      : prog > 0
      ? `<span class="text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">กำลังดำเนินการ</span>`
      : `<span class="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">รอดำเนินการ</span>`;

  const catBadge = showCategoryTag && cat ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-[#143628] text-white">${cat.code}</span>` : "";

  const editTag = state.isAdmin
    ? `<span class="text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded flex items-center gap-1"><i data-lucide="edit-2" class="w-3 h-3"></i>แก้ไข / ปรับ %</span>`
    : task.link
    ? `<span class="text-[11px] text-emerald-700 flex items-center space-x-1 font-medium"><i data-lucide="file-spreadsheet" class="w-3.5 h-3.5"></i><span>มีไฟล์แนบ</span></span>`
    : "";

  return `
    <div onclick="openDetailModal('${task.id}')" class="glass-card rounded-xl p-5 hover:border-emerald-600/50 transition cursor-pointer flex flex-col justify-between space-y-4">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            ${catBadge}
            ${statusBadge}
          </div>
          ${editTag}
        </div>
        <h4 class="font-bold text-slate-900 text-sm sm:text-base">${task.title}</h4>
        <p class="text-xs text-slate-500 mt-1.5 line-clamp-2">${task.desc}</p>
      </div>

      <div class="space-y-2 pt-2 border-t border-slate-100">
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500 flex items-center space-x-1">
            <i data-lucide="user" class="w-3.5 h-3.5"></i>
            <span>${task.assignee}</span>
          </span>
          <span class="font-bold text-slate-900">${prog}%</span>
        </div>
        <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div class="bg-emerald-700 h-full rounded-full transition-all duration-300" style="width: ${prog}%"></div>
        </div>
      </div>
    </div>
  `;
}

function renderHierarchy() {
  const container = document.getElementById("hierarchyContainer");
  const breadcrumb = document.getElementById("breadcrumb");
  const hint = document.getElementById("hierarchyHint");
  if (!container || !breadcrumb || !hint) return;

  const searchQuery = (document.getElementById("taskSearchInput")?.value || "").trim().toLowerCase();
  const isFiltering = searchQuery !== "" || state.taskStatusFilter !== "all";
  const categories = state.appData.categories || [];
  const tasks = state.appData.tasks || [];

  if (isFiltering) {
    let filtered = tasks.filter((t) => {
      if (state.currentCategoryId && t.catId !== state.currentCategoryId) return false;
      const matchesQuery =
        !searchQuery ||
        t.title.toLowerCase().includes(searchQuery) ||
        t.desc.toLowerCase().includes(searchQuery) ||
        t.assignee.toLowerCase().includes(searchQuery);
      if (!matchesQuery) return false;

      const prog = Number(t.progress);
      if (state.taskStatusFilter === "open") return t.assignee.includes("ยังไม่ระบุ") || t.assignee.trim() === "";
      if (state.taskStatusFilter === "progress") return prog > 0 && prog < 100;
      if (state.taskStatusFilter === "done") return prog === 100;
      return true;
    });

    hint.innerText = `พบรายการที่ตรงเงื่อนไข ${filtered.length} งาน`;
    breadcrumb.innerHTML = `
      <button onclick="resetFilters()" class="text-emerald-700 hover:text-emerald-800 font-medium flex items-center space-x-1 transition">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
        <span>ล้างตัวกรอง (กลับหน้าหมวดหลัก)</span>
      </button>
      <span class="text-slate-300">/</span>
      <span class="font-semibold text-slate-900">ผลการกรองงาน (${filtered.length} รายการ)</span>
    `;

    if (filtered.length === 0) {
      container.innerHTML = `<div class="col-span-2 text-center py-12 text-slate-400 text-sm">ไม่พบรายการงานที่ตรงกับคำค้นหาหรือตัวกรองนี้</div>`;
      return;
    }

    container.innerHTML = filtered.map((task) => renderTaskCardHTML(task, true)).join("");
    return;
  }

  if (!state.currentCategoryId) {
    hint.innerText = "คลิกที่หมวดงานเพื่อเปิดดูรายการด้านใน";
    breadcrumb.innerHTML = `
      <span class="font-semibold text-slate-900 flex items-center space-x-1">
        <i data-lucide="home" class="w-3.5 h-3.5 text-emerald-700"></i>
        <span>หมวดหมู่งานหลักทั้งหมด (${categories.length} หมวด)</span>
      </span>
    `;

    container.innerHTML = categories
      .map((cat) => {
        const catTasks = tasks.filter((t) => t.catId === cat.id);
        const catProgress =
          catTasks.length === 0 ? 0 : Math.round(catTasks.reduce((s, t) => s + Number(t.progress), 0) / catTasks.length);

        return `
          <div onclick="selectCategory('${cat.id}')" class="glass-card rounded-xl p-5 hover:border-emerald-600/60 hover:shadow-md transition cursor-pointer group flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded bg-slate-100 text-slate-600 group-hover:bg-emerald-50 group-hover:text-emerald-800 transition">
                  ${cat.code}
                </span>
                <span class="text-xs font-semibold text-slate-500">${catTasks.length} งานย่อย</span>
              </div>
              <div class="flex items-start space-x-3">
                <div class="p-2.5 rounded-lg bg-[#143628] text-white group-hover:bg-red-700 transition shrink-0">
                  <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 text-sm sm:text-base group-hover:text-emerald-800 transition">${cat.title}</h3>
                  <p class="text-xs text-slate-500 mt-1 line-clamp-2">${cat.desc}</p>
                </div>
              </div>
            </div>

            <div class="mt-5 pt-3 border-t border-slate-100">
              <div class="flex justify-between text-xs mb-1.5">
                <span class="text-slate-500 font-medium">ความคืบหน้าหมวดนี้</span>
                <span class="font-bold text-slate-900">${catProgress}%</span>
              </div>
              <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div class="bg-emerald-700 h-full rounded-full transition-all duration-300" style="width: ${catProgress}%"></div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  } else {
    const cat = categories.find((c) => c.id === state.currentCategoryId);
    const catTasks = tasks.filter((t) => t.catId === state.currentCategoryId);
    hint.innerText = state.isAdmin ? "คลิกที่การ์ดเพื่อแก้ไขข้อมูลหรือปรับ %" : "คลิกที่การ์ดเพื่อดูรายละเอียดและเปิดเอกสาร";

    breadcrumb.innerHTML = `
      <button onclick="selectCategory(null)" class="text-slate-500 hover:text-emerald-700 flex items-center space-x-1 transition">
        <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
        <span>กลับไปหน้าหมวดหลัก</span>
      </button>
      <span class="text-slate-300">/</span>
      <span class="font-semibold text-slate-900 truncate">${cat ? cat.title : ""}</span>
    `;

    if (catTasks.length === 0) {
      container.innerHTML = `<div class="col-span-2 text-center py-12 text-slate-400 text-sm">ยังไม่มีรายการงานย่อยในหมวดนี้</div>`;
      return;
    }

    container.innerHTML = catTasks.map((task) => renderTaskCardHTML(task, false)).join("");
  }
}

window.resetFilters = function () {
  const searchInput = document.getElementById("taskSearchInput");
  if (searchInput) searchInput.value = "";
  state.currentCategoryId = null;
  setTaskStatusFilter("all");
};

// ==========================================
// 7. ปฏิทิน & Planner (อัปเกรด Google Calendar Style + กรองรายการย้อนหลัง)
// ==========================================
function initCalendarSelectors() {
  const mSelect = document.getElementById("calMonthSelect");
  if (mSelect && mSelect.options.length === 0) {
    mSelect.innerHTML = thaiMonths.map((m, idx) => `<option value="${idx}">${m}</option>`).join("");
  }
  if (mSelect) mSelect.value = state.viewMonth;

  const ySelect = document.getElementById("calYearSelect");
  if (ySelect) {
    // ตรวจสอบว่าใน dropdown ปี มีปีปัจจุบันอยู่ครบหรือไม่ ถ้าขาดให้เติมให้อัตโนมัติ
    const currentYear = new Date().getFullYear();
    const existingYears = Array.from(ySelect.options).map((opt) => Number(opt.value));
    if (!existingYears.includes(currentYear)) {
      const opt = document.createElement("option");
      opt.value = currentYear;
      opt.text = `พ.ศ. ${currentYear + 543}`;
      ySelect.insertBefore(opt, ySelect.firstChild);
    }
    ySelect.value = state.viewYear;

    // เพิ่มปุ่มลัด "วันนี้" ข้างตัวเลือกปี (สไตล์ Google Calendar)
    if (ySelect.parentElement && !document.getElementById("calTodayJumpBtn")) {
      const todayBtn = document.createElement("button");
      todayBtn.id = "calTodayJumpBtn";
      todayBtn.type = "button";
      todayBtn.innerText = "วันนี้";
      todayBtn.className =
        "px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition cursor-pointer";
      todayBtn.onclick = window.jumpToTodayMonth;
      ySelect.parentElement.appendChild(todayBtn);
    }
  }
}

window.jumpToTodayMonth = function () {
  const now = new Date();
  state.viewYear = now.getFullYear();
  state.viewMonth = now.getMonth();
  renderCalendar();
  if (window.lucide) window.lucide.createIcons();
};

window.handleMonthYearChange = function () {
  state.viewMonth = Number(document.getElementById("calMonthSelect").value);
  state.viewYear = Number(document.getElementById("calYearSelect").value);
  renderCalendar();
  if (window.lucide) window.lucide.createIcons();
};

window.changeMonth = function (delta) {
  state.viewMonth += delta;
  if (state.viewMonth > 11) {
    state.viewMonth = 0;
    state.viewYear++;
  }
  if (state.viewMonth < 0) {
    state.viewMonth = 11;
    state.viewYear--;
  }
  renderCalendar();
  if (window.lucide) window.lucide.createIcons();
};

window.jumpToCampMonth = function () {
  state.viewYear = APP_CONFIG.campStart.year;
  state.viewMonth = APP_CONFIG.campStart.month;
  renderCalendar();
  if (window.lucide) window.lucide.createIcons();
};

function buildGoogleCalendarLink(ev) {
  if (!ev.date) return "https://calendar.google.com/calendar/r/eventedit";
  const [y, m, d] = ev.date.split("-").map(Number);
  const startStr = `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}`;
  const nextDate = new Date(y, m - 1, d + 1);
  const endStr = `${nextDate.getFullYear()}${String(nextDate.getMonth() + 1).padStart(2, "0")}${String(nextDate.getDate()).padStart(2, "0")}`;

  const title = encodeURIComponent(`[RAKKAEW OPS] ${ev.title}`);
  const details = encodeURIComponent(
    `${ev.note ? ev.note + "\n" : ""}เวลา: ${ev.time || "ทั้งวัน"}\nฝ่ายสถานที่และโสตทัศนูปกรณ์ ค่ายรากแก้ว`
  );
  const location = encodeURIComponent("โรงเรียนบรรหารแจ่มใสวิทยา 3 จ.สุพรรณบุรี");
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}&location=${location}`;
}

function renderCalendar() {
  initCalendarSelectors();
  const grid = document.getElementById("calendarGrid");
  if (!grid) return;

  const firstDay = new Date(state.viewYear, state.viewMonth, 1).getDay();
  const daysInMonth = new Date(state.viewYear, state.viewMonth + 1, 0).getDate();
  const events = state.appData.events || [];

  const now = new Date();
  const isThisMonthYear = now.getFullYear() === state.viewYear && now.getMonth() === state.viewMonth;
  const todayDayNum = now.getDate();

  let cells = "";
  for (let i = 0; i < firstDay; i++) {
    cells += `<div class="h-16 sm:h-20 rounded-lg bg-slate-50/60"></div>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${state.viewYear}-${String(state.viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const isToday = isThisMonthYear && d === todayDayNum;
    const isCampPeriod =
      state.viewYear === APP_CONFIG.campStart.year &&
      state.viewMonth === APP_CONFIG.campStart.month &&
      d >= APP_CONFIG.campStart.day &&
      d <= APP_CONFIG.campEnd.day;
    const dayEvents = events.filter((e) => e.date === dateStr);

    let bgClass = "bg-white border-slate-200/80 hover:border-slate-400";
    if (isToday) {
      bgClass = "bg-emerald-50/60 border-2 border-[#143628] shadow-xs";
    } else if (isCampPeriod) {
      bgClass = "bg-emerald-50/80 border-emerald-300 hover:border-emerald-500";
    }

    const dayNumberHTML = isToday
      ? `<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#143628] text-white text-[11px] font-bold">${d}</span>`
      : `<span class="text-xs font-semibold ${isCampPeriod ? "text-emerald-900" : "text-slate-700"}">${d}</span>`;

    const tagRightHTML = isToday
      ? '<span class="text-[9px] text-[#143628] font-bold">วันนี้</span>'
      : isCampPeriod
      ? '<span class="hidden sm:inline text-[9px] text-emerald-700 font-bold">ค่าย</span>'
      : "";

    const badges = dayEvents
      .map((ev) => {
        const dot =
          ev.type === "camp"
            ? "bg-emerald-700 text-white"
            : ev.type === "survey"
            ? "bg-blue-600 text-white"
            : "bg-amber-500 text-slate-950";
        return `<div onclick="event.stopPropagation(); openEventModal('${ev.id}')" class="text-[10px] px-1.5 py-0.5 rounded truncate font-medium ${dot}">${ev.title}</div>`;
      })
      .join("");

    cells += `
      <div onclick="handleDateClick('${dateStr}')" class="h-16 sm:h-20 p-1.5 rounded-lg border ${bgClass} transition cursor-pointer flex flex-col justify-between overflow-hidden">
        <div class="flex items-center justify-between">
          ${dayNumberHTML}
          ${tagRightHTML}
        </div>
        <div class="space-y-0.5 overflow-y-auto">
          ${badges}
        </div>
      </div>
    `;
  }
  grid.innerHTML = cells;
}

window.setAgendaFilter = function (mode) {
  state.agendaFilter = mode;
  renderAgenda();
  if (window.lucide) window.lucide.createIcons();
};

function renderAgenda() {
  const list = document.getElementById("agendaList");
  if (!list) return;

  const today = getTodayMidnight();
  const msPerDay = 1000 * 60 * 60 * 24;
  const allEvents = [...(state.appData.events || [])].filter((ev) => ev.date);

  const upcomingEvents = allEvents
    .filter((ev) => {
      const [y, m, d] = ev.date.split("-").map(Number);
      return new Date(y, m - 1, d) >= today;
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  const pastEvents = allEvents
    .filter((ev) => {
      const [y, m, d] = ev.date.split("-").map(Number);
      return new Date(y, m - 1, d) < today;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const isPastMode = state.agendaFilter === "past";
  const targetList = isPastMode ? pastEvents : upcomingEvents;

  // ปุ่มสลับมุมมองด้านบนรายการ (กำลังจะมาถึง / ที่ผ่านมาแล้ว)
  const filterHeaderHTML = `
    <div class="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
      <div class="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] font-semibold">
        <button type="button" onclick="setAgendaFilter('upcoming')"
          class="px-2.5 py-1 rounded-md transition cursor-pointer ${!isPastMode ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-700"}">
          กำลังจะมาถึง (${upcomingEvents.length})
        </button>
        <button type="button" onclick="setAgendaFilter('past')"
          class="px-2.5 py-1 rounded-md transition cursor-pointer ${isPastMode ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-700"}">
          ที่ผ่านมาแล้ว (${pastEvents.length})
        </button>
      </div>
    </div>
  `;

  if (targetList.length === 0) {
    list.innerHTML =
      filterHeaderHTML +
      `<p class="text-xs text-slate-400 text-center py-6">${
        isPastMode ? "ยังไม่มีกำหนดการที่ผ่านไปแล้ว" : "ไม่มีกำหนดการที่กำลังจะมาถึง"
      }</p>`;
    return;
  }

  const cardsHTML = targetList
    .map((ev) => {
      const [y, m, d] = ev.date.split("-").map(Number);
      const evDate = new Date(y, m - 1, d);
      const diffDays = Math.round((evDate - today) / msPerDay);
      const thaiDate = `${d} ${thaiMonths[m - 1]} ${y + 543}`;

      let countdownPill = "";
      if (diffDays === 0) {
        countdownPill = `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold">วันนี้!</span>`;
      } else if (diffDays === 1) {
        countdownPill = `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">พรุ่งนี้</span>`;
      } else if (diffDays > 1) {
        countdownPill = `<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-semibold">อีก ${diffDays} วัน</span>`;
      } else {
        countdownPill = `<span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 text-[10px] font-medium">ผ่านมา ${Math.abs(diffDays)} วัน</span>`;
      }

      const badgeColor = isPastMode
        ? "border-l-slate-400 bg-slate-50/70 opacity-80"
        : ev.type === "camp"
        ? "border-l-emerald-600 bg-emerald-50/50"
        : ev.type === "survey"
        ? "border-l-blue-600 bg-blue-50/40"
        : "border-l-amber-500 bg-amber-50/40";

      const gcalLink = buildGoogleCalendarLink(ev);

      return `
        <div onclick="openEventModal('${ev.id}')" class="p-3 rounded-lg border border-slate-200 border-l-4 ${badgeColor} hover:shadow-xs transition cursor-pointer">
          <div class="flex items-center justify-between gap-1 text-[11px] text-slate-500 font-medium">
            <span>${thaiDate}</span>
            <div class="flex items-center gap-1.5">
              ${countdownPill}
              <span>${ev.time || ""}</span>
            </div>
          </div>
          <h4 class="text-xs sm:text-sm font-bold text-slate-900 mt-1">${ev.title}</h4>
          ${ev.note ? `<p class="text-[11px] text-slate-600 mt-1 line-clamp-2">${ev.note}</p>` : ""}
          <div class="mt-2 pt-1.5 border-t border-slate-200/60 flex items-center justify-between">
            <a href="${gcalLink}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()"
              class="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:text-sky-900 transition">
              <i data-lucide="calendar-plus" class="w-3.5 h-3.5"></i>
              <span>+ Google Calendar</span>
            </a>
            ${state.isAdmin ? `<span class="text-[10px] text-amber-700 font-medium">แตะเพื่อแก้ไข</span>` : ""}
          </div>
        </div>
      `;
    })
    .join("");

  list.innerHTML = filterHeaderHTML + cardsHTML;
}

window.handleDateClick = function (dateStr) {
  if (!state.isAdmin) return;
  openEventModal(null, dateStr);
};

window.openEventModal = function (eventId = null, presetDate = "") {
  if (!state.isAdmin) {
    alert("กรุณากดปุ่ม 'ปลดล็อกทีมงาน' มุมขวาบนก่อนเพิ่มหรือแก้ไขกำหนดการครับ");
    return;
  }
  state.selectedEventId = eventId;
  const delBtn = document.getElementById("evDeleteBtn");

  if (eventId) {
    const ev = (state.appData.events || []).find((e) => e.id === eventId);
    document.getElementById("eventModalHeading").innerText = "แก้ไขกำหนดการ";
    document.getElementById("evTitle").value = ev.title;
    document.getElementById("evDate").value = ev.date;
    document.getElementById("evTime").value = ev.time || "";
    document.getElementById("evType").value = ev.type;
    document.getElementById("evNote").value = ev.note || "";
    delBtn.classList.remove("hidden");
    delBtn.classList.add("flex");
  } else {
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    document.getElementById("eventModalHeading").innerText = "เพิ่มกำหนดการใหม่";
    document.getElementById("evTitle").value = "";
    document.getElementById("evDate").value = presetDate || todayStr;
    document.getElementById("evTime").value = "";
    document.getElementById("evType").value = "meeting";
    document.getElementById("evNote").value = "";
    delBtn.classList.add("hidden");
    delBtn.classList.remove("flex");
  }

  const modal = document.getElementById("eventModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  if (window.lucide) window.lucide.createIcons();
};

window.closeEventModal = function () {
  const modal = document.getElementById("eventModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

window.saveEvent = function () {
  const title = document.getElementById("evTitle").value.trim();
  const date = document.getElementById("evDate").value;
  if (!title || !date) return alert("กรุณาระบุหัวข้อและวันที่ครับ");

  if (!state.appData.events) state.appData.events = [];
  const payload = {
    id: state.selectedEventId || "ev-" + Date.now(),
    title,
    date,
    time: document.getElementById("evTime").value.trim(),
    type: document.getElementById("evType").value,
    note: document.getElementById("evNote").value.trim()
  };

  if (state.selectedEventId) {
    const idx = state.appData.events.findIndex((e) => e.id === state.selectedEventId);
    if (idx !== -1) state.appData.events[idx] = payload;
  } else {
    state.appData.events.push(payload);
    const [y, m] = date.split("-");
    state.viewYear = Number(y);
    state.viewMonth = Number(m) - 1;
  }

  saveData();
  closeEventModal();
};

window.deleteCurrentEvent = function () {
  if (!state.selectedEventId) return;
  if (confirm("ยืนยันการลบกำหนดการนี้ใช่หรือไม่?")) {
    state.appData.events = (state.appData.events || []).filter((e) => e.id !== state.selectedEventId);
    saveData();
    closeEventModal();
  }
};

// ==========================================
// 8. การสลับแท็บ & จัดการ Modals งานย่อย
// ==========================================
window.switchTab = function (tabName) {
  ["projects", "calendar", "links", "scope"].forEach((t) => {
    const view = document.getElementById(`view-${t}`);
    const btn = document.getElementById(`tab-${t}`);
    if (view) view.classList.add("hidden");
    if (btn) {
      btn.classList.remove("tab-active");
      btn.classList.add("text-slate-700");
    }
  });
  const activeView = document.getElementById(`view-${tabName}`);
  const activeBtn = document.getElementById(`tab-${tabName}`);
  if (activeView) activeView.classList.remove("hidden");
  if (activeBtn) {
    activeBtn.classList.add("tab-active");
    activeBtn.classList.remove("text-slate-700");
  }
};

window.openDetailModal = function (taskId) {
  state.selectedTaskId = taskId;
  const task = (state.appData.tasks || []).find((t) => t.id === taskId);
  if (!task) return;
  const cat = (state.appData.categories || []).find((c) => c.id === task.catId);

  document.getElementById("modalCategoryBadge").innerText = cat ? cat.code : "TASK";
  document.getElementById("modalTitle").innerText = task.title;
  document.getElementById("modalDesc").innerText = task.desc;
  document.getElementById("modalAssignee").innerText = task.assignee;
  document.getElementById("modalProgressText").innerText = `${task.progress}%`;

  const linkBox = document.getElementById("modalLinkBox");
  const linkBtn = document.getElementById("modalExternalLink");
  if (task.link && task.link.trim() !== "") {
    linkBox.classList.remove("hidden");
    linkBtn.href = task.link;
  } else {
    linkBox.classList.add("hidden");
  }

  const editSection = document.getElementById("modalAdminEdit");
  if (state.isAdmin) {
    editSection.classList.remove("hidden");
    document.getElementById("editTitle").value = task.title;
    document.getElementById("editCatId").innerHTML = (state.appData.categories || [])
      .map((c) => `<option value="${c.id}" ${c.id === task.catId ? "selected" : ""}>${c.title}</option>`)
      .join("");
    document.getElementById("editDesc").value = task.desc;
    document.getElementById("editAssignee").value = task.assignee;
    syncProgressSlider(task.progress);
    document.getElementById("editLink").value = task.link || "";
  } else {
    editSection.classList.add("hidden");
  }

  const modal = document.getElementById("detailModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  if (window.lucide) window.lucide.createIcons();
};

window.syncProgressSlider = function (val) {
  const v = Math.min(100, Math.max(0, Number(val)));
  document.getElementById("editProgressSlider").value = v;
  document.getElementById("editProgressLabel").innerText = `${v}%`;
};

window.closeDetailModal = function () {
  const modal = document.getElementById("detailModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

window.saveTaskEdit = function () {
  const task = (state.appData.tasks || []).find((t) => t.id === state.selectedTaskId);
  if (!task) return;

  const newTitle = document.getElementById("editTitle").value.trim();
  if (!newTitle) return alert("ชื่องานย่อยห้ามเว้นว่างครับ");

  task.title = newTitle;
  task.catId = document.getElementById("editCatId").value;
  task.desc = document.getElementById("editDesc").value.trim() || "ไม่มีรายละเอียดเพิ่มเติม";
  task.assignee = document.getElementById("editAssignee").value.trim() || "ยังไม่ระบุ (รอหยิบงาน)";
  task.progress = Number(document.getElementById("editProgressSlider").value);
  task.link = document.getElementById("editLink").value.trim();

  saveData();
  closeDetailModal();
};

window.deleteCurrentTask = function () {
  const task = (state.appData.tasks || []).find((t) => t.id === state.selectedTaskId);
  if (!task) return;
  if (confirm(`ยืนยันการลบการ์ดงาน "${task.title}" ใช่หรือไม่?\n(การลบนี้ไม่สามารถย้อนกลับได้)`)) {
    state.appData.tasks = (state.appData.tasks || []).filter((t) => t.id !== state.selectedTaskId);
    saveData();
    closeDetailModal();
  }
};

// ==========================================
// 9. ระบบยืนยันตัวตนทีมงาน (Admin Auth)
// ==========================================
window.handleAuthClick = function () {
  if (state.isAdmin) {
    state.isAdmin = false;
    updateAdminUI();
    renderAll();
    return;
  }
  const modal = document.getElementById("adminModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.getElementById("passcodeInput").focus();
};

window.closeAdminModal = function () {
  const modal = document.getElementById("adminModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

window.verifyPasscode = function () {
  const input = document.getElementById("passcodeInput").value.trim();
  if (input === APP_CONFIG.adminPasscode) {
    state.isAdmin = true;
    document.getElementById("passcodeInput").value = "";
    closeAdminModal();
    updateAdminUI();
    renderAll();
  } else {
    alert("รหัสผ่านไม่ถูกต้องครับ");
  }
};

function updateAdminUI() {
  const badge = document.getElementById("adminBadge");
  const controls = document.getElementById("adminControls");
  const calBtn = document.getElementById("calAddInlineBtn");
  const qlBtn = document.getElementById("addQuickLinkBtn");
  const btnText = document.getElementById("authBtnText");

  if (state.isAdmin) {
    badge.classList.remove("hidden");
    badge.classList.add("flex");
    controls.classList.remove("hidden");
    controls.classList.add("flex");
    calBtn.classList.remove("hidden");
    qlBtn.classList.remove("hidden");
    qlBtn.classList.add("flex");
    btnText.innerText = "ออกจากโหมดแก้ไข";
  } else {
    badge.classList.add("hidden");
    badge.classList.remove("flex");
    controls.classList.add("hidden");
    controls.classList.remove("flex");
    calBtn.classList.add("hidden");
    qlBtn.classList.add("hidden");
    qlBtn.classList.remove("flex");
    btnText.innerText = "ปลดล็อกทีมงาน";
  }
}

window.openNewTaskModal = function () {
  const select = document.getElementById("newCatId");
  select.innerHTML = (state.appData.categories || []).map((c) => `<option value="${c.id}">${c.title}</option>`).join("");
  if (state.currentCategoryId) select.value = state.currentCategoryId;
  const modal = document.getElementById("newTaskModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

window.closeNewTaskModal = function () {
  const modal = document.getElementById("newTaskModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

window.createNewTask = function () {
  const title = document.getElementById("newTitle").value.trim();
  if (!title) return alert("กรุณากรอกชื่องานย่อยครับ");

  if (!state.appData.tasks) state.appData.tasks = [];
  state.appData.tasks.push({
    id: "t-" + Date.now(),
    catId: document.getElementById("newCatId").value,
    title,
    desc: document.getElementById("newDesc").value.trim() || "ไม่มีรายละเอียดเพิ่มเติม",
    assignee: document.getElementById("newAssignee").value.trim() || "ยังไม่ระบุ (รอหยิบงาน)",
    progress: Math.min(100, Math.max(0, Number(document.getElementById("newProgress").value))),
    link: document.getElementById("newLink").value.trim()
  });

  saveData();
  closeNewTaskModal();
  document.getElementById("newTitle").value = "";
  document.getElementById("newDesc").value = "";
  document.getElementById("newAssignee").value = "";
  document.getElementById("newLink").value = "";
};

// ==========================================
// 10. เริ่มต้นระบบทั้งหมดเมื่อโหลดหน้าเว็บ
// ==========================================
initSnowEffect();
renderAll();
initRealtimeSync(renderAll);
