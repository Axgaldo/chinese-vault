/* ─────────────────────────────────────────────────────────────────────────────
   404 DEL ROUTER — rutas hash desconocidas (/#/loquesea).
   GitHub Pages tiene su propio 404 estático en public/404.html para paths.
   ───────────────────────────────────────────────────────────────────────────── */

import { useLocation, useNavigate } from 'react-router-dom'
import { Btn, Panel, Prompt } from '../components/ui'
import { APP_VERSION } from '../lib/version'

export function NotFoundPage() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="flex flex-col gap-3 p-4 pb-8">
      <Prompt className="pt-1">▓ SEÑAL PERDIDA ▓</Prompt>

      <Panel className="p-5 text-center">
        <p className="font-display text-5xl leading-none text-vault-amber glow">404</p>
        <p className="mt-3 text-sm text-vault-200">Esa ruta no existe en el refugio.</p>
        <p className="mt-1 text-xs text-vault-600">Comprueba la URL o vuelve al inicio.</p>
        <code className="mt-3 block truncate rounded border border-vault-700 px-2 py-1 text-xs text-vault-500">
          {location.pathname}
        </code>
        <Btn className="mt-4 w-full" onClick={() => navigate('/')}>
          VOLVER AL REFUGIO ▸
        </Btn>
      </Panel>

      <p className="text-center text-xs text-vault-600">{APP_VERSION}</p>
    </div>
  )
}
