import { PREFIXES, PREFIX_LIST } from "./data/prefixes.js";
import { REGIONS, ROOTS } from "./data/roots.js";

const MAP_W = 4240;
const MAP_H = 3060;

// ==================== 全局状态 ====================
const state = {
  x: 0,
  y: 0,
  scale: 0.42,
  minScale: 0.24,
  maxScale: 2.2,
  dragging: false,
  dragStartX: 0,
  dragStartY: 0,
  camStartX: 0,
  camStartY: 0,
  activePrefix: null,
  selectedWord: null,
  selectedRoot: null,
  animFrame: null,
  // 漫游模式状态
  tour: {
    active: false,
    paused: false,
    voice: true,
    speed: 1.0,
    steps: [],
    index: 0,
    timer: null
  }
};

// DOM 引用
const els = {
  viewport: document.getElementById("viewport"),
  stage: document.getElementById("canvasStage"),
  regionsLayer: document.getElementById("regionsLayer"),
  routeLayer: document.getElementById("routeLayer"),
  linksLayer: document.getElementById("linksLayer"),
  nodesLayer: document.getElementById("nodesLayer"),
  regionPills: document.getElementById("regionPills"),
  prefixList: document.getElementById("prefixList"),
  btnResetFilter: document.getElementById("btnResetFilter"),
  searchInput: document.getElementById("searchInput"),
  searchResults: document.getElementById("searchResults"),
  inspector: document.getElementById("inspector"),
  inspectorBody: document.getElementById("inspectorBody"),
  btnCloseInspector: document.getElementById("btnCloseInspector"),
  zoomReadout: document.getElementById("zoomReadout"),
  minimapBox: document.getElementById("minimapBox"),
  minimapCanvas: document.getElementById("minimapCanvas"),
  minimapViewport: document.getElementById("minimapViewport"),
  btnZoomIn: document.getElementById("btnZoomIn"),
  btnZoomOut: document.getElementById("btnZoomOut"),
  btnFitAll: document.getElementById("btnFitAll"),
  hintPill: document.getElementById("hintPill"),
  brandMeta: document.getElementById("brandMeta"),
  // Tour HUD
  btnStartTour: document.getElementById("btnStartTour"),
  tourHud: document.getElementById("tourHud"),
  tourProgressBar: document.getElementById("tourProgressBar"),
  tourStepMeta: document.getElementById("tourStepMeta"),
  tourFormulaLine: document.getElementById("tourFormulaLine"),
  tourCaption: document.getElementById("tourCaption"),
  btnTourPrev: document.getElementById("btnTourPrev"),
  btnTourPlayPause: document.getElementById("btnTourPlayPause"),
  btnTourNext: document.getElementById("btnTourNext"),
  btnTourSpeed: document.getElementById("btnTourSpeed"),
  btnTourVoice: document.getElementById("btnTourVoice"),
  btnTourExit: document.getElementById("btnTourExit")
};

// 索引缓存：所有单词展平列表（含计算后的地图坐标）
const ALL_WORDS = [];
const WORD_DOM_MAP = new Map();
const LINK_DOM_MAP = new Map();
const ROOT_DOM_MAP = new Map();
const REGION_MAP = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

// ==================== 坐标排布算法（方向驱动 + 防重叠） ====================
function computeWordPositions() {
  ROOTS.forEach((rootObj, rIdx) => {
    rootObj.index = rIdx + 1;
    // 先按前缀的期望方向角排序，保持“同方向前缀尽量落在同方位”的直觉
    const sorted = rootObj.words
      .map((w, i) => ({
        ...w,
        rootId: rootObj.id,
        rootObj,
        prefixObj: PREFIXES[w.prefix] || PREFIXES.inter,
        origIdx: i
      }))
      .sort((a, b) => a.prefixObj.angle - b.prefixObj.angle);

    const count = sorted.length;
    // 椭圆轨道半径：横向略宽，避免中文和长单词水平碰撞
    const rx = count >= 8 ? 205 : 190;
    const ry = count >= 8 ? 168 : 156;
    const startAngle = -155; // 从左上方开始顺时针均匀排布

    sorted.forEach((item, idx) => {
      const angleDeg = startAngle + (360 / count) * idx;
      const rad = (angleDeg * Math.PI) / 180;
      item.x = Math.round(rootObj.x + Math.cos(rad) * rx);
      item.y = Math.round(rootObj.y + Math.sin(rad) * ry);
      item.angleRad = rad;
      ALL_WORDS.push(item);
    });

    rootObj.positionedWords = sorted;
  });

  // 更新真实统计数字
  els.brandMeta.textContent = `${ROOTS.length} 个词根动作 × ${PREFIX_LIST.length} 组前缀方向 = ${ALL_WORDS.length} 个核心单词`;
}

