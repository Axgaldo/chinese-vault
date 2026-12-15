/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 27 · HSK 2 — EL IDIOMA Y LA AUDITORÍA FINAL (módulo 15/15)

   El sector del meta-aprendizaje: vocabulario sobre el idioma, la partícula
   de experiencia 过 y el cierre de la ruta histórica HSK 2.0.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, introLite, lesson, match, noteStep, practice, typeP } from '../builders'

export const m20: VaultModule = {
  id: 'm20',
  hsk: 2,
  code: 'S-27',
  title: 'El Idioma y la Auditoría Final',
    subtitle: '声调, 拼音, 汉字: anatomía del chino + cierre de la ruta HSK 2.0',
  entries: [
    e('w-han-yu', '汉语', 'hànyǔ', 'chino (idioma)', '🇨🇳'),
    e('w-sheng-diao', '声调', 'shēngdiào', 'tono (del chino)', '🎼'),
    e('w-pin-yin', '拼音', 'pīnyīn', 'pinyin', '🔤'),
    e('w-han-zi', '汉字', 'hànzì', 'carácter chino', '✍️'),
    e('w-ke-wen', '课文', 'kèwén', 'texto (de la lección)', '📖'),
    e('w-lian-xi', '练习', 'liànxí', 'practicar, ejercicio', '✏️', 'xí = practicar, ya conocido de 学习'),
    e('w-yu-fa', '语法', 'yǔfǎ', 'gramática', '🧠'),
    e('w-guo4', '过', 'guo', 'marcador de experiencia (tono neutro)', '🏅', 'V+过 = haber hecho algo alguna vez'),
  ],
  lessons: [
    lesson(
      'm20-l1',
      'Anatomía del chino',
      'vocab',
      [
        ...drill('w-han-yu'),
        ...drill('w-sheng-diao'),
        ...drill('w-pin-yin'),
        ...drill('w-han-zi'),
        noteStep('n-jiepo'),
        build('我的声调越来越好。', 'wǒ de shēngdiào yuèláiyuè hǎo.', 'Mis tonos son cada vez mejores.'),
        build('我们每天练习声调。', 'wǒmen měitiān liànxí shēngdiào.', 'Practicamos los tonos todos los días.'),
      ],
      [
        grammar('n-jiepo', '声调, 拼音, 汉字 y 语法: el plano de la máquina', [
          'Llevas meses reparando una máquina sin saber el nombre de sus piezas. Hoy el Overseer te entrega el plano: 声调 (shēngdiào) = la MELODÍA (los cuatro tonos + el neutral); 拼音 (pīnyīn) = el NOMBRE SONORO de cada sílaba; 汉字 (hànzì) = la ESCRITURA (los caracteres); 语法 (yǔfǎ) = las REGLAS DE MONTAJE (la gramática).',
          '¿Para qué sirve nombrarlas? Para DIAGNOSTICAR. Cuando algo falla puedes señalar la pieza enferma: "mi 声调 del tono 3 suena plano", "reconozco el 汉字 pero no recuerdo su 拼音". El conocimiento implícito (lo que tu oído ya hace sin pensarlo) se convierte en explícito: eso es meta-aprendizaje, y es la diferencia entre usar una herramienta y dominarla.',
          '汉语 (hànyǔ) y 中文 (zhōngwén) significan lo mismo — "el chino" — pero suenan distinto: 汉语 tiene sabor académico, de manual y de examen; 中文 es la palabra de cada día ("hablo chino": 我说中文). En este sector hablamos de 汉语 porque estamos en modo estudio.',
          'Tip del Overseer: cuando te atasques, pregunta ¿QUÉ pieza falla? — melodía, nombre, escritura o montaje. Cada una tiene su taller de reparación: los repasos, la radio, el teclado o esta misma lección.',
        ], [
          ['我的声调越来越好。', 'wǒ de shēngdiào yuèláiyuè hǎo.', 'Mis tonos son cada vez mejores.'],
          ['我们每天练习声调。', 'wǒmen měitiān liànxí shēngdiào.', 'Practicamos los tonos todos los días.'],
          ['我在写汉字。', 'wǒ zài xiě hànzì.', 'Estoy escribiendo caracteres chinos.'],
        ]),
      ],
    ),
    lesson(
      'm20-l2',
      'En clase de chino',
      'vocab',
      [
        ...drill('w-ke-wen'),
        ...drill('w-lian-xi'),
        ...drill('w-yu-fa'),
        noteStep('n-yufa'),
        build('今天的课文很有意思。', 'jīntiān de kèwén hěn yǒu yìsi.', 'El texto de hoy es muy interesante.'),
      ],
      [
        grammar('n-yufa', '语法: las cinco piezas de LEGO del HSK 2', [
          'La gramática (语法) no es una lista de prohibiciones: es el MANUAL DE MONTAJE. Aquí repasamos cinco patrones importantes del curso; no son un inventario completo del HSK 2 ni del HSK 3.0.',
          '1) 了: marca un cambio o una situación nueva (S-13): 我吃了 = "ya he comido" en un contexto adecuado. 2) 比: comparación (S-17): 他比我忙 = "está más ocupado que yo".',
          '3) 正在: acción en curso (S-13): 我正在喝茶 = "estoy bebiendo té ahora". 4) V+过: experiencia alguna vez (S-27): 我吃过羊肉 = "he probado cordero alguna vez".',
          '5) V+到: resultado alcanzado (S-18): 我找到了 = "lo encontré". Los patrones se combinan: 我正在找猫 = "estoy buscando al gato".',
          'Tip del Overseer: cuando una frase te suene rara, desmóntala y nombra sus piezas. En el refugio nadie repara a ciegas: primero el plano, luego la llave.',
        ], [
          ['我吃了。', 'wǒ chī le.', 'Ya he comido. (了: cambio/completado)'],
          ['他比我忙。', 'tā bǐ wǒ máng.', 'Está más ocupado que yo. (比: comparación)'],
          ['我找到了我的猫。', 'wǒ zhǎodào le wǒ de māo.', 'He encontrado a mi gato. (V+到: resultado)'],
        ]),
      ],
    ),
    lesson(
      'm20-l3',
      'La partícula de la experiencia',
      'grammar',
      [
        ...introLite('w-guo4'),
        ...practice('w-sheng-diao'),
        ...practice('w-pin-yin'),
        noteStep('n-guo'),
        build('我吃过羊肉。', 'wǒ chīguo yángròu.', 'He probado el cordero (alguna vez).'),
        build('我没学过日语。', 'wǒ méi xuéguo rìyǔ.', 'Nunca he estudiado japonés. (日语 rìyǔ = japonés)'),
      ],
      [
        grammar('n-guo', '过: la partícula de la biografía', [
          '过 (guo, tono neutro en este uso) pegado detrás de un verbo abre tu EXPEDIENTE: V+过 = "lo viví ALGUNA VEZ, en algún momento de mi vida". 我吃过羊肉 = "he probado el cordero" — no importa cuándo ni dónde: la experiencia YA figura en tu hoja de servicios.',
          'La negación borra la entrada entera: 没 + V + 过. 我没学过日语 = "nunca he estudiado japonés (en toda mi vida)". Y la pregunta clásica del pequeño comercio del refugio: 你吃过羊肉吗？ = "¿has probado el cordero alguna vez?".',
          'El contraste que lo aclara todo — 过 vs 了 (S-13): 我吃了 puede presentar una comida ya realizada en un contexto concreto; 我吃过 expresa la experiencia de haberlo probado alguna vez. 了 y 过 no son equivalentes.',
          '过 también es un verbo con tono 4 ("cruzar/pasar"). Como partícula de experiencia suele llevar tono neutro: 吃过, 学过, 去过 (qùguo, "haber ido alguna vez").',
          'Tip del Overseer: para hablar de TU vida, 过 es tu sello de "ya estuve allí". El refugio sella expedientes, no fotos.',
        ], [
          ['我吃过羊肉。', 'wǒ chīguo yángròu.', 'He probado el cordero (alguna vez).'],
          ['我没学过日语。', 'wǒ méi xuéguo rìyǔ.', 'Nunca he estudiado japonés.'],
          ['你吃过羊肉吗？', 'nǐ chīguo yángròu ma?', '¿Has probado el cordero alguna vez?'],
        ]),
      ],
    ),
    lesson(
      'm20-l4',
        'Cierre de la ruta HSK 2.0',
      'review',
      [
        match('w-han-yu', 'w-sheng-diao', 'w-pin-yin', 'w-han-zi', 'w-yu-fa'),
        match('w-gei3', 'w-zhao3', 'w-dao4', 'w-yin-wei', 'w-yi-zhi'),
        { type: 'listen', entry: 'w-ke-wen' },
        { type: 'listen', entry: 'w-lian-xi' },
        dictate('w-yu-fa'),
        dictate('w-han-zi'),
        typeP('w-guo4'),
        build('我的汉语越来越好了。', 'wǒ de hànyǔ yuèláiyuè hǎo le.', 'Mi chino mejora cada día.'),
        noteStep('n-finale-hsk2'),
      ],
      [
        grammar('n-finale-hsk2', 'CIERRE DE LA RUTA HSK 2.0', [
          'Auditoría del sector superada, morador. Has completado los sectores S-13 a S-27 de la ruta histórica HSK 2.0. Este hito registra el trabajo realizado aquí; no certifica que hayas cubierto el syllabus vigente HSK 3.0 ni que domines todas sus palabras. En estos sectores has practicado 了, 比, 过, 因为…所以…, 还是 y 太…了, entre otros patrones.',
          'Un repaso de sectores: S-18 trabaja 给 y V+到; S-19, herramientas y vida digital; S-20, direcciones y V+来/V+去; S-21, opiniones y conectores; S-22 a S-26, vocabulario de refuerzo; S-27, vocabulario del idioma y experiencia con 过.',
          'Consejo de despedida: la memoria es un músculo de refugio — los repasos del SRS y la Radio del Refugio mantienen las compuertas abiertas. Cinco minutos al día valen más que una hora al mes: 我每天练习, dice el cartel de tu propio sector.',
          'La siguiente etapa es el tramo heredado HSK 2.0 de sectores S-28 a S-38, que sirve como puente hacia el syllabus HSK 3.0. ACCESO CONCEDIDO: continúa aprendiendo, morador.',
        ], [
          ['我的汉语越来越好了。', 'wǒ de hànyǔ yuèláiyuè hǎo le.', 'Mi chino mejora cada día.'],
          ['太好了！', 'tài hǎo le!', '¡Qué bien!'],
          ['我们一起去吧！', 'wǒmen yìqǐ qù ba!', '¡Vamos juntos!'],
        ]),
      ],
    ),
  ],
}
