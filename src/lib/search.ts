/* ─────────────────────────────────────────────────────────────────────────────
   BÚSQUEDA DEL ARCHIVO — palabras y frases.
   Normaliza acentos, tonos, espacios y signos; busca en hanzi, pinyin (con o
   sin tonos) y español. Sin dependencias de UI para poder testearla aparte.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VocabEntry } from '../types/content'
import { normalizePinyin } from './pinyin'
import type { StudySentence } from './sentences'

/** Texto normalizado: sin acentos/tonos, minúsculas, sin espacios ni signos. */
export function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9\u4e00-\u9fff]/g, '')
}

/** ¿La entrada coincide con la búsqueda? hanzi · pinyin · español · literal */
export function matchesEntry(entry: VocabEntry, query: string): boolean {
  const raw = query.trim()
  if (!raw) return true
  if (entry.hanzi.includes(raw)) return true

  const pinyin = normalizePinyin(raw)
  if (pinyin && normalizePinyin(entry.pinyin).includes(pinyin)) return true

  const text = normalizeSearch(raw)
  if (!text) return false
  return (
    normalizeSearch(entry.es).includes(text) ||
    normalizeSearch(entry.literal ?? '').includes(text)
  )
}

/** ¿La frase coincide con la búsqueda? hanzi · pinyin · traducción · contexto */
export function matchesStudySentence(item: StudySentence, query: string): boolean {
  const raw = query.trim()
  if (!raw) return true

  const { sentence } = item
  if (sentence.hanzi.includes(raw)) return true

  const pinyin = normalizePinyin(raw)
  if (pinyin && normalizePinyin(sentence.pinyin).includes(pinyin)) return true

  const text = normalizeSearch(raw)
  if (!text) return false
  return (
    normalizeSearch(sentence.es).includes(text) ||
    normalizeSearch(item.lessonTitle ?? '').includes(text) ||
    normalizeSearch(item.dialogueTitle ?? '').includes(text) ||
    normalizeSearch(item.code).includes(text)
  )
}
