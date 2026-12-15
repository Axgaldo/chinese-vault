/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 41 · HSK 4 — LA CIUDAD Y LOS TRÁMITES (módulo 3 · piloto)

   Tercer tramo del nivel 4: moverse por la ciudad y resolver papeleo.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m34: VaultModule = {
  id: 'm34',
  hsk: 4,
  code: 'S-41',
  title: 'La ciudad y los trámites',
  subtitle: 'transporte, direcciones y papeleo · tercer tramo del nivel 4',
  entries: [
    e('w-jiao-tong', '交通', 'jiāotōng', 'tráfico, transporte', '🚦'),
    e('w-du-che', '堵车', 'dǔchē', 'atasco, haber atasco', '🚗', '堵 = atascar · 车 = coche'),
    e('w-ju-li', '距离', 'jùlí', 'distancia', '📏'),
    e('w-fang-xiang', '方向', 'fāngxiàng', 'dirección (rumbo)', '🧭'),
    e('w-xiao-qu', '小区', 'xiǎoqū', 'urbanización, barrio residencial', '🏘️'),
    e('w-di-zhi', '地址', 'dìzhǐ', 'dirección (postal)', '📍'),
    e('w-ban-jia', '搬家', 'bānjiā', 'mudarse (de casa)', '📦', '搬 = mover · 家 = casa'),
    e('w-kuai-di', '快递', 'kuàidì', 'paquete, mensajería', '📮'),
    e('w-pai-dui', '排队', 'páiduì', 'hacer cola', '🧍', '排 = ordenar · 队 = cola'),
    e('w-shou-xu', '手续', 'shǒuxù', 'trámites, procedimiento', '📋'),
  ],
  lessons: [
    lesson(
      'm34-l1',
      'Moverse por la ciudad',
      'vocab',
      [
        ...drill('w-jiao-tong'),
        ...drill('w-du-che'),
        ...drill('w-ju-li'),
        ...drill('w-fang-xiang'),
        ...drill('w-xiao-qu'),
        noteStep('n-hsk4-city'),
        build('这里的交通很方便。', 'zhèlǐ de jiāotōng hěn fāngbiàn.', 'El transporte aquí es muy cómodo.'),
        build('路上堵车了。', 'lù shang dǔchē le.', 'Ha habido un atasco en el camino.'),
        build('我家离公司很近。', 'wǒ jiā lí gōngsī hěn jìn.', 'Mi casa está muy cerca de la empresa.'),
      ],
      [
        grammar('n-hsk4-city', '交通, 堵车, 距离, 方向 y 小区: el mapa vivo', [
          '交通 (jiāotōng) es el tráfico y también el sistema de transporte: 这里的交通很方便 = "el transporte aquí es cómodo". La valoración típica es 方便 / 不方便; no se dice ✗交通很好 para hablar de fluidez, eso sería el estado del tráfico, no el sistema.',
          '堵车 (dǔchē) es un verbo-objeto: 堵 "atascar" + 车 "coche". 路上堵车了 = "ha habido un atasco en el camino". Se separa como todos los V-O: 堵了一个小时车 = "he estado una hora atascado". El 了 (S-13) certifica que el atasco ocurrió; no es un pasado, es un cambio de estado.',
          '距离 (jùlí) es la distancia como sustantivo: 距离很远 = "la distancia es grande". No confundir con 离 (S-17), que es la preposición: 我家离公司很近 = "mi casa está cerca de la empresa". 距离 mide; 离 conecta dos puntos.',
          '方向 (fāngxiàng) es el rumbo: 你走错方向了 = "te has equivocado de dirección" (走错 = "caminar equivocadamente"). Para indicar hacia dónde se va: 往东边走 = "ir hacia el este", con 往 + dirección + 走. Perderse en el refugio también es una dirección, morador.',
          '小区 (xiǎoqū) es la urbanización: un grupo cerrado de edificios con su portal y sus normas. 这个小区很大 = "esta urbanización es muy grande". Es la unidad urbana entre la calle y el edificio; el 地址 (S-41) empieza justo ahí.',
          'Tip del Overseer: para orientarte solo necesitas tres datos — 交通 (cómo se mueve la ciudad), 堵车 (qué la atasca) y 方向 (hacia dónde mirar). El 小区 es donde termina el día. 出发, morador.',
        ], [
          ['这里的交通很方便。', 'zhèlǐ de jiāotōng hěn fāngbiàn.', 'El transporte aquí es muy cómodo.'],
          ['路上堵车了。', 'lù shang dǔchē le.', 'Ha habido un atasco en el camino.'],
          ['你走错方向了。', 'nǐ zǒu cuò fāngxiàng le.', 'Te has equivocado de dirección.'],
        ]),
      ],
    ),
    lesson(
      'm34-l2',
      'Papeleo y recados',
      'vocab',
      [
        ...drill('w-di-zhi'),
        ...drill('w-ban-jia'),
        ...drill('w-kuai-di'),
        ...drill('w-pai-dui'),
        ...drill('w-shou-xu'),
        noteStep('n-hsk4-errand'),
        build('请写下你的地址。', 'qǐng xiě xià nǐ de dìzhǐ.', 'Escribe tu dirección, por favor.'),
        build('我下个月搬家。', 'wǒ xià ge yuè bānjiā.', 'Me mudo el mes que viene.'),
        build('快递到了。', 'kuàidì dào le.', 'Ha llegado el paquete.'),
        build('我们在排队。', 'wǒmen zài páiduì.', 'Estamos haciendo cola.'),
      ],
      [
        grammar('n-hsk4-errand', '地址, 搬家, 快递, 排队 y 手续: el día del papeleo', [
          '地址 (dìzhǐ) es la dirección postal: 请写下你的地址 = "escribe tu dirección, por favor". Se pregunta 你的地址是什么？ o 你的地址在哪儿？; la primera pide el dato, la segunda el lugar. En un formulario, 地址 es una casilla, no una ruta.',
          '搬家 (bānjiā) es mudarse, verbo-objeto: 搬 "mover" + 家 "casa". 我下个月搬家 = "me mudo el mes que viene". El objeto se puede separar: 搬了两次家 = "me he mudado dos veces". El 家 viaja contigo; la 地址 cambia.',
          '快递 (kuàidì) es tanto el servicio de mensajería como el paquete: 快递到了 = "ha llegado el paquete". Se recibe, se envía y a veces se pierde. Para el repartidor se dice 快递员, ficha que llegará más adelante.',
          '排队 (páiduì) es hacer cola, otro verbo-objeto: 排 "ordenar" + 队 "cola". 我们在排队 = "estamos haciendo cola". Y como todo V-O, admite duración en medio: 排了半个小时队 = "he hecho cola media hora". En China, la cola es un examen de paciencia.',
          '手续 (shǒuxù) son los trámites: 办手续 = "hacer los trámites" (办 es "gestionar", el verbo comodín del papeleo). 手续很麻烦 = "los trámites son un lío". Es plural por naturaleza en español, pero en chino no lleva 们: es un sustantivo no contable.',
          'Tip del Overseer: el protocolo del recado es siempre el mismo — 地址 en la mano, 排队 con paciencia, 手续 en regla y 快递 al final. Si algo falla, no es el refugio: es el papeleo. 慢慢来, morador.',
        ], [
          ['请写下你的地址。', 'qǐng xiě xià nǐ de dìzhǐ.', 'Escribe tu dirección, por favor.'],
          ['我下个月搬家。', 'wǒ xià ge yuè bānjiā.', 'Me mudo el mes que viene.'],
          ['办手续很麻烦。', 'bàn shǒuxù hěn máfan.', 'Hacer los trámites es un lío.'],
        ]),
      ],
    ),
    lesson(
      'm34-l3',
      'Auditoría del Sector 41',
      'review',
      [
        match('w-jiao-tong', 'w-du-che', 'w-ju-li', 'w-fang-xiang'),
        match('w-di-zhi', 'w-ban-jia', 'w-kuai-di', 'w-shou-xu'),
        { type: 'listen', entry: 'w-xiao-qu' },
        { type: 'listen', entry: 'w-pai-dui' },
        dictate('w-jiao-tong'),
        dictate('w-di-zhi'),
        typeP('w-du-che'),
        typeP('w-shou-xu'),
        build('我家离公司很近。', 'wǒ jiā lí gōngsī hěn jìn.', 'Mi casa está muy cerca de la empresa.'),
        build('我下个月搬家。', 'wǒ xià ge yuè bānjiā.', 'Me mudo el mes que viene.'),
        ...practice('w-fang-xiang'),
        ...practice('w-kuai-di'),
        noteStep('n-hsk4-city-fin'),
      ],
      [
        grammar('n-hsk4-city-fin', 'CIERRE DEL SECTOR 41 · MAPA Y PAPELEO', [
          'Auditoría superada, morador. Ya sabes leer la ciudad: 交通 para moverte, 堵车 para maldecir, 距离 y 方向 para no perderte, 小区 para volver a casa.',
          'Y sabes resolver el día administrativo: 地址, 搬家, 快递, 排队 y 手续. Diez fichas que convierten una ciudad desconocida en un plano manejable.',
          'El contraste que más te va a servir: 离 conecta (我家离公司很近) y 距离 mide (距离很远). Y recuerda que 堵车, 搬家 y 排队 son verbos-objeto: sus piezas se separan cuando hace falta.',
          'Consejo del Overseer: el siguiente tramo entra en el aula. Lleva el mapa; también se aprende mejor sabiendo volver a casa. ACCESO CONCEDIDO · SECTOR 41 REGISTRADO.',
        ], [
          ['这里的交通很方便。', 'zhèlǐ de jiāotōng hěn fāngbiàn.', 'El transporte aquí es muy cómodo.'],
          ['路上堵车了。', 'lù shang dǔchē le.', 'Ha habido un atasco en el camino.'],
          ['我们在排队。', 'wǒmen zài páiduì.', 'Estamos haciendo cola.'],
        ]),
      ],
    ),
  ],
}
