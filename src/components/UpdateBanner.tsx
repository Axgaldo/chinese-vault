/* ─────────────────────────────────────────────────────────────────────────────
   POPUP DE NUEVA VERSIÓN — descartable. Aparece al abrir/volver a la app si
   /version.json tiene un buildId distinto al cargado.
   ───────────────────────────────────────────────────────────────────────────── */

import { forceUpdate } from '../lib/pwa'
import { useUpdate } from '../stores/useUpdate'
import { Btn, Panel } from './ui'

export function UpdateBanner() {
  const needRefresh = useUpdate((s) => s.needRefresh)
  const dismiss = useUpdate((s) => s.dismiss)

  if (!needRefresh) return null

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="nueva versión disponible"
      onClick={dismiss}
    >
      <Panel solid className="w-full max-w-[400px] p-5 text-center" onClick={(event) => event.stopPropagation()}>
        <p className="font-display text-2xl leading-tight tracking-wider text-vault-300 glow">
          🔄 NUEVA VERSIÓN DISPONIBLE
        </p>
        <p className="mt-3 text-sm leading-relaxed text-vault-500">
          Hay una actualización lista. Al actualizar se descargará la nueva versión y los audios;
          puede tardar unos minutos.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Btn className="w-full" onClick={() => void forceUpdate()}>
            ACTUALIZAR
          </Btn>
          <Btn className="w-full" onClick={dismiss}>
            AHORA NO
          </Btn>
        </div>
      </Panel>
    </div>
  )
}
