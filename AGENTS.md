# AGENTS.md — Chinese Vault

Guía de proyecto para agentes de IA (y para Antonio del futuro). Léela entera antes de tocar código.

## Qué es esto

**Chinese Vault** es una web-app (móvil-first) para aprender chino mandarín **desde cero**, en **español**,
con estética de refugio post-apocalíptico / terminal Pip-Boy (inspiración: Fallout). El nombre viene de
ahí: el conocimiento se acumula como recursos en tu *vault*.

Filosofía de producto (decisiones del owner, no negociarlas sin consultar):

1. **Pinyin primero.** El pinyin es el sistema principal; los caracteres chinos (hanzi) se aprenden
   "de propina", colateralmente. Hay un ajuste para ocultar el hanzi por completo.
2. **Gamificación tipo HelloChinese / SuperChinese:** lecciones cortas con retos variados, XP, rangos,
   racha y un banco desbloqueable ("Archivo del Refugio") que hace de apuntes.
3. **Nivel 0 antes que nada:** tonos y fonética (módulo HSK 0) antes del vocabulario HSK 1.
4. **Estructura pedagógica inspirada en hablochino.com** (tonos → fonética → saludos → pronombres →
   números → 的 → verbos…), pero en formato de retos, no de texto.
5. **Español para la UI y el contenido; inglés para código, commits y docs** (esta incluida).
6. **Cero coste:** sin servidores propios; Firebase Spark (gratis, sin tarjeta) opcional para cuentas;
   el resto 100% local.
7. **Sin binarios en Git** (imágenes/audios se generan o usan emoji/SVG/web APIs).

Owner: **Axgaldo** (Antonio Galdó Seiquer) · Licencia: **MIT** (a nombre del handle) ·
Repo: https://github.com/Axgaldo/chinese-vault — público en GitHub.
Antonio vibecodea y hace push desde GitHub Desktop; los agentes hacen commits en local.

## Terminología Fallout (obligatoria en toda la UI)

El vocabulario del refugio SIEMPRE en la traducción española de Fallout:

- **morador** — NUNCA "habitante" (el usuario es un morador del refugio)
- **refugio** — el vault; "Overseer" puede quedarse en inglés o como "Supervisor"
- **supervisor / superviviente / guía de supervivencia / saqueador / caravana /
  miembro de la hermandad** — para rangos, misiones y futuros modos
- Rangos actuales: Morador Errante → Morador del Refugio → Superviviente → Explorador →
  Jefe de Caravana → Miembro de la Hermandad → Supervisor del Refugio (máximo)

## Versionado (semver)

`src/lib/version.ts` define `APP_VERSION` (formato `vX.Y.Z`) y debe coincidir con
`package.json`. Regla: **X** = cambios muy grandes · **Y** = nuevas features · **Z** = bugs
y arreglos. Se muestra en inicio, barra lateral, arranque y perfil: SIEMPRE importar de
`lib/version.ts`, nunca hardcodear "v1.0" suelto.

## Stack (nov 2026)

| Capa            | Tecnología                  | Notas                                      |
| --------------- | --------------------------- | ------------------------------------------ |
| Build           | Vite 8 (rolldown)           | `npm run dev/build/preview`                |
| UI              | React 19 + TypeScript 5.9   | `strict`, sin globals sueltos              |
| Estilos         | Tailwind CSS v4             | tema vía `@theme` en `src/index.css` (sin tailwind.config) |
| Estado          | zustand 5 + persist         | localStorage; sincronización desacoplada    |
| Router          | react-router-dom 7          | **HashRouter** (deploy estático sin rewrites) |
| Nube (opcional) | Firebase 13 (JS SDK)       | Auth anónima+email, Firestore; **chunk perezoso** (solo carga si hay `.env`) |
| Audio           | msedge-tts + Web Speech API | MP3 pre-generados en `public/audio` (gitignored) con fallback TTS navegador |
| PWA             | vite-plugin-pwa 2 · **injectManifest** (SW propio `src/sw.ts`): precache del shell + audio on-demand + clic de notificaciones |
| Lint            | ESLint 10 flat config       | `npm run lint`                              |
| Tests           | Vitest 5 (`npm run test`)   | libs puras + integridad del curso + inventario oficial HSK 3.0 L4 + referencias léxicas heredadas HSK 2.0; gate en CI y deploy |
| SFX             | WebAudio procedural         | pitidos retro, sin archivos de sonido       |

Node >= 20 (desarrollado con Node 26). npm como gestor.

## Comandos

```bash
npm install          # dependencias
npm run dev          # http://localhost:5173
npm run build        # tsc -b && vite build (debe pasar sin errores)
npm run lint         # ESLint
npm run test         # Vitest (pinyin, SRS, retos, logros, integridad y referencias léxicas HSK 2.0 heredadas)
npm run audio        # genera zh + es + combinados rv que falten (ffmpeg para rv)
npm run audio:es     # solo los MP3 españoles; los rv-* solo si ya existen los zh
npm run audio:force  # regenera TODOS los mp3 (zh + es + rv)
npm run lesson:audit # informe de tamaño/secuencia/cobertura de lecciones (--strict falla)
npm run hsk3:coverage # compara el piloto HSK 4 con el inventario oficial CTI 2025-11 (--details = listas)
npm run icons        # rasteriza favicon.svg → PNGs (icon-192/512, maskable, apple-touch)
                       # el carácter del icono (对) es GEOMETRÍA (sin <text>): el CI no tiene
                       # fuentes chinas y un <text> rasteriza como tofu "4E2D". Nunca poner
                       # texto en el SVG.
```

**Regla de oro del contenido:** cada vez que se añadan/editen palabras o frases (`src/content/**`),
ejecutar `npm run audio` para que los MP3 existan (zh + es + combinados). Si no existen, la app
sigue funcionando (fallback TTS en chino), pero el repaso auditivo no tendrá audio.

## Estructura

