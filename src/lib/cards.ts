/* ─────────────────────────────────────────────────────────────────────────────
   TARJETAS DE ESTUDIO — recuperación pasiva de una palabra.

   La bolsa sale de las lecciones del alcance (global, niveles, sectores o
   lecciones). Las lecciones más recientes pesan más: la más reciente tiene
   peso 1, la siguiente 0.75, y así sucesivamente (`0.75^rank`). Se extraen
   sin reemplazo: una palabra no se repite hasta agotar la bolsa elegida.
   No toca SRS, XP ni progreso: es solo una sesión de lectura/escucha.
   ───────────────────────────────────────────────────────────────────────────── */

import { entriesById, lessonById, lessonEntryIds } from '../content'

export interface CardPoolItem {
  entryId: string
  lessonId: string
  /** Peso relativo de selección: mayor = lección más reciente */
  weight: number
}

interface LessonRecordLike {
  playedAt: number
}

const LESSON_ORDER = new Map([...lessonById.keys()].map((id, index) => [id, index]))

/** Peso de la lección número `rank` (0 = la más reciente del alcance) */
export function cardLessonWeight(rank: number): number {
  return Math.pow(0.75, rank)
}

/**
 * Construye la bolsa de tarjetas del alcance indicado.
 * - Deduplica por entrada quedándose con el mayor peso (su lección más reciente).
 * - Ordena las lecciones del alcance por `playedAt` descendente (empate: orden
 *   de curso más avanzado primero) para asignar la recencia.
 */
export function buildCardPool(
  lessonIds: string[],
  records: Record<string, LessonRecordLike> = {},
): CardPoolItem[] {
  const uniqueLessonIds = [...new Set(lessonIds)].filter((id) => lessonById.has(id))
  const ordered = uniqueLessonIds.sort((a, b) => {
    const pa = records[a]?.playedAt ?? 0
    const pb = records[b]?.playedAt ?? 0
    if (pa !== pb) return pb - pa
    return (LESSON_ORDER.get(b) ?? 0) - (LESSON_ORDER.get(a) ?? 0)
  })

  const byEntry = new Map<string, CardPoolItem>()
  ordered.forEach((lessonId, rank) => {
    const weight = cardLessonWeight(rank)
    for (const entryId of lessonEntryIds(lessonId)) {
      if (!entriesById.has(entryId)) continue
      const previous = byEntry.get(entryId)
      if (!previous || weight > previous.weight) {
        byEntry.set(entryId, { entryId, lessonId, weight })
      }
    }
  })
  return [...byEntry.values()]
}

/**
 * Extrae `size` tarjetas de la bolsa con probabilidad proporcional a su peso,
 * sin reemplazo. `size` <= 0 o mayor que la bolsa = todas las tarjetas.
 * `random` se inyecta para tests.
 */
export function buildCardQueue(
  pool: CardPoolItem[],
  size = 0,
  random: () => number = Math.random,
): string[] {
  if (pool.length === 0) return []
  const target = size <= 0 || size >= pool.length ? pool.length : size
  const remaining = [...pool]
  const out: string[] = []

  while (out.length < target && remaining.length > 0) {
    const total = remaining.reduce((sum, item) => sum + item.weight, 0)
    let ticket = random() * total
    let pickedIndex = remaining.length - 1
    for (let i = 0; i < remaining.length; i++) {
      ticket -= remaining[i].weight
      if (ticket <= 0) {
        pickedIndex = i
        break
      }
    }
    const [picked] = remaining.splice(pickedIndex, 1)
    out.push(picked.entryId)
  }
  return out
}
