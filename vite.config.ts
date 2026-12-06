import { existsSync, readFileSync, readdirSync, unlinkSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

/**
 * Base path: '/' en local. Para GitHub Pages se compila con
 * `npm run build:pages` (VITE_BASE_PATH=/chinese-vault/).
 */
const base = process.env.VITE_BASE_PATH ?? '/'

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string
}
/** Id único de ESTE build: permite detectar un deploy nuevo sin depender del SW */
const buildId = `${pkg.version}-${Date.now()}`

/** Emite /version.json con el mismo buildId que lleva incrustado la app */
function versionFile(): Plugin {
  return {
    name: 'cv-version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ buildId, version: pkg.version, builtAt: Date.now() }),
      })
    },
  }
}

/** Limpia restos .part de audio antes de copiar public/ a dist */
function cleanAudioPartials(): Plugin {
  return {
    name: 'cv-clean-audio-partials',
    apply: 'build',
    buildStart() {
      const dir = 'public/audio'
      if (!existsSync(dir)) return
      for (const file of readdirSync(dir)) {
        if (!file.endsWith('.part') && !file.endsWith('.part.mp3')) continue
        try {
          unlinkSync(`${dir}/${file}`)
        } catch {
          // Si otro proceso lo tiene abierto, se ignora.
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base,
  define: {
    __APP_BUILD_ID__: JSON.stringify(buildId),
  },
  plugins: [
    cleanAudioPartials(),
    versionFile(),
    react(),
    tailwindcss(),
    VitePWA({
      // SW propio (src/sw.ts): precache + clic de las notificaciones de racha
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      registerType: 'autoUpdate',
      // Registro manual en lib/pwa.ts: URL versionada + updateViaCache: 'none'
      // (el script inyectado no permite controlar la caché del sw.js).
      injectRegister: false,
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png'],
      manifest: {
        name: 'Chinese Vault — aprende chino desde 0',
        short_name: 'Chinese Vault',
        description:
          'Aprende chino mandarín desde cero en tu refugio: tonos, pinyin, HSK 0-1 y retos diarios. Todo en español.',
        lang: 'es',
        dir: 'ltr',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#030804',
        background_color: '#030804',
        categories: ['education'],
        icons: [
          { src: `${base}icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: `${base}icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: `${base}icon-512-maskable.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: undefined as never, // (injectManifest usa la clave 'injectManifest' — ver abajo)
      injectManifest: {
        // App shell + fuentes. El AUDIO NO se precachea: había 1.368 MP3
        // chinos (~15,8 MB) y cada build de CI los regenera con bytes distintos
        // (msedge-tts no es determinista), así que Workbox los veía como nuevos
        // en cada deploy y re-descargaba todo. Ahora también hay es/rv; todos
        // se cachean al reproducirlos (src/sw.ts, cv-audio).
        globPatterns: ['**/*.{js,css,html,svg,woff2,woff,ttf}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
      },
    }),
  ],
})