```
src/
├── content/            # EL CURSO (datos puros, sin lógica de UI)
│   ├── builders.ts      # helpers: e(), grammar(), lesson(), drill(), build(), match()…
│   ├── hsk0.ts          # SECTOR 0: tonos y fonética
│   ├── index.ts         # registro: modules, lessonById, entriesById, seenEntries…
│   ├── official-hsk.ts  # listas legacy HSK 2.0 (generadas; alimentan coverage.test.ts)
│   ├── coverage.test.ts # smoke test de menciones legacy; no mide aprendizaje/HSK 3.0
│   ├── hsk1/m1…m10.ts  # SECTORES S-01 a S-09 + m9b/m9c (S-10/11 refuerzo) + m10 (S-12 auditoría)
│   ├── hsk2/m11…m20.ts # SECTORES S-13 a S-21 + m19a-e (S-22..26 refuerzo) + m20 (S-27 auditoría)
│   └── hsk3/m21….ts    # SECTORES S-28 en adelante (HSK 3)
├── types/               # content.ts (curso) y progress.ts (progreso/SRS/rangos)
├── lib/
│   ├── audio.ts         # speakEntry/speakSentence: MP3 → fallback TTS + paradas externas
│   ├── audioNaming.ts   # nombres zh/es/rv + hash del texto español (script y app)
│   ├── audioReview.ts   # repaso auditivo: bolsa de últimas lecciones + peso por recencia
│   ├── lessonFlow.ts    # agrupa intros y mezcla ejercicios sin cambiar pasos/XP
│   ├── pinyin.ts        # sílabas, tonos, colores, normalización (ü/v/u:, sin tonos)
│   ├── srs.ts           # SM-2 simplificado (again/hard/good/easy)
│   ├── questions.ts     # distractores en runtime + reviewStepFor (dedup por etiqueta visible)
│   ├── sentences.ts     # banco de frases (misiones/apuntes/radio) + palabras clave
│   ├── search.ts        # búsqueda normalizada (hanzi/pinyin/es) del Archivo
│   ├── review.ts        # alcances del Repaso + cola mixta (palabras/build/match)
│   ├── pwa.ts           # detección de versión, actualización ligera y aviso de la PWA
│   ├── achievements.ts  # catálogo de logros + newlyUnlocked (se sellan en el store)
│   ├── sfx.ts           # WebAudio bleeps retro
│   ├── firebase.ts      # loadFirebase() perezoso (chunk aparte)
│   └── sync.ts          # local-first → Firestore (debounce 3s, updatedAt manda)
├── stores/
│   ├── useProgress.ts   # zustand persist: xp, chapas, racha, completadas, srs, logros, ajustes
│   ├── useAuth.ts       # modo local/anon/account (no persistido)
│   ├── useUpdate.ts     # estado del aviso de nueva versión (no persistido)
│   └── useToasts.tsx    # avisos flotantes (logros/chapas) con autodesaparición
├── components/
│   ├── challenges.tsx   # LOS RETOS (intro, note, choose-es, choose-hanzi, listen,
│   │                    #   tone, type-pinyin, dictate=quiz de escucha, build, match,
│   │                    #   speak=oral con ventana mínima 2s, write=canvas 田字格)
│   │                    #   + ChallengeView dispatcher
│   ├── LessonRunner.tsx # cola de pasos, reintentos (pos+4), XP, estrellas, completado
│   ├── Pinyin.tsx       # pinyin coloreado por tono (POR SÍLABA, syllabify)
│   ├── SentenceSheets.tsx # fichas modales de frases (palabra y detalle + palabras clave)
│   ├── ReviewSession.tsx # sesión de repaso (XP, SRS, build/match, resumen)
│   ├── UpdateBanner.tsx # popup descartable de nueva versión (ACTUALIZAR/AHORA NO)
│   ├── UpdatingOverlay.tsx # modal de actualización (máx. 6 s)
│   ├── BootScreen.tsx   # arranque VAULT-OS (una vez, localStorage 'cv-boot-v1')
│   ├── NavBar.tsx       # 6 tabs + badge de repasos pendientes (tick 60s)
│   └── ui.tsx           # Btn, Panel, Chip, Meter, SectionTitle, Prompt, SpeakerBtn
├── pages/               # Home (mapa por niveles plegable), Lesson, Review (SRS, tope 30),
│   │                    # Archive (paginado), Radio, AudioReview (repaso pasivo), Dialogues,
│   │                    # Practice, Profile, Shop, NotFound
├── App.tsx              # rutas + carcasa (max-w-460px) + overlays CRT
└── main.tsx             # initSfx/initSync/syncDay/settings + HashRouter
scripts/generate-audio.ts  # msedge-tts zh+es → public/audio; ffmpeg crea los rv-* combinados
scripts/lesson-audit.ts    # informe de lecciones: nuevas, pasos, bloques, builds (--strict)
scripts/clean-audio.ts     # borra solo MP3 chinos antiguos (s-*, sin tonos); no toca es/rv
scripts/hsk-coverage.ts    # informe de menciones respecto a las listas legacy HSK 2.0
scripts/hsk3-coverage.ts   # cobertura del piloto HSK 4 vs inventario oficial CTI HSK 3.0 L4
scripts/hsk3-inventory.test.ts # integridad del inventario oficial L4 extraído (1000 palabras, 441 caracteres)
scripts/hsk3-data/         # inventario verificado CTI 2025-11: L4 vocabulario/caracteres/gramática/temas/tareas + PROVENANCE.md
scripts/gen-official-hsk.ts# regenera official-hsk.ts desde scripts/hsk-data
public/audio/              # MP3 GENERADOS, gitignored. Regenerables siempre.
```

## Cómo se autoriza contenido (lo más frecuente)

Todo el curso son datos TS. Mirar `src/content/hsk1/m1.ts` como ejemplo canónico.

- **Palabra:** `e('w-id', '你好', 'nǐ hǎo', 'hola', '👋', 'literal opcional')`.
  - `w-*` ids son GLOBALES: defínela en su módulo canónico; el resto la referencia sin redefinir.
  - El id determina el audio: `/audio/{id}.mp3`.
  - Pinyin con diacríticos UTF-8 literales (ǐ ǎ ǖ…). Sílabas neutras sin marca (ma, de, zi, gè).
- **Ciclo estándar de palabra nueva:** `...drill('w-x')` = intro → elegir traducción → listening →
  elegir hanzi. Para repasos de palabra ya vista: `...practice('w-x')` (sin intro). Para presentarla
  de pasada: `...introLite('w-x')`.
- **Apunte de gramática:** `grammar('n-id', 'Título', [párrafos], [['汉', 'pīn', 'es'], …])`.
  El body admite array de párrafos (se unen con \n). Ejemplos: `[hanzi, pinyin, español]`.
- **Frase a construir:** `build('你好吗？', 'nǐ hǎo ma?', '¿Cómo estás?')` — el banco se genera
  automáticamente carácter a carácter (se limpia la puntuación)。 ，？！、
- **Otros pasos:** `match('w-a','w-b',…)` (emparejar), `toneDrill(entry,'mā',1)` (oido puro),
  `typeP('w-x')` (teclear pinyin), `noteStep('n-id')`.
- **Lección:** `lesson('mX-lN', 'Título', 'vocab'|'grammar'|'review', steps, notes?)`.
  Cada módulo termina con una lección "Auditoría del Sector N" (kind review).
- **Al añadir un módulo:** crear `src/content/hsk1/m7.ts`, exportar `m7: VaultModule` e importarlo
  en el array `modules` de `src/content/index.ts`. Nada más: el mapa, el archivo y el SRS se alimentan
  del registro.
- **Política de pinyin en frases:** aplicar sandhi de 不/一 (bú shì, yí gè, liǎng) pero en las
  ENTRADAS dejar la forma de diccionario (bù, yī). Traducción al español natural, no literal.
- **Distractores:** no se escriben; se generan en runtime (`lib/questions.ts`) desde las palabras
  vistas → repetir una lección nunca da las mismas opciones.

## Sistema de audio

1. `speakEntry` intenta `/audio/{id}.mp3` (uno por palabra) y `/audio/s-{slug}.mp3` (frases,
   slug = pinyin sin tonos). Si el archivo no existe (**HEAD 404**) → marca el id como faltante y
   usa **Web Speech API** (voz zh-CN, mejor en Chrome/Edge; en Edge hay voces "Natural" online).
   Un fallo de red/autoplay NO lo marca: se reintenta el MP3 más tarde.
2. `npm run audio` genera zh + es + combinados del repaso: voces **zh-CN-XiaoxiaoNeural** y
   **es-ES-ElviraNeural** (servicio Read Aloud de Edge, gratuito), 24kHz/48kbps MP3.
   `npm run audio:es` solo español (los combinados necesitan los MP3 chinos ya generados);
   `npm run audio:force` regenera todo. `public/audio/*` está en .gitignore salvo su README.
3. Ajuste de velocidad del usuario: playbackRate (MP3) y utterance.rate (TTS), guardado en settings.
4. **Nombres y variantes:** entradas `{id}.mp3` / `es-{id}.mp3`; frases `s-{slug}.mp3` (chino, gana
   la primera aparición) y `es-s-{slug}-{hash}.mp3` (español; el hash del texto limpio evita que dos
   traducciones del mismo pinyin compartan MP3). El repaso auditivo usa un **MP3 combinado**
   `rv-{id}.mp3` / `rv-s-{slug}-{hash}.mp3` (chino + pausa + español + cola, >5 s). Las reglas
   viven en `lib/audioNaming.ts` y las comparten script y app; `spanishTtsText` quita anotaciones
   entre paréntesis antes de sintetizar.
