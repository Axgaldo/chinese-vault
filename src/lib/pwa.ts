/* ─────────────────────────────────────────────────────────────────────────────
   ACTUALIZACIONES DE LA PWA

   La detección NO depende del script del service worker (que Android/Chrome
   cachea durante horas): cada build emite /version.json con un buildId único.
   La app compara ese archivo con __APP_BUILD_ID__ al abrir, al volver y cada
   30 min. Si difiere, muestra un popup descartable.
   · El botón ACTUALIZAR del Perfil hace la misma comprobación: si no hay
     versión nueva, NO recarga; si la hay, fuerza SW/caché + recarga con overlay.
   ───────────────────────────────────────────────────────────────────────────── */

import { useToasts } from '../stores/useToasts'
import { UPDATE_DISMISS_KEY, useUpdate } from '../stores/useUpdate'
import { APP_VERSION } from './version'

const CHECK_GAP_MS = 60_000
const AUTO_CHECK_MS = 30 * 60_000
/** Una comprobación nunca debe dejar el botón bloqueado en COMPROBANDO… */
const VERSION_TIMEOUT_MS = 8_000

/** Marca persistente para mostrar el overlay también tras la recarga del forzado */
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

  // El `?cv=<timestamp>` del forzado ya cumplió su función: fuera de la barra.
  const currentUrl = new URL(window.location.href)
  if (currentUrl.searchParams.has('cv')) {
    currentUrl.searchParams.delete('cv')
    window.history.replaceState(null, '', `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`)
  }

  if (!swSupported()) return

  // Registro manual: la query de versión fuerza un script nuevo en cada build y
  // updateViaCache:'none' evita que GitHub Pages/Chrome sirvan un sw.js viejo.
  const scope = import.meta.env.BASE_URL
  void navigator.serviceWorker
    .register(`${scope}sw.js?v=${APP_VERSION}`, { scope, updateViaCache: 'none' })
    .catch(() => {
      // En dev no hay SW; en producción, si falla, la app sigue funcionando.
    })

  // Si venimos de "ACTUALIZAR", el overlay sigue hasta que el SW nuevo esté activo.
  if (localStorage.getItem(UPDATING_KEY) === '1') {
    useUpdate.getState().setUpdating(true)
    void navigator.serviceWorker.ready.then(finishUpdating).catch(finishUpdating)
  }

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
      void forceUpdate()
    } else if (result === 'current') {
      toast('✅', 'Ya tienes la última versión')
    } else {
      toast('📡', 'No se pudo comprobar la actualización')
    }
  } finally {
    store.setChecking(false)
  }
}

/** Escape para una PWA atascada: borra SW y cachés, pero NO el progreso. */
export async function forceUpdate() {
  const store = useUpdate.getState()
  store.setNeedRefresh(false)
  store.setUpdating(true)
  localStorage.setItem(UPDATING_KEY, '1')
  try {
    if (swSupported()) {
      const registrations = await navigator.serviceWorker.getRegistrations()
      await Promise.all(registrations.map((registration) => registration.unregister()))
    }
    if ('caches' in window) {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
    }
  } finally {
    // Caché HTTP de GitHub Pages (max-age=600) podría devolver el HTML viejo:
    // una query única garantiza pedir el documento al servidor.
    const url = new URL(window.location.href)
    url.searchParams.set('cv', String(Date.now()))
    window.location.replace(url.toString())
  }
}
