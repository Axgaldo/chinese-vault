/* ─────────────────────────────────────────────────────────────────────────────
   ACTUALIZACIONES DE LA PWA

   La detección NO depende del script del service worker (que Android/Chrome
   cachea durante horas): cada build emite /version.json con un buildId único.
   La app compara ese archivo con __APP_BUILD_ID__ al abrir, al volver y cada
   30 min. Si difiere, muestra un popup descartable.
   · El botón ACTUALIZAR del Perfil hace la misma comprobación: si no hay
     versión nueva, NO recarga; si la hay, recarga con la versión nueva y deja
     que el service worker se actualice en segundo plano.
   ───────────────────────────────────────────────────────────────────────────── */

import { useToasts } from '../stores/useToasts'
import { UPDATE_DISMISS_KEY, useUpdate } from '../stores/useUpdate'
import { APP_VERSION } from './version'

const CHECK_GAP_MS = 60_000
const AUTO_CHECK_MS = 30 * 60_000
/** Una comprobación nunca debe dejar el botón bloqueado en COMPROBANDO… */
const VERSION_TIMEOUT_MS = 8_000
/** Modal máximo antes de pasar a un aviso no bloqueante */
const UPDATE_OVERLAY_MS = 6_000
/** Tiempo máximo esperando al SW nuevo (después se oculta el aviso) */
const OFFLINE_PREP_MAX_MS = 120_000
/** Sondeo del SW nuevo (controllerchange no siempre dispara al reclamar) */
const OFFLINE_POLL_MS = 1_500

/** Marca persistente para mostrar el overlay también tras la recarga */
export const UPDATING_KEY = 'cv-updating'

const APP_BUILD_ID = typeof __APP_BUILD_ID__ === 'string' ? __APP_BUILD_ID__ : 'dev'
const VERSION_URL = `${import.meta.env.BASE_URL}version.json`

let started = false
let lastVersionCheck = 0

function toast(emoji: string, text: string) {
  useToasts.getState().push(emoji, text)
}

function swSupported() {
  return typeof navigator !== 'undefined' && 'serviceWorker' in navigator
}

function finishUpdating() {
  useUpdate.getState().setUpdating(false)
  localStorage.removeItem(UPDATING_KEY)
}

export type RemoteCheck = 'update' | 'current' | 'error'

