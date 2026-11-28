/* ─────────────────────────────────────────────────────────────────────────────
   MOTOR DEL REPASO — construye la cola de una sesión a partir de un alcance:
   · quick: tarjetas SRS vencidas
   · lessons: lecciones/sectores elegidos (aunque no estén due)
   Mezcla retos de palabra con algún build/match de variedad. Sin speak/write.
   ───────────────────────────────────────────────────────────────────────────── */

import { allLessons, entriesById, lessonById, lessonEntryIds, modules } from '../content'
import type { SrsCard } from '../types/progress'
import type { Sentence, Step } from '../types/content'
import { reviewStepFor, shuffle } from './questions'
import { dueCardIds } from './srs'

export type ReviewScope =
  | { kind: 'quick' }
  | { kind: 'lessons'; lessonIds: string[] }

export interface ReviewItem {
  key: string
  kind: 'word' | 'build' | 'match'
  /** Solo para kind='word': id de la ficha que actualiza el SRS */
  entry?: string
  step: Step
}

export interface ReviewOptions {
  srs: Record<string, SrsCard>
  /** Lecciones completadas (fuente de builds para el repaso rápido) */
  completed: string[]
  size?: number
  includeExtras?: boolean
}

const LESSON_ORDER = new Map(allLessons.map((lesson, index) => [lesson.id, index]))

/** Últimas lecciones completadas, de la más reciente a la más antigua */
export function lastCompletedLessonIds(
  records: Record<string, { playedAt: number }>,
  limit = 5,
): string[] {
  return Object.entries(records)
    .filter(([, record]) => record.playedAt > 0)
    .sort((a, b) => b[1].playedAt - a[1].playedAt)
    .map(([lessonId]) => lessonId)
    .filter((lessonId) => lessonById.has(lessonId) && lessonEntryIds(lessonId).length > 0)
    .slice(0, limit)
}

/** Todas las lecciones de una selección de sectores, en orden de curso */
export function lessonsForModules(moduleIds: string[]): string[] {
  return modules
    .filter((module) => moduleIds.includes(module.id))
    .flatMap((module) => module.lessons.map((lesson) => lesson.id))
    .sort((a, b) => (LESSON_ORDER.get(a) ?? 0) - (LESSON_ORDER.get(b) ?? 0))
}

/** Palabras únicas de una selección de lecciones, en orden de curso */
export function entriesForLessons(lessonIds: string[]): string[] {
  const ordered = [...lessonIds].sort(
    (a, b) => (LESSON_ORDER.get(a) ?? 0) - (LESSON_ORDER.get(b) ?? 0),
  )
  const seen = new Set<string>()
  const out: string[] = []
  for (const lessonId of ordered) {
    for (const entryId of lessonEntryIds(lessonId)) {
      if (seen.has(entryId) || !entriesById.has(entryId)) continue
      seen.add(entryId)
      out.push(entryId)
    }
  }
  return out
}

/** Más lapses / ease bajo / más repeticiones = primero */
function weakScore(card?: SrsCard): number {
  if (!card) return 0
  return card.lapses * 100 + (3 - card.ease) * 10 + card.reps
}

function rankForReview(ids: string[], srs: Record<string, SrsCard>): string[] {
  const now = Date.now()
  return [...ids].sort((a, b) => {
    const ca = srs[a]
    const cb = srs[b]
    const dueA = ca && ca.due <= now ? 0 : 1
    const dueB = cb && cb.due <= now ? 0 : 1
    if (dueA !== dueB) return dueA - dueB
    return weakScore(cb) - weakScore(ca)
  })
}

/**
 * Reparte la cola entre TODAS las lecciones del alcance: una ronda por lección
 * (de la más reciente a la más antigua) eligiendo cada vez su palabra más
 * urgente. Sin este reparto, las tarjetas vencidas de la lección más antigua
 * llenaban la sesión entera: "repasar las últimas 5" acababa siendo un repaso
 * de los números aprendidos tres sectores atrás.
 *
 * Cada palabra pertenece a la PRIMERA lección del alcance que la usa. Así una
 * auditoría no acapara el vocabulario de su sector (esas palabras ya cuentan en
 * sus lecciones de origen); si se repasa la auditoría sola, conserva todas.
 */
