/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 56 · HSK 4 — LEY Y DERECHOS (módulo 18 · piloto)

   Decimoctavo tramo del nivel 4: normas, justicia y seguridad.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m49: VaultModule = {
  id: 'm49',
  hsk: 4,
  code: 'S-56',
  title: 'Ley y derechos',
  subtitle: 'normas, justicia y seguridad · decimoctavo tramo del nivel 4',
  entries: [
    e('w-fa-lv', '法律', 'fǎlǜ', 'ley, derecho', '⚖️'),
    e('w-quan-li', '权利', 'quánlì', 'derecho (que se tiene)', '✊'),
    e('w-yi-wu', '义务', 'yìwù', 'obligación, deber', '📜'),
    e('w-gui-ze', '规则', 'guīzé', 'regla, norma', '📏'),
    e('w-wei-fa', '违法', 'wéifǎ', 'ilegal, infringir la ley', '🚫'),
    e('w-fan-zui', '犯罪', 'fànzuì', 'crimen; cometer un delito', '🚔'),
    e('w-lv-shi', '律师', 'lǜshī', 'abogado', '👨‍⚖️'),
    e('w-fa-yuan', '法院', 'fǎyuàn', 'tribunal, juzgado', '🏛️'),
    e('w-gong-ping', '公平', 'gōngpíng', 'justo, equitativo', '🤝'),
    e('w-an-quan', '安全', 'ānquán', 'seguridad; seguro', '🛡️'),
  ],
  lessons: [
    lesson(
      'm49-l1',
      'Normas y derechos',
      'vocab',
      [
        ...drill('w-fa-lv'),
        ...drill('w-quan-li'),
        ...drill('w-yi-wu'),
        ...drill('w-gui-ze'),
        ...drill('w-gong-ping'),
        noteStep('n-hsk4-law'),
        build('我们要遵守法律。', 'wǒmen yào zūnshǒu fǎlǜ.', 'Tenemos que cumplir la ley.'),
        build('每个人都有权利。', 'měi ge rén dōu yǒu quánlì.', 'Todo el mundo tiene derechos.'),
        build('这也是义务。', 'zhè yě shì yìwù.', 'Esto también es una obligación.'),
        build('规则很简单。', 'guīzé hěn jiǎndān.', 'La regla es muy sencilla.'),
      ],
      [
        grammar('n-hsk4-law', '法律, 权利, 义务, 规则 y 公平: el código', [
          '法律 (fǎlǜ) es la ley: 我们要遵守法律 = "tenemos que cumplir la ley". 法 "ley" + 律 "norma". Se 遵守 (cumple) o se 违反 (infringe). En singular cubre el ordenamiento entero; una ley concreta es 一部法律.',
          '权利 (quánlì) es el derecho que se tiene: 每个人都有权利 = "todo el mundo tiene derechos". 权 "poder" + 利 "beneficio". Ojo con el homófono 权力 (quánlì, "poder político"): se pronuncian igual y se escriben distinto. El contexto decide si es derecho o poder.',
          '义务 (yìwù) es la obligación o el deber: 这也是义务 = "esto también es una obligación". 义 "justicia" + 务 "tarea". Va siempre en pareja con 权利: donde hay un derecho, hay un deber. 义务教育 es la enseñanza obligatoria.',
          '规则 (guīzé) es la regla concreta: 规则很简单 = "la regla es muy sencilla". 规 "compás/norma" + 则 "criterio". Las 规则 de un juego, de una escuela o de un refugio. 法律 es la norma suprema; 规则, la del día a día.',
          '公平 (gōngpíng) es justo o equitativo: 这样不公平 = "esto no es justo". 公 "público" + 平 "plano/igual". Se aplica a repartos, decisiones y castigos. La 公平 no exige que todos reciban lo mismo, sino lo que les corresponde.',
          'Tip del Overseer: el código del refugio tiene cuatro columnas — 法律 (lo que manda), 权利 (lo que protege), 义务 (lo que exige) y 公平 (lo que mide). Sin la cuarta, las otras tres son decoración, morador.',
        ], [
          ['我们要遵守法律。', 'wǒmen yào zūnshǒu fǎlǜ.', 'Tenemos que cumplir la ley.'],
          ['每个人都有权利。', 'měi ge rén dōu yǒu quánlì.', 'Todo el mundo tiene derechos.'],
          ['规则很简单。', 'guīzé hěn jiǎndān.', 'La regla es muy sencilla.'],
        ]),
      ],
    ),
    lesson(
      'm49-l2',
      'Justicia y seguridad',
      'vocab',
      [
        ...drill('w-wei-fa'),
        ...drill('w-fan-zui'),
        ...drill('w-lv-shi'),
        ...drill('w-fa-yuan'),
        ...drill('w-an-quan'),
        noteStep('n-hsk4-justice'),
        build('违法的事不能做。', 'wéifǎ de shì bù néng zuò.', 'No se pueden hacer cosas ilegales.'),
        build('他是律师。', 'tā shì lǜshī.', 'Él es abogado.'),
        build('法院在市中心。', 'fǎyuàn zài shì zhōngxīn.', 'El tribunal está en el centro.'),
        build('这里很安全。', 'zhèlǐ hěn ānquán.', 'Aquí hay mucha seguridad.'),
      ],
      [
        grammar('n-hsk4-justice', '违法, 犯罪, 律师, 法院 y 安全: el expediente judicial', [
          '违法 (wéifǎ) es ilegal o infringir la ley: 违法的事不能做 = "no se pueden hacer cosas ilegales". 违 "contravenir" + 法 "ley". Es un adjetivo y un verbo; la multa llega después. No todo lo 违法 es 犯罪: aparcar mal es 违法, pero no es un delito grave.',
          '犯罪 (fànzuì) es el crimen y cometer un delito: 犯罪率下降了 = "la tasa de criminalidad ha bajado". 犯 "cometer" + 罪 "delito". Es más grave que 违法. El 罪犯 es el criminal; la 警察 (S-14) lo detiene.',
          '律师 (lǜshī) es el abogado: 他是律师 = "él es abogado". 律 "ley" + 师 "maestro/profesional" (como 厨师, S-46). Defiende, asesora y redacta 合同 (S-40). El 法官 es el juez; el 律师, su contraparte.',
          '法院 (fǎyuàn) es el tribunal: 法院在市中心 = "el tribunal está en el centro". 法 "ley" + 院 "institución". Allí se resuelve lo que no se arregló hablando. Se 起诉 ("denunciar") y se 判决 ("sentenciar").',
          '安全 (ānquán) es la seguridad y también "seguro": 这里很安全 = "aquí hay seguridad". 安 "tranquilo" + 全 "completo". Es un estado, no un objeto: 安全第一 = "la seguridad es lo primero". Su opuesto es 危险 ("peligroso").',
          'Tip del Overseer: el expediente judicial se lee de fuera adentro — 违法 o 犯罪, luego 警察, 律师, 法院 y la sentencia. La 安全 es el resultado que todos quieren y nadie agradece. Juicio justo, morador.',
        ], [
          ['违法的事不能做。', 'wéifǎ de shì bù néng zuò.', 'No se pueden hacer cosas ilegales.'],
          ['他是律师。', 'tā shì lǜshī.', 'Él es abogado.'],
          ['这里很安全。', 'zhèlǐ hěn ānquán.', 'Aquí hay mucha seguridad.'],
        ]),
      ],
    ),
    lesson(
      'm49-l3',
      'Auditoría del Sector 56',
      'review',
      [
        match('w-fa-lv', 'w-quan-li', 'w-yi-wu', 'w-gui-ze'),
        match('w-wei-fa', 'w-fan-zui', 'w-lv-shi', 'w-fa-yuan'),
        { type: 'listen', entry: 'w-gong-ping' },
        { type: 'listen', entry: 'w-an-quan' },
        dictate('w-fa-lv'),
        dictate('w-quan-li'),
        typeP('w-yi-wu'),
        typeP('w-lv-shi'),
        build('每个人都有权利。', 'měi ge rén dōu yǒu quánlì.', 'Todo el mundo tiene derechos.'),
        build('违法的事不能做。', 'wéifǎ de shì bù néng zuò.', 'No se pueden hacer cosas ilegales.'),
        ...practice('w-fan-zui'),
        ...practice('w-an-quan'),
        noteStep('n-hsk4-law-fin'),
      ],
      [
        grammar('n-hsk4-law-fin', 'CIERRE DEL SECTOR 56 · SENTENCIA FIRME', [
          'Auditoría superada, morador. El código queda completo: 法律, 权利, 义务, 规则 y 公平; y el expediente judicial: 违法, 犯罪, 律师, 法院 y 安全.',
          'Ya puedes hablar de normas sin balbucear: qué 法律 se cumple, qué 权利 se defiende, qué 义务 se exige y cuándo algo es 违法 o 犯罪. Y sabes a quién llamar: 律师.',
          'El par que hay que dominar: 违法 no siempre es 犯罪. Y el homófono traicionero: 权利 (derecho) frente a 权力 (poder). Se oyen igual; se escriben distinto.',
          'Consejo del Overseer: la ley es el manual de instrucciones de la convivencia. El próximo tramo sube al terreno de la política y la sociedad. ACCESO CONCEDIDO · SECTOR 56 REGISTRADO.',
        ], [
          ['我们要遵守法律。', 'wǒmen yào zūnshǒu fǎlǜ.', 'Tenemos que cumplir la ley.'],
          ['法院在市中心。', 'fǎyuàn zài shì zhōngxīn.', 'El tribunal está en el centro.'],
          ['这里很安全。', 'zhèlǐ hěn ānquán.', 'Aquí hay mucha seguridad.'],
        ]),
      ],
    ),
  ],
}
