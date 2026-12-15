/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 61 · HSK 4 — VIDA DIGITAL (módulo 23 · oleada 2)

   Segundo tramo de la oleada 2: pantallas, cuentas y contraseñas.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m54: VaultModule = {
  id: 'm54',
  hsk: 4,
  code: 'S-61',
  title: 'Vida digital',
  subtitle: 'pantallas, cuentas y contraseñas · segundo tramo de la oleada 2',
  entries: [
    e('w-ying-yong', '应用', 'yìngyòng', 'aplicación, app; aplicar', '📲'),
    e('w-mi-ma', '密码', 'mìmǎ', 'contraseña', '🔑'),
    e('w-xia-zai', '下载', 'xiàzài', 'descargar', '⬇️'),
    e('w-shang-chuan', '上传', 'shàngchuán', 'subir, cargar (archivos)', '⬆️'),
    e('w-ping-mu', '屏幕', 'píngmù', 'pantalla', '🖥️'),
    e('w-dian-chi', '电池', 'diànchí', 'batería, pila', '🔋'),
    e('w-chong-dian', '充电', 'chōngdiàn', 'cargar (la batería)', '🔌'),
    e('w-xin-hao', '信号', 'xìnhào', 'señal (de red)', '📶'),
    e('w-zhang-hao', '账号', 'zhànghào', 'cuenta de usuario', '🪪'),
    e('w-er-wei-ma', '二维码', 'èrwéimǎ', 'código QR', '🔲'),
  ],
  lessons: [
    lesson(
      'm54-l1',
      'El dispositivo',
      'vocab',
      [
        ...drill('w-ping-mu'),
        ...drill('w-dian-chi'),
        ...drill('w-chong-dian'),
        ...drill('w-xin-hao'),
        ...drill('w-ying-yong'),
        noteStep('n-hsk4-device'),
        build('手机没电了，我要充电。', 'shǒujī méi diàn le, wǒ yào chōngdiàn.', 'El móvil se ha quedado sin batería; voy a cargarlo.'),
        build('电池不够用。', 'diànchí bú gòu yòng.', 'La batería no da para más.'),
        build('这里的信号不好。', 'zhèlǐ de xìnhào bù hǎo.', 'Aquí la señal es mala.'),
        build('屏幕太大了。', 'píngmù tài dà le.', 'La pantalla es demasiado grande.'),
      ],
      [
        grammar('n-hsk4-device', '屏幕, 电池, 充电, 信号 y 应用: el hardware cotidiano', [
          '屏幕 (píngmù) es la pantalla: 屏幕太大了 = "la pantalla es demasiado grande". 屏 "biombo" + 幕 "telón". Se mide en 寸 (pulgadas) y se toca. La 手机 (S-19) y el 电脑 (S-08) tienen 屏幕; el 屏幕 no es el aparato.',
          '电池 (diànchí) es la batería o pila: 电池不够用 = "la batería no da para más". 电 "electricidad" + 池 "depósito". Es el objeto; la carga es el 电量. Cuando llega a cero, el refugio entero se apaga.',
          '充电 (chōngdiàn) es cargar la batería: 我要充电 = "voy a cargarlo". 充 "llenar" + 电 "electricidad". Verbo-objeto: 充了两次电. También se usa en sentido figurado: 我去充电 = "voy a recargar fuerzas / formarme".',
          '信号 (xìnhào) es la señal: 这里的信号不好 = "aquí la señal es mala". 信 "mensaje" + 号 "señal". Cubre móvil, wifi y radio. Se mide en barras y se pierde en sótanos. Sin 信号, la 网络 (S-51) es solo un recuerdo.',
          '应用 (yìngyòng) es la aplicación y también aplicar: 这个应用很好用 = "esta app es muy útil". 应 "responder" + 用 "usar". En informática se abrevia 应用; en el lenguaje formal, 应用程序. Y 应用 la teoría es otro verbo: aplicar lo aprendido.',
          'Tip del Overseer: revisa el equipo antes de salir — 屏幕 intacta, 电池 con carga, 信号 con barras y las 应用 actualizadas. El hardware falla siempre en el peor momento, morador.',
        ], [
          ['手机没电了，我要充电。', 'shǒujī méi diàn le, wǒ yào chōngdiàn.', 'El móvil se ha quedado sin batería; voy a cargarlo.'],
          ['这里的信号不好。', 'zhèlǐ de xìnhào bù hǎo.', 'Aquí la señal es mala.'],
          ['屏幕太大了。', 'píngmù tài dà le.', 'La pantalla es demasiado grande.'],
        ]),
      ],
    ),
    lesson(
      'm54-l2',
      'Cuentas y archivos',
      'vocab',
      [
        ...drill('w-mi-ma'),
        ...drill('w-zhang-hao'),
        ...drill('w-xia-zai'),
        ...drill('w-shang-chuan'),
        ...drill('w-er-wei-ma'),
        noteStep('n-hsk4-account'),
        build('我忘了密码。', 'wǒ wàng le mìmǎ.', 'He olvidado la contraseña.'),
        build('我没有账号。', 'wǒ méi yǒu zhànghào.', 'No tengo cuenta.'),
        build('我下载了一个应用。', 'wǒ xiàzài le yí ge yìngyòng.', 'Me he descargado una aplicación.'),
        build('请上传照片。', 'qǐng shàngchuán zhàopiàn.', 'Sube las fotos, por favor.'),
      ],
      [
        grammar('n-hsk4-account', '密码, 账号, 下载, 上传 y 二维码: las llaves del sistema', [
          '密码 (mìmǎ) es la contraseña: 我忘了密码 = "he olvidado la contraseña". 密 "secreto" + 码 "código". Se introduce (输入密码) y, si se olvida, se restablece. No se comparte: es la llave, no el nombre.',
          '账号 (zhànghào) es la cuenta de usuario: 我没有账号 = "no tengo cuenta". 账 "cuenta" + 号 "número". No confundir con 账户 (S-48), la cuenta bancaria: el 账号 te identifica; el 账户 guarda el dinero. Uno es acceso; el otro, saldo.',
          '下载 (xiàzài) es descargar: 我下载了一个应用 = "me he descargado una aplicación". 下 "abajo" + 载 "cargar/transportar". Se descarga de la red al dispositivo. Y 上传 hace lo contrario: del dispositivo a la red.',
          '上传 (shàngchuán) es subir archivos: 请上传照片 = "sube las fotos". 上 "arriba" + 传 "transmitir". Es la pareja exacta de 下载. Se suben fotos, documentos y también 作业 (tareas) al aula virtual.',
          '二维码 (èrwéimǎ) es el código QR: 请扫二维码 = "escanea el QR" (扫 = "barrer/escanear"). 二 "dos" + 维 "dimensión" + 码 "código". El 二维码 moderno sustituye al 条形码 (código de barras), que tiene una sola dimensión.',
          'Tip del Overseer: las llaves digitales son tres — 账号 (quién eres), 密码 (cómo lo pruebas) y 二维码 (cómo te conectas rápido). Compártelas con nadie, ni con un supervisor con prisa, morador.',
        ], [
          ['我忘了密码。', 'wǒ wàng le mìmǎ.', 'He olvidado la contraseña.'],
          ['我下载了一个应用。', 'wǒ xiàzài le yí ge yìngyòng.', 'Me he descargado una aplicación.'],
          ['请上传照片。', 'qǐng shàngchuán zhàopiàn.', 'Sube las fotos, por favor.'],
        ]),
      ],
    ),
    lesson(
      'm54-l3',
      'Auditoría del Sector 61',
      'review',
      [
        match('w-ping-mu', 'w-dian-chi', 'w-chong-dian', 'w-xin-hao'),
        match('w-mi-ma', 'w-zhang-hao', 'w-xia-zai', 'w-shang-chuan'),
        { type: 'listen', entry: 'w-ying-yong' },
        { type: 'listen', entry: 'w-er-wei-ma' },
        dictate('w-ping-mu'),
        dictate('w-mi-ma'),
        typeP('w-chong-dian'),
        typeP('w-xia-zai'),
        build('这里的信号不好。', 'zhèlǐ de xìnhào bù hǎo.', 'Aquí la señal es mala.'),
        build('我忘了密码。', 'wǒ wàng le mìmǎ.', 'He olvidado la contraseña.'),
        ...practice('w-dian-chi'),
        ...practice('w-shang-chuan'),
        noteStep('n-hsk4-digital-fin'),
      ],
      [
        grammar('n-hsk4-digital-fin', 'CIERRE DEL SECTOR 61 · SISTEMA OPERATIVO', [
          'Auditoría superada, morador. El dispositivo queda revisado: 屏幕, 电池, 充电, 信号 y 应用; y las llaves del sistema: 密码, 账号, 下载, 上传 y 二维码.',
          'Ya puedes resolver una avería cotidiana sin señas: cargar la 电池, buscar 信号, descargar una 应用, recordar la 密码 y escanear el 二维码. Vocabulario que se usa todos los días.',
          'Los pares que confunden: 下载 / 上传 (bajar / subir) y 账号 / 账户 (acceso / dinero). Y la 应用 es la app; 应用程序 es la misma cosa con traje formal.',
          'Consejo del Overseer: la tecnología es una herramienta, no un refugio. El próximo tramo vuelve a la mesa: alimentación y dieta. ACCESO CONCEDIDO · SECTOR 61 REGISTRADO.',
        ], [
          ['手机没电了，我要充电。', 'shǒujī méi diàn le, wǒ yào chōngdiàn.', 'El móvil se ha quedado sin batería; voy a cargarlo.'],
          ['我下载了一个应用。', 'wǒ xiàzài le yí ge yìngyòng.', 'Me he descargado una aplicación.'],
          ['请上传照片。', 'qǐng shàngchuán zhàopiàn.', 'Sube las fotos, por favor.'],
        ]),
      ],
    ),
  ],
}
