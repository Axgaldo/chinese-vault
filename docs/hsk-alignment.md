# HSK alignment policy

## Target standard

Chinese Vault aims to align future course content as closely as practical with the **current CTI HSK 3.0 examination syllabus (2025 edition, implemented in 2026)**. The app is a pinyin-first learning resource that approaches the standard; it is **not** a complete exam-preparation course and must not claim certification or full syllabus coverage without a separate, verified audit.

Primary references:

- CTI HSK overview and current framework: <https://www.chinesetest.cn/hsk>
- Current syllabus linked by CTI: <https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf>
- CTI HSK 3.0 launch notice: <https://www.chinesetest.cn/news/51336883>

The current framework describes learning outcomes through tasks, topics, vocabulary, grammar and Chinese characters. Future levels should therefore develop connected listening/reading and guided speaking/writing as well as vocabulary recognition. Keep pinyin-first as a product principle; do not treat it as a substitute for character literacy where the syllabus expects it.

## Existing course and legacy data

- The existing `hsk1`, `hsk2` and `hsk3` folders were authored against the **legacy HSK 2.0 vocabulary lists**. Their internal level labels describe that historical course sequence, not verified completion of the corresponding current HSK 3.0 levels.
- `scripts/hsk-data/old-{1,2,3,4}.json`, `src/content/official-hsk.ts` and `src/content/coverage.test.ts` are legacy references. The coverage test checks whether a headword occurs somewhere in the corpus; it does not prove that the word is a standalone entry, taught, retained or mastered.
- `old-4.json` is not a source for the current HSK 3.0 Level 4 syllabus. Do not use it to label a future module “HSK 4” without an explicit legacy designation.
- Existing sectors remain useful as foundations and bridge material. Avoid retroactively describing them as complete current HSK levels.

## Rules for new content

1. Use the current CTI syllabus as the source of truth. Record the syllabus edition and keep source files or mappings with generated data; do not substitute a third-party list without documenting its provenance.
2. Plan each sector against several outcomes: useful vocabulary, grammar in context, a communicative task, and progressively richer connected input. Add character work and output opportunities without abandoning the pinyin-first default.
3. Keep lessons manageable. Introduce a small set of new headwords, recycle them in meaningful sentences and dialogues, and review them after a delay.
4. Treat vocabulary coverage as “taught” only when the item has a deliberate learning/retrieval activity. A substring in a sentence, dialogue or another word is not sufficient evidence.
5. Label the product honestly: “aligned toward HSK 3.0” is appropriate while mapping and skill coverage are incomplete; “complete” or “exam preparation” requires a separate, syllabus-based audit.

## Next steps: bridge and HSK 4

