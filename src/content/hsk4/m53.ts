/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 60 · HSK 4 — EMERGENCIAS Y DESASTRES (módulo 22 · oleada 2)

   Primer tramo de la segunda oleada del nivel 4: alarmas, rescate y reflejos.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m53: VaultModule = {
  id: 'm53',
  hsk: 4,
  code: 'S-60',
  title: 'Emergencias y desastres',
  subtitle: 'alarmas, rescate y reflejos · primer tramo de la oleada 2',
  entries: [
    e('w-wei-xian', '危险', 'wēixiǎn', 'peligro; peligroso', '⚠️'),
    e('w-shi-gu', '事故', 'shìgù', 'accidente, incidente', '💥'),
    e('w-bao-jing', '报警', 'bàojǐng', 'avisar a la policía, dar la alarma', '🚨'),
    e('w-ji-jiu', '急救', 'jíjiù', 'primeros auxilios', '🚑'),
    e('w-xiao-fang', '消防', 'xiāofáng', 'bomberos, extinción de incendios', '🚒'),
    e('w-huo-zai', '火灾', 'huǒzāi', 'incendio', '🔥'),
    e('w-di-zhen', '地震', 'dìzhèn', 'terremoto', '🌋'),
    e('w-hong-shui', '洪水', 'hóngshuǐ', 'inundación', '🌊'),
    e('w-tao-sheng', '逃生', 'táoshēng', 'escapar con vida, evacuación', '🏃‍♂️'),
    e('w-jiu-yuan', '救援', 'jiùyuán', 'rescate; rescatar', '🛟'),
  ],
  lessons: [
    lesson(
      'm53-l1',
      'La alarma',
      'vocab',
      [
        ...drill('w-wei-xian'),
        ...drill('w-shi-gu'),
        ...drill('w-bao-jing'),
        ...drill('w-ji-jiu'),
        ...drill('w-jiu-yuan'),
        noteStep('n-hsk4-emergency'),
        build('这里很危险。', 'zhèlǐ hěn wēixiǎn.', 'Aquí es peligroso.'),
        build('前面有事故。', 'qiánmiàn yǒu shìgù.', 'Hay un accidente más adelante.'),
        build('快报警！', 'kuài bàojǐng!', '¡Llama a la policía rápido!'),
        build('他需要急救。', 'tā xūyào jíjiù.', 'Necesita primeros auxilios.'),
      ],
      [
        grammar('n-hsk4-emergency', '危险, 事故, 报警, 急救 y 救援: la primera hora', [
          '危险 (wēixiǎn) es el peligro y "peligroso": 这里很危险 = "aquí es peligroso". 危 "riesgo" + 险 "peligro". Funciona como sustantivo y adjetivo. Su opuesto es 安全 (S-56): toda norma de refugio vive entre esas dos palabras.',
          '事故 (shìgù) es el accidente: 前面有事故 = "hay un accidente más adelante". 事 "asunto" + 故 "causa/suceso". Se usa para tráfico, trabajo y máquinas; 交通事故 es el accidente de tráfico. No lleva juicio moral: nadie lo quiso.',
          '报警 (bàojǐng) es avisar a la policía: 快报警！ = "¡llama a la policía rápido!". 报 "informar" + 警 "policía/alerta". Verbo-objeto: 报了警 = "llamé a la policía". Es lo primero que se hace cuando hay 危险, no lo último.',
          '急救 (jíjiù) son los primeros auxilios: 他需要急救 = "necesita primeros auxilios". 急 "urgente" + 救 "salvar". Se presta en los primeros minutos; el 急救车 es la ambulancia. La diferencia entre 急救 y 治疗 (S-43) es el reloj.',
          '救援 (jiùyuán) es el rescate y rescatar: 救援队到了 = "el equipo de rescate ha llegado". 救 "salvar" + 援 "ayudar". Llega después de la 急救, cuando hace falta mover escombros o sacar a alguien del agua. El 救援 no pregunta cómo llegaste ahí.',
          'Tip del Overseer: la primera hora tiene un orden — ver la 危险, 报警, prestar 急救 y esperar el 救援. Improvisar sin ese orden convierte al rescatador en segunda víctima, morador.',
        ], [
          ['这里很危险。', 'zhèlǐ hěn wēixiǎn.', 'Aquí es peligroso.'],
          ['快报警！', 'kuài bàojǐng!', '¡Llama a la policía rápido!'],
          ['他需要急救。', 'tā xūyào jíjiù.', 'Necesita primeros auxilios.'],
        ]),
      ],
    ),
    lesson(
      'm53-l2',
      'Desastres',
      'vocab',
      [
        ...drill('w-xiao-fang'),
        ...drill('w-huo-zai'),
        ...drill('w-di-zhen'),
        ...drill('w-hong-shui'),
        ...drill('w-tao-sheng'),
        noteStep('n-hsk4-disaster'),
        build('消防员到了。', 'xiāofángyuán dào le.', 'Los bomberos han llegado.'),
        build('火灾很严重。', 'huǒzāi hěn yánzhòng.', 'El incendio es muy grave.'),
        build('地震的时候不要跑。', 'dìzhèn de shíhou bú yào pǎo.', 'Durante un terremoto, no corras.'),
        build('我们要学会逃生。', 'wǒmen yào xuéhuì táoshēng.', 'Tenemos que aprender a evacuar.'),
      ],
      [
        grammar('n-hsk4-disaster', '消防, 火灾, 地震, 洪水 y 逃生: el protocolo', [
          '消防 (xiāofáng) es la extinción de incendios y el cuerpo de bomberos: 消防员到了 = "los bomberos han llegado". 消 "eliminar" + 防 "prevenir". El 消防员 es el bombero; el 消防车, el camión. En chino, "bombero" se dice por su función, no por su fuego.',
          '火灾 (huǒzāi) es el incendio: 火灾很严重 = "el incendio es muy grave". 火 "fuego" + 灾 "desastre". Cualquier fuego fuera de control es 火灾; el 火灾报警器 es el detector. Un 火灾 se apaga con 消防, no con valor.',
          '地震 (dìzhèn) es el terremoto: 地震的时候不要跑 = "durante un terremoto, no corras". 地 "tierra" + 震 "temblar". Se usa con 发生: 发生地震了. Bajo la mesa, lejos de ventanas y escaleras: el protocolo no cambia con el idioma.',
          '洪水 (hóngshuǐ) es la inundación: 洪水来了 = "la inundación ha llegado". 洪 "grande/desbordado" + 水 "agua". Es el desastre más frecuente del planeta; el 洪水 sube rápido y baja sucio. Nunca se cruza a pie.',
          '逃生 (táoshēng) es escapar con vida: 我们要学会逃生 = "tenemos que aprender a evacuar". 逃 "huir" + 生 "vida". Es el objetivo del simulacro (演习). Se 逃生 por la ruta marcada, no por la que parece más corta.',
          'Tip del Overseer: cada desastre tiene su reflejo — 火灾: agacharse y salir; 地震: cubrirse; 洪水: subir. El 逃生 se ensaya antes, no durante. El que duda, repite el sector, morador.',
        ], [
          ['消防员到了。', 'xiāofángyuán dào le.', 'Los bomberos han llegado.'],
          ['火灾很严重。', 'huǒzāi hěn yánzhòng.', 'El incendio es muy grave.'],
          ['我们要学会逃生。', 'wǒmen yào xuéhuì táoshēng.', 'Tenemos que aprender a evacuar.'],
        ]),
      ],
    ),
    lesson(
      'm53-l3',
      'Auditoría del Sector 60',
      'review',
      [
        match('w-wei-xian', 'w-shi-gu', 'w-bao-jing', 'w-ji-jiu'),
        match('w-huo-zai', 'w-di-zhen', 'w-hong-shui', 'w-tao-sheng'),
        { type: 'listen', entry: 'w-xiao-fang' },
        { type: 'listen', entry: 'w-jiu-yuan' },
        dictate('w-wei-xian'),
        dictate('w-bao-jing'),
        typeP('w-shi-gu'),
        typeP('w-di-zhen'),
        build('快报警！', 'kuài bàojǐng!', '¡Llama a la policía rápido!'),
        build('我们要学会逃生。', 'wǒmen yào xuéhuì táoshēng.', 'Tenemos que aprender a evacuar.'),
        ...practice('w-ji-jiu'),
        ...practice('w-hong-shui'),
        noteStep('n-hsk4-emergency-fin'),
      ],
      [
        grammar('n-hsk4-emergency-fin', 'CIERRE DEL SECTOR 60 · PROTOCOLO DE CRISIS', [
          'Auditoría superada, morador. La primera hora queda cubierta: 危险, 事故, 报警, 急救 y 救援; y el protocolo de desastre: 消防, 火灾, 地震, 洪水 y 逃生.',
          'Ya puedes avisar de una emergencia con precisión: qué pasó (事故), dónde está el 危险, si hace falta 急救 o 救援 y cómo 逃生 sin convertirlo en otra baja.',
          'Tres reflejos que salvan vidas: 报警 antes de tocar; 急救 sin mover a nadie; y 逃生 por la ruta marcada. En chino, como en cualquier idioma, la calma se entrena.',
          'Consejo del Overseer: el refugio se construyó para el día después. El protocolo de crisis es lo que garantiza que haya un después. ACCESO CONCEDIDO · SECTOR 60 REGISTRADO.',
        ], [
          ['这里很危险。', 'zhèlǐ hěn wēixiǎn.', 'Aquí es peligroso.'],
          ['消防员到了。', 'xiāofángyuán dào le.', 'Los bomberos han llegado.'],
          ['他需要急救。', 'tā xūyào jíjiù.', 'Necesita primeros auxilios.'],
        ]),
      ],
    ),
  ],
}
