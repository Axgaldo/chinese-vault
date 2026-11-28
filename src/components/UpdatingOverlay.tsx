/* ─────────────────────────────────────────────────────────────────────────────
   OVERLAY DE ACTUALIZACIÓN FORZADA — bloquea la UI y avisa de que está
   descargando la versión nueva + audios. Persiste tras la recarga mediante
   localStorage ('cv-updating') hasta que el SW nuevo está listo.
   ───────────────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from 'react'
import { UPDATING_KEY } from '../lib/pwa'
import { useUpdate } from '../stores/useUpdate'
import { Btn, Panel } from './ui'

export function UpdatingOverlay() {
  const updating = useUpdate((s) => s.updating)
  const [canSkip, setCanSkip] = useState(false)

  useEffect(() => {
    if (!updating) {
      setCanSkip(false)
      return
    }
    const timer = window.setTimeout(() => setCanSkip(true), 15_000)
    return () => window.clearTimeout(timer)
  }, [updating])

  if (!updating) return null

  const skip = () => {
    localStorage.removeItem(UPDATING_KEY)
    useUpdate.getState().setUpdating(false)
  }

  return (
    <div
      className="fixed inset-0 z-[130] grid place-items-center bg-vault-950/95 p-4 backdrop-blur-sm"
      role="alert"
      aria-live="assertive"
    >
      <Panel solid className="w-full max-w-[430px] p-6 text-center">
        <p className="font-display text-2xl tracking-wider text-vault-300 glow">
          ACTUALIZANDO EL REFUGIO
        </p>
        <p className="mt-3 text-sm leading-relaxed text-vault-200">
          Descargando la nueva versión y los audios. Puede tardar varios minutos.
        </p>
        <div className="mt-4 h-2 overflow-hidden bg-vault-800">
          <div className="h-full w-1/2 animate-pulse bg-vault-400" />
        </div>
        <p className="mt-3 text-xs text-vault-600">No cierres la app. Cuando termine, volverá a estar lista.</p>
        {canSkip && (
          <Btn className="mt-4 w-full" onClick={skip}>
            SEGUIR IGUALMENTE
          </Btn>
        )}
      </Panel>
    </div>
  )
}
