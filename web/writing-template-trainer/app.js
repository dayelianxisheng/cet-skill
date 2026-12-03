const $ = (selector) => document.querySelector(selector);
const nav = $("#templateNav");
const paragraphsEl = $("#paragraphs");
let currentTemplate = 0;
let practiceMode = "sentence";
let templateView = "sentence";
let queueToken = 0;
let cancelActiveSpeech = null;

const progress = JSON.parse(localStorage.getItem("cet4-template-progress") || '{"attempts":{},"learned":[],"date":""}');
const today = new Date().toISOString().slice(0, 10);
if (progress.date !== today) progress.todayAttempts = 0;
progress.date = today;

function saveProgress() {
  localStorage.setItem("cet4-template-progress", JSON.stringify(progress));
  updateStats();
}

function updateStats() {
  $("#learnedCount").textContent = new Set(progress.learned || []).size;
  const scores = Object.values(progress.attempts || {});
  $("#bestAccuracy").textContent = scores.length ? `${Math.max(...scores)}%` : "—";
  $("#todayProgress").textContent = `${Math.min(100, (progress.todayAttempts || 0) * 10)}%`;
}

function normalizeForSpeech(text) {
  return text.replace(/\[([^\]]+)\]/g, "$1").replace(/\s+/g, " ").trim();
}

function maskPlaceholders(text) {
  return text.replace(/\[[^\]]+\]/g, "[____]");
}

function replacePlaceholdersWithXx(text) {
  return text.replace(/\[[^\]]+\]/g, "xx");
}

function getAllSentences(template = templates[currentTemplate]) {
  return template.paragraphs.flatMap((p, pi) => p.sentences.map(({ text }, si) => ({ text, pi, si })));
}

function renderNav() {
  nav.innerHTML = templates.map((t, i) => `
    <button class="nav-item ${i === currentTemplate ? "active" : ""}" data-index="${i}" type="button">
      <strong>${t.title}</strong><small>${t.type}</small>
    </button>`).join("");
  nav.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
    stopAudio(); currentTemplate = Number(btn.dataset.index); render();
  }));
}

function isLetterTemplate(template) {
  return template.id.includes("letter");
}

function isLetterStandaloneLine(template, pi, si) {
  if (!isLetterTemplate(template)) return false;
  const lastParagraph = template.paragraphs.length - 1;
  const lastSentences = template.paragraphs[lastParagraph].sentences;
  return (pi === 0 && si === 0) || (pi === lastParagraph && si >= lastSentences.length - 2);
}

function renderSentenceTemplate(template) {
  let globalNumber = 0;
  return template.paragraphs.map((p, pi) => `
    <article class="paragraph-card">
      <div class="paragraph-title"><strong>${p.label}</strong><button class="paragraph-play" data-pi="${pi}" type="button">朗读本段</button></div>
      ${p.sentences.map(({ text, translation }, si) => {
        globalNumber += 1;
        return `<div class="sentence" data-pi="${pi}" data-si="${si}">
          <span class="sentence-number">${String(globalNumber).padStart(2, "0")}</span>
          <div class="sentence-content">
            <p class="sentence-english" lang="en">${escapeHtml(text)}</p>
            <details class="sentence-translation">
              <summary>中文翻译</summary>
              <p lang="zh-CN">${escapeHtml(translation)}</p>
            </details>
          </div>
          <button class="sentence-play" data-pi="${pi}" data-si="${si}" title="朗读本句" type="button">🔊</button>
        </div>`;
      }).join("")}
    </article>`).join("");
}

function renderMergedTemplate(template) {
  const letterClass = isLetterTemplate(template) ? " is-letter" : "";
  const chinese = template.paragraphs.map(({ sentences }, pi) => `
    <p>${sentences.map(({ translation }, si) => `
      <span class="merged-sentence${isLetterStandaloneLine(template, pi, si) ? " letter-line" : ""}">${escapeHtml(translation)}</span>
    `).join(" ")}</p>
  `).join("");
  const english = template.paragraphs.map(({ label, sentences }, pi) => `
    <div class="merged-paragraph">
      <p>${sentences.map(({ text }, si) => `
        <span class="template-sentence${isLetterStandaloneLine(template, pi, si) ? " letter-line" : ""}" role="button" tabindex="0" data-pi="${pi}" data-si="${si}" title="朗读本句">${escapeHtml(text)}</span>
      `).join(" ")}</p>
      <button class="paragraph-play compact" data-pi="${pi}" type="button" aria-label="朗读${escapeHtml(label)}" title="朗读本段">🔊</button>
    </div>
  `).join("");
  return `
    <article class="merged-template${letterClass}">
      <section class="template-copy template-copy-zh" lang="zh-CN" aria-label="中文模板">${chinese}</section>
      <section class="template-copy template-copy-en" lang="en" aria-label="English template">${english}</section>
      <p class="template-audio-hint">点击英文句子朗读本句；点击段末声音按钮朗读整段。</p>
    </article>`;
}

