/* =====================================================================
   RAKKAEW-OPS : ฐานข้อมูลอาคาร & แผนผัง 2.5D (ARCHITECTURAL MINIMAL UI)
   ===================================================================== */

const SCHOOL_BUILDINGS = {
  // --- โซนอาคารเรียน ---
  b1: {
    name: "อาคารเรียน 1",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนหลักโซนหน้า ภายในอาคารเรียนมีห้องน้ำให้บริการ",
    pin: [224, 300],
    driveLink: "" // <-- วางลิงก์โฟลเดอร์ Google Drive ของอาคารเรียน 1 ตรงนี้
  },
  b2: {
    name: "อาคารเรียน 2",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนหลักโซนกลาง ภายในอาคารเรียนมีห้องน้ำให้บริการ",
    pin: [288, 300],
    driveLink: ""
  },
  b3: {
    name: "อาคารเรียน 3 (จุดปฐมพยาบาล)",
    category: "medical",
    badge: "อาคารเรียน + จุดพยาบาล",
    desc: "มีจุดปฐมพยาบาลหลัก (+) ตั้งอยู่ และมีห้องน้ำภายในอาคาร",
    pin: [350, 300],
    driveLink: ""
  },
  b4: {
    name: "อาคารเรียน 4",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนหลัก ภายในอาคารเรียนมีห้องน้ำให้บริการ",
    pin: [410, 300],
    driveLink: ""
  },
  b5: {
    name: "อาคารเรียน 5",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนโซนติดสวนหลังโรงเรียน ภายในอาคารเรียนมีห้องน้ำ",
    pin: [466, 300],
    driveLink: ""
  },
  b6: {
    name: "อาคารวิทยาศาสตร์ 6",
    category: "academic",
    badge: "อาคารเรียน / ปฏิบัติการ",
    desc: "อาคารวิทยาศาสตร์ อยู่ติดกับสนามฟุตบอลและจุดห้องน้ำภายนอก",
    pin: [220, 115],
    driveLink: ""
  },

  // --- โซนกิจกรรมและกีฬา ---
  dome: {
    name: "โดมโรงเรียน",
    category: "activity",
    badge: "ลานกิจกรรมในร่ม",
    desc: "อาคารโดมหลังคาโค้งขนาดใหญ่ ฝั่งถนนหมายเลข 3502 เหมาะสำหรับรวมพลและจัดกิจกรรม",
    pin: [123, 284],
    driveLink: ""
  },
  field: {
    name: "สนามฟุตบอล",
    category: "activity",
    badge: "สนามกีฬา",
    desc: "สนามหญ้าขนาดใหญ่โซนทิศตะวันออก",
    pin: [367, 120],
    driveLink: ""
  },
  grandstand: {
    name: "อัฒจันทร์",
    category: "activity",
    badge: "อัฒจันทร์เชียร์",
    desc: "อัฒจันทร์คอนกรีตขั้นบันไดริมสนามฟุตบอล",
    pin: [366, 210],
    driveLink: ""
  },

  // --- โซนโภชนาการและหอประชุม ---
  canteen: {
    name: "โรงอาหาร และ ร้านอาหาร",
    category: "facility",
    badge: "โภชนาการ",
    desc: "พื้นที่รับประทานอาหารและโซนร้านค้าย่อย อยู่ใกล้ห้องน้ำ 2 จุด",
    pin: [241, 444],
    driveLink: ""
  },
  hall1: {
    name: "ห้องประชุม (ชั้นเดียว)",
    category: "activity",
    badge: "หอประชุม",
    desc: "อาคารห้องประชุมหลังที่ 1 อยู่ติดกับโรงอาหาร",
    pin: [331, 445],
    driveLink: ""
  },
  hall2: {
    name: "ห้องประชุม 2 ชั้น",
    category: "activity",
    badge: "หอประชุม",
    desc: "อาคารห้องประชุมขนาดใหญ่ 2 ชั้น",
    pin: [379, 443],
    driveLink: ""
  },

  // --- โซนอาคารเฉพาะทาง ---
  buddhist: {
    name: "อาคารพุทธ",
    category: "special",
    badge: "อาคารกิจกรรมศาสนา",
    desc: "อาคารหลังคาทรงจั่วสีส้มอิฐ โซนด้านหน้าฝั่งถนน 3502",
    pin: [100, 472],
    driveLink: ""
  },
  band: {
    name: "ห้องวงโยธวาธิต",
    category: "special",
    badge: "ดนตรี / วงโยฯ",
    desc: "อาคารฝึกซ้อมวงโยธวาธิต โซนด้านล่างซ้าย",
    pin: [225, 542],
    driveLink: ""
  },
  workshop1: {
    name: "อาคารช่าง (หลังที่ 1)",
    category: "special",
    badge: "อาคารปฏิบัติการช่าง",
    desc: "อาคารโรงฝึกงานช่าง หลังกลาง",
    pin: [265, 541],
    driveLink: ""
  },
  workshop2: {
    name: "อาคารช่าง (หลังที่ 2)",
    category: "special",
    badge: "อาคารปฏิบัติการช่าง",
    desc: "อาคารโรงฝึกงานช่าง หลังริมขวา",
    pin: [297, 541],
    driveLink: ""
  },

  // --- โซนที่พักและพื้นที่สีเขียว ---
  teacherHouse: {
    name: "บ้านพักครู",
    category: "facility",
    badge: "โซนที่พักอาศัย",
    desc: "กลุ่มบ้านพักครูแนวยาวติดซอยบรรหารปันน้ำใจ",
    pin: [1020, 310],
    driveLink: ""
  },
  garden: {
    name: "สวนหลังโรงเรียน (รวมพื้นที่ตกสำรวจ)",
    category: "unexplored",
    badge: "พื้นที่สีเขียว / ตกสำรวจ",
    desc: "พื้นที่สวนขนาดใหญ่ด้านหลัง (จุดสีเขียวเข้มคือพื้นที่ตกสำรวจที่ต้องระมัดระวังเป็นพิเศษ)",
    pin: [755, 315],
    driveLink: ""
  },

  // --- จุดบริการ (ห้องน้ำ / ป้อมยาม) ---
  wc_all: {
    name: "จุดห้องน้ำภายนอกอาคาร (7 จุด)",
    category: "wc",
    badge: "ห้องน้ำ (WC)",
    desc: "ห้องน้ำภายนอกกระจายตามจุดสำคัญ: ข้างอาคารวิทย์ 6, หลังอัฒจันทร์, ด้านล่างอาคารเรียน 3-4, ข้างโรงอาหาร (2 จุด) และทางเข้าสวนหลังโรงเรียน",
    pin: [294, 424],
    driveLink: ""
  },
  guard: {
    name: "ป้อมยาม / จุดคัดกรอง",
    category: "facility",
    badge: "จุดรักษาความปลอดภัย",
    desc: "จุดตรวจคนเข้า-ออกหลักบริเวณถนนทางเข้าโรงเรียน",
    pin: [173, 429],
    driveLink: ""
  }
};

