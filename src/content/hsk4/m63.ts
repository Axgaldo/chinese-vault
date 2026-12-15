/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 70 · HSK 4 — CINE Y TELEVISIÓN (módulo 32 · oleada 2)

   Undécimo tramo de la oleada 2: pantalla grande, series y rodajes.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m63: VaultModule = {
  id: 'm63',
  hsk: 4,
  code: 'S-70',
  title: 'Cine y televisión',
  subtitle: 'pantalla grande, series y rodajes · undécimo tramo de la oleada 2',
  entries: [
    e('w-shang-ying', '上映', 'shàngyìng', 'estrenarse, proyectarse (una película)', '🍿'),
    e('w-piao-fang', '票房', 'piàofáng', 'taquilla, recaudación', '🎟️'),
    e('w-ju-qing', '剧情', 'jùqíng', 'trama, argumento', '📖'),
    e('w-jue-se', '角色', 'juésè', 'personaje, papel', '🎭'),
    e('w-zhu-jue', '主角', 'zhǔjué', 'protagonista', '🌟'),
    e('w-zi-mu', '字幕', 'zìmù', 'subtítulos', '💬'),
    e('w-pai-she', '拍摄', 'pāishè', 'rodar, filmar', '🎥'),
    e('w-jing-tou', '镜头', 'jìngtóu', 'plano (de cámara), lente', '📷'),
    e('w-dian-shi-ju', '电视剧', 'diànshìjù', 'serie de televisión', '📺'),
    e('w-dong-hua', '动画', 'dònghuà', 'animación, dibujos animados', '🎨'),
  ],
  lessons: [
    lesson(
      'm63-l1',
      'La película',
      'vocab',
      [
        ...drill('w-shang-ying'),
        ...drill('w-piao-fang'),
        ...drill('w-ju-qing'),
        ...drill('w-jue-se'),
        ...drill('w-zhu-jue'),
        noteStep('n-hsk4-cinema'),
        build('电影明天上映。', 'diànyǐng míngtiān shàngyìng.', 'La película se estrena mañana.'),
        build('票房很高。', 'piàofáng hěn gāo.', 'La taquilla es muy alta.'),
        build('剧情很精彩。', 'jùqíng hěn jīngcǎi.', 'La trama es muy buena.'),
        build('男主角演得很好。', 'nánzhǔjué yǎn de hěn hǎo.', 'El protagonista actúa muy bien.'),
      ],
      [
        grammar('n-hsk4-cinema', '上映, 票房, 剧情, 角色 y 主角: la función', [
          '上映 (shàngyìng) es estrenarse o proyectarse una película: 电影明天上映 = "la película se estrena mañana". 上 "subir" + 映 "proyectar". Se usa con 电影, 电视剧 y no con personas. La fecha de 上映 es el día que todo el mundo cita.',
          '票房 (piàofáng) es la taquilla y la recaudación: 票房很高 = "la taquilla es muy alta". 票 "entrada" + 房 "casa". Se mide en dinero; el 票房 no siempre coincide con la calidad. Una película puede tener 票房 alto y 剧情 flojo.',
          '剧情 (jùqíng) es la trama o el argumento: 剧情很精彩 = "la trama es muy buena". 剧 "drama" + 情 "situación/sentimiento". Es lo que pasa y por qué importa. El 故事 es el relato; el 剧情, cómo se ordena en pantalla.',
          '角色 (juésè) es el personaje o el papel: 这个角色很难演 = "este papel es difícil de interpretar". 角 "papel" + 色 "color/tipo". El 演员 interpreta un 角色; el 角色 vive en el guion. Se dice 演这个角色, no ✗做这个角色.',
          '主角 (zhǔjué) es el protagonista: 男主角演得很好 = "el protagonista actúa muy bien". 主 "principal" + 角 "papel". 男主角 y 女主角 especifican el género; el antagonista es el 反派, y los demás son 配角. El 主角 carga con la historia.',
          'Tip del Overseer: la cartelera se lee en cuatro datos — fecha de 上映, 票房, 剧情 y quién hace el 角色 principal. Si el 主角 no convence, el resto del reparto no salva la función, morador.',
        ], [
          ['电影明天上映。', 'diànyǐng míngtiān shàngyìng.', 'La película se estrena mañana.'],
          ['票房很高。', 'piàofáng hěn gāo.', 'La taquilla es muy alta.'],
          ['剧情很精彩。', 'jùqíng hěn jīngcǎi.', 'La trama es muy buena.'],
        ]),
      ],
    ),
    lesson(
      'm63-l2',
      'La pantalla pequeña',
      'vocab',
      [
        ...drill('w-zi-mu'),
        ...drill('w-pai-she'),
        ...drill('w-jing-tou'),
        ...drill('w-dian-shi-ju'),
        ...drill('w-dong-hua'),
        noteStep('n-hsk4-tv'),
        build('有中文字幕吗？', 'yǒu zhōngwén zìmù ma?', '¿Hay subtítulos en chino?'),
        build('他们在拍摄新电影。', 'tāmen zài pāishè xīn diànyǐng.', 'Están rodando una película nueva.'),
        build('这个镜头太感人了。', 'zhège jìngtóu tài gǎnrén le.', 'Este plano es muy emotivo.'),
        build('我喜欢看动画片。', 'wǒ xǐhuan kàn dònghuàpiàn.', 'Me gustan las películas de animación.'),
      ],
      [
        grammar('n-hsk4-tv', '字幕, 拍摄, 镜头, 电视剧 y 动画: el rodaje', [
          '字幕 (zìmù) son los subtítulos: 有中文字幕吗？ = "¿hay subtítulos en chino?". 字 "carácter" + 幕 "pantalla/telón" (la misma 幕 de 屏幕, S-61). Se leen; se activan o se quitan. Ver una 电视剧 china con 字幕 es un atajo legítimo de principiante.',
          '拍摄 (pāishè) es rodar o filmar: 他们在拍摄新电影 = "están rodando una película nueva". 拍 "golpear/grabar" + 摄 "capturar" (la misma 摄 de 摄影, S-52). La 拍摄 puede durar meses; el montaje decide qué queda.',
          '镜头 (jìngtóu) es el plano de cámara y también la lente: 这个镜头太感人了 = "este plano es muy emotivo". 镜 "espejo/lente" + 头 "cabeza". Un 镜头 se rueda y se repite; una película buena tiene pocos 镜头 de más. Se cuenta con 个.',
          '电视剧 (diànshìjù) es la serie de televisión: 这部电视剧很热门 = "esta serie es muy popular". 电视 "televisión" + 剧 "drama". Se cuenta con 部. Frente a la película, la 电视剧 es más larga y se ve por capítulos (集).',
          '动画 (dònghuà) es la animación: 我喜欢看动画片 = "me gustan las películas de animación". 动 "mover" + 画 "dibujo". 动画 es el arte o la técnica; 动画片 es la obra. Cubre dibujos animados y animación digital. El 漫画 es el cómic en papel.',
          'Tip del Overseer: para aprender chino, la 电视剧 con 字幕 es un laboratorio inmejorable: acento real, 剧情 larga y repetición. Mira el 镜头 y escucha antes de leer, morador.',
        ], [
          ['有中文字幕吗？', 'yǒu zhōngwén zìmù ma?', '¿Hay subtítulos en chino?'],
          ['他们在拍摄新电影。', 'tāmen zài pāishè xīn diànyǐng.', 'Están rodando una película nueva.'],
          ['我喜欢看动画片。', 'wǒ xǐhuan kàn dònghuàpiàn.', 'Me gustan las películas de animación.'],
        ]),
      ],
    ),
    lesson(
      'm63-l3',
      'Auditoría del Sector 70',
      'review',
      [
        match('w-shang-ying', 'w-piao-fang', 'w-ju-qing', 'w-jue-se'),
        match('w-zi-mu', 'w-pai-she', 'w-jing-tou', 'w-dian-shi-ju'),
        { type: 'listen', entry: 'w-zhu-jue' },
        { type: 'listen', entry: 'w-dong-hua' },
        dictate('w-shang-ying'),
        typeP('w-ju-qing'),
        typeP('w-jue-se'),
        build('票房很高。', 'piàofáng hěn gāo.', 'La taquilla es muy alta.'),
        build('有中文字幕吗？', 'yǒu zhōngwén zìmù ma?', '¿Hay subtítulos en chino?'),
        ...practice('w-jing-tou'),
        ...practice('w-dong-hua'),
        noteStep('n-hsk4-cinema-fin'),
      ],
      [
        grammar('n-hsk4-cinema-fin', 'CIERRE DEL SECTOR 70 · FIN DE PROYECCIÓN', [
          'Auditoría superada, morador. La cartelera queda completa: 上映, 票房, 剧情, 角色 y 主角; y el rodaje: 字幕, 拍摄, 镜头, 电视剧 y 动画.',
          'Ya puedes elegir una película y comentarla: cuándo 上映, quién es el 主角, si la 剧情 convence, si hay 字幕 y si el 镜头 está a la altura del 票房.',
          'Dos precisiones: 上映 se dice de películas, no de personas; y el 动画 es la técnica, 动画片 la obra. Un 角色 se interpreta (演); no se hace (✗做).',
          'Consejo del Overseer: el cine es un idioma dentro del idioma: enseña acentos, silencios y mentiras piadosas. El próximo tramo habla de hacer proyectos: empresa y emprendimiento. ACCESO CONCEDIDO · SECTOR 70 REGISTRADO.',
        ], [
          ['电影明天上映。', 'diànyǐng míngtiān shàngyìng.', 'La película se estrena mañana.'],
          ['剧情很精彩。', 'jùqíng hěn jīngcǎi.', 'La trama es muy buena.'],
          ['他们在拍摄新电影。', 'tāmen zài pāishè xīn diànyǐng.', 'Están rodando una película nueva.'],
        ]),
      ],
    ),
  ],
}
