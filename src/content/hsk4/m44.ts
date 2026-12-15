/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 51 · HSK 4 — CIENCIA Y TECNOLOGÍA (módulo 13 · piloto)

   Decimotercer tramo del nivel 4: inventar, medir y programar.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m44: VaultModule = {
  id: 'm44',
  hsk: 4,
  code: 'S-51',
  title: 'Ciencia y tecnología',
  subtitle: 'inventos, datos y máquinas · decimotercer tramo del nivel 4',
  entries: [
    e('w-ke-ji', '科技', 'kējì', 'ciencia y tecnología', '🔬'),
    e('w-ji-shu', '技术', 'jìshù', 'técnica, tecnología', '🛠️'),
    e('w-fa-ming', '发明', 'fāmíng', 'inventar, invento', '💡'),
    e('w-chuang-xin', '创新', 'chuàngxīn', 'innovación, innovar', '🚀'),
    e('w-shi-yan', '实验', 'shíyàn', 'experimento, experimentar', '🧪'),
    e('w-shu-ju', '数据', 'shùjù', 'datos', '📊'),
    e('w-wang-luo', '网络', 'wǎngluò', 'red, internet', '🌐'),
    e('w-ruan-jian', '软件', 'ruǎnjiàn', 'software, programa', '💻'),
    e('w-ji-qi-ren', '机器人', 'jīqìrén', 'robot', '🤖'),
    e('w-ke-xue-jia', '科学家', 'kēxuéjiā', 'científico, científica', '👩‍🔬'),
  ],
  lessons: [
    lesson(
      'm44-l1',
      'Inventar',
      'vocab',
      [
        ...drill('w-ke-ji'),
        ...drill('w-ji-shu'),
        ...drill('w-fa-ming'),
        ...drill('w-chuang-xin'),
        ...drill('w-shi-yan'),
        noteStep('n-hsk4-tech'),
        build('科技改变生活。', 'kējì gǎibiàn shēnghuó.', 'La tecnología cambia la vida.'),
        build('这是新技术。', 'zhè shì xīn jìshù.', 'Esta es una tecnología nueva.'),
        build('谁发明了电话？', 'shéi fāmíng le diànhuà?', '¿Quién inventó el teléfono?'),
        build('我们在做实验。', 'wǒmen zài zuò shíyàn.', 'Estamos haciendo un experimento.'),
      ],
      [
        grammar('n-hsk4-tech', '科技, 技术, 发明, 创新 y 实验: el taller del futuro', [
          '科技 (kējì) es la ciencia y la tecnología juntas: 科技改变生活 = "la tecnología cambia la vida". Es un compuesto moderno (科学 + 技术) que se usa para hablar del sector, no de un aparato concreto.',
          '技术 (jìshù) es la técnica o tecnología aplicada: 这是新技术 = "esta es una tecnología nueva". Se puede tener 技术 ("tener técnica"), aprender 技术 y mejorar 技术. 科技 es el campo; 技术 es la herramienta.',
          '发明 (fāmíng) es inventar: 谁发明了电话？ = "¿quién inventó el teléfono?". Se usa para cosas nuevas, no para descubrimientos (发现, "descubrir"): Colón no 发明 América, la 发现. La diferencia es el verbo.',
          '创新 (chuàngxīn) es innovar o la innovación: 创新很重要 = "la innovación es importante". 创 "crear" + 新 "nuevo". No es solo inventar: es aplicar lo nuevo con valor. Un 发明 puede dormir en un cajón; una 创新 sale al mercado.',
          '实验 (shíyàn) es el experimento: 我们在做实验 = "estamos haciendo un experimento". 实验 se hace (做) y se repite; 试验 es más "probar". En un refugio, todo protocolo nuevo empieza con un 实验 pequeño.',
          'Tip del Overseer: el ciclo tecnológico es 发明 → 实验 → 创新 → 技术 → 科技. Saltarse el 实验 es cómo se destruye un refugio con buenas ideas, morador.',
        ], [
          ['科技改变生活。', 'kējì gǎibiàn shēnghuó.', 'La tecnología cambia la vida.'],
          ['谁发明了电话？', 'shéi fāmíng le diànhuà?', '¿Quién inventó el teléfono?'],
          ['我们在做实验。', 'wǒmen zài zuò shíyàn.', 'Estamos haciendo un experimento.'],
        ]),
      ],
    ),
    lesson(
      'm44-l2',
      'Datos y máquinas',
      'vocab',
      [
        ...drill('w-shu-ju'),
        ...drill('w-wang-luo'),
        ...drill('w-ruan-jian'),
        ...drill('w-ji-qi-ren'),
        ...drill('w-ke-xue-jia'),
        noteStep('n-hsk4-digital'),
        build('这些数据很重要。', 'zhèxiē shùjù hěn zhòngyào.', 'Estos datos son muy importantes.'),
        build('网络很快。', 'wǎngluò hěn kuài.', 'La red es muy rápida.'),
        build('这个软件很好用。', 'zhège ruǎnjiàn hěn hǎoyòng.', 'Este programa es muy fácil de usar.'),
        build('机器人会说话。', 'jīqìrén huì shuōhuà.', 'El robot sabe hablar.'),
      ],
      [
        grammar('n-hsk4-digital', '数据, 网络, 软件, 机器人 y 科学家: la sala de máquinas', [
          '数据 (shùjù) son los datos: 这些数据很重要 = "estos datos son muy importantes". Es un sustantivo colectivo; no se pluraliza con 们. Se recogen, se analizan y, si están mal, arruinan el experimento.',
          '网络 (wǎngluò) es la red, e internet por extensión: 网络很快 = "la red es muy rápida". 网 "red" + 络 "conectar". También aparece en 网络购物 ("compras online"). Sin 网络, el refugio vuelve al papel.',
          '软件 (ruǎnjiàn) es el software: 这个软件很好用 = "este programa es muy fácil de usar" (好用 = "útil, fácil de usar"). Su pareja es 硬件 ("hardware"). 软 "blando" + 件 "pieza": la parte blanda del sistema.',
          '机器人 (jīqìrén) es el robot: 机器人会说话 = "el robot sabe hablar". 机器 "máquina" + 人 "persona". Literalmente "máquina-persona". Se usa igual para el robot industrial y para el de juguete.',
          '科学家 (kēxuéjiā) es el científico: 科学家在研究宇宙 = "el científico investiga el universo". 科学 "ciencia" + 家, el sufijo de profesión (como 作家, escritor). No confundir con 研究者, "investigador", más genérico.',
          'Tip del Overseer: la sala de máquinas tiene cuatro pilares — 数据 (lo que sabemos), 网络 (cómo lo movemos), 软件 (cómo lo procesamos) y 机器人 (quién lo ejecuta). El 科学家 es el que responde cuando algo falla, morador.',
        ], [
          ['这些数据很重要。', 'zhèxiē shùjù hěn zhòngyào.', 'Estos datos son muy importantes.'],
          ['这个软件很好用。', 'zhège ruǎnjiàn hěn hǎoyòng.', 'Este programa es muy fácil de usar.'],
          ['科学家在研究宇宙。', 'kēxuéjiā zài yánjiū yǔzhòu.', 'El científico investiga el universo.'],
        ]),
      ],
    ),
    lesson(
      'm44-l3',
      'Auditoría del Sector 51',
      'review',
      [
        match('w-ke-ji', 'w-ji-shu', 'w-fa-ming', 'w-chuang-xin'),
        match('w-shu-ju', 'w-wang-luo', 'w-ruan-jian', 'w-ji-qi-ren'),
        { type: 'listen', entry: 'w-shi-yan' },
        { type: 'listen', entry: 'w-ke-xue-jia' },
        dictate('w-ji-shu'),
        dictate('w-wang-luo'),
        typeP('w-fa-ming'),
        typeP('w-ruan-jian'),
        build('科技改变生活。', 'kējì gǎibiàn shēnghuó.', 'La tecnología cambia la vida.'),
        build('这些数据很重要。', 'zhèxiē shùjù hěn zhòngyào.', 'Estos datos son muy importantes.'),
        ...practice('w-chuang-xin'),
        ...practice('w-ji-qi-ren'),
        noteStep('n-hsk4-tech-fin'),
      ],
      [
        grammar('n-hsk4-tech-fin', 'CIERRE DEL SECTOR 51 · SISTEMA EN LÍNEA', [
          'Auditoría superada, morador. El taller del futuro queda montado: 科技, 技术, 发明, 创新 y 实验; y la sala de máquinas: 数据, 网络, 软件, 机器人 y 科学家.',
          'Ya puedes hablar de un invento sin señalar con el dedo: quién lo 发明, qué 技术 usa, si pasó el 实验 y qué 数据 lo demuestra. Vocabulario para leer titulares, no solo para pedir café.',
          'Tres pares que conviene no mezclar: 发明 / 发现, 科技 / 技术 y 软件 / 硬件. El primero crea; el segundo encuentra; el tercero es el campo; el cuarto, la herramienta.',
          'Consejo del Overseer: la tecnología sin 实验 es superstición con cables. El próximo tramo entra en el mundo del trabajo creativo: arte, música y espectáculo. ACCESO CONCEDIDO · SECTOR 51 REGISTRADO.',
        ], [
          ['谁发明了电话？', 'shéi fāmíng le diànhuà?', '¿Quién inventó el teléfono?'],
          ['这个软件很好用。', 'zhège ruǎnjiàn hěn hǎoyòng.', 'Este programa es muy fácil de usar.'],
          ['科学家在研究宇宙。', 'kēxuéjiā zài yánjiū yǔzhòu.', 'El científico investiga el universo.'],
        ]),
      ],
    ),
  ],
}
