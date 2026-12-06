import { describe, expect, it } from 'vitest'
import { allLessons, entriesById } from '../content'
import { DIALOGUES } from '../lib/dialogues'
import {
  combinedEntryAudioId,
  combinedSentenceAudioId,
  spanishEntryAudioId,
  spanishSentenceAudioId,
  spanishTtsText,
} from '../lib/audioNaming'
import type { Sentence } from '../types/content'

/** Todas las frases del curso que reciben audio (notas, builds y diálogos) */
function allSentences(): Sentence[] {
  const out: Sentence[] = []
  for (const lesson of allLessons) {
    for (const note of lesson.notes) out.push(...note.examples)
    for (const step of lesson.steps) if (step.type === 'build') out.push(step.sentence)
  }
  for (const dialogue of DIALOGUES) out.push(...dialogue.lines)
  return out
}

describe('contenido de audio español', () => {
  it('todas las palabras y frases tienen texto español no vacío', () => {
    for (const entry of entriesById.values()) {
      expect(spanishTtsText(entry.es), entry.id).not.toBe('')
    }
    for (const sentence of allSentences()) {
      expect(spanishTtsText(sentence.es), sentence.hanzi).not.toBe('')
    }
  })

  it('los nombres de archivo españoles son únicos y no pisan los chinos', () => {
    const spanish = new Set<string>()
    const spanishText = new Map<string, string>()
    const combined = new Set<string>()
    const chinese = new Set<string>()

    for (const entry of entriesById.values()) {
      chinese.add(entry.id)
      spanish.add(spanishEntryAudioId(entry.id))
      combined.add(combinedEntryAudioId(entry.id))
    }
    for (const sentence of allSentences()) {
      const id = spanishSentenceAudioId(sentence)
      const text = spanishTtsText(sentence.es)
      const previous = spanishText.get(id)
      if (previous !== undefined) {
        // Mismo archivo solo si el texto español es exactamente el mismo.
        expect(previous).toBe(text)
      } else {
        spanishText.set(id, text)
        spanish.add(id)
      }
      combined.add(combinedSentenceAudioId(sentence))
    }

    for (const id of spanish) expect(chinese.has(id), id).toBe(false)
    for (const id of combined) {
      expect(chinese.has(id), id).toBe(false)
      expect(spanish.has(id), id).toBe(false)
    }
  })

  it('los ids combinados son estables para el mismo texto', () => {
    const sentence = allSentences()[0]
    expect(combinedSentenceAudioId(sentence)).toBe(combinedSentenceAudioId({ ...sentence }))
  })
})
