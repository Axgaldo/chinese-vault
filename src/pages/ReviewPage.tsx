/* ─────────────────────────────────────────────────────────────────────────────
   REPASO — elige alcance y lanza una sesión mixta (SRS + repaso libre).
   El Archivo es consulta; aquí hay una sesión con inicio, progreso y final.
   ───────────────────────────────────────────────────────────────────────────── */

import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { entriesById, lessonById, moduleOfLesson, modules } from '../content'
import {
  buildReviewQueue,
  entriesForLessons,
  lastCompletedLessonIds,
  type ReviewItem,
} from '../lib/review'
import { buildCardPool, buildCardQueue, type CardPoolItem } from '../lib/cards'
import { dueCardIds, nextDueIn } from '../lib/srs'
import { useProgress } from '../stores/useProgress'
import { Btn, Chip, Panel, Prompt } from '../components/ui'
import { ReviewSession } from '../components/ReviewSession'
import { CardSession } from '../components/CardSession'

type HskLevel = 0 | 1 | 2 | 3 | 4

const HSK_LEVELS: Array<{ value: HskLevel; label: string }> = [
  { value: 0, label: 'HSK 0' },
  { value: 1, label: 'HSK 1' },
  { value: 2, label: 'HSK 2' },
  { value: 3, label: 'HSK 3' },
  { value: 4, label: 'HSK 4' },
]

const QUICK_SIZE = 20
const LAST_SIZE = 15
const CARD_SIZES = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 50, label: '50' },
  { value: 0, label: 'TODAS' },
] as const

