/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 73 · HSK 4 — AUDITORÍA DE LA OLEADA 2 (módulo 35 · cierre)

   Repaso mezclado de S-60 a S-72 sin vocabulario nuevo.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m66: VaultModule = {
  id: 'm66',
  hsk: 4,
  code: 'S-73',
  title: 'Auditoría de la oleada 2',
  subtitle: 'repaso general de S-60 a S-72 · sin vocabulario nuevo',
  entries: [],
  lessons: [
    lesson(
      'm66-l1',
      'Repaso: emergencias, digital y dieta',
      'review',
      [
        match('w-wei-xian', 'w-bao-jing', 'w-ji-jiu', 'w-xiao-fang'),
        match('w-mi-ma', 'w-xia-zai', 'w-dian-chi', 'w-xin-hao'),
        { type: 'listen', entry: 'w-di-zhen' },
        { type: 'listen', entry: 'w-huan-bao' },
        dictate('w-bao-jing'),
        dictate('w-xia-zai'),
        typeP('w-jian-fei'),
        typeP('w-dan-bai-zhi'),
        build('快报警！', 'kuài bàojǐng!', '¡Llama a la policía rápido!'),
        build('这里的信号不好。', 'zhèlǐ de xìnhào bù hǎo.', 'Aquí la señal es mala.'),
        ...practice('w-shi-gu'),
        ...practice('w-re-liang'),
        noteStep('n-hsk4-review2-a'),
      ],
      [
        grammar('n-hsk4-review2-a', 'REPASO · S-60 a S-62: crisis, pantallas y dieta', [
          'La emergencia tiene un orden: 危险, 事故, 报警, 急救 y 救援. En un desastre: 火灾, 地震 y 洪水 obligan a 逃生. No es vocabulario de película; es el protocolo del refugio.',
          'La vida digital se resuelve con seis palabras: 屏幕, 电池, 充电, 信号, 密码 y 账号. Se 下载 lo que se necesita, se 上传 lo que se comparte y se 扫 el 二维码. La 应用 es la app.',
          'En la mesa: 饮食, 热量, 脂肪, 蛋白质 y 维生素. 减肥 no es pasar hambre; es ordenar 早餐, comidas y 零食. La 饮料 más barata sigue siendo el agua.',
        ], [
          ['快报警！', 'kuài bàojǐng!', '¡Llama a la policía rápido!'],
          ['这里的信号不好', 'zhèlǐ de xìnhào bù hǎo.', 'Aquí la señal es mala.'],
          ['不要吃太多零食。', 'bú yào chī tài duō língshí.', 'No comas demasiados snacks.'],
        ]),
      ],
    ),
    lesson(
      'm66-l2',
      'Repaso: trámites, banca y oficios',
      'review',
      [
        match('w-you-ju', 'w-you-piao', 'w-biao-ge', 'w-qian-zi'),
        match('w-cun-kuan', 'w-dai-kuan', 'w-feng-xian', 'w-shou-yi'),
        { type: 'listen', entry: 'w-shen-fen-zheng' },
        { type: 'listen', entry: 'w-gong-cheng' },
        dictate('w-qu-kuan'),
        dictate('w-li-cai'),
        typeP('w-xiu-li'),
        typeP('w-an-zhuang'),
        build('请在这里签字。', 'qǐng zài zhèlǐ qiānzì.', 'Firme aquí, por favor.'),
        build('投资都有风险。', 'tóuzī dōu yǒu fēngxiǎn.', 'Toda inversión tiene riesgo.'),
        ...practice('w-you-piao'),
        ...practice('w-shui-ni'),
        noteStep('n-hsk4-review2-b'),
      ],
      [
        grammar('n-hsk4-review2-b', 'REPASO · S-63 a S-66: papeleo, dinero y taller', [
          'La ventanilla pide 身份证, 表格, 签字 y a veces 复印件. En correos: 信封, 邮票 y 寄. En el banco: 取款 o 存款, con 利息. Todo trámite es el mismo guion con distinto mostrador.',
          'Las finanzas tienen una regla que no cambia: a mayor 收益, mayor 风险. El 存款 es el sillón, el 基金 el intermedio y el 股票 el extremo. La 债务 es un 贷款 pendiente; la 理财, saber cuánto entra y cuánto sale.',
          'El taller y la obra hablan con las manos: 工具, 材料, 修理, 安装, 设计, 装修 y 水泥. En el barrio: 理发, 剪刀, 钥匙, 锁, 维修, 清洁 y 保养. Cada oficio tiene su palabra y su precio.',
        ], [
          ['请在这里签字。', 'qǐng zài zhèlǐ qiānzì.', 'Firme aquí, por favor.'],
          ['他想贷款买房子。', 'tā xiǎng dàikuǎn mǎi fángzi.', 'Quiere pedir un préstamo para comprar una casa.'],
          ['门锁坏了，需要维修。', 'mén suǒ huài le, xūyào wéixiū.', 'La cerradura está rota; hace falta repararla.'],
        ]),
      ],
    ),
    lesson(
      'm66-l3',
      'Auditoría del Sector 73',
      'review',
      [
        match('w-hui-shou', 'w-fen-lei', 'w-su-liao', 'w-bo-li'),
        match('w-she-qu', 'w-ju-min', 'w-zhi-yuan-zhe', 'w-gou-tong'),
        { type: 'listen', entry: 'w-zhong-zhi' },
        { type: 'listen', entry: 'w-shang-ying' },
        dictate('w-huan-bao'),
        dictate('w-qi-ye'),
        typeP('w-fang-song'),
        typeP('w-tuan-dui'),
        build('垃圾要分类。', 'lājī yào fēnlei.', 'La basura hay que separarla.'),
        build('沟通很重要。', 'gōutōng hěn zhòngyào.', 'La comunicación es muy importante.'),
        ...practice('w-shi-mian'),
        ...practice('w-pin-pai'),
        noteStep('n-hsk4-review2-fin'),
      ],
      [
        grammar('n-hsk4-review2-fin', 'CIERRE DEL SECTOR 73 · ACTA DE LA OLEADA 2', [
          'Auditoría superada, morador. La oleada 2 queda archivada: emergencias, vida digital, dieta, trámites, banca, construcción, servicios de barrio, reciclaje, comunidad, agricultura, cine, empresa y bienestar.',
          'Lo que ya puedes hacer: reaccionar ante una emergencia, resolver un trámite, gestionar una cuenta, pedir un oficio, separar residuos, mediar en la comunidad, hablar de una película, presentar un proyecto y cuidar tu 心理.',
          'El hilo común de los trece sectores es la vida adulta: normas, dinero, servicios y palabras que se usan fuera de clase. Sigue repasando con el SRS y con los diálogos de la Radio: 坚持 (S-53) también se aplica aquí.',
          'Consejo final del Overseer: el piloto HSK 4 sigue creciendo, pero no promete certificados; promete práctica útil. ACCESO CONCEDIDO · SECTOR 73 REGISTRADO · OLEADA 2 COMPLETADA.',
        ], [
          ['垃圾要分类。', 'lājī yào fēnlei.', 'La basura hay que separarla.'],
          ['志愿者在帮忙。', 'zhìyuànzhě zài bāngmáng.', 'Los voluntarios están ayudando.'],
          ['睡眠很重要。', 'shuìmián hěn zhòngyào.', 'El sueño es muy importante.'],
        ]),
      ],
    ),
  ],
}
