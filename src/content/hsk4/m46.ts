/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 53 · HSK 4 — DEPORTE Y VIDA SANA (módulo 15 · piloto)

   Decimoquinto tramo del nivel 4: equipos, gimnasio y constancia.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m46: VaultModule = {
  id: 'm46',
  hsk: 4,
  code: 'S-53',
  title: 'Deporte y vida sana',
  subtitle: 'equipos, gimnasio y constancia · decimoquinto tramo del nivel 4',
  entries: [
    e('w-qiu-dui', '球队', 'qiúduì', 'equipo (deportivo)', '⚽'),
    e('w-jiao-lian', '教练', 'jiàoliàn', 'entrenador', '📋'),
    e('w-dui-yuan', '队员', 'duìyuán', 'miembro del equipo, jugador', '🏃'),
    e('w-guan-jun', '冠军', 'guànjūn', 'campeón, campeonato', '🏆'),
    e('w-zu-qiu', '足球', 'zúqiú', 'fútbol; balón de fútbol', '⚽'),
    e('w-lan-qiu', '篮球', 'lánqiú', 'baloncesto', '🏀'),
    e('w-wang-qiu', '网球', 'wǎngqiú', 'tenis', '🎾'),
    e('w-jian-shen-fang', '健身房', 'jiànshēnfáng', 'gimnasio', '🏋️'),
    e('w-ti-li', '体力', 'tǐlì', 'fuerza física, resistencia', '🔋'),
    e('w-jian-chi', '坚持', 'jiānchí', 'persistir, mantener el esfuerzo', '🧗'),
  ],
  lessons: [
    lesson(
      'm46-l1',
      'El equipo',
      'vocab',
      [
        ...drill('w-qiu-dui'),
        ...drill('w-jiao-lian'),
        ...drill('w-dui-yuan'),
        ...drill('w-guan-jun'),
        ...drill('w-ti-li'),
        noteStep('n-hsk4-team'),
        build('我们的球队很强。', 'wǒmen de qiúduì hěn qiáng.', 'Nuestro equipo es muy fuerte.'),
        build('教练很严格。', 'jiàoliàn hěn yángé.', 'El entrenador es muy estricto.'),
        build('队员们在训练。', 'duìyuánmen zài xùnliàn.', 'Los jugadores están entrenando.'),
        build('他们是冠军。', 'tāmen shì guànjūn.', 'Son los campeones.'),
      ],
      [
        grammar('n-hsk4-team', '球队, 教练, 队员, 冠军 y 体力: el vestuario', [
          '球队 (qiúduì) es el equipo deportivo: 我们的球队很强 = "nuestro equipo es muy fuerte". 球 "balón" + 队 "equipo". Se cuenta con 支: 一支球队. 队 alone aparece en 排队 (S-41, "hacer cola"): misma idea de grupo ordenado.',
          '教练 (jiàoliàn) es el entrenador: 教练很严格 = "el entrenador es muy estricto". 教 "enseñar" + 练 "practicar". Es quien diseña el 训练 (entrenamiento) y decide quién juega. El 老师 enseña en clase; el 教练 corrige en el campo.',
          '队员 (duìyuán) es el jugador, el miembro del equipo: 队员们在训练 = "los jugadores están entrenando". 队 "equipo" + 员 "miembro". Aquí sí se pluraliza con 们 porque son personas: 队员们. El 队长 es el capitán.',
          '冠军 (guànjūn) es el campeón o el campeonato: 他们是冠军 = "son los campeones". 冠 "corona" + 军 "ejército". Se gana (拿冠军) o se pierde; el segundo puesto es 亚军, y el tercero, 季军. La corona solo tiene una talla.',
          '体力 (tǐlì) es la fuerza física o la resistencia: 我体力不好 = "no tengo buena resistencia". 体 "cuerpo" + 力 "fuerza". Se gasta y se recupera; el 体力 se entrena con 锻炼 (S-38), no con café.',
          'Tip del Overseer: en el vestuario hay jerarquía — 教练 decide, 队长 organiza, 队员 ejecutan y el 冠军 se celebra. El 体力 es el combustible de todos, incluido el que mira desde el banquillo. A sudar, morador.',
        ], [
          ['我们的球队很强。', 'wǒmen de qiúduì hěn qiáng.', 'Nuestro equipo es muy fuerte.'],
          ['教练很严格。', 'jiàoliàn hěn yángé.', 'El entrenador es muy estricto.'],
          ['他们是冠军。', 'tāmen shì guànjūn.', 'Son los campeones.'],
        ]),
      ],
    ),
    lesson(
      'm46-l2',
      'Moverse',
      'vocab',
      [
        ...drill('w-zu-qiu'),
        ...drill('w-lan-qiu'),
        ...drill('w-wang-qiu'),
        ...drill('w-jian-shen-fang'),
        ...drill('w-jian-chi'),
        noteStep('n-hsk4-fitness'),
        build('我每个星期踢足球。', 'wǒ měi ge xīngqī tī zúqiú.', 'Juego al fútbol todas las semanas.'),
        build('他打篮球。', 'tā dǎ lánqiú.', 'Él juega al baloncesto.'),
        build('我去健身房锻炼。', 'wǒ qù jiànshēnfáng duànliàn.', 'Voy al gimnasio a entrenar.'),
        build('运动需要坚持。', 'yùndòng xūyào jiānchí.', 'El ejercicio requiere constancia.'),
      ],
      [
        grammar('n-hsk4-fitness', '足球, 篮球, 网球, 健身房 y 坚持: el plan semanal', [
          '足球 (zúqiú) es el fútbol: 我每个星期踢足球 = "juego al fútbol todas las semanas". 足 "pie" + 球 "balón". El verbo es 踢 (chutar), no ✗打. Es el deporte de equipo más extendido del planeta y del refugio.',
          '篮球 (lánqiú) es el baloncesto: 他打篮球 = "él juega al baloncesto". 篮 "canasta" + 球. Con la mano se 打; con el pie se 踢. La misma regla vale para 网球 (wǎngqiú, tenis), que también se 打.',
          '网球 (wǎngqiú) es el tenis: 我喜欢打网球 = "me gusta jugar al tenis". 网 "red" + 球. Comparte el 网 de 网络 (S-51): la red física y la digital. El 网球场 es la pista.',
          '健身房 (jiànshēnfáng) es el gimnasio: 我去健身房锻炼 = "voy al gimnasio a entrenar". 健身 "ponerse en forma" + 房 "sala" (como 厨房, S-31). Allí se hace 锻炼 (S-38); en casa también, pero cuesta más.',
          '坚持 (jiānchí) es persistir, mantener el esfuerzo: 运动需要坚持 = "el ejercicio requiere constancia". Es el verbo de los hábitos: 坚持跑步, 坚持学习. No significa "insistir en una discusión"; para eso está 坚持意见, con matiz de terquedad.',
          'Tip del Overseer: el plan que funciona es pequeño y repetido — 足球 el sábado, 篮球 el martes, 健身房 dos veces y 坚持 el resto. La 健康 (S-29) no se compra; se acumula en cuotas semanales, morador.',
        ], [
          ['我每个星期踢足球。', 'wǒ měi ge xīngqī tī zúqiú.', 'Juego al fútbol todas las semanas.'],
          ['我去健身房锻炼。', 'wǒ qù jiànshēnfáng duànliàn.', 'Voy al gimnasio a entrenar.'],
          ['运动需要坚持。', 'yùndòng xūyào jiānchí.', 'El ejercicio requiere constancia.'],
        ]),
      ],
    ),
    lesson(
      'm46-l3',
      'Auditoría del Sector 53',
      'review',
      [
        match('w-qiu-dui', 'w-jiao-lian', 'w-dui-yuan', 'w-guan-jun'),
        match('w-zu-qiu', 'w-lan-qiu', 'w-wang-qiu', 'w-jian-shen-fang'),
        { type: 'listen', entry: 'w-ti-li' },
        { type: 'listen', entry: 'w-jian-chi' },
        dictate('w-qiu-dui'),
        dictate('w-zu-qiu'),
        typeP('w-jiao-lian'),
        typeP('w-jian-shen-fang'),
        build('教练很严格。', 'jiàoliàn hěn yángé.', 'El entrenador es muy estricto.'),
        build('我去健身房锻炼。', 'wǒ qù jiànshēnfáng duànliàn.', 'Voy al gimnasio a entrenar.'),
        ...practice('w-guan-jun'),
        ...practice('w-wang-qiu'),
        noteStep('n-hsk4-sport-fin'),
      ],
      [
        grammar('n-hsk4-sport-fin', 'CIERRE DEL SECTOR 53 · EN FORMA', [
          'Auditoría superada, morador. El vestuario queda completo: 球队, 教练, 队员, 冠军 y 体力; y el plan semanal: 足球, 篮球, 网球, 健身房 y 坚持.',
          'Ya puedes hablar de deporte con precisión: quién es el 教练, cuántos 队员 hay, qué 球 juegas y por qué el 体力 no llega al final. Y en el gimnasio, pedir ayuda sin señas.',
          'La regla de oro de los verbos: 踢足球, 打篮球 y 打网球. Con el pie se 踢; con la mano, 打. Y 坚持 es para hábitos, no para discusiones.',
          'Consejo del Overseer: el cuerpo es el único refugio que no se puede cambiar por otro. El próximo tramo vuelve al aula: lengua y aprendizaje. ACCESO CONCEDIDO · SECTOR 53 REGISTRADO.',
        ], [
          ['我们的球队很强。', 'wǒmen de qiúduì hěn qiáng.', 'Nuestro equipo es muy fuerte.'],
          ['我每个星期踢足球。', 'wǒ měi ge xīngqī tī zúqiú.', 'Juego al fútbol todas las semanas.'],
          ['运动需要坚持。', 'yùndòng xūyào jiānchí.', 'El ejercicio requiere constancia.'],
        ]),
      ],
    ),
  ],
}
