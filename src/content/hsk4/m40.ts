/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 47 · HSK 4 — AMOR Y RELACIONES (módulo 9 · piloto)

   Noveno tramo del nivel 4: sentimientos, pareja y convivencia.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m40: VaultModule = {
  id: 'm40',
  hsk: 4,
  code: 'S-47',
  title: 'Amor y relaciones',
  subtitle: 'sentimientos, pareja y convivencia · noveno tramo del nivel 4',
  entries: [
    e('w-gan-qing', '感情', 'gǎnqíng', 'sentimientos, afecto; relación', '💞'),
    e('w-ai-qing', '爱情', 'àiqíng', 'amor (romántico)', '❤️'),
    e('w-lian-ai', '恋爱', "liàn'ài", 'enamoramiento; estar de novios', '🌹'),
    e('w-yue-hui', '约会', 'yuēhuì', 'cita, salir con alguien', '📅'),
    e('w-lang-man', '浪漫', 'làngmàn', 'romántico, romántica', '🕯️'),
    e('w-xin-ren', '信任', 'xìnrèn', 'confiar, confianza', '🤝'),
    e('w-zun-zhong', '尊重', 'zūnzhòng', 'respetar, respeto', '🙏'),
    e('w-li-jie', '理解', 'lǐjiě', 'entender, comprender', '💡'),
    e('w-chao-jia', '吵架', 'chǎojià', 'discutir, pelearse', '💥', '吵 = alborotar · 架 = pelea'),
    e('w-he-hao', '和好', 'héhǎo', 'reconciliarse, hacer las paces', '🕊️'),
  ],
  lessons: [
    lesson(
      'm40-l1',
      'Sentimientos',
      'vocab',
      [
        ...drill('w-gan-qing'),
        ...drill('w-ai-qing'),
        ...drill('w-lian-ai'),
        ...drill('w-yue-hui'),
        ...drill('w-lang-man'),
        noteStep('n-hsk4-love'),
        build('他们的感情很好。', 'tāmen de gǎnqíng hěn hǎo.', 'Su relación es muy buena.'),
        build('爱情需要信任。', 'àiqíng xūyào xìnrèn.', 'El amor necesita confianza.'),
        build('他们在谈恋爱。', "tāmen zài tán liàn'ài.", 'Están saliendo juntos.'),
        build('明天我们有约会。', 'míngtiān wǒmen yǒu yuēhuì.', 'Mañana tenemos una cita.'),
      ],
      [
        grammar('n-hsk4-love', '感情, 爱情, 恋爱, 约会 y 浪漫: el mapa del corazón', [
          '感情 (gǎnqíng) son los sentimientos y, por extensión, la relación: 他们的感情很好 = "su relación es muy buena". Es la palabra paraguas: cubre afecto, cariño y vínculo. 爱情 (àiqíng) es más estrecho: el amor romántico, el de las parejas.',
          '爱情 (àiqíng) es el amor de pareja: 爱情需要信任 = "el amor necesita confianza". No se usa para el cariño familiar (亲情) ni para la amistad (友情). Cada tipo de amor tiene su nombre; 爱情 es el que enciende velas.',
          '恋爱 (liàn\'ài) es el enamoramiento o estar de novios: 他们在谈恋爱 = "están saliendo juntos" (谈 = "hablar/tratar", 恋爱 = "amor"). Se dice 谈恋爱, no ✗做恋爱. Es el proceso; 爱情 es el sentimiento; 感情 es el vínculo.',
          '约会 (yuēhuì) es la cita: 明天我们有约会 = "mañana tenemos una cita". Funciona como sustantivo y como verbo (我们约会吧 = "quedemos"). Una 约会 puede ser romántica o no; el contexto pone la vela.',
          '浪漫 (làngmàn) es romántico: 这是一个浪漫的夜晚 = "es una noche romántica". Es un adjetivo de dos sílabas que se usa con 很: 他很浪漫. Ojo: 浪漫 describe el estilo; 爱情 describe el sentimiento. Una cita puede ser 浪漫 sin que haya 爱情 todavía.',
          'Tip del Overseer: el corazón tiene su propia burocracia — primero 感情, luego 恋爱, con suerte 爱情, y de vez en cuando una 约会 浪漫. Ningún paso se puede saltar, morador.',
        ], [
          ['他们的感情很好。', 'tāmen de gǎnqíng hěn hǎo.', 'Su relación es muy buena.'],
          ['爱情需要信任。', 'àiqíng xūyào xìnrèn.', 'El amor necesita confianza.'],
          ['这是一个浪漫的夜晚。', 'zhè shì yí ge làngmàn de yèwǎn.', 'Es una noche romántica.'],
        ]),
      ],
    ),
    lesson(
      'm40-l2',
      'Confianza y respeto',
      'vocab',
      [
        ...drill('w-xin-ren'),
        ...drill('w-zun-zhong'),
        ...drill('w-li-jie'),
        ...drill('w-chao-jia'),
        ...drill('w-he-hao'),
        noteStep('n-hsk4-relationship'),
        build('我信任你。', 'wǒ xìnrèn nǐ.', 'Confío en ti.'),
        build('我们要尊重别人。', 'wǒmen yào zūnzhòng biéren.', 'Tenemos que respetar a los demás.'),
        build('我理解你的想法。', 'wǒ lǐjiě nǐ de xiǎngfǎ.', 'Entiendo tu idea.'),
        build('他们昨天吵架了。', 'tāmen zuótiān chǎojià le.', 'Ayer discutieron.'),
      ],
      [
        grammar('n-hsk4-relationship', '信任, 尊重, 理解, 吵架 y 和好: el mantenimiento', [
          '信任 (xìnrèn) es confiar: 我信任你 = "confío en ti". Es un verbo transitivo que toma persona o cosa: 信任朋友, 信任能力. Se construye sin preposición; el objeto va directo. Su opuesto es 怀疑 ("dudar").',
          '尊重 (zūnzhòng) es respetar: 我们要尊重别人 = "tenemos que respetar a los demás". Se respeta a personas, opiniones y decisiones. Es más amplio que 尊敬 (respeto reverencial hacia mayores): 尊重 es horizontal; 尊敬, vertical.',
          '理解 (lǐjiě) es entender o comprender: 我理解你的想法 = "entiendo tu idea". Más profundo que 懂 (S-20): 懂 es captar el significado; 理解 es comprender las razones. Se puede 理解 sin estar de acuerdo.',
          '吵架 (chǎojià) es discutir o pelearse, verbo-objeto: 吵 "alborotar" + 架 "pelea". 他们昨天吵架了 = "ayer discutieron". Se separa: 吵了一架 = "tuvieron una pelea". No implica violencia física; es la discusión fuerte.',
          '和好 (héhǎo) es reconciliarse: 他们很快就和好了 = "pronto hicieron las paces". 和 es "armonía" y 好 "bien": volver al estado bueno. Es el cierre natural de un 吵架, aunque no siempre llegue.',
          'Tip del Overseer: una relación se mantiene con tres herramientas — 信任, 尊重 y 理解 — y se repara con 和好 cuando el 吵架 hace su trabajo. Sin las tres primeras, la cuarta no basta. Cuídate, morador.',
        ], [
          ['我信任你。', 'wǒ xìnrèn nǐ.', 'Confío en ti.'],
          ['我们要尊重别人。', 'wǒmen yào zūnzhòng biéren.', 'Tenemos que respetar a los demás.'],
          ['他们昨天吵架了。', 'tāmen zuótiān chǎojià le.', 'Ayer discutieron.'],
        ]),
      ],
    ),
    lesson(
      'm40-l3',
      'Auditoría del Sector 47',
      'review',
      [
        match('w-gan-qing', 'w-ai-qing', 'w-lian-ai', 'w-yue-hui'),
        match('w-xin-ren', 'w-zun-zhong', 'w-li-jie', 'w-chao-jia'),
        { type: 'listen', entry: 'w-lang-man' },
        { type: 'listen', entry: 'w-he-hao' },
        dictate('w-gan-qing'),
        dictate('w-zun-zhong'),
        typeP('w-lian-ai'),
        typeP('w-chao-jia'),
        build('爱情需要信任。', 'àiqíng xūyào xìnrèn.', 'El amor necesita confianza.'),
        build('我理解你的想法。', 'wǒ lǐjiě nǐ de xiǎngfǎ.', 'Entiendo tu idea.'),
        ...practice('w-yue-hui'),
        ...practice('w-he-hao'),
        noteStep('n-hsk4-love-fin'),
      ],
      [
        grammar('n-hsk4-love-fin', 'CIERRE DEL SECTOR 47 · CORAZÓN EN ORDEN', [
          'Auditoría superada, morador. El mapa del corazón queda completo: 感情, 爱情, 恋爱, 约会 y 浪漫; y el kit de mantenimiento: 信任, 尊重, 理解, 吵架 y 和好.',
          'Ya puedes hablar de una relación sin reducirlo todo a "me gusta": distinguir 感情 de 爱情, decir que están 谈恋爱, concertar una 约会 y sobrevivir a un 吵架 con 和好.',
          'La clave está en los matices: 信任 es confiar, 尊重 es respetar, 理解 es comprender — y se pueden dar por separado. La pareja perfecta no es la que no discute, sino la que sabe 和好.',
          'Consejo del Overseer: los sentimientos también se entrenan con vocabulario. El próximo tramo cambia de tercio: dinero, compras y consumo. ACCESO CONCEDIDO · SECTOR 47 REGISTRADO.',
        ], [
          ['他们的感情很好。', 'tāmen de gǎnqíng hěn hǎo.', 'Su relación es muy buena.'],
          ['我信任你。', 'wǒ xìnrèn nǐ.', 'Confío en ti.'],
          ['他们很快就和好了。', 'tāmen hěn kuài jiù héhǎo le.', 'Pronto hicieron las paces.'],
        ]),
      ],
    ),
  ],
}
