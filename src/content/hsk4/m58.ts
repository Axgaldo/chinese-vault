/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 65 · HSK 4 — CONSTRUCCIÓN Y OFICIOS (módulo 27 · oleada 2)

   Sexto tramo de la oleada 2: obra, materiales y manos expertas.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m58: VaultModule = {
  id: 'm58',
  hsk: 4,
  code: 'S-65',
  title: 'Construcción y oficios',
  subtitle: 'obra, materiales y manos expertas · sexto tramo de la oleada 2',
  entries: [
    e('w-gong-cheng', '工程', 'gōngchéng', 'obra, proyecto de ingeniería', '🏗️'),
    e('w-jian-zhu', '建筑', 'jiànzhù', 'edificio; arquitectura', '🏛️'),
    e('w-gong-ren', '工人', 'gōngrén', 'obrero, trabajador manual', '👷'),
    e('w-gong-ju', '工具', 'gōngjù', 'herramienta', '🛠️'),
    e('w-cai-liao', '材料', 'cáiliào', 'material, materiales', '🧱'),
    e('w-xiu-li', '修理', 'xiūlǐ', 'arreglar, reparar', '🔧'),
    e('w-an-zhuang', '安装', 'ānzhuāng', 'instalar, montar', '🔩'),
    e('w-she-ji', '设计', 'shèjì', 'diseño; diseñar', '📐'),
    e('w-zhuang-xiu', '装修', 'zhuāngxiū', 'reformar, decorar (una casa)', '🎨'),
    e('w-shui-ni', '水泥', 'shuǐní', 'cemento', '🪨'),
  ],
  lessons: [
    lesson(
      'm58-l1',
      'La obra',
      'vocab',
      [
        ...drill('w-gong-cheng'),
        ...drill('w-jian-zhu'),
        ...drill('w-gong-ren'),
        ...drill('w-gong-ju'),
        ...drill('w-cai-liao'),
        noteStep('n-hsk4-construction'),
        build('这个工程很大。', 'zhège gōngchéng hěn dà.', 'Esta obra es muy grande.'),
        build('这座建筑很老。', 'zhè zuò jiànzhù hěn lǎo.', 'Este edificio es muy antiguo.'),
        build('工人们很辛苦。', 'gōngrénmen hěn xīnkǔ.', 'Los obreros trabajan muy duro.'),
        build('材料已经准备好了。', 'cáiliào yǐjīng zhǔnbèi hǎo le.', 'Los materiales ya están preparados.'),
      ],
      [
        grammar('n-hsk4-construction', '工程, 建筑, 工人, 工具 y 材料: la obra', [
          '工程 (gōngchéng) es la obra o el proyecto de ingeniería: 这个工程很大 = "esta obra es muy grande". 工 "trabajo" + 程 "recorrido/plazo". Se habla de 工程师 ("ingeniero") y de 工程 como proyecto con plazo, presupuesto y plano.',
          '建筑 (jiànzhù) es el edificio y la arquitectura: 这座建筑很老 = "este edificio es muy antiguo". 建 "construir" + 筑 "edificar". El edificio se cuenta con 座: 一座建筑. El 建筑师 es el arquitecto; el 建筑, lo que queda en pie.',
          '工人 (gōngrén) es el obrero: 工人们很辛苦 = "los obreros trabajan muy duro". 工 "trabajo" + 人 "persona". Sí se pluraliza con 们 porque son personas. Es el oficio manual por excelencia; los especializados añaden su nombre: 电工, 木工.',
          '工具 (gōngjù) es la herramienta: 工具都在这里 = "las herramientas están todas aquí". 工 "trabajo" + 具 "utensilio". Se cuenta con 件 o 把 (一件工具, 一把工具). Un buen oficial se conoce por cómo deja la caja de 工具 al terminar.',
          '材料 (cáiliào) es el material: 材料已经准备好了 = "los materiales ya están preparados". 材 "madera/material" + 料 "ingrediente". En una obra: ladrillo (砖), cemento (水泥), madera y acero. Se pide a tiempo: sin 材料, el 工程 se para.',
          'Tip del Overseer: una obra se levanta en orden — 设计, comprar 材料, traer 工具, 工人 ejecutan y el 工程 avanza. Quien empieza por el tejado termina bajo la lluvia, morador.',
        ], [
          ['这个工程很大。', 'zhège gōngchéng hěn dà.', 'Esta obra es muy grande.'],
          ['工人们很辛苦。', 'gōngrénmen hěn xīnkǔ.', 'Los obreros trabajan muy duro.'],
          ['材料已经准备好了。', 'cáiliào yǐjīng zhǔnbèi hǎo le.', 'Los materiales ya están preparados.'],
        ]),
      ],
    ),
    lesson(
      'm58-l2',
      'Arreglar la casa',
      'vocab',
      [
        ...drill('w-xiu-li'),
        ...drill('w-an-zhuang'),
        ...drill('w-she-ji'),
        ...drill('w-zhuang-xiu'),
        ...drill('w-shui-ni'),
        noteStep('n-hsk4-repair'),
        build('你能修理这个吗？', 'nǐ néng xiūlǐ zhège ma?', '¿Puedes arreglar esto?'),
        build('请安装新的水管。', 'qǐng ānzhuāng xīn de shuǐguǎn.', 'Instale la tubería nueva, por favor.'),
        build('这个设计很漂亮。', 'zhège shèjì hěn piàoliang.', 'Este diseño es muy bonito.'),
        build('我们下个月装修。', 'wǒmen xià ge yuè zhuāngxiū.', 'El mes que viene reformamos.'),
      ],
      [
        grammar('n-hsk4-repair', '修理, 安装, 设计, 装修 y 水泥: el oficial de confianza', [
          '修理 (xiūlǐ) es arreglar o reparar: 你能修理这个吗？ = "¿puedes arreglar esto?". 修 "reparar" + 理 "ordenar". Se 修理 aparatos, coches y muebles. Para una persona ("cuidar") se usa 照顾; para una relación, 维持. El 修理 es para cosas.',
          '安装 (ānzhuāng) es instalar: 请安装新的水管 = "instale la tubería nueva". 安 "colocar" + 装 "montar". Se instala electricidad, software (S-51) o muebles. La instalación es un proceso: primero medir, luego fijar.',
          '设计 (shèjì) es el diseño y diseñar: 这个设计很漂亮 = "este diseño es muy bonito". 设 "establecer" + 计 "plan". Diseñan arquitectos, ingenieros y también un jardín o una aplicación. Un buen 设计 se nota cuando no hay que retocarlo.',
          '装修 (zhuāngxiū) es reformar o decorar una vivienda: 我们下个月装修 = "el mes que viene reformamos". 装 "montar" + 修 "reparar". Es la obra de interior: suelos, paredes, cocina. Se hace en casa nueva o para renovar una vieja (旧房子).',
          '水泥 (shuǐní) es el cemento: 这里需要用水泥 = "aquí hace falta cemento". 水 "agua" + 泥 "barro". Se mezcla con arena y agua y fragua en horas. En un refugio, el 水泥 es lo que separa un muro de una promesa.',
          'Tip del Overseer: para arreglar una casa hacen falta tres cosas — un 设计 claro, 材料 y 工具 buenos, y un oficial que sepa 修理 sin romper. El 装修 no se termina nunca; se cierra por consenso, morador.',
        ], [
          ['你能修理这个吗？', 'nǐ néng xiūlǐ zhège ma?', '¿Puedes arreglar esto?'],
          ['这个设计很漂亮。', 'zhège shèjì hěn piàoliang.', 'Este diseño es muy bonito.'],
          ['我们下个月装修。', 'wǒmen xià ge yuè zhuāngxiū.', 'El mes que viene reformamos.'],
        ]),
      ],
    ),
    lesson(
      'm58-l3',
      'Auditoría del Sector 65',
      'review',
      [
        match('w-gong-cheng', 'w-jian-zhu', 'w-gong-ren', 'w-gong-ju'),
        match('w-xiu-li', 'w-an-zhuang', 'w-she-ji', 'w-zhuang-xiu'),
        { type: 'listen', entry: 'w-cai-liao' },
        { type: 'listen', entry: 'w-shui-ni' },
        dictate('w-gong-cheng'),
        dictate('w-an-zhuang'),
        typeP('w-gong-ju'),
        typeP('w-she-ji'),
        build('这个工程很大。', 'zhège gōngchéng hěn dà.', 'Esta obra es muy grande.'),
        build('你能修理这个吗？', 'nǐ néng xiūlǐ zhège ma?', '¿Puedes arreglar esto?'),
        ...practice('w-cai-liao'),
        ...practice('w-zhuang-xiu'),
        noteStep('n-hsk4-construction-fin'),
      ],
      [
        grammar('n-hsk4-construction-fin', 'CIERRE DEL SECTOR 65 · OBRA TERMINADA', [
          'Auditoría superada, morador. La obra queda en pie: 工程, 建筑, 工人, 工具 y 材料; y la casa arreglada: 修理, 安装, 设计, 装修 y 水泥.',
          'Ya puedes contratar un oficial sin gestos: explicar qué hay que 修理, pedir que se 安装, preguntar por el 设计 y el plazo del 装修. Vocabulario de obra y de confianza.',
          'Dos distinciones: 修理 es para objetos y 照顾 para personas; 建筑 es el edificio y 建筑师 el profesional. Y 工人 sí lleva 们: 工人们. El 工程师 firma; el 工人 construye.',
          'Consejo del Overseer: el refugio no se levanta con discursos, se levanta con 水泥 y buena mano. El próximo tramo baja al mercado: oficios de calle. ACCESO CONCEDIDO · SECTOR 65 REGISTRADO.',
        ], [
          ['这座建筑很老。', 'zhè zuò jiànzhù hěn lǎo.', 'Este edificio es muy antiguo.'],
          ['材料已经准备好了。', 'cáiliào yǐjīng zhǔnbèi hǎo le.', 'Los materiales ya están preparados.'],
          ['这个设计很漂亮。', 'zhège shèjì hěn piàoliang.', 'Este diseño es muy bonito.'],
        ]),
      ],
    ),
  ],
}
