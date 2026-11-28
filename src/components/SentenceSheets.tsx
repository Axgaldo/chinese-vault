/* ─────────────────────────────────────────────────────────────────────────────
   FICHAS DE FRASES DEL ARCHIVO
   · WordSentencesSheet: las frases de una palabra (modo FRASES de la rejilla)
   · SentenceDetailSheet: una frase + audio + sus palabras clave
   ───────────────────────────────────────────────────────────────────────────── */

import { useEffect, useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { VocabEntry } from '../types/content'
import { speakEntry, speakSentence, stopAudio } from '../lib/audio'
import { keywordsInSentence, sentencesForEntry, type StudySentence } from '../lib/sentences'
import { Pinyin } from './Pinyin'
import { Btn, Panel } from './ui'

const SOURCE_LABEL: Record<StudySentence['source'], string> = {
  mission: 'MISIÓN',
  note: 'APUNTE',
  radio: 'RADIO',
}

const SOURCE_CLASS: Record<StudySentence['source'], string> = {
  mission: 'text-vault-amber',
  note: 'text-vault-teal',
  radio: 'text-vault-purple',
}

/** Etiqueta corta de la fuente (MISIÓN / APUNTE / RADIO) */
export function SentenceSourceBadge({ source }: { source: StudySentence['source'] }) {
  return (
    <span className={`shrink-0 text-[10px] tracking-wider ${SOURCE_CLASS[source]}`}>
      {SOURCE_LABEL[source]}
    </span>
  )
}

function contextLabel(item: StudySentence): string {
  if (item.source === 'radio') return `${item.code} · ${item.dialogueTitle ?? 'Radio'}`
  return `${item.code} · ${item.lessonTitle ?? item.code}`
}

/** Panel modal compartido (cierra con Escape, con el fondo o con ✕) */
function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  // Cerrar con la X, el fondo, Escape o el botón ATRÁS del móvil. Al abrir
  // empujamos una entrada de historial con marca; atrás la consume y cierra la
  // ficha sin cambiar de ruta (sin volver a Inicio).
  const close = () => {
    const state = history.state as { __cvSheet?: boolean } | null
    if (state?.__cvSheet) history.back()
    else onCloseRef.current()
  }
  const closeRef = useRef(close)
  closeRef.current = close

  const pushedRef = useRef(false)
  useEffect(() => {
    if (!pushedRef.current) {
      pushedRef.current = true
      const previous = (history.state ?? {}) as Record<string, unknown>
      history.pushState({ ...previous, __cvSheet: true }, '')
    }
    const onPop = () => onCloseRef.current()
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Portal a #root (NO a body): así el overlay queda fuera del shell, que con el
  // VFX glitch anima transform/filter y lo convierte en containing block de
  // position:fixed (el panel acababa al fondo de la página). A la vez, #root es
  // el contenedor de eventos de React, así que los botones del portal responden.
  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/80 p-3 sm:items-center"
      role="presentation"
      onClick={close}
    >
      <Panel
        solid
        className="max-h-[85vh] w-full max-w-[430px] overflow-y-auto p-4"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl tracking-wider text-vault-300">{title}</h2>
          <Btn className="px-2 py-1 text-xl" onClick={close} aria-label="cerrar">
            ✕
          </Btn>
        </div>
        {children}
      </Panel>
    </div>,
    document.getElementById('root') ?? document.body,
  )
}

/** Las frases de una palabra (hasta 5, priorizando misiones) */
export function WordSentencesSheet({
  entry,
  completed,
  onClose,
}: {
  entry: VocabEntry
  completed: string[]
  onClose: () => void
}) {
  const items = useMemo(() => sentencesForEntry(entry.id, completed, 5), [entry.id, completed])

  // Al abrir la ficha suena la palabra; el timer evita el doble efecto de StrictMode.
  useEffect(() => {
    let cancelled = false
    const timer = window.setTimeout(() => {
      if (!cancelled) speakEntry(entry)
    }, 0)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      stopAudio()
    }
  }, [entry])

  return (
    <Sheet title="VER EJEMPLOS" onClose={onClose}>
      <div className="flex items-center gap-3">
        {entry.emoji && <span className="text-3xl">{entry.emoji}</span>}
        <div className="min-w-0">
          <div className="font-hanzi text-3xl text-vault-100">{entry.hanzi}</div>
          <Pinyin text={entry.pinyin} className="text-base" />
          <p className="text-sm text-vault-500">{entry.es}</p>
        </div>
      </div>

      <Btn className="mt-3 w-full" onClick={() => speakEntry(entry)}>
        🔊 ESCUCHAR PALABRA
      </Btn>

      <div className="mt-4 border-t border-vault-700 pt-3">
        <p className="text-xs tracking-wider text-vault-600">
          FRASES DONDE APARECE {items.length ? `· ${items.length}` : ''}
        </p>
        {items.length ? (
          <div className="mt-2 flex flex-col gap-2">
            {items.map((item) => (
              <button
                key={item.order}
                type="button"
                className="choice w-full rounded p-2 text-left"
                onClick={() => speakSentence(item.sentence, undefined, true)}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-hanzi text-lg leading-snug text-vault-100">{item.sentence.hanzi}</span>
                  <span className={`shrink-0 text-[10px] tracking-wider ${SOURCE_CLASS[item.source]}`}>
                    {SOURCE_LABEL[item.source]}
                  </span>
                </div>
                <Pinyin text={item.sentence.pinyin} className="text-xs" />
                <p className="text-xs text-vault-500">{item.sentence.es}</p>
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm leading-relaxed text-vault-500">
            Aún no hay frases registradas para esta entrada. Sigue completando misiones y aparecerán aquí.
          </p>
        )}
      </div>
    </Sheet>
  )
}

/** Ficha de una frase: audio + información de todas sus palabras clave */
export function SentenceDetailSheet({ item, onClose }: { item: StudySentence; onClose: () => void }) {
  const words = useMemo(() => keywordsInSentence(item.sentence), [item.sentence])

  // Al abrir la ficha suena la frase automáticamente; al cerrarla se corta.
  // El timer evita el doble efecto de StrictMode en desarrollo (dos audios).
  useEffect(() => {
    let cancelled = false
    const timer = window.setTimeout(() => {
      if (!cancelled) speakSentence(item.sentence, undefined, true)
    }, 0)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      stopAudio()
    }
  }, [item.sentence])

  return (
    <Sheet title="FRASE DE EJEMPLO" onClose={onClose}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`chip px-1.5 py-0 text-[10px] tracking-wider ${SOURCE_CLASS[item.source]}`}>
          {SOURCE_LABEL[item.source]}
        </span>
        <span className="text-[11px] text-vault-600">{contextLabel(item)}</span>
      </div>

      <p className="mt-3 font-hanzi text-3xl leading-snug text-vault-100">{item.sentence.hanzi}</p>
      <Pinyin text={item.sentence.pinyin} className="mt-1 text-base" />
      <p className="mt-1 text-sm text-vault-500">{item.sentence.es}</p>

      <Btn className="mt-3 w-full" onClick={() => speakSentence(item.sentence, undefined, true)}>
        🔊 ESCUCHAR FRASE
      </Btn>

      <div className="mt-4 border-t border-vault-700 pt-3">
        <p className="text-xs tracking-wider text-vault-600">PALABRAS CLAVE</p>
        <p className="mb-2 text-[10px] text-vault-600">toca una palabra para oírla</p>
        {words.length ? (
          <div className="flex flex-wrap gap-1.5">
            {words.map((word) => (
              <button
                key={word.id}
                type="button"
                className="choice rounded px-2 py-1 text-left"
                onClick={() => speakEntry(word)}
              >
                <span className="flex items-center gap-1">
                  {word.emoji && <span>{word.emoji}</span>}
                  <span className="font-hanzi text-base text-vault-100">{word.hanzi}</span>
                </span>
                <Pinyin text={word.pinyin} className="text-[11px]" />
                <span className="block text-[10px] text-vault-500">{word.es}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-vault-500">No hay palabras del archivo reconocidas en esta frase.</p>
        )}
      </div>
    </Sheet>
  )
}
