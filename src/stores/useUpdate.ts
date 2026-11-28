/* ─────────────────────────────────────────────────────────────────────────────
   Estado del actualizador de la PWA (no persistido).
   ───────────────────────────────────────────────────────────────────────────── */

import { create } from 'zustand'

interface UpdateStore {
  /** Hay una versión nueva activa y conviene recargar */
  needRefresh: boolean
  /** El usuario está comprobando manualmente */
  checking: boolean
  /** El service worker nuevo se está descargando/precacheando */
  downloading: boolean
  /** Se ha lanzado un forzado y estamos esperando a que el SW nuevo esté listo */
  updating: boolean
  setNeedRefresh(value: boolean): void
  setChecking(value: boolean): void
  setDownloading(value: boolean): void
  setUpdating(value: boolean): void
  dismiss(): void
}

export const useUpdate = create<UpdateStore>((set) => ({
  needRefresh: false,
  checking: false,
  downloading: false,
  updating: false,
  setNeedRefresh: (value) => set({ needRefresh: value }),
  setChecking: (value) => set({ checking: value }),
  setDownloading: (value) => set({ downloading: value }),
  setUpdating: (value) => set({ updating: value }),
  dismiss: () => set({ needRefresh: false }),
}))
