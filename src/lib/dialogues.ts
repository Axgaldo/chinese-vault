/* ─────────────────────────────────────────────────────────────────────────────
   DIÁLOGOS DE LA RADIO 🎭 — conversaciones reales por niveles/temas.

   Cada diálogo está anclado a un SECTOR (módulo): solo suena en la Radio
   cuando ese sector está completo. DISCIPLINA: cada línea solo usa
   vocabulario de su sector o de sectores anteriores (cero sorpresas).
   Temas: saludos · identidad · números · familia · lugares · comida ·
   tiempo · rutina · gustos · direcciones · compras · comparar ·
   tecnología · opiniones · el idioma.
   ───────────────────────────────────────────────────────────────────────────── */

import type { Dialogue } from '../types/content'
import { modules } from '../content'
import { BATCH1_DIALOGUES } from './dialogues-batch1'
import { BATCH2_DIALOGUES } from './dialogues-batch2'
import { BATCH3_DIALOGUES } from './dialogues-batch3'
import { BATCH4_DIALOGUES } from './dialogues-batch4'
import { BATCH5_DIALOGUES } from './dialogues-batch5'
import { BATCH6_DIALOGUES } from './dialogues-batch6'

export const DIALOGUES: Dialogue[] = [
  /* ── S-01 Saludos ──────────────────────────────────────────────────── */
  {
    id: 'dlg-saludos-1',
    sector: 'm1',
    topic: 'Saludos',
    title: 'Dos moradores se cruzan',
    lines: [
      { who: 'A', hanzi: '你好！', pinyin: 'nǐ hǎo!', es: '¡Hola!' },
      { who: 'B', hanzi: '你好！你好吗？', pinyin: 'nǐ hǎo! nǐ hǎo ma?', es: '¡Hola! ¿Cómo estás?' },
      { who: 'A', hanzi: '我很好，谢谢。你呢？', pinyin: 'wǒ hěn hǎo, xièxie. nǐ ne?', es: 'Estoy muy bien, gracias. ¿Y tú?' },
      { who: 'B', hanzi: '我也很好。再见！', pinyin: 'wǒ yě hěn hǎo. zàijiàn!', es: 'Yo también estoy bien. ¡Adiós!' },
    ],
  },
  {
    id: 'dlg-saludos-2',
    sector: 'm1',
    topic: 'Saludos',
    title: 'Cortesía del refugio',
    lines: [
      { who: 'A', hanzi: '请坐。请喝茶。', pinyin: 'qǐng zuò. qǐng hē chá.', es: 'Siéntate, por favor. Toma té, por favor.' },
      { who: 'B', hanzi: '谢谢！', pinyin: 'xièxie!', es: '¡Gracias!' },
      { who: 'A', hanzi: '不客气。', pinyin: 'bú kèqi.', es: 'De nada.' },
      { who: 'B', hanzi: '再见！谢谢你！', pinyin: 'zàijiàn! xièxie nǐ!', es: '¡Adiós! ¡Gracias!' },
      { who: 'A', hanzi: '再见！', pinyin: 'zàijiàn!', es: '¡Adiós!' },
    ],
  },

  /* ── S-02 Identidad ────────────────────────────────────────────────── */
  {
    id: 'dlg-identidad-1',
    sector: 'm2',
    topic: 'Identidad',
    title: '¿Cómo te llamas?',
    lines: [
      { who: 'A', hanzi: '你好！你叫什么名字？', pinyin: 'nǐ hǎo! nǐ jiào shénme míngzi?', es: '¡Hola! ¿Cómo te llamas?' },
      { who: 'B', hanzi: '我叫玛丽亚。你呢？', pinyin: 'wǒ jiào Mǎlìyà. nǐ ne?', es: 'Me llamo María. ¿Y tú?' },
      { who: 'A', hanzi: '我叫安东。你是学生吗？', pinyin: 'wǒ jiào Āndōng. nǐ shì xuésheng ma?', es: 'Me llamo Antonio. ¿Eres estudiante?' },
      { who: 'B', hanzi: '不是，我是老师。', pinyin: 'bú shì, wǒ shì lǎoshī.', es: 'No, soy profesor.' },
    ],
  },
  {
    id: 'dlg-identidad-2',
    sector: 'm2',
    topic: 'Identidad',
    title: '¿De dónde eres?',
    lines: [
      { who: 'A', hanzi: '您好！', pinyin: 'nín hǎo!', es: '¡Hola (con respeto)!' },
      { who: 'B', hanzi: '你好！你是西班牙人吗？', pinyin: 'nǐ hǎo! nǐ shì Xībānyá rén ma?', es: '¡Hola! ¿Eres español?' },
      { who: 'A', hanzi: '是，我是西班牙人。', pinyin: 'shì, wǒ shì Xībānyá rén.', es: 'Sí, soy español.' },
      { who: 'B', hanzi: '我是中国人。', pinyin: 'wǒ shì Zhōngguó rén.', es: 'Yo soy chino.' },
      { who: 'A', hanzi: '我是学生。你是老师吗？', pinyin: 'wǒ shì xuésheng. nǐ shì lǎoshī ma?', es: 'Soy estudiante. ¿Eres profesor?' },
      { who: 'B', hanzi: '不是，我是学生。', pinyin: 'bú shì, wǒ shì xuésheng.', es: 'No, soy estudiante.' },
    ],
  },

  /* ── S-03 Números ──────────────────────────────────────────────────── */
  {
    id: 'dlg-numeros-1',
    sector: 'm3',
    topic: 'Números',
    title: 'Teléfono y edad',
    lines: [
      { who: 'A', hanzi: '你的电话号码是多少？', pinyin: 'nǐ de diànhuà hàomǎ shì duōshao?', es: '¿Cuál es tu número de teléfono?' },
      { who: 'B', hanzi: '一三七九，八二五零。', pinyin: 'yī sān qī jiǔ, bā èr wǔ líng.', es: 'Uno-tres-siete-nueve, ocho-dos-cinco-cero.' },
      { who: 'A', hanzi: '谢谢。你多大？', pinyin: 'xièxie. nǐ duō dà?', es: 'Gracias. ¿Cuántos años tienes?' },
      { who: 'B', hanzi: '我二十一岁。你呢？', pinyin: 'wǒ èrshíyī suì. nǐ ne?', es: 'Tengo veintiún años. ¿Y tú?' },
      { who: 'A', hanzi: '我三十岁。', pinyin: 'wǒ sānshí suì.', es: 'Tengo treinta años.' },
    ],
  },

  /* ── S-04 Familia ──────────────────────────────────────────────────── */
  {
    id: 'dlg-familia-1',
    sector: 'm4',
    topic: 'Familia',
    title: 'La foto de familia',
    lines: [
      { who: 'A', hanzi: '这是我的妈妈。', pinyin: 'zhè shì wǒ de māma.', es: 'Esta es mi mamá.' },
      { who: 'B', hanzi: '她很好！你爸爸呢？', pinyin: 'tā hěn hǎo! nǐ bàba ne?', es: '¡Está muy bien! ¿Y tu papá?' },
      { who: 'A', hanzi: '他也很好，谢谢。', pinyin: 'tā yě hěn hǎo, xièxie.', es: 'Él también está muy bien, gracias.' },
      { who: 'B', hanzi: '你家有几个孩子？', pinyin: 'nǐ jiā yǒu jǐ ge háizi?', es: '¿Cuántos hijos hay en tu familia?' },
      { who: 'A', hanzi: '我家有两个孩子。', pinyin: 'wǒ jiā yǒu liǎng ge háizi.', es: 'En mi familia hay dos hijos.' },
    ],
  },
  {
    id: 'dlg-familia-2',
    sector: 'm4',
    topic: 'Familia',
    title: '¿Tienes hijos?',
    lines: [
      { who: 'A', hanzi: '你有孩子吗？', pinyin: 'nǐ yǒu háizi ma?', es: '¿Tienes hijos?' },
      { who: 'B', hanzi: '有，一个女儿。', pinyin: "yǒu, yí ge nǚ'ér.", es: 'Sí, una hija.' },
      { who: 'A', hanzi: '她几岁？', pinyin: 'tā jǐ suì?', es: '¿Cuántos años tiene?' },
      { who: 'B', hanzi: '她六岁。', pinyin: 'tā liù suì.', es: 'Tiene seis años.' },
      { who: 'A', hanzi: '我的儿子七岁。', pinyin: 'wǒ de érzi qī suì.', es: 'Mi hijo tiene siete años.' },
    ],
  },

  /* ── S-05 Lugares ──────────────────────────────────────────────────── */
  {
    id: 'dlg-lugares-1',
    sector: 'm5',
    topic: 'Lugares',
    title: '¿Dónde está la escuela?',
    lines: [
      { who: 'A', hanzi: '请问，学校在哪儿？', pinyin: 'qǐngwèn, xuéxiào zài nǎr?', es: 'Disculpe, ¿dónde está la escuela?' },
      { who: 'B', hanzi: '在那儿。', pinyin: 'zài nàr.', es: 'Está allí.' },
      { who: 'A', hanzi: '医院呢？', pinyin: 'yīyuàn ne?', es: '¿Y el hospital?' },
      { who: 'B', hanzi: '不在这儿。在那儿。', pinyin: 'bú zài zhèr. zài nàr.', es: 'No está aquí. Está allí.' },
      { who: 'A', hanzi: '谢谢！', pinyin: 'xièxie!', es: '¡Gracias!' },
      { who: 'B', hanzi: '不客气。', pinyin: 'bú kèqi.', es: 'De nada.' },
    ],
  },

  /* ── S-06 Comida ───────────────────────────────────────────────────── */
  {
    id: 'dlg-comida-1',
    sector: 'm6',
    topic: 'Comida',
    title: 'En el comedor',
    lines: [
      { who: 'A', hanzi: '你想吃什么？', pinyin: 'nǐ xiǎng chī shénme?', es: '¿Qué quieres comer?' },
      { who: 'B', hanzi: '我想吃米饭。你呢？', pinyin: 'wǒ xiǎng chī mǐfàn. nǐ ne?', es: 'Quiero comer arroz. ¿Y tú?' },
      { who: 'A', hanzi: '我想喝茶，还想吃水果。', pinyin: 'wǒ xiǎng hē chá, hái xiǎng chī shuǐguǒ.', es: 'Quiero tomar té y también comer fruta.' },
      { who: 'B', hanzi: '好，请给我一杯茶。', pinyin: 'hǎo, qǐng gěi wǒ yì bēi chá.', es: 'Bien, sírveme una taza de té, por favor.' },
    ],
  },

  /* ── S-07 Tiempo ───────────────────────────────────────────────────── */
  {
    id: 'dlg-tiempo-1',
    sector: 'm7',
    topic: 'Tiempo',
    title: '¿Qué día es hoy?',
    lines: [
      { who: 'A', hanzi: '今天星期几？', pinyin: 'jīntiān xīngqī jǐ?', es: '¿Qué día de la semana es hoy?' },
      { who: 'B', hanzi: '今天星期五。', pinyin: 'jīntiān xīngqīwǔ.', es: 'Hoy es viernes.' },
      { who: 'A', hanzi: '明天星期六。', pinyin: 'míngtiān xīngqīliù.', es: 'Mañana es sábado.' },
      { who: 'B', hanzi: '对！现在几点？', pinyin: 'duì! xiànzài jǐ diǎn?', es: '¡Exacto! ¿Qué hora es ahora?' },
      { who: 'A', hanzi: '两点半。', pinyin: 'liǎng diǎn bàn.', es: 'Las dos y media.' },
    ],
  },

  /* ── S-08 Rutina ───────────────────────────────────────────────────── */
  {
    id: 'dlg-rutina-1',
    sector: 'm8',
    topic: 'Rutina',
    title: 'Un día de trabajo',
    lines: [
      { who: 'A', hanzi: '你工作吗？', pinyin: 'nǐ gōngzuò ma?', es: '¿Trabajas?' },
      { who: 'B', hanzi: '工作。我上午工作。', pinyin: 'gōngzuò. wǒ shàngwǔ gōngzuò.', es: 'Trabajo. Trabajo por la mañana.' },
      { who: 'A', hanzi: '你会说中文吗？', pinyin: 'nǐ huì shuō zhōngwén ma?', es: '¿Sabes hablar chino?' },
      { who: 'B', hanzi: '会说。我在学习。', pinyin: 'huì shuō. wǒ zài xuéxí.', es: 'Sé hablarlo. Estoy estudiando.' },
      { who: 'A', hanzi: '下午呢？', pinyin: 'xiàwǔ ne?', es: '¿Y por la tarde?' },
      { who: 'B', hanzi: '下午我看电视。', pinyin: 'xiàwǔ wǒ kàn diànshì.', es: 'Por la tarde veo la tele.' },
    ],
  },

  /* ── S-09 Gustos ───────────────────────────────────────────────────── */
  {
    id: 'dlg-gustos-1',
    sector: 'm9',
    topic: 'Gustos',
    title: 'Gatos y perros',
    lines: [
      { who: 'A', hanzi: '我的猫很大。', pinyin: 'wǒ de māo hěn dà.', es: 'Mi gato es muy grande.' },
      { who: 'B', hanzi: '我的猫很小。', pinyin: 'wǒ de māo hěn xiǎo.', es: 'Mi gato es muy pequeño.' },
      { who: 'A', hanzi: '你的狗呢？', pinyin: 'nǐ de gǒu ne?', es: '¿Y tu perro?' },
      { who: 'B', hanzi: '我的狗很漂亮！', pinyin: 'wǒ de gǒu hěn piàoliang!', es: '¡Mi perro es muy guapo!' },
    ],
  },
  {
    id: 'dlg-gustos-2',
    sector: 'm9',
    topic: 'Gustos',
    title: '¿Qué te gusta comer?',
    lines: [
      { who: 'A', hanzi: '你喜欢吃什么？', pinyin: 'nǐ xǐhuan chī shénme?', es: '¿Qué te gusta comer?' },
      { who: 'B', hanzi: '我喜欢吃水果。你呢？', pinyin: 'wǒ xǐhuan chī shuǐguǒ. nǐ ne?', es: 'Me gusta comer fruta. ¿Y a ti?' },
      { who: 'A', hanzi: '我也很喜欢吃水果。', pinyin: 'wǒ yě hěn xǐhuan chī shuǐguǒ.', es: 'A mí también me gusta mucho comer fruta.' },
      { who: 'B', hanzi: '好，那我们一起去吃水果吧！', pinyin: 'hǎo, nà wǒmen yìqǐ qù chī shuǐguǒ ba!', es: '¡Vale, entonces vamos a comer fruta juntos!' },
    ],
  },

  /* ── S-12/18 Direcciones ───────────────────────────────────────────── */
  {
    id: 'dlg-direcciones-1',
    sector: 'm18',
    topic: 'Direcciones',
    title: 'Camino a la biblioteca',
    lines: [
      { who: 'A', hanzi: '请问，图书馆在哪儿？', pinyin: 'qǐngwèn, túshūguǎn zài nǎr?', es: 'Disculpe, ¿dónde está la biblioteca?' },
      { who: 'B', hanzi: '一直走，然后右拐。', pinyin: 'yìzhí zǒu, ránhòu yòu guǎi.', es: 'Sigue todo recto y luego gira a la derecha.' },
      { who: 'A', hanzi: '一直走，然后右拐？', pinyin: 'yìzhí zǒu, ránhòu yòu guǎi?', es: '¿Todo recto y luego giro a la derecha?' },
      { who: 'B', hanzi: '对！图书馆在学校前面。', pinyin: 'duì! túshūguǎn zài xuéxiào qiánmiàn.', es: '¡Exacto! La biblioteca está delante de la escuela.' },
      { who: 'A', hanzi: '谢谢你！', pinyin: 'xièxie nǐ!', es: '¡Muchas gracias!' },
      { who: 'B', hanzi: '不客气。再见！', pinyin: 'bú kèqi. zàijiàn!', es: 'De nada. ¡Adiós!' },
    ],
  },

  /* ── S-13 Restaurante ──────────────────────────────────────────────── */
  {
    id: 'dlg-restaurante-1',
    sector: 'm13',
    topic: 'Restaurante',
    title: 'Sin cordero, hay vaca',
    lines: [
      { who: 'A', hanzi: '你想吃什么？', pinyin: 'nǐ xiǎng chī shénme?', es: '¿Qué quieres comer?' },
      { who: 'B', hanzi: '我想吃羊肉。', pinyin: 'wǒ xiǎng chī yángròu.', es: 'Quiero comer cordero.' },
      { who: 'A', hanzi: '没有羊肉。牛肉呢？', pinyin: 'méiyǒu yángròu. niúròu ne?', es: 'No hay cordero. ¿Y carne de vaca?' },
      { who: 'B', hanzi: '好，牛肉和米饭。', pinyin: 'hǎo, niúròu hé mǐfàn.', es: 'Bien, carne de vaca y arroz.' },
      { who: 'A', hanzi: '这是蛋糕。你吃吗？', pinyin: 'zhè shì dàngāo. nǐ chī ma?', es: 'Esto es tarta. ¿Comes?' },
      { who: 'B', hanzi: '吃！谢谢！', pinyin: 'chī! xièxie!', es: '¡Como! ¡Gracias!' },
    ],
  },

  /* ── S-15 Comparar ─────────────────────────────────────────────────── */
  {
    id: 'dlg-comparar-1',
    sector: 'm15',
    topic: 'Comparar',
    title: 'Coche o bicicleta',
    lines: [
      { who: 'A', hanzi: '汽车和自行车，你喜欢哪个？', pinyin: 'qìchē hé zìxíngchē, nǐ xǐhuan nǎ ge?', es: 'El coche y la bici, ¿cuál te gusta?' },
      { who: 'B', hanzi: '我喜欢自行车。', pinyin: 'wǒ xǐhuan zìxíngchē.', es: 'Me gusta la bici.' },
      { who: 'A', hanzi: '汽车比自行车快。', pinyin: 'qìchē bǐ zìxíngchē kuài.', es: 'El coche es más rápido que la bici.' },
      { who: 'B', hanzi: '对，但是自行车很便宜。', pinyin: 'duì, dànshì zìxíngchē hěn piányi.', es: 'Exacto, pero la bici es muy barata.' },
      { who: 'A', hanzi: '我的自行车是新的。', pinyin: 'wǒ de zìxíngchē shì xīn de.', es: 'Mi bici es nueva.' },
    ],
  },

  /* ── S-16 Compras ──────────────────────────────────────────────────── */
  {
    id: 'dlg-compras-1',
    sector: 'm16',
    topic: 'Compras',
    title: 'En el mercado del refugio',
    lines: [
      { who: 'A', hanzi: '请问，这个多少钱？', pinyin: 'qǐngwèn, zhè ge duōshao qián?', es: 'Disculpe, ¿cuánto cuesta esto?' },
      { who: 'B', hanzi: '两块钱。', pinyin: 'liǎng kuài qián.', es: 'Dos kuai.' },
      { who: 'A', hanzi: '请给我两个。', pinyin: 'qǐng gěi wǒ liǎng ge.', es: 'Dame dos, por favor.' },
      { who: 'B', hanzi: '好，四块钱。', pinyin: 'hǎo, sì kuài qián.', es: 'Bien, cuatro kuai.' },
      { who: 'A', hanzi: '给你五块。', pinyin: 'gěi nǐ wǔ kuài.', es: 'Te doy cinco.' },
      { who: 'B', hanzi: '谢谢！再见！', pinyin: 'xièxie! zàijiàn!', es: '¡Gracias! ¡Adiós!' },
    ],
  },

  /* ── S-17 Tecnología ───────────────────────────────────────────────── */
  {
    id: 'dlg-tec-1',
    sector: 'm17',
    topic: 'Tecnología',
    title: 'Mensajes y fotos',
    lines: [
      { who: 'A', hanzi: '你在做什么？', pinyin: 'nǐ zài zuò shénme?', es: '¿Qué estás haciendo?' },
      { who: 'B', hanzi: '我在用电脑看新闻。', pinyin: 'wǒ zài yòng diànnǎo kàn xīnwén.', es: 'Estoy usando el ordenador para ver noticias.' },
      { who: 'A', hanzi: '发短信给我。', pinyin: 'fā duǎnxìn gěi wǒ.', es: 'Mándame un mensaje.' },
      { who: 'B', hanzi: '好。你的手机呢？', pinyin: 'hǎo. nǐ de shǒujī ne?', es: 'Vale. ¿Y tu móvil?' },
      { who: 'A', hanzi: '我的手机很旧，但是很好。', pinyin: 'wǒ de shǒujī hěn jiù, dànshì hěn hǎo.', es: 'Mi móvil es muy viejo, pero está muy bien.' },
    ],
  },

  /* ── S-19 Opiniones ────────────────────────────────────────────────── */
  {
    id: 'dlg-opiniones-1',
    sector: 'm19',
    topic: 'Opiniones',
    title: 'Café o té',
    lines: [
      { who: 'A', hanzi: '咖啡还是茶？', pinyin: 'kāfēi háishì chá?', es: '¿Café o té?' },
      { who: 'B', hanzi: '今天太热了，我想喝茶。', pinyin: 'jīntiān tài rè le, wǒ xiǎng hē chá.', es: 'Hoy hace demasiado calor, quiero tomar té.' },
      { who: 'A', hanzi: '我觉得咖啡有点儿贵。', pinyin: 'wǒ juéde kāfēi yǒudiǎnr guì.', es: 'Me parece que el café es un poco caro.' },
      { who: 'B', hanzi: '对！茶比咖啡好。', pinyin: 'duì! chá bǐ kāfēi hǎo.', es: '¡Exacto! El té es mejor que el café.' },
    ],
  },

  /* ── S-10 En la ciudad (refuerzo) ──────────────────────────────────── */
  {
    id: 'dlg-ciudad-1',
    sector: 'm9b',
    topic: 'Lugares',
    title: 'Cómo ir a Pekín',
    lines: [
      { who: 'A', hanzi: '你去学校吗？', pinyin: 'nǐ qù xuéxiào ma?', es: '¿Vas a la escuela?' },
      { who: 'B', hanzi: '是，我坐出租车去。', pinyin: 'shì, wǒ zuò chūzūchē qù.', es: 'Sí, voy en taxi.' },
      { who: 'A', hanzi: '我坐飞机去北京。', pinyin: 'wǒ zuò fēijī qù Běijīng.', es: 'Yo voy a Pekín en avión.' },
      { who: 'B', hanzi: '北京很大！再见！', pinyin: 'Běijīng hěn dà! zàijiàn!', es: '¡Pekín es enorme! ¡Adiós!' },
    ],
  },
  {
    id: 'dlg-ciudad-2',
    sector: 'm9b',
    topic: 'Compras',
    title: 'La tienda del refugio',
    lines: [
      { who: 'A', hanzi: '你买什么东西？', pinyin: 'nǐ mǎi shénme dōngxi?', es: '¿Qué cosas compras?' },
      { who: 'B', hanzi: '我买衣服。你也买东西吗？', pinyin: 'wǒ mǎi yīfu. nǐ yě mǎi dōngxi ma?', es: 'Compro ropa. ¿Tú también compras cosas?' },
      { who: 'A', hanzi: '是，我和同学去饭馆。', pinyin: 'shì, wǒ hé tóngxué qù fànguǎn.', es: 'Sí, y voy al restaurante con un compañero.' },
      { who: 'B', hanzi: '好！你们吃饭，我买衣服。', pinyin: 'hǎo! nǐmen chī fàn, wǒ mǎi yīfu.', es: '¡Bien! Vosotros coméis, yo compro ropa.' },
    ],
  },
  {
    id: 'dlg-ciudad-3',
    sector: 'm9b',
    topic: 'Lugares',
    title: 'Vivir en la gran ciudad',
    lines: [
      { who: 'A', hanzi: '你住在北京吗？', pinyin: 'nǐ zhù zài Běijīng ma?', es: '¿Vives en Pekín?' },
      { who: 'B', hanzi: '不，我住在中国。', pinyin: 'bù, wǒ zhù zài Zhōngguó.', es: 'No, vivo en China.' },
      { who: 'A', hanzi: '你给妈妈打电话吗？', pinyin: 'nǐ gěi māma dǎ diànhuà ma?', es: '¿Llamas a tu madre por teléfono?' },
      { who: 'B', hanzi: '是，我每天给妈妈打电话。', pinyin: 'shì, wǒ měitiān gěi māma dǎ diànhuà.', es: 'Sí, llamo a mi madre todos los días.' },
    ],
  },

  /* ── S-11 ¿Qué pasa? (refuerzo) ────────────────────────────────────── */
  {
    id: 'dlg-que-pasa-1',
    sector: 'm9c',
    topic: 'Saludos',
    title: 'Al teléfono del refugio',
    lines: [
      { who: 'A', hanzi: '喂，你好！', pinyin: 'wèi, nǐ hǎo!', es: '¡Oiga, hola!' },
      { who: 'B', hanzi: '喂！你是谁？', pinyin: 'wèi! nǐ shì shéi?', es: '¡Oiga! ¿Quién eres?' },
      { who: 'A', hanzi: '我是安东。你看见我的同学吗？', pinyin: 'wǒ shì Āndōng. nǐ kànjiàn wǒ de tóngxué ma?', es: 'Soy Antonio. ¿Has visto a mi compañero?' },
      { who: 'B', hanzi: '看见，他在学校。', pinyin: 'kànjiàn, tā zài xuéxiào.', es: 'Lo he visto, está en la escuela.' },
      { who: 'A', hanzi: '谢谢你！', pinyin: 'xièxie nǐ!', es: '¡Gracias!' },
      { who: 'B', hanzi: '没关系！再见！', pinyin: 'méi guānxi! zàijiàn!', es: '¡No pasa nada! ¡Adiós!' },
    ],
  },
  {
    id: 'dlg-que-pasa-2',
    sector: 'm9c',
    topic: 'Tiempo',
    title: 'Día de lluvia',
    lines: [
      { who: 'A', hanzi: '今天怎么样？', pinyin: 'jīntiān zěnmeyàng?', es: '¿Qué tal hoy?' },
      { who: 'B', hanzi: '今天下雨。', pinyin: 'jīntiān xiàyǔ.', es: 'Hoy llueve.' },
      { who: 'A', hanzi: '中午我们去饭馆，好吗？', pinyin: 'zhōngwǔ wǒmen qù fànguǎn, hǎo ma?', es: 'Al mediodía vamos al restaurante, ¿vale?' },
      { who: 'B', hanzi: '好！我们都去。', pinyin: 'hǎo! wǒmen dōu qù.', es: '¡Bien! Vamos todos.' },
    ],
  },
  {
    id: 'dlg-que-pasa-3',
    sector: 'm9c',
    topic: 'Compras',
    title: 'Estas cosas sí',
    lines: [
      { who: 'A', hanzi: '这些东西很好。', pinyin: 'zhèxiē dōngxi hěn hǎo.', es: 'Estas cosas están muy bien.' },
      { who: 'B', hanzi: '那些东西呢？', pinyin: 'nàxiē dōngxi ne?', es: '¿Y esas cosas?' },
      { who: 'A', hanzi: '那些东西不好。', pinyin: 'nàxiē dōngxi bù hǎo.', es: 'Esas cosas no están bien.' },
      { who: 'B', hanzi: '好，我买这些。', pinyin: 'hǎo, wǒ mǎi zhèxiē.', es: 'Bien, compro estas.' },
    ],
  },

  /* ── S-22 La familia ampliada (refuerzo) ───────────────────────────── */
  {
    id: 'dlg-familia2-1',
    sector: 'm19a',
    topic: 'Familia',
    title: 'Presentando a la familia',
    lines: [
      { who: 'A', hanzi: '这是我哥哥。', pinyin: 'zhè shì wǒ gēge.', es: 'Este es mi hermano mayor.' },
      { who: 'B', hanzi: '你好！你姓什么？', pinyin: 'nǐ hǎo! nǐ xìng shénme?', es: '¡Hola! ¿Cómo te apellidas?' },
      { who: 'A', hanzi: '我姓王。这是我妻子。', pinyin: 'wǒ xìng Wáng. zhè shì wǒ qīzi.', es: 'Me apellido Wang. Esta es mi esposa.' },
      { who: 'B', hanzi: '你们好！', pinyin: 'nǐmen hǎo!', es: '¡Hola a los dos!' },
      { who: 'A', hanzi: '今天是我弟弟的生日。', pinyin: 'jīntiān shì wǒ dìdi de shēngrì.', es: 'Hoy es el cumpleaños de mi hermano pequeño.' },
      { who: 'B', hanzi: '弟弟，生日快乐！', pinyin: 'dìdi, shēngrì kuàilè!', es: '¡Feliz cumpleaños, hermano pequeño!' },
    ],
  },
  {
    id: 'dlg-familia2-2',
    sector: 'm19a',
    topic: 'Familia',
    title: 'El hombre del periódico',
    lines: [
      { who: 'A', hanzi: '那个男人是谁？', pinyin: 'nà ge nánrén shì shéi?', es: '¿Quién es ese hombre?' },
      { who: 'B', hanzi: '他是我丈夫。', pinyin: 'tā shì wǒ zhàngfu.', es: 'Es mi esposo.' },
      { who: 'A', hanzi: '他在看报纸。', pinyin: 'tā zài kàn bàozhǐ.', es: 'Está leyendo el periódico.' },
      { who: 'B', hanzi: '是，他喜欢看报纸。', pinyin: 'shì, tā xǐhuan kàn bàozhǐ.', es: 'Sí, le gusta leer el periódico.' },
      { who: 'A', hanzi: '你的手表很好看！', pinyin: 'nǐ de shǒubiǎo hěn hǎokàn!', es: '¡Tu reloj es muy bonito!' },
      { who: 'B', hanzi: '谢谢！它是我妹妹的。', pinyin: 'xièxie! tā shì wǒ mèimei de.', es: '¡Gracias! Es de mi hermana pequeña.' },
    ],
  },

  /* ── S-23 El tiempo y las cifras (refuerzo) ────────────────────────── */
  {
    id: 'dlg-cifras-1',
    sector: 'm19b',
    topic: 'Compras',
    title: '¿Cuánto cuesta?',
    lines: [
      { who: 'A', hanzi: '这件衣服多少钱？', pinyin: 'zhè jiàn yīfu duōshao qián?', es: '¿Cuánto cuesta esta prenda?' },
      { who: 'B', hanzi: '两百元。', pinyin: 'liǎng bǎi yuán.', es: 'Doscientos yuanes.' },
      { who: 'A', hanzi: '太贵了！', pinyin: 'tài guì le!', es: '¡Demasiado caro!' },
      { who: 'B', hanzi: '那件一百元。', pinyin: 'nà jiàn yì bǎi yuán.', es: 'Aquella cuesta cien yuanes.' },
      { who: 'A', hanzi: '好，我买这件。苹果呢？', pinyin: 'hǎo, wǒ mǎi zhè jiàn. píngguǒ ne?', es: 'Bien, compro esta. ¿Y las manzanas?' },
      { who: 'B', hanzi: '五元一公斤。', pinyin: 'wǔ yuán yì gōngjīn.', es: 'Cinco yuanes el kilo.' },
    ],
  },
  {
    id: 'dlg-cifras-2',
    sector: 'm19b',
    topic: 'Tiempo',
    title: 'El examen de mañana',
    lines: [
      { who: 'A', hanzi: '明天我们有一次考试。', pinyin: 'míngtiān wǒmen yǒu yì cì kǎoshì.', es: 'Mañana tenemos un examen.' },
      { who: 'B', hanzi: '考试在教室吗？', pinyin: 'kǎoshì zài jiàoshì ma?', es: '¿El examen es en el aula?' },
      { who: 'A', hanzi: '是，在教室。', pinyin: 'shì, zài jiàoshì.', es: 'Sí, en el aula.' },
      { who: 'B', hanzi: '我学习了三个小时。', pinyin: 'wǒ xuéxí le sān ge xiǎoshí.', es: 'He estudiado tres horas.' },
      { who: 'A', hanzi: '你一定能考好。', pinyin: 'nǐ yídìng néng kǎo hǎo.', es: 'Seguro que te irá bien en el examen.' },
    ],
  },
  {
    id: 'dlg-cifras-3',
    sector: 'm19b',
    topic: 'Tiempo',
    title: '¿Tienes tiempo?',
    lines: [
      { who: 'A', hanzi: '你早上有时间吗？', pinyin: 'nǐ zǎoshang yǒu shíjiān ma?', es: '¿Tienes tiempo por la mañana?' },
      { who: 'B', hanzi: '没有，我早上学习。', pinyin: 'méiyǒu, wǒ zǎoshang xuéxí.', es: 'No, por la mañana estudio.' },
      { who: 'A', hanzi: '晚上呢？', pinyin: 'wǎnshang ne?', es: '¿Y por la noche?' },
      { who: 'B', hanzi: '晚上有时间。', pinyin: 'wǎnshang yǒu shíjiān.', es: 'Por la noche tengo tiempo.' },
      { who: 'A', hanzi: '去年你去北京了吗？', pinyin: 'qùnián nǐ qù Běijīng le ma?', es: '¿Fuiste a Pekín el año pasado?' },
      { who: 'B', hanzi: '去年没有去。', pinyin: 'qùnián méiyǒu qù.', es: 'El año pasado no fui.' },
    ],
  },

  /* ── S-24 Salud y bienestar (refuerzo) ─────────────────────────────── */
  {
    id: 'dlg-salud-1',
    sector: 'm19c',
    topic: 'Salud',
    title: 'En la enfermería del refugio',
    lines: [
      { who: 'A', hanzi: '你生病了吗？', pinyin: 'nǐ shēngbìng le ma?', es: '¿Te has puesto enfermo?' },
      { who: 'B', hanzi: '是，我身体不好。', pinyin: 'shì, wǒ shēntǐ bù hǎo.', es: 'Sí, no estoy bien de salud.' },
      { who: 'A', hanzi: '你吃药了吗？', pinyin: 'nǐ chī yào le ma?', es: '¿Has tomado la medicina?' },
      { who: 'B', hanzi: '吃了，我想休息。', pinyin: 'chī le, wǒ xiǎng xiūxi.', es: 'Ya la he tomado, quiero descansar.' },
      { who: 'A', hanzi: '好，你休息吧。', pinyin: 'hǎo, nǐ xiūxi ba.', es: 'Bien, descansa.' },
    ],
  },
  {
    id: 'dlg-salud-2',
    sector: 'm19c',
    topic: 'Tiempo',
    title: 'Después de la lluvia',
    lines: [
      { who: 'A', hanzi: '今天天气怎么样？', pinyin: 'jīntiān tiānqì zěnmeyàng?', es: '¿Qué tiempo hace hoy?' },
      { who: 'B', hanzi: '早上阴天，现在晴天。', pinyin: 'zǎoshang yīntiān, xiànzài qíngtiān.', es: 'Por la mañana está nublado; ahora está despejado.' },
      { who: 'A', hanzi: '你的眼睛怎么了？', pinyin: 'nǐ de yǎnjing zěnme le?', es: '¿Qué les pasa a tus ojos?' },
      { who: 'B', hanzi: '没关系，我很累。', pinyin: 'méi guānxi, wǒ hěn lèi.', es: 'No pasa nada, estoy muy cansado.' },
      { who: 'A', hanzi: '去洗手，吃药，休息。', pinyin: 'qù xǐshǒu, chī yào, xiūxi.', es: 'Ve a lavarte las manos, toma la medicina y descansa.' },
    ],
  },
  {
    id: 'dlg-salud-3',
    sector: 'm19c',
    topic: 'Deportes',
    title: 'Nadar o no nadar',
    lines: [
      { who: 'A', hanzi: '你每天运动吗？', pinyin: 'nǐ měitiān yùndòng ma?', es: '¿Haces ejercicio todos los días?' },
      { who: 'B', hanzi: '是，我每天游泳。', pinyin: 'shì, wǒ měitiān yóuyǒng.', es: 'Sí, nado todos los días.' },
      { who: 'A', hanzi: '今天你穿新衣服。', pinyin: 'jīntiān nǐ chuān xīn yīfu.', es: 'Hoy llevas ropa nueva.' },
      { who: 'B', hanzi: '谢谢！今天是晴天。', pinyin: 'xièxie! jīntiān shì qíngtiān.', es: '¡Gracias! Hoy hace un día despejado.' },
      { who: 'A', hanzi: '下雪呢？', pinyin: 'xià xuě ne?', es: '¿Y cuando nieva?' },
      { who: 'B', hanzi: '下雪不游泳。', pinyin: 'xià xuě bù yóuyǒng.', es: 'Cuando nieva, no nado.' },
    ],
  },

  /* ── S-25 Viajes y ciudad (refuerzo) ───────────────────────────────── */
  {
    id: 'dlg-viajes-1',
    sector: 'm19d',
    topic: 'Direcciones',
    title: 'Camino al aeropuerto',
    lines: [
      { who: 'A', hanzi: '你怎么去机场？', pinyin: 'nǐ zěnme qù jīchǎng?', es: '¿Cómo vas al aeropuerto?' },
      { who: 'B', hanzi: '我坐公共汽车去。', pinyin: 'wǒ zuò gōnggòng qìchē qù.', es: 'Voy en autobús.' },
      { who: 'A', hanzi: '给我两张票。', pinyin: 'gěi wǒ liǎng zhāng piào.', es: 'Dame dos billetes.' },
      { who: 'B', hanzi: '好，两张票，二十元。', pinyin: 'hǎo, liǎng zhāng piào, èrshí yuán.', es: 'Bien, dos billetes, veinte yuanes.' },
      { who: 'A', hanzi: '谢谢！再见！', pinyin: 'xièxie! zàijiàn!', es: '¡Gracias! ¡Adiós!' },
    ],
  },
  {
    id: 'dlg-viajes-2',
    sector: 'm19d',
    topic: 'Trabajo',
    title: 'De la empresa a casa',
    lines: [
      { who: 'A', hanzi: '你从公司到家怎么走？', pinyin: 'nǐ cóng gōngsī dào jiā zěnme zǒu?', es: '¿Cómo vas de la empresa a casa?' },
      { who: 'B', hanzi: '我坐船。', pinyin: 'wǒ zuò chuán.', es: 'Voy en barco.' },
      { who: 'A', hanzi: '路远吗？', pinyin: 'lù yuǎn ma?', es: '¿Está lejos el camino?' },
      { who: 'B', hanzi: '不远。我每天上午上班。', pinyin: 'bù yuǎn. wǒ měitiān shàngwǔ shàngbān.', es: 'No está lejos. Todas las mañanas voy a trabajar.' },
      { who: 'A', hanzi: '下午呢？', pinyin: 'xiàwǔ ne?', es: '¿Y por la tarde?' },
      { who: 'B', hanzi: '下午回家。', pinyin: 'xiàwǔ huí jiā.', es: 'Por la tarde vuelvo a casa.' },
    ],
  },
  {
    id: 'dlg-viajes-3',
    sector: 'm19d',
    topic: 'Compras',
    title: 'La tienda de la esquina',
    lines: [
      { who: 'A', hanzi: '这个商店卖什么？', pinyin: 'zhè ge shāngdiàn mài shénme?', es: '¿Qué vende esta tienda?' },
      { who: 'B', hanzi: '卖衣服和报纸。', pinyin: 'mài yīfu hé bàozhǐ.', es: 'Vende ropa y periódicos.' },
      { who: 'A', hanzi: '商店在右边吗？', pinyin: 'shāngdiàn zài yòubian ma?', es: '¿La tienda está a la derecha?' },
      { who: 'B', hanzi: '不在右边，在左边。', pinyin: 'bú zài yòubian, zài zuǒbian.', es: 'No está a la derecha, está a la izquierda.' },
      { who: 'A', hanzi: '向左拐吗？', pinyin: 'xiàng zuǒ guǎi ma?', es: '¿Giro a la izquierda?' },
      { who: 'B', hanzi: '是。外面有很多出租车。', pinyin: 'shì. wàimiàn yǒu hěn duō chūzūchē.', es: 'Sí. Fuera hay muchos taxis.' },
    ],
  },

  /* ── S-26 Modales y gramática viva (refuerzo) ──────────────────────── */
  {
    id: 'dlg-modales-1',
    sector: 'm19e',
    topic: 'Fiestas',
    title: 'El club del refugio',
    lines: [
      { who: 'A', hanzi: '欢迎大家！', pinyin: 'huānyíng dàjiā!', es: '¡Bienvenidos todos!' },
      { who: 'B', hanzi: '今天我们可以唱歌吗？', pinyin: 'jīntiān wǒmen kěyǐ chàng gē ma?', es: '¿Hoy podemos cantar?' },
      { who: 'A', hanzi: '可以！你们也可以跳舞。', pinyin: 'kěyǐ! nǐmen yě kěyǐ tiào wǔ.', es: '¡Podéis! También podéis bailar.' },
      { who: 'B', hanzi: '他们可以打篮球吗？', pinyin: 'tāmen kěyǐ dǎ lánqiú ma?', es: '¿Pueden jugar al baloncesto?' },
      { who: 'A', hanzi: '可以，但是别踢桌子。', pinyin: 'kěyǐ, dànshì bié tī zhuōzi.', es: 'Pueden, pero no pateéis la mesa.' },
    ],
  },
  {
    id: 'dlg-modales-2',
    sector: 'm19e',
    topic: 'El idioma',
    title: 'El favor del traductor',
    lines: [
      { who: 'A', hanzi: '请告诉我你的名字。', pinyin: 'qǐng gàosu wǒ nǐ de míngzi.', es: 'Dime tu nombre, por favor.' },
      { who: 'B', hanzi: '我叫王明。你懂中文吗？', pinyin: 'wǒ jiào Wáng Míng. nǐ dǒng zhōngwén ma?', es: 'Me llamo Wang Ming. ¿Entiendes chino?' },
      { who: 'A', hanzi: '我懂一点儿。', pinyin: 'wǒ dǒng yìdiǎnr.', es: 'Entiendo un poquito.' },
      { who: 'B', hanzi: '好！请你回答问题。', pinyin: 'hǎo! qǐng nǐ huídá wèntí.', es: '¡Bien! Responde a la pregunta.' },
      { who: 'A', hanzi: '我可能回答错。', pinyin: 'wǒ kěnéng huídá cuò.', es: 'Puede que responda mal.' },
      { who: 'B', hanzi: '没关系！', pinyin: 'méi guānxi!', es: '¡No pasa nada!' },
    ],
  },
  {
    id: 'dlg-modales-3',
    sector: 'm19e',
    topic: 'Comida',
    title: 'En cuanto acabemos, salimos',
    lines: [
      { who: 'A', hanzi: '我们吃完饭就去，好吗？', pinyin: 'wǒmen chī wán fàn jiù qù, hǎo ma?', es: 'En cuanto acabemos de comer, vamos, ¿vale?' },
      { who: 'B', hanzi: '好！我非常想去。', pinyin: 'hǎo! wǒ fēicháng xiǎng qù.', es: '¡Bien! Tengo muchísimas ganas de ir.' },
      { who: 'A', hanzi: '你要喝水吗？', pinyin: 'nǐ yào hē shuǐ ma?', es: '¿Quieres beber agua?' },
      { who: 'B', hanzi: '不要，谢谢。', pinyin: 'bú yào, xièxie.', es: 'No quiero, gracias.' },
      { who: 'A', hanzi: '你笑什么？', pinyin: 'nǐ xiào shénme?', es: '¿De qué te ríes?' },
      { who: 'B', hanzi: '因为你笑着说话！', pinyin: 'yīnwèi nǐ xiàozhe shuōhuà!', es: '¡Porque hablas riéndote!' },
    ],
  },

  /* ── S-28 El resultado de las acciones (HSK 3) ─────────────────────── */
  {
    id: 'dlg-acciones-1',
    sector: 'm21',
    topic: 'Casa',
    title: 'La mudanza del refugio',
    lines: [
      { who: 'A', hanzi: '你搬桌子吗？', pinyin: 'nǐ bān zhuōzi ma?', es: '¿Mudas la mesa?' },
      { who: 'B', hanzi: '是，我把桌子放在房间里。', pinyin: 'shì, wǒ bǎ zhuōzi fàng zài fángjiān li.', es: 'Sí, pongo la mesa en la habitación.' },
      { who: 'A', hanzi: '我把窗户关了。', pinyin: 'wǒ bǎ chuānghu guān le.', es: 'He cerrado la ventana.' },
      { who: 'B', hanzi: '谢谢！你打扫了吗？', pinyin: 'xièxie! nǐ dǎsǎo le ma?', es: '¡Gracias! ¿Has limpiado?' },
      { who: 'A', hanzi: '打扫了。', pinyin: 'dǎsǎo le.', es: 'Limpiado.' },
    ],
  },
  {
    id: 'dlg-acciones-2',
    sector: 'm21',
    topic: 'Viajes',
    title: 'El recado del aeropuerto',
    lines: [
      { who: 'A', hanzi: '明天你有时间吗？', pinyin: 'míngtiān nǐ yǒu shíjiān ma?', es: '¿Tienes tiempo mañana?' },
      { who: 'B', hanzi: '有。什么事情？', pinyin: 'yǒu. shénme shìqing?', es: 'Sí. ¿Qué asunto?' },
      { who: 'A', hanzi: '我去机场接妈妈。', pinyin: 'wǒ qù jīchǎng jiē māma.', es: 'Voy al aeropuerto a recoger a mamá.' },
      { who: 'B', hanzi: '好！我检查完汽车以后再去。', pinyin: 'hǎo! wǒ jiǎnchá wán qìchē yǐhòu zài qù.', es: '¡Bien! Iré después de terminar de revisar el coche.' },
      { who: 'A', hanzi: '谢谢！你记得我的电话吗？', pinyin: 'xièxie! nǐ jìde wǒ de diànhuà ma?', es: '¡Gracias! ¿Recuerdas mi número?' },
      { who: 'B', hanzi: '记得。我不会忘记。', pinyin: 'jìde. wǒ bú huì wàngjì.', es: 'Lo recuerdo. No lo voy a olvidar.' },
    ],
  },
  {
    id: 'dlg-acciones-3',
    sector: 'm21',
    topic: 'Casa',
    title: 'El problema del baño',
    lines: [
      { who: 'A', hanzi: '你发现了什么？', pinyin: 'nǐ fāxiàn le shénme?', es: '¿Qué has descubierto?' },
      { who: 'B', hanzi: '我发现了一个问题。', pinyin: 'wǒ fāxiàn le yí ge wèntí.', es: 'He descubierto un problema.' },
      { who: 'A', hanzi: '我不明白。', pinyin: 'wǒ bù míngbai.', es: 'No lo entiendo.' },
      { who: 'B', hanzi: '洗手间没有水。', pinyin: 'xǐshǒujiān méiyǒu shuǐ.', es: 'No hay agua en el baño.' },
      { who: 'A', hanzi: '我知道了。谢谢！', pinyin: 'wǒ zhīdào le. xièxie!', es: 'Ya lo sé. ¡Gracias!' },
    ],
  },

  /* ── S-29 El cuerpo y las sensaciones (HSK 3) ──────────────────────── */
  {
    id: 'dlg-cuerpo-1',
    sector: 'm22',
    topic: 'Salud',
    title: 'En la enfermería, otra vez',
    lines: [
      { who: 'A', hanzi: '你怎么了？', pinyin: 'nǐ zěnme le?', es: '¿Qué te pasa?' },
      { who: 'B', hanzi: '我感冒了，还发烧。', pinyin: 'wǒ gǎnmào le, hái fāshāo.', es: 'Me he resfriado y además tengo fiebre.' },
      { who: 'A', hanzi: '你吃药了吗？', pinyin: 'nǐ chī yào le ma?', es: '¿Has tomado la medicina?' },
      { who: 'B', hanzi: '吃了，还不舒服。', pinyin: 'chī le, hái bù shūfu.', es: 'Sí, pero sigo sin estar bien.' },
      { who: 'A', hanzi: '你休息吧。喝热水。', pinyin: 'nǐ xiūxi ba. hē rè shuǐ.', es: 'Descansa. Bebe agua caliente.' },
    ],
  },
  {
    id: 'dlg-cuerpo-2',
    sector: 'm22',
    topic: 'Familia',
    title: 'Altos, bajos, gordos y flacos',
    lines: [
      { who: 'A', hanzi: '你的弟弟高吗？', pinyin: 'nǐ de dìdi gāo ma?', es: '¿Tu hermano pequeño es alto?' },
      { who: 'B', hanzi: '他不高，很矮。', pinyin: 'tā bù gāo, hěn ǎi.', es: 'No es alto, es muy bajo.' },
      { who: 'A', hanzi: '你的狗呢？', pinyin: 'nǐ de gǒu ne?', es: '¿Y tu perro?' },
      { who: 'B', hanzi: '我的狗很胖。', pinyin: 'wǒ de gǒu hěn pàng.', es: 'Mi perro está muy gordo.' },
      { who: 'A', hanzi: '哈哈！我的猫很瘦。', pinyin: 'hāhā! wǒ de māo hěn shòu.', es: '¡Jaja! Mi gato está muy flaco.' },
      { who: 'B', hanzi: '你的猫健康吗？', pinyin: 'nǐ de māo jiànkāng ma?', es: '¿Tu gato está sano?' },
    ],
  },
  {
    id: 'dlg-cuerpo-3',
    sector: 'm22',
    topic: 'Comida',
    title: 'Hambre y sed',
    lines: [
      { who: 'A', hanzi: '我饿了，你呢？', pinyin: 'wǒ è le, nǐ ne?', es: 'Tengo hambre, ¿y tú?' },
      { who: 'B', hanzi: '我不饿，我很渴。', pinyin: 'wǒ bù è, wǒ hěn kě.', es: 'No tengo hambre, tengo mucha sed.' },
      { who: 'A', hanzi: '我们去饭馆吧。', pinyin: 'wǒmen qù fànguǎn ba.', es: 'Vamos al restaurante.' },
      { who: 'B', hanzi: '好！我想吃米饭。', pinyin: 'hǎo! wǒ xiǎng chī mǐfàn.', es: '¡Bien! Quiero comer arroz.' },
      { who: 'A', hanzi: '我们走吧。', pinyin: 'wǒmen zǒu ba.', es: '¡Vamos!' },
    ],
  },

  /* ── S-30 Las estaciones (HSK 3) ───────────────────────────────────── */
  {
    id: 'dlg-estaciones-1',
    sector: 'm23',
    topic: 'Tiempo',
    title: 'La estación favorita',
    lines: [
      { who: 'A', hanzi: '你最喜欢哪个季节？', pinyin: 'nǐ zuì xǐhuan nǎ ge jìjié?', es: '¿Qué estación te gusta más?' },
      { who: 'B', hanzi: '我最喜欢春天。', pinyin: 'wǒ zuì xǐhuan chūntiān.', es: 'Me gusta más la primavera.' },
      { who: 'A', hanzi: '夏天呢？', pinyin: 'xiàtiān ne?', es: '¿Y el verano?' },
      { who: 'B', hanzi: '夏天太热了。', pinyin: 'xiàtiān tài rè le.', es: 'El verano es demasiado caluroso.' },
      { who: 'A', hanzi: '冬天呢？', pinyin: 'dōngtiān ne?', es: '¿Y el invierno?' },
      { who: 'B', hanzi: '冬天很冷，但是很漂亮。', pinyin: 'dōngtiān hěn lěng, dànshì hěn piàoliang.', es: 'El invierno es frío, pero muy bonito.' },
    ],
  },
  {
    id: 'dlg-estaciones-2',
    sector: 'm23',
    topic: 'Tiempo',
    title: 'El cielo del refugio',
    lines: [
      { who: 'A', hanzi: '今天天气怎么样？', pinyin: 'jīntiān tiānqì zěnmeyàng?', es: '¿Qué tiempo hace hoy?' },
      { who: 'B', hanzi: '早上阴天，现在晴天。', pinyin: 'zǎoshang yīntiān, xiànzài qíngtiān.', es: 'Por la mañana está nublado; ahora está despejado.' },
      { who: 'A', hanzi: '今天太阳很大。', pinyin: 'jīntiān tàiyang hěn dà.', es: 'Hoy el sol es muy fuerte.' },
      { who: 'B', hanzi: '晚上我们看月亮。', pinyin: 'wǎnshang wǒmen kàn yuèliang.', es: 'Por la noche miramos la luna.' },
      { who: 'A', hanzi: '云呢？', pinyin: 'yún ne?', es: '¿Y las nubes?' },
      { who: 'B', hanzi: '今天没有云。', pinyin: 'jīntiān méiyǒu yún.', es: 'Hoy no hay nubes.' },
    ],
  },
  {
    id: 'dlg-estaciones-3',
    sector: 'm23',
    topic: 'Animales',
    title: 'Los animales del refugio',
    lines: [
      { who: 'A', hanzi: '你喜欢什么动物？', pinyin: 'nǐ xǐhuan shénme dòngwù?', es: '¿Qué animales te gustan?' },
      { who: 'B', hanzi: '我最喜欢熊猫。', pinyin: 'wǒ zuì xǐhuan xióngmāo.', es: 'Me gustan más los pandas.' },
      { who: 'A', hanzi: '熊猫吃什么？', pinyin: 'xióngmāo chī shénme?', es: '¿Qué comen los pandas?' },
      { who: 'B', hanzi: '熊猫吃竹子。', pinyin: 'xióngmāo chī zhúzi.', es: 'Los pandas comen bambú.' },
      { who: 'A', hanzi: '鸟在树上唱歌。', pinyin: 'niǎo zài shù shàng chàng gē.', es: 'Los pájaros cantan en el árbol.' },
      { who: 'B', hanzi: '河里有鱼！', pinyin: 'hé li yǒu yú!', es: '¡En el río hay peces!' },
    ],
  },
  {
    id: 'dlg-estaciones-4',
    sector: 'm23',
    topic: 'Fiestas',
    title: 'La gran competición',
    lines: [
      { who: 'A', hanzi: '学校明天举行比赛。', pinyin: 'xuéxiào míngtiān jǔxíng bǐsài.', es: 'La escuela organiza una competición mañana.' },
      { who: 'B', hanzi: '你参加吗？', pinyin: 'nǐ cānjiā ma?', es: '¿Participas?' },
      { who: 'A', hanzi: '参加！你呢？', pinyin: 'cānjiā! nǐ ne?', es: '¡Participo! ¿Y tú?' },
      { who: 'B', hanzi: '我不参加，我看节目。', pinyin: 'wǒ bù cānjiā, wǒ kàn jiémù.', es: 'Yo no participo, veo el programa.' },
      { who: 'A', hanzi: '这是我给你的礼物。', pinyin: 'zhè shì wǒ gěi nǐ de lǐwù.', es: 'Este es mi regalo para ti.' },
      { who: 'B', hanzi: '谢谢！祝你快乐！', pinyin: 'xièxie! zhù nǐ kuàilè!', es: '¡Gracias! ¡Que seas feliz!' },
    ],
  },

  /* ── S-31 La ciudad moderna (HSK 3) ────────────────────────────────── */
  {
    id: 'dlg-ciudad3-1',
    sector: 'm24',
    topic: 'Lugares',
    title: 'El piso nuevo',
    lines: [
      { who: 'A', hanzi: '你的家在哪里？', pinyin: 'nǐ de jiā zài nǎlǐ?', es: '¿Dónde está tu casa?' },
      { who: 'B', hanzi: '在城市里，五楼。', pinyin: 'zài chéngshì li, wǔ lóu.', es: 'En la ciudad, en el quinto piso.' },
      { who: 'A', hanzi: '有电梯吗？', pinyin: 'yǒu diàntī ma?', es: '¿Hay ascensor?' },
      { who: 'B', hanzi: '有，很方便。', pinyin: 'yǒu, hěn fāngbiàn.', es: 'Sí, es muy práctico.' },
      { who: 'A', hanzi: '学校附近有超市吗？', pinyin: 'xuéxiào fùjìn yǒu chāoshì ma?', es: '¿Hay supermercado cerca de la escuela?' },
      { who: 'B', hanzi: '有，环境很好。', pinyin: 'yǒu, huánjìng hěn hǎo.', es: 'Sí, el entorno es muy bueno.' },
    ],
  },
  {
    id: 'dlg-ciudad3-2',
    sector: 'm24',
    topic: 'Viajes',
    title: 'Preparando el viaje',
    lines: [
      { who: 'A', hanzi: '你的护照呢？', pinyin: 'nǐ de hùzhào ne?', es: '¿Y tu pasaporte?' },
      { who: 'B', hanzi: '在行李箱里。', pinyin: 'zài xínglixiāng li.', es: 'Está en la maleta.' },
      { who: 'A', hanzi: '带伞！今天下雨。', pinyin: 'dài sǎn! jīntiān xiàyǔ.', es: '¡Lleva paraguas! Hoy llueve.' },
      { who: 'B', hanzi: '好。我用地图。', pinyin: 'hǎo. wǒ yòng dìtú.', es: 'Bien. Usaré el mapa.' },
      { who: 'A', hanzi: '小心！路上很多车。', pinyin: 'xiǎoxīn! lù shang hěn duō chē.', es: '¡Cuidado! Hay muchos coches en la calle.' },
    ],
  },

  /* ── S-32 Cualidades y grados (HSK 3) ──────────────────────────────── */
  {
    id: 'dlg-cualidades-1',
    sector: 'm25',
    topic: 'Rutina',
    title: 'El informe del inspector',
    lines: [
      { who: 'A', hanzi: '你的房间干净吗？', pinyin: 'nǐ de fángjiān gānjìng ma?', es: '¿Tu habitación está limpia?' },
      { who: 'B', hanzi: '非常干净！', pinyin: 'fēicháng gānjìng!', es: '¡Limpiísima!' },
      { who: 'A', hanzi: '你的妹妹认真吗？', pinyin: 'nǐ de mèimei rènzhēn ma?', es: '¿Tu hermana pequeña es aplicada?' },
      { who: 'B', hanzi: '认真，也很聪明。', pinyin: 'rènzhēn, yě hěn cōngming.', es: 'Aplicada, y también muy lista.' },
      { who: 'A', hanzi: '中文难吗？', pinyin: 'zhōngwén nán ma?', es: '¿Es difícil el chino?' },
      { who: 'B', hanzi: '难，但是有意思。', pinyin: 'nán, dànshì yǒu yìsi.', es: 'Difícil, pero interesante.' },
    ],
  },
  {
    id: 'dlg-cualidades-2',
    sector: 'm25',
    topic: 'Rutina',
    title: 'Hablando despacio',
    lines: [
      { who: 'A', hanzi: '你说得太快了！', pinyin: 'nǐ shuō de tài kuài le!', es: '¡Hablas demasiado rápido!' },
      { who: 'B', hanzi: '对不起，我慢慢地说。', pinyin: 'duìbùqǐ, wǒ mànmàn de shuō.', es: 'Perdón, hablaré despacio.' },
      { who: 'A', hanzi: '现在很清楚，谢谢。', pinyin: 'xiànzài hěn qīngchu, xièxie.', es: 'Ahora está muy claro, gracias.' },
      { who: 'B', hanzi: '你的中文越来越好了。', pinyin: 'nǐ de zhōngwén yuèláiyuè hǎo le.', es: 'Tu chino está cada vez mejor.' },
    ],
  },

  /* ── S-33 La mente opina (HSK 3) ───────────────────────────────────── */
  {
    id: 'dlg-mente-1',
    sector: 'm26',
    topic: 'Opiniones',
    title: 'La decisión del refugio',
    lines: [
      { who: 'A', hanzi: '你同意吗？', pinyin: 'nǐ tóngyì ma?', es: '¿Estás de acuerdo?' },
      { who: 'B', hanzi: '我不同意，但我了解你。', pinyin: 'wǒ bù tóngyì, dàn wǒ liǎojiě nǐ.', es: 'No estoy de acuerdo, pero te entiendo.' },
      { who: 'A', hanzi: '为什么？', pinyin: 'wèishénme?', es: '¿Por qué?' },
      { who: 'B', hanzi: '我以为你愿意去，其实你需要休息。', pinyin: 'wǒ yǐwéi nǐ yuànyì qù, qíshí nǐ xūyào xiūxi.', es: 'Yo pensaba que querías ir; en realidad necesitas descansar.' },
      { who: 'A', hanzi: '对。别担心，我决定了。', pinyin: 'duì. bié dānxīn, wǒ juédìng le.', es: 'Cierto. No te preocupes, lo he decidido.' },
    ],
  },
  {
    id: 'dlg-mente-2',
    sector: 'm26',
    topic: 'Familia',
    title: 'El corazón del refugio',
    lines: [
      { who: 'A', hanzi: '你怎么了？', pinyin: 'nǐ zěnme le?', es: '¿Qué te pasa?' },
      { who: 'B', hanzi: '我很难过，我害怕考试。', pinyin: 'wǒ hěn nánguò, wǒ hàipà kǎoshì.', es: 'Estoy muy triste, tengo miedo del examen.' },
      { who: 'A', hanzi: '别着急！我帮助你。', pinyin: 'bié zháojí! wǒ bāngzhù nǐ.', es: '¡No te pongas nervioso! Te ayudo.' },
      { who: 'B', hanzi: '谢谢你的关心。', pinyin: 'xièxie nǐ de guānxīn.', es: 'Gracias por tu cariño.' },
      { who: 'A', hanzi: '我们都是朋友。放心！', pinyin: 'wǒmen dōu shì péngyou. fàngxīn!', es: 'Somos todos amigos. ¡Tranquilo!' },
    ],
  },

  /* ── S-34 Escuela y oficina (HSK 3) ────────────────────────────────── */
  {
    id: 'dlg-oficina-1',
    sector: 'm27',
    topic: 'Trabajo',
    title: 'La mañana del gerente',
    lines: [
      { who: 'A', hanzi: '经理，早上好！', pinyin: 'jīnglǐ, zǎoshang hǎo!', es: 'Gerente, ¡buenos días!' },
      { who: 'B', hanzi: '好。会议几点开始？', pinyin: 'hǎo. huìyì jǐ diǎn kāishǐ?', es: 'Bien. ¿A qué hora empieza la reunión?' },
      { who: 'A', hanzi: '九点，在办公室。', pinyin: 'jiǔ diǎn, zài bàngōngshì.', es: 'A las nueve, en la oficina.' },
      { who: 'B', hanzi: '我的同事到了吗？', pinyin: 'wǒ de tóngshì dào le ma?', es: '¿Ha llegado mi compañero?' },
      { who: 'A', hanzi: '到了，但是司机迟到了。', pinyin: 'dào le, dànshì sījī chídào le.', es: 'Ha llegado, pero el chófer se ha retrasado.' },
    ],
  },
  {
    id: 'dlg-oficina-2',
    sector: 'm27',
    topic: 'El idioma',
    title: 'El nivel sube',
    lines: [
      { who: 'A', hanzi: '你在复习什么？', pinyin: 'nǐ zài fùxí shénme?', es: '¿Qué estás repasando?' },
      { who: 'B', hanzi: '我在复习作业，明天有考试。', pinyin: 'wǒ zài fùxí zuòyè, míngtiān yǒu kǎoshì.', es: 'Repaso los deberes; mañana hay examen.' },
      { who: 'A', hanzi: '你的成绩怎么样？', pinyin: 'nǐ de chéngjì zěnmeyàng?', es: '¿Qué tal tus notas?' },
      { who: 'B', hanzi: '去年很差，今年提高了。', pinyin: 'qùnián hěn chà, jīnnián tígāo le.', es: 'El año pasado muy malas; este año han mejorado.' },
      { who: 'A', hanzi: '你的普通话水平很好！', pinyin: 'nǐ de pǔtōnghuà shuǐpíng hěn hǎo!', es: '¡Tu nivel de mandarín es muy bueno!' },
      { who: 'B', hanzi: '谢谢！老师教得好。', pinyin: 'xièxie! lǎoshī jiāo de hǎo.', es: '¡Gracias! El profesor enseña bien.' },
    ],
  },

  /* ── S-35 Conectores y matices (HSK 3) ─────────────────────────────── */
  {
    id: 'dlg-conectores-1',
    sector: 'm28',
    topic: 'Opiniones',
    title: 'Aunque llueva, vamos',
    lines: [
      { who: 'A', hanzi: '明天我们去爬山，好吗？', pinyin: 'míngtiān wǒmen qù pá shān, hǎo ma?', es: 'Mañana vamos a escalar la montaña, ¿vale?' },
      { who: 'B', hanzi: '如果明天下雨呢？', pinyin: 'rúguǒ míngtiān xiàyǔ ne?', es: '¿Y si mañana llueve?' },
      { who: 'A', hanzi: '虽然下雨，但是我们去。', pinyin: 'suīrán xiàyǔ, dànshì wǒmen qù.', es: 'Aunque llueva, vamos.' },
      { who: 'B', hanzi: '当然！我总是喜欢爬山。', pinyin: 'dāngrán! wǒ zǒngshì xǐhuan pá shān.', es: '¡Por supuesto! Siempre me gusta escalar.' },
    ],
  },
  {
    id: 'dlg-conectores-2',
    sector: 'm28',
    topic: 'Rutina',
    title: 'El plan del fin de semana',
    lines: [
      { who: 'A', hanzi: '你最近怎么样？', pinyin: 'nǐ zuìjìn zěnmeyàng?', es: '¿Qué tal últimamente?' },
      { who: 'B', hanzi: '我很忙，但是终于完成了。', pinyin: 'wǒ hěn máng, dànshì zhōngyú wánchéng le.', es: 'Estoy muy ocupado, pero por fin he terminado.' },
      { who: 'A', hanzi: '太好了！我们去饭馆吃饭。', pinyin: 'tài hǎo le! wǒmen qù fànguǎn chī fàn.', es: '¡Qué bien! Vamos al restaurante a comer.' },
      { who: 'B', hanzi: '好！我马上来。', pinyin: 'hǎo! wǒ mǎshàng lái.', es: '¡Bien! Voy ahora mismo.' },
      { who: 'A', hanzi: '其实，你应该经常休息。', pinyin: 'qíshí, nǐ yīnggāi jīngcháng xiūxi.', es: 'La verdad es que deberías descansar a menudo.' },
    ],
  },

  /* ── S-36 Números grandes y el vestidor (HSK 3) ────────────────────── */
  {
    id: 'dlg-vestidor-1',
    sector: 'm29',
    topic: 'Compras',
    title: 'La ropa nueva',
    lines: [
      { who: 'A', hanzi: '你想买什么？', pinyin: 'nǐ xiǎng mǎi shénme?', es: '¿Qué quieres comprar?' },
      { who: 'B', hanzi: '我想买一条蓝裙子。', pinyin: 'wǒ xiǎng mǎi yì tiáo lán qúnzi.', es: 'Quiero comprar una falda azul.' },
      { who: 'A', hanzi: '这条绿裙子也很漂亮。', pinyin: 'zhè tiáo lǜ qúnzi yě hěn piàoliang.', es: 'Esta falda verde también es muy bonita.' },
      { who: 'B', hanzi: '裙子和衬衫一共多少钱？', pinyin: 'qúnzi hé chènshān yígòng duōshao qián?', es: '¿Cuánto cuestan en total la falda y la camisa?' },
      { who: 'A', hanzi: '一共一百五十元。', pinyin: 'yígòng yìbǎi wǔshí yuán.', es: 'Ciento cincuenta yuanes en total.' },
    ],
  },
  {
    id: 'dlg-vestidor-2',
    sector: 'm29',
    topic: 'Familia',
    title: 'Cambiándose para la fiesta',
    lines: [
      { who: 'A', hanzi: '快一点儿！朋友马上到了。', pinyin: 'kuài yìdiǎnr! péngyou mǎshàng dào le.', es: '¡Date prisa! Los amigos llegan ya.' },
      { who: 'B', hanzi: '等一会儿，我换鞋。', pinyin: 'děng yíhuìr, wǒ huàn xié.', es: 'Espera un momento, me cambio los zapatos.' },
      { who: 'A', hanzi: '你的黄帽子呢？', pinyin: 'nǐ de huáng màozi ne?', es: '¿Y tu gorra amarilla?' },
      { who: 'B', hanzi: '在这里。我今天穿蓝衬衫。', pinyin: 'zài zhèlǐ. wǒ jīntiān chuān lán chènshān.', es: 'Aquí. Hoy llevo camisa azul.' },
      { who: 'A', hanzi: '一定很好看！', pinyin: 'yídìng hěn hǎokàn!', es: '¡Seguro que queda muy bien!' },
    ],
  },

  /* ── S-37 La mesa y la familia extendida (HSK 3) ───────────────────── */
  {
    id: 'dlg-mesa3-1',
    sector: 'm30',
    topic: 'Restaurante',
    title: 'La carta del refugio',
    lines: [
      { who: 'A', hanzi: '服务员，菜单呢？', pinyin: 'fúwùyuán, càidān ne?', es: 'Camarero, ¿y la carta?' },
      { who: 'B', hanzi: '在这里。你们想吃什么？', pinyin: 'zài zhèlǐ. nǐmen xiǎng chī shénme?', es: 'Aquí. ¿Qué queréis comer?' },
      { who: 'A', hanzi: '我要面条和面包。', pinyin: 'wǒ yào miàntiáo hé miànbāo.', es: 'Quiero fideos y pan.' },
      { who: 'B', hanzi: '我要米饭和葡萄。', pinyin: 'wǒ yào mǐfàn hé pútao.', es: 'Yo arroz y uvas.' },
      { who: 'A', hanzi: '请给我们盘子和筷子。', pinyin: 'qǐng gěi wǒmen pánzi hé kuàizi.', es: 'Tráiganos platos y palillos, por favor.' },
    ],
  },
  {
    id: 'dlg-mesa3-2',
    sector: 'm30',
    topic: 'Familia',
    title: 'Presentando a los abuelos',
    lines: [
      { who: 'A', hanzi: '这是我的爷爷和奶奶。', pinyin: 'zhè shì wǒ de yéye hé nǎinai.', es: 'Estos son mi abuelo y mi abuela.' },
      { who: 'B', hanzi: '爷爷好！奶奶好！', pinyin: 'yéye hǎo! nǎinai hǎo!', es: '¡Hola abuelo! ¡Hola abuela!' },
      { who: 'A', hanzi: '爷爷今年八十岁了，还很年轻。', pinyin: 'yéye jīnnián bāshí suì le, hái hěn niánqīng.', es: 'El abuelo cumple ochenta años y todavía está joven.' },
      { who: 'B', hanzi: '你们的爱好是什么？', pinyin: 'nǐmen de àihào shì shénme?', es: '¿Cuál es vuestra afición?' },
      { who: 'A', hanzi: '爷爷喜欢讲故事。', pinyin: 'yéye xǐhuan jiǎng gùshi.', es: 'Al abuelo le gusta contar historias.' },
    ],
  },

  /* ── S-38 Las ideas abstractas (HSK 3) ─────────────────────────────── */
  {
    id: 'dlg-abstractas-1',
    sector: 'm31',
    topic: 'Opiniones',
    title: 'El porqué de todo',
    lines: [
      { who: 'A', hanzi: '你为什么学习中文？', pinyin: 'nǐ wèishénme xuéxí zhōngwén?', es: '¿Por qué estudias chino?' },
      { who: 'B', hanzi: '因为我喜欢中国文化。', pinyin: 'yīnwèi wǒ xǐhuan Zhōngguó wénhuà.', es: 'Porque me gusta la cultura china.' },
      { who: 'A', hanzi: '中文难吗？', pinyin: 'zhōngwén nán ma?', es: '¿Es difícil el chino?' },
      { who: 'B', hanzi: '难，但是很重要。', pinyin: 'nán, dànshì hěn zhòngyào.', es: 'Difícil, pero muy importante.' },
      { who: 'A', hanzi: '对！这是一个好机会。', pinyin: 'duì! zhè shì yí ge hǎo jīhuì.', es: '¡Cierto! Es una buena oportunidad.' },
    ],
  },
  {
    id: 'dlg-abstractas-2',
    sector: 'm31',
    topic: 'Rutina',
    title: 'El cambio del refugio',
    lines: [
      { who: 'A', hanzi: '这个城市变化很大。', pinyin: 'zhè ge chéngshì biànhuà hěn dà.', es: 'Esta ciudad ha cambiado mucho.' },
      { who: 'B', hanzi: '对。很多年轻人离开去北京。', pinyin: 'duì. hěn duō niánqīng rén líkāi qù Běijīng.', es: 'Sí. Muchos jóvenes se van a Pekín.' },
      { who: 'A', hanzi: '他们为什么离开？', pinyin: 'tāmen wèishénme líkāi?', es: '¿Por qué se van?' },
      { who: 'B', hanzi: '为了工作，为了机会。', pinyin: 'wèile gōngzuò, wèile jīhuì.', es: 'Por el trabajo, por las oportunidades.' },
      { who: 'A', hanzi: '我喜欢这里。我不想离开。', pinyin: 'wǒ xǐhuan zhèlǐ. wǒ bù xiǎng líkāi.', es: 'Me gusta este lugar. No quiero irme.' },
    ],
  },

  /* ── S-20 El idioma ────────────────────────────────────────────────── */
  {
    id: 'dlg-idioma-1',
    sector: 'm20',
    topic: 'El idioma',
    title: 'Estudiando chino',
    lines: [
      { who: 'A', hanzi: '你学过汉语吗？', pinyin: 'nǐ xuéguo hànyǔ ma?', es: '¿Has estudiado chino (alguna vez)?' },
      { who: 'B', hanzi: '学过。我学过两年。', pinyin: 'xuéguo. wǒ xuéguo liǎng nián.', es: 'Lo he estudiado. Lo estudié dos años.' },
      { who: 'A', hanzi: '你认识很多字吗？', pinyin: 'nǐ rènshi hěn duō zì ma?', es: '¿Reconoces muchos caracteres?' },
      { who: 'B', hanzi: '认识一点儿。', pinyin: 'rènshi yìdiǎnr.', es: 'Reconozco un poquito.' },
      { who: 'A', hanzi: '我的声调越来越好。', pinyin: 'wǒ de shēngdiào yuèláiyuè hǎo.', es: 'Mis tonos son cada vez mejores.' },
      { who: 'B', hanzi: '对！我们一起练习吧。', pinyin: 'duì! wǒmen yìqǐ liànxí ba.', es: '¡Exacto! Practiquemos juntos.' },
    ],
  },

  /* ── S-39 Trabajo y entrevistas (HSK 4) ────────────────────────────── */
  {
    id: 'dlg-trabajo-1',
    sector: 'm32',
    topic: 'Trabajo',
    title: 'La entrevista del refugio',
    lines: [
      { who: 'A', hanzi: '你好，请坐。你有工作经验吗？', pinyin: 'nǐ hǎo, qǐng zuò. nǐ yǒu gōngzuò jīngyàn ma?', es: 'Hola, siéntate. ¿Tienes experiencia laboral?' },
      { who: 'B', hanzi: '有，我有三年的经验。', pinyin: 'yǒu, wǒ yǒu sān nián de jīngyàn.', es: 'Sí, tengo tres años de experiencia.' },
      { who: 'A', hanzi: '你为什么想做这个职业？', pinyin: 'nǐ wèishénme xiǎng zuò zhège zhíyè?', es: '¿Por qué quieres hacer esta profesión?' },
      { who: 'B', hanzi: '我喜欢这个工作，也不担心压力。', pinyin: 'wǒ xǐhuan zhège gōngzuò, yě bù dānxīn yālì.', es: 'Me gusta este trabajo y no me preocupa la presión.' },
      { who: 'A', hanzi: '工资不高，有时候要加班。', pinyin: 'gōngzī bù gāo, yǒushíhou yào jiābān.', es: 'El salario no es alto y a veces hay que hacer horas extra.' },
      { who: 'B', hanzi: '没关系，我有责任，也愿意学习。', pinyin: 'méi guānxi, wǒ yǒu zérèn, yě yuànyì xuéxí.', es: 'No pasa nada, tengo responsabilidad y estoy dispuesto a aprender.' },
    ],
  },

  /* ── S-40 La oficina (HSK 4) ──────────────────────────────────────── */
  {
    id: 'dlg-oficina-1',
    sector: 'm33',
    topic: 'Trabajo',
    title: 'Primer día en la oficina',
    lines: [
      { who: 'A', hanzi: '你来应聘什么工作？', pinyin: 'nǐ lái yìngpìn shénme gōngzuò?', es: '¿A qué puesto vienes a presentarte?' },
      { who: 'B', hanzi: '我来应聘秘书。', pinyin: 'wǒ lái yìngpìn mìshū.', es: 'Vengo a presentarme para secretaria.' },
      { who: 'A', hanzi: '你有经验吗？', pinyin: 'nǐ yǒu jīngyàn ma?', es: '¿Tienes experiencia?' },
      { who: 'B', hanzi: '有，我在这个部门工作了三年。', pinyin: 'yǒu, wǒ zài zhège bùmén gōngzuò le sān nián.', es: 'Sí, trabajé tres años en este departamento.' },
      { who: 'A', hanzi: '好。这是合同，你看看。', pinyin: 'hǎo. zhè shì hétong, nǐ kàn kan.', es: 'Bien. Este es el contrato, échale un vistazo.' },
      { who: 'B', hanzi: '谢谢老板！我明天入职。', pinyin: 'xièxie lǎobǎn! wǒ míngtiān rùzhí.', es: '¡Gracias, jefe! Mañana me incorporo.' },
    ],
  },

  /* ── S-41 La ciudad y los trámites (HSK 4) ────────────────────────── */
  {
    id: 'dlg-ciudad-1',
    sector: 'm34',
    topic: 'Viajes',
    title: 'Cómo llegar al refugio',
    lines: [
      { who: 'A', hanzi: '你家离公司远吗？', pinyin: 'nǐ jiā lí gōngsī yuǎn ma?', es: '¿Tu casa está lejos de la empresa?' },
      { who: 'B', hanzi: '不远，但是路上经常堵车。', pinyin: 'bù yuǎn, dànshì lù shang jīngcháng dǔchē.', es: 'No está lejos, pero a menudo hay atascos en el camino.' },
      { who: 'A', hanzi: '你坐地铁吗？', pinyin: 'nǐ zuò dìtiě ma?', es: '¿Vas en metro?' },
      { who: 'B', hanzi: '有时候坐，有时候走路。', pinyin: 'yǒushíhou zuò, yǒushíhou zǒulù.', es: 'A veces lo tomo, a veces voy andando.' },
      { who: 'A', hanzi: '你住哪个小区？', pinyin: 'nǐ zhù nǎge xiǎoqū?', es: '¿En qué urbanización vives?' },
      { who: 'B', hanzi: '我住在银行后面的小区。', pinyin: 'wǒ zhù zài yínháng hòumiàn de xiǎoqū.', es: 'Vivo en la urbanización que hay detrás del banco.' },
    ],
  },

  /* ── S-42 Estudios y exámenes (HSK 4) ─────────────────────────────── */
  {
    id: 'dlg-estudios-1',
    sector: 'm35',
    topic: 'Estudios',
    title: 'La tesis y la beca',
    lines: [
      { who: 'A', hanzi: '你明年毕业吗？', pinyin: 'nǐ míngnián bìyè ma?', es: '¿Te gradúas el año que viene?' },
      { who: 'B', hanzi: '是，我在写论文。', pinyin: 'shì, wǒ zài xiě lùnwén.', es: 'Sí, estoy escribiendo la tesis.' },
      { who: 'A', hanzi: '你的专业是什么？', pinyin: 'nǐ de zhuānyè shì shénme?', es: '¿Cuál es tu especialidad?' },
      { who: 'B', hanzi: '我的专业是中文。', pinyin: 'wǒ de zhuānyè shì zhōngwén.', es: 'Mi especialidad es el chino.' },
      { who: 'A', hanzi: '毕业以后你想做什么？', pinyin: 'bìyè yǐhòu nǐ xiǎng zuò shénme?', es: '¿Qué quieres hacer después de graduarte?' },
      { who: 'B', hanzi: '我想读硕士，也想拿奖学金。', pinyin: 'wǒ xiǎng dú shuòshì, yě xiǎng ná jiǎngxuéjīn.', es: 'Quiero hacer el máster y también conseguir una beca.' },
    ],
  },

  /* ── S-43 Salud y cuidados (HSK 4) ────────────────────────────────── */
  {
    id: 'dlg-salud-2',
    sector: 'm36',
    topic: 'Salud',
    title: 'En la enfermería del refugio',
    lines: [
      { who: 'A', hanzi: '你怎么了？', pinyin: 'nǐ zěnme le?', es: '¿Qué te pasa?' },
      { who: 'B', hanzi: '我一直咳嗽，还发烧。', pinyin: 'wǒ yìzhí késou, hái fāshāo.', es: 'No paro de toser y además tengo fiebre.' },
      { who: 'A', hanzi: '你对药过敏吗？', pinyin: 'nǐ duì yào guòmǐn ma?', es: '¿Eres alérgico a la medicina?' },
      { who: 'B', hanzi: '不过敏。需要打针吗？', pinyin: 'bú guòmǐn. xūyào dǎzhēn ma?', es: 'No soy alérgico. ¿Necesito una inyección?' },
      { who: 'A', hanzi: '不用，先吃药，多休息。', pinyin: 'bú yòng, xiān chī yào, duō xiūxi.', es: 'No hace falta; primero toma la medicina y descansa mucho.' },
      { who: 'B', hanzi: '谢谢护士！', pinyin: 'xièxie hùshi!', es: '¡Gracias, enfermera!' },
    ],
  },

  /* ── S-44 Carácter y emociones (HSK 4) ────────────────────────────── */
  {
    id: 'dlg-caracter-1',
    sector: 'm37',
    topic: 'Opiniones',
    title: 'Retrato de un compañero',
    lines: [
      { who: 'A', hanzi: '你觉得他性格怎么样？', pinyin: 'nǐ juéde tā xìnggé zěnmeyàng?', es: '¿Qué te parece su carácter?' },
      { who: 'B', hanzi: '他很幽默，也很有耐心。', pinyin: 'tā hěn yōumò, yě hěn yǒu nàixīn.', es: 'Es muy divertido y tiene mucha paciencia.' },
      { who: 'A', hanzi: '但是他有时候很骄傲。', pinyin: 'dànshì tā yǒushíhou hěn jiāo\'ào.', es: 'Pero a veces es muy arrogante.' },
      { who: 'B', hanzi: '他很自信，不骄傲。', pinyin: 'tā hěn zìxìn, bù jiāo\'ào.', es: 'Tiene confianza en sí mismo, no es arrogante.' },
      { who: 'A', hanzi: '你说得对。', pinyin: 'nǐ shuō de duì.', es: 'Tienes razón.' },
      { who: 'B', hanzi: '谢谢！', pinyin: 'xièxie!', es: '¡Gracias!' },
    ],
  },

  /* ── S-45 Naturaleza y medio ambiente (HSK 4) ─────────────────────── */
  {
    id: 'dlg-medioambiente-1',
    sector: 'm38',
    topic: 'Naturaleza',
    title: 'El aire de la superficie',
    lines: [
      { who: 'A', hanzi: '你觉得这里的空气怎么样？', pinyin: 'nǐ juéde zhèlǐ de kōngqì zěnmeyàng?', es: '¿Qué te parece el aire de aquí?' },
      { who: 'B', hanzi: '不太好，污染很严重。', pinyin: 'bú tài hǎo, wūrǎn hěn yánzhòng.', es: 'No es muy bueno; la contaminación es grave.' },
      { who: 'A', hanzi: '我们应该保护环境。', pinyin: 'wǒmen yīnggāi bǎohù huánjìng.', es: 'Deberíamos proteger el medio ambiente.' },
      { who: 'B', hanzi: '对，还要节约能源。', pinyin: 'duì, hái yào jiéyuē néngyuán.', es: 'Sí, y también ahorrar energía.' },
      { who: 'A', hanzi: '我们可以坐地铁，少开车。', pinyin: 'wǒmen kěyǐ zuò dìtiě, shǎo kāi chē.', es: 'Podemos tomar el metro y conducir menos.' },
      { who: 'B', hanzi: '好主意！为了地球。', pinyin: 'hǎo zhǔyì! wèile dìqiú.', es: '¡Buena idea! Por la Tierra.' },
    ],
  },

  /* ── S-46 Cocina y restaurante (HSK 4) ───────────────────────────── */
  {
    id: 'dlg-cocina-1',
    sector: 'm39',
    topic: 'Comida',
    title: 'En el restaurante del refugio',
    lines: [
      { who: 'A', hanzi: '这个菜味道怎么样？', pinyin: 'zhège cài wèidao zěnmeyàng?', es: '¿Qué tal está este plato?' },
      { who: 'B', hanzi: '很香，但是有点辣。', pinyin: 'hěn xiāng, dànshì yǒudiǎn là.', es: 'Huele muy bien, pero está un poco picante.' },
      { who: 'A', hanzi: '要不要加点醋？', pinyin: 'yào bú yào jiā diǎn cù?', es: '¿Quieres que añada un poco de vinagre?' },
      { who: 'B', hanzi: '好，谢谢。再点一个菜吧。', pinyin: 'hǎo, xièxie. zài diǎn yí ge cài ba.', es: 'Sí, gracias. Pidamos otro plato.' },
      { who: 'A', hanzi: '吃不完可以打包。', pinyin: 'chī bù wán kěyǐ dǎbāo.', es: 'Lo que no nos acabemos lo podemos pedir para llevar.' },
      { who: 'B', hanzi: '好主意！', pinyin: 'hǎo zhǔyì!', es: '¡Buena idea!' },
    ],
  },

  /* ── S-47 Amor y relaciones (HSK 4) ───────────────────────────────── */
  {
    id: 'dlg-amor-1',
    sector: 'm40',
    topic: 'Relaciones',
    title: 'La pareja del refugio',
    lines: [
      { who: 'A', hanzi: '你觉得他们感情怎么样？', pinyin: 'nǐ juéde tāmen gǎnqíng zěnmeyàng?', es: '¿Qué te parece su relación?' },
      { who: 'B', hanzi: '很好，他们很浪漫。', pinyin: 'hěn hǎo, tāmen hěn làngmàn.', es: 'Muy buena; son muy románticos.' },
      { who: 'A', hanzi: '但是有时候也吵架。', pinyin: 'dànshì yǒushíhou yě chǎojià.', es: 'Pero a veces también discuten.' },
      { who: 'B', hanzi: '吵架没关系，重要的是理解和尊重。', pinyin: 'chǎojià méi guānxi, zhòngyào de shì lǐjiě hé zūnzhòng.', es: 'Discutir no importa; lo importante es comprender y respetar.' },
      { who: 'A', hanzi: '对，还有信任。', pinyin: 'duì, hái yǒu xìnrèn.', es: 'Sí, y también confianza.' },
      { who: 'B', hanzi: '他们很快就会和好的。', pinyin: 'tāmen hěn kuài jiù huì héhǎo de.', es: 'Pronto harán las paces.' },
    ],
  },

  /* ── S-48 Dinero y consumo (HSK 4) ────────────────────────────────── */
  {
    id: 'dlg-dinero-1',
    sector: 'm41',
    topic: 'Compras',
    title: 'En la caja del mercado',
    lines: [
      { who: 'A', hanzi: '这个星期有折扣吗？', pinyin: 'zhège xīngqī yǒu zhékòu ma?', es: '¿Hay descuento esta semana?' },
      { who: 'B', hanzi: '有，打八折。', pinyin: 'yǒu, dǎ bā zhé.', es: 'Sí, un 20 % de descuento.' },
      { who: 'A', hanzi: '可以用信用卡吗？', pinyin: 'kěyǐ yòng xìnyòngkǎ ma?', es: '¿Se puede pagar con tarjeta de crédito?' },
      { who: 'B', hanzi: '可以，也可以付现金。', pinyin: 'kěyǐ, yě kěyǐ fù xiànjīn.', es: 'Sí, también puede pagar en efectivo.' },
      { who: 'A', hanzi: '我想省钱，还是付现金吧。', pinyin: 'wǒ xiǎng shěngqián, háishì fù xiànjīn ba.', es: 'Quiero ahorrar; mejor pago en efectivo.' },
      { who: 'B', hanzi: '好，请在这里付款。', pinyin: 'hǎo, qǐng zài zhèlǐ fùkuǎn.', es: 'Bien, pague aquí, por favor.' },
    ],
  },

  /* ── S-49 Viajes y fronteras (HSK 4) ─────────────────────────────── */
  {
    id: 'dlg-viajes-2',
    sector: 'm42',
    topic: 'Viajes',
    title: 'Maletas y aduanas',
    lines: [
      { who: 'A', hanzi: '你的航班是几点的？', pinyin: 'nǐ de hángbān shì jǐ diǎn de?', es: '¿A qué hora es tu vuelo?' },
      { who: 'B', hanzi: '早上八点。你预订酒店了吗？', pinyin: 'zǎoshang bā diǎn. nǐ yùdìng jiǔdiàn le ma?', es: 'A las ocho de la mañana. ¿Has reservado el hotel?' },
      { who: 'A', hanzi: '预订了，在市中心。', pinyin: 'yùdìng le, zài shì zhōngxīn.', es: 'Sí, en el centro.' },
      { who: 'B', hanzi: '太好了。别忘了带签证。', pinyin: 'tài hǎo le. bié wàng le dài qiānzhèng.', es: 'Genial. No olvides llevar el visado.' },
      { who: 'A', hanzi: '放心，行李也整理好了。', pinyin: 'fàngxīn, xíngli yě zhěnglǐ hǎo le.', es: 'Tranquilo, el equipaje también está listo.' },
      { who: 'B', hanzi: '那我们机场见！', pinyin: 'nà wǒmen jīchǎng jiàn!', es: '¡Nos vemos en el aeropuerto!' },
    ],
  },

  /* ── S-50 Familia y etapas de la vida (HSK 4) ─────────────────────── */
  {
    id: 'dlg-familia-2',
    sector: 'm43',
    topic: 'Familia',
    title: 'Los abuelos y la nieta',
    lines: [
      { who: 'A', hanzi: '你父母住在哪里？', pinyin: 'nǐ fùmǔ zhù zài nǎlǐ?', es: '¿Dónde viven tus padres?' },
      { who: 'B', hanzi: '他们住在上海。', pinyin: 'tāmen zhù zài Shànghǎi.', es: 'Viven en Shanghái.' },
      { who: 'A', hanzi: '他们退休了吗？', pinyin: 'tāmen tuìxiū le ma?', es: '¿Se han jubilado?' },
      { who: 'B', hanzi: '退休了，现在在家带孙女。', pinyin: 'tuìxiū le, xiànzài zài jiā dài sūnnǚ.', es: 'Sí, ahora cuidan en casa a su nieta.' },
      { who: 'A', hanzi: '真幸福！', pinyin: 'zhēn xìngfú!', es: '¡Qué felicidad!' },
      { who: 'B', hanzi: '是啊，家人很重要。', pinyin: 'shì a, jiārén hěn zhòngyào.', es: 'Sí, la familia es muy importante.' },
    ],
  },

  /* ── S-51 Ciencia y tecnología (HSK 4) ────────────────────────────── */
  {
    id: 'dlg-tecnologia-1',
    sector: 'm44',
    topic: 'Tecnología',
    title: 'El taller de inventos',
    lines: [
      { who: 'A', hanzi: '你在做什么实验？', pinyin: 'nǐ zài zuò shénme shíyàn?', es: '¿Qué experimento estás haciendo?' },
      { who: 'B', hanzi: '我们在测试一个新的机器人。', pinyin: 'wǒmen zài cèshì yí ge xīn de jīqìrén.', es: 'Estamos probando un robot nuevo.' },
      { who: 'A', hanzi: '是谁发明的？', pinyin: 'shì shéi fāmíng de?', es: '¿Quién lo ha inventado?' },
      { who: 'B', hanzi: '一个年轻的科学家。', pinyin: 'yí ge niánqīng de kēxuéjiā.', es: 'Un científico joven.' },
      { who: 'A', hanzi: '这些数据可靠吗？', pinyin: 'zhèxiē shùjù kěkào ma?', es: '¿Son fiables estos datos?' },
      { who: 'B', hanzi: '还需要更多实验。', pinyin: 'hái xūyào gèng duō shíyàn.', es: 'Hacen falta más experimentos.' },
    ],
  },

  /* ── S-52 Arte y espectáculo (HSK 4) ──────────────────────────────── */
  {
    id: 'dlg-arte-1',
    sector: 'm45',
    topic: 'Cultura',
    title: 'Entradas para el concierto',
    lines: [
      { who: 'A', hanzi: '你喜欢什么艺术？', pinyin: 'nǐ xǐhuan shénme yìshù?', es: '¿Qué arte te gusta?' },
      { who: 'B', hanzi: '我喜欢音乐和电影。', pinyin: 'wǒ xǐhuan yīnyuè hé diànyǐng.', es: 'Me gustan la música y el cine.' },
      { who: 'A', hanzi: '明天有演唱会，你去吗？', pinyin: 'míngtiān yǒu yǎnchànghuì, nǐ qù ma?', es: 'Mañana hay un concierto, ¿vas?' },
      { who: 'B', hanzi: '去！是谁的演唱会？', pinyin: 'qù! shì shéi de yǎnchànghuì?', es: '¡Voy! ¿De quién es el concierto?' },
      { who: 'A', hanzi: '一个很有名的演员。', pinyin: 'yí ge hěn yǒumíng de yǎnyuán.', es: 'De un actor muy famoso.' },
      { who: 'B', hanzi: '太好了，我买票。', pinyin: 'tài hǎo le, wǒ mǎi piào.', es: '¡Genial! Compro las entradas.' },
    ],
  },

  /* ── S-53 Deporte y vida sana (HSK 4) ─────────────────────────────── */
  {
    id: 'dlg-deporte-1',
    sector: 'm46',
    topic: 'Deporte',
    title: 'El partido del mes',
    lines: [
      { who: 'A', hanzi: '你喜欢什么运动？', pinyin: 'nǐ xǐhuan shénme yùndòng?', es: '¿Qué deporte te gusta?' },
      { who: 'B', hanzi: '我喜欢踢足球。', pinyin: 'wǒ xǐhuan tī zúqiú.', es: 'Me gusta jugar al fútbol.' },
      { who: 'A', hanzi: '你们球队有教练吗？', pinyin: 'nǐmen qiúduì yǒu jiàoliàn ma?', es: '¿Vuestro equipo tiene entrenador?' },
      { who: 'B', hanzi: '有，他很严格。', pinyin: 'yǒu, tā hěn yángé.', es: 'Sí, es muy estricto.' },
      { who: 'A', hanzi: '下个月有比赛，你来吗？', pinyin: 'xià ge yuè yǒu bǐsài, nǐ lái ma?', es: 'El mes que viene hay partido, ¿vienes?' },
      { who: 'B', hanzi: '一定来！我要坚持锻炼。', pinyin: 'yídìng lái! wǒ yào jiānchí duànliàn.', es: '¡Seguro que vengo! Quiero mantener el entrenamiento.' },
    ],
  },

  /* ── S-54 Lengua y aprendizaje (HSK 4) ────────────────────────────── */
  {
    id: 'dlg-idiomas-1',
    sector: 'm47',
    topic: 'Estudios',
    title: 'Métodos de estudio',
    lines: [
      { who: 'A', hanzi: '你学汉语多久了？', pinyin: 'nǐ xué hànyǔ duō jiǔ le?', es: '¿Cuánto tiempo llevas estudiando chino?' },
      { who: 'B', hanzi: '一年了，但是口语还不好。', pinyin: 'yì nián le, dànshì kǒuyǔ hái bù hǎo.', es: 'Un año, pero mi expresión oral aún no es buena.' },
      { who: 'A', hanzi: '你每天阅读吗？', pinyin: 'nǐ měitiān yuèdú ma?', es: '¿Lees todos los días?' },
      { who: 'B', hanzi: '读，我的词汇进步很大。', pinyin: 'dú, wǒ de cíhuì jìnbù hěn dà.', es: 'Sí, mi vocabulario ha mejorado mucho.' },
      { who: 'A', hanzi: '遇到生词要查词典。', pinyin: 'yùdào shēngcí yào chá cídiǎn.', es: 'Cuando encuentres palabras nuevas, consulta el diccionario.' },
      { who: 'B', hanzi: '好，谢谢你！', pinyin: 'hǎo, xièxie nǐ!', es: 'Vale, ¡gracias!' },
    ],
  },

  /* ── S-55 Culturas y costumbres (HSK 4) ───────────────────────────── */
  {
    id: 'dlg-cultura-1',
    sector: 'm48',
    topic: 'Cultura',
    title: 'Costumbres del Año Nuevo',
    lines: [
      { who: 'A', hanzi: '你了解中国文化吗？', pinyin: 'nǐ liǎojiě zhōngguó wénhuà ma?', es: '¿Conoces la cultura china?' },
      { who: 'B', hanzi: '了解一点，传统很有意思。', pinyin: 'liǎojiě yìdiǎn, chuántǒng hěn yǒu yìsi.', es: 'Un poco; la tradición es muy interesante.' },
      { who: 'A', hanzi: '这里有什么风俗？', pinyin: 'zhèlǐ yǒu shénme fēngsú?', es: '¿Qué costumbres hay aquí?' },
      { who: 'B', hanzi: '春节要一起吃饭。', pinyin: 'chūnjié yào yìqǐ chīfàn.', es: 'En el Año Nuevo hay que comer juntos.' },
      { who: 'A', hanzi: '外国游客也要注意礼仪。', pinyin: 'wàiguó yóukè yě yào zhùyì lǐyí.', es: 'Los turistas extranjeros también deben cuidar la etiqueta.' },
      { who: 'B', hanzi: '对，尊重最重要。', pinyin: 'duì, zūnzhòng zuì zhòngyào.', es: 'Sí, el respeto es lo más importante.' },
    ],
  },

  /* ── S-56 Ley y derechos (HSK 4) ──────────────────────────────────── */
  {
    id: 'dlg-ley-1',
    sector: 'm49',
    topic: 'Sociedad',
    title: 'Normas de la superficie',
    lines: [
      { who: 'A', hanzi: '你知道这里的法律吗？', pinyin: 'nǐ zhīdào zhèlǐ de fǎlǜ ma?', es: '¿Conoces las leyes de aquí?' },
      { who: 'B', hanzi: '知道一点，规则很严格。', pinyin: 'zhīdào yìdiǎn, guīzé hěn yángé.', es: 'Un poco; las normas son muy estrictas.' },
      { who: 'A', hanzi: '在公共场所不能吸烟。', pinyin: 'zài gōnggòng chǎngsuǒ bù néng xīyān.', es: 'No se puede fumar en lugares públicos.' },
      { who: 'B', hanzi: '这是法律还是规则？', pinyin: 'zhè shì fǎlǜ háishì guīzé?', es: '¿Es una ley o una norma?' },
      { who: 'A', hanzi: '是法律，违法要罚款。', pinyin: 'shì fǎlǜ, wéifǎ yào fákuǎn.', es: 'Es una ley; si la infringes, hay multa.' },
      { who: 'B', hanzi: '明白了，安全第一。', pinyin: 'míngbai le, ānquán dì yī.', es: 'Entendido: la seguridad es lo primero.' },
    ],
  },

  /* ── S-57 Política y sociedad (HSK 4) ─────────────────────────────── */
  {
    id: 'dlg-politica-1',
    sector: 'm50',
    topic: 'Sociedad',
    title: 'Día de elecciones',
    lines: [
      { who: 'A', hanzi: '你关心政治吗？', pinyin: 'nǐ guānxīn zhèngzhì ma?', es: '¿Te interesa la política?' },
      { who: 'B', hanzi: '关心一点，经济最重要。', pinyin: 'guānxīn yìdiǎn, jīngjì zuì zhòngyào.', es: 'Un poco; la economía es lo más importante.' },
      { who: 'A', hanzi: '这次选举你会投票吗？', pinyin: 'zhè cì xuǎnjǔ nǐ huì tóupiào ma?', es: '¿Vas a votar en estas elecciones?' },
      { who: 'B', hanzi: '会，每个公民都应该投票。', pinyin: 'huì, měi ge gōngmín dōu yīnggāi tóupiào.', es: 'Sí, todo ciudadano debería votar.' },
      { who: 'A', hanzi: '你觉得新政策怎么样？', pinyin: 'nǐ juéde xīn zhèngcè zěnmeyàng?', es: '¿Qué te parece la nueva política?' },
      { who: 'B', hanzi: '对农村很好。', pinyin: 'duì nóngcūn hěn hǎo.', es: 'Es muy buena para el campo.' },
    ],
  },

  /* ── S-58 Medios y noticias (HSK 4) ───────────────────────────────── */
  {
    id: 'dlg-medios-1',
    sector: 'm51',
    topic: 'Actualidad',
    title: 'La noticia del día',
    lines: [
      { who: 'A', hanzi: '你今天看新闻了吗？', pinyin: 'nǐ jīntiān kàn xīnwén le ma?', es: '¿Has visto las noticias hoy?' },
      { who: 'B', hanzi: '看了，有一条重要的消息。', pinyin: 'kàn le, yǒu yì tiáo zhòngyào de xiāoxi.', es: 'Sí, hay una noticia importante.' },
      { who: 'A', hanzi: '是记者采访市长的报道吗？', pinyin: 'shì jìzhě cǎifǎng shìzhǎng de bàodào ma?', es: '¿Es el reportaje del periodista entrevistando al alcalde?' },
      { who: 'B', hanzi: '对，他谈了新政策。', pinyin: 'duì, tā tán le xīn zhèngcè.', es: 'Sí, habló de la nueva política.' },
      { who: 'A', hanzi: '媒体影响很大。', pinyin: 'méitǐ yǐngxiǎng hěn dà.', es: 'Los medios tienen mucha influencia.' },
      { who: 'B', hanzi: '所以我们不能全信。', pinyin: 'suǒyǐ wǒmen bù néng quán xìn.', es: 'Por eso no podemos creérnoslo todo.' },
    ],
  },

  /* ── S-59 Auditoría del nivel 4 (HSK 4) ───────────────────────────── */
  {
    id: 'dlg-nivel4-1',
    sector: 'm52',
    topic: 'Balance',
    title: 'Balance del piloto',
    lines: [
      { who: 'A', hanzi: '你觉得这一年怎么样？', pinyin: 'nǐ juéde zhè yì nián zěnmeyàng?', es: '¿Qué tal te ha ido este año?' },
      { who: 'B', hanzi: '很累，但是有很多进步。', pinyin: 'hěn lèi, dànshì yǒu hěn duō jìnbù.', es: 'Cansado, pero he progresado mucho.' },
      { who: 'A', hanzi: '你最喜欢哪个部分？', pinyin: 'nǐ zuì xǐhuan nǎ ge bùfen?', es: '¿Qué parte te ha gustado más?' },
      { who: 'B', hanzi: '文化和艺术。', pinyin: 'wénhuà hé yìshù.', es: 'La cultura y el arte.' },
      { who: 'A', hanzi: '明年有什么计划？', pinyin: 'míngnián yǒu shénme jìhuà?', es: '¿Qué planes tienes para el año que viene?' },
      { who: 'B', hanzi: '继续学习，坚持复习。', pinyin: 'jìxù xuéxí, jiānchí fùxí.', es: 'Seguir estudiando y mantener el repaso.' },
    ],
  },

  /* ── S-60 Emergencias y desastres (HSK 4) ─────────────────────────── */
  {
    id: 'dlg-emergencia-1',
    sector: 'm53',
    topic: 'Emergencias',
    title: 'Un accidente en la superficie',
    lines: [
      { who: 'A', hanzi: '你听说了吗？前面发生事故了。', pinyin: 'nǐ tīngshuō le ma? qiánmiàn fāshēng shìgù le.', es: '¿Te has enterado? Ha habido un accidente más adelante.' },
      { who: 'B', hanzi: '严重吗？需要报警吗？', pinyin: 'yánzhòng ma? xūyào bàojǐng ma?', es: '¿Es grave? ¿Hace falta llamar a la policía?' },
      { who: 'A', hanzi: '已经报警了，有人受伤。', pinyin: 'yǐjīng bàojǐng le, yǒu rén shòushāng.', es: 'Ya han llamado; hay un herido.' },
      { who: 'B', hanzi: '我们不要靠近，很危险。', pinyin: 'wǒmen bú yào kàojìn, hěn wēixiǎn.', es: 'No nos acerquemos, es peligroso.' },
      { who: 'A', hanzi: '消防员和救护车来了。', pinyin: 'xiāofángyuán hé jiùhùchē lái le.', es: 'Han llegado los bomberos y la ambulancia.' },
      { who: 'B', hanzi: '好，我们保持安全距离。', pinyin: 'hǎo, wǒmen bǎochí ānquán jùlí.', es: 'Bien, mantengamos una distancia segura.' },
    ],
  },

  /* ── S-61 Vida digital (HSK 4) ────────────────────────────────────── */
  {
    id: 'dlg-digital-1',
    sector: 'm54',
    topic: 'Tecnología',
    title: 'Problemas de conexión',
    lines: [
      { who: 'A', hanzi: '这个应用怎么用？', pinyin: 'zhège yìngyòng zěnme yòng?', es: '¿Cómo se usa esta aplicación?' },
      { who: 'B', hanzi: '先下载，然后注册账号。', pinyin: 'xiān xiàzài, ránhòu zhùcè zhànghào.', es: 'Primero se descarga y luego se registra la cuenta.' },
      { who: 'A', hanzi: '需要密码吗？', pinyin: 'xūyào mìmǎ ma?', es: '¿Hace falta contraseña?' },
      { who: 'B', hanzi: '需要，密码要长一点。', pinyin: 'xūyào, mìmǎ yào cháng yìdiǎn.', es: 'Sí, la contraseña debe ser algo más larga.' },
      { who: 'A', hanzi: '我的手机没电了。', pinyin: 'wǒ de shǒujī méi diàn le.', es: 'Mi móvil se ha quedado sin batería.' },
      { who: 'B', hanzi: '这里有充电器，也可以扫二维码。', pinyin: 'zhèlǐ yǒu chōngdiànqì, yě kěyǐ sǎo èrwéimǎ.', es: 'Aquí hay cargador; también puedes escanear el QR.' },
    ],
  },

  /* ── S-62 Alimentación y dieta (HSK 4) ────────────────────────────── */
  {
    id: 'dlg-dieta-1',
    sector: 'm55',
    topic: 'Comida',
    title: 'Una dieta sana',
    lines: [
      { who: 'A', hanzi: '你的饮食怎么样？', pinyin: 'nǐ de yǐnshí zěnmeyàng?', es: '¿Cómo es tu alimentación?' },
      { who: 'B', hanzi: '还可以，我不常吃零食。', pinyin: 'hái kěyǐ, wǒ bù cháng chī língshí.', es: 'No está mal; no suelo comer snacks.' },
      { who: 'A', hanzi: '早餐吃什么？', pinyin: 'zǎocān chī shénme?', es: '¿Qué desayunas?' },
      { who: 'B', hanzi: '鸡蛋和牛奶，有很多蛋白质。', pinyin: 'jīdàn hé niúnǎi, yǒu hěn duō dànbáizhì.', es: 'Huevo y leche; mucha proteína.' },
      { who: 'A', hanzi: '我也想吃素减肥。', pinyin: 'wǒ yě xiǎng chī sù jiǎnféi.', es: 'Yo también quiero comer vegetariano para adelgazar.' },
      { who: 'B', hanzi: '多吃水果，少吃甜的。', pinyin: 'duō chī shuǐguǒ, shǎo chī tián de.', es: 'Come más fruta y menos dulce.' },
    ],
  },

  /* ── S-63 Trámites y oficinas (HSK 4) ─────────────────────────────── */
  {
    id: 'dlg-tramites-1',
    sector: 'm56',
    topic: 'Gestiones',
    title: 'En la ventanilla',
    lines: [
      { who: 'A', hanzi: '您好，我要寄一封信。', pinyin: 'nín hǎo, wǒ yào jì yì fēng xìn.', es: 'Hola, quiero enviar una carta.' },
      { who: 'B', hanzi: '请买邮票，贴在这个信封上。', pinyin: 'qǐng mǎi yóupiào, tiē zài zhège xìnfēng shang.', es: 'Compre un sello y péguelo en este sobre.' },
      { who: 'A', hanzi: '好的。我还想取款。', pinyin: 'hǎo de. wǒ hái xiǎng qǔkuǎn.', es: 'Vale. También quiero sacar dinero.' },
      { who: 'B', hanzi: '取款请去银行的三号窗口。', pinyin: 'qǔkuǎn qǐng qù yínháng de sān hào chuāngkǒu.', es: 'Para sacar dinero, vaya a la ventanilla tres del banco.' },
      { who: 'A', hanzi: '需要填表格吗？', pinyin: 'xūyào tián biǎogé ma?', es: '¿Hace falta rellenar un formulario?' },
      { who: 'B', hanzi: '需要出示身份证，然后签字。', pinyin: 'xūyào chūshì shēnfènzhèng, ránhòu qiānzì.', es: 'Hay que mostrar el carné y luego firmar.' },
    ],
  },

  /* ── S-64 Banca e inversión (HSK 4) ───────────────────────────────── */
  {
    id: 'dlg-banco-1',
    sector: 'm57',
    topic: 'Finanzas',
    title: 'Conversación de sobremesa',
    lines: [
      { who: 'A', hanzi: '你平时怎么理财？', pinyin: 'nǐ píngshí zěnme lǐcái?', es: '¿Cómo gestionas tus finanzas normalmente?' },
      { who: 'B', hanzi: '一半存款，一半基金。', pinyin: 'yí bàn cúnkuǎn, yí bàn jījīn.', es: 'Mitad depósito, mitad fondo.' },
      { who: 'A', hanzi: '为什么不买股票？', pinyin: 'wèishénme bù mǎi gǔpiào?', es: '¿Por qué no compras acciones?' },
      { who: 'B', hanzi: '风险太大，我怕亏钱。', pinyin: 'fēngxiǎn tài dà, wǒ pà kuīqián.', es: 'El riesgo es demasiado alto; me da miedo perder dinero.' },
      { who: 'A', hanzi: '我贷款买了房子。', pinyin: 'wǒ dàikuǎn mǎi le fángzi.', es: 'Yo pedí un préstamo para comprar casa.' },
      { who: 'B', hanzi: '只要利息不高，没问题。', pinyin: 'zhǐyào lìxī bù gāo, méi wèntí.', es: 'Mientras el interés no sea alto, no hay problema.' },
    ],
  },

  /* ── S-65 Construcción y oficios (HSK 4) ──────────────────────────── */
  {
    id: 'dlg-obra-1',
    sector: 'm58',
    topic: 'Trabajo',
    title: 'Presupuesto de reforma',
    lines: [
      { who: 'A', hanzi: '我想装修厨房。', pinyin: 'wǒ xiǎng zhuāngxiū chúfáng.', es: 'Quiero reformar la cocina.' },
      { who: 'B', hanzi: '这个工程要多少钱？', pinyin: 'zhège gōngchéng yào duōshao qián?', es: '¿Cuánto cuesta esta obra?' },
      { who: 'A', hanzi: '先要设计，还要买材料。', pinyin: 'xiān yào shèjì, hái yào mǎi cáiliào.', es: 'Primero hace falta el diseño y también comprar los materiales.' },
      { who: 'B', hanzi: '工人什么时候来？', pinyin: 'gōngrén shénme shíhou lái?', es: '¿Cuándo vienen los obreros?' },
      { who: 'A', hanzi: '下周一。水管和电都要安装。', pinyin: 'xià zhōu yī. shuǐguǎn hé diàn dōu yào ānzhuāng.', es: 'El lunes que viene. Hay que instalar tuberías y electricidad.' },
      { who: 'B', hanzi: '需要我帮你修理门吗？', pinyin: 'xūyào wǒ bāng nǐ xiūlǐ mén ma?', es: '¿Quieres que te arregle la puerta?' },
    ],
  },

  /* ── S-66 Servicios de barrio (HSK 4) ─────────────────────────────── */
  {
    id: 'dlg-barrio-1',
    sector: 'm59',
    topic: 'Barrio',
    title: 'Un día de recados',
    lines: [
      { who: 'A', hanzi: '这附近有理发店吗？', pinyin: 'zhè fùjìn yǒu lǐfàdiàn ma?', es: '¿Hay una peluquería cerca?' },
      { who: 'B', hanzi: '有，旁边还有裁缝。', pinyin: 'yǒu, pángbiān hái yǒu cáifeng.', es: 'Sí, y al lado también hay una costurera.' },
      { who: 'A', hanzi: '太好了，我想缝一下外套。', pinyin: 'tài hǎo le, wǒ xiǎng féng yíxià wàitào.', es: 'Genial, quiero coser un poco el abrigo.' },
      { who: 'B', hanzi: '我的锁坏了，得去维修。', pinyin: 'wǒ de suǒ huài le, děi qù wéixiū.', es: 'Mi cerradura está rota; tengo que repararla.' },
      { who: 'A', hanzi: '别忘了带钥匙。', pinyin: 'bié wàng le dài yàoshi.', es: 'No olvides llevar las llaves.' },
      { who: 'B', hanzi: '放心，都在包里。', pinyin: 'fàngxīn, dōu zài bāo li.', es: 'Tranquilo, están todas en la bolsa.' },
    ],
  },

  /* ── S-67 Reciclaje y residuos (HSK 4) ────────────────────────────── */
  {
    id: 'dlg-reciclaje-1',
    sector: 'm60',
    topic: 'Medio ambiente',
    title: 'Cuatro contenedores',
    lines: [
      { who: 'A', hanzi: '这个垃圾桶是放什么的？', pinyin: 'zhège lājītǒng shì fàng shénme de?', es: '¿Para qué es este cubo de basura?' },
      { who: 'B', hanzi: '放塑料和金属。', pinyin: 'fàng sùliào hé jīnshǔ.', es: 'Para plástico y metal.' },
      { who: 'A', hanzi: '玻璃瓶呢？', pinyin: 'bōli píng ne?', es: '¿Y las botellas de vidrio?' },
      { who: 'B', hanzi: '玻璃放在左边那个。', pinyin: 'bōli fàng zài zuǒbiān nàge.', es: 'El vidrio va en el de la izquierda.' },
      { who: 'A', hanzi: '纸张也要分类吗？', pinyin: 'zhǐzhāng yě yào fēnlei ma?', es: '¿El papel también hay que separarlo?' },
      { who: 'B', hanzi: '要，这样才可以回收。', pinyin: 'yào, zhèyàng cái kěyǐ huíshōu.', es: 'Sí, así se puede reciclar.' },
    ],
  },

  /* ── S-68 Comunidad y convivencia (HSK 4) ─────────────────────────── */
  {
    id: 'dlg-comunidad-1',
    sector: 'm61',
    topic: 'Barrio',
    title: 'Reunión de vecinos',
    lines: [
      { who: 'A', hanzi: '社区明天开会，你参与吗？', pinyin: 'shèqū míngtiān kāihuì, nǐ cānyù ma?', es: 'La comunidad se reúne mañana, ¿participas?' },
      { who: 'B', hanzi: '参与，听说有矛盾。', pinyin: 'cānyù, tīngshuō yǒu máodùn.', es: 'Sí, he oído que hay un conflicto.' },
      { who: 'A', hanzi: '邻居们不满意公共环境。', pinyin: 'línjūmen bù mǎnyì gōnggòng huánjìng.', es: 'Los vecinos no están contentos con el espacio público.' },
      { who: 'B', hanzi: '沟通一下就好了。', pinyin: 'gōutōng yíxià jiù hǎo le.', es: 'Con hablarlo se arregla.' },
      { who: 'A', hanzi: '我们可以做志愿者。', pinyin: 'wǒmen kěyǐ zuò zhìyuànzhě.', es: 'Podemos ser voluntarios.' },
      { who: 'B', hanzi: '好，一起想办法。', pinyin: 'hǎo, yìqǐ xiǎng bànfǎ.', es: 'Vale, pensemos juntos una solución.' },
    ],
  },

  /* ── S-69 Agricultura y campo (HSK 4) ─────────────────────────────── */
  {
    id: 'dlg-campo-1',
    sector: 'm62',
    topic: 'Campo',
    title: 'La granja del refugio',
    lines: [
      { who: 'A', hanzi: '这片土地种什么？', pinyin: 'zhè piàn tǔdì zhòng shénme?', es: '¿Qué se cultiva en esta tierra?' },
      { who: 'B', hanzi: '种水稻和蔬菜。', pinyin: 'zhòng shuǐdào hé shūcài.', es: 'Arroz y verduras.' },
      { who: 'A', hanzi: '需要灌溉吗？', pinyin: 'xūyào guàngài ma?', es: '¿Hace falta irrigación?' },
      { who: 'B', hanzi: '需要，水不够。', pinyin: 'xūyào, shuǐ bú gòu.', es: 'Sí, no hay bastante agua.' },
      { who: 'A', hanzi: '农民们辛苦了。', pinyin: 'nóngmínmen xīnkǔ le.', es: 'Los campesinos se han esforzado mucho.' },
      { who: 'B', hanzi: '秋天一定有好收获。', pinyin: 'qiūtiān yídìng yǒu hǎo shōuhuò.', es: 'En otoño seguro que habrá una buena cosecha.' },
    ],
  },

  /* ── S-70 Cine y televisión (HSK 4) ───────────────────────────────── */
  {
    id: 'dlg-cine-1',
    sector: 'm63',
    topic: 'Cultura',
    title: '¿Vemos una película?',
    lines: [
      { who: 'A', hanzi: '今晚我们看电影吧。', pinyin: 'jīnwǎn wǒmen kàn diànyǐng ba.', es: 'Esta noche vamos al cine.' },
      { who: 'B', hanzi: '哪部电影？', pinyin: 'nǎ bù diànyǐng?', es: '¿Qué película?' },
      { who: 'A', hanzi: '一部新上映的，票房很高。', pinyin: 'yí bù xīn shàngyìng de, piàofáng hěn gāo.', es: 'Una recién estrenada, con mucha taquilla.' },
      { who: 'B', hanzi: '剧情怎么样？有字幕吗？', pinyin: 'jùqíng zěnmeyàng? yǒu zìmù ma?', es: '¿Qué tal la trama? ¿Tiene subtítulos?' },
      { who: 'A', hanzi: '有中文字幕，主角演得很好。', pinyin: 'yǒu zhōngwén zìmù, zhǔjué yǎn de hěn hǎo.', es: 'Tiene subtítulos en chino; el protagonista actúa muy bien.' },
      { who: 'B', hanzi: '好，快去买票！', pinyin: 'hǎo, kuài qù mǎi piào!', es: 'Vale, ¡vamos a comprar las entradas!' },
    ],
  },

  /* ── S-71 Empresa y emprendimiento (HSK 4) ────────────────────────── */
  {
    id: 'dlg-empresa-1',
    sector: 'm64',
    topic: 'Trabajo',
    title: 'Presentar un proyecto',
    lines: [
      { who: 'A', hanzi: '你们的新项目怎么样？', pinyin: 'nǐmen de xīn xiàngmù zěnmeyàng?', es: '¿Qué tal vuestro nuevo proyecto?' },
      { who: 'B', hanzi: '目标很清楚，团队很好。', pinyin: 'mùbiāo hěn qīngchu, tuánduì hěn hǎo.', es: 'El objetivo está claro y el equipo es bueno.' },
      { who: 'A', hanzi: '市场竞争力强吗？', pinyin: 'shìchǎng jìngzhēng lì qiáng ma?', es: '¿Es fuerte la competitividad en el mercado?' },
      { who: 'B', hanzi: '强，我们有新品牌。', pinyin: 'qiáng, wǒmen yǒu xīn pǐnpái.', es: 'Sí, tenemos una marca nueva.' },
      { who: 'A', hanzi: '客户会喜欢吗？', pinyin: 'kèhù huì xǐhuan ma?', es: '¿Les gustará a los clientes?' },
      { who: 'B', hanzi: '会的，合作也很顺利。', pinyin: 'huì de, hézuò yě hěn shùnlì.', es: 'Sí, y la colaboración también va bien.' },
    ],
  },

  /* ── S-72 Bienestar y salud mental (HSK 4) ────────────────────────── */
  {
    id: 'dlg-bienestar-1',
    sector: 'm65',
    topic: 'Bienestar',
    title: 'Una charla tranquila',
    lines: [
      { who: 'A', hanzi: '你最近心情怎么样？', pinyin: 'nǐ zuìjìn xīnqíng zěnmeyàng?', es: '¿Qué tal tu ánimo últimamente?' },
      { who: 'B', hanzi: '有点焦虑，晚上常失眠。', pinyin: 'yǒudiǎn jiāolǜ, wǎnshang cháng shīmián.', es: 'Algo ansioso; por la noche a menudo tengo insomnio.' },
      { who: 'A', hanzi: '工作压力太大了吧？', pinyin: 'gōngzuò yālì tài dà le ba?', es: '¿Demasiada presión en el trabajo, verdad?' },
      { who: 'B', hanzi: '可能是，我不知道怎么办。', pinyin: 'kěnéng shì, wǒ bù zhīdào zěnme bàn.', es: 'Puede ser; no sé qué hacer.' },
      { who: 'A', hanzi: '试试冥想和深呼吸。', pinyin: 'shìshi míngxiǎng hé shēnhūxī.', es: 'Prueba la meditación y la respiración profunda.' },
      { who: 'B', hanzi: '好，我也去看看心理医生。', pinyin: 'hǎo, wǒ yě qù kànkan xīnlǐ yīshēng.', es: 'Vale, también iré a ver al psicólogo.' },
    ],
  },

  /* ── S-73 Auditoría de la oleada 2 (HSK 4) ────────────────────────── */
  {
    id: 'dlg-oleada2-1',
    sector: 'm66',
    topic: 'Balance',
    title: 'Revisión de la oleada',
    lines: [
      { who: 'A', hanzi: '这一段时间你学了什么？', pinyin: 'zhè yí duàn shíjiān nǐ xué le shénme?', es: '¿Qué has aprendido en este tiempo?' },
      { who: 'B', hanzi: '很多实用的词，比如理财和急救。', pinyin: 'hěn duō shíyòng de cí, bǐrú lǐcái hé jíjiù.', es: 'Muchas palabras prácticas, como finanzas y primeros auxilios.' },
      { who: 'A', hanzi: '哪个最难？', pinyin: 'nǎ ge zuì nán?', es: '¿Cuál es el más difícil?' },
      { who: 'B', hanzi: '金融方面的词。', pinyin: 'jīnróng fāngmiàn de cí.', es: 'Las palabras de finanzas.' },
      { who: 'A', hanzi: '多复习就好了。', pinyin: 'duō fùxí jiù hǎo le.', es: 'Con repasar más basta.' },
      { who: 'B', hanzi: '对，坚持就是胜利。', pinyin: 'duì, jiānchí jiù shì shènglì.', es: 'Sí, la constancia es la victoria.' },
    ],
  },

  /* ── S-74 La casa y el alquiler (HSK 3.0 L4 oficial) ──────────────── */
  {
    id: 'dlg-casa-1',
    sector: 'm67',
    topic: 'Vivienda',
    title: 'Ver un piso en alquiler',
    lines: [
      { who: 'A', hanzi: '你想租什么样的房子？', pinyin: 'nǐ xiǎng zū shénme yàng de fángzi?', es: '¿Qué tipo de casa quieres alquilar?' },
      { who: 'B', hanzi: '我想租客厅大的。', pinyin: 'wǒ xiǎng zū kètīng dà de.', es: 'Quiero alquilar una con un salón grande.' },
      { who: 'A', hanzi: '房租贵吗？', pinyin: 'fángzū guì ma?', es: '¿El alquiler es caro?' },
      { who: 'B', hanzi: '不贵，房东也很好。', pinyin: 'bú guì, fángdōng yě hěn hǎo.', es: 'No es caro, y el casero también es muy bueno.' },
      { who: 'A', hanzi: '房子里有家具吗？', pinyin: 'fángzi li yǒu jiājù ma?', es: '¿La casa tiene muebles?' },
      { who: 'B', hanzi: '有，还有窗和镜子。', pinyin: 'yǒu, hái yǒu chuāng hé jìngzi.', es: 'Sí, y también ventana y espejo.' },
    ],
  },
  ...BATCH1_DIALOGUES,
  ...BATCH2_DIALOGUES,
  ...BATCH3_DIALOGUES,
  ...BATCH4_DIALOGUES,
  ...BATCH5_DIALOGUES,
  ...BATCH6_DIALOGUES,
]

/** Diálogos desbloqueados: los del sector completado (todas sus lecciones) */
export function unlockedDialogues(completedLessonIds: string[]): Dialogue[] {
  return DIALOGUES.filter((d) => {
    const sectorLessons = modules.find((m) => m.id === d.sector)?.lessons ?? []
    return sectorLessons.length > 0 && sectorLessons.every((l) => completedLessonIds.includes(l.id))
  })
}

/** Diálogos agrupados por tema (para la parrilla de la Radio) */
export function dialoguesByTopic(dialogues: Dialogue[]): Map<string, Dialogue[]> {
  const map = new Map<string, Dialogue[]>()
  for (const d of dialogues) {
    const list = map.get(d.topic) ?? []
    list.push(d)
    map.set(d.topic, list)
  }
  return map
}
