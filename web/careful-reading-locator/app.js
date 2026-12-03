const STORAGE_KEY = "cet4-locator-training-v2";

const dom = {};
const availableDemonstrations = new Set();
let corpus = null;
let currentPassageIndex = 0;
let currentQuestionIndex = 0;
let pendingArticleSelection = null;
let state = loadState();
let toastTimer = null;
let demonstration = null;
let demonstrationStep = 0;

document.addEventListener("DOMContentLoaded", init);

async function init() {
  cacheDom();
  bindEvents();
  try {
    const response = await fetch("data/corpus.json?v=2014-2026-150-underlines", { cache: "no-store" });
    if (!response.ok) throw new Error("题库文件读取失败");
    corpus = await response.json();
    populatePassageSelect();
    const demonstrationId = new URLSearchParams(location.search).get("demo");
    const demonstrationIndex = demonstrationId
      ? corpus.passages.findIndex((item) => item.id === demonstrationId) : -1;
    const initial = demonstrationIndex >= 0
      ? { passageIndex: demonstrationIndex, questionIndex: 0 } : initialQuestion();
    currentPassageIndex = initial.passageIndex;
    currentQuestionIndex = initial.questionIndex;
    renderAll();
    if (demonstrationIndex >= 0) await openDemonstration();
    else refreshDemonstrationAvailability();
  } catch (error) {
    dom.datasetStats.textContent = "题库载入失败，请刷新页面";
    showToast(error.message);
  }
}

function cacheDom() {
  [
    "modeSelect", "exportButton", "importInput", "datasetStats", "passageSelect",
    "progressText", "progressBar", "passageMeta", "passageTitle", "clearEvidenceButton",
    "articleBody", "selectionToolbar", "selectionPreview", "saveSelectionButton",
    "cancelSelectionButton", "questionNav", "questionBadge",
    "questionStatus", "questionStem", "clearStemButton",
    "optionsDetails", "optionsList", "clearOptionMarksButton",
    "locatorSentenceButton", "evidenceList", "propositionInput",
    "answerLocked", "answerRevealed", "revealAnswerButton", "answerLetter", "answerText",
    "previousPassageButton", "nextPassageButton", "completeButton", "toast",
    "demonstrationPanel", "openDemonstrationButton", "closeDemonstrationButton",
    "demonstrationSteps", "demonstrationMatches", "demonstrationNote",
    "showDemonstrationEvidenceButton", "nextDemonstrationButton"
  ].forEach((id) => { dom[id] = document.getElementById(id); });
}

function bindEvents() {
  dom.passageSelect.addEventListener("change", () => {
    goToQuestion({ passageIndex: Number(dom.passageSelect.value), questionIndex: 0 });
  });
  dom.modeSelect.addEventListener("change", () => {
    applyMode();
    renderQuestion();
  });
  dom.questionNav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-question-index]");
    if (!button) return;
    goToQuestion({ passageIndex: currentPassageIndex, questionIndex: Number(button.dataset.questionIndex) });
  });

  dom.articleBody.addEventListener("mouseup", captureArticleSelection);
  dom.articleBody.addEventListener("click", chooseLocatorSentence);
  dom.saveSelectionButton.addEventListener("click", savePendingEvidence);
  dom.cancelSelectionButton.addEventListener("click", hideArticleToolbar);
  dom.questionStem.addEventListener("mouseup", captureStemSelection);
  dom.clearStemButton.addEventListener("click", () => {
    updateCurrent({ stemUnderlines: [] });
    renderQuestionStem(question(), record());
  });

  dom.optionsList.addEventListener("mouseup", captureOptionSelection);
  dom.optionsList.addEventListener("click", handleOptionClick);
  dom.clearOptionMarksButton.addEventListener("click", () => {
    updateCurrent({ optionUnderlines: {} });
    renderOptions(question(), record());
  });
  dom.locatorSentenceButton.addEventListener("click", () => {
    dom.articleBody.focus();
    dom.articleBody.classList.add("awaiting-sentence");
    showToast("请点击左侧文章中最先定位到的句子");
  });
  dom.evidenceList.addEventListener("click", removeEvidence);
  dom.propositionInput.addEventListener("input", () => updateCurrent({ proposition: dom.propositionInput.value }));
  dom.clearEvidenceButton.addEventListener("click", clearEvidence);
  dom.revealAnswerButton.addEventListener("click", revealAnswer);
  dom.previousPassageButton.addEventListener("click", () => goToQuestion(adjacentPassage(-1)));
  dom.nextPassageButton.addEventListener("click", () => goToQuestion(adjacentPassage(1)));
  dom.completeButton.addEventListener("click", completeAndNext);
  dom.exportButton.addEventListener("click", exportProgress);
  dom.importInput.addEventListener("change", importProgress);
  dom.openDemonstrationButton.addEventListener("click", openDemonstration);
  dom.closeDemonstrationButton.addEventListener("click", closeDemonstration);
  dom.demonstrationSteps.addEventListener("click", (event) => {
    const button = event.target.closest("[data-demonstration-step]");
    if (!demonstration || !button) return;
    showDemonstrationStep(Number(button.dataset.demonstrationStep));
  });
  dom.showDemonstrationEvidenceButton.addEventListener("click", () => scrollToDemonstrationMark(true));
  dom.nextDemonstrationButton.addEventListener("click", advanceDemonstration);

  document.addEventListener("mousedown", (event) => {
    if (!dom.selectionToolbar.contains(event.target) && !dom.articleBody.contains(event.target)) hideArticleToolbar();
  });
}