function renderTemplate() {
  const template = templates[currentTemplate];
  $("#templateTitle").textContent = template.title;
  $("#templateType").textContent = template.type;
  $("#templateUse").textContent = template.use;
  const toggle = $("#toggleTemplateView");
  toggle.textContent = templateView === "sentence" ? "中英合并版" : "逐句对照版";
  toggle.setAttribute("aria-pressed", String(templateView === "merged"));
  paragraphsEl.innerHTML = templateView === "sentence" ? renderSentenceTemplate(template) : renderMergedTemplate(template);

  paragraphsEl.querySelectorAll(".sentence-play, .template-sentence").forEach(btn => btn.addEventListener("click", () => {
    playQueue([{ text: template.paragraphs[btn.dataset.pi].sentences[btn.dataset.si].text, pi: Number(btn.dataset.pi), si: Number(btn.dataset.si) }]);
  }));
  paragraphsEl.querySelectorAll(".template-sentence").forEach(sentence => sentence.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    sentence.click();
  }));
  paragraphsEl.querySelectorAll(".paragraph-play").forEach(btn => {
    btn.addEventListener("click", () => playQueue(template.paragraphs[btn.dataset.pi].sentences.map(({ text }, si) => ({ text, pi: Number(btn.dataset.pi), si }))));
  });
}

function renderPracticeOptions() {
  const template = templates[currentTemplate];
  const hidden = $("#referenceText").hidden;
  let options = [];
  if (practiceMode === "sentence") {
    options = getAllSentences(template).map((x, i) => {
      const masked = maskPlaceholders(x.text);
      const number = `第 ${i + 1} 句`;
      const label = hidden ? number : `${number} · ${masked.slice(0, 48)}${masked.length > 48 ? "…" : ""}`;
      return { value: `${x.pi}:${x.si}`, label };
    });
  } else if (practiceMode === "paragraph") {
    options = template.paragraphs.map((p, i) => ({ value: String(i), label: p.label }));
  } else {
    options = [{ value: "all", label: `整篇 · ${template.title}` }];
  }
  $("#practiceTarget").replaceChildren(...options.map(({ label, value }) => new Option(label, value)));
}

function renderPracticeTargets() {
  renderPracticeOptions();
  updateReference();
}

function getPracticeText() {
  return replacePlaceholdersWithXx(getPracticeSourceText());
}

function getPracticeSourceText() {
  const template = templates[currentTemplate];
  const value = $("#practiceTarget").value;
  if (practiceMode === "sentence") {
    const [pi, si] = value.split(":").map(Number);
    return template.paragraphs[pi].sentences[si].text;
  }
  const paragraphText = ({ sentences }) => sentences.map(({ text }) => text).join(" ");
  if (practiceMode === "paragraph") return paragraphText(template.paragraphs[Number(value)]);
  return template.paragraphs.map(paragraphText).join("\n\n");
}

function getPracticeKey() {
  return `${templates[currentTemplate].id}:${practiceMode}:${$("#practiceTarget").value}`;
}

function updateReference() {
  $("#referenceText").textContent = maskPlaceholders(getPracticeSourceText());
  $("#typingInput").value = "";
  $("#result").hidden = true;
  updateTypingMeta();
}

function renderPhrases() {
  $("#smilebarPhraseCount").textContent = phrases.length;
  const groups = new Map([..."SMILEBAR"].map(letter => [letter, new Map()]));
  for (const { letter, text, translation } of phrases) {
    const separator = text.indexOf(" ");
    const verb = text.slice(0, separator);
    const branches = groups.get(letter);
    if (!branches.has(verb)) branches.set(verb, []);
    branches.get(verb).push({ ending: text.slice(separator + 1), text, translation });
  }

  $("#phraseGrid").innerHTML = [...groups].map(([letter, branches]) => `
    <section class="phrase-group">
      <header><h3>${letter}</h3></header>
      <ul class="phrase-tree" role="list">
        ${[...branches].map(([verb, entries]) => `
          <li class="phrase-branch">
            <strong class="phrase-verb" lang="en">${escapeHtml(verb)}</strong>
            <ul class="phrase-leaves" role="list">
              ${entries.map(({ ending, text, translation }) => `
                <li class="phrase">
                  <div class="phrase-copy">
                    <span class="phrase-ending" lang="en">${escapeHtml(ending)}</span>
                    <span class="phrase-translation" lang="zh-CN">${escapeHtml(translation)}</span>
                  </div>
                  <button type="button" data-text="${escapeHtml(text)}" aria-label="朗读 ${escapeHtml(text)}" title="朗读本词块">🔊</button>
                </li>`).join("")}
            </ul>
          </li>`).join("")}
      </ul>
    </section>`).join("");
  $("#phraseGrid").querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => playQueue([{ text: btn.dataset.text }])));
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[char]);
}

