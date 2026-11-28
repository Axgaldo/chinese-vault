/* ─────────────────────────────────────────────────────────────────────────────
   Generación de retos: distractores y retos de repaso (SRS)
   ───────────────────────────────────────────────────────────────────────────── */

import { allLessons, entriesById, seenEntries } from '../content'
import { syllabify } from './pinyin'
import type { Step, Tone } from '../types/content'

/** Barajado Fisher-Yates (copia) */
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Pool de distractores: palabras vistas y, si no alcanzan, todo el curso.
 * `sameLabel` decide si dos fichas son INDISTINGUIBLES para el jugador
 * (evita retos irresolubles: 他/她 en pinyin, 妈/妈妈 en español).
 */
function distractorPool(
  entryId: string,
  completedLessonIds: string[],
  sameLabel: (id: string) => string,
): string[] {
  const seen = new Set<string>([sameLabel(entryId)])
  const take = (ids: string[]) => {
    const out: string[] = []
    for (const id of ids) {
      if (id === entryId) continue
      const label = sameLabel(id)
      if (seen.has(label)) continue
      seen.add(label)
      out.push(id)
    }
    return out
  }
  const seenIds = seenEntries(completedLessonIds).filter((id) => id !== entryId)
  if (seenIds.length >= 3) return take(seenIds)
  const rest = [...entriesById.keys()].filter((id) => id !== entryId && !seenIds.includes(id))
  return [...take(seenIds), ...take(rest)]
}

/** Opciones de respuesta: [correcta + 3 distractores] barajadas, sin duplicados visibles */
export function optionsFor(
  entryId: string,
  completedLessonIds: string[],
  total = 4,
  sameLabel: (id: string) => string = (id) => id,
): string[] {
  const pool = shuffle(distractorPool(entryId, completedLessonIds, sameLabel)).slice(0, total - 1)
  return shuffle([entryId, ...pool])
}

/** ¿El paso puntúa para estrellas/XP? (intros y apuntes no) */
export function isGraded(step: Step): boolean {
  return step.type !== 'intro' && step.type !== 'note'
}

/**
 * Reto de repaso para una tarjeta SRS. La baraja NO incluye `speak` ni `write`:
 * pronunciación y caligrafía viven en el Archivo. `variant` es el índice dentro
 * de la sesión, para que los tipos se mezclen sin depender de las repeticiones.
 */
const REVIEW_TYPES = ['choose-es', 'listen', 'choose-hanzi', 'type-pinyin', 'dictate', 'tone'] as const

export function reviewStepFor(entryId: string, variant = 0): Step {
  const type = REVIEW_TYPES[((variant % REVIEW_TYPES.length) + REVIEW_TYPES.length) % REVIEW_TYPES.length]
  if (type === 'tone') {
    const entry = entriesById.get(entryId)
    const syllable = entry ? syllabify(entry.pinyin).find((item) => item.tone !== 5) : undefined
    if (syllable) {
      return {
        type: 'tone',
        entry: entryId,
        syllable: syllable.text.normalize('NFC'),
        tone: syllable.tone,
      }
    }
    return { type: 'listen', entry: entryId }
  }
  if (type === 'dictate') return { type: 'dictate', entry: entryId }
  if (type === 'type-pinyin') return { type: 'type-pinyin', entry: entryId }
  if (type === 'choose-hanzi') return { type: 'choose-hanzi', entry: entryId }
  if (type === 'listen') return { type: 'listen', entry: entryId }
  return { type: 'choose-es', entry: entryId }
}

/** Tonos para el entrenador rápido (HSK0) */
export const ALL_TONES: Tone[] = [1, 2, 3, 4]

/** Total de lecciones del curso (para estadísticas) */
export const TOTAL_LESSONS = allLessons.length