// ฟังก์ชันวาดแผนผัง 2.5D โทนสถาปัตยกรรมเรียบง่าย + ระบบปักหมุดเรดาร์
function initSchoolMap() {
  const container = document.getElementById("school-map-section");
  if (!container) return;

  container.innerHTML = `
    <div class="map-header">
      <div class="map-title-group">
        <h2>🗺️ แผนผังโรงเรียนอนุบาลด่านช้าง (2.5D Architectural Map)</h2>
        <p>พื้นที่ 180 ไร่ • แตะที่อาคารเพื่อปักหมุดดูข้อมูลและเปิดอัลบั้มภาพถ่ายหน้างาน</p>
      </div>
      <div class="map-controls">
        <button class="filter-btn active" data-filter="all">ทั้งหมด</button>
        <button class="filter-btn" data-filter="academic">อาคารเรียน</button>
        <button class="filter-btn" data-filter="wc">ห้องน้ำ (WC)</button>
        <button class="filter-btn" data-filter="medical">จุดพยาบาล (+)</button>
        <button class="filter-btn" data-filter="unexplored">พื้นที่ตกสำรวจ</button>
        <button class="print-btn" onclick="window.print()">🖨️ ปริ้นผัง A4</button>
      </div>
    </div>

    <div class="map-viewport" id="map-viewport">
      <svg id="school-svg" viewBox="0 0 1100 620" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- ลายหญ้าสนามฟุตบอลโทนมินิมอล -->
          <pattern id="pitchStripes" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="10" height="20" fill="#e2f5ea" fill-opacity="0.6"/>
            <rect x="10" width="10" height="20" fill="#d1fae5" fill-opacity="0.6"/>
          </pattern>
        </defs>

        <!-- พื้นหลังรอบนอก -->
        <rect x="0" y="0" width="1100" height="620" fill="#f1f5f9"/>

        <!-- พื้นหลังบริเวณโรงเรียน (การ์ดสีขาวขอบเทาอ่อนเรียบง่าย) -->
        <rect x="35" y="35" width="1015" height="550" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

        <!-- ถนนหลักภายนอก (โทนเทาอ่อนสะอาดตา ไม่มีเส้นจราจร) -->
        <rect x="0" y="0" width="35" height="620" fill="#e2e8f0"/>
        <text x="18" y="310" fill="#475569" font-size="13" font-weight="700" text-anchor="middle" transform="rotate(-90 18 310)">ถนนหมายเลข 3502</text>

        <rect x="35" y="0" width="1065" height="35" fill="#e2e8f0"/>
        <text x="680" y="22" fill="#334155" font-size="14" font-weight="700" text-anchor="middle">ซอยบรรหารปันน้ำใจ</text>

        <rect x="1050" y="35" width="50" height="585" fill="#e2e8f0"/>
        <text x="1075" y="330" fill="#334155" font-size="14" font-weight="700" text-anchor="middle" transform="rotate(90 1075 330)">ซอยบรรหารปันน้ำใจ</text>

        <!-- เข็มทิศมินิมอล (ทิศเหนือชี้ไปทางซ้ายตามต้นฉบับ) -->
        <g transform="translate(975, 72)">
          <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <polygon points="-16,0 4,-5 0,0 4,5" fill="#0f172a"/>
          <polygon points="4,-5 16,0 4,5 0,0" fill="#cbd5e1"/>
          <text x="-32" y="4" fill="#0f172a" font-size="13" font-weight="900">N</text>
        </g>

        <!-- =========================================================
             โครงข่ายถนนคอนกรีตภายในโรงเรียน (สีเทาคอนกรีตอ่อน เรียบเนียน)
             ========================================================= -->
        <g fill="#cbd5e1">
          <rect x="185" y="45" width="16" height="530"/>
          <rect x="495" y="75" width="16" height="500"/>
          <rect x="201" y="210" width="294" height="16"/>
          <rect x="45" y="385" width="450" height="14"/>
          <rect x="255" y="226" width="12" height="159"/>
          <rect x="315" y="226" width="12" height="159"/>
          <rect x="201" y="495" width="215" height="14"/>
          <rect x="402" y="399" width="14" height="110"/>
          <rect x="511" y="315" width="495" height="12"/>
        </g>

        <!-- =========================================================
             1. สวนหลังโรงเรียน & พื้นที่ตกสำรวจ (โทนเขียวซอฟต์พาสเทล)
             ========================================================= -->
        <g class="map-building" data-id="garden" data-cat="unexplored">
          <rect class="bldg-roof" x="515" y="45" width="485" height="265" rx="8" fill="#ecfdf5" stroke="#d1fae5" stroke-width="1.5"/>
          <rect class="bldg-roof" x="515" y="332" width="485" height="240" rx="8" fill="#ecfdf5" stroke="#d1fae5" stroke-width="1.5"/>

          <!-- จุดพื้นที่ตกสำรวจ (โทนเทา-เขียวเข้มมินิมอล) -->
          <rect x="695" y="332" width="22" height="22" rx="3" fill="#334155" stroke="#ffffff" stroke-width="1.5"/>
          <rect x="422" y="425" width="22" height="20" rx="3" fill="#334155" stroke="#ffffff" stroke-width="1.5"/>
          <rect x="424" y="450" width="26" height="20" rx="3" fill="#334155" stroke="#ffffff" stroke-width="1.5"/>
          <rect x="460" y="458" width="20" height="38" rx="3" fill="#334155" stroke="#ffffff" stroke-width="1.5"/>
          <rect x="352" y="542" width="32" height="24" rx="3" fill="#334155" stroke="#ffffff" stroke-width="1.5"/>

          <!-- พุ่มไม้สถาปัตยกรรม 2.5D -->
          <g fill="#bbf7d0">
            <circle cx="580" cy="110" r="14"/><circle cx="592" cy="116" r="11"/>
            <circle cx="880" cy="140" r="16"/><circle cx="895" cy="148" r="12"/>
            <circle cx="620" cy="460" r="15"/><circle cx="635" cy="465" r="11"/>
            <circle cx="910" cy="490" r="16"/><circle cx="895" cy="498" r="12"/>
          </g>
          <text x="755" y="185" fill="#15803d" font-size="16" font-weight="700" text-anchor="middle">สวนหลังโรงเรียน</text>
          <text x="755" y="455" fill="#15803d" font-size="16" font-weight="700" text-anchor="middle">สวนหลังโรงเรียน</text>
          <text x="755" y="478" fill="#475569" font-size="12" font-weight="600" text-anchor="middle">(จุดสีเทาเข้ม = พื้นที่ตกสำรวจ)</text>
        </g>

        <!-- =========================================================
             2. บ้านพักครู (โทนโมโนโครมเทาอ่อน Slate)
             ========================================================= -->
        <g class="map-building" data-id="teacherHouse" data-cat="facility">
          <rect x="1008" y="52" width="32" height="522" rx="4" fill="#cbd5e1"/>
          <rect class="bldg-roof" x="1004" y="46" width="32" height="522" rx="4" fill="#64748b" stroke="#e2e8f0" stroke-width="1"/>
          <text x="1020" y="310" fill="#ffffff" font-size="13" font-weight="700" text-anchor="middle" transform="rotate(90 1020 310)">บ้านพักครู</text>
        </g>

        <!-- =========================================================
             3. โดมโรงเรียน (โครงสร้างหลังคาโค้งโทนเทา-โรสพาสเทลเรียบหรู)
             ========================================================= -->
        <g class="map-building" data-id="dome" data-cat="activity">
          <rect x="96" y="215" width="62" height="152" rx="18" fill="#cbd5e1"/>
          <rect class="bldg-roof" x="92" y="208" width="62" height="152" rx="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
          <path d="M92,238 Q123,228 154,238 M92,268 Q123,258 154,268 M92,298 Q123,288 154,298 M92,328 Q123,318 154,328" stroke="#94a3b8" stroke-width="1.5" fill="none"/>
          <text x="123" y="288" fill="#1e293b" font-size="14" font-weight="700" text-anchor="middle" transform="rotate(90 123 288)">โดมโรงเรียน</text>
        </g>

        <!-- =========================================================
             4. สนามฟุตบอล & อัฒจันทร์
             ========================================================= -->
        <g class="map-building" data-id="field" data-cat="activity">
          <rect class="bldg-roof" x="255" y="48" width="225" height="145" rx="6" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5"/>
          <rect x="255" y="48" width="225" height="145" rx="6" fill="url(#pitchStripes)"/>
          <rect x="263" y="55" width="209" height="131" fill="none" stroke="#ffffff" stroke-width="1.8"/>
          <line x1="367" y1="55" x2="367" y2="186" stroke="#ffffff" stroke-width="1.8"/>
          <circle cx="367" cy="120" r="22" fill="none" stroke="#ffffff" stroke-width="1.8"/>
          <text x="367" y="125" fill="#166534" font-size="16" font-weight="700" text-anchor="middle">สนามฟุตบอล</text>
        </g>

        <g class="map-building" data-id="grandstand" data-cat="activity">
          <rect class="bldg-roof" x="322" y="198" width="88" height="24" rx="3" fill="#334155"/>
          <line x1="322" y1="204" x2="410" y2="204" stroke="#64748b" stroke-width="1.2"/>
          <line x1="322" y1="210" x2="410" y2="210" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="366" y="216" fill="#f8fafc" font-size="11" font-weight="600" text-anchor="middle">อัฒจันทร์</text>
        </g>

        <!-- =========================================================
             5. อาคารเรียน 1 - 6 (โทนสีเทา-น้ำเงินสถาปัตยกรรม Slate Architectural)
             ========================================================= -->
        <g class="map-building" data-id="b6" data-cat="academic">
          <rect x="208" y="55" width="32" height="132" rx="4" fill="#94a3b8"/>
          <rect class="bldg-roof" x="204" y="49" width="32" height="132" rx="4" fill="#334155" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="220" y1="49" x2="220" y2="181" stroke="#1e293b" stroke-width="1.5"/>
          <text x="220" y="115" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 220 115)">อาคารวิทย์ 6</text>
        </g>

        <g class="map-building" data-id="b1" data-cat="academic">
          <rect x="212" y="242" width="32" height="128" rx="4" fill="#94a3b8"/>
          <rect class="bldg-roof" x="208" y="236" width="32" height="128" rx="4" fill="#475569" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="224" y1="236" x2="224" y2="364" stroke="#334155" stroke-width="1.5"/>
          <text x="224" y="300" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 224 300)">อาคารเรียน 1</text>
        </g>

        <g class="map-building" data-id="b2" data-cat="academic">
          <rect x="276" y="242" width="32" height="128" rx="4" fill="#94a3b8"/>
          <rect class="bldg-roof" x="272" y="236" width="32" height="128" rx="4" fill="#475569" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="288" y1="236" x2="288" y2="364" stroke="#334155" stroke-width="1.5"/>
          <text x="288" y="300" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 288 300)">อาคารเรียน 2</text>
        </g>

        <g class="map-building" data-id="b3" data-cat="medical">
          <rect x="338" y="242" width="32" height="128" rx="4" fill="#94a3b8"/>
          <rect class="bldg-roof" x="334" y="236" width="32" height="128" rx="4" fill="#475569" stroke="#fecaca" stroke-width="1.5"/>
          <line x1="350" y1="236" x2="350" y2="364" stroke="#334155" stroke-width="1.5"/>
          <text x="350" y="292" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 350 292)">อาคารเรียน 3</text>
          <!-- ป้ายสัญลักษณ์จุดปฐมพยาบาล (+) -->
          <g transform="translate(350, 342)">
            <circle cx="0" cy="0" r="11" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
            <rect x="-2.5" y="-7" width="5" height="14" fill="#dc2626"/>
            <rect x="-7" y="-2.5" width="14" height="5" fill="#dc2626"/>
          </g>
        </g>

        <g class="map-building" data-id="b4" data-cat="academic">
          <rect x="398" y="242" width="32" height="128" rx="4" fill="#94a3b8"/>
          <rect class="bldg-roof" x="394" y="236" width="32" height="128" rx="4" fill="#475569" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="410" y1="236" x2="410" y2="364" stroke="#334155" stroke-width="1.5"/>
          <text x="410" y="300" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 410 300)">อาคารเรียน 4</text>
        </g>

        <g class="map-building" data-id="b5" data-cat="academic">
          <rect x="454" y="242" width="32" height="128" rx="4" fill="#94a3b8"/>
          <rect class="bldg-roof" x="450" y="236" width="32" height="128" rx="4" fill="#475569" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="466" y1="236" x2="466" y2="364" stroke="#334155" stroke-width="1.5"/>
          <text x="466" y="300" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 466 300)">อาคารเรียน 5</text>
        </g>

        <!-- =========================================================
             6. อาคารพุทธ & กลุ่มห้องวงโย + อาคารช่าง 2 หลัง (โทนพาสเทลเรียบหรู)
             ========================================================= -->
        <g class="map-building" data-id="buddhist" data-cat="special">
          <rect x="82" y="445" width="44" height="66" rx="4" fill="#cbd5e1"/>
          <rect class="bldg-roof" x="78" y="439" width="44" height="66" rx="4" fill="#fed7aa" stroke="#fb923c" stroke-width="1.2"/>
          <polygon points="78,439 100,425 122,439" fill="#fdba74"/>
          <text x="100" y="472" fill="#7c2d12" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(90 100 472)">อาคารพุทธ</text>
        </g>

        <g class="map-building" data-id="band" data-cat="special">
          <rect x="212" y="520" width="34" height="54" rx="4" fill="#cbd5e1"/>
          <rect class="bldg-roof" x="208" y="515" width="34" height="54" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="225" y="542" fill="#1e293b" font-size="11" font-weight="700" text-anchor="middle" transform="rotate(90 225 542)">ห้องวงโย</text>
        </g>

        <g class="map-building" data-id="workshop1" data-cat="special">
          <rect x="256" y="522" width="24" height="48" rx="3" fill="#94a3b8"/>
          <rect class="bldg-roof" x="253" y="517" width="24" height="48" rx="3" fill="#64748b" stroke="#cbd5e1" stroke-width="1"/>
          <text x="265" y="541" fill="#ffffff" font-size="10" font-weight="600" text-anchor="middle" transform="rotate(90 265 541)">อาคารช่าง 1</text>
        </g>

        <g class="map-building" data-id="workshop2" data-cat="special">
          <rect x="288" y="520" width="24" height="52" rx="3" fill="#94a3b8"/>
          <rect class="bldg-roof" x="285" y="515" width="24" height="52" rx="3" fill="#64748b" stroke="#cbd5e1" stroke-width="1"/>
          <text x="297" y="541" fill="#ffffff" font-size="10" font-weight="600" text-anchor="middle" transform="rotate(90 297 541)">อาคารช่าง 2</text>
        </g>

        <!-- =========================================================
             7. โรงอาหาร & ห้องประชุม 2 หลัง
             ========================================================= -->
        <g class="map-building" data-id="canteen" data-cat="facility">
          <rect x="212" y="415" width="66" height="68" rx="4" fill="#cbd5e1"/>
          <rect class="bldg-roof" x="208" y="410" width="66" height="68" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
          <rect x="208" y="460" width="66" height="18" rx="2" fill="#e2e8f0"/>
          <text x="241" y="438" fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">โรงอาหาร</text>
          <text x="241" y="473" fill="#475569" font-size="10" font-weight="600" text-anchor="middle">โซนร้านอาหาร</text>
        </g>

        <g class="map-building" data-id="hall1" data-cat="activity">
          <rect x="314" y="418" width="42" height="64" rx="4" fill="#cbd5e1"/>
          <rect class="bldg-roof" x="310" y="413" width="42" height="64" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="331" y="445" fill="#1e293b" font-size="11" font-weight="700" text-anchor="middle" transform="rotate(90 331 445)">ห้องประชุม</text>
        </g>

        <g class="map-building" data-id="hall2" data-cat="activity">
          <rect x="364" y="415" width="38" height="68" rx="4" fill="#94a3b8"/>
          <rect class="bldg-roof" x="360" y="409" width="38" height="68" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
          <text x="379" y="443" fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle" transform="rotate(90 379 443)">ห้องประชุม 2 ชั้น</text>
        </g>

        <!-- =========================================================
             8. ป้อมยาม & ห้องน้ำสีเหลืองนวลทุกจุด (พร้อมป้าย WC บนหลังคา)
             ========================================================= -->
        <g class="map-building" data-id="guard" data-cat="facility">
          <rect class="bldg-roof" x="165" y="415" width="16" height="28" rx="3" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
          <text x="173" y="429" fill="#713f12" font-size="8" font-weight="700" text-anchor="middle" transform="rotate(90 173 429)">ป้อมยาม</text>
        </g>

        <g class="map-building" data-id="wc_all" data-cat="wc">
          <g transform="translate(242, 182)">
            <rect class="bldg-roof" x="0" y="0" width="24" height="18" rx="4" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <g transform="translate(362, 234)">
            <rect class="bldg-roof" x="0" y="0" width="24" height="18" rx="4" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <g transform="translate(345, 366)">
            <rect class="bldg-roof" x="0" y="0" width="24" height="16" rx="4" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>
            <text x="12" y="11" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <g transform="translate(382, 366)">
            <rect class="bldg-roof" x="0" y="0" width="24" height="16" rx="4" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>
            <text x="12" y="11" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <g transform="translate(282, 415)">
            <rect class="bldg-roof" x="0" y="0" width="24" height="18" rx="4" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <g transform="translate(282, 442)">
            <rect class="bldg-roof" x="0" y="0" width="24" height="18" rx="4" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <g transform="translate(514, 272)">
            <rect class="bldg-roof" x="0" y="0" width="24" height="18" rx="4" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
        </g>

        <!-- =========================================================
             9. หมุดตำแหน่ง + วงคลื่นเรดาร์ (แสดงเมื่อกดเลือกอาคาร)
             ========================================================= -->
        <g id="map-pin-marker" transform="translate(0, 0)">
          <circle class="pin-pulse-ring" cx="0" cy="0" r="12"/>
          <circle cx="0" cy="0" r="5" fill="#0f172a" stroke="#ffffff" stroke-width="1.5"/>
          <g class="pin-head-group">
            <path d="M0,-6 C-8,-15 -11,-20 -11,-26 A11,11 0 1,1 11,-26 C11,-20 8,-15 0,-6 Z" fill="#0f172a" stroke="#ffffff" stroke-width="1.8"/>
            <circle cx="0" cy="-26" r="4" fill="#ffffff"/>
          </g>
        </g>
      </svg>

      <!-- การ์ดเด้งแสดงข้อมูลเมื่อกดเลือกตึก -->
      <div class="building-card" id="building-card">
        <div class="card-header">
          <div>
            <span class="card-badge" id="card-badge">หมวดหมู่</span>
            <h3 class="card-title" id="card-title">ชื่ออาคาร</h3>
          </div>
          <button class="card-close" id="card-close" title="ปิดหน้าต่าง">×</button>
        </div>
        <p class="card-desc" id="card-desc">รายละเอียดอาคาร</p>
        <a href="#" target="_blank" rel="noopener noreferrer" class="card-link-btn" id="card-link-btn">
          📸 เปิดอัลบั้มภาพถ่าย (Google Drive)
        </a>
      </div>
    </div>

    <!-- คำอธิบายสัญลักษณ์ -->
    <div class="map-legend">
      <div class="legend-item"><span class="legend-dot" style="background:#475569;"></span> อาคารเรียน (มีห้องน้ำภายใน)</div>
      <div class="legend-item"><span class="legend-dot" style="background:#fed7aa;"></span> อาคารพุทธ</div>
      <div class="legend-item"><span class="legend-dot" style="background:#fef08a;"></span> ห้องน้ำภายนอก (WC)</div>
      <div class="legend-item"><span class="legend-dot" style="background:#dc2626;"></span> จุดปฐมพยาบาล (+)</div>
      <div class="legend-item"><span class="legend-dot" style="background:#ecfdf5;"></span> สวนหลังโรงเรียน</div>
      <div class="legend-item"><span class="legend-dot" style="background:#334155;"></span> พื้นที่ตกสำรวจ</div>
    </div>
  `;

  setupMapInteractions();
}

