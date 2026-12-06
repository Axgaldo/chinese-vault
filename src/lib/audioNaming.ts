/* ─────────────────────────────────────────────────────────────────────────────
   NOMBRES DE AUDIO — reglas compartidas entre la app y scripts/generate-audio.ts

   El chino mantiene el esquema histórico:
     /audio/{id}.mp3            palabra/ficha
     /audio/s-{slug}.mp3         frase (slug = pinyin CON tonos)

   El español de una FRASE lleva hash del texto limpio porque un mismo pinyin
   puede tener varias traducciones válidas (46 slugs lo hacen hoy). Así el MP3
   que suena siempre corresponde al `es` que se muestra:
     /audio/es-{id}.mp3                    palabra/ficha
     /audio/es-s-{slug}-{hash}.mp3          frase

   El repaso auditivo usa un único MP3 combinado por item (chino + pausa +
   español + cola) para que el móvil lo trate como audio persistente:
     /audio/rv-{id}.mp3
     /audio/rv-s-{slug}-{hash}.mp3
   ───────────────────────────────────────────────────────────────────────────── */

import type { Sentence } from '../types/content'
import { pinyinSlug } from './pinyin'

/** Slug estable de una frase: `s-{pinyin con tonos}` */
export function sentenceSlug(s: Sentence): string {
  return pinyinSlug(s.pinyin) || pinyinSlug(s.hanzi)
}

/** Id de archivo (sin extensión) del MP3 chino de una frase */
export function sentenceAudioId(s: Sentence): string {
  return `s-${sentenceSlug(s)}`
}

/**
 * Texto español para TTS: quita anotaciones entre paréntesis, normaliza
 * separadores y espacios. No cambia el texto que se muestra en la UI.
 */
export function spanishTtsText(es: string): string {
  const clean = es
    .normalize('NFC')
    .replace(/\s*[（(][^)）]*[)）]/g, '')
    .replace(/\s*\/\s*/g, ' o ')
    .replace(/;/g, '. ')
    .replace(/·/g, ', ')
    .replace(/…/g, '...')
    .replace(/\s+/g, ' ')
    .trim()
  return clean || es.trim()
}

/** Hash corto y determinista (FNV-1a 32 bits → base36, 6 caracteres) */
export function shortHash(text: string): string {
  let hash = 2166136261
  const input = text.normalize('NFC')
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(36).padStart(6, '0').slice(0, 6)
}

/** Id de archivo (sin extensión) del MP3 español de una palabra */
export function spanishEntryAudioId(entryId: string): string {
  return `es-${entryId}`
}

/** Id de archivo (sin extensión) del MP3 español de una frase */
export function spanishSentenceAudioId(sentence: Sentence): string {
  return `es-s-${sentenceSlug(sentence)}-${shortHash(spanishTtsText(sentence.es))}`
}

/** Id de archivo (sin extensión) del MP3 combinado de una palabra */
export function combinedEntryAudioId(entryId: string): string {
  return `rv-${entryId}`
}

/** Id de archivo (sin extensión) del MP3 combinado de una frase */
export function combinedSentenceAudioId(sentence: Sentence): string {
  return `rv-s-${sentenceSlug(sentence)}-${shortHash(spanishTtsText(sentence.es))}`
}
