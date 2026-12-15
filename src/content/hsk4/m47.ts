/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 54 · HSK 4 — LENGUA Y APRENDIZAJE (módulo 16 · piloto)

   Decimosexto tramo del nivel 4: cómo se estudia y cómo se traduce.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m47: VaultModule = {
  id: 'm47',
  hsk: 4,
  code: 'S-54',
  title: 'Lengua y aprendizaje',
  subtitle: 'vocabulario, exámenes y traducción · decimosexto tramo del nivel 4',
  entries: [
    e('w-yu-yan', '语言', 'yǔyán', 'lengua, idioma', '🗣️'),
    e('w-ci-hui', '词汇', 'cíhuì', 'vocabulario, léxico', '📖'),
    e('w-fa-yin', '发音', 'fāyīn', 'pronunciación; pronunciar', '🔊'),
    e('w-fan-yi', '翻译', 'fānyì', 'traducir, traducción; traductor', '🔄'),
    e('w-ci-dian', '词典', 'cídiǎn', 'diccionario', '📚'),
    e('w-yue-du', '阅读', 'yuèdú', 'leer, lectura', '📄'),
    e('w-xie-zuo', '写作', 'xiězuò', 'escribir, escritura', '✍️'),
    e('w-ting-li', '听力', 'tīnglì', 'comprensión auditiva', '👂'),
    e('w-kou-yu', '口语', 'kǒuyǔ', 'expresión oral, lengua hablada', '💬'),
    e('w-jin-bu', '进步', 'jìnbù', 'progreso, progresar', '📈'),
  ],
  lessons: [
    lesson(
      'm47-l1',
      'La lengua',
      'vocab',
      [
        ...drill('w-yu-yan'),
        ...drill('w-ci-hui'),
        ...drill('w-fa-yin'),
        ...drill('w-fan-yi'),
        ...drill('w-ci-dian'),
        noteStep('n-hsk4-language'),
        build('学语言需要时间。', 'xué yǔyán xūyào shíjiān.', 'Aprender un idioma requiere tiempo.'),
        build('我的词汇量不够。', 'wǒ de cíhuì liàng bú gòu.', 'Mi vocabulario no es suficiente.'),
        build('他的发音很好。', 'tā de fāyīn hěn hǎo.', 'Su pronunciación es muy buena.'),
        build('请翻译这句话。', 'qǐng fānyì zhè jù huà.', 'Traduce esta frase, por favor.'),
      ],
      [
        grammar('n-hsk4-language', '语言, 词汇, 发音, 翻译 y 词典: el kit del intérprete', [
          '语言 (yǔyán) es la lengua o el idioma: 学语言需要时间 = "aprender un idioma requiere tiempo". Es el concepto general; 中文 es el idioma concreto. 语言学 es la lingüística, la ciencia que lo estudia.',
          '词汇 (cíhuì) es el vocabulario como conjunto: 我的词汇量不够 = "mi vocabulario no es suficiente". 词 "palabra" + 汇 "conjunto". Se mide con 量: 词汇量 = "cantidad de vocabulario". Una 词 suelta es una palabra; el 词汇 es el almacén.',
          '发音 (fāyīn) es la pronunciación y pronunciar: 他的发音很好 = "su pronunciación es muy buena". 发 "emitir" + 音 "sonido". Se corrige, se practica y se hereda del primer profesor. En chino, los tonos son parte de la 发音, no decoración.',
          '翻译 (fānyì) es traducir y también el traductor: 请翻译这句话 = "traduce esta frase". 翻 "voltear" + 译 "traducir". Se traduce entre 语言; el resultado es una traducción. El intérprete oral es el 口译; el escrito, 笔译.',
          '词典 (cídiǎn) es el diccionario: 我查词典 = "consulto el diccionario" (查 = "consultar", no ✗看). 词 "palabra" + 典 "obra de referencia". Un diccionario de caracteres es 字典; el de palabras, 词典. El 词典 no da contexto: eso lo da la lectura.',
          'Tip del Overseer: el kit del intérprete tiene cinco piezas — 语言 (qué), 词汇 (con qué), 发音 (cómo suena), 词典 (dónde se consulta) y 翻译 (cómo se cruza). Ninguna sustituye a la otra, morador.',
        ], [
          ['学语言需要时间。', 'xué yǔyán xūyào shíjiān.', 'Aprender un idioma requiere tiempo.'],
          ['他的发音很好。', 'tā de fāyīn hěn hǎo.', 'Su pronunciación es muy buena.'],
          ['请翻译这句话。', 'qǐng fānyì zhè jù huà.', 'Traduce esta frase, por favor.'],
        ]),
      ],
    ),
    lesson(
      'm47-l2',
      'Las cuatro destrezas',
      'vocab',
      [
        ...drill('w-yue-du'),
        ...drill('w-xie-zuo'),
        ...drill('w-ting-li'),
        ...drill('w-kou-yu'),
        ...drill('w-jin-bu'),
        noteStep('n-hsk4-skills'),
        build('我每天阅读。', 'wǒ měitiān yuèdú.', 'Leo todos los días.'),
        build('写作比口语难。', 'xiězuò bǐ kǒuyǔ nán.', 'Escribir es más difícil que hablar.'),
        build('听力考试很难。', 'tīnglì kǎoshì hěn nán.', 'El examen de comprensión auditiva es difícil.'),
        build('我有进步了。', 'wǒ yǒu jìnbù le.', 'He progresado.'),
      ],
      [
        grammar('n-hsk4-skills', '阅读, 写作, 听力, 口语 y 进步: las cuatro puertas', [
          '阅读 (yuèdú) es leer, la lectura: 我每天阅读 = "leo todos los días". 阅 "revisar" + 读 "leer". En un examen es la sección de lectura; en la vida, el hábito que más 词汇 aporta. Se lee mucho para escribir mejor.',
          '写作 (xiězuò) es escribir, la escritura: 写作比口语难 = "escribir es más difícil que hablar". 写 "escribir" + 作 "crear". El examen pide 作文 ("redacción"). La diferencia con 写字 ("escribir caracteres") es de escala: 写作 es componer.',
          '听力 (tīnglì) es la comprensión auditiva: 听力考试很难 = "el examen de audición es difícil". 听 "oír" + 力 "capacidad". Es la destreza que más se entrena con audio y la que más rápido se oxida sin práctica. 力 también aparece en 体力 (S-53).',
          '口语 (kǒuyǔ) es la expresión oral: 口语比写作容易 = "hablar es más fácil que escribir". 口 "boca" + 语 "lengua". El 口语 es informal y vivo; el 书面语 es el registro escrito. En clase se practica con un 对话 ("diálogo").',
          '进步 (jìnbù) es el progreso y progresar: 我有进步了 = "he progresado". 进 "avanzar" + 步 "paso". Se dice 有进步 / 没有进步, y 进步很大 = "ha mejorado mucho". Es el único premio que no se puede comprar; se mide contra tu yo de ayer.',
          'Tip del Overseer: las cuatro destrezas son puertas del mismo refugio — 听力 entra, 口语 sale, 阅读 carga y 写作 archiva. El 进步 llega cuando las cuatro se usan la misma semana, morador.',
        ], [
          ['我每天阅读。', 'wǒ měitiān yuèdú.', 'Leo todos los días.'],
          ['听力考试很难。', 'tīnglì kǎoshì hěn nán.', 'El examen de comprensión auditiva es difícil.'],
          ['我有进步了。', 'wǒ yǒu jìnbù le.', 'He progresado.'],
        ]),
      ],
    ),
    lesson(
      'm47-l3',
      'Auditoría del Sector 54',
      'review',
      [
        match('w-yu-yan', 'w-ci-hui', 'w-fa-yin', 'w-fan-yi'),
        match('w-yue-du', 'w-xie-zuo', 'w-ting-li', 'w-kou-yu'),
        { type: 'listen', entry: 'w-ci-dian' },
        { type: 'listen', entry: 'w-jin-bu' },
        dictate('w-yu-yan'),
        dictate('w-fa-yin'),
        typeP('w-ci-hui'),
        typeP('w-fan-yi'),
        build('他的发音很好。', 'tā de fāyīn hěn hǎo.', 'Su pronunciación es muy buena.'),
        build('我有进步了。', 'wǒ yǒu jìnbù le.', 'He progresado.'),
        ...practice('w-yue-du'),
        ...practice('w-kou-yu'),
        noteStep('n-hsk4-language-fin'),
      ],
      [
        grammar('n-hsk4-language-fin', 'CIERRE DEL SECTOR 54 · CUATRO PUERTAS', [
          'Auditoría superada, morador. El kit del intérprete queda completo: 语言, 词汇, 发音, 翻译 y 词典; y las cuatro puertas: 阅读, 写作, 听力, 口语 y su recompensa, 进步.',
          'Ya puedes hablar de tu propio aprendizaje sin vaguedades: qué 语言 estudias, cuánto 词汇 llevas, qué destreza te cuesta y si 翻译 o consultas el 词典.',
          'Dos precisiones que separan niveles: 词典 se 查 (consultar), no se 看; y 写作 es componer, mientras 写字 es dibujar caracteres. El 进步 se mide con 有/没有: 有进步, 没有进步, 进步很大.',
          'Consejo del Overseer: este sector es el espejo del refugio entero. Si entiendes cómo aprendes, puedes aprender cualquier cosa. El próximo tramo sale al mundo: países, culturas y costumbres. ACCESO CONCEDIDO · SECTOR 54 REGISTRADO.',
        ], [
          ['学语言需要时间。', 'xué yǔyán xūyào shíjiān.', 'Aprender un idioma requiere tiempo.'],
          ['我每天阅读。', 'wǒ měitiān yuèdú.', 'Leo todos los días.'],
          ['写作比口语难。', 'xiězuò bǐ kǒuyǔ nán.', 'Escribir es más difícil que hablar.'],
        ]),
      ],
    ),
  ],
}
