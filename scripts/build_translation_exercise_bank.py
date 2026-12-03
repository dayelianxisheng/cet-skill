"""Build the local translation exercises from the checked bilingual corpus."""

import argparse
import json
import random
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web/translation-phrase-trainer"
EXPORTS = ROOT / "exports/cet4-translation"
HEAD = r"^### (\d{4}) 年 (\d+) 月第 (\d+) 套\n"
TOKEN = re.compile(r"[A-Za-z]+(?:['’][A-Za-z]+)?")
ADVERB = r"(?:not|also|already|almost|always|actively|actually|commonly|completely|continuously|effectively|eventually|generally|gradually|greatly|highly|just|likely|long|mainly|more|never|normally|often|only|once|originally|particularly|recently|rapidly|really|simply|since|sometimes|steadily|still|strongly|substantially|then|therefore|typically|usually|widely|yet|\w+ly)\s+"
PARTICIPLE = (
    r"(?:been|begun|become|bought|brought|built|chosen|come|done|fallen|found|given|gone|grown|had|heard|held|"
    r"kept|known|led|left|lost|made|met|paid|put|read|risen|run|said|seen|sent|shown|sold|spent|stood|taken|"
    r"taught|thought|told|understood|won|worn|written|\w{3,}ed)\b"
)
PROGRESS = (
    r"(?:becoming|beginning|bringing|building|changing|choosing|considering|continuing|declining|developing|dying|"
    r"enjoying|facing|falling|getting|growing|improving|increasing|investing|learning|leaving|living|"
    r"losing|making|moving|opening|planning|producing|promoting|putting|reducing|rising|running|"
    r"spending|starting|studying|taking|thinking|trying|using|waiting|working|writing)\b"
)
AUXILIARY = [
    ("future", rf"\bwill\s+(?:{ADVERB})*[a-z]+\b"),
    ("modal", rf"\b(?:can|could|may|might|must|should|would)\s+(?:{ADVERB})*[a-z]+\b"),
    ("pastPerfect", rf"\bhad\s+(?:{ADVERB})*{PARTICIPLE}"),
    ("perfect", rf"\b(?:has|have)\s+(?:{ADVERB})*{PARTICIPLE}"),
    ("presentContinuous", rf"\b(?:is|are|am)\s+(?:{ADVERB})*{PROGRESS}"),
    ("pastContinuous", rf"\b(?:was|were)\s+(?:{ADVERB})*{PROGRESS}"),
    ("past", r"\b(?:was|were|did|had)\b"),
    ("present", r"\b(?:am|is|are|does|do|has|have)\b"),
]
# Finite forms occurring in the bilingual references. Auxiliaries take precedence.
PRESENT = """
accounts accept achieve advise allow attaches attract believe benefit begin boost
build buy cause celebrate choose claim come consists contain continues contribute
covers create dates depend describe develop differ discuss divide drives eat
embodies empties encourages ends enhances enjoy enter equal exceed exercise
expand expect experience explain face fall favor feel find flows follow form gain
give go grow happen help hold identify improve include increase indicate intend
involve know lay lead learn leave like limit live look maintain make mark matter
mean meet need note observe occupy offer originates pay perform play point prefer
prepare presents prevent produce promote protect prove provide put rank reach read
recognize reduce reflect regard relate relieve remain represent require result
return rise run save say see seek sell share show start stop study suggest support
take taste think trade train translate turn use vary visit want welcome work write
accounts achieves affects allows applies attracts belongs benefits brings builds
causes celebrates changes chooses comes comes compares conducts connects consists
contains continues contributes depends describes develops differs divides does
enables encourages enjoys enters equals exceeds expands expects explains faces falls
favors feels finds follows forms gains gives goes grows happens helps holds improves
includes increases indicates involves knows lasts leads learns leaves likes limits
lives looks maintains makes marks matters means meets needs notes offers opens
opposes originates pays plays points prefers prepares prevents produces promotes
protects proves provides puts ranks reaches recognizes reduces refers reflects
regards remains represents requires results returns rises runs saves says seems sells
serves shows starts strengthens suggests supports takes tastes teaches tells thinks
turns uses varies visits wants welcomes works plans covers suits split cost costs
resemble resembles specializes treats treatment travels travel boosts discourages
obeys relies lies lie creates respects explores explores organizes follows organize
""".split()
PAST = """
accepted achieved added adopted advised agreed allowed announced appeared applied
appointed argued arrived asked attached attracted became became began believed
benefited blocked bought brought built called carried caused changed chose claimed
closed collected combined compared completed conducted connected considered contained
continued contributed covered created cut decided declined decreased defined delivered
demonstrated depended described designated developed died discovered discussed
divided dropped earned encouraged ended entered established estimated exceeded
expanded expected explained expressed faced failed fell felt finished found founded
gained gave got graduated grew happened helped held improved included increased
indicated introduced invented invested joined kept killed knew laid launched learned
learnt led left lived located looked lost made marked meant met moved needed
noted occurred offered opened opposed ordered organized originated overcame overtook
passed paid picked planned played pointed placed practiced preferred prepared
presented prevented produced promoted proposed protected proved provided published
pulled reached read realized received recognized recommended recorded reduced
referred reflected remained removed replaced reported represented required resulted
resumed returned revealed rose ran said saved saw seemed selected sent served
shipped showed signed slowed sold spoke spread spent stood started stopped studied
suggested supplied supported suspended taught took told traveled treated tried turned
used visited voted waited wanted went won worked wrote picked lacked replaced
celebrated transferred invested exceeded reserved punished achieved recognized
established transported settled rested belonged performed arranged invited listed
""".split()
FINITE = [(kind, re.compile(pattern, re.I)) for kind, pattern in AUXILIARY]
VERB = {word: "present" for word in PRESENT}
VERB.update({word: "past" for word in PAST})
VERB.update({"suggest": "present", "suggests": "present", "suggested": "past", "continue": "present"})
REASONS = {
    "future": "这个参考谓语用 will 加动词原形，表达将来的行动或结果。",
    "modal": "这里出现情态动词，后面接动词原形。",
    "pastPerfect": "参考谓语用 had 加过去分词，把这件事放在另一个过去时间之前。",
    "perfect": "参考谓语用 has 或 have 加过去分词，把过去的动作和现在的情况连起来。",
    "presentContinuous": "这处用现在时的 be 加动词 -ing，表达现在正在发生的变化。",
    "pastContinuous": "这处用 was 或 were 加动词 -ing，表达当时正在进行的动作。",
    "past": "看参考主干中加框的谓语，它用过去式，或用过去时的助动词。",
    "present": "看参考主干中加框的谓语，它用动词的现在式。注意主语的单复数。",
}
SPLIT_REFERENCES = {
    "2014123-7": "These bamboo-eating animals face many threats.",
    "2014123-8": "Therefore, ensuring their survival is more important than ever.",
    "2015061-5": "China is currently one of the world's largest exporters. It is attracting substantial foreign investment.",
    "2015061-6": "At the same time, it is investing billions of dollars overseas.",
    "2015062-6": "China has quite a few shopping days like this.",
    "2015062-7": "It is therefore hardly surprising that the courier industry is expanding in China.",
    "2019121-7": "Many older people still help look after their grandchildren.",
    "2019121-8": "Young couples make time to visit their parents, especially during major festivals such as the Spring Festival and the Mid-Autumn Festival.",
    "2022061-2": "When he returned home, he said to his family, “I'm exhausted today!”",
    "2022061-3": "But I've finally made the seedlings grow taller all at once.",
}


