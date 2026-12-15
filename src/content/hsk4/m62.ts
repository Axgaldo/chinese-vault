/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 69 · HSK 4 — AGRICULTURA Y CAMPO (módulo 31 · oleada 2)

   Décimo tramo de la oleada 2: cultivar, cosechar y alimentar al refugio.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m62: VaultModule = {
  id: 'm62',
  hsk: 4,
  code: 'S-69',
  title: 'Agricultura y campo',
  subtitle: 'cultivar, cosechar y alimentar · décimo tramo de la oleada 2',
  entries: [
    e('w-nong-ye', '农业', 'nóngyè', 'agricultura', '🌾'),
    e('w-nong-min', '农民', 'nóngmín', 'agricultor, campesino', '👨‍🌾'),
    e('w-zhong-zhi', '种植', 'zhòngzhí', 'plantar, cultivar', '🌱'),
    e('w-shou-huo', '收获', 'shōuhuò', 'cosecha; cosechar', '🧺'),
    e('w-zhong-zi', '种子', 'zhǒngzi', 'semilla', '🌰', 'zi neutra: zhǒngzi'),
    e('w-tu-di', '土地', 'tǔdì', 'tierra, terreno', '🟫'),
    e('w-liang-shi', '粮食', 'liángshi', 'alimentos básicos, grano', '🌽', 'shi neutra: liángshi'),
    e('w-yang-zhi', '养殖', 'yǎngzhí', 'crianza, cultivo (de animales o plantas)', '🐔'),
    e('w-guan-gai', '灌溉', 'guàngài', 'irrigar, irrigación', '💧'),
    e('w-tian-ye', '田野', 'tiányě', 'campos, campo abierto', '🏞️'),
  ],
  lessons: [
    lesson(
      'm62-l1',
      'Cultivar',
      'vocab',
      [
        ...drill('w-nong-ye'),
        ...drill('w-nong-min'),
        ...drill('w-zhong-zhi'),
        ...drill('w-shou-huo'),
        ...drill('w-zhong-zi'),
        noteStep('n-hsk4-agriculture'),
        build('农业很重要。', 'nóngyè hěn zhòngyào.', 'La agricultura es muy importante.'),
        build('农民在种水稻。', 'nóngmín zài zhòng shuǐdào.', 'El campesino está plantando arroz.'),
        build('春天是种植的季节。', 'chūntiān shì zhòngzhí de jìjié.', 'La primavera es la estación de plantar.'),
        build('今年的收获很好。', 'jīnnián de shōuhuò hěn hǎo.', 'La cosecha de este año es muy buena.'),
      ],
      [
        grammar('n-hsk4-agriculture', '农业, 农民, 种植, 收获 y 种子: el ciclo del campo', [
          '农业 (nóngyè) es la agricultura: 农业很重要 = "la agricultura es muy importante". 农 "agricultura" + 业 "sector" (como 职业, S-39, y 专业, S-42). Es el sector primario; 农村 (S-57) es el lugar y 农民 la persona.',
          '农民 (nóngmín) es el campesino: 农民在种水稻 = "el campesino está plantando arroz". 农 "agricultura" + 民 "pueblo". Sí lleva 们: 农民们. No confundir con 农村, el territorio. El 农民 trabaja la 土地; el 农业 es su oficio.',
          '种植 (zhòngzhí) es plantar o cultivar: 春天是种植的季节 = "la primavera es la estación de plantar". 种 "sembrar" + 植 "plantar". Se usa con 水稻, árboles y flores. El 种 es el verbo básico; 种植 es más formal y cubre el proceso completo.',
          '收获 (shōuhuò) es la cosecha y cosechar: 今年的收获很好 = "la cosecha de este año es muy buena". 收 "recoger" + 获 "obtener". Se cosecha lo sembrado, y también se 收获 experiencia. El otoño es la estación del 收获.',
          '种子 (zhǒngzi, con zi NEUTRA) es la semilla: 这是好种子 = "esta es una buena semilla". 种 "sembrar" + 子 "sufijo de objeto". Se cuenta con 粒 o 颗. En un refugio, guardar 种子 es guardar el próximo año.',
          'Tip del Overseer: el campo no admite atajos — 种子 en la 土地, 种植 con agua y sol, 收获 en su estación. Quien no guarda semillas vive solo hasta la próxima cosecha, morador.',
        ], [
          ['农业很重要。', 'nóngyè hěn zhòngyào.', 'La agricultura es muy importante.'],
          ['农民在种水稻。', 'nóngmín zài zhòng shuǐdào.', 'El campesino está plantando arroz.'],
          ['今年的收获很好。', 'jīnnián de shōuhuò hěn hǎo.', 'La cosecha de este año es muy buena.'],
        ]),
      ],
    ),
    lesson(
      'm62-l2',
      'La tierra',
      'vocab',
      [
        ...drill('w-tu-di'),
        ...drill('w-liang-shi'),
        ...drill('w-yang-zhi'),
        ...drill('w-guan-gai'),
        ...drill('w-tian-ye'),
        noteStep('n-hsk4-land'),
        build('这里的土地很肥沃。', 'zhèlǐ de tǔdì hěn féiwò.', 'La tierra de aquí es muy fértil.'),
        build('粮食很重要。', 'liángshi hěn zhòngyào.', 'Los alimentos básicos son muy importantes.'),
        build('他在养殖鸡。', 'tā zài yǎngzhí jī.', 'Él está criando pollos.'),
        build('田野很安静。', 'tiányě hěn ānjìng.', 'El campo está muy tranquilo.'),
      ],
      [
        grammar('n-hsk4-land', '土地, 粮食, 养殖, 灌溉 y 田野: la despensa', [
          '土地 (tǔdì) es la tierra o el terreno: 这里的土地很肥沃 = "la tierra de aquí es muy fértil". 土 "tierra" + 地 "suelo". Se usa para cultivar y también para construir. 肥沃 ("fértil") es su mejor adjetivo; 贫瘠 ("estéril"), su opuesto.',
          '粮食 (liángshi, con shi NEUTRA) es el alimento básico, el grano: 粮食很重要 = "los alimentos básicos son muy importantes". 粮 "grano" + 食 "comida". Cubre arroz, trigo y maíz. En un refugio, el 粮食 es la reserva estratégica.',
          '养殖 (yǎngzhí) es la crianza o el cultivo: 他在养殖鸡 = "él está criando pollos". 养 "criar" + 殖 "multiplicar". Se usa con animales (养殖场) y también con plantas. No confundir con 养 ("criar/mantener"): 养殖 es la actividad económica.',
          '灌溉 (guàngài) es irrigar: 田地需要灌溉 = "el campo necesita irrigación". 灌 "regar" + 溉 "regar". Se hace con canales y agua. En zonas secas, la 灌溉 decide si hay 收获. La palabra es formal, casi técnica.',
          '田野 (tiányě) son los campos abiertos: 田野很安静 = "el campo está muy tranquilo". 田 "campo de cultivo" + 野 "campo abierto". Es paisaje, no oficio. 田 es la parcela; 田野 es la vista. El 田园 es el campo idealizado.',
          'Tip del Overseer: el campo tiene tres recursos que no se inventan — 土地, agua (灌溉) y 种子. El 粮食 es lo que los une y lo que se defiende. Cuida el 田野 y no tendrás que saquearlo, morador.',
        ], [
          ['这里的土地很肥沃。', 'zhèlǐ de tǔdì hěn féiwò.', 'La tierra de aquí es muy fértil.'],
          ['他在养殖鸡。', 'tā zài yǎngzhí jī.', 'Él está criando pollos.'],
          ['田野很安静。', 'tiányě hěn ānjìng.', 'El campo está muy tranquilo.'],
        ]),
      ],
    ),
    lesson(
      'm62-l3',
      'Auditoría del Sector 69',
      'review',
      [
        match('w-nong-ye', 'w-nong-min', 'w-zhong-zhi', 'w-shou-huo'),
        match('w-tu-di', 'w-yang-zhi', 'w-guan-gai', 'w-tian-ye'),
        { type: 'listen', entry: 'w-zhong-zi' },
        { type: 'listen', entry: 'w-liang-shi' },
        dictate('w-nong-ye'),
        dictate('w-zhong-zhi'),
        typeP('w-tu-di'),
        typeP('w-guan-gai'),
        build('农民在种水稻。', 'nóngmín zài zhòng shuǐdào.', 'El campesino está plantando arroz.'),
        build('粮食很重要。', 'liángshi hěn zhòngyào.', 'Los alimentos básicos son muy importantes.'),
        ...practice('w-shou-huo'),
        ...practice('w-yang-zhi'),
        noteStep('n-hsk4-agriculture-fin'),
      ],
      [
        grammar('n-hsk4-agriculture-fin', 'CIERRE DEL SECTOR 69 · COSECHA GUARDADA', [
          'Auditoría superada, morador. El ciclo del campo queda completo: 农业, 农民, 种植, 收获 y 种子; y la despensa: 土地, 粮食, 养殖, 灌溉 y 田野.',
          'Ya puedes explicar de dónde viene la comida: quién 种植, con qué 灌溉, qué 养殖, cuándo se 收获 y por qué el 粮食 no puede faltar. Vocabulario para entender el mundo rural sin romantizarlo.',
          'Dos distinciones: 农民 (la persona) / 农村 (el lugar) / 农业 (el sector); y 种 (sembrar) / 种植 (cultivar, más formal). El 养殖 cubre animales y plantas; el 养, cuidar o criar en general.',
          'Consejo del Overseer: el que controla la 种子 y el agua controla el futuro. El próximo tramo vuelve a la ciudad: la industria cultural. ACCESO CONCEDIDO · SECTOR 69 REGISTRADO.',
        ], [
          ['农业很重要。', 'nóngyè hěn zhòngyào.', 'La agricultura es muy importante.'],
          ['他在养殖鸡。', 'tā zài yǎngzhí jī.', 'Él está criando pollos.'],
          ['田野很安静。', 'tiányě hěn ānjìng.', 'El campo está muy tranquilo.'],
        ]),
      ],
    ),
  ],
}
