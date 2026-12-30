#!/usr/bin/env python3
"""Generate TypeScript data for 10 Republic book papers from verified PDF excerpts."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path("/Users/fung/Documents/Work/Coding/Hazels")
DATA = json.loads(Path("/tmp/republic_final.json").read_text())

BOOK_META = {
    "I": {
        "id": "paper-republic-book-i",
        "title": "The Republic, Book I — Justice, rulers, and craft",
        "summary": "Socrates tests definitions of justice against Thrasymachus: whether justice is the interest of the stronger, and how rulers, pilots, and crafts aim at the good of their subjects.",
        "takeaway": "A craft rules for the benefit of what it cares for — not for the private gain of the person holding the office.",
        "chapters": [
            "Who Benefits from Rule",
            "Craft, Skill, and Error",
            "Friends, Enemies, and Harm",
            "Money, Debts, and Happiness",
            "Argument and Folly",
        ],
    },
    "II": {
        "id": "paper-republic-book-ii",
        "title": "The Republic, Book II — The city, Gyges, and the poets",
        "summary": "Glaucon and Adeimantus press Socrates to show justice is good in itself; the ring of Gyges, the origin of a city from needs, and the first censorship of poetic tales appear.",
        "takeaway": "Before educating citizens, the founders must decide which stories about gods and heroes a city may tell.",
        "chapters": [
            "The Challenge of Gyges",
            "Needs and the First City",
            "Poets and Noble Stories",
            "Goods, Evils, and Force",
            "Ready for Guardianship",
        ],
    },
    "III": {
        "id": "paper-republic-book-iii",
        "title": "The Republic, Book III — Music, stories, and guardian training",
        "summary": "Education continues through approved tales, modes, instruments, and habits that shape courage and temperance in the young guardians' souls.",
        "takeaway": "Style, melody, and story are not ornaments — they train the soul before reason can give an account.",
        "chapters": [
            "Tales, Death, and the Gods",
            "Music, Modes, and Instruments",
            "Drink, Taste, and Habit",
            "Souls, Minds, and Anger",
            "Grace and Measure",
        ],
    },
    "IV": {
        "id": "paper-republic-book-iv",
        "title": "The Republic, Book IV — Virtues of city and soul",
        "summary": "Wisdom, courage, temperance, and justice are located in the well-ordered city and mirrored in the three parts of the soul.",
        "takeaway": "Justice is each part doing its own work — in the city and in the soul — without meddling.",
        "chapters": [
            "Unity and the Parts",
            "Courage, Temperance, Wisdom",
            "Appetite, Spirit, and Reason",
            "Pain, Anger, and Conflict",
            "What Is Worse than Injustice",
        ],
    },
    "V": {
        "id": "paper-republic-book-v",
        "title": "The Republic, Book V — Women, community, and kings",
        "summary": "Socrates defends shared education and roles for women guardians, communal family arrangements among guardians, and the philosopher-king paradox.",
        "takeaway": "The city is hardest to accept where private household claims collide with common education and rule.",
        "chapters": [
            "Women as Guardians",
            "Marriage, Birth, and Breeding",
            "Children and Elders",
            "Shared Lands and Offerings",
            "Kings Who Love Wisdom",
        ],
    },
    "VI": {
        "id": "paper-republic-book-vi",
        "title": "The Republic, Book VI — Philosophers and the Good",
        "summary": "The true philosopher is contrasted with popular opinion; the sun analogy and the divided line introduce the Form of the Good as the cause of knowledge and being.",
        "takeaway": "Opinion without knowledge leaves a city blind; the Good is what makes truth knowable.",
        "chapters": [
            "Philosophers versus the Crowd",
            "Ideas and What Is Fixed",
            "Blindness and Abuse of Philosophy",
            "Stars, Plants, and Solid Being",
            "Union under the Good",
        ],
    },
    "VII": {
        "id": "paper-republic-book-vii",
        "title": "The Republic, Book VII — The cave and dialectic",
        "summary": "The cave allegory shows education as a turning of the soul; mathematics and dialectic lead upward from shadows to the brightest region of the intelligible.",
        "takeaway": "Education is not putting sight into blind eyes — it is turning the whole soul toward what is more real.",
        "chapters": [
            "Shadows on the Wall",
            "Turning toward the Light",
            "Geometry and Number",
            "Heavy Toils of Ascent",
            "The Wiser Gaze",
        ],
    },
    "VIII": {
        "id": "paper-republic-book-viii",
        "title": "The Republic, Book VIII — Constitutions in decline",
        "summary": "Timocracy, oligarchy, democracy, and tyranny are traced as successive corruptions of the just city, driven by money, drones, and uncontrolled freedom.",
        "takeaway": "Each regime breeds the soul that will overturn it — especially when drones and unchecked desire multiply.",
        "chapters": [
            "From Aristocracy to Timocracy",
            "Oligarchy and Money",
            "Drones, Honey, and Sting",
            "Democratic Freedom",
            "Exile and the Rise of Tyranny",
        ],
    },
    "IX": {
        "id": "paper-republic-book-ix",
        "title": "The Republic, Book IX — The tyrannical soul",
        "summary": "The tyrant is ranked against royal and other lives; unlawful lusts, dreams, and the composite beast image show why the unjust life is most miserable.",
        "takeaway": "The person who seems most free in appetite is least free in soul.",
        "chapters": [
            "Royal versus Tyrannical",
            "Lusts Let Loose",
            "Dreams and Lawless Desire",
            "Pleasure, Pain, and Ranking Lives",
            "The Inner Beast",
        ],
    },
    "X": {
        "id": "paper-republic-book-x",
        "title": "The Republic, Book X — Imitation and the Myth of Er",
        "summary": "Imitative poetry is judged against truth; the Myth of Er closes with souls choosing lives beneath the spindle of Necessity.",
        "takeaway": "Imitation thrice removed from truth still moves the soul — so the city must judge which poems it admits.",
        "chapters": [
            "Painters and Makers",
            "Poems, Metre, and Comedy",
            "The Soul after Death",
            "The Spindle and the Whorl",
            "Choosing a Life",
        ],
    },
}

ORDER = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]


def esc(s: str) -> str:
    return (
        s.replace("\\", "\\\\")
        .replace("'", "\\'")
        .replace("\n", " ")
        .replace("\r", "")
    )


def clean_sent(s: str) -> str:
    s = re.sub(r"\s+", " ", s).strip()
    # Drop bare page numbers left by the PDF extract (e.g. "a 184 just man")
    s = re.sub(r"\b\d{2,4}\b", "", s)
    s = re.sub(r"\s+", " ", s).strip()
    s = re.sub(r"\s+([,.;:?])", r"\1", s)
    return s


def chapter_for_index(i: int) -> int:
    return i // 4  # 0..4


def emit_paper_words() -> str:
    blocks = []
    selection = []
    titles = []
    for book in ORDER:
        meta = BOOK_META[book]
        words = DATA[book]["words"]
        excerpts = DATA[book]["excerpts"]
        selection.append(
            f"  '{meta['id']}': [\n"
            + "".join(f"    '{w}',\n" for w in words)
            + "  ],"
        )
        titles.append(
            f"  '{meta['id']}': [\n"
            + "".join(f"    '{esc(t)}',\n" for t in meta["chapters"])
            + "  ],"
        )
        entries = []
        for i, w in enumerate(words):
            ch = meta["chapters"][chapter_for_index(i)]
            sent = clean_sent(excerpts[w]["sentence"])
            # Ensure word appears in exemplar as natural casing if all-caps
            if re.search(rf"\b{w}\b", sent) and not re.search(rf"\b{w}\b", sent, re.I):
                pass
            # Convert ALLCAPS game token in sentence to Title/lower for readability while keeping exact match for highlight (case insensitive)
            sent_readable = re.sub(rf"\b{w}\b", w.lower(), sent)
            # But first letter of sentence capitalized
            if sent_readable and sent_readable[0].islower():
                # leave if starts with ellipsis
                if not sent_readable.startswith("…"):
                    sent_readable = sent_readable[0].upper() + sent_readable[1:]
            clue = f"A word from Plato's Republic, Book {book}."
            concept = f"Republic Book {book}: {w.title()}"
            explanation = (
                f"Use this term as Plato's dialogue uses it in Book {book}, "
                f"keeping the surrounding claim intact."
            )
            entries.append(
                f"""    {{
      word: '{w}',
      clueHint: '{esc(clue)}',
      chapterTitle: '{esc(ch)}',
      academicWriting: {{
        concept: '{esc(concept)}',
        explanation: '{esc(explanation)}',
        exemplarSentence: '{esc(sent_readable)}',
        styleTechnique: 'Quoting the Dialogue's Own Framing',
        collocations: ['Book {book}', '{w.lower()}', 'Republic'],
      }},
    }},"""
            )
        blocks.append(
            f"  // Republic Book {book}\n  '{meta['id']}': [\n"
            + "\n".join(entries)
            + "\n  ],"
        )
    return (
        "// --- GENERATED: Plato Republic books I–X ---\n"
        + "\n".join(selection)
        + "\n\n"
        + "\n".join(titles)
        + "\n\n"
        + "\n".join(blocks)
    )


def emit_excerpts() -> str:
    out = ["  // --- GENERATED: Plato Republic shelf excerpts (PDF sentences) ---"]
    for book in ORDER:
        meta = BOOK_META[book]
        words = DATA[book]["words"]
        excerpts = DATA[book]["excerpts"]
        chapters = []
        for c in range(5):
            paras = []
            for w in words[c * 4 : c * 4 + 4]:
                sent = clean_sent(excerpts[w]["sentence"])
                sent = re.sub(rf"\b{w}\b", w.lower(), sent)
                if sent and not sent.startswith("…") and sent[0].islower():
                    sent = sent[0].upper() + sent[1:]
                # Longer shelf note: keep PDF sentence only (accuracy) — no invented methods.
                paras.append(f"      '{esc(sent)}',")
            chapters.append("    [\n" + "\n".join(paras) + "\n    ],")
        out.append(f"  '{meta['id']}': [\n" + "\n".join(chapters) + "\n  ],")
    return "\n".join(out)


def emit_discoveries() -> str:
    lines = []
    for book in ORDER:
        meta = BOOK_META[book]
        pid = meta["id"]
        first = DATA[book]["words"][0]
        lines.append(
            f"""  {{
    id: '{pid}',
    levelNumber: 2,
    wordIndex: 1,
    word: '{first}',
    title: '{esc(meta['title'])}',
    field: 'Philosophy & Classics',
    journal: 'Plato, The Republic (public-domain tr.)',
    journalCategory: 'Journal',
    authors: 'Plato',
    doi: 'republic-book-{book.lower()}',
    openAccessUrl: 'https://www.gutenberg.org/ebooks/1497',
    institution: 'Classical Athens',
    year: -380,
    breakthroughSummary: '{esc(meta['summary'])}',
    keyTakeaway: '{esc(meta['takeaway'])}',
    academicWriting: PAPER_WORDS['{pid}'][0].academicWriting,
    difficulty: 'Core Academic',
    clueHint: PAPER_WORDS['{pid}'][0].clueHint,
  }},"""
        )
    return "\n".join(lines)


Path("/tmp/republic_selection.ts.txt").write_text(emit_paper_words())
Path("/tmp/republic_excerpts.ts.txt").write_text(emit_excerpts())
Path("/tmp/republic_discoveries.ts.txt").write_text(emit_discoveries())
print("wrote /tmp/republic_*.ts.txt")
print("selection words", sum(len(DATA[b]["words"]) for b in ORDER))