/** Compara /version.json con el build cargado. No toca el service worker. */
export async function checkRemoteVersion(ignoreDismissed = false): Promise<RemoteCheck> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), VERSION_TIMEOUT_MS)
  try {
    const response = await fetch(`${VERSION_URL}?t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal,
    })
    if (!response.ok) return 'error'
    const data = (await response.json()) as { buildId?: string }
    if (!data.buildId) return 'error'
    if (data.buildId === APP_BUILD_ID) return 'current'
    if (!ignoreDismissed && sessionStorage.getItem(UPDATE_DISMISS_KEY) === data.buildId) {
      return 'current'
    }
    useUpdate.getState().setRemoteBuildId(data.buildId)
    useUpdate.getState().setNeedRefresh(true)
    return 'update'
  } catch {
    return 'error'
  } finally {
    window.clearTimeout(timer)
  }
}

/** Arranca el registro del SW, el overlay persistente y la comprobación automática. */
export function initPWA() {
  if (started) return
  started = true

  // El `?cv=<timestamp>` de la actualización ya cumplió su función: fuera de la barra.
  const currentUrl = new URL(window.location.href)
  if (currentUrl.searchParams.has('cv')) {
    currentUrl.searchParams.delete('cv')
    window.history.replaceState(null, '', `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`)
  }

  // Si venimos de ACTUALIZAR, la app YA es la nueva: lo que queda es que el SW
  // nuevo termine de precachear (~17 MB) para el modo sin conexión. El modal
  // espera un máximo de 6 s; si aún no ha terminado, pasa a un aviso pequeño
  // que NO bloquea y se cierra solo cuando el SW nuevo toma el control.
  const scope = import.meta.env.BASE_URL
  const expectedSw = new URL(`${scope}sw.js?v=${APP_VERSION}`, window.location.origin).href

  if (localStorage.getItem(UPDATING_KEY) === '1') {
    const store = useUpdate.getState()
    store.setUpdating(true)

    let settled = false
    let overlayTimer = 0
    let capTimer = 0
    let pollTimer = 0

    function finish(ready: boolean) {
      if (settled) return
      settled = true
      window.clearTimeout(overlayTimer)
      window.clearTimeout(capTimer)
      window.clearInterval(pollTimer)
      if (swSupported()) {
        navigator.serviceWorker.removeEventListener('controllerchange', check)
      }
      finishUpdating()
      store.setOfflineStatus(ready ? 'ready' : 'idle')
    }

    /** ¿El SW que controla la página ya es el de ESTA versión? */
    function check() {
      if (settled) return
      if (navigator.serviceWorker.controller?.scriptURL === expectedSw) {
        finish(true)
        return
      }
      void navigator.serviceWorker
        .getRegistration()
        .then((registration) => {
          if (registration?.active?.scriptURL === expectedSw) finish(true)
        })
        .catch(() => {})
    }

    function goBackground() {
      if (settled) return
      store.setUpdating(false)
      localStorage.removeItem(UPDATING_KEY)
      store.setOfflineStatus('preparing')
    }

    if (!swSupported()) {
      window.setTimeout(() => finish(false), UPDATE_OVERLAY_MS)
    } else {
      check()
      if (!settled) {
        navigator.serviceWorker.addEventListener('controllerchange', check)
        pollTimer = window.setInterval(check, OFFLINE_POLL_MS)
        overlayTimer = window.setTimeout(goBackground, UPDATE_OVERLAY_MS)
        capTimer = window.setTimeout(() => finish(false), OFFLINE_PREP_MAX_MS)
      }
    }
  }

  if (!swSupported()) return

  // Registro manual: la query de versión fuerza un script nuevo en cada build y
  // updateViaCache:'none' evita que GitHub Pages/Chrome sirvan un sw.js viejo.
  void navigator.serviceWorker
    .register(`${scope}sw.js?v=${APP_VERSION}`, { scope, updateViaCache: 'none' })
    .catch(() => {
      // En dev no hay SW; en producción, si falla, la app sigue funcionando.
    })

  const maybeCheck = () => {
    if (document.visibilityState !== 'visible') return
    if (Date.now() - lastVersionCheck < CHECK_GAP_MS) return
    lastVersionCheck = Date.now()
    void checkRemoteVersion(false)
  }

  // Al abrir la app en cualquier ventana.
  lastVersionCheck = Date.now()
  void checkRemoteVersion(false)
  document.addEventListener('visibilitychange', maybeCheck)
  window.addEventListener('pageshow', maybeCheck)
  window.setInterval(maybeCheck, AUTO_CHECK_MS)
}

/** Botón ACTUALIZAR: comprueba y solo actúa si hay una versión nueva. */
export async function updateApp() {
  const store = useUpdate.getState()
  if (store.checking || store.updating) return
  store.setChecking(true)
  try {
    const result = await checkRemoteVersion(true)
    if (result === 'update') {
      applyUpdate()
    } else if (result === 'current') {
      toast('✅', 'Ya tienes la última versión')
    } else {
      toast('📡', 'No se pudo comprobar la actualización')
    }
  } finally {
    store.setChecking(false)
  }
}

/**
 * ACTUALIZAR: recarga con la versión nueva y deja que el service worker se
 * ponga al día en SEGUNDO PLANO. No desregistra el SW ni borra cachés: Workbox
 * reutiliza los assets que no cambiaron (los audios no se vuelven a bajar) y
 * limpia los viejos al activarse. El overlay se cierra solo a los 2 s.
 * Para una PWA atascada de verdad está public/reset.html (limpieza dura).
 */
export function applyUpdate() {
  const store = useUpdate.getState()
  if (store.updating) return
  store.setNeedRefresh(false)
  store.setOfflineStatus('idle')
  store.setUpdating(true)
  localStorage.setItem(UPDATING_KEY, '1')
  // Caché HTTP de GitHub Pages (max-age=600) podría devolver el HTML viejo:
  // una query única garantiza pedir el documento al servidor.
  const url = new URL(window.location.href)
  url.searchParams.set('cv', String(Date.now()))
  window.location.replace(url.toString())
}
