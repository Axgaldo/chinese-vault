/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 43 · HSK 4 — SALUD Y CUIDADOS (módulo 5 · piloto)

   Quinto tramo del nivel 4: síntomas, tratamiento y recuperación.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m36: VaultModule = {
  id: 'm36',
  hsk: 4,
  code: 'S-43',
  title: 'Salud y cuidados',
  subtitle: 'síntomas, tratamiento y recuperación · quinto tramo del nivel 4',
  entries: [
    e('w-bing-ren', '病人', 'bìngrén', 'paciente, enfermo', '🛏️'),
    e('w-hu-shi', '护士', 'hùshi', 'enfermero, enfermera', '👩‍⚕️', 'shi neutra: hùshi'),
    e('w-ke-sou', '咳嗽', 'késou', 'toser, tos', '🤧'),
    e('w-guo-min', '过敏', 'guòmǐn', 'ser alérgico, alergia', '🌾'),
    e('w-da-zhen', '打针', 'dǎzhēn', 'poner una inyección', '💉', '打 = dar · 针 = aguja'),
    e('w-zhi-liao', '治疗', 'zhìliáo', 'tratamiento, tratar', '🩺'),
    e('w-shou-shu', '手术', 'shǒushù', 'operación quirúrgica', '🏥'),
    e('w-hui-fu', '恢复', 'huīfù', 'recuperarse, recuperación', '🌱'),
    e('w-ying-yang', '营养', 'yíngyǎng', 'nutrición, nutritivo', '🥦'),
    e('w-ti-zhong', '体重', 'tǐzhòng', 'peso corporal', '⚖️'),
  ],
  lessons: [
    lesson(
      'm36-l1',
      'En la enfermería',
      'vocab',
      [
        ...drill('w-bing-ren'),
        ...drill('w-hu-shi'),
        ...drill('w-ke-sou'),
        ...drill('w-guo-min'),
        ...drill('w-da-zhen'),
        noteStep('n-hsk4-health'),
        build('医院里病人很多。', 'yīyuàn li bìngrén hěn duō.', 'Hay muchos pacientes en el hospital.'),
        build('护士很忙。', 'hùshi hěn máng.', 'La enfermera está muy ocupada.'),
        build('我一直咳嗽。', 'wǒ yìzhí késou.', 'No paro de toser.'),
        build('我对药过敏。', 'wǒ duì yào guòmǐn.', 'Soy alérgico a la medicina.'),
      ],
      [
        grammar('n-hsk4-health', '病人, 护士, 咳嗽, 过敏 y 打针: el parte médico', [
          '病人 (bìngrén) es el paciente: 病 "enfermedad" + 人 "persona". 医院里病人很多 = "hay muchos pacientes en el hospital". Ojo: 病人 describe a quien recibe cuidados; para "estoy enfermo" se dice 我生病了, no ✗我是病人 en una conversación normal.',
          '护士 (hùshi, con shi NEUTRA) es el personal de enfermería. El tono neutro es obligatorio: hùshì con cuarto tono suena a otra cosa. 护士很忙 = "la enfermera está muy ocupada" — en el refugio, siempre.',
          '咳嗽 (késou) es toser y la tos: 我一直咳嗽 = "no paro de toser" (一直 = "siempre, sin parar"). También se oye 咳嗽得很厉害 = "toser muy fuerte", con el complemento de grado 得 (S-32).',
          '过敏 (guòmǐn) es ser alérgico. El molde apunta al alérgeno con 对: 我对药过敏 = "soy alérgico a la medicina". Sin 对, la frase se queda coja; 对 es la flecha que señala la causa.',
          '打针 (dǎzhēn) es poner una inyección, verbo-objeto: 打 "dar" + 针 "aguja". El objeto se separa: 打了一针 = "me pusieron una inyección". 医生给我打针 = "el médico me pone una inyección" — el benefactor va con 给 (S-09).',
          'Tip del Overseer: en la enfermería se pregunta poco y se observa mucho. 病人 tose, 护士 apunta, 医生 decide si hay 打针 o solo 药. Y si algo pica, probablemente sea 过敏. Cuidado, morador.',
        ], [
          ['医院里病人很多。', 'yīyuàn li bìngrén hěn duō.', 'Hay muchos pacientes en el hospital.'],
          ['我一直咳嗽。', 'wǒ yìzhí késou.', 'No paro de toser.'],
          ['医生给我打针。', 'yīshēng gěi wǒ dǎzhēn.', 'El médico me pone una inyección.'],
        ]),
      ],
    ),
    lesson(
      'm36-l2',
      'Tratamiento y recuperación',
      'vocab',
      [
        ...drill('w-zhi-liao'),
        ...drill('w-shou-shu'),
        ...drill('w-hui-fu'),
        ...drill('w-ying-yang'),
        ...drill('w-ti-zhong'),
        noteStep('n-hsk4-recovery'),
        build('他需要治疗。', 'tā xūyào zhìliáo.', 'Él necesita tratamiento.'),
        build('明天有手术。', 'míngtiān yǒu shǒushù.', 'Mañana hay una operación.'),
        build('他恢复得很快。', 'tā huīfù de hěn kuài.', 'Se recupera muy rápido.'),
        build('营养很重要。', 'yíngyǎng hěn zhòngyào.', 'La nutrición es importante.'),
      ],
      [
        grammar('n-hsk4-recovery', '治疗, 手术, 恢复, 营养 y 体重: el camino de vuelta', [
          '治疗 (zhìliáo) es el tratamiento y también tratar: 他需要治疗 = "necesita tratamiento". Es más formal que 看病 ("ver al médico"); 治疗 implica un proceso planificado, no solo una visita.',
          '手术 (shǒushù) es la operación quirúrgica: 明天有手术 = "mañana hay una operación". Se hace con 做: 做手术 = "operarse / operar". Como sustantivo se cuenta con 次 o 个: 一次手术. Y el cirujano es quien la practica, no el 病人.',
          '恢复 (huīfù) es recuperarse: 他恢复得很快 = "se recupera muy rápido". El 得 (S-32) introduce la valoración del grado. También se usa como sustantivo: 恢复需要时间 = "la recuperación necesita tiempo".',
          '营养 (yíngyǎng) es la nutrición: 营养很重要 = "la nutrición es importante". Para decir que un alimento es nutritivo: 很有营养 = "tiene mucho valor nutritivo". No se dice ✗很营养 sin 有.',
          '体重 (tǐzhòng) es el peso corporal: 我的体重是七十公斤 = "peso setenta kilos". Los verbos típicos son 增加 ("aumentar") y 减少 ("reducir"), no ✗变大/变小. El 体重 se mide; la 健康 (S-22) se cuida.',
          'Tip del Overseer: el protocolo de recuperación tiene cuatro pasos — 治疗, quizá 手术, luego 恢复 y siempre 营养. El 体重 es solo el marcador del viaje. Paciencia, morador, el cuerpo también tiene su SRS.',
        ], [
          ['他需要治疗。', 'tā xūyào zhìliáo.', 'Él necesita tratamiento.'],
          ['他恢复得很快。', 'tā huīfù de hěn kuài.', 'Se recupera muy rápido.'],
          ['营养很重要。', 'yíngyǎng hěn zhòngyào.', 'La nutrición es importante.'],
        ]),
      ],
    ),
    lesson(
      'm36-l3',
      'Auditoría del Sector 43',
      'review',
      [
        match('w-bing-ren', 'w-hu-shi', 'w-ke-sou', 'w-guo-min'),
        match('w-zhi-liao', 'w-shou-shu', 'w-hui-fu', 'w-ying-yang'),
        { type: 'listen', entry: 'w-da-zhen' },
        { type: 'listen', entry: 'w-ti-zhong' },
        dictate('w-ke-sou'),
        dictate('w-zhi-liao'),
        typeP('w-guo-min'),
        typeP('w-hui-fu'),
        build('我对药过敏。', 'wǒ duì yào guòmǐn.', 'Soy alérgico a la medicina.'),
        build('他恢复得很快。', 'tā huīfù de hěn kuài.', 'Se recupera muy rápido.'),
        ...practice('w-bing-ren'),
        ...practice('w-shou-shu'),
        noteStep('n-hsk4-health-fin'),
      ],
      [
        grammar('n-hsk4-health-fin', 'CIERRE DEL SECTOR 43 · ENFERMERÍA CERRADA', [
          'Auditoría superada, morador. Ya sabes describir la enfermería: 病人, 护士, 咳嗽, 过敏 y 打针 por un lado; 治疗, 手术, 恢复, 营养 y 体重 por el otro.',
          'El parte médico completo cabe en una frase: el 病人 tose, el 护士 avisa, el 医生 manda 治疗, quizá 手术, y el 营养 acelera la 恢复.',
          'Tres moldes que no debes soltar: 对…过敏 (la flecha del alérgeno), 给…打针 (quién recibe) y V+得+很… (cómo de rápido). Con ellos, cualquier consulta deja de ser un jeroglífico.',
          'Consejo del Overseer: cuidar el cuerpo es mantener el refugio en pie. El próximo tramo baja al sótano de las emociones. ACCESO CONCEDIDO · SECTOR 43 REGISTRADO.',
        ], [
          ['我一直咳嗽。', 'wǒ yìzhí késou.', 'No paro de toser.'],
          ['他需要治疗。', 'tā xūyào zhìliáo.', 'Él necesita tratamiento.'],
          ['他恢复得很快。', 'tā huīfù de hěn kuài.', 'Se recupera muy rápido.'],
        ]),
      ],
    ),
  ],
}
