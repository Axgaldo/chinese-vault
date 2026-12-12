/* ─────────────────────────────────────────────────────────────────────────────
   FLUJO DE LECCIÓN — reordena los pasos para que las palabras de un mismo bloque
   no se aprendan en bloques de 4 pasos consecutivos.

   Regla:
   · Un "run" es una secuencia de palabras nuevas (cada una empieza por intro)
     sin notas/builds/matches en medio.
   · En cada grupo de hasta 5 palabras se muestran primero TODAS las intros y
     después se reparten sus ejercicios con un reparto voraz: sale la palabra con
     más pasos pendientes, sin repetir la última si hay otra opción. Las palabras
     con menos pasos (introLite) se intercalan y no quedan bloques de 4.
   · Las notas, builds, matches y pasos sueltos se quedan en su sitio y cortan el
     run. No se añade, elimina ni modifica ningún paso: solo se reordena.
   · Un run de una sola palabra se deja tal cual (no hay nada que mezclar).

   No toca XP, precisión, SRS ni contenido. Es una transformación pura.
   ───────────────────────────────────────────────────────────────────────────── */

import type { Step } from '../types/content'

/** Máximo de palabras nuevas que se presentan juntas en un grupo */
export const LESSON_GROUP_SIZE = 5

interface WordUnit {
  entry: string
  /** intro + ejercicios de esa misma palabra, en su orden original */
  steps: Step[]
}

function isEntryStep(step: Step): step is Extract<Step, { entry: string }> {
  return 'entry' in step
}

/**
 * Lee un run de palabras nuevas desde `start` (que debe ser un intro).
 * Una unidad termina cuando aparece otra intro, otra palabra o un paso que no
 * sea de esa entrada (nota/build/match...).
 */
function parseRun(
  steps: Step[],
  start: number,
): { units: WordUnit[]; end: number } {
  const units: WordUnit[] = []
  let i = start

  while (i < steps.length) {
    const intro = steps[i]
    if (intro.type !== 'intro') break
    const entry = intro.entry
    const unitSteps: Step[] = [intro]
    i++

    while (i < steps.length) {
      const next = steps[i]
      if (next.type === 'intro') break
      if (isEntryStep(next) && next.entry === entry) {
        unitSteps.push(next)
        i++
        continue
      }
      break
    }

    units.push({ entry, steps: unitSteps })
  }

  return { units, end: i }
}

/** Mezcla los ejercicios de un grupo de palabras en rondas */
function emitChunk(out: Step[], units: WordUnit[]): void {
  if (units.length <= 1) {
    out.push(...units.flatMap((unit) => unit.steps))
    return
  }

  // Primero todas las presentaciones juntas.
  for (const unit of units) out.push(unit.steps[0])

  // Reparto voraz: en cada turno sale la palabra con MÁS ejercicios pendientes,
  // evitando repetir la última si hay otra opción. Así las palabras con pocos
  // pasos (introLite) se intercalan y no quedan bloques de 4.
  const remaining = units.map((unit) => unit.steps.slice(1))
  const total = remaining.reduce((sum, steps) => sum + steps.length, 0)
  let last = -1

  for (let n = 0; n < total; n++) {
    let chosen = -1
    for (let i = 0; i < remaining.length; i++) {
      if (!remaining[i].length) continue
      const anotherAvailable = remaining.some((steps, j) => j !== i && steps.length > 0)
      if (i === last && anotherAvailable) continue
      if (chosen < 0 || remaining[i].length > remaining[chosen].length) chosen = i
    }
    if (chosen < 0) chosen = remaining.findIndex((steps) => steps.length > 0)
    if (chosen < 0) break
    out.push(remaining[chosen].shift()!)
    last = chosen
  }
}

/** Reparte `n` palabras en grupos de 3-5 (nunca deja un grupo de 1) */
function groupSizes(n: number): number[] {
  if (n <= LESSON_GROUP_SIZE) return [n]
  const groups = Math.ceil(n / LESSON_GROUP_SIZE)
  const base = Math.floor(n / groups)
  const extra = n % groups
  return Array.from({ length: groups }, (_, index) => base + (index < extra ? 1 : 0))
}

/**
 * Devuelve una nueva lista con el mismo contenido reordenado. Es idempotente
 * sobre listas ya agrupadas (las intros de un grupo ya no tienen ejercicios
 * entre medias; el parser las vuelve a agrupar igual).
 */
export function arrangeLessonSteps(steps: Step[]): Step[] {
  const out: Step[] = []
  let i = 0

  while (i < steps.length) {
    if (steps[i].type !== 'intro') {
      out.push(steps[i])
      i++
      continue
    }

    const { units, end } = parseRun(steps, i)

    let offset = 0
    for (const size of groupSizes(units.length)) {
      emitChunk(out, units.slice(offset, offset + size))
      offset += size
    }

    i = end
  }

  return out
}
