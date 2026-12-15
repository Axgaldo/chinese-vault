/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 67 · HSK 4 — RECICLAJE Y RESIDUOS (módulo 29 · oleada 2)

   Octavo tramo de la oleada 2: separar, reutilizar y cerrar el ciclo.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m60: VaultModule = {
  id: 'm60',
  hsk: 4,
  code: 'S-67',
  title: 'Reciclaje y residuos',
  subtitle: 'separar, reutilizar y cerrar el ciclo · octavo tramo de la oleada 2',
  entries: [
    e('w-hui-shou', '回收', 'huíshōu', 'reciclar, recogida', '♻️'),
    e('w-fen-lei', '分类', 'fēnlei', 'clasificar, clasificación', '🗂️'),
    e('w-su-liao', '塑料', 'sùliào', 'plástico', '🧴'),
    e('w-bo-li', '玻璃', 'bōli', 'vidrio', '🪟', 'li neutra: bōli'),
    e('w-jin-shu', '金属', 'jīnshǔ', 'metal', '⚙️'),
    e('w-huan-bao', '环保', 'huánbǎo', 'ecológico, protección del medio ambiente', '🌿'),
    e('w-xun-huan', '循环', 'xúnhuán', 'ciclo; circular, reciclar', '🔄'),
    e('w-bao-zhuang', '包装', 'bāozhuāng', 'embalaje, envase; empaquetar', '📦'),
    e('w-la-ji-tong', '垃圾桶', 'lājītǒng', 'cubo de basura', '🗑️'),
    e('w-zhi-zhang', '纸张', 'zhǐzhāng', 'papel (como material)', '📄'),
  ],
  lessons: [
    lesson(
      'm60-l1',
      'Separar',
      'vocab',
      [
        ...drill('w-hui-shou'),
        ...drill('w-fen-lei'),
        ...drill('w-su-liao'),
        ...drill('w-bo-li'),
        ...drill('w-jin-shu'),
        noteStep('n-hsk4-recycle'),
        build('垃圾要分类。', 'lājī yào fēnlei.', 'La basura hay que separarla.'),
        build('塑料可以回收。', 'sùliào kěyǐ huíshōu.', 'El plástico se puede reciclar.'),
        build('这个瓶子是玻璃的。', 'zhège píngzi shì bōli de.', 'Esta botella es de vidrio.'),
        build('金属不能乱扔。', 'jīnshǔ bù néng luàn rēng.', 'El metal no se tira por cualquier sitio.'),
      ],
      [
        grammar('n-hsk4-recycle', '回收, 分类, 塑料, 玻璃 y 金属: los cinco contenedores', [
          '回收 (huíshōu) es reciclar o la recogida: 塑料可以回收 = "el plástico se puede reciclar". 回 "volver" + 收 "recoger". Se reciclan materiales, no objetos enteros: se recicla el 塑料, el 玻璃, el 金属 y el 纸张. El 回收箱 es el contenedor.',
          '分类 (fēnlei) es clasificar: 垃圾要分类 = "la basura hay que separarla". 分 "separar" + 类 "categoría". En China es una política urbana con cuatro cubos: 可回收, 有害, 厨余 y 其他. Clasificar antes de tirar es el primer paso del 回收.',
          '塑料 (sùliào) es el plástico: 塑料可以回收 = "el plástico se puede reciclar". 塑 "modelar" + 料 "material". El 塑料袋 (bolsa) y la botella son los residuos más comunes. No todo el 塑料 es reciclable; el que no, tarda siglos en desaparecer.',
          '玻璃 (bōli, con li NEUTRA) es el vidrio: 这个瓶子是玻璃的 = "esta botella es de vidrio". Se usa en 玻璃杯 (vaso), 玻璃窗 (ventana) y 玻璃瓶. En el contenedor va por color y sin tapa. Es infinitamente reciclable y peligroso si se rompe.',
          '金属 (jīnshǔ) es el metal: 金属不能乱扔 = "el metal no se tira por cualquier sitio". 金 "oro/metal" + 属 "categoría". Incluye aluminio (铝), hierro (铁) y cobre (铜). Se recicla casi todo y se paga por kilo en los puntos de 回收.',
          'Tip del Overseer: el reciclaje empieza antes del contenedor. Mira la etiqueta, lava el envase y sepáralo. El 回收 no es magia: es logística doméstica, morador.',
        ], [
          ['垃圾要分类。', 'lājī yào fēnlei.', 'La basura hay que separarla.'],
          ['塑料可以回收。', 'sùliào kěyǐ huíshōu.', 'El plástico se puede reciclar.'],
          ['这个瓶子是玻璃的。', 'zhège píngzi shì bōli de.', 'Esta botella es de vidrio.'],
        ]),
      ],
    ),
    lesson(
      'm60-l2',
      'Cerrar el ciclo',
      'vocab',
      [
        ...drill('w-huan-bao'),
        ...drill('w-xun-huan'),
        ...drill('w-bao-zhuang'),
        ...drill('w-la-ji-tong'),
        ...drill('w-zhi-zhang'),
        noteStep('n-hsk4-green2'),
        build('我们要买环保的产品。', 'wǒmen yào mǎi huánbǎo de chǎnpǐn.', 'Tenemos que comprar productos ecológicos.'),
        build('这是循环利用。', 'zhè shì xúnhuán lìyòng.', 'Esto es aprovechamiento circular.'),
        build('包装太多了。', 'bāozhuāng tài duō le.', 'Hay demasiado embalaje.'),
        build('纸张也可以回收。', 'zhǐzhāng yě kěyǐ huíshōu.', 'El papel también se puede reciclar.'),
      ],
      [
        grammar('n-hsk4-green2', '环保, 循环, 包装, 垃圾桶 y 纸张: la economía circular', [
          '环保 (huánbǎo) es ecológico, la protección del medio ambiente: 我们要买环保的产品 = "tenemos que comprar productos ecológicos". 环 "ambiente" + 保 "proteger" (la 保 de 保护, S-45). Es adjetivo y abreviatura de 环境保护. Un producto 环保 usa menos 包装 y dura más.',
          '循环 (xúnhuán) es el ciclo y lo circular: 这是循环利用 = "esto es aprovechamiento circular". 循 "seguir" + 环 "anillo". 循环利用 es reutilizar lo que aún sirve (la botella como maceta); 回收 es devolverlo al proceso industrial. El ciclo ideal no tiene 垃圾.',
          '包装 (bāozhuāng) es el embalaje y empaquetar: 包装太多了 = "hay demasiado embalaje". 包 "envolver" + 装 "cargar". Un regalo lleva 包装; la comida rápida, 一次性 包装 (un solo uso). El exceso de 包装 es el residuo que menos se ve y más se produce.',
          '垃圾桶 (lājītǒng) es el cubo de basura: 垃圾桶在哪里？ = "¿dónde está el cubo de basura?". 垃圾 "basura" (S-45) + 桶 "cubo". Se cuenta con 个. En una ciudad limpia, el 垃圾桶 está a menos de una manzana; en el refugio, en cada pasillo.',
          '纸张 (zhǐzhāng) es el papel como material: 纸张也可以回收 = "el papel también se puede reciclar". 纸 "papel" + 张 "hoja" (el clasificador). 一张纸 es una hoja; 纸张 es el material en bloque. La 纸 is contable por hojas; la 纸张, incontable.',
          'Tip del Overseer: el ciclo se cierra con tres gestos — comprar con menos 包装, 循环 lo que sirve y 回收 lo que ya no. El 垃圾桶 es el último recurso, no el primero.  reduce, reutiliza, morador.',
        ], [
          ['我们要买环保的产品。', 'wǒmen yào mǎi huánbǎo de chǎnpǐn.', 'Tenemos que comprar productos ecológicos.'],
          ['这是循环利用。', 'zhè shì xúnhuán lìyòng.', 'Esto es aprovechamiento circular.'],
          ['包装太多了。', 'bāozhuāng tài duō le.', 'Hay demasiado embalaje.'],
        ]),
      ],
    ),
    lesson(
      'm60-l3',
      'Auditoría del Sector 67',
      'review',
      [
        match('w-hui-shou', 'w-fen-lei', 'w-su-liao', 'w-bo-li'),
        match('w-huan-bao', 'w-xun-huan', 'w-bao-zhuang', 'w-la-ji-tong'),
        { type: 'listen', entry: 'w-jin-shu' },
        { type: 'listen', entry: 'w-zhi-zhang' },
        dictate('w-hui-shou'),
        dictate('w-su-liao'),
        typeP('w-fen-lei'),
        typeP('w-bo-li'),
        build('垃圾要分类。', 'lājī yào fēnlei.', 'La basura hay que separarla.'),
        build('纸张也可以回收。', 'zhǐzhāng yě kěyǐ huíshōu.', 'El papel también se puede reciclar.'),
        ...practice('w-jin-shu'),
        ...practice('w-huan-bao'),
        noteStep('n-hsk4-recycle-fin'),
      ],
      [
        grammar('n-hsk4-recycle-fin', 'CIERRE DEL SECTOR 67 · CICLO CERRADO', [
          'Auditoría superada, morador. Los contenedores quedan ordenados: 回收, 分类, 塑料, 玻璃 y 金属; y la economía circular: 环保, 循环, 包装, 垃圾桶 y 纸张.',
          'Ya puedes separar la basura sin dudar y defender por qué: qué material se 回收, cómo se 分类, cuánto 包装 sobra y por qué 循环利用 es mejor que tirar.',
          'Tres precisiones: 纸 es la hoja contable (一张纸); 纸张 es el material incontable. 循环利用 es reutilizar; 回收 es devolver al proceso. Y 环保 es adjetivo y sustantivo a la vez.',
          'Consejo del Overseer: el residuo que no generas no hay que reciclarlo. El próximo tramo habla de convivencia y comunidad. ACCESO CONCEDIDO · SECTOR 67 REGISTRADO.',
        ], [
          ['塑料可以回收。', 'sùliào kěyǐ huíshōu.', 'El plástico se puede reciclar.'],
          ['包装太多了。', 'bāozhuāng tài duō le.', 'Hay demasiado embalaje.'],
          ['我们要买环保的产品。', 'wǒmen yào mǎi huánbǎo de chǎnpǐn.', 'Tenemos que comprar productos ecológicos.'],
        ]),
      ],
    ),
  ],
}