5. **Caché de audio (v3.12.0):** los MP3 NO se precachean. `src/sw.ts` los guarda al reproducirse
   (`registerRoute` → `CacheFirst`, cache `cv-audio`, 4.000 entradas / 180 días / purgeOnQuotaError).
   Sin conexión funcionan los audios ya escuchados; si falta un MP3 chino, la app cae al TTS del
   navegador; los `rv-*`/`es-*` no cacheados se omiten (el repaso auditivo no usa TTS). Motivo: eran
   1.368 MP3 chinos (~15,8 MB) y CI los regenera en cada deploy, así que cada actualización se los
   bajaba enteros. Ahora hay ~1.389 españoles + 875 combinados; el LRU solo guarda lo que suena y
   lo viejo se re-descarga. La primera reproducción de un audio no cacheado pide ~12-35 KB
   (latencia de red); después es instantánea. Si los MP3 se sirven desde un CDN, ampliar el
   predicado de la ruta; si se vuelven deterministas y se quiere offline total, devolver
   `audio/*.mp3` a `globPatterns` y quitar la ruta runtime (nunca las dos cosas a la vez).
6. **ffmpeg:** los combinados se crean concatenando los MP3 zh/es con ffmpeg (`apad` + `concat`,
   cola mínima de 5,8 s). CI lo instala/comprueba; en local hace falta ffmpeg. Si falta, el script
   avisa y no genera los `rv-*`.
7. **Corregir texto sin cambiar id:** las entradas (`{id}.mp3`, `es-{id}.mp3`, `rv-{id}.mp3`) no
   llevan hash; tras editar `entry.hanzi`/`entry.es` hay que `npm run audio:force` y limpiar
   `cv-audio` (o `reset.html`), porque los clientes pueden conservar el MP3 viejo hasta 180 días.
   Las frases sí cambian de URL (hash del texto limpio).

## Firebase (opcional, plan Spark gratis)

Sin `.env` la app es 100% local. Con `.env` (ver `.env.example`):

- **Auth anónima automática** → cada dispositivo = un uid anónimo; su Firestore doc guarda el progreso.
  En la consola hay que activar los DOS proveedores: **Google** y **Anónimo**.
- **ENTRAR CON GOOGLE** (Perfil): si la sesión es anónima hace `linkWithPopup` (mismo uid → el
  progreso local sube sin perder nada); si ese Google YA tiene cuenta, se reutiliza la credencial
  del propio popup (`signInWithCredential` — sin segundo popup). Si el navegador BLOQUEA popups
  → **redirect automático** (`linkWithRedirect`/`signInWithRedirect`) y el flag `cv-cloud-preferred`
  viaja en sessionStorage para que al volver de la recarga siga aplicándose la prioridad de nube.
  Errores típicos traducidos: `operation-not-allowed` (proveedor sin activar) y
  `unauthorized-domain` (dominio no añadido en Authentication → Settings).
- Sincronización **local-first**: debounce 3s tras cada cambio; si el remoto tiene `updatedAt` mayor,
  se adopta el remoto (gana el más reciente).
- **Política de sesión**: la sesión ANÓNIMA automática es local-first; el inicio de sesión
  EXPLÍCITO con Google (`preferCloudOnNextAuth`) prioriza LA NUBE (recuperas tu cuenta tal
  cual estaba en la BBDD, aunque el dispositivo tuviera otro progreso local). Vincular por
  primera vez (linkWithPopup) conserva el local. Nunca se sube un progreso vacío, y si el
  local amanece vacío con nube con datos, se RECUPERA desde la nube (anti-reset).
- **Persistencia Android/PWA**: `indexedDBLocalPersistence` (fallback a `browserLocalPersistence`) y
  `auth.authStateReady()` antes de decidir la sesión. `cv-had-account` marca que el dispositivo ya
  tuvo cuenta Google: si la restauración falla, **no** se crea un anónimo encima; `mode: 'expired'`
  y el Perfil pide reconectar. Evita el "cierre de sesión" silencioso en Android. Migración: si la
  build anterior guardó una cuenta en `firebase:authUser:*` de localStorage, se marca antes de
  pasar a IndexedDB.
- **Login a prueba de doble pulsación**: guard `signingInRef` + `signingIn` en el botón
  ENTRAR CON GOOGLE; `operation-not-supported-in-this-environment` también redirige (PWA Android),
  no solo `popup-blocked`. Cerrar/cancelar el popup deja un mensaje, sin redirect.
- Documento: `users/{uid} = { progress: <ProgressState>, updatedAt }`.
- **Reglas de seguridad** a poner en la consola (la modalidad "prueba" caduca en 30 días):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

- El SDK se importa perezosamente: en modo local **no se descarga** el chunk de Firebase.

## Inicio y cuenta (v3.7.0)

- Home: subtítulo `aprende chino desde 0 · vX`; si `useAuth.mode !== 'account'`, enlace
  "inicia sesión" a `/profile` con `state.scrollTo = 'cuenta'`. El pie dice
  `中文 · SISTEMA DE ENTRENAMIENTO LINGÜÍSTICO`.
- Perfil: CUENTA Y NUBE al final (después de ACTUALIZACIONES), con `id="cuenta"`; `ProfilePage`
  hace scroll al id si llega con `state.scrollTo`.
- `AuthMode` incluye `'expired'` (cuenta que no se pudo restaurar); el botón de Google se
  deshabilita mientras `signingIn`.

## Mecánicas (no tocar a la ligera, están balanceadas)

- XP: +10 acierto (solo primer intento del paso), match sin fallos +10 / con fallos +5,
  lección nueva +30 bonus, precisión perfecta +20, repaso +5.
- Estrellas: ≥90% primera intención → 3★, ≥65% → 2★, resto 1★. Precisión = aciertos a la primera /
  pasos puntuables **intentados** (intro y apuntes no puntúan).
- **Omitir (v3.13.0):** botón pequeño `OMITIR` en la cabecera de CUALQUIER lección; el primer toque
  pide confirmación (`¿OMITIR?`, caduca a los 3 s) y el segundo omite el paso. Es neutral: no da XP,
  no marca `firstTry`, no reencola y no altera el contenido; al completar, la lección inscribe sus
  palabras en SRS como siempre. Como la precisión solo cuenta pasos
  intentados, omitir no baja las estrellas; si se omiten todos los puntuables → 0 % y 1★ (sin +20
  de precisión perfecta). El bono de primera vez de la lección no cambia. Los retos inyectados de
  **micrófono (`speak`) y caligrafía (`write`) siguen inyectándose en las auditorías, pero este
  botón los hace opcionales** sin cambiar el contenido.
- Fallo → el paso se reencola 4 posiciones más adelante y no da XP al repetirse.
  IMPORTANTE: `LessonRunner` monta cada paso con `key={pos}` — sin la key, el estado interno
  de un reto se filtra al siguiente paso del mismo tipo (bug histórico de los "escucha" seguidos).
- SRS: nueva palabra → due mañana. again (due ~10 min, lapses++), hard (intervalo×1.2),
  good (×ease), easy (×ease×1.3), ease 2.5→mín 1.3.
- Racha: cuenta al completar lección o repaso (día local, no UTC).
- Rangos en `types/progress.ts` (Habitante Errante → Leyenda del Vault).
- **Chapas (moneda):** icono `CapsIcon` (ui.tsx, 3 chapas SVG apiladas — chips, botones,
  tienda y toasts; NUNCA el emoji ⛓). Bono diario +5 con la primera actividad de cada día,
  lección nueva +3, repetida +1, sesión de repaso +2. Constantes en `stores/useProgress.ts`.
- **Logros:** catálogo en `lib/achievements.ts` (se sellan tras cada actividad con toast +
  sfx.log; `main.tsx` hace un `checkAchievements()` de arranque para migraciones).
- **Modo Supervisor:** `settings.adminMode` (libre, no es secreto) — desbloquea todas las
  lecciones (Home + LessonPage consultan el flag) Y TODO el catálogo de la tienda/VFX/letras
  para probar sin coste (equip* lo permiten; van marcados con 👁). Al DESACTIVARLO, el equipo
  vuelve a lo comprado de verdad (setSettings lo reajusta: theme→green, font→mono, vfx→crt
  si no eran owned).

