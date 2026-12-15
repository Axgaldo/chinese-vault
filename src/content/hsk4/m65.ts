/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 72 · HSK 4 — BIENESTAR Y SALUD MENTAL (módulo 34 · oleada 2)

   Decimotercer tramo de la oleada 2: calma, sueño y equilibrio interior.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m65: VaultModule = {
  id: 'm65',
  hsk: 4,
  code: 'S-72',
  title: 'Bienestar y salud mental',
  subtitle: 'calma, sueño y equilibrio interior · decimotercer tramo de la oleada 2',
  entries: [
    e('w-xin-qing', '心情', 'xīnqíng', 'estado de ánimo, humor', '🙂'),
    e('w-qing-xu', '情绪', 'qíngxù', 'emoción, estado emocional', '🎭'),
    e('w-jiao-lv', '焦虑', 'jiāolǜ', 'ansiedad, estar ansioso', '😟'),
    e('w-fang-song', '放松', 'fàngsōng', 'relajarse, relajar', '🛋️'),
    e('w-hu-xi', '呼吸', 'hūxī', 'respirar, respiración', '🌬️'),
    e('w-shui-mian', '睡眠', 'shuìmián', 'sueño (acto de dormir)', '😴'),
    e('w-shi-mian', '失眠', 'shīmián', 'insomnio, no poder dormir', '🌙'),
    e('w-ming-xiang', '冥想', 'míngxiǎng', 'meditación; meditar', '🧘'),
    e('w-xin-li', '心理', 'xīnlǐ', 'psicológico, psicología', '🧠'),
    e('w-xing-fu', '幸福', 'xìngfú', 'felicidad; feliz', '💛'),
  ],
  lessons: [
    lesson(
      'm65-l1',
      'Lo que se siente',
      'vocab',
      [
        ...drill('w-xin-qing'),
        ...drill('w-qing-xu'),
        ...drill('w-jiao-lv'),
        ...drill('w-fang-song'),
        ...drill('w-hu-xi'),
        noteStep('n-hsk4-mind'),
        build('我今天心情很好。', 'wǒ jīntiān xīnqíng hěn hǎo.', 'Hoy tengo buen estado de ánimo.'),
        build('他的情绪不稳定。', 'tā de qíngxù bù wěndìng.', 'Su estado emocional es inestable.'),
        build('别焦虑，慢慢来。', 'bié jiāolǜ, mànmàn lái.', 'No te pongas ansioso; poco a poco.'),
        build('深呼吸，放松一下。', 'shēnhūxī, fàngsōng yíxià.', 'Respira hondo y relájate un poco.'),
      ],
      [
        grammar('n-hsk4-mind', '心情, 情绪, 焦虑, 放松 y 呼吸: el termómetro interior', [
          '心情 (xīnqíng) es el estado de ánimo: 我今天心情很好 = "hoy tengo buen estado de ánimo". 心 "corazón/mente" + 情 "sentimiento". Se dice 心情好 / 不好, y cambia con el día. Es más ligero que 情绪: el 心情 es el tiempo atmosférico; la 情绪, el clima.',
          '情绪 (qíngxù) es la emoción o el estado emocional: 他的情绪不稳定 = "su estado emocional es inestable". 情 "sentimiento" + 绪 "hebra". Cubre emociones fuertes: alegría, rabia, tristeza. 控制情绪 es regular las propias; 情绪化 es ser muy emocional.',
          '焦虑 (jiāolǜ) es la ansiedad y estar ansioso: 别焦虑，慢慢来 = "no te pongas ansioso; poco a poco". 焦 "quemado" + 虑 "preocupación". Es un estado persistente de inquietud; 紧张 (S-44) es una tensión puntual. La 焦虑 se trabaja con 放松 y, si hace falta, con ayuda 心理.',
          '放松 (fàngsōng) es relajarse o relajar: 放松一下 = "relájate un poco". 放 "soltar" + 松 "flojo". Se usa para cuerpo y mente: 放松肩膀, 放松心情. Su opuesto es 紧张. Se puede 放松 con 呼吸, música o simplemente parando.',
          '呼吸 (hūxī) es respirar y la respiración: 深呼吸 = "respiraciones profundas". 呼 "exhalar" + 吸 "inhalar". Se usa como verbo (呼吸新鲜空气) y como sustantivo (呼吸很重要). Es la herramienta de calma más barata: siempre está contigo.',
          'Tip del Overseer: cuando la 焦虑 sube, el protocolo es simple — 深呼吸, 放松 los hombros y nombrar lo que sientes. El 心情 cambia; la 情绪 se cuida. No estás solo en la superficie, morador.',
        ], [
          ['我今天心情很好。', 'wǒ jīntiān xīnqíng hěn hǎo.', 'Hoy tengo buen estado de ánimo.'],
          ['别焦虑，慢慢来。', 'bié jiāolǜ, mànmàn lái.', 'No te pongas ansioso; poco a poco.'],
          ['深呼吸，放松一下。', 'shēnhūxī, fàngsōng yíxià.', 'Respira hondo y relájate un poco.'],
        ]),
      ],
    ),
    lesson(
      'm65-l2',
      'Dormir y cuidarse',
      'vocab',
      [
        ...drill('w-shui-mian'),
        ...drill('w-shi-mian'),
        ...drill('w-ming-xiang'),
        ...drill('w-xin-li'),
        ...drill('w-xing-fu'),
        noteStep('n-hsk4-wellbeing'),
        build('睡眠很重要。', 'shuìmián hěn zhòngyào.', 'El sueño es muy importante.'),
        build('我最近经常失眠。', 'wǒ zuìjìn jīngcháng shīmián.', 'Últimamente tengo insomnio a menudo.'),
        build('冥想可以帮助放松。', 'míngxiǎng kěyǐ bāngzhù fàngsōng.', 'La meditación puede ayudar a relajarse.'),
        build('心理健康很重要。', 'xīnlǐ jiànkāng hěn zhòngyào.', 'La salud mental es muy importante.'),
      ],
      [
        grammar('n-hsk4-wellbeing', '睡眠, 失眠, 冥想, 心理 y 幸福: el cuidado diario', [
          '睡眠 (shuìmián) es el sueño como proceso: 睡眠很重要 = "el sueño es muy importante". 睡 "dormir" + 眠 "dormir". Es formal y se usa en 睡眠质量 (calidad del sueño) y 充足睡眠. Dormir es la acción (睡觉); el 睡眠 es el fenómeno.',
          '失眠 (shīmián) es el insomnio: 我最近经常失眠 = "últimamente tengo insomnio a menudo". 失 "perder" + 眠 "sueño". No es quedarse una noche en vela; es la dificultad repetida para dormir. Se cuenta con 天: 失眠了三天.',
          '冥想 (míngxiǎng) es la meditación y meditar: 冥想可以帮助放松 = "la meditación puede ayudar a relajarse". 冥 "profundo" + 想 "pensar". No es pensar en nada: es observar sin engancharse. Se practica con la 呼吸, diez minutos al día.',
          '心理 (xīnlǐ) es lo psicológico y la psicología: 心理健康很重要 = "la salud mental es muy importante". 心 "mente" + 理 "lógica/estudio". Se combina con 健康, 医生, 咨询 y 压力. El 心理医生 es el psicólogo o psiquiatra. Pedir ayuda no es debilidad.',
          '幸福 (xìngfú) es la felicidad y "feliz": 他们很幸福 = "son muy felices". 幸 "dicha" + 福 "bendición". Describe un bienestar estable, más que una alegría pasajera. 快乐 es la alegría del momento; 幸福, la vida en equilibrio.',
          'Tip del Overseer: el bienestar no es un estado permanente, es una rutina — 睡眠 suficiente, 放松 y 呼吸, 冥想 si ayuda, y pedir ayuda 心理 cuando el peso es demasiado. Cuidarte es parte del entrenamiento, morador.',
        ], [
          ['睡眠很重要。', 'shuìmián hěn zhòngyào.', 'El sueño es muy importante.'],
          ['我最近经常失眠。', 'wǒ zuìjìn jīngcháng shīmián.', 'Últimamente tengo insomnio a menudo.'],
          ['冥想可以帮助放松。', 'míngxiǎng kěyǐ bāngzhù fàngsōng.', 'La meditación puede ayudar a relajarse.'],
        ]),
      ],
    ),
    lesson(
      'm65-l3',
      'Auditoría del Sector 72',
      'review',
      [
        match('w-xin-qing', 'w-qing-xu', 'w-jiao-lv', 'w-fang-song'),
        match('w-shui-mian', 'w-shi-mian', 'w-ming-xiang', 'w-xin-li'),
        { type: 'listen', entry: 'w-hu-xi' },
        { type: 'listen', entry: 'w-xing-fu' },
        dictate('w-xin-qing'),
        dictate('w-shi-mian'),
        typeP('w-jiao-lv'),
        typeP('w-fang-song'),
        build('我今天心情很好。', 'wǒ jīntiān xīnqíng hěn hǎo.', 'Hoy tengo buen estado de ánimo.'),
        build('睡眠很重要。', 'shuìmián hěn zhòngyào.', 'El sueño es muy importante.'),
        ...practice('w-ming-xiang'),
        ...practice('w-xing-fu'),
        noteStep('n-hsk4-wellbeing-fin'),
      ],
      [
        grammar('n-hsk4-wellbeing-fin', 'CIERRE DEL SECTOR 72 · PROTOCOLO DE CALMA', [
          'Auditoría superada, morador. El termómetro interior queda calibrado: 心情, 情绪, 焦虑, 放松 y 呼吸; y el cuidado diario: 睡眠, 失眠, 冥想, 心理 y 幸福.',
          'Ya puedes hablar de cómo te sientes sin decir solo "bien" o "mal": distinguir 心情 de 情绪, nombrar la 焦虑, pedir 放松 y describir un 失眠. Vocabulario para pedir ayuda y para ofrecerla.',
          'Tres precisiones: 心情 es el ánimo del día; 情绪, la emoción más profunda. 睡眠 es el fenómeno y 睡觉 la acción. Y 幸福 es el bienestar estable; 快乐, la alegría puntual.',
          'Consejo del Overseer: en el refugio también se cuida la cabeza. El próximo tramo cierra esta oleada con una auditoría general del nivel 4. ACCESO CONCEDIDO · SECTOR 72 REGISTRADO.',
        ], [
          ['别焦虑，慢慢来。', 'bié jiāolǜ, mànmàn lái.', 'No te pongas ansioso; poco a poco.'],
          ['深呼吸，放松一下。', 'shēnhūxī, fàngsōng yíxià.', 'Respira hondo y relájate un poco.'],
          ['心理健康很重要。', 'xīnlǐ jiànkāng hěn zhòngyào.', 'La salud mental es muy importante.'],
        ]),
      ],
    ),
  ],
}
