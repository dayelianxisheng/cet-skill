const historicalWritingPrompts = [
  {
    "date": "2014-06",
    "set": 1,
    "title": "向外国朋友介绍家乡",
    "category": "历年真题",
    "prompt": "For this part, you are allowed 30 minutes to write a short essay on the following question. You should write at least 120 words but no more than 180 words. Suppose a foreign friend of yours is coming to visit your hometown, what is the most interesting place you would like to take him/her to see and why?"
  },
  {
    "date": "2014-06",
    "set": 2,
    "title": "向外国朋友介绍校园",
    "category": "历年真题",
    "prompt": "For this part, you are allowed 30 minutes to write a short essay on the following question. You should write at least 120 words but no more than 180 words. Suppose a foreign friend of yours is coming to visit your campus, what is the most interesting place you would like to take him/her to see and why?"
  },
  {
    "date": "2014-06",
    "set": 3,
    "title": "第一次带外国朋友游中国",
    "category": "历年真题",
    "prompt": "For this part, you are allowed 30 minutes to write a short essay on the following question. You should write at least 120 words but no more than 180 words. Suppose a foreign friend of yours is coming to visit China, what is the first place you would like to take him/her to see and why?"
  },
  {
    "date": "2014-12",
    "set": 1,
    "title": "影响最大的同学",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay about a classmate of yours who has influenced you most in college. You should state the reasons and write at least 120 words but no more than 180 words."
  },
  {
    "date": "2014-12",
    "set": 2,
    "title": "印象最深的课程",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay about a course that has impressed you most in college. You should state the reasons and write at least 120 words but no more than 180 words."
  },
  {
    "date": "2014-12",
    "set": 3,
    "title": "受益最大的校园活动",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay about a campus activity that has benefited you most. You should state the reasons and write at least 120 words but no more than 180 words."
  },
  {
    "date": "2015-06",
    "set": 1,
    "title": "手机知道一切还要上学吗",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an essay based on the picture below. You should start your essay with a brief description of the picture and then comment on the kid's understanding of going to school. You should write at least 120 words but no more than 180 words.\n\n\"Why am I going to school if my phone already knows everything?\"",
    "image": "./cloze-media/2015-06-1.png"
  },
  {
    "date": "2015-06",
    "set": 2,
    "title": "电脑前的现代生活",
    "category": "历年真题",
    "prompt": "Directions: For this part，you are allowed 30 minutes to write an essay based on the picture below.You should start your essay with a brief description of the picture and then comment on this kind of modern life.You should write at least l20 words but no more than l80 words.",
    "image": "./cloze-media/2015-06-2.png"
  },
  {
    "date": "2015-06",
    "set": 3,
    "title": "父母在孩子成长中的角色",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an essay based on the picture below. You should start your essay with a brief description of the picture and then comment on parents’ role in their children’s growth. You should write at least 120 words but no more than 180 words.",
    "image": "./cloze-media/2015-06-3.png"
  },
  {
    "date": "2015-12",
    "set": 1,
    "title": "倾听比说话更重要",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an essay commenting on the saying \"Listening is more important than talking\". You can cite examples to illustrate the importance of paying attention to others' opinions. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2015-12",
    "set": 2,
    "title": "终身学习",
    "category": "历年真题",
    "prompt": "For this part, you are allowed 30 minutes to write an essay commenting on the saying \"Learning is a daily experience and a lifetime mission.\" You can cite examples to illustrate the importance of lifelong learning. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2015-12",
    "set": 3,
    "title": "主动参与而非旁观",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an essay commenting on the saying \"Never go out there to see what happens, go out there to make something happen.\" You can cite examples to illustrate the importance of being participants rather than mere onlookers in life. You should write at least 120 words, no more than 180 words."
  },
  {
    "date": "2016-06",
    "set": 1,
    "title": "感谢帮助我的朋友",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a letter to express your thanks to one of your friends who helped you most when you were in difficulty. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2016-06",
    "set": 2,
    "title": "感谢学校老师",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a letter to express your thanks to one of your school teachers upon entering college. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2016-06",
    "set": 3,
    "title": "取得成绩后感谢家人",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a letter to express your thanks to your parents or any family members upon making memorable achievement. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2016-12",
    "set": 1,
    "title": "国企还是合资企业",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an essay. Suppose you have two options upon graduation: one is to work in a state-owned business and the other in a joint venture. You are to make a choice between the two. Write an essay to explain the reasons for your choice. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2016-12",
    "set": 2,
    "title": "找工作还是创业",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an essay. Suppose you have two options upon graduation: one is to find a job somewhere and the other is to start a business of your own. You are to make a decision. Write an essay to explain the reasons for your decision. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2016-12",
    "set": 3,
    "title": "工作还是继续深造",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an essay. Suppose you have two options upon graduation: one is to take a job in a company and the other is to go to a graduate school. You are to make a choice between the two. Write an essay to explain the reasons for your choice. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2017-06",
    "set": 1,
    "title": "校园二手电脑广告",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an advertisement on your campus\n\nwebsite to sell a computer you used at college. Your advertisement may include its brand,\n\nspecifications/features, condition and price, and your contact information. You should write at\n\nleast 120 words but no more than 180 words."
  },
  {
    "date": "2017-06",
    "set": 2,
    "title": "校园二手自行车广告",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an advertisement on your campus website to sell a bicycle you used at college. Your advertisement may include its brand, features, condition and price, and your contact information. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2017-06",
    "set": 3,
    "title": "校园二手教材广告",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write an advertisement on your campus website to sell some of the course books you used at college. Your advertisement may include a brief description of their content, their condition and price, and your contact information. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2017-12",
    "set": 1,
    "title": "如何处理医患关系",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay on how to best handle the relationship between doctors and patients. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2017-12",
    "set": 2,
    "title": "如何处理师生关系",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay on how to best handle the relationship between teachers and students. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2017-12",
    "set": 3,
    "title": "如何处理亲子关系",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay on how to best handle the relationship between parents and children. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2018-06",
    "set": 1,
    "title": "阅读能力的重要性和培养方法",
    "category": "历年真题",
    "prompt": "Directions:For this part, you are allowed 30 minutes to write a short essay on the importance of reading ability and how to develop it. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2018-06",
    "set": 2,
    "title": "口语能力的重要性和培养方法",
    "category": "历年真题",
    "prompt": "Directions:For this part, you are allowed 30 minutes to write a short essay on the importance of speaking ability and how to develop it. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2018-06",
    "set": 3,
    "title": "写作能力的重要性和培养方法",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay on the importance of writing ability and how to develop it. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2018-12",
    "set": 1,
    "title": "大城市生活的挑战",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay on the challenges of living in a big city. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2018-12",
    "set": 2,
    "title": "出国留学的挑战",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay on the challenges of studying abroad. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2018-12",
    "set": 3,
    "title": "毕业后开始职业生涯的挑战",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a short essay on the challenges of starting a career after graduation. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2019-06",
    "set": 1,
    "title": "志愿服务邻里老人新闻",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a news report to your school\n\nnewspaper on a volunteer activity organized by your Student Union to help elderly people in the\n\nneighborhood. You should write at least 120 words but no more than 180 words."
  },
  {
    "date": "2019-06",
    "set": 2,
    "title": "学生会参观当地农场新闻",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a news report to your campus\n\nnewspaper on a visit to a local farm organized by your Student Union. You should write at least\n\n120 words but no more than 180 words."
  },
  {
    "date": "2019-06",
    "set": 3,
    "title": "学生会参观希望小学新闻",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a news report to your campus\n\nnewspaper on a visit to a Hope elementary school organized by your Student Union. You should\n\nwrite at least 120 words but no more than 180 words."
  },
  {
    "date": "2019-12",
    "set": 1,
    "title": "向外国朋友推荐中国大学",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a letter to a foreign friend who\n\nwants to study in China. Please recommend a university to him. You should write at least 120\n\nwords but no more than 180 words."
  },
  {
    "date": "2019-12",
    "set": 2,
    "title": "向外国朋友推荐学中文的地方",
    "category": "历年真题",
    "prompt": "Directions : For this part, you are allowed 30 minutes to write a letter to a foreign friend who\n\nwants to learn Chinese. Please recommend a place to him. You should write at least 120 words\n\nbut no more than 180 words."
  },
  {
    "date": "2019-12",
    "set": 3,
    "title": "向外国朋友推荐教英语的地方",
    "category": "历年真题",
    "prompt": "Directions: For this part, you are allowed 30 minutes to write a letter to a foreign friend who\n\nwants to teach English in China. Please recommend a place to him. You should write at least 120\n\nwords but no more than 180 words."
  }
];