## Flujo de lecciones (v3.14.0)

- **Problema medido:** `drill()` genera intro + 3 ejercicios de la MISMA palabra. En las 166
  lecciones, 123 tenían 4 pasos seguidos de la misma palabra; 586 unidades usan exactamente
  choose-es + listen + choose-hanzi. HSK 3 es el que más sufre (media 4,4 palabras nuevas y hasta
  10; 43 pasos), pero el patrón es igual en HSK 1/2.
- **Reordenador puro:** `lib/lessonFlow.ts` → `arrangeLessonSteps(steps)` se aplica en
  `LessonRunner` después de inyectar los retos de auditoría. No añade, quita ni edita pasos: solo
  reordena.
  - Detecta **runs** de palabras nuevas (cada una empieza por intro) separados por notas, builds,
    matches o pasos sueltos.
  - En cada grupo de 3-5 palabras presenta **todas las intros juntas** y luego reparte los
    ejercicios con un **reparto voraz**: sale la palabra con más pasos pendientes, sin repetir la
    última si hay otra opción. Los `introLite` se intercalan; un run de una sola palabra se deja
    tal cual.
  - Los grupos de un run largo se reparten 3-5 (nunca un grupo de 1): 6→3+3, 7→4+3, 9→5+4,
    11→4+4+3.
  - No cambia XP, precisión, SRS, contenido ni el número de pasos; OMITIR sigue funcionando.
- **Tests:** `lib/lessonFlow.test.ts` comprueba permutación exacta, idempotencia, fronteras de
  notas/builds, runs largos y que no queden bloques de 4 en runs multi-palabra (todas las
  lecciones).
- **Auditoría:** `npm run lesson:audit` (o `-- --strict` para que falle) informa de palabras
  nuevas, pasos, bloques antes/después y cobertura de builds. Estado actual: 166 lecciones,
  64 marcadas (la mayoría por cobertura de builds <50 %); 36 tienen más de 5 palabras nuevas.
- **Pendiente (siguiente fase):** partir las lecciones de >5 palabras (empezando por m26-l4,
  m31-l5, m28-l3, m29-l2…), subir la cobertura de builds y decidir si se añade un repaso mezclado
  entre lecciones. NO se ha tocado contenido todavía.

## Modo de escritura (pinyin-first)

- `settings.scriptMode` ('pinyin' | 'both' | 'hanzi', default **pinyin**): el botón 拼/拼+漢/漢 de la
  cabecera de lección ROTA los tres modos (también desde Perfil → Ajustes).
  - 拼: pinyin grande; tocar la palabra = audio + revela el hanzi.
  - 拼+漢: hanzi con el pinyin apilado debajo (estilo HelloChinese).
  - 漢: hanzi; tocar = audio + revela el pinyin.
- `PromptWord` (challenges.tsx) es el enunciado; `reveal={false}` solo para retos de transcripción
  (type-pinyin SIEMPRE muestra hanzi). `WordInMode` es la versión para opciones/chips.
- Tras responder, las opciones anotan el script que falta según el modo.
- persist version 3 migra showHanzi(boolean)→scriptMode. Campo nuevo en settings/ProgressState:
  tipo + INITIAL_PROGRESS + migrate con defaults.

## Diseño (identidad visual)

- Verde fósforo sobre negro: tokens `vault-950…100` + `vault-amber/red/teal/purple` en `@theme`.
- Tipos: `font-display` (VT323) para titulares, `font-mono` (Share Tech Mono) para texto,
  `font-hanzi` (Noto Sans SC) para caracteres chinos, `font-pinyin` para pinyin (con diacríticos).
- **Colores de tono** (pedagógicos, en pinyin): 1 rojo `tone-1`, 2 ámbar `tone-2`, 3 turquesa
  `tone-3`, 4 violeta `tone-4`, 5 gris `tone-5`. El componente `<Pinyin>` los aplica solo.
- Clases CRT en `index.css`: `.crt-overlay` (scanlines suaves, alpha 0.12), `.crt-vignette`,
  `.crt-sweep`, `.crt-flicker`, `.panel` (esquinas biseladas), `.btn-vault`, `.choice`,
  `.meter` (barra segmentada), `.glow`.
- **Legibilidad:** los párrafos largos van en `.panel` + `.panel-read` (fondo casi negro, texto
  claro, `text-lg`); al final, `<Cursor />` (barrita parpadeante de consola). Los retos con
  opciones grandes y botones de audio son el look de referencia ("escucha y elige").
- Componentes de UI en `components/ui.tsx`: NO inventar botones nuevos, usar `Btn`/`Panel`/etc.
  Para ajustes on/off usa SIEMPRE `Toggle` (botón `[ ■ ACTIVADO ]`) — los checkboxes nativos se
  renderizan invisibles en algunos navegadores oscuros (bug real reportado).
- **Apariencia (Perfil + Tienda):** la base del tema es ULTRA-OSCURA (texto brillante sobre
  paneles casi negros: tokens vault-100/200 para texto, paneles `#020604`). El toggle
  "Ultra-oscuro" se retiró en v5 (el look base YA es ese). `settings.highContrast`
  (clase `cv-highcontrast`: todo blanco sobre negro puro, accesibilidad) y
  `settings.vfx` (`html[data-vfx]`: none · crt (scanlines/viñeta/barrido/parpadeo) ·
  glitch (`vfx-glitch`) · neon (`vfx-neon`)). Se aplican con el useEffect de App.tsx.
- **Tienda (3 catálogos en `lib/shop.ts`):** TEMAS (green gratis · amber · teal · red ·
  mono · **notebook** (papel rayado, claro) · **atompunk** (aceró/cian) · **calido**
  (crema/naranja)), FUENTES (mono/pixel/sans gratis · **hand** (Caveat, encaja con
  Cuaderno) · **round** (Nunito)) y VFX (none/crt gratis · glitch 20 · neon 20).
  `buyTheme/buyFont/buyVfx` + `equipTheme/equipFont/equipVfx` en el store;
  `ownedThemes/ownedFonts/ownedVfx` en el progreso. El perfil solo deja equipar lo
  comprado. Fuentes extra en index.html (Caveat, Nunito).
- Textos de UI en español con sabor Fallout pero sin ser insoportables: "REGISTRAR ENTRADA",
  "ACCESO CONCEDIDO", "ERROR DE PROTOCOLO", "ENTRADAS REGISTRADAS", "ZONA PELIGROSA"…

## Convenciones y reglas del repo

- Commits en inglés, estilo `feat:`/`fix:`/`docs:`/`chore:`, presente simple. Antonio hace push.
- `npm run build` (tsc -b incluido) debe pasar SIEMPRE antes de commit. Lint sin errores nuevos.
- No commitear: `public/audio/*.mp3`, `.env`, `dist/`, `node_modules/`.
- UI strings: español. Código/comentarios/docs: inglés (salvo strings visibles al usuario).
- Prefiere editar archivos existentes con precisión; respeta la estructura descrita arriba.
- No cambiar decisiones de producto listadas al principio sin pedirlo a Antonio.

## Caravana, Tienda y Estadísticas (v1.2.0)

- **Caravana 🐂** (`lib/quests.ts`): 3 encargos/día generados de forma DETERMINISTA desde la
  fecha (`questsForDate`); miden contadores de `dailyStats` (lessons, perfect, reviews,
  dictations, tones, steps, xp). `logActivity(metric, n)` los alimenta desde LessonRunner
  (steps/dictations/tones) y ReviewPage (reviews). **Los encargos completados se AUTO-CANJEAN**
  al terminar lección/repaso (`autoClaimQuests` en el store). Las barras viven SOLO en el
  Perfil (`components/QuestsPanel.tsx`, con reclamación manual para lo completado fuera de
  lección) y en el POPUP de la pantalla de fin de lección (LessonRunner: diff de claimed
  antes/después + "+N auto-canjeadas").
