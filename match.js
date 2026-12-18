(function () {
  "use strict";

  const STORE_KEY = "kpq_match";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const WIRE_VARS = [
    "var(--wire-1)",
    "var(--wire-2)",
    "var(--wire-3)",
    "var(--wire-4)",
    "var(--wire-5)",
    "var(--wire-6)",
    "var(--wire-7)"
  ];

  const DECKS = [
    {
      id: "structure",
      title: "โครงสร้างราชการ & นิติบุคคล",
      desc: "ม.4, ม.7, ม.51, จังหวัด/อำเภอ และท้องถิ่นพิเศษ",
      pairs: [
        {
          id: "str-1",
          left: "ม.4 (พ.ร.บ.ระเบียบบริหารฯ 2534)",
          right: "แบ่งราชการเป็น 3 ส่วน",
          note: "มี 3 ส่วน ได้แก่ ส่วนกลาง (รวมอำนาจ) ส่วนภูมิภาค (แบ่งอำนาจ) และส่วนท้องถิ่น (กระจายอำนาจ)"
        },
        {
          id: "str-2",
          left: "ม.7 (พ.ร.บ.ระเบียบบริหารฯ 2534)",
          right: "ส่วนกลาง 4 ระดับ (เป็นนิติบุคคลทั้งหมด)",
          note: "สำนักนายกฯ กระทรวง ทบวง และกรม มีฐานะเป็นนิติบุคคลทั้งหมด"
        },
        {
          id: "str-3",
          left: "ม.51 (พ.ร.บ.ระเบียบบริหารฯ 2534)",
          right: "ส่วนภูมิภาค (จังหวัดและอำเภอ)",
          note: "ส่วนภูมิภาคมีเพียง 2 หน่วยคือ จังหวัดและอำเภอ"
        },
        {
          id: "str-4",
          left: "จังหวัด (ม.52)",
          right: "เป็นนิติบุคคล และตั้งหรือยุบได้ด้วย พ.ร.บ.",
          note: "จังหวัดเป็นหน่วยเดียวในส่วนภูมิภาคที่มีฐานะนิติบุคคล"
        },
        {
          id: "str-5",
          left: "อำเภอ (ม.61)",
          right: "ไม่เป็นนิติบุคคล และตั้งหรือยุบได้ด้วย พ.ร.ฎ.",
          note: "อย่าสลับกับจังหวัด — อำเภอไม่เป็นนิติบุคคลและตั้ง/ยุบด้วย พ.ร.ฎ."
        },
        {
          id: "str-6",
          left: "กทม. และเมืองพัทยา",
          right: "ส่วนท้องถิ่นรูปแบบพิเศษ",
          note: "รูปแบบทั่วไปมี 3 แห่ง ได้แก่ อบจ. เทศบาล และ อบต. ส่วนรูปแบบพิเศษมี 2 แห่ง ได้แก่ กทม. และเมืองพัทยา"
        }
      ]
    },
    {
      id: "law-tools",
      title: "ชนิดกฎหมาย & ตัวเลขสำคัญ",
      desc: "กฎกระทรวง, พ.ร.ฎ., พ.ร.บ., วันรับแจ้ง และค่าปรับ",
      pairs: [
        {
          id: "tool-1",
          left: "แบ่งส่วนราชการภายในกรม (ม.8 ฉ)",
          right: "กฎกระทรวง",
          note: "จัดกอง/แบ่งส่วนภายในกรม ให้ออกเป็นกฎกระทรวง"
        },
        {
          id: "tool-2",
          left: "เปลี่ยนชื่อ / ยุบส่วนราชการ (ม.8 ตรี–จัตวา)",
          right: "พ.ร.ฎ.",
          note: "รวม/โอนที่ไม่เพิ่มตำแหน่ง เปลี่ยนชื่อ หรือยุบส่วนราชการ ใช้ พ.ร.ฎ."
        },
        {
          id: "tool-3",
          left: "ตั้ง / รวม / โอนส่วนราชการ (ม.8 วรรคหนึ่ง)",
          right: "พ.ร.บ.",
          note: "หลักทั่วไปในการปรับโครงสร้างใหญ่ (ตั้ง/รวม/โอน) ใช้ พ.ร.บ."
        },
        {
          id: "tool-4",
          left: "ไปรษณีย์ตอบรับในประเทศ (ม.71)",
          right: "ครบ 7 วันนับแต่วันส่ง",
          note: "ในประเทศใช้เวลา 7 วัน ส่วนต่างประเทศใช้เวลา 15 วัน โดยนับแต่วันส่ง"
        },
        {
          id: "tool-5",
          left: "ไปรษณีย์ตอบรับต่างประเทศ (ม.71)",
          right: "ครบ 15 วันนับแต่วันส่ง",
          note: "ระวังโจทย์หลอก — นับแต่วันส่งไปรษณีย์ตอบรับ ไม่ใช่วันออกคำสั่ง"
        },
        {
          id: "tool-6",
          left: "ค่าปรับทางปกครอง (ม.58)",
          right: "ไม่เกิน 20,000 บาทต่อวัน",
          note: "มาตรการบังคับทางปกครอง ปรับตามสมควรแต่ไม่เกิน 20,000 บาท/วัน"
        }
      ]
    },
    {
      id: "admin-core",
      title: "คำสั่งทางปกครอง & บ้านเมืองที่ดี",
      desc: "นิยาม ม.5, บังคับแทน ม.58 และ พ.ร.ฎ. 2546 ม.20–21",
      pairs: [
        {
          id: "core-1",
          left: "คำสั่งทางปกครอง (ม.5)",
          right: "มีผลเฉพาะกรณี / เฉพาะบุคคล",
          note: "เช่น สั่งรื้อถอน เพิกถอนใบอนุญาต"
        },
        {
          id: "core-2",
          left: "กฎ (ม.5)",
          right: "มีผลบังคับเป็นการทั่วไป",
          note: "ไม่เจาะจงบุคคล เช่น พ.ร.ฎ. กฎกระทรวง ข้อบัญญัติ"
        },
        {
          id: "core-3",
          left: "คณะกรรมการวินิจฉัยข้อพิพาท (ม.5)",
          right: "มีองค์กรและวิธีพิจารณาชี้ขาดสิทธิและหน้าที่",
          note: "เป็นองค์กรกึ่งตุลาการตามนิยาม ม.5"
        },
        {
          id: "core-4",
          left: "ดำเนินการแทนผู้ฝ่าฝืน (ม.58)",
          right: "จ่ายค่าใช้จ่าย + เงินเพิ่ม 25% ต่อปี",
          note: "หากทำแทน ให้บวกเงินเพิ่มปีละ 25% ส่วนค่าปรับไม่เกินวันละ 20,000 บาท"
        },
        {
          id: "core-5",
          left: "พ.ร.ฎ.บ้านเมืองที่ดีฯ ม.20",
          right: "กำหนดเป้าหมาย ระยะเวลา และงบประมาณ",
          note: "กำหนดครบ 3 อย่างและเผยแพร่ให้ข้าราชการและประชาชนทราบ"
        },
        {
          id: "core-6",
          left: "พ.ร.ฎ.บ้านเมืองที่ดีฯ ม.21",
          right: "จัดทำบัญชีต้นทุนบริการสาธารณะ",
          note: "ม.20 กำหนดเป้าหมาย ระยะเวลา และงบประมาณ ส่วน ม.21 ว่าด้วยบัญชีต้นทุน"
        }
      ]
    },
    {
      id: "admin-people",
      title: "บุคคล หน้าที่ & แผนราชการ",
      desc: "ผู้ว่าฯ, ปลัดจังหวัด, สนง.จังหวัด, ม.9(2), ม.32 และ ม.82",
      pairs: [
        {
          id: "ppl-1",
          left: "ผู้ว่าราชการจังหวัด (ม.54, ม.57)",
          right: "รับนโยบายจากนายกฯ/ครม. และบริหารตามแผนพัฒนาจังหวัด",
          note: "เป็นผู้ปกครองบังคับบัญชาสูงสุดระดับจังหวัด"
        },
        {
          id: "ppl-2",
          left: "ปลัดจังหวัด + หัวหน้าส่วนฯ (ม.55)",
          right: "เป็นผู้ช่วยเหลือผู้ว่าราชการจังหวัด",
          note: "ต่างจากรอง/ผู้ช่วยผู้ว่าฯ (ม.54) ที่รับมอบหมายปฏิบัติราชการแทน"
        },
        {
          id: "ppl-3",
          left: "สำนักงานจังหวัด (ม.60)",
          right: "สังกัดกระทรวงมหาดไทย และดูแลงานทั่วไปกับแผนพัฒนาจังหวัด",
          note: "สำนักงานจังหวัดสังกัดกระทรวงมหาดไทย ไม่ใช่สำนักนายกฯ"
        },
        {
          id: "ppl-4",
          left: "แผนปฏิบัติราชการ (ม.9(2))",
          right: "มีขั้นตอน ระยะเวลา งบประมาณ เป้าหมาย ผลสัมฤทธิ์ และตัวชี้วัด",
          note: "ครบ 6 องค์ประกอบ — ระวังอย่าตกคำว่า “ผลสัมฤทธิ์”"
        },
        {
          id: "ppl-5",
          left: "ศูนย์บริการร่วม (ม.32)",
          right: "ศาลากลางจังหวัด ที่ว่าการอำเภอ และที่ว่าการกิ่งอำเภอ",
          note: "ตอบตามตัวบท ม.32 ยังต้องนับ “ที่ว่าการกิ่งอำเภอ” รวมอยู่ด้วย"
        },
        {
          id: "ppl-6",
          left: "การลงมติคณะกรรมการ (ม.82)",
          right: "ใช้เสียงข้างมาก กรรมการแต่ละคนมีหนึ่งเสียง และหากคะแนนเท่ากันให้ประธานชี้ขาด",
          note: "ไม่ใช่มติเอกฉันท์ และคะแนนเท่ากันประธานออกเสียงเพิ่มอีก 1 เสียง"
        }
      ]
    },
    {
      id: "ethics-7",
      title: "มาตรฐานทางจริยธรรม ม.5 (7 ข้อ)",
      desc: "จับคู่สถานการณ์ตัวอย่างกับหลักมาตรฐานตาม พ.ร.บ. 2562",
      pairs: [
        {
          id: "eth-p1",
          left: "เทิดทูนชาติ ศาสนา พระมหากษัตริย์",
          right: "ยึดมั่นในสถาบันหลักของประเทศ",
          note: "ตรงกับ ม.5(1)"
        },
        {
          id: "eth-p2",
          left: "ไม่ทุจริต และรับผิดชอบในหน้าที่",
          right: "ซื่อสัตย์สุจริต มีจิตสำนึกที่ดี",
          note: "ตรงกับ ม.5(2)"
        },
        {
          id: "eth-p3",
          left: "ยืนหยัดทำสิ่งถูกต้องแม้ไม่เป็นที่นิยม",
          right: "กล้าตัดสินใจและกระทำสิ่งที่ชอบธรรม",
          note: "ตรงกับ ม.5(3)"
        },
        {
          id: "eth-p4",
          left: "สละเวลาส่วนตัวช่วยงานชุมชน",
          right: "ประโยชน์ส่วนรวมและจิตสาธารณะ",
          note: "ตรงกับ ม.5(4)"
        },
        {
          id: "eth-p5",
          left: "ทำงานบรรลุเป้าหมาย มีคุณภาพทันเวลา",
          right: "มุ่งผลสัมฤทธิ์ของงาน",
          note: "ตรงกับ ม.5(5) — ข้อเดียวที่มีคำคล้าย พ.ร.ฎ. 2546"
        },
        {
          id: "eth-p6",
          left: "ให้บริการเท่าเทียม ไม่ลำเอียงหรือลัดคิว",
          right: "เป็นธรรมและไม่เลือกปฏิบัติ",
          note: "ตรงกับ ม.5(6)"
        },
        {
          id: "eth-p7",
          left: "วางตัวเหมาะสมทั้งในและนอกเวลาราชการ",
          right: "เป็นแบบอย่างที่ดีและรักษาภาพลักษณ์",
          note: "ตรงกับ ม.5(7)"
        }
      ]
    },
    {
      id: "orgs",
      title: "ตัวย่อ & บทบาทองค์กรภาครัฐ",
      desc: "แยก ก.ม.จ., ก.พ., ก.พ.ค., ก.พ.ร., องค์กรกลางฯ และนายกฯ",
      pairs: [
        {
          id: "org-1",
          left: "ก.ม.จ.",
          right: "วางนโยบายและกำกับด้านจริยธรรม (ม.13)",
          note: "คณะกรรมการมาตรฐานทางจริยธรรม — วางแนวทางและติดตาม ไม่ได้เขียนประมวลเอง"
        },
        {
          id: "org-2",
          left: "องค์กรกลางบริหารงานบุคคล",
          right: "จัดทำประมวลจริยธรรม (ม.6)",
          note: "เช่น ก.พ. หรือ ก.ค.ศ. เป็นผู้จัดทำประมวล (ต้องไม่ต่ำกว่า ม.5)"
        },
        {
          id: "org-3",
          left: "เลขาธิการ ก.พ.",
          right: "กรรมการและเลขานุการ ก.ม.จ. (ม.8)",
          note: "มีสำนักงาน ก.พ. ทำหน้าที่เป็นหน่วยธุรการของ ก.ม.จ."
        },
        {
          id: "org-4",
          left: "นายกรัฐมนตรี",
          right: "ประธานกรรมการ ก.ม.จ. (ม.8)",
          note: "ประธาน ก.ม.จ. คือนายกฯ (หรือมอบหมายรองนายกรัฐมนตรีแทน)"
        },
        {
          id: "org-5",
          left: "ก.พ.ค.",
          right: "พิทักษ์ระบบคุณธรรม / พิจารณาอุทธรณ์โทษวินัย",
          note: "คนละองค์กรกับสำนักงาน ก.พ."
        },
        {
          id: "org-6",
          left: "ก.พ.ร.",
          right: "พัฒนาระบบราชการ / เสนอผลงานให้ ครม.",
          note: "แยกบทบาทให้ชัด ก.พ. ดูแลงานบุคคล ส่วน ก.พ.ร. ดูแลระบบราชการ"
        }
      ]
    },
    {
      id: "laws-dates",
      title: "แยกกฎหมาย 4 ฉบับ & ไทม์ไลน์ปี 2562",
      desc: "จับคู่คีย์เวิร์ดกฎหมายหลักและ 3 วันสำคัญของ พ.ร.บ.จริยธรรมฯ",
      pairs: [
        {
          id: "ld-1",
          left: "พ.ร.บ.ระเบียบบริหารฯ 2534",
          right: "ส่วนกลาง ส่วนภูมิภาค และส่วนท้องถิ่น รวมถึงสถานะนิติบุคคล",
          note: "เน้นโครงสร้างองค์กรและฐานะนิติบุคคล"
        },
        {
          id: "ld-2",
          left: "พ.ร.บ.วิธีปฏิบัติฯ 2539",
          right: "คำสั่งทางปกครอง การอุทธรณ์ และการบังคับทางปกครอง",
          note: "เน้นขั้นตอนการออกคำสั่งและมาตรการบังคับ"
        },
        {
          id: "ld-3",
          left: "พ.ร.ฎ.บ้านเมืองที่ดีฯ 2546",
          right: "ประสิทธิภาพ ความคุ้มค่า การลดขั้นตอน และบทบาทของ ก.พ.ร.",
          note: "เน้นระบบบริหารงานและการให้บริการประชาชน"
        },
        {
          id: "ld-4",
          left: "พ.ร.บ.มาตรฐานทางจริยธรรมฯ 2562",
          right: "คุณธรรม จิตสาธารณะ ก.ม.จ. และประมวลจริยธรรม",
          note: "เน้นคุณธรรมและแนวทางประพฤติของตัวบุคคล"
        },
        {
          id: "ld-5",
          left: "15 เมษายน 2562",
          right: "วันให้ไว้ (ลงพระปรมาภิไธย พ.ร.บ.จริยธรรมฯ)",
          note: "จำลำดับ 3 วันให้แม่น ให้ไว้วันที่ 15 ประกาศวันที่ 16 และมีผลบังคับใช้วันที่ 17"
        },
        {
          id: "ld-6",
          left: "16 เมษายน 2562",
          right: "วันประกาศในราชกิจจานุเบกษา",
          note: "จำลำดับ 3 วันให้แม่น ให้ไว้วันที่ 15 ประกาศวันที่ 16 และมีผลบังคับใช้วันที่ 17"
        },
        {
          id: "ld-7",
          left: "17 เมษายน 2562",
          right: "วันมีผลใช้บังคับ (พ.ร.บ.จริยธรรมฯ)",
          note: "ตาม ม.2 ใช้บังคับวันถัดจากวันประกาศในราชกิจจานุเบกษา"
        }
      ]
    }
  ];

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"]/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    }[c]));

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function shuffleNonIdentity(arr) {
    const out = shuffle(arr);
    if (out.length > 1 && out.every((item, i) => item.id === arr[i].id)) {
      [out[0], out[1]] = [out[1], out[0]];
    }
    return out;
  }

  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function saveStore(data) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function formatTime(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function bezierPath(x1, y1, startSide, x2, y2, endSide) {
    const dx = Math.abs(x2 - x1);
    const bend = Math.max(24, dx * 0.55);
    const d1 = startSide === "left" ? 1 : -1;
    const d2 = endSide === "left" ? 1 : -1;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + d1 * bend).toFixed(1)} ${y1.toFixed(1)}, ${(x2 + d2 * bend).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  function warnIfCssMissing(container, selector) {
    const probe = container.querySelector(selector);
    if (!probe || getComputedStyle(probe).display === "grid") return;
    const warn = document.createElement("p");
    warn.setAttribute("role", "alert");
    warn.style.cssText =
      "margin:0 0 14px;padding:12px 14px;border:2px solid #d97706;border-radius:10px;background:#fef3c7;color:#78350f;font-size:14px;line-height:1.5";
    warn.textContent =
      '⚠ ยังไม่ได้โหลดไฟล์ match.css — กรุณาวาง match.css ไว้โฟลเดอร์เดียวกับ index.html และเพิ่ม <link rel="stylesheet" href="match.css"> ต่อจาก style.css';
    probe.parentNode.insertBefore(warn, probe);
  }

  function open({ container, onHome }) {
    if (!container) return;

    let store = loadStore();
    let timerId = null;
    let errorTimer = null;
    let finishTimer = null;
    let cleanupBoard = null;

    const arrowSvg = `<svg class="mode-arrow" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l6 6-6 6"/></svg>`;

    function teardown() {
      if (timerId) { clearInterval(timerId); timerId = null; }
      if (errorTimer) { clearTimeout(errorTimer); errorTimer = null; }
      if (finishTimer) { clearTimeout(finishTimer); finishTimer = null; }
      if (typeof cleanupBoard === "function") { cleanupBoard(); cleanupBoard = null; }
    }

    function goHome() {
      teardown();
      container.classList.remove("match-mode");
      if (typeof onHome === "function") onHome();
    }

    function setBest(deckId, mistakes, timeMs) {
      if (!store.best || typeof store.best !== "object") store.best = {};
      const prev = store.best[deckId];
      const better =
        !prev ||
        mistakes < prev.mistakes ||
        (mistakes === prev.mistakes && timeMs < prev.timeMs);
      if (better) {
        store.best[deckId] = { mistakes, timeMs };
        saveStore(store);
      }
    }

    function getBestText(deckId) {
      const b = store.best?.[deckId];
      if (!b) return "ยังไม่เคยเล่น";
      return `สถิติดีที่สุด พลาด ${b.mistakes} ครั้ง ใช้เวลา ${formatTime(b.timeMs)}`;
    }

    function isTimerHidden() {
      return Boolean(store.hideTimer);
    }

    function renderPicker() {
      teardown();
      container.classList.remove("home-mode", "quiz-mode", "has-passage");
      container.classList.add("match-mode");

      const totalPairs = DECKS.reduce((sum, d) => sum + d.pairs.length, 0);
      const clearedCount = DECKS.filter((d) => store.best?.[d.id]).length;

      container.innerHTML = `
        <header class="match-head">
          <div>
            <p class="kicker">มินิเกมฝึกสมาธิเรื่องกฎหมายและจริยธรรม</p>
            <h1 id="match-title" tabindex="-1">จับคู่กฎหมาย / จริยธรรม</h1>
            <p class="sub">ลากเส้นหรือแตะเชื่อมการ์ดฝั่งซ้ายกับฝั่งขวาให้ครบชุด ไม่กระทบชุดข้อสอบที่ทำค้างไว้</p>
          </div>
          <button class="btn match-back-btn" id="match-home" type="button">กลับหน้าแรก</button>
        </header>
        <section class="stats-grid match-stats" aria-label="ภาพรวมมินิเกมจับคู่">
          <div class="stat-box stat-total">
            <p class="stat-label">ชุดจับคู่ทั้งหมด</p>
            <p class="stat-val">${DECKS.length} ชุด</p>
            <p class="stat-sub">รวม ${totalPairs} คู่คำสำคัญ</p>
          </div>
          <div class="stat-box">
            <p class="stat-label">เล่นผ่านแล้ว</p>
            <p class="stat-val">${clearedCount} / ${DECKS.length} ชุด</p>
            <p class="stat-sub">เก็บสถิติแยกจากไฟล์สำรองข้อสอบหลัก</p>
          </div>
          <div class="stat-box">
            <p class="stat-label">ตัวจับเวลา</p>
            <p class="stat-val">${isTimerHidden() ? "ซ่อนอยู่" : "เปิดอยู่"}</p>
            <button class="match-link-toggle" id="match-toggle-timer" type="button">${isTimerHidden() ? "แสดงนาฬิกาจับเวลา" : "ซ่อนนาฬิกา (ลดแรงกดดัน)"}</button>
          </div>
        </section>
        <section aria-labelledby="match-deck-heading">
          <div class="section-head">
            <h2 id="match-deck-heading">เลือกชุดที่ต้องการฝึก</h2>
            <p class="section-note">สุ่มสลับตำแหน่งทุกครั้งที่เริ่ม</p>
          </div>
          <div class="match-deck-grid">
            ${DECKS.map((deck) => `
              <button class="btn mode-card match-deck-card" type="button" data-deck="${esc(deck.id)}">
                <span class="btn-copy">
                  <strong>${esc(deck.title)}</strong>
                  <small>${esc(deck.desc)}</small>
                  <small class="match-deck-meta">${deck.pairs.length} คู่${esc(getBestText(deck.id))}</small>
                </span>
                ${arrowSvg}
              </button>
            `).join("")}
          </div>
        </section>
      `;

      warnIfCssMissing(container, ".match-deck-grid");

      container.querySelector("#match-home").onclick = goHome;
      container.querySelector("#match-toggle-timer").onclick = () => {
        store.hideTimer = !isTimerHidden();
        saveStore(store);
        renderPicker();
      };
      container.querySelectorAll("[data-deck]").forEach((btn) => {
        btn.onclick = () => startDeck(btn.dataset.deck);
      });
      container.querySelector("#match-title").focus();
    }

    function startDeck(deckId) {
      const deckIndex = DECKS.findIndex((d) => d.id === deckId);
      if (deckIndex < 0) return;
      const deck = DECKS[deckIndex];

      teardown();
      container.classList.remove("home-mode", "quiz-mode", "has-passage");
      container.classList.add("match-mode");

      const leftOrder = shuffle(deck.pairs);
      const rightOrder = shuffleNonIdentity(leftOrder);
      const pairById = new Map(deck.pairs.map((p) => [p.id, p]));
      const total = deck.pairs.length;

      let selected = null;
      let focusedPairId = null;
      let dragState = null;
      let dropTarget = null;
      let suppressNextClick = false;
      let errorLine = null;
      const matchedPairs = [];
      const matchedMap = new Map();
      const wrongPairIds = new Set();
      let mistakes = 0;
      const startedAt = Date.now();

      container.innerHTML = `
        <section class="quiz-top match-top" aria-label="ความคืบหน้าการจับคู่">
          <div class="meta">
            <span id="match-deck-name">${esc(deck.title)}</span>
            <span class="match-counters">
              <span class="match-pill" id="match-count">โยงแล้ว 0 / ${total}</span>
              <span class="match-pill" id="match-mistakes">พลาด 0</span>
              <span class="match-pill" id="match-timer"${isTimerHidden() ? " hidden" : ""}>00:00</span>
            </span>
          </div>
          <progress class="progress" id="match-progress" max="${total}" value="0" aria-label="จับคู่แล้ว 0 จาก ${total} คู่"></progress>
        </section>

        <section class="match-board-card" aria-labelledby="match-play-title">
          <div class="match-board-head">
            <h1 class="match-play-title" id="match-play-title" tabindex="-1">โยงเส้นจับคู่ให้ตรงกัน</h1>
            <div class="match-toolbar">
              <button class="match-tool-btn" id="match-inplay-timer" type="button">${isTimerHidden() ? "แสดงเวลา" : "ซ่อนเวลา"}</button>
              <button class="match-tool-btn" id="match-restart" type="button">สลับใหม่</button>
              <button class="match-tool-btn" id="match-picker" type="button">เปลี่ยนชุด</button>
            </div>
          </div>

          <p class="match-status" id="match-status" role="status" aria-live="polite">แตะเลือกฝั่งซ้ายแล้วแตะฝั่งขวา หรือกดลากจากจุดกลมเพื่อโยงเส้น</p>

          <div class="match-stage" id="match-stage" role="group" aria-label="กระดานจับคู่ 2 ฝั่งพร้อมเส้นโยง">
            <svg class="match-wires" id="match-wires" aria-hidden="true"></svg>

            <div class="match-col" id="match-col-left">
              <div class="match-col-head"><span class="match-step-num">1</span><span>โจทย์ / คำหลัก</span></div>
              <div class="match-col-list">
                ${leftOrder.map((item) => `
                  <button class="match-tile match-left" type="button" data-side="left" data-id="${esc(item.id)}" aria-pressed="false">
                    <span class="match-tile-text">${esc(item.left)}</span>
                    <span class="match-dot" aria-hidden="true"></span>
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="match-col" id="match-col-right">
              <div class="match-col-head"><span class="match-step-num">2</span><span>คำตอบ / หลักเกณฑ์</span></div>
              <div class="match-col-list">
                ${rightOrder.map((item) => `
                  <button class="match-tile match-right" type="button" data-side="right" data-id="${esc(item.id)}" aria-pressed="false">
                    <span class="match-dot" aria-hidden="true"></span>
                    <span class="match-tile-text">${esc(item.right)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </section>

        <div class="match-footer-actions">
          <button class="btn" id="match-go-home" type="button">กลับหน้าแรก</button>
        </div>
      `;

      warnIfCssMissing(container, ".match-stage");

      const stage = container.querySelector("#match-stage");
      const svg = container.querySelector("#match-wires");
      const countEl = container.querySelector("#match-count");
      const mistakesEl = container.querySelector("#match-mistakes");
      const timerEl = container.querySelector("#match-timer");
      const progressEl = container.querySelector("#match-progress");
      const statusEl = container.querySelector("#match-status");
      const timerToggleBtn = container.querySelector("#match-inplay-timer");
      const colLeft = container.querySelector("#match-col-left");
      const colRight = container.querySelector("#match-col-right");

      timerId = setInterval(() => {
        timerEl.textContent = formatTime(Date.now() - startedAt);
      }, 1000);

      function getTile(side, id) {
        return container.querySelector(`.match-tile[data-side="${side}"][data-id="${id}"]`);
      }

      function getDotCenter(side, id) {
        const tile = getTile(side, id);
        if (!tile) return null;
        const dot = tile.querySelector(".match-dot");
        const sRect = stage.getBoundingClientRect();
        const dRect = (dot || tile).getBoundingClientRect();
        return {
          x: dRect.left + dRect.width / 2 - sRect.left,
          y: dRect.top + dRect.height / 2 - sRect.top
        };
      }

      function drawStaticWires(previewLine = null) {
        svg.innerHTML = "";
        const sRect = stage.getBoundingClientRect();
        if (!sRect.width || !sRect.height) return;
        svg.setAttribute("viewBox", `0 0 ${sRect.width} ${sRect.height}`);

        for (const item of matchedPairs) {
          const p1 = getDotCenter("left", item.id);
          const p2 = getDotCenter("right", item.id);
          if (!p1 || !p2) continue;
          const focused = focusedPairId === item.id;
          svg.appendChild(svgEl("path", {
            d: bezierPath(p1.x, p1.y, "left", p2.x, p2.y, "right"),
            class: `match-wire is-matched${focused ? " is-focused" : ""}`,
            stroke: item.color
          }));
        }

        if (errorLine) {
          const p1 = getDotCenter("left", errorLine.leftId);
          const p2 = getDotCenter("right", errorLine.rightId);
          if (p1 && p2) {
            svg.appendChild(svgEl("path", {
              d: bezierPath(p1.x, p1.y, "left", p2.x, p2.y, "right"),
              class: "match-wire is-error"
            }));
          }
        }

        if (previewLine) {
          const p1 = getDotCenter(previewLine.side, previewLine.id);
          if (p1) {
            const endSide = previewLine.side === "left" ? "right" : "left";
            svg.appendChild(svgEl("path", {
              d: bezierPath(p1.x, p1.y, previewLine.side, previewLine.x, previewLine.y, endSide),
              class: "match-wire is-preview"
            }));
            svg.appendChild(svgEl("circle", {
              cx: previewLine.x,
              cy: previewLine.y,
              r: 4.5,
              fill: "var(--accent)",
              class: "match-wire-pin"
            }));
          }
        }
      }

      function setFocusPair(pairId) {
        focusedPairId = pairId || null;
        if (focusedPairId) stage.dataset.focus = focusedPairId;
        else delete stage.dataset.focus;
        container.querySelectorAll(".match-tile.is-focused").forEach((el) => el.classList.remove("is-focused"));
        if (focusedPairId) {
          getTile("left", focusedPairId)?.classList.add("is-focused");
          getTile("right", focusedPairId)?.classList.add("is-focused");
        }
        drawStaticWires();
      }

      function setStatus(text, tone = "neutral") {
        statusEl.textContent = text;
        statusEl.className = `match-status${tone === "good" ? " is-good" : tone === "bad" ? " is-bad" : ""}`;
      }

      function clearErrorFlash() {
        if (errorTimer) { clearTimeout(errorTimer); errorTimer = null; }
        errorLine = null;
        container.querySelectorAll(".match-tile.is-error").forEach((el) => el.classList.remove("is-error"));
        drawStaticWires();
      }

      function clearDropTarget() {
        if (dropTarget) {
          dropTarget.classList.remove("is-drop-target");
          dropTarget = null;
        }
      }

      function clearSelectionVisuals() {
        container.querySelectorAll(".match-tile.is-selected").forEach((el) => {
          el.classList.remove("is-selected");
          el.setAttribute("aria-pressed", "false");
        });
        colLeft.classList.remove("is-target-col");
        colRight.classList.remove("is-target-col");
      }

      function selectTile(side, id) {
        selected = { side, id };
        setFocusPair(null);
        clearSelectionVisuals();
        const tile = getTile(side, id);
        if (!tile) return;
        tile.classList.add("is-selected");
        tile.setAttribute("aria-pressed", "true");
        if (side === "left") {
          colRight.classList.add("is-target-col");
          setStatus("เลือกแล้ว — แตะหรือลากไปต่อกับฝั่งขวา (กดใบเดิมซ้ำเพื่อยกเลิก)");
        } else {
          colLeft.classList.add("is-target-col");
          setStatus("เลือกแล้ว — แตะหรือลากไปต่อกับฝั่งซ้าย (กดใบเดิมซ้ำเพื่อยกเลิก)");
        }
      }

      function attemptMatch(sideA, idA, sideB, idB) {
        const leftId = sideA === "left" ? idA : idB;
        const rightId = sideA === "right" ? idA : idB;
        const leftTile = getTile("left", leftId);
        const rightTile = getTile("right", rightId);
        clearSelectionVisuals();
        clearDropTarget();
        selected = null;

        if (leftId === rightId) {
          const pairNo = matchedPairs.length + 1;
          const color = WIRE_VARS[(pairNo - 1) % WIRE_VARS.length];
          matchedPairs.push({ id: leftId, pairNo, color });
          matchedMap.set(leftId, color);
          [leftTile, rightTile].forEach((tile) => {
            if (!tile) return;
            tile.classList.add("is-matched");
            tile.style.setProperty("--pair-color", color);
            tile.setAttribute("aria-pressed", "false");
            const dot = tile.querySelector(".match-dot");
            if (dot) dot.textContent = String(pairNo);
          });
          const pair = pairById.get(leftId);
          countEl.textContent = `โยงแล้ว ${pairNo} / ${total}`;
          progressEl.value = pairNo;
          progressEl.setAttribute("aria-label", `จับคู่แล้ว ${pairNo} จาก ${total} คู่`);
          setStatus(`คู่ ${pairNo} ถูกต้อง! จำสั้น ๆ ${pair.note}`, "good");
          drawStaticWires();

          if (pairNo === total) {
            const elapsedMs = Date.now() - startedAt;
            if (timerId) { clearInterval(timerId); timerId = null; }
            timerEl.textContent = formatTime(elapsedMs);
            setBest(deck.id, mistakes, elapsedMs);
            finishTimer = setTimeout(() => {
              finishTimer = null;
              renderSummary(deckIndex, mistakes, elapsedMs, wrongPairIds);
            }, 850);
          }
        } else {
          mistakes += 1;
          wrongPairIds.add(leftId);
          wrongPairIds.add(rightId);
          mistakesEl.textContent = `พลาด ${mistakes}`;
          mistakesEl.classList.add("is-bad");
          leftTile?.classList.add("is-error");
          rightTile?.classList.add("is-error");
          errorLine = { leftId, rightId };
          drawStaticWires();
          setStatus("ยังไม่ตรงกัน — ลองสังเกตคีย์เวิร์ดแล้วโยงใหม่อีกครั้ง", "bad");
          errorTimer = setTimeout(clearErrorFlash, 650);
        }
      }

      function handleTileClick(side, id) {
        if (suppressNextClick || finishTimer) return;

        if (matchedMap.has(id)) {
          clearSelectionVisuals();
          selected = null;
          setFocusPair(focusedPairId === id ? null : id);
          const pair = pairById.get(id);
          if (focusedPairId && pair) {
            setStatus(`เน้นเส้นคู่ของ "${pair.left}" ↔ "${pair.right}" — แตะอีกครั้งเพื่อแสดงทุกเส้น`);
          } else {
            setStatus("แสดงเส้นทั้งหมดแล้ว — แตะการ์ดที่เหลือเพื่อโยงต่อ");
          }
          return;
        }

        clearErrorFlash();
        if (!selected) {
          selectTile(side, id);
          return;
        }
        if (selected.side === side && selected.id === id) {
          clearSelectionVisuals();
          selected = null;
          drawStaticWires();
          setStatus("ยกเลิกการเลือกแล้ว — แตะหรือลากเส้นเพื่อจับคู่ต่อ");
          return;
        }
        if (selected.side === side) {
          selectTile(side, id);
          drawStaticWires();
          return;
        }
        attemptMatch(selected.side, selected.id, side, id);
      }

      function findOppositeTileAt(x, y, fromSide) {
        const el = document.elementFromPoint(x, y);
        const tile = el?.closest(".match-tile");
        if (!tile || !stage.contains(tile)) return null;
        if (tile.dataset.side === fromSide || matchedMap.has(tile.dataset.id)) return null;
        return tile;
      }

      function onPointerMove(e) {
        if (finishTimer) return;
        const sRect = stage.getBoundingClientRect();

        if (dragState) {
          const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
          if (!dragState.moved && dist > 10) {
            dragState.moved = true;
            suppressNextClick = true;
            clearErrorFlash();
            selectTile(dragState.side, dragState.id);
          }
          if (dragState.moved) {
            const target = findOppositeTileAt(e.clientX, e.clientY, dragState.side);
            if (target !== dropTarget) {
              clearDropTarget();
              if (target) {
                dropTarget = target;
                dropTarget.classList.add("is-drop-target");
              }
            }
            const endPos = target
              ? getDotCenter(target.dataset.side, target.dataset.id)
              : { x: e.clientX - sRect.left, y: e.clientY - sRect.top };
            drawStaticWires({ side: dragState.side, id: dragState.id, x: endPos.x, y: endPos.y });
          }
          return;
        }

        if (selected && e.pointerType === "mouse") {
          const inside =
            e.clientX >= sRect.left - 16 &&
            e.clientX <= sRect.right + 16 &&
            e.clientY >= sRect.top - 16 &&
            e.clientY <= sRect.bottom + 16;
          if (!inside) {
            drawStaticWires();
            return;
          }
          const target = findOppositeTileAt(e.clientX, e.clientY, selected.side);
          const endPos = target
            ? getDotCenter(target.dataset.side, target.dataset.id)
            : { x: e.clientX - sRect.left, y: e.clientY - sRect.top };
          drawStaticWires({ side: selected.side, id: selected.id, x: endPos.x, y: endPos.y });
        }
      }

      function onPointerUp(e) {
        if (!dragState) return;
        const active = dragState;
        dragState = null;

        if (active.moved) {
          const target = findOppositeTileAt(e.clientX, e.clientY, active.side);
          clearDropTarget();
          if (target) {
            attemptMatch(active.side, active.id, target.dataset.side, target.dataset.id);
          } else {
            clearSelectionVisuals();
            selected = null;
            drawStaticWires();
          }
          setTimeout(() => { suppressNextClick = false; }, 0);
        }
      }

      container.querySelectorAll(".match-tile").forEach((tile) => {
        const side = tile.dataset.side;
        const id = tile.dataset.id;

        tile.addEventListener("pointerdown", (e) => {
          if (finishTimer || matchedMap.has(id)) return;
          if (e.pointerType === "mouse" && e.button !== 0) return;
          dragState = { side, id, startX: e.clientX, startY: e.clientY, moved: false };
        });

        tile.addEventListener("click", () => handleTileClick(side, id));

        tile.addEventListener("pointerenter", () => {
          if (matchedMap.has(id) && !selected && !dragState) setFocusPair(id);
        });
        tile.addEventListener("pointerleave", () => {
          if (focusedPairId === id && !selected && !dragState) setFocusPair(null);
        });
      });

      const onResize = () => drawStaticWires();
      const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
      if (ro) ro.observe(stage);
      window.addEventListener("resize", onResize);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (stage.isConnected) drawStaticWires();
        });
      }

      cleanupBoard = () => {
        if (ro) ro.disconnect();
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
      };

      timerToggleBtn.onclick = () => {
        store.hideTimer = !isTimerHidden();
        saveStore(store);
        timerEl.hidden = isTimerHidden();
        timerToggleBtn.textContent = isTimerHidden() ? "แสดงเวลา" : "ซ่อนเวลา";
      };
      container.querySelector("#match-restart").onclick = () => startDeck(deck.id);
      container.querySelector("#match-picker").onclick = renderPicker;
      container.querySelector("#match-go-home").onclick = goHome;
      requestAnimationFrame(() => drawStaticWires());
      container.querySelector("#match-play-title").focus();
    }

    function renderSummary(deckIndex, mistakes, elapsedMs, wrongPairIds) {
      teardown();
      const deck = DECKS[deckIndex];
      const total = deck.pairs.length;
      const accuracy = Math.round((total / (total + mistakes)) * 100);
      const nextDeck = DECKS[(deckIndex + 1) % DECKS.length];
      const missedPairs = deck.pairs.filter((p) => wrongPairIds.has(p.id));

      container.innerHTML = `
        <header class="result-head">
          <p class="kicker">สรุปผลการจับคู่ ${esc(deck.title)}</p>
          <h1 id="match-result-title" tabindex="-1">จับคู่ครบแล้ว</h1>
        </header>
        <section class="score-card" aria-label="ผลคะแนนรอบนี้">
          <p class="section-note">ความแม่นยำ</p>
          <div class="score">${accuracy}<span class="score-total">%</span></div>
          <p class="result-msg" role="status">จับคู่ครบ ${total} คู่ พลาด ${mistakes} ครั้ง ใช้เวลา ${formatTime(elapsedMs)}</p>
          <p class="result-msg">${esc(getBestText(deck.id))}</p>
        </section>
        ${missedPairs.length ? `
          <section aria-labelledby="match-review-title">
            <div class="section-head review-head">
              <h2 id="match-review-title">คู่ที่ควรทบทวน</h2>
              <p class="section-note">คู่ที่เคยโยงสลับกันในรอบนี้</p>
            </div>
            <div class="miss-list">
              ${missedPairs.map((pair) => `
                <article class="miss">
                  <b>${esc(pair.left)}</b>
                  <span>คู่ที่ถูก ${esc(pair.right)}</span>
                  <small><b>จำสั้น ๆ</b> ${esc(pair.note)}</small>
                </article>
              `).join("")}
            </div>
          </section>
        ` : `
          <div class="all-correct">
            <strong>แม่นครบทุกคู่โดยไม่พลาด</strong>
            <p class="best">ลองขยับไปเล่นชุดถัดไปหรือจับเวลาทำสถิติใหม่ได้</p>
          </div>
        `}
        <div class="result-actions">
          <button class="btn primary" id="match-next-deck" type="button">ชุดถัดไป ${esc(nextDeck.title)}</button>
          <button class="btn" id="match-replay" type="button">เล่นชุดนี้ใหม่ (สลับตำแหน่ง)</button>
          <button class="btn" id="match-back-picker" type="button">เลือกชุดจับคู่อื่น</button>
          <button class="btn" id="match-summary-home" type="button">กลับหน้าแรก</button>
        </div>
      `;

      container.querySelector("#match-next-deck").onclick = () => startDeck(nextDeck.id);
      container.querySelector("#match-replay").onclick = () => startDeck(deck.id);
      container.querySelector("#match-back-picker").onclick = renderPicker;
      container.querySelector("#match-summary-home").onclick = goHome;
      container.querySelector("#match-result-title").focus();
    }

    renderPicker();
  }

  window.KPQ_MATCH = { open, DECKS };
})();