function setupMapInteractions() {
  const svg = document.getElementById("school-svg");
  const buildings = document.querySelectorAll(".map-building");
  const card = document.getElementById("building-card");
  const closeBtn = document.getElementById("card-close");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const pinMarker = document.getElementById("map-pin-marker");

  function clearSelection() {
    svg.classList.remove("has-selection");
    buildings.forEach(b => b.classList.remove("selected"));
    card.classList.remove("open");
    if (pinMarker) pinMarker.classList.remove("active");
  }

  // จังหวะที่ 1: แตะ/คลิกเลือกอาคาร -> ปักหมุดเรดาร์ + เด้งการ์ดข้อมูล
  buildings.forEach(bldg => {
    bldg.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = bldg.getAttribute("data-id");
      const data = SCHOOL_BUILDINGS[id];
      if (!data) return;

      buildings.forEach(b => b.classList.remove("selected"));
      svg.classList.add("has-selection");
      bldg.classList.add("selected");

      // ย้ายหมุดเรดาร์ไปปักกลางอาคารที่เลือก
      if (pinMarker && data.pin) {
        pinMarker.setAttribute("transform", `translate(${data.pin[0]}, ${data.pin[1]})`);
        pinMarker.classList.add("active");
      }

      document.getElementById("card-badge").textContent = data.badge;
      document.getElementById("card-title").textContent = data.name;
      document.getElementById("card-desc").textContent = data.desc;

      const linkBtn = document.getElementById("card-link-btn");
      if (data.driveLink && data.driveLink.trim() !== "") {
        linkBtn.href = data.driveLink;
        linkBtn.textContent = "📸 เปิดดูภาพถ่ายหน้างาน (Google Drive)";
        linkBtn.classList.remove("disabled");
      } else {
        linkBtn.href = "#";
        linkBtn.textContent = "⏳ ยังไม่ได้แนบลิงก์ภาพถ่ายอาคารนี้";
        linkBtn.classList.add("disabled");
      }

      card.classList.add("open");
    });
  });

  // จังหวะที่ 2: แตะพื้นที่ว่างบนแผนที่หรือปุ่มกากบาทเพื่อปิด
  svg.addEventListener("click", clearSelection);
  closeBtn.addEventListener("click", clearSelection);

  // ระบบปุ่มกรองจุดสำคัญ (Filter)
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      clearSelection();
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      if (filter === "all") {
        svg.classList.remove("has-filter");
        buildings.forEach(b => b.classList.remove("dimmed", "highlighted"));
      } else {
        svg.classList.add("has-filter");
        buildings.forEach(b => {
          const cat = b.getAttribute("data-cat");
          if (cat === filter) {
            b.classList.remove("dimmed");
            b.classList.add("highlighted");
          } else {
            b.classList.add("dimmed");
            b.classList.remove("highlighted");
          }
        });
      }
    });
  });
}

// เริ่มทำงานอัตโนมัติเมื่อโหลดหน้าเว็บเสร็จ
document.addEventListener("DOMContentLoaded", initSchoolMap);