function passage() { return corpus.passages[currentPassageIndex]; }
function question() { return passage().questions[currentQuestionIndex]; }
function recordKey() { return `${passage().id}:${question().id}`; }
function defaultRecord() {
  return {
    stemUnderlines: [], optionUnderlines: {}, locatorSentence: null, evidence: [],
    selectedAnswer: "", proposition: "",
    revealed: false, completed: false,
  };
}
function record() {
  return state.records[recordKey()] ?? defaultRecord();
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved?.version === 2 && saved.records ? saved : { version: 2, records: {} };
  } catch (_) {
    return { version: 2, records: {} };
  }
}
function saveState() {
  if (demonstration) return;
  state.lastQuestionKey = recordKey();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function updateCurrent(patch) {
  if (demonstration) return;
  state.records[recordKey()] = { ...record(), ...patch };
  saveState();
  renderProgress();
  renderNav();
  renderStatus();
  renderDemonstrationPanel();
}

function populatePassageSelect() {
  const groups = new Map();
  corpus.passages.forEach((item, index) => {
    if (!groups.has(item.year)) groups.set(item.year, []);
    groups.get(item.year).push(
      `<option value="${index}">${item.month} 月 · 第 ${item.set} 套 · Passage ${item.passage}</option>`
    );
  });
  dom.passageSelect.innerHTML = [...groups.entries()].map(([year, options]) =>
    `<optgroup label="${year} 年">${options.join("")}</optgroup>`
  ).join("");
  const years = corpus.passages.map((item) => item.year);
  const range = `${Math.min(...years)}–${Math.max(...years)}`;
  dom.datasetStats.textContent = `${range} · ${corpus.meta.passageCount} 篇去重文章 · ${corpus.meta.questionCount} 道题`;
}
function findQuestionPosition(key) {
  if (typeof key !== "string") return null;
  const [passageId, questionId] = key.split(":");
  const passageIndex = corpus.passages.findIndex(item => item.id === passageId);
  if (passageIndex < 0) return null;
  const questionIndex = corpus.passages[passageIndex].questions.findIndex(item => item.id === questionId);
  return questionIndex < 0 ? null : { passageIndex, questionIndex };
}

function initialQuestion() {
  const last = findQuestionPosition(state.lastQuestionKey);
  if (last) return last;
  // Older progress exports preserve record insertion order but have no resume position.
  for (const [key, saved] of Object.entries(state.records).reverse()) {
    if (!saved?.completed && !hasWork(saved)) continue;
    const position = findQuestionPosition(key);
    if (position) return position;
  }
  const preferred = corpus.passages.findIndex((item) => item.year === 2024 && item.month === 12 && item.set === 2 && item.passage === 1);
  return { passageIndex: preferred >= 0 ? preferred : 0, questionIndex: 0 };
}

function renderAll() {
  renderDemonstrationPanel();
  dom.passageSelect.value = String(currentPassageIndex);
  renderArticle();
  renderNav();
  renderQuestion();
  renderProgress();
  renderPagination();
  applyMode();
}

function hasCompletedChoices() {
  return passage().questions.every((item) => state.records[`${passage().id}:${item.id}`]?.selectedAnswer);
}

function demonstrationPath(item) {
  return `data/demonstrations/${encodeURIComponent(item.id)}.json`;
}

async function refreshDemonstrationAvailability() {
  const item = passage();
  try {
    const response = await fetch(demonstrationPath(item), { method: "HEAD", cache: "no-store" });
    if (response.ok) availableDemonstrations.add(item.id);
    if (response.status === 404) availableDemonstrations.delete(item.id);
    if (passage() === item) renderDemonstrationPanel();
  } catch {
    // The rest of the reading page stays usable if the availability check fails.
  }
}

async function openDemonstration() {
  if (demonstration) return;
  const item = passage();
  dom.openDemonstrationButton.disabled = true;
  try {
    const response = await fetch(demonstrationPath(item), { cache: "no-store" });
    if (passage() !== item) return;
    if (response.status === 404) {
      availableDemonstrations.delete(item.id);
      renderDemonstrationPanel();
      showToast("本篇示范还没制作。你可以在 Codex 里说“复盘本篇并做示范”。");
      return;
    }
    if (!response.ok) throw new Error("示范文件读取失败");
    const prepared = prepareDemonstration(item, await response.json());
    if (passage() !== item) return;
    availableDemonstrations.add(item.id);
    demonstration = prepared;
    goToQuestion({ passageIndex: currentPassageIndex, questionIndex: 0 });
    dom.articleBody.scrollTop = 0;
    dom.demonstrationSteps.querySelector("button").focus();
  } catch (error) {
    if (passage() === item) showToast(`示范加载失败：${error.message}`);
  } finally {
    dom.openDemonstrationButton.disabled = false;
  }
}

function clearDemonstrationLink() {
  const url = new URL(location.href);
  if (!url.searchParams.has("demo")) return;
  url.searchParams.delete("demo");
  history.replaceState(history.state, "", url);
}

function closeDemonstration() {
  demonstration = null;
  clearDemonstrationLink();
  renderAll();
  dom.openDemonstrationButton.focus();
}

function showDemonstrationStep(step) {
  demonstrationStep = step;
  renderDemonstrationPanel();
  renderQuestion();
  scrollToDemonstrationMark();
}

function advanceDemonstration() {
  if (!demonstration) return;
  if (demonstrationStep < 3) {
    showDemonstrationStep(demonstrationStep + 1);
  } else if (currentQuestionIndex + 1 < passage().questions.length) {
    goToQuestion({ passageIndex: currentPassageIndex, questionIndex: currentQuestionIndex + 1 });
    dom.articleBody.scrollTop = 0;
  } else {
    closeDemonstration();
  }
}

function quoteRange(text, quote) {
  const start = typeof quote === "string" && quote ? text.indexOf(quote) : -1;
  if (start < 0 || text.indexOf(quote, start + 1) !== -1) throw new Error(`找不到唯一划线片段「${quote}」`);
  return [start, start + quote.length];
}

function prepareDemonstration(item, data) {
  if (data.version !== 1 || data.passageId !== item.id) throw new Error("示范与当前文章不匹配");
  const paragraphs = articleStructure(item.text);
  function articleRange({ paragraph, text }) {
    const block = paragraphs[paragraph - 1];
    if (!block) throw new Error("示范段落与原文不匹配");
    const [start, end] = quoteRange(item.text.slice(block.start, block.end), text);
    return { start: block.start + start, end: block.start + end, text };
  }
  return Object.fromEntries(item.questions.map((question) => {
    const example = data.questions?.[question.id];
    if (!example || example.answer !== question.answer.label || !example.answer
      || !Array.isArray(example.notes) || example.notes.length !== 4
      || !example.notes.every((note) => typeof note === "string" && note.trim())) {
      throw new Error(`第 ${question.number} 题的示范不完整`);
    }
    if (!example.stem?.length || !example.evidence?.length) {
      throw new Error(`第 ${question.number} 题缺少题干划线或原文证据`);
    }
    const location = articleRange(example.locator);
    const sentence = paragraphs[example.locator.paragraph - 1].sentences.find(
      (line) => line.start <= location.start && line.end >= location.end
    );
    if (!sentence) throw new Error(`第 ${question.number} 题的定位需要落在同一句内`);
    const optionMarks = Object.entries(example.optionMarks ?? {});
    if (!example.optionMarks?.[example.answer]?.length
      || !optionMarks.some(([label, quotes]) => label !== example.answer && quotes?.length)) {
      throw new Error(`第 ${question.number} 题需要标记正确项和至少一个干扰项`);
    }
    const optionUnderlines = Object.fromEntries(optionMarks.map(([label, quotes]) => {
      const option = question.options.find((item) => item.label === label);
      if (!option) throw new Error(`第 ${question.number} 题的示范选项不存在`);
      return [label, quotes.map((quote) => quoteRange(option.text, quote))];
    }));
    const matches = example.matches ?? [];
    for (const { source, option } of matches) {
      const sourceIsMarked = source && example.evidence.some(({ text }) => text.includes(source));
      const optionIsMarked = option && example.optionMarks[example.answer].some((text) => text.includes(option));
      if (!sourceIsMarked || !optionIsMarked) throw new Error(`第 ${question.number} 题的原文和选项对照需要落在划线内`);
    }
    return [question.id, {
      stemUnderlines: example.stem.map((quote) => quoteRange(question.stem, quote)),
      locatorSentence: {
        globalSentence: sentence.globalSentence,
        paragraph: sentence.paragraph,
        sentence: sentence.sentenceInParagraph,
      },
      evidence: example.evidence.map(articleRange),
      optionUnderlines,
      selectedAnswer: example.answer,
      notes: example.notes,
      matches,
    }];
  }));
}

function displayedRecord() {
  if (!demonstration) return record();
  const example = demonstration[question().id];
  return {
    ...defaultRecord(),
    stemUnderlines: example.stemUnderlines,
    locatorSentence: demonstrationStep >= 1 ? example.locatorSentence : null,
    evidence: demonstrationStep >= 2 ? example.evidence : [],
    optionUnderlines: demonstrationStep >= 3 ? example.optionUnderlines : {},
    selectedAnswer: demonstrationStep >= 3 ? example.selectedAnswer : "",
  };
}

function renderDemonstrationPanel() {
  const active = Boolean(demonstration);
  dom.demonstrationPanel.hidden = !active && !availableDemonstrations.has(passage().id) && !hasCompletedChoices();
  dom.openDemonstrationButton.hidden = active;
  dom.closeDemonstrationButton.hidden = !active;
  dom.demonstrationSteps.hidden = !active;
  dom.modeSelect.disabled = active;
  dom.importInput.disabled = active;
  document.body.classList.toggle("demonstration-mode", active);
  if (!active) return;
  dom.demonstrationSteps.querySelectorAll("[data-demonstration-step]").forEach((button) => {
    button.setAttribute("aria-pressed", Number(button.dataset.demonstrationStep) === demonstrationStep);
  });
  const example = demonstration[question().id];
  const matches = demonstrationStep === 3 ? example.matches : [];
  dom.demonstrationMatches.hidden = !matches.length;
  dom.demonstrationMatches.querySelector("tbody").innerHTML = matches.map(({ source, option }) =>
    `<tr><td>${escapeHtml(source)}</td><td>${escapeHtml(option)}</td></tr>`
  ).join("");
  dom.demonstrationNote.replaceChildren(...example.notes[demonstrationStep].split(/\x60([^\x60]+)\x60/).map((part, index) => {
    if (index % 2 === 0) return part;
    const clue = document.createElement("span");
    clue.className = "demonstration-clue";
    clue.textContent = part;
    return clue;
  }));
  dom.showDemonstrationEvidenceButton.hidden = demonstrationStep === 0;
  dom.nextDemonstrationButton.textContent = demonstrationStep < 3 ? "下一步"
    : currentQuestionIndex + 1 < passage().questions.length ? "下一题示范"
      : "回到我的作答";
}

function scrollToDemonstrationMark(bringArticleIntoView = false) {
  if (!demonstration || demonstrationStep === 0) return;
  const article = dom.articleBody;
  const target = (demonstrationStep >= 2 && article.querySelector(".sentence mark"))
    || article.querySelector(".locator-selected");
  if (!target) return;
  if (bringArticleIntoView) article.scrollIntoView({ block: "nearest" });
  article.scrollTop += target.getBoundingClientRect().top - article.getBoundingClientRect().top - 45;
}

function articleStructure(text) {
  const paragraphs = [];
  const paragraphPattern = /[^\n]+(?:\n(?!\n)[^\n]+)*/g;
  let paragraphMatch;
  let globalSentence = 0;
  while ((paragraphMatch = paragraphPattern.exec(text)) !== null) {
    const raw = paragraphMatch[0].trim();
    if (!raw) continue;
    const paragraphStart = text.indexOf(raw, paragraphMatch.index);
    const sentences = [];
    const boundary = /[.!?](?:["'”’)]*)(?:\s+|$)(?=[A-Z0-9"'“‘(]|$)/g;
    let localStart = 0;
    let match;
    while ((match = boundary.exec(raw)) !== null) {
      const end = match.index + match[0].trimEnd().length;
      globalSentence += 1;
      sentences.push({
        start: paragraphStart + localStart,
        end: paragraphStart + end,
        paragraph: paragraphs.length + 1,
        sentenceInParagraph: sentences.length + 1,
        globalSentence,
      });
      localStart = match.index + match[0].length;
    }
    if (localStart < raw.length) {
      globalSentence += 1;
      sentences.push({
        start: paragraphStart + localStart,
        end: paragraphStart + raw.length,
        paragraph: paragraphs.length + 1,
        sentenceInParagraph: sentences.length + 1,
        globalSentence,
      });
    }
    paragraphs.push({ start: paragraphStart, end: paragraphStart + raw.length, sentences });
  }
  return paragraphs;
}

function renderArticle() {
  const item = passage();
  dom.passageMeta.textContent = `${item.year} 年 ${item.month} 月 · 第 ${item.set} 套 · PASSAGE ${item.passage} · ${item.paragraphCount || articleStructure(item.text).length} 段`;
  dom.passageTitle.textContent = item.title || `Passage ${item.passage}`;
  renderArticleHighlights();
}

function allEvidenceForPassage() {
  const entries = [];
  passage().questions.forEach((item, qIndex) => {
    const saved = state.records[`${passage().id}:${item.id}`];
    (saved?.evidence || []).forEach((evidence) => entries.push({ ...evidence, qIndex, number: item.number }));
  });
  return entries;
}

function renderArticleHighlights() {
  const text = passage().text;
  const saved = displayedRecord();
  const evidence = demonstration ? saved.evidence.map((item) => ({
    ...item, qIndex: currentQuestionIndex, number: question().number,
  })) : allEvidenceForPassage().filter((item) => item.start < item.end);
  const selected = saved.locatorSentence;
  const fragment = document.createDocumentFragment();
  articleStructure(text).forEach((paragraph) => {
    const block = document.createElement("p");
    block.className = "article-paragraph";
    block.dataset.paragraph = String(paragraph.sentences[0]?.paragraph || "");
    paragraph.sentences.forEach((sentence, index) => {
      if (index > 0) {
        const previous = paragraph.sentences[index - 1];
        block.appendChild(document.createTextNode(text.slice(previous.end, sentence.start)));
      }
      const wrapper = document.createElement("span");
      wrapper.className = "sentence";
      wrapper.dataset.start = String(sentence.start);
      wrapper.dataset.end = String(sentence.end);
      wrapper.dataset.paragraph = String(sentence.paragraph);
      wrapper.dataset.sentence = String(sentence.sentenceInParagraph);
      wrapper.dataset.globalSentence = String(sentence.globalSentence);
      if (selected?.globalSentence === sentence.globalSentence) wrapper.classList.add("locator-selected");
      appendHighlightedText(wrapper, text, sentence, evidence);
      block.appendChild(wrapper);
    });
    fragment.appendChild(block);
  });
  dom.articleBody.replaceChildren(fragment);
}

function appendHighlightedText(wrapper, text, sentence, evidence) {
  const boundaries = [...new Set([
    sentence.start, sentence.end,
    ...evidence.flatMap((item) => [Math.max(sentence.start, item.start), Math.min(sentence.end, item.end)])
      .filter((offset) => offset > sentence.start && offset < sentence.end),
  ])].sort((a, b) => a - b);
  for (let index = 0; index < boundaries.length - 1; index += 1) {
    const start = boundaries[index];
    const end = boundaries[index + 1];
    const covering = evidence.filter((item) => item.start <= start && item.end >= end);
    const node = document.createTextNode(text.slice(start, end));
    if (!covering.length) {
      wrapper.appendChild(node);
      continue;
    }
    const current = covering.find((item) => item.qIndex === currentQuestionIndex) || covering[0];
    const mark = document.createElement("mark");
    if (current.qIndex !== currentQuestionIndex) mark.className = "evidence-other";
    mark.title = covering.map((item) => `Q${item.number}`).join("、") + " 的证据";
    mark.appendChild(node);
    wrapper.appendChild(mark);
  }
}

function renderNav() {
  dom.questionNav.innerHTML = passage().questions.map((item, index) => {
    const saved = state.records[`${passage().id}:${item.id}`];
    const status = saved?.completed ? "complete" : hasWork(saved) ? "partial" : "";
    return `<button class="question-tab ${index === currentQuestionIndex ? "active" : ""} ${status}" data-question-index="${index}" type="button">Q${item.number}</button>`;
  }).join("");
}

function mergeUnderlineRanges(ranges) {
  const merged = [];
  for (const [start, end] of [...ranges].sort((a, b) => a[0] - b[0])) {
    const previous = merged.at(-1);
    if (previous && start <= previous[1]) {
      previous[1] = Math.max(previous[1], end);
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}

function validUnderlineRanges(text, ranges) {
  return Array.isArray(ranges) ? mergeUnderlineRanges(ranges.filter((range) => Array.isArray(range) && range.length === 2
    && range.every(Number.isInteger) && range[0] >= 0 && range[0] < range[1] && range[1] <= text.length)) : [];
}

function stemRanges(stem, saved) {
  // Older practice records saved manually chosen words as strings.
  const ranges = saved.stemUnderlines ?? (saved.locators || []).flatMap((word) => {
    const start = typeof word === "string" && word ? stem.indexOf(word) : -1;
    return start < 0 ? [] : [[start, start + word.length]];
  });
  return validUnderlineRanges(stem, ranges);
}

function renderUnderlines(element, text, ranges) {
  const fragment = document.createDocumentFragment();
  let cursor = 0;
  for (const [start, end] of ranges) {
    fragment.append(text.slice(cursor, start));
    const underline = document.createElement("u");
    underline.className = "manual-underline";
    underline.textContent = text.slice(start, end);
    fragment.append(underline);
    cursor = end;
  }
  fragment.append(text.slice(cursor));
  element.replaceChildren(fragment);
}

function renderQuestionStem(item, saved) {
  const ranges = stemRanges(item.stem, saved);
  renderUnderlines(dom.questionStem, item.stem, ranges);
  dom.clearStemButton.disabled = !ranges.length;
}

function selectedUnderlineRange(element) {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return null;
  const range = selection.getRangeAt(0);
  if (!element.contains(range.startContainer) || !element.contains(range.endContainer)) return null;
  const raw = range.toString();
  const text = raw.trim();
  if (!text) return null;

  const prefix = document.createRange();
  prefix.selectNodeContents(element);
  prefix.setEnd(range.startContainer, range.startOffset);
  const start = prefix.toString().length + raw.indexOf(text);
  return [start, start + text.length];
}

function captureStemSelection(event) {
  if (demonstration || event.button !== 0) return;
  const range = selectedUnderlineRange(dom.questionStem);
  if (!range) return;
  const stem = question().stem;
  clearBrowserSelection();
  updateCurrent({ stemUnderlines: mergeUnderlineRanges([...stemRanges(stem, record()), range]) });
  renderQuestionStem(question(), record());
}

function captureOptionSelection(event) {
  if (demonstration || event.button !== 0) return;
  const element = event.target.closest("[data-option-text]");
  if (!element) return;
  const range = selectedUnderlineRange(element);
  if (!range) return;
  const label = element.dataset.optionText;
  const option = question().options.find((item) => item.label === label);
  if (!option) return;
  const saved = record().optionUnderlines;
  const ranges = mergeUnderlineRanges([...validUnderlineRanges(option.text, saved?.[label]), range]);
  clearBrowserSelection();
  updateCurrent({ optionUnderlines: { ...saved, [label]: ranges } });
  renderUnderlines(element, option.text, ranges);
  dom.clearOptionMarksButton.disabled = false;
}

function renderOptions(item, saved) {
  dom.optionsList.innerHTML = item.options.map((option) => {
    const classes = [saved.selectedAnswer === option.label ? "selected" : ""];
    if (saved.revealed && option.label === item.answer.label) classes.push("correct");
    if (saved.revealed && saved.selectedAnswer === option.label && option.label !== item.answer.label) classes.push("wrong");
    return `<li class="${classes.join(" ")}">
      <button class="option-choice" data-answer-option="${escapeHtml(option.label)}" type="button" ${demonstration ? "disabled" : ""}
        aria-pressed="${saved.selectedAnswer === option.label}" aria-label="选择 ${escapeHtml(option.label)} 项">
        ${escapeHtml(option.label)}
      </button>
      <span class="option-text" data-option-text="${escapeHtml(option.label)}"></span>
    </li>`;
  }).join("");
  let hasMarks = false;
  dom.optionsList.querySelectorAll("[data-option-text]").forEach((element, index) => {
    const { label, text } = item.options[index];
    const ranges = validUnderlineRanges(text, saved.optionUnderlines?.[label]);
    renderUnderlines(element, text, ranges);
    if (ranges.length) hasMarks = true;
  });
  dom.clearOptionMarksButton.disabled = !hasMarks;
}

function renderQuestion() {
  const item = question();
  const saved = displayedRecord();
  dom.questionBadge.textContent = `Q${item.number}`;
  renderQuestionStem(item, saved);
  renderOptions(item, saved);
  dom.propositionInput.value = saved.proposition;
  dom.answerLocked.hidden = saved.revealed;
  dom.answerRevealed.hidden = !saved.revealed;
  dom.answerLetter.textContent = item.answer.label || "—";
  dom.answerText.textContent = item.answer.text || item.options.find((option) => option.label === item.answer.label)?.text || "暂无答案文本";
  dom.optionsDetails.hidden = Boolean(demonstration) && demonstrationStep < 3;
  dom.optionsDetails.open = demonstration ? demonstrationStep === 3 : dom.modeSelect.value !== "blind";
  renderLocatorSentence();
  renderEvidenceList();
  renderArticleHighlights();
  renderStatus();
}

function renderStatus() {
  const saved = record();
  dom.questionStatus.className = "status-pill";
  if (demonstration) {
    dom.questionStatus.textContent = "示范";
  } else if (saved.completed) {
    dom.questionStatus.textContent = "已完成";
    dom.questionStatus.classList.add("complete");
  } else if (hasWork(saved)) dom.questionStatus.textContent = "进行中";
  else dom.questionStatus.textContent = "未开始";
}
function hasWork(saved) {
  return Boolean(saved && ((saved.stemUnderlines?.length ?? saved.locators?.length)
    || Object.values(saved.optionUnderlines ?? {}).some((ranges) => ranges?.length)
    || saved.locatorSentence || saved.selectedAnswer || saved.proposition || saved.revealed || saved.evidence?.length));
}
function renderProgress() {
  const completed = passage().questions.filter((item) => state.records[`${passage().id}:${item.id}`]?.completed).length;
  dom.progressText.textContent = `${completed} / ${passage().questions.length}`;
  dom.progressBar.style.width = `${(completed / passage().questions.length) * 100}%`;
}

function chooseLocatorSentence(event) {
  if (demonstration) return;
  if (!window.getSelection()?.isCollapsed) return;
  const sentence = event.target.closest(".sentence");
  if (!sentence) return;
  const value = {
    globalSentence: Number(sentence.dataset.globalSentence),
    paragraph: Number(sentence.dataset.paragraph),
    sentence: Number(sentence.dataset.sentence),
  };
  updateCurrent({ locatorSentence: value });
  dom.articleBody.classList.remove("awaiting-sentence");
  renderLocatorSentence(); renderArticleHighlights();
  showToast(`粗定位：第 ${value.paragraph} 段第 ${value.sentence} 句`);
}
function renderLocatorSentence() {
  const value = record().locatorSentence;
  dom.locatorSentenceButton.textContent = value ? `第 ${value.paragraph} 段 · 第 ${value.sentence} 句（点击文章可改）` : "点击左侧原文中的句子";
  dom.locatorSentenceButton.classList.toggle("has-value", Boolean(value));
}

function captureArticleSelection(event) {
  if (demonstration) return;
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return;
  const range = selection.getRangeAt(0);
  if (!dom.articleBody.contains(range.commonAncestorContainer)) return;
  const start = endpointOffset(range.startContainer, range.startOffset);
  const end = endpointOffset(range.endContainer, range.endOffset);
  if (start === null || end === null || end <= start) return;
  const raw = passage().text.slice(start, end);
  const text = raw.trim();
  if (!text) return;
  const trim = raw.indexOf(text);
  pendingArticleSelection = { start: start + trim, end: start + trim + text.length, text };
  dom.selectionPreview.textContent = shorten(text);
  positionToolbar(dom.selectionToolbar, range.getBoundingClientRect(), 390);
  event.stopPropagation();
}

function endpointOffset(container, offset) {
  const element = container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement;
  const sentence = element?.closest?.(".sentence");
  if (!sentence) return null;
  const partial = document.createRange();
  partial.selectNodeContents(sentence);
  partial.setEnd(container, offset);
  return Number(sentence.dataset.start) + partial.toString().length;
}

function savePendingEvidence() {
  if (demonstration || !pendingArticleSelection) return;
  const saved = record();
  const duplicate = saved.evidence.some((item) => item.start === pendingArticleSelection.start && item.end === pendingArticleSelection.end);
  if (!duplicate) updateCurrent({ evidence: [...saved.evidence, { ...pendingArticleSelection, id: makeId() }] });
  clearBrowserSelection(); hideArticleToolbar();
  renderQuestion();
  showToast(duplicate ? "这段证据已经保存过了" : "已保存为本题证据");
}

function handleOptionClick(event) {
  if (demonstration) return;
  const answerButton = event.target.closest("[data-answer-option]");
  if (!answerButton) return;
  const label = answerButton.dataset.answerOption;
  clearBrowserSelection();
  updateCurrent({ selectedAnswer: label });
  renderQuestion();
  dom.optionsList.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
  showToast(`已选择 ${label}`);
}

function renderEvidenceList() {
  const evidence = record().evidence;
  if (!evidence.length) {
    dom.evidenceList.className = "evidence-list empty-state";
    dom.evidenceList.textContent = "在左侧划取答案依据，然后点击“保存为本题证据”。";
    return;
  }
  dom.evidenceList.className = "evidence-list";
  dom.evidenceList.innerHTML = evidence.map((item) =>
    `<div class="evidence-item"><span>“${escapeHtml(item.text)}”</span><button type="button" data-remove-evidence="${escapeHtml(item.id)}" aria-label="删除证据">×</button></div>`
  ).join("");
}
function removeEvidence(event) {
  const button = event.target.closest("[data-remove-evidence]");
  if (demonstration || !button) return;
  updateCurrent({ evidence: record().evidence.filter((item) => item.id !== button.dataset.removeEvidence) });
  renderQuestion();
}
function clearEvidence() {
  if (demonstration) return;
  if (!record().evidence.length) return showToast("本题还没有划线证据");
  updateCurrent({ evidence: [] });
  renderQuestion();
  showToast("已清除本题全部划线");
}

function revealAnswer() {
  if (!record().selectedAnswer) return showToast("请先用鼠标点击一个选项");
  updateCurrent({ revealed: true });
  renderQuestion();
  showToast(record().selectedAnswer === question().answer.label ? "选择正确" : "请回到原文核对选项");
}
function adjacentPassage(step) {
  const passageIndex = currentPassageIndex + step;
  return corpus.passages[passageIndex] ? { passageIndex, questionIndex: 0 } : null;
}

function nextQuestion() {
  const questionIndex = currentQuestionIndex + 1;
  return questionIndex < passage().questions.length
    ? { passageIndex: currentPassageIndex, questionIndex }
    : adjacentPassage(1);
}

function goToQuestion(target) {
  if (!target) return;
  const wasDemonstration = Boolean(demonstration);
  const changedPassage = target.passageIndex !== currentPassageIndex;
  if (changedPassage) {
    demonstration = null;
    clearDemonstrationLink();
  }
  demonstrationStep = 0;
  currentPassageIndex = target.passageIndex;
  currentQuestionIndex = target.questionIndex;
  clearBrowserSelection();
  hideArticleToolbar();
  dom.articleBody.classList.remove("awaiting-sentence");
  renderAll();
  if (changedPassage) {
    dom.articleBody.scrollTop = 0;
    refreshDemonstrationAvailability();
  }
  if (!wasDemonstration) saveState();
}

function renderPagination() {
  const previous = adjacentPassage(-1);
  const next = adjacentPassage(1);
  for (const [button, target] of [[dom.previousPassageButton, previous], [dom.nextPassageButton, next]]) {
    button.disabled = !target;
    if (target) {
      const item = corpus.passages[target.passageIndex];
      button.title = `${item.year} 年 ${item.month} 月第 ${item.set} 套 · Passage ${item.passage}`;
    } else {
      button.removeAttribute("title");
    }
  }
  dom.completeButton.textContent = nextQuestion() ? "完成并进入下一题" : "完成本题";
}

function completeAndNext() {
  if (demonstration) return;
  const saved = record();
  const missing = [];
  if (!saved.locatorSentence) missing.push("粗定位句");
  if (!saved.evidence.length) missing.push("文章证据");
  if (!saved.selectedAnswer) missing.push("最终选项");
  state.records[recordKey()] = { ...saved, completed: true };
  showToast(missing.length ? `已完成；可补：${missing.join("、")}` : "本题训练已完成");
  const next = nextQuestion();
  if (next) goToQuestion(next);
  else {
    saveState();
    renderProgress();
    renderNav();
    renderStatus();
  }
}

function applyMode() {
  document.body.classList.toggle("blind-mode", !demonstration && dom.modeSelect.value === "blind");
  document.body.classList.toggle("review-mode", !demonstration && dom.modeSelect.value === "review");
}
function positionToolbar(toolbar, rect, desiredWidth) {
  const width = Math.min(desiredWidth, window.innerWidth - 20);
  toolbar.style.width = `${width}px`;
  toolbar.style.left = `${Math.max(10, Math.min(rect.left, window.innerWidth - width - 10))}px`;
  toolbar.style.top = `${Math.max(10, Math.min(rect.bottom + 9, window.innerHeight - 70))}px`;
  toolbar.hidden = false;
}
function hideArticleToolbar() { pendingArticleSelection = null; dom.selectionToolbar.hidden = true; }
function clearBrowserSelection() { window.getSelection()?.removeAllRanges(); }
function shorten(value) { return value.length > 54 ? `${value.slice(0, 54)}…` : value; }
function makeId() { return crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`; }

function exportProgress() {
  const lastQuestionKey = demonstration ? state.lastQuestionKey : recordKey();
  const payload = { ...state, lastQuestionKey, exportedAt: new Date().toISOString(), corpus: corpus.meta };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `cet4-定位训练-${new Date().toISOString().slice(0, 10)}.json`;
  link.click(); URL.revokeObjectURL(link.href);
  showToast("训练记录已导出");
}
async function importProgress(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (demonstration) return;
    if (imported.version !== 2 || !imported.records) throw new Error("请导入新版训练记录");
    state = { version: 2, records: imported.records, lastQuestionKey: imported.lastQuestionKey };
    goToQuestion(initialQuestion());
    showToast("训练记录已导入");
  } catch (error) { showToast(`导入失败：${error.message}`); }
  finally { event.target.value = ""; }
}
function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2600);
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  })[character]);
}
