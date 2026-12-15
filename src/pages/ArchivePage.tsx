/* ─────────────────────────────────────────────────────────────────────────────
   ARCHIVO DEL REFUGIO — banco desbloqueable de palabras, gramática y frases.

   · PALABRAS: fichas con audio / oral / escritura / frases de ejemplo.
   · GRAMÁTICA: apuntes de las lecciones completadas.
   · FRASES: banco de frases reales agrupadas por sector (S-00, S-01…).

   Con el modo supervisor (godmode) se desbloquea TODO el archivo.
   ───────────────────────────────────────────────────────────────────────────── */

import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { entriesById, modules, seenEntries, unlockedNotes } from '../content'
import { speakEntry, speakSentence } from '../lib/audio'
import { matchesEntry, matchesStudySentence } from '../lib/search'
import {
  allLessonIds,
  groupStudySentences,
  unlockedStudySentences,
  type StudySentence,
} from '../lib/sentences'
import { useProgress } from '../stores/useProgress'
import { Panel, Prompt, SectionTitle } from '../components/ui'
import { Pinyin } from '../components/Pinyin'
import {
  SentenceDetailSheet,
  SentenceSourceBadge,
  WordSentencesSheet,
} from '../components/SentenceSheets'
import type { VaultModule, VocabEntry } from '../types/content'

type HskFilter = 0 | 1 | 2 | 3 | 4

type StudyVisibility = 'hanzi' | 'hanzi-pinyin' | 'hanzi-es' | 'all'

// El botón rota en este orden: TODO → sin traducción → sin pinyin → solo hanzi.
const STUDY_VISIBILITIES: Array<{ value: StudyVisibility; label: string }> = [
  { value: 'all', label: 'TODO' },
  { value: 'hanzi-pinyin', label: '漢+拼' },
  { value: 'hanzi-es', label: '漢+ES' },
  { value: 'hanzi', label: '漢' },
]

const HSK_FILTERS: Array<{ value: HskFilter; label: string }> = [
  { value: 0, label: 'HSK 0' },
  { value: 1, label: 'HSK 1' },
  { value: 2, label: 'HSK 2' },
  { value: 3, label: 'HSK 3' },
  { value: 4, label: 'HSK 4' },
]

const WORD_MODES = [
  ['sentences', '📖 VER EJEMPLOS'],
  ['listen', '🔊 ESCUCHAR'],
  ['speak', '🎤 PRONUNCIAR'],
  ['write', '✍️ ESCRIBIR'],
] as const

const WORDS_PER_PAGE = 60
const NOTES_PER_PAGE = 12
const SENTENCE_GROUPS_PER_PAGE = 4

