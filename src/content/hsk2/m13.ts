/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 15 · HSK 2 — MESA DEL COMEDOR (módulo 3/15)

   Comida ampliada con el mecanismo estrella del sector: el chino COMPOSICIONA
   significados (牛+肉, 鸡+蛋, 蛋+糕). Las tres comidas del día actúan como
   adverbios desnudos y 甜/酸 opinan por el molde SUJETO + 很 + ADJETIVO
   que ya traes del Sector 9.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m13: VaultModule = {
  id: 'm13',
  hsk: 2,
  code: 'S-15',
  title: 'Mesa del Comedor',
  subtitle: 'Comida ampliada: del huevo a la tarta, y el sabor de todo',
  entries: [
    e('w-ji-dan', '鸡蛋', 'jīdàn', 'huevo', '🥚', 'jī = gallina · dàn = huevo'),
    e('w-dan-gao', '蛋糕', 'dàngāo', 'tarta, pastel', '🎂', 'dàn = huevo · gāo = pastel'),
    e('w-niu-rou', '牛肉', 'niúròu', 'carne de vaca', '🥩', 'niú = vaca · ròu = carne'),
    e('w-yang-rou', '羊肉', 'yángròu', 'carne de cordero', '🍢', 'yáng = cordero · ròu = carne'),
    e('w-shu-cai', '蔬菜', 'shūcài', 'verduras', '🥦'),
    e('w-tang1', '汤', 'tāng', 'sopa', '🍲'),
    e('w-zao-fan', '早饭', 'zǎofàn', 'desayuno', '🌅', 'zǎo = mañana · fàn = comida'),
    e('w-zhong-fan', '午饭', 'wǔfàn', 'almuerzo', '☀️', 'wǔ = mediodía · fàn = comida'),
    e('w-wan-fan', '晚饭', 'wǎnfàn', 'cena', '🌙', 'wǎn = tarde-noche · fàn = comida'),
    e('w-wei-dao', '味道', 'wèidao', 'sabor', '👅', 'la segunda sílaba va sin tono'),
    e('w-tian2', '甜', 'tián', 'dulce', '🍬'),
    e('w-suan1', '酸', 'suān', 'ácido', '🍋'),
    e('w-hao-chi', '好吃', 'hǎochī', 'estar rico, sabroso', '😋'),
  ],
  lessons: [
    lesson(
      'm13-l1',
      'Del huevo a la tarta',
      'vocab',
      [
        ...drill('w-ji-dan'),
        ...drill('w-dan-gao'),
        ...drill('w-shu-cai'),
        ...drill('w-tang1'),
        noteStep('n-dan'),
        build('我吃鸡蛋。', 'wǒ chī jīdàn.', 'Como huevo.'),
        build('我喜欢吃蔬菜。', 'wǒ xǐhuan chī shūcài.', 'Me gusta comer verduras.'),
      ],
      [
        grammar('n-dan', '鸡蛋, 蛋糕, 蔬菜 y 汤', [
          '鸡蛋 (jīdàn) es huevo; 蛋糕 (dàngāo), tarta/pastel. El carácter 蛋 aparece en las dos palabras, pero el compuesto completo determina su significado.',
          '蔬菜 (shūcài) significa verduras y 汤 (tāng), sopa. Practica los alimentos junto al verbo: 吃鸡蛋, 吃蔬菜, 喝汤.',
        ], [
          ['我吃鸡蛋。', 'wǒ chī jīdàn.', 'Como huevo.'],
          ['我喜欢吃蔬菜。', 'wǒ xǐhuan chī shūcài.', 'Me gusta comer verduras.'],
          ['我喝汤。', 'wǒ hē tāng.', 'Bebo sopa.'],
        ]),
      ],
    ),
    lesson(
      'm13-l1b',
      'Carne y combinaciones',
      'vocab',
      [
        ...practice('w-ji-rou'),
        ...drill('w-niu-rou'),
        ...drill('w-yang-rou'),
        noteStep('n-rou'),
        build('我不吃羊肉。', 'wǒ bù chī yángròu.', 'No como cordero.'),
        build('牛肉很好吃。', 'niúròu hěn hǎochī.', 'La ternera está muy rica.'),
        build('鸡肉和牛肉，我喜欢牛肉。', 'jīròu hé niúròu, wǒ xǐhuan niúròu.', 'Pollo y ternera: me gusta la ternera.'),
      ],
      [
        grammar('n-rou', '肉: nombres de carnes', [
          'Los nombres de algunas carnes combinan el animal con 肉 (ròu, carne): 牛肉 (niúròu) = carne de vaca/ternera; 羊肉 (yángròu) = carne de cordero; 鸡肉 (jīròu) = carne de pollo.',
          'Los componentes ayudan a recordar el compuesto, pero no siempre permiten deducir por sí solos su significado exacto. Aprende cada palabra dentro de una frase y fíjate en el carácter compartido 肉.',
        ], [
          ['我不吃羊肉。', 'wǒ bù chī yángròu.', 'No como carne de cordero.'],
          ['牛肉很好吃。', 'niúròu hěn hǎochī.', 'La carne de vaca está muy buena.'],
          ['鸡肉和牛肉，我喜欢牛肉。', 'jīròu hé niúròu, wǒ xǐhuan niúròu.', 'Pollo y ternera: me gusta la ternera.'],
        ]),
      ],
    ),
    lesson(
      'm13-l2',
      'Las tres comidas',
      'grammar',
      [
        ...drill('w-zao-fan'),
        ...drill('w-zhong-fan'),
        ...drill('w-wan-fan'),
        noteStep('n-zaozhongwan'),
        build('早饭我吃鸡蛋。', 'zǎofàn wǒ chī jīdàn.', 'Para desayunar, como huevos.'),
        build('午饭以后，我工作。', 'wǔfàn yǐhòu, wǒ gōngzuò.', 'Después de almorzar, trabajo.'),
      ],
      [
        grammar('n-zaozhongwan', 'Las tres comidas: el tiempo entra desnudo', [
          '早饭, 午饭 y 晚饭 son los tres turnos del comedor del refugio: 早 (zǎo, la mañana), 午 (wǔ, el mediodía) y 晚 (wǎn, la tarde-noche), cada uno rematado con 饭 (fàn, la comida). Cambia la hora, no el molde: las tres son "la comida de X".',
          'A) LA PALABRA DE TIEMPO VA DESNUDA: 早饭 puede entrar en la frase SIN preposición y convertirse en adorno: 早饭我吃鸡蛋 (zǎofàn wǒ chī jīdàn) = "para desayunar, yo como huevos". También vale pegada al sujeto: 我早饭吃鸡蛋. El inglés necesita chapa: "FOR breakfast". El chino, no: la palabra de tiempo se coloca y ya manda.',
          'B) LA POSICIÓN PREFERIDA: el chino ordena la frase de lo conocido a lo nuevo: el tiempo (más viejo que la noticia) abre o se pega al sujeto, el verbo remata. ✗吃鸡蛋我早饭 no existe: el tiempo no se cuelga al final como un abrigo suelto.',
          'C) 饭 NO ES SOLO "ARROZ": 饭 nació significando "arroz cocido" y de ahí pasó a "comida" en general. Por eso 吃饭 (chīfàn, del Sector 13) es "comer" a secas, y 早饭 es "la comida de la mañana". El arroz es tan central en el refugio que acabó nombrando el acto entero de comer.',
          'D) EL MOLDE SE REPITE CON 以后: como cualquier palabra de tiempo, las comidas enganchan con 以后 (yǐhòu): 午饭以后，我工作 = "después de almorzar, trabajo". Ancla + etiqueta temporal, sin preposición: el mecanismo del Sector 13 aplicado a tu estómago.',
          'Tip del Overseer: planifica el día como el supervisor del comedor: primero anuncia el TURNO (早饭 / 午饭 / 晚饭), luego quién hace qué. El chino siempre paga con tiempo y cobra con noticias.',
        ], [
          ['早饭我吃鸡蛋。', 'zǎofàn wǒ chī jīdàn.', 'Para desayunar, como huevos.'],
          ['我午饭吃蔬菜。', 'wǒ wǔfàn chī shūcài.', 'Como verduras en el almuerzo.'],
          ['晚饭以后，我学习。', 'wǎnfàn yǐhòu, wǒ xuéxí.', 'Después de cenar, estudio.'],
        ]),
      ],
    ),
    lesson(
      'm13-l3',
      'El sabor de las cosas',
      'vocab',
      [
        ...drill('w-wei-dao'),
        ...drill('w-tian2'),
        ...drill('w-suan1'),
        ...drill('w-hao-chi'),
        ...practice('w-ji-dan'),
        ...practice('w-tang1'),
        noteStep('n-wei'),
        build('这个蛋糕很甜。', 'zhè ge dàngāo hěn tián.', 'Esta tarta está muy dulce.'),
        build('我觉得汤有点儿酸。', 'wǒ juéde tāng yǒudiǎnr suān.', 'La sopa está un poco ácida, me parece.'),
      ],
      [
        grammar('n-wei', '甜 y 酸: el sabor opina por el molde del Sector 9', [
          'Para hablar del sabor no necesitas gramática nueva: necesitas el molde que ya traes — SUJETO + 很 + ADJETIVO, con el adjetivo haciendo de verbo ("el adjetivo ES el verbo", Sector 9). 这个蛋糕很甜 = "esta tarta está muy dulce". Sin ser, sin estar: el adjetivo plantado como una antena.',
          'A) EL ERROR NÚMERO UNO: meter 是. El español grita "ESTÁ dulce" y las manos escriben 是. Pero 是 solo une dos NOMBRES (A es B: 我是学生). Con un adjetivo, la frase queda rota: ✗这个蛋糕是甜 / ✓这个蛋糕很甜. Y el 很 no es decoración: un adjetivo pelado al final suena a comparación ("dulce... ¿respecto a qué?"), así que 很 va pegado por costumbre.',
          'B) 味道 ES EL PARAGUAS: 味道 (wèidao) es "el sabor" como concepto: 汤的味道很好 = "el sabor de la sopa es buenísimo" — literalmente "la sopa su-sabor es bueno", el mismo 的 posesivo de siempre. Pregunta por él y el cocinero del refugio responde con un adjetivo: 甜 (dulce), 酸 (ácido) o la palabra mágica 很好 ("rico").',
          'C) Y SI ES OPINIÓN, SE DECLARA: 觉得 (juéde, "me parece") marca que la frase es TU lectura del mundo: 我觉得汤有点儿酸 = "la sopa está un pelín ácida... para mí". 有点儿 (yǒudiǎnr, "un pelín") llega a fondo en el Sector 17; quédate con que la sopa ácida sale con cara de sospecha. El sabor es del plato; el juicio es tuyo.',
          '好吃 (hǎochī) significa "estar rico/sabroso": 牛肉很好吃 = "la ternera está muy rica". Para elogiar la comida también puedes decir 味道很好 ("tiene muy buen sabor").',
        ], [
          ['这个蛋糕很甜。', 'zhè ge dàngāo hěn tián.', 'Esta tarta está muy dulce.'],
          ['我觉得汤有点儿酸。', 'wǒ juéde tāng yǒudiǎnr suān.', 'La sopa está un pelín ácida, me parece.'],
          ['汤的味道很好。', 'tāng de wèidao hěn hǎo.', 'La sopa tiene muy buen sabor.'],
          ['牛肉很好吃。', 'niúròu hěn hǎochī.', 'La ternera está muy rica.'],
        ]),
      ],
    ),
    lesson(
      'm13-l4',
      'Auditoría del Sector 15',
      'review',
      [
        match('w-ji-dan', 'w-dan-gao', 'w-ji-rou', 'w-niu-rou', 'w-yang-rou'),
        match('w-shu-cai', 'w-tang1', 'w-zao-fan', 'w-wan-fan'),
        { type: 'listen', entry: 'w-tian2' },
        { type: 'listen', entry: 'w-wei-dao' },
        dictate('w-dan-gao'),
        dictate('w-shu-cai'),
        typeP('w-wei-dao'),
        build('我早饭吃鸡蛋。', 'wǒ zǎofàn chī jīdàn.', 'Desayuno huevos.'),
        build('这个蛋糕很甜。', 'zhè ge dàngāo hěn tián.', 'Esta tarta está muy dulce.'),
        ...practice('w-zhong-fan'),
      ],
    ),
  ],
}
