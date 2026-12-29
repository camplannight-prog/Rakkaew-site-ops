/* =====================================================================
   RAKKAEW-OPS : แผนผังเฉพาะจุด โรงเรียนบรรหารแจ่มใสวิทยา 3 (ฉบับสรุปประธาน)
   ค่ายรากแก้ว • 19-30 พ.ค. 2570 | พื้นที่ 180 ไร่ | พิกัด 14.8380°N, 99.6923°E
   ===================================================================== */

const SCHOOL_BUILDINGS = {
  // --- ZONE A ---
  dome: {
    name: "โดมโรงเรียน (ZONE A)",
    category: "activity",
    badge: "พื้นที่รวมพล / โดม",
    desc: "พื้นที่รวมพลหลักฝั่งถนนหมายเลข 3502 อยู่ติดประตูหลัก (เข้า-ออก) และห้องน้ำครู WC-01",
    pin: [82, 295]
  },
  buddhist: {
    name: "อาคารพระพุทธ (ZONE A)",
    category: "special",
    badge: "อาคารกิจกรรมศาสนา",
    desc: "โซนหน้าโรงเรียน ติดถนนหน้าอาคารพระพุทธ มีห้องน้ำครู WC-01 ด้านบน และประตู 2 (จราจรได้) ด้านล่าง",
    pin: [82, 505]
  },

  // --- ZONE B ---
  b6: {
    name: "อาคารวิทย์ 6 (ZONE B)",
    category: "academic",
    badge: "อาคารเรียน / ปฏิบัติการ",
    desc: "อยู่ติดสนามฟุตบอล ด้านล่างมีห้องน้ำรวม ช/ญ (WC-02)",
    pin: [182, 130]
  },
  field: {
    name: "สนามฟุตบอล (ZONE B)",
    category: "activity",
    badge: "สนามกีฬา / กิจกรรมกลางแจ้ง",
    desc: "สนามฟุตบอลขนาดใหญ่โซนทิศตะวันออก ติดซอยบรรหารปันน้ำใจ",
    pin: [332, 115]
  },
  grandstand: {
    name: "อัฒจันทร์ (ZONE B)",
    category: "activity",
    badge: "อัฒจันทร์เชียร์",
    desc: "อัฒจันทร์ริมสนามฟุตบอล อยู่เหนือแนวอาคารเรียน 2–4",
    pin: [332, 212]
  },
  b1: {
    name: "อาคารเรียน 1 (ZONE B)",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนหลัก ด้านขวามีจุดห้องน้ำ WC-10 (หญิง) และ WC-11 (ชาย) ห่าง 1-2 ม.",
    pin: [176, 330]
  },
  b2: {
    name: "อาคารเรียน 2 (จุดปฐมพยาบาลหลัก)",
    category: "medical",
    badge: "จุดพยาบาลหลัก (+) • ตึก 2",
    desc: "ที่ตั้งจุดปฐมพยาบาลหลัก (+) ของค่ายรากแก้ว ด้านซ้ายติดห้องน้ำชาย WC-11",
    pin: [270, 330]
  },
  b3: {
    name: "อาคารเรียน 3 (ZONE B)",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "มุมบนขวามีห้องน้ำหญิง WC-05 และท้ายอาคารมีห้องน้ำหญิง WC-06",
    pin: [324, 330]
  },
  b4: {
    name: "อาคารเรียน 4 (ZONE B)",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "ท้ายอาคารด้านล่างมีห้องน้ำชาย WC-07",
    pin: [376, 330]
  },
  b5: {
    name: "อาคารเรียน 5 (ZONE B)",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนริมสุดติดเขต ZONE C และสวนหลังโรงเรียน (ฝั่งตรงข้ามมี WC-08, WC-09)",
    pin: [426, 330]
  },
  canteen: {
    name: "โรงอาหาร และ โซนร้านอาหาร (ZONE B)",
    category: "facility",
    badge: "โภชนาการ",
    desc: "พื้นที่รับประทานอาหารและโซนร้านอาหาร ด้านขวามีห้องน้ำชาย WC-03 (จุดบน) และห้องน้ำหญิง WC-04 (จุดล่าง)",
    pin: [204, 495]
  },
  hall1: {
    name: "ห้องประชุม (ZONE B)",
    category: "activity",
    badge: "หอประชุม",
    desc: "ห้องประชุมชั้นเดียว อยู่ติดโรงอาหารและหอประชุม 2 ชั้น",
    pin: [306, 495]
  },
  hall2: {
    name: "หอประชุม 2 ชั้น (ZONE B)",
    category: "activity",
    badge: "หอประชุมหลัก",
    desc: "หอประชุมขนาดใหญ่ 2 ชั้น สำหรับพิธีการและกิจกรรมรวม",
    pin: [364, 495]
  },
  band: {
    name: "ห้องวงโย (ZONE B)",
    category: "special",
    badge: "อาคารปฏิบัติการ",
    desc: "ห้องฝึกซ้อมวงโยธวาธิต โซนด้านล่างติดโรงอาหาร",
    pin: [192, 575]
  },
  workshop1: {
    name: "อาคารช่าง 1 (ZONE B)",
    category: "special",
    badge: "อาคารปฏิบัติการ",
    desc: "อาคารโรงฝึกงานช่าง หลังที่ 1",
    pin: [246, 575]
  },
  workshop2: {
    name: "อาคารช่าง 2 (ZONE B)",
    category: "special",
    badge: "อาคารปฏิบัติการ",
    desc: "อาคารโรงฝึกงานช่าง หลังที่ 2",
    pin: [300, 575]
  },

  // --- ZONE C & D ---
  gardenTop: {
    name: "สวนหลังโรงเรียน (โซนบน) • ZONE C-D",
    category: "garden",
    badge: "พื้นที่สีเขียว",
    desc: "สวนหลังโรงเรียนโซนบน ขอบซ้ายมีห้องน้ำหญิง WC-09 และห้องน้ำชาย WC-08",
    pin: [575, 195]
  },
  gardenBottom: {
    name: "สวนหลังโรงเรียน (โซนล่าง) • ZONE C-D",
    category: "garden",
    badge: "พื้นที่สีเขียว",
    desc: "สวนหลังโรงเรียนโซนล่าง ติดซอยบรรหารปันน้ำใจด้านล่าง",
    pin: [575, 470]
  },
  teacherHouse: {
    name: "บ้านพักครู (ZONE D)",
    category: "academic",
    badge: "โซนที่พักอาศัย",
    desc: "แนวบ้านพักครูตลอดแนวฝั่งขวา ติดซอยบรรหารปันน้ำใจ",
    pin: [702, 330]
  }
};

