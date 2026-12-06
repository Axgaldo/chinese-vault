import { describe, expect, it } from 'vitest'
import {
  combinedEntryAudioId,
  combinedSentenceAudioId,
  sentenceAudioId,
  sentenceSlug,
  shortHash,
  spanishEntryAudioId,
  spanishSentenceAudioId,
  spanishTtsText,
} from './audioNaming'

const sentence = {
  hanzi: '我的妈妈是老师。',
  pinyin: 'wǒ de māma shì lǎoshī.',
  es: 'Mi madre es profesora (lit. maestra).',
}

describe('spanishTtsText', () => {
  it('quita anotaciones entre paréntesis y normaliza separadores', () => {
    expect(spanishTtsText('chino (idioma)')).toBe('chino')
    expect(spanishTtsText('a/b; c')).toBe('a o b. c')
  })

  it('no deja espacios dobles ni vacíos', () => {
    const text = spanishTtsText('  hola   (nota)  mundo  ')
    expect(text).toBe('hola mundo')
    expect(text.length).toBeGreaterThan(0)
  })

  it('soporta paréntesis de ancho completo y es idempotente', () => {
    expect(spanishTtsText('hola（nota）')).toBe('hola')
    expect(spanishTtsText(spanishTtsText('  a (b)  '))).toBe('a')
  })
})

describe('shortHash', () => {
  it('es determinista, corto y distingue textos', () => {
    const a = shortHash('hola')
    expect(a).toHaveLength(6)
    expect(shortHash('hola')).toBe(a)
    expect(shortHash('adiós')).not.toBe(a)
  })
})

describe('variantes de una misma frase', () => {
  it('distinto texto español produce distinto MP3 (hash)', () => {
    const a = { ...sentence, es: 'Mi madre es profesora.' }
    const b = { ...sentence, es: 'Mi mamá es maestra.' }
    expect(spanishSentenceAudioId(a)).not.toBe(spanishSentenceAudioId(b))
    expect(combinedSentenceAudioId(a)).not.toBe(combinedSentenceAudioId(b))
  })
})

describe('nombres de audio', () => {
  it('palabra española y combinada', () => {
    expect(spanishEntryAudioId('w-ni-hao')).toBe('es-w-ni-hao')
    expect(combinedEntryAudioId('w-ni-hao')).toBe('rv-w-ni-hao')
  })

  it('frase: slug del pinyin + hash del texto limpio', () => {
    const slug = sentenceSlug(sentence)
    const hash = shortHash(spanishTtsText(sentence.es))
    expect(sentenceAudioId(sentence)).toBe(`s-${slug}`)
    expect(spanishSentenceAudioId(sentence)).toBe(`es-s-${slug}-${hash}`)
    expect(combinedSentenceAudioId(sentence)).toBe(`rv-s-${slug}-${hash}`)
  })

  it('el slug conserva tonos y convierte ü en v', () => {
    expect(sentenceSlug({ hanzi: '女儿', pinyin: "nǚ'ér", es: 'hija' })).toBe('nv3-er2')
  })

  it('los nombres no contienen barras ni espacios', () => {
    for (const id of [spanishEntryAudioId('w-ni-hao'), spanishSentenceAudioId(sentence)]) {
      expect(id).not.toMatch(/[/\s]/)
    }
  })
})