function formatPromptDate(item) {
  const [year, month] = item.date.split("-");
  return `${year} 年 ${Number(month)} 月 · 卷${item.set}`;
}

function recommendedTemplate(category) {
  const templateId = promptCategories.find(([name]) => name === category)?.[1];
  return templateId ? templates.find(template => template.id === templateId) : null;
}

function renderCategorySummary() {
  $("#categorySummary").innerHTML = promptCategories.map(([category]) => {
    const count = writingPrompts.filter(item => item.category === category).length;
    return `<button type="button" data-category="${category}"><strong>${count}</strong><span>${category}</span></button>`;
  }).join("");
  $("#categorySummary").querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
    $("#promptCategory").value = button.dataset.category;
    renderPromptList();
  }));
}

function renderPromptList() {
  const search = $("#promptSearch").value.trim().toLowerCase();
  const category = $("#promptCategory").value;
  const year = $("#promptYear").value;
  const filtered = writingPrompts.filter(item => {
    const matchesSearch = !search || `${item.date} ${item.title} ${item.category} ${item.prompt}`.toLowerCase().includes(search);
    return matchesSearch && (!category || item.category === category) && (!year || item.date.startsWith(year));
  });
  $("#visiblePromptCount").textContent = filtered.length;

  if (!filtered.length) {
    $("#promptList").innerHTML = `<p class="empty-state">没有符合当前筛选条件的题目。</p>`;
    return;
  }

  const groups = promptCategories
    .map(([name]) => [name, filtered.filter(item => item.category === name)])
    .filter(([, items]) => items.length);
  $("#promptList").innerHTML = groups.map(([name, items]) => `
    <section class="prompt-category-group">
      <div class="prompt-category-title"><h3>${name}</h3><span>${items.length} 题</span></div>
      ${items.map(item => {
        const originalIndex = writingPrompts.indexOf(item);
        const template = recommendedTemplate(item.category);
        return `<details class="prompt-item${item.category === "待补原题" ? " incomplete" : ""}">
          <summary>
            <span class="prompt-date">${formatPromptDate(item)}</span>
            <strong>${escapeHtml(item.title)}</strong>
            <span class="prompt-template">${template ? `推荐：${template.title}` : "待补"}</span>
          </summary>
          <div class="prompt-body">
            <p>${escapeHtml(item.prompt)}</p>
            <div class="prompt-actions">
              ${item.category !== "待补原题" ? `<button type="button" data-speak-prompt="${originalIndex}">朗读题目</button>` : ""}
              ${template ? `<button type="button" data-use-template="${template.id}">查看推荐模板</button>` : ""}
            </div>
          </div>
        </details>`;
      }).join("")}
    </section>`).join("");

  $("#promptList").querySelectorAll("[data-speak-prompt]").forEach(button => button.addEventListener("click", () => {
    playQueue([{ text: writingPrompts[Number(button.dataset.speakPrompt)].prompt }]);
  }));
  $("#promptList").querySelectorAll("[data-use-template]").forEach(button => button.addEventListener("click", () => {
    const index = templates.findIndex(template => template.id === button.dataset.useTemplate);
    if (index < 0) return;
    stopAudio(); currentTemplate = index; render();
    $("#templateContent").scrollIntoView({ behavior:"smooth", block:"start" });
  }));
}

