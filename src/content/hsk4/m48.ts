/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 55 · HSK 4 — CULTURAS Y COSTUMBRES (módulo 17 · piloto)

   Decimoséptimo tramo del nivel 4: tradiciones, etiqueta y viajeros.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m48: VaultModule = {
  id: 'm48',
  hsk: 4,
  code: 'S-55',
  title: 'Culturas y costumbres',
  subtitle: 'tradiciones, etiqueta y viajeros · decimoséptimo tramo del nivel 4',
  entries: [
    e('w-chuan-tong', '传统', 'chuántǒng', 'tradición, tradicional', '🧧'),
    e('w-min-zu', '民族', 'mínzú', 'etnia, pueblo, nación', '🌏'),
    e('w-wai-guo', '外国', 'wàiguó', 'extranjero, país extranjero', '🌍'),
    e('w-guo-ji', '国际', 'guójì', 'internacional', '✈️'),
    e('w-jiao-liu', '交流', 'jiāoliú', 'intercambiar, intercambio', '🔁'),
    e('w-feng-su', '风俗', 'fēngsú', 'costumbres, usos populares', '🎎'),
    e('w-li-yi', '礼仪', 'lǐyí', 'etiqueta, protocolo', '🙇'),
    e('w-zong-jiao', '宗教', 'zōngjiào', 'religión', '🛕'),
    e('w-yi-min', '移民', 'yímín', 'emigrar, inmigrante', '🧳'),
    e('w-you-ke', '游客', 'yóukè', 'turista', '📷'),
  ],
  lessons: [
    lesson(
      'm48-l1',
      'Culturas',
      'vocab',
      [
        ...drill('w-chuan-tong'),
        ...drill('w-min-zu'),
        ...drill('w-wai-guo'),
        ...drill('w-guo-ji'),
        ...drill('w-yi-min'),
        noteStep('n-hsk4-culture'),
        build('中国有很长的传统。', 'zhōngguó yǒu hěn cháng de chuántǒng.', 'China tiene una tradición muy larga.'),
        build('中国有很多民族。', 'zhōngguó yǒu hěn duō mínzú.', 'En China hay muchas etnias.'),
        build('我们是外国人。', 'wǒmen shì wàiguó rén.', 'Somos extranjeros.'),
        build('这是国际机场。', 'zhè shì guójì jīchǎng.', 'Este es un aeropuerto internacional.'),
      ],
      [
        grammar('n-hsk4-culture', '传统, 民族, 外国, 国际 y 移民: el mapa humano', [
          '传统 (chuántǒng) es la tradición y lo tradicional: 中国有很长的传统 = "China tiene una tradición muy larga". 传 "transmitir" + 统 "sistema". Es lo que pasa de generación en generación sin que nadie lo firme. Lo contrario es 现代 ("moderno").',
          '民族 (mínzú) es la etnia o el pueblo: 中国有很多民族 = "en China hay muchas etnias". 民 "pueblo" + 族 "clan". China reconoce oficialmente 56 民族; el 汉族 es la mayoría. No confundir con 国家 (S-31): el 国家 es el Estado; el 民族, la comunidad cultural.',
          '外国 (wàiguó) es el país extranjero: 我们是外国人 = "somos extranjeros". 外 "fuera" + 国 "país". El plural no cambia: 外国人 sirve para uno o para muchos. Su opuesto es 本国 ("el propio país").',
          '国际 (guójì) es internacional: 这是国际机场 = "este es un aeropuerto internacional". 国 "país" + 际 "entre". Se usa en 国际学校, 国际贸易 y 国际关系. Es el adjetivo de lo que cruza fronteras, no de lo que está fuera.',
          '移民 (yímín) es emigrar y el inmigrante: 他们移民到了加拿大 = "emigraron a Canadá". 移 "trasladar" + 民 "pueblo/persona". Como sustantivo, 移民 es la persona que se ha mudado de país; como verbo, el acto. No confundir con 搬家 (S-41), que es mudarse de casa.',
          'Tip del Overseer: el mapa humano tiene cinco capas — 国家 (el Estado), 民族 (el pueblo), 传统 (la herencia), 外国 (lo de fuera) e 移民 (quien cruza). Ninguna cabe en una sola palabra, morador.',
        ], [
          ['中国有很长的传统。', 'zhōngguó yǒu hěn cháng de chuántǒng.', 'China tiene una tradición muy larga.'],
          ['中国有很多民族。', 'zhōngguó yǒu hěn duō mínzú.', 'En China hay muchas etnias.'],
          ['这是国际机场。', 'zhè shì guójì jīchǎng.', 'Este es un aeropuerto internacional.'],
        ]),
      ],
    ),
    lesson(
      'm48-l2',
      'Costumbres',
      'vocab',
      [
        ...drill('w-jiao-liu'),
        ...drill('w-feng-su'),
        ...drill('w-li-yi'),
        ...drill('w-zong-jiao'),
        ...drill('w-you-ke'),
        noteStep('n-hsk4-customs'),
        build('我们要尊重风俗。', 'wǒmen yào zūnzhòng fēngsú.', 'Tenemos que respetar las costumbres.'),
        build('这里的礼仪不一样。', 'zhèlǐ de lǐyí bù yíyàng.', 'La etiqueta aquí es distinta.'),
        build('很多游客来这里。', 'hěn duō yóukè lái zhèlǐ.', 'Muchos turistas vienen aquí.'),
        build('我们在交流文化。', 'wǒmen zài jiāoliú wénhuà.', 'Estamos intercambiando cultura.'),
      ],
      [
        grammar('n-hsk4-customs', '交流, 风俗, 礼仪, 宗教 y 游客: el protocolo cultural', [
          '交流 (jiāoliú) es intercambiar, el intercambio: 我们在交流文化 = "estamos intercambiando cultura". 交 "entregar" + 流 "fluir". Vale para ideas, experiencias y alumnos (交换生 es el estudiante de intercambio). Es bidireccional: si solo habla uno, no hay 交流.',
          '风俗 (fēngsú) son las costumbres populares: 我们要尊重风俗 = "tenemos que respetar las costumbres". 风 "viento/costumbre" + 俗 "popular". Es lo que hace la gente sin preguntarse por qué: la comida del Año Nuevo, los colores de la boda. 习惯 (S-37) es el hábito personal; 风俗, el colectivo.',
          '礼仪 (lǐyí) es la etiqueta o el protocolo: 这里的礼仪不一样 = "la etiqueta aquí es distinta". 礼 "rito/cortesía" + 仪 "ceremonia". Cubre cómo saludar, cómo entregar una tarjeta y cómo sentarse a la mesa. Ignorarla no es delito; solo cierra puertas.',
          '宗教 (zōngjiào) es la religión: 宗教自由是重要的 = "la libertad religiosa es importante". 宗 "linaje/doctrina" + 教 "enseñanza". Las grandes son 佛教, 基督教 e 伊斯兰教. Se respeta igual que el 风俗: sin bromas y sin zapatos en el templo.',
          '游客 (yóukè) es el turista: 很多游客来这里 = "muchos turistas vienen aquí". 游 "viajar" + 客 "huésped". El 游客 visita; el 旅客 viaja por trabajo; el 移民 se queda. Tres formas de estar fuera de casa.',
          'Tip del Overseer: el protocolo cultural se resume en dos reglas — observar antes de actuar y preguntar antes de suponer. Con 交流, 风俗, 礼仪 y 宗教, la única falta grave es la prisa, morador.',
        ], [
          ['我们要尊重风俗。', 'wǒmen yào zūnzhòng fēngsú.', 'Tenemos que respetar las costumbres.'],
          ['这里的礼仪不一样。', 'zhèlǐ de lǐyí bù yíyàng.', 'La etiqueta aquí es distinta.'],
          ['我们在交流文化。', 'wǒmen zài jiāoliú wénhuà.', 'Estamos intercambiando cultura.'],
        ]),
      ],
    ),
    lesson(
      'm48-l3',
      'Auditoría del Sector 55',
      'review',
      [
        match('w-chuan-tong', 'w-min-zu', 'w-wai-guo', 'w-guo-ji'),
        match('w-feng-su', 'w-li-yi', 'w-zong-jiao', 'w-you-ke'),
        { type: 'listen', entry: 'w-jiao-liu' },
        { type: 'listen', entry: 'w-yi-min' },
        dictate('w-chuan-tong'),
        dictate('w-wai-guo'),
        typeP('w-min-zu'),
        typeP('w-li-yi'),
        build('中国有很多民族。', 'zhōngguó yǒu hěn duō mínzú.', 'En China hay muchas etnias.'),
        build('我们要尊重风俗。', 'wǒmen yào zūnzhòng fēngsú.', 'Tenemos que respetar las costumbres.'),
        ...practice('w-guo-ji'),
        ...practice('w-you-ke'),
        noteStep('n-hsk4-culture-fin'),
      ],
      [
        grammar('n-hsk4-culture-fin', 'CIERRE DEL SECTOR 55 · PASAPORTE CULTURAL', [
          'Auditoría superada, morador. El mapa humano queda completo: 传统, 民族, 外国, 国际 y 移民; y el protocolo cultural: 交流, 风俗, 礼仪, 宗教 y 游客.',
          'Ya puedes hablar de un país sin tópicos: qué 传统 conserva, qué 民族 lo forman, qué 风俗 sorprenden y qué 礼仪 conviene no romper. Y distinguir al 游客 del 移民.',
          'Los pares que no se mezclan: 国家 / 民族, 习惯 / 风俗 y 交流 / 交换. El primero es Estado; el segundo, pueblo. Uno es personal; el otro, colectivo. Y solo hay 交流 si hablan los dos.',
          'Consejo del Overseer: la cultura no se visita, se practica. El próximo tramo entra en el terreno de la ley y los derechos. ACCESO CONCEDIDO · SECTOR 55 REGISTRADO.',
        ], [
          ['中国有很长的传统。', 'zhōngguó yǒu hěn cháng de chuántǒng.', 'China tiene una tradición muy larga.'],
          ['这里的礼仪不一样。', 'zhèlǐ de lǐyí bù yíyàng.', 'La etiqueta aquí es distinta.'],
          ['我们在交流文化。', 'wǒmen zài jiāoliú wénhuà.', 'Estamos intercambiando cultura.'],
        ]),
      ],
    ),
  ],
}
