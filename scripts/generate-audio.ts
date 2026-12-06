/**
 * Generador de audio del curso — CHINESE VAULT
 * ─────────────────────────────────────────────────────────────────────────────
 * Sintetiza con la voz neuronal gratuita de Microsoft Edge (Read Aloud API)
 * todos los MP3 que faltan en public/audio, en chino y en español:
 *   • /audio/{id}.mp3        → palabra/frase en chino (voz zh-CN)
 *   • /audio/s-{slug}.mp3    → frase de ejemplo en chino
 *   • /audio/es-{id}.mp3     → traducción de la palabra (voz es-ES)
 *   • /audio/es-s-{slug}-{hash}.mp3 → traducción de la frase (hash del texto)
 *   • /audio/rv-{id}.mp3     → combinado chino+español del repaso auditivo
 *   • /audio/rv-s-{slug}-{hash}.mp3 → combinado de una frase
 *
 * Los rv-* se crean con ffmpeg (chino + pausa + español + cola >5 s).
 *
 * Uso:
 *   npm run audio                        # genera solo lo que falte (zh + es)
 *   npm run audio:force                  # regenera todo
 *   npm run audio -- --lang es           # solo español
 *   npm run audio -- --lang zh           # solo chino
 *   npm run audio -- --only w-ni-hao     # zh, es y combinado de ese id
 *   npm run audio -- --only es-w-ni-hao  # solo el MP3 español de ese id
 *
 * Los MP3 quedan en .gitignore: nada de binarios en Git. La app hace fallback
 * automático a la Web Speech API cuando un archivo no existe.
 * ───────────────────────────────────────────────────────────────────────────── */