- **Tienda ⛓** (`lib/shop.ts` + ShopPage): temas de terminal (green gratis · amber · teal ·
  red · mono). `buyTheme` descuenta chapas y EQUIPA al instante; `settings.theme` se aplica
  en App.tsx como `html[data-theme]` (paletas en index.css; los colores de tono pedagógicos
  no cambian). NUEVA PÁGINA `/shop` (NavBar 5 pestañas + SideBar).
- **Estadísticas** (ProfilePage → "REGISTRO DEL REFUGIO"): grid (XP, chapas, racha con
  récord, 3★, precisión media, repasos), calor de 14 días (`history`, poda a 60 días) y
  precisión por sector. `bestStreak` y `history` viven en el store.
- **Sincronización blindada** (lib/sync.ts): nunca se sube un progreso VACÍO a la nube, y si
  el local amanece vacío pero el remoto tiene datos, se RECUPERA desde la nube (anti-reset).
- **Tests**: 50 vitest en `src/**/*.test.ts` — al tocar `lib/pinyin.ts`, `lib/srs.ts`,
  `lib/questions.ts`, `lib/achievements.ts` o el contenido, corre `npm run test`. El test de
  integridad del curso (`content/index.test.ts`) valida TODAS las referencias de ids.

- **Desafío oral (`speak`)**: SpeechRecognition (Chrome/Edge; en Firefox se omite sin
  penalización): micrófono → oye en zh-CN → cada carácter del objetivo (≈ sílaba) se marca
  verde/rojo según si aparece en lo oído (hasta 3 alternativas). Verde total = +10 XP,
  parcial (≥50%) = +5.
- **Desafío de escritura (`write`)**: canvas 田字格 (cuadrícula china con guías) — trazas
  el hanzi sobre la guía tenue y se puntúa por IoU de píxeles contra el carácter renderizado:
  ≥50% verde +10, ≥32% ámbar +5. PointerEvents (funciona con ratón y dedo).
- **Inyección automática**: `lessonSteps()` (LessonRunner) añade un `speak` + un `write`
  (elegidos por hash estable de la lección) a toda lección kind 'review' (auditorías).
  El SRS también rota un `speak` cada 5 repeticiones (reviewStepFor).
- **Práctica libre**: ruta `/practice/:mode/:entryId` (PracticePage) — en el Archivo el
  selector 🔊 ESCUCHAR / 🎤 PRONUNCIAR / ✍️ ESCRIBIR decide si tocar la palabra la
  reproduce o abre su desafío. +10/+5 XP por acierto.
- **Palabra en contexto (v2.4.0)**: `contextSentences(entryId, completed, excludeLesson)` —
  la INTRO de cada palabra muestra hasta 2 frases reales del curso donde suena (prioriza
  lecciones completadas; excluye la lección en curso para no spoilear su propio build),
  con su pinyin sandhi-correcto y audio (speakSentence). LessonRunner pasa `lessonId` a
  ChallengeView para la exclusión.
- **Variedad de presentación (v2.4.0)**: `drill(id)` alterna 3 variantes por hash del id
  (mismos 4 retos, distinto orden — choose-es siempre temprano por pedagogía).
- **LessonPage usa `key={location.key}`**: re-navegar a la misma lección REMONTA el runner
  (antes mostraba la pantalla de completado anterior).
- **Silabificador de pinyin (v2.6.0)**: `syllabify` trocea cada PALABRA en sílabas válidas
  (tabla SYLLABLES + DP en `lib/pinyin.ts`): `zhōngwén` → zhōng+wén, `nǐmen` → nǐ+men,
  ü y tonos NFD incluidos. INVARIANTE: una sílaba de pinyin = un carácter hanzi — el
  test de integridad (`content/index.test.ts`, test "builds: alineación 1:1") lo garantiza
  en TODO build. El reto `build` aparea ficha↔carácter↔sílaba por el MISMO índice
  (el banco son índices barajados de target, nunca texto suelto: bug histórico de fichas
  con hanzi de una posición y pinyin de otra).
- **Fichas ambiguas en `build` (v3.10.2):** en modo `both` la pista bajo el hanzi lleva el
  pinyin CON tonos (antes `stripTones` la dejaba "shi shi" y además rompía la ü: nǚ→nu). Si en
  modo `pinyin` dos fichas comparten pinyin+tono (是/市 = shì, 做/作 = zuò), esas fichas muestran
  también el hanzi: sin él el reto era una adivinanza. Datos: 4 builds con colisión exacta y 12
  con colisión sin tonos en todo el curso.
- **Recordatorio de racha ☢ (v2.6.0)**: `lib/notify.ts` + SW propio (`src/sw.ts`, PWA en
  modo `injectManifest` en vite.config.ts): ~8 h antes de medianoche, con racha activa y
  sin haber estudiado hoy, notificación del sistema (PWA instalada) con botones
  "Posponer 3 h" (SW → message → snoozeStreakReminder) y "A entrenar". Se activa en
  Perfil → Ajustes (`settings.streakReminder`, pide permiso al habilitarlo) y se
  comprueba al arrancar, al volver a la app y cada 5 min (main.tsx). Sin servidor: no
  avisa si la app está cerrada del todo (limitación PWA sin push).

- **Diálogos de la Radio 🎭 (v2.7.0+v2.8.0)**: `lib/dialogues.ts` (catálogo `DIALOGUES` — 19
  diálogos de 4-6 líneas anclados a sectores; DISCIPLINA: solo vocabulario de su sector o
  anteriores) + `pages/DialoguesPage.tsx` (ruta `/radio/dialogues`). FLUJO: retos por línea
  directamente (la conversación NO se revela hasta el final; audio por línea opcional 🔊,
  autoplay solo en retes de oído) → al completar: transcripción completa + ESCUCHAR TODO.
  5 tipos de reto (hash estable por línea): ¿qué oyes? (audio→traducción) · ¿quién lo dice?
  (audio→A/B) · ordena la línea (fichas) · ¿qué palabra falta? (hueco ＿＿ en el pinyin) ·
  ¿qué responde? (línea anterior → elegir respuesta hanzi). +5 XP/línea primer intento,
  fallo → reencola con retry. BUGS HISTÓRICOS ya arreglados (que no vuelvan): (1) el
  CONTINUAR de meaning/who/reply debe pasar el veredicto correcto (no `state === 'ok'`,
  que siempre es false ahí); (2) CADA tipo de reto necesita su `if (quiz.kind === 'x')`
  con return — el JSX de gap como fall-through renderizaba los reply como gap
  (gapPinyin undefined → hueco imposible). Las líneas usan el slug `s-{pinyin}` —
  `npm run audio` las genera.

## Archivo de frases (v3.1.0 · búsqueda v3.2.0 · estudio/orden v3.8.1 · fixes v3.4.1)

- **Fuente única:** `lib/sentences.ts` construye el banco con frases REALES del curso, sin datos
  manuales: builds de misiones, ejemplos de apuntes y líneas de diálogos de sectores completados.
  Deduplica por `hanzi|pinyin` (gana la primera aparición en orden de curso) y agrupa por sector.
- **Solo frases reales:** se excluyen las fichas sueltas disfrazadas de frase (si el hanzi sin
  puntuación es exactamente una entrada: 十, 妈, 你好…). Siguen en PALABRAS y en los diálogos.
- **Archivo con 3 pestañas:** PALABRAS · GRAMÁTICA · FRASES. Palabras y frases filtran por nivel
  HSK y por sector con **multi-selección** (`TODOS` limpia; marcar una opción lo activa y se pueden
  acumular); la paginación es progresiva (60 palabras, 12 apuntes, 4 sectores de frases).