export function ArchivePage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<'palabras' | 'gramatica' | 'frases'>('palabras')
  const [mode, setMode] = useState<'sentences' | 'listen' | 'speak' | 'write'>('sentences')

  const [query, setQuery] = useState('')
  const [studyVisibility, setStudyVisibility] = useState<StudyVisibility>('all')
  const [wordFilter, setWordFilter] = useState<string[]>([])
  const [sentenceFilter, setSentenceFilter] = useState<string[]>([])
  const [wordHsk, setWordHsk] = useState<HskFilter[]>([])
  const [sentenceHsk, setSentenceHsk] = useState<HskFilter[]>([])
  const [newestFirst, setNewestFirst] = useState(true)

  // paginación progresiva: con todo el curso visto son 800+ fichas y 100+
  // apuntes — volcarlos de golpe congela el navegador móvil
  const [wordPage, setWordPage] = useState(0)
  const [notePage, setNotePage] = useState(0)
  const [sentencePage, setSentencePage] = useState(0)

  const [selectedWordId, setSelectedWordId] = useState<string | null>(null)
  const [selectedSentence, setSelectedSentence] = useState<StudySentence | null>(null)

  const completedKey = useProgress((s) => Object.keys(s.completed).join(','))
  const adminMode = useProgress((s) => s.settings.adminMode)

  const completed = useMemo(() => (completedKey ? completedKey.split(',') : []), [completedKey])
  const everyLesson = useMemo(() => allLessonIds(), [])
  const effectiveCompleted = adminMode ? everyLesson : completed
  const trimmedQuery = query.trim()

  // Modo estudio: por defecto TODO y sin persistencia. Las fichas al tocar
  // revelan siempre todo; el modo solo oculta campos en las tarjetas.
  const showPinyin = studyVisibility !== 'hanzi' && studyVisibility !== 'hanzi-es'
  const showSpanish = studyVisibility !== 'hanzi' && studyVisibility !== 'hanzi-pinyin'
  const showEmoji = studyVisibility === 'all'
  const currentStudyLabel =
    STUDY_VISIBILITIES.find((option) => option.value === studyVisibility)?.label ?? 'TODO'

  // Godmode: el supervisor ve el archivo completo (palabras, apuntes y frases)
  const seen = useMemo(
    () =>
      adminMode
        ? modules.flatMap((m) => m.entries.map((entry) => entry.id))
        : seenEntries(completed),
    [adminMode, completed],
  )
  const notes = useMemo(
    () => unlockedNotes(adminMode ? everyLesson : completed),
    [adminMode, everyLesson, completed],
  )
  const studySentences = useMemo(() => unlockedStudySentences(effectiveCompleted), [effectiveCompleted])
  const sentenceGroups = useMemo(() => groupStudySentences(studySentences), [studySentences])

  const entryModule = useMemo(() => {
    const map = new Map<string, VaultModule>()
    for (const module of modules) {
      for (const entry of module.entries) map.set(entry.id, module)
    }
    return map
  }, [])

  const wordsForLevel = useMemo(
    () =>
      seen
        .map((id) => entriesById.get(id))
        .filter((entry): entry is VocabEntry => Boolean(entry))
        .filter((entry) => {
          const module = entryModule.get(entry.id)
          if (!module) return false
          if (wordHsk.length > 0 && !wordHsk.includes(module.hsk)) return false
          return matchesEntry(entry, trimmedQuery)
        }),
    [seen, entryModule, wordHsk, trimmedQuery],
  )

  const words = useMemo(
    () =>
      wordsForLevel.filter((entry) => {
        const module = entryModule.get(entry.id)
        return wordFilter.length === 0 || (module ? wordFilter.includes(module.id) : false)
      }),
    [wordsForLevel, entryModule, wordFilter],
  )

  const wordIdSet = useMemo(() => new Set(wordsForLevel.map((entry) => entry.id)), [wordsForLevel])
  const wordModules = useMemo(
    () =>
      modules.filter(
        (module) =>
          (wordHsk.length === 0 || wordHsk.includes(module.hsk)) &&
          module.entries.some((entry) => wordIdSet.has(entry.id)),
      ),
    [wordIdSet, wordHsk],
  )

  const sentenceGroupsForLevel = useMemo(
    () =>
      sentenceGroups.filter(
        (group) => sentenceHsk.length === 0 || sentenceHsk.includes(group.hsk),
      ),
    [sentenceGroups, sentenceHsk],
  )
  const sentenceGroupsMatching = useMemo(
    () =>
      sentenceGroupsForLevel
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => matchesStudySentence(item, trimmedQuery)),
        }))
        .filter((group) => group.items.length > 0),
    [sentenceGroupsForLevel, trimmedQuery],
  )
  const sentenceModules = useMemo(
    () => modules.filter((module) => sentenceGroupsMatching.some((group) => group.moduleId === module.id)),
    [sentenceGroupsMatching],
  )
  const filteredSentenceGroups = useMemo(
    () =>
      sentenceGroupsMatching.filter(
        (group) => sentenceFilter.length === 0 || sentenceFilter.includes(group.moduleId),
      ),
    [sentenceGroupsMatching, sentenceFilter],
  )

  const orderedWords = useMemo(
    () => (newestFirst ? [...words].reverse() : words),
    [words, newestFirst],
  )
  const orderedNotes = useMemo(
    () => (newestFirst ? [...notes].reverse() : notes),
    [notes, newestFirst],
  )
  const orderedSentenceGroups = useMemo(
    () =>
      newestFirst
        ? [...filteredSentenceGroups]
            .reverse()
            .map((group) => ({ ...group, items: [...group.items].reverse() }))
        : filteredSentenceGroups,
    [filteredSentenceGroups, newestFirst],
  )

  const shownWords = orderedWords.slice(0, (wordPage + 1) * WORDS_PER_PAGE)
  const shownNotes = orderedNotes.slice(0, (notePage + 1) * NOTES_PER_PAGE)
  const shownSentenceGroups = orderedSentenceGroups.slice(
    0,
    (sentencePage + 1) * SENTENCE_GROUPS_PER_PAGE,
  )
  const remainingSentences = orderedSentenceGroups
    .slice((sentencePage + 1) * SENTENCE_GROUPS_PER_PAGE)
    .reduce((total, group) => total + group.items.length, 0)

  const selectedWord = selectedWordId ? entriesById.get(selectedWordId) : undefined
  const archiveEmpty = seen.length === 0 && notes.length === 0 && studySentences.length === 0

  const pickWordFilter = (filter: string) => {
    setWordFilter((previous) => toggleValue(previous, filter))
    setWordPage(0)
  }
  const clearWordFilter = () => {
    setWordFilter([])
    setWordPage(0)
  }
  const pickWordHsk = (hsk: HskFilter) => {
    const next = toggleValue(wordHsk, hsk)
    setWordHsk(next)
    if (next.length) {
      const valid = new Set(modules.filter((module) => next.includes(module.hsk)).map((module) => module.id))
      setWordFilter((previous) => previous.filter((id) => valid.has(id)))
    }
    setWordPage(0)
  }
  const clearWordHsk = () => {
    setWordHsk([])
    setWordPage(0)
  }
  const pickSentenceFilter = (filter: string) => {
    setSentenceFilter((previous) => toggleValue(previous, filter))
    setSentencePage(0)
  }
  const clearSentenceFilter = () => {
    setSentenceFilter([])
    setSentencePage(0)
  }
  const pickSentenceHsk = (hsk: HskFilter) => {
    const next = toggleValue(sentenceHsk, hsk)
    setSentenceHsk(next)
    if (next.length) {
      const valid = new Set(modules.filter((module) => next.includes(module.hsk)).map((module) => module.id))
      setSentenceFilter((previous) => previous.filter((id) => valid.has(id)))
    }
    setSentencePage(0)
  }
  const clearSentenceHsk = () => {
    setSentenceHsk([])
    setSentencePage(0)
  }
  const pickQuery = (value: string) => {
    setQuery(value)
    setWordFilter([])
    setSentenceFilter([])
    setWordPage(0)
    setSentencePage(0)
  }
  const pickOrder = (next: boolean) => {
    setNewestFirst(next)
    setWordPage(0)
    setNotePage(0)
    setSentencePage(0)
  }
  const cycleStudyVisibility = () => {
    const index = STUDY_VISIBILITIES.findIndex((option) => option.value === studyVisibility)
    const next = STUDY_VISIBILITIES[(index + 1) % STUDY_VISIBILITIES.length]
    setStudyVisibility(next.value)
  }

  return (
    <div className="flex flex-col gap-3 p-4 pb-8">
      <Prompt className="pt-1">▓ ARCHIVO DEL REFUGIO ▓</Prompt>
      {adminMode && (
        <p className="text-center text-xs tracking-wider text-vault-teal">
          👁 MODO SUPERVISOR · ARCHIVO COMPLETO DESBLOQUEADO
        </p>
      )}

      <div className="grid grid-cols-3 gap-2">
        <TabButton active={tab === 'palabras'} onClick={() => setTab('palabras')}>
          PALABRAS ({seen.length})
        </TabButton>
        <TabButton active={tab === 'gramatica'} onClick={() => setTab('gramatica')}>
          GRAMÁTICA ({notes.length})
        </TabButton>
        <TabButton active={tab === 'frases'} onClick={() => setTab('frases')}>
          FRASES ({studySentences.length})
        </TabButton>
      </div>

      {((tab === 'palabras' && seen.length > 0) || (tab === 'frases' && studySentences.length > 0)) && (
        <>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={query}
              onChange={(event) => pickQuery(event.target.value)}
              placeholder="🔍 hanzi, pinyin o español…"
              className="choice min-w-0 flex-1 rounded px-3 py-2 text-sm text-vault-100 outline-none placeholder:text-vault-600"
              autoComplete="off"
              spellCheck={false}
              inputMode="search"
              enterKeyHint="search"
              aria-label="buscar en palabras y frases"
            />
            {query && (
              <button
                type="button"
                className="chip px-2 py-2 text-sm text-vault-600"
                onClick={() => pickQuery('')}
                aria-label="limpiar búsqueda"
              >
                ✕
              </button>
            )}
            <button
              type="button"
              aria-label={`modo estudio: ${currentStudyLabel}`}
              title="cambiar modo estudio"
              className={`chip px-2 py-2 text-sm ${
                studyVisibility === 'all' ? 'text-vault-600' : 'border-vault-400 text-vault-300'
              }`}
              onClick={cycleStudyVisibility}
            >
              🎓 {currentStudyLabel}
            </button>
          </div>
        </>
      )}

      {!archiveEmpty && <OrderChips newestFirst={newestFirst} onChange={pickOrder} />}

      {archiveEmpty && (
        <Panel className="p-5 text-center">
          <p className="text-sm text-vault-500">
            El archivo está vacío. Completa lecciones del mapa para registrar entradas aquí.
          </p>
        </Panel>
      )}

      {tab === 'palabras' && seen.length > 0 && (
        <>
          <HskChips values={wordHsk} onChange={pickWordHsk} onClear={clearWordHsk} />

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-vault-600">SECTOR:</span>
            <button
              type="button"
              onClick={clearWordFilter}
              className={filterChip(wordFilter.length === 0)}
            >
              TODOS
            </button>
            {wordModules.map((module) => (
              <button
                key={module.id}
                type="button"
                onClick={() => pickWordFilter(module.id)}
                className={filterChip(wordFilter.includes(module.id))}
              >
                {module.code}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-vault-600">PULSA PARA:</span>
            {WORD_MODES.map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setMode(value)}
                className={filterChip(mode === value)}
              >
                {label}
              </button>
            ))}
          </div>

          {shownWords.length ? (
            <div className="grid grid-cols-2 gap-2">
              {shownWords.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  className="choice rounded p-3 text-left"
                  onClick={() => {
                    if (mode === 'sentences') setSelectedWordId(entry.id)
                    else if (mode === 'listen') speakEntry(entry)
                    else navigate(`/practice/${mode}/${entry.id}`)
                  }}
                >
                  <div className="flex items-center gap-2">
                    {showEmoji && entry.emoji && <span className="text-xl">{entry.emoji}</span>}
                    <span className="font-hanzi text-2xl text-vault-100">{entry.hanzi}</span>
                  </div>
                  {showPinyin && <Pinyin text={entry.pinyin} className="text-sm" />}
                  {showSpanish && <p className="text-sm text-vault-500">{entry.es}</p>}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm text-vault-500">
              {trimmedQuery
                ? `Sin palabras que coincidan con «${trimmedQuery}».`
                : 'Sin entradas para este nivel o sector.'}
            </p>
          )}

          {shownWords.length < words.length && (
            <button
              type="button"
              className="btn-vault px-4 py-2 text-xl"
              onClick={() => setWordPage((page) => page + 1)}
            >
              CARGAR MÁS ({words.length - shownWords.length} restantes)
            </button>
          )}
        </>
      )}

      {tab === 'gramatica' && (
        <div className="flex flex-col gap-3">
          {shownNotes.map((note) => (
            <Panel key={note.id} className="p-4">
              <SectionTitle className="text-xl">{note.title}</SectionTitle>
              <div className="mt-2 space-y-2 text-sm leading-relaxed">
                {note.body.split('\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-3 space-y-2 border-t border-vault-700 pt-3">
                {note.examples.map((example, i) => (
                  <button
                    key={i}
                    type="button"
                    className="block w-full text-left hover:text-vault-100"
                    onClick={() => speakSentence(example)}
                  >
                    <span className="font-hanzi text-lg text-vault-200">{example.hanzi} </span>
                    <Pinyin text={example.pinyin} className="text-xs" />{' '}
                    <span className="text-xs text-vault-500">— {example.es}</span>
                  </button>
                ))}
              </div>
            </Panel>
          ))}
          {!notes.length && !archiveEmpty && (
            <Panel className="p-5 text-center">
              <p className="text-sm text-vault-500">
                Aún no hay apuntes. Completa lecciones para desbloquear la gramática.
              </p>
            </Panel>
          )}
          {shownNotes.length < notes.length && (
            <button
              type="button"
              className="btn-vault px-4 py-2 text-xl"
              onClick={() => setNotePage((page) => page + 1)}
            >
              CARGAR MÁS APUNTES ({notes.length - shownNotes.length} restantes)
            </button>
          )}
        </div>
      )}

      {tab === 'frases' && (
        <div className="flex flex-col gap-3">
          {studySentences.length ? (
            <>
              <p className="text-xs leading-relaxed text-vault-500">
                Frases reales de misiones, apuntes y diálogos que ya has visto. Toca una para escucharla
                y ver sus palabras clave.
              </p>

              <HskChips values={sentenceHsk} onChange={pickSentenceHsk} onClear={clearSentenceHsk} />

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-vault-600">SECTOR:</span>
                <button
                  type="button"
                  onClick={clearSentenceFilter}
                  className={filterChip(sentenceFilter.length === 0)}
                >
                  TODOS
                </button>
                {sentenceModules.map((module) => (
                  <button
                    key={module.id}
                    type="button"
                    onClick={() => pickSentenceFilter(module.id)}
                    className={filterChip(sentenceFilter.includes(module.id))}
                  >
                    {module.code}
                  </button>
                ))}
              </div>

              {shownSentenceGroups.map((group) => (
                <section key={group.moduleId} className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-2 border-b border-vault-700 pb-1">
                    <h3 className="font-display text-xl tracking-wider text-vault-300">
                      {group.code} · {group.title}
                    </h3>
                    <span className="shrink-0 text-xs text-vault-600">
                      {group.items.length} {group.items.length === 1 ? 'frase' : 'frases'}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {group.items.map((item) => (
                      <button
                        key={item.order}
                        type="button"
                        className="choice w-full rounded p-3 text-left"
                        onClick={() => setSelectedSentence(item)}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-hanzi text-xl leading-snug text-vault-100">
                            {item.sentence.hanzi}
                          </span>
                          <SentenceSourceBadge source={item.source} />
                        </div>
                        {showPinyin && <Pinyin text={item.sentence.pinyin} className="text-sm" />}
                        {showSpanish && <p className="text-sm text-vault-500">{item.sentence.es}</p>}
                      </button>
                    ))}
                  </div>
                </section>
              ))}

              {!filteredSentenceGroups.length && (
                <p className="text-sm text-vault-500">
                  {trimmedQuery
                    ? `Sin frases que coincidan con «${trimmedQuery}».`
                    : 'Sin frases para este nivel o sector.'}
                </p>
              )}

              {remainingSentences > 0 && (
                <button
                  type="button"
                  className="btn-vault px-4 py-2 text-xl"
                  onClick={() => setSentencePage((page) => page + 1)}
                >
                  CARGAR MÁS FRASES ({remainingSentences}{' '}
                  {remainingSentences === 1 ? 'restante' : 'restantes'})
                </button>
              )}
            </>
          ) : (
            !archiveEmpty && (
              <Panel className="p-5 text-center">
                <p className="text-sm text-vault-500">
                  Aún no hay frases registradas. Completa misiones para llenar el archivo.
                </p>
              </Panel>
            )
          )}
        </div>
      )}

      {selectedWord && (
        <WordSentencesSheet
          entry={selectedWord}
          completed={effectiveCompleted}
          onClose={() => setSelectedWordId(null)}
        />
      )}
      {selectedSentence && (
        <SentenceDetailSheet item={selectedSentence} onClose={() => setSelectedSentence(null)} />
      )}
    </div>
  )
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className={`choice min-w-0 rounded px-1 py-2 font-display text-lg leading-tight ${
        active ? 'choice-selected text-vault-300' : 'text-vault-600'
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function OrderChips({
  newestFirst,
  onChange,
}: {
  newestFirst: boolean
  onChange: (next: boolean) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-xs text-vault-600">ORDEN:</span>
      <button type="button" onClick={() => onChange(false)} className={filterChip(!newestFirst)}>
        ANTIGUO → NUEVO
      </button>
      <button type="button" onClick={() => onChange(true)} className={filterChip(newestFirst)}>
        NUEVO → ANTIGUO
      </button>
    </div>
  )
}

function HskChips({
  values,
  onChange,
  onClear,
}: {
  values: HskFilter[]
  onChange: (hsk: HskFilter) => void
  onClear: () => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-xs text-vault-600">NIVEL:</span>
      <button type="button" onClick={onClear} className={filterChip(values.length === 0)}>
        TODOS
      </button>
      {HSK_FILTERS.map((filter) => (
        <button
          key={String(filter.value)}
          type="button"
          onClick={() => onChange(filter.value)}
          className={filterChip(values.includes(filter.value))}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

function toggleValue<T>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
}

const filterChip = (active: boolean) =>
  `chip px-2 py-0.5 text-sm ${active ? 'border-vault-400 text-vault-300' : 'text-vault-600'}`