1. **Verified inventory (done 2026-12-16).** Downloaded the CTI syllabus PDF (published 2025-11,
   implemented 2026-07; SHA-256 and page range recorded in `scripts/hsk3-data/PROVENANCE.md`).
   Extracted Level 4: 1000 vocabulary rows (#1001–#2000; 997 unique forms), 441 reading characters,
   7/31/77 topics, 30 task headings and the grammar table (`scripts/hsk3-data/`). `old-4.json` is
   still unused.
2. **Map the existing course (started).** `npm run hsk3:coverage` maps the HSK 4 pilot against the
   verified inventory by exact headword, with a separate contextual-substring signal. Results below.
   The new inventory test lives in `scripts/hsk3-inventory.test.ts`; `src/content/coverage.test.ts`
   stays as the labeled legacy HSK 2.0 reference.
3. **Build the bridge before claiming HSK 4.** Prioritize high-frequency gaps from HSK 3.0 Levels 1–3
   that are prerequisites for Level 4. Add short bridge units where necessary; do not relabel
   S-28–S-38 as current HSK 3.0 Level 3.
4. **Pilot the Level 4 design against the official outcomes.** For each unit, state the vocabulary,
   grammar and communicative task; introduce no more than five new headwords at once, keep lessons
   near or below 30 steps, recycle new words in meaningful builds/dialogues, and increase connected
   reading/listening and guided speaking/writing. Maintain pinyin-first presentation while adding
   optional character recognition and writing.
5. **Audit before publishing.** Have a Mandarin reviewer check pinyin, tone/sandhi, grammar,
   pragmatics and Spanish translations. Run integrity/build/audio checks. Describe the result as
   “aligned toward HSK 3.0 Level 4” until the mapping and skill outcomes have been verified.

## Verified inventory check: pilot vs official Level 4 (2026-12-16)

Run `npm run hsk3:coverage` (add `--details` through `npx tsx scripts/hsk3-coverage.ts --details`)
for the current numbers and lists. Snapshot for the 120-module HSK 4 pilot (1180 entries):

| Classification of the 1000 official Level 4 headwords | Rows | Share |
| --- | ---: | ---: |
| Taught as HSK 4 pilot entry (exact headword) | 969 | 96.9% |
| Defined only in legacy earlier modules | 31 | 3.1% |
| Contextual only in HSK 4 (substring in build/example/dialogue) | 0 | 0.0% |
| Missing from the HSK 4 pilot | 0 | 0.0% |

All 1000 official Level 4 vocabulary rows are now defined in the course (969 HSK 4 entries + 31 in
legacy earlier modules). Progress log: S-74 (`m67`, 10 official words) and batches 1–6
(`batch{1..6}.ts`, 150+150+150+150+150+90 words; final modules m128–m151 / S-135–S-158).
All batches 1–6 have dialogues, grammar notes with examples, and 2 bespoke `build` sentences per
module (enrichment data in `scripts/hsk4-batches/rich/batch{1..6}.rich.json`, regenerated by
`scripts/generate-hsk4-batch.ts`). Remaining before claiming syllabus alignment: fine mapping of
grammar, tasks, topics and character production, plus competent Mandarin review.

- **214 of the 1180 HSK 4 pilot entries are not in the official Level 4 vocabulary list.** Decision
  (2026-12-16): **keep them, do not delete content**; they remain as **ampliación** (pilot extension)
  in the coverage audit and do not count as official Level 4 coverage. A one-off cross-check against
  the full official vocabulary showed 122 are official Level 5 words, 36 are Level 6, 21 are Level 3,
  17 are Level 7–9, 5 are Level 2, 1 is marked Level 5/7–9, and 12 are not listed as headwords (e.g.
  入职, 点菜, 省钱, 取款, 科学家). Treat the pilot as trial material, not as a current Level 4
  vocabulary set.
- **Characters:** 434 of the 441 official Level 4 reading characters (98.4%) occur in HSK 4 entry
  headwords; all 441/441 occur across all course entry headwords. Grammar, tasks and topics have
  not yet been mapped item by item (extracts are in `scripts/hsk3-data/`).
- The existing `hsk: 4` label remains a provisional pilot tag. New content should target the
  verified inventory first (official Level 4 gaps + official tasks/topics/grammar), not open new
  off-list topics. Off-list pilot entries are **kept as ampliación (extension)** and are labeled that
  way in `npm run hsk3:coverage`; no content is removed, but they are not counted as official Level 4
  coverage.

## Pilot status: S-39 to S-158

- `src/content/hsk4/m32.ts` (S-39, “Trabajo y entrevistas”) opened the HSK 4 pilot: ten high-frequency headwords in two five-word lessons plus a review audit, with builds and one Radio dialogue.
- S-40 to S-58 follow the same small pattern (ten headwords, two lessons, one audit, one dialogue) across work, city life, studies, health, personality, nature, food, relationships, money, travel, family, technology, art, sport, language, culture, law, politics and media.
- `src/content/hsk4/m52.ts` (S-59, “Auditoría del nivel 4”) closes the first wave with three mixed review lessons and no new vocabulary, so the corpus can be consolidated without inflating it.
- A second wave (S-60 to S-72, `m53`–`m65`) extends the pilot with emergencies, digital life, diet, errands, banking, construction, neighborhood services, recycling, community, agriculture, cinema, business and wellbeing, using the same lesson/audit/dialogue shape.
- `src/content/hsk4/m66.ts` (S-73, “Auditoría de la oleada 2”) closes the second wave with three mixed review lessons and no new vocabulary.
- `src/content/hsk4/m67.ts` (S-74, “La casa y el alquiler”) opens the inventory-driven phase: ten official Level 4 missing headwords, two lessons, audit and dialogue.
- `src/content/hsk4/batch1.ts` (m68–m82, S-75–S-89) adds 150 official Level 4 missing headwords in 15 modules with drills and audits, generated from `scripts/hsk4-batches/batch1.json`; grammar notes/builds/dialogues for these modules remain pending.
- `src/content/hsk4/batch2.ts` (m83–m97, S-90–S-104) adds another 150 official Level 4 missing headwords with the same accelerated shape from `scripts/hsk4-batches/batch2.json`.
- `src/content/hsk4/batch3.ts` (m98–m112, S-105–S-119) adds a third 150-word official batch (`batch3.json`); its dialogues remain pending.
- `src/content/hsk4/batch4.ts` (m113–m127, S-120–S-134) adds a fourth 150-word official batch (`batch4.json`); its dialogues remain pending.
- `src/content/hsk4/batch5.ts` (m128–m142, S-135–S-149) adds 150 official words (`batch5.json`).
- `src/content/hsk4/batch6.ts` (m143–m151, S-150–S-158) adds the final 90 official words (`batch6.json`), completing all 1000 official Level 4 vocabulary rows across the course.
- Its `hsk: 4` label means “pilot material intended for Level 4”, not verified coverage of the current CTI syllabus. The lesson and module copy state this provisional status.
- Next units should stay small (≤5 new headwords per lesson), recycle these words, and extend the same scenario before moving to a new topic.

## Next iteration: reversible vocabulary cards

The card mechanic is deliberately deferred until the current content corrections are settled.

- **Placement is undecided:** choose Archive, Review or a dedicated study mode after a UX pass; do not duplicate or silently alter the existing SRS queue.
- **Front:** randomly draw a learned vocabulary entry and show Hanzi, pinyin or both. Keep pinyin-first as the default, with a direct control to change the front-script mode.
- **Back:** reveal Hanzi, pinyin, Spanish meaning, audio and—when available—one contextual sentence.
- **Scope filters:** all learned content, a current HSK 3.0 level, selected sectors/modules, or selected lessons. The filter labels must use the documented standard, not imply that legacy sectors are current HSK levels.
- **Open product decision before implementation:** decide whether cards are read-only retrieval practice or feed SRS/accuracy/progress. Do not change scheduling until that behavior is explicitly designed.
- Randomize without repeating a card until the selected pool has been exhausted; let the morador choose session size and front script.
