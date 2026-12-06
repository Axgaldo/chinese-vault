import { describe, expect, it } from 'vitest'
import { lessonEntryIds } from '../content'
import {
  AUDIO_REVIEW_HISTORY,
  buildAudioReviewPool,
  pickAudioReviewItem,
  pushHistory,
  type AudioReviewItem,
} from './audioReview'

const item = (key: string, weight: number): AudioReviewItem => ({
  key,
  kind: 'word',
  hanzi: '好',
  pinyin: 'hǎo',
  es: 'bien',
  lessonId: 'm1-l1',
  weight,
  audioUrl: `/audio/rv-${key}.mp3`,
  zhUrl: `/audio/${key}.mp3`,
  esUrl: `/audio/es-${key}.mp3`,
})

describe('buildAudioReviewPool', () => {
  it('usa las últimas N lecciones y pondera la más reciente', () => {
    const pool = buildAudioReviewPool(
      {
        'm1-l1': { playedAt: 200 },
        'm2-l1': { playedAt: 100 },
      },
      5,
    )
    expect(pool.length).toBeGreaterThan(0)

    const newest = pool.find((entry) => entry.lessonId === 'm1-l1')
    const older = pool.find((entry) => entry.lessonId === 'm2-l1')
    expect(newest?.weight).toBe(1)
    expect(older?.weight).toBeCloseTo(0.75)
    expect(newest!.weight).toBeGreaterThan(older!.weight)
  })

  it('respeta el límite lastN y descarta lecciones sin palabras', () => {
    const pool = buildAudioReviewPool(
      {
        'm1-l1': { playedAt: 200 },
        'm2-l1': { playedAt: 100 },
      },
      1,
    )
    expect(pool.every((entry) => entry.lessonId === 'm1-l1')).toBe(true)
    expect(pool.length).toBeGreaterThan(0)
  })

  it('incluye palabras y frases sin duplicar claves', () => {
    const pool = buildAudioReviewPool({ 'm1-l1b': { playedAt: 1 } })
    expect(pool.some((entry) => entry.kind === 'word')).toBe(true)
    expect(pool.some((entry) => entry.kind === 'sentence')).toBe(true)
    expect(new Set(pool.map((entry) => entry.key)).size).toBe(pool.length)
  })

  it('cada palabra del alcance tiene sus dos URLs de audio', () => {
    const pool = buildAudioReviewPool({ 'm1-l1': { playedAt: 1 } })
    const id = lessonEntryIds('m1-l1').find((entryId) =>
      pool.some((entry) => entry.entryId === entryId),
    )!
    const word = pool.find((entry) => entry.entryId === id)!
    expect(word.zhUrl).toContain(`/audio/${id}.mp3`)
    expect(word.esUrl).toContain(`/audio/es-${id}.mp3`)
    expect(word.audioUrl).toContain(`/audio/rv-${id}.mp3`)
  })

  it('sin lecciones completadas devuelve una bolsa vacía', () => {
    expect(buildAudioReviewPool({})).toEqual([])
  })
})

describe('pickAudioReviewItem', () => {
  it('evita las claves del historial reciente', () => {
    const bag = [item('a', 1), item('b', 1)]
    expect(pickAudioReviewItem(bag, ['a'], () => 0)?.key).toBe('b')
  })

  it('si todo está en el historial, permite repetir', () => {
    const bag = [item('a', 1)]
    expect(pickAudioReviewItem(bag, ['a'], () => 0.9)?.key).toBe('a')
  })

  it('respeta los pesos (una palabra más reciente sale antes con el mismo dado)', () => {
    const bag = [item('reciente', 1), item('antigua', 0.75)]
    // ticket 0.8 * 1.75 = 1.4 → cae en la segunda
    expect(pickAudioReviewItem(bag, [], () => 0.8)?.key).toBe('antigua')
    // ticket 0.2 * 1.75 = 0.35 → cae en la primera
    expect(pickAudioReviewItem(bag, [], () => 0.2)?.key).toBe('reciente')
  })

  it('devuelve null con una bolsa vacía', () => {
    expect(pickAudioReviewItem([])).toBeNull()
  })
})

describe('pushHistory', () => {
  it('recorta al máximo permitido', () => {
    const history = Array.from({ length: AUDIO_REVIEW_HISTORY }, (_, i) => `k${i}`)
    const next = pushHistory(history, 'nueva')
    expect(next).toHaveLength(AUDIO_REVIEW_HISTORY)
    expect(next.at(-1)).toBe('nueva')
    expect(next).not.toContain('k0')
  })
})
