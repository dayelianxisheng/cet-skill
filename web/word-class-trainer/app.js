(() => {
  "use strict";

  const DATA = Array.isArray(window.CET4_DATA) ? window.CET4_DATA : [];
  const ANSWER_BANK = window.CET4_CLOZE_ANSWERS || {};
  const POS = [
    { id: "noun", label: "n. 名词" },
    { id: "verb", label: "v. 动词" },
    { id: "v-s", label: "v-s 动词三单" },
    { id: "adj", label: "adj. 形容词" },
    { id: "adv", label: "adv. 副词" },
    { id: "prep", label: "prep. 介词" },
    { id: "other", label: "其他" },
  ];
  // Known third-person forms in the bundled word banks. Some are also plural nouns.
  const THIRD_PERSON_FORMS = new Set(`
    abstracts concerns constitutes contains contradicts coordinates demonstrates emerges feels
    formats implies indicates involves matters maximizes mends offers parallels partners patterns
    poses prescribes produces prospects pursues records reinforces rescues reverses samples
    signals sources stacks symbolizes tends touches underlines is has does goes
  `.trim().split(/\s+/));
  const STORAGE_PREFIX = "cet4-pos-trainer-v1:";
  const LAST_SET_KEY = "cet4-pos-trainer:last-set";

  const els = {
    select: document.querySelector("#setSelect"),
    setCount: document.querySelector("#setCount"),
    label: document.querySelector("#currentLabel"),
    passage: document.querySelector("#passage"),
    intro: document.querySelector("#stageIntro"),
    task: document.querySelector("#taskArea"),
    reset: document.querySelector("#resetBtn"),
    analysisFile: document.querySelector("#analysisFile"),
    analysisStatus: document.querySelector("#analysisStatus"),
    speak: document.querySelector("#speakBtn"),
    toast: document.querySelector("#toast"),
    template: document.querySelector("#wordCardTemplate"),
  };

  let current = null;
  let state = null;
  let stage = 2;
  let sortEasyFirst = false;
  let toastTimer = null;
  let analysis = { version: 1, sets: {} };

  function blankState() {
    return { wordPos: {}, blankPos: {}, shortlists: {}, answers: {}, checkedWords: {}, checkedAnswers: {} };
  }

  function loadState(setId) {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PREFIX + setId));
      return { ...blankState(), ...(saved || {}) };
    } catch {
      return blankState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_PREFIX + current.id, JSON.stringify(state));
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("show");
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 1900);
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持语音朗读");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/\[(?:2[6-9]|3[0-5])\]/g, " blank "));
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    const english = speechSynthesis.getVoices().find((voice) => voice.lang.startsWith("en"));
    if (english) utterance.voice = english;
    window.speechSynthesis.speak(utterance);
  }

  function selectedPosFor(word) {
    return Array.isArray(state.wordPos[word.label]) ? state.wordPos[word.label] : [];
  }

  function normalizePos(value) {
    const key = String(value || "").toLowerCase().replaceAll(".", "").trim();
    const aliases = {
      n: "noun", noun: "noun", nouns: "noun",
      v: "verb", verb: "verb", verbs: "verb",
      "v-s": "v-s", "3sg": "v-s", "三单": "v-s",
      adj: "adj", adjective: "adj",
      adv: "adv", adverb: "adv",
      prep: "prep", preposition: "prep",
      other: "other",
    };
    return aliases[key] || "";
  }

  function normalizePosList(value) {
    const values = Array.isArray(value) ? value : value ? [value] : [];
    return [...new Set(values.map(normalizePos).filter(Boolean))];
  }

  function currentAnalysis() {
    const sets = analysis?.sets || {};
    const dateKey = `${current.year}-${String(current.month).padStart(2, "0")}-${current.set}`;
    return sets[current.id] || sets[String(current.id)] || sets[dateKey] || sets[current.label] || {};
  }

  function wordAnalysis(word) {
    const words = currentAnalysis().words || {};
    return words[word.label] || words[word.word] || words[word.word.toLowerCase()] || null;
  }

  function blankAnalysis(blank) {
    const blanks = currentAnalysis().blanks || {};
    return blanks[blank] || blanks[String(blank)] || null;
  }

  function referenceAnswer(blank) {
    const supplied = String(blankAnalysis(blank)?.answer || "").trim().toUpperCase();
    const label = supplied || ANSWER_BANK[current.id]?.letters?.[Number(blank) - 26];
    return current.words.some(word => word.label === label) ? label : "";
  }

  function referenceSource() {
    const source = ANSWER_BANK[current.id]?.source;
    return source ? `https://english-exam.lazynote.cn/cet4/sections/${source}/part3-section-a/` : "";
  }

  function systemPosFor(word) {
    const preset = wordAnalysis(word);
    const tagged = normalizePosList(preset?.pos ?? preset?.partsOfSpeech);
    const base = tagged.length ? tagged : word.suggestedPos;
    const form = preset?.form ?? preset?.requiredForm;
    if (normalizePos(form) === "v-s" || base.includes("v-s") ||
        (!form && !tagged.length && THIRD_PERSON_FORMS.has(word.word.toLowerCase()))) {
      return [...base.filter(pos => pos !== "verb" && pos !== "v-s"), "v-s"];
    }
    return base;
  }

  function expectedBlankPos(blank) {
    const preset = blankAnalysis(blank);
    if (normalizePos(preset?.form ?? preset?.requiredForm) === "v-s") return "v-s";
    return normalizePos(preset?.pos ?? preset?.requiredPos);
  }

  function analysisDetail(preset) {
    if (!preset) return "";
    const details = [];
    const pos = normalizePos(preset.pos ?? preset.requiredPos);
    if (pos) details.push(posLabel(pos));
    const form = preset.form ?? preset.requiredForm;
    if (form) details.push(String(form));
    if (preset.reason) details.push(String(preset.reason));
    return details.join(" · ");
  }

  function matchesPos(actual, needed) {
    return actual === needed || (actual === "v-s" && needed === "verb");
  }

  function candidatesFor(blank) {
    const needed = state.blankPos[blank];
    if (!needed) return current.words;
    return current.words.filter((word) => {
      const manual = selectedPosFor(word);
      const tags = manual.length ? manual : systemPosFor(word);
      return tags.some(pos => matchesPos(pos, needed)) ||
        (needed === "v-s" && tags.includes("verb") && systemPosFor(word).includes("v-s"));
    });
  }

  function shortlistFor(blank) {
    const saved = state.shortlists[blank];
    if (Array.isArray(saved)) return saved;
    return state.answers[blank] ? [state.answers[blank]] : [];
  }

  function toggleShortlistWord(blank, label) {
    const retained = new Set(shortlistFor(blank));
    if (retained.has(label)) retained.delete(label);
    else retained.add(label);
    state.shortlists[blank] = [...retained];
    saveState();
    render();
    els.task.querySelector(`[data-blank-card="${blank}"] [data-candidate-label="${label}"]`)?.focus({ preventScroll: true });
  }

  function progressMarkup(done, total, suffix = "") {
    const percent = total ? Math.round((done / total) * 100) : 0;
    return `<div class="progress"><span>${done}/${total}${suffix}</span><div class="progress-bar"><i style="width:${percent}%"></i></div></div>`;
  }

  function setIntro(title, description, done, total, suffix = "") {
    els.intro.innerHTML = `<div><h3>${title}</h3><p>${description}</p></div>${progressMarkup(done, total, suffix)}`;
  }

  function splitIntoParagraphs(text) {
    const dot = "\uE000";
    let safe = text
      .replace(/\b(Mr|Mrs|Ms|Dr|Prof|St|No)\./g, `$1${dot}`)
      .replace(/\b([A-Z])\.([A-Z])\./g, `$1${dot}$2${dot}`)
      .replace(/\b(e\.g|i\.e)\./gi, (value) => value.replaceAll(".", dot))
      .replace(/(\d)\.(\d)/g, `$1${dot}$2`);
    const sentences = safe
      .split(/(?<=[.!?])\s+(?=[“\"']?[A-Z])/)
      .map((sentence) => sentence.replaceAll(dot, ".").trim())
      .filter(Boolean);
    if (sentences.length <= 3) return [text];
    const paragraphs = [];
    let currentParagraph = [];
    let currentLength = 0;
    sentences.forEach((sentence, index) => {
      currentParagraph.push(sentence);
      currentLength += sentence.length;
      const remaining = sentences.length - index - 1;
      const shouldBreak = currentParagraph.length >= 3 || currentLength >= 390;
      if (shouldBreak && remaining >= 2) {
        paragraphs.push(currentParagraph.join(" "));
        currentParagraph = [];
        currentLength = 0;
      }
    });
    if (currentParagraph.length) paragraphs.push(currentParagraph.join(" "));
    return paragraphs;
  }

  function passagePartHtml(part) {
    const match = part.match(/^\[(\d+)\]$/);
    if (!match) return escapeHtml(part);
    const blank = match[1];
    const answer = state.answers[blank];
    const tagged = state.blankPos[blank];
    const className = answer ? "solved" : tagged ? "tagged" : "";
    const label = answer ? `${blank} · ${answer}` : blank;
    return `<button class="blank-token ${className}" data-blank="${blank}" type="button" title="查看第 ${blank} 空">${escapeHtml(label)}</button>`;
  }

  function renderPassage() {
    els.label.textContent = current.label;
    els.passage.innerHTML = splitIntoParagraphs(current.content).map((paragraph) => {
      const parts = paragraph.split(/(\[(?:2[6-9]|3[0-5])\])/g);
      return `<p>${parts.map(passagePartHtml).join("")}</p>`;
    }).join("");
    els.passage.querySelectorAll(".blank-token").forEach((button) => {
      button.addEventListener("click", () => {
        if (stage === 1) setStage(2);
        requestAnimationFrame(() => {
          document.querySelector(`[data-blank-card="${button.dataset.blank}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    });
  }

  function renderStageOne() {
    const done = current.words.filter((word) => selectedPosFor(word).length).length;
    setIntro("给 15 个词贴词性标签", "同一个词可以有多个词性。动词的第三人称单数可标为 v-s。", done, current.words.length);
    const toolbar = document.createElement("div");
    toolbar.className = "toolbar";
    toolbar.innerHTML = `<button class="button primary" data-action="check" type="button">检查词性</button><button class="button ghost" data-action="suggest" type="button">采用分析建议</button><button class="button lime" data-action="next" type="button">返回空格作答</button>`;
    const grid = document.createElement("div");
    grid.className = "word-grid";

    current.words.forEach((word) => {
      const card = els.template.content.firstElementChild.cloneNode(true);
      card.dataset.word = word.label;
      card.classList.toggle("complete", selectedPosFor(word).length > 0);
      card.querySelector(".word-label").textContent = word.label;
      card.querySelector(".word-text").textContent = word.word;
      card.querySelector(".mini-speak").addEventListener("click", () => speak(word.word));
      const container = card.querySelector(".pos-buttons");
      POS.forEach((pos) => {
        const button = document.createElement("button");
        button.className = "pos-chip";
        button.classList.toggle("selected", selectedPosFor(word).includes(pos.id));
        button.type = "button";
        button.textContent = pos.label;
        button.addEventListener("click", () => {
          const selected = new Set(selectedPosFor(word));
          selected.has(pos.id) ? selected.delete(pos.id) : selected.add(pos.id);
          state.wordPos[word.label] = [...selected];
          delete state.checkedWords[word.label];
          saveState();
          render();
        });
        container.append(button);
      });
      const feedback = card.querySelector(".word-feedback");
      if (state.checkedWords[word.label]) {
        const chosen = selectedPosFor(word);
        const systemPos = systemPosFor(word);
        const preset = wordAnalysis(word);
        const overlap = chosen.some((item) => systemPos.some(pos => matchesPos(pos, item)));
        const form = preset?.form ? `；形式：${preset.form}` : "";
        feedback.textContent = overlap
          ? `与分析建议一致：${systemPos.map(posLabel).join(" / ")}${form}`
          : `分析建议：${systemPos.map(posLabel).join(" / ")}${form}`;
        feedback.className = `word-feedback ${overlap ? "good" : "warn"}`;
      } else {
        feedback.textContent = selectedPosFor(word).length ? "已保存，可继续多选" : "尚未判断";
      }
      grid.append(card);
    });

    els.task.replaceChildren(toolbar, grid);
    toolbar.querySelector('[data-action="check"]').addEventListener("click", () => {
      current.words.forEach((word) => { state.checkedWords[word.label] = true; });
      saveState();
      render();
    });
    toolbar.querySelector('[data-action="suggest"]').addEventListener("click", () => {
      current.words.forEach((word) => { state.wordPos[word.label] = [...systemPosFor(word)]; });
      saveState();
      showToast("已填入分析建议，可手动修正");
      render();
    });
    toolbar.querySelector('[data-action="next"]').addEventListener("click", () => setStage(2));
  }

  function posLabel(id) {
    return POS.find((pos) => pos.id === id)?.label || id;
  }

  function contextFor(blank) {
    const marker = `[${blank}]`;
    const index = current.content.indexOf(marker);
    if (index < 0) return marker;
    const left = current.content.slice(Math.max(0, index - 115), index);
    const right = current.content.slice(index + marker.length, index + marker.length + 115);
    return `${index > 115 ? "…" : ""}${escapeHtml(left)}<mark>${marker}</mark>${escapeHtml(right)}${index + marker.length + 115 < current.content.length ? "…" : ""}`;
  }

  function blankCardBase(blank, easy = false) {
    const card = document.createElement("article");
    card.className = `blank-card${easy ? " easy" : ""}`;
    card.dataset.blankCard = blank;
    return card;
  }

  function renderBlankPractice() {
    const done = current.blanks.filter((blank) => state.answers[blank]).length;
    setIntro("空格作答", "点词保留为备选，再点一次排除。最后在备选里点「定为答案」。", done, current.blanks.length);
    const toolbar = document.createElement("div");
    toolbar.className = "toolbar";
    toolbar.innerHTML = `<button class="button ${sortEasyFirst ? "primary" : "ghost"}" data-action="sort" type="button" aria-pressed="${sortEasyFirst}">简单优先</button><button class="button ${sortEasyFirst ? "ghost" : "primary"}" data-action="original" type="button" aria-pressed="${!sortEasyFirst}">按题号</button>`;

    const list = document.createElement("div");
    list.className = "blank-list";
    const ordered = [...current.blanks];
    if (sortEasyFirst) ordered.sort((a, b) => candidatesFor(a).length - candidatesFor(b).length || a - b);
    const used = new Map(Object.entries(state.answers).map(([blank, label]) => [label, blank]));

    ordered.forEach((blank) => {
      const candidates = candidatesFor(blank);
      const filter = state.blankPos[blank] || "";
      const card = blankCardBase(blank, filter && candidates.length > 0 && candidates.length <= 4);
      const shortlist = shortlistFor(blank);
      const answerLabel = state.answers[blank];
      const answerWord = current.words.find((word) => word.label === answerLabel);
      card.innerHTML = `<div class="blank-top"><span class="blank-number">${blank}</span><span class="candidate-count">${candidates.length} 个候选 · 保留 ${shortlist.length} 个${answerWord ? ` · 已定 ${escapeHtml(answerWord.word)}` : ""}</span></div>
        <p class="context">${contextFor(blank)}</p>
        <div class="blank-filter"><span>词性筛选</span><div class="pos-buttons" role="group" aria-label="第 ${blank} 空词性筛选"></div></div>
        <div class="candidate-pool" role="group" aria-label="第 ${blank} 空备选词"></div>`;
      const posButtons = card.querySelector(".pos-buttons");
      for (const pos of [{ id: "", label: "不限" }, ...POS]) {
        const button = document.createElement("button");
        button.className = `pos-chip${filter === pos.id ? " selected" : ""}`;
        button.type = "button";
        button.textContent = pos.label;
        button.setAttribute("aria-pressed", String(filter === pos.id));
        button.addEventListener("click", () => {
          if (filter === pos.id) return;
          if (pos.id) state.blankPos[blank] = pos.id;
          else delete state.blankPos[blank];
          saveState();
          render();
        });
        posButtons.append(button);
      }
      const pool = card.querySelector(".candidate-pool");
      if (!candidates.length) {
        const note = document.createElement("p");
        note.className = "empty-note compact";
        note.textContent = "当前词性没有匹配词。点击「不限」可查看全部词。";
        pool.append(note);
      }
      const matching = new Set(candidates.map(word => word.label));
      const visibleWords = current.words.filter(word =>
        matching.has(word.label) || shortlist.includes(word.label) || word.label === answerLabel);
      visibleWords.forEach((word) => {
        const owner = used.get(word.label);
        const retained = shortlist.includes(word.label);
        const usedElsewhere = owner && String(owner) !== String(blank);
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.candidateLabel = word.label;
        button.className = `candidate${retained ? " shortlisted" : ""}${answerLabel === word.label ? " selected" : ""}${usedElsewhere ? " used" : ""}`;
        button.setAttribute("aria-pressed", String(retained));
        button.textContent = `${word.label}  ${word.word}`;
        const action = retained ? `排除 ${word.word}` : `保留 ${word.word}`;
        button.title = usedElsewhere ? `${action}；当前是第 ${owner} 空的答案` : action;
        button.addEventListener("click", () => toggleShortlistWord(blank, word.label));
        pool.append(button);
      });
      if (shortlist.length) {
        const finalChoice = document.createElement("form");
        finalChoice.className = "final-choice";
        const select = document.createElement("select");
        select.setAttribute("aria-label", `第 ${blank} 空的最终答案`);
        select.add(new Option("从备选中选词", ""));
        for (const word of current.words.filter(item => shortlist.includes(item.label))) {
          select.add(new Option(`${word.label} · ${word.word}`, word.label));
        }
        select.value = shortlist.length === 1 ? shortlist[0] : shortlist.includes(answerLabel) ? answerLabel : "";
        const confirm = document.createElement("button");
        confirm.type = "submit";
        confirm.className = "button primary";
        confirm.textContent = "定为答案";
        const updateConfirm = () => { confirm.disabled = !select.value || select.value === answerLabel; };
        updateConfirm();
        select.addEventListener("change", updateConfirm);
        finalChoice.addEventListener("submit", (event) => {
          event.preventDefault();
          if (!confirm.disabled) chooseAnswer(blank, select.value);
        });
        finalChoice.append(select, confirm);
        card.append(finalChoice);
      }
      if (answerLabel) {
        const clear = document.createElement("button");
        clear.type = "button";
        clear.className = "clear-answer";
        clear.textContent = "清除此空答案";
        clear.addEventListener("click", () => {
          state.shortlists[blank] = shortlistFor(blank);
          delete state.answers[blank];
          delete state.checkedAnswers[blank];
          saveState();
          render();
        });
        card.append(clear);
      }
      const preset = blankAnalysis(blank);
      const checked = Boolean(answerLabel && state.checkedAnswers[blank] === answerLabel);
      const correctLabel = checked ? referenceAnswer(blank) : "";
      if (correctLabel || (preset && (checked || filter))) {
        const feedback = document.createElement("p");
        const expected = expectedBlankPos(blank);
        const correct = correctLabel ? correctLabel === answerLabel : !expected || matchesPos(filter, expected);
        feedback.className = `analysis-feedback ${correct ? "good" : "warn"}`;
        if (checked) {
          const word = current.words.find(item => item.label === correctLabel);
          const verdict = correctLabel ? (correct ? "正确" : `参考答案 ${correctLabel} · ${word.word}`) : "已读取本空分析";
          const detail = analysisDetail(preset);
          feedback.textContent = detail ? `${verdict}：${detail}` : verdict;
        } else {
          feedback.textContent = correct ? "词性判断符合分析" : `预设词性：${posLabel(expected)}`;
        }
        card.append(feedback);
      }
      list.append(card);
    });

    const sheet = document.createElement("section");
    sheet.className = "answer-sheet";
    const answerText = current.blanks.map((blank) => {
      const label = state.answers[blank];
      const word = current.words.find((item) => item.label === label);
      return `${blank}${label ? `${label}(${word?.word || ""})` : "—"}`;
    }).join("  ");
    const verifiable = current.blanks.filter(blank => referenceAnswer(blank));
    const submitted = verifiable.filter(blank => state.answers[blank]);
    const checked = submitted.filter(blank => state.checkedAnswers[blank] === state.answers[blank]);
    const correct = checked.filter(blank => state.answers[blank] === referenceAnswer(blank)).length;
    const answerNote = verifiable.length
      ? `本卷已收录 ${verifiable.length} 空参考答案。备选在定为答案后才计入核对。`
      : "本卷暂无可核验的参考答案。";
    const source = referenceSource();
    sheet.innerHTML = `<h4>我的最终答案</h4><p class="answer-code">${escapeHtml(answerText)}</p>
      <div class="toolbar">
        ${verifiable.length ? `<button class="button lime" data-action="check-answers" type="button" ${submitted.length ? "" : "disabled"}>核对已答</button>` : ""}
        <button class="button ghost" data-action="copy" type="button">复制答案</button>
      </div>
      ${checked.length ? `<p class="answer-score" role="status">答对 ${correct} / 已核对 ${checked.length} 空</p>` : ""}
      <p class="answer-note">${answerNote}${source ? ` <a href="${source}" target="_blank" rel="noopener noreferrer">参考答案来源</a>` : ""}</p>`;

    els.task.replaceChildren(toolbar, list, sheet);
    toolbar.querySelector('[data-action="sort"]').addEventListener("click", () => { sortEasyFirst = true; render(); });
    toolbar.querySelector('[data-action="original"]').addEventListener("click", () => { sortEasyFirst = false; render(); });
    sheet.querySelector('[data-action="check-answers"]')?.addEventListener("click", () => {
      state.checkedAnswers = Object.fromEntries(submitted.map(blank => [blank, state.answers[blank]]));
      saveState();
      render();
      els.task.querySelector('[data-action="check-answers"]')?.focus({ preventScroll: true });
    });
    sheet.querySelector('[data-action="copy"]').addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`${current.label}\n${answerText}`);
        showToast("答案已复制");
      } catch {
        showToast("复制失败，请手动选择答案文本");
      }
    });
  }

  function chooseAnswer(blank, label) {
    if (state.answers[blank] === label || !shortlistFor(blank).includes(label)) return;
    const oldBlank = Object.keys(state.answers).find((key) => state.answers[key] === label);
    if (oldBlank && String(oldBlank) !== String(blank)) {
      state.shortlists[oldBlank] = shortlistFor(oldBlank);
      delete state.answers[oldBlank];
      delete state.checkedAnswers[oldBlank];
      showToast(`${label} 已从第 ${oldBlank} 空移到第 ${blank} 空`);
    }
    state.answers[blank] = label;
    delete state.checkedAnswers[blank];
    saveState();
    render();
  }

  function render() {
    renderPassage();
    document.querySelectorAll(".stage-tab").forEach((button) => button.classList.toggle("active", Number(button.dataset.stage) === stage));
    if (stage === 1) renderStageOne();
    else renderBlankPractice();
  }

  function setStage(next) {
    stage = next;
    render();
    document.querySelector(".stage-tabs").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function switchSet(id) {
    current = DATA.find((item) => String(item.id) === String(id)) || DATA[0];
    if (!current) return;
    state = loadState(current.id);
    localStorage.setItem(LAST_SET_KEY, current.id);
    els.select.value = current.id;
    stage = 2;
    render();
  }

  function setAnalysis(value, source) {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("分析文件必须是 JSON 对象");
    analysis = { version: value.version || 1, sets: value.sets || {} };
    const setCount = Object.keys(analysis.sets).length;
    els.analysisStatus.textContent = setCount ? `${source} · ${setCount} 套解析` : `${source} · 暂无预设解析`;
  }

  async function loadPresetAnalysis() {
    if (location.protocol === "file:") {
      setAnalysis({ version: 1, sets: {} }, "本地模式");
      return;
    }
    try {
      const response = await fetch("analysis.json", { cache: "no-store" });
      if (!response.ok) throw new Error(String(response.status));
      setAnalysis(await response.json(), "analysis.json");
    } catch {
      setAnalysis({ version: 1, sets: {} }, "内置词形建议");
    }
  }

  async function init() {
    if (!DATA.length) {
      els.task.innerHTML = '<p class="empty-note">没有载入题库数据，请重新生成 dataset.js。</p>';
      return;
    }
    els.setCount.textContent = DATA.length;
    DATA.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.label;
      els.select.append(option);
    });
    els.select.addEventListener("change", () => switchSet(els.select.value));
    els.analysisFile.addEventListener("change", async () => {
      const file = els.analysisFile.files?.[0];
      if (!file) return;
      try {
        setAnalysis(JSON.parse(await file.text()), file.name);
        render();
        showToast("分析 JSON 已读取");
      } catch (error) {
        showToast(`分析 JSON 无法读取：${error.message}`);
      } finally {
        els.analysisFile.value = "";
      }
    });
    document.querySelectorAll(".stage-tab").forEach((button) => button.addEventListener("click", () => setStage(Number(button.dataset.stage))));
    els.speak.addEventListener("click", () => speak(current.content));
    els.reset.addEventListener("click", () => {
      if (!window.confirm(`确定清空“${current.label}”的全部训练记录吗？`)) return;
      localStorage.removeItem(STORAGE_PREFIX + current.id);
      state = blankState();
      stage = 2;
      render();
      showToast("本卷训练记录已清空");
    });
    await loadPresetAnalysis();
    const requested = new URLSearchParams(location.search).get("set");
    const requestedExists = DATA.some((item) => String(item.id) === String(requested));
    const last = localStorage.getItem(LAST_SET_KEY);
    switchSet(requestedExists ? requested : (last || DATA[0].id));
  }

  init();
})();
