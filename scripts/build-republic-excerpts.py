#!/usr/bin/env python3
"""Build 20 unique PDF-grounded sentences per Republic book (distinct paragraphs)."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path("/Users/fung/Documents/Work/Coding/Hazels")
existing = set(
    re.findall(r"'([A-Z]{5})'", (ROOT / "hazel-wordle/src/data/paperWords.ts").read_text())
)

# Exactly 20 unique words per book, verified against this PDF translation.
CURATED: dict[str, list[str]] = {
    "I": [
        "RULER", "PILOT", "ENEMY", "DEBTS", "HORSE", "SHEEP", "ERROR", "PEACE",
        "HAPPY", "SKILL", "THIEF", "ARTIST", "TRULY", "FAULT", "FOLLY", "ARGUE",
        "NURSE", "CHEAT", "FLOCK", "FRAUD",
    ],
    "II": [
        "POETS", "HOMER", "NOBLE", "EVILS", "SHOES", "BRAVE", "LYING", "GOODS",
        "GYGES", "FEAST", "EMPTY", "DOORS", "HATED", "HURTS", "TRADE", "STYLE",
        "FORCE", "READY", "TOOLS", "WORST",
    ],
    "III": [
        "DRINK", "GRACE", "VERSE", "BRASS", "SWEET", "NOTES", "PUPIL", "ANGER",
        "GIFTS", "TASTE", "SORTS", "SOULS", "MINDS", "FLUTE", "ALTAR", "BLOOD",
        "RATIO", "DEATH", "LYRES", "ROUND",
    ],
    "IV": [
        "SLAVE", "BEAST", "BOUND", "EQUAL", "MODES", "WATCH", "WHEEL", "PAINS",
        "HEADS", "TERMS", "WORSE", "UNITY", "CAUSE", "PARTS", "ANGRY", "LOWER",
        "KNOWN", "EXIST", "STOUT", "WHITE",
    ],
    "V": [
        "WOMAN", "WIVES", "LOVER", "CHILD", "ELDER", "LANDS", "PRIME", "ALIKE",
        "AWAKE", "BIRTH", "BREED", "NAKED", "CHIEF", "KINGS", "MARRY", "BIRDS",
        "GRANT", "FULLY", "OFFER", "CROWN",
    ],
    "VI": [
        "IDEAS", "BLIND", "SAVED", "FANCY", "ALIEN", "CIVIL", "CLEAN", "PLANT",
        "SOLID", "STARS", "UTTER", "PIECE", "SHORT", "CEASE", "UNION", "FIXED",
        "HARSH", "ABUSE", "QUICK", "ABATE",
    ],
    "VII": [
        "STONE", "PLANE", "RAISE", "LAUGH", "DWELL", "CHARM", "GUESS", "EAGER",
        "GROWS", "HEAVY", "CLOSE", "NIGHT", "STAND", "UPPER", "LEADS", "ARRAY",
        "TOILS", "TRUER", "WISER", "WATER",
    ],
    "VIII": [
        "DRONE", "HONEY", "STING", "TAXES", "EXILE", "MISER", "SPEND", "MUSES",
        "GLORY", "PARTY", "LEVEL", "DRIVE", "FALLS", "RISES", "TOUCH", "PRIZE",
        "RESTS", "SAVES", "MONEY", "ARISE",
    ],
    "IX": [
        "ROYAL", "LUSTS", "LOOSE", "ENJOY", "JUDGE", "KINDS", "LIVES", "POINT",
        "TABLE", "DRAWN", "SPENT", "MAKER", "AGONY", "ACUTE", "ALOUD", "FIGHT",
        "FAILS", "BEARS", "FORTH", "AVOID",
    ],
    "X": [
        "WHORL", "PAINT", "METRE", "POEMS", "COMIC", "DYING", "GAMES", "ALIVE",
        "INNER", "CHOSE", "SIXTH", "SEVEN", "EIGHT", "DRANK", "REINS", "RIVER",
        "TELLS", "FATAL", "AWAIT", "PROVE",
    ],
}

ORDER = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]


def normalize(raw: str) -> str:
    raw = raw.replace("\u00ad", "")
    raw = re.sub(r"=====PAGE \d+=====", "\n\n", raw)
    raw = re.sub(r"https?://\S+", " ", raw)
    raw = re.sub(r"\bIDPH\b", " ", raw)
    raw = re.sub(r"-\s*\n\s*", "", raw)
    for a, b in [("ﬁ", "fi"), ("ﬂ", "fl"), ("ﬀ", "ff"), ("ﬃ", "ffi"), ("ﬄ", "ffl")]:
        raw = raw.replace(a, b)
    raw = re.sub(r"[ \t]+", " ", raw)
    raw = re.sub(r"\n{3,}", "\n\n", raw)
    return raw


def dehyphen_upper(raw: str) -> str:
    return normalize(raw).upper().replace("-", "")


def word_pattern(word: str) -> str:
    """Match exact WORD (not dances/dancing) even if PDF inserts hyphens."""
    body = r"-?".join(re.escape(ch) for ch in word)
    return rf"(?<![A-Za-z]){body}(?![A-Za-z])"


def build_paragraphs(raw: str) -> list[str]:
    """One sentence ≈ one paragraph so each keyword can claim a distinct passage."""
    raw = normalize(raw)
    paras: list[str] = []
    for s in re.split(r"(?<=[.?;:])\s+", raw):
        para = " ".join(s.split())
        if "http" in para.lower():
            continue
        if len(para) >= 40:
            paras.append(para)
    return paras


def sentence_for_word(para: str, word: str, max_len: int = 300) -> str | None:
    pat = word_pattern(word)

    def tidy(text: str) -> str | None:
        # Replace first hyphenated/plain match with the clean game word spelling.
        m = re.search(pat, text, re.I)
        if not m:
            return None
        out = text[: m.start()] + word + text[m.end() :]
        out = " ".join(out.split())
        if not re.search(rf"\b{word}\b", out, re.I):
            return None
        return out[:max_len]

    sents = [" ".join(s.split()) for s in re.split(r"(?<=[.?;:])\s+", para)]
    for s in sents:
        if re.search(pat, s, re.I) and len(s) >= 28:
            cleaned = tidy(s)
            if cleaned:
                return cleaned
    m = re.search(pat, para, re.I)
    if not m:
        return None
    i = m.start()
    a = max(0, i - 110)
    b = min(len(para), i + 170)
    frag = para[a:b].strip()
    if a > 0:
        frag = "…" + frag
    if b < len(para):
        frag = frag + "…"
    return tidy(frag)


def main() -> None:
    # uniqueness checks on curated lists
    flat: list[str] = []
    for b in ORDER:
        assert len(CURATED[b]) == 20, b
        flat.extend(CURATED[b])
    assert len(flat) == len(set(flat)), [w for w in flat if flat.count(w) > 1]
    overlap = set(flat) & existing
    assert not overlap, overlap

    result: dict = {}
    for book in ORDER:
        raw = Path(f"/tmp/book_{book}.txt").read_text()
        paras = build_paragraphs(raw)
        up = dehyphen_upper(raw)
        chosen: list[str] = []
        excerpts: dict = {}
        used_para: set[int] = set()
        used_sent: set[str] = set()

        for w in CURATED[book]:
            assert w in up, f"{book} missing {w}"
            found = None
            for idx, para in enumerate(paras):
                if idx in used_para:
                    continue
                if not re.search(word_pattern(w), para, re.I):
                    continue
                sent = sentence_for_word(para, w)
                if not sent:
                    continue
                if not re.search(rf"\b{w}\b", sent, re.I):
                    continue
                norm = re.sub(r"\s+", " ", sent.strip().lower())
                if norm in used_sent:
                    continue
                found = (idx, sent, norm)
                break
            if not found:
                raise SystemExit(f"No unique paragraph sentence for {book} {w}")
            idx, sent, norm = found
            used_para.add(idx)
            used_sent.add(norm)
            chosen.append(w)
            excerpts[w] = {
                "sentence": sent,
                "paraIndex": idx,
                "paraPreview": paras[idx][:160],
            }

        result[book] = {"words": chosen, "excerpts": excerpts, "paraCount": len(paras)}
        print(book, "ok", len(chosen), "paras", len(paras))

    # final validation
    all_sents = []
    for book, data in result.items():
        sents = [data["excerpts"][w]["sentence"] for w in data["words"]]
        idxs = [data["excerpts"][w]["paraIndex"] for w in data["words"]]
        assert len(set(sents)) == 20, book
        assert len(set(idxs)) == 20, book
        all_sents.extend(sents)
        for w in data["words"]:
            assert re.search(rf"\b{w}\b", data["excerpts"][w]["sentence"], re.I), (book, w)
    assert len(all_sents) == len(set(all_sents))
    Path("/tmp/republic_final.json").write_text(json.dumps(result, indent=2))
    print("OK wrote /tmp/republic_final.json")


if __name__ == "__main__":
    main()