const WC_LIST = [
  { id: "WC-01", type: "teacher", tag: "ครู", desc: "ช/ญ — หน้าประตูหลักฝั่งพระพุทธ", x: 68, y: 418, color: "#9333ea" },
  { id: "WC-02", type: "unisex", tag: "ช/ญ", desc: "ช/ญ — ข้างอาคารวิทย์ 6", x: 208, y: 200, color: "#f59e0b" },
  { id: "WC-03", type: "male", tag: "ชาย", desc: "ชาย — โรงอาหาร (จุดบน)", x: 256, y: 465, color: "#0284c7" },
  { id: "WC-04", type: "female", tag: "หญิง", desc: "หญิง — โรงอาหาร (จุดล่าง)", x: 256, y: 495, color: "#db2777" },
  { id: "WC-05", type: "female", tag: "หญิง", desc: "หญิง — มุมบนขวาอาคารเรียน 3", x: 326, y: 242, color: "#db2777" },
  { id: "WC-06", type: "female", tag: "หญิง", desc: "หญิง — ท้ายอาคารเรียน 3", x: 306, y: 392, color: "#db2777" },
  { id: "WC-07", type: "male", tag: "ชาย", desc: "ชาย — ท้ายอาคารเรียน 4", x: 356, y: 392, color: "#0284c7" },
  { id: "WC-08", type: "male", tag: "ชาย", desc: "ชาย — ขอบสวนบน (หลังตึก 5 ล่าง)", x: 476, y: 288, color: "#0284c7" },
  { id: "WC-09", type: "female", tag: "หญิง", desc: "หญิง — ขอบสวนบน (หลังตึก 5 บน)", x: 476, y: 262, color: "#db2777" },
  { id: "WC-10", type: "female", tag: "หญิง", desc: "หญิง — ระหว่างตึก 1–2 (ติด WC-11)", x: 196, y: 315, color: "#db2777" },
  { id: "WC-11", type: "male", tag: "ชาย", desc: "ชาย — ระหว่างตึก 1–2 (ชิดตึก 2)", x: 224, y: 315, color: "#0284c7" }
];

