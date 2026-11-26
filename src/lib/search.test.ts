import { describe, expect, it } from 'vitest'
import { entriesById } from '../content'
import type { StudySentence } from './sentences'
import { matchesEntry, matchesStudySentence, normalizeSearch } from './search'

const entry = (id: string) => {
  const value = entriesById.get(id)
  if (!value) throw new Error(`entrada inexistente: ${id}`)
  return value
}

const item: StudySentence = {
  sentence: { hanzi: '我是学生。', pinyin: 'wǒ shì xuésheng.', es: 'Yo soy estudiante.' },
  source: 'mission',
  moduleId: 'm1',
  code: 'S-01',
  hsk: 1,
  lessonId: 'm1-l1',
  lessonTitle: 'Primeros contactos',
  order: 0,
}

describe('normalizeSearch', () => {
  it('quita acentos, tonos, espacios y signos', () => {
    expect(normalizeSearch('Canción')).toBe('cancion')
    expect(normalizeSearch('Nǐ hǎo!')).toBe('nihao')
    expect(normalizeSearch('你好！')).toBe('你好')
  })
})

describe('matchesEntry', () => {
  it('busca por hanzi, pinyin con o sin tonos y español', () => {
    const hola = entry('w-ni-hao')
    expect(matchesEntry(hola, '你好')).toBe(true)
    expect(matchesEntry(hola, 'nihao')).toBe(true)
    expect(matchesEntry(hola, 'nǐ hǎo')).toBe(true)
    expect(matchesEntry(hola, 'hola')).toBe(true)
    expect(matchesEntry(hola, 'HOLA')).toBe(true)
    expect(matchesEntry(hola, 'adios')).toBe(false)
  })

  it('busca en el desglose literal y tolera la búsqueda vacía', () => {
    const cuidado = entry('w-xiao-xin')
    expect(matchesEntry(cuidado, 'corazon')).toBe(true)
    expect(matchesEntry(cuidado, 'pequeño')).toBe(true)
    expect(matchesEntry(cuidado, '')).toBe(true)
  })
})

describe('matchesStudySentence', () => {
  it('busca por hanzi, pinyin, traducción, lección y sector', () => {
    expect(matchesStudySentence(item, '我是')).toBe(true)
    expect(matchesStudySentence(item, 'woshi')).toBe(true)
    expect(matchesStudySentence(item, 'estudiante')).toBe(true)
    expect(matchesStudySentence(item, 'primeros')).toBe(true)
    expect(matchesStudySentence(item, 's01')).toBe(true)
    expect(matchesStudySentence(item, 'caballo')).toBe(false)
  })
})
