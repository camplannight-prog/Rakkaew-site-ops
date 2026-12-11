/* =====================================================================
   RAKKAWE-OPS : ฐานข้อมูลอาคาร & ตัวสร้างแผนผัง 2.5D (โรงเรียนอนุบาลด่านช้าง)
   ===================================================================== */

const SCHOOL_BUILDINGS = {
  // --- โซนอาคารเรียน ---
  b1: {
    name: "อาคารเรียน 1",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนหลักโซนหน้า ภายในอาคารเรียนมีห้องน้ำให้บริการ",
    driveLink: "" // <-- วางลิงก์โฟลเดอร์ Google Drive ของอาคารเรียน 1 ตรงนี้
  },
  b2: {
    name: "อาคารเรียน 2",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนหลักโซนกลาง ภายในอาคารเรียนมีห้องน้ำให้บริการ",
    driveLink: ""
  },
  b3: {
    name: "อาคารเรียน 3 (จุดปฐมพยาบาล)",
    category: "medical",
    badge: "อาคารเรียน + จุดพยาบาล",
    desc: "มีจุดปฐมพยาบาลหลัก (+) ตั้งอยู่ และมีห้องน้ำภายในอาคาร",
    driveLink: ""
  },
  b4: {
    name: "อาคารเรียน 4",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนหลัก ภายในอาคารเรียนมีห้องน้ำให้บริการ",
    driveLink: ""
  },
  b5: {
    name: "อาคารเรียน 5",
    category: "academic",
    badge: "อาคารเรียน",
    desc: "อาคารเรียนโซนติดสวนหลังโรงเรียน ภายในอาคารเรียนมีห้องน้ำ",
    driveLink: ""
  },
  b6: {
    name: "อาคารวิทยาศาสตร์ 6",
    category: "academic",
    badge: "อาคารเรียน / ปฏิบัติการ",
    desc: "อาคารวิทยาศาสตร์ อยู่ติดกับสนามฟุตบอลและจุดห้องน้ำภายนอก",
    driveLink: ""
  },

  // --- โซนกิจกรรมและกีฬา ---
  dome: {
    name: "โดมโรงเรียน",
    category: "activity",
    badge: "ลานกิจกรรมในร่ม",
    desc: "อาคารโดมหลังคาโค้งขนาดใหญ่ ฝั่งถนนหมายเลข 3502 เหมาะสำหรับรวมพลและจัดกิจกรรม",
    driveLink: ""
  },
  field: {
    name: "สนามฟุตบอล",
    category: "activity",
    badge: "สนามกีฬา",
    desc: "สนามหญ้าขนาดใหญ่โซนทิศตะวันออก",
    driveLink: ""
  },
  grandstand: {
    name: "อัฒจันทร์",
    category: "activity",
    badge: "อัฒจันทร์เชียร์",
    desc: "อัฒจันทร์คอนกรีตขั้นบันไดริมสนามฟุตบอล",
    driveLink: ""
  },

  // --- โซนโภชนาการและหอประชุม ---
  canteen: {
    name: "โรงอาหาร และ ร้านอาหาร",
    category: "facility",
    badge: "โภชนาการ",
    desc: "พื้นที่รับประทานอาหารและโซนร้านค้าย่อย อยู่ใกล้ห้องน้ำ 2 จุด",
    driveLink: ""
  },
  hall1: {
    name: "ห้องประชุม (ชั้นเดียว)",
    category: "activity",
    badge: "หอประชุม",
    desc: "อาคารห้องประชุมหลังที่ 1 อยู่ติดกับโรงอาหาร",
    driveLink: ""
  },
  hall2: {
    name: "ห้องประชุม 2 ชั้น",
    category: "activity",
    badge: "หอประชุม",
    desc: "อาคารห้องประชุมขนาดใหญ่ 2 ชั้น",
    driveLink: ""
  },

  // --- โซนอาคารเฉพาะทาง ---
  buddhist: {
    name: "อาคารพุทธ",
    category: "special",
    badge: "อาคารกิจกรรมศาสนา",
    desc: "อาคารหลังคาสีส้ม โซนด้านหน้าฝั่งถนน 3502",
    driveLink: ""
  },
  band: {
    name: "ห้องวงโยธวาธิต",
    category: "special",
    badge: "ดนตรี / วงโยฯ",
    desc: "อาคารฝึกซ้อมวงโยธวาธิต โซนด้านล่างซ้าย",
    driveLink: ""
  },
  workshop1: {
    name: "อาคารช่าง (หลังที่ 1)",
    category: "special",
    badge: "อาคารปฏิบัติการช่าง",
    desc: "อาคารโรงฝึกงานช่าง หลังกลาง",
    driveLink: ""
  },
  workshop2: {
    name: "อาคารช่าง (หลังที่ 2)",
    category: "special",
    badge: "อาคารปฏิบัติการช่าง",
    desc: "อาคารโรงฝึกงานช่าง หลังริมขวา",
    driveLink: ""
  },

  // --- โซนที่พักและพื้นที่สีเขียว ---
  teacherHouse: {
    name: "บ้านพักครู",
    category: "facility",
    badge: "โซนที่พักอาศัย",
    desc: "กลุ่มบ้านพักครูแนวยาวติดซอยบรรหารปันน้ำใจ",
    driveLink: ""
  },
  garden: {
    name: "สวนหลังโรงเรียน (รวมพื้นที่ตกสำรวจ)",
    category: "unexplored",
    badge: "พื้นที่สีเขียว / ตกสำรวจ",
    desc: "พื้นที่สวนขนาดใหญ่ด้านหลัง (จุดสีเขียวเข้มคือพื้นที่ตกสำรวจที่ต้องระมัดระวังเป็นพิเศษ)",
    driveLink: ""
  },

  // --- จุดบริการ (ห้องน้ำ / ป้อมยาม) ---
  wc_all: {
    name: "จุดห้องน้ำภายนอกอาคาร (7 จุด)",
    category: "wc",
    badge: "ห้องน้ำ (WC)",
    desc: "ห้องน้ำภายนอกกระจายตามจุดสำคัญ: ข้างอาคารวิทย์ 6, หลังอัฒจันทร์, ด้านล่างอาคารเรียน 3-4, ข้างโรงอาหาร (2 จุด) และทางเข้าสวนหลังโรงเรียน",
    driveLink: ""
  },
  guard: {
    name: "ป้อมยาม / จุดคัดกรอง",
    category: "facility",
    badge: "จุดรักษาความปลอดภัย",
    desc: "จุดตรวจคนเข้า-ออกหลักบริเวณถนนทางเข้าโรงเรียน",
    driveLink: ""
  }
};

