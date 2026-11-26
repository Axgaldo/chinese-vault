/* ─────────────────────────────────────────────────────────────────────────────
   Estado del actualizador de la PWA (no persistido).
   ───────────────────────────────────────────────────────────────────────────── */

import { create } from 'zustand'

interface UpdateStore {
  /** Hay una versión nueva activa y conviene recargar */
  needRefresh: boolean
  /** El usuario está comprobando manualmente */
  checking: boolean
  setNeedRefresh(value: boolean): void
  setChecking(value: boolean): void
  dismiss(): void
}

export const useUpdate = create<UpdateStore>((set) => ({
  needRefresh: false,
  checking: false,
  setNeedRefresh: (value) => set({ needRefresh: value }),
  setChecking: (value) => set({ checking: value }),
  dismiss: () => set({ needRefresh: false }),
}))
