import { describe, expect, it } from 'vitest'
import { buildCardPool, buildCardQueue, cardLessonWeight } from './cards'

const records = {
  'm1-l1': { playedAt: 100 },
  'm2-l1': { playedAt: 300 },
}

describe('tarjetas de estudio · bolsa y recencia', () => {
  it('la lección más reciente pesa más (1, 0.75, ...)', () => {
    const pool = buildCardPool(['m1-l1', 'm2-l1'], records)
    expect(pool.length).toBeGreaterThan(0)
    const maxByLesson = new Map<string, number>()
    for (const item of pool) {
      maxByLesson.set(item.lessonId, Math.max(maxByLesson.get(item.lessonId) ?? 0, item.weight))
    }
    expect(maxByLesson.get('m2-l1')).toBe(1)
    expect(maxByLesson.get('m1-l1')).toBe(cardLessonWeight(1))
    expect(cardLessonWeight(2)).toBeCloseTo(0.5625)
  })

  it('deduplica entradas y descarta lecciones inexistentes', () => {
    const pool = buildCardPool(['m1-l1', 'm1-l1', 'no-existe'], records)
    const ids = pool.map((item) => item.entryId)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.length).toBeGreaterThan(0)
  })

  it('sin registros usa el orden de curso (la lección posterior pesa más)', () => {
    const pool = buildCardPool(['m1-l1', 'm2-l1'], {})
    const recent = pool.find((item) => item.lessonId === 'm2-l1')
    expect(recent?.weight).toBe(1)
  })
})

describe('tarjetas de estudio · cola ponderada sin repetición', () => {
  const pool = [
    { entryId: 'a', lessonId: 'x', weight: 1 },
    { entryId: 'b', lessonId: 'x', weight: 0.75 },
    { entryId: 'c', lessonId: 'x', weight: 0.5 },
  ]

  it('extrae sin repetir y respeta el tamaño pedido', () => {
    const queue = buildCardQueue(pool, 2, () => 0.4)
    expect(queue).toHaveLength(2)
    expect(new Set(queue).size).toBe(2)
    expect(queue.every((id) => ['a', 'b', 'c'].includes(id))).toBe(true)
  })

  it('size <= 0 o mayor que la bolsa devuelve todas sin repetir', () => {
    expect(buildCardQueue(pool, 0, () => 0.5).sort()).toEqual(['a', 'b', 'c'])
    expect(buildCardQueue(pool, 99, () => 0.5).sort()).toEqual(['a', 'b', 'c'])
    expect(buildCardQueue([], 10)).toEqual([])
  })

  it('con random bajo favorece la primera tarjeta de mayor peso', () => {
    expect(buildCardQueue(pool, 1, () => 0)[0]).toBe('a')
  })
})
