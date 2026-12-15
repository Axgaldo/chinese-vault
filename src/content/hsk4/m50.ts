/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 57 · HSK 4 — POLÍTICA Y SOCIEDAD (módulo 19 · piloto)

   Decimonoveno tramo del nivel 4: instituciones, votos y economía.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m50: VaultModule = {
  id: 'm50',
  hsk: 4,
  code: 'S-57',
  title: 'Política y sociedad',
  subtitle: 'instituciones, votos y economía · decimonoveno tramo del nivel 4',
  entries: [
    e('w-zheng-fu', '政府', 'zhèngfǔ', 'gobierno', '🏛️'),
    e('w-she-hui', '社会', 'shèhuì', 'sociedad', '👥'),
    e('w-gong-min', '公民', 'gōngmín', 'ciudadano', '🪪'),
    e('w-xuan-ju', '选举', 'xuǎnjǔ', 'elección, elegir por votación', '🗳️'),
    e('w-tou-piao', '投票', 'tóupiào', 'votar, emitir el voto', '✅'),
    e('w-zheng-ce', '政策', 'zhèngcè', 'política, medida política', '📃'),
    e('w-jing-ji', '经济', 'jīngjì', 'economía', '📈'),
    e('w-fa-zhan', '发展', 'fāzhǎn', 'desarrollo; desarrollarse', '🌱'),
    e('w-ren-kou', '人口', 'rénkǒu', 'población', '👨‍👩‍👧‍👦'),
    e('w-nong-cun', '农村', 'nóngcūn', 'campo, zona rural', '🌾'),
  ],
  lessons: [
    lesson(
      'm50-l1',
      'Instituciones',
      'vocab',
      [
        ...drill('w-zheng-fu'),
        ...drill('w-she-hui'),
        ...drill('w-gong-min'),
        ...drill('w-xuan-ju'),
        ...drill('w-tou-piao'),
        noteStep('n-hsk4-politics'),
        build('政府很关心教育。', 'zhèngfǔ hěn guānxīn jiàoyù.', 'Al gobierno le importa mucho la educación.'),
        build('社会在变化。', 'shèhuì zài biànhuà.', 'La sociedad está cambiando.'),
        build('每个公民都有权利。', 'měi ge gōngmín dōu yǒu quánlì.', 'Todo ciudadano tiene derechos.'),
        build('明天我们去投票。', 'míngtiān wǒmen qù tóupiào.', 'Mañana vamos a votar.'),
      ],
      [
        grammar('n-hsk4-politics', '政府, 社会, 公民, 选举 y 投票: el edificio público', [
          '政府 (zhèngfǔ) es el gobierno: 政府很关心教育 = "al gobierno le importa mucho la educación". 政 "asuntos públicos" + 府 "sede". Es la institución; el 国家 (S-31) es el país. El 政府 toma 政策; el 公民 las cumple o las discute.',
          '社会 (shèhuì) es la sociedad: 社会在变化 = "la sociedad está cambiando". 社 "grupo/altar" + 会 "reunión". Es el conjunto de personas y sus reglas no escritas. 社会主义 es el socialismo; 社会问题, los problemas sociales.',
          '公民 (gōngmín) es el ciudadano: 每个公民都有权利 = "todo ciudadano tiene derechos". 公 "público" + 民 "pueblo". Se es 公民 de un 国家, con 权利 (S-56) y 义务 (S-56). El 居民 solo vive allí; el 公民 pertenece legalmente.',
          '选举 (xuǎnjǔ) es la elección y elegir por votación: 他们在选举市长 = "están eligiendo al alcalde". 选 "escoger" + 举 "levantar". Se elige a personas; se decide en 投票. En un refugio también hay 选举, aunque sea para quién cocina.',
          '投票 (tóupiào) es votar: 明天我们去投票 = "mañana vamos a votar". 投 "depositar" + 票 "papeleta/voto" (la misma sílaba de 机票, S-49). Se vota por alguien (给…投票) y el resultado se cuenta al final del día.',
          'Tip del Overseer: el edificio público se recorre en orden — 政府 decide, 社会 sostiene, 公民 participa y 选举 + 投票 legitiman. Sin el último paso, los otros tres son decorado, morador.',
        ], [
          ['政府很关心教育。', 'zhèngfǔ hěn guānxīn jiàoyù.', 'Al gobierno le importa mucho la educación.'],
          ['每个公民都有权利。', 'měi ge gōngmín dōu yǒu quánlì.', 'Todo ciudadano tiene derechos.'],
          ['明天我们去投票。', 'míngtiān wǒmen qù tóupiào.', 'Mañana vamos a votar.'],
        ]),
      ],
    ),
    lesson(
      'm50-l2',
      'Economía y territorio',
      'vocab',
      [
        ...drill('w-zheng-ce'),
        ...drill('w-jing-ji'),
        ...drill('w-fa-zhan'),
        ...drill('w-ren-kou'),
        ...drill('w-nong-cun'),
        noteStep('n-hsk4-economy'),
        build('这是新的政策。', 'zhè shì xīn de zhèngcè.', 'Esta es la nueva política.'),
        build('经济正在发展。', 'jīngjì zhèngzài fāzhǎn.', 'La economía está creciendo.'),
        build('人口越来越多。', 'rénkǒu yuèláiyuè duō.', 'La población es cada vez mayor.'),
        build('农村的生活很简单。', 'nóngcūn de shēnghuó hěn jiǎndān.', 'La vida en el campo es muy sencilla.'),
      ],
      [
        grammar('n-hsk4-economy', '政策, 经济, 发展, 人口 y 农村: el mapa del país', [
          '政策 (zhèngcè) es la política como medida concreta: 这是新的政策 = "esta es la nueva política". 政 "asuntos públicos" + 策 "plan". Una 政策 se aprueba, se aplica y se revisa. 政治 es la política como actividad; 政策, la decisión.',
          '经济 (jīngjì) es la economía: 经济正在发展 = "la economía está creciendo". 经 "gestionar" + 济 "beneficiar". Cubre producción, comercio y dinero. 经济发展 es la frase fija del crecimiento; 经济危机, la de la caída.',
          '发展 (fāzhǎn) es el desarrollo y desarrollarse: 经济正在发展 = "la economía está creciendo". 发 "desplegar" + 展 "extender". Se usa con países, empresas, ciudades y personas. No es solo crecer: es crecer con estructura.',
          '人口 (rénkǒu) es la población: 人口越来越多 = "la población es cada vez mayor". 人 "persona" + 口 "boca" (se cuenta por bocas). 人口多 / 人口少; 人口问题 es el debate demográfico. Se mide en millones, no en unidades.',
          '农村 (nóngcūn) es el campo, la zona rural: 农村的生活很简单 = "la vida en el campo es muy sencilla". 农 "agricultura" + 村 "aldea". Su opuesto es 城市 (S-31). El 农民 es el campesino; el 农村, su territorio.',
          'Tip del Overseer: el mapa del país se lee en cuatro capas — 政策 (qué se decide), 经济 (qué se produce), 人口 (quién vive) y 农村 / 城市 (dónde vive). El 发展 es la línea que las une, morador.',
        ], [
          ['经济正在发展。', 'jīngjì zhèngzài fāzhǎn.', 'La economía está creciendo.'],
          ['人口越来越多。', 'rénkǒu yuèláiyuè duō.', 'La población es cada vez mayor.'],
          ['农村的生活很简单。', 'nóngcūn de shēnghuó hěn jiǎndān.', 'La vida en el campo es muy sencilla.'],
        ]),
      ],
    ),
    lesson(
      'm50-l3',
      'Auditoría del Sector 57',
      'review',
      [
        match('w-zheng-fu', 'w-she-hui', 'w-gong-min', 'w-xuan-ju'),
        match('w-zheng-ce', 'w-jing-ji', 'w-fa-zhan', 'w-ren-kou'),
        { type: 'listen', entry: 'w-tou-piao' },
        { type: 'listen', entry: 'w-nong-cun' },
        dictate('w-zheng-fu'),
        dictate('w-jing-ji'),
        typeP('w-she-hui'),
        typeP('w-xuan-ju'),
        build('每个公民都有权利。', 'měi ge gōngmín dōu yǒu quánlì.', 'Todo ciudadano tiene derechos.'),
        build('经济正在发展。', 'jīngjì zhèngzài fāzhǎn.', 'La economía está creciendo.'),
        ...practice('w-tou-piao'),
        ...practice('w-nong-cun'),
        noteStep('n-hsk4-politics-fin'),
      ],
      [
        grammar('n-hsk4-politics-fin', 'CIERRE DEL SECTOR 57 · ACTA DE LA ASAMBLEA', [
          'Auditoría superada, morador. El edificio público queda en pie: 政府, 社会, 公民, 选举 y 投票; y el mapa del país: 政策, 经济, 发展, 人口 y 农村.',
          'Ya puedes leer un titular y entenderlo: quién gobierna, qué 政策 se aprueba, cómo va la 经济, cuánta 人口 hay y qué pasa en el 农村. Vocabulario de periódico, no de folleto.',
          'Tres precisiones: 公民 no es lo mismo que 居民; 政策 es la medida y 政治 la actividad; y 发展 no siempre es crecer, es estructurarse. El 投票 es el único gesto que cuenta igual para todos.',
          'Consejo del Overseer: la sociedad es un refugio a gran escala. Si entiendes quién decide y quién paga, dejas de ser espectador. El próximo tramo entra en el mundo de los medios: noticias, prensa y publicidad. ACCESO CONCEDIDO · SECTOR 57 REGISTRADO.',
        ], [
          ['政府很关心教育。', 'zhèngfǔ hěn guānxīn jiàoyù.', 'Al gobierno le importa mucho la educación.'],
          ['这是新的政策。', 'zhè shì xīn de zhèngcè.', 'Esta es la nueva política.'],
          ['人口越来越多。', 'rénkǒu yuèláiyuè duō.', 'La población es cada vez mayor.'],
        ]),
      ],
    ),
  ],
}