// ==================== 渲染地图 SVG 与 HTML 节点 ====================
function svgEl(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

function renderMap() {
  // 1. 渲染 5 大群岛底板
  REGIONS.forEach((reg, idx) => {
    const g = svgEl("g");
    g.appendChild(
      svgEl("rect", {
        x: reg.x,
        y: reg.y,
        width: reg.w,
        height: reg.h,
        rx: 34,
        fill: reg.bg,
        stroke: reg.border,
        "stroke-width": 2.5,
        "stroke-dasharray": "12 8"
      })
    );

    // 群岛序号与标题（使用 tspan 确保中英文间距永不重叠）
    const titleCn = svgEl("text", {
      x: reg.x + 36,
      y: reg.y + 56,
      fill: reg.color,
      class: "region-title-cn"
    });
    titleCn.textContent = `0${idx + 1} · ${reg.name}`;
    const titleEn = svgEl("tspan", {
      dx: "18",
      class: "region-title-en"
    });
    titleEn.textContent = reg.en;
    titleCn.appendChild(titleEn);
    g.appendChild(titleCn);

    const sub = svgEl("text", {
      x: reg.x + 36,
      y: reg.y + 84,
      class: "region-subtitle"
    });
    sub.textContent = reg.subtitle;
    g.appendChild(sub);

    els.regionsLayer.appendChild(g);
  });

  // 2. 渲染 25 个词根站串联主干航线
  let d = "";
  ROOTS.forEach((r, i) => {
    if (i === 0) {
      d += `M ${r.x} ${r.y}`;
    } else {
      const prev = ROOTS[i - 1];
      const cx = (prev.x + r.x) / 2;
      const cy = (prev.y + r.y) / 2 - (Math.abs(prev.y - r.y) < 100 ? 45 : 0);
      d += ` Q ${cx} ${cy}, ${r.x} ${r.y}`;
    }
  });
  els.routeLayer.appendChild(svgEl("path", { d, class: "main-route-path" }));

  // 3. 渲染词根站 + 派生单词连线与卡片
  ROOTS.forEach((rootObj) => {
    const reg = REGION_MAP[rootObj.region];

    // 词根地标站
    const station = document.createElement("div");
    station.className = "root-station";
    station.style.left = `${rootObj.x}px`;
    station.style.top = `${rootObj.y}px`;
    station.style.setProperty("--station-color", reg.color);
    station.innerHTML = `
      <span class="root-index">#${String(rootObj.index).padStart(2, "0")}</span>
      <span class="root-icon">${rootObj.icon}</span>
      <span class="root-label">${rootObj.root}</span>
      <span class="root-action">${rootObj.action}</span>
      <span class="root-en-action">${rootObj.enAction}</span>
    `;
    station.addEventListener("click", (e) => {
      e.stopPropagation();
      selectRoot(rootObj);
    });
    els.nodesLayer.appendChild(station);
    ROOT_DOM_MAP.set(rootObj.id, station);

    // 单词节点与连线
    rootObj.positionedWords.forEach((w) => {
      const p = w.prefixObj;
      // 微弯曲贝塞尔连线
      const mx = (rootObj.x + w.x) / 2 + Math.cos(w.angleRad + Math.PI / 2) * 18;
      const my = (rootObj.y + w.y) / 2 + Math.sin(w.angleRad + Math.PI / 2) * 18;
      const link = svgEl("path", {
        d: `M ${rootObj.x} ${rootObj.y} Q ${mx} ${my}, ${w.x} ${w.y}`,
        stroke: p.color,
        class: "word-link"
      });
      els.linksLayer.appendChild(link);
      LINK_DOM_MAP.set(w.word, link);

      // 高亮单词中的前缀部分
      const formattedWord = highlightPrefixInWord(w.word, w.pText);

      const node = document.createElement("div");
      node.className = "word-node";
      node.style.left = `${w.x}px`;
      node.style.top = `${w.y}px`;
      node.style.setProperty("--node-color", p.color);
      node.style.setProperty("--node-bg", p.bg);
      node.innerHTML = `
        <div class="word-top">
          <span class="word-text">${formattedWord}</span>
          <span class="word-arrow" title="${p.label} ${p.direction}">${p.arrow}</span>
        </div>
        <div class="word-meaning">${w.meaning}</div>
      `;
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        selectWord(w, true);
      });
      els.nodesLayer.appendChild(node);
      WORD_DOM_MAP.set(w.word, node);
    });
  });
}

