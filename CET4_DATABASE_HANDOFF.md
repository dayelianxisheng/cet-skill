# CET-4 本地题库数据库交接说明

> 用途：把本文件上传或粘贴给网页版 ChatGPT，使其理解本地 CET-4 题库的数据库结构、数据口径和使用限制。
>
> 生成日期：2026-11-15（Asia/Shanghai）  
> Git 仓库：<https://github.com/dayelianxisheng/cet-skill>  
> 当前提交：`4c88a15f3c7e89a81199a92b0b611b0327195c97`  
> Docker 容器：`cet4_mysql`  
> MySQL 数据库：`cet4`

## 1. 给 ChatGPT 的使用指令

请把本数据库视为用户拥有或明确授权使用的本地学习题库。

1. 不要猜测数据库中不存在的试卷、题目、选项、答案或解析。
2. 查询试卷时先用 `year + month + set_number + exam_type` 确定 `exams.id`。
3. 保留原始题号、段落字母和 `sort_order`。
4. 严格区分：
   - 题库原文；
   - 答案来源；
   - 后续生成的算法分析；
   - 人工复核结果。
5. 如果用户要求“不要看答案和选项”，第一阶段不得读取：
   - `answer_keys`；
   - `options`；
   - `word_bank_entries`。
6. `careful_reading_locator_analysis` 是可复现算法分析，不是官方解析。
7. 词根词缀来源存在机器误切，不得把所有记录当成权威词源学结论。

## 2. 数据库总体情况

当前实时数据库共有 **23 张表**。

- 试卷及专项分析：13张表；
- 词汇、同义词、词根词缀：10张表。

### 2.1 精确行数

| 表名 | 行数 | 作用 |
|---|---:|---|
| `exams` | 42 | 试卷元数据 |
| `sections` | 168 | 每套试卷的写作、听力、阅读、翻译部分 |
| `passages` | 168 | 阅读文章 |
| `questions` | 2310 | 全部客观题题干 |
| `options` | 5880 | 选择题选项 |
| `answer_keys` | 840 | 已有答案及来源 |
| `listening_groups` | 336 | 听力材料分组 |
| `matching_paragraphs` | 522 | 长篇阅读独立段落 |
| `word_bank_entries` | 630 | 选词填空词库 |
| `writing_prompts` | 42 | 写作题目 |
| `translation_prompts` | 42 | 翻译题目 |
| `careful_reading_analysis` | 420 | 仔细阅读题型、证据段、证据句和改写对 |
| `careful_reading_locator_analysis` | 420 | 仔细阅读题干定位分析 |
| `lexical_sources` | 2 | 词汇数据来源及固定提交 |
| `vocabulary_words` | 5598 | 去重词条主表 |
| `vocabulary_memberships` | 16195 | 词条所属词书和顺序 |
| `vocabulary_translations` | 6270 | 词性和释义 |
| `vocabulary_examples` | 25323 | 普通例句与真题例句 |
| `vocabulary_synonyms` | 19085 | 同义词及义项 |
| `vocabulary_phrases` | 40658 | 固定短语 |
| `vocabulary_relations` | 37159 | 派生词和关联词 |
| `word_morpheme_matches` | 5028 | 词根、前缀、后缀匹配 |
| `word_frequencies` | 1557 | 词频信息 |

## 3. 主要表关系

```text
exams
├─ sections
│  ├─ listening_groups
│  ├─ passages
│  │  ├─ questions
│  │  │  ├─ options
│  │  │  ├─ answer_keys
│  │  │  ├─ careful_reading_analysis
│  │  │  └─ careful_reading_locator_analysis
│  │  ├─ matching_paragraphs
│  │  └─ word_bank_entries
│  ├─ writing_prompts
│  └─ translation_prompts
│
lexical_sources
└─ vocabulary_words
   ├─ vocabulary_memberships
   ├─ vocabulary_translations
   ├─ vocabulary_examples
   ├─ vocabulary_synonyms
   ├─ vocabulary_phrases
   ├─ vocabulary_relations
   ├─ word_morpheme_matches
   └─ word_frequencies
```

## 4. 试卷主体表

### 4.1 `exams`

