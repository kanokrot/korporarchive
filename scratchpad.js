(function () {
  "use strict";

  const W = 1000, H = 600;
  const MAX_STROKES = 300;
  const MAX_PER_QUESTION = 16000;
  const MAX_TOTAL = 120000;
  const PEN_PX = 2.4, ERASER_PX = 20, MIN_STEP = 2;
  let activeTab = "draw";

  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  function cleanStrokes(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    let count = 0;
    for (const s of raw) {
      if (out.length >= MAX_STROKES) break;
      if (!s || typeof s !== "object" || (s.t !== "p" && s.t !== "e")) continue;
      if (!Array.isArray(s.p) || s.p.length < 2 || s.p.length % 2) continue;
      const pts = [];
      let ok = true;
      for (let i = 0; i < s.p.length; i += 2) {
        const x = s.p[i], y = s.p[i + 1];
        if (!Number.isFinite(x) || !Number.isFinite(y)) { ok = false; break; }
        pts.push(clamp(Math.round(x), 0, W), clamp(Math.round(y), 0, H));
      }
      if (!ok) continue;
      if (count + pts.length > MAX_PER_QUESTION) break;
      count += pts.length;
      out.push({ t: s.t, p: pts });
    }
    return out;
  }

  function cleanDrawings(raw, allowedIds) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    let total = 0;
    for (const [id, strokes] of Object.entries(raw)) {
      if (allowedIds && !allowedIds.has(id)) continue;
      const clean = cleanStrokes(strokes);
      if (!clean.length) continue;
      const n = clean.reduce((sum, stroke) => sum + stroke.p.length, 0);
      if (total + n > MAX_TOTAL) continue;
      total += n;
      out[id] = clean;
    }
    return out;
  }

  function injectStyle() {
    if (document.getElementById("kpq-scratch-style")) return;
    const style = document.createElement("style");
    style.id = "kpq-scratch-style";
    style.textContent = `
.kpq-scratch-tabs,.kpq-draw-tools{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.kpq-scratch-tab,.kpq-scratch-tool{font:inherit;font-size:14px;min-height:44px;padding:8px 12px;color:var(--secondary);background:var(--surface);border:1px solid var(--line);border-radius:8px;cursor:pointer;touch-action:manipulation}
.kpq-scratch-tab[aria-pressed="true"],.kpq-scratch-tool[aria-pressed="true"]{background:var(--raised);color:var(--ink);font-weight:500}
.kpq-scratch-tab:focus-visible,.kpq-scratch-tool:focus-visible,.kpq-draw-canvas:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.kpq-scratch-tool:disabled{opacity:.4;cursor:default}
.kpq-draw-canvas{display:block;width:100%;height:auto;aspect-ratio:5/3;border:1px solid color-mix(in srgb,currentColor 25%,transparent);border-radius:10px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:crosshair;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 27px,color-mix(in srgb,currentColor 12%,transparent) 27px,color-mix(in srgb,currentColor 12%,transparent) 28px)}
.kpq-draw-hint{margin:8px 0 0;color:var(--secondary);font-size:13px;line-height:20px}
`;
    document.head.appendChild(style);
  }

  function makeButton(className, label) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    return button;
  }

  function attach(root, opts) {
    if (!root || root.dataset.kpqScratch) return;
    root.dataset.kpqScratch = "1";
    injectStyle();

    const onChange = typeof opts?.onChange === "function" ? opts.onChange : () => {};
    let strokes = cleanStrokes(opts?.strokes);
    let tool = "p";
    let current = null;
    let keyboardPoint = [500, 300];
    let ink = "#000";

    // move existing text pad (textarea etc.) into its own pane
    const textPane = document.createElement("div");
    while (root.firstChild) textPane.appendChild(root.firstChild);

    const tabs = document.createElement("div");
    tabs.className = "kpq-scratch-tabs";
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", "โหมดพื้นที่ทด");
    const tabText = makeButton("kpq-scratch-tab", "พิมพ์");
    const tabDraw = makeButton("kpq-scratch-tab", "เขียน");
    tabs.append(tabText, tabDraw);

    const drawPane = document.createElement("div");
    const tools = document.createElement("div");
    tools.className = "kpq-draw-tools";
    const penBtn = makeButton("kpq-scratch-tool", "ปากกา");
    const eraserBtn = makeButton("kpq-scratch-tool", "ยางลบ");
    const undoBtn = makeButton("kpq-scratch-tool", "ย้อนกลับ");
    const clearBtn = makeButton("kpq-scratch-tool", "ล้าง");
    tools.append(penBtn, eraserBtn, undoBtn, clearBtn);

    const canvas = document.createElement("canvas");
    canvas.className = "kpq-draw-canvas";
    canvas.setAttribute("aria-label", "พื้นที่เขียนทด วาดด้วยนิ้วหรือปากกา");
    canvas.tabIndex = 0;
    const ctx = canvas.getContext("2d");
    const hint = document.createElement("p");
    hint.className = "kpq-draw-hint";
    hint.id = "kpq-draw-hint";
    hint.textContent = "ใช้นิ้วหรือปากกาวาด หรือโฟกัสพื้นที่แล้วใช้ปุ่มลูกศรเขียน กด Esc เพื่อจบเส้น ระบบบันทึกให้อัตโนมัติ";
    canvas.setAttribute("aria-describedby", hint.id);

    drawPane.append(tools, canvas, hint);
    root.append(tabs, textPane, drawPane);

    const used = () => strokes.reduce((sum, s) => sum + s.p.length, 0);

    function applyStyle(type) {
      const dpr = window.devicePixelRatio || 1;
      ctx.globalCompositeOperation = type === "e" ? "destination-out" : "source-over";
      ctx.strokeStyle = ink;
      ctx.lineWidth = (type === "e" ? ERASER_PX : PEN_PX) * dpr;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }

    function paintStroke(stroke) {
      const sx = canvas.width / W, sy = canvas.height / H, pts = stroke.p;
      ctx.save();
      applyStyle(stroke.t);
      ctx.beginPath();
      ctx.moveTo(pts[0] * sx, pts[1] * sy);
      if (pts.length === 2) {
        ctx.lineTo(pts[0] * sx + 0.01, pts[1] * sy);
      } else {
        for (let i = 2; i < pts.length - 2; i += 2) {
          const mx = ((pts[i] + pts[i + 2]) / 2) * sx;
          const my = ((pts[i + 1] + pts[i + 3]) / 2) * sy;
          ctx.quadraticCurveTo(pts[i] * sx, pts[i + 1] * sy, mx, my);
        }
        ctx.lineTo(pts[pts.length - 2] * sx, pts[pts.length - 1] * sy);
      }
      ctx.stroke();
      ctx.restore();
    }

    function paintSegment(type, x1, y1, x2, y2) {
      const sx = canvas.width / W, sy = canvas.height / H;
      ctx.save();
      applyStyle(type);
      ctx.beginPath();
      ctx.moveTo(x1 * sx, y1 * sy);
      ctx.lineTo(x2 * sx + 0.01, y2 * sy);
      ctx.stroke();
      ctx.restore();
    }

    function redraw() {
      ink = getComputedStyle(canvas).color || "#000";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      strokes.forEach(paintStroke);
      if (document.activeElement === canvas) {
        const x = keyboardPoint[0] / W * canvas.width;
        const y = keyboardPoint[1] / H * canvas.height;
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = ink;
        ctx.lineWidth = Math.max(2, window.devicePixelRatio || 1);
        ctx.beginPath();
        ctx.arc(x, y, 6 * (window.devicePixelRatio || 1), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const dpr = window.devicePixelRatio || 1;
      const w = Math.round(rect.width * dpr), h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      redraw();
    }

    function refreshButtons() {
      penBtn.setAttribute("aria-pressed", String(tool === "p"));
      eraserBtn.setAttribute("aria-pressed", String(tool === "e"));
      undoBtn.disabled = !strokes.length;
      clearBtn.disabled = !strokes.length;
    }

    function sync() {
      refreshButtons();
      onChange(strokes);
    }

    function point(e) {
      const r = canvas.getBoundingClientRect();
      return [
        clamp(Math.round(((e.clientX - r.left) / r.width) * W), 0, W),
        clamp(Math.round(((e.clientY - r.top) / r.height) * H), 0, H)
      ];
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      endStroke();
      if (strokes.length >= MAX_STROKES || used() + 4 > MAX_PER_QUESTION) {
        hint.textContent = "พื้นที่ทดข้อนี้เต็มแล้ว กดย้อนกลับหรือล้างก่อน";
        return;
      }
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      const [x, y] = point(e);
      current = { t: tool, p: [x, y] };
      paintSegment(tool, x, y, x, y);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!current) return;
      e.preventDefault();
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      for (const ev of list.length ? list : [e]) {
        const [x, y] = point(ev);
        const n = current.p.length;
        const px = current.p[n - 2], py = current.p[n - 1];
        if (Math.hypot(x - px, y - py) < MIN_STEP) continue;
        if (used() + n + 2 > MAX_PER_QUESTION) break;
        current.p.push(x, y);
        paintSegment(current.t, px, py, x, y);
      }
    });

    function endStroke() {
      if (!current) return;
      strokes.push(current);
      current = null;
      redraw();
      sync();
    }
    canvas.addEventListener("pointerup", endStroke);
    canvas.addEventListener("pointercancel", endStroke);
    canvas.addEventListener("blur", () => { endStroke(); redraw(); });
    canvas.addEventListener("focus", redraw);
    canvas.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        endStroke();
        return;
      }
      const directions = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
      const direction = directions[e.key];
      if (!direction) return;
      e.preventDefault();
      if (strokes.length >= MAX_STROKES || used() + (current?.p.length || 2) + 2 > MAX_PER_QUESTION) {
        hint.textContent = "พื้นที่ทดเต็มแล้ว กดย้อนกลับหรือล้างก่อน";
        endStroke();
        return;
      }
      if (!current) current = { t: tool, p: [...keyboardPoint] };
      const step = e.shiftKey ? 40 : 12;
      const [x, y] = keyboardPoint;
      const nx = clamp(x + direction[0] * step, 0, W);
      const ny = clamp(y + direction[1] * step, 0, H);
      if (nx === x && ny === y) return;
      current.p.push(nx, ny);
      paintSegment(current.t, x, y, nx, ny);
      keyboardPoint = [nx, ny];
      redraw();
    });
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());

    penBtn.onclick = () => { tool = "p"; refreshButtons(); };
    eraserBtn.onclick = () => { tool = "e"; refreshButtons(); };
    undoBtn.onclick = () => { strokes.pop(); hint.textContent = "เขียนด้วยนิ้วหรือปากกา บันทึกอัตโนมัติในชุดนี้"; redraw(); sync(); };
    clearBtn.onclick = () => { strokes = []; hint.textContent = "เขียนด้วยนิ้วหรือปากกา บันทึกอัตโนมัติในชุดนี้"; redraw(); sync(); };

    function setTab(tab) {
      activeTab = tab;
      textPane.hidden = tab !== "text";
      drawPane.hidden = tab !== "draw";
      tabText.setAttribute("aria-pressed", String(tab === "text"));
      tabDraw.setAttribute("aria-pressed", String(tab === "draw"));
      if (tab === "draw") requestAnimationFrame(resize);
    }
    tabText.onclick = () => setTab("text");
    tabDraw.onclick = () => setTab("draw");

    if (typeof ResizeObserver === "function") new ResizeObserver(resize).observe(canvas);
    else window.addEventListener("resize", resize);

    refreshButtons();
    setTab(activeTab);
  }

  window.KPQ_SCRATCH = { attach, cleanStrokes, cleanDrawings };
})();
