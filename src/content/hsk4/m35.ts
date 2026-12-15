/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 42 · HSK 4 — ESTUDIOS Y EXÁMENES (módulo 4 · piloto)

   Cuarto tramo del nivel 4: la vida académica, de la nota a la tesis.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m35: VaultModule = {
  id: 'm35',
  hsk: 4,
  code: 'S-42',
  title: 'Estudios y exámenes',
  subtitle: 'notas, tesis y becas · cuarto tramo del nivel 4',
  entries: [
    e('w-bi-ye', '毕业', 'bìyè', 'graduarse, terminar los estudios', '🎓', '毕 = terminar · 业 = estudios'),
    e('w-zhuan-ye', '专业', 'zhuānyè', 'especialidad, carrera universitaria', '📚'),
    e('w-zhi-shi', '知识', 'zhīshi', 'conocimiento', '🧠', 'shi neutra: zhīshi'),
    e('w-jiao-yu', '教育', 'jiàoyù', 'educación, enseñar', '🏫'),
    e('w-tong-guo', '通过', 'tōngguò', 'pasar (un examen); a través de', '✅'),
    e('w-bi-ji', '笔记', 'bǐjì', 'apuntes, notas', '📝'),
    e('w-lun-wen', '论文', 'lùnwén', 'tesis, trabajo académico', '📄'),
    e('w-jiang-zuo', '讲座', 'jiǎngzuò', 'conferencia, charla', '🎤'),
    e('w-jiang-xue-jin', '奖学金', 'jiǎngxuéjīn', 'beca, ayuda al estudio', '🏅'),
    e('w-shuo-shi', '硕士', 'shuòshì', 'máster, posgrado', '🎓'),
  ],
  lessons: [
    lesson(
      'm35-l1',
      'La carrera',
      'vocab',
      [
        ...drill('w-bi-ye'),
        ...drill('w-zhuan-ye'),
        ...drill('w-zhi-shi'),
        ...drill('w-jiao-yu'),
        ...drill('w-tong-guo'),
        noteStep('n-hsk4-study'),
        build('我明年毕业。', 'wǒ míngnián bìyè.', 'Me gradúo el año que viene.'),
        build('我的专业是中文。', 'wǒ de zhuānyè shì zhōngwén.', 'Mi especialidad es el chino.'),
        build('我通过了考试。', 'wǒ tōngguò le kǎoshì.', 'He aprobado el examen.'),
      ],
      [
        grammar('n-hsk4-study', '毕业, 专业, 知识, 教育 y 通过: el expediente académico', [
          '毕业 (bìyè) es graduarse. Como verbo-objeto, admite el nivel delante: 大学毕业 = "graduarse de la universidad" · 高中毕业 = "terminar el bachillerato". 我明年毕业 = "me gradúo el año que viene"; el año va delante del verbo, como siempre.',
          '专业 (zhuānyè) es la especialidad o carrera: 我的专业是中文 = "mi especialidad es el chino". Se pregunta 你的专业是什么？. No confundir con 职业 (S-39): 专业 se estudia, 职业 se ejerce. La primera es el aula; la segunda, la oficina.',
          '知识 (zhīshi, con shi NEUTRA) es el conocimiento, no contable y sin plural: 知识很重要 = "el conocimiento es importante". No se dice ✗知识们. Aprender chino es acumular 知识, igual que el refugio acumula recursos.',
          '教育 (jiàoyù) es la educación: 教育很重要 = "la educación es importante". Funciona como sustantivo y, en contextos formales, como verbo ("educar"). La frase de valoración típica usa 很 + adjetivo, sin verbo copulativo.',
          '通过 (tōngguò) es aprobar: 通过了考试 = "he aprobado el examen". El 了 certifica el resultado, no un pasado remoto. Pero cuidado: 通过 también es "a través de" (通过朋友 = "a través de un amigo"). El contexto decide si es examen o camino.',
          'Tip del Overseer: el expediente académico se lee en orden — 专业 (qué estudias), 知识 (qué acumulas), 考试 (qué superas), 通过 (qué certificas) y 毕业 (qué cierras). Cinco casillas, una carrera, morador.',
        ], [
          ['我明年毕业。', 'wǒ míngnián bìyè.', 'Me gradúo el año que viene.'],
          ['我的专业是中文。', 'wǒ de zhuānyè shì zhōngwén.', 'Mi especialidad es el chino.'],
          ['我通过了考试。', 'wǒ tōngguò le kǎoshì.', 'He aprobado el examen.'],
        ]),
      ],
    ),
    lesson(
      'm35-l2',
      'Apuntes y tesis',
      'vocab',
      [
        ...drill('w-bi-ji'),
        ...drill('w-lun-wen'),
        ...drill('w-jiang-zuo'),
        ...drill('w-jiang-xue-jin'),
        ...drill('w-shuo-shi'),
        noteStep('n-hsk4-academic'),
        build('我有很多笔记。', 'wǒ yǒu hěn duō bǐjì.', 'Tengo muchos apuntes.'),
        build('我在写论文。', 'wǒ zài xiě lùnwén.', 'Estoy escribiendo la tesis.'),
        build('今天有一个讲座。', 'jīntiān yǒu yí ge jiǎngzuò.', 'Hoy hay una conferencia.'),
        build('她拿到了奖学金。', 'tā ná dào le jiǎngxuéjīn.', 'Ella ha conseguido una beca.'),
      ],
      [
        grammar('n-hsk4-academic', '笔记, 论文, 讲座, 奖学金 y 硕士: la letra pequeña', [
          '笔记 (bǐjì) son los apuntes: 我有很多笔记 = "tengo muchos apuntes". El verbo que los produce es 记 ("anotar"): 记笔记 = "tomar apuntes". 笔记 se cuenta con 本 ("cuaderno") o simplemente con 很多, como aquí.',
          '论文 (lùnwén) es el trabajo académico: 我在写论文 = "estoy escribiendo la tesis". Se cuenta con 篇, el clasificador de textos: 一篇论文. El 在 (S-14) marca la acción en curso; la tesis, en cambio, parece no terminar nunca.',
          '讲座 (jiǎngzuò) es la conferencia o charla académica: 今天有一个讲座 = "hoy hay una conferencia". Se va a 听讲座 = "escuchar una conferencia". No es una clase normal: hay un ponente y un público, y a veces preguntas al final.',
          '奖学金 (jiǎngxuéjīn) es la beca: 奖 "premio" + 学 "estudio" + 金 "dinero". El molde es 拿到奖学金 = "conseguir una beca" (con el 到 de resultado, S-18). 她拿到了奖学金 = "ella ha conseguido una beca". Dinero que premia el esfuerzo, no el apellido.',
          '硕士 (shuòshì) es el máster: 他在读硕士 = "está haciendo el máster". El verbo 读 sirve para estudios ("cursar"). Por encima queda el 博士 (doctorado), que llegará en otro tramo. La escalera académica es 大学 → 硕士 → 博士.',
          'Tip del Overseer: el refugio también tiene su jerarquía de estudios — primero 笔记, luego 论文, después 讲座 y al final 奖学金. Nadie salta del primer apunte a la beca sin pasar por el aula. 继续, morador.',
        ], [
          ['我有很多笔记。', 'wǒ yǒu hěn duō bǐjì.', 'Tengo muchos apuntes.'],
          ['我在写论文。', 'wǒ zài xiě lùnwén.', 'Estoy escribiendo la tesis.'],
          ['她拿到了奖学金。', 'tā ná dào le jiǎngxuéjīn.', 'Ella ha conseguido una beca.'],
        ]),
      ],
    ),
    lesson(
      'm35-l3',
      'Auditoría del Sector 42',
      'review',
      [
        match('w-bi-ye', 'w-zhuan-ye', 'w-zhi-shi', 'w-jiao-yu'),
        match('w-bi-ji', 'w-lun-wen', 'w-jiang-zuo', 'w-shuo-shi'),
        { type: 'listen', entry: 'w-tong-guo' },
        { type: 'listen', entry: 'w-jiang-xue-jin' },
        dictate('w-zhuan-ye'),
        dictate('w-lun-wen'),
        typeP('w-bi-ye'),
        typeP('w-shuo-shi'),
        build('我的专业是中文。', 'wǒ de zhuānyè shì zhōngwén.', 'Mi especialidad es el chino.'),
        build('我在写论文。', 'wǒ zài xiě lùnwén.', 'Estoy escribiendo la tesis.'),
        ...practice('w-zhi-shi'),
        ...practice('w-jiang-zuo'),
        noteStep('n-hsk4-study-fin'),
      ],
      [
        grammar('n-hsk4-study-fin', 'CIERRE DEL SECTOR 42 · EXPEDIENTE ACADÉMICO', [
          'Auditoría superada, morador. El expediente académico queda completo: 毕业, 专业, 知识, 教育 y 通过 por un lado; 笔记, 论文, 讲座, 奖学金 y 硕士 por el otro.',
          'Ya puedes contar una carrera de principio a fin: eliges 专业, acumulas 知识, tomas 笔记, apruebas 通过, escribes 论文, asistes a 讲座 y, si hay suerte, cobras 奖学金 antes de 毕业.',
          'Dos trampas evitadas: 知识 no lleva plural, y 通过 significa aprobar pero también "a través de". El contexto es el que firma el significado.',
          'Consejo del Overseer: el aula es otro refugio, con sus puertas y sus llaves. La próxima parada cambia de escenario: cuerpo, salud y cuidados. ACCESO CONCEDIDO · SECTOR 42 REGISTRADO.',
        ], [
          ['我通过了考试。', 'wǒ tōngguò le kǎoshì.', 'He aprobado el examen.'],
          ['今天有一个讲座。', 'jīntiān yǒu yí ge jiǎngzuò.', 'Hoy hay una conferencia.'],
          ['我在读硕士。', 'wǒ zài dú shuòshì.', 'Estoy haciendo el máster.'],
        ]),
      ],
    ),
  ],
}
