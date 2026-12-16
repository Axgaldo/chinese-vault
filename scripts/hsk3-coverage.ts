/**
 * HSK 3.0 Level 4 coverage audit (provisional pilot).
 *
 * Compares the course's HSK 4 pilot (modules with `hsk: 4`) against the
 * official CTI HSK 3.0 Level 4 inventory extracted from the 2025-11 syllabus
 * (see scripts/hsk3-data/PROVENANCE.md). It is an exact-headword mapping and
 * a separate contextual (substring) signal; it does not prove mastery.
 *
 * Usage:
 *   npx tsx scripts/hsk3-coverage.ts            summary
 *   npx tsx scripts/hsk3-coverage.ts --details  full missing/extras lists
 */

import { readFileSync } from 'node:fs'
import { modules } from '../src/content'
import { DIALOGUES } from '../src/lib/dialogues'

interface SyllabusWord {
  no: number
  word: string
  pinyin: string
  pos: string
  level: string
  page: number
  homograph?: string
}

interface SyllabusChar {
  no: number
  char: string
}

const words = JSON.parse(
  readFileSync(new URL('./hsk3-data/level4-vocabulary.json', import.meta.url), 'utf-8'),
) as SyllabusWord[]
const chars = JSON.parse(
  readFileSync(new URL('./hsk3-data/level4-characters.json', import.meta.url), 'utf-8'),
) as SyllabusChar[]

const details = process.argv.includes('--details')

const hsk4Modules = modules.filter((m) => m.hsk === 4)
const hsk4ModuleIds = new Set(hsk4Modules.map((m) => m.id))
const hsk4Entries = hsk4Modules.flatMap((m) =>
  m.entries.map((entry) => ({ entry, module: m })),
)
const earlierEntries = modules.filter((m) => m.hsk !== 4).flatMap((m) => m.entries)

const hsk4Headwords = new Set(hsk4Entries.map(({ entry }) => entry.hanzi))
const earlierHeadwords = new Set(earlierEntries.map((entry) => entry.hanzi))

/** Real HSK 4 sentences only: builds + grammar examples + dialogues. */
function hsk4Corpus(): string {
  const parts: string[] = []
  for (const m of hsk4Modules) {
    for (const lesson of m.lessons) {
      for (const step of lesson.steps) {
        if (step.type === 'build') parts.push(step.sentence.hanzi)
      }
      for (const note of lesson.notes) {
        for (const ex of note.examples) parts.push(ex.hanzi)
      }
    }
  }
  for (const d of DIALOGUES) {
    if (!hsk4ModuleIds.has(d.sector)) continue
    for (const line of d.lines) parts.push(line.hanzi)
  }
  return parts.join('\n')
}

const corpus = hsk4Corpus()

const taught = words.filter((w) => hsk4Headwords.has(w.word))
const earlierOnly = words.filter((w) => !hsk4Headwords.has(w.word) && earlierHeadwords.has(w.word))
const contextual = words.filter(
  (w) => !hsk4Headwords.has(w.word) && !earlierHeadwords.has(w.word) && corpus.includes(w.word),
)
const missing = words.filter(
  (w) => !hsk4Headwords.has(w.word) && !earlierHeadwords.has(w.word) && !corpus.includes(w.word),
)

const officialForms = new Set(words.map((w) => w.word))
const extras = hsk4Entries.filter(({ entry }) => !officialForms.has(entry.hanzi))

const hsk4EntryText = hsk4Entries.map(({ entry }) => entry.hanzi).join('')
const coveredChars = chars.filter((c) => hsk4EntryText.includes(c.char))
const missingChars = chars.filter((c) => !hsk4EntryText.includes(c.char))
const allEntryText = modules.flatMap((m) => m.entries.map((entry) => entry.hanzi)).join('')
const coveredCharsAll = chars.filter((c) => allEntryText.includes(c.char))

const pct = (n: number, total: number) => `${((n / total) * 100).toFixed(1)}%`

console.log('HSK 3.0 Level 4 coverage — provisional pilot (official CTI 2025-11 inventory)')
console.log(`  Official headwords: ${words.length} rows (${officialForms.size} unique forms)`)
console.log(`  HSK 4 pilot modules: ${hsk4Modules.length} · entries: ${hsk4Entries.length}`)
console.log(`  Taught as HSK 4 entries: ${taught.length} (${pct(taught.length, words.length)})`)
console.log(
  `  Defined only in legacy earlier modules: ${earlierOnly.length} (${pct(earlierOnly.length, words.length)})`,
)
console.log(
  `  Contextual only in HSK 4 (substring, not a headword): ${contextual.length} (${pct(contextual.length, words.length)})`,
)
console.log(`  Missing from HSK 4 pilot: ${missing.length} (${pct(missing.length, words.length)})`)
console.log(`  Also in HSK 4 pilot but outside official L4 list (ampliación): ${extras.length}`)
console.log(
  `  Official Level 4 characters in HSK 4 entry headwords: ${coveredChars.length}/${chars.length} (${pct(coveredChars.length, chars.length)})`,
)
console.log(
  `  Official Level 4 characters in all course entry headwords: ${coveredCharsAll.length}/${chars.length} (${pct(coveredCharsAll.length, chars.length)})`,
)

if (extras.length > 0) {
  console.log('\nAmpliación: HSK 4 pilot entries not in the official Level 4 list (kept, not official L4 coverage):')
  for (const { entry, module } of extras) {
    console.log(`  ${module.code} ${entry.id}\t${entry.hanzi}\t${entry.pinyin}\t${entry.es}`)
  }
}

if (details) {
  console.log('\nMissing official Level 4 headwords (not taught, defined earlier, or even mentioned in HSK 4):')
  for (const w of missing) console.log(`  ${w.no}\t${w.word}\t${w.pinyin}\t${w.pos}`)

  console.log('\nContextual only (mentioned in HSK 4 sentences/dialogues, not a headword):')
  for (const w of contextual) console.log(`  ${w.no}\t${w.word}\t${w.pinyin}\t${w.pos}`)

  console.log('\nDefined only in legacy earlier modules:')
  for (const w of earlierOnly) console.log(`  ${w.no}\t${w.word}\t${w.pinyin}\t${w.pos}`)

  console.log('\nOfficial Level 4 characters not present in any HSK 4 entry:')
  console.log('  ' + missingChars.map((c) => c.char).join(' '))
}
