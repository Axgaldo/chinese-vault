/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 39 · HSK 4 — TRABAJO Y ENTREVISTAS (módulo 1 · piloto)

   Primer tramo del nivel 4: buscar trabajo, presentarse a una entrevista y
   hablar de salario, horas y presión. Vocabulario de alta frecuencia del
   nivel 4; alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m32: VaultModule = {
  id: 'm32',
  hsk: 4,
  code: 'S-39',
  title: 'Trabajo y entrevistas',
  subtitle: 'primer tramo del nivel 4 · experiencia, salario y presión',
  entries: [
    e('w-jing-yan', '经验', 'jīngyàn', 'experiencia', '🧭'),
    e('w-mian-shi', '面试', 'miànshì', 'entrevista (de trabajo); entrevistar', '🗣️'),
    e('w-jian-li', '简历', 'jiǎnlì', 'currículum, CV', '📄'),
    e('w-zhao-pin', '招聘', 'zhāopìn', 'reclutar, contratar (la empresa)', '📢'),
    e('w-zhi-ye', '职业', 'zhíyè', 'profesión, ocupación', '💼'),
    e('w-gong-zi', '工资', 'gōngzī', 'salario, sueldo', '💰'),
    e('w-jia-ban', '加班', 'jiābān', 'hacer horas extra', '🌙', '加 = añadir · 班 = turno'),
    e('w-qing-jia', '请假', 'qǐngjià', 'pedir permiso (día libre)', '🙋', '请 = pedir · 假 = permiso'),
    e('w-ze-ren', '责任', 'zérèn', 'responsabilidad', '🛡️'),
    e('w-ya-li', '压力', 'yālì', 'presión, estrés', '🌡️'),
  ],
  lessons: [
    lesson(
      'm32-l1',
      'La entrevista',
      'vocab',
      [
        ...drill('w-jing-yan'),
        ...drill('w-mian-shi'),
        ...drill('w-jian-li'),
        ...drill('w-zhao-pin'),
        ...drill('w-zhi-ye'),
        noteStep('n-hsk4-job'),
        build('我有三年的工作经验。', 'wǒ yǒu sān nián de gōngzuò jīngyàn.', 'Tengo tres años de experiencia laboral.'),
        build('明天我有一个面试。', 'míngtiān wǒ yǒu yí ge miànshì.', 'Mañana tengo una entrevista.'),
        build('这是我的简历。', 'zhè shì wǒ de jiǎnlì.', 'Este es mi currículum.'),
      ],
      [
        grammar('n-hsk4-job', '经验, 面试 y 简历: el expediente del candidato', [
          '经验 (jīngyàn) es la experiencia acumulada — lo que el refugio no regala. Se cuenta con 年 o se posee con 有: 有经验 = "tener experiencia", 三年的工作经验 = "tres años de experiencia laboral". En chino no hace falta plural: 经验 ya cubre toda la mochila. Y su opuesto se marca con 没有, no con 不: ✗不经验 · ✓没有经验.',
          '面试 (miànshì) es la entrevista cara a cara: 面 "cara" + 试 "probar". Funciona como sustantivo (一个面试) y como verbo (明天面试他 = "mañana lo entrevisto"). El molde del candidato: 我有一个面试 = "tengo una entrevista" (con 有 existencial, S-05). La persona que entrevista es el 面试官, pero esa ficha llegará más adelante.',
          '简历 (jiǎnlì) es el currículum: 简 "breve" + 历 "trayectoria". Se cuenta con 份 (S-15): 一份简历 = "un currículum". Es el documento que abre la puerta antes de que nadie te vea la cara. Y 招聘 (zhāopìn) es la otra cara del proceso: la EMPRESA recluta, el candidato se presenta. 公司正在招聘人 = "la empresa está contratando gente" — el 正在 (S-14) marca la acción en curso.',
          '职业 (zhíyè) es la profesión como categoría: 你的职业是什么？ = "¿cuál es tu profesión?". No es lo mismo que 工作 (S-13): 工作 es el empleo concreto ("mi trabajo en el banco"), 职业 es la ocupación que te define ("mi profesión es profesora"). Preguntar por 职业 suena algo formal; en charla diaria se usa más 你做什么工作？',
          'Tip del Overseer: el protocolo de la entrevista es fijo — 简历 en la mano, 经验 en la boca, 面试 en la puerta y 职业 como respuesta final. Si dominas esas cuatro fichas, el expediente del candidato queda abierto, morador.',
        ], [
          ['我有三年的工作经验。', 'wǒ yǒu sān nián de gōngzuò jīngyàn.', 'Tengo tres años de experiencia laboral.'],
          ['明天我有一个面试。', 'míngtiān wǒ yǒu yí ge miànshì.', 'Mañana tengo una entrevista.'],
          ['公司正在招聘人。', 'gōngsī zhèngzài zhāopìn rén.', 'La empresa está contratando gente.'],
        ]),
      ],
    ),
    lesson(
      'm32-l2',
      'Salario y presión',
      'vocab',
      [
        ...drill('w-gong-zi'),
        ...drill('w-jia-ban'),
        ...drill('w-qing-jia'),
        ...drill('w-ze-ren'),
        ...drill('w-ya-li'),
        noteStep('n-hsk4-pay'),
        build('这份工作工资很高。', 'zhè fèn gōngzuò gōngzī hěn gāo.', 'Este trabajo tiene un salario muy alto.'),
        build('他今天加班。', 'tā jīntiān jiābān.', 'Él hoy hace horas extra.'),
        build('我想请假一天。', 'wǒ xiǎng qǐngjià yì tiān.', 'Quiero pedir un día libre.'),
        build('这是你的责任。', 'zhè shì nǐ de zérèn.', 'Esta es tu responsabilidad.'),
      ],
      [
        grammar('n-hsk4-pay', '工资, 加班, 请假, 责任 y 压力: el día a día del puesto', [
          '工资 (gōngzī) es el salario: 工资高 = "el sueldo es alto", 工资不高 = "no es alto". Se pregunta 工资多少？ (S-03) sin rodeos. Ojo: 工资 es el dinero periódico del trabajo; para el precio de una cosa se usa otra palabra (价钱), nunca 工资.',
          '加班 (jiābān) es un verbo-objeto: 加 "añadir" + 班 "turno". Por eso sus piezas se separan: 加了一天班 = "hice un día de horas extra". El molde básico: 今天加班 = "hoy hago horas extra"; 有时候要加班 = "a veces hay que hacer horas extra". La partícula 要 marca obligación, no deseo.',
          '请假 (qǐngjià) es otro verbo-objeto: 请 "pedir" + 假 "permiso". 我想请假一天 = "quiero pedir un día libre" (el 一天 va DETRÁS del verbo). Su opuesto cotidiano es 上班 ("ir a trabajar"), y la negación va delante del verbo entero: 今天不请假 = "hoy no pido permiso".',
          '责任 (zérèn) es la responsabilidad: 有责任 = "tener responsabilidad", 这是我的责任 = "esta es mi responsabilidad". También se oye 负责任 ("ser responsable"), pero esa ficha llega más tarde. 压力 (yālì) es la presión: 工作压力很大 = "la presión del trabajo es grande". El adjetivo 大 (S-03) es el que mide la presión; no se dice ✗压力很高.',
          'Tip del Overseer: el parte diario del morador trabajador cabe en una línea — 工资 justo, 加班 frecuente, 请假 difícil, 责任 clara y 压力 grande. Si todo eso aparece en la misma frase, ya sabes describir media oficina. 加油, morador.',
        ], [
          ['这份工作工资很高。', 'zhè fèn gōngzuò gōngzī hěn gāo.', 'Este trabajo tiene un salario muy alto.'],
          ['他今天加班。', 'tā jīntiān jiābān.', 'Él hoy hace horas extra.'],
          ['我想请假一天。', 'wǒ xiǎng qǐngjià yì tiān.', 'Quiero pedir un día libre.'],
          ['工作压力很大。', 'gōngzuò yālì hěn dà.', 'La presión del trabajo es grande.'],
        ]),
      ],
    ),
    lesson(
      'm32-l3',
      'Auditoría del Sector 39',
      'review',
      [
        match('w-jing-yan', 'w-mian-shi', 'w-jian-li', 'w-zhao-pin'),
        match('w-gong-zi', 'w-jia-ban', 'w-qing-jia', 'w-ya-li'),
        { type: 'listen', entry: 'w-zhi-ye' },
        { type: 'listen', entry: 'w-ze-ren' },
        dictate('w-mian-shi'),
        dictate('w-gong-zi'),
        typeP('w-jing-yan'),
        typeP('w-qing-jia'),
        build('明天我有一个面试。', 'míngtiān wǒ yǒu yí ge miànshì.', 'Mañana tengo una entrevista.'),
        build('我有经验，也有责任。', 'wǒ yǒu jīngyàn, yě yǒu zérèn.', 'Tengo experiencia y también responsabilidad.'),
        ...practice('w-jian-li'),
        ...practice('w-jia-ban'),
        noteStep('n-hsk4-fin'),
      ],
      [
        grammar('n-hsk4-fin', 'CIERRE DEL TRAMO · PRIMER SECTOR HSK 4', [
          'Auditoría superada, morador. Has completado el primer tramo del nivel 4: el expediente del candidato (经验, 面试, 简历, 招聘, 职业) y el día a día del puesto (工资, 加班, 请假, 责任, 压力).',
          'Este sector es un PILOTO de alineación hacia el syllabus CTI HSK 3.0 vigente. El vocabulario es de alta frecuencia y encaja en el nivel 4, pero el inventario oficial aún debe verificarse y mapearse (docs/hsk-alignment.md). No es una certificación ni un nivel completo.',
          'Lo que ya puedes hacer: presentarte a una entrevista, hablar de tu experiencia y tu profesión, preguntar por el salario y describir las horas extra, los permisos y la presión. El siguiente tramo ampliará este mismo escenario antes de saltar a otro tema.',
          'Consejo del Overseer: no memorices fichas sueltas; hazlas trabajar juntas. 简历 → 面试 → 工资 → 加班 → 责任 es una historia completa, no cinco palabras. ACCESO CONCEDIDO · SECTOR 39 REGISTRADO.',
        ], [
          ['我有经验，也有责任。', 'wǒ yǒu jīngyàn, yě yǒu zérèn.', 'Tengo experiencia y también responsabilidad.'],
          ['工作压力很大。', 'gōngzuò yālì hěn dà.', 'La presión del trabajo es grande.'],
          ['我愿意学习。', 'wǒ yuànyì xuéxí.', 'Estoy dispuesto a aprender.'],
        ]),
      ],
    ),
  ],
}
