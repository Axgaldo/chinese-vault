/* ─────────────────────────────────────────────────────────────────────────────
   POPUP DE NUEVA VERSIÓN — descartable. Aparece al abrir/volver a la app si
   /version.json tiene un buildId distinto al cargado.
   ───────────────────────────────────────────────────────────────────────────── */

import { applyUpdate } from '../lib/pwa'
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
          Se recargará la app con la versión nueva. La descarga para uso sin conexión seguirá en
          segundo plano: puedes seguir usando el refugio mientras tanto.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Btn className="w-full" onClick={applyUpdate}>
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