function highlightPrefixInWord(word, pText) {
  if (!pText || pText === "—" || pText.includes("(")) return word;
  const clean = pText.replace(/-/g, "").toLowerCase();
  if (clean && word.toLowerCase().startsWith(clean)) {
    return `<span class="word-prefix-part">${word.slice(0, clean.length)}</span>${word.slice(clean.length)}`;
  }
  return word;
}

// ==================== 顶部群岛胶囊 & 底部方向筛选栏 ====================
function renderUIControls() {
  // 5 大群岛快捷跳转
  REGIONS.forEach((reg) => {
    const btn = document.createElement("button");
    btn.className = "region-pill";
    btn.innerHTML = `<span class="dot" style="background:${reg.color}"></span><span>${reg.name.replace("群岛", "").replace("半岛", "").replace("高地", "").replace("海峡", "").replace("大陆", "")}</span>`;
    btn.addEventListener("click", () => {
      const cx = reg.x + reg.w / 2;
      const cy = reg.y + reg.h / 2;
      const fitScale = Math.min(
        (window.innerWidth - 120) / reg.w,
        (window.innerHeight - 180) / reg.h,
        1.05
      );
      flyTo(cx, cy, Math.max(0.45, fitScale));
    });
    els.regionPills.appendChild(btn);
  });

  // 统计每个前缀在全图出现的单词数
  const counts = {};
  ALL_WORDS.forEach((w) => {
    counts[w.prefix] = (counts[w.prefix] || 0) + 1;
  });

  PREFIX_LIST.forEach((p) => {
    const chip = document.createElement("button");
    chip.className = "prefix-chip";
    chip.dataset.prefix = p.id;
    chip.style.setProperty("--chip-color", p.color);
    chip.style.setProperty("--chip-bg", p.bg);
    chip.innerHTML = `
      <span>${p.arrow}</span>
      <span>${p.label}</span>
      <span class="chip-dir">${p.direction.split(" / ")[0]}</span>
      <span class="chip-count">${counts[p.id] || 0}</span>
    `;
    chip.addEventListener("click", () => togglePrefixFilter(p.id));
    els.prefixList.appendChild(chip);
  });

  els.btnResetFilter.addEventListener("click", () => setPrefixFilter(null));
}

function togglePrefixFilter(prefixId) {
  setPrefixFilter(state.activePrefix === prefixId ? null : prefixId);
}

function setPrefixFilter(prefixId) {
  state.activePrefix = prefixId;

  document.querySelectorAll(".prefix-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.prefix === prefixId);
  });
  els.btnResetFilter.classList.toggle("hidden", !prefixId);

  ALL_WORDS.forEach((w) => {
    const node = WORD_DOM_MAP.get(w.word);
    const link = LINK_DOM_MAP.get(w.word);
    if (!prefixId) {
      node.classList.remove("dimmed");
      link.classList.remove("dimmed", "highlighted");
    } else if (w.prefix === prefixId) {
      node.classList.remove("dimmed");
      link.classList.remove("dimmed");
      link.classList.add("highlighted");
    } else {
      node.classList.add("dimmed");
      link.classList.add("dimmed");
      link.classList.remove("highlighted");
    }
  });
}