def get_inline(source, name):
    regex = r'<script type="application/json" id="' + name + r'">(.*?)</script>'
    return json.loads(re.search(regex, source, re.S)[1])


def original_references(path):
    source = path.read_text(encoding="utf-8")
    records = {}
    for year, month, form, chinese, english in re.findall(
        HEAD + r"\n([^\n]+)\n\n([^\n]+)", source, re.M
    ):
        records[year + month.zfill(2) + form] = (chinese, english.replace("**", ""))
    return records


def sentence_rows(path):
    source = path.read_text(encoding="utf-8")
    blocks = re.split(HEAD, source, flags=re.M)[1:]
    for i in range(0, len(blocks), 4):
        year, month, form, body = blocks[i:i+4]
        pid = year + month.zfill(2) + form
        rows = re.findall(r"^\| (\d+) \| (.*?) \| (.*?) \| \d+/\d+ \| \d+/\d+ \| (?:通过|需额外词块) \|$", body, re.M)
        yield pid, [(f"{pid}-{idx}", cn.replace(r"\|", "|"), en.replace(r"\|", "|")) for idx, cn, en in rows]


def cue_for(english):
    # Ask for the form of a named verb in the reference. This works even when
    # different clauses in the original require different tenses.
    for kind, rx in FINITE:
        for match in rx.finditer(english):
            before = english[max(0, match.start()-5):match.start()].lower()
            if kind == "present" and (before.endswith("to ") or before.endswith("'t ")):
                continue
            return kind, match.start(), match.end()
    words = list(TOKEN.finditer(english))
    for i, token in enumerate(words):
        word = token[0].lower()
        previous = words[i-1][0].lower() if i else ""
        if word in VERB and previous not in ("to", "the", "a", "an", "of", "for", "by", "their", "its", "our", "your", "my", "can"):
            return VERB[word], token.start(), token.end()
    return None


