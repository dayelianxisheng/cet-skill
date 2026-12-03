"use strict";

const benefit = (source, answer = source) => ({ source, answer });

const writingClozeDrills = [
  {
    id: "2024-12-2", template: "suggestion-essay",
    topic: "traditional Chinese culture education",
    area: "university education",
    activity: "traditional Chinese culture, such as calligraphy workshops",
    resources: "campus museums and digital archives",
    groups: [
      [benefit("enrich our spiritual life", "enrich their spiritual lives"),
        benefit("expand personal horizons and perspectives", "expand their horizons and perspectives"),
        benefit("learn from diverse perspectives")],
      [benefit("acquire abundant academic resources"),
        benefit("maximize learning potential", "maximize their learning potential"),
        benefit("identify personal interests and passions", "identify their personal interests and passions")],
    ],
  },
  {
    id: "2024-12-3", template: "suggestion-essay",
    topic: "green campus development", area: "campus life",
    activity: "environmental protection, such as recycling drives",
    resources: "recycling facilities and campus bike stands",
    groups: [
      [benefit("improve social responsibility", "improve their sense of social responsibility"),
        benefit("build good cooperative relationships"),
        benefit("reduce carbon emissions")],
      [benefit("save energy"), benefit("make their lives more convenient"),
        benefit("achieve sustainable development", "support sustainable development")],
    ],
  },
  {
    id: "2025-12-3", template: "suggestion-essay",
    topic: "the effective use of campus resources", area: "academic development",
    activity: "academic resources, including library orientation",
    resources: "library databases and academic support centers",
    groups: [
      [benefit("acquire abundant academic resources"),
        benefit("identify personal strengths and interests", "identify their personal strengths and interests"),
        benefit("improve study or work efficiency", "improve their study efficiency")],
      [benefit("maximize learning potential", "maximize their learning potential"),
        benefit("improve academic competitiveness", "improve their academic competitiveness"),
        benefit("save time")],
    ],
  },
  {
    id: "2026-06-2", template: "suggestion-essay",
    topic: "campus service improvement", area: "students' daily lives",
    activity: "campus services, such as student feedback forums",
    resources: "campus shuttle services and online booking systems",
    groups: [
      [benefit("improve communication skills", "improve their communication skills"),
        benefit("solve complex problems effectively"),
        benefit("build good cooperative relationships")],
      [benefit("save time"), benefit("make their lives more convenient"), benefit("reduce stress and anxiety")],
    ],
  },
  {
    id: "2022-12-1", template: "importance-essay",
    topic: "regular physical exercise", action: "exercise regularly",
    groups: [[benefit("maintain physical and mental health", "better physical and mental health"),
      benefit("improve concentration", "better concentration"),
      benefit("reduce stress and anxiety", "lower levels of stress and anxiety")]],
  },
  {
    id: "2022-12-2", template: "importance-essay",
    topic: "a healthy lifestyle", action: "eat well and get enough sleep",
    groups: [[benefit("improve immunity", "stronger immunity"),
      benefit("improve study or work efficiency", "greater study efficiency"),
      benefit("reduce stress and anxiety", "lower levels of stress and anxiety")]],
  },
  {
    id: "2022-12-3", template: "importance-essay",
    topic: "the development of social skills", action: "communicate and work well with others",
    groups: [[benefit("improve communication skills", "better communication skills"),
      benefit("build good interpersonal relationships", "stronger interpersonal relationships"),
      benefit("build genuine self-confidence", "greater self-confidence")]],
  },
  {
    id: "2025-06-1", template: "importance-essay",
    topic: "cross-cultural communication", action: "communicate with people from different cultures",
    groups: [[benefit("improve communication skills", "better communication skills"),
      benefit("expand personal horizons and perspectives", "broader horizons"),
      benefit("maintain adaptability to diverse cultural environments", "greater adaptability to diverse cultural environments")]],
  },
];

const guidedBenefitSources = {
  A: "acquire practical experience",
  B: "build good interpersonal relationships",
  C: "improve concentration",
  D: "improve study or work efficiency",
  E: "enrich our spiritual life",
  F: "build genuine self-confidence",
  G: "improve public health awareness",
  H: "expand personal horizons and perspectives",
  I: "improve communication skills",
  J: "acquire teaching experience",
  K: "save money",
  L: "learn from diverse perspectives",
  M: "maintain physical and mental health",
  O: "acquire more academic opportunities",
  P: "identify personal interests and passions",
  Q: "improve academic competitiveness",
  Q2: "acquire abundant academic resources",
  R: "reduce stress and anxiety",
  S: "save time",
  T: "improve critical and logical thinking",
  U: "make their lives more convenient",
  V: "reduce carbon emissions",
  W: "learn workplace skills",
};

