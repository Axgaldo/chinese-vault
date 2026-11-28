/// <reference types="vite/client" />

/** Id único del build actual (inyectado por vite.config.ts) */
declare const __APP_BUILD_ID__: string

interface ImportMetaEnv {
  readonly VITE_FB_API_KEY?: string
  readonly VITE_FB_AUTH_DOMAIN?: string
  readonly VITE_FB_PROJECT_ID?: string
  readonly VITE_FB_STORAGE_BUCKET?: string
  readonly VITE_FB_MESSAGING_SENDER_ID?: string
  readonly VITE_FB_APP_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