function initPromptBank() {
  $("#promptCategory").innerHTML = `<option value="">全部题型</option>${promptCategories.map(([name]) => `<option value="${name}">${name}</option>`).join("")}`;
  const years = [...new Set(writingPrompts.map(item => item.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
  $("#promptYear").innerHTML = `<option value="">全部年份</option>${years.map(year => `<option value="${year}">${year} 年</option>`).join("")}`;
  $("#promptSearch").addEventListener("input", renderPromptList);
  $("#promptCategory").addEventListener("change", renderPromptList);
  $("#promptYear").addEventListener("change", renderPromptList);
  renderCategorySummary();
  renderPromptList();
}

function render() {
  renderNav(); renderTemplate(); renderPracticeTargets();
  $("#typingInput").value = "";
}

function setAudioStatus(text, active = false) {
  $("#audioStatus").textContent = text;
  $(".status-dot").style.background = active ? "#ff8f67" : "#2fb178";
}

function markSpeaking(item, on) {
  document.querySelectorAll(".sentence.speaking, .template-sentence.speaking").forEach(el => el.classList.remove("speaking"));
  if (!on || item.pi === undefined) return;
  const el = document.querySelector(`.sentence[data-pi="${item.pi}"][data-si="${item.si}"], .template-sentence[data-pi="${item.pi}"][data-si="${item.si}"]`);
  if (el) { el.classList.add("speaking"); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
}

function waitForSpeech(start, stop, timeoutMs) {
  return new Promise(resolve => {
    let settled = false;
    const finish = (played) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cancelActiveSpeech = null;
      if (!played) stop();
      resolve(played);
    };
    const cancel = () => finish(false);
    const timer = setTimeout(cancel, timeoutMs);
    cancelActiveSpeech = cancel;
    try { start(finish); } catch { cancel(); }
  });
}

function systemSpeak(text, accent, rate, timeoutMs) {
  if (!("speechSynthesis" in window)) return false;
  const lang = accent === "1" ? "en-GB" : "en-US";
  const voices = speechSynthesis.getVoices().filter(voice => /^en\b/i.test(voice.lang));
  const voice = voices.find(item => item.lang === lang && item.localService)
    || voices.find(item => item.lang === lang)
    || voices.find(item => item.localService)
    || voices[0];
  if (!voice) return false;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voice.lang;
  utterance.voice = voice;
  utterance.rate = rate;
  return waitForSpeech(finish => {
    utterance.onend = () => finish(true);
    utterance.onerror = () => finish(false);
    speechSynthesis.speak(utterance);
  }, () => speechSynthesis.cancel(), timeoutMs);
}

function playAudioClip(url, rate, timeoutMs) {
  const audio = new Audio();
  return waitForSpeech(finish => {
    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);
    audio.src = url;
    audio.playbackRate = rate;
    audio.play().catch(() => finish(false));
  }, () => {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }, timeoutMs);
}

async function speakOne(text, token) {
  const clean = normalizeForSpeech(text);
  const clip = typeof templateAudio === "undefined" ? null : templateAudio.get(clean);
  const rate = Number($("#rate").value);
  const accent = $("#accent").value;
  const source = $("#voiceSource").value;
  const timeoutMs = Math.max(8000, clean.length * 120 / rate + 5000);
  const system = () => systemSpeak(clean, accent, rate, timeoutMs);
  const youdao = () => playAudioClip(
    `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=${accent}`, rate, timeoutMs
  );
  const local = () => playAudioClip(`./audio/${clip}`, rate, timeoutMs);
  const sources = source === "youdao" ? [youdao, system] : source === "system" ? [system] : [system, youdao];
  if (clip) {
    if (source === "auto" && accent === "2") sources.unshift(local);
    else sources.push(local);
  }
  for (const play of sources) {
    if (token !== queueToken) return false;
    if (await play()) return true;
  }
  return false;
}

async function playQueue(items) {
  stopAudio();
  const token = queueToken;
  setAudioStatus(`正在朗读 · ${items.length} 句`, true);
  for (let i = 0; i < items.length && token === queueToken; i += 1) {
    markSpeaking(items[i], true);
    if (!(await speakOne(items[i].text, token))) {
      if (token === queueToken) {
        markSpeaking({}, false);
        setAudioStatus(`第 ${i + 1} 句播放失败，请重试或切换声音来源`);
      }
      return;
    }
  }
  if (token === queueToken) { markSpeaking({}, false); setAudioStatus("朗读完成"); }
}

function stopAudio() {
  queueToken += 1;
  cancelActiveSpeech?.();
  markSpeaking({}, false); setAudioStatus("朗读已停止");
}

function tokenize(text) {
  return text.replace(/([.,!?;:])/g, " $1 ").trim().split(/\s+/).filter(Boolean);
}

function compareText(expected, actual) {
  const a = tokenize(expected), b = tokenize(actual);
  const rows = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) rows[i][0] = i;
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const same = a[i - 1].toLowerCase() === b[j - 1].toLowerCase();
    rows[i][j] = same ? rows[i - 1][j - 1] : 1 + Math.min(rows[i - 1][j], rows[i][j - 1], rows[i - 1][j - 1]);
  }
  const distance = rows[a.length][b.length];
  const score = Math.max(0, Math.round((1 - distance / Math.max(a.length, b.length, 1)) * 100));
  let i = a.length, j = b.length, parts = [];
  while (i || j) {
    if (i && j && a[i - 1].toLowerCase() === b[j - 1].toLowerCase()) { parts.push(`<span class="right">${a[i - 1]}</span>`); i--; j--; }
    else if (i && j && rows[i][j] === rows[i - 1][j - 1] + 1) { parts.push(`<span class="wrong">${b[j - 1]}</span> <mark>${a[i - 1]}</mark>`); i--; j--; }
    else if (j && rows[i][j] === rows[i][j - 1] + 1) { parts.push(`<span class="wrong">${b[j - 1]}</span>`); j--; }
    else { parts.push(`<mark>${a[i - 1]}</mark>`); i--; }
  }
  return { score, html: parts.reverse().join(" ") };
}

