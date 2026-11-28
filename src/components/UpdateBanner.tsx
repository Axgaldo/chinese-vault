/* ─────────────────────────────────────────────────────────────────────────────
   AVISO DE NUEVA VERSIÓN — se muestra cuando el service worker nuevo toma el
   control. Un toque recarga la app sin F5, también en la PWA móvil.
   ───────────────────────────────────────────────────────────────────────────── */

import { applyUpdate } from '../lib/pwa'
import { useUpdate } from '../stores/useUpdate'
import { Btn, Panel } from './ui'

export function UpdateBanner() {
  const needRefresh = useUpdate((s) => s.needRefresh)
  const downloading = useUpdate((s) => s.downloading)
  const dismiss = useUpdate((s) => s.dismiss)

  if (!needRefresh && !downloading) return null

  return (
    <div
      className="fixed inset-x-0 bottom-20 z-[105] mx-auto w-full max-w-[460px] px-3 lg:bottom-4"
      role="status"
      aria-live="polite"
    >
      <Panel solid className="flex items-center gap-2 p-2">
        <span className={`text-xl ${downloading ? 'animate-pulse' : ''}`}>
          {downloading ? '⬇️' : '🔄'}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg leading-none text-vault-300">
            {downloading ? 'DESCARGANDO NUEVA VERSIÓN…' : 'NUEVA VERSIÓN LISTA'}
          </p>
          <p className="text-[11px] text-vault-500">
            {downloading ? 'no cierres la app; puede tardar unos minutos' : 'recarga para aplicarla'}
          </p>
        </div>
        {needRefresh && !downloading && (
          <>
            <Btn className="px-2 py-1 text-lg" onClick={applyUpdate}>
              RECARGAR
            </Btn>
            <button
              type="button"
              className="px-1 text-vault-600"
              onClick={dismiss}
              aria-label="cerrar aviso de actualización"
            >
              ✕
            </button>
          </>
        )}
      </Panel>
    </div>
  )
}
