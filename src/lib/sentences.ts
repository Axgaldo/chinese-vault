/* ─────────────────────────────────────────────────────────────────────────────
   BANCO DE FRASES DEL ARCHIVO — frases reales del curso asociadas a palabras.

   Fuentes (en orden de prioridad):
   1. build de las misiones (lecciones completadas)
   2. ejemplos de los apuntes de gramática (lecciones completadas)
   3. líneas de los diálogos de la Radio (sectores completados)

   La lista se deduplica por hanzi+pinyin y gana la primera aparición en orden
   de curso. No hay datos manuales: cualquier módulo/lección/diálogo nuevo entra
   solo. El audio ya existe (`s-{pinyinSlug}.mp3`) o cae al TTS del navegador.
   ───────────────────────────────────────────────────────────────────────────── */

import type { Sentence, VocabEntry, VaultModule } from '../types/content'
import { allLessons, entriesById, moduleById, modules } from '../content'
import { unlockedDialogues } from './dialogues'

export type SentenceSource = 'mission' | 'note' | 'radio'

/** Una frase del curso + de dónde sale y a qué sector pertenece */
export interface StudySentence {
  sentence: Sentence
  source: SentenceSource
  /** Sector/módulo al que pertenece (S-00, S-01…) */
  moduleId: string
  code: string
  hsk: VaultModule['hsk']
  /** Lección que la contiene (misiones y apuntes) */
  lessonId?: string
  lessonTitle?: string
  /** Diálogo que la contiene (Radio) */
  dialogueId?: string
  dialogueTitle?: string
  /** Orden estable de aparición en el curso */
  order: number
}

/** Frases agrupadas por sector, para la pestaña FRASES del Archivo */
export interface SentenceGroup {
  moduleId: string
  code: string
  title: string
  hsk: VaultModule['hsk']
  items: StudySentence[]
}

/** Clave de deduplicación: mismo hanzi y pinyin = la misma frase */
export function sentenceKey(sentence: Sentence): string {
  return `${sentence.hanzi}|${sentence.pinyin}`
}

const SOURCE_RANK: Record<SentenceSource, number> = { mission: 0, note: 1, radio: 2 }

const MODULE_ORDER = new Map(modules.map((module, index) => [module.id, index]))

/** Mapa hanzi → entrada (hoy no hay hanzi repetidos; si algún día los hay, gana el primero) */
const entriesByHanzi = new Map<string, VocabEntry>()
for (const entry of entriesById.values()) {
  if (!entriesByHanzi.has(entry.hanzi)) entriesByHanzi.set(entry.hanzi, entry)
}

const MAX_ENTRY_HANZI = Math.max(1, ...[...entriesByHanzi.keys()].map((hanzi) => [...hanzi].length))

