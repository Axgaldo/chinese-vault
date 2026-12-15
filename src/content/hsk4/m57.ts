/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 64 · HSK 4 — BANCA E INVERSIÓN (módulo 26 · oleada 2)

   Quinto tramo de la oleada 2: ahorrar, prestar y arriesgar.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m57: VaultModule = {
  id: 'm57',
  hsk: 4,
  code: 'S-64',
  title: 'Banca e inversión',
  subtitle: 'ahorrar, prestar y arriesgar · quinto tramo de la oleada 2',
  entries: [
    e('w-tou-zi', '投资', 'tóuzī', 'invertir, inversión', '📈'),
    e('w-li-cai', '理财', 'lǐcái', 'gestionar las finanzas, finanzas personales', '🧮'),
    e('w-cun-kuan', '存款', 'cúnkuǎn', 'depósito; depositar', '🏦'),
    e('w-dai-kuan', '贷款', 'dàikuǎn', 'préstamo; pedir un préstamo', '📑'),
    e('w-li-xi', '利息', 'lìxī', 'interés (bancario)', '💹'),
    e('w-zhai-wu', '债务', 'zhàiwù', 'deuda, obligación de pago', '⛓️'),
    e('w-gu-piao', '股票', 'gǔpiào', 'acción (de bolsa)', '📊'),
    e('w-ji-jin', '基金', 'jījīn', 'fondo (de inversión)', '💼'),
    e('w-feng-xian', '风险', 'fēngxiǎn', 'riesgo', '🎲'),
    e('w-shou-yi', '收益', 'shōuyì', 'rendimiento, beneficio', '💰'),
  ],
  lessons: [
    lesson(
      'm57-l1',
      'Ahorrar y deber',
      'vocab',
      [
        ...drill('w-tou-zi'),
        ...drill('w-li-cai'),
        ...drill('w-cun-kuan'),
        ...drill('w-dai-kuan'),
        ...drill('w-li-xi'),
        noteStep('n-hsk4-finance'),
        build('理财很重要。', 'lǐcái hěn zhòngyào.', 'Gestionar bien el dinero es importante.'),
        build('我每个月有存款。', 'wǒ měi ge yuè yǒu cúnkuǎn.', 'Cada mes tengo ahorros depositados.'),
        build('他想贷款买房子。', 'tā xiǎng dàikuǎn mǎi fángzi.', 'Quiere pedir un préstamo para comprar una casa.'),
        build('利息不太高。', 'lìxī bú tài gāo.', 'El interés no es muy alto.'),
      ],
      [
        grammar('n-hsk4-finance', '投资, 理财, 存款, 贷款 y 利息: el banco por dentro', [
          '投资 (tóuzī) es invertir y la inversión: 投资有风险 = "invertir tiene riesgos". 投 "arrojar" + 资 "capital". Se invierte dinero, tiempo o esfuerzo. En finanzas, siempre se habla de un plazo: el 投资 no es magia, es espera.',
          '理财 (lǐcái) es gestionar las finanzas, la educación financiera: 理财很重要 = "gestionar bien el dinero es importante". 理 "gestionar" + 财 "riqueza". No es solo invertir: incluye presupuesto, ahorro y deudas. Es la asignatura que falta en la escuela.',
          '存款 (cúnkuǎn) es el depósito y depositar: 我每个月有存款 = "cada mes tengo ahorros". 存 "guardar" + 款 "suma de dinero". Se hace en la 银行 o desde la 应用 (S-61). Su pareja es 取款 (S-63); el 存款 paga 利息, la 取款 lo cobra.',
          '贷款 (dàikuǎn) es el préstamo y pedir un préstamo: 他想贷款买房子 = "quiere pedir un préstamo para comprar una casa". 贷 "prestar" + 款 "dinero". Se pide al 银行, se paga con 利息 y dura años. La 房贷 es el préstamo vivienda.',
          '利息 (lìxī) es el interés bancario: 利息不太高 = "el interés no es muy alto". 利 "beneficio" + 息 "interés". El banco paga 利息 por tu 存款 y cobra 利息 por tu 贷款; la diferencia es su negocio. Se calcula en porcentaje anual.',
          'Tip del Overseer: el banco tiene dos puertas — por la del 存款 te paga poco 利息; por la del 贷款 te cobra más. La 理财 consiste en entender esa diferencia antes de firmar, morador.',
        ], [
          ['理财很重要。', 'lǐcái hěn zhòngyào.', 'Gestionar bien el dinero es importante.'],
          ['他想贷款买房子。', 'tā xiǎng dàikuǎn mǎi fángzi.', 'Quiere pedir un préstamo para comprar una casa.'],
          ['利息不太高。', 'lìxī bú tài gāo.', 'El interés no es muy alto.'],
        ]),
      ],
    ),
    lesson(
      'm57-l2',
      'Invertir',
      'vocab',
      [
        ...drill('w-gu-piao'),
        ...drill('w-ji-jin'),
        ...drill('w-feng-xian'),
        ...drill('w-shou-yi'),
        ...drill('w-zhai-wu'),
        noteStep('n-hsk4-invest'),
        build('股票市场变化很大。', 'gǔpiào shìchǎng biànhuà hěn dà.', 'El mercado de valores cambia mucho.'),
        build('基金的风险比较小。', 'jījīn de fēngxiǎn bǐjiào xiǎo.', 'El riesgo del fondo es relativamente pequeño.'),
        build('投资都有风险。', 'tóuzī dōu yǒu fēngxiǎn.', 'Toda inversión tiene riesgo.'),
        build('收益越高，风险越大。', 'shōuyì yuè gāo, fēngxiǎn yuè dà.', 'A mayor rendimiento, mayor riesgo.'),
      ],
      [
        grammar('n-hsk4-invest', '股票, 基金, 风险, 收益 y 债务: la regla de oro', [
          '股票 (gǔpiào) es la acción de bolsa: 股票市场变化很大 = "el mercado de valores cambia mucho". 股 "parte/acción" + 票 "título". Comprar 股票 es comprar un trozo de una empresa; puede subir mucho o caer a cero. Se dice 炒股 para especular.',
          '基金 (jījīn) es el fondo de inversión: 基金的风险比较小 = "el riesgo del fondo es relativamente pequeño". 基 "base" + 金 "dinero". Reúne el dinero de muchos y lo gestiona un profesional. Diversifica, pero no elimina el 风险.',
          '风险 (fēngxiǎn) es el riesgo: 投资都有风险 = "toda inversión tiene riesgo". 风 "viento" + 险 "peligro" (la misma 险 de 危险). Se mide y se reparte; no se elimina. Quien promete 收益 alto sin 风险 está vendiendo humo.',
          '收益 (shōuyì) es el rendimiento o beneficio: 收益越高，风险越大 = "a mayor rendimiento, mayor riesgo". 收 "recibir" + 益 "beneficio". Es lo que ganas comparado con tu inversión; puede ser positivo o negativo. El 收益 de una tarde de estudio también existe.',
          '债务 (zhàiwù) es la deuda: 他有很多债务 = "tiene muchas deudas". 债 "deuda" + 务 "obligación". Es lo que queda por pagar de un 贷款; el 债务人 es el deudor. La 债务 no desaparece con el silencio; se negocia o se paga.',
          'Tip del Overseer: la regla de oro no se negocia — a mayor 收益, mayor 风险. El 股票 es el extremo, el 基金 el intermedio y el 存款 el sillón. Si no entiendes un 投资 en diez segundos, no lo firmes, morador.',
        ], [
          ['股票市场变化很大。', 'gǔpiào shìchǎng biànhuà hěn dà.', 'El mercado de valores cambia mucho.'],
          ['基金的风险比较小。', 'jījīn de fēngxiǎn bǐjiào xiǎo.', 'El riesgo del fondo es relativamente pequeño.'],
          ['收益越高，风险越大。', 'shōuyì yuè gāo, fēngxiǎn yuè dà.', 'A mayor rendimiento, mayor riesgo.'],
        ]),
      ],
    ),
    lesson(
      'm57-l3',
      'Auditoría del Sector 64',
      'review',
      [
        match('w-tou-zi', 'w-li-cai', 'w-cun-kuan', 'w-dai-kuan'),
        match('w-gu-piao', 'w-ji-jin', 'w-feng-xian', 'w-shou-yi'),
        { type: 'listen', entry: 'w-li-xi' },
        { type: 'listen', entry: 'w-zhai-wu' },
        dictate('w-tou-zi'),
        dictate('w-dai-kuan'),
        typeP('w-li-cai'),
        typeP('w-feng-xian'),
        build('理财很重要。', 'lǐcái hěn zhòngyào.', 'Gestionar bien el dinero es importante.'),
        build('投资都有风险。', 'tóuzī dōu yǒu fēngxiǎn.', 'Toda inversión tiene riesgo.'),
        ...practice('w-ji-jin'),
        ...practice('w-zhai-wu'),
        noteStep('n-hsk4-finance-fin'),
      ],
      [
        grammar('n-hsk4-finance-fin', 'CIERRE DEL SECTOR 64 · LIBRO DE CUENTAS', [
          'Auditoría superada, morador. El banco queda abierto por dentro: 投资, 理财, 存款, 贷款 y 利息; y el mercado sin ilusiones: 股票, 基金, 风险, 收益 y 债务.',
          'Ya puedes hablar de dinero con adultos: cuánto 存款 tienes, qué 贷款 firmas, qué 利息 pagas y qué 风险 aceptas. Y sabes que el 收益 no llega solo por desearlo.',
          'La regla que resume el sector: 收益越高，风险越大. El 股票 es el extremo, el 基金 el intermedio y el 存款 el sillón. La 债务 es la otra cara del 贷款: se sectoriza también.',
          'Consejo del Overseer: la riqueza del refugio no está en el oro enterrado, sino en saber cuánto entra y cuánto sale. El próximo tramo vuelve a la construcción: obras, materiales y oficios. ACCESO CONCEDIDO · SECTOR 64 REGISTRADO.',
        ], [
          ['利息不太高。', 'lìxī bú tài gāo.', 'El interés no es muy alto.'],
          ['投资都有风险。', 'tóuzī dōu yǒu fēngxiǎn.', 'Toda inversión tiene riesgo.'],
          ['收益越高，风险越大。', 'shōuyì yuè gāo, fēngxiǎn yuè dà.', 'A mayor rendimiento, mayor riesgo.'],
        ]),
      ],
    ),
  ],
}
