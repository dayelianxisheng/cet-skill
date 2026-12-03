#!/usr/bin/env python3
"""Export live cet4 MySQL tables as exact SQL wrapped in Markdown.

The output is intentionally split into upload-friendly files.  It is private
local data and must not be committed or pushed.
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "exports"

GROUPS = {
    "CET4_01_EXAM_DATABASE_FULL_SQL.md": {
        "title": "CET-4 试卷题库完整 SQL 文本",
        "description": "包含13张试卷、题目、答案和仔细阅读分析表的真实DDL与INSERT数据。",
        "tables": [
            "exams", "sections", "listening_groups", "passages",
            "matching_paragraphs", "word_bank_entries", "questions", "options",
            "answer_keys", "writing_prompts", "translation_prompts",
            "careful_reading_analysis", "careful_reading_locator_analysis",
        ],
    },
    "CET4_02_LEXICAL_CORE_FULL_SQL.md": {
        "title": "CET-4 词汇核心表完整 SQL 文本",
        "description": "包含来源、主词条、词书归属、释义、词根词缀和词频的真实DDL与INSERT数据。",
        "tables": [
            "lexical_sources", "vocabulary_words", "vocabulary_memberships",
            "vocabulary_translations", "word_morpheme_matches", "word_frequencies",
        ],
    },
    "CET4_03_LEXICAL_EXAMPLES_SYNONYMS_FULL_SQL.md": {
        "title": "CET-4 例句与同义词完整 SQL 文本",
        "description": "包含例句和同义词表的真实DDL与INSERT数据。",
        "tables": ["vocabulary_examples", "vocabulary_synonyms"],
    },
    "CET4_04_LEXICAL_PHRASES_RELATIONS_FULL_SQL.md": {
        "title": "CET-4 短语与关联词完整 SQL 文本",
        "description": "包含短语和关联词表的真实DDL与INSERT数据。",
        "tables": ["vocabulary_phrases", "vocabulary_relations"],
    },
}


def dump_command(tables: list[str], *, no_data: bool = False) -> list[str]:
    flags = [
        "--default-character-set=utf8mb4",
        "--single-transaction",
        "--hex-blob",
        "--skip-comments",
        "--complete-insert",
        "--skip-add-locks",
    ]
    if no_data:
        flags.append("--no-data")
    inner = (
        'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump '
        + " ".join(flags)
        + " -uroot cet4 "
        + " ".join(tables)
    )
    return ["docker", "exec", "cet4_mysql", "sh", "-lc", inner]


def write_dump(path: Path, title: str, description: str, tables: list[str], *, no_data: bool = False) -> None:
    process = subprocess.Popen(dump_command(tables, no_data=no_data), stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    assert process.stdout is not None
    assert process.stderr is not None
    with path.open("wb") as handle:
        heading = (
            f"# {title}\n\n"
            f"> {description}\n>\n"
            "> 来源：本机 Docker 容器 `cet4_mysql` 的 `cet4` 数据库。\n"
            "> 本文件包含真实 SQL 文本；不要把其中的题库或第三方词汇数据公开发布。\n\n"
            "## 包含的表\n\n"
            + "\n".join(f"- `{table}`" for table in tables)
            + "\n\n## SQL\n\n````sql\n"
        )
        handle.write(heading.encode("utf-8"))
        shutil.copyfileobj(process.stdout, handle, length=1024 * 1024)
        handle.write(b"\n````\n")
    stderr = process.stderr.read().decode("utf-8", errors="replace")
    return_code = process.wait()
    if return_code:
        path.unlink(missing_ok=True)
        raise RuntimeError(f"mysqldump failed ({return_code}): {stderr}")


def write_index(paths: list[Path]) -> None:
    rows = []
    for path in paths:
        rows.append(f"| [{path.name}]({path.name}) | {path.stat().st_size:,} bytes |")
    content = """# CET-4 数据库 SQL 文本导出索引

这些文件是从当前 Docker MySQL 实时导出的真实 SQL 文本，不只是结构摘要。

建议给网页版 ChatGPT 的上传顺序：

1. 先上传 `CET4_DATABASE_HANDOFF.md`，让它理解关系和口径；
2. 查询试卷时上传 `CET4_01_EXAM_DATABASE_FULL_SQL.md`；
3. 查询词汇、词根词缀时按需要上传第2—4个词汇文件；
4. 不要一次上传无关的大文件，以免挤占上下文。

| 文件 | 大小 |
|---|---:|
""" + "\n".join(rows) + "\n"
    (OUTPUT_DIR / "README.md").write_text(content, encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--schema-only", action="store_true", help="Export all 23 table DDL only")
    args = parser.parse_args()
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    written = []
    if args.schema_only:
        all_tables = [table for group in GROUPS.values() for table in group["tables"]]
        path = OUTPUT_DIR / "CET4_00_ALL_TABLES_SCHEMA_SQL.md"
        write_dump(
            path,
            "CET-4 数据库23张表完整建表 SQL",
            "仅包含23张表的真实CREATE TABLE、主键、索引和外键，不包含INSERT数据。",
            all_tables,
            no_data=True,
        )
        written.append(path)
    else:
        for filename, group in GROUPS.items():
            path = OUTPUT_DIR / filename
            write_dump(path, group["title"], group["description"], group["tables"])
            written.append(path)
    write_index(sorted(OUTPUT_DIR.glob("CET4_*.md")))
    for path in written:
        print(f"{path}\t{path.stat().st_size}")


if __name__ == "__main__":
    main()
