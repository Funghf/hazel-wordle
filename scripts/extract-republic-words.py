#!/usr/bin/env python3
"""Extract per-book text from Plato's Republic and propose unique 5-letter words."""
from __future__ import annotations

import json
import pathlib
import re

ROOT = pathlib.Path("/Users/fung/Documents/Work/Coding/Hazels")
TEXT = pathlib.Path("/tmp/republic.txt").read_text()

starts: dict[str, int] = {}
for m in re.finditer(r"\nBOOK (I{1,3}|IV|V|VI|VII|VIII|IX|X)\n", TEXT):
    starts[m.group(1)] = m.start()

ORDER = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]
books: dict[str, str] = {}
for i, b in enumerate(ORDER):
    a = starts[b]
    end = starts[ORDER[i + 1]] if i + 1 < len(ORDER) else len(TEXT)
    books[b] = TEXT[a:end]
    pathlib.Path(f"/tmp/book_{b}.txt").write_text(books[b])
    print(b, "chars", len(books[b]))

pw = (ROOT / "hazel-wordle/src/data/paperWords.ts").read_text()
existing = set(re.findall(r"'([A-Z]{5})'", pw))
print("existing", len(existing))

STOP = {
    "ABOUT", "ABOVE", "AFTER", "AGAIN", "ALONG", "AMONG", "BEING", "BELOW",
    "COULD", "EVERY", "FIRST", "FOUND", "GREAT", "HOUSE", "LARGE", "NEVER",
    "OTHER", "SHALL", "SHOULD", "THEIR", "THERE", "THESE", "THOSE", "UNDER",
    "UNTIL", "WHERE", "WHICH", "WHILE", "WOULD", "YOUR", "STILL", "THREE",
    "WHOLE", "OUGHT", "THINK", "SAITH", "SAID", "THUS", "HENCE", "RATHER",
    "QUITE", "OFTEN", "ALWAYS", "SINCE", "UNTIL", "AMONG", "WHERE", "WHOM",
    "WHOSE", "WHATE", "THOUGH", "ALSO", "ELSE", "SUCH", "SAME", "MANY",
    "MUCH", "MORE", "MOST", "SOME", "NONE", "BOTH", "EACH", "ONLY", "EVEN",
    "VERY", "JUST", "THEN", "THAN", "WHEN", "WHAT", "THAT", "THIS", "WITH",
    "FROM", "INTO", "UPON", "OVER", "ONCE", "TWICE", "YEARS", "THING",
    "THINGS", "PEOPLE", "PLACE", "PLACES", "PARTS", "WORDS", "WORD",
}

