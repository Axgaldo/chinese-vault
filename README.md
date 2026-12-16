# Chinese Vault ☢

[![CI](https://github.com/Axgaldo/chinese-vault/actions/workflows/ci.yml/badge.svg)](https://github.com/Axgaldo/chinese-vault/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/Axgaldo/chinese-vault/actions/workflows/deploy.yml/badge.svg)](https://github.com/Axgaldo/chinese-vault/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

**Aprende chino mandarín desde cero, en español, dentro de tu refugio.**

Chinese Vault es una web-app con estética de terminal post-apocalíptico (hola, Fallout 👋) para
aprender mandarín desde nivel absoluto 0: primero los **tonos y el pinyin**, y de propina los
caracteres chinos. Lecciones cortas con retos, XP, rangos y un **Archivo del Refugio** donde
van quedando apuntadas todas las palabras y la gramática que vas aprendiendo.

```
VAULT-OS v1.0 // TERMINAL DE ENTRENAMIENTO
INICIALIZANDO PROTOCOLO CHINO........ OK
CALIBRANDO TONOS (4/4).............. OK
ABRIENDO LA PUERTA DEL REFUGIO 101..
```

## Estado del curso — alineación hacia HSK 3.0

- **Sector 0:** fundamentos de tonos, fonética y pinyin.
- **Sectores 1–38:** curso existente organizado con la secuencia y listas léxicas del HSK 2.0.
  Es una base y material puente aprovechable; **no equivale a completar los niveles actuales del
  HSK 3.0 ni constituye preparación integral de examen**.
- **Sectores 39–158:** pilotaje provisional (120 módulos, 1180 entradas, diálogos y auditorías).
  El inventario oficial CTI HSK 3.0 (2025-11) está verificado en `scripts/hsk3-data/`:
  **las 1000 palabras oficiales del nivel 4 están ya definidas en el curso** (969 como entradas
  del piloto y 31 en módulos legacy anteriores); además, 214 entradas del piloto están fuera de la
  lista oficial y se quedan etiquetadas como **ampliación** (no se borra contenido). Los seis
  lotes acelerados S-75..S-158 añaden 840 palabras oficiales con ejercicios, auditorías, apuntes,
  builds y diálogos propios; quedan pendientes el mapeo fino de gramática, tareas, temas y
  caracteres y la revisión de mandarín.
- **Criterio para contenido nuevo:** acercarnos al syllabus vigente del CTI HSK 3.0 (edición 2025,
  implantada en 2026), ampliando progresivamente tareas, input conectado, caracteres y producción.
  Ver [política de alineación HSK](docs/hsk-alignment.md) y `npm run hsk3:coverage`.
- **Gramática ya trabajada:** **了**, posiciones, comida, gente, comparaciones con **比**, dar/tomar
  con **V+到**, tecnología, direcciones con deixis **V+来/V+去**, conectores **因为...所以** y
  experiencia con **V+过**; los sectores de refuerzo amplían familia, tiempo, salud y viajes.
- **Sectores 28–38 (tramo legado HSK 2.0):** complementos de resultado, **把**, cuerpo,
  conectores, clasificadores y temas abstractos; material de transición, no cobertura completa
  de un nivel HSK 3.0.
- **📻 Radio del Refugio:** escucha pura con las frases que ya has aprendido — boletines por
  sector, transcripción de emisiones (dictado de frase completa), el programa de tonos y
  **🎭 diálogos** con retos por línea.
- **🎧 Repaso auditivo:** modo pasivo de la Radio: palabras y frases de tus últimas lecciones en
  chino y español, con aleatorio ponderado por recencia. Puedes bloquear el móvil y seguir
  escuchando; controles en la pantalla de bloqueo.
- **12 tipos de reto:** tarjetas de vocabulario, traducción, dictado por oído, entrenador de tonos,
  escribir pinyin, **dictado de oído puro** (quiz de escucha sin texto), construir frases,
  emparejar, apuntes de gramática, **desafío oral con micro** (reconocimiento de voz), **escritura
  de hanzi a mano** (canvas con puntuación por superposición) y auditorías de repaso.
- **Omitir ejercicios:** botón pequeño con confirmación en cualquier lección; los retos de
  micrófono y caligrafía son opcionales de facto. No da XP ni baja la precisión (solo cuentan los
  pasos intentados).
- **Lecciones menos repetitivas:** las palabras nuevas de un bloque se presentan juntas y sus
  ejercicios se mezclan (mismos pasos, distinto orden). Sin cambios de XP, SRS ni contenido.
- **Repetición espaciada (SRS):** cada palabra vista entra en tu cola de repaso con intervalos
  crecientes (SM-2 simplificado).
- **3 modos de escritura (estilo HelloChinese):** botón 拼 → 拼+漢 → 漢 en plena lección —
  pinyin puro (con toque-revelado del hanzi), hanzi con pinyin apilado, o hanzi. El pinyin va
  coloreado por tono (1 rojo, 2 ámbar, 3 turquesa, 4 violeta).
- **Apariencia configurable:** tema de color (8 en la Tienda: incluidos Cuaderno de papel
  rayado, Atompunk frío y Cálido), **VFX** (CRT, Glitch, Neón) y letra del texto
  (mono/pixel/sans/manuscrita/redonda) + alto contraste (todo blanco) en el Perfil.
- **Chapas ⛓ y logros:** la moneda del refugio — bono diario +5, chapas por lecciones y repasos;
  10 logros con sus toasts ("Puerta 101", "El Rey de las Chapas"…).
- **👁 Modo Supervisor (libre):** en Ajustes del Perfil, desbloquea todas las lecciones para
  explorar el contenido sin orden.
- **PWA offline:** `npm run build` genera un service worker que precachea el shell de la app
  (JS/CSS/HTML/fuentes). Los MP3 se guardan al reproducirlos: sin conexión funcionan los audios ya
  escuchados y el resto usa la síntesis de voz del navegador. Instálala en el móvil/escritorio.
- **Progreso 100% local** (localStorage) y **sincronización opcional con Firebase** gratuito para
  tener cuenta y multi-dispositivo.
- **Misiones de la Caravana 🐂:** cada día, 3 encargos nuevos (dictados, repasos, lecciones,
  tonos, XP…) con recompensa en chapas, directamente en el mapa.
- **Tienda del Refugio ⛓:** gasta tus chapas en **temas de terminal** (Ámbar, Turquesa,
  Rojo Alerta, Pip-Boy 2000, Cuaderno de papel, Atompunk, Cálido), **letras** extra
  (manuscrita y redonda) y **VFX** (Glitch y Neón, además del CRT de serie).
- **Estadísticas del morador:** registro con XP, racha (con récord), precisión media y por
  sector, calor de actividad de 14 días y contadores varios.
- **Tests automatizados** (Vitest) de pinyin, SRS, retos, integridad del curso y menciones del
  vocabulario de las listas heredadas HSK 2.0. Esa prueba de corpus no acredita que cada palabra
  esté enseñada ni mide la cobertura del HSK 3.0; corre en CI en cada push.
- Cero backend, cero binarios en el repo, licencia **MIT**.

## Arranque rápido

```bash
npm install
npm run audio     # MP3 zh + es + combinados rv (requiere ffmpeg para los rv)
npm run dev       # http://localhost:5173
```

> El `npm run audio` es opcional (la app cae a la síntesis del navegador si falta el chino), pero
> se oye mucho mejor. Genera zh, es y los combinados del repaso auditivo; solo lo que falte.
> Instala **ffmpeg** para los combinados (en CI ya está).

| Comando           | Qué hace                                        |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo                          |
| `npm run build`   | Producción (`tsc -b` + Vite)                    |
| `npm run preview` | Sirve el build de producción                    |
| `npm run lint`    | ESLint                                          |
| `npm run audio`   | Genera MP3 zh+es+rv que falten (`audio:force` = todo) |
| `npm run audio:es`| Solo MP3 españoles; rv-* si ya hay zh                 |
| `npm run lesson:audit` | Informe de lecciones; `-- --strict` falla   |

> **PWA offline:** el service worker se genera al hacer `npm run build` (en `dev` no hace falta).
> Precaches el shell y cachea los MP3 (zh/es/combinados) a medida que se reproducen: los ya
> escuchados funcionan sin conexión; si falta un MP3 chino, la app usa el TTS del navegador. Sirve
> `dist/` con cualquier hosting estático y la app instalará como app con su icono.

## Despliegue a GitHub Pages (automático)

El repo incluye el workflow `.github/workflows/deploy.yml`: en cada push a `main` compila la app
(con `base = /chinese-vault/`), **regenera los MP3** del curso (no viven en Git) y publica `dist/`
en GitHub Pages.

Puesta en marcha (una sola vez):

1. Repo → **Settings → Pages → Source: "GitHub Actions"**.
2. Para que el **login con Google funcione en la web publicada**, el workflow necesita tu
   configuración de Firebase (el `.env` no se commitea al repo):
   - Repo → **Settings → Secrets and variables → Actions → "New repository secret"**
   - Nombre: **`FIREBASE_ENV`**
   - Valor: **pega el contenido completo de tu `.env` local** (las 6 líneas `VITE_FB_...`)
   - Haz push (o repo → Actions → *Deploy to GitHub Pages* → *Run workflow*).
3. Añade tu dominio de Pages (`axgaldo.github.io`) en
   **Firebase → Authentication → Settings → Authorized domains** (imprescindible: sin esto,
   Google bloquea el login desde ese dominio).
4. Sin el secret, la app se publica igualmente en **modo local** (el deploy nunca se rompe).

> Nota de seguridad: la configuración web de Firebase está diseñada para ser pública (va
> embebida en el JS que recibe cualquier visitante). La protección real son las reglas de
> Firestore (solo tu uid lee/escribe tu documento), el login de Google y los dominios
> autorizados. Usamos secrets por higiene, para que bots de GitHub no escaneen la clave.

Para simular el build de Pages en local: `npm run build:pages && npm run preview` (con
`dist/` ya generado, ábrelo vía `npx serve dist` para respetar la subcarpeta).

## Cuenta en la nube (opcional y gratis)

Por defecto tu progreso vive en tu navegador. Para tenerlo en la nube y seguir en otro dispositivo,
la app usa **inicio de sesión con Google** (seguridad de Google, sin contraseñas que cuidar):

1. En tu proyecto de [console.firebase.google.com](https://console.firebase.google.com):
   **Authentication → Sign-in method** → activa **Google** (elige tu email de soporte)
   y también **Anónimo** (lo usa el modo local inicial).
2. **Project settings → Your apps → Web (</>)** y copia la configuración que te da.
3. Crea **Firestore Database** (production mode vale) y pega estas reglas para que nadie
   más que tú lea tu progreso:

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

4. Copia `.env.example` a `.env` y pega tus claves. Reinicia `npm run dev`.
5. En la app: **Perfil → 🔴 ENTRAR CON GOOGLE**. Tu morador anónimo se convierte en tu
   cuenta de Google conservando todo el progreso.

## Estructura del aprendizaje

```
S-00      Protocolo de Iniciación ── tonos, sonidos y pinyin
S-01..09  Fundamentos históricos   ── saludos, identidad, números, familia, lugares,
                                     comida, tiempo, rutina y cualidades
S-10..12  Refuerzo y cierre        ── ciudad, preguntas y repaso de fundamentos
S-13..21  Ruta histórica HSK 2.0   ── tiempo/了, casa, comida, gente, comparación,
                                     transporte, tecnología, direcciones y opiniones
S-22..26  Refuerzos HSK 2.0        ── familia, cifras, salud, viajes y modales
S-27      Cierre HSK 2.0           ── idioma y experiencia con 过 (sin certificación)
S-28..38  Tramo heredado HSK 2.0   ── resultados, cuerpo, ciudad, conectores y temas
                                     abstractos; material puente hacia HSK 3.0
S-39..58  Piloto HSK 4 (provisional) ── 20 sectores: trabajo, ciudad, estudios, salud,
                                     carácter, naturaleza, cocina, amor, dinero, viajes,
                                     familia, tecnología, arte, deporte, lengua, culturas,
                                     ley, política y medios
S-59      Auditoría del nivel 4        ── repaso mezclado sin vocabulario nuevo
S-60..72  Piloto HSK 4 · oleada 2      ── 13 sectores: emergencias, vida digital, dieta,
                                     trámites, banca, construcción, barrio, reciclaje,
                                     comunidad, agricultura, cine, empresa y bienestar
S-73      Auditoría de la oleada 2     ── repaso mezclado sin vocabulario nuevo
S-74      La casa y el alquiler        ── primer tramo desde el inventario oficial L4
S-75..89  Lote oficial 1 (150 palabras) ── 15 módulos de vocabulario oficial con ejercicios y
                                     auditorías; apuntes, frases y diálogos pendientes
S-90..104 Lote oficial 2 (150 palabras) ── otros 15 módulos con el mismo formato acelerado
S-105..119 Lote oficial 3 (150 palabras) ── tercer lote acelerado; diálogos pendientes
S-120..134 Lote oficial 4 (150 palabras) ── cuarto lote acelerado; diálogos pendientes
S-135..149 Lote oficial 5 (150 palabras) ── quinto lote acelerado; diálogos pendientes
S-150..158 Lote oficial 6 (90 palabras)  ── cierra las 1000 palabras oficiales del nivel 4
```

Cada sector termina con una **Auditoría** que consolida todo antes de abrir la siguiente puerta.
Los 120 módulos de S-39 a S-158 forman un pilotaje provisional; el inventario CTI verificado
cubre ya las 1000 palabras oficiales del nivel 4, pero la gramática, tareas, temas y caracteres
siguen pendientes de mapeo fino y no es un examen ni certificación oficial.
La estructura pedagógica está inspirada en el curso básico de
[hablochino.com](https://hablochino.com/aprende-chino-online/) y en la filosofía de retos de
apps como HelloChinese.

## Desarrollo y roadmap

- Cómo se añade contenido (palabras, lecciones, módulos nuevos): ver **AGENTS.md**.
- Estándar objetivo para contenido nuevo: **CTI HSK 3.0 (syllabus 2025, implantado en 2026)**;
  revisar [la política de alineación](docs/hsk-alignment.md). El contenido actual sigue la ruta
  léxica histórica HSK 2.0 y no equivale a completar niveles actuales ni a preparación integral.
- **Estado HSK 4:** inventario oficial CTI HSK 3.0 verificado (2026-12-16) en `scripts/hsk3-data/`
  y cobertura del piloto con `npm run hsk3:coverage`. Siguiente paso: mapear gramática, tareas, temas
  y caracteres, cubrir huecos reales del inventario y ampliar cobertura oficial. Las 214 entradas
  del piloto fuera de la lista oficial no se borran: quedan como **ampliación**. No usar
  `old-4.json` como lista del HSK 4 vigente. Detalle en
  [docs/hsk-alignment.md](docs/hsk-alignment.md).
- **Tarjetas de estudio (v3.63.0):** modalidad pasiva en Repaso (`components/CardSession.tsx` + `lib/cards.ts`), alcance global o por niveles/sectores/lecciones, frente aleatorio hanzi/pinyin/ambos, reverso con audio bajo demanda (nunca autoplay) y contexto; ponderación por recencia `0.75^rank` sin repetir. No toca SRS/XP/progreso. Tests en `lib/cards.test.ts`.

## Créditos

Proyecto personal de **[Axgaldo](https://github.com/Axgaldo)** — hecho para aprender (¡en todos los sentidos!).
Sonido: voz neuronal `zh-CN-XiaoxiaoNeural` vía el servicio gratuito Read Aloud de Microsoft Edge.
Licencia MIT — ver [LICENSE](./LICENSE).
