/* ─────────────────────────────────────────────────────────────────────────────
   SESIÓN DE REPASO — ejecuta la cola mixta y actualiza SRS/XP.
   Los retos de palabra actualizan SRS; build/match dan variedad y XP.
   ───────────────────────────────────────────────────────────────────────────── */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { entriesById } from '../content'
import { dueCardIds, type Grade } from '../lib/srs'
import type { ReviewItem } from '../lib/review'
import { sfx } from '../lib/sfx'
import { useProgress } from '../stores/useProgress'
import { ChallengeView } from './challenges'
import { Btn, Chip, Meter, Panel, Prompt } from './ui'

const XP_REVIEW = 5

export function ReviewSession({
  items,
  scopeLabel,
  onExit,
}: {
  items: ReviewItem[]
  scopeLabel: string
  onExit: () => void
}) {
  const navigate = useNavigate()
  const addXp = useProgress((s) => s.addXp)
  const gradeEntry = useProgress((s) => s.gradeEntry)
  const finishReviewSession = useProgress((s) => s.finishReviewSession)
  const logActivity = useProgress((s) => s.logActivity)

  const [queue, setQueue] = useState<ReviewItem[]>(items)
  const [pos, setPos] = useState(0)
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({})
  const [xp, setXp] = useState(0)
  const [done, setDone] = useState(false)

  const current = queue[pos]
  const progress = queue.length ? pos / queue.length : 0

  const handleResult = (correct: boolean) => {
    if (!current) return
    const attemptKey =
      current.kind === 'word' && current.entry ? `word:${current.entry}` : current.key
    const first = !(attemptKey in firstTry)
    if (first) setFirstTry((previous) => ({ ...previous, [attemptKey]: correct }))

    if (current.kind === 'word' && current.entry) {
      let grade: Grade = 'again'
      if (correct) grade = first ? 'good' : 'hard'
      gradeEntry(current.entry, grade)
    }

    if (correct) {
      // Solo el primer acierto paga XP; los reintentos no.
      if (first) {
        addXp(XP_REVIEW)
        setXp((value) => value + XP_REVIEW)
        logActivity('reviews', 1)
      }
      if (pos + 1 >= queue.length) {
        finishReviewSession()
        setDone(true)
        sfx.complete()
      } else {
        setPos(pos + 1)
      }
    } else {
      // Reintento al final de la sesión.
      setQueue((previous) => [...previous, current])
      setPos(pos + 1)
    }
  }

  if (done) {
    const reviewedWords = new Set(
      queue.filter((item) => item.kind === 'word' && item.entry).map((item) => item.entry!),
    ).size
    const extras = queue.filter((item) => item.kind !== 'word').length
    const remaining = dueCardIds(useProgress.getState().srs).filter((id) =>
      entriesById.has(id),
    ).length

    return (
      <div className="pop-in flex flex-col items-center gap-4 p-4 pt-10 text-center">
        <Prompt>▓ REPASO COMPLETADO ▓</Prompt>
        <p className="font-display text-5xl text-vault-amber glow">📡</p>
        <Chip className="text-xl">+{xp} XP</Chip>
        <Panel className="w-full p-4">
          <p className="text-sm text-vault-500">
            {scopeLabel} · {reviewedWords} palabras y {extras} retos extra
          </p>
          <p className="mt-2 text-sm text-vault-500">
            Las falladas vuelven en minutos; el resto, dentro de días (repetición espaciada).
          </p>
          {remaining > 0 && (
            <p className="mt-2 text-sm text-vault-400">
              quedan {remaining} tarjetas en la cola SRS
            </p>
          )}
        </Panel>
        <div className="flex w-full gap-2">
          <Btn className="flex-1" onClick={onExit}>
            OTRO REPASO ▸
          </Btn>
          <Btn className="flex-1" onClick={() => navigate('/')}>
            AL MAPA ▸
          </Btn>
        </div>
      </div>
    )
  }

  if (!current) return null

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b border-vault-800 bg-vault-950/95 px-3 py-2 backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="min-w-0 truncate font-display text-lg text-vault-500">
            REPASO · {scopeLabel}
          </span>
          <div className="flex-1">
            <Meter value={progress} />
          </div>
          <span className="font-display text-xl text-vault-300">+{xp} XP</span>
        </div>
      </header>
      <div className="flex flex-1 flex-col justify-center p-4">
        <ChallengeView
          key={`${current.key}-${pos}`}
          step={current.step}
          awardXp={false}
          onResult={handleResult}
        />
      </div>
    </div>
  )
}