- **Modo `📖 VER EJEMPLOS` por defecto** en las fichas de palabra (el `🔊 ESCUCHAR` de la rejilla
  sigue existiendo): `WordSentencesSheet` muestra hasta 5 frases (misiones > apuntes > radio;
  dentro de cada grupo, las más cortas) y **reproduce el audio de la palabra al abrirse** (timer
  anti-StrictMode; el botón ESCUCHAR PALABRA queda para repetir). Sin frases → estado vacío claro,
  nunca una ficha rota.
- **`SentenceDetailSheet`:** audio de la frase + `keywordsInSentence`, que hace coincidencia más
  larga contra `entriesById` (`中国人` → 中国 + 人, no 中 + 国). Hoy no hay hanzi duplicados; si
  algún día los hay, gana el primero del registro. No es segmentación lingüística oficial.
- **Godmode:** `settings.adminMode` desbloquea TODO el archivo (palabras, apuntes y frases), no
  solo las lecciones del mapa. El aviso "👁 MODO SUPERVISOR" se muestra en el Archivo.
- **Audio:** reutiliza los MP3 `s-{slug}` ya existentes (o TTS). Cero contenido/audio nuevo.
- **Búsqueda (v3.2.0):** `lib/search.ts` normaliza acentos, tonos, espacios y signos, y busca por
  hanzi, pinyin (con o sin tonos) y español en palabras y frases. La fila de búsqueda aparece en
  PALABRAS y FRASES (no en GRAMÁTICA); al buscar se resetean los filtros de sector.
- **Modo estudio (v3.3.0, botón cíclico v3.4.0):** el botón 🎓 junto a la búsqueda ROTA
  TODO → `漢+拼` (sin traducción) → `漢+ES` (sin pinyin) → `漢` (solo hanzi) → TODO. Por defecto
  TODO y sin persistencia. Oculta emoji, pinyin y/o traducción SOLO en las tarjetas; la ficha al
  tocar revela siempre todo y reproduce la frase automáticamente (se corta al cerrar). La tarjeta
  de frase ya no muestra la lección: el contexto sale en la ficha. No hay nota, XP ni dictado.
- **BUGS HISTÓRICOS (v3.4.1):** (1) los sheets van en un portal a `#root`, NO a `body`: el VFX
  glitch anima transform/filter en el shell y lo convierte en containing block de `position:fixed`
  (el panel se iba al fondo de la página); `#root` mantiene la delegación de eventos de React y
  queda fuera del shell. (2) El audio de una frase no debe sonar duplicado: `stopAudio` marca el
  `<audio>` detenido, `tryPlayFile` y `ttsWithFallback` disparan el fallback una sola vez, y el
  autoplay de la ficha usa un timer para evitar el doble efecto de StrictMode. En el Archivo
  `speakSentence(..., true)` elige al azar MP3/TTS y usa el otro solo si falla.
- **Atrás cierra las fichas (v3.8.0):** `Sheet` empuja una entrada de historial con `__cvSheet`;
  `popstate` cierra la ficha. X, fondo y Escape llaman a `history.back()` para limpiar la entrada.
  En Android/PWA el gesto ATRÁS cierra la ficha y mantiene el Archivo, no vuelve a Inicio.
- **Orden del Archivo (v3.8.1):** toggle global `NUEVO → ANTIGUO` (**por defecto**, lo último
  aprendido primero) / `ANTIGUO → NUEVO`; afecta a palabras, apuntes y frases (grupos e items) y
  reinicia la paginación.
- **Pendiente/futuro:** dictado de frases y SRS de frases (examen puntuado). No implementados.

## Repaso (v3.9.0)

- **Pantalla de inicio:** REPASO RÁPIDO (SRS vencido), ÚLTIMAS LECCIONES (5 por `playedAt`) y
  POR NIVEL / SECTOR. Los selectores de HSK, sector y lección son **multi-selección**; `TODOS`
  limpia. Si un sector está marcado y no se eligen lecciones, se repasan todas sus completadas.
- **Cola (`lib/review.ts`):** `buildReviewQueue` coge hasta 20 palabras (`últimas` usa 15),
  prioriza due → más lapses/ease bajo → orden de curso. Repaso rápido = solo due; manual/last =
  todo el alcance. Inserta un `build` o `match` cada 5 palabras (si hay frases/4 palabras).
- **Reparto por lección (v3.10.2):** en repasos con varias lecciones, las palabras se eligen por
  RONDAS (una por lección, de la más reciente a la más antigua) y cada palabra pertenece a la
  primera lección del alcance que la usa. Antes las tarjetas vencidas de la lección más antigua
  llenaban las 15 plazas: "repasar las últimas 5" en S-04 acababa siendo 12 números de S-03.
- **Retos:** `reviewStepFor` rota choose-es → listen → choose-hanzi → type-pinyin → dictate →
  tone. **Nunca speak ni write** (esos viven en Archivo/auditorías). `tone` cae a `listen` si la
  palabra no tiene sílaba tonal.
- **SRS/XP:** solo los retos de palabra actualizan SRS (fallo → again; primer acierto → good;
  acierto tras fallo → hard). Build/match dan variedad y +5 XP al primer acierto, sin tocar SRS.
  Los reintentos no dan XP. La sesión termina con `finishReviewSession` y resumen.
- **UI:** `ReviewPage` es el setup; `ReviewSession` ejecuta la cola. El botón atrás de la ficha
  del Archivo sigue cerrando solo la ficha (historial `__cvSheet`).

## Actualizaciones de la PWA (v3.11.0)

- **Detección fiable:** `vite.config.ts` emite `/version.json` con un `buildId` único por build
  (`__APP_BUILD_ID__` queda incrustado en la app). `lib/pwa.ts` lo compara al abrir, al volver
  (`pageshow`/`visibilitychange`) y cada 30 min con `cache:'no-store'`. No depende de que Android
  revalide el `sw.js`.
- **Popup descartable:** `UpdateBanner` es un modal "NUEVA VERSIÓN DISPONIBLE" (ACTUALIZAR /
  AHORA NO). El descarte se guarda en `sessionStorage` (`cv-update-dismissed`) por buildId.
- **Un solo botón en Perfil:** `ACTUALIZAR` (`updateApp`) comprueba `version.json`; si no hay
  versión nueva **no recarga nada** (toast "ya tienes la última"); si la hay, llama a `applyUpdate`.
- **Actualización ligera (v3.11.0):** el precache es SOLO el app shell (JS/CSS/HTML/fuentes,
  ~1,5 MB). El audio va aparte, cache-on-demand (ver Sistema de audio). Antes el precache incluía
  1.368 MP3 chinos (~15,8 MB; ~17,7 MB con el shell) y, como msedge-tts NO es determinista (dos
  generaciones del mismo texto dan bytes y MD5 distintos), las revisiones de Workbox cambiaban en
  cada deploy y cada actualización re-descargaba todo. Hoy hay además ~1.389 MP3 españoles y 875
  combinados `rv-*`, todos on-demand. Comprobado: `你好` → mismo tamaño, MD5 distinto.
- **Actualización en segundo plano:** `applyUpdate` marca `cv-updating` y recarga con
  `?cv=<timestamp>` (para no recibir el HTML viejo de la caché HTTP; GitHub Pages: max-age=600).
  NO desregistra el SW ni borra cachés: Workbox reutiliza los assets sin cambios y limpia los
  viejos al activarse. La query se limpia al arrancar.
- **Modal de 6 s:** tras recargar, `initPWA` compara `navigator.serviceWorker.controller.scriptURL`
  (y `registration.active`) con `sw.js?v=APP_VERSION`, escucha `controllerchange` y sondea cada
  1,5 s. `UpdatingOverlay` se cierra en cuanto el SW nuevo toma el control o, como máximo, a los
  6 s; después la actualización termina en silencio (no hay aviso flotante ni espera indefinida).
- El SW sigue en `autoUpdate` (`skipWaiting` + `clients.claim`) con registro manual
  `sw.js?v=APP_VERSION` y `updateViaCache:'none'` (`injectRegister: false`).