一套试卷一行。

| 字段 | 类型 | 含义 |
|---|---|---|
| `id` | `bigint unsigned` | 主键 |
| `title` | `varchar(200)` | 试卷标题 |
| `year` | `smallint unsigned` | 年份 |
| `month` | `tinyint unsigned` | 月份 |
| `set_number` | `tinyint unsigned` | 第几套 |
| `exam_type` | `varchar(10)` | CET类型 |
| `source_pdf` | `varchar(255)` | PDF来源路径 |
| `source_markdown` | `varchar(255)` | Markdown来源路径 |
| `answers_in_source` | `tinyint(1)` | 原来源是否包含答案 |
| `listening_transcript_in_source` | `tinyint(1)` | 原来源是否包含听力文本 |

建议唯一定位条件：

```sql
SELECT id, title
FROM exams
WHERE exam_type = 'CET4'
  AND year = ?
  AND month = ?
  AND set_number = ?;
```

### 4.2 `sections`

| 字段 | 含义 |
|---|---|
| `id` | 主键 |
| `exam_id` | 外键 → `exams.id` |
| `section_type` | 部分类型 |
| `name` | 部分名称 |
| `sort_order` | 原始顺序 |
| `duration_minutes` | 建议时长 |

### 4.3 `passages`

| 字段 | 含义 |
|---|---|
| `id` | 主键 |
| `exam_id` | 外键 → `exams.id` |
| `section_id` | 外键 → `sections.id` |
| `passage_type` | `banked_cloze`、`matching`、`careful_reading`等 |
| `passage_index` | 同类文章中的第几篇 |
| `title` | 标题 |
| `content_text` | 完整文章正文 |
| `sort_order` | 原始顺序 |

### 4.4 `questions`

| 字段 | 含义 |
|---|---|
| `id` | 主键 |
| `exam_id` | 外键 → `exams.id` |
| `section_id` | 外键 → `sections.id` |
| `listening_group_id` | 听力分组，可为空 |
| `passage_id` | 对应文章，可为空 |
| `question_number` | 原始题号 |
| `question_type` | 题型 |
| `stem_text` | 题干 |
| `sort_order` | 原始顺序 |

### 4.5 `options`

| 字段 | 含义 |
|---|---|
| `id` | 主键 |
| `question_id` | 外键 → `questions.id` |
| `option_label` | A、B、C、D等 |
| `option_text` | 选项文本 |
| `sort_order` | 原始顺序 |

### 4.6 `answer_keys`

| 字段 | 含义 |
|---|---|
| `id` | 自增主键 |
| `question_id` | 唯一外键 → `questions.id` |
| `answer_value` | 答案值，如A/B/C/D |
| `answer_text` | 答案文本 |
| `source` | 答案来源 |
| `confidence` | 置信度 |
| `notes` | 导入和核验说明 |

## 5. 各题型附属表

### 5.1 `listening_groups`

```text
id, exam_id, section_id, group_type, group_number,
title, question_start, question_end, instructions, sort_order
```

### 5.2 `matching_paragraphs`

长篇阅读的A、B、C……段分别保存，避免运行时重新拆段。

```text
id, passage_id, paragraph_label, content_text, sort_order
```

### 5.3 `word_bank_entries`

```text
id, passage_id, option_label, word_text, sort_order
```

### 5.4 `writing_prompts`

```text
id, exam_id, section_id, prompt_text, word_count_min, word_count_max
```

### 5.5 `translation_prompts`

```text
id, exam_id, section_id, instructions, source_text
```

## 6. 仔细阅读分析结构

仔细阅读采用一题三表：

```text
questions
├─ answer_keys
├─ careful_reading_analysis
└─ careful_reading_locator_analysis
```

当前仔细阅读：

- 42套试卷；
- 84篇数据库记录；
- 去重后78篇不同文章；
- 420道题；
- 答案覆盖420/420；
- 题型、证据段和证据句覆盖420/420；
- 定位分析覆盖420/420。

### 6.1 `careful_reading_analysis`

保存已经确认的答案证据。

