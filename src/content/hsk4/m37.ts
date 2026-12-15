/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 44 · HSK 4 — CARÁCTER Y EMOCIONES (módulo 6 · piloto)

   Sexto tramo del nivel 4: cómo es la gente y cómo se siente.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m37: VaultModule = {
  id: 'm37',
  hsk: 4,
  code: 'S-44',
  title: 'Carácter y emociones',
  subtitle: 'personalidad, actitud y nervios · sexto tramo del nivel 4',
  entries: [
    e('w-xing-ge', '性格', 'xìnggé', 'carácter, personalidad', '🧩'),
    e('w-pi-qi', '脾气', 'píqi', 'temperamento, genio', '🌋', 'qi neutra: píqi'),
    e('w-you-mo', '幽默', 'yōumò', 'humor, divertido', '😄'),
    e('w-zi-xin', '自信', 'zìxìn', 'confianza en uno mismo, seguro', '💪'),
    e('w-hai-xiu', '害羞', 'hàixiū', 'tímido, dar vergüenza', '🙈'),
    e('w-nai-xin', '耐心', 'nàixīn', 'paciencia, paciente', '🧘'),
    e('w-le-guan', '乐观', 'lèguān', 'optimista', '🌤️'),
    e('w-bei-guan', '悲观', 'bēiguān', 'pesimista', '🌧️'),
    e('w-jin-zhang', '紧张', 'jǐnzhāng', 'nervioso, tenso; tensión', '😰'),
    e('w-jiao-ao', '骄傲', "jiāo'ào", 'orgulloso; arrogante', '🦚'),
  ],
  lessons: [
    lesson(
      'm37-l1',
      'Cómo es la gente',
      'vocab',
      [
        ...drill('w-xing-ge'),
        ...drill('w-pi-qi'),
        ...drill('w-you-mo'),
        ...drill('w-zi-xin'),
        ...drill('w-hai-xiu'),
        noteStep('n-hsk4-character'),
        build('他的性格很好。', 'tā de xìnggé hěn hǎo.', 'Tiene buen carácter.'),
        build('他的脾气不太好。', 'tā de píqi bú tài hǎo.', 'Tiene mal genio.'),
        build('他很幽默。', 'tā hěn yōumò.', 'Él es muy divertido.'),
        build('她很有自信。', 'tā hěn yǒu zìxìn.', 'Ella tiene mucha confianza en sí misma.'),
      ],
      [
        grammar('n-hsk4-character', '性格, 脾气, 幽默, 自信 y 害羞: el retrato', [
          '性格 (xìnggé) es el carácter, el conjunto estable de rasgos: 他的性格很好 = "tiene buen carácter". Se pregunta 你的性格怎么样？. No confundir con 脾气 (píqi, con qi NEUTRA): el 性格 es el retrato; el 脾气 es el termómetro del enfado.',
          '脾气 (píqi) es el genio o temperamento, casi siempre en la pareja 脾气好 / 脾气不好: 他的脾气不太好 = "tiene mal genio". 发脾气 = "enfadarse, montar en cólera". El 性格 se admira; el 脾气 se sufre.',
          '幽默 (yōumò) es el humor: 他很幽默 = "es muy divertido". Es un préstamo conceptual (humor) y funciona como adjetivo con 很. Una persona 幽默 hace reír sin esfuerzo; una 可笑 solo da risa por accidente.',
          '自信 (zìxìn) es la confianza en uno mismo: 她很有自信 = "tiene mucha confianza en sí misma". El molde es 有自信 / 没有自信, no ✗很自信 — en realidad ambas valen: 很自信 describe el rasgo, 有自信 subraya que lo posee. 自信 se apoya en 自己 (S-38): confiar en uno mismo.',
          '害羞 (hàixiū) es la timidez: 别害羞 = "no seas tímido". Se usa con personas y situaciones sociales: 她见到陌生人就害羞 = "se avergüenza ante desconocidos". No es lo mismo que 紧张 (S-44): 害羞 es rasgo; 紧张 es estado.',
          'Tip del Overseer: el retrato del morador se pinta con cuatro trazos — 性格 (cómo es), 脾气 (cómo reacciona), 幽默 (cómo ríe) y 自信 (cómo se planta). La timidez es solo el marco. 观察, morador.',
        ], [
          ['他的性格很好。', 'tā de xìnggé hěn hǎo.', 'Tiene buen carácter.'],
          ['他的脾气不太好。', 'tā de píqi bú tài hǎo.', 'Tiene mal genio.'],
          ['她很有自信。', 'tā hěn yǒu zìxìn.', 'Ella tiene mucha confianza en sí misma.'],
        ]),
      ],
    ),
    lesson(
      'm37-l2',
      'Actitud y nervios',
      'vocab',
      [
        ...drill('w-nai-xin'),
        ...drill('w-le-guan'),
        ...drill('w-bei-guan'),
        ...drill('w-jin-zhang'),
        ...drill('w-jiao-ao'),
        noteStep('n-hsk4-attitude'),
        build('学中文需要耐心。', 'xué zhōngwén xūyào nàixīn.', 'Aprender chino requiere paciencia.'),
        build('她很乐观。', 'tā hěn lèguān.', 'Ella es muy optimista.'),
        build('面试的时候我很紧张。', 'miànshì de shíhou wǒ hěn jǐnzhāng.', 'Estoy muy nervioso durante la entrevista.'),
        build('我为你骄傲。', "wǒ wèi nǐ jiāo'ào.", 'Estoy orgulloso de ti.'),
      ],
      [
        grammar('n-hsk4-attitude', '耐心, 乐观, 悲观, 紧张 y 骄傲: la brújula interior', [
          '耐心 (nàixīn) es la paciencia: 学中文需要耐心 = "aprender chino requiere paciencia". Se posee con 有: 有耐心 / 没有耐心. Y se pierde con 失去耐心. Es la virtud que más usa un morador que repite tonos.',
          '乐观 (lèguān) y 悲观 (bēiguān) son la pareja de la brújula: 乐观 mira el vaso medio lleno; 悲观, medio vacío. Se usan con 对 + tema: 我对未来很乐观 = "soy optimista sobre el futuro". Sin 对, describen el rasgo general: 她很乐观.',
          '紧张 (jǐnzhāng) es estar nervioso o tenso: 面试的时候我很紧张 = "estoy muy nervioso durante la entrevista". También describe la tensión de una situación: 气氛很紧张 = "el ambiente está tenso". 别紧张 = "tranquilo" es el calmante de emergencia.',
          '骄傲 (jiāo\'ào) tiene dos caras. La buena: 我为你骄傲 = "estoy orgulloso de ti" (为 + persona). La mala: 他太骄傲了 = "es demasiado arrogante". El contexto y el grado deciden si es orgullo sano o soberbia. Igual que en el refugio: confianza y arrogancia comparten pasillo.',
          'Tip del Overseer: la actitud se entrena. 耐心 para repetir, 乐观 para no rendirse, 紧张 solo cuando toca, y 骄傲 reservado para los demás. Respira, morador, el examen es solo una puerta.',
        ], [
          ['学中文需要耐心。', 'xué zhōngwén xūyào nàixīn.', 'Aprender chino requiere paciencia.'],
          ['面试的时候我很紧张。', 'miànshì de shíhou wǒ hěn jǐnzhāng.', 'Estoy muy nervioso durante la entrevista.'],
          ['我为你骄傲。', "wǒ wèi nǐ jiāo'ào.", 'Estoy orgulloso de ti.'],
        ]),
      ],
    ),
    lesson(
      'm37-l3',
      'Auditoría del Sector 44',
      'review',
      [
        match('w-xing-ge', 'w-pi-qi', 'w-you-mo', 'w-zi-xin'),
        match('w-nai-xin', 'w-le-guan', 'w-bei-guan', 'w-jin-zhang'),
        { type: 'listen', entry: 'w-hai-xiu' },
        { type: 'listen', entry: 'w-jiao-ao' },
        dictate('w-xing-ge'),
        dictate('w-nai-xin'),
        typeP('w-jin-zhang'),
        typeP('w-le-guan'),
        build('他很幽默。', 'tā hěn yōumò.', 'Él es muy divertido.'),
        build('我为你骄傲。', "wǒ wèi nǐ jiāo'ào.", 'Estoy orgulloso de ti.'),
        ...practice('w-pi-qi'),
        ...practice('w-bei-guan'),
        noteStep('n-hsk4-character-fin'),
      ],
      [
        grammar('n-hsk4-character-fin', 'CIERRE DEL SECTOR 44 · RETRATO INTERIOR', [
          'Auditoría superada, morador. Tienes el retrato completo: 性格, 脾气, 幽默, 自信 y 害羞; y la brújula: 耐心, 乐观, 悲观, 紧张 y 骄傲.',
          'Cuidado con los dobles filos: 骄傲 puede ser orgullo sano o arrogancia, y 紧张 puede describir a una persona o a un ambiente. El contexto es el que decide, como siempre.',
          'Los moldes que te llevas: 有耐心 / 没耐心, 对…乐观, 为…骄傲 y 别紧张. Con ellos puedes hablar de ti mismo sin sonar a informe policial.',
          'Consejo del Overseer: conocer a alguien es escuchar su 性格 y respetar su 脾气. El próximo tramo sale al aire libre: naturaleza y medio ambiente. ACCESO CONCEDIDO · SECTOR 44 REGISTRADO.',
        ], [
          ['他的性格很好。', 'tā de xìnggé hěn hǎo.', 'Tiene buen carácter.'],
          ['学中文需要耐心。', 'xué zhōngwén xūyào nàixīn.', 'Aprender chino requiere paciencia.'],
          ['面试的时候我很紧张。', 'miànshì de shíhou wǒ hěn jǐnzhāng.', 'Estoy muy nervioso durante la entrevista.'],
        ]),
      ],
    ),
  ],
}