const extraWritingClozeRows = [
  ["2014-06-1","向外国朋友介绍家乡","opinion","My hometown has several pleasant places to visit, but one site tells its story particularly well","the old town is the first place I would show my foreign friend","a walk along its narrow streets brings together traditional buildings, local food, and conversations with shopkeepers who have lived there for decades","we could visit a small local museum and then try a meal, so my friend would see how the town’s history still shapes daily life","I would choose this visit because a few hours in the old town can make a new place feel familiar and memorable","visitors","L,H,E"],
  ["2014-06-2","向外国朋友介绍校园","opinion","My campus has sports grounds and busy classrooms, but the strongest impression of student life comes from a quieter space","the university library would be the most interesting place for my friend to visit","its reading rooms are open throughout the day, and a small exhibition explains how the university and its library have developed over time","I would take my friend to explore the study areas and then join a short guided tour to meet students and see how they work","the library is my first choice because it connects the history of our university with the way students learn every day","visitors","L,H,O"],
  ["2014-06-3","第一次带外国朋友游中国","opinion","When a foreign friend visits China for the first time, I would prefer one memorable experience to a long list of tourist attractions","the Great Wall makes an important part of Chinese history visible and would be my first choice","walking along a restored section lets my friend notice the towers, the shape of the mountains, and the difficulty of building on such steep land","I would explain a few historical facts before the trip and leave time afterward to discuss what surprised my friend most about the site","a thoughtful visit can start a broader conversation about China without trying to cover the entire country in one day","visitors","H,L,E"],
  ["2014-12-1","影响最大的同学","opinion","Among the classmates I have met in college, my project partner Chen has had the greatest influence on my approach to teamwork","her willingness to listen changed how I think about cooperation in a group","during a project, she invited everyone to suggest a design before we made a choice, and several useful ideas came from classmates who rarely spoke","she also gave feedback without embarrassing anyone, showing me how to comment on a specific problem and offer a suggestion that someone could act on","I now invite every teammate to speak before making decisions, and I value her example because it has become a habit in my daily life","students","I,B,L"],
  ["2014-12-2","印象最深的课程","opinion","Among my college courses, an introductory course in public speaking has stayed with me because it required regular practice","the course impressed me by turning something I feared into a skill that I could gradually improve","at first we spoke briefly in pairs, and later we had to explain a difficult idea to the whole class without reading notes from a screen","the teacher let us watch recordings of our speeches so we could identify one problem and try again rather than worry about every mistake","I still prepare presentations by choosing one main point and rehearsing it aloud, which shows how useful the course has been beyond the classroom","students","I,F,C"],
  ["2014-12-3","受益最大的校园活动","opinion","I have taken part in several campus activities, but a reading project organized by student volunteers benefited me most","working on a real project taught me more about cooperation than listening to a lecture about teamwork","we planned weekly reading sessions for children, shared different tasks, and asked the children what they wanted to read before making plans for the next visit","I learned to explain a story in simple language and adjust the activity when the children found a part of the book difficult","the project changed how I understand volunteering, and I would encourage other students to join an activity that requires a regular commitment","students","A,I,B"],
  ["2015-06-1","手机知道一切还要上学吗","picture","a child holding a phone and asking why school is necessary when the phone seems to know everything","the difference between finding an answer and understanding it","a phone can provide information immediately, but school asks learners to check evidence, explain an idea in their own words, and listen to other viewpoints","teachers can let students look up a fact on a device and then ask them to apply it to a problem they have not seen before","a phone can support education, and teaching remains essential because it guides students in judging information and working with other people","students","T,I,L"],
  ["2015-06-2","电脑前的现代生活","picture","a person using a computer at work, at home, and at play, and even dreaming about a computer while asleep","how much of daily life should be spent in front of a screen","digital tools make routine tasks easier, but setting a time to put them away leaves room for exercise, rest, and direct conversation","families can keep devices away during dinner, and workers can take a short walk rather than switching to a different screen in every break","technology should serve daily life, and people need habits that protect time for both useful online work and activities away from a screen","people","M,R,B"],
  ["2015-06-3","父母在孩子成长中的角色","picture","a student telling her mother that she has been accepted by the college her mother chose","how parents can offer guidance while children learn to make their own decisions","parents can explain the available options, listen to their child’s interests, and ask the child to compare courses at several schools before making a choice","if adults make every important decision, children may not learn what matters to them or how to manage the consequences of a choice","parents should remain involved and support informed decisions so that their children can gradually take responsibility for their own future","children","P,F,T"],
  ["2015-12-1","倾听比说话更重要","opinion","The saying about listening and talking reminds us that a conversation begins with trying to understand somebody else's ideas","listening often deserves priority because it gives us information we cannot gain through talking alone","during a disagreement in a group project, listening to quieter members may reveal a problem that the people who speak most have failed to notice","asking a short question to check our understanding helps us answer what the other person actually said instead of assuming what they meant","I would practice listening by letting the speaker finish and stating their main point before offering a different view of my own","students","L,I,B"],
  ["2015-12-2","终身学习","opinion","The saying that learning is a daily experience and a lifetime mission becomes especially relevant when skills at work keep changing","learning should continue after graduation and become part of ordinary life","a person who reads about a useful topic, discusses it with a colleague, and applies it at work gains more than somebody who only collects facts","a realistic routine might involve setting aside time each week to review a mistake and identify one skill that is worth practicing next","lifelong learning becomes manageable when people use small repeated actions to respond to change without waiting for a formal course every time","learners","M,H,W"],
  ["2015-12-3","主动参与而非旁观","opinion","Watching others work is often easier than accepting responsibility for an outcome we cannot entirely control","taking part matters because action gives us a chance to contribute and learn from experience","in a volunteer project, a student who offers to arrange the schedule soon learns to set priorities and can discover why an apparently simple plan might fail","being active does not mean trying to control everything, since starting with a small responsibility and asking for feedback can already make a useful difference","we should look for one concrete action we can take whenever we are tempted to wait for somebody else to solve a problem","students","A,B,F"],
  ["2016-06-1","感谢帮助我的朋友","thanks","You helped me divide the work into small tasks and reminded me that I could ask for help before a problem became overwhelming","thank you for encouraging me when I nearly gave up on my first major college assignment","you spent part of your evening reading my outline and asked me to choose one task I could finish immediately rather than worrying about the entire project","when we met again, your questions helped me explain the argument clearly enough to finish the draft and hand it in on time","I appreciate the time you gave me and hope I can offer you the same practical support when you need a friend","me","R,F,I"],
  ["2016-06-2","感谢学校老师","thanks","Your lessons taught me to prepare before class and see a mistake as an opportunity to learn instead of something to hide","thank you for the guidance you gave me before I started university","whenever I struggled with a writing task, you asked me to explain my main idea first and gave me one suggestion that I could put into practice","in my first university discussion, I was able to listen carefully and organize my thoughts because I had practiced these habits in your classroom","I will take those habits into future courses, and I am grateful for the patience with which you helped me develop them","me","F,I,T"],
  ["2016-06-3","取得成绩后感谢家人","thanks","After completing my first half marathon, I found myself thinking about the encouragement you gave me long before race day","thank you for supporting me as I trained for a goal that once seemed out of reach","you helped me set a realistic weekly plan and encouraged me to rest when I was tired instead of trying to do all the work at once","whenever I felt discouraged, you reminded me why I had started, which made it easier to return to my plan with a new sense of purpose","crossing the finish line mattered to me, and I am equally grateful for the patience you showed throughout the months of training","me","R,M,F"],
  ["2016-12-1","国企还是合资企业","opinion","A state-owned business and a joint venture can offer different routes to a graduate who is just beginning a career","I would choose a joint venture because it offers a chance to learn how people from different backgrounds work together","projects with international colleagues would expose me to different ways of organizing work, communicating with customers, and explaining decisions without assuming a shared background","a state-owned business may offer a more familiar working environment, but I would accept a longer period of adjustment in exchange for the learning opportunities","I would choose a joint venture with good training because the working habits I develop early in my career will be valuable for years","new employees","W,L,I"],
  ["2016-12-2","找工作还是创业","opinion","Taking a job and starting a business can both be valuable, but they involve different levels of responsibility for a graduate","I would find a job first and consider starting a business after gaining enough experience","in a regular job an experienced colleague can guide me through unfamiliar tasks and show me how an organization responds when a customer has a problem","starting immediately would give me independence, but mistakes in budgeting may become costly before I know what to do to prevent them","working for a company is a sensible first step because it lets me learn without giving up the option of starting a business later","new graduates","W,A,B"],
  ["2016-12-3","工作还是继续深造","opinion","Choosing between employment and further study depends partly on whether a student already understands what their chosen profession requires","I would go to graduate school because my career plans call for more research training than I have received so far","a supervised research project would let me learn to use evidence carefully and ask precise questions about a problem before attempting to solve it","taking a job would bring immediate income and practical responsibilities, but I want to develop the specialized skills my profession requires before applying","I would enter graduate school with a clear subject and a realistic budget, and review the decision if my plans changed","students","Q,T,A"],
  ["2017-06-1","校园二手电脑广告","ad","I am selling the Lenovo laptop I used during college because I now have a work computer","students who need an affordable device for coursework and online meetings","it has a 14-inch screen, eight gigabytes of memory, and a solid-state drive, and it comes with the original charger and a protective sleeve","the keyboard and Wi-Fi work well, although the cover has a few scratches, and my asking price is 900 yuan","interested students can leave a message through the campus website to arrange a test near the library before the new term and decide whether to buy it","students","K,S,D"],
  ["2017-06-2","校园二手自行车广告","ad","I am selling a used Giant bicycle that I rode to class for the past two years","students who want a practical ride between classrooms, the library, and their dormitory","it has an adjustable seat, working front and rear lights, and a sturdy rear rack that can hold a schoolbag or a small basket","the brakes were serviced last month, the paint shows normal signs of wear, and I am asking 260 yuan, including a simple lock","if you are interested, message me through the campus website to arrange a short test ride outside the student center this weekend","students","K,S,M"],
  ["2017-06-3","校园二手教材广告","ad","I am selling a set of three textbooks from introductory courses I took in my first year of college","students who are taking economics, statistics, and academic writing this term","the books cover basic economic models, hands-on statistics exercises, and methods for organizing academic essays, so buyers can use them for class and revision","the covers show some wear and a few pages are underlined, but none is missing, and the three books cost 65 yuan together","anyone interested can message me on the campus website to check the editions or look through the books near the main library","students","K,S,Q"],
  ["2017-12-1","如何处理医患关系","opinion","A good relationship between doctors and patients matters because treatment often depends on information that patients may be nervous about sharing","both sides should communicate openly and make sure they understand each other before leaving the appointment","a doctor should explain the possible treatments in plain language and invite questions, while the patient should describe symptoms and concerns honestly","a clinic can provide a brief written plan at the end of a visit so patients know which steps to follow and when to ask for further help","clear communication on both sides is a practical way to build trust and make treatment easier to follow over time","patients","I,R,G"],
  ["2017-12-2","如何处理师生关系","opinion","Teachers and students share the goal of learning, but each may have a different idea of what useful feedback looks like","a respectful relationship needs regular conversations in which both sides can ask questions and explain their expectations","teachers should make assignment requirements clear and give practical feedback, while students should explain what they find difficult before the problem becomes urgent","short office-hour meetings are useful because they allow a student to discuss a particular piece of work and leave with one clear action for next time","both teachers and students can improve the relationship by treating questions and feedback as ordinary parts of the learning process","students","I,F,D"],
  ["2017-12-3","如何处理亲子关系","opinion","Parents often want to protect their children, while children need increasing independence as they grow older and take on more responsibility","the best way to handle this relationship is to explain concerns and allow children to make choices appropriate to their age","when a child needs to make a decision, parents can discuss the possible consequences, ask what the child wants, and agree on reasonable limits together","children should also explain why a choice matters to them and tell their parents if a plan changes rather than waiting for a disagreement to grow","family trust develops when parents and children practice listening and share responsibility for decisions that affect their daily lives","children","I,F,B"],
  ["2018-06-1","阅读能力的重要性和培养方法","opinion","Reading is part of nearly every college course, but being able to recognize words is only the beginning of understanding a difficult text","reading ability matters because it allows students to learn on their own, and it develops through regular active practice","students can start with a short article, pause after each section to write down the main idea, and check whether they can support it with evidence","a weekly reading discussion allows students to compare summaries and notice what they missed instead of measuring progress only by the number of pages read","a manageable routine of reading, summarizing, and discussing is a practical way to build a skill students will need long after graduation","students","T,L,Q"],
  ["2018-06-2","口语能力的重要性和培养方法","opinion","Students often understand more English than they feel comfortable speaking, especially when a conversation moves quickly and they cannot plan every word","speaking ability is important for sharing ideas, and it improves when students practice in realistic situations","learners can form pairs and spend a few minutes explaining a familiar topic, asking each other follow-up questions instead of reading a script","recording one short presentation each week makes it possible to notice unclear pronunciation and decide what to work on in the next attempt","frequent short conversations and focused feedback can make speaking a useful skill for study, travel, and future work","students","I,F,W"],
  ["2018-06-3","写作能力的重要性和培养方法","opinion","Writing gives students a way to explain their ideas to people who may not share their background or know how they reached a conclusion","writing ability matters across different subjects and can improve through drafting and revision","before writing, students can make a brief outline, decide what each paragraph must prove, and choose one concrete example that supports the main point","after writing, they should ask a classmate to read the draft and mark any sentence that is unclear, then revise the argument instead of only correcting spelling","a repeated cycle of planning, writing, and revising is more useful than memorizing a long model essay without understanding its organization","students","T,I,Q"],
  ["2018-12-1","大城市生活的挑战","opinion","A big city offers more jobs and services, but the routines of daily life can be demanding when housing is expensive and journeys are long","the main challenges are finding affordable housing, managing travel time, and making room for rest","a newcomer can compare rents and transport routes together before signing a lease, because a cheaper room far from work may lead to a longer commute","joining a local sports club or community group can ease isolation and create regular opportunities to meet people outside a crowded workplace","city life becomes more manageable when people plan their housing and travel choices and build a routine that protects their health","new residents","S,K,R"],
  ["2018-12-2","出国留学的挑战","opinion","Studying abroad can broaden a student's experience, but it also brings practical difficulties that may not appear in a university brochure","language barriers and differences in classroom expectations can make the first months particularly difficult","students can use a language exchange to practice everyday conversations and ask classmates how to prepare for a seminar or request help from a lecturer","before leaving home, it is also worth making a budget and finding out which support services are available if travel, housing, or studies become stressful","preparation and regular contact with other students can make the adjustment easier while allowing learners to benefit from a new academic and cultural environment","students","I,M,L"],
  ["2018-12-3","毕业后开始职业生涯的挑战","opinion","Starting a career after graduation means taking on responsibilities that a classroom cannot fully reproduce, even for a student with strong grades","the first challenges are learning workplace expectations and managing the pressure of unfamiliar tasks","graduates can ask their supervisor for one clear priority each week and ask an experienced colleague how to check the quality of their work","a simple record of mistakes and feedback makes progress visible, while a professional network helps newcomers find advice before small problems become difficult","a first job should be treated as an opportunity to learn, with clear communication and realistic expectations about how long adjustment takes","new graduates","W,B,F"],
  ["2019-06-1","志愿服务邻里老人新闻","report","Last Saturday, the Student Union organized a volunteer visit to older residents in the neighborhood near our campus","offer practical help and make it easier for older neighbors to ask for assistance","small groups of students brought groceries, showed residents how to use basic phone functions, and wrote down questions they could not answer on the spot","the volunteers returned to campus with a list of common concerns, and the Student Union plans to use it when organizing follow-up visits","the organizers welcomed more students to join future visits and asked volunteers to listen first so the service reflects what residents actually need","student volunteers","A,I,B"],
  ["2019-06-2","学生会参观当地农场新闻","report","On Saturday morning, the Student Union organized a visit to a local farm for a group of university students","help students understand how food is grown and how local farmers manage their land","the farm manager introduced the irrigation system, explained why different crops are planted in different seasons, and invited students to help sort freshly picked vegetables","after a short tour of the fields, volunteers asked about food waste and discussed how students could use what they had learned on campus","the Student Union plans to share notes from the visit with other students so the trip can inform future environmental activities on campus","students","A,H,L"],
  ["2019-06-3","学生会参观希望小学新闻","report","The Student Union organized a visit to a Hope elementary school last weekend, bringing books and planning activities with the teachers","support the children's reading and let university volunteers learn how to work with a primary school","volunteers helped pupils choose books suitable for their age, read stories in groups, and recorded which titles the children wanted to read next","the teachers also explained how the books would be used in class, which helped visitors understand why a follow-up visit is more useful than a one-time donation","the Student Union plans to stay in touch with the school and send a second set of books based on the pupils’ requests","volunteers","J,I,B"],
  ["2019-12-1","向外国朋友推荐中国大学","letter","For a first experience of studying in China, I think a university with good language support and an active student community is especially useful","recommend Beijing Language and Culture University as a place for you to study in China","the university offers language classes alongside opportunities to meet Chinese students and learners from other countries, so you can use what you learn outside class","before applying, you could compare course levels and accommodation on the official website and ask the international student office which program fits your current Chinese level","I would be happy to look through the course descriptions with you and help you plan a campus visit if you come to Beijing","international students","I,H,L"],
  ["2019-12-2","向外国朋友推荐学中文的地方","letter","I know that you want to improve your Chinese in a place where you can use it every day instead of only in a classroom","recommend Beijing as a place to learn Chinese through both lessons and daily life","you could take a short language course in the morning and practice useful conversations in markets, libraries, and cafés in the afternoon","I would also suggest finding a language partner and keeping a list of expressions you hear, so you can check their meaning and try them again","if you decide to come, I would be glad to help you plan your first week and find free activities where you can practice","Chinese learners","I,F,H"],
  ["2019-12-3","向外国朋友推荐教英语的地方","letter","Teaching in China can be enjoyable when the school gives new teachers support and lets them become familiar with the local community","recommend Chengdu as a place where you could look for a suitable English teaching position","I would look for a school with a teaching mentor and ask about class size, the age of the students, and which teaching materials are already available","Chengdu also has an active cultural life, so after work you could join a language exchange and learn more about the families and students you meet","before accepting a position, I suggest speaking to another teacher at the school, and I can help you prepare a list of questions","new teachers","J,H,B"],
  ["2020-09-1","课堂使用 PowerPoint","opening","Slides can make a lecture easier to follow, especially when students need to see diagrams or compare several examples at once","teachers should use PowerPoint to guide attention and leave time for questions and discussion","a useful slide gives the main idea and one clear example, while the teacher explains difficult steps aloud and checks whether the class understands","slides filled with small text encourage copying and make it easy to miss the argument, so a few short questions can bring students back into the lesson","PowerPoint is most valuable when it works together with explanation, practice, and interaction rather than taking their place","students","C,D,T"],
  ["2020-09-2","在线图书馆","opening","Students use digital collections to find reading material, consult journals, and carry on with a project even when the campus library is closed","online libraries are especially valuable when users know how to search and judge the materials they find","a library can group materials by course and offer short guides showing students how to find an article, check the author, and record a source","because a long list of results can hide the best material, librarians should provide online help and make sure students can also ask for advice on campus","an effective online library combines convenient access with guidance that helps readers become more independent and careful about their sources","students","Q,Q2,S"],
  ["2020-12-1","教育方式的变化","change","Education used to take place mainly in classrooms, while students can now take part in lessons and receive feedback through online platforms","lessons can be recorded and reviewed at different times, which makes it easier for some learners to keep up at their own pace","useful online courses give students short tasks and a chance to ask questions after watching explanations rather than expecting them to watch silently for an entire lesson","face-to-face classes remain important for discussion, laboratory work, and students who need direct guidance, so schools should choose methods that suit the task","changes in education are most useful when technology adds flexibility while teachers preserve interaction and provide clear feedback","learners","S,D,Q2"],
  ["2020-12-2","交通方式的变化","change","In many Chinese cities, choices for daily travel have expanded as subway lines, buses, and shared bicycles have become easier to use","people can now plan a trip on a phone and combine several forms of transport instead of relying on a single route","a passenger can take a subway for most of a trip and then use a shared bicycle for the last kilometer, avoiding a long search for parking","cities should still provide clear signs and convenient payment options for people who do not use smartphones, including many older passengers","modern transport should make daily travel easier and cleaner while keeping the different routes and payment methods accessible to everyone","travelers","S,U,V"],
  ["2020-12-3","交流方式的变化","change","Letters and telephone calls were once the main choices for long-distance communication, while messaging apps and video calls are now common","people can share pictures and talk face to face over long distances without waiting for a letter to arrive","a student studying away from home can use a quick video call to stay in touch with relatives, or send a picture when there is no time to speak","digital messages can sometimes be misunderstood, especially during disagreements, so a longer call or an in-person conversation remains useful for important matters","new tools make contact faster, and people should choose the method that allows them to communicate clearly in each situation","users","S,U,B"],
  ["2021-06-1","人们是否对科技上瘾","opinion","Technology makes everyday tasks easier, but repeated use can become a problem when a device starts to interfere with sleep, work, or relationships","some people do develop an unhealthy dependence, and the effects on daily life are more useful signs than screen time alone","a student who keeps interrupting homework to check notifications can put the phone in another room and take a planned break after finishing one task","a regular period without devices before bedtime is another practical way to notice whether an app is helping the user or merely filling every quiet moment","people can benefit from technology while using clear limits and asking for help when their habits become hard to change","students","C,M,R"],
  ["2021-06-2","科技是否使人懒惰","opinion","Computers can help people work efficiently, but they can also encourage shortcuts when a user accepts every result without thinking about it","technology makes people lazy only when it replaces tasks they still need to understand and practice","students can use a tool to check a calculation after doing it themselves and explain any difference between their reasoning and the result on the screen","in contrast, using a computer for repetitive formatting can leave more time for important decisions, such as checking evidence and explaining an argument clearly","the effect of technology depends on how it is used, so students should decide which work to automate and which skills they need to practice","students","D,S,T"],
  ["2021-06-3","暴力游戏是否导致暴力","opinion","Violent video games have caused concern among parents, especially when children spend a great deal of time playing without talking about what the games show","a game can influence some behavior, but it is not enough on its own to explain why a child becomes violent","parents can discuss the difference between choices that score points in a game and choices that have real consequences for other people","they can also set reasonable limits and make time for exercise and cooperative activities, and seek help if they see persistent behavior problems outside the game","a practical response is to guide game use while paying attention to the child's relationships, health, and behavior in daily life","children","M,B,T"],
  ["2021-12-1","新生适应项目提案","proposal","New students often have to learn where to find help while adjusting to unfamiliar ways of studying and living on campus","a two-day orientation program for all first-year students, with support from senior volunteers and academic advisers","the first morning should include a campus tour and a visit to the library, followed by small-group discussions about study plans and campus services","on the second day, volunteers should introduce student clubs and help freshmen make appointments with advisers who can answer questions about courses","the program would give students a practical starting point, and a short feedback form would help the university improve the next orientation","freshmen","F,B,Q2"],
  ["2021-12-2","演讲比赛组织提案","proposal","A speech contest can give students a realistic opportunity to organize an argument, address an audience, and listen to different viewpoints","a campus speech contest on how university students can contribute to their community","the Student Union should invite applicants to submit short recordings, and a panel should select finalists using clear criteria for content, delivery, and time management","finalists could attend a practice workshop before the public contest, then deliver five-minute speeches and answer one question from the judges","the event would be fairer and more useful if the selection criteria are published in advance and every finalist receives brief feedback","participants","I,F,L"],
  ["2021-12-3","校园旧书回收项目报告","report","I recently participated in a campus project that collected used books from students before the end of the term","give reusable books to other readers and keep useful materials from being thrown away","the Student Union organized the project and student volunteers placed collection boxes in dormitories and the library, explained what items were accepted, and counted donations each day","volunteers sorted textbooks and general reading materials by subject and condition, then offered usable books at a free exchange near the student center","the project made reuse convenient, and a clearer collection timetable would help more students take part the next time","volunteers","A,B,K"],
  ["2022-06-1","改进学校图书馆服务","proposal","Students rely on the library for a quiet place to study and for books they may not be able to buy","a plan to improve the library by making its opening hours and study spaces more useful during busy periods","during exams, the library should stay open later, since many seats are taken before students finish their afternoon classes and some cannot return the next morning","it should also publish which rooms are available and provide a simple booking system, with a time limit so other users have a chance to use the space","extended hours and fairer access to seats would make the library more helpful, and a short survey could show which changes work best","students","S,C,Q2"],
  ["2022-06-2","丰富学生课外活动","proposal","Many students want to try an activity outside their major, but regular meetings can be hard to manage alongside their classes","a set of short campus activities including recreational sports, cultural workshops, and volunteer projects","the Student Union could arrange a weekly beginner sports session and an occasional calligraphy or photography workshop that provides basic materials for newcomers","weekend volunteer projects should also be offered, with students able to choose tasks that match their interests and sign up without making a long commitment","a flexible program would attract more students and help them explore interests that they may choose to develop later","students","M,P,B"],
  ["2022-06-3","改进学校医务室服务","proposal","When students feel unwell, it is often difficult to know how long they will wait or what help the school clinic can provide","a simple appointment system and clearer information about the clinic's available services","the clinic should let students book a time online or by phone, since long queues discourage people from getting advice early and disrupt their classes","it should also post opening hours and explain when an urgent problem should be taken directly to a hospital, while keeping appointments available for students without a smartphone","these changes would make it easier to seek help promptly and give the clinic a more reliable way to manage busy times","students","S,R,G"],
  ["2022-09-1","支教项目申请信","letter","I am a university student with experience tutoring children and enough time to commit to the whole program during the coming vacation","apply to teach children in remote rural areas through the university's volunteer program","I want to take part because individual attention can help a child who hesitates to speak in a large class, and I would like to put my tutoring experience to use","I can prepare short reading and English activities with simple materials, record what pupils find difficult, and coordinate with local teachers before planning the next lesson","I understand that the work requires patience and preparation, and I am available to discuss a teaching plan or join a training session before departure","volunteers","J,I,B"],
  ["2023-03-1","向读书会推荐一本书","opinion","I recently read The Little Prince, a short story by Antoine de Saint-Exupéry, and would like to recommend it to our book club","it is worth reading because a simple journey leads to questions about friendship, responsibility, and what adults often overlook","the little prince visits different planets and meets people who care mainly about power, praise, or money, giving readers a chance to question what each person values","the language is accessible, but members may interpret the relationships differently, so we could each bring one scene to discuss rather than trying to agree on a single message","this book would suit our discussion because it is short enough to finish in a week and still invites readers to think carefully after the last page","readers","L,H,E"],
  ["2023-03-2","名家讲座报告","report","I attended a lecture by a visiting scholar on how students can evaluate information they find online","show us how to check the evidence behind an online claim before using it in our studies","the speaker first compared a social media post with the original research it quoted and showed that a claim can sound stronger once its limitations are removed","the lecture ended with a simple method for checking the author, looking for another source, and reading the date and scope of a claim before sharing it","the lecture gave students a practical way to improve their research habits and provided clear examples that we can use in future assignments","listeners","T,D,Q"],
  ["2023-03-3","职业规划研讨会纪实","report","Last week, I took part in a career planning seminar that brought together students and a graduate working in a local company","help participants compare possible careers and decide what experience they need before making a choice","we listed our strengths and interests, discussed what different employers expect, and chose one job description to read closely before drafting a plan","a graduate also showed us how a short internship or volunteer project can test an interest more effectively than relying on the name of a profession","I learned to test my assumptions by seeking real experience, and my next step is to talk to someone doing work that interests me","students","P,A,W"],
  ["2023-06-1","在线课程的利弊与改进","opinion","Online classes give students more flexibility, but their value depends on the way lessons and discussions are organized","online courses are useful for review and independent learning, although they can make it harder to ask for help immediately","recorded explanations let students pause and check difficult steps, while short quizzes tell them which part of a topic they need to revisit","to address weak interaction and distraction, teachers could offer brief live question sessions, and each lesson could include a task that students have to discuss together","online courses will work better if they combine flexible access with timely feedback rather than leaving students to watch recordings on their own","students","S,D,Q2"],
  ["2023-06-2","维护友好同学关系","opinion","Classmates spend much of their university life together, but a friendly relationship usually grows through small, steady acts of consideration","students can form warmer relationships by listening, sharing responsibilities, and dealing with disagreements directly","when classmates work in a group, it helps to agree on tasks early and ask a quiet member for their opinion before reaching a decision","outside class, students can offer practical help, such as explaining a missed lesson, and talk privately about a problem rather than blaming someone publicly","friendly relationships make campus life more supportive, and students can maintain them by keeping promises and showing respect in everyday conversations","students","I,B,R"],
  ["2023-06-3","大学生参与社区服务","opinion","Community service connects university students with people and problems they may not encounter in class or in textbooks","it benefits both students and residents when volunteers take on work that the community actually needs","working with residents on a real task shows students how others handle everyday difficulties and requires them to communicate clearly when a plan needs to change","I could offer weekly homework support at the community center, use simple examples for difficult questions, and check with staff to make sure the lessons fit local needs","a small reliable service is more useful than an impressive plan that nobody can maintain, so I would start with a regular weekly commitment","volunteers","A,I,B"],
  ["2023-12-1","大学中印象最深的事物","opinion","Several parts of university life have surprised me, but the study groups in our campus writing center have left the strongest impression","the center impressed me because students learn to improve their own work by reading and discussing drafts together","at one session, a student asked why I had chosen a particular example, and explaining my choice helped me recognize a gap in my argument","the center also showed me that useful feedback is often specific and brief, such as pointing out a sentence whose subject or purpose is not clear","the writing center has changed the way I approach revision, and it is the part of campus I would most like to introduce to new students","participants","L,T,F"],
  ["2023-12-2","家乡近期发展","change","My hometown has changed noticeably in recent years as transport and public spaces have become more convenient for people of different ages","new bus connections and a riverside park have made daily trips easier and given residents more places to spend time outdoors","a new route now connects the bus station with the hospital and several schools, so families do not have to use a car for every short journey","the riverside path is open to walkers and cyclists, and new lighting makes it easier for people to use the park after work in the evening","these developments improve everyday life because they make ordinary trips easier and give residents a pleasant place to walk and meet their neighbors","residents","S,U,M"],
  ["2023-12-3","印象最深的校园活动","opinion","The campus activity that impressed me most was a repair fair organized by a student club at the end of the term","the fair gave students an opportunity to solve ordinary problems together and showed that useful skills can be shared in an informal setting","one table taught beginners to mend clothes, while volunteers at another table helped people check old bicycles and make simple adjustments","what surprised me most was how quickly strangers began to work together once they were given a clear task and a few basic tools","I remember the fair because it showed me how one afternoon of practical activity can bring people together and prevent usable things from being thrown away","participants","A,B,K"],
  ["2024-06-1","大学图书馆是否向公众开放","opinion","A university library contains valuable resources that could help people outside the campus, but its students also depend on it for study space","some parts of the library should be open to the public as long as the university protects students' priority during busy periods","the library could offer a limited number of visitor passes outside examination weeks and allow visitors to use general collections without occupying rooms reserved for classes","the university should publish rules about opening hours, borrowing, and student-only areas so that visitors know what services are available before arriving","limited public access would share useful knowledge with the community while keeping the library able to meet the needs of its students","visitors","Q2,H,S"],
  ["2024-06-2","大学食堂是否向公众开放","opinion","University canteens provide affordable meals to students and staff, and people who live nearby may also want to use them","canteens can welcome the public at selected times if the extra demand does not reduce the service available to students","allowing outside visitors after peak lunch hours would make better use of empty tables and provide a convenient meal option for people in the neighborhood","the university should keep student meals available at ordinary prices and monitor queues, with the ability to suspend visitor access during a busy period","limited opening can benefit the community when a canteen publishes clear times and gives students first access when demand is high","visitors","U,S,K"],
  ["2024-06-3","大学体育设施是否向公众开放","opinion","Sports facilities require money and space, and opening them to more people can be useful when university teams and classes are not using them","universities should offer public access during spare hours while reserving enough time for students and assigning responsibility for maintenance","an online booking system could let local residents use selected courts at weekends, while student classes and training would keep their regular weekday slots","the university should also post safety rules and limits on the number of users, and use reasonable fees to pay for cleaning and necessary repairs","clear booking and maintenance rules would allow the community to use the facilities without reducing students' access to sport","residents","M,R,B"],
  ["2024-12-1","中国快递业的发展与影响","change","China's express delivery industry has expanded greatly as online shopping has become common and delivery networks have reached more rural areas","parcels can now be tracked online and collected from neighborhood stations, making deliveries more predictable for shoppers and small businesses","a local producer can reach customers in other cities, and a student can collect something after class instead of waiting in a dormitory for a delivery","more parcels also bring packaging waste and pressure on delivery workers, so reusable packaging and realistic delivery schedules should be introduced as services improve","express delivery has made daily life more convenient, and its future development should consider the environmental and working conditions behind each parcel","customers","S,U,K"],
  ["2025-06-2","大学语文是否应为必修课","opinion","Students in technical and professional majors often need to explain complex ideas clearly, even if most of their courses do not involve literature","College Chinese should be a required course if it teaches useful skills in reading, writing, and discussion rather than requiring students to memorize facts","a short assignment on how to summarize an article or write a proposal teaches skills that students can use in applications and project work","universities should allow students to work with materials from different fields and take account of the amount of coursework they already have in their majors","a practical course can give all students a common language foundation, and its assessment should reflect what they can actually read, write, and explain","students","I,T,Q"],
  ["2025-06-3","合理使用 AI 辅助学习","opinion","AI can explain a concept, suggest a study plan, or point out a possible problem in a draft, which makes it useful in certain tasks","students should use AI as an aid and stay responsible for checking information and developing their own reasoning","when learning a difficult idea, a student can ask for another explanation, compare it with course materials, and then solve a similar problem without assistance","for assessed work, students should follow university rules, identify when they have used a tool, and avoid submitting an answer they cannot explain","AI is most helpful when it gives students another way to practice while leaving important decisions and final checks in their hands","students","S,T,D"],
  ["2025-12-1","改进学生会工作","proposal","Students have different interests and schedules, so a student union can serve more people by sharing information early and asking what they need","a plan for a common activity calendar and a simple way for students to suggest and help organize new events","the union should publish a monthly calendar with brief descriptions, sign-up limits, and times, and offer both short events and activities that meet regularly","it should also hold an open feedback session each term and reserve some resources for projects proposed by smaller student groups","the union can enrich campus life by measuring which events students actually use and giving more students a chance to contribute ideas and effort","students","P,B,I"],
  ["2026-06-1","机器人在校园中的未来应用","opinion","As robots become more common, universities can consider which routine campus tasks are suitable for a machine and which still require human judgment","campus robots should handle repetitive work, with staff available to help when machines cannot understand a situation","a robot could deliver books between library buildings or guide new students to a service desk, allowing staff to spend more time answering difficult questions","universities should test a device on a small scale before using it widely, and check safety, accessibility, and what information it collects","the most useful campus robots will support everyday services while leaving people in charge of decisions that affect students and staff","staff and students","S,U,D"],
  ["2026-06-3","参加科研项目的必要性与可行性","opinion","Research can teach university students to ask a clear question, look for evidence, and explain how they reached a conclusion","a small research experience is worthwhile for most students, but a requirement is practical only if universities provide enough flexible options","a short team project in a regular course can introduce basic research methods without asking every student to spend a term in a laboratory","for the rule to be feasible, departments need clear expectations, available mentors, and options such as field observation or reviewing published studies for students with different schedules","I would support one manageable project with flexible formats, so students gain experience while universities keep the workload and supervision realistic","students","A,T,B"],
  ["2025-12-2","大学生是否都应学习学术写作","opinion","University students in many subjects need to explain evidence and give reasons for their conclusions, even when they do not plan to become researchers","all students should learn basic academic writing, with examples and assignments adapted to their own subjects","a course can teach students how to build an argument, cite a source, and revise a paragraph after a reader asks for more evidence","to keep the requirement practical, departments could teach these skills through existing courses and use examples from their own fields instead of adding another long examination","a flexible requirement would give students a common foundation while allowing them to practice academic writing for tasks they actually need to complete","students","T,Q,I"]
];
