const templates = [
  {
    id: "suggestion-essay",
    title: "建议类议论文",
    type: "SUGGESTION ESSAY",
    use: "适用于“如何改进、如何丰富、如何充分利用”等校园与社会建议题。",
    paragraphs: [
      { label: "第一段 · 引入问题", sentences: [
        { text: "Currently, [TOPIC] plays a significant role in [GENERAL AREA].", translation: "目前，[主题]在[相关领域]发挥着重要作用。" },
        { text: "However, there is still considerable room for improvement in this respect.", translation: "然而，这方面仍有很大的改进空间。" },
        { text: "To better address this issue, several practical and effective measures should be adopted.", translation: "为了更好地解决这一问题，应采取几项切实有效的措施。" }
      ]},
      { label: "第二段 · 三项建议", sentences: [
        { text: "Firstly, it is advisable to hold various activities and events related to [TOPIC].", translation: "首先，建议举办各种与[主题]相关的活动。" },
        { text: "By doing so, students can [BENEFIT A], [BENEFIT B], and [BENEFIT C].", translation: "这样一来，学生就能[获得好处 A]、[获得好处 B]和[获得好处 C]。" },
        { text: "Secondly, [RELATED COURSES, RESOURCES, OR FACILITIES] should be further improved and fully utilized.", translation: "其次，应进一步完善并充分利用[相关课程、资源或设施]。" },
        { text: "This can help students [BENEFIT A], [BENEFIT B], and [BENEFIT C].", translation: "这有助于学生[获得好处 A]、[获得好处 B]和[获得好处 C]。" },
        { text: "Finally, students are supposed to actively participate in relevant programs and social practices.", translation: "最后，学生应积极参与相关项目和社会实践。" }
      ]},
      { label: "第三段 · 总结", sentences: [
        { text: "In conclusion, only through the joint efforts of universities and students can [TOPIC] be better promoted and developed.", translation: "总之，只有高校和学生共同努力，才能更好地推广和发展[主题]。" },
        { text: "If these measures are effectively implemented, students will certainly benefit from them in the long run.", translation: "如果这些措施得到有效落实，从长远来看，学生一定会从中受益。" }
      ]}
    ]
  },
  {
    id: "importance-essay",
    title: "重要性类议论文",
    type: "IMPORTANCE ESSAY",
    use: "适用于讨论某种能力、习惯、课程或活动的重要性。",
    paragraphs: [
      { label: "第一段 · 引入主题", sentences: [
        { text: "Currently, [TOPIC] plays a crucial role in our daily life, academic study, and future career.", translation: "目前，[主题]对我们的日常生活、学业和未来职业发展都至关重要。" },
        { text: "However, some students overlook its importance.", translation: "然而，有些学生忽视了它的重要性。" },
        { text: "To fully understand its value, it is essential to analyze its benefits from multiple perspectives.", translation: "要充分理解它的价值，就有必要从多个角度分析它的益处。" }
      ]},
      { label: "第二段 · 说明好处", sentences: [
        { text: "To begin with, [TOPIC] enables students to obtain a variety of benefits, such as [BENEFIT A], [BENEFIT B], and [BENEFIT C].", translation: "首先，[主题]能给学生带来多种益处，例如[好处 A]、[好处 B]和[好处 C]。" },
        { text: "Moreover, recent research findings indicate that students who [TOPIC-SPECIFIC ACTION] consistently achieve better outcomes in various aspects of personal and academic development.", translation: "此外，近期研究表明，[采取与主题相关的行动]的学生在个人成长和学业发展的多个方面往往持续取得更好的成果。" },
        { text: "Most importantly, in today's competitive society, [TOPIC] has become indispensable for students to adapt to future challenges, realize their full potential, and achieve sustainable success.", translation: "最重要的是，在当今竞争激烈的社会中，[主题]已成为学生应对未来挑战、充分发挥潜能并取得长久成功所不可缺少的条件。" }
      ]},
      { label: "第三段 · 态度与结论", sentences: [
        { text: "What is the right attitude we should take toward [TOPIC]?", translation: "我们应该以怎样的态度对待[主题]呢？" },
        { text: "The public should be taught how vital [TOPIC] is for students' comprehensive development.", translation: "应让公众认识到[主题]对学生全面发展的重要性。" },
        { text: "Only in this way can we enjoy a bright future and realize our potential.", translation: "只有这样，我们才能拥有光明的未来，并发挥自己的潜能。" }
      ]}
    ]
  },
  {
    id: "activity-essay",
    title: "活动＋重要性议论文",
    type: "ACTIVITY ESSAY",
    use: "适用于讲座、比赛、志愿活动等“介绍活动并说明意义”的题目。",
    paragraphs: [
      { label: "第一段 · 活动安排", sentences: [
        { text: "[ACTIVITY] is to be held by our university at [PLACE] at [TIME] on [DATE].", translation: "我校将于[日期][时间]在[地点]举办[活动]。" },
        { text: "It aims to [PURPOSE].", translation: "这项活动旨在[实现某个目的]。" },
        { text: "It includes several sessions, such as [SESSION A], [SESSION B], and [SESSION C].", translation: "活动包含多个环节，例如[环节 A]、[环节 B]和[环节 C]。" }
      ]},
      { label: "第二段 · 活动意义", sentences: [
        { text: "To begin with, [ACTIVITY] enables students to obtain a variety of benefits, such as [BENEFIT A], [BENEFIT B], and [BENEFIT C].", translation: "首先，[活动]能给学生带来多种益处，例如[好处 A]、[好处 B]和[好处 C]。" },
        { text: "Moreover, students who actively participate in it can achieve better outcomes in personal and academic development.", translation: "此外，积极参与这项活动的学生能在个人成长和学业发展上取得更好的成果。" },
        { text: "Most importantly, such activities help students adapt to future challenges and realize their full potential.", translation: "最重要的是，这类活动能帮助学生应对未来的挑战，并充分发挥潜能。" }
      ]},
      { label: "第三段 · 结论", sentences: [
        { text: "I firmly believe that everyone should actively participate in [ACTIVITY] to embrace a brighter and more promising future.", translation: "我坚信，每个人都应该积极参加[活动]，迎接更光明、更有希望的未来。" }
      ]}
    ]
  },
  {
    id: "importance-letter",
    title: "重要性类书信",
    type: "IMPORTANCE LETTER",
    use: "适用于申请、邀请、推荐或感谢，并需要解释理由的书信。",
    paragraphs: [
      { label: "第一段 · 写信目的", sentences: [
        { text: "Dear [TITLE OR NAME],", translation: "尊敬的[称谓或姓名]：" },
        { text: "I am writing to [PURPOSE].", translation: "我写这封信是为了[说明写信目的]。" }
      ]},
      { label: "第二段 · 说明理由", sentences: [
        { text: "There are several reasons why I [ACTION].", translation: "我之所以[采取某项行动]，有以下几个原因。" },
        { text: "To begin with, [TOPIC] enables students to obtain a variety of benefits, such as [BENEFIT A], [BENEFIT B], and [BENEFIT C].", translation: "首先，[主题]能给学生带来多种益处，例如[好处 A]、[好处 B]和[好处 C]。" },
        { text: "Moreover, recent research findings indicate that students who [ACTION] consistently achieve better outcomes in various aspects of personal and academic development.", translation: "此外，近期研究表明，[采取该行动]的学生在个人成长和学业发展的多个方面往往持续取得更好的成果。" },
        { text: "In today's rapidly evolving society, [TOPIC] has become indispensable for students to adapt to future challenges, realize their full potential, and achieve sustainable success.", translation: "在当今快速变化的社会中，[主题]已成为学生应对未来挑战、充分发挥潜能并取得长久成功所不可缺少的条件。" },
        { text: "Most importantly, [OTHER REQUIREMENT FROM THE PROMPT].", translation: "最重要的是，[补充题目要求的其他内容]。" }
      ]},
      { label: "第三段 · 结尾落款", sentences: [
        { text: "I sincerely hope that you can accept my [INVITATION, APPLICATION, RECOMMENDATION, REQUEST, OR SUGGESTIONS].", translation: "我真诚地希望您能接受我的[邀请、申请、推荐、请求或建议]。" },
        { text: "Yours sincerely,", translation: "谨上（正式书信结束语）。" },
        { text: "[YOUR NAME]", translation: "[你的姓名]" }
      ]}
    ]
  },
  {
    id: "suggestion-letter",
    title: "建议类书信",
    type: "SUGGESTION LETTER",
    use: "适用于图书馆、课外活动、医务室等校园服务改进建议。",
    paragraphs: [
      { label: "第一段 · 写信目的", sentences: [
        { text: "Dear Sir or Madam,", translation: "尊敬的先生或女士：" },
        { text: "I am writing to make some useful suggestions about [TOPIC].", translation: "我写信是想就[主题]提出一些有帮助的建议。" },
        { text: "Currently, [TOPIC] plays a significant role in students' academic and personal development.", translation: "目前，[主题]对学生的学业发展和个人成长发挥着重要作用。" },
        { text: "However, there is still considerable room for improvement in this respect.", translation: "然而，这方面仍有很大的改进空间。" },
        { text: "To better address this issue, several practical and effective measures should be adopted.", translation: "为了更好地解决这一问题，应采取几项切实有效的措施。" }
      ]},
      { label: "第二段 · 提出建议", sentences: [
        { text: "Firstly, it is advisable to hold various activities and events related to [TOPIC].", translation: "首先，建议举办各种与[主题]相关的活动。" },
        { text: "By doing so, students can [BENEFIT A], [BENEFIT B], and [BENEFIT C].", translation: "这样一来，学生就能[获得好处 A]、[获得好处 B]和[获得好处 C]。" },
        { text: "Secondly, [RELATED RESOURCES OR FACILITIES] should be further improved and fully utilized.", translation: "其次，应进一步完善并充分利用[相关资源或设施]。" },
        { text: "This can help students [BENEFIT A], [BENEFIT B], and [BENEFIT C].", translation: "这有助于学生[获得好处 A]、[获得好处 B]和[获得好处 C]。" },
        { text: "Finally, [SUBJECT] are supposed to [ACTION].", translation: "最后，[行动主体]应该[采取某项行动]。" }
      ]},
      { label: "第三段 · 结尾落款", sentences: [
        { text: "I sincerely hope that you can accept my suggestions.", translation: "我真诚地希望您能采纳我的建议。" },
        { text: "Yours sincerely,", translation: "谨上（正式书信结束语）。" },
        { text: "[YOUR NAME]", translation: "[你的姓名]" }
      ]}
    ]
  }
];

