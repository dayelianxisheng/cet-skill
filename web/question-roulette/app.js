(() => {
  "use strict";

  const TYPES = [
    { id: "writing", label: "作文", detail: "审题 · 模板 · 默写", href: "../writing-template-trainer/" },
    { id: "listening", label: "听力", detail: "新闻 · 对话 · 篇章", href: "" },
    { id: "word-bank", label: "选词填空", detail: "词性 · 候选 · 搭配", href: "../word-class-trainer/" },
    { id: "matching", label: "长篇阅读", detail: "信息匹配 · 关键词 · 定位", href: "" },
    { id: "careful-reading", label: "仔细阅读", detail: "定位 · 证据 · 排除", href: "../careful-reading-locator/" },
    { id: "translation", label: "翻译", detail: "选短语 · 译整句", href: "../translation-phrase-trainer/" },
  ];
  const COLORS = ["#d9ff66", "#dcecff", "#ffd9ca", "#d9eee7", "#fff0ae", "#dfe0ff"];
  const DAILY_DRAW_KEY = "cet4-question-roulette:daily-draw";
  const els = {
    wheel: document.querySelector("#rouletteWheel"),
    spin: document.querySelector("#spinBtn"),
    reset: document.querySelector("#resetDrawBtn"),
    accept: document.querySelector("#acceptBtn"),
    progress: document.querySelector("#drawProgress"),
    candidates: document.querySelector("#candidateList"),
    result: document.querySelector("#result"),
  };

  let rotation = 0;
  let spinning = false;
  let dayTimer;

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function renderTypes(typeIds) {
    const segment = 360 / TYPES.length;
    const locked = new Set(typeIds);
    const gradient = TYPES.map((type, index) => {
      const start = index * segment;
      const color = locked.has(type.id) ? "#e0e6e3" : COLORS[index];
      return `${color} ${start}deg ${start + segment}deg`;
    }).join(", ");
    els.wheel.style.background = `conic-gradient(from 0deg, ${gradient})`;
    els.wheel.innerHTML = TYPES.map((type, index) => {
      const angle = index * segment + segment / 2;
      const label = locked.has(type.id) ? "已抽" : type.detail.split(" · ")[0];
      return `<span class="roulette-label" style="--angle:${angle}deg;--counter-angle:${-angle}deg"><span class="roulette-label-content"><b>${escapeHtml(type.label)}</b><small>${escapeHtml(label)}</small></span></span>`;
    }).join("");
    els.candidates.innerHTML = TYPES.map((type) => {
      const isLocked = locked.has(type.id);
      const status = isLocked ? "今日已抽" : type.href ? "可直接训练" : "训练页待补充";
      const practiceLink = isLocked && type.href
        ? `<a href="${escapeHtml(type.href)}">进入训练</a>` : "";
      return `
      <div class="candidate${type.href ? " ready" : ""}${isLocked ? " drawn" : ""}">
        <b>${escapeHtml(type.label)}</b>
        <small>${escapeHtml(type.detail)}</small>
        <span>${escapeHtml(status)}${practiceLink}</span>
      </div>`;
    }).join("");
  }

  function localDay(date = new Date()) {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  function readDraw() {
    const raw = localStorage.getItem(DAILY_DRAW_KEY);
    const date = localDay();
    let draw;
    try {
      draw = JSON.parse(raw);
    } catch {
      return { date, typeIds: [] };
    }
    if (draw?.date !== date) return { date, typeIds: [] };
    const savedIds = Array.isArray(draw.typeIds) ? draw.typeIds : [draw.typeId];
    const typeIds = [...new Set(savedIds)].filter(id => TYPES.some(type => type.id === id));
    return { date, typeIds };
  }

  function takeDraw() {
    const draw = readDraw();
    const remaining = TYPES.filter(type => !draw.typeIds.includes(type.id));
    if (!remaining.length) return null;
    const type = remaining[Math.floor(Math.random() * remaining.length)];
    draw.typeIds.push(type.id);
    localStorage.setItem(DAILY_DRAW_KEY, JSON.stringify(draw));
    return draw;
  }

  function withDrawLock(action) {
    return navigator.locks ? navigator.locks.request(DAILY_DRAW_KEY, action) : action();
  }

  function targetAngle(typeId) {
    const index = TYPES.findIndex(type => type.id === typeId);
    return (360 - (index + .5) * 360 / TYPES.length) % 360;
  }

  function setWheelInstantly(angle) {
    rotation = angle;
    els.wheel.style.transition = "none";
    els.wheel.style.transform = `rotate(${angle}deg)`;
  }

  function showDraw(draw, winnerId = draw.typeIds.at(-1), focus = false) {
    const count = draw.typeIds.length;
    const remaining = TYPES.length - count;
    const winner = TYPES.find(type => type.id === winnerId);
    renderTypes(draw.typeIds);
    els.progress.textContent = `${count} / ${TYPES.length}`;
    els.spin.disabled = remaining === 0;
    els.spin.textContent = remaining === 0 ? "今日抽完" : count ? "继续抽" : "开始";
    els.reset.disabled = false;
    els.reset.hidden = count === 0;
    els.accept.hidden = !winner?.href;
    if (winner?.href) {
      els.accept.href = winner.href;
      els.accept.textContent = `进入${winner.label}训练`;
    } else {
      els.accept.removeAttribute("href");
    }
    if (!winner) {
      els.result.textContent = "点击「开始」抽一个题型。抽中的题型今天会锁定。";
      return;
    }
    const detail = winner.href ? winner.detail : `${winner.detail} · 训练页待补充`;
    const note = remaining ? `今天还可抽 ${remaining} 个题型。` : "今天的六个题型已抽齐，明天可重新抽。";
    els.result.innerHTML = `本次题型<strong>${escapeHtml(winner.label)}</strong><span>${escapeHtml(detail)}</span><span class="daily-note">${note}</span>`;
    if (focus) (winner.href ? els.accept : els.result).focus();
  }

  function showStorageError() {
    showDraw({ date: localDay(), typeIds: [] });
    els.result.textContent = "浏览器无法保存抽签记录，请允许本地存储后重试。";
  }

  function refreshDraw() {
    if (spinning) return;
    try {
      const draw = readDraw();
      const winnerId = draw.typeIds.at(-1);
      setWheelInstantly(winnerId ? targetAngle(winnerId) : 0);
      showDraw(draw, winnerId);
    } catch {
      showStorageError();
    }
  }

  async function spin() {
    if (spinning || els.spin.disabled) return;
    spinning = true;
    els.spin.disabled = true;
    els.reset.disabled = true;
    els.spin.textContent = "抽签中";
    try {
      const draw = await withDrawLock(takeDraw);
      if (!draw) {
        spinning = false;
        refreshDraw();
        return;
      }
      const winnerId = draw.typeIds.at(-1);
      const target = targetAngle(winnerId);
      rotation += 5 * 360 + ((target - rotation % 360 + 360) % 360);
      els.wheel.style.removeProperty("transition");
      els.wheel.style.transform = `rotate(${rotation}deg)`;
      els.result.textContent = "转盘正在选择题型……";
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 3900;
      await new Promise(resolve => setTimeout(resolve, duration));
      spinning = false;
      const saved = readDraw();
      if (saved.date === draw.date && saved.typeIds.includes(winnerId)) showDraw(saved, winnerId, true);
      else refreshDraw();
    } catch {
      spinning = false;
      showStorageError();
    }
  }

  async function resetDraw() {
    if (spinning || els.reset.hidden || els.reset.disabled) return;
    els.reset.disabled = true;
    try {
      await withDrawLock(() => {
        if (readDraw().typeIds.length) localStorage.removeItem(DAILY_DRAW_KEY);
      });
      refreshDraw();
      if (!els.spin.disabled) els.spin.focus();
    } catch {
      els.reset.disabled = false;
      els.result.textContent = "无法重置今日结果，请重试。";
    }
  }

  function scheduleNextDay() {
    clearTimeout(dayTimer);
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    dayTimer = setTimeout(() => {
      refreshDraw();
      scheduleNextDay();
    }, midnight.getTime() - Date.now() + 50);
  }

  function init() {
    refreshDraw();
    scheduleNextDay();
    els.spin.addEventListener("click", spin);
    els.reset.addEventListener("click", resetDraw);
    window.addEventListener("storage", event => {
      if (event.key === DAILY_DRAW_KEY || event.key === null) refreshDraw();
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        refreshDraw();
        scheduleNextDay();
      }
    });
  }

  init();
})();