| 字段 | 含义 |
|---|---|
| `question_id` | 主键、外键 → `questions.id` |
| `question_subtype` | 细节、推断、主旨、态度等 |
| `evidence_paragraph_start` | 证据起始段 |
| `evidence_paragraph_end` | 证据结束段 |
| `evidence_text` | 原文证据句 |
| `paraphrase_pairs_json` | 原文与正确选项的改写对应 |
| `source_url` | 解析来源 |
| `confidence` | 置信度 |
| `notes` | 核验或恢复说明 |
| `created_at` | 创建时间 |
| `updated_at` | 更新时间 |

说明：15个原缺失证据项后来通过解析页的显式原文改写对回配文章段落和句子，`notes` 中有单独说明；不能伪装成原页面直接提供的定位字段。

### 6.2 `careful_reading_locator_analysis`

保存只看题干选择定位词后的分析。

| 字段 | 含义 |
|---|---|
| `question_id` | 主键、外键 → `questions.id` |
| `anchor_text` | 题干硬定位词 |
| `anchor_kind` | `proper`、`number`、`quoted`、`content`、`none` |
| `match_type` | 原词、词形变化、同根词、词典同义等 |
| `matched_text` | 实际匹配内容 |
| `predicted_paragraph` | 算法预测定位段 |
| `evidence_paragraph_start` | 已确认的证据起始段 |
| `evidence_paragraph_end` | 已确认的证据结束段 |
| `paragraph_hit` | 预测段是否落入证据段范围 |
| `sentence_relation` | 本句、前一句、后一句或相隔多句 |
| `manual_synonym_verified` | `1`确认、`0`误判、`NULL`未进入人工候选 |
| `confidence` | 算法置信度 |
| `split_label` | `train`或`test` |
| `algorithm_version` | 当前算法版本 |
| `details_json` | 特征和句子位置明细 |
| `updated_at` | 更新时间 |

### 6.3 仔细阅读统计口径

必须同时区分：

- 原始记录口径：84篇、420题；
- 内容去重口径：78篇、390题。

去重不是删除数据，只是避免相同文章在多个套号中重复出现而被多次加权。

重复组包括：

- 2023年3月第1、2、3套的两篇仔细阅读相同；
- 2022年6月第1套和第3套的两篇仔细阅读相同。

主要结果：

| 指标 | 记录口径 | 去重口径 |
|---|---:|---:|
| 单题证据段未被同篇其他题复用 | 84.29% | 83.59% |
| 一篇五题对应五个不同证据段 | 66.67% | 65.38% |
| 可形成可靠定位句 | 94.29% | 366/390 |
| 答案在定位句本句 | 53.79% | 54.10% |
| 答案在前一句 | 7.07% | 7.10% |
| 答案在后一句 | 14.14% | 13.11% |

定位词同义替换：

- 词典最初产生28个候选；
- 人工逐条复核后确认8题存在关系词同义改写；
- 记录口径：8/420 = 1.90%；
- 去重口径：8/390 = 2.05%；
- 未观察到“整个优质硬定位锚点只能靠同义词找到”的题。

因此做题原则是：

> 优先用具体主体、对象、专名、数字和限定词定位；动作、状态和评价词主要用于语义核验。

## 7. 词汇资源结构

### 7.1 `lexical_sources`

```text
id, source_name, repository_url, commit_sha,
license_status, metadata_json, imported_at
```

当前来源：

1. `Match-Root`
   - URL：<https://github.com/lnkDrop/Match-Root.git>
   - 固定提交：`103df58c17f5600968f8e05c88fc997c50e15dff`
2. `kajweb-dict`
   - URL：<https://github.com/kajweb/dict.git>
   - 固定提交：`3992bcb94c800a2fd38a9fd6ff95b2353e755363`

两个来源在固定提交中都没有找到许可证文件，所以原始第三方数据只保存在本地。

### 7.2 `vocabulary_words`

```text
id, normalized_word, display_word,
uk_phone, us_phone, phone, translation_text
```

`normalized_word` 唯一，用于跨来源去重。

### 7.3 `vocabulary_memberships`

复合主键：`word_id + source_id + book_id`。

```text
word_id, source_id, book_id, word_rank, raw_word_id
```

### 7.4 释义、例句及关系表

