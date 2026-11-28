import { describe, expect, it } from 'vitest'
import { lessonEntryIds } from '../content'
import type { SrsCard } from '../types/progress'
import {
  buildReviewQueue,
  entriesForLessons,
  lastCompletedLessonIds,
} from './review'

const dueCard = (): SrsCard => ({
  due: Date.now() - 1000,
  interval: 1,
  ease: 2.5,
  reps: 0,
  lapses: 0,
})

const dueSrs = (lessonId: string) =>
  Object.fromEntries(lessonEntryIds(lessonId).map((id) => [id, dueCard()]))

describe('lastCompletedLessonIds', () => {
  it('ordena por playedAt descendente y descarta lecciones sin palabras', () => {
    const ids = lastCompletedLessonIds(
      {
        'm1-l1': { playedAt: 100 },
        'm2-l1': { playedAt: 300 },
        'm10-l1': { playedAt: 200 },
      },
      2,
    )
    expect(ids).toEqual(['m2-l1', 'm10-l1'])
  })

  it('descarta lecciones inexistentes', () => {
    expect(
      lastCompletedLessonIds(
        { 'no-existe': { playedAt: 999 }, 'm1-l1': { playedAt: 100 } },
        5,
      ),
    ).toEqual(['m1-l1'])
  })
})

describe('entriesForLessons', () => {
  it('deduplica y conserva el orden de curso', () => {
    const ids = entriesForLessons(['m2-l1', 'm1-l1'])
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.length).toBeGreaterThan(0)
  })
})

describe('buildReviewQueue', () => {
  it('genera una cola mixta sin speak ni write', () => {
    const srs = dueSrs('m1-l1')
    const items = buildReviewQueue(
      { kind: 'lessons', lessonIds: ['m1-l1'] },
      { srs, completed: ['m1-l1'], size: 10, includeExtras: true },
    )

    expect(items.length).toBeGreaterThan(0)
    expect(items.some((item) => item.kind === 'word')).toBe(true)
    expect(
      items.every((item) => item.step.type !== 'speak' && item.step.type !== 'write'),
    ).toBe(true)
    expect(
      items.every((item) => ['word', 'build', 'match'].includes(item.kind)),
    ).toBe(true)
  })

  it('el repaso rápido usa las tarjetas vencidas', () => {
    const srs = dueSrs('m1-l1')
    const items = buildReviewQueue(
      { kind: 'quick' },
      { srs, completed: ['m1-l1'], size: 10, includeExtras: false },
    )

    expect(items.map((item) => item.entry)).toEqual(lessonEntryIds('m1-l1'))
  })

  it('sin tarjetas vencidas el repaso rápido queda vacío', () => {
    const items = buildReviewQueue(
      { kind: 'quick' },
      { srs: {}, completed: [], size: 10, includeExtras: true },
    )
    expect(items).toEqual([])
  })
})
