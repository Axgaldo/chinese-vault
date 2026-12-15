/* ─────────────────────────────────────────────────────────────────────────────
   SECTOR 46 · HSK 4 — COCINA Y RESTAURANTE (módulo 8 · piloto)

   Octavo tramo del nivel 4: sabores, ingredientes y comer fuera de casa.
   Alineación PROVISIONAL hacia el syllabus CTI HSK 3.0 vigente
   (ver docs/hsk-alignment.md). No es una certificación ni un nivel completo.
   ───────────────────────────────────────────────────────────────────────────── */

import type { VaultModule } from '../../types/content'
import { build, dictate, drill, e, grammar, lesson, match, noteStep, practice, typeP } from '../builders'

export const m39: VaultModule = {
  id: 'm39',
  hsk: 4,
  code: 'S-46',
  title: 'Cocina y restaurante',
  subtitle: 'sabores, ingredientes y comer fuera · octavo tramo del nivel 4',
  entries: [
    e('w-xiang1', '香', 'xiāng', 'aromático, fragante', '👃'),
    e('w-la4', '辣', 'là', 'picante', '🌶️'),
    e('w-xian2', '咸', 'xián', 'salado', '🧂'),
    e('w-you2', '油', 'yóu', 'aceite; grasiento', '🫗'),
    e('w-yan2', '盐', 'yán', 'sal', '🧂'),
    e('w-cu4', '醋', 'cù', 'vinagre', '🍶'),
    e('w-dian-cai', '点菜', 'diǎncài', 'pedir la comida, elegir platos', '📋', '点 = señalar · 菜 = plato'),
    e('w-da-bao', '打包', 'dǎbāo', 'empaquetar, pedir para llevar', '🥡'),
    e('w-wai-mai', '外卖', 'wàimài', 'comida a domicilio', '🛵'),
    e('w-chu-shi', '厨师', 'chúshī', 'cocinero, chef', '👨‍🍳'),
  ],
  lessons: [
    lesson(
      'm39-l1',
      'Sabores',
      'vocab',
      [
        ...drill('w-xiang1'),
        ...drill('w-la4'),
        ...drill('w-xian2'),
        ...drill('w-you2'),
        ...drill('w-yan2'),
        noteStep('n-hsk4-flavor'),
        build('这个菜很香。', 'zhège cài hěn xiāng.', 'Este plato huele muy bien.'),
        build('我不太能吃辣。', 'wǒ bú tài néng chī là.', 'No tolero bien el picante.'),
        build('汤有点咸。', 'tāng yǒudiǎn xián.', 'La sopa está un poco salada.'),
        build('菜里油太多。', 'cài li yóu tài duō.', 'La comida tiene demasiado aceite.'),
      ],
      [
        grammar('n-hsk4-flavor', '香, 辣, 咸, 油 y 盐: el laboratorio del sabor', [
          '香 (xiāng) es aromático, fragante, "que huele bien": 这个菜很香 = "este plato huele muy bien". No es exactamente "sabroso" (好吃, S-13): 香 habla del olfato; 好吃, del paladar. Un plato puede oler de escándalo y luego decepcionar.',
          '辣 (là) es picante: 我不太能吃辣 = "no tolero bien el picante" (能吃 = "poder comer/tolerar"). El grado se sube con 很辣, 太辣 o 辣死了 ("picantísimo"). En Sichuan, el 辣 es una declaración de identidad.',
          '咸 (xián) es salado: 汤有点咸 = "la sopa está un poco salada". Con 有点 (S-17) se suaviza la queja; sin él, 汤很咸 suena a reproche directo al 厨师. El exceso se corrige con agua, no con más 盐.',
          '油 (yóu) es el aceite y también "grasiento": 菜里油太多 = "la comida tiene demasiado aceite". Como adjetivo coloquial, 很油 = "muy grasiento". En la cocina china, el 油 es vehículo de sabor y también exceso.',
          '盐 (yán) es la sal: 请给我盐 = "pásame la sal, por favor". La pareja 油 / 盐 es el mínimo de cualquier cocina. Y el consejo universal: 少放盐 = "poner menos sal" (放 = "poner/añadir").',
          'Tip del Overseer: el sabor se diagnostica con cuatro preguntas — ¿huele? (香), ¿pica? (辣), ¿está salado? (咸) y ¿flota en aceite? (油). El 盐 es el último recurso, nunca el primero. Buen provecho, morador.',
        ], [
          ['这个菜很香。', 'zhège cài hěn xiāng.', 'Este plato huele muy bien.'],
          ['我不太能吃辣。', 'wǒ bú tài néng chī là.', 'No tolero bien el picante.'],
          ['汤有点咸。', 'tāng yǒudiǎn xián.', 'La sopa está un poco salada.'],
        ]),
      ],
    ),
    lesson(
      'm39-l2',
      'Pedir y llevar',
      'vocab',
      [
        ...drill('w-cu4'),
        ...drill('w-dian-cai'),
        ...drill('w-da-bao'),
        ...drill('w-wai-mai'),
        ...drill('w-chu-shi'),
        noteStep('n-hsk4-restaurant'),
        build('加一点醋。', 'jiā yìdiǎn cù.', 'Añade un poco de vinagre.'),
        build('我们点菜吧。', 'wǒmen diǎncài ba.', 'Vamos a pedir.'),
        build('请帮我打包。', 'qǐng bāng wǒ dǎbāo.', 'Empléamelo para llevar, por favor.'),
        build('今天叫外卖。', 'jīntiān jiào wàimài.', 'Hoy pedimos comida a domicilio.'),
      ],
      [
        grammar('n-hsk4-restaurant', '醋, 点菜, 打包, 外卖 y 厨师: la mesa y la cocina', [
          '醋 (cù) es el vinagre: 加一点醋 = "añade un poco de vinagre". En la mesa china convive con la salsa de soja (酱油) y el aceite de chili. Un chorrito de 醋 corrige el exceso de 油 y despierta el sabor.',
          '点菜 (diǎncài) es pedir la comida, verbo-objeto: 点 "señalar/elegir" + 菜 "plato". 我们点菜吧 = "vamos a pedir". El 菜单 (S-37) es la lista; 点菜 es la acción. Y 点 also aparece en 点歌 ("pedir una canción"), el mismo gesto de elegir.',
          '打包 (dǎbāo) es empaquetar la comida para llevar: 请帮我打包 = "empléamelo para llevar, por favor". El verbo es 打 + 包 ("paquete"), y el resultado es una caja de 打包. En un restaurante, pedirlo no es de mala educación: es lo normal.',
          '外卖 (wàimài) es la comida a domicilio: 外 "fuera" + 卖 "vender". 今天叫外卖 = "hoy pido comida a domicilio" (叫 = "llamar/pedir"). Es el equivalente del reparto urbano; el repartidor es el 外卖员, ficha que llegará después.',
          '厨师 (chúshī) es el cocinero: 他是这里的厨师 = "es el cocinero de aquí". 厨房 (S-31) es la habitación; 厨师 es la persona. En un restaurante, el 厨师 manda en la cocina y el 服务员 (camarero) manda en la sala.',
          'Tip del Overseer: el protocolo del restaurante es una secuencia — mirar el 菜单, 点菜, corregir con 醋 o 盐, y si sobra, 打包. El 外卖 es la versión sin mesa. El 厨师, en ambos casos, es quien decide. Que aproveche, morador.',
        ], [
          ['我们点菜吧。', 'wǒmen diǎncài ba.', 'Vamos a pedir.'],
          ['请帮我打包。', 'qǐng bāng wǒ dǎbāo.', 'Empléamelo para llevar, por favor.'],
          ['今天叫外卖。', 'jīntiān jiào wàimài.', 'Hoy pedimos comida a domicilio.'],
        ]),
      ],
    ),
    lesson(
      'm39-l3',
      'Auditoría del Sector 46',
      'review',
      [
        match('w-xiang1', 'w-la4', 'w-xian2', 'w-you2'),
        match('w-cu4', 'w-dian-cai', 'w-da-bao', 'w-wai-mai'),
        { type: 'listen', entry: 'w-yan2' },
        { type: 'listen', entry: 'w-chu-shi' },
        dictate('w-la4'),
        dictate('w-dian-cai'),
        typeP('w-xian2'),
        typeP('w-da-bao'),
        build('这个菜很香。', 'zhège cài hěn xiāng.', 'Este plato huele muy bien.'),
        build('请帮我打包。', 'qǐng bāng wǒ dǎbāo.', 'Empléamelo para llevar, por favor.'),
        ...practice('w-you2'),
        ...practice('w-wai-mai'),
        noteStep('n-hsk4-food-fin'),
      ],
      [
        grammar('n-hsk4-food-fin', 'CIERRE DEL SECTOR 46 · MESA SERVIDA', [
          'Auditoría superada, morador. El paladar queda calibrado: 香, 辣, 咸, 油 y 盐; y la mesa resuelta: 醋, 点菜, 打包, 外卖 y 厨师.',
          'Ya puedes pedir, quejarte con educación (汤有点咸) y resolver la comida de un día entero: 点菜 en el restaurante, 打包 si sobra y 外卖 si no hay ganas de cocinar.',
          'Tres precisiones de nivel: 香 es olor y 好吃 es sabor; 有点 suaviza la queja; y 打包/点菜/外卖 son la misma familia de verbos de conveniencia.',
          'Consejo del Overseer: una cocina bien organizada es un refugio dentro del refugio. El próximo tramo sube al terreno de los sentimientos y las relaciones. ACCESO CONCEDIDO · SECTOR 46 REGISTRADO.',
        ], [
          ['我不太能吃辣。', 'wǒ bú tài néng chī là.', 'No tolero bien el picante.'],
          ['我们点菜吧。', 'wǒmen diǎncài ba.', 'Vamos a pedir.'],
          ['今天叫外卖。', 'jīntiān jiào wàimài.', 'Hoy pedimos comida a domicilio.'],
        ]),
      ],
    ),
  ],
}
