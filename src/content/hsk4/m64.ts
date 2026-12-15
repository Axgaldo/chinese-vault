/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 71 · HSK 4 — EMPRESA Y EMPRENDIMIENTO (módulo 33 · oleada 2)

   Duodécimo tramo de la oleada 2: montar un negocio, competir y cooperar.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m64: VaultModule = {
  id: 'm64',
  hsk: 4,
  code: 'S-71',
  title: 'Empresa y emprendimiento',
  subtitle: 'montar un negocio, competir y cooperar · duodécimo tramo de la oleada 2',
  entries: [
    e('w-chuang-ye', '创业', 'chuàngyè', 'emprender, montar un negocio', '🚀'),
    e('w-qi-ye', '企业', 'qǐyè', 'empresa, compañía', '🏢'),
    e('w-xiang-mu', '项目', 'xiàngmù', 'proyecto', '📁'),
    e('w-mu-biao', '目标', 'mùbiāo', 'objetivo, meta', '🎯'),
    e('w-tuan-dui', '团队', 'tuánduì', 'equipo (de trabajo)', '🧑‍🤝‍🧑'),
    e('w-he-zuo', '合作', 'hézuò', 'cooperar, colaboración', '🤝'),
    e('w-jing-zheng', '竞争', 'jìngzhēng', 'competir, competencia', '⚔️'),
    e('w-shi-chang', '市场', 'shìchǎng', 'mercado', '🛒'),
    e('w-ke-hu', '客户', 'kèhù', 'cliente', '🤵'),
    e('w-pin-pai', '品牌', 'pǐnpái', 'marca', '🏷️'),
  ],
  lessons: [
    lesson(
      'm64-l1',
      'Montar un negocio',
      'vocab',
      [
        ...drill('w-chuang-ye'),
        ...drill('w-qi-ye'),
        ...drill('w-xiang-mu'),
        ...drill('w-mu-biao'),
        ...drill('w-tuan-dui'),
        noteStep('n-hsk4-business'),
        build('他想自己创业。', 'tā xiǎng zìjǐ chuàngyè.', 'Él quiere emprender por su cuenta.'),
        build('这家企业很大。', 'zhè jiā qǐyè hěn dà.', 'Esta empresa es muy grande.'),
        build('我们的项目开始了。', 'wǒmen de xiàngmù kāishǐ le.', 'Nuestro proyecto ha empezado.'),
        build('目标很清楚。', 'mùbiāo hěn qīngchu.', 'El objetivo está muy claro.'),
      ],
      [
        grammar('n-hsk4-business', '创业, 企业, 项目, 目标 y 团队: el arranque', [
          '创业 (chuàngyè) es emprender o montar un negocio: 他想自己创业 = "quiere emprender por su cuenta". 创 "crear" + 业 "actividad/industria" (la 业 de 职业 y 农业). Se usa como verbo y como sustantivo: 创业者 es el emprendedor. Es distinto de 创新 (S-51): 创新 es innovar; 创业, arrancar.',
          '企业 (qǐyè) es la empresa como entidad: 这家企业很大 = "esta empresa es muy grande". 企 "aspirar, ponerse de puntillas" + 业 "sector". Se cuenta con 家 (como 公司, S-24). 企业 es más formal que 公司: aparece en 中小企业 y 企业文化.',
          '项目 (xiàngmù) es el proyecto: 我们的项目开始了 = "nuestro proyecto ha empezado". 项 "partida" + 目 "punto". Se cuenta con 个. Un 项目 tiene plazo, presupuesto y responsable. 计划 es el plan sobre el papel; el 项目, lo que se ejecuta.',
          '目标 (mùbiāo) es el objetivo o la meta: 目标很清楚 = "el objetivo está muy claro". 目 "ojo" + 标 "blanco". Se fija (定目标), se alcanza (达到目标) o se pierde. Un 目标 sin fecha es una intención; con fecha, un compromiso.',
          '团队 (tuánduì) es el equipo de trabajo: 我们的团队很团结 = "nuestro equipo es muy unido". 团 "círculo/reunión" + 队 "equipo" (la misma 队 de 球队, S-53). Se cuenta con 个 o 支. El 团队 comparte 目标; el 球队 comparte marcador.',
          'Tip del Overseer: todo negocio empieza igual — una idea, un 目标, un 团队 y un 项目 con fecha. Si falta la fecha o el responsable, no tienes un proyecto: tienes una charla, morador.',
        ], [
          ['他想自己创业。', 'tā xiǎng zìjǐ chuàngyè.', 'Él quiere emprender por su cuenta.'],
          ['我们的项目开始了。', 'wǒmen de xiàngmù kāishǐ le.', 'Nuestro proyecto ha empezado.'],
          ['目标很清楚。', 'mùbiāo hěn qīngchu.', 'El objetivo está muy claro.'],
        ]),
      ],
    ),
    lesson(
      'm64-l2',
      'Competir y cooperar',
      'vocab',
      [
        ...drill('w-he-zuo'),
        ...drill('w-jing-zheng'),
        ...drill('w-shi-chang'),
        ...drill('w-ke-hu'),
        ...drill('w-pin-pai'),
        noteStep('n-hsk4-market'),
        build('我们公司跟他们是合作关系。', 'wǒmen gōngsī gēn tāmen shì hézuò guānxi.', 'Nuestra empresa tiene una relación de cooperación con ellos.'),
        build('市场竞争很激烈。', 'shìchǎng jìngzhēng hěn jīliè.', 'La competencia en el mercado es muy feroz.'),
        build('客户不太满意。', 'kèhù bú tài mǎnyì.', 'El cliente no está muy satisfecho.'),
        build('这个品牌很有名。', 'zhège pǐnpái hěn yǒumíng.', 'Esta marca es muy famosa.'),
      ],
      [
        grammar('n-hsk4-market', '合作, 竞争, 市场, 客户 y 品牌: el terreno de juego', [
          '合作 (hézuò) es cooperar o la colaboración: 我们公司跟他们是合作关系 = "nuestra empresa tiene una relación de cooperación con ellos". 合 "unir" + 作 "hacer". Se 跟/和 alguien 合作. Puede ser puntual o estable: el 合作伙伴 es el socio.',
          '竞争 (jìngzhēng) es competir y la competencia: 市场竞争很激烈 = "la competencia en el mercado es muy feroz". 竞 "competir" + 争 "luchar". El 竞争者 o 对手 es el rival. Compite con 价格, calidad o 品牌; nunca ilegalmente.',
          '市场 (shìchǎng) es el mercado: 市场竞争很激烈 = "la competencia en el mercado es muy feroz". 市 "mercado" + 场 "lugar" (la 场 de 机场, S-30). El 市场营销 es marketing. El 市场 se estudia, se mide y a veces se crea.',
          '客户 (kèhù) es el cliente: 客户不太满意 = "el cliente no está muy satisfecho". 客 "huésped/cliente" + 户 "puerta/familia". Es más formal que 顾客, el cliente de tienda o restaurante. El 客户 tiene razón hasta que se demuestre lo contrario.',
          '品牌 (pǐnpái) es la marca: 这个品牌很有名 = "esta marca es muy famosa". 品 "calidad/producto" (la 品 de 作品) + 牌 "placa/insignia". La 品牌 es la promesa de calidad que el 客户 recuerda. Se construye con años y se destruye con un 客户 enfadado.',
          'Tip del Overseer: el mercado tiene dos verbos que conviven — 竞争 y 合作. Hoy compites por el 客户; mañana te alías con quien compite. La 品牌 es lo que queda cuando cierras la tienda, morador.',
        ], [
          ['市场竞争很激烈。', 'shìchǎng jìngzhēng hěn jīliè.', 'La competencia en el mercado es muy feroz.'],
          ['客户不太满意。', 'kèhù bú tài mǎnyì.', 'El cliente no está muy satisfecho.'],
          ['这个品牌很有名。', 'zhège pǐnpái hěn yǒumíng.', 'Esta marca es muy famosa.'],
        ]),
      ],
    ),
    lesson(
      'm64-l3',
      'Auditoría del Sector 71',
      'review',
      [
        match('w-chuang-ye', 'w-qi-ye', 'w-xiang-mu', 'w-mu-biao'),
        match('w-he-zuo', 'w-jing-zheng', 'w-ke-hu', 'w-pin-pai'),
        { type: 'listen', entry: 'w-tuan-dui' },
        { type: 'listen', entry: 'w-shi-chang' },
        dictate('w-chuang-ye'),
        dictate('w-xiang-mu'),
        typeP('w-qi-ye'),
        typeP('w-jing-zheng'),
        build('他想自己创业。', 'tā xiǎng zìjǐ chuàngyè.', 'Él quiere emprender por su cuenta.'),
        build('市场竞争很激烈。', 'shìchǎng jìngzhēng hěn jīliè.', 'La competencia en el mercado es muy feroz.'),
        ...practice('w-mu-biao'),
        ...practice('w-ke-hu'),
        noteStep('n-hsk4-business-fin'),
      ],
      [
        grammar('n-hsk4-business-fin', 'CIERRE DEL SECTOR 71 · ACTA DE CONSTITUCIÓN', [
          'Auditoría superada, morador. El negocio queda constituido: 创业, 企业, 项目, 目标 y 团队; y el terreno de juego: 合作, 竞争, 市场, 客户 y 品牌.',
          'Ya puedes presentar un proyecto en tres frases: qué 目标 tiene, quién es el 团队, qué 客户 busca y cómo se diferencia de la 竞争. Vocabulario para entender una reunión de trabajo de verdad.',
          'Dos distinciones: 计划 es el plan y 项目 lo ejecutado; 公司 es la sociedad y 企业 la entidad más amplia. El 客户 va con 合作 y 竞争; el 品牌, con 市场.',
          'Consejo del Overseer: una empresa sin 客户 es un club de lectura; una empresa sin 目标 es una sala de espera. El próximo tramo habla de la salud mental y el bienestar. ACCESO CONCEDIDO · SECTOR 71 REGISTRADO.',
        ], [
          ['这家企业很大。', 'zhè jiā qǐyè hěn dà.', 'Esta empresa es muy grande.'],
          ['客户不太满意。', 'kèhù bú tài mǎnyì.', 'El cliente no está muy satisfecho.'],
          ['这个品牌很有名。', 'zhège pǐnpái hěn yǒumíng.', 'Esta marca es muy famosa.'],
        ]),
      ],
    ),
  ],
}