```text
vocabulary_translations:
  id, word_id, source_id, pos, translation, row_hash

vocabulary_examples:
  id, word_id, source_id, example_kind,
  example_en, example_cn, metadata_json, row_hash

vocabulary_synonyms:
  id, word_id, source_id, pos, sense, synonym, row_hash

vocabulary_phrases:
  id, word_id, source_id, phrase_en, phrase_cn, row_hash

vocabulary_relations:
  id, word_id, source_id, pos,
  related_word, translation, row_hash
```

### 7.5 `word_morpheme_matches`

```text
id, word_id, source_id,
match_kind,       -- root / prefix / suffix
morpheme,
meaning,
word_definition,
source_row,
row_hash
```

注意：这是上游机器匹配，不等于权威词源分析。

例如数据库中以 `b` 开头的root记录包括：

| root | 上游释义 | 示例匹配 |
|---|---|---|
| `bal` | 长木条，障碍 | balance, balloon |
| `ball` | 抛、舞、球 | ballet |
| `ban` | 长木条，障碍 | band, banquet |
| `bar` | 长木条，障碍 | bare, bark, barrel, barrier, embark |
| `bi` | 生命 | ambition, combine, inhibit, probability等 |
| `bol` | 抛、舞、球 | abolish, bolt, symbol |

其中 `bi → ambition/probability`、`bar → bare` 等很可能是错误切分。使用前必须进行人工词源核验。

### 7.6 `word_frequencies`

复合主键：`word_id + source_id`。

```text
word_id, source_id, frequency,
word_definition, source_row, row_hash
```

## 8. 哪些内容已推送到Git

### 8.1 已直接写入并推送SQL快照的13张表

仓库文件：`data/cet4_with_answers.sql`

```text
answer_keys
exams
listening_groups
matching_paragraphs
options
passages
questions
sections
translation_prompts
word_bank_entries
writing_prompts
careful_reading_analysis
careful_reading_locator_analysis
```

### 8.2 没有把完整数据推送到Git的10张词汇表

```text
lexical_sources
vocabulary_words
vocabulary_memberships
vocabulary_translations
vocabulary_examples
vocabulary_synonyms
vocabulary_phrases
vocabulary_relations
word_morpheme_matches
word_frequencies
```

这些表：

- 已存在于本地Docker MySQL；
- 建表和导入逻辑已推送；
- 可由 `scripts/import_lexical_resources.py --export-data --apply` 重建；
- 原始第三方词汇数据和完整规范化数据未推送，原因是上游没有声明许可证。

因此准确说法是：

> 23张表都能通过已推送代码重建；13张题库表的数据直接包含在SQL快照中，10张词汇表由导入器在本地创建和填充，但第三方词汇数据本身没有随Git推送。

## 9. 常用SQL示例

### 9.1 查询某套试卷两篇仔细阅读

```sql
SELECT
    e.year,
    e.month,
    e.set_number,
    p.passage_index,
    p.title,
    p.content_text
FROM exams e
JOIN passages p ON p.exam_id = e.id
WHERE e.exam_type = 'CET4'
  AND e.year = 2026
  AND e.month = 6
  AND e.set_number = 1
  AND p.passage_type = 'careful_reading'
ORDER BY p.passage_index;
```

### 9.2 查询仔细阅读题干和选项，不读答案

```sql
SELECT
    p.passage_index,
    q.question_number,
    q.stem_text,
    o.option_label,
    o.option_text
FROM exams e
JOIN passages p ON p.exam_id = e.id
JOIN questions q ON q.passage_id = p.id
JOIN options o ON o.question_id = q.id
WHERE e.exam_type = 'CET4'
  AND e.year = ?
  AND e.month = ?
  AND e.set_number = ?
  AND q.question_type = 'careful_reading'
ORDER BY p.passage_index, q.question_number, o.sort_order;
```

### 9.3 查询答案和证据

```sql
SELECT
    q.question_number,
    q.stem_text,
    ak.answer_value,
    ak.answer_text,
    cra.question_subtype,
    cra.evidence_paragraph_start,
    cra.evidence_paragraph_end,
    cra.evidence_text,
    cra.paraphrase_pairs_json
FROM questions q
JOIN answer_keys ak ON ak.question_id = q.id
JOIN careful_reading_analysis cra ON cra.question_id = q.id
WHERE q.passage_id = ?
ORDER BY q.question_number;
```

