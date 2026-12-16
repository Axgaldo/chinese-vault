/* ─────────────────────────────────────────────────────────────────────────────
   SESIÓN DE TARJETAS DE ESTUDIO — recuperación pasiva, sin SRS ni XP.

   Delante: hanzi, pinyin o ambos (al azar por tarjeta). Al revelar: traducción,
   audio bajo demanda (nunca autoplay) y una frase de contexto si existe.
   ───────────────────────────────────────────────────────────────────────────── */

import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { contextSentences, entriesById } from '../content'
import { speakEntry, speakSentence, stopAudio } from '../lib/audio'
import { useProgress } from '../stores/useProgress'
import type { VocabEntry } from '../types/content'
import { Btn, Meter, Panel, Prompt } from './ui'
import { Pinyin } from './Pinyin'

export type CardFront = 'hanzi' | 'pinyin' | 'both'

const FRONTS: CardFront[] = ['hanzi', 'pinyin', 'both']

function randomFront(): CardFront {
  return FRONTS[Math.floor(Math.random() * FRONTS.length)]
}

interface Card {
  entry: VocabEntry
  front: CardFront
}

export function CardSession({
  entryIds,
  scopeLabel,
  onExit,
}: {
  entryIds: string[]
  scopeLabel: string
  onExit: () => void
}) {
  const navigate = useNavigate()
  const completedKey = useProgress((s) => Object.keys(s.completed).join(','))
  const completed = useMemo(() => (completedKey ? completedKey.split(',') : []), [completedKey])
  const [cards] = useState<Card[]>(() =>
    entryIds.flatMap((id) => {
      const entry = entriesById.get(id)
      return entry ? [{ entry, front: randomFront() }] : []
    }),
  )
  const [pos, setPos] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [done, setDone] = useState(false)

  const current = cards[pos]
  const entry = current?.entry

  // Cortar cualquier audio al cambiar de tarjeta o salir de la sesión.
  useEffect(() => {
    setRevealed(false)
    return () => stopAudio()
  }, [pos])

  const context = useMemo(() => {
    if (!entry) return null
    return contextSentences(entry.id, completed, undefined, 1)[0] ?? null
  }, [entry, completed])

  const next = () => {
    stopAudio()
    if (pos + 1 >= cards.length) {
      setDone(true)
    } else {
      setPos((value) => value + 1)
    }
  }

  if (cards.length === 0 || !current || !entry) return null

  if (done) {
    return (
      <div className="pop-in flex flex-col items-center gap-4 p-4 pt-10 text-center">
        <Prompt>▓ TARJETAS COMPLETADAS ▓</Prompt>
        <p className="font-display text-5xl text-vault-amber glow">🃏</p>
        <Panel className="w-full p-4">
          <p className="text-sm text-vault-500">
            {scopeLabel} · {cards.length} tarjetas
          </p>
          <p className="mt-2 text-sm text-vault-500">
            Sesión de estudio pasivo: no da XP ni modifica el repaso espaciado.
          </p>
        </Panel>
        <div className="flex w-full gap-2">
          <Btn className="flex-1" onClick={onExit}>
            OTRAS TARJETAS ▸
          </Btn>
          <Btn className="flex-1" onClick={() => navigate('/')}>
            AL MAPA ▸
          </Btn>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b border-vault-800 bg-vault-950/95 px-3 py-2 backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="min-w-0 truncate font-display text-lg text-vault-500">
            TARJETAS · {scopeLabel}
          </span>
          <div className="flex-1">
            <Meter value={pos / cards.length} />
          </div>
          <span className="font-display text-xl text-vault-300">
            {pos + 1}/{cards.length}
          </span>
        </div>
      </header>

      <div className="flex flex-1 flex-col justify-center gap-4 p-4">
        <Panel className="flex min-h-56 flex-col items-center justify-center gap-4 p-6 text-center">
          {current.front !== 'pinyin' && (
            <p className="font-hanzi text-6xl leading-tight text-vault-100">{entry.hanzi}</p>
          )}
          {current.front !== 'hanzi' && (
            <Pinyin text={entry.pinyin} className="text-3xl leading-snug text-vault-300" />
          )}
          {!revealed && (
            <p className="text-xs tracking-widest text-vault-600">¿LO RECUERDAS?</p>
          )}
        </Panel>

        {revealed ? (
          <Panel className="space-y-3 p-4 text-center">
            <p className="text-3xl text-vault-100">
              {entry.emoji && <span className="mr-2">{entry.emoji}</span>}
              {entry.es}
            </p>
            {entry.literal && <p className="text-xs text-vault-600">{entry.literal}</p>}
            <Btn
              variant="amber"
              className="w-full"
              onClick={() => speakEntry(entry)}
              aria-label={`escuchar ${entry.hanzi}`}
            >
              🔊 ESCUCHAR PALABRA
            </Btn>
            {context && (
              <div className="space-y-1 border-t border-vault-800 pt-3 text-left">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-hanzi text-lg text-vault-200">{context.hanzi}</p>
                    <Pinyin text={context.pinyin} className="text-sm text-vault-400" />
                    <p className="mt-1 text-xs text-vault-500">{context.es}</p>
                  </div>
                  <button
                    type="button"
                    aria-label="escuchar frase de contexto"
                    onClick={() => speakSentence(context)}
                    className="btn-vault shrink-0 rounded-full px-2.5 py-1 text-base leading-none"
                  >
                    🔊
                  </button>
                </div>
              </div>
            )}
          </Panel>
        ) : null}

        {revealed ? (
          <Btn className="w-full" onClick={next}>
            {pos + 1 >= cards.length ? 'TERMINAR ▸' : 'SIGUIENTE ▸'}
          </Btn>
        ) : (
          <Btn className="w-full" onClick={() => setRevealed(true)}>
            MOSTRAR RESPUESTA ▸
          </Btn>
        )}
      </div>
    </div>
  )
}
