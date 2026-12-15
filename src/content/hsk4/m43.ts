/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 50 · HSK 4 — FAMILIA Y ETAPAS DE LA VIDA (módulo 12 · piloto)

   Duodécimo tramo del nivel 4: pareja, hijos y mayores.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m43: VaultModule = {
  id: 'm43',
  hsk: 4,
  code: 'S-50',
  title: 'Familia y etapas de la vida',
  subtitle: 'pareja, hijos y mayores · duodécimo tramo del nivel 4',
  entries: [
    e('w-hun-yin', '婚姻', 'hūnyīn', 'matrimonio, vida conyugal', '💍'),
    e('w-fu-qi', '夫妻', 'fūqī', 'marido y mujer, pareja casada', '👫'),
    e('w-fu-mu', '父母', 'fùmǔ', 'padres (padre y madre)', '👨‍👩‍👧'),
    e('w-chu-sheng', '出生', 'chūshēng', 'nacer, nacimiento', '👶'),
    e('w-cheng-zhang', '成长', 'chéngzhǎng', 'crecer, crecimiento', '🌱'),
    e('w-cheng-nian', '成年', 'chéngnián', 'ser adulto, mayoría de edad', '🧑'),
    e('w-tui-xiu', '退休', 'tuìxiū', 'jubilarse, jubilación', '🏖️'),
    e('w-yang-lao', '养老', 'yǎnglǎo', 'cuidar a los mayores, pensión', '🏡'),
    e('w-qin-qi', '亲戚', 'qīnqi', 'parientes', '👨‍👩‍👧‍👦', 'qi neutra: qīnqi'),
    e('w-sun-nv', '孙女', 'sūnnǚ', 'nieta (hija del hijo)', '👧'),
  ],
  lessons: [
    lesson(
      'm43-l1',
      'La familia',
      'vocab',
      [
        ...drill('w-hun-yin'),
        ...drill('w-fu-qi'),
        ...drill('w-fu-mu'),
        ...drill('w-chu-sheng'),
        ...drill('w-cheng-zhang'),
        noteStep('n-hsk4-family'),
        build('他们的婚姻很幸福。', 'tāmen de hūnyīn hěn xìngfú.', 'Su matrimonio es muy feliz.'),
        build('这对夫妻很好。', 'zhè duì fūqī hěn hǎo.', 'Esta pareja se lleva muy bien.'),
        build('我父母住在北京。', 'wǒ fùmǔ zhù zài Běijīng.', 'Mis padres viven en Pekín.'),
        build('他出生在上海。', 'tā chūshēng zài Shànghǎi.', 'Nació en Shanghái.'),
      ],
      [
        grammar('n-hsk4-family', '婚姻, 夫妻, 父母, 出生 y 成长: el árbol familiar', [
          '婚姻 (hūnyīn) es el matrimonio como institución: 他们的婚姻很幸福 = "su matrimonio es muy feliz". 结婚 (S-37) es el acto de casarse; 婚姻 es el estado y la relación. Uno es la boda; el otro, la vida en común.',
          '夫妻 (fūqī) es la pareja casada, marido y mujer: 这对夫妻很好 = "esta pareja se lleva muy bien". Se cuenta con 对, el clasificador de parejas. 丈夫 y 妻子 (S-22) son cada mitad; 夫妻 es el conjunto.',
          '父母 (fùmǔ) son los padres, en bloque: 我父母住在北京 = "mis padres viven en Pekín". 父 es padre y 母 madre; juntos cubren la pareja. Para uno solo se usa 父亲 / 母亲 (más formal) o 爸爸 / 妈妈 (cotidiano).',
          '出生 (chūshēng) es nacer: 他出生在上海 = "nació en Shanghái". 出 "salir" + 生 "nacer/vivir". Se usa con lugar o fecha: 我出生在一九九五年. No confundir con 生长 ("crecer en un lugar"), que pone el acento en el desarrollo.',
          '成长 (chéngzhǎng) es crecer, desarrollarse: 孩子在快乐地成长 = "el niño crece feliz". Se usa para personas, plantas y proyectos. 长大 es "hacerse mayor"; 成长 es el proceso completo, más abstracto.',
          'Tip del Overseer: el árbol familiar se lee de arriba abajo — 父母, luego 夫妻, luego los hijos que 成长. Cada generación tiene su 婚姻 y su 出生. El refugio también es una familia con expediente, morador.',
        ], [
          ['他们的婚姻很幸福。', 'tāmen de hūnyīn hěn xìngfú.', 'Su matrimonio es muy feliz.'],
          ['我父母住在北京。', 'wǒ fùmǔ zhù zài Běijīng.', 'Mis padres viven en Pekín.'],
          ['他出生在上海。', 'tā chūshēng zài Shànghǎi.', 'Nació en Shanghái.'],
        ]),
      ],
    ),
    lesson(
      'm43-l2',
      'Las etapas',
      'vocab',
      [
        ...drill('w-cheng-nian'),
        ...drill('w-tui-xiu'),
        ...drill('w-yang-lao'),
        ...drill('w-qin-qi'),
        ...drill('w-sun-nv'),
        noteStep('n-hsk4-life'),
        build('他已经成年了。', 'tā yǐjīng chéngnián le.', 'Ya es adulto.'),
        build('爷爷退休了。', 'yéye tuìxiū le.', 'El abuelo se ha jubilado.'),
        build('养老很重要。', 'yǎnglǎo hěn zhòngyào.', 'Cuidar a los mayores es importante.'),
        build('我们家有很多亲戚。', 'wǒmen jiā yǒu hěn duō qīnqi.', 'En mi familia hay muchos parientes.'),
      ],
      [
        grammar('n-hsk4-life', '成年, 退休, 养老, 亲戚 y 孙女: el calendario de la vida', [
          '成年 (chéngnián) es alcanzar la mayoría de edad o ser adulto: 他已经成年了 = "ya es adulto". 成 "llegar a ser" + 年 "año/edad". No es lo mismo que 大人 ("adulto" coloquial); 成年 es un estado legal y biológico.',
          '退休 (tuìxiū) es jubilarse: 爷爷退休了 = "el abuelo se ha jubilado". 退 "retirarse" + 休 "descansar". El 了 marca el cambio de estado: ya no trabaja. Es una puerta que se cruza una vez, como 入职 y 辞职 (S-40).',
          '养老 (yǎnglǎo) es cuidar a los mayores o la pensión: 养老很重要 = "cuidar a los mayores es importante". 养 "criar/mantener" + 老 "viejo". En China es un tema familiar y social de primer orden; el 养老 recae a menudo en los hijos.',
          '亲戚 (qīnqi, con qi NEUTRA) son los parientes: 我们家有很多亲戚 = "en mi familia hay muchos parientes". Incluye tíos, primos y familia política; 家人 es el núcleo que vive contigo. En Año Nuevo, los 亲戚 se visitan todos.',
          '孙女 (sūnnǚ) es la nieta por parte del hijo: 她的孙女很可爱 = "su nieta es adorable". 孙子 es el nieto; 外孙女 es la nieta por parte de la hija. El chino distingue la línea familiar con precisión de archivo.',
          'Tip del Overseer: la vida tiene sus sectores — 出生, 成长, 成年, 婚姻, hijos, 退休 y 养老. Cada etapa tiene su vocabulario y su paciencia. No hay atajos, pero sí repasos, morador.',
        ], [
          ['他已经成年了。', 'tā yǐjīng chéngnián le.', 'Ya es adulto.'],
          ['爷爷退休了。', 'yéye tuìxiū le.', 'El abuelo se ha jubilado.'],
          ['她的孙女很可爱。', 'tā de sūnnǚ hěn kě\'ài.', 'Su nieta es adorable.'],
        ]),
      ],
    ),
    lesson(
      'm43-l3',
      'Auditoría del Sector 50',
      'review',
      [
        match('w-hun-yin', 'w-fu-qi', 'w-fu-mu', 'w-chu-sheng'),
        match('w-cheng-nian', 'w-tui-xiu', 'w-yang-lao', 'w-qin-qi'),
        { type: 'listen', entry: 'w-cheng-zhang' },
        { type: 'listen', entry: 'w-sun-nv' },
        dictate('w-hun-yin'),
        dictate('w-tui-xiu'),
        typeP('w-fu-mu'),
        typeP('w-cheng-nian'),
        build('我父母住在北京。', 'wǒ fùmǔ zhù zài Běijīng.', 'Mis padres viven en Pekín.'),
        build('爷爷退休了。', 'yéye tuìxiū le.', 'El abuelo se ha jubilado.'),
        ...practice('w-chu-sheng'),
        ...practice('w-qin-qi'),
        noteStep('n-hsk4-family-fin'),
      ],
      [
        grammar('n-hsk4-family-fin', 'CIERRE DEL SECTOR 50 · ÁRBOL COMPLETO', [
          'Auditoría superada, morador. El árbol familiar queda completo: 婚姻, 夫妻, 父母, 出生 y 成长; y el calendario de la vida: 成年, 退休, 养老, 亲戚 y 孙女.',
          'Ya puedes presentar a tu familia y contar sus etapas: dónde 出生, cómo 成长, cuándo 成年, quién se 退休 y cómo se organiza el 养老. Vocabulario para conversaciones de verdad.',
          'Los matices que importan: 结婚 es el acto y 婚姻 el estado; 家人 es el núcleo y 亲戚 la red extensa; 孙女 distingue la línea del hijo. El chino familiar es preciso porque la familia es la base.',
          'Consejo del Overseer: cada generación guarda un pedazo del refugio. Escuchar a los mayores es la forma más barata de aprender historia. El próximo tramo mira al futuro: ciencia y tecnología. ACCESO CONCEDIDO · SECTOR 50 REGISTRADO.',
        ], [
          ['他们的婚姻很幸福。', 'tāmen de hūnyīn hěn xìngfú.', 'Su matrimonio es muy feliz.'],
          ['他已经成年了。', 'tā yǐjīng chéngnián le.', 'Ya es adulto.'],
          ['养老很重要。', 'yǎnglǎo hěn zhòngyào.', 'Cuidar a los mayores es importante.'],
        ]),
      ],
    ),
  ],
}