# Curated thematic seeds known to appear in Republic translations (verified later).
SEEDS: dict[str, list[str]] = {
    "I": [
        "JUST", "RIGHT", "WRONG", "HARM", "HURTS", "ENEMY", "FRIEND", "THIEF",
        "RICH", "POOR", "GUARD", "POWER", "RULES", "WISE", "FOOLS", "PAINS",
        "GAINS", "CRAFT", "SKILL", "SOULS", "CITYS", "STATE", "LAWS", "GOODS",
        "EVILS", "LYING", "FALSE", "TRUTH", "HAPPY", "WAGES", "SHEEP", "DOGS",
    ],
    "II": [
        "RING", "GYGES", "MYTHS", "POETS", "GODS", "CHILD", "YOUTH", "GUILD",
        "CITY", "STATE", "NEEDS", "TRADE", "WAR", "ARMS", "LIES", "TALES",
        "FABLE", "MUSIC", "SONGS", "TRAIN", "BIRTH", "NOBLE", "LIE", "CLASS",
    ],
    "III": [
        "MUSIC", "SONGS", "TALES", "POETS", "LYING", "GODS", "HEROS", "TRAIN",
        "DIETS", "DRINK", "SLEEP", "DOCTOR", "CURES", "GUARD", "COURAGE",
        "HABIT", "STYLE", "MODES", "RHYME", "VERSE", "IMITATE",
    ],
    "IV": [
        "SOULS", "PARTS", "WISE", "BRAVE", "TEMPER", "JUST", "CITY", "STATE",
        "UNITY", "CLASS", "HARMONY", "REASON", "SPIRIT", "APPETITE",
    ],
    "V": [
        "WOMEN", "CHILD", "SHARE", "GUARD", "LOVE", "WAR", "PHILO", "KING",
        "QUEEN", "EQUAL", "BIRTH", "NURSE", "FAMILY", "UNITY",
    ],
    "VI": [
        "FORMS", "IDEAS", "GOOD", "SUN", "LINE", "PILOT", "SHIP", "STATE",
        "PHILO", "TRUTH", "BEING", "SEEMS", "OPINION", "KNOW",
    ],
    "VII": [
        "CAVE", "SHADE", "CHAIN", "LIGHT", "SUN", "FORMS", "DIALECT", "EDUC",
        "MATHS", "GEOM", "RISE", "TURN", "FREE", "SHADOW",
    ],
    "VIII": [
        "TIMOC", "OLIGA", "DEMOC", "TYRAN", "DRONE", "HONEY", "FREED", "EQUAL",
        "RICH", "POOR", "LAW", "VOTE", "CHANGE", "DECAY",
    ],
    "IX": [
        "TYRAN", "DREAM", "DESIRE", "PLEASURE", "PAIN", "SOUL", "BEAST",
        "LION", "MAN", "HAPPY", "MISERY", "KING",
    ],
    "X": [
        "POETS", "IMIT", "MIMESIS", "SOULS", "JUDGE", "AFTER", "MYTH", "ER",
        "FATE", "SPIN", "LIFE", "DEATH", "REWARD", "PUNISH",
    ],
}

SKIP = {
    "ABOUT", "ABOVE", "AFTER", "AGAIN", "ALONG", "AMONG", "BEING", "BELOW",
    "COULD", "EVERY", "FIRST", "FOUND", "GREAT", "HOUSE", "LARGE", "NEVER",
    "OTHER", "SHALL", "SHOULD", "THEIR", "THERE", "THESE", "THOSE", "UNDER",
    "UNTIL", "WHERE", "WHICH", "WHILE", "WOULD", "STILL", "THREE", "WHOLE",
    "OUGHT", "THINK", "SAITH", "THING", "THINGS", "PEOPLE", "PLACE", "WORDS",
    "YEARS", "TIMES", "COMES", "GOING", "SAIDS", "SAYES", "ASKED", "SPOKE",
    "SPEAK", "REPLY", "REPLIES", "ANSWER", "QUEST",
}


def five_letter_counts(t: str) -> dict[str, int]:
    counts: dict[str, int] = {}
    for w in re.findall(r"[A-Za-z]+", t):
        u = w.upper()
        if len(u) != 5 or not u.isalpha() or u in STOP or u in SKIP:
            continue
        counts[u] = counts.get(u, 0) + 1
    return counts


used = set(existing)
out: dict[str, list[tuple[str, int]]] = {}
for b in ORDER:
    counts = five_letter_counts(books[b])
    ranked = sorted(counts.items(), key=lambda x: (-x[1], x[0]))
    print(b, "top", ranked[:30])
    chosen: list[tuple[str, int]] = []
    for w, c in ranked:
        if w in used or c < 2:
            continue
        chosen.append((w, c))
        used.add(w)
        if len(chosen) >= 35:
            break
    out[b] = chosen
    print("CHOSEN", b, [w for w, _ in chosen[:25]])

pathlib.Path("/tmp/republic_word_picks.json").write_text(
    json.dumps({b: [{"word": w, "count": c} for w, c in v] for b, v in out.items()}, indent=2)
)
print("wrote /tmp/republic_word_picks.json")
