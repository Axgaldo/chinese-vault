/* ─────────────────────────────────────────────────────────────────────────────
   ACTUALIZACIONES DE LA PWA

   El service worker ya usa autoUpdate (skipWaiting + clients.claim). El problema
   es que la página abierta sigue con el JS viejo: aquí escuchamos controllerchange
   y avisamos para recargar. Además comprobamos al volver a la app y cada 30 min,
   y ofrecemos comprobación manual + forzado (unregister + caches + reload).
   ───────────────────────────────────────────────────────────────────────────── */

import { useToasts } from '../stores/useToasts'
import { useUpdate } from '../stores/useUpdate'
import { APP_VERSION } from './version'

const CHECK_GAP_MS = 60_000
const AUTO_CHECK_MS = 30 * 60_000

let started = false
let inFlight = false
let lastCheck = 0
let registration: ServiceWorkerRegistration | null = null

function toast(emoji: string, text: string) {
  useToasts.getState().push(emoji, text)
}

function swSupported() {
  return typeof navigator !== 'undefined' && 'serviceWorker' in navigator
}

/** Arranca el listener de actualizaciones (idempotente) */
export function initPWA() {
  if (started || !swSupported()) return
  started = true

  // Si ya había un SW controlando, un controllerchange significa versión nueva.
  // En la primera instalación no mostramos el aviso (no hay nada que recargar).
  const hadController = Boolean(navigator.serviceWorker.controller)
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) useUpdate.getState().setNeedRefresh(true)
  })

  // Registro manual: la query de versión fuerza un script nuevo en cada build y
  // updateViaCache:'none' evita que GitHub Pages/Chrome sirvan un sw.js viejo.
  const scope = import.meta.env.BASE_URL
  void navigator.serviceWorker
    .register(`${scope}sw.js?v=${APP_VERSION}`, { scope, updateViaCache: 'none' })
    .then((reg) => {
      registration = reg
    })
    .catch(() => {
      // En dev no hay SW; en producción, si falla, la app sigue funcionando.
    })

  const maybeCheck = () => {
    if (document.visibilityState !== 'visible') return
    if (Date.now() - lastCheck < CHECK_GAP_MS) return
    void checkForUpdate(false)
  }

  document.addEventListener('visibilitychange', maybeCheck)
  window.addEventListener('pageshow', maybeCheck)
  window.setInterval(maybeCheck, AUTO_CHECK_MS)
}

/** Comprueba si hay una versión nueva. `manual` muestra toasts de resultado. */
export async function checkForUpdate(manual = false) {
  const store = useUpdate.getState()
  if (inFlight) return
  inFlight = true
  lastCheck = Date.now()
  if (manual) store.setChecking(true)

  try {
    if (!swSupported()) {
      if (manual) toast('📡', 'Este navegador no soporta actualizaciones PWA')
      return
    }

    const reg = registration ?? (await navigator.serviceWorker.getRegistration())
    if (!reg) {
      if (manual) toast('📡', 'No hay service worker activo')
      return
    }

    await reg.update()
    // Dar un instante a que el navegador marque installing/waiting o active.
    await new Promise((resolve) => window.setTimeout(resolve, 350))

    if (useUpdate.getState().needRefresh || reg.waiting) {
      store.setNeedRefresh(true)
      if (manual) toast('🔄', 'Nueva versión lista — recarga para aplicarla')
    } else if (reg.installing) {
      if (manual) toast('⬇️', 'Descargando nueva versión…')
    } else if (manual) {
      toast('✅', 'Ya tienes la última versión')
    }
  } catch {
    if (manual) toast('📡', 'No se pudo comprobar la actualización')
  } finally {
    inFlight = false
    if (manual) store.setChecking(false)
  }
}

/** La versión nueva ya está activa: basta recargar. */
export function applyUpdate() {
  window.location.reload()
}

/** Escape para una PWA atascada: borra SW y cachés, pero NO el progreso. */
export async function forceUpdate() {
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
    window.location.reload()
  }
}
