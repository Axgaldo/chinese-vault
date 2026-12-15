/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 59 · HSK 4 — AUDITORÍA DEL NIVEL 4 (módulo 21 · cierre del piloto)

   Cierre del pilotaje: repaso mezclado de S-39 a S-58 sin vocabulario nuevo.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m52: VaultModule = {
  id: 'm52',
  hsk: 4,
  code: 'S-59',
  title: 'Auditoría del nivel 4',
  subtitle: 'repaso general del piloto · sin vocabulario nuevo',
  entries: [],
  lessons: [
    lesson(
      'm52-l1',
      'Repaso: trabajo y oficina',
      'review',
      [
        match('w-jing-yan', 'w-mian-shi', 'w-jian-li', 'w-zhao-pin'),
        match('w-ying-pin', 'w-yuan-gong', 'w-bu-men', 'w-he-tong'),
        { type: 'listen', entry: 'w-gong-zi' },
        { type: 'listen', entry: 'w-lao-ban' },
        dictate('w-mian-shi'),
        dictate('w-he-tong'),
        typeP('w-jing-yan'),
        typeP('w-ying-pin'),
        build('明天我有一个面试。', 'míngtiān wǒ yǒu yí ge miànshì.', 'Mañana tengo una entrevista.'),
        build('这是我们的合同。', 'zhè shì wǒmen de hétong.', 'Este es nuestro contrato.'),
        ...practice('w-ya-li'),
        ...practice('w-kai-hui'),
        noteStep('n-hsk4-review-work'),
      ],
      [
        grammar('n-hsk4-review-work', 'REPASO · S-39 y S-40: el expediente laboral', [
          'La cadena completa del empleo: 招聘 (la empresa busca), 应聘 (tú te presentas), 简历 y 面试, luego 入职 y 合同. Al final, 辞职 o 退休 (S-50). Cada paso tiene su palabra y su documento.',
          'El dinero y el tiempo: 工资 es el salario, 加班 las horas extra, 请假 el día libre. Y la 责任 no se pide: se asume. Si algo falla, el 老板 mira el 报告 y el 部门 responde.',
          'Trampa de examen: 招聘 lo hace la empresa; 应聘 lo hace el candidato. Y 经理 es un cargo; 老板 es quien manda. No son sinónimos, aunque compartan pasillo, morador.',
        ], [
          ['明天我有一个面试。', 'míngtiān wǒ yǒu yí ge miànshì.', 'Mañana tengo una entrevista.'],
          ['我来应聘这个工作。', 'wǒ lái yìngpìn zhège gōngzuò.', 'Vengo a solicitar este trabajo.'],
          ['这是我们的合同。', 'zhè shì wǒmen de hétong.', 'Este es nuestro contrato.'],
        ]),
      ],
    ),
    lesson(
      'm52-l2',
      'Repaso: ciudad, estudios y salud',
      'review',
      [
        match('w-jiao-tong', 'w-du-che', 'w-ju-li', 'w-fang-xiang'),
        match('w-bi-ye', 'w-zhuan-ye', 'w-zhi-shi', 'w-lun-wen'),
        { type: 'listen', entry: 'w-shou-xu' },
        { type: 'listen', entry: 'w-hu-shi' },
        dictate('w-kuai-di'),
        dictate('w-guo-min'),
        typeP('w-xiao-qu'),
        typeP('w-jiang-xue-jin'),
        build('我家离公司很近。', 'wǒ jiā lí gōngsī hěn jìn.', 'Mi casa está muy cerca de la empresa.'),
        build('我的专业是中文。', 'wǒ de zhuānyè shì zhōngwén.', 'Mi especialidad es el chino.'),
        ...practice('w-bing-ren'),
        ...practice('w-zhi-liao'),
        noteStep('n-hsk4-review-city'),
      ],
      [
        grammar('n-hsk4-review-city', 'REPASO · S-41 a S-43: la vida urbana y el cuerpo', [
          'La ciudad se recorre con 交通, 堵车, 距离 y 方向. Los trámites son 手续 y se hacen en 小区, con 地址, 搬家 y 快递. Y siempre hay 排队. La 离 marca la distancia; la 距离 la mide.',
          'Los estudios tienen su propio calendario: 专业, 知识, 笔记, 讲座, 论文 y 奖学金, hasta 毕业 y el 硕士. El verbo clave es 通过: se aprueba un examen y se pasa a la siguiente puerta.',
          'La salud se describe con precisión: 病人, 护士, 咳嗽, 过敏, 打针, 治疗, 手术, 恢复, 营养 y 体重. El 医生 diagnostica; la 护士 ejecuta; el 病人 obedece. El cuerpo no negocia, morador.',
        ], [
          ['路上堵车了。', 'lù shang dǔchē le.', 'Ha habido un atasco en el camino.'],
          ['我通过了考试。', 'wǒ tōngguò le kǎoshì.', 'He aprobado el examen.'],
          ['我对药过敏。', 'wǒ duì yào guòmǐn.', 'Soy alérgico a la medicina.'],
        ]),
      ],
    ),
    lesson(
      'm52-l3',
      'Auditoría del Sector 59',
      'review',
      [
        match('w-xing-ge', 'w-pi-qi', 'w-you-mo', 'w-zi-xin'),
        match('w-yi-shu', 'w-yan-yuan', 'w-wu-tai', 'w-guan-zhong'),
        { type: 'listen', entry: 'w-jin-zhang' },
        { type: 'listen', entry: 'w-guan-jun' },
        dictate('w-xing-ge'),
        dictate('w-yi-shu'),
        typeP('w-jian-chi'),
        typeP('w-she-ying'),
        build('学中文需要耐心。', 'xué zhōngwén xūyào nàixīn.', 'Aprender chino requiere paciencia.'),
        build('我去健身房锻炼。', 'wǒ qù jiànshēnfáng duànliàn.', 'Voy al gimnasio a entrenar.'),
        ...practice('w-le-guan'),
        ...practice('w-bo-wu-guan'),
        noteStep('n-hsk4-final'),
      ],
      [
        grammar('n-hsk4-final', 'CIERRE DEL SECTOR 59 · ACTA DEL PILOTO HSK 4', [
          'Auditoría superada, morador. Has recorrido los veinte sectores del piloto: trabajo, oficina, ciudad, estudios, salud, carácter, naturaleza, cocina, amor, dinero, viajes, familia, tecnología, arte, deporte, lengua, culturas, ley, política y medios.',
          'Lo que ya puedes hacer: describir un puesto y solicitarlo, resolver un trámite, hablar de tu salud, discutir una relación, gestionar el dinero, organizar un viaje, presentar a tu familia, comentar una noticia y defender una opinión con 法律 y 权利.',
          'Lo que este piloto NO es: un nivel HSK 4 certificado. El curso se alinea de forma provisional con el syllabus CTI HSK 3.0 vigente y seguirá creciendo con auditorías, no con promesas. Cada sector es una puerta, no un diploma.',
          'Consejo final del Overseer: el refugio no se termina nunca; se mantiene. Repasa, escucha y vuelve a este archivo cuando dudes. ACCESO CONCEDIDO · SECTOR 59 REGISTRADO · PILOTO HSK 4 COMPLETADO.',
        ], [
          ['他的性格很好。', 'tā de xìnggé hěn hǎo.', 'Tiene buen carácter.'],
          ['这个演员很有名。', 'zhège yǎnyuán hěn yǒumíng.', 'Este actor es muy famoso.'],
          ['运动需要坚持。', 'yùndòng xūyào jiānchí.', 'El ejercicio requiere constancia.'],
        ]),
      ],
    ),
  ],
}
