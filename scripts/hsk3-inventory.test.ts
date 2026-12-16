import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

interface VocabRow {
  no: number
  word: string
  pinyin: string
  pos: string
  level: string
  page: number
  homograph?: string
}

interface CharRow {
  no: number
  char: string
}

const vocab = JSON.parse(
  readFileSync(new URL('./hsk3-data/level4-vocabulary.json', import.meta.url), 'utf-8'),
) as VocabRow[]
const chars = JSON.parse(
  readFileSync(new URL('./hsk3-data/level4-characters.json', import.meta.url), 'utf-8'),
) as CharRow[]

describe('verified CTI HSK 3.0 Level 4 inventory', () => {
  it('has 1000 vocabulary rows numbered 1001-2000', () => {
    expect(vocab).toHaveLength(1000)
    expect(vocab.map((v) => v.no)).toEqual(Array.from({ length: 1000 }, (_, i) => 1001 + i))
  })

  it('keeps headword, pinyin and level for every row', () => {
    for (const row of vocab) {
      expect(row.word.length).toBeGreaterThan(0)
      expect(row.pinyin.length).toBeGreaterThan(0)
      expect(row.level.startsWith('4')).toBe(true)
    }
    // 997 unique forms; 重 / 空 / 生 appear twice as separate numbered entries.
    expect(new Set(vocab.map((v) => v.word)).size).toBe(997)
  })

  it('records the six source rows without part of speech and the superscript homographs', () => {
    expect(vocab.filter((v) => !v.pos).map((v) => v.word)).toEqual([
      '此次',
      '打招呼',
      '开玩笑',
      '零下',
      '能否',
      '十字路口',
    ])
    expect(vocab.filter((v) => v.homograph).map((v) => `${v.word}${v.homograph}`)).toEqual([
      '乘1',
      '等2',
      '两2',
      '生1',
      '生2',
      '省1',
      '为1',
      '之1',
      '转机1',
      '作为1',
    ])
  })

  it('has 441 unique reading characters numbered 1-441', () => {
    expect(chars).toHaveLength(441)
    expect(chars.map((c) => c.no)).toEqual(Array.from({ length: 441 }, (_, i) => 1 + i))
    expect(new Set(chars.map((c) => c.char)).size).toBe(441)
  })
})
