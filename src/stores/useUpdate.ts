/* ─────────────────────────────────────────────────────────────────────────────
   Estado del actualizador de la PWA (no persistido).
   ───────────────────────────────────────────────────────────────────────────── */

import { create } from 'zustand'

/** Build remoto que el usuario descartó en esta sesión (sessionStorage) */
export const UPDATE_DISMISS_KEY = 'cv-update-dismissed'

interface UpdateStore {
  /** Hay una versión nueva disponible */
  needRefresh: boolean
  /** Id del build remoto detectado (para no volver a insistir si se descarta) */
  remoteBuildId: string | null
  /** El usuario está comprobando manualmente */
  checking: boolean
  /** Se ha lanzado una actualización y aún mostramos el modal */
  updating: boolean
  setNeedRefresh(value: boolean): void
  setRemoteBuildId(value: string | null): void
  setChecking(value: boolean): void
  setUpdating(value: boolean): void
  dismiss(): void
}

export const useUpdate = create<UpdateStore>((set) => ({
  needRefresh: false,
  remoteBuildId: null,
  checking: false,
  updating: false,
  setNeedRefresh: (value) => set({ needRefresh: value }),
  setRemoteBuildId: (value) => set({ remoteBuildId: value }),
  setChecking: (value) => set({ checking: value }),
  setUpdating: (value) => set({ updating: value }),
  dismiss: () =>
    set((state) => {
      if (state.remoteBuildId) {
        sessionStorage.setItem(UPDATE_DISMISS_KEY, state.remoteBuildId)
      }
      return { needRefresh: false }
    }),
}))
