/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 48 · HSK 4 — DINERO Y CONSUMO (módulo 10 · piloto)

   Décimo tramo del nivel 4: gastar, ahorrar y pagar.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m41: VaultModule = {
  id: 'm41',
  hsk: 4,
  code: 'S-48',
  title: 'Dinero y consumo',
  subtitle: 'gastar, ahorrar y pagar · décimo tramo del nivel 4',
  entries: [
    e('w-xiao-fei', '消费', 'xiāofèi', 'consumo; consumir', '🛒'),
    e('w-hua-fei', '花费', 'huāfèi', 'gastar, costar; gasto', '💸'),
    e('w-lang-fei', '浪费', 'làngfèi', 'desperdiciar, derrochar', '🗑️'),
    e('w-sheng-qian', '省钱', 'shěngqián', 'ahorrar dinero', '🐖', '省 = ahorrar · 钱 = dinero'),
    e('w-cun-qian', '存钱', 'cúnqián', 'guardar dinero, depositar', '🏦', '存 = guardar · 钱 = dinero'),
    e('w-zhang-hu', '账户', 'zhànghù', 'cuenta (bancaria)', '🔐'),
    e('w-xian-jin', '现金', 'xiànjīn', 'dinero en efectivo', '💵'),
    e('w-xin-yong-ka', '信用卡', 'xìnyòngkǎ', 'tarjeta de crédito', '💳'),
    e('w-fu-kuan', '付款', 'fùkuǎn', 'pagar, efectuar el pago', '🧾'),
    e('w-zhe-kou', '折扣', 'zhékòu', 'descuento', '🏷️'),
  ],
  lessons: [
    lesson(
      'm41-l1',
      'Gastar y ahorrar',
      'vocab',
      [
        ...drill('w-xiao-fei'),
        ...drill('w-hua-fei'),
        ...drill('w-lang-fei'),
        ...drill('w-sheng-qian'),
        ...drill('w-cun-qian'),
        noteStep('n-hsk4-money'),
        build('我们每天都要消费。', 'wǒmen měitiān dōu yào xiāofèi.', 'Consumimos todos los días.'),
        build('这个手机花费很多钱。', 'zhège shǒujī huāfèi hěn duō qián.', 'Este móvil cuesta mucho dinero.'),
        build('不要浪费食物。', 'bú yào làngfèi shíwù.', 'No desperdicies comida.'),
        build('我想省钱买房子。', 'wǒ xiǎng shěngqián mǎi fángzi.', 'Quiero ahorrar para comprar una casa.'),
      ],
      [
        grammar('n-hsk4-money', '消费, 花费, 浪费, 省钱 y 存钱: el flujo del dinero', [
          '消费 (xiāofèi) es el consumo y consumir: 我们每天都要消费 = "consumimos todos los días". Es un término amplio, casi técnico: cubre comprar, usar servicios y gastar. En la publicidad aparece como 消费者 ("consumidor"), ficha que llegará más adelante.',
          '花费 (huāfèi) es gastar o costar: 这个手机花费很多钱 = "este móvil cuesta mucho dinero". Puede llevar tiempo detrás: 花费两个小时 = "dedicar dos horas". Es neutro; no juzga si el gasto fue bueno o malo.',
          '浪费 (làngfèi) es desperdiciar: 不要浪费食物 = "no desperdicies comida". A diferencia de 花费, 浪费 siempre lleva juicio negativo: dinero, tiempo, agua o comida tirados. Su opuesto es 节约 (S-45).',
          '省钱 (shěngqián) es ahorrar dinero, verbo-objeto: 省 "ahorrar" + 钱 "dinero". 我想省钱买房子 = "quiero ahorrar para comprar una casa". Se separa: 省了不少钱 = "he ahorrado bastante dinero".',
          '存钱 (cúnqián) también es ahorrar, pero con matiz de guardar o depositar: 我每个月存钱 = "cada mes guardo dinero". 省钱 es gastar menos; 存钱 es apartar lo que no se gasta. Puedes 省钱 sin 存钱, pero no al revés.',
          'Tip del Overseer: el ciclo del morador es simple — 消费 para vivir, 花费 lo justo, nunca 浪费, y si puedes, 省钱 y 存钱. La caravana no se financia con buenas intenciones, morador.',
        ], [
          ['这个手机花费很多钱。', 'zhège shǒujī huāfèi hěn duō qián.', 'Este móvil cuesta mucho dinero.'],
          ['不要浪费食物。', 'bú yào làngfèi shíwù.', 'No desperdicies comida.'],
          ['我想省钱买房子。', 'wǒ xiǎng shěngqián mǎi fángzi.', 'Quiero ahorrar para comprar una casa.'],
        ]),
      ],
    ),
    lesson(
      'm41-l2',
      'Pagar',
      'vocab',
      [
        ...drill('w-zhang-hu'),
        ...drill('w-xian-jin'),
        ...drill('w-xin-yong-ka'),
        ...drill('w-fu-kuan'),
        ...drill('w-zhe-kou'),
        noteStep('n-hsk4-payment'),
        build('我开了一个账户。', 'wǒ kāi le yí ge zhànghù.', 'He abierto una cuenta.'),
        build('你带现金了吗？', 'nǐ dài xiànjīn le ma?', '¿Llevas efectivo?'),
        build('我可以用信用卡吗？', 'wǒ kěyǐ yòng xìnyòngkǎ ma?', '¿Puedo usar tarjeta de crédito?'),
        build('这个星期有折扣。', 'zhège xīngqī yǒu zhékòu.', 'Esta semana hay descuento.'),
      ],
      [
        grammar('n-hsk4-payment', '账户, 现金, 信用卡, 付款 y 折扣: la caja', [
          '账户 (zhànghù) es la cuenta bancaria: 我开了一个账户 = "he abierto una cuenta". 开 is el verbo de abrir cuentas, no ✗打开. El dinero vive en el 账户; la tarjeta solo lo mueve.',
          '现金 (xiànjīn) es el efectivo: 你带现金了吗？ = "¿llevas efectivo?". Su pareja es 刷卡 ("pasar la tarjeta"). En China el móvil ha desplazado a ambos, pero 现金 sigue siendo el plan B del refugio.',
          '信用卡 (xìnyòngkǎ) es la tarjeta de crédito: 信 "crédito" + 用 "uso" + 卡 "tarjeta". 我可以用信用卡吗？ = "¿puedo usar tarjeta de crédito?". Sin 信用 queda 银行卡, la tarjeta bancaria normal.',
          '付款 (fùkuǎn) es efectuar el pago: 请在这里付款 = "pague aquí". Es formal y encaja en carteles y cajas. En conversación se oye más 付钱 o 买单. 付 va delante: 付款 / 付现金.',
          '折扣 (zhékòu) es el descuento: 这个星期有折扣 = "esta semana hay descuento". El verbo es 打折: 打八折 = "un 20 % de descuento" (pagar el 80 %). Ojo: 八折 no es "8 %", es "80 % del precio".',
          'Tip del Overseer: en la caja solo hay tres preguntas — ¿账户 o 现金?, ¿信用卡 o móvil?, ¿hay 折扣? Responderlas con soltura te ahorra más dinero que cualquier cupón. A pagar, morador.',
        ], [
          ['我可以用信用卡吗？', 'wǒ kěyǐ yòng xìnyòngkǎ ma?', '¿Puedo usar tarjeta de crédito?'],
          ['这个星期有折扣。', 'zhège xīngqī yǒu zhékòu.', 'Esta semana hay descuento.'],
          ['请在这里付款。', 'qǐng zài zhèlǐ fùkuǎn.', 'Pague aquí, por favor.'],
        ]),
      ],
    ),
    lesson(
      'm41-l3',
      'Auditoría del Sector 48',
      'review',
      [
        match('w-xiao-fei', 'w-hua-fei', 'w-lang-fei', 'w-sheng-qian'),
        match('w-zhang-hu', 'w-xian-jin', 'w-xin-yong-ka', 'w-fu-kuan'),
        { type: 'listen', entry: 'w-cun-qian' },
        { type: 'listen', entry: 'w-zhe-kou' },
        dictate('w-hua-fei'),
        dictate('w-xin-yong-ka'),
        typeP('w-lang-fei'),
        typeP('w-fu-kuan'),
        build('不要浪费食物。', 'bú yào làngfèi shíwù.', 'No desperdicies comida.'),
        build('我可以用信用卡吗？', 'wǒ kěyǐ yòng xìnyòngkǎ ma?', '¿Puedo usar tarjeta de crédito?'),
        ...practice('w-sheng-qian'),
        ...practice('w-zhang-hu'),
        noteStep('n-hsk4-money-fin'),
      ],
      [
        grammar('n-hsk4-money-fin', 'CIERRE DEL SECTOR 48 · CAJA CUADRADA', [
          'Auditoría superada, morador. El flujo del dinero queda claro: 消费, 花费, 浪费, 省钱 y 存钱; y la caja resuelta: 账户, 现金, 信用卡, 付款 y 折扣.',
          'Ya puedes describir tu economía sin rodeos: en qué 消费, cuánto 花费, qué no 浪费, cómo 省钱 y dónde 存钱. Y en la tienda, pagar con 现金 o 信用卡 aprovechando el 折扣.',
          'El matiz que separa niveles: 省钱 es gastar menos; 存钱 es guardar; 浪费 es el juicio negativo; 花费 es neutro. Y 打八折 significa pagar el 80 %, no el 8 %.',
          'Consejo del Overseer: el dinero es munición, no trofeo. El próximo tramo viaja: maletas, fronteras y reservas. ACCESO CONCEDIDO · SECTOR 48 REGISTRADO.',
        ], [
          ['我们每天都要消费。', 'wǒmen měitiān dōu yào xiāofèi.', 'Consumimos todos los días.'],
          ['这个星期有折扣。', 'zhège xīngqī yǒu zhékòu.', 'Esta semana hay descuento.'],
          ['我每个月存钱。', 'wǒ měi ge yuè cúnqián.', 'Cada mes guardo dinero.'],
        ]),
      ],
    ),
  ],
}