const phraseSlots = [
  ["S", [
    ["save time, money, labor and energy", "节省时间、金钱、人力和能源"],
    ["save time", "节省时间"],
    ["save money", "省钱"],
    ["save labor", "节省人力"],
    ["save energy", "节约能源"]
  ]],
  ["S", [["stay competitive in the job market", "在就业市场保持竞争力"]]],
  ["S", [
    ["solve complex problems effectively and creatively", "高效且有创意地解决复杂问题"],
    ["solve complex problems effectively", "有效解决复杂问题"],
    ["solve complex problems creatively", "创造性地解决复杂问题"]
  ]],
  ["M", [
    ["maintain physical and mental health", "保持身心健康"],
    ["maintain adaptability to changes", "保持适应变化的能力"],
    ["maintain adaptability to diverse cultural environments", "保持适应不同文化环境的能力"]
  ]],
  ["M", [
    ["maximize learning potential", "最大限度地发挥学习潜能"],
    ["maximize personal potential", "最大限度地发挥个人潜能"],
    ["maximize team efficiency", "最大限度地提高团队效率"]
  ]],
  ["M", [
    ["make life more convenient", "让生活更便利"],
    ["make their lives more convenient", "让他们的生活更便利"]
  ]],
  ["I", [
    ["improve academic competitiveness", "提升学业竞争力"],
    ["improve competitiveness in the job market", "提升就业竞争力"],
    ["improve study or work efficiency", "提高学习或工作效率"],
    ["improve concentration", "提高专注力"],
    ["improve immunity", "增强免疫力"],
    ["improve public health awareness", "提高公共卫生意识"],
    ["improve communication skills", "提高沟通能力"],
    ["improve problem-solving abilities in real situations", "提高在实际情境中解决问题的能力"],
    ["improve language expression ability", "提高语言表达能力"],
    ["improve critical and logical thinking", "提升批判性思维和逻辑思维能力"],
    ["improve social responsibility", "增强社会责任感"],
    ["improve people's living standards", "提高人们的生活水平"],
    ["improve quality of life", "改善生活质量"]
  ]],
  ["I", [
    ["identify personal interests and passions", "明确个人兴趣和热爱所在"],
    ["identify personal strengths and interests", "发现个人优势和兴趣"]
  ]],
  ["L", [["learn workplace skills", "学习职场技能"]]],
  ["L", [["learn from diverse perspectives", "从不同观点中学习"]]],
  ["L", [["leave a good impression on others", "给他人留下好印象"]]],
  ["E", [
    ["enrich our spiritual life", "丰富我们的精神生活"],
    ["enrich cultural diversity", "丰富文化的多样性"]
  ]],
  ["E", [["expand personal horizons and perspectives", "开阔个人眼界，拓宽看问题的角度"]]],
  ["B", [
    ["build good interpersonal relationships", "建立良好的人际关系"],
    ["build good cooperative relationships", "建立良好的合作关系"],
    ["build genuine self-confidence", "建立真正的自信"]
  ]],
  ["B", [
    ["build professional networks", "拓展职业人脉"],
    ["bring together individual strengths", "汇聚个人所长"]
  ]],
  ["A", [
    ["acquire practical experience", "积累实践经验"],
    ["acquire practical industry insights", "获得对行业实际运作的了解"],
    ["acquire more opportunities", "获得更多机会"],
    ["acquire more academic opportunities", "获得更多学业发展机会"],
    ["acquire abundant academic resources", "获得丰富的学术资源"],
    ["acquire teaching experience", "积累教学经验"],
    ["acquire better prospects in both career and life", "获得更好的职业和人生发展前景"]
  ]],
  ["R", [
    ["reduce stress and anxiety", "缓解压力和焦虑"],
    ["reduce CO2 emissions", "减少二氧化碳排放"],
    ["reduce carbon emissions", "减少碳排放"],
    ["reduce stress effectively", "有效缓解压力"]
  ]],
  ["R", [
    ["achieve sustainable development", "实现可持续发展"],
    ["realize one's potential", "发挥自身潜能"],
    ["realize our long-cherished dream of national rejuvenation", "实现我们期盼已久的民族复兴梦想"],
    ["realize our long-cherished dream of national revitalization", "实现我们期盼已久的民族振兴梦想"],
    ["realize our long-cherished dream of national revival", "实现我们期盼已久的民族复兴梦想"]
  ]]
];

