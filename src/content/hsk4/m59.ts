/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 66 · HSK 4 — SERVICIOS DE BARRIO (módulo 28 · oleada 2)

   Séptimo tramo de la oleada 2: peluquería, taller y limpieza.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m59: VaultModule = {
  id: 'm59',
  hsk: 4,
  code: 'S-66',
  title: 'Servicios de barrio',
  subtitle: 'peluquería, taller y limpieza · séptimo tramo de la oleada 2',
  entries: [
    e('w-li-fa', '理发', 'lǐfà', 'cortar el pelo, peluquería', '💇', '理 = arreglar · 发 = pelo'),
    e('w-jian-dao', '剪刀', 'jiǎndāo', 'tijeras', '✂️'),
    e('w-yao-shi', '钥匙', 'yàoshi', 'llave', '🔑', 'shi neutra: yàoshi'),
    e('w-suo3', '锁', 'suǒ', 'cerradura; cerrar con llave', '🔒'),
    e('w-cai-feng', '裁缝', 'cáifeng', 'sastre, costurera', '🧵', 'feng neutra: cáifeng'),
    e('w-feng2', '缝', 'féng', 'coser', '🪡'),
    e('w-qing-jie', '清洁', 'qīngjié', 'limpieza; limpio', '🧽'),
    e('w-sao3', '扫', 'sǎo', 'barrer', '🧹'),
    e('w-wei-xiu', '维修', 'wéixiū', 'mantenimiento; reparar, mantener', '🛠️'),
    e('w-bao-yang', '保养', 'bǎoyǎng', 'mantener, cuidar (un aparato)', '🧴'),
  ],
  lessons: [
    lesson(
      'm59-l1',
      'El taller',
      'vocab',
      [
        ...drill('w-li-fa'),
        ...drill('w-jian-dao'),
        ...drill('w-yao-shi'),
        ...drill('w-suo3'),
        ...drill('w-wei-xiu'),
        noteStep('n-hsk4-service'),
        build('我要去理发。', 'wǒ yào qù lǐfà.', 'Voy a cortarme el pelo.'),
        build('请给我一把剪刀。', 'qǐng gěi wǒ yì bǎ jiǎndāo.', 'Dame unas tijeras, por favor.'),
        build('我忘了带钥匙。', 'wǒ wàng le dài yàoshi.', 'He olvidado traer las llaves.'),
        build('门锁坏了，需要维修。', 'mén suǒ huài le, xūyào wéixiū.', 'La cerradura está rota; hace falta repararla.'),
      ],
      [
        grammar('n-hsk4-service', '理发, 剪刀, 钥匙, 锁 y 维修: el local del barrio', [
          '理发 (lǐfà) es cortar el pelo, verbo-objeto: 我要去理发 = "voy a cortarme el pelo". 理 "arreglar" + 发 "pelo". Se separa: 理了个发. El 理发店 es la peluquería y el 理发师, el peluquero. Se pide con 剪短一点 = "córtelo un poco más corto".',
          '剪刀 (jiǎndāo) son las tijeras: 请给我一把剪刀 = "dame unas tijeras". 剪 "cortar" + 刀 "cuchillo". Se cuenta con 把, el clasificador de objetos con mango. Las tijeras pueden ser de cocina, de papel o de 理发; el contexto decide.',
          '钥匙 (yàoshi, con shi NEUTRA) es la llave: 我忘了带钥匙 = "he olvidado traer las llaves". Se cuenta con 把: 一把钥匙. La llave abre el 锁 y también la 密码 (S-61) del móvil. Se pierde con una facilidad asombrosa.',
          '锁 (suǒ) es la cerradura y también cerrar con llave: 门锁坏了 = "la cerradura está rota". 锁门 = "cerrar la puerta con llave"; 上锁 = "echar el cerrojo". Sin 锁, la puerta es solo un tablero.',
          '维修 (wéixiū) es el mantenimiento y reparar: 需要维修 = "hace falta repararlo". 维 "mantener" + 修 "reparar" (la misma 修 de 修理, S-65). Se usa en servicios profesionales: 维修店, 维修工. Es más formal que 修理 y sugiere revisión periódica.',
          'Tip del Overseer: los servicios del barrio se resuelven con tres frases — ¿dónde está…?, ¿cuánto cuesta? y ¿puede arreglarlo?. 理发, 钥匙, 锁 y 维修 cubren la mitad de los sustos cotidianos, morador.',
        ], [
          ['我要去理发。', 'wǒ yào qù lǐfà.', 'Voy a cortarme el pelo.'],
          ['我忘了带钥匙。', 'wǒ wàng le dài yàoshi.', 'He olvidado traer las llaves.'],
          ['门锁坏了，需要维修。', 'mén suǒ huài le, xūyào wéixiū.', 'La cerradura está rota; hace falta repararla.'],
        ]),
      ],
    ),
    lesson(
      'm59-l2',
      'La costurera y la limpieza',
      'vocab',
      [
        ...drill('w-cai-feng'),
        ...drill('w-feng2'),
        ...drill('w-qing-jie'),
        ...drill('w-sao3'),
        ...drill('w-bao-yang'),
        noteStep('n-hsk4-tailor'),
        build('裁缝在缝衣服。', 'cáifeng zài féng yīfu.', 'La costurera está cosiendo ropa.'),
        build('请把裤子改短一点。', 'qǐng bǎ kùzi gǎi duǎn yìdiǎn.', 'Acorte los pantalones un poco, por favor.'),
        build('家里需要清洁。', 'jiālǐ xūyào qīngjié.', 'La casa necesita limpieza.'),
        build('每天扫一次地。', 'měitiān sǎo yí cì dì.', 'Barre el suelo una vez al día.'),
      ],
      [
        grammar('n-hsk4-tailor', '裁缝, 缝, 清洁, 扫 y 保养: manos y mantenimiento', [
          '裁缝 (cáifeng, con feng NEUTRA) es el sastre o la costurera: 裁缝在缝衣服 = "la costurera está cosiendo ropa". 裁 "cortar la tela" + 缝 "coser". Hace trajes a medida y arreglos; el 服装店 vende ropa hecha. Si algo queda ancho, se lo llevas al 裁缝.',
          '缝 (féng) es coser: 裁缝在缝衣服 = "la costurera está cosiendo ropa". Se usa con ropa, botones y heridas (coser una herida). Verbo de resultado: 缝好了 = "ya está cosido". El sustantivo de costura es 缝纫.',
          '清洁 (qīngjié) es la limpieza y "limpio": 家里需要清洁 = "la casa necesita limpieza". 清 "claro/puro" + 洁 "limpio". Es formal y general: 清洁工 es el trabajador de limpieza. En casa se dice más 打扫 (S-28) para la acción.',
          '扫 (sǎo) es barrer: 每天扫一次地 = "barre el suelo una vez al día". Se usa con 地: 扫地. También 打扫 (barrer y ordenar). Las 扫帚 son las escobas. Y 扫二维码 (S-61) es "escanear": el mismo gesto de pasar de un lado a otro.',
          '保养 (bǎoyǎng) es mantener o cuidar un aparato: 汽车需要定期保养 = "el coche necesita mantenimiento periódico". 保 "conservar" + 养 "cuidar". Se aplica a máquinas, piel y cuerpo. El 保养 preventivo es más barato que cualquier 维修.',
          'Tip del Overseer: el mantenimiento tiene dos rutinas — la diaria (扫, 清洁) y la periódica (保养, 维修). La 裁缝 y el 理发师 cierran el resto. El barrio funciona si todos hacen su oficio, morador.',
        ], [
          ['裁缝在缝衣服。', 'cáifeng zài féng yīfu.', 'La costurera está cosiendo ropa.'],
          ['家里需要清洁。', 'jiālǐ xūyào qīngjié.', 'La casa necesita limpieza.'],
          ['汽车需要定期保养。', 'qìchē xūyào dìngqī bǎoyǎng.', 'El coche necesita mantenimiento periódico.'],
        ]),
      ],
    ),
    lesson(
      'm59-l3',
      'Auditoría del Sector 66',
      'review',
      [
        match('w-li-fa', 'w-jian-dao', 'w-yao-shi', 'w-suo3'),
        match('w-cai-feng', 'w-qing-jie', 'w-sao3', 'w-bao-yang'),
        { type: 'listen', entry: 'w-feng2' },
        { type: 'listen', entry: 'w-wei-xiu' },
        dictate('w-li-fa'),
        dictate('w-yao-shi'),
        typeP('w-qing-jie'),
        typeP('w-wei-xiu'),
        build('我要去理发。', 'wǒ yào qù lǐfà.', 'Voy a cortarme el pelo.'),
        build('裁缝在缝衣服。', 'cáifeng zài féng yīfu.', 'La costurera está cosiendo ropa.'),
        ...practice('w-jian-dao'),
        ...practice('w-bao-yang'),
        noteStep('n-hsk4-service-fin'),
      ],
      [
        grammar('n-hsk4-service-fin', 'CIERRE DEL SECTOR 66 · BARRIO EN MARCHA', [
          'Auditoría superada, morador. El taller queda abierto: 理发, 剪刀, 钥匙, 锁 y 维修; y la casa en orden: 裁缝, 缝, 清洁, 扫 y 保养.',
          'Ya puedes resolver los pequeños desastres del día: cortarte el pelo, perder la 钥匙, romper el 锁, pedir que la 裁缝 te arregle la ropa y llamar al 维修.',
          'Dos familias que conviene no mezclar: 清洁 / 扫 / 打扫 (limpiar) y 保养 / 维修 (mantener y reparar). El 保养 preventivo evita la mitad de los 维修. Y 扫 sirve para barrer y para escanear un 二维码.',
          'Consejo del Overseer: un barrio se conoce por sus oficios, no por sus fachadas. El próximo tramo sale a la política: votos y campañas. ACCESO CONCEDIDO · SECTOR 66 REGISTRADO.',
        ], [
          ['我忘了带钥匙。', 'wǒ wàng le dài yàoshi.', 'He olvidado traer las llaves.'],
          ['家里需要清洁。', 'jiālǐ xūyào qīngjié.', 'La casa necesita limpieza.'],
          ['每天扫一次地。', 'měitiān sǎo yí cì dì.', 'Barre el suelo una vez al día.'],
        ]),
      ],
    ),
  ],
}
