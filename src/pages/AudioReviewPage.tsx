/* ─────────────────────────────────────────────────────────────────────────────
   REPASO AUDITIVO — modo pasivo de la Radio.

   Reproduce palabras y frases de las últimas lecciones completadas con un solo
   MP3 combinado por item: chino → pausa → español → cola. El archivo supera los
   5 s a propósito para que Android lo trate como audio persistente y muestre
   controles en la pantalla de bloqueo. La selección es aleatoria ponderada por
   recencia. Al salir de esta pantalla se detiene.
   ───────────────────────────────────────────────────────────────────────────── */

import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Pinyin } from '../components/Pinyin'
import { Btn, Chip, Panel, Prompt } from '../components/ui'
import {
  buildAudioReviewPool,
  pickAudioReviewItem,
  pushHistory,
  type AudioReviewItem,
} from '../lib/audioReview'
import { registerAudioStop, stopAudio } from '../lib/audio'
import { useProgress } from '../stores/useProgress'

interface Controls {
  pause(): void
  resume(): void
  next(): void
  restart(): void
  stop(): void
}

export function AudioReviewPage() {
  const navigate = useNavigate()
  const records = useProgress((s) => s.completed)
  const audioRate = useProgress((s) => s.settings.audioRate)
  const pool = useMemo(() => buildAudioReviewPool(records), [records])

  const poolRef = useRef(pool)
  poolRef.current = pool
  const rateRef = useRef(audioRate)
  rateRef.current = audioRate
  const controlsRef = useRef<Controls | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [current, setCurrent] = useState<AudioReviewItem | null>(null)
  const [playing, setPlaying] = useState(false)
  const [needsGesture, setNeedsGesture] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [count, setCount] = useState(0)
  const hasPool = pool.length > 0

  useEffect(() => {
    if (!hasPool) return
    const audio = audioRef.current as HTMLAudioElement
    if (!audio) return

    // Al entrar, corta lo que estuviera sonando (Radio/lección/Archivo).
    stopAudio()
    // StrictMode monta/desmonta el efecto dos veces en dev; que el contador no
    // arranque en 2.
    setCount(0)
    const ms = 'mediaSession' in navigator ? navigator.mediaSession : null
    // iOS 16.4+: declara sesión de reproducción (mejor comportamiento bloqueado)
    const audioSession = (navigator as Navigator & { audioSession?: { type: string } })
      .audioSession
    if (audioSession) {
      try {
        audioSession.type = 'playback'
      } catch {
        // Progressive enhancement
      }
    }

    let disposed = false
    let errorTimer = 0
    let errorLock = 0
    let failures = 0
    let lastAdvance = 0
    let mediaHandlersReady = false
    let playToken = 0
    let fallback: 'none' | 'zh' | 'es' = 'none'
    let history: string[] = []
    let currentItem: AudioReviewItem | null = null
    let upcoming: AudioReviewItem | null = null

    function msState(value: 'playing' | 'paused') {
      if (!ms) return
      try {
        ms.playbackState = value
      } catch {
        // Navegadores sin soporte completo
      }
    }

    function updateMetadata(item: AudioReviewItem) {
      if (!ms || typeof MediaMetadata === 'undefined') return
      try {
        ms.metadata = new MediaMetadata({
          title: `${item.hanzi} · ${item.pinyin}`,
          artist: item.es,
          album: 'Chinese Vault · Repaso auditivo',
          artwork: [
            {
              src: `${import.meta.env.BASE_URL}icon-192.png`,
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: `${import.meta.env.BASE_URL}icon-512.png`,
              sizes: '512x512',
              type: 'image/png',
            },
          ],
        })
      } catch {
        // Metadata es opcional
      }
    }

    /** Calienta la caché del service worker (los MP3 son pequeños) */
    function warm(url: string) {
      void fetch(url)
        .then((response) => response.body?.cancel())
        .catch(() => {})
    }

    function pickNext(): AudioReviewItem | null {
      const item = pickAudioReviewItem(poolRef.current, history)
      if (item) history = pushHistory(history, item.key)
      return item
    }

    function handleError() {
      if (disposed || errorTimer) return
      const now = performance.now()
      // Un 404 de <audio> puede disparar onerror y rechazar play() a la vez.
      if (now - errorLock < 400) return
      errorLock = now
      const item = currentItem
      // Si falta el MP3 combinado (o falla), degrada a los clips separados
      // chino → español; así el modo sigue funcionando sin ffmpeg/rv.
      if (item && fallback === 'none') {
        fallback = 'zh'
        setError(null)
        audio.playbackRate = rateRef.current
        audio.src = item.zhUrl
        updateMetadata(item)
        attemptPlay()
        return
      }
      if (item && fallback === 'zh') {
        fallback = 'es'
        audio.playbackRate = rateRef.current
        audio.src = item.esUrl
        updateMetadata(item)
        attemptPlay()
        return
      }
      fallback = 'none'
      failures++
      if (failures >= 3) {
        setPlaying(false)
        setNeedsGesture(false)
        setError('No se pudo cargar el audio. Comprueba la conexión y vuelve a intentarlo.')
        msState('paused')
        return
      }
      errorTimer = window.setTimeout(() => {
        errorTimer = 0
        if (!disposed) advance(true)
      }, 500)
    }

    function attemptPlay() {
      const token = ++playToken
      void audio
        .play()
        .then(() => {
          if (disposed || token !== playToken) return
          failures = 0
          if (errorTimer) {
            window.clearTimeout(errorTimer)
            errorTimer = 0
          }
          setPlaying(true)
          setNeedsGesture(false)
          setError(null)
          msState('playing')
        })
        .catch((err: unknown) => {
          if (disposed || token !== playToken) return
          if (err instanceof DOMException) {
            if (err.name === 'NotAllowedError') {
              setPlaying(false)
              setNeedsGesture(true)
              return
            }
            // Cambiar src/pausar mientras play() está pendiente: no es un fallo.
            if (err.name === 'AbortError') return
          }
          handleError()
        })
    }

    function playItem(item: AudioReviewItem) {
      fallback = 'none'
      audio.playbackRate = rateRef.current
      audio.src = item.audioUrl
      updateMetadata(item)
      attemptPlay()
    }

    /** Avanza al siguiente item. Guarda anti-doble avance (ended + timeupdate). */
    function advance(force = false) {
      if (disposed) return
      const now = performance.now()
      if (!force && now - lastAdvance < 600) return
      lastAdvance = now
      const nextItem = upcoming
      upcoming = null
      if (nextItem) {
        startItem(nextItem)
        return
      }
      const picked = pickNext()
      if (picked) startItem(picked)
      else {
        setPlaying(false)
        msState('paused')
      }
    }

    function startItem(item: AudioReviewItem) {
      if (disposed) return
      if (errorTimer) {
        window.clearTimeout(errorTimer)
        errorTimer = 0
      }
      currentItem = item
      setCurrent(item)
      setCount((value) => value + 1)
      setError(null)
      setNeedsGesture(false)
      playItem(item)
      if (!upcoming) {
        upcoming = pickNext()
        if (upcoming) warm(upcoming.audioUrl)
      }
    }

    function pause() {
      playToken++
      audio.pause()
      setPlaying(false)
      msState('paused')
    }

    function resume() {
      if (!audio.src) {
        const item = pickNext()
        if (item) startItem(item)
        return
      }
      attemptPlay()
    }

    function next() {
      if (errorTimer) {
        window.clearTimeout(errorTimer)
        errorTimer = 0
      }
      upcoming = null
      failures = 0
      setError(null)
      lastAdvance = performance.now()
      const item = pickNext()
      if (item) startItem(item)
    }

    function restart() {
      if (!currentItem) return
      failures = 0
      setError(null)
      lastAdvance = performance.now()
      playItem(currentItem)
    }

    function stop() {
      playToken++
      fallback = 'none'
      if (errorTimer) {
        window.clearTimeout(errorTimer)
        errorTimer = 0
      }
      audio.pause()
      audio.removeAttribute('src')
      audio.onerror = null
      audio.load()
      setPlaying(false)
      setNeedsGesture(false)
      msState('paused')
      if (ms) {
        try {
          ms.metadata = null
        } catch {
          // Nada que limpiar
        }
        try {
          ms.playbackState = 'none'
        } catch {
          // Nada que limpiar
        }
      }
    }

    function registerMediaHandlers() {
      if (!ms || mediaHandlersReady) return
      try {
        ms.setActionHandler('play', resume)
        ms.setActionHandler('pause', pause)
        ms.setActionHandler('nexttrack', next)
        ms.setActionHandler('previoustrack', restart)
        mediaHandlersReady = true
      } catch {
        // Acciones no soportadas
      }
    }

    function handleEnded() {
      if (disposed || !currentItem) return
      if (fallback === 'zh') {
        // El combinado no estaba: tras el chino suena el español suelto.
        fallback = 'es'
        audio.playbackRate = rateRef.current
        audio.src = currentItem.esUrl
        updateMetadata(currentItem)
        attemptPlay()
        return
      }
      fallback = 'none'
      advance()
    }

    audio.onended = handleEnded
    audio.ontimeupdate = () => {
      // Algunos navegadores dejan el audio "pausado al final" sin disparar ended.
      // En modo fallback (clips sueltos) no forzamos: el encadenado es zh→es.
      if (
        fallback === 'none' &&
        !disposed &&
        Number.isFinite(audio.duration) &&
        audio.duration > 0
      ) {
        if (audio.currentTime >= audio.duration - 0.15) advance()
      }
    }
    audio.onplay = () => {
      if (!disposed) {
        setPlaying(true)
        // iOS puede ignorar los handlers hasta que la sesión está activa.
        registerMediaHandlers()
      }
    }
    audio.onpause = () => {
      if (!disposed) {
        setPlaying(false)
        msState('paused')
      }
    }
    audio.onerror = handleError

    controlsRef.current = { pause, resume, next, restart, stop }
    const unregister = registerAudioStop(stop)

    const first = pickNext()
    if (first) startItem(first)

    return () => {
      disposed = true
      unregister()
      if (errorTimer) window.clearTimeout(errorTimer)
      audio.onended = null
      audio.ontimeupdate = null
      audio.onplay = null
      audio.onpause = null
      audio.onerror = null
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      if (ms) {
        for (const action of ['play', 'pause', 'nexttrack', 'previoustrack'] as const) {
          try {
            ms.setActionHandler(action, null)
          } catch {
            // Nada que limpiar
          }
        }
        try {
          ms.metadata = null
        } catch {
          // Nada que limpiar
        }
        try {
          ms.playbackState = 'none'
        } catch {
          // Nada que limpiar
        }
      }
      if (audioSession) {
        try {
          audioSession.type = 'auto'
        } catch {
          // Nada que limpiar
        }
      }
      controlsRef.current = null
      stopAudio()
    }
  }, [hasPool])

  if (!pool.length) {
    return (
      <div className="flex flex-col gap-4 p-4 pb-8">
        <Prompt className="pt-1">▓ REPASO AUDITIVO ▓</Prompt>
        <Panel className="p-5 text-center">
          <p className="text-sm leading-relaxed text-vault-500">
            Todavía no hay nada que escuchar. Completa alguna lección y vuelve: sonarán sus
            palabras y frases en chino y español.
          </p>
        </Panel>
        <Btn onClick={() => navigate('/')}>AL MAPA ▸</Btn>
        <Btn variant="amber" onClick={() => navigate('/radio')}>
          VOLVER A LA RADIO
        </Btn>
      </div>
    )
  }

  const controls = controlsRef.current
  const toggle = () => {
    if (!controls) return
    if (playing) controls.pause()
    else controls.resume()
  }
  const exit = () => {
    controls?.stop()
    navigate('/radio')
  }

  return (
    <div className="flex flex-col gap-4 p-4 pb-8">
      <audio ref={audioRef} preload="auto" playsInline className="hidden" />

      <div className="flex items-start justify-between gap-2">
        <div>
          <Prompt className="pt-1">▓ REPASO AUDITIVO ▓</Prompt>
          <p className="mt-1 text-xs text-vault-600">
            Tus últimas lecciones · chino + español · sin preguntas
          </p>
        </div>
        <Chip className="shrink-0 text-vault-amber">{count}</Chip>
      </div>

      <Panel className="p-5 text-center">
        <Chip className="text-vault-amber">🔊 中文 → ESPAÑOL</Chip>

        {current ? (
          <>
            <p className="mt-4 font-hanzi text-5xl leading-tight text-vault-100">
              {current.hanzi}
            </p>
            <Pinyin text={current.pinyin} className="mt-2 text-xl" />
            <p className="mt-3 text-lg leading-snug text-vault-200">{current.es}</p>
            <p className="mt-4 text-[11px] text-vault-600">
              {count} reproducido{count === 1 ? '' : 's'} · {pool.length} en la bolsa
            </p>
          </>
        ) : (
          <p className="mt-6 text-sm text-vault-500">Preparando la primera pieza…</p>
        )}
      </Panel>

      {needsGesture && (
        <Panel className="p-3 text-center">
          <p className="text-sm text-vault-amber">
            El navegador ha bloqueado el inicio automático. Toca ▶ para empezar.
          </p>
        </Panel>
      )}

      {error && (
        <Panel className="p-3 text-center">
          <p className="text-sm text-vault-red">{error}</p>
          <Btn className="mt-2 w-full" onClick={() => controls?.resume()}>
            REINTENTAR
          </Btn>
        </Panel>
      )}

      <div className="flex w-full gap-2">
        <Btn className="flex-1" onClick={toggle} disabled={!controls}>
          {playing ? '❚❚ PAUSA' : needsGesture ? '▶ EMPEZAR' : '▶ REANUDAR'}
        </Btn>
        <Btn
          variant="amber"
          className="flex-1"
          onClick={() => controls?.next()}
          disabled={!controls}
        >
          SIGUIENTE ▸
        </Btn>
      </div>

      <Btn className="w-full" onClick={exit}>
        DETENER Y SALIR
      </Btn>

      <p className="text-center text-[11px] leading-relaxed text-vault-600">
        Con el móvil bloqueado o en otra app sigue sonando. Si cambias de sección dentro del
        refugio, se detiene.
      </p>
    </div>
  )
}