function updateTypingMeta() {
  const input = $("#typingInput").value;
  $("#wordCount").textContent = `${input.trim() ? input.trim().split(/\s+/).length : 0} words`;
  if (!input.trim()) return $("#liveAccuracy").textContent = "等待输入";
  $("#liveAccuracy").textContent = `实时匹配 ${compareText(getPracticeText(), input).score}% · [] 用 xx`;
}

function checkAnswer() {
  const input = $("#typingInput").value.trim();
  if (!input) { $("#typingInput").focus(); return; }
  const comparison = compareText(getPracticeText(), input);
  const result = $("#result");
  result.hidden = false;
  result.className = `result ${comparison.score < 80 ? "bad" : ""}`;
  result.innerHTML = `<div class="result-score">${comparison.score}% · ${comparison.score >= 90 ? "掌握得很好" : comparison.score >= 75 ? "接近掌握，再练一遍" : "先听读，再重新默写"}</div><div class="diff">${comparison.html}</div>`;
  const key = getPracticeKey();
  progress.attempts[key] = Math.max(progress.attempts[key] || 0, comparison.score);
  if (comparison.score >= 90 && !progress.learned.includes(key)) progress.learned.push(key);
  progress.todayAttempts = (progress.todayAttempts || 0) + 1;
  saveProgress();
}

document.querySelectorAll(".mode-switch button").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".mode-switch button").forEach(x => x.classList.remove("active"));
  btn.classList.add("active"); practiceMode = btn.dataset.mode; renderPracticeTargets();
}));
$("#practiceTarget").addEventListener("change", updateReference);
$("#typingInput").addEventListener("input", updateTypingMeta);
$("#checkAnswer").addEventListener("click", checkAnswer);
$("#clearAnswer").addEventListener("click", () => { $("#typingInput").value = ""; $("#result").hidden = true; updateTypingMeta(); $("#typingInput").focus(); });
$("#togglePrompt").addEventListener("click", () => {
  const reference = $("#referenceText");
  const hide = !reference.hidden;
  const target = $("#practiceTarget").value;
  reference.hidden = hide;
  paragraphsEl.hidden = hide;
  $("#recallHint").hidden = !hide;
  if (hide) $("#result").hidden = true;
  $("#togglePrompt").textContent = hide ? "显示原文" : "隐藏原文";
  renderPracticeOptions();
  $("#practiceTarget").value = target;
});
$("#listenPrompt").addEventListener("click", () => {
  const target = $("#practiceTarget").value;
  const items = getAllSentences().filter(({ pi, si }) =>
    practiceMode === "template" || (practiceMode === "paragraph" ? String(pi) === target : `${pi}:${si}` === target)
  );
  playQueue(items.map(({ text }) => ({ text: replacePlaceholdersWithXx(text) })));
});
$("#toggleTemplateView").addEventListener("click", () => {
  stopAudio();
  templateView = templateView === "sentence" ? "merged" : "sentence";
  renderTemplate();
});
$("#playTemplate").addEventListener("click", () => playQueue(getAllSentences()));
$("#stopAudio").addEventListener("click", stopAudio);
$("#playAllTemplates").addEventListener("click", () => {
  const items = templates.flatMap((t, ti) => getAllSentences(t).map(x => ({ ...x, templateIndex: ti })));
  playQueue(items);
});
$("#playAllPhrases").addEventListener("click", () => playQueue(phrases.map(({ text }) => ({ text }))));
$("#rate").addEventListener("input", e => $("#rateValue").textContent = `${Number(e.target.value).toFixed(2)}×`);
window.addEventListener("beforeunload", stopAudio);
if ("speechSynthesis" in window) speechSynthesis.getVoices();

renderPhrases(); render(); initPromptBank(); updateStats(); saveProgress();
