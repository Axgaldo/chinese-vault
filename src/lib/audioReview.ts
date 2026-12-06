/* ─────────────────────────────────────────────────────────────────────────────
   REPASO AUDITIVO — cola pasiva para escuchar las últimas lecciones.

   Fuente: palabras y frases (builds + ejemplos de apuntes) de las últimas N
   lecciones completadas. La selección es aleatoria PERO ponderada por recencia:
   la lección más reciente pesa más que la siguiente, y así sucesivamente.
   Sin XP ni SRS: este modo solo escucha; no altera el repaso activo.

   Cada item lleva ya las URLs de sus dos audios (chino y español) para que el
   reproductor no tenga que saber de types ni de ids.
   ───────────────────────────────────────────────────────────────────────────── */

import { entriesById, lessonById, lessonEntryIds } from '../content'
import type { Sentence } from '../types/content'
import {
  combinedEntryAudioUrl,
  combinedSentenceAudioUrl,
  entryAudioUrl,
  spanishEntryAudioUrl,
  spanishSentenceAudioUrl,
  sentenceAudioUrl,
} from './audio'
import { spanishTtsText } from './audioNaming'
import { lastCompletedLessonIds } from './review'

export interface AudioReviewItem {
  /** Clave única estable (para el historial anti-repetición) */
  key: string
  kind: 'word' | 'sentence'
  /** Solo para kind='word' */
  entryId?: string
  /** Solo para kind='sentence' */
  sentence?: Sentence
  hanzi: string
  pinyin: string
  es: string
  lessonId: string
  /** Peso de selección: la lección más reciente pesa más */
  weight: number
  /** MP3 combinado chino + pausa + español (el que reproduce el player) */
  audioUrl: string
  /** MP3 chino suelto (por si se necesita en otro modo) */
  zhUrl: string
  /** MP3 español suelto */
  esUrl: string
}

/** Cuántos items recientes se evitan al volver a tirar */
export const AUDIO_REVIEW_HISTORY = 15

/** Peso de la lección número `rank` (0 = la más reciente) */
function lessonWeight(rank: number): number {
  return Math.pow(0.75, rank)
}

/**
 * Construye la bolsa de escucha a partir de las últimas `lastN` lecciones.
 * Incluye palabras y frases (builds y ejemplos de los apuntes) de esas
 * lecciones. Si un item aparece en varias, se queda con el peso de la más
 * reciente.
 */
export function buildAudioReviewPool(
  records: Record<string, { playedAt: number }>,
  lastN = 5,
): AudioReviewItem[] {
  const lessonIds = lastCompletedLessonIds(records, lastN)
  const byKey = new Map<string, AudioReviewItem>()

  const add = (item: AudioReviewItem) => {
    const previous = byKey.get(item.key)
    if (!previous || item.weight > previous.weight) byKey.set(item.key, item)
  }

  lessonIds.forEach((lessonId, rank) => {
    const lesson = lessonById.get(lessonId)
    if (!lesson) return
    const weight = lessonWeight(rank)

    for (const entryId of lessonEntryIds(lessonId)) {
      const entry = entriesById.get(entryId)
      if (!entry) continue
      add({
        key: `word:${entryId}`,
        kind: 'word',
        entryId,
        hanzi: entry.hanzi,
        pinyin: entry.pinyin,
        es: spanishTtsText(entry.es),
        lessonId,
        weight,
        audioUrl: combinedEntryAudioUrl(entryId),
        zhUrl: entryAudioUrl(entryId),
        esUrl: spanishEntryAudioUrl(entryId),
      })
    }

    // Solo frases de build (las que tienen MP3 combinado). Los ejemplos de los
    // apuntes quedan para otros modos y se generan igualmente en español.
    const sentences: Sentence[] = []
    for (const step of lesson.steps) {
      if (step.type === 'build') sentences.push(step.sentence)
    }

    for (const sentence of sentences) {
      add({
        key: `sentence:${combinedSentenceAudioUrl(sentence)}`,
        kind: 'sentence',
        sentence,
        hanzi: sentence.hanzi,
        pinyin: sentence.pinyin,
        es: spanishTtsText(sentence.es),
        lessonId,
        weight,
        audioUrl: combinedSentenceAudioUrl(sentence),
        zhUrl: sentenceAudioUrl(sentence),
        esUrl: spanishSentenceAudioUrl(sentence),
      })
    }
  })

  return [...byKey.values()]
}

/**
 * Tira una palabra/frase con probabilidad proporcional a su peso, evitando las
 * últimas `AUDIO_REVIEW_HISTORY` claves. Si todas están en el historial, se
 * permite repetir (no hay otra opción).
 */
export function pickAudioReviewItem(
  pool: AudioReviewItem[],
  history: string[] = [],
  random: () => number = Math.random,
): AudioReviewItem | null {
  if (!pool.length) return null
  const recent = new Set(history)
  const candidates = pool.filter((item) => !recent.has(item.key))
  const bag = candidates.length ? candidates : pool
  const total = bag.reduce((sum, item) => sum + item.weight, 0)
  let ticket = random() * total
  for (const item of bag) {
    ticket -= item.weight
    if (ticket <= 0) return item
  }
  return bag[bag.length - 1]
}

/** Añade una clave al historial recortando al tamaño máximo */
export function pushHistory(history: string[], key: string): string[] {
  return [...history, key].slice(-AUDIO_REVIEW_HISTORY)
}
