# HSK 3.0 Level 4 inventory — provenance

These files are derived from the official CTI **HSK 3.0 Test Syllabus** (`HSK 考试大纲 —
Syllabus for the Chinese Proficiency Test`), marked on its cover **published 2025-11,
implemented 2026-07** by 中外语言交流合作中心.

## Source

- Official HSK overview (links the PDF): <https://www.chinesetest.cn/hsk>
- Official syllabus page: <https://www.chinesetest.cn/syllabus>
- Syllabus PDF URL:
  <https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf>
- Downloaded: 2026-12-16
- File size: 4,943,759 bytes
- SHA-256: `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`

The PDF itself is **not committed** (no binaries in Git). The derived files above are checked in;
re-download the PDF and check the hash before relying on or re-extracting this inventory.

## Extracted Level 4 sections

Printed page numbers are the numbers on the PDF pages; PDF page numbers are the file positions
(printed page + 3 for this document after the cover and table of contents).

| Component | Printed pages | PDF pages | Derived file |
| --- | --- | --- | --- |
| Tasks | 18–28 | 21–31 | `level4-tasks.txt` (30 task headings) |
| Topics | 63–65 | 66–68 | `level4-topics.txt` (7 / 31 / 77 topics) |
| Vocabulary | 102–126 | 105–129 | `level4-vocabulary.json` (1000 rows, #1001–#2000) |
| Characters (认读字) | 358–360 | 361–363 | `level4-characters.json` (441 characters, #1–#441) |
| Grammar | 392–394 | 395–397 | `level4-grammar.txt` |

## Extraction method

Text was extracted with Python `pdfplumber`. Watermark glyphs are 66.1 pt `SimSun` characters;
filtering them out before extraction removed the interleaved 际/国/考/汉 watermark letters from
the text. Vocabulary rows were parsed by table column x-position; character numbers were parsed
with `(\d+)\.\s*([\u3400-\u9fff])` and sorted by `no`. Tasks, topics and grammar are cleaned raw
text (reading order may interleave table columns); only vocabulary and characters are structured
JSON.

Source quirks preserved as-is:

- Six vocabulary rows have **no part of speech** in the official PDF: `此次` (#1100), `打招呼`
  (#1120), `开玩笑` (#1419), `零下` (#1479), `能否` (#1531), `十字路口` (#1658). Their `pos` is `""`.
- Homograph superscript markers are stored in `homograph` (`乘1`, `等2`, `两2`, `生1`, `生2`, `省1`,
  `为1`, `之1`, `转机1`, `作为1`); `word` is the plain headword. `重`, `空` and `生` occur twice as
  headwords with different entries and must be matched carefully.
- Pinyin keeps official spacing and apostrophes (`dá’àn`, `shú/shóu`, `dǎ zhāohu`, `líng xià`).
- `level` is the raw level column (mostly `"4"`, plus cross-level notes such as `"4（5）"`).

## Use

`npm run hsk3:coverage` (or `npx tsx scripts/hsk3-coverage.ts [--details]`) compares the HSK 4
pilot (`hsk: 4`) against `level4-vocabulary.json` and `level4-characters.json`. The numbers are a
pilot audit, not a claim of current-syllabus coverage or mastery.
