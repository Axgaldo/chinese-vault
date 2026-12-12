/**
 * Auditoría de lecciones — informe de tamaño, secuencia y cobertura.
 *
 * Uso:
 *   npm run lesson:audit            # informe (no falla)
 *   npm run lesson:audit -- --strict # falla si hay lecciones por depurar
 *
 * No modifica contenido. Sirve para la depuración pendiente: palabras nuevas
 * por grupo, pasos, bloques de la misma palabra, runs y cobertura de builds.
 */

import { allLessons, entriesById, modules } from '../src/content'
import { arrangeLessonSteps } from '../src/lib/lessonFlow'
import type { Lesson, Step } from '../src/types/content'

const STRICT = process.argv.includes('--strict')
const MAX_NEW_WORDS = 5
const MAX_STEPS = 30
const TARGET_BUILD_COVERAGE = 0.5

const isEntry = (step: Step): step is Extract<Step, { entry: string }> => 'entry' in step

function maxSameRun(steps: Step[]): number {
  let max = 0
  let current = ''
  let run = 0
  for (const step of steps) {
    if (!isEntry(step)) {
      current = ''
      run = 0
      continue
    }
    if (step.entry === current) run++
    else {
      current = step.entry
      run = 1
    }
    if (run > max) max = run
  }
  return max
}

function stats(lesson: Lesson) {
  const module = modules.find((m) => m.lessons.some((l) => l.id === lesson.id))!
  const newWords = [
    ...new Set(
      lesson.steps
        .filter((s): s is Extract<Step, { type: 'intro' }> => s.type === 'intro')
        .map((s) => s.entry),
    ),
  ]
  const builds = lesson.steps.filter((s): s is Extract<Step, { type: 'build' }> => s.type === 'build')
  const covered = newWords.filter((id) => {
    const entry = entriesById.get(id)
    return entry && builds.some((b) => b.sentence.hanzi.includes(entry.hanzi))
  })
  const arranged = arrangeLessonSteps(lesson.steps)
  return {
    module,
    lesson,
    newWords: newWords.length,
    steps: lesson.steps.length,
    builds: builds.length,
    notes: lesson.steps.filter((s) => s.type === 'note').length,
    beforeRun: maxSameRun(lesson.steps),
    afterRun: maxSameRun(arranged),
    buildCoverage: newWords.length ? covered.length / newWords.length : 1,
    arranged,
  }
}

const rows = allLessons.map(stats)
const byHsk = new Map<number, typeof rows>()
for (const row of rows) {
  const list = byHsk.get(row.module.hsk) ?? []
  list.push(row)
  byHsk.set(row.module.hsk, list)
}

const avg = (list: typeof rows, f: (r: (typeof rows)[number]) => number) =>
  list.reduce((sum, row) => sum + f(row), 0) / Math.max(1, list.length)
const max = (list: typeof rows, f: (r: (typeof rows)[number]) => number) =>
  Math.max(...list.map(f))

console.log('▓ AUDITORÍA DE LECCIONES ▓')
for (const [hsk, list] of [...byHsk.entries()].sort((a, b) => a[0] - b[0])) {
  console.log(
    `HSK ${hsk}: ${list.length} lecciones · nuevas ${avg(list, (r) => r.newWords).toFixed(1)} (máx ${max(list, (r) => r.newWords)}) · pasos ${avg(list, (r) => r.steps).toFixed(1)} (máx ${max(list, (r) => r.steps)}) · racha ${max(list, (r) => r.beforeRun)} → ${max(list, (r) => r.afterRun)}`,
  )
}

const flags = rows.filter(
  (r) =>
    r.newWords > MAX_NEW_WORDS ||
    r.steps > MAX_STEPS ||
    r.buildCoverage < TARGET_BUILD_COVERAGE,
)
console.log(
  `\nLecciones a depurar: ${flags.length}/${rows.length} (nuevas >${MAX_NEW_WORDS}, pasos >${MAX_STEPS} o builds <${TARGET_BUILD_COVERAGE * 100} %).`,
)

console.log('\nPeores por tamaño:')
for (const r of [...rows].sort((a, b) => b.newWords - a.newWords || b.steps - a.steps).slice(0, 15)) {
  console.log(
    `  ${r.module.code} ${r.lesson.id} [${r.lesson.kind}] ${r.lesson.title} · nuevas ${r.newWords} · pasos ${r.steps} · racha ${r.beforeRun}→${r.afterRun} · builds ${(r.buildCoverage * 100).toFixed(0)} %`,
  )
}

const badCoverage = rows
  .filter((r) => r.newWords > 0 && r.buildCoverage < TARGET_BUILD_COVERAGE)
  .sort((a, b) => a.buildCoverage - b.buildCoverage)
console.log(`\nBuilds con cobertura <${TARGET_BUILD_COVERAGE * 100} %: ${badCoverage.length}`)
for (const r of badCoverage.slice(0, 10)) {
  console.log(`  ${r.module.code} ${r.lesson.id} · ${(r.buildCoverage * 100).toFixed(0)} %`)
}

if (STRICT && flags.length) {
  console.error(`\n[lesson-audit] ${flags.length} lecciones fuera de los límites.`)
  process.exitCode = 1
}
