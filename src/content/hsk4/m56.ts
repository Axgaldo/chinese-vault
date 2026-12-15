/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 63 · HSK 4 — TRÁMITES Y OFICINAS (módulo 25 · oleada 2)

   Cuarto tramo de la oleada 2: ventanillas, formularios y correo.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m56: VaultModule = {
  id: 'm56',
  hsk: 4,
  code: 'S-63',
  title: 'Trámites y oficinas',
  subtitle: 'ventanillas, formularios y correo · cuarto tramo de la oleada 2',
  entries: [
    e('w-you-ju', '邮局', 'yóujú', 'oficina de correos', '📮'),
    e('w-xin-feng', '信封', 'xìnfēng', 'sobre (de carta)', '✉️'),
    e('w-you-piao', '邮票', 'yóupiào', 'sello, estampilla', '📬'),
    e('w-ji4', '寄', 'jì', 'enviar (por correo)', '📤'),
    e('w-chuang-kou', '窗口', 'chuāngkǒu', 'ventanilla, mostrador', '🪟'),
    e('w-shen-fen-zheng', '身份证', 'shēnfènzhèng', 'carné de identidad, DNI', '🪪'),
    e('w-biao-ge', '表格', 'biǎogé', 'formulario, tabla', '📋'),
    e('w-qian-zi', '签字', 'qiānzì', 'firmar, firma', '✍️'),
    e('w-fu-yin', '复印', 'fùyìn', 'fotocopiar, fotocopia', '🖨️'),
    e('w-qu-kuan', '取款', 'qǔkuǎn', 'retirar dinero, sacar efectivo', '🏧'),
  ],
  lessons: [
    lesson(
      'm56-l1',
      'El correo',
      'vocab',
      [
        ...drill('w-you-ju'),
        ...drill('w-xin-feng'),
        ...drill('w-you-piao'),
        ...drill('w-ji4'),
        ...drill('w-chuang-kou'),
        noteStep('n-hsk4-post'),
        build('邮局在银行旁边。', 'yóujú zài yínháng pángbiān.', 'La oficina de correos está al lado del banco.'),
        build('信封上写地址。', 'xìnfēng shang xiě dìzhǐ.', 'En el sobre se escribe la dirección.'),
        build('这张邮票很漂亮。', 'zhè zhāng yóupiào hěn piàoliang.', 'Este sello es muy bonito.'),
        build('我去邮局寄信。', 'wǒ qù yóujú jì xìn.', 'Voy a correos a enviar una carta.'),
      ],
      [
        grammar('n-hsk4-post', '邮局, 信封, 邮票, 寄 y 窗口: la ruta de una carta', [
          '邮局 (yóujú) es la oficina de correos: 邮局在银行旁边 = "correos está al lado del banco". 邮 "correo" + 局 "oficina". Allí se envían cartas y paquetes, se compran sellos y se recoge lo certificado. El 邮递员 es el cartero.',
          '信封 (xìnfēng) es el sobre: 信封上写地址 = "en el sobre se escribe la dirección". 信 "carta" + 封 "cerrar/sellar". Se escribe el destinatario y el remitente. Sin 信封 no hay carta que valga, por muy buena que sea la letra.',
          '邮票 (yóupiào) es el sello: 这张邮票很漂亮 = "este sello es muy bonito". 邮 "correo" + 票 "billete/recibo". Se pega en el 信封 (贴邮票) y su precio depende del destino y del peso. Hoy comparte oficio con el 二维码 (S-61).',
          '寄 (jì) es enviar por correo: 我去邮局寄信 = "voy a correos a enviar una carta". Se usa con cartas y paquetes: 寄信, 寄包裹. No confundir con 发 (fā), que es enviar un mensaje, un correo electrónico o un mensaje de móvil.',
          '窗口 (chuāngkǒu) es la ventanilla: 请去三号窗口 = "vaya a la ventanilla tres". 窗 "ventana" + 口 "boca". En cualquier oficina hay que mirar el número de 窗口 antes de hacer cola (S-41). El 窗口 físico es la puerta de la 窗口 digital.',
          'Tip del Overseer: la carta recorre cuatro estaciones — comprar el 信封 y el 邮票, escribir la dirección, 寄 en el 邮局 y esperar. El 窗口 es donde se decide si el viaje empieza o no, morador.',
        ], [
          ['邮局在银行旁边。', 'yóujú zài yínháng pángbiān.', 'La oficina de correos está al lado del banco.'],
          ['我去邮局寄信。', 'wǒ qù yóujú jì xìn.', 'Voy a correos a enviar una carta.'],
          ['请去三号窗口。', 'qǐng qù sān hào chuāngkǒu.', 'Vaya a la ventanilla tres, por favor.'],
        ]),
      ],
    ),
    lesson(
      'm56-l2',
      'El formulario',
      'vocab',
      [
        ...drill('w-shen-fen-zheng'),
        ...drill('w-biao-ge'),
        ...drill('w-qian-zi'),
        ...drill('w-fu-yin'),
        ...drill('w-qu-kuan'),
        noteStep('n-hsk4-paperwork'),
        build('请出示身份证。', 'qǐng chūshì shēnfènzhèng.', 'Muestre su carné de identidad, por favor.'),
        build('请填这张表格。', 'qǐng tián zhè zhāng biǎogé.', 'Rellene este formulario, por favor.'),
        build('请在这里签字。', 'qǐng zài zhèlǐ qiānzì.', 'Firme aquí, por favor.'),
        build('请复印护照。', 'qǐng fùyìn hùzhào.', 'Fotocopie el pasaporte, por favor.'),
      ],
      [
        grammar('n-hsk4-paperwork', '身份证, 表格, 签字, 复印 y 取款: el mostrador', [
          '身份证 (shēnfènzhèng) es el carné de identidad: 请出示身份证 = "muestre su carné". 身份 "identidad" + 证 "certificado". Se 出示 (muestra) o se 复印 (fotocopia). Para extranjeros, el documento equivalente es el 护照 (S-31).',
          '表格 (biǎogé) es el formulario o la tabla: 请填这张表格 = "rellene este formulario". 表 "formulario/tabla" + 格 "casilla". Se 填 (rellena) con datos; si algo sobra, se deja en blanco. En un 表格 no se escribe la vida entera, solo lo que piden.',
          '签字 (qiānzì) es firmar y la firma: 请在这里签字 = "firme aquí". 签 "firmar" + 字 "carácter". Verbo-objeto: 签了字. La firma cierra el trámite: hasta que no hay 签字, el papel es un borrador.',
          '复印 (fùyìn) es fotocopiar y la fotocopia: 请复印护照 = "fotocopie el pasaporte". 复 "repetir" + 印 "imprimir". Se 复印 documentos; se 打印 archivos. El 复印件 es la copia; el original no se entrega nunca.',
          '取款 (qǔkuǎn) es retirar dinero: 我明天去银行取款 = "mañana voy al banco a sacar dinero". 取 "coger" + 款 "cantidad de dinero". Su pareja es 存款 ("depositar"). Con 卡 (tarjeta) y 密码 (S-61) en el cajero, o con 身份证 en la 窗口.',
          'Tip del Overseer: todo trámite tiene el mismo guion — llegar, coger número de 窗口, rellenar el 表格, 出示 身份证, 签字 y guardar el 复印件. El que se salta un paso vuelve al principio, morador.',
        ], [
          ['请出示身份证。', 'qǐng chūshì shēnfènzhèng.', 'Muestre su carné de identidad, por favor.'],
          ['请填这张表格。', 'qǐng tián zhè zhāng biǎogé.', 'Rellene este formulario, por favor.'],
          ['请在这里签字。', 'qǐng zài zhèlǐ qiānzì.', 'Firme aquí, por favor.'],
        ]),
      ],
    ),
    lesson(
      'm56-l3',
      'Auditoría del Sector 63',
      'review',
      [
        match('w-you-ju', 'w-xin-feng', 'w-you-piao', 'w-ji4'),
        match('w-shen-fen-zheng', 'w-biao-ge', 'w-qian-zi', 'w-fu-yin'),
        { type: 'listen', entry: 'w-chuang-kou' },
        { type: 'listen', entry: 'w-qu-kuan' },
        dictate('w-you-ju'),
        dictate('w-biao-ge'),
        typeP('w-shen-fen-zheng'),
        typeP('w-qian-zi'),
        build('我去邮局寄信。', 'wǒ qù yóujú jì xìn.', 'Voy a correos a enviar una carta.'),
        build('请在这里签字。', 'qǐng zài zhèlǐ qiānzì.', 'Firme aquí, por favor.'),
        ...practice('w-fu-yin'),
        ...practice('w-qu-kuan'),
        noteStep('n-hsk4-paperwork-fin'),
      ],
      [
        grammar('n-hsk4-paperwork-fin', 'CIERRE DEL SECTOR 63 · SELLO DE LA OFICINA', [
          'Auditoría superada, morador. La ruta de la carta queda sellada: 邮局, 信封, 邮票, 寄 y 窗口; y el mostrador resuelto: 身份证, 表格, 签字, 复印 y 取款.',
          'Ya puedes resolver un trámite entero en chino: pedir número, rellenar el 表格, mostrar el 身份证, firmar y guardar una copia. Y enviar una carta sin adivinar el precio del 邮票.',
          'Los pares que importan: 寄 (correo) / 发 (mensaje), 复印 (copia) / 打印 (imprimir), 取款 / 存款. Y el documento de casa, 身份证, se sustituye por el 护照 fuera del país.',
          'Consejo del Overseer: la burocracia es un idioma dentro del idioma. El próximo tramo habla de dinero que se mueve de verdad: inversión, deuda y tarjetas. ACCESO CONCEDIDO · SECTOR 63 REGISTRADO.',
        ], [
          ['邮局在银行旁边。', 'yóujú zài yínháng pángbiān.', 'La oficina de correos está al lado del banco.'],
          ['请填这张表格。', 'qǐng tián zhè zhāng biǎogé.', 'Rellene este formulario, por favor.'],
          ['请复印护照。', 'qǐng fùyìn hùzhào.', 'Fotocopie el pasaporte, por favor.'],
        ]),
      ],
    ),
  ],
}
