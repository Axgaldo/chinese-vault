/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 58 · HSK 4 — MEDIOS Y NOTICIAS (módulo 20 · piloto)

   Vigésimo tramo del nivel 4: prensa, pantallas y opinión pública.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m51: VaultModule = {
  id: 'm51',
  hsk: 4,
  code: 'S-58',
  title: 'Medios y noticias',
  subtitle: 'prensa, pantallas y opinión · vigésimo tramo del nivel 4',
  entries: [
    e('w-ji-zhe', '记者', 'jìzhě', 'periodista, reportero', '🎙️'),
    e('w-cai-fang', '采访', 'cǎifǎng', 'entrevistar, entrevista', '🎤'),
    e('w-bao-dao', '报道', 'bàodào', 'reportaje; informar, cubrir', '📰'),
    e('w-mei-ti', '媒体', 'méitǐ', 'medios de comunicación', '📡'),
    e('w-za-zhi', '杂志', 'zázhì', 'revista', '📖'),
    e('w-guang-gao', '广告', 'guǎnggào', 'anuncio, publicidad', '📢'),
    e('w-zhi-bo', '直播', 'zhíbō', 'emisión en directo, retransmitir', '🔴'),
    e('w-xiao-xi', '消息', 'xiāoxi', 'noticia, mensaje, información', '✉️', 'xi neutra: xiāoxi'),
    e('w-xin-xi', '信息', 'xìnxī', 'información, datos', '💾'),
    e('w-yu-lun', '舆论', 'yúlùn', 'opinión pública', '🗣️'),
  ],
  lessons: [
    lesson(
      'm51-l1',
      'La noticia',
      'vocab',
      [
        ...drill('w-ji-zhe'),
        ...drill('w-cai-fang'),
        ...drill('w-bao-dao'),
        ...drill('w-xiao-xi'),
        ...drill('w-yu-lun'),
        noteStep('n-hsk4-news'),
        build('记者在采访他。', 'jìzhě zài cǎifǎng tā.', 'Un periodista lo está entrevistando.'),
        build('这是一条新闻。', 'zhè shì yì tiáo xīnwén.', 'Esta es una noticia.'),
        build('报道很真实。', 'bàodào hěn zhēnshí.', 'El reportaje es muy veraz.'),
        build('消息传得很快。', 'xiāoxi chuán de hěn kuài.', 'La noticia se extiende muy rápido.'),
      ],
      [
        grammar('n-hsk4-news', '记者, 采访, 报道, 消息 y 舆论: la redacción', [
          '记者 (jìzhě) es el periodista: 记者在采访他 = "un periodista lo está entrevistando". 记 "registrar" + 者 "el que hace". Es quien busca la noticia; el 编辑 la publica. El 记者 pregunta; el 编辑 decide qué sale.',
          '采访 (cǎifǎng) es entrevistar y la entrevista: 记者在采访他 = "un periodista lo está entrevistando". 采 "recoger" + 访 "visitar". Se 采访 a una persona, no a un lugar. El resultado es la 采访, que puede ser en directo o grabada.',
          '报道 (bàodào) es el reportaje y también informar: 报道很真实 = "el reportaje es muy veraz". 报 "informar" + 道 "decir". Se 报道 un hecho, no una opinión. Una 报道 puede ser neutral o sesgada; eso ya es otra discusión.',
          '消息 (xiāoxi, con xi NEUTRA) es la noticia o el mensaje: 消息传得很快 = "la noticia se extiende muy rápido". Es más cotidiano que 新闻 (S-19): 新闻 es el género informativo; 消息, el aviso que corre. También es "mensaje" de móvil.',
          '舆论 (yúlùn) es la opinión pública: 舆论很重要 = "la opinión pública importa". 舆 "carro/vehículo" + 论 "discusión". Es lo que la gente dice cuando nadie firma. Se forma con 媒体 y se mide con encuestas; puede premiar o hundir.',
          'Tip del Overseer: la redacción funciona en cadena — el 记者 采访, escribe la 报道, la 消息 sale y la 舆论 la amplifica o la entierra. Tú decides en qué eslabón confiar, morador.',
        ], [
          ['记者在采访他。', 'jìzhě zài cǎifǎng tā.', 'Un periodista lo está entrevistando.'],
          ['报道很真实。', 'bàodào hěn zhēnshí.', 'El reportaje es muy veraz.'],
          ['消息传得很快。', 'xiāoxi chuán de hěn kuài.', 'La noticia se extiende muy rápido.'],
        ]),
      ],
    ),
    lesson(
      'm51-l2',
      'Pantallas',
      'vocab',
      [
        ...drill('w-mei-ti'),
        ...drill('w-za-zhi'),
        ...drill('w-guang-gao'),
        ...drill('w-zhi-bo'),
        ...drill('w-xin-xi'),
        noteStep('n-hsk4-media'),
        build('我在看直播。', 'wǒ zài kàn zhíbō.', 'Estoy viendo la emisión en directo.'),
        build('这个广告很有趣。', 'zhège guǎnggào hěn yǒuqù.', 'Este anuncio es muy interesante.'),
        build('媒体有很大影响。', 'méitǐ yǒu hěn dà yǐngxiǎng.', 'Los medios tienen mucha influencia.'),
        build('信息太多了。', 'xìnxī tài duō le.', 'Hay demasiada información.'),
      ],
      [
        grammar('n-hsk4-media', '媒体, 杂志, 广告, 直播 y 信息: el canal', [
          '媒体 (méitǐ) son los medios de comunicación: 媒体有很大影响 = "los medios tienen mucha influencia". 媒 "intermediario" + 体 "cuerpo". Incluye prensa, radio, televisión y redes. Se dice 媒体报道 cuando la noticia ya es pública.',
          '杂志 (zázhì) es la revista: 我在看杂志 = "estoy leyendo una revista". 杂 "mixto" + 志 "registro". Se publica por números (一期杂志). El 报纸 (S-22) es diario; la 杂志, periódica y más lenta. Cada una tiene su ritmo.',
          '广告 (guǎnggào) es el anuncio y la publicidad: 这个广告很有趣 = "este anuncio es muy interesante". 广 "amplio" + 告 "anunciar". Vive de la atención: si no se recuerda, no funciona. Y casi nunca es información neutral.',
          '直播 (zhíbō) es la emisión en directo: 我在看直播 = "estoy viendo la emisión en directo". 直 "directo" + 播 "emitir". Se opone a 录播 ("grabado"). Lo bueno: no hay edición. Lo malo: no hay segunda toma.',
          '信息 (xìnxī) es la información: 信息太多了 = "hay demasiada información". 信 "mensaje" + 息 "noticia". Es el dato, no el juicio. 消息 es el aviso concreto; 信息, el conjunto. Y no todo 信息 es 新闻: la mayoría es ruido.',
          'Tip del Overseer: en la era de la pantalla, la atención es el recurso escaso. 媒体, 杂志, 广告, 直播 e 信息 compiten por la tuya. Filtra antes de creer, morador.',
        ], [
          ['我在看直播。', 'wǒ zài kàn zhíbō.', 'Estoy viendo la emisión en directo.'],
          ['媒体有很大影响。', 'méitǐ yǒu hěn dà yǐngxiǎng.', 'Los medios tienen mucha influencia.'],
          ['信息太多了。', 'xìnxī tài duō le.', 'Hay demasiada información.'],
        ]),
      ],
    ),
    lesson(
      'm51-l3',
      'Auditoría del Sector 58',
      'review',
      [
        match('w-ji-zhe', 'w-cai-fang', 'w-bao-dao', 'w-xiao-xi'),
        match('w-mei-ti', 'w-za-zhi', 'w-guang-gao', 'w-zhi-bo'),
        { type: 'listen', entry: 'w-yu-lun' },
        { type: 'listen', entry: 'w-xin-xi' },
        dictate('w-ji-zhe'),
        dictate('w-mei-ti'),
        typeP('w-cai-fang'),
        typeP('w-guang-gao'),
        build('这是一条新闻。', 'zhè shì yì tiáo xīnwén.', 'Esta es una noticia.'),
        build('我在看直播。', 'wǒ zài kàn zhíbō.', 'Estoy viendo la emisión en directo.'),
        ...practice('w-bao-dao'),
        ...practice('w-yu-lun'),
        noteStep('n-hsk4-news-fin'),
      ],
      [
        grammar('n-hsk4-news-fin', 'CIERRE DEL SECTOR 58 · EDICIÓN CERRADA', [
          'Auditoría superada, morador. La redacción queda montada: 记者, 采访, 报道, 消息 y 舆论; y el canal: 媒体, 杂志, 广告, 直播 e 信息.',
          'Ya puedes leer la prensa con distancia: quién 采访, qué se 报道, de dónde viene la 消息 y cómo responde la 舆论. Y distinguir un 广告 de una noticia, que es la destreza más útil del siglo.',
          'Los pares que importan: 新闻 (género) / 消息 (aviso), 信息 (dato) / 舆论 (juicio colectivo) y 直播 / 录播. El 媒体 no informa gratis: cobra en atención.',
          'Consejo del Overseer: la información es munición; verifica antes de disparar. El próximo tramo cierra el nivel 4 con una auditoría general. ACCESO CONCEDIDO · SECTOR 58 REGISTRADO.',
        ], [
          ['记者在采访他。', 'jìzhě zài cǎifǎng tā.', 'Un periodista lo está entrevistando.'],
          ['这个广告很有趣。', 'zhège guǎnggào hěn yǒuqù.', 'Este anuncio es muy interesante.'],
          ['信息太多了。', 'xìnxī tài duō le.', 'Hay demasiada información.'],
        ]),
      ],
    ),
  ],
}