const phrases = phraseSlots.flatMap(([letter, entries]) => entries.map(([text, translation]) => ({ letter, text, translation })));

const promptCategories = [
  ["观点讨论", "importance-essay"],
  ["现象与变化", "importance-essay"],
  ["重要性与意义", "importance-essay"],
  ["建议与方案", "suggestion-essay"],
  ["活动策划", "activity-essay"],
  ["活动报告与经历", "activity-essay"],
  ["推荐与申请", "importance-letter"],
  ["待补原题", null]
];

const writingPrompts = [
  { date:"2020-09", set:1, category:"现象与变化", title:"课堂使用 PowerPoint", prompt:`Directions: For this part, you are allowed 30 minutes to write an essay on the use of PowerPoint in class. You can start your essay with the sentence "The use of PowerPoint is becoming increasingly popular in class." You should write at least 120 words but no more than 180 words.` },
  { date:"2020-09", set:2, category:"现象与变化", title:"在线图书馆", prompt:`Directions: For this part, you are allowed 30 minutes to write an essay on the online library. You can start your essay with the sentence "The online library is becoming increasingly popular." You should write at least 120 words but no more than 180 words.` },
  { date:"2020-12", set:1, category:"现象与变化", title:"教育方式的变化", prompt:`Directions: For this part, you are allowed 30 minutes to write on the topic Changes in the Way of Education. You should write at least 120 words but no more than 180 words.` },
  { date:"2020-12", set:2, category:"现象与变化", title:"交通方式的变化", prompt:`Directions: For this part, you are allowed 30 minutes to write on the topic Changes in the Way of Transportation. You should write at least 120 words but no more than 180 words.` },
  { date:"2020-12", set:3, category:"现象与变化", title:"交流方式的变化", prompt:`Directions: For this part, you are allowed 30 minutes to write on the topic Changes in the Way of Communication. You should write at least 120 words but no more than 180 words.` },
  { date:"2021-06", set:1, category:"观点讨论", title:"人们是否对科技上瘾", prompt:`Directions: For this part, you are allowed 30 minutes to write an essay titled "Are people becoming addicted to technology?" The statement given below is for your reference. You should write at least 120 words but no more than 180 words. Numerous studies claim that addiction to technology is real and it has the same effect on the brain as drug addiction.` },
  { date:"2021-06", set:2, category:"观点讨论", title:"科技是否使人懒惰", prompt:`Directions: For this part, you are allowed 30 minutes to write an essay titled "Is technology making people lazy?" The statement given below is for your reference. You should write at least 120 words but no more than 180 words. Many studies claim that computers distract people, make them lazy thinkers and even lower their work efficiency.` },
  { date:"2021-06", set:3, category:"观点讨论", title:"暴力游戏是否导致暴力", prompt:`Directions: For this part, you are allowed 30 minutes to write an essay titled "Do violent video games lead to violence?" The statement given below is for your reference. You should write at least 120 words but no more than 180 words. A growing body of research finds that violent video games can make kids act aggressively in their real world relationships, causing an increase in violence.` },
  { date:"2021-12", set:1, category:"活动策划", title:"新生适应项目提案", prompt:`Directions: Suppose your school is organizing an orientation program to help the freshmen adapt to the new environment and academic studies. You are now to write a proposal, which may include its aim, duration, participants and activities. You will have 30 minutes to write the proposal. You should write at least 120 words but no more than 180 words.` },
  { date:"2021-12", set:2, category:"活动策划", title:"演讲比赛组织提案", prompt:`Directions: Suppose your university student union is planning to hold a speech contest. You are now to write a proposal for organizing the contest. The proposal may include the topic, aim, procedure and selection of contestants. You will have 30 minutes to write the proposal. You should write at least 120 words but no more than 180 words.` },
  { date:"2021-12", set:3, category:"活动报告与经历", title:"校园旧书回收项目报告", prompt:`Directions: Suppose you have just participated in a school project of collecting used books on campus. You are now to write a report about the project, which may include its aim, organizers, participants and activities. You will have 30 minutes to write the report. You should write at least 120 words but no more than 180 words.` },
  { date:"2022-06", set:1, category:"建议与方案", title:"改进学校图书馆服务", prompt:`Directions: Suppose you are going to write a proposal to your school library for improving its service. You are to write about its current problems and possible solutions to these problems. You will have 30 minutes to write the proposal. You should write at least 120 words but no more than 180 words.` },
  { date:"2022-06", set:2, category:"活动策划", title:"丰富学生课外活动", prompt:`Directions: Suppose you are going to write a proposal to your student union for enriching students' extracurricular activities. You are to write about what activities to organize and why. You will have 30 minutes to write the proposal. You should write at least 120 words but no more than 180 words.` },
  { date:"2022-06", set:3, category:"建议与方案", title:"改进学校医务室服务", prompt:`Directions: Suppose you are going to write a proposal to your school clinic for improving its service. You are to write about its current problems and possible solutions to these problems. You will have 30 minutes to write the proposal. You should write at least 120 words but no more than 180 words.` },
  { date:"2022-09", set:1, category:"推荐与申请", title:"支教项目申请信", prompt:`Directions: Suppose your university is selecting some students to teach kids in remote rural areas during the coming vacation. You are now to write an application letter to the university to explain why you want to take part and what you can do for the kids. You will have 30 minutes to write the letter. You should write at least 120 words but no more than 180 words.` },
  { date:"2022-12", set:1, category:"重要性与意义", title:"体育锻炼与大学成功", prompt:`Directions: In this task, you are to write an essay on the role of physical exercise in achieving success at college. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2022-12", set:2, category:"重要性与意义", title:"大学生健康生活方式", prompt:`Directions: In this task, you are to write an essay on the importance of developing a healthy lifestyle among college students. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2022-12", set:3, category:"重要性与意义", title:"大学生社交能力", prompt:`Directions: In this task, you are to write an essay on the necessity of developing social skills for college students. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2023-03", set:1, category:"推荐与申请", title:"向读书会推荐一本书", prompt:`Directions: Suppose you have read a book recently and intend to recommend it to other members of your book club via an online forum. Briefly introduce the book and explain why it is worth reading. You will have 30 minutes for this task and should write at least 120 words but no more than 180 words.` },
  { date:"2023-03", set:2, category:"活动报告与经历", title:"名家讲座报告", prompt:`Directions: Suppose you have attended a lecture delivered by a famous scholar. Write a report to the campus newspaper, summarizing its most important points. You will have 30 minutes for this task and should write at least 120 words but no more than 180 words.` },
  { date:"2023-03", set:3, category:"活动报告与经历", title:"职业规划研讨会纪实", prompt:`Directions: Suppose you have taken part in a career planning seminar. Write an account of the seminar and summarize what you have learned from it. You will have 30 minutes for this task and should write at least 120 words but no more than 180 words.` },
  { date:"2023-06", set:1, category:"观点讨论", title:"在线课程的利弊与改进", prompt:`Directions: Suppose your university is conducting a survey to collect students' opinions of online classes. You are to write a response to the survey about their advantages and disadvantages, and what improvements can be made. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2023-06", set:2, category:"建议与方案", title:"维护友好同学关系", prompt:`Directions: Suppose the student union of your university is organizing an online discussion on interpersonal relationships. You are to write an essay on ways to maintain a warm and friendly relationship with your classmates and on the benefits of such a relationship. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2023-06", set:3, category:"重要性与意义", title:"大学生参与社区服务", prompt:`Directions: Suppose the student union of your university is organizing an online discussion on college students' doing community service. You are to write an essay on its benefits and the service you can provide to the community. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2023-12", set:1, category:"活动报告与经历", title:"大学中印象最深的事物", prompt:`Directions: Suppose the university newspaper is inviting submissions from the students for its coming edition on what in their university impresses them most. You are now to write an essay for submission. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2023-12", set:2, category:"现象与变化", title:"家乡近期发展", prompt:`Directions: Suppose the university newspaper is inviting submissions from the students for its coming edition on the recent developments in their hometown. You are now to write an essay for submission. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2023-12", set:3, category:"活动报告与经历", title:"印象最深的校园活动", prompt:`Directions: Suppose the university newspaper is inviting submissions from the students for its coming edition on a campus event that has impressed them most. You are now to write an essay for submission. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2024-06", set:1, category:"观点讨论", title:"大学图书馆是否向公众开放", prompt:`Directions: Suppose your university is seeking students' opinions on whether university libraries should be open to the public. You are now to write an essay to express your view. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2024-06", set:2, category:"观点讨论", title:"大学食堂是否向公众开放", prompt:`Directions: Suppose your university is seeking students' opinions on whether university canteens should be open to the public. You are now to write an essay to express your view. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2024-06", set:3, category:"观点讨论", title:"大学体育设施是否向公众开放", prompt:`Directions: Suppose your university is seeking students' opinions on whether university sports facilities should be open to the public. You are now to write an essay to express your view. You will have 30 minutes for the task. You should write at least 120 words but no more than 180 words.` },
  { date:"2024-12", set:1, category:"现象与变化", title:"中国快递业的发展与影响", prompt:`Directions: Suppose the business school of your university is conducting a survey to collect students' opinions on the express delivery industry in China. You are to write a response about its recent development and its impact on people's lives. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2024-12", set:2, category:"建议与方案", title:"丰富传统文化知识", prompt:`Directions: Suppose the university newspaper is inviting submissions from the students for its coming edition on how to enrich students' knowledge of traditional Chinese culture. You are now to write an essay for submission. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2024-12", set:3, category:"建议与方案", title:"学生如何建设绿色校园", prompt:`Directions: Suppose the university newspaper is inviting submissions from the students for its coming edition on how the students can contribute to a green campus. You are now to write an essay for submission. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2025-06", set:1, category:"重要性与意义", title:"跨文化交际能力", prompt:`Directions: Suppose your university is organizing a forum on the development of students' cross-cultural communication abilities. You are now to write an essay to express your view. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2025-06", set:2, category:"观点讨论", title:"大学语文是否应为必修课", prompt:`Directions: Suppose your university is seeking students' opinions on the necessity of making College Chinese a compulsory course. You are now to write an essay to express your view. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2025-06", set:3, category:"观点讨论", title:"合理使用 AI 辅助学习", prompt:`Directions: Suppose your university is conducting a survey to collect students' opinions on the appropriate use of AI technology in assisting learning. You are now to write an essay to express your view. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2025-12", set:1, category:"建议与方案", title:"改进学生会工作", prompt:`Directions: Suppose the student union of your university is collecting opinions on improving its work for the coming year. You are now to write a response by suggesting how it can better enrich student life. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2025-12", set:2, category:"观点讨论", title:"大学生是否都应学习学术写作", prompt:`Directions: Suppose it is proposed that all university students should be required to learn academic writing. You are now to write a response by stating what you think of the proposal. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2025-12", set:3, category:"建议与方案", title:"利用校内资源促进学业发展", prompt:`Directions: Suppose your university is organizing a forum on how students can make the best use of on-campus resources for academic development. You are now to write an essay to express your view. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2026-06", set:1, category:"现象与变化", title:"机器人在校园中的未来应用", prompt:`Directions: Suppose the university newspaper is inviting submissions from the students for its coming edition on future applications of robots on campus. You are now to write an essay for submission. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2026-06", set:2, category:"建议与方案", title:"让学生校园生活更便利", prompt:`Directions: Suppose you are invited to put forward a proposal to the university on how to make students' campus life easier. You are now to write an essay to make your proposal. You will have 30 minutes to write the essay. You should write at least 120 words but no more than 180 words.` },
  { date:"2026-06", set:3, category:"观点讨论", title:"大学生参加科研项目的必要性与可行性", prompt:`Directions: Suppose it is proposed that university students should be required to participate in at least one research project. You are now to write a response by stating what you think of the proposal in terms of its necessity and practicality. You will have 30 minutes to write the response. You should write at least 120 words but no more than 180 words.` }
];
