# Carpeta de audio generada

Los MP3 de esta carpeta **no se commitean a Git** (`.gitignore`).

Se generan automáticamente desde el contenido del curso (`src/content/`) con:

```bash
npm run audio        # zh + es + combinados rv que falten
npm run audio:es     # solo español (y combinados)
npm run audio:force  # regenera todo
```

Usa el servicio TTS gratuito de Microsoft Edge a través de `msedge-tts`:

- **Chino:** `zh-CN-XiaoxiaoNeural`
- **Español:** `es-ES-ElviraNeural`

Los **combinados** del repaso auditivo (`rv-*.mp3`, chino → pausa → español → cola) se crean
concatenando los MP3 zh/es con **ffmpeg**; sin ffmpeg se avisa y no se generan. En CI (GitHub
Actions) ffmpeg está disponible.

Esquema de nombres:

```
{id}.mp3 / s-{slug}.mp3              chino
es-{id}.mp3 / es-s-{slug}-{hash}.mp3 español (hash del texto limpio)
rv-{id}.mp3 / rv-s-{slug}-{hash}.mp3 combinado del repaso auditivo
```

Si un MP3 no existe, la app hace fallback automático a la Web Speech API del navegador.