// ฟังก์ชันวาดแผนผัง 2.5D ลงในหน้าเว็บ
function initSchoolMap() {
  const container = document.getElementById("school-map-section");
  if (!container) return;

  container.innerHTML = `
    <div class="map-header">
      <div class="map-title-group">
        <h2>🗺️ แผนผังโรงเรียนอนุบาลด่านช้าง (2.5D Interactive)</h2>
        <p>พื้นที่ 180 ไร่ • แตะที่อาคารเพื่อยกดูข้อมูลและเปิดอัลบั้มภาพถ่ายหน้างาน</p>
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
          <!-- เงาใต้ตึก 2.5D -->
          <filter id="bldgShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="4" dy="7" stdDeviation="3" flood-color="#000000" flood-opacity="0.45"/>
          </filter>
          <!-- ลายหญ้าสนามฟุตบอล -->
          <pattern id="pitchStripes" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="10" height="20" fill="#4ade80" fill-opacity="0.25"/>
            <rect x="10" width="10" height="20" fill="#22c55e" fill-opacity="0.25"/>
          </pattern>
        </defs>

        <!-- พื้นหลังบริเวณโรงเรียน -->
        <rect x="35" y="35" width="1015" height="550" rx="8" fill="#f1f5f9" stroke="#ec4899" stroke-width="3"/>

        <!-- ถนนหลักภายนอก (ไม่มีเส้นแบ่งเลนตามโจทย์) -->
        <!-- ถนน 3502 (ซ้าย) -->
        <rect x="0" y="0" width="35" height="620" fill="#1e293b"/>
        <text x="18" y="310" fill="#94a3b8" font-size="14" font-weight="bold" text-anchor="middle" transform="rotate(-90 18 310)">ถนนหมายเลข 3502</text>

        <!-- ซอยบรรหารปันน้ำใจ (บน และ ขวา) -->
        <rect x="35" y="0" width="1065" height="35" fill="#1e293b"/>
        <text x="680" y="23" fill="#cbd5e1" font-size="15" font-weight="bold" text-anchor="middle">ซอยบรรหารปันน้ำใจ</text>

        <rect x="1050" y="35" width="50" height="585" fill="#1e293b"/>
        <text x="1075" y="330" fill="#cbd5e1" font-size="15" font-weight="bold" text-anchor="middle" transform="rotate(90 1075 330)">ซอยบรรหารปันน้ำใจ</text>

        <!-- เข็มทิศ (ทิศเหนือชี้ไปทางซ้ายตามต้นฉบับ) -->
        <g transform="translate(970, 75)">
          <polygon points="-35,0 10,-12 0,0 10,12" fill="#0f172a"/>
          <polygon points="10,-12 35,0 10,12 0,0" fill="#94a3b8"/>
          <text x="-48" y="5" fill="#0f172a" font-size="16" font-weight="900">N</text>
        </g>

        <!-- =========================================================
             โครงข่ายถนนคอนกรีตภายในโรงเรียน (เรียบ ไม่มีเส้นจราจร)
             ========================================================= -->
        <g fill="#475569">
          <!-- ถนนแกนตั้งหลัก (หน้าโดม/อาคารเรียน) -->
          <rect x="185" y="45" width="16" height="530"/>
          <!-- ถนนแกนตั้งโซนกลาง (คั่นอาคารเรียนกับสวน) -->
          <rect x="495" y="75" width="16" height="500"/>
          <!-- ถนนแกนนอนบน (หน้าอัฒจันทร์) -->
          <rect x="201" y="210" width="294" height="16"/>
          <!-- ถนนแกนนอนกลาง (หน้าอาคารเรียน 1-5) -->
          <rect x="45" y="385" width="450" height="14"/>
          <!-- ถนนซอยย่อยระหว่างอาคารเรียน -->
          <rect x="255" y="226" width="12" height="159"/>
          <rect x="315" y="226" width="12" height="159"/>
          <!-- ถนนโซนโรงอาหาร/หอประชุม -->
          <rect x="201" y="495" width="215" height="14"/>
          <rect x="402" y="399" width="14" height="110"/>
          <!-- ถนนผ่ากลางสวนหลังโรงเรียน -->
          <rect x="511" y="315" width="495" height="12"/>
        </g>

        <!-- =========================================================
             1. สวนหลังโรงเรียน & พื้นที่ตกสำรวจ (สีเขียวเข้ม)
             ========================================================= -->
        <g class="map-building" data-id="garden" data-cat="unexplored" filter="url(#bldgShadow)">
          <!-- สวนโซนบน -->
          <rect x="515" y="45" width="485" height="265" rx="6" fill="#6ee7b7"/>
          <!-- สวนโซนล่าง -->
          <rect x="515" y="332" width="485" height="240" rx="6" fill="#6ee7b7"/>

          <!-- จุดพื้นที่ตกสำรวจ (สีเขียวเข้มตามแผนที่เป๊ะ) -->
          <rect x="695" y="332" width="22" height="22" fill="#059669" stroke="#064e3b" stroke-width="1.5"/>
          <rect x="422" y="425" width="22" height="20" fill="#059669" stroke="#064e3b" stroke-width="1.5"/>
          <rect x="424" y="450" width="26" height="20" fill="#059669" stroke="#064e3b" stroke-width="1.5"/>
          <rect x="460" y="458" width="20" height="38" fill="#059669" stroke="#064e3b" stroke-width="1.5"/>
          <rect x="352" y="542" width="32" height="24" fill="#059669" stroke="#064e3b" stroke-width="1.5"/>

          <!-- ต้นไม้ 2.5D ตกแต่งในสวน -->
          <g fill="#10b981">
            <circle cx="580" cy="110" r="14"/><circle cx="592" cy="116" r="11"/>
            <circle cx="880" cy="140" r="16"/><circle cx="895" cy="148" r="12"/>
            <circle cx="620" cy="460" r="15"/><circle cx="635" cy="465" r="11"/>
            <circle cx="910" cy="490" r="16"/><circle cx="895" cy="498" r="12"/>
          </g>
          <text x="755" y="185" fill="#065f46" font-size="18" font-weight="bold" text-anchor="middle">สวนหลังโรงเรียน</text>
          <text x="755" y="455" fill="#065f46" font-size="18" font-weight="bold" text-anchor="middle">สวนหลังโรงเรียน</text>
          <text x="755" y="478" fill="#064e3b" font-size="12" font-weight="bold" text-anchor="middle">(จุดสีเขียวเข้ม = พื้นที่ตกสำรวจ)</text>
        </g>

        <!-- =========================================================
             2. บ้านพักครู (แนวยาวขวาสุด)
             ========================================================= -->
        <g class="map-building" data-id="teacherHouse" data-cat="facility" filter="url(#bldgShadow)">
          <!-- ผนัง 2.5D -->
          <rect x="1008" y="52" width="32" height="522" fill="#1e3a8a"/>
          <!-- หลังคา -->
          <rect x="1004" y="46" width="32" height="522" rx="3" fill="#2563eb" stroke="#93c5fd" stroke-width="1"/>
          <text x="1020" y="310" fill="#ffffff" font-size="14" font-weight="bold" text-anchor="middle" transform="rotate(90 1020 310)">บ้านพักครู</text>
        </g>

        <!-- =========================================================
             3. โดมโรงเรียน (โครงสร้างหลังคาโค้ง 2.5D)
             ========================================================= -->
        <g class="map-building" data-id="dome" data-cat="activity" filter="url(#bldgShadow)">
          <!-- เสาโครงสร้างด้านข้าง -->
          <rect x="96" y="215" width="62" height="152" fill="#9d174d"/>
          <!-- หลังคาโค้งโดม -->
          <rect x="92" y="208" width="62" height="152" rx="18" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.5"/>
          <!-- เส้นซี่โครงหลังคาโค้ง -->
          <path d="M92,238 Q123,228 154,238 M92,268 Q123,258 154,268 M92,298 Q123,288 154,298 M92,328 Q123,318 154,328" stroke="#db2777" stroke-width="2" fill="none"/>
          <text x="123" y="288" fill="#500724" font-size="14" font-weight="bold" text-anchor="middle" transform="rotate(90 123 288)">โดมโรงเรียน</text>
        </g>

        <!-- =========================================================
             4. สนามฟุตบอล & อัฒจันทร์
             ========================================================= -->
        <g class="map-building" data-id="field" data-cat="activity">
          <rect x="255" y="48" width="225" height="145" rx="4" fill="#86efac" stroke="#22c55e" stroke-width="2"/>
          <rect x="255" y="48" width="225" height="145" fill="url(#pitchStripes)"/>
          <!-- เส้นสนามฟุตบอล -->
          <rect x="263" y="55" width="209" height="131" fill="none" stroke="#ffffff" stroke-width="1.5"/>
          <line x1="367" y1="55" x2="367" y2="186" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="367" cy="120" r="22" fill="none" stroke="#ffffff" stroke-width="1.5"/>
          <text x="367" y="125" fill="#14532d" font-size="17" font-weight="bold" text-anchor="middle">สนามฟุตบอล</text>
        </g>

        <g class="map-building" data-id="grandstand" data-cat="activity" filter="url(#bldgShadow)">
          <!-- ขั้นบันไดอัฒจันทร์ 2.5D -->
          <rect x="322" y="198" width="88" height="24" rx="2" fill="#0f172a"/>
          <line x1="322" y1="204" x2="410" y2="204" stroke="#475569" stroke-width="1.5"/>
          <line x1="322" y1="210" x2="410" y2="210" stroke="#64748b" stroke-width="1.5"/>
          <text x="366" y="216" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">อัฒจันทร์</text>
        </g>

        <!-- =========================================================
             5. อาคารเรียน 1 - 6 (ทรงอาคาร 2.5D มีหลังคาและหน้าต่าง)
             ========================================================= -->
        <!-- อาคารวิทย์ 6 -->
        <g class="map-building" data-id="b6" data-cat="academic" filter="url(#bldgShadow)">
          <rect x="208" y="55" width="32" height="132" fill="#1e3a8a"/>
          <rect x="204" y="49" width="32" height="132" rx="3" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1"/>
          <line x1="220" y1="49" x2="220" y2="181" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="220" y="115" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle" transform="rotate(90 220 115)">อาคารวิทย์ 6</text>
        </g>

        <!-- อาคารเรียน 1 -->
        <g class="map-building" data-id="b1" data-cat="academic" filter="url(#bldgShadow)">
          <rect x="212" y="242" width="32" height="128" fill="#1e3a8a"/>
          <rect x="208" y="236" width="32" height="128" rx="3" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1"/>
          <line x1="224" y1="236" x2="224" y2="364" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="224" y="300" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle" transform="rotate(90 224 300)">อาคารเรียน 1</text>
        </g>

        <!-- อาคารเรียน 2 -->
        <g class="map-building" data-id="b2" data-cat="academic" filter="url(#bldgShadow)">
          <rect x="276" y="242" width="32" height="128" fill="#1e3a8a"/>
          <rect x="272" y="236" width="32" height="128" rx="3" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1"/>
          <line x1="288" y1="236" x2="288" y2="364" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="288" y="300" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle" transform="rotate(90 288 300)">อาคารเรียน 2</text>
        </g>

        <!-- อาคารเรียน 3 (มีสัญลักษณ์จุดปฐมพยาบาล + ลอยเด่นบนหลังคา) -->
        <g class="map-building" data-id="b3" data-cat="medical" filter="url(#bldgShadow)">
          <rect x="338" y="242" width="32" height="128" fill="#1e3a8a"/>
          <rect x="334" y="236" width="32" height="128" rx="3" fill="#3b82f6" stroke="#fca5a5" stroke-width="1.5"/>
          <line x1="350" y1="236" x2="350" y2="364" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="350" y="292" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle" transform="rotate(90 350 292)">อาคารเรียน 3</text>
          <!-- ป้ายสัญลักษณ์จุดปฐมพยาบาล (+) -->
          <g transform="translate(350, 342)">
            <circle cx="0" cy="0" r="12" fill="#ffffff" stroke="#ef4444" stroke-width="2"/>
            <rect x="-3" y="-8" width="6" height="16" fill="#ef4444"/>
            <rect x="-8" y="-3" width="16" height="6" fill="#ef4444"/>
          </g>
        </g>

        <!-- อาคารเรียน 4 -->
        <g class="map-building" data-id="b4" data-cat="academic" filter="url(#bldgShadow)">
          <rect x="398" y="242" width="32" height="128" fill="#1e3a8a"/>
          <rect x="394" y="236" width="32" height="128" rx="3" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1"/>
          <line x1="410" y1="236" x2="410" y2="364" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="410" y="300" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle" transform="rotate(90 410 300)">อาคารเรียน 4</text>
        </g>

        <!-- อาคารเรียน 5 -->
        <g class="map-building" data-id="b5" data-cat="academic" filter="url(#bldgShadow)">
          <rect x="454" y="242" width="32" height="128" fill="#1e3a8a"/>
          <rect x="450" y="236" width="32" height="128" rx="3" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1"/>
          <line x1="466" y1="236" x2="466" y2="364" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="466" y="300" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle" transform="rotate(90 466 300)">อาคารเรียน 5</text>
        </g>

        <!-- =========================================================
             6. อาคารพุทธ (สีส้ม) & กลุ่มห้องวงโย + อาคารช่าง 2 หลัง
             ========================================================= -->
        <g class="map-building" data-id="buddhist" data-cat="special" filter="url(#bldgShadow)">
          <rect x="82" y="445" width="44" height="66" fill="#9a3412"/>
          <rect x="78" y="439" width="44" height="66" rx="4" fill="#f97316" stroke="#fed7aa" stroke-width="1.5"/>
          <polygon points="78,439 100,425 122,439" fill="#ea580c"/>
          <text x="100" y="472" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle" transform="rotate(90 100 472)">อาคารพุทธ</text>
        </g>

        <!-- ห้องวงโย (ล่างซ้าย) -->
        <g class="map-building" data-id="band" data-cat="special" filter="url(#bldgShadow)">
          <rect x="212" y="520" width="34" height="54" fill="#0369a1"/>
          <rect x="208" y="515" width="34" height="54" rx="3" fill="#0ea5e9" stroke="#bae6fd" stroke-width="1"/>
          <text x="225" y="542" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle" transform="rotate(90 225 542)">ห้องวงโย</text>
        </g>

        <!-- อาคารช่าง 1 -->
        <g class="map-building" data-id="workshop1" data-cat="special" filter="url(#bldgShadow)">
          <rect x="256" y="522" width="24" height="48" fill="#1e3a8a"/>
          <rect x="253" y="517" width="24" height="48" rx="2" fill="#3b82f6"/>
          <text x="265" y="541" fill="#ffffff" font-size="10" font-weight="bold" text-anchor="middle" transform="rotate(90 265 541)">อาคารช่าง 1</text>
        </g>

        <!-- อาคารช่าง 2 -->
        <g class="map-building" data-id="workshop2" data-cat="special" filter="url(#bldgShadow)">
          <rect x="288" y="520" width="24" height="52" fill="#1e3a8a"/>
          <rect x="285" y="515" width="24" height="52" rx="2" fill="#3b82f6"/>
          <text x="297" y="541" fill="#ffffff" font-size="10" font-weight="bold" text-anchor="middle" transform="rotate(90 297 541)">อาคารช่าง 2</text>
        </g>

        <!-- =========================================================
             7. โรงอาหาร & ห้องประชุม 2 หลัง
             ========================================================= -->
        <g class="map-building" data-id="canteen" data-cat="facility" filter="url(#bldgShadow)">
          <rect x="212" y="415" width="66" height="68" fill="#0e7490"/>
          <rect x="208" y="410" width="66" height="68" rx="4" fill="#22d3ee" stroke="#cffafe" stroke-width="1"/>
          <rect x="208" y="460" width="66" height="18" fill="#06b6d4"/>
          <text x="241" y="438" fill="#083344" font-size="13" font-weight="bold" text-anchor="middle">โรงอาหาร</text>
          <text x="241" y="473" fill="#ffffff" font-size="10" font-weight="bold" text-anchor="middle">โซนร้านอาหาร</text>
        </g>

        <g class="map-building" data-id="hall1" data-cat="activity" filter="url(#bldgShadow)">
          <rect x="314" y="418" width="42" height="64" fill="#9d174d"/>
          <rect x="310" y="413" width="42" height="64" rx="3" fill="#f472b6"/>
          <text x="331" y="445" fill="#500724" font-size="11" font-weight="bold" text-anchor="middle" transform="rotate(90 331 445)">ห้องประชุม</text>
        </g>

        <g class="map-building" data-id="hall2" data-cat="activity" filter="url(#bldgShadow)">
          <rect x="364" y="415" width="38" height="68" fill="#831843"/>
          <rect x="360" y="409" width="38" height="68" rx="3" fill="#ec4899" stroke="#fbcfe8" stroke-width="1"/>
          <text x="379" y="443" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle" transform="rotate(90 379 443)">ห้องประชุม 2 ชั้น</text>
        </g>

        <!-- =========================================================
             8. ป้อมยาม & ห้องน้ำสีเหลืองทุกจุด (พร้อมป้าย WC บนหลังคา)
             ========================================================= -->
        <g class="map-building" data-id="guard" data-cat="facility" filter="url(#bldgShadow)">
          <rect x="165" y="415" width="16" height="28" rx="2" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>
          <text x="173" y="429" fill="#713f12" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(90 173 429)">ป้อมยาม</text>
        </g>

        <!-- กลุ่มห้องน้ำสีเหลืองทั้งหมด 7 จุดตามภาพต้นฉบับ -->
        <g class="map-building" data-id="wc_all" data-cat="wc" filter="url(#bldgShadow)">
          <!-- 1. ข้างอาคารวิทย์ 6 -->
          <g transform="translate(242, 182)">
            <rect x="0" y="0" width="24" height="18" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <!-- 2. หลังอัฒจันทร์ -->
          <g transform="translate(362, 234)">
            <rect x="0" y="0" width="24" height="18" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <!-- 3. ล่างอาคารเรียน 3 -->
          <g transform="translate(345, 366)">
            <rect x="0" y="0" width="24" height="16" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="1.2"/>
            <text x="12" y="11" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <!-- 4. ล่างอาคารเรียน 4 -->
          <g transform="translate(382, 366)">
            <rect x="0" y="0" width="24" height="16" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="1.2"/>
            <text x="12" y="11" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <!-- 5-6. ข้างโรงอาหาร (2 จุดบน-ล่าง) -->
          <g transform="translate(282, 415)">
            <rect x="0" y="0" width="24" height="18" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <g transform="translate(282, 442)">
            <rect x="0" y="0" width="24" height="18" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
          </g>
          <!-- 7. ทางเข้าสวนหลังโรงเรียน -->
          <g transform="translate(514, 272)">
            <rect x="0" y="0" width="24" height="18" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="1.2"/>
            <text x="12" y="12" fill="#422006" font-size="8" font-weight="900" text-anchor="middle">WC</text>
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

    <!-- คำอธิบายสัญลักษณ์ (แสดงทั้งบนเว็บและเวลาสั่งปริ้น A4) -->
    <div class="map-legend">
      <div class="legend-item"><span class="legend-dot" style="background:#3b82f6;"></span> อาคารเรียน (มีห้องน้ำภายใน)</div>
      <div class="legend-item"><span class="legend-dot" style="background:#f97316;"></span> อาคารพุทธ</div>
      <div class="legend-item"><span class="legend-dot" style="background:#facc15;"></span> ห้องน้ำภายนอก (WC)</div>
      <div class="legend-item"><span class="legend-dot" style="background:#ef4444;"></span> จุดปฐมพยาบาล (+)</div>
      <div class="legend-item"><span class="legend-dot" style="background:#6ee7b7;"></span> สวนหลังโรงเรียน</div>
      <div class="legend-item"><span class="legend-dot" style="background:#059669;"></span> พื้นที่ตกสำรวจ</div>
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

  function clearSelection() {
    svg.classList.remove("has-selection");
    buildings.forEach(b => b.classList.remove("selected"));
    card.classList.remove("open");
  }

  // จังหวะที่ 1: แตะ/คลิกเลือกอาคาร
  buildings.forEach(bldg => {
    bldg.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = bldg.getAttribute("data-id");
      const data = SCHOOL_BUILDINGS[id];
      if (!data) return;

      // ยกเลิกตัวเก่าแล้วไฮไลต์ตัวใหม่
      buildings.forEach(b => b.classList.remove("selected"));
      svg.classList.add("has-selection");
      bldg.classList.add("selected");

      // อัปเดตข้อมูลในการ์ด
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

  // จังหวะที่ 2: แตะพื้นที่ว่างบนแผนที่หรือปุ่มปิดเพื่อคืนค่าเดิม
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
