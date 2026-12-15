/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 52 · HSK 4 — ARTE Y ESPECTÁCULO (módulo 14 · piloto)

   Decimocuarto tramo del nivel 4: escenarios, obras y museos.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m45: VaultModule = {
  id: 'm45',
  hsk: 4,
  code: 'S-52',
  title: 'Arte y espectáculo',
  subtitle: 'escenarios, obras y museos · decimocuarto tramo del nivel 4',
  entries: [
    e('w-yi-shu', '艺术', 'yìshù', 'arte', '🎨'),
    e('w-yan-yuan', '演员', 'yǎnyuán', 'actor, actriz', '🎭'),
    e('w-dao-yan', '导演', 'dǎoyǎn', 'director (de cine o teatro)', '🎬'),
    e('w-wu-tai', '舞台', 'wǔtái', 'escenario, escena', '🎪'),
    e('w-guan-zhong', '观众', 'guānzhòng', 'público, espectadores', '👥'),
    e('w-yan-chang-hui', '演唱会', 'yǎnchànghuì', 'concierto', '🎤'),
    e('w-zuo-pin', '作品', 'zuòpǐn', 'obra (artística), trabajo', '🖼️'),
    e('w-zhan-lan', '展览', 'zhǎnlǎn', 'exposición, exhibición', '🏛️'),
    e('w-bo-wu-guan', '博物馆', 'bówùguǎn', 'museo', '🏺'),
    e('w-she-ying', '摄影', 'shèyǐng', 'fotografía; fotografiar', '📷'),
  ],
  lessons: [
    lesson(
      'm45-l1',
      'Arte y escenario',
      'vocab',
      [
        ...drill('w-yi-shu'),
        ...drill('w-yan-yuan'),
        ...drill('w-dao-yan'),
        ...drill('w-wu-tai'),
        ...drill('w-guan-zhong'),
        noteStep('n-hsk4-art'),
        build('我喜欢艺术。', 'wǒ xǐhuan yìshù.', 'Me gusta el arte.'),
        build('这个演员很有名。', 'zhège yǎnyuán hěn yǒumíng.', 'Este actor es muy famoso.'),
        build('导演在舞台上。', 'dǎoyǎn zài wǔtái shang.', 'El director está en el escenario.'),
        build('观众很喜欢。', 'guānzhòng hěn xǐhuan.', 'Al público le gusta mucho.'),
      ],
      [
        grammar('n-hsk4-art', '艺术, 演员, 导演, 舞台 y 观众: el reparto', [
          '艺术 (yìshù) es el arte como campo: 我喜欢艺术 = "me gusta el arte". Cubre pintura, música, teatro y danza; 美术 es más estrecho (artes plásticas). Una 艺术作品 es una obra de arte; el 艺术家, quien la firma.',
          '演员 (yǎnyuán) es el actor o la actriz: 这个演员很有名 = "este actor es muy famoso". 演 es "interpretar" y 员 el sufijo de oficio (como 服务员, S-37). El género no cambia la palabra: 她是一个好演员 vale para actriz.',
          '导演 (dǎoyǎn) es el director: 导演在舞台上 = "el director está en el escenario". 导 "guiar" + 演 "interpretar". Dirige 电影 (S-08) y teatro, y es quien decide qué se ve y qué se corta. El 演员 obedece; el 导演 responde.',
          '舞台 (wǔtái) es el escenario: 舞台很大 = "el escenario es grande". 舞 "danza" + 台 "plataforma". Es físico y también metafórico: 人生的舞台 = "el escenario de la vida". Sobre él, el 演员 y el 观众 se encuentran.',
          '观众 (guānzhòng) es el público: 观众很喜欢 = "al público le gusta mucho". 观 "observar" + 众 "multitud". Es colectivo: no se dice ✗观众们 con 们. Cambia según el arte: 听众 para radio y música, 读者 para libros.',
          'Tip del Overseer: una función tiene cuatro piezas — 导演 decide, 演员 ejecuta, 舞台 sostiene y 观众 juzga. Si falta el 观众, sigue habiendo ensayo, pero no 艺术. Silencio, morador.',
        ], [
          ['这个演员很有名。', 'zhège yǎnyuán hěn yǒumíng.', 'Este actor es muy famoso.'],
          ['导演在舞台上。', 'dǎoyǎn zài wǔtái shang.', 'El director está en el escenario.'],
          ['观众很喜欢。', 'guānzhòng hěn xǐhuan.', 'Al público le gusta mucho.'],
        ]),
      ],
    ),
    lesson(
      'm45-l2',
      'Obras y museos',
      'vocab',
      [
        ...drill('w-yan-chang-hui'),
        ...drill('w-zuo-pin'),
        ...drill('w-zhan-lan'),
        ...drill('w-bo-wu-guan'),
        ...drill('w-she-ying'),
        noteStep('n-hsk4-exhibit'),
        build('明天有演唱会。', 'míngtiān yǒu yǎnchànghuì.', 'Mañana hay un concierto.'),
        build('这是他的作品。', 'zhè shì tā de zuòpǐn.', 'Esta es su obra.'),
        build('我们去博物馆看展览。', 'wǒmen qù bówùguǎn kàn zhǎnlǎn.', 'Vamos al museo a ver una exposición.'),
        build('我喜欢摄影。', 'wǒ xǐhuan shèyǐng.', 'Me gusta la fotografía.'),
      ],
      [
        grammar('n-hsk4-exhibit', '演唱会, 作品, 展览, 博物馆 y 摄影: la sala de exposiciones', [
          '演唱会 (yǎnchànghuì) es el concierto: 明天有演唱会 = "mañana hay un concierto". 演唱 es "cantar en público" y 会 la reunión. Se dice 看演唱会 o 去演唱会; el 音乐会 es el concierto clásico, con butaca y silencio.',
          '作品 (zuòpǐn) es la obra: 这是他的作品 = "esta es su obra". 作 "hacer/crear" + 品 "objeto". Se cuenta con 件 o 部 según el arte (一件作品, 一部作品). Es lo que queda cuando el 艺术家 ya no está.',
          '展览 (zhǎnlǎn) es la exposición: 我们去博物馆看展览 = "vamos al museo a ver una exposición". 展 "desplegar" + 览 "contemplar". Se visita, se inaugura y se cierra. El verbo es 办展览 ("organizar una exposición").',
          '博物馆 (bówùguǎn) es el museo: 博物馆很大 = "el museo es grande". 博物 "cosas diversas" + 馆 "edificio". Guarda 作品 y objetos; la 美术馆 es solo de arte. En un refugio, el 博物馆 es la memoria física.',
          '摄影 (shèyǐng) es la fotografía y fotografiar: 我喜欢摄影 = "me gusta la fotografía". 摄 "captar" + 影 "sombra/imagen". La persona es el 摄影师; el acto de disparar, 拍照. 摄影 es la disciplina; 拍照, el gesto.',
          'Tip del Overseer: el circuito cultural es 博物馆 → 展览 → 作品, y por fuera, 演唱会 y 摄影. Todo se puede visitar con dos frases: 在哪里？ y 多少钱？. El resto es mirar, morador.',
        ], [
          ['明天有演唱会。', 'míngtiān yǒu yǎnchànghuì.', 'Mañana hay un concierto.'],
          ['我们去博物馆看展览。', 'wǒmen qù bówùguǎn kàn zhǎnlǎn.', 'Vamos al museo a ver una exposición.'],
          ['我喜欢摄影。', 'wǒ xǐhuan shèyǐng.', 'Me gusta la fotografía.'],
        ]),
      ],
    ),
    lesson(
      'm45-l3',
      'Auditoría del Sector 52',
      'review',
      [
        match('w-yi-shu', 'w-yan-yuan', 'w-dao-yan', 'w-wu-tai'),
        match('w-yan-chang-hui', 'w-zuo-pin', 'w-zhan-lan', 'w-bo-wu-guan'),
        { type: 'listen', entry: 'w-guan-zhong' },
        { type: 'listen', entry: 'w-she-ying' },
        dictate('w-yi-shu'),
        dictate('w-zuo-pin'),
        typeP('w-yan-yuan'),
        typeP('w-zhan-lan'),
        build('这个演员很有名。', 'zhège yǎnyuán hěn yǒumíng.', 'Este actor es muy famoso.'),
        build('我们去博物馆看展览。', 'wǒmen qù bówùguǎn kàn zhǎnlǎn.', 'Vamos al museo a ver una exposición.'),
        ...practice('w-wu-tai'),
        ...practice('w-she-ying'),
        noteStep('n-hsk4-art-fin'),
      ],
      [
        grammar('n-hsk4-art-fin', 'CIERRE DEL SECTOR 52 · TELÓN ABAJO', [
          'Auditoría superada, morador. El reparto queda completo: 艺术, 演员, 导演, 舞台 y 观众; y la sala de exposiciones: 演唱会, 作品, 展览, 博物馆 y 摄影.',
          'Ya puedes hablar de una obra sin decir solo "me gusta": quién la 导演, qué 演员 sale, si hay 展览, dónde está el 博物馆 y si merece la pena el 演唱会.',
          'Los colectivos que no llevan 们: 观众, 听众 y 读者. Y la pareja que se confunde: 摄影 es la disciplina; 拍照, el acto de disparar. 作品 es lo que sobrevive al artista.',
          'Consejo del Overseer: el arte es el único archivo que no se oxida. El próximo tramo baja a la calle: deporte y vida sana. ACCESO CONCEDIDO · SECTOR 52 REGISTRADO.',
        ], [
          ['我喜欢艺术。', 'wǒ xǐhuan yìshù.', 'Me gusta el arte.'],
          ['明天有演唱会。', 'míngtiān yǒu yǎnchànghuì.', 'Mañana hay un concierto.'],
          ['这是他的作品。', 'zhè shì tā de zuòpǐn.', 'Esta es su obra.'],
        ]),
      ],
    ),
  ],
}
