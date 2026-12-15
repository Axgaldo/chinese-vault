/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 62 · HSK 4 — ALIMENTACIÓN Y DIETA (módulo 24 · oleada 2)

   Tercer tramo de la oleada 2: qué comemos y cómo lo medimos.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m55: VaultModule = {
  id: 'm55',
  hsk: 4,
  code: 'S-62',
  title: 'Alimentación y dieta',
  subtitle: 'nutrientes, comidas y equilibrio · tercer tramo de la oleada 2',
  entries: [
    e('w-yin-shi', '饮食', 'yǐnshí', 'alimentación, dieta', '🍽️'),
    e('w-su-shi', '素食', 'sùshí', 'comida vegetariana, vegetarianismo', '🥗'),
    e('w-jian-fei', '减肥', 'jiǎnféi', 'adelgazar, perder peso', '⚖️'),
    e('w-re-liang', '热量', 'rèliàng', 'calorías, aporte calórico', '🔥'),
    e('w-wei-sheng-su', '维生素', 'wéishēngsù', 'vitamina', '🍊'),
    e('w-dan-bai-zhi', '蛋白质', 'dànbáizhì', 'proteína', '🥚'),
    e('w-zhi-fang', '脂肪', 'zhīfáng', 'grasa', '🧈'),
    e('w-zao-can', '早餐', 'zǎocān', 'desayuno', '🥣'),
    e('w-ling-shi', '零食', 'língshí', 'tentempié, snacks', '🍪'),
    e('w-yin-liao', '饮料', 'yǐnliào', 'bebida', '🥤'),
  ],
  lessons: [
    lesson(
      'm55-l1',
      'El régimen',
      'vocab',
      [
        ...drill('w-yin-shi'),
        ...drill('w-su-shi'),
        ...drill('w-jian-fei'),
        ...drill('w-re-liang'),
        ...drill('w-zhi-fang'),
        noteStep('n-hsk4-diet'),
        build('我的饮食很健康。', 'wǒ de yǐnshí hěn jiànkāng.', 'Mi alimentación es muy sana.'),
        build('她是素食者。', 'tā shì sùshízhě.', 'Ella es vegetariana.'),
        build('我想减肥。', 'wǒ xiǎng jiǎnféi.', 'Quiero adelgazar.'),
        build('这个菜热量很高。', 'zhège cài rèliàng hěn gāo.', 'Este plato tiene muchas calorías.'),
      ],
      [
        grammar('n-hsk4-diet', '饮食, 素食, 减肥, 热量 y 脂肪: el balance', [
          '饮食 (yǐnshí) es la alimentación como hábito: 我的饮食很健康 = "mi alimentación es muy sana". 饮 "beber" + 食 "comer". Cubre lo sólido y lo líquido, y el patrón, no el plato. 饮食习惯 es la rutina alimentaria.',
          '素食 (sùshí) es la comida vegetariana: 她是素食者 = "ella es vegetariana". 素 "vegetal/sencillo" + 食 "comida". 素食者 es la persona; 吃素 es el verbo ("ser vegetariano"). No confundir con 蔬菜 (S-13), que son solo las verduras.',
          '减肥 (jiǎnféi) es adelgazar: 我想减肥 = "quiero adelgazar". 减 "reducir" + 肥 "grasa". Verbo-objeto: 减了三公斤. Se hace con 饮食 y ejercicio, no con promesas de anuncio. Su opuesto es 增肥, poco deseado.',
          '热量 (rèliàng) son las calorías: 这个菜热量很高 = "este plato tiene muchas calorías". 热 "calor" + 量 "cantidad". Es energía medida, no moral: el cuerpo necesita 热量 para funcionar. El exceso se guarda como 脂肪.',
          '脂肪 (zhīfáng) es la grasa: 少吃脂肪 = "come menos grasa". 脂 "grasa" + 肪 "grasa animal". No toda es enemiga: protege órganos y transporta vitaminas. El problema es la cantidad y el tipo, no la palabra.',
          'Tip del Overseer: el balance se calcula, no se improvisa — 饮食 variada, poca 脂肪, 热量 ajustadas y movimiento. La 减肥 más rápida es la que no se recupera, morador.',
        ], [
          ['我的饮食很健康。', 'wǒ de yǐnshí hěn jiànkāng.', 'Mi alimentación es muy sana.'],
          ['我想减肥。', 'wǒ xiǎng jiǎnféi.', 'Quiero adelgazar.'],
          ['这个菜热量很高。', 'zhège cài rèliàng hěn gāo.', 'Este plato tiene muchas calorías.'],
        ]),
      ],
    ),
    lesson(
      'm55-l2',
      'Vitaminas y comidas',
      'vocab',
      [
        ...drill('w-wei-sheng-su'),
        ...drill('w-dan-bai-zhi'),
        ...drill('w-zao-can'),
        ...drill('w-ling-shi'),
        ...drill('w-yin-liao'),
        noteStep('n-hsk4-nutrients'),
        build('水果有维生素。', 'shuǐguǒ yǒu wéishēngsù.', 'La fruta tiene vitaminas.'),
        build('鸡蛋有很多蛋白质。', 'jīdàn yǒu hěn duō dànbáizhì.', 'Los huevos tienen mucha proteína.'),
        build('早餐很重要。', 'zǎocān hěn zhòngyào.', 'El desayuno es importante.'),
        build('不要吃太多零食。', 'bú yào chī tài duō língshí.', 'No comas demasiados snacks.'),
      ],
      [
        grammar('n-hsk4-nutrients', '维生素, 蛋白质, 早餐, 零食 y 饮料: el combustible', [
          '维生素 (wéishēngsù) son las vitaminas: 水果有维生素 = "la fruta tiene vitaminas". 维 "mantener" + 生 "vida" + 素 "elemento". Las hay en fruta y verdura; el exceso no compensa la falta de comida real.',
          '蛋白质 (dànbáizhì) es la proteína: 鸡蛋有很多蛋白质 = "los huevos tienen mucha proteína". 蛋白 "clara de huevo" + 质 "sustancia". Construye músculo y se encuentra en huevo, carne, pescado y legumbres. Sin ella, el cuerpo se desmonta.',
          '早餐 (zǎocān) es el desayuno: 早餐很重要 = "el desayuno es importante". 早 "temprano" + 餐 "comida". La serie completa es 早餐, 午餐 y 晚餐. Saltarse el 早餐 ahorra tiempo y cuesta energía.',
          '零食 (língshí) son los snacks o el picoteo: 不要吃太多零食 = "no comas demasiados snacks". 零 "suelto" + 食 "comida". Es comida fuera de horario, generalmente con mucho 热量 y poca 维生素. El enemigo silencioso de la 减肥.',
          '饮料 (yǐnliào) es la bebida: 我喜欢热饮料 = "me gustan las bebidas calientes". 饮 "beber" + 料 "producto". Incluye agua, té y refrescos; muchos refrescos llevan más azúcar que comida. El agua no es una 饮料 en la conversación: es agua.',
          'Tip del Overseer: el combustible diario se ordena en tres comidas y dos tentempiés. Si la 早餐 lleva 蛋白质, el día entero se sostiene mejor. La 饮料 más barata sigue siendo el agua, morador.',
        ], [
          ['水果有维生素。', 'shuǐguǒ yǒu wéishēngsù.', 'La fruta tiene vitaminas.'],
          ['早餐很重要。', 'zǎocān hěn zhòngyào.', 'El desayuno es importante.'],
          ['不要吃太多零食。', 'bú yào chī tài duō língshí.', 'No comas demasiados snacks.'],
        ]),
      ],
    ),
    lesson(
      'm55-l3',
      'Auditoría del Sector 62',
      'review',
      [
        match('w-yin-shi', 'w-su-shi', 'w-jian-fei', 'w-re-liang'),
        match('w-wei-sheng-su', 'w-dan-bai-zhi', 'w-zao-can', 'w-ling-shi'),
        { type: 'listen', entry: 'w-zhi-fang' },
        { type: 'listen', entry: 'w-yin-liao' },
        dictate('w-yin-shi'),
        dictate('w-zao-can'),
        typeP('w-jian-fei'),
        typeP('w-wei-sheng-su'),
        build('我想减肥。', 'wǒ xiǎng jiǎnféi.', 'Quiero adelgazar.'),
        build('早餐很重要。', 'zǎocān hěn zhòngyào.', 'El desayuno es importante.'),
        ...practice('w-re-liang'),
        ...practice('w-yin-liao'),
        noteStep('n-hsk4-diet-fin'),
      ],
      [
        grammar('n-hsk4-diet-fin', 'CIERRE DEL SECTOR 62 · DIETA EQUILIBRADA', [
          'Auditoría superada, morador. El balance queda calculado: 饮食, 素食, 减肥, 热量 y 脂肪; y el combustible diario: 维生素, 蛋白质, 早餐, 零食 y 饮料.',
          'Ya puedes hablar de comida sin quedarte en "me gusta": qué 热量 aporta, si tiene 蛋白质 o 维生素, si engorda por 脂肪 y cómo ordenar 早餐, comidas y 零食.',
          'Dos precisiones: 素食 es el régimen y 蔬菜 son las verduras; 减肥 es el objetivo y 脂肪 no es el enemigo, solo el exceso. La 热量 se gasta o se guarda, no desaparece.',
          'Consejo del Overseer: comer bien es la forma más barata de cuidar el refugio. El próximo tramo sale a la calle a hacer diligencias: correo, banco y oficinas. ACCESO CONCEDIDO · SECTOR 62 REGISTRADO.',
        ], [
          ['我的饮食很健康。', 'wǒ de yǐnshí hěn jiànkāng.', 'Mi alimentación es muy sana.'],
          ['鸡蛋有很多蛋白质。', 'jīdàn yǒu hěn duō dànbáizhì.', 'Los huevos tienen mucha proteína.'],
          ['不要吃太多零食。', 'bú yào chī tài duō língshí.', 'No comas demasiados snacks.'],
        ]),
      ],
    ),
  ],
}
