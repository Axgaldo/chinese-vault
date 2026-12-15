import { describe, expect, it } from 'vitest'
import {
  allLessonIds,
  groupStudySentences,
  keywordsInSentence,
  sentenceKey,
  sentencesForEntry,
  unlockedStudySentences,
} from './sentences'
import type { Sentence } from '../types/content'

const ALL = allLessonIds()

const sentence = (hanzi: string): Sentence => ({ hanzi, pinyin: '', es: '' })

describe('unlockedStudySentences', () => {
  it('sin lecciones completadas no hay frases', () => {
    expect(unlockedStudySentences([])).toEqual([])
  })

  it('con todo completado: únicas, ordenadas y con las tres fuentes', () => {
    const items = unlockedStudySentences(ALL)

    expect(items.length).toBeGreaterThan(0)
    expect(new Set(items.map((item) => sentenceKey(item.sentence))).size).toBe(items.length)
    expect(items.every((item, index) => item.order === index)).toBe(true)
    expect(items.every((item) => [0, 1, 2, 3, 4].includes(item.hsk))).toBe(true)

    const sources = new Set(items.map((item) => item.source))
    expect(sources.has('mission')).toBe(true)
    expect(sources.has('note')).toBe(true)
    expect(sources.has('radio')).toBe(true)
  })

  it('solo incluye lecciones completadas (y sus apuntes)', () => {
    const items = unlockedStudySentences(['hsk0-l3'])

    expect(items.length).toBeGreaterThan(0)
    expect(items.every((item) => item.lessonId === 'hsk0-l3')).toBe(true)
    expect(items.some((item) => item.source === 'radio')).toBe(false)
  })

  it('excluye fichas sueltas disfrazadas de frase (十, 妈, 你好…)', () => {
    const items = unlockedStudySentences(ALL)

    expect(items.some((item) => item.sentence.hanzi === '十')).toBe(false)
    expect(items.some((item) => item.sentence.hanzi === '妈')).toBe(false)
    expect(items.some((item) => item.sentence.hanzi === '你好')).toBe(false)
    expect(items.some((item) => item.sentence.hanzi === '你好吗？')).toBe(true)
  })
})

describe('sentencesForEntry', () => {
  it('devuelve como máximo 5 frases y todas contienen la palabra', () => {
    const items = sentencesForEntry('w-shi4', ALL, 5)

    expect(items.length).toBeGreaterThan(0)
    expect(items.length).toBeLessThanOrEqual(5)
    expect(items.every((item) => item.sentence.hanzi.includes('是'))).toBe(true)
    // las misiones van primero
    expect(items[0].source).toBe('mission')
  })

  it('respeta el tope', () => {
    expect(sentencesForEntry('w-shi4', ALL, 1)).toHaveLength(1)
  })

  it('id desconocido o palabra sin frases → vacío', () => {
    expect(sentencesForEntry('w-no-existe', ALL)).toEqual([])
    expect(sentencesForEntry('w-ma2', ['hsk0-l1'])).toEqual([])
  })

  it('sin la lección completada no adelanta frases', () => {
    expect(sentencesForEntry('w-shi4', ['hsk0-l1'])).toEqual([])
  })
})

describe('keywordsInSentence', () => {
  it('coincide por la palabra más larga, en orden', () => {
    const words = keywordsInSentence({
      hanzi: '我是学生。',
      pinyin: 'wǒ shì xuésheng.',
      es: 'Yo soy estudiante.',
    })
    expect(words.map((word) => word.hanzi)).toEqual(['我', '是', '学生'])
  })

  it('中国 no se parte en 中 + 国', () => {
    const words = keywordsInSentence({ hanzi: '中国人。', pinyin: 'Zhōngguó rén.', es: '' })
    expect(words.map((word) => word.hanzi)).toEqual(['中国', '人'])
  })

  it('sin caracteres conocidos o con repeticiones', () => {
    expect(keywordsInSentence(sentence('。！？'))).toEqual([])
    expect(keywordsInSentence(sentence('我我')).map((word) => word.hanzi)).toEqual(['我'])
  })
})

describe('groupStudySentences', () => {
  it('agrupa por sector sin duplicar grupos', () => {
    const groups = groupStudySentences(unlockedStudySentences(ALL))

    expect(groups.length).toBeGreaterThan(0)
    expect(new Set(groups.map((group) => group.moduleId)).size).toBe(groups.length)
    expect(groups[0].code).toBe('S-00')
    expect(
      groups.every((group) => group.items.every((item) => item.moduleId === group.moduleId && item.hsk === group.hsk)),
    ).toBe(true)
  })
})