import { createWriteStream } from 'node:fs'
import { existsSync, mkdirSync, renameSync, statSync, unlinkSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { pipeline } from 'node:stream/promises'
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'
import { allLessons, entriesById } from '../src/content'
import { DIALOGUES } from '../src/lib/dialogues'
import {
  combinedEntryAudioId,
  combinedSentenceAudioId,
  sentenceAudioId,
  spanishEntryAudioId,
  spanishSentenceAudioId,
  spanishTtsText,
} from '../src/lib/audioNaming'
import type { Sentence } from '../src/types/content'

type Lang = 'zh' | 'es'

const VOICES: Record<Lang, string> = {
  zh: 'zh-CN-XiaoxiaoNeural',
  es: 'es-ES-ElviraNeural',
}
const OUT_DIR = 'public/audio'

const FORCE = process.argv.includes('--force')
const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : undefined
const ONLY_BASE = ONLY?.replace(/\.mp3$/, '').replace(/^(es-|rv-|zh-)/, '')

/** Un --only lógico genera el item pedido (y su familia si no se prefija) */
function matchesOnly(file: string): boolean {
  if (!ONLY) return true
  if (file === ONLY || file === `${ONLY}.mp3`) return true
  if (!ONLY_BASE) return false
  const family = ONLY.startsWith('es-') ? 'es-' : ONLY.startsWith('rv-') ? 'rv-' : null
  if (family && !file.startsWith(family)) return false
  const base = file.replace(/\.mp3$/, '').replace(/^(es-|rv-|zh-)/, '')
  return base === ONLY_BASE || base.startsWith(`${ONLY_BASE}-`)
}
const LANG_ARG = process.argv.includes('--lang')
  ? process.argv[process.argv.indexOf('--lang') + 1]
  : undefined
if (LANG_ARG && (LANG_ARG.startsWith('--') || (LANG_ARG !== 'zh' && LANG_ARG !== 'es'))) {
  console.error('[audio] --lang debe ser "zh" o "es".')
  process.exit(1)
}
const LANG = LANG_ARG as Lang | undefined

interface Task {
  file: string
  text: string
  lang: Lang
}

/** Todas las frases candidatas (sin deduplicar): notas, builds y diálogos */
function allSentenceVariants(): Array<{ id: string; sentence: Sentence }> {
  const sentences: Sentence[] = []
  for (const lesson of allLessons) {
    for (const note of lesson.notes) sentences.push(...note.examples)
    for (const step of lesson.steps) {
      if (step.type === 'build') sentences.push(step.sentence)
    }
  }
  // diálogos de la Radio: cada línea es una frase más
  for (const d of DIALOGUES) {
    for (const line of d.lines) sentences.push(line)
  }
  const out: Array<{ id: string; sentence: Sentence }> = []
  for (const sentence of sentences) {
    const id = sentenceAudioId(sentence)
    if (id === 's-') continue
    out.push({ id, sentence })
  }
  return out
}

/** Frases de build para el audio combinado del repaso (todas las variantes) */
function buildSentenceVariants(): Array<{ id: string; sentence: Sentence }> {
  const out: Array<{ id: string; sentence: Sentence }> = []
  for (const lesson of allLessons) {
    for (const step of lesson.steps) {
      if (step.type !== 'build') continue
      const id = sentenceAudioId(step.sentence)
      if (id !== 's-') out.push({ id, sentence: step.sentence })
    }
  }
  return out
}

/** Todas las tareas de audio (chino + español) del curso */
function allTasks(): Task[] {
  const tasks: Task[] = []
  for (const [id, entry] of entriesById) {
    tasks.push({ file: `${id}.mp3`, text: entry.hanzi, lang: 'zh' })
    tasks.push({
      file: `${spanishEntryAudioId(id)}.mp3`,
      text: spanishTtsText(entry.es),
      lang: 'es',
    })
  }

  const seenZh = new Set<string>()
  const seenEs = new Set<string>()
  for (const { id, sentence } of allSentenceVariants()) {
    if (!seenZh.has(id)) {
      tasks.push({ file: `${id}.mp3`, text: sentence.hanzi, lang: 'zh' })
      seenZh.add(id)
    }
    const esText = spanishTtsText(sentence.es)
    if (!esText) continue
    const esId = spanishSentenceAudioId(sentence)
    const file = `${esId}.mp3`
    if (seenEs.has(file)) continue
    seenEs.add(file)
    tasks.push({ file, text: esText, lang: 'es' })
  }
  return tasks
}

interface CombinedTask {
  file: string
  zh: string
  es: string
  id?: string
}

/**
 * MP3 combinado por item para el repaso auditivo: chino + pausa + español +
 * cola. Se genera con ffmpeg y supera los 5 s a propósito: Android solo muestra
 * controles de pantalla de bloqueo para audio persistente (>5 s).
 */
function combinedTasks(): CombinedTask[] {
  const tasks: CombinedTask[] = []
  const seen = new Set<string>()
  for (const [id, entry] of entriesById) {
    if (!entry.hanzi.trim() || !spanishTtsText(entry.es)) continue
    const file = `${combinedEntryAudioId(id)}.mp3`
    tasks.push({
      file,
      zh: `${id}.mp3`,
      es: `${spanishEntryAudioId(id)}.mp3`,
      id,
    })
    seen.add(file)
  }
  for (const { id, sentence } of buildSentenceVariants()) {
    if (!sentence.hanzi.trim() || !spanishTtsText(sentence.es)) continue
    const file = `${combinedSentenceAudioId(sentence)}.mp3`
    if (seen.has(file)) continue
    seen.add(file)
    tasks.push({
      file,
      zh: `${id}.mp3`,
      es: `${spanishSentenceAudioId(sentence)}.mp3`,
      id,
    })
  }
  return tasks
}

function fileBytes(path: string): number {
  return existsSync(path) ? statSync(path).size : 0
}

/** Genera los MP3 combinados (requiere ffmpeg) a partir de los zh/es ya creados */
function generateCombined(): { ok: number; fail: number; skipped: number } {
  const all = combinedTasks()
  if (LANG === 'zh') {
    console.log('[audio] --lang zh: se omiten los combinados (necesitan español).')
    return { ok: 0, fail: 0, skipped: all.length }
  }

  const probe = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' })
  if (probe.error || probe.status !== 0) {
    console.warn(
      '[audio] ffmpeg no encontrado: no se generan los MP3 combinados del repaso auditivo. ' +
        'Instala ffmpeg (en CI ya está disponible) y vuelve a ejecutar npm run audio.',
    )
    return { ok: 0, fail: 0, skipped: all.length }
  }

  const tasks = all.filter((task) => {
    if (ONLY) {
      return matchesOnly(task.file) || task.id === ONLY
    }
    if (FORCE) return true
    const out = `${OUT_DIR}/${task.file}`
    if (!existsSync(out) || statSync(out).size === 0) return true
    const sourceTime = Math.max(
      existsSync(`${OUT_DIR}/${task.zh}`) ? statSync(`${OUT_DIR}/${task.zh}`).mtimeMs : 0,
      existsSync(`${OUT_DIR}/${task.es}`) ? statSync(`${OUT_DIR}/${task.es}`).mtimeMs : 0,
    )
    return statSync(out).mtimeMs < sourceTime
  })

  let ok = 0
  let fail = 0
  let skipped = all.length - tasks.length
  for (const task of tasks) {
    const zhPath = `${OUT_DIR}/${task.zh}`
    const esPath = `${OUT_DIR}/${task.es}`
    const out = `${OUT_DIR}/${task.file}`
    const partial = `${out}.part.mp3`
    if (!fileBytes(zhPath) || !fileBytes(esPath)) {
      if (LANG === 'es' || ONLY) {
        skipped++
        console.warn(
          `[audio:rv] se omite ${task.file}: faltan fuentes fuera de este alcance (${task.zh} / ${task.es}).`,
        )
        continue
      }
      fail++
      console.error(`[audio:rv] FALTAN fuentes para ${task.file} (${task.zh} / ${task.es}).`)
      continue
    }
    const result = spawnSync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-i',
        zhPath,
        '-i',
        esPath,
        '-filter_complex',
        '[0:a]apad=pad_dur=0.6[a0];[a0][1:a]concat=n=2:v=0:a=1,apad=pad_dur=0.6,apad=whole_dur=5.8[out]',
        '-map',
        '[out]',
        '-c:a',
        'libmp3lame',
        '-b:a',
        '48k',
        '-ar',
        '24000',
        '-ac',
        '1',
        partial,
      ],
      { stdio: 'ignore' },
    )
    if (result.status === 0) {
      renameSync(partial, out)
      ok++
      console.log(`[audio:rv] ${out} ← ${task.zh} + ${task.es}`)
    } else {
      fail++
      try {
        if (existsSync(partial)) unlinkSync(partial)
      } catch {
        // Nada que limpiar
      }
      console.error(`[audio:rv] FALLO al combinar ${task.file}`)
    }
  }
  return { ok, fail, skipped }
}

