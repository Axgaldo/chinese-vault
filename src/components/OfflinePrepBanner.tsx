/* ─────────────────────────────────────────────────────────────────────────────
   AVISO NO BLOQUEANTE DE PREPARACIÓN OFFLINE — aparece si el service worker
   nuevo tarda más de 6 s en precachear. No bloquea la app y desaparece solo
   cuando el SW toma el control (o al agotar el tiempo máximo).
   ───────────────────────────────────────────────────────────────────────────── */

import { useEffect } from 'react'
import { useUpdate } from '../stores/useUpdate'

const READY_CUE_MS = 2_000

export function OfflinePrepBanner() {
  const status = useUpdate((s) => s.offlineStatus)
  const setStatus = useUpdate((s) => s.setOfflineStatus)

  useEffect(() => {
    if (status !== 'ready') return
    const timer = window.setTimeout(() => setStatus('idle'), READY_CUE_MS)
    return () => window.clearTimeout(timer)
  }, [status, setStatus])

  if (status === 'idle') return null

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-16 z-[90] mx-auto flex max-w-[460px] justify-center px-4 lg:bottom-4"
      role="status"
      aria-live="polite"
    >
      <div className="panel panel-solid flex items-center gap-2 px-3 py-1.5">
        {status === 'preparing' ? (
          <span className="inline-block animate-spin font-display text-base text-vault-400">⟳</span>
        ) : (
          <span className="text-base">✅</span>
        )}
        <span className="font-display text-sm tracking-wider text-vault-300">
          {status === 'preparing' ? 'PREPARANDO MODO SIN CONEXIÓN…' : 'MODO SIN CONEXIÓN LISTO'}
        </span>
      </div>
    </div>
  )
}
