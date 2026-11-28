/* ─────────────────────────────────────────────────────────────────────────────
   OVERLAY DE ACTUALIZACIÓN — modal máximo de 6 s mientras el service worker
   nuevo toma el control. Después el aviso desaparece solo; la app ya está
   actualizada y el audio se cachea a medida que se reproduce.
   ───────────────────────────────────────────────────────────────────────────── */

import { useUpdate } from '../stores/useUpdate'
import { Panel } from './ui'

export function UpdatingOverlay() {
  const updating = useUpdate((s) => s.updating)

  if (!updating) return null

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
          Aplicando la versión nueva. Los audios se guardan a medida que los escuchas.
        </p>
        <div className="mt-4 h-2 overflow-hidden bg-vault-800">
          <div className="cv-indeterminate h-full w-1/3 bg-vault-400" />
        </div>
        <p className="mt-3 text-xs text-vault-600">
          Este aviso se cierra solo en unos segundos.
        </p>
      </Panel>
    </div>
  )
}
