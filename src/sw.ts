/* ─────────────────────────────────────────────────────────────────────────────
   Service Worker de CHINESE VAULT (injectManifest)

   - Precachea el app shell (JS/CSS/HTML/fuentes). El audio NO va aquí: son
     ~17 MB y los MP3 se regeneran en CI con bytes distintos en cada build
     (msedge-tts no es determinista), lo que re-descargaba todo en cada deploy.
   - El audio se cachea al reproducirlo (CacheFirst, cv-audio). Offline sirve
     para lo ya escuchado; lo demás cae al TTS del navegador.
   - Atiende el clic de la notificación de racha: "Posponer 3 h" avisa a la
     app abierta (o la abre) y "A entrenar" la enfoca.
   ───────────────────────────────────────────────────────────────────────────── */

import { precacheAndRoute } from 'workbox-precaching'
import { registerRoute } from 'workbox-routing'
import { CacheFirst } from 'workbox-strategies'
import { ExpirationPlugin } from 'workbox-expiration'

/** Tipos mínimos del entorno SW (fuera del DOM) */
interface SWClient {
  postMessage(data: unknown): void
  focus?(): Promise<unknown>
}
interface SWSelf {
  __WB_MANIFEST: { url: string; revision: string | null }[]
  skipWaiting(): Promise<void>
  clients: {
    claim?(): Promise<unknown>
    matchAll(opts?: { type?: string }): Promise<SWClient[]>
    openWindow(url: string): Promise<SWClient | undefined>
  }
  addEventListener(
    type: string,
    cb: (event: {
      data?: unknown
      notification: { close(): void }
      action?: string
      waitUntil(p: Promise<unknown>): void
    }) => void,
  ): void
}

/** El `self` del service worker (sombrea el del DOM) */
declare const self: SWSelf

/* Precache del app shell (lo inyecta vite-plugin-pwa en __WB_MANIFEST) */
// (la referencia literal self.__WB_MANIFEST es donde vite-plugin-pwa inyecta la lista)
precacheAndRoute(self.__WB_MANIFEST)

/* Fuentes de Google (CacheFirst, un año) */
registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: 'google-fonts',
    plugins: [new ExpirationPlugin({ maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 })],
  }),
)

/*
 * AUDIO DEL CURSO — cache-on-demand.
 *
 * Antes iba en el precache: 1.368 MP3 (~15,8 MB) en cada instalación (con el
 * shell, ~17,7 MB). Como CI regenera los MP3 en cada deploy y msedge-tts
 * produce bytes distintos para el mismo texto, las revisiones de Workbox
 * cambiaban siempre y cada actualización volvía a descargar todo. Ahora cada
 * audio se guarda la PRIMERA vez que suena; las siguientes son instantáneas y
 * funcionan sin conexión.
 *
 * · CacheFirst: el MP3 de una palabra no cambia (si se corrige, se recupera al
 *   caducar la entrada — 180 días — o limpiando caché/reset.html).
 * · maxEntries 2000: no es un límite de contenido, es una caché LRU (~24 MB
 *   con el audio medio actual de ~12 KB). Cubre el corpus actual (1.368) con
 *   margen; si algún día hay HSK 4-6, lo viejo se re-descarga al reproducirse.
 * · purgeOnQuotaError: si el navegador se queda sin cuota, Workbox limpia la
 *   caché de audio en vez de fallar (el MP3 se sirve igual desde la red).
 * · Los <audio> piden Range: se pide el archivo COMPLETO (sin Range) para que
 *   se pueda cachear un 200; una respuesta 206 no se guarda.
 * · Si algún día los MP3 se sirven desde otro dominio/CDN, ampliar el predicado
 *   (hoy asume mismo origen y ruta /audio/<archivo>.mp3).
 */
const audioStrategy = new CacheFirst({
  cacheName: 'cv-audio',
  plugins: [
    new ExpirationPlugin({
      maxEntries: 2000,
      maxAgeSeconds: 60 * 60 * 24 * 180,
      purgeOnQuotaError: true,
    }),
  ],
})

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' && url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3'),
  ({ request, event }) =>
    audioStrategy.handle({ request: new Request(request.url), event }),
)

/* Activación de la nueva versión cuando toque */
self.addEventListener('install', () => {
  // autoUpdate real: el SW nuevo se activa al instalar (antes solo actuaba con
  // un mensaje SKIP_WAITING que nadie enviaba → PWA congelada en versión vieja)
  void self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  const e = event as unknown as { waitUntil(p: Promise<unknown>): void }
  e.waitUntil(Promise.resolve(self.clients.claim?.()))
})

self.addEventListener('message', (event) => {
  if ((event.data as { type?: string } | undefined)?.type === 'SKIP_WAITING') {
    void self.skipWaiting()
  }
})

/* Clic en las notificaciones (recordatorio de racha) */
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const action = event.action
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then((clients) => {
      if (action === 'snooze') {
        // posponer: la app abierta guarda el aplazamiento; si no hay, se abre
        clients.forEach((c) => c.postMessage({ type: 'snooze-streak' }))
        if (!clients.length) return self.clients.openWindow('./')
        return undefined
      }
      const focusable = clients.find((c) => typeof c.focus === 'function')
      if (focusable?.focus) return focusable.focus()
      // './' relativo al SCOPE del SW (antes '/' abría la raíz del dominio: 404)
      return self.clients.openWindow('./')
    }),
  )
})