- `public/reset.html`: escape para una PWA atascada que ni desinstalando se actualiza. Se abre a
  mano (`.../reset.html`), desregistra el SW, borra cachés (incluida `cv-audio`) y redirige a la
  app. Es la vía para la PRIMERA actualización desde builds antiguas: el popup no existe en la
  build vieja. También limpia `cv-updating` y `cv-update-dismissed`.
- No cambiar a `registerType: 'prompt'` sin revisar esto: la elección de `autoUpdate` + popup es
  deliberada para no dejar un SW en `waiting` bloqueando la primera transición.

## 404 y rutas (v3.6.1)

- `public/404.html`: 404 estático de GitHub Pages para paths que no existen. Calcula el enlace a
  la base (`/chinese-vault/` en Pages, `/` en local) y no carga assets de la app.
- `pages/NotFoundPage.tsx`: cubre rutas hash desconocidas (`/#/loquesea`); `App.tsx` la monta en
  `*` (antes redirigía en silencio al inicio). Mantiene el estilo y el botón VOLVER AL REFUGIO.

## Alineación HSK (política vigente)

- El objetivo para contenido nuevo es aproximarse al **syllabus actual del examen CTI HSK 3.0
  (edición 2025, implantada en 2026)**. Chinese Vault no promete ser un curso completo de preparación
  de examen. Referencias primarias y criterios: `docs/hsk-alignment.md`.
- Los sectores existentes `hsk1`–`hsk3` se construyeron con listas históricas de **HSK 2.0**.
  No describirlos como niveles actuales HSK 3.0 completos ni afirmar certificación.
- `old-1.json`–`old-4.json`, `official-hsk.ts` y `coverage.test.ts` son referencias heredadas.
  El test actual busca menciones en el corpus mediante subcadena; no demuestra que un headword
  esté definido, practicado como entrada o aprendido. No usarlo para declarar alineación actual.
- Antes de crear un nivel o sector con etiqueta HSK 3.0, contrastar vocabulario, gramática,
  caracteres y tareas comunicativas con la fuente CTI vigente. `old-4.json` no representa el HSK 4
  actual.
- **Inventario oficial verificado (2026-12-16):** `scripts/hsk3-data/` guarda la extracción del PDF
  CTI 2025-11 (publicado) / 2026-07 (implementado): vocabulario L4 (1000 filas, #1001–#2000; 997
  formas únicas), 441 caracteres de lectura, temas, tareas y gramática; procedencia/SHA-256 en
  `scripts/hsk3-data/PROVENANCE.md`. `npm run hsk3:coverage` compara el piloto `hsk: 4`.
- **Estado real del piloto HSK 4 (120 módulos, 1180 entradas):** 969 headwords oficiales son
  entradas del piloto (96.9 %); 31 están en módulos legacy anteriores; **0 contextuales y 0
  faltan: las 1000 filas oficiales del nivel 4 están definidas en el curso**; 434/441 caracteres
  oficiales aparecen en hanzi del piloto (98.4 %). **214 entradas del piloto están fuera de la
  lista oficial L4** (se quedan como **ampliación**, no se borra contenido). S-74/m67 (10
  palabras) y los lotes acelerados batch1..6 (m68–m151, S-75–S-158, 840 palabras) cubren el
  vocabulario; todos los lotes tienen apuntes, ejemplos, builds y diálogos. Faltan el mapeo fino de gramática/tareas/temas/caracteres y la revisión de mandarín.
  Estado y progreso en `docs/hsk-alignment.md`; cobertura con `npm run hsk3:coverage`.

## Sectores históricos HSK 2.0 (v3.0.0 — terminados como corpus, no como certificación)

La numeración DEFINITIVA de sectores (60 en total, se pegó al hueco de los refuerzos):

- **S-00** hsk0 · **S-01..S-09** m1-m9 · **S-10/S-11** m9b/m9c (refuerzo HSK 1) · **S-12** m10 (auditoría HSK 1)
- **S-13..S-21** m11-m19 · **S-22..S-26** m19a-m19e (refuerzo HSK 2) · **S-27** m20 (auditoría HSK 2)
- **S-28..S-30** m21-m23 (HSK 3 oleada 1) · **S-31..S-38** m24-m31 (HSK 3 oleada 2)
- **S-39..S-58** m32-m51 (veinte tramos piloto HSK 4: trabajo, oficina, ciudad, estudios, salud,
  carácter, naturaleza, cocina, amor, dinero, viajes, familia, tecnología, arte, deporte, lengua,
  culturas, ley, política y medios; alineación provisional, no certificación)
- **S-59** m52 (auditoría del nivel 4 · repaso mezclado sin vocabulario nuevo)
- **S-60..S-72** m53-m65 (segunda oleada piloto HSK 4: emergencias, vida digital, dieta, trámites,
  banca, construcción, servicios de barrio, reciclaje, comunidad, agricultura, cine, empresa y bienestar)
- **S-73** m66 (auditoría de la oleada 2 · repaso mezclado sin vocabulario nuevo)
- **S-74** m67 (primer sector construido desde el inventario oficial L4 verificado: casa y alquiler;
  empieza la fase de cobertura oficial, 10 headwords nuevos que faltaban)
- **S-75..S-89** m68-m82 (`batch1.ts`): lote acelerado de 150 palabras oficiales L4 en 15 módulos
  (entries + drills + auditoría); pendiente enriquecer con apuntes, builds y diálogos. Generador:
  `scripts/generate-hsk4-batch.ts` + `scripts/hsk4-batches/batch1.json`
- **S-90..S-104** m83-m97 (`batch2.ts`): segundo lote acelerado de 150 palabras oficiales L4
  (`scripts/hsk4-batches/batch2.json`), mismo formato pendiente de enriquecer
- **S-105..S-119** m98-m112 (`batch3.ts`): tercer lote acelerado de 150 palabras oficiales L4
  (`scripts/hsk4-batches/batch3.json`); diálogos propios ya añadidos en `dialogues-batch3.ts`
- **S-120..S-134** m113-m127 (`batch4.ts`): cuarto lote acelerado de 150 palabras oficiales L4
  (`scripts/hsk4-batches/batch4.json`); diálogos pendientes
- **S-135..S-149** m128-m142 (`batch5.ts`): quinto lote acelerado de 150 palabras oficiales L4
  (`scripts/hsk4-batches/batch5.json`); diálogos pendientes
- **S-150..S-158** m143-m151 (`batch6.ts`): lote final de 90 palabras oficiales L4
  (`scripts/hsk4-batches/batch6.json`); completa las 1000 filas oficiales del nivel 4; diálogos pendientes

Reglas nuevas que surgieron en esta iteración (ya aplicadas, no romperlas):

1. **REFERENCIA LÉXICA LEGACY**: `src/content/official-hsk.ts` (generado de la fuente MIT
   `scripts/hsk-data/old-{1,2,3}.json`) alimenta `src/content/coverage.test.ts`. La prueba busca
   subcadenas en el corpus HSK 2.0 y no demuestra que un término sea una ficha enseñada ni que se
   domine. No usarla como cobertura HSK 3.0. `npx tsx scripts/hsk-coverage.ts` informa sobre esa
   referencia histórica.
2. **Referencias de sector en prosa**: al renumerar, los apuntes citan "S-XX" — si se mueve un
   módulo, actualizar las citas (busca `S-1\d` en el contenido).
3. **Ids homófonos**: cuando dos palabras comparten pinyin, el id se desambigua con sufijo
   (`w-jiu4-then` 就 vs `w-jiu4` 旧, `w-xia4-summer` 夏, `w-zhu4-wish` 祝, `w-jiao3-corner` 角,
   `w-nan2-south` 南, `w-nan2-hard` 难…). El audio por entrada usa el id: sin desambiguación,
   homófonos perfectos compartirían MP3.