// ==================== 相机系统（平滑缩放 / 拖拽 / 飞镜） ====================
function applyTransform() {
  els.stage.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.scale})`;
  els.zoomReadout.textContent = `${Math.round(state.scale * 100)}%`;
  updateMinimapViewport();
}

function cancelFly() {
  if (state.animFrame) {
    cancelAnimationFrame(state.animFrame);
    state.animFrame = null;
  }
}

function flyTo(worldX, worldY, targetScale = 1.15, duration = 680) {
  cancelFly();
  const startX = state.x;
  const startY = state.y;
  const startScale = state.scale;
  const clampedScale = Math.min(state.maxScale, Math.max(state.minScale, targetScale));

  const targetX = window.innerWidth / 2 - worldX * clampedScale;
  const targetY = window.innerHeight / 2 - worldY * clampedScale;
  const startTime = performance.now();

  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const k = easeInOutCubic(t);
    state.x = startX + (targetX - startX) * k;
    state.y = startY + (targetY - startY) * k;
    state.scale = startScale + (clampedScale - startScale) * k;
    applyTransform();
    if (t < 1) {
      state.animFrame = requestAnimationFrame(step);
    } else {
      state.animFrame = null;
    }
  }
  state.animFrame = requestAnimationFrame(step);
}

function fitAll(duration = 600) {
  const padX = 70;
  const padY = 140;
  const s = Math.min(
    (window.innerWidth - padX) / MAP_W,
    (window.innerHeight - padY) / MAP_H
  );
  flyTo(MAP_W / 2, MAP_H / 2, Math.max(state.minScale, s), duration);
}

function zoomAt(clientX, clientY, factor) {
  cancelFly();
  const newScale = Math.min(state.maxScale, Math.max(state.minScale, state.scale * factor));
  const worldX = (clientX - state.x) / state.scale;
  const worldY = (clientY - state.y) / state.scale;
  state.scale = newScale;
  state.x = clientX - worldX * newScale;
  state.y = clientY - worldY * newScale;
  applyTransform();
}

function bindCameraEvents() {
  // 滚轮缩放（支持鼠标滚轮与触控板捏合）
  els.viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      hideHint();
      const delta = -e.deltaY;
      const factor = delta > 0 ? 1.1 : 0.91;
      zoomAt(e.clientX, e.clientY, factor);
    },
    { passive: false }
  );

  // 鼠标拖拽漫游
  els.viewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".word-node") || e.target.closest(".root-station")) return;
    cancelFly();
    hideHint();
    state.dragging = true;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.camStartX = state.x;
    state.camStartY = state.y;
    els.viewport.classList.add("dragging");
    els.viewport.setPointerCapture(e.pointerId);
  });

  els.viewport.addEventListener("pointermove", (e) => {
    if (!state.dragging) return;
    state.x = state.camStartX + (e.clientX - state.dragStartX);
    state.y = state.camStartY + (e.clientY - state.dragStartY);
    applyTransform();
  });

  const endDrag = () => {
    state.dragging = false;
    els.viewport.classList.remove("dragging");
  };
  els.viewport.addEventListener("pointerup", endDrag);
  els.viewport.addEventListener("pointercancel", endDrag);

  // 空白处点击关闭抽屉
  els.viewport.addEventListener("click", (e) => {
    if (!e.target.closest(".word-node") && !e.target.closest(".root-station")) {
      closeInspector();
    }
  });

  // 按钮缩放
  els.btnZoomIn.addEventListener("click", () => zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1.25));
  els.btnZoomOut.addEventListener("click", () => zoomAt(window.innerWidth / 2, window.innerHeight / 2, 0.8));
  els.btnFitAll.addEventListener("click", () => fitAll(550));

  // 快捷键
  window.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== els.searchInput) {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === "Escape") {
      if (state.tour.active) stopTour();
      else closeInspector();
      els.searchResults.classList.add("hidden");
    } else if (e.key === "0" && document.activeElement !== els.searchInput) {
      fitAll(500);
    }
  });

  window.addEventListener("resize", () => updateMinimapViewport());
}

function hideHint() {
  if (!els.hintPill.classList.contains("fade-out")) {
    els.hintPill.classList.add("fade-out");
  }
}

// ==================== 实时小地图 ====================
function renderMinimapBase() {
  const ctx = els.minimapCanvas.getContext("2d");
  const sx = els.minimapCanvas.width / MAP_W;
  const sy = els.minimapCanvas.height / MAP_H;

  ctx.clearRect(0, 0, els.minimapCanvas.width, els.minimapCanvas.height);

  REGIONS.forEach((reg) => {
    ctx.fillStyle = reg.bg;
    ctx.strokeStyle = reg.color;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.roundRect(reg.x * sx, reg.y * sy, reg.w * sx, reg.h * sy, 3);
    ctx.fill();
    ctx.stroke();
  });

  ROOTS.forEach((r) => {
    const reg = REGION_MAP[r.region];
    ctx.fillStyle = reg.color;
    ctx.beginPath();
    ctx.arc(r.x * sx, r.y * sy, 2.3, 0, Math.PI * 2);
    ctx.fill();
  });

  // 点击小地图快速跳转
  els.minimapBox.addEventListener("click", (e) => {
    const rect = els.minimapBox.getBoundingClientRect();
    const wx = ((e.clientX - rect.left) / rect.width) * MAP_W;
    const wy = ((e.clientY - rect.top) / rect.height) * MAP_H;
    flyTo(wx, wy, Math.max(state.scale, 0.72), 450);
  });
}

function updateMinimapViewport() {
  const mw = els.minimapBox.clientWidth;
  const mh = els.minimapBox.clientHeight;
  const vx = (-state.x / state.scale / MAP_W) * mw;
  const vy = (-state.y / state.scale / MAP_H) * mh;
  const vw = (window.innerWidth / state.scale / MAP_W) * mw;
  const vh = (window.innerHeight / state.scale / MAP_H) * mh;

  els.minimapViewport.style.left = `${Math.max(0, Math.min(mw - 10, vx))}px`;
  els.minimapViewport.style.top = `${Math.max(0, Math.min(mh - 10, vy))}px`;
  els.minimapViewport.style.width = `${Math.min(mw, Math.max(12, vw))}px`;
  els.minimapViewport.style.height = `${Math.min(mh, Math.max(10, vh))}px`;
}

// ==================== 单词与词根拆解抽屉 ====================
function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

function clearSelectionStyles() {
  document.querySelectorAll(".word-node.selected").forEach((n) => n.classList.remove("selected"));
  document.querySelectorAll(".root-station.active").forEach((n) => n.classList.remove("active"));
}

function selectWord(w, shouldFly = false) {
  clearSelectionStyles();
  state.selectedWord = w;
  state.selectedRoot = w.rootObj;

  WORD_DOM_MAP.get(w.word)?.classList.add("selected");
  ROOT_DOM_MAP.get(w.rootId)?.classList.add("active");

  if (shouldFly) {
    // 稍微向左偏一点，避免右侧抽屉遮挡单词
    const targetScale = Math.max(state.scale, 1.08);
    flyTo(w.x + 110 / targetScale, w.y, targetScale, 560);
  }

  const p = w.prefixObj;
  const reg = REGION_MAP[w.rootObj.region];
  const highlightedExample = w.example.replace(
    new RegExp(`(${w.word}\\w*)`, "gi"),
    "<mark>$1</mark>"
  );

  const siblingsHtml = w.rootObj.positionedWords
    .map(
      (sib) =>
        `<button class="sibling-pill ${sib.word === w.word ? "active" : ""}" data-word="${sib.word}">${sib.word}</button>`
    )
    .join("");

  els.inspectorBody.innerHTML = `
    <div class="insp-region-tag">
      <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${reg.color}"></span>
      <span>${reg.name} · 词根 #${String(w.rootObj.index).padStart(2, "0")} ${w.rootObj.root}</span>
    </div>

    <div class="insp-word-header">
      <div>
        <div class="insp-word-title">${highlightPrefixInWord(w.word, w.pText)}</div>
        <div class="insp-phonetic">${w.phonetic}</div>
      </div>
      <button class="btn-speak" id="btnSpeakWord">🔊 朗读</button>
    </div>

    <div class="formula-card">
      <div class="formula-equation">
        <div class="formula-part prefix" style="--part-color:${p.color};--part-bg:${p.bg}">
          <div class="formula-part-code">${p.arrow} ${w.pText}</div>
          <div class="formula-part-meaning">${p.direction}</div>
        </div>
        <div class="formula-op">+</div>
        <div class="formula-part">
          <div class="formula-part-code">${w.rootObj.icon} ${w.rText}</div>
          <div class="formula-part-meaning">${w.rootObj.action} (${w.rootObj.enAction})</div>
        </div>
      </div>
      <div class="formula-literal">
        <span class="badge">字面画面</span>
        <span>${w.literal}</span>
      </div>
    </div>

    <div class="insp-meaning-box">
      <div class="insp-meaning-label">现代核心词义</div>
      <div class="insp-meaning-val">${w.meaning}</div>
      <div class="insp-example">${highlightedExample}</div>
    </div>

    <div class="insp-actions">
      <button class="insp-action-btn" id="btnHighlightSamePrefix">
        高亮全图 ${p.arrow} ${p.label}
      </button>
      <button class="insp-action-btn" id="btnSpeakExample">
        🔊 听例句
      </button>
    </div>

    <div>
      <div class="insp-siblings-title">同词根「${w.rootObj.root} · ${w.rootObj.action}」家族（${w.rootObj.positionedWords.length}词）</div>
      <div class="insp-siblings">${siblingsHtml}</div>
    </div>
  `;

  els.inspector.classList.remove("hidden");

  document.getElementById("btnSpeakWord")?.addEventListener("click", () => speakText(w.word));
  document.getElementById("btnSpeakExample")?.addEventListener("click", () => speakText(w.example));
  document.getElementById("btnHighlightSamePrefix")?.addEventListener("click", () => {
    setPrefixFilter(p.id);
    fitAll(650);
  });
  els.inspectorBody.querySelectorAll(".sibling-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = ALL_WORDS.find((item) => item.word === btn.dataset.word);
      if (target) selectWord(target, true);
    });
  });
}

function selectRoot(rootObj) {
  clearSelectionStyles();
  state.selectedRoot = rootObj;
  state.selectedWord = null;
  ROOT_DOM_MAP.get(rootObj.id)?.classList.add("active");
  flyTo(rootObj.x + 80, rootObj.y, 1.0, 580);

  const reg = REGION_MAP[rootObj.region];
  const cardsHtml = rootObj.positionedWords
    .map((w) => {
      const p = w.prefixObj;
      return `
        <div class="search-item" data-word="${w.word}" style="border:1px solid var(--line);margin-bottom:6px;background:#fff;">
          <div class="search-item-main">
            <span class="search-item-word">${w.word}</span>
            <span class="search-item-meaning">${w.meaning}</span>
          </div>
          <span class="search-item-tag" style="background:${p.bg};color:${p.color}">${p.arrow} ${w.pText}</span>
        </div>
      `;
    })
    .join("");

  els.inspectorBody.innerHTML = `
    <div class="insp-region-tag">
      <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${reg.color}"></span>
      <span>${reg.name} · 第 ${rootObj.index} / ${ROOTS.length} 站</span>
    </div>
    <div class="insp-word-header">
      <div>
        <div class="insp-word-title">${rootObj.icon} ${rootObj.root}</div>
        <div class="insp-phonetic">核心动作：${rootObj.action}（${rootObj.enAction}）</div>
      </div>
    </div>
    <div>
      <div class="insp-siblings-title">该词根衍生的 ${rootObj.positionedWords.length} 个核心单词（点击看拆解）</div>
      <div>${cardsHtml}</div>
    </div>
  `;

  els.inspector.classList.remove("hidden");

  els.inspectorBody.querySelectorAll(".search-item").forEach((el) => {
    el.addEventListener("click", () => {
      const target = ALL_WORDS.find((w) => w.word === el.dataset.word);
      if (target) selectWord(target, true);
    });
  });
}

function closeInspector() {
  els.inspector.classList.add("hidden");
  clearSelectionStyles();
}

// ==================== 全局实时搜索 ====================
function bindSearch() {
  els.searchInput.addEventListener("input", () => {
    const q = els.searchInput.value.trim().toLowerCase();
    if (!q) {
      els.searchResults.classList.add("hidden");
      return;
    }

    const matches = ALL_WORDS.filter(
      (w) =>
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.literal.toLowerCase().includes(q) ||
        w.rootObj.root.toLowerCase().includes(q) ||
        w.rootObj.action.includes(q)
    ).slice(0, 14);

    if (!matches.length) {
      els.searchResults.innerHTML = `<div style="padding:12px;text-align:center;font-size:12px;color:var(--ink-muted)">未找到匹配的单词或词根</div>`;
    } else {
      els.searchResults.innerHTML = matches
        .map((w) => {
          const p = w.prefixObj;
          return `
            <div class="search-item" data-word="${w.word}">
              <div class="search-item-main">
                <span class="search-item-word">${w.word}</span>
                <span class="search-item-meaning">${w.meaning}</span>
              </div>
              <span class="search-item-tag" style="background:${p.bg};color:${p.color}">${p.arrow} ${w.rText}</span>
            </div>
          `;
        })
        .join("");
    }
    els.searchResults.classList.remove("hidden");

    els.searchResults.querySelectorAll(".search-item").forEach((el) => {
      el.addEventListener("click", () => {
        const target = ALL_WORDS.find((w) => w.word === el.dataset.word);
        if (target) {
          els.searchResults.classList.add("hidden");
          els.searchInput.value = "";
          selectWord(target, true);
        }
      });
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) {
      els.searchResults.classList.add("hidden");
    }
  });
}

// ==================== 🎬 一镜到底自动漫游模式 ====================
function buildTourSteps() {
  const steps = [
    {
      type: "overview",
      meta: "全景启程 · THE ROOT ATLAS",
      formulaHtml: `<span class="tour-pill" style="background:#C84B31">前缀 = 方向</span> <span>+</span> <span class="tour-pill" style="background:#1E3A5F">词根 = 动作</span> <span>=</span> <span class="tour-pill" style="background:#2D6A4F">191 个核心单词</span>`,
      caption: "一张地图，走完 5 大主题群岛、25 个高频词根、191 个核心英语单词",
      duration: 3200
    }
  ];

  // 从 25 个词根里精选代表性动线（完整走完 25 站，每站展示词根 + 1 个最具画面感的代表词）
  ROOTS.forEach((r) => {
    const reg = REGION_MAP[r.region];
    const heroWord = r.positionedWords[0];
    const p = heroWord.prefixObj;

    steps.push({
      type: "root",
      rootObj: r,
      wordObj: heroWord,
      meta: `第 ${r.index} / ${ROOTS.length} 站 · ${reg.name}`,
      formulaHtml: `
        <span class="tour-pill" style="background:${p.color}">${p.arrow} ${heroWord.pText} (${p.direction.split(" / ")[0]})</span>
        <span>+</span>
        <span class="tour-pill" style="background:rgba(255,255,255,0.16)">${r.icon} ${r.root} (${r.action})</span>
        <span>=</span>
        <span class="tour-pill" style="background:#F4B942;color:#181C22">${heroWord.word}</span>
      `,
      caption: `「${heroWord.literal}」→ ${heroWord.meaning}（本站共衍生 ${r.positionedWords.length} 个单词）`,
      duration: 3400
    });
  });

  steps.push({
    type: "overview",
    meta: "漫游完成 · 25 词根 · 191 单词",
    formulaHtml: `<span class="tour-pill" style="background:#2D6A4F">✓ 一张地图走完 191 词</span>`,
    caption: "退出漫游后，可自由缩放、按方向筛选，点击任意单词听发音与看例句",
    duration: 4000
  });

  return steps;
}

function startTour() {
  closeInspector();
  setPrefixFilter(null);
  state.tour.active = true;
  state.tour.paused = false;
  state.tour.steps = buildTourSteps();
  state.tour.index = 0;

  document.body.classList.add("tour-active");
  els.tourHud.classList.remove("hidden");
  els.btnTourPlayPause.textContent = "暂停";
  runTourStep();
}

function stopTour() {
  state.tour.active = false;
  clearTimeout(state.tour.timer);
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.querySelectorAll(".word-node.tour-focus").forEach((n) => n.classList.remove("tour-focus"));
  document.querySelectorAll(".root-station.active").forEach((n) => n.classList.remove("active"));
  document.body.classList.remove("tour-active");
  els.tourHud.classList.add("hidden");
}

function runTourStep() {
  clearTimeout(state.tour.timer);
  if (!state.tour.active) return;

  const step = state.tour.steps[state.tour.index];
  const pct = ((state.tour.index + 1) / state.tour.steps.length) * 100;
  els.tourProgressBar.style.width = `${pct}%`;
  els.tourStepMeta.textContent = step.meta;
  els.tourFormulaLine.innerHTML = step.formulaHtml;
  els.tourCaption.textContent = step.caption;

  document.querySelectorAll(".word-node.tour-focus").forEach((n) => n.classList.remove("tour-focus"));
  document.querySelectorAll(".root-station.active").forEach((n) => n.classList.remove("active"));

  if (step.type === "overview") {
    fitAll(950);
  } else if (step.type === "root") {
    ROOT_DOM_MAP.get(step.rootObj.id)?.classList.add("active");
    WORD_DOM_MAP.get(step.wordObj.word)?.classList.add("tour-focus");
    flyTo(step.rootObj.x, step.rootObj.y + 20, 1.08, 860);
    if (state.tour.voice) {
      speakText(step.wordObj.word);
    }
  }

  if (!state.tour.paused) {
    state.tour.timer = setTimeout(() => {
      if (state.tour.index < state.tour.steps.length - 1) {
        state.tour.index += 1;
        runTourStep();
      } else {
        state.tour.paused = true;
        els.btnTourPlayPause.textContent = "重播";
      }
    }, step.duration / state.tour.speed);
  }
}

function bindTourControls() {
  els.btnStartTour.addEventListener("click", startTour);
  els.btnTourExit.addEventListener("click", stopTour);
  els.btnCloseInspector.addEventListener("click", closeInspector);

  els.btnTourPlayPause.addEventListener("click", () => {
    if (state.tour.index >= state.tour.steps.length - 1 && state.tour.paused) {
      state.tour.index = 0;
      state.tour.paused = false;
      els.btnTourPlayPause.textContent = "暂停";
      runTourStep();
      return;
    }
    state.tour.paused = !state.tour.paused;
    els.btnTourPlayPause.textContent = state.tour.paused ? "继续" : "暂停";
    if (!state.tour.paused) runTourStep();
    else clearTimeout(state.tour.timer);
  });

  els.btnTourPrev.addEventListener("click", () => {
    state.tour.index = Math.max(0, state.tour.index - 1);
    runTourStep();
  });

  els.btnTourNext.addEventListener("click", () => {
    state.tour.index = Math.min(state.tour.steps.length - 1, state.tour.index + 1);
    runTourStep();
  });

  const speeds = [0.75, 1.0, 1.5];
  els.btnTourSpeed.addEventListener("click", () => {
    const idx = (speeds.indexOf(state.tour.speed) + 1) % speeds.length;
    state.tour.speed = speeds[idx];
    els.btnTourSpeed.textContent = `${state.tour.speed.toFixed(2).replace(/\.00$/, ".0")}x`;
  });

  els.btnTourVoice.addEventListener("click", () => {
    state.tour.voice = !state.tour.voice;
    els.btnTourVoice.textContent = state.tour.voice ? "🔊 朗读: 开" : "🔇 朗读: 关";
  });
}

// ==================== 启动初始化 ====================
function init() {
  computeWordPositions();
  renderMap();
  renderUIControls();
  renderMinimapBase();
  bindCameraEvents();
  bindSearch();
  bindTourControls();

  // 初始落位：先全景展示完整地图
  fitAll(0);

  // 5 秒后自动淡出首次提示条
  setTimeout(hideHint, 5000);
}

init();