const guidedLayouts = {
  opinion: ["观点与理由", "[OPENING]. In my view, [POSITION].", "One reason is that [DETAIL ONE].", "This can help", "In conclusion, [CONCLUSION]."],
  opening: ["给定开头作文", "[OPENING]. In my view, [POSITION].", "One practical approach is that [DETAIL ONE].", "This can help", "In conclusion, [CONCLUSION]."],
  change: ["现象与变化", "[OPENING]. One important change is that [POSITION].", "For example, [DETAIL ONE].", "This can help", "Overall, [CONCLUSION]."],
  picture: ["看图作文", "The cartoon shows [OPENING]. It raises a question about [POSITION].", "One point worth considering is that [DETAIL ONE].", "A practical response can help", "In conclusion, [CONCLUSION]."],
  letter: ["书信", "Dear [RECIPIENT],\nI am writing to [POSITION]. [OPENING].", "To give you some background, [DETAIL ONE].", "This can help", "[CONCLUSION].\n\nYours sincerely,\nLi Ming"],
  thanks: ["感谢信", "Dear [RECIPIENT],\nI am writing to [POSITION]. [OPENING].", "In particular, [DETAIL ONE].", "Your support has helped", "[CONCLUSION].\n\nYours sincerely,\nLi Ming"],
  proposal: ["提案与建议", "I would like to propose [POSITION]. [OPENING].", "First, [DETAIL ONE].", "This would help", "If adopted, [CONCLUSION]."],
  report: ["报道与活动纪实", "[OPENING]. The main purpose was to [POSITION].", "During the event, [DETAIL ONE].", "The experience can help", "Overall, [CONCLUSION]."],
  ad: ["校园广告", "[OPENING]. It would suit [POSITION].", "As for its features, [DETAIL ONE].", "This item can help", "[CONCLUSION]."],
};

const allWritingPrompts = () => [...writingPrompts, ...historicalWritingPrompts];

function makeGuidedDrill(row) {
  const [id, , type, opening, position, first, second, conclusion, audience, benefitCodes] = row;
  const prompt = allWritingPrompts().find(item => item.date + "-" + item.set === id);
  const [title, openingPattern, bodyLead, helper, closing] = guidedLayouts[type];
  const starter = type === "opening" ? /You can start your essay with the sentence "([^"]+)"/.exec(prompt.prompt)?.[1] : "";
  const recipient = type === "thanks" ? {
    "2016-06-1": "Alex", "2016-06-2": "Professor Li", "2016-06-3": "Mom and Dad",
  }[id] : id === "2022-09-1" ? "Selection Committee" : "Alex";
  const makeParagraph = (label, text) => ({ label, sentences: [{ text }] });
  const supportingLine = helper + " [AUDIENCE] " + (type === "thanks" ? "to " : "") +
    "[BENEFIT A], [BENEFIT B], and [BENEFIT C].";
  const template = {
    id: type, title,
    paragraphs: [
      makeParagraph("第一段 · 开头与任务", (starter ? starter + " " : "") + openingPattern),
      makeParagraph("第二段 · 具体内容与好处", bodyLead + " " + supportingLine + " In addition, [DETAIL TWO]."),
      makeParagraph("第三段 · 收尾", closing),
    ],
  };
  const groups = [benefitCodes.split(",").map(code => {
    const source = guidedBenefitSources[code];
    if (code === "U" && audience === "staff and students") return benefit(source, "make daily life more convenient");
    return benefit(source);
  })];
  return { id, template, groups, custom: {
    OPENING: [opening, type === "picture" ? "图中实际内容" : "背景或开场"],
    POSITION: [position, { proposal:"具体提案", thanks:"感谢原因", letter:"写信目的", report:"活动目的", ad:"适用买家" }[type] ?? "写明立场或变化"],
    "DETAIL ONE": [first, "首个具体要点"],
    "DETAIL TWO": [second, "补充题目要求或举例"],
    CONCLUSION: [type === "ad" || type === "letter" || type === "thanks"
      ? conclusion[0].toUpperCase() + conclusion.slice(1) : conclusion, "总结或提出下一步"],
    AUDIENCE: [audience, "从中受益的人"],
    RECIPIENT: [recipient, "收信人"],
  } };
}