const xmlEscape = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

async function synthesize(tts: MsEdgeTTS, text: string, outPath: string): Promise<void> {
  const partial = `${outPath}.part`
  try {
    const { audioStream } = await tts.toStream(xmlEscape(text))
    await pipeline(audioStream, createWriteStream(partial))
    renameSync(partial, outPath)
  } catch (error) {
    try {
      if (existsSync(partial)) unlinkSync(partial)
    } catch {
      // Nada que limpiar
    }
    throw error
  }
}

async function main() {
  const all = allTasks()
  const usable = all.filter((task) => {
    if (typeof task.text === 'string' && task.text.trim()) return true
    console.warn(`[audio] AVISO: ${task.file} no tiene texto (${task.lang}); se omite.`)
    return false
  })
  const byLang = LANG ? usable.filter((task) => task.lang === LANG) : usable

  const filtered = byLang.filter((task) => {
    if (ONLY) return matchesOnly(task.file)
    if (FORCE) return true
    const p = `${OUT_DIR}/${task.file}`
    // existe y no está vacío → skip
    return !(existsSync(p) && statSync(p).size > 0)
  })

  mkdirSync(OUT_DIR, { recursive: true })

  let ok = 0
  let fail = 0

  if (!filtered.length) {
    console.log('[audio] TTS al día — no hay archivos zh/es que generar.')
  } else {
    const clients = new Map<Lang, MsEdgeTTS>()
    async function clientFor(lang: Lang): Promise<MsEdgeTTS> {
      const existing = clients.get(lang)
      if (existing) return existing
      const client = new MsEdgeTTS({ connectionTimeoutMs: 15000, synthesisTimeoutMs: 30000 })
      await client.setMetadata(VOICES[lang], OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3)
      clients.set(lang, client)
      return client
    }

    const breakdown = new Map<Lang, number>()
    for (const task of filtered) breakdown.set(task.lang, (breakdown.get(task.lang) ?? 0) + 1)
    const detail = [...breakdown.entries()].map(([lang, n]) => `${lang}: ${n}`).join(' · ')
    console.log(`[audio] ${filtered.length} archivo(s) TTS por generar (${detail})`)

    for (const [i, task] of filtered.entries()) {
      const out = `${OUT_DIR}/${task.file}`
      let generated = false
      let lastError: unknown = null
      for (let attempt = 1; attempt <= 2 && !generated; attempt++) {
        try {
          const tts = await clientFor(task.lang)
          await synthesize(tts, task.text, out)
          generated = true
        } catch (err) {
          lastError = err
          // Un cliente puede quedar con el websocket muerto: el reintento debe
          // crear uno nuevo, no reutilizar el roto.
          clients.delete(task.lang)
          if (attempt < 2) await new Promise((r) => setTimeout(r, 600))
        }
      }
      if (generated) {
        ok++
        console.log(`[audio:${task.lang}] (${i + 1}/${filtered.length}) ${out} ← "${task.text}"`)
      } else {
        fail++
        console.error(
          `[audio:${task.lang}] FALLO (${i + 1}/${filtered.length}) ${out} ← "${task.text}":`,
          lastError,
        )
      }
      // pequeño respiro entre peticiones
      await new Promise((r) => setTimeout(r, 150))
    }
  }

  const combined = generateCombined()

  console.log(
    `[audio] fin: TTS ${ok} generados / ${fail} fallos · combinados ${combined.ok} generados / ${combined.fail} fallos / ${combined.skipped} al día o fuera de alcance · ${byLang.length - filtered.length} TTS ya existían/omitidos`,
  )
  if (fail > 0 || combined.fail > 0) process.exitCode = 1
}

void main()