function balancedEntryIds(
  lessonIds: string[],
  srs: Record<string, SrsCard>,
  size: number,
): string[] {
  const byCourse = [...lessonIds].sort(
    (a, b) => (LESSON_ORDER.get(a) ?? 0) - (LESSON_ORDER.get(b) ?? 0),
  )
  const owner = new Map<string, string>()
  for (const lessonId of byCourse) {
    for (const id of entriesForLessons([lessonId])) {
      if (!owner.has(id)) owner.set(id, lessonId)
    }
  }

  const buckets = new Map<string, string[]>()
  for (const [id, lessonId] of owner) {
    const list = buckets.get(lessonId) ?? []
    list.push(id)
    buckets.set(lessonId, list)
  }

  const queues = [...lessonIds]
    .sort((a, b) => (LESSON_ORDER.get(b) ?? 0) - (LESSON_ORDER.get(a) ?? 0))
    .map((lessonId) => rankForReview(buckets.get(lessonId) ?? [], srs))
    .filter((queue) => queue.length > 0)

  const chosen = new Set<string>()
  const out: string[] = []
  let addedInRound = true
  while (out.length < size && addedInRound) {
    addedInRound = false
    for (const queue of queues) {
      const next = queue.find((id) => !chosen.has(id))
      if (!next) continue
      chosen.add(next)
      out.push(next)
      addedInRound = true
      if (out.length >= size) break
    }
  }
  return out
}

/** Frases build del alcance que contienen alguna de las palabras elegidas */
function buildCandidates(lessonIds: string[], picked: string[]): Sentence[] {
  const words = picked
    .map((entryId) => entriesById.get(entryId)?.hanzi)
    .filter((hanzi): hanzi is string => Boolean(hanzi))
  if (!words.length) return []

  const out: Sentence[] = []
  const seen = new Set<string>()
  for (const lessonId of [...lessonIds].sort(
    (a, b) => (LESSON_ORDER.get(a) ?? 0) - (LESSON_ORDER.get(b) ?? 0),
  )) {
    const lesson = lessonById.get(lessonId)
    if (!lesson) continue
    for (const step of lesson.steps) {
      if (step.type !== 'build') continue
      const sentence = step.sentence
      if (!words.some((hanzi) => sentence.hanzi.includes(hanzi))) continue
      const key = `${sentence.hanzi}|${sentence.pinyin}`
      if (seen.has(key)) continue
      seen.add(key)
      out.push(sentence)
    }
  }
  return out
}

/**
 * Construye la cola de una sesión. `size` es el número de retos de palabra;
 * los build/match se insertan cada 5 palabras (hasta un extra por bloque).
 */
export function buildReviewQueue(scope: ReviewScope, options: ReviewOptions): ReviewItem[] {
  const size = options.size ?? 20
  const lessonIds = scope.kind === 'quick' ? options.completed : scope.lessonIds

  const entries =
    scope.kind === 'quick'
      ? dueCardIds(options.srs)
          .filter((id) => entriesById.has(id))
          .slice(0, size)
      : balancedEntryIds(lessonIds, options.srs, size)

  if (!entries.length) return []

  const words: ReviewItem[] = entries.map((entryId, index) => ({
    key: `word-${entryId}-${index}`,
    kind: 'word',
    entry: entryId,
    step: reviewStepFor(entryId, index),
  }))

  if (!options.includeExtras) return words

  const builds = buildCandidates(lessonIds, entries)
  let buildIndex = 0
  let matchIndex = 0
  let extrasAdded = 0

  const nextExtra = (): ReviewItem | null => {
    const wantsBuild = extrasAdded % 2 === 0
    if (wantsBuild && builds.length) {
      const sentence = builds[buildIndex % builds.length]
      buildIndex++
      extrasAdded++
      return {
        key: `build-${buildIndex}-${sentence.hanzi}`,
        kind: 'build',
        step: { type: 'build', sentence },
      }
    }
    if (entries.length >= 4) {
      const entriesForMatch = shuffle(entries).slice(0, 4)
      matchIndex++
      extrasAdded++
      return {
        key: `match-${matchIndex}`,
        kind: 'match',
        step: { type: 'match', entries: entriesForMatch },
      }
    }
    if (builds.length) {
      const sentence = builds[buildIndex % builds.length]
      buildIndex++
      extrasAdded++
      return {
        key: `build-${buildIndex}-${sentence.hanzi}`,
        kind: 'build',
        step: { type: 'build', sentence },
      }
    }
    return null
  }

  const queue: ReviewItem[] = []
  for (let index = 0; index < words.length; index++) {
    queue.push(words[index])
    if ((index + 1) % 5 === 0) {
      const extra = nextExtra()
      if (extra) queue.push(extra)
    }
  }
  return queue
}