function makeCloze(drill) {
  const prompt = allWritingPrompts().find(item => item.date + "-" + item.set === drill.id);
  const template = typeof drill.template === "string"
    ? templates.find(item => item.id === drill.template) : drill.template;
  if (!prompt || !template) throw Error("Missing outline: " + drill.id);
  const fields = [];
  const usedBenefits = new Map();
  let topicIndex = 0;
  let groupIndex = -1;
  const paragraphs = template.paragraphs.map(paragraph => ({
    label: paragraph.label,
    sentences: paragraph.sentences.map(sentence => {
      if (sentence.text.includes("[BENEFIT A]")) groupIndex++;
      const pieces = sentence.text.split(/\[([^\]]+)\]/g);
      return pieces.map((value, index) => {
        if (index % 2 === 0) return value;
        const tag = /^BENEFIT ([ABC])$/.exec(value)?.[1];
        let answer;
        let hint;
        if (tag) {
          const related = drill.groups[groupIndex][tag.charCodeAt(0) - 65];
          const source = phrases.find(item => item.text === related.source);
          if (!source) throw Error("Missing SMILEBAR phrase: " + related.source);
          answer = related.answer;
          hint = "好处 " + tag + " · " + (template.id === "importance-essay" ? "名词词组" : "动词原形");
          if (!usedBenefits.has(groupIndex)) usedBenefits.set(groupIndex, []);
          usedBenefits.get(groupIndex).push({ tag, source, answer });
        } else if (value === "TOPIC") {
          answer = topicIndex === 1 && drill.activity ? drill.activity : drill.topic;
          hint = topicIndex === 1 && drill.activity ? "主题或具体活动" : "主题";
          topicIndex++;
        } else if (value === "GENERAL AREA") {
          answer = drill.area;
          hint = "相关领域";
        } else if (value === "RELATED COURSES, RESOURCES, OR FACILITIES") {
          answer = drill.resources;
          hint = "课程、资源或设施";
        } else if (value === "TOPIC-SPECIFIC ACTION") {
          answer = drill.action;
          hint = "学生采取的行动";
        } else if (drill.custom?.[value]) {
          [answer, hint] = drill.custom[value];
        }
        if (!answer) throw Error(drill.id + " · " + value);
        const field = { id: String(fields.length), hint, answer, benefit: Boolean(tag) };
        fields.push(field);
        return field;
      });
    }),
  }));
  return { id: drill.id, prompt, template, paragraphs, fields, benefits: [...usedBenefits.values()] };
}

function essayText(paper, getValue) {
  return paper.paragraphs.map(paragraph => paragraph.sentences.map(pieces =>
    pieces.map(piece => typeof piece === "string" ? piece : getValue(piece)).join("")
  ).join(" ")).join("\n\n");
}