4. **Renumeración/archivos con hanzi**: NUNCA `Set-Content -Encoding UTF8` de PowerShell 5.1
   (mojibake doble). Usar Node/tsx (`scripts/renumber-sectors.ts` como patrón) o el edit tool.
5. La distribución histórica de m24-m31 está pautada en `scripts/check-hsk3-buckets.ts`;
   sus listas son las del antiguo HSK 2.0 y no certifican cobertura del syllabus CTI vigente.

## Radio del Refugio 📻 y curso histórico HSK 2.0 (v2.0.0)

- **Radio** (`lib/radio.ts` + `pages/RadioPage.tsx`, ruta `/radio`, NavBar 6 pestañas):
  programas generados desde el contenido COMPLETADO (nunca suena algo no visto):
  "BOLETÍN · sector X" (frases: ¿qué oyes? → elegir traducción / transcripción → escribir
  pinyin completo sin tonos) y "TONOS & MÚSICA" (identificar tono al oído). Items fallados
  se reencolan con `retry: true` (sin XP doble). XP +5 por acierto, alimenta `steps` diario.
- **Repaso auditivo (v3.12.0):** añadido pasivo de la Radio (`pages/AudioReviewPage.tsx`, ruta
  `/radio/audio`; tarjeta en `RadioPage` fuera del estado "sin frases"). Reproduce palabras y frases
  de las **últimas 5 lecciones completadas** (`lib/audioReview.ts`): aleatorio ponderado por
  recencia (`0.75^rank`), sin repetir las últimas 15, sin XP ni SRS. Cada item suena como **un solo
  MP3 combinado** (`rv-*`: chino → pausa → español → cola), no dos clips: así Android lo trata como
  audio persistente (>5 s) y muestra controles de bloqueo. Un único `<audio>` (elemento en el DOM),
  `Media Session` (título hanzi+pinyin, artista español, artwork 192/512), `next/previous`,
  `audioSession.type='playback'` en iOS. Se avanza con `ended` + guarda de `timeupdate` (sin
  `setTimeout`); se precarga el siguiente `rv`; `registerAudioStop` de `lib/audio.ts` corta el
  repaso si otra pantalla reproduce audio. Al salir de la página se detiene; con el móvil bloqueado
  o en otra app sigue.
- **Audio español:** 608 entradas + 781 variantes de frase (760 slugs chinos; algunas frases tienen
  más de una traducción y el hash las separa) = 1.389 MP3 españoles; además 875 combinados `rv-*`.
  Se generan en CI, no se commitean y el SW los cachea on-demand. `clean-audio.ts` ignora
  `es-*`/`rv-*` (si no, borraría cientos de archivos).
- **HSK 2.0 histórico** (`content/hsk2/m11..m20.ts`, sectores S-13 a S-27):
  la gramática va EXPLICADA con profundidad ("el error número uno…", contrastes ✗/✓,
  "Tip del Overseer"): 了 como CAMBIO (no "pasado"), 正在, V+到 (resultado logrado),
  V+来/V+去 (deixis), 比, 有点儿, 因为...所以, 还是, 太...了, 越来越, V+过 (experiencia).
  El sector m20 cierra la ruta histórica HSK 2.0; el hito no es una certificación oficial.
- `VaultModule.hsk` usa `0 | 1 | 2 | 3` como etiquetas internas de la secuencia heredada; no deben
  confundirse con niveles verificados del syllabus HSK 3.0 vigente.

## Roadmap (siguientes sesiones)

Curso histórico construido alrededor de los vocabularios HSK 2.0 (S-00 a S-38); es una base útil,
pero no una afirmación de que los niveles actuales HSK 3.0 estén completos.

Siguientes prioridades pedagógicas:

1. Mantener el syllabus CTI HSK 3.0 (edición 2025, implantada en 2026) como objetivo documentado.
   Ver `docs/hsk-alignment.md`.
2. ~~Descargar/verificar el inventario oficial~~ (hecho 2026-12-16: `scripts/hsk3-data/` y
   `scripts/hsk3-inventory.test.ts`). Mapear cada entrada existente como enseñada, contextual,
   ausente o fuera de alcance: vocabulario L4 hecho (`npm run hsk3:coverage`); gramática, tareas,
   temas y caracteres aún pendientes de mapeo fino.
3. Crear primero un puente con los huecos HSK 3.0 de niveles 1–3 necesarios para avanzar, y después
   rehacer HSK 4 con objetivos por unidad, vocabulario reciclado, textos/diálogos más conectados y
   producción guiada. **No borrar las 214 entradas fuera de la lista oficial L4: quedan como
   ampliación del piloto.** Para ampliar cobertura oficial, usar los 730 huecos y las tareas del
   inventario verificado. No usar `old-4.json` como lista actual ni llamar “completo” al tramo legado.
4. Auditar idioma con revisión competente en mandarín, ejecutar `npm run audio`, `npm run test`,
   `npm run lint` y `npm run build`.

Tarjetas reversibles de vocabulario (v3.63.0/v3.63.1): implementadas como modo pasivo en Repaso
(`src/lib/cards.ts` + `src/components/CardSession.tsx`). Alcance global o por selección
(HSK/sectores/lecciones; el Modo Supervisor desbloquea todo), frente aleatorio hanzi/pinyin/ambos,
reverso con audio bajo demanda (ningún autoplay) y contexto; peso `0.75^rank` por recencia de
lección, sin repeticiones hasta agotar la bolsa. No tocan SRS, XP ni progreso.

## Notas de entorno conocidas

- Windows + PowerShell: los comandos de npm funcionan igual.
- **ffmpeg** es necesario para los MP3 combinados `rv-*` del repaso auditivo. El workflow de
  GitHub Pages lo comprueba/instala; en local tiene que estar en el PATH (si falta, `npm run audio`
  avisa y omite los combinados).
- El preinstall de msedge-tts ("only-allow pnpm") se salta con npm ≥11 (install-scripts): es
  inofensivo, el paquete funciona igual.
- El chunk de Firebase pesa ~580KB (gzip ~173KB) y solo se descarga con `.env` activo.
- `dialog`/`confirm` nativos: no usar; hay confirmaciones inline ya hechas.

## Despliegue (GitHub Pages)

- Workflow `.github/workflows/deploy.yml`: push a main → `npm ci` → **escribe `.env` desde el
  secret `FIREBASE_ENV`** (Settings → Secrets → Actions; vacío = modo local) → **cachea
  `public/audio` por hash de contenido** (evita regenerar zh/es/rv si nada cambió y mantiene
  estables las revisiones) → **asegura ffmpeg** → `npm run audio` (zh + es + combinados rv; los MP3
  se regeneran en CI, nunca en Git) → `npm run build:pages` (base `/chinese-vault/` vía
  `VITE_BASE_PATH` y cross-env) → `actions/deploy-pages`.
- Configuración única del repo: **Settings → Pages → Source: GitHub Actions** + secret
  `FIREBASE_ENV` (contenido del `.env` pegado tal cual) + dominio de Pages en
  Firebase → Authentication → Authorized domains.
- HashRouter + base: no necesita rewrites ni 404.html.
- La app funciona en escritorio (≥lg: sidebar + contenido, NavBar inferior solo en móvil).

## Sobre Firebase y el plan Blaze

- Auth anónima: no es un riesgo de seguridad por sí misma — el uid anónimo es un secreto
  local del dispositivo y las reglas de Firestore solo dejan leer/escribir SU documento al uid
  propietario. El único "riesgo" real es de PÉRDIDA: si activas la caducidad de 30 días y no
  pasas a Google a tiempo, Firebase borra el usuario anónimo y la nube queda huérfana (el
  progreso local en localStorage sigue a salvo). El Perfil muestra la cuenta atrás.
- Blaze NO hace falta para nada de lo que usa la app (Auth + Firestore entran gratis también
  en Blaze). Hazlo solo si algún día queremos Storage (ficheros binarios de usuarios) o Cloud
  Functions, y SIEMPRE con budget alert configurado (console → Usage and billing).