### 9.4 查询定位分析

```sql
SELECT
    q.question_number,
    q.stem_text,
    la.anchor_text,
    la.anchor_kind,
    la.match_type,
    la.predicted_paragraph,
    la.sentence_relation,
    la.manual_synonym_verified,
    la.confidence
FROM questions q
JOIN careful_reading_locator_analysis la ON la.question_id = q.id
WHERE q.passage_id = ?
ORDER BY q.question_number;
```

### 9.5 查询以b开头的词根

```sql
SELECT
    m.morpheme,
    m.meaning,
    COUNT(*) AS matched_words,
    GROUP_CONCAT(
        DISTINCT w.display_word
        ORDER BY w.display_word
        SEPARATOR ', '
    ) AS examples
FROM word_morpheme_matches m
JOIN vocabulary_words w ON w.id = m.word_id
WHERE m.match_kind = 'root'
  AND LOWER(m.morpheme) LIKE 'b%'
GROUP BY m.morpheme, m.meaning
ORDER BY m.morpheme, m.meaning;
```

## 10. 重要限制

1. `information_schema.TABLES.TABLE_ROWS` 对InnoDB是估算值；需要精确数量时使用 `SELECT COUNT(*)`。
2. 同一篇文章可能登记在不同套号中。统计数据库记录时不去重；研究不同材料规律时同时给出去重结果。
3. `answer_keys.source` 才是答案来源，不要根据PDF文件名自行假设来源。
4. 仔细阅读420题答案中：
   - 65题来自旧版本地数据库；
   - 355题来自经过题干和A—D选项逐项匹配的解析网页。
5. `paraphrase_pairs_json` 主要描述“原文证据→正确选项”的改写，不等于“题干定位词→原文”的同义替换率。
6. 词典同义词必须结合词性和语境消歧；不能把 `quarter→room` 一类多义词匹配当成有效定位同义词。
7. 本文件仅描述数据库结构和统计口径，不包含完整真题正文、选项或第三方词汇数据。

## 11. 相关仓库文件

```text
SKILL.md
references/careful-reading-local-corpus.md
references/paragraph-matching-local-corpus.md
references/paragraph-matching-output-contract.md
data/cet4_with_answers.sql
data/careful_reading_statistics.json
data/careful_reading_locator_statistics.json
data/lexical/README.md
scripts/import_lexical_resources.py
scripts/analyze_careful_reading.py
scripts/analyze_careful_reading_locators.py
scripts/complete_careful_reading_evidence.py
scripts/update_corpus_dump_tables.py
```

## 12. 推荐给网页版 ChatGPT 的提问方式

上传本文件后，可使用以下提示：

```text
请先阅读这份数据库交接说明。后续回答必须区分原始题库、答案来源、算法标注和人工复核。

如果我要求设计SQL，请使用文档中的真实表名和字段，不要虚构字段。
如果我要求统计仔细阅读，请同时说明使用420条记录口径还是390题去重口径。
如果我要求做无答案训练，不得读取answer_keys；如果还要求不看选项，也不得读取options。
如果信息不足，请指出需要查询哪张表，不要猜测。
```

## 13. 配套的真实 SQL 文本文件

本交接文档只负责解释数据库。真实 `CREATE TABLE` 和 `INSERT` 内容另存于本地 `exports/`：

```text
exports/CET4_00_ALL_TABLES_SCHEMA_SQL.md
exports/CET4_01_EXAM_DATABASE_FULL_SQL.md
exports/CET4_02_LEXICAL_CORE_FULL_SQL.md
exports/CET4_03_LEXICAL_EXAMPLES_SYNONYMS_FULL_SQL.md
exports/CET4_04_LEXICAL_PHRASES_RELATIONS_FULL_SQL.md
```

这些导出文件包含本地授权题库或未声明许可证的第三方词汇数据，只供个人上传分析，已通过 `.gitignore` 排除，不能push。