/** Puntuación que no convierte una ficha en frase: 十 → 十, 你好！ → 你好 */
const SENTENCE_PUNCTUATION = /[。，？！、；：,.?!;:\s…·“”‘’"'（）()《》【】]/g

/** ¿Es una sola entrada del diccionario disfrazada de frase? (十, 妈, 你好…) */
function isSingleEntry(sentence: Sentence): boolean {
  return entriesByHanzi.has(sentence.hanzi.replace(SENTENCE_PUNCTUATION, ''))
}

/**
 * Frases únicas de lo ya visto, en orden de curso.
 * Solo lecciones completadas y diálogos de sectores completados.
 * Se excluyen las fichas sueltas (十, 妈, 你好…): el banco es de frases reales.
 */
export function unlockedStudySentences(completedLessonIds: string[]): StudySentence[] {
  const out: StudySentence[] = []
  const seen = new Set<string>()

  const push = (sentence: Sentence, base: Omit<StudySentence, 'sentence' | 'order'>) => {
    if (isSingleEntry(sentence)) return
    const key = sentenceKey(sentence)
    if (seen.has(key)) return
    seen.add(key)
    out.push({ sentence, order: out.length, ...base })
  }

  for (const module of modules) {
    for (const lesson of module.lessons) {
      if (!completedLessonIds.includes(lesson.id)) continue

      for (const step of lesson.steps) {
        if (step.type !== 'build') continue
        push(step.sentence, {
          source: 'mission',
          moduleId: module.id,
          code: module.code,
          hsk: module.hsk,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
        })
      }

      for (const note of lesson.notes) {
        for (const sentence of note.examples) {
          push(sentence, {
            source: 'note',
            moduleId: module.id,
            code: module.code,
            hsk: module.hsk,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
          })
        }
      }
    }
  }

  // La Radio va después de las lecciones; al agrupar por sector, sus líneas
  // quedan al final del grupo de ese sector.
  for (const dialogue of unlockedDialogues(completedLessonIds)) {
    const module = moduleById.get(dialogue.sector)
    if (!module) continue
    for (const line of dialogue.lines) {
      push(line, {
        source: 'radio',
        moduleId: module.id,
        code: module.code,
        hsk: module.hsk,
        dialogueId: dialogue.id,
        dialogueTitle: dialogue.title,
      })
    }
  }

  return out
}

/**
 * Frases donde aparece una palabra, para su ficha del Archivo.
 * Prioriza misiones > apuntes > radio y, dentro de cada grupo, las más cortas.
 * El tope evita que palabras como 我 inunden la ficha.
 */
export function sentencesForEntry(
  entryId: string,
  completedLessonIds: string[],
  max = 5,
): StudySentence[] {
  const entry = entriesById.get(entryId)
  if (!entry) return []

  return unlockedStudySentences(completedLessonIds)
    .filter((item) => item.sentence.hanzi.includes(entry.hanzi))
    .sort((a, b) => {
      const source = SOURCE_RANK[a.source] - SOURCE_RANK[b.source]
      if (source !== 0) return source
      const length = a.sentence.hanzi.length - b.sentence.hanzi.length
      if (length !== 0) return length
      return a.order - b.order
    })
    .slice(0, max)
}

/**
 * Palabras del registro que aparecen en una frase, por coincidencia más larga
 * de izquierda a derecha (中国 → 中国, no 中 + 国). No es una segmentación
 * lingüística oficial: es el vocabulario del Archivo que el morador reconoce.
 */
export function keywordsInSentence(sentence: Sentence): VocabEntry[] {
  const chars = [...sentence.hanzi]
  const out: VocabEntry[] = []
  const seen = new Set<string>()
  let i = 0

  while (i < chars.length) {
    let matched: VocabEntry | undefined
    let matchedLength = 0

    for (let len = Math.min(MAX_ENTRY_HANZI, chars.length - i); len >= 1; len--) {
      const fragment = chars.slice(i, i + len).join('')
      const entry = entriesByHanzi.get(fragment)
      if (entry) {
        matched = entry
        matchedLength = len
        break
      }
    }

    if (matched) {
      if (!seen.has(matched.id)) {
        seen.add(matched.id)
        out.push(matched)
      }
      i += matchedLength
    } else {
      i += 1
    }
  }

  return out
}

/** Agrupa las frases por sector (S-00, S-01…) conservando el orden del curso */
export function groupStudySentences(items: StudySentence[]): SentenceGroup[] {
  const groups = new Map<string, SentenceGroup>()

  for (const item of items) {
    let group = groups.get(item.moduleId)
    if (!group) {
      const module = moduleById.get(item.moduleId)
      group = {
        moduleId: item.moduleId,
        code: item.code,
        title: module?.title ?? item.code,
        hsk: item.hsk,
        items: [],
      }
      groups.set(item.moduleId, group)
    }
    group.items.push(item)
  }

  return [...groups.values()].sort(
    (a, b) =>
      (MODULE_ORDER.get(a.moduleId) ?? Number.MAX_SAFE_INTEGER) -
      (MODULE_ORDER.get(b.moduleId) ?? Number.MAX_SAFE_INTEGER),
  )
}

/** Todas las lecciones: atajo para el modo supervisor (godmode) */
export function allLessonIds(): string[] {
  return allLessons.map((lesson) => lesson.id)
}
