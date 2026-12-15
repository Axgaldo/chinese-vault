/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 21 · HSK 2 — OPINIONES DEL OVERSEER (módulo 9/15)

   El sector del pensamiento: 因为...所以... como paréntesis de la lógica,
   还是 para menús cerrados, el laboratorio de extremos (太...了, 真, 最,
   越来越) y la sugerencia suave de 吧.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m19: VaultModule = {
  id: 'm19',
  hsk: 2,
  code: 'S-21',
  title: 'Opiniones del Overseer',
  subtitle: 'Porque, pero, o...: conectores para pensar en chino',
  entries: [
    e('w-yin-wei', '因为', 'yīnwèi', 'porque', '🤔'),
    e('w-suo-yi', '所以', 'suǒyǐ', 'por eso', '∴'),
    e('w-dan-shi', '但是', 'dànshì', 'pero', '🔀'),
    e('w-hai-shi', '还是', 'háishì', 'o (¿cuál?)', '🤷'),
    e('w-tai4', '太', 'tài', 'demasiado', '‼️'),
    e('w-zhen1', '真', 'zhēn', 'de verdad, muy', '✨'),
    e('w-zui4', '最', 'zuì', 'el más', '👑'),
    e('w-te-bie', '特别', 'tèbié', 'especialmente', '🎯'),
    e('w-yi-qi', '一起', 'yìqǐ', 'juntos', '👥'),
    e('w-ba5', '吧', 'ba', 'partícula de sugerencia', '🗣️', 'se escribe sin tono'),
    e('w-ka-fei', '咖啡', 'kāfēi', 'café', '☕'),
    e('w-yue-lai-yue', '越来越', 'yuèláiyuè', 'cada vez más', '📈'),
  ],
  lessons: [
    lesson(
      'm19-l1',
      'Causa y consecuencia',
      'vocab',
      [
        ...drill('w-yin-wei'),
        ...drill('w-suo-yi'),
        ...drill('w-dan-shi'),
        noteStep('n-yinwei-suoyi'),
        build('因为今天很忙，所以我不喝茶。', 'yīnwèi jīntiān hěn máng, suǒyǐ wǒ bù hē chá.', 'Como hoy estoy muy ocupado, no tomo té.'),
        build('我想去公园，但是我很累。', 'wǒ xiǎng qù gōngyuán, dànshì wǒ hěn lèi.', 'Quiero ir al parque, pero estoy muy cansado.'),
      ],
      [
        grammar('n-yinwei-suoyi', '因为...所以...: la lógica entre paréntesis', [
          'El español dice la causa con UNA palabra colgada al final: "no tomo té PORQUE estoy ocupado". El chino abre y cierra la lógica con DOS: 因为 (yīnwèi) marca la causa, 所以 (suǒyǐ) marca la consecuencia. 因为今天很忙，所以我不喝茶. Son los paréntesis del razonamiento: la chispa entra, el fuego sale.',
          'El orden más claro para aprender el par completo es 因为 + causa, 所以 + consecuencia. Pero 所以 también puede abrir una conclusión o una respuesta cuando la causa ya se ha dicho: 今天很忙，所以我不喝茶. No intercambies las dos conjunciones dentro de una misma cláusula como si fueran sinónimos.',
          'En el habla casual puedes soltar cualquiera de las dos mitades: 因为今天很忙，我不喝茶 o 今天很忙，所以我不喝茶. Pero la forma completa es la estándar y la que firma el Overseer en sus informes: en chino formal, los paréntesis se cierran.',
          'El contraataque es 但是 (dànshì, "pero"): entra cuando la realidad no obedece al plan — 我想喝茶，但是没有茶 ("quería té, pero no hay"). 因为...所以 conecta causa y efecto; 但是 conecta deseo y obstáculo. Tres conectores, tres engranajes distintos.',
          'Tip del Overseer: construye primero el par completo 因为...所以... y luego decide qué mitad soltar. Los razonamientos completos se auditan mejor que los recortados.',
        ], [
          ['因为今天很忙，所以我不喝茶。', 'yīnwèi jīntiān hěn máng, suǒyǐ wǒ bù hē chá.', 'Como hoy estoy muy ocupado, no tomo té.'],
          ['我想去公园，但是我很累。', 'wǒ xiǎng qù gōngyuán, dànshì wǒ hěn lèi.', 'Quiero ir al parque, pero estoy muy cansado.'],
          ['因为他忙，所以我帮助他。', 'yīnwèi tā máng, suǒyǐ wǒ bāngzhù tā.', 'Como está ocupado, lo ayudo.'],
        ]),
      ],
    ),
    lesson(
      'm19-l2',
      '¿Te parece?',
      'vocab',
      [
        ...drill('w-hai-shi'),
        ...drill('w-tai4'),
        ...drill('w-ka-fei'),
        noteStep('n-haishi'),
        build('咖啡还是茶？', 'kāfēi háishì chá?', '¿Café o té?'),
        build('今天太热了！', 'jīntiān tài rè le!', '¡Hoy hace demasiado calor!'),
      ],
      [
        grammar('n-haishi', '还是: elección y continuidad', [
          'En preguntas de elección, 还是 (háishì) une opciones: 咖啡还是茶？ = "¿café o té?". La respuesta elige una: 茶，谢谢.',
          '还是 también significa "todavía / seguir" en una afirmación: 我还是喜欢茶 = "todavía me gusta el té". Para unir alternativas en una afirmación suele usarse 或者: 我喝茶或者咖啡. El contexto y la estructura determinan la lectura.',
          'El menú puede crecer con verbos completos: 你去还是我去？ = "¿vas tú o voy yo?". Es la frase del que delega la misión, y en el refugio funciona igual que en la superficie.',
          'Tip del Overseer: reconoce la estructura: como conector de elección, 还是 suele aparecer en preguntas; como adverbio, puede significar "todavía".',
        ], [
          ['咖啡还是茶？', 'kāfēi háishì chá?', '¿Café o té?'],
          ['你想喝茶还是咖啡？', 'nǐ xiǎng hē chá háishì kāfēi?', '¿Quieres tomar té o café?'],
          ['你去还是我去？', 'nǐ qù háishì wǒ qù?', '¿Vas tú o voy yo?'],
          ['我还是喜欢茶。', 'wǒ háishì xǐhuan chá.', 'Todavía me gusta el té.'],
        ]),
      ],
    ),
    lesson(
      'm19-l2b',
      'Intensidad y superlativos',
      'grammar',
      [
        ...drill('w-zhen1'),
        ...drill('w-zui4'),
        ...drill('w-te-bie'),
        noteStep('n-tai-le'),
        build('我真喜欢咖啡。', 'wǒ zhēn xǐhuan kāfēi.', 'Me gusta mucho el café.'),
        build('我最喜欢咖啡。', 'wǒ zuì xǐhuan kāfēi.', 'El café es lo que más me gusta.'),
        build('这个特别好。', 'zhè ge tèbié hǎo.', 'Esto está especialmente bien.'),
      ],
      [
        grammar('n-tai-le', '真, 最 y 特别: intensidad y grado', [
          '真 (zhēn) intensifica una valoración positiva o negativa: 真漂亮 = "muy bonito/de verdad bonito"; 他真不高兴 = "está realmente descontento". 特别 (tèbié) puede significar "especialmente" o "muy", y también "especial/particular", según la frase.',
          '最 (zuì) expresa el grado máximo dentro de un conjunto: 我最喜欢咖啡 = "el café es lo que más me gusta". Puede haber empate o varios elementos en el grado máximo.',
        ], [
          ['我真喜欢咖啡。', 'wǒ zhēn xǐhuan kāfēi.', 'Me gusta mucho el café.'],
          ['我最喜欢咖啡。', 'wǒ zuì xǐhuan kāfēi.', 'El café es lo que más me gusta.'],
          ['这个特别好。', 'zhè ge tèbié hǎo.', 'Esto está especialmente bien.'],
        ]),
      ],
    ),
    lesson(
      'm19-l3',
      'Matices del ánimo',
      'vocab',
      [
        ...drill('w-yi-qi'),
        ...drill('w-ba5'),
        ...drill('w-yue-lai-yue'),
        noteStep('n-yuelaiyue'),
        build('太好了！我们一起去吧！', 'tài hǎo le! wǒmen yìqǐ qù ba!', '¡Genial! ¡Vamos juntos!'),
        build('中文越来越有意思。', 'zhōngwén yuèláiyuè yǒu yìsi.', 'El chino es cada vez más interesante.'),
      ],
      [
        grammar('n-yuelaiyue', '越来越: un cambio que sigue creciendo', [
          '越来越 (yuèláiyuè) expresa que algo se vuelve cada vez más… con el paso del tiempo: 中文越来越有意思 = "el chino es cada vez más interesante".',
          'Se coloca antes de la cualidad o del verbo que cambia: 天气越来越冷 = "cada vez hace más frío". No compara necesariamente dos cosas; describe una evolución gradual.',
          'Tip del Overseer: para comparar dos elementos usa 比; para describir un cambio progresivo en el tiempo, 越来越.',
        ], [
          ['中文越来越有意思。', 'zhōngwén yuèláiyuè yǒu yìsi.', 'El chino es cada vez más interesante.'],
          ['我越来越喜欢中文。', 'wǒ yuèláiyuè xǐhuan zhōngwén.', 'Cada vez me gusta más el chino.'],
        ]),
      ],
    ),
    lesson(
      'm19-l4',
      'Auditoría del Sector 21',
      'review',
      [
        match('w-yin-wei', 'w-suo-yi', 'w-dan-shi', 'w-hai-shi'),
        match('w-tai4', 'w-zhen1', 'w-zui4', 'w-te-bie'),
        { type: 'listen', entry: 'w-yi-qi' },
        { type: 'listen', entry: 'w-te-bie' },
        dictate('w-yin-wei'),
        dictate('w-yue-lai-yue'),
        typeP('w-hai-shi'),
        build('因为今天很忙，所以我不喝茶。', 'yīnwèi jīntiān hěn máng, suǒyǐ wǒ bù hē chá.', 'Como hoy estoy muy ocupado, no tomo té.'),
        build('太好了！我们一起去吧！', 'tài hǎo le! wǒmen yìqǐ qù ba!', '¡Genial! ¡Vamos juntos!'),
        ...practice('w-ba5'),
        ...practice('w-ka-fei'),
      ],
    ),
  ],
}
