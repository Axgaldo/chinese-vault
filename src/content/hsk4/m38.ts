/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 45 · HSK 4 — NATURALEZA Y MEDIO AMBIENTE (módulo 7 · piloto)

   Séptimo tramo del nivel 4: el planeta, el clima y lo que hacemos con él.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m38: VaultModule = {
  id: 'm38',
  hsk: 4,
  code: 'S-45',
  title: 'Naturaleza y medio ambiente',
  subtitle: 'clima, contaminación y cuidado del planeta · séptimo tramo del nivel 4',
  entries: [
    e('w-zi-ran', '自然', 'zìrán', 'naturaleza; natural', '🌳'),
    e('w-kong-qi', '空气', 'kōngqì', 'aire', '💨'),
    e('w-wu-ran', '污染', 'wūrǎn', 'contaminación; contaminar', '🏭'),
    e('w-qi-hou', '气候', 'qìhòu', 'clima', '🌦️'),
    e('w-wen-du', '温度', 'wēndù', 'temperatura', '🌡️'),
    e('w-bao-hu', '保护', 'bǎohù', 'proteger, protección', '🛡️'),
    e('w-la-ji', '垃圾', 'lājī', 'basura', '🗑️'),
    e('w-jie-yue', '节约', 'jiéyuē', 'ahorrar, economizar', '🔋'),
    e('w-neng-yuan', '能源', 'néngyuán', 'energía, fuente de energía', '⚡'),
    e('w-di-qiu', '地球', 'dìqiú', 'la Tierra, el planeta', '🌍'),
  ],
  lessons: [
    lesson(
      'm38-l1',
      'El planeta',
      'vocab',
      [
        ...drill('w-zi-ran'),
        ...drill('w-kong-qi'),
        ...drill('w-wu-ran'),
        ...drill('w-qi-hou'),
        ...drill('w-wen-du'),
        noteStep('n-hsk4-nature'),
        build('我喜欢大自然。', 'wǒ xǐhuan dàzìrán.', 'Me gusta la naturaleza.'),
        build('空气很新鲜。', 'kōngqì hěn xīnxiān.', 'El aire es muy fresco.'),
        build('这里污染很严重。', 'zhèlǐ wūrǎn hěn yánzhòng.', 'Aquí la contaminación es muy grave.'),
        build('气候越来越热。', 'qìhòu yuèláiyuè rè.', 'El clima es cada vez más caluroso.'),
      ],
      [
        grammar('n-hsk4-nature', '自然, 空气, 污染, 气候 y 温度: el parte del planeta', [
          '自然 (zìrán) es la naturaleza y también "natural": 我喜欢大自然 = "me gusta la naturaleza" (con 大 se subraya la naturaleza entera). Como adjetivo: 很自然 = "muy natural". No confundir con 当然 (dāngrán), "por supuesto".',
          '空气 (kōngqì) es el aire: 空气很新鲜 = "el aire es muy fresco". Su pareja de valoración es 好 / 不好 o 新鲜 / 不新鲜. 空气不好 no significa que falte aire, sino que está cargado; el contexto urbano lo aclara.',
          '污染 (wūrǎn) es la contaminación y contaminar: 这里污染很严重 = "aquí la contaminación es muy grave". Se combina con el medio: 空气污染, 水污染. El adjetivo que la mide es 严重 ("grave"), no ✗大.',
          '气候 (qìhòu) es el clima: 气候越来越热 = "el clima es cada vez más caluroso". El molde 越来越 + adjetivo (S-17) marca un cambio progresivo. No confundir con 天气 (S-07): 天气 es el tiempo de hoy; 气候 es la tendencia de años.',
          '温度 (wēndù) es la temperatura: 今天的温度很高 = "la temperatura de hoy es alta". Se mide en 度: 三十度 = "treinta grados". 温度高 / 温度低; el termómetro del refugio también sube en verano.',
          'Tip del Overseer: antes de salir a la superficie, revisa tres datos — 空气 (si se puede respirar), 温度 (si hace falta abrigo) y 气候 (si el viaje tiene sentido). Y no confundas 天气 con 气候: uno es el día; el otro, la década.',
        ], [
          ['空气很新鲜。', 'kōngqì hěn xīnxiān.', 'El aire es muy fresco.'],
          ['这里污染很严重。', 'zhèlǐ wūrǎn hěn yánzhòng.', 'Aquí la contaminación es muy grave.'],
          ['气候越来越热。', 'qìhòu yuèláiyuè rè.', 'El clima es cada vez más caluroso.'],
        ]),
      ],
    ),
    lesson(
      'm38-l2',
      'Cuidar el planeta',
      'vocab',
      [
        ...drill('w-bao-hu'),
        ...drill('w-la-ji'),
        ...drill('w-jie-yue'),
        ...drill('w-neng-yuan'),
        ...drill('w-di-qiu'),
        noteStep('n-hsk4-green'),
        build('我们要保护环境。', 'wǒmen yào bǎohù huánjìng.', 'Tenemos que proteger el medio ambiente.'),
        build('请不要乱扔垃圾。', 'qǐng bú yào luàn rēng lājī.', 'Por favor, no tires basura por cualquier sitio.'),
        build('我们要节约用水。', 'wǒmen yào jiéyuē yòng shuǐ.', 'Tenemos que ahorrar agua.'),
        build('地球是我们的家。', 'dìqiú shì wǒmen de jiā.', 'La Tierra es nuestro hogar.'),
      ],
      [
        grammar('n-hsk4-green', '保护, 垃圾, 节约, 能源 y 地球: el protocolo verde', [
          '保护 (bǎohù) es proteger: 我们要保护环境 = "tenemos que proteger el medio ambiente". El objeto típico es 环境 (S-31) o 自然. Es un verbo de cuidado, no de posesión: se protege lo que se comparte.',
          '垃圾 (lājī) es la basura: 请不要乱扔垃圾 = "no tires basura por cualquier sitio" (乱 = "sin orden", 扔 = "tirar"). La campaña urbana es 垃圾分类 = "clasificación de residuos". En el refugio, la basura también se recicla.',
          '节约 (jiéyuē) es ahorrar o economizar: 我们要节约用水 = "tenemos que ahorrar agua". Se combina con recursos: 节约用水, 节约用电, 节约能源. No es 省钱 ("ahorrar dinero"), que es otro verbo.',
          '能源 (néngyuán) es la energía como recurso: 太阳能是好能源 = "la energía solar es una buena energía". 新能源 = "energías renovables". Se protege, se ahorra y se sustituye; el planeta no fabrica más.',
          '地球 (dìqiú) es la Tierra: 地球是我们的家 = "la Tierra es nuestro hogar". Con 球 ("esfera") se nombra el planeta; con 世界 se nombra el mundo humano. La primera es física; el segundo, cultural.',
          'Tip del Overseer: el protocolo verde tiene cuatro pasos — 保护 lo que queda, separar la 垃圾, 节约 la 能源 y recordar que la 地球 no tiene repuesto. No es un eslogan; es logística de supervivencia, morador.',
        ], [
          ['我们要保护环境。', 'wǒmen yào bǎohù huánjìng.', 'Tenemos que proteger el medio ambiente.'],
          ['请不要乱扔垃圾。', 'qǐng bú yào luàn rēng lājī.', 'Por favor, no tires basura por cualquier sitio.'],
          ['我们要节约用水。', 'wǒmen yào jiéyuē yòng shuǐ.', 'Tenemos que ahorrar agua.'],
        ]),
      ],
    ),
    lesson(
      'm38-l3',
      'Auditoría del Sector 45',
      'review',
      [
        match('w-zi-ran', 'w-kong-qi', 'w-wu-ran', 'w-qi-hou'),
        match('w-bao-hu', 'w-la-ji', 'w-jie-yue', 'w-neng-yuan'),
        { type: 'listen', entry: 'w-wen-du' },
        { type: 'listen', entry: 'w-di-qiu' },
        dictate('w-kong-qi'),
        dictate('w-bao-hu'),
        typeP('w-wu-ran'),
        typeP('w-jie-yue'),
        build('空气很新鲜。', 'kōngqì hěn xīnxiān.', 'El aire es muy fresco.'),
        build('我们要保护环境。', 'wǒmen yào bǎohù huánjìng.', 'Tenemos que proteger el medio ambiente.'),
        ...practice('w-qi-hou'),
        ...practice('w-neng-yuan'),
        noteStep('n-hsk4-nature-fin'),
      ],
      [
        grammar('n-hsk4-nature-fin', 'CIERRE DEL SECTOR 45 · PROTOCOLO VERDE', [
          'Auditoría superada, morador. El parte del planeta queda archivado: 自然, 空气, 污染, 气候 y 温度; y el protocolo verde: 保护, 垃圾, 节约, 能源 y 地球.',
          'Ya puedes describir el entorno y proponer soluciones: 空气不好, 污染严重, 气候越来越热, 我们要保护环境 y 节约能源. Vocabulario de conversación adulta, no de postal.',
          'Dos precisiones que marcan nivel: 天气 es el tiempo de hoy y 气候 la tendencia de años; 严重 mide la contaminación, no 大. Y 节约 es ahorrar recursos, no dinero.',
          'Consejo del Overseer: el refugio también es un ecosistema. Cuidarlo no es romanticismo; es que no hay otro. El próximo tramo entra en la cocina y la mesa. ACCESO CONCEDIDO · SECTOR 45 REGISTRADO.',
        ], [
          ['这里污染很严重。', 'zhèlǐ wūrǎn hěn yánzhòng.', 'Aquí la contaminación es muy grave.'],
          ['我们要节约用水。', 'wǒmen yào jiéyuē yòng shuǐ.', 'Tenemos que ahorrar agua.'],
          ['地球是我们的家。', 'dìqiú shì wǒmen de jiā.', 'La Tierra es nuestro hogar.'],
        ]),
      ],
    ),
  ],
}
