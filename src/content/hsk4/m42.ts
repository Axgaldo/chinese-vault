/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 49 · HSK 4 — VIAJES Y FRONTERAS (módulo 11 · piloto)

   Undécimo tramo del nivel 4: billetes, maletas y aduanas.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m42: VaultModule = {
  id: 'm42',
  hsk: 4,
  code: 'S-49',
  title: 'Viajes y fronteras',
  subtitle: 'vuelos, maletas y aduanas · undécimo tramo del nivel 4',
  entries: [
    e('w-hang-ban', '航班', 'hángbān', 'vuelo (programado)', '✈️'),
    e('w-ji-piao', '机票', 'jīpiào', 'billete de avión', '🎫'),
    e('w-xing-li', '行李', 'xíngli', 'equipaje', '🧳', 'li neutra: xíngli'),
    e('w-qian-zheng', '签证', 'qiānzhèng', 'visado', '🛂'),
    e('w-hai-guan', '海关', 'hǎiguān', 'aduana', '🏛️'),
    e('w-yu-ding', '预订', 'yùdìng', 'reservar, hacer una reserva', '📲'),
    e('w-jiu-dian', '酒店', 'jiǔdiàn', 'hotel', '🏨'),
    e('w-dao-you', '导游', 'dǎoyóu', 'guía turístico', '🧑‍🏫'),
    e('w-jing-dian', '景点', 'jǐngdiǎn', 'punto turístico, atracción', '📸'),
    e('w-mi-lu', '迷路', 'mílù', 'perderse, extraviarse', '🗺️', '迷 = perderse · 路 = camino'),
  ],
  lessons: [
    lesson(
      'm42-l1',
      'Antes de volar',
      'vocab',
      [
        ...drill('w-hang-ban'),
        ...drill('w-ji-piao'),
        ...drill('w-xing-li'),
        ...drill('w-qian-zheng'),
        ...drill('w-hai-guan'),
        noteStep('n-hsk4-travel'),
        build('我的航班是明天的。', 'wǒ de hángbān shì míngtiān de.', 'Mi vuelo es mañana.'),
        build('我买了机票。', 'wǒ mǎi le jīpiào.', 'He comprado el billete de avión.'),
        build('我的行李很重。', 'wǒ de xíngli hěn zhòng.', 'Mi equipaje pesa mucho.'),
        build('我需要签证。', 'wǒ xūyào qiānzhèng.', 'Necesito un visado.'),
      ],
      [
        grammar('n-hsk4-travel', '航班, 机票, 行李, 签证 y 海关: el expediente del viajero', [
          '航班 (hángbān) es el vuelo programado: 我的航班是明天的 = "mi vuelo es mañana". 航 es "navegación aérea" y 班 el turno; juntos forman el número de vuelo. 飞机 es el aparato; 航班 es el servicio con hora y destino.',
          '机票 (jīpiào) es el billete de avión: 我买了机票 = "he comprado el billete". 机 abrevia 飞机 y 票 es "billete" (la misma sílaba de 车票, billete de tren). Se compra, se cambia y, si hay suerte, se reembolsa.',
          '行李 (xíngli, con li NEUTRA) es el equipaje, no contable: 我的行李很重 = "mi equipaje pesa mucho". Se cuenta con 件: 两件行李 = "dos maletas". No se dice ✗行李s; el chino no pluraliza así.',
          '签证 (qiānzhèng) es el visado: 签 "firmar" + 证 "certificado". 我需要签证 = "necesito un visado". Se tramita en el consulado y se enseña en la frontera; sin él, el 航班 sale sin ti.',
          '海关 (hǎiguān) es la aduana: 海 "mar" + 关 "paso/frontera". 海关在哪里？ = "¿dónde está la aduana?". Allí se declara lo que se lleva y se revisa el 行李. Es el último filtro antes de pisar el país.',
          'Tip del Overseer: el protocolo de salida tiene cuatro casillas — 机票 comprado, 签证 en regla, 行李 ligero y 航班 a la vista. El 海关 solo confirma que hiciste los deberes. Buen viaje, morador.',
        ], [
          ['我的航班是明天的。', 'wǒ de hángbān shì míngtiān de.', 'Mi vuelo es mañana.'],
          ['我买了机票。', 'wǒ mǎi le jīpiào.', 'He comprado el billete de avión.'],
          ['我需要签证。', 'wǒ xūyào qiānzhèng.', 'Necesito un visado.'],
        ]),
      ],
    ),
    lesson(
      'm42-l2',
      'En destino',
      'vocab',
      [
        ...drill('w-yu-ding'),
        ...drill('w-jiu-dian'),
        ...drill('w-dao-you'),
        ...drill('w-jing-dian'),
        ...drill('w-mi-lu'),
        noteStep('n-hsk4-trip'),
        build('我在网上预订酒店。', 'wǒ zài wǎngshang yùdìng jiǔdiàn.', 'Reservo el hotel por internet.'),
        build('酒店在市中心。', 'jiǔdiàn zài shì zhōngxīn.', 'El hotel está en el centro.'),
        build('我们请了一个导游。', 'wǒmen qǐng le yí ge dǎoyóu.', 'Hemos contratado a un guía.'),
        build('这个景点很有名。', 'zhège jǐngdiǎn hěn yǒumíng.', 'Esta atracción es muy famosa.'),
      ],
      [
        grammar('n-hsk4-trip', '预订, 酒店, 导游, 景点 y 迷路: el día turístico', [
          '预订 (yùdìng) es reservar con antelación: 我在网上预订酒店 = "reservo el hotel por internet". 预 "previo" + 订 "acordar". Se usa para hoteles, billetes y mesas. Sin 预, 订 sigue siendo reservar, pero el matiz de antelación se pierde.',
          '酒店 (jiǔdiàn) es el hotel: 酒店在市中心 = "el hotel está en el centro". 酒 "vino" + 店 "tienda/establecimiento"; en chino moderno, hotel. No confundir con 饭店 (restaurante u hotel, según región) ni con 宾馆 (hostal sencillo).',
          '导游 (dǎoyóu) es el guía turístico: 我们请了一个导游 = "hemos contratado a un guía". 导 "guiar" + 游 "viajar". El guía conoce el 景点 y, sobre todo, evita que el grupo se pierda.',
          '景点 (jǐngdiǎn) es la atracción turística: 这个景点很有名 = "esta atracción es muy famosa". 景 "paisaje" + 点 "punto". Se cuenta con 个; los 景点 se visitan, se fotografían y a veces se abarrotan.',
          '迷路 (mílù) es perderse, verbo-objeto: 迷 "perderse" + 路 "camino". 我们在城里迷路了 = "nos perdimos en la ciudad". Se separa: 迷了路. Es el accidente más común del turista y el mejor ejercicio de hablar chino.',
          'Tip del Overseer: el día turístico se organiza solo — 预订 el 酒店, contratar un 导游, visitar los 景点 y, si te 迷路, preguntar. Perderse también es una forma de aprender direcciones, morador.',
        ], [
          ['我在网上预订酒店。', 'wǒ zài wǎngshang yùdìng jiǔdiàn.', 'Reservo el hotel por internet.'],
          ['我们请了一个导游。', 'wǒmen qǐng le yí ge dǎoyóu.', 'Hemos contratado a un guía.'],
          ['我们在城里迷路了。', 'wǒmen zài chéng li mílù le.', 'Nos perdimos en la ciudad.'],
        ]),
      ],
    ),
    lesson(
      'm42-l3',
      'Auditoría del Sector 49',
      'review',
      [
        match('w-hang-ban', 'w-ji-piao', 'w-xing-li', 'w-qian-zheng'),
        match('w-yu-ding', 'w-jiu-dian', 'w-dao-you', 'w-jing-dian'),
        { type: 'listen', entry: 'w-hai-guan' },
        { type: 'listen', entry: 'w-mi-lu' },
        dictate('w-hang-ban'),
        dictate('w-jiu-dian'),
        typeP('w-xing-li'),
        typeP('w-qian-zheng'),
        build('我买了机票。', 'wǒ mǎi le jīpiào.', 'He comprado el billete de avión.'),
        build('酒店在市中心。', 'jiǔdiàn zài shì zhōngxīn.', 'El hotel está en el centro.'),
        ...practice('w-hai-guan'),
        ...practice('w-dao-you'),
        noteStep('n-hsk4-travel-fin'),
      ],
      [
        grammar('n-hsk4-travel-fin', 'CIERRE DEL SECTOR 49 · FRONTERA CRUZADA', [
          'Auditoría superada, morador. El expediente del viajero queda completo: 航班, 机票, 行李, 签证 y 海关; y el destino resuelto: 预订, 酒店, 导游, 景点 y 迷路.',
          'Ya puedes organizar un viaje de principio a fin: comprar el 机票, facturar el 行李, pasar el 海关, 预订 el 酒店 y recorrer los 景点 con o sin 导游.',
          'Dos detalles que delatan nivel: 行李 es incontable (dos maletas = 两件行李), y 迷路 es verbo-objeto (迷了路). Y el 航班 no es el avión: es el vuelo con su hora.',
          'Consejo del Overseer: viajar es el mejor examen oral. El próximo tramo vuelve a casa: la familia y las etapas de la vida. ACCESO CONCEDIDO · SECTOR 49 REGISTRADO.',
        ], [
          ['我的行李很重。', 'wǒ de xíngli hěn zhòng.', 'Mi equipaje pesa mucho.'],
          ['我在网上预订酒店。', 'wǒ zài wǎngshang yùdìng jiǔdiàn.', 'Reservo el hotel por internet.'],
          ['这个景点很有名。', 'zhège jǐngdiǎn hěn yǒumíng.', 'Esta atracción es muy famosa.'],
        ]),
      ],
    ),
  ],
}