function wordCount(text) {
  return (text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
}

if (typeof document !== "undefined") startPage();

function startPage() {
  const papers = [...writingClozeDrills, ...extraWritingClozeRows.map(makeGuidedDrill)].map(makeCloze);
  const get = id => document.getElementById(id);
  const key = "cet4-writing-cloze:v1";
  const popupState = load();
  let current = papers.find(paper => paper.id === popupState.selected) ?? papers[0];
  const params = new URLSearchParams(location.search);
  current = papers.find(paper => paper.id === params.get("paper")) ?? current;
  const draftRoot = get("draft-root");
  const select = get("paper-select");

  function load() {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(popupState)); } catch {}
  }
  function answers() {
    popupState.papers ??= {};
    return popupState.papers[current.id] ??= { values: {}, revealed: false };
  }
  function sourceLabel(paper) {
    const [year, month] = paper.prompt.date.split("-");
    return year + " 年 " + Number(month) + " 月 · 第 " + paper.prompt.set + " 套";
  }
  function element(tag, className, content) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content !== undefined) item.textContent = content;
    return item;
  }
  function renderAnswerFields() {
    const saved = answers();
    draftRoot.replaceChildren(...current.paragraphs.map(paragraph => {
      const section = element("section", "draft-paragraph");
      const heading = element("h3", "paragraph-label", paragraph.label);
      const body = element("p", "fill-paragraph");
      body.lang = "en";
      paragraph.sentences.forEach((pieces, index) => {
        if (index) body.append(" ");
        pieces.forEach(piece => {
          if (typeof piece === "string") { body.append(piece); return; }
          const field = element("input", piece.benefit ? "blank is-benefit" : "blank");
          field.type = "text";
          field.id = "blank-" + piece.id;
          field.value = saved.values[piece.id] ?? "";
          field.autocomplete = "off";
          field.spellcheck = false;
          field.placeholder = piece.hint;
          field.setAttribute("aria-label", "第 " + (Number(piece.id) + 1) + " 空 · " + piece.hint);
          field.dataset.slot = piece.id;
          sizeBlank(field);
          body.append(field);
        });
      });
      section.append(heading, body);
      return section;
    }));
  }
  function sizeBlank(input) {
    input.style.width = Math.min(38, Math.max(15, input.value.length + 2)) + "ch";
  }
  function renderReference() {
    const saved = answers();
    get("check").textContent = saved.revealed ? "隐藏参考填法" : "核对参考填法";
    get("check").setAttribute("aria-expanded", String(saved.revealed));
    get("answer-panel").hidden = !saved.revealed;
    if (!saved.revealed) return;
    const text = get("reference-essay");
    text.replaceChildren(...current.paragraphs.map(paragraph => {
      const line = element("p");
      line.lang = "en";
      paragraph.sentences.forEach((pieces, index) => {
        if (index) line.append(" ");
        pieces.forEach(piece => {
          line.append(typeof piece === "string" ? piece : element("mark", "", piece.answer));
        });
      });
      return line;
    }));
    get("reference-words").textContent = wordCount(essayText(current, field => field.answer)) + " 词";
    get("benefit-groups").replaceChildren(...current.benefits.map((group, index) => {
      const wrapper = element("section", "benefit-group");
      const subheading = current.benefits.length > 1
        ? (index === 0 ? "活动带来的好处" : "课程、资源或设施带来的好处")
        : "主题带来的好处";
      wrapper.append(element("h4", "", subheading));
      for (const item of group) {
        const row = element("div", "benefit-row");
        const badge = element("strong", "benefit-letter", item.tag);
        const words = element("div");
        const answer = element("strong", "benefit-answer", item.answer);
        answer.lang = "en";
        words.append(answer, element("span", "benefit-source", "SMILEBAR " + item.source.letter + " · " + item.source.text),
          element("span", "benefit-source", item.source.translation));
        row.append(badge, words);
        wrapper.append(row);
      }
      return wrapper;
    }));
  }
  function renderProgress() {
    const saved = answers();
    const filled = current.fields.filter(field => saved.values[field.id]?.trim()).length;
    const userEssay = essayText(current, field => saved.values[field.id]?.trim() || "");
    const count = wordCount(userEssay);
    get("blank-progress").textContent = "已填 " + filled + " / " + current.fields.length + " 空";
    const completed = papers.filter(paper => {
      const record = popupState.papers?.[paper.id];
      return record?.completed || record?.revealed;
    }).length;
    get("bank-progress").textContent = "已核对 " + completed + " / " + papers.length + " 题";
    get("next-paper").hidden = !(saved.completed || saved.revealed) || papers.at(-1) === current;
    get("word-progress").textContent = "约 " + count + " 词 · 含模板";
    get("preview").textContent = essayText(current, field => saved.values[field.id]?.trim() || "______");
    get("status").textContent = "";
    get("word-range").textContent = count < 120 ? "原题要求 120–180 词" : count > 180 ? "已超过原题的 180 词上限" : "在原题 120–180 词范围内";
  }
  function render() {
    select.value = current.id;
    get("source").textContent = sourceLabel(current);
    get("topic").textContent = current.prompt.title;
    get("prompt-text").textContent = current.prompt.prompt;
    const picture = get("prompt-image");
    picture.hidden = !current.prompt.image;
    if (current.prompt.image) picture.src = current.prompt.image;
    else picture.removeAttribute("src");
    get("template-name").textContent = current.template.title;
    renderAnswerFields();
    renderProgress();
    renderReference();
  }
  const years = [...new Set(papers.map(paper => paper.prompt.date.slice(0, 4)))].sort().reverse();
  for (const year of years) {
    const group = element("optgroup");
    group.label = year + " 年";
    for (const paper of papers.filter(p => p.prompt.date.startsWith(year))) {
      group.append(new Option(sourceLabel(paper) + " · " + paper.prompt.title, paper.id));
    }
    select.append(group);
  }
  function switchPaper(id) {
    current = papers.find(paper => paper.id === id);
    popupState.selected = current.id;
    save();
    render();
  }
  select.addEventListener("change", () => switchPaper(select.value));
  get("next-paper").addEventListener("click", () => {
    const next = papers[papers.indexOf(current) + 1];
    if (!next) return;
    switchPaper(next.id);
    select.focus();
  });
  draftRoot.addEventListener("input", event => {
    const field = event.target;
    if (!field.matches("input[data-slot]")) return;
    answers().values[field.dataset.slot] = field.value;
    sizeBlank(field);
    save();
    renderProgress();
  });
  get("check").addEventListener("click", () => {
    const saved = answers();
    if (saved.revealed) {
      saved.completed = true;
      saved.revealed = false;
      save();
      renderReference();
      return;
    }
    const missing = current.fields.find(field => !saved.values[field.id]?.trim());
    if (missing) {
      get("status").textContent = "还有横线没填。先把这一空写完。";
      get("blank-" + missing.id).focus();
      return;
    }
    saved.completed = true;
    saved.revealed = true;
    save();
    renderProgress();
    renderReference();
    get("answer-heading").focus();
  });
  get("clear").addEventListener("click", () => {
    if (!Object.values(answers().values).some(value => value.trim())) return;
    if (!window.confirm("清空本题填过的内容？")) return;
    popupState.papers[current.id] = { values: {}, revealed: false };
    save();
    render();
    draftRoot.querySelector("input")?.focus();
  });
  render();
}