def strip_meta(english):
    return re.sub(r"^（与上一句合译）\s*", "", english)


def core_with_cue(english):
    pieces = re.split(r"(?<=[.!?])\s+(?=[A-Z\"“])", english)
    for piece in pieces:
        cue = cue_for(piece)
        if cue:
            return piece, cue
    return english, cue_for(english)


def compare_words(s):
    return {m[0].lower() for m in TOKEN.finditer(s) if len(m[0]) > 4}


def build(head_overrides, diagnostic=False):
    curated = (WEB / "index.html").read_text(encoding="utf-8")
    hand = {q["id"]:q for q in get_inline(curated, "exercises")}
    hand_titles = {}
    for passage in get_inline(curated, "passages"):
        hand_titles[passage["id"]] = passage["title"]
        hand.update((q["id"], q) for q in passage["questions"] if isinstance(q, dict))
    originals = original_references(EXPORTS / "77篇逐篇译文与短语树覆盖核查.md")
    samples = list(sentence_rows(EXPORTS / "四级翻译逐句覆盖明细.md"))
    assert len(samples) == 77 and sum(len(rows) for _, rows in samples) == 419
    cores = {}
    unresolved = []
    for pid, rows in samples:
        for qid, cn, raw in rows:
            if qid in hand:
                assert cn == hand[qid]["text"], qid
                continue
            english = SPLIT_REFERENCES.get(qid, strip_meta(raw))
            if qid in head_overrides:
                kind, verb = head_overrides[qid]
                core = next((p for p in re.split(r"(?<=[.!?])\s+(?=[A-Z\"“])", english) if re.search(r"\b"+re.escape(verb)+r"\b",p,re.I)), None)
                if core is None:
                    raise ValueError((qid,verb,english))
                m = re.search(r"\b"+re.escape(verb)+r"\b",core,re.I)
                cue = (kind,m.start(),m.end())
            else:
                core, cue = core_with_cue(english)
            if not cue:
                unresolved.append((qid, cn, english))
                continue
            kind, a, b = cue
            cores[qid] = (core, kind, a, b, english, raw.startswith("（与上一句合译）") and qid not in SPLIT_REFERENCES)
    if diagnostic:
        for row in unresolved:
            print(json.dumps(row, ensure_ascii=False))
        print("resolved",len(cores),"unresolved",len(unresolved))
        return
    if unresolved:
        raise ValueError(f"Need verb forms for {len(unresolved)} sentences: {[row[0] for row in unresolved]}")
    bank = []
    for pid, rows in samples:
        original, reference = originals[pid]
        assert "".join(s for _,s,_ in rows) == original, pid
        items = []
        for qid, cn, _ in rows:
            if qid in hand:
                items.append(qid)
                continue
            core, kind, a, b, english, merged = cores[qid]
            own_words = compare_words(core)
            # Use other authentic core clauses as distractors. Avoid variations
            # of the same subject, so we do not reject a valid alternate translation.
            pool = sorted([
                alt for key, (alt, mode, *_rest) in cores.items()
                if key[:6] != qid[:6] and mode == kind and alt != core and
                len(alt.split()) >= 4 and len(own_words & compare_words(alt)) <= 1
            ])
            if len(set(pool)) < 3:
                pool = sorted({
                    alt for key, (alt, *_rest) in cores.items()
                    if key[:6] != qid[:6] and alt != core and len(own_words & compare_words(alt)) <= 1
                })
            pool = sorted(set(pool), key=lambda alt:abs(len(alt.split())-len(core.split())))[:25]
            rng = random.Random(qid)
            assert len(pool) >= 3, qid
            items.append({
                "id":qid, "text":cn, "focus":"", "reference":english,
                "options":[core, *rng.sample(pool,3)],
                "tip":"把参考表达和原句的主体、动作、限定对应起来。" + ("这一句和相邻句合译，请结合上下文核对。" if merged else ""),
                "tense":{"kind":kind, "target":f"判断参考主干里的「{core[a:b]}」",
                         "verb":core[a:b],"reason":REASONS[kind]},
                "backbone":core, "mode":"match",
            })
        bank.append({"id":pid,"text":original,"reference":reference,"title":hand_titles.get(pid,""),"questions":items})
    return bank


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--diagnose", action="store_true")
    args=parser.parse_args()
    overrides=json.loads((WEB / "verb-overrides.json").read_text(encoding="utf-8"))
    result=build(overrides, args.diagnose)
    if result is not None:
        output=WEB / "full-bank.js"
        output.write_text("const translationFullBank = " + json.dumps(result, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
        print(f"{len(result)} passages, {sum(len(p['questions']) for p in result)} sentences")
