/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 33 · HSK 3 — LA MENTE OPINA (módulo 6/10)

   El chino que piensa: las tres creencias (相信/认为/以为 — confiar, opinar
   y equivocarse), los verbos de decisión (决定/解决/选择) y el corazón del
   refugio (las emociones: 生气, 担心, 害怕…). El apunte estrella separa las
   TRES creencias; el resto explica por qué las emociones chinas no
   necesitan "estar" para arder.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m26: VaultModule = {
  id: 'm26',
  hsk: 3,
  code: 'S-33',
  title: 'La mente opina',
  subtitle: 'Creer, decidir y preocuparse: el chino que piensa',
  entries: [
    e('w-ren-wei', '认为', 'rènwéi', 'considerar, opinar que', '💭'),
    e('w-yi-wei', '以为', 'yǐwéi', 'creer erróneamente que', '❌', 'pensaba que... pero no'),
    e('w-xiang-xin', '相信', 'xiāngxìn', 'creer (en alguien), confiar', '🤝'),
    e('w-liao-jie', '了解', 'liǎojiě', 'entender, conocer bien', '🔎'),
    e('w-tong-yi', '同意', 'tóngyì', 'estar de acuerdo', '👍'),
    e('w-yuan-yi', '愿意', 'yuànyì', 'estar dispuesto, querer', '🙋'),
    e('w-jue-ding', '决定', 'juédìng', 'decidir, decisión', '🎯'),
    e('w-jie-jue', '解决', 'jiějué', 'resolver (un problema)', '🛠️'),
    e('w-xuan-ze', '选择', 'xuǎnzé', 'elegir, elección', '🔀'),
    e('w-xu-yao', '需要', 'xūyào', 'necesitar', '❗'),
    e('w-yao-qiu', '要求', 'yāoqiú', 'exigir, pedir', '📋'),
    e('w-zhu-yi', '注意', 'zhùyì', 'prestar atención, cuidado', '👀'),
    e('w-biao-shi', '表示', 'biǎoshì', 'expresar, indicar', '🗨️'),
    e('w-jiang3', '讲', 'jiǎng', 'hablar de, contar', '🗣️', 'hermano mayor de 说'),
    e('w-gan3', '敢', 'gǎn', 'atreverse a', '😤'),
    e('w-guan-xin', '关心', 'guānxīn', 'preocuparse por (alguien)', '❤️'),
    e('w-zhao-gu', '照顾', 'zhàogù', 'cuidar de, atender', '🧑‍🍼'),
    e('w-dan-xin', '担心', 'dānxīn', 'preocuparse (por algo)', '😟'),
    e('w-hai-pa', '害怕', 'hàipà', 'tener miedo de', '😱'),
    e('w-sheng-qi', '生气', 'shēngqì', 'enfadarse, estar enfadado', '😠'),
    e('w-zhao-ji', '着急', 'zháojí', 'poner(se) nervioso, apurarse', '😰'),
    e('w-nan-guo', '难过', 'nánguò', 'estar triste, apenado', '😢'),
    e('w-bang-mang', '帮忙', 'bāngmáng', 'ayudar (un favor)', '🫱'),
    e('w-bie-ren', '别人', 'biérén', 'los demás, otra persona', '👥', 'ren neutra: biérén'),
    e('w-qi-ta', '其他', 'qítā', 'otros, demás', '🔀'),
    e('w-fang-xin', '放心', 'fàngxīn', 'quedar tranquilo, no preocuparse', '😌', '¡Fangxin! = ¡tranquilo!'),
  ],
  lessons: [
    lesson(
      'm26-l1',
      'Yo opino',
      'vocab',
      [
        ...drill('w-ren-wei'),
        ...drill('w-yi-wei'),
        ...drill('w-xiang-xin'),
        ...drill('w-liao-jie'),
        noteStep('n-san-ge-xiang'),
        build('我认为他很好。', 'wǒ rènwéi tā hěn hǎo.', 'Creo que es muy buena persona.'),
        build('我以为你会来。', 'wǒ yǐwéi nǐ huì lái.', 'Pensaba que vendrías (pero no).'),
      ],
      [
        grammar('n-san-ge-xiang', '相信, 认为 y 以为: las tres creencias', [
          'El español despacha todas las creencias con un solo verbo: "creer". El chino reparte el trabajo entre TRES fichas, y elegir mal la delata: la fe es 相信, el veredicto es 认为 y el error confeso es 以为. Tres herramientas, tres intenciones.',
          '相信 (xiāngxìn) es CONFIAR: fe en una persona o en algo. 我相信你 = "creo EN ti" — no analizas, no argumentas: respaldas. Es el verbo de la lealtad del refugio. Y también sostiene hechos: 我相信他会来 = "estoy seguro de que vendrá" (会 de S-08).',
          '认为 (rènwéi) es OPINAR: un juicio razonado, el informe que entregas tras pensarlo. 我认为他很好 = "considero que es buena persona": das tu veredicto y estás dispuesto a defenderlo. Su hermano blando ya lo tienes: 觉得 (juéde, S-18) — más sensación que sentencia. 认为 va con argumentos; 觉得, con la piel.',
          '以为 (yǐwéi) es la creencia EQUIVOCADA: pensabas X… y la realidad dijo otra cosa. Siempre esconde una sorpresa: 我以为你会来 = "pensaba que VENDRÍAS" (y no has venido); 我以为今天是周五… y es lunes. Quien dice 以为 ya está confesando su error: es el parte de descalabro del refugio.',
          'El contraste que salva expedientes: ✗我以为你是对的 para decir "creo que tienes razón" suena a "pensaba —en vano— que la tenías": acabas de retirársela · ✓我认为你是对的 (veredicto neutro) · y para la fe en la persona: ✓我相信你.',
          'Tip del Overseer: antes de "creer" algo, pásalo por el filtro de las tres preguntas — ¿es fe? (相信) · ¿es un veredicto razonado? (认为) · ¿era un error que ya vio la luz? (以为). Las tres suenan igual de sinceras; solo una acierta, morador.',
        ], [
          ['我相信你。', 'wǒ xiāngxìn nǐ.', 'Creo en ti.'],
          ['我认为他很好。', 'wǒ rènwéi tā hěn hǎo.', 'Creo que es muy buena persona.'],
          ['我以为你会来。', 'wǒ yǐwéi nǐ huì lái.', 'Pensaba que vendrías (pero no).'],
        ]),
      ],
    ),
    lesson(
      'm26-l2',
      'Decidir y resolver',
      'vocab',
      [
        ...drill('w-jue-ding'),
        ...drill('w-jie-jue'),
        ...drill('w-xuan-ze'),
        ...drill('w-tong-yi'),
        ...drill('w-yuan-yi'),
        noteStep('n-jue-ce'),
        build('我决定学习中文。', 'wǒ juédìng xuéxí zhōngwén.', 'He decidido aprender chino.'),
        build('这个问题很难解决。', 'zhè ge wèntí hěn nán jiějué.', 'Este problema es difícil de resolver. (难 nán = difícil)'),
      ],
      [
        grammar('n-jue-ce', 'Verbos de decisión: lo que aceptan detrás', [
          'Los verbos de este sector comen de dos platos: VERBO o NOMBRE. 我决定去 = "decido IR" (la decisión cae sobre una acción) · 我选择这个 = "elijo ESTO" (cae sobre una cosa). Es el mismo truco que ya usas con 想 y 会 (S-08): detrás de un verbo mental chino cabe una acción entera o su objeto, sin "que" ni infinitivo que lo envuelva.',
          '决定 es además doble: el verbo ("decidir") y el sustantivo ("la decisión"). 我决定学习中文 = "he decidido aprender chino": la misión queda firmada y archivada. 解决 es el verbo de los PROBLEMAS: un 问题 (S-16) no se elige ni se decide — se RESUELVE. Y el molde de lo costoso: 这个问题很难解决 = "este problema es difícil de resolver" (很难 + verbo = difícil de hacer).',
          'La pareja de la voluntad: 同意 (estar de acuerdo — con una idea o con alguien: 我同意, y a correr) y 愿意 (estar dispuesto). 愿意 es el "querer" educado, el botón de "acepto la misión": suena a favor ofrecido, no a capricho. Para los deseos blandos sigue mandando 想 (S-06); 愿意 sube el compromiso un escalón.',
          'Tip del Overseer: un verbo de decisión no se queda a medias. ✗我决定 ("decido"… ¿el qué? el verbo se queda con hambre) · ✓我决定去 / ✓我决定学习中文. Toda decisión china termina en verbo o en nombre: no hay tercera vía.',
        ], [
          ['我决定学习中文。', 'wǒ juédìng xuéxí zhōngwén.', 'He decidido aprender chino.'],
          ['我同意。', 'wǒ tóngyì.', 'Estoy de acuerdo.'],
          ['这个问题很难解决。', 'zhè ge wèntí hěn nán jiějué.', 'Este problema es difícil de resolver. (难 nán = difícil)'],
        ]),
      ],
    ),
    lesson(
      'm26-l3',
      'El corazón del refugio',
      'vocab',
      [
        ...drill('w-guan-xin'),
        ...drill('w-zhao-gu'),
        ...drill('w-dan-xin'),
        ...drill('w-hai-pa'),
        noteStep('n-qing-xu'),
        build('妈妈很关心我。', 'māma hěn guānxīn wǒ.', 'Mamá se interesa por mí y me cuida.'),
        build('别担心。', 'bié dānxīn.', 'No te preocupes.'),
      ],
      [
        grammar('n-qing-xu', 'Los verbos del corazón: emociones sin "estar"', [
          '关心 y 担心 comparten el corazón (心, xīn). 关心 es interesarse por alguien o preocuparse por su bienestar; 担心 es sentir preocupación o temor por algo: 妈妈很关心我, 别担心.',
          '害怕 puede llevar detrás un nombre o un verbo: 害怕狗 = "tener miedo a los perros". El contexto indica si se trata de cuidado/interés, preocupación o miedo.',
          '照顾 es el cariño con las manos: cuidar, atender, acompañar (acciones). 关心 es el cariño con el corazón: sentirse concernido. A un enfermo se le 照顾; de un amigo se le 关心. El refugio necesita los dos: manos y corazón.',
          'Tip del Overseer: no confundas 关心 (interesarse por alguien) con 担心 (preocuparse por algo). La segunda forma se usa en 别担心, "no te preocupes".',
        ], [
          ['妈妈很关心我。', 'māma hěn guānxīn wǒ.', 'Mamá se interesa por mí y me cuida.'],
          ['我很害怕狗。', 'wǒ hěn hàipà gǒu.', 'Tengo mucho miedo a los perros.'],
          ['别担心。', 'bié dānxīn.', 'No te preocupes. (别 bié = "no hagas…", S-29)'],
        ]),
      ],
    ),
    lesson(
      'm26-l3b',
      'Enfado, prisa y tristeza',
      'vocab',
      [
        ...drill('w-sheng-qi'),
        ...drill('w-zhao-ji'),
        ...drill('w-nan-guo'),
        noteStep('n-emociones'),
        build('他生气了。', 'tā shēngqì le.', 'Se ha enfadado.'),
        build('别着急。', 'bié zháojí.', 'No te pongas nervioso.'),
        build('我很难过。', 'wǒ hěn nánguò.', 'Estoy muy triste.'),
      ],
      [
        grammar('n-emociones', '生气, 着急 y 难过', [
          '生气 es enfadarse/estar enfadado; 了 puede marcar que el estado acaba de cambiar: 他生气了 = "se ha enfadado". 着急 expresa impaciencia o preocupación por el tiempo; 别着急 = "no te pongas nervioso / no tengas prisa".',
          '难过 significa estar triste o apenado. Se combina con 很 como otros adjetivos predicativos: 我很难过.',
        ], [
          ['他生气了。', 'tā shēngqì le.', 'Se ha enfadado.'],
          ['别着急。', 'bié zháojí.', 'No te pongas nervioso.'],
          ['我很难过。', 'wǒ hěn nánguò.', 'Estoy muy triste.'],
        ]),
      ],
    ),
    lesson(
      'm26-l4',
      'Pedir y prometer',
      'vocab',
      [
        ...drill('w-xu-yao'),
        ...drill('w-yao-qiu'),
        ...drill('w-zhu-yi'),
        ...drill('w-biao-shi'),
        noteStep('n-qingqiu'),
        ...drill('w-jiang3'),
        noteStep('n-jiang-shuo'),
        build('我需要水。', 'wǒ xūyào shuǐ.', 'Necesito agua.'),
        build('请注意。', 'qǐng zhùyì.', 'Presta atención, por favor.'),
        build('他讲中文。', 'tā jiǎng zhōngwén.', 'Él habla chino.'),
      ],
      [
        grammar('n-qingqiu', 'Necesitar, pedir y prestar atención', [
          '需要 (xūyào) expresa una necesidad: 我需要水 = "necesito agua". 要求 (yāoqiú) es una petición o exigencia y puede sonar más firme.',
          '注意 (zhùyì) llama la atención: 注意！ = "¡atención!" y 注意听 = "escucha con atención". 表示 (biǎoshì) expresa o manifiesta una idea o sentimiento: 表示感谢 = "expresar agradecimiento". El contexto decide la traducción exacta.',
        ], [
          ['我需要水。', 'wǒ xūyào shuǐ.', 'Necesito agua.'],
          ['请注意。', 'qǐng zhùyì.', 'Presta atención, por favor.'],
          ['表示感谢。', 'biǎoshì gǎnxiè.', 'Expresar agradecimiento.'],
        ]),
        grammar('n-jiang-shuo', '说 y 讲: decir y contar', [
          '说 (shuō, S-08) es el verbo más general para decir o hablar: 说话 = hablar, 说中文 = hablar chino. 讲 (jiǎng) aparece mucho al contar, explicar o desarrollar un tema: 讲故事 = contar una historia. Hay solapamiento: 讲中文 también se usa; no son categorías totalmente separadas.',
        ], [
          ['他说中文。', 'tā shuō zhōngwén.', 'Él habla chino.'],
          ['他讲故事。', 'tā jiǎng gùshi.', 'Él cuenta una historia.'],
        ]),
      ],
    ),
    lesson(
      'm26-l4b',
      'Ayudarse y tranquilizar',
      'vocab',
      [
        ...drill('w-gan3'),
        ...drill('w-bang-mang'),
        ...drill('w-bie-ren'),
        ...drill('w-qi-ta'),
        ...drill('w-fang-xin'),
        noteStep('n-bang-help'),
        build('他敢讲中文。', 'tā gǎn jiǎng zhōngwén.', 'Se atreve a hablar chino.'),
        build('我需要帮忙。', 'wǒ xūyào bāngmáng.', 'Necesito ayuda.'),
        build('别人不同意。', 'biérén bù tóngyì.', 'Los demás no están de acuerdo.'),
      ],
      [
        grammar('n-bang-help', '敢, 帮忙, 别人, 其他 y 放心', [
          '敢 (gǎn) + verbo expresa atreverse: 敢说 = "atreverse a hablar"; 不敢 = "no atreverse". 帮忙 significa ayudar; también puede separarse en 帮个忙, "hacer un favor".',
          '别人 se refiere a otras personas; 其他 suele ir delante de un nombre, como 其他人 = "otras personas". 放心 significa estar tranquilo o quedarse tranquilo: 你放心 = "quédate tranquilo".',
        ], [
          ['他敢讲中文。', 'tā gǎn jiǎng zhōngwén.', 'Se atreve a hablar chino.'],
          ['我需要帮忙。', 'wǒ xūyào bāngmáng.', 'Necesito ayuda.'],
          ['你放心。', 'nǐ fàngxīn.', 'Quédate tranquilo.'],
        ]),
      ],
    ),
    lesson(
      'm26-l5',
      'Auditoría del Sector 33',
      'review',
      [
        match('w-ren-wei', 'w-xiang-xin', 'w-tong-yi', 'w-hai-pa'),
        match('w-guan-xin', 'w-dan-xin', 'w-sheng-qi', 'w-nan-guo'),
        match('w-jue-ding', 'w-jie-jue', 'w-xuan-ze', 'w-yuan-yi'),
        match('w-xu-yao', 'w-zhu-yi', 'w-bang-mang', 'w-fang-xin'),
        { type: 'listen', entry: 'w-yi-wei' },
        { type: 'listen', entry: 'w-dan-xin' },
        dictate('w-jue-ding'),
        dictate('w-zhao-gu'),
        typeP('w-yuan-yi'),
        build('我认为他很好。', 'wǒ rènwéi tā hěn hǎo.', 'Creo que es muy buena persona.'),
        build('我需要帮忙。', 'wǒ xūyào bāngmáng.', 'Necesito ayuda.'),
        ...practice('w-liao-jie'),
        ...practice('w-zhao-ji'),
        ...practice('w-jiang3'),
      ],
    ),
  ],
}