export function ReviewPage() {
  const navigate = useNavigate()
  const records = useProgress((s) => s.completed)
  const adminMode = useProgress((s) => s.settings.adminMode)
  const srs = useProgress((s) => s.srs)
  const completed = useMemo(() => Object.keys(records), [records])
  const due = useMemo(() => dueCardIds(srs).filter((id) => entriesById.has(id)), [srs])
  const nextIn = useMemo(() => nextDueIn(srs), [srs])
  const lastLessons = useMemo(() => lastCompletedLessonIds(records, 5), [records])

  const [hsk, setHsk] = useState<HskLevel[]>([])
  const [sectors, setSectors] = useState<string[]>([])
  const [lessons, setLessons] = useState<string[]>([])
  const [cardSize, setCardSize] = useState(20)
  const [message, setMessage] = useState<string | null>(null)
  const [session, setSession] = useState<{
    items: ReviewItem[]
    label: string
    key: number
  } | null>(null)
  const [cardSession, setCardSession] = useState<{
    entryIds: string[]
    label: string
    key: number
  } | null>(null)

  const completedModules = useMemo(
    () => modules.filter((module) => module.lessons.some((lesson) => lesson.id in records)),
    [records],
  )
  // El Modo Supervisor desbloquea todo también para las tarjetas de estudio.
  const availableModules = adminMode ? modules : completedModules
  const levelModules = useMemo(
    () => availableModules.filter((module) => hsk.length === 0 || hsk.includes(module.hsk)),
    [availableModules, hsk],
  )
  const sectorLessons = useMemo(
    () =>
      modules
        .filter((module) => sectors.includes(module.id))
        .flatMap((module) =>
          module.lessons.filter((lesson) => adminMode || lesson.id in records),
        ),
    [sectors, records, adminMode],
  )
  const scopeLessonIds = useMemo(() => {
    if (lessons.length) return lessons
    if (sectors.length) return sectorLessons.map((lesson) => lesson.id)
    return levelModules.flatMap((module) =>
      module.lessons
        .filter((lesson) => adminMode || lesson.id in records)
        .map((lesson) => lesson.id),
    )
  }, [lessons, sectors, sectorLessons, levelModules, records, adminMode])
  const scopeEntries = useMemo(() => entriesForLessons(scopeLessonIds), [scopeLessonIds])

  const globalCardPool = useMemo(() => {
    const completedLessonIds = modules.flatMap((module) =>
      module.lessons
        .filter((lesson) => adminMode || lesson.id in records)
        .map((lesson) => lesson.id),
    )
    return buildCardPool(completedLessonIds, records)
  }, [records, adminMode])
  const scopeCardPool = useMemo(
    () => buildCardPool(scopeLessonIds, records),
    [scopeLessonIds, records],
  )

  const start = (scope: Parameters<typeof buildReviewQueue>[0], label: string, size: number) => {
    const items = buildReviewQueue(scope, {
      srs,
      completed,
      size,
      includeExtras: true,
    })
    if (!items.length) {
      setMessage('No hay palabras para ese alcance. Prueba con otra selección.')
      return
    }
    setMessage(null)
    setCardSession(null)
    setSession({ items, label, key: Date.now() })
  }

  const startCards = (pool: CardPoolItem[], label: string) => {
    const entryIds = buildCardQueue(pool, cardSize)
    if (!entryIds.length) {
      setMessage('No hay tarjetas para ese alcance. Prueba con otra selección.')
      return
    }
    setMessage(null)
    setSession(null)
    setCardSession({ entryIds, label, key: Date.now() })
  }

  const toggleHsk = (level: HskLevel) => {
    const next = toggleValue(hsk, level)
    setHsk(next)
    const validModules = new Set(
      modules
        .filter((module) => next.length === 0 || next.includes(module.hsk))
        .map((module) => module.id),
    )
    const nextSectors = sectors.filter((id) => validModules.has(id))
    setSectors(nextSectors)
    const validLessons = new Set(
      modules
        .filter((module) => nextSectors.includes(module.id))
        .flatMap((module) => module.lessons.map((lesson) => lesson.id)),
    )
    setLessons((previous) => previous.filter((id) => validLessons.has(id)))
  }
  const clearHsk = () => setHsk([])
  const toggleSector = (id: string) => {
    const next = toggleValue(sectors, id)
    setSectors(next)
    if (!next.length) {
      setLessons([])
      return
    }
    const validLessons = new Set(
      modules
        .filter((module) => next.includes(module.id))
        .flatMap((module) => module.lessons.map((lesson) => lesson.id)),
    )
    setLessons((previous) => previous.filter((id) => validLessons.has(id)))
  }
  const clearSectors = () => {
    setSectors([])
    setLessons([])
  }
  const toggleLesson = (id: string) => setLessons((previous) => toggleValue(previous, id))

  if (cardSession) {
    return (
      <CardSession
        key={cardSession.key}
        entryIds={cardSession.entryIds}
        scopeLabel={cardSession.label}
        onExit={() => setCardSession(null)}
      />
    )
  }

  if (session) {
    return (
      <ReviewSession
        key={session.key}
        items={session.items}
        scopeLabel={session.label}
        onExit={() => setSession(null)}
      />
    )
  }

  if (!completed.length && !due.length && !adminMode) {
    return (
      <div className="flex flex-col items-center gap-4 p-4 pt-10 text-center">
        <Prompt>▓ COLA DE REPASO ▓</Prompt>
        <Panel className="w-full p-5">
          <p className="font-display text-2xl text-vault-300">AÚN NO HAY NADA QUE REPASAR</p>
          <p className="mt-3 text-sm text-vault-500">
            Completa lecciones del mapa para llenar la cola de repaso y desbloquear los selectores
            por nivel y sector.
          </p>
        </Panel>
        <Btn className="w-full" onClick={() => navigate('/')}>
          AL MAPA ▸
        </Btn>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 p-4 pb-8">
      <Prompt>▓ COLA DE REPASO ▓</Prompt>
      <p className="text-center text-xs text-vault-600">
        {completed.length} lecciones completadas · {due.length} tarjetas vencidas
      </p>

      <Panel className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-display text-2xl text-vault-300">REPASO RÁPIDO</p>
            <p className="mt-1 text-xs leading-relaxed text-vault-500">
              Tarjetas SRS vencidas, mezcladas con lectura, oído, dictado y frases.
            </p>
          </div>
          <Chip className="shrink-0 text-vault-amber">{due.length} pendientes</Chip>
        </div>
        <Btn
          className="mt-3 w-full"
          disabled={!due.length}
          onClick={() => start({ kind: 'quick' }, 'REPASO RÁPIDO', QUICK_SIZE)}
        >
          {due.length
            ? `REPASAR ${Math.min(due.length, QUICK_SIZE)} TARJETAS ▸`
            : 'SIN TARJETAS VENCIDAS'}
        </Btn>
        {!due.length && nextIn !== null && (
          <p className="mt-2 text-center text-xs text-vault-600">
            próximo repaso en {humanize(nextIn)}
          </p>
        )}
      </Panel>

      <Panel className="p-4">
        <p className="font-display text-2xl text-vault-300">ÚLTIMAS LECCIONES</p>
        {lastLessons.length ? (
          <div className="mt-2 space-y-1">
            {lastLessons.map((lessonId) => {
              const lesson = lessonById.get(lessonId)
              const module = moduleOfLesson(lessonId)
              return (
                <p key={lessonId} className="text-xs text-vault-500">
                  <span className="text-vault-400">{module?.code}</span> · {lesson?.title}
                </p>
              )
            })}
          </div>
        ) : (
          <p className="mt-2 text-sm text-vault-500">
            Completa alguna lección y podrás repasarla aquí.
          </p>
        )}
        <Btn
          className="mt-3 w-full"
          disabled={!lastLessons.length}
          onClick={() => start({ kind: 'lessons', lessonIds: lastLessons }, 'ÚLTIMAS LECCIONES', LAST_SIZE)}
        >
          REPASAR ESTAS {lastLessons.length} LECCIONES ▸
        </Btn>
      </Panel>

      <Panel className="space-y-3 p-4">
        <div>
          <p className="font-display text-2xl text-vault-300">POR NIVEL / SECTOR</p>
          <p className="mt-1 text-xs leading-relaxed text-vault-500">
            Puedes elegir varios niveles y sectores. Si no marcas lecciones, se repasan todas las del
            sector.
          </p>
        </div>

        <LevelChips values={hsk} onToggle={toggleHsk} onClear={clearHsk} />

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-vault-600">SECTOR:</span>
          <button
            type="button"
            onClick={clearSectors}
            className={filterChip(sectors.length === 0)}
          >
            TODOS
          </button>
          {levelModules.map((module) => (
            <button
              key={module.id}
              type="button"
              onClick={() => toggleSector(module.id)}
              className={filterChip(sectors.includes(module.id))}
            >
              {module.code}
            </button>
          ))}
        </div>

        {sectors.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-vault-600">LECCIONES:</span>
            <button
              type="button"
              onClick={() => setLessons([])}
              className={filterChip(lessons.length === 0)}
            >
              TODAS
            </button>
            {sectorLessons.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => toggleLesson(lesson.id)}
                className={filterChip(lessons.includes(lesson.id))}
              >
                {moduleOfLesson(lesson.id)?.code} · {lesson.title}
              </button>
            ))}
          </div>
        )}

        {!levelModules.length && (
          <p className="text-sm text-vault-500">No hay sectores completados para estos niveles.</p>
        )}

        <Btn
          className="w-full"
          disabled={!scopeEntries.length}
          onClick={() =>
            start(
              { kind: 'lessons', lessonIds: scopeLessonIds },
              'SELECCIÓN',
              QUICK_SIZE,
            )
          }
        >
          {scopeEntries.length
            ? `REPASAR ${Math.min(scopeEntries.length, QUICK_SIZE)} DE ${scopeEntries.length} PALABRAS ▸`
            : 'ELIGE UN SECTOR O LECCIÓN'}
        </Btn>
      </Panel>

      <Panel className="p-4">
        <div>
          <p className="font-display text-2xl text-vault-300">TARJETAS DE ESTUDIO</p>
          <p className="mt-1 text-xs leading-relaxed text-vault-500">
            Hanzi, pinyin o ambos al azar. Al revelar verás la traducción, un botón para escuchar
            la palabra y una frase de contexto si existe. No da XP ni modifica el SRS.
          </p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-vault-600">TAMAÑO:</span>
          {CARD_SIZES.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setCardSize(option.value)}
              className={filterChip(cardSize === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-col gap-2">
          <Btn
            className="w-full"
            disabled={!globalCardPool.length}
            onClick={() => startCards(globalCardPool, 'TODO')}
          >
            {globalCardPool.length
              ? `TARJETAS DE TODO (${globalCardPool.length}) ▸`
              : 'SIN TARJETAS APRENDIDAS'}
          </Btn>
          <Btn
            variant="amber"
            className="w-full"
            disabled={!scopeCardPool.length}
            onClick={() => startCards(scopeCardPool, 'SELECCIÓN')}
          >
            {scopeCardPool.length
              ? `TARJETAS DE LA SELECCIÓN (${scopeCardPool.length}) ▸`
              : 'ELIGE UN SECTOR O LECCIÓN'}
          </Btn>
        </div>
      </Panel>

      {message && (
        <Panel className="p-4 text-center">
          <p className="text-sm text-vault-amber">{message}</p>
        </Panel>
      )}
    </div>
  )
}

function LevelChips({
  values,
  onToggle,
  onClear,
}: {
  values: HskLevel[]
  onToggle: (level: HskLevel) => void
  onClear: () => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-xs text-vault-600">NIVEL:</span>
      <button type="button" onClick={onClear} className={filterChip(values.length === 0)}>
        TODOS
      </button>
      {HSK_LEVELS.map((level) => (
        <button
          key={level.value}
          type="button"
          onClick={() => onToggle(level.value)}
          className={filterChip(values.includes(level.value))}
        >
          {level.label}
        </button>
      ))}
    </div>
  )
}

function toggleValue<T>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
}

function filterChip(active: boolean) {
  return `chip px-2 py-0.5 text-sm ${active ? 'border-vault-400 text-vault-300' : 'text-vault-600'}`
}

function humanize(ms: number): string {
  const min = Math.max(1, Math.round(ms / 60_000))
  if (min < 60) return `${min} min`
  const h = Math.round(min / 60)
  if (h < 24) return `${h} h`
  return `${Math.round(h / 24)} días`
}
