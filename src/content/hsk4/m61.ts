/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 68 · HSK 4 — COMUNIDAD Y CONVIVENCIA (módulo 30 · oleada 2)

   Noveno tramo de la oleada 2: vecinos, acuerdos y vida en común.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m61: VaultModule = {
  id: 'm61',
  hsk: 4,
  code: 'S-68',
  title: 'Comunidad y convivencia',
  subtitle: 'vecinos, acuerdos y vida en común · noveno tramo de la oleada 2',
  entries: [
    e('w-she-qu', '社区', 'shèqū', 'comunidad, barrio', '🏘️'),
    e('w-ju-min', '居民', 'jūmín', 'residente, vecino', '🏠'),
    e('w-zhi-yuan-zhe', '志愿者', 'zhìyuànzhě', 'voluntario, voluntaria', '🙋'),
    e('w-zu-zhi', '组织', 'zǔzhī', 'organizar; organización', '🧩'),
    e('w-can-yu', '参与', 'cānyù', 'participar, tomar parte', '✋'),
    e('w-gou-tong', '沟通', 'gōutōng', 'comunicarse, comunicación', '💬'),
    e('w-mao-dun', '矛盾', 'máodùn', 'conflicto, contradicción', '⚡'),
    e('w-he-xie', '和谐', 'héxié', 'armonía; armonioso', '🕊️'),
    e('w-hu-zhu', '互助', 'hùzhù', 'ayuda mutua, cooperación', '🤝'),
    e('w-gong-gong', '公共', 'gōnggòng', 'público, común', '🏛️'),
  ],
  lessons: [
    lesson(
      'm61-l1',
      'El barrio',
      'vocab',
      [
        ...drill('w-she-qu'),
        ...drill('w-ju-min'),
        ...drill('w-zhi-yuan-zhe'),
        ...drill('w-zu-zhi'),
        ...drill('w-can-yu'),
        noteStep('n-hsk4-community'),
        build('社区里有超市和医院。', 'shèqū li yǒu chāoshì hé yīyuàn.', 'En la comunidad hay supermercado y hospital.'),
        build('居民们很满意。', 'jūmínmen hěn mǎnyì.', 'Los residentes están muy satisfechos.'),
        build('志愿者在帮忙。', 'zhìyuànzhě zài bāngmáng.', 'Los voluntarios están ayudando.'),
        build('这次活动可以参与。', 'zhè cì huódòng kěyǐ cānyù.', 'En esta actividad se puede participar.'),
      ],
      [
        grammar('n-hsk4-community', '社区, 居民, 志愿者, 组织 y 参与: la vida en común', [
          '社区 (shèqū) es la comunidad o el barrio: 社区里有超市和医院 = "en la comunidad hay supermercado y hospital". 社 "grupo" + 区 "zona" (la misma 区 de 小区, S-41). Es la unidad urbana mínima: un conjunto de edificios con servicios comunes.',
          '居民 (jūmín) es el residente: 居民们很满意 = "los residentes están muy satisfechos". 居 "vivir" + 民 "pueblo". Sí lleva 们 cuando se pluraliza: 居民们. Frente a 公民 (S-57): el 居民 vive en un sitio; el 公民 pertenece legalmente a un país.',
          '志愿者 (zhìyuànzhě) es el voluntario: 志愿者在帮忙 = "los voluntarios están ayudando". 志愿 "voluntad" + 者 "quien". El sufijo 者 forma personas: 记者 (S-58), 科学家 (S-51). No cobra, pero su tiempo también vale.',
          '组织 (zǔzhī) es organizar y la organización: 社区组织了一个活动 = "la comunidad organizó una actividad". 组 "formar" + 织 "tejer". Como verbo, 组织 una actividad; como sustantivo, una 组织. El 组织 humano se teje igual que una red.',
          '参与 (cānyù) es participar: 这次活动可以参与 = "en esta actividad se puede participar". 参 "unirse" + 与 "tomar parte". Se usa con 活动, 讨论 y proyectos. Es más activo que 参加 (S-30): 参与 implica aportar, no solo estar en la lista.',
          'Tip del Overseer: una comunidad se sostiene con cuatro engranajes — 居民 que viven, 志愿者 que ayudan, un 组织 que convoca y gente que 参与. Sin el último, los tres primeros son un cartel, morador.',
        ], [
          ['社区里有超市和医院。', 'shèqū li yǒu chāoshì hé yīyuàn.', 'En la comunidad hay supermercado y hospital.'],
          ['志愿者在帮忙。', 'zhìyuànzhě zài bāngmáng.', 'Los voluntarios están ayudando.'],
          ['这次活动可以参与。', 'zhè cì huódòng kěyǐ cānyù.', 'En esta actividad se puede participar.'],
        ]),
      ],
    ),
    lesson(
      'm61-l2',
      'Acuerdos',
      'vocab',
      [
        ...drill('w-gou-tong'),
        ...drill('w-mao-dun'),
        ...drill('w-he-xie'),
        ...drill('w-hu-zhu'),
        ...drill('w-gong-gong'),
        noteStep('n-hsk4-harmony'),
        build('沟通很重要。', 'gōutōng hěn zhòngyào.', 'La comunicación es muy importante.'),
        build('他们之间有矛盾。', 'tāmen zhījiān yǒu máodùn.', 'Hay un conflicto entre ellos.'),
        build('我们要互相帮助。', 'wǒmen yào hùxiāng bāngzhù.', 'Tenemos que ayudarnos unos a otros.'),
        build('不要占用公共空间。', 'bú yào zhànyòng gōnggòng kōngjiān.', 'No ocupes el espacio público.'),
      ],
      [
        grammar('n-hsk4-harmony', '沟通, 矛盾, 和谐, 互助 y 公共: el mantenimiento del grupo', [
          '沟通 (gōutōng) es comunicarse: 沟通很重要 = "la comunicación es importante". 沟 "canal" + 通 "conectar". Es el verbo del entendimiento: 跟邻居沟通, 沟通一下. Sin 沟通, los problemas pequeños crecen hasta ser 矛盾.',
          '矛盾 (máodùn) es el conflicto o la contradicción: 他们之间有矛盾 = "hay un conflicto entre ellos". 矛 "lanza" + 盾 "escudo". Tener 矛盾 es normal; lo grave es no hablarlo. Se resuelve con 沟通, no con evitarse en el ascensor.',
          '和谐 (héxié) es la armonía y "armonioso": 社区很和谐 = "la comunidad es armoniosa". 和 "armonía" + 谐 "acuerdo". Es el estado que resulta de gestionar bien los 矛盾. Se dice de familias, barrios y sociedades; suena formal y aspiracional.',
          '互助 (hùzhù) es la ayuda mutua: 我们要互相帮助 = "tenemos que ayudarnos unos a otros". 互 "mutuamente" + 助 "ayudar". Aparece en 互助组 y en eslóganes de barrio. El 互相 es el adverbio; el 互助, la idea comprimida en dos sílabas.',
          '公共 (gōnggòng) es público o común: 不要占用公共空间 = "no ocupes el espacio público". 公 "común" + 共 "junto". Se usa en 公共场所, 公共交通 y 公共秩序. Lo 公共 es de todos, y por eso mismo nadie lo cuida si no hay normas.',
          'Tip del Overseer: toda comunidad tiene roces. La secuencia sana es 沟通 → resolver el 矛盾 → 互助 → 和谐. Y una regla de oro: lo 公共 se cuida como si fuera propio, porque lo es, morador.',
        ], [
          ['沟通很重要。', 'gōutōng hěn zhòngyào.', 'La comunicación es muy importante.'],
          ['他们之间有矛盾。', 'tāmen zhījiān yǒu máodùn.', 'Hay un conflicto entre ellos.'],
          ['我们要互相帮助。', 'wǒmen yào hùxiāng bāngzhù.', 'Tenemos que ayudarnos unos a otros.'],
        ]),
      ],
    ),
    lesson(
      'm61-l3',
      'Auditoría del Sector 68',
      'review',
      [
        match('w-she-qu', 'w-ju-min', 'w-zhi-yuan-zhe', 'w-zu-zhi'),
        match('w-gou-tong', 'w-mao-dun', 'w-he-xie', 'w-hu-zhu'),
        { type: 'listen', entry: 'w-can-yu' },
        { type: 'listen', entry: 'w-gong-gong' },
        dictate('w-she-qu'),
        dictate('w-gou-tong'),
        typeP('w-ju-min'),
        typeP('w-mao-dun'),
        build('志愿者在帮忙。', 'zhìyuànzhě zài bāngmáng.', 'Los voluntarios están ayudando.'),
        build('沟通很重要。', 'gōutōng hěn zhòngyào.', 'La comunicación es muy importante.'),
        ...practice('w-he-xie'),
        ...practice('w-gong-gong'),
        noteStep('n-hsk4-community-fin'),
      ],
      [
        grammar('n-hsk4-community-fin', 'CIERRE DEL SECTOR 68 · ASAMBLEA DE VECINOS', [
          'Auditoría superada, morador. La vida en común queda organizada: 社区, 居民, 志愿者, 组织 y 参与; y los acuerdos que la sostienen: 沟通, 矛盾, 和谐, 互助 y 公共.',
          'Ya puedes presentarte en una reunión de vecinos: explicar qué necesita el 社区, pedir voluntarios, proponer 参与 y mediar en un 矛盾 con 沟通.',
          'Dos matices que cuentan: 居民 (vive ahí) frente a 公民 (pertenece a un país); y 参与 (aportar) frente a 参加 (asistir). El 公共 no es de nadie en concreto, y por eso es de todos.',
          'Consejo del Overseer: un refugio no es un edificio, es un acuerdo. Cuídalo como cuidas el agua. El próximo tramo habla de innovación y proyectos. ACCESO CONCEDIDO · SECTOR 68 REGISTRADO.',
        ], [
          ['居民们很满意。', 'jūmínmen hěn mǎnyì.', 'Los residentes están muy satisfechos.'],
          ['他们之间有矛盾。', 'tāmen zhījiān yǒu máodùn.', 'Hay un conflicto entre ellos.'],
          ['不要占用公共空间。', 'bú yào zhànyòng gōnggòng kōngjiān.', 'No ocupes el espacio público.'],
        ]),
      ],
    ),
  ],
}
