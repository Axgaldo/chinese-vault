/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 12 · HSK 1 — AUDITORÍA FINAL (módulo 12/12)

   El dictado del Overseer: palabras al oído puro y una conversación
   de repaso de los fundamentos de esta ruta.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, grammar, lesson, match, noteStep, typeP } from '../builders'

export const m10: VaultModule = {
  id: 'm10',
  hsk: 1,
  code: 'S-12',
  title: 'Auditoría Final',
  subtitle: 'El dictado del Overseer: repaso de los fundamentos',
  // Sector de auditoría: SIN palabras nuevas. Todo lo que suena aquí viene de los sectores S-01 a S-11.
  entries: [],
  lessons: [
    lesson(
      'm10-l1',
      'Dictado del Overseer',
      'review',
      [
        dictate('w-ni-hao'),
        dictate('w-xie-xie'),
        dictate('w-zai-jian'),
        dictate('w-wo3'),
        dictate('w-shi4'),
        dictate('w-bu4'),
        dictate('w-ming-zi'),
        dictate('w-peng-you'),
        dictate('w-duo-shao'),
        dictate('w-jin-tian'),
        dictate('w-xian-zai'),
        dictate('w-xue-xi'),
        dictate('w-gong-zuo'),
        dictate('w-shui-jiao'),
        dictate('w-xi-huan'),
        dictate('w-zhong-wen'),
        noteStep('n-overseer'),
        match('w-ni-hao', 'w-xie-xie', 'w-zai-jian', 'w-dui-bu-qi'),
      ],
      [
        grammar('n-overseer', 'Dictado del Overseer: COMPLETADO', [
          'ACCESO CONCEDIDO, morador. Dieciséis palabras al oído puro, sin pinyin que te sostenga: has superado el dictado del Overseer.',
          'Antes de cerrar el sector, recuerda cinco patrones iniciales: ① preguntas con 吗 (你是学生吗？) ② posesión con 的 (我的猫) ③ 在 para el lugar (我在学校) ④ 很 + adjetivo (今天很热) ⑤ 会 y 能 para habilidad o posibilidad (我会说中文). Son puntos de partida, no un inventario completo de la gramática HSK.',
          'Con esas cinco llaves abres casi cualquier frase del refugio. Guárdalas juntas, como el resto de tus provisiones.',
        ], [
          ['你是学生吗？', 'nǐ shì xuésheng ma?', '¿Eres estudiante?'],
          ['我的猫在学校。', 'wǒ de māo zài xuéxiào.', 'Mi gato está en la escuela.'],
          ['我会说中文。', 'wǒ huì shuō zhōngwén.', 'Sé hablar chino.'],
        ]),
      ],
    ),
    lesson(
      'm10-l2',
      'La conversación final',
      'review',
      [
        build('你叫什么名字？', 'nǐ jiào shénme míngzi?', '¿Cómo te llamas?'),
        build('我的名字是安东。', 'wǒ de míngzi shì Āndōng.', 'Me llamo Antonio.'),
        build('我会写中文。', 'wǒ huì xiě zhōngwén.', 'Sé escribir en chino.'),
        build('我的朋友明天来我家。', 'wǒ de péngyou míngtiān lái wǒ jiā.', 'Mi amigo viene mañana a mi casa.'),
        match('w-gao-xing', 'w-piao-liang', 'w-lei4', 'w-mang2'),
        { type: 'listen', entry: 'w-xiang3' },
        typeP('w-zhong-wen'),
        noteStep('n-finale'),
      ],
      [
        grammar('n-finale', 'HITO DE FUNDAMENTOS DEL VAULT', [
          'PROTOCOLO DE FUNDAMENTOS COMPLETADO: has recorrido los sectores S-01 a S-12 de la ruta histórica del refugio. Es un hito de aprendizaje, no una certificación ni una cobertura completa de un nivel HSK vigente.',
          'La ruta empezó con materiales HSK 2.0 y ahora se está adaptando al syllabus CTI HSK 3.0. La siguiente etapa continúa el curso y amplía poco a poco vocabulario, gramática y tareas comunicativas.',
          'Hasta entonces, mantén la racha: el SRS nunca duerme y el refugio tampoco.',
        ], [
          ['今天我很高兴。', 'jīntiān wǒ hěn gāoxìng.', 'Hoy estoy contento.'],
          ['我们爱中文。', 'wǒmen ài zhōngwén.', 'Amamos el chino.'],
          ['再见！', 'zàijiàn!', '¡Adiós!'],
        ]),
      ],
    ),
  ],
}
