/* ─────────────────────────────────────────────────────────────────────────────
   REFERENCIA DE CORPUS HSK 2.0 (LEGACY) — comprueba que las palabras de las
   listas históricas aparecen en algún lugar del corpus. La coincidencia es por
   subcadena: NO demuestra que sean fichas, que se enseñen ni que se dominen.
   No mide la alineación con el syllabus HSK 3.0 vigente. Las listas viven en
   official-hsk.ts y se regeneran desde la fuente MIT.
   ───────────────────────────────────────────────────────────────────────────── */

import { describe, expect, it } from 'vitest'
import { allLessons } from './index'
import { entriesById } from './index'
import { DIALOGUES } from '../lib/dialogues'
import { OFFICIAL_HSK1, OFFICIAL_HSK2, OFFICIAL_HSK3 } from './official-hsk'

/** Corpus completo del curso (fichas + frases + ejemplos + diálogos) */
function corpusText(): string {
  let text = ''
  for (const e of entriesById.values()) text += e.hanzi
  for (const lesson of allLessons) {
    for (const step of lesson.steps) {
      if (step.type === 'build') text += step.sentence.hanzi
    }
    for (const note of lesson.notes) {
      for (const ex of note.examples) text += ex.hanzi
    }
  }
  for (const d of DIALOGUES) for (const l of d.lines) text += l.hanzi
  return text
}

describe('referencia léxica legacy HSK 2.0', () => {
  const corpus = corpusText()

  function missingOf(list: string[]): string[] {
    return list.filter((w) => !corpus.includes(w))
  }

  it('legacy HSK 2.0 nivel 1: los headwords aparecen en algún lugar del corpus', () => {
    expect(missingOf(OFFICIAL_HSK1)).toEqual([])
  })

  it('legacy HSK 2.0 nivel 2: los headwords aparecen en algún lugar del corpus', () => {
    expect(missingOf(OFFICIAL_HSK2)).toEqual([])
  })

  it('legacy HSK 2.0 nivel 3: los headwords aparecen en algún lugar del corpus', () => {
    expect(missingOf(OFFICIAL_HSK3)).toEqual([])
  })

  it('las listas oficiales no contienen duplicados', () => {
    const uniq = (l: string[]) => new Set(l).size === l.length
    expect(uniq(OFFICIAL_HSK1)).toBe(true)
    expect(uniq(OFFICIAL_HSK2)).toBe(true)
    expect(uniq(OFFICIAL_HSK3)).toBe(true)
  })
})
