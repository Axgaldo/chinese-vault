/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 74 · HSK 3.0 L4 — LA CASA Y EL ALQUILER (módulo 36)

   Primer tramo alineado al inventario oficial CTI 2025-11 verificado
   (scripts/hsk3-data/level4-vocabulary.json): 10 headwords que faltaban.
   Alineación PROVISIONAL: no es un nivel HSK 4 completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m67: VaultModule = {
  id: 'm67',
  hsk: 4,
  code: 'S-74',
  title: 'La casa y el alquiler',
  subtitle: 'alquiler, muebles y ventana · primer tramo con inventario oficial',
  entries: [
    e('w-fang-dong', '房东', 'fángdōng', 'casero, casera; propietario que alquila', '🔑'),
    e('w-fang-zu', '房租', 'fángzū', 'alquiler (pago mensual)', '💰'),
    e('w-chu-zu', '出租', 'chūzū', 'alquilar (el propietario)', '🏠'),
    e('w-zu-rent', '租', 'zū', 'alquilar, tomar en alquiler', '🔑'),
    e('w-jia-ju', '家具', 'jiājù', 'muebles', '🛋️'),
    e('w-ke-ting', '客厅', 'kètīng', 'salón, sala de estar', '🛋️'),
    e('w-jing-zi', '镜子', 'jìngzi', 'espejo', '🪞', 'zi neutra: jìngzi'),
    e('w-chuang', '窗', 'chuāng', 'ventana', '🪟'),
    e('w-gua', '挂', 'guà', 'colgar', '🪝'),
    e('w-ca', '擦', 'cā', 'limpiar, frotar', '🧽'),
  ],
  lessons: [
    lesson(
      'm67-l1',
      'Buscar piso',
      'vocab',
      [
        ...drill('w-fang-dong'),
        ...drill('w-fang-zu'),
        ...drill('w-chu-zu'),
        ...drill('w-zu-rent'),
        ...drill('w-jia-ju'),
        noteStep('n-hsk4-housing'),
        build('我想租一套房子。', 'wǒ xiǎng zū yí tào fángzi.', 'Quiero alquilar un piso.'),
        build('房东说房租不贵。', 'fángdōng shuō fángzū bú guì.', 'El casero dice que el alquiler no es caro.'),
        build('这个房子出租。', 'zhège fángzi chūzū.', 'Esta casa está en alquiler.'),
        build('客厅里有新家具。', 'kètīng li yǒu xīn jiājù.', 'En el salón hay muebles nuevos.'),
      ],
      [
        grammar('n-hsk4-housing', '房东, 房租, 出租, 租 y 家具: alquilar un piso', [
          '房东 (fángdōng) es el casero o propietario que alquila: 房东说房租不贵 = "el casero dice que el alquiler no es caro". 房 "casa" + 东 "dueño" (en chino antiguo, el anfitrión se sentaba al este). Su opuesto es el 房客, el inquilino.',
          '房租 (fángzū) es la renta mensual: 房租不贵 = "el alquiler no es caro". 房 "vivienda" + 租 "alquiler". Se paga cada mes (每个月交房租 = "pagar el alquiler cada mes"). Ojo: 租房 es la acción de alquilar; 房租 es el precio.',
          '出租 (chūzū) es alquilar cuando el dueño ofrece la vivienda: 这个房子出租 = "esta casa está en alquiler". 出 "salir" + 租 "alquiler". El taxista también 出租 (el coche): 出租车 es el taxi. El verbo simple 租 va en ambas direcciones: 我租房子 = "alquilo casa".',
          '租 (zū) es alquilar o tomar en alquiler: 我想租一套房子 = "quiero alquilar un piso". Se combina con 房, 车 y 家具. 一套 is el clasificador de vivienda completa; una habitación sería 一间.',
          '家具 (jiājù) son los muebles: 客厅里有新家具 = "en el salón hay muebles nuevos". 家 "casa" + 具 "utensilio". Es un sustantivo colectivo: no lleva 们; para contar muebles se usan clasificadores (一件家具 = "una pieza de mobiliario").',
          'Tip del Overseer: antes de alquilar hay cuatro preguntas — ¿quién es el 房东?, ¿cuánto es la 房租, con 家具 incluidos o no?, ¿se puede 租 por meses? y ¿el contrato está por escrito? Preguntar es gratis, morador.',
        ], [
          ['我想租一套房子。', 'wǒ xiǎng zū yí tào fángzi.', 'Quiero alquilar un piso.'],
          ['房东说房租不贵。', 'fángdōng shuō fángzū bú guì.', 'El casero dice que el alquiler no es caro.'],
          ['客厅里有新家具。', 'kètīng li yǒu xīn jiājù.', 'En el salón hay muebles nuevos.'],
        ]),
      ],
    ),
    lesson(
      'm67-l2',
      'En casa',
      'vocab',
      [
        ...drill('w-ke-ting'),
        ...drill('w-jing-zi'),
        ...drill('w-chuang'),
        ...drill('w-gua'),
        ...drill('w-ca'),
        noteStep('n-hsk4-home'),
        build('镜子里有一个窗。', 'jìngzi li yǒu yí ge chuāng.', 'En el espejo hay una ventana.'),
        build('请把画挂在墙上。', 'qǐng bǎ huà guà zài qiáng shang.', 'Cuelga el cuadro en la pared, por favor.'),
        build('窗很干净。', 'chuāng hěn gānjìng.', 'La ventana está muy limpia.'),
        build('我用布擦桌子。', 'wǒ yòng bù cā zhuōzi.', 'Limpio la mesa con un paño.'),
      ],
      [
        grammar('n-hsk4-home', '客厅, 镜子, 窗, 挂 y 擦: la casa por dentro', [
          '客厅 (kètīng) es el salón o la sala de estar: 客厅里有新家具 = "en el salón hay muebles nuevos". 客 "huésped" + 厅 "salón". Es la habitación donde se recibe; la 厨房 es para cocinar y el 卧室 para dormir.',
          '镜子 (jìngzi, con zi neutra) es el espejo: 镜子里有一个窗 = "en el espejo hay una ventana". 镜 "espejo/lente" + 子 (sufijo de objeto). Se cuenta con 面: 一面镜子. El 眼镜 son las gafas, con la misma raíz.',
          '窗 (chuāng) es la ventana: 窗很干净 = "la ventana está muy limpia". La forma habitual con sufijo es 窗户 (chuānghu, también neutra). 窗 es la ventana como abertura; 窗帘 es la cortina.',
          '挂 (guà) es colgar: 请把画挂在墙上 = "cuelga el cuadro en la pared". Se usa con 在 + lugar: 挂在墙上, 挂在门口. El cuadro 挂 and then queda 挂; es un verbo de resultado que deja algo suspendido.',
          '擦 (cā) es limpiar frotando o secar: 我用布擦桌子 = "limpio la mesa con un paño". Se 擦 mesas, ventanas, zapatos (limpiar zapatos) y lágrimas. Es más concreto que 打扫 (S-28, barrer y ordenar la casa) y que 清洁 (S-66, limpieza general).',
          'Tip del Overseer: una casa se cuida en tres gestos — 擦 donde se ve, 挂 lo que falta y abrir la 窗 para que entre aire. El 客厅 se ordena cuando hay visita; el resto, cuando hay ganas, morador.',
        ], [
          ['请把画挂在墙上。', 'qǐng bǎ huà guà zài qiáng shang.', 'Cuelga el cuadro en la pared, por favor.'],
          ['窗很干净。', 'chuāng hěn gānjìng.', 'La ventana está muy limpia.'],
          ['我用布擦桌子。', 'wǒ yòng bù cā zhuōzi.', 'Limpio la mesa con un paño.'],
        ]),
      ],
    ),
    lesson(
      'm67-l3',
      'Auditoría del Sector 74',
      'review',
      [
        match('w-fang-dong', 'w-fang-zu', 'w-chu-zu', 'w-zu-rent'),
        match('w-ke-ting', 'w-jing-zi', 'w-chuang', 'w-gua'),
        { type: 'listen', entry: 'w-jia-ju' },
        { type: 'listen', entry: 'w-ca' },
        dictate('w-fang-dong'),
        dictate('w-ke-ting'),
        typeP('w-fang-zu'),
        typeP('w-jing-zi'),
        build('我想租一套房子。', 'wǒ xiǎng zū yí tào fángzi.', 'Quiero alquilar un piso.'),
        build('请把画挂在墙上。', 'qǐng bǎ huà guà zài qiáng shang.', 'Cuelga el cuadro en la pared, por favor.'),
        ...practice('w-chu-zu'),
        ...practice('w-chuang'),
        noteStep('n-hsk4-housing-fin'),
      ],
      [
        grammar('n-hsk4-housing-fin', 'CIERRE DEL SECTOR 74 · CASA ABIERTA', [
          'Auditoría superada, morador. Las diez palabras oficiales de este tramo quedan registradas: 房东, 房租, 出租, 租 y 家具; 客厅, 镜子, 窗, 挂 y 擦.',
          'Ya puedes entender un anuncio de alquiler y describir una casa: quién es el 房东, cuánto es la 房租, si hay 家具, qué hay en el 客厅 y dónde 挂 un cuadro.',
          'Tres precisiones: 出租 lo hace el dueño y 租 vale para ambos; 房租 es el precio y 租房 la acción; 窗 y 窗户 son la misma ventana (la segunda es la forma habitual).',
          'Consejo del Overseer: este es el primer tramo construido directamente desde el inventario oficial CTI 2025-11. Las 214 entradas anteriores fuera de la lista quedan como ampliación; no se borra nada, pero la cobertura oficial se construye desde aquí. ACCESO CONCEDIDO · SECTOR 74 REGISTRADO.',
        ], [
          ['房东说房租不贵。', 'fángdōng shuō fángzū bú guì.', 'El casero dice que el alquiler no es caro.'],
          ['客厅里有新家具。', 'kètīng li yǒu xīn jiājù.', 'En el salón hay muebles nuevos.'],
          ['我用布擦桌子。', 'wǒ yòng bù cā zhuōzi.', 'Limpio la mesa con un paño.'],
        ]),
      ],
    ),
  ],
}