window.initSchoolMap = function () {
  const container = document.getElementById("school-map-section");
  if (!container || container.dataset.rendered === "true") return;
  container.dataset.rendered = "true";

  const wcSvgBadges = WC_LIST.map((w) => `
    <g class="wc-marker cursor-pointer" data-wc="${w.id}" transform="translate(${w.x}, ${w.y})">
      <rect x="0" y="0" width="26" height="16" rx="4" fill="${w.color}" stroke="#ffffff" stroke-width="1.2"/>
      <text x="13" y="11" fill="#ffffff" font-size="7.5" font-weight="800" text-anchor="middle">${w.id.replace("WC-", "W")}</text>
    </g>
  `).join("");

  const wcRightList = WC_LIST.map((w) => `
    <button type="button" onclick="focusWC('${w.id}')" class="w-full flex items-center gap-2 text-left px-2 py-1.5 rounded-lg hover:bg-slate-100 transition text-[11px]">
      <span class="px-1.5 py-0.5 rounded text-white font-bold text-[10px] shrink-0" style="background:${w.color}">${w.id}</span>
      <span class="text-slate-600 truncate">${w.desc}</span>
    </button>
  `).join("");

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Header -->
      <div class="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#143628] text-white font-bold flex items-center justify-center shrink-0">RK</div>
          <div>
            <h2 class="text-base sm:text-lg font-bold text-slate-900">แผนผังเฉพาะจุด โรงเรียนบรรหารแจ่มใสวิทยา 3</h2>
            <p class="text-xs text-slate-500">ค่ายรากแก้ว • 19–30 พ.ค. 2570 • พื้นที่ 180 ไร่ • พิกัด: 14.8380°N, 99.6923°E</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" class="filter-btn active" data-filter="all">ทั้งหมด</button>
          <button type="button" class="filter-btn" data-filter="academic">อาคารเรียน</button>
          <button type="button" class="filter-btn" data-filter="activity">โดม/หอประชุม</button>
          <button type="button" class="filter-btn" data-filter="medical">จุดพยาบาล (+)</button>
          <button type="button" class="print-btn" onclick="window.print()">🖨️ ปริ้นผัง A4</button>
        </div>
      </div>

      <!-- Main Grid: Map Left + Summary/Legend/WC Right -->
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <!-- SVG Map (8 cols) -->
        <div class="xl:col-span-8 bg-white border border-slate-200 rounded-2xl p-3 space-y-2.5">
          <div class="map-viewport relative rounded-xl overflow-hidden border border-slate-300 bg-[#1e293b]" id="map-viewport">
            <svg id="school-svg" viewBox="0 0 740 625" xmlns="http://www.w3.org/2000/svg">
              <!-- ถนนรอบนอก (สีเทาเข้มตามแบบ PDF) -->
              <rect x="0" y="0" width="740" height="625" fill="#1f2937"/>
              <text x="16" y="315" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle" transform="rotate(-90 16 315)">ถนนหมายเลข 3502</text>
              <text x="380" y="19" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">ซอยบรรหารปันน้ำใจ</text>
              <text x="726" y="315" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle" transform="rotate(90 726 315)">ซอยบรรหารปันน้ำใจ</text>

              <!-- พื้นที่ภายในโรงเรียน -->
              <rect x="30" y="28" width="682" height="585" fill="#ffffff"/>

              <!-- เส้นแบ่ง ZONE A - D -->
              <g stroke="#cbd5e1" stroke-dasharray="4 4" stroke-width="1">
                <line x1="142" y1="28" x2="142" y2="613"/>
                <line x1="456" y1="28" x2="456" y2="613"/>
                <line x1="668" y1="28" x2="668" y2="613"/>
              </g>
              <g fill="#64748b" font-size="9.5" font-weight="700" text-anchor="middle">
                <text x="86" y="41">ZONE A</text>
                <text x="300" y="41">ZONE B</text>
                <text x="562" y="41">ZONE C</text>
                <text x="650" y="41">ZONE D</text>
              </g>

              <!-- ถนนภายในโรงเรียน (สีเทาเข้ม #374151) -->
              <g fill="#374151">
                <rect x="132" y="28" width="16" height="585"/>
                <rect x="448" y="48" width="14" height="565"/>
                <rect x="148" y="226" width="300" height="14"/>
                <rect x="30" y="412" width="420" height="16"/>
                <rect x="462" y="314" width="212" height="12"/>
              </g>
              <text x="140" y="520" fill="#e2e8f0" font-size="8.5" font-weight="600" text-anchor="middle" transform="rotate(-90 140 520)">ถนนหน้าอาคารพระพุทธ</text>

              <!-- เข็มทิศ (N ชี้ไปทางซ้ายตาม PDF) -->
              <g transform="translate(632, 82)">
                <circle cx="0" cy="0" r="20" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
                <polygon points="-14,0 3,-4 0,0 3,4" fill="#dc2626"/>
                <polygon points="3,-4 14,0 3,4 0,0" fill="#64748b"/>
                <text x="-26" y="3" fill="#0f172a" font-size="10" font-weight="900">N</text>
                <text x="24" y="3" fill="#64748b" font-size="8" font-weight="700">S</text>
                <text x="0" y="-23" fill="#64748b" font-size="8" font-weight="700" text-anchor="middle">E</text>
                <text x="0" y="29" fill="#64748b" font-size="8" font-weight="700" text-anchor="middle">W</text>
              </g>

              <!-- สวนหลังโรงเรียน (โซนบน & โซนล่าง) -->
              <g class="map-building" data-id="gardenTop" data-cat="garden">
                <rect class="bldg-roof" x="470" y="50" width="194" height="256" rx="8" fill="#a7f3d0" stroke="#34d399" stroke-width="1.5"/>
                <circle cx="515" cy="95" r="16" fill="#6ee7b7"/><circle cx="532" cy="108" r="13" fill="#34d399" opacity="0.6"/>
                <circle cx="622" cy="245" r="18" fill="#6ee7b7"/>
                <text x="567" y="178" fill="#065f46" font-size="13" font-weight="700" text-anchor="middle">สวนหลังโรงเรียน</text>
                <text x="567" y="195" fill="#047857" font-size="11" font-weight="600" text-anchor="middle">(โซนบน)</text>
              </g>

              <g class="map-building" data-id="gardenBottom" data-cat="garden">
                <rect class="bldg-roof" x="470" y="334" width="194" height="270" rx="8" fill="#a7f3d0" stroke="#34d399" stroke-width="1.5"/>
                <circle cx="515" cy="390" r="18" fill="#6ee7b7"/>
                <circle cx="615" cy="520" r="16" fill="#6ee7b7"/>
                <text x="567" y="468" fill="#065f46" font-size="13" font-weight="700" text-anchor="middle">สวนหลังโรงเรียน</text>
                <text x="567" y="485" fill="#047857" font-size="11" font-weight="600" text-anchor="middle">(โซนล่าง)</text>
              </g>

              <!-- บ้านพักครู -->
              <g class="map-building" data-id="teacherHouse" data-cat="academic">
                <rect class="bldg-roof" x="676" y="50" width="30" height="554" rx="6" fill="#2563eb"/>
                <text x="691" y="330" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 691 330)">บ้านพักครู</text>
              </g>

              <!-- โดมโรงเรียน + ประตูหลัก -->
              <g class="map-building" data-id="dome" data-cat="activity">
                <rect class="bldg-roof" x="46" y="168" width="72" height="236" rx="16" fill="#db2777"/>
                <text x="82" y="286" fill="#ffffff" font-size="14" font-weight="700" text-anchor="middle" transform="rotate(90 82 286)">โดมโรงเรียน</text>
                <rect x="44" y="392" width="76" height="16" rx="4" fill="#dc2626"/>
                <text x="82" y="403" fill="#ffffff" font-size="8.5" font-weight="700" text-anchor="middle">ประตูหลัก (เข้า-ออก)</text>
              </g>

              <!-- อาคารพระพุทธ + ประตู 2 -->
              <g class="map-building" data-id="buddhist" data-cat="special">
                <polygon points="82,438 42,472 122,472" fill="#ea580c"/>
                <rect class="bldg-roof" x="48" y="470" width="68" height="122" rx="4" fill="#ea580c"/>
                <text x="82" y="532" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 82 532)">อาคารพระพุทธ</text>
                <rect x="44" y="586" width="76" height="16" rx="4" fill="#0284c7"/>
                <text x="82" y="597" fill="#ffffff" font-size="8.5" font-weight="700" text-anchor="middle">ประตู 2 (จราจรได้)</text>
              </g>

              <!-- วิทย์ 6, สนามฟุตบอล, อัฒจันทร์ -->
              <g class="map-building" data-id="b6" data-cat="academic">
                <rect class="bldg-roof" x="158" y="50" width="44" height="156" rx="6" fill="#2563eb"/>
                <text x="180" y="128" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">วิทย์ 6</text>
              </g>

              <g class="map-building" data-id="field" data-cat="activity">
                <rect class="bldg-roof" x="218" y="50" width="222" height="140" rx="6" fill="#86efac" stroke="#22c55e" stroke-width="2"/>
                <rect x="226" y="58" width="206" height="124" fill="none" stroke="#ffffff" stroke-width="1.5"/>
                <line x1="329" y1="58" x2="329" y2="182" stroke="#ffffff" stroke-width="1.5"/>
                <circle cx="329" cy="120" r="20" fill="none" stroke="#ffffff" stroke-width="1.5"/>
                <text x="329" y="125" fill="#14532d" font-size="15" font-weight="800" text-anchor="middle">สนามฟุตบอล</text>
              </g>

              <g class="map-building" data-id="grandstand" data-cat="activity">
                <rect class="bldg-roof" x="272" y="196" width="114" height="22" rx="4" fill="#0f172a"/>
                <text x="329" y="211" fill="#ffffff" font-size="10.5" font-weight="700" text-anchor="middle">อัฒจันทร์</text>
              </g>

              <!-- อาคารเรียน 1 - 5 (จุดพยาบาลอยู่ที่ อาคาร 2) -->
              <g class="map-building" data-id="b1" data-cat="academic">
                <rect class="bldg-roof" x="156" y="256" width="38" height="134" rx="6" fill="#2563eb"/>
                <text x="175" y="318" fill="#ffffff" font-size="11" font-weight="700" text-anchor="middle">อาคาร</text>
                <text x="175" y="333" fill="#ffffff" font-size="12" font-weight="800" text-anchor="middle">1</text>
              </g>

              <g class="map-building" data-id="b2" data-cat="medical">
                <rect class="bldg-roof" x="252" y="256" width="42" height="134" rx="6" fill="#2563eb" stroke="#ef4444" stroke-width="2"/>
                <text x="273" y="302" fill="#ffffff" font-size="11" font-weight="700" text-anchor="middle">อาคาร</text>
                <text x="273" y="317" fill="#ffffff" font-size="12" font-weight="800" text-anchor="middle">2</text>
                <g transform="translate(273, 355)">
                  <circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>
                  <rect x="-3" y="-8" width="6" height="16" fill="#dc2626"/>
                  <rect x="-8" y="-3" width="16" height="6" fill="#dc2626"/>
                </g>
              </g>

              <g class="map-building" data-id="b3" data-cat="academic">
                <rect class="bldg-roof" x="304" y="256" width="40" height="134" rx="6" fill="#2563eb"/>
                <text x="324" y="318" fill="#ffffff" font-size="11" font-weight="700" text-anchor="middle">อาคาร</text>
                <text x="324" y="333" fill="#ffffff" font-size="12" font-weight="800" text-anchor="middle">3</text>
              </g>

              <g class="map-building" data-id="b4" data-cat="academic">
                <rect class="bldg-roof" x="354" y="256" width="40" height="134" rx="6" fill="#2563eb"/>
                <text x="374" y="318" fill="#ffffff" font-size="11" font-weight="700" text-anchor="middle">อาคาร</text>
                <text x="374" y="333" fill="#ffffff" font-size="12" font-weight="800" text-anchor="middle">4</text>
              </g>

              <g class="map-building" data-id="b5" data-cat="academic">
                <rect class="bldg-roof" x="404" y="256" width="40" height="134" rx="6" fill="#2563eb"/>
                <text x="424" y="318" fill="#ffffff" font-size="11" font-weight="700" text-anchor="middle">อาคาร</text>
                <text x="424" y="333" fill="#ffffff" font-size="12" font-weight="800" text-anchor="middle">5</text>
              </g>

              <!-- ระยะห่าง 1-2 ม. ระหว่างตึก 1-2 -->
              <rect x="202" y="286" width="42" height="16" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
              <text x="223" y="297" fill="#334155" font-size="8.5" font-weight="700" text-anchor="middle">1–2 ม.</text>

              <!-- โรงอาหาร, ห้องประชุม, หอประชุม 2 ชั้น -->
              <g class="map-building" data-id="canteen" data-cat="facility">
                <rect class="bldg-roof" x="158" y="444" width="90" height="58" rx="6" fill="#0284c7"/>
                <text x="203" y="477" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">โรงอาหาร</text>
                <rect x="158" y="506" width="90" height="26" rx="5" fill="#0369a1"/>
                <text x="203" y="523" fill="#ffffff" font-size="10.5" font-weight="600" text-anchor="middle">โซนร้านอาหาร</text>
              </g>

              <g class="map-building" data-id="hall1" data-cat="activity">
                <rect class="bldg-roof" x="286" y="444" width="48" height="88" rx="6" fill="#db2777"/>
                <text x="310" y="492" fill="#ffffff" font-size="10.5" font-weight="700" text-anchor="middle">ห้องประชุม</text>
              </g>

              <g class="map-building" data-id="hall2" data-cat="activity">
                <rect class="bldg-roof" x="342" y="444" width="54" height="88" rx="6" fill="#be185d"/>
                <text x="369" y="485" fill="#ffffff" font-size="10.5" font-weight="700" text-anchor="middle">หอประชุม</text>
                <text x="369" y="500" fill="#ffffff" font-size="10.5" font-weight="700" text-anchor="middle">2 ชั้น</text>
              </g>

              <!-- ห้องวงโย, อาคารช่าง 1, อาคารช่าง 2 -->
              <g class="map-building" data-id="band" data-cat="special">
                <rect class="bldg-roof" x="170" y="548" width="44" height="52" rx="6" fill="#2563eb"/>
                <text x="192" y="578" fill="#ffffff" font-size="10" font-weight="700" text-anchor="middle">ห้องวงโย</text>
              </g>

              <g class="map-building" data-id="workshop1" data-cat="special">
                <rect class="bldg-roof" x="222" y="548" width="48" height="52" rx="6" fill="#2563eb"/>
                <text x="246" y="572" fill="#ffffff" font-size="10" font-weight="700" text-anchor="middle">อาคารช่าง</text>
                <text x="246" y="585" fill="#ffffff" font-size="10" font-weight="700" text-anchor="middle">1</text>
              </g>

              <g class="map-building" data-id="workshop2" data-cat="special">
                <rect class="bldg-roof" x="278" y="548" width="48" height="52" rx="6" fill="#2563eb"/>
                <text x="302" y="572" fill="#ffffff" font-size="10" font-weight="700" text-anchor="middle">อาคารช่าง</text>
                <text x="302" y="585" fill="#ffffff" font-size="10" font-weight="700" text-anchor="middle">2</text>
              </g>

              <!-- จุดห้องน้ำ WC-01 ถึง WC-11 -->
              ${wcSvgBadges}

              <!-- หมุดเรดาร์ -->
              <g id="map-pin-marker" transform="translate(0, 0)">
                <circle class="pin-pulse-ring" cx="0" cy="0" r="12"/>
                <circle cx="0" cy="0" r="5" fill="#0f172a" stroke="#ffffff" stroke-width="1.5"/>
                <g class="pin-head-group">
                  <path d="M0,-6 C-8,-15 -11,-20 -11,-26 A11,11 0 1,1 11,-26 C11,-20 8,-15 0,-6 Z" fill="#0f172a" stroke="#ffffff" stroke-width="1.8"/>
                  <circle cx="0" cy="-26" r="4" fill="#ffffff"/>
                </g>
              </g>
            </svg>

            <!-- การ์ดเด้งแสดงรายละเอียดจุดที่คลิก -->
            <div class="building-card" id="building-card">
              <div class="card-header">
                <div>
                  <span class="card-badge" id="card-badge">หมวดหมู่</span>
                  <h3 class="card-title" id="card-title">ชื่ออาคาร</h3>
                </div>
                <button type="button" class="card-close" id="card-close">×</button>
              </div>
              <p class="card-desc" id="card-desc">รายละเอียด</p>
            </div>
          </div>

          <p class="text-[11px] text-slate-500 px-1">
            <strong>หมายเหตุ:</strong> เข็มทิศเหนือ (N) ชี้ไปทางซ้ายฝั่งถนนหมายเลข 3502 และโดมโรงเรียน • ประตูหลักเข้าเส้นหน้า WC-01 • ประตู 2 หลังอาคารพระพุทธรองรับการจราจร
          </p>
        </div>

        <!-- Right Panel: สรุปตัวเลขสำคัญ + Legend + รายการห้องน้ำ WC-01 ถึง WC-11 (4 cols) -->
        <div class="xl:col-span-4 space-y-3">
          <!-- สรุปตัวเลขสำคัญ -->
          <div class="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
            <h3 class="text-xs font-bold text-slate-900">สรุปตัวเลขสำคัญ</h3>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded-xl bg-blue-50/70 border border-blue-100">
                <div class="text-lg font-extrabold text-blue-700">14</div>
                <div class="text-[11px] text-slate-600">อาคาร/โซนใช้งานหลัก</div>
              </div>
              <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                <div class="text-lg font-extrabold text-amber-700">11</div>
                <div class="text-[11px] text-slate-600">จุดห้องน้ำทั้งหมด</div>
              </div>
              <div class="p-2.5 rounded-xl bg-rose-50/70 border border-rose-100">
                <div class="text-lg font-extrabold text-rose-700">1</div>
                <div class="text-[11px] text-slate-600">จุดพยาบาลหลัก (ตึก 2)</div>
              </div>
              <div class="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <div class="text-lg font-extrabold text-emerald-700">2</div>
                <div class="text-[11px] text-slate-600">ประตูเข้า-ออกหลัก</div>
              </div>
            </div>
          </div>

          <!-- สัญลักษณ์แผนที่ -->
          <div class="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
            <h3 class="text-xs font-bold text-slate-900">สัญลักษณ์แผนที่ (Legend)</h3>
            <div class="grid grid-cols-1 gap-1.5 text-[11px] text-slate-600">
              <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-[#2563eb] shrink-0"></span> อาคารเรียน / ปฏิบัติการ / บ้านพักครู</div>
              <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-[#db2777] shrink-0"></span> พื้นที่รวมพล / โดม / หอประชุม</div>
              <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-[#0284c7] shrink-0"></span> โรงอาหารและโซนร้านอาหาร</div>
              <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-[#db2777] shrink-0"></span> ห้องน้ำหญิง (WC-04, 05, 06, 09, 10)</div>
              <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-[#0284c7] shrink-0"></span> ห้องน้ำชาย (WC-03, 07, 08, 11)</div>
              <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-[#f59e0b] shrink-0"></span> ห้องน้ำชาย/หญิง (WC-02)</div>
              <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-[#9333ea] shrink-0"></span> ห้องน้ำครู ชาย/หญิง (WC-01)</div>
              <div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full bg-[#dc2626] shrink-0"></span> จุดพยาบาลหลัก (+) — อาคารเรียน 2</div>
            </div>
          </div>

          <!-- รายการห้องน้ำ (WC-01 ถึง WC-11) -->
          <div class="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
            <h3 class="text-xs font-bold text-slate-900">รายการห้องน้ำ (คลิกเพื่อปักหมุด)</h3>
            <div class="max-h-52 overflow-y-auto divide-y divide-slate-100">
              ${wcRightList}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  setupMapInteractions();
};

window.focusWC = function (wcId) {
  const w = WC_LIST.find((item) => item.id === wcId);
  const pinMarker = document.getElementById("map-pin-marker");
  const card = document.getElementById("building-card");
  if (!w || !pinMarker || !card) return;

  pinMarker.setAttribute("transform", `translate(${w.x + 13}, ${w.y + 8})`);
  pinMarker.classList.add("active");
  document.getElementById("card-badge").textContent = `ห้องน้ำ (${w.tag})`;
  document.getElementById("card-title").textContent = w.id;
  document.getElementById("card-desc").textContent = w.desc;
  card.classList.add("open");
};

function setupMapInteractions() {
  const svg = document.getElementById("school-svg");
  const buildings = document.querySelectorAll(".map-building");
  const wcMarkers = document.querySelectorAll(".wc-marker");
  const card = document.getElementById("building-card");
  const closeBtn = document.getElementById("card-close");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const pinMarker = document.getElementById("map-pin-marker");

  function clearSelection() {
    svg.classList.remove("has-selection");
    buildings.forEach((b) => b.classList.remove("selected"));
    card.classList.remove("open");
    if (pinMarker) pinMarker.classList.remove("active");
  }

  buildings.forEach((bldg) => {
    bldg.addEventListener("click", (e) => {
      e.stopPropagation();
      const data = SCHOOL_BUILDINGS[bldg.getAttribute("data-id")];
      if (!data) return;

      buildings.forEach((b) => b.classList.remove("selected"));
      svg.classList.add("has-selection");
      bldg.classList.add("selected");

      if (pinMarker && data.pin) {
        pinMarker.setAttribute("transform", `translate(${data.pin[0]}, ${data.pin[1]})`);
        pinMarker.classList.add("active");
      }

      document.getElementById("card-badge").textContent = data.badge;
      document.getElementById("card-title").textContent = data.name;
      document.getElementById("card-desc").textContent = data.desc;
      card.classList.add("open");
    });
  });

  wcMarkers.forEach((m) => {
    m.addEventListener("click", (e) => {
      e.stopPropagation();
      window.focusWC(m.getAttribute("data-wc"));
    });
  });

  svg.addEventListener("click", clearSelection);
  closeBtn.addEventListener("click", clearSelection);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      clearSelection();
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      if (filter === "all") {
        svg.classList.remove("has-filter");
        buildings.forEach((b) => b.classList.remove("dimmed", "highlighted"));
      } else {
        svg.classList.add("has-filter");
        buildings.forEach((b) => {
          const match = b.getAttribute("data-cat") === filter;
          b.classList.toggle("dimmed", !match);
          b.classList.toggle("highlighted", match);
        });
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.initSchoolMap) window.initSchoolMap();
});
