import { describe, expect, it } from 'vitest'
import { allLessons } from '../content'
import { arrangeLessonSteps } from './lessonFlow'
import type { Step } from '../types/content'

const intro = (entry: string): Step => ({ type: 'intro', entry })
const ce = (entry: string): Step => ({ type: 'choose-es', entry })
const listen = (entry: string): Step => ({ type: 'listen', entry })
const hanzi = (entry: string): Step => ({ type: 'choose-hanzi', entry })
const note: Step = { type: 'note', note: 'n-test' }
const build: Step = {
  type: 'build',
  sentence: { hanzi: '你好。', pinyin: 'nǐ hǎo.', es: 'Hola.' },
}

function maxSameEntryRun(steps: Step[]): number {
  let max = 0
  let current = ''
  let run = 0
  for (const step of steps) {
    if (!('entry' in step)) {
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

function counts(steps: Step[]): Map<string, number> {
  const map = new Map<string, number>()
  for (const step of steps) {
    const key = JSON.stringify(step)
    map.set(key, (map.get(key) ?? 0) + 1)
  }
  return map
}

/** ¿Hay algún run con 2+ palabras nuevas? */
function hasMultiWordRun(steps: Step[]): boolean {
  let intros = 0
  for (const step of steps) {
    if (step.type === 'intro') {
      intros++
      continue
    }
    if ('entry' in step) continue
    if (intros >= 2) return true
    intros = 0
  }
  return intros >= 2
}

/** ¿Hay algún run de una sola palabra? (esos no se pueden mezclar) */
function hasSingleWordRun(steps: Step[]): boolean {
  let intros = 0
  let single = false
  for (const step of steps) {
    if (step.type === 'intro') {
      intros++
      continue
    }
    if ('entry' in step) continue
    if (intros === 1) single = true
    intros = 0
  }
  if (intros === 1) single = true
  return single
}

describe('arrangeLessonSteps', () => {
  it('presenta las intros del grupo y mezcla los ejercicios sin repetir palabra', () => {
    const steps: Step[] = [
      intro('a'),
      ce('a'),
      listen('a'),
      hanzi('a'),
      intro('b'),
      listen('b'),
      ce('b'),
      hanzi('b'),
      intro('c'),
      ce('c'),
      hanzi('c'),
      listen('c'),
    ]
    const out = arrangeLessonSteps(steps)

    expect(out.slice(0, 3).map((s) => s.type)).toEqual(['intro', 'intro', 'intro'])
    expect(counts(out)).toEqual(counts(steps))
    expect(maxSameEntryRun(out)).toBe(1)
    expect(counts(out)).toEqual(counts(steps))
    expect(arrangeLessonSteps(out)).toEqual(out)
  })

  it('respeta notas/builds como fronteras', () => {
    const steps: Step[] = [
      intro('a'),
      ce('a'),
      intro('b'),
      ce('b'),
      note,
      intro('c'),
      listen('c'),
      build,
    ]
    const out = arrangeLessonSteps(steps)
    expect(out.indexOf(note)).toBeGreaterThan(out.indexOf(intro('b')))
    expect(out.indexOf(build)).toBeGreaterThan(out.indexOf(note))
    expect(out.filter((s) => s.type === 'note' || s.type === 'build')).toEqual([note, build])
    expect(counts(out)).toEqual(counts(steps))
  })

  it('trocea runs largos en grupos de como máximo LESSON_GROUP_SIZE', () => {
    const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
    const steps = ids.flatMap((id) => [intro(id), ce(id), listen(id), hanzi(id)])
    const out = arrangeLessonSteps(steps)
    expect(counts(out)).toEqual(counts(steps))
    expect(maxSameEntryRun(out)).toBe(1)
    // Las primeras 4 del run son las intros del primer grupo (7 → 4+3).
    expect(out.slice(0, 4).every((s) => s.type === 'intro')).toBe(true)
    expect(out.slice(4).some((s) => s.type !== 'intro')).toBe(true)
  })

  it('no toca un run de una sola palabra', () => {
    const steps: Step[] = [intro('solo'), ce('solo'), listen('solo'), hanzi('solo'), note]
    expect(arrangeLessonSteps(steps)).toEqual(steps)
  })

  it('es una permutación en TODAS las lecciones y es idempotente', () => {
    for (const lesson of allLessons) {
      const out = arrangeLessonSteps(lesson.steps)
      expect(counts(out), lesson.id).toEqual(counts(lesson.steps))
      expect(arrangeLessonSteps(out), lesson.id).toEqual(out)

      // Notas/builds/matches conservan su orden relativo.
      const nonEntry = (steps: Step[]) => steps.filter((s) => !('entry' in s))
      expect(nonEntry(out), lesson.id).toEqual(nonEntry(lesson.steps))
    }
  })

  it('en lecciones con runs multi-palabra no deja bloques de 4', () => {
    for (const lesson of allLessons) {
      if (!hasMultiWordRun(lesson.steps) || hasSingleWordRun(lesson.steps)) continue
      const out = arrangeLessonSteps(lesson.steps)
      expect(maxSameEntryRun(out), lesson.id).toBeLessThanOrEqual(2)
    }
  })
})
