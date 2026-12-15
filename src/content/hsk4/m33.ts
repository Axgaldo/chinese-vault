/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 40 · HSK 4 — LA OFICINA (módulo 2 · piloto)

   Segundo tramo del nivel 4: el equipo, el contrato y las reuniones.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m33: VaultModule = {
  id: 'm33',
  hsk: 4,
  code: 'S-40',
  title: 'La oficina',
  subtitle: 'equipo, contrato y reuniones · segundo tramo del nivel 4',
  entries: [
    e('w-ying-pin', '应聘', 'yìngpìn', 'presentarse a un puesto, solicitar empleo', '📨', '应聘 = el candidato; 招聘 = la empresa'),
    e('w-yuan-gong', '员工', 'yuángōng', 'empleado, trabajador', '🧑‍💼'),
    e('w-bu-men', '部门', 'bùmén', 'departamento, sección', '🏢'),
    e('w-lao-ban', '老板', 'lǎobǎn', 'jefe, patrón', '👔'),
    e('w-mi-shu', '秘书', 'mìshū', 'secretario, secretaria', '🗂️'),
    e('w-he-tong', '合同', 'hétong', 'contrato', '📜', 'tong neutra: hétong'),
    e('w-ru-zhi', '入职', 'rùzhí', 'incorporarse al trabajo', '🚪'),
    e('w-ci-zhi', '辞职', 'cízhí', 'dimitir, renunciar al puesto', '🏃'),
    e('w-kai-hui', '开会', 'kāihuì', 'tener una reunión', '🗓️', '开 = abrir · 会 = reunión'),
    e('w-bao-gao', '报告', 'bàogào', 'informe; informar', '📊'),
  ],
  lessons: [
    lesson(
      'm33-l1',
      'El equipo',
      'vocab',
      [
        ...drill('w-ying-pin'),
        ...drill('w-yuan-gong'),
        ...drill('w-bu-men'),
        ...drill('w-lao-ban'),
        ...drill('w-mi-shu'),
        noteStep('n-hsk4-office'),
        build('我来应聘这个工作。', 'wǒ lái yìngpìn zhège gōngzuò.', 'Vengo a solicitar este trabajo.'),
        build('公司有很多员工。', 'gōngsī yǒu hěn duō yuángōng.', 'La empresa tiene muchos empleados.'),
        build('他在这个部门工作。', 'tā zài zhège bùmén gōngzuò.', 'Él trabaja en este departamento.'),
      ],
      [
        grammar('n-hsk4-office', '应聘, 员工, 部门, 老板 y 秘书: quién es quién', [
          '应聘 (yìngpìn) es presentarse a un puesto: el CANDIDATO da el paso. Su pareja del tramo anterior es 招聘 (zhāopìn): la EMPRESA recluta. La diferencia está en quién mira a quién: 公司招聘员工 = "la empresa contrata empleados" · 我来应聘 = "vengo a solicitar el puesto". Nunca se dice ✗公司应聘人.',
          '员工 (yuángōng) es el empleado, la plantilla: 公司有很多员工 = "la empresa tiene muchos empleados". Se cuenta con 名, el clasificador de personas (S-03): 一名员工. Es palabra de empresa; para el puesto concreto sigue valiendo 工作 (S-13).',
          '部门 (bùmén) es el departamento: 门 es "puerta" y 部 "sección". El molde es 在这个部门工作 = "trabajar en este departamento". Cada 部门 tiene su 经理, su 秘书 y sus reuniones; el refugio entero es un 部门 grande.',
          '老板 (lǎobǎn) es el jefe de carne y hueso, sobre todo en empresas privadas: 老板来了 = "ha llegado el jefe" (y todo el mundo se endereza). 秘书 (mìshū) es quien le organiza la agenda: 她是老板的秘书 = "es la secretaria del jefe". Ojo: 经理 (S-34) es un CARGO; 老板 es quien manda. A veces coinciden, pero no siempre.',
          'Tip del Overseer: en la puerta se 应聘, dentro te recibe un 员工, te asignan un 部门 y al final aparece el 老板 con su 秘书. Ese es el mapa completo de la oficina, morador.',
        ], [
          ['我来应聘这个工作。', 'wǒ lái yìngpìn zhège gōngzuò.', 'Vengo a solicitar este trabajo.'],
          ['公司有很多员工。', 'gōngsī yǒu hěn duō yuángōng.', 'La empresa tiene muchos empleados.'],
          ['她是老板的秘书。', 'tā shì lǎobǎn de mìshū.', 'Ella es la secretaria del jefe.'],
        ]),
      ],
    ),
    lesson(
      'm33-l2',
      'Contrato y reuniones',
      'vocab',
      [
        ...drill('w-he-tong'),
        ...drill('w-ru-zhi'),
        ...drill('w-ci-zhi'),
        ...drill('w-kai-hui'),
        ...drill('w-bao-gao'),
        noteStep('n-hsk4-contract'),
        build('这是我们的合同。', 'zhè shì wǒmen de hétong.', 'Este es nuestro contrato.'),
        build('我明天入职。', 'wǒ míngtiān rùzhí.', 'Mañana me incorporo al trabajo.'),
        build('经理在开会。', 'jīnglǐ zài kāihuì.', 'El gerente está en una reunión.'),
        build('老板看我的报告。', 'lǎobǎn kàn wǒ de bàogào.', 'El jefe mira mi informe.'),
      ],
      [
        grammar('n-hsk4-contract', '合同, 入职, 辞职, 开会 y 报告: el papeleo del puesto', [
          '合同 (hétong, con tong NEUTRA) es el contrato. Se cuenta con 份 (S-15): 一份合同 = "un contrato". El verbo que lo acompaña es 签 ("firmar"): 签合同 = "firmar un contrato" — la rúbrica que convierte una promesa en obligación.',
          '入职 (rùzhí) es incorporarse: 入 "entrar" + 职 "puesto". 我明天入职 = "mañana empiezo en el puesto". Su opuesto exacto es 辞职 (cízhí): 辞 "renunciar" + 职. 他想辞职 = "quiere dimitir". Son un par de puertas: una se cruza hacia dentro y la otra hacia fuera; el puesto (职) es el mismo.',
          '开会 (kāihuì) es tener una reunión, otro verbo-objeto: 开 "abrir" + 会 "reunión". Por eso se puede separar: 开了一个会 = "tuve una reunión". 经理在开会 = "el gerente está en una reunión" — el 在 (S-14) marca la acción en curso. Y la 会议 (S-34) es la reunión formal, con su orden del día.',
          '报告 (bàogào) es el informe y también el verbo informar: 看我的报告 = "mirar mi informe" · 向老板报告 = "informar al jefe" (con 向, "dirigido a", más formal). En la oficina, el ciclo es: 开会 → trabajar → 报告. El documento cierra el circuito.',
          'Tip del Overseer: no confundas las puertas — 入职 se cruza al entrar, 辞职 al salir, y 合同 es el papel que te ata mientras tanto. Si el 报告 sale mal, siempre queda 开会 para explicarlo. Paciencia, morador.',
        ], [
          ['这是我们的合同。', 'zhè shì wǒmen de hétong.', 'Este es nuestro contrato.'],
          ['我明天入职。', 'wǒ míngtiān rùzhí.', 'Mañana me incorporo al trabajo.'],
          ['他想辞职。', 'tā xiǎng cízhí.', 'Él quiere dimitir.'],
          ['经理在开会。', 'jīnglǐ zài kāihuì.', 'El gerente está en una reunión.'],
        ]),
      ],
    ),
    lesson(
      'm33-l3',
      'Auditoría del Sector 40',
      'review',
      [
        match('w-ying-pin', 'w-yuan-gong', 'w-bu-men', 'w-lao-ban'),
        match('w-he-tong', 'w-ru-zhi', 'w-ci-zhi', 'w-kai-hui'),
        { type: 'listen', entry: 'w-mi-shu' },
        { type: 'listen', entry: 'w-bao-gao' },
        dictate('w-yuan-gong'),
        dictate('w-ci-zhi'),
        typeP('w-ying-pin'),
        typeP('w-kai-hui'),
        build('我来应聘这个工作。', 'wǒ lái yìngpìn zhège gōngzuò.', 'Vengo a solicitar este trabajo.'),
        build('这是我们的合同。', 'zhè shì wǒmen de hétong.', 'Este es nuestro contrato.'),
        ...practice('w-bu-men'),
        ...practice('w-ru-zhi'),
        noteStep('n-hsk4-office-fin'),
      ],
      [
        grammar('n-hsk4-office-fin', 'CIERRE DEL SECTOR 40 · LA OFICINA EN MARCHA', [
          'Auditoría superada, morador. Ya tienes el mapa de la oficina: quién 应聘, quién es 员工, dónde está cada 部门, quién manda (老板) y quién organiza (秘书).',
          'Y el papeleo completo: 合同, 入职, 辞职, 开会 y 报告. Con estas diez fichas puedes contar la vida de un puesto de trabajo de principio a fin, sin salir del refugio.',
          'Recuerda el par clave del sector: 招聘 es la empresa que llama, 应聘 es el candidato que responde. Cambiar una sílaba cambia el sujeto de la frase — y en una entrevista, el sujeto lo es todo.',
          'Consejo del Overseer: el sector 39 te dio el expediente; el 40 te da la plantilla. El siguiente tramo sacará a estos personajes a la calle. ACCESO CONCEDIDO · SECTOR 40 REGISTRADO.',
        ], [
          ['我来应聘这个工作。', 'wǒ lái yìngpìn zhège gōngzuò.', 'Vengo a solicitar este trabajo.'],
          ['我明天入职。', 'wǒ míngtiān rùzhí.', 'Mañana me incorporo al trabajo.'],
          ['经理在开会。', 'jīnglǐ zài kāihuì.', 'El gerente está en una reunión.'],
        ]),
      ],
    ),
  ],
}
