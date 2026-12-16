import type { Dialogue } from '../types/content'

/** Diálogos de la Radio para el lote acelerado 5 (m128–m142, S-135..S-149). */
export const BATCH5_DIALOGUES: Dialogue[] = [
  {
    id: 'dlg-b5-frio-1',
    sector: 'm128',
    topic: 'Vida diaria',
    title: 'Día de frío',
    lines: [
      { who: 'A', hanzi: '差点儿忘了，零下很冷。', pinyin: 'chàdiǎnr wàng le, língxià hěn lěng.', es: 'Casi lo olvido; bajo cero hace mucho frío.' },
      { who: 'B', hanzi: '十字路口熟，别躺着。', pinyin: 'shízì lùkǒu shú, bié tǎng zhe.', es: 'Conozco el cruce; no te quedes tumbado.' },
      { who: 'A', hanzi: '这趟活儿干完再开玩笑。', pinyin: 'zhè tàng huór gàn wán zài kāi wánxiào.', es: 'Cuando acabemos esta faena, bromeamos.' },
    ],
  },
  {
    id: 'dlg-b5-salud-1',
    sector: 'm129',
    topic: 'Salud',
    title: 'Revisión médica',
    lines: [
      { who: 'A', hanzi: '我们讨论体检特点。', pinyin: 'wǒmen tǎolùn tǐjiǎn tèdiǎn.', es: 'Comentamos las características de la revisión médica.' },
      { who: 'B', hanzi: '医生提醒提前填写。', pinyin: 'yīshēng tíxǐng tíqián tiánxiě.', es: 'El médico recuerda rellenar con antelación.' },
      { who: 'A', hanzi: '他提出条件，提供帮助。', pinyin: 'tā tíchū tiáojiàn, tígōng bāngzhù.', es: 'Él plantea condiciones y ofrece ayuda.' },
    ],
  },
  {
    id: 'dlg-b5-parking-1',
    sector: 'm130',
    topic: 'Ciudad',
    title: 'Aparcar y esperar',
    lines: [
      { who: 'A', hanzi: '通知填写，测体温。', pinyin: 'tōngzhī tiánxiě, cè tǐwēn.', es: 'Aviso: rellenar y medir la temperatura.' },
      { who: 'B', hanzi: '停车场停车，停止聊天。', pinyin: 'tíngchēchǎng tíngchē, tíngzhǐ liáotiān.', es: 'Aparca en el parking y deja de charlar.' },
      { who: 'A', hanzi: '听众说不通，很讨厌。', pinyin: 'tīngzhòng shuō bù tōng, hěn tǎoyàn.', es: 'La audiencia dice que no se entiende; es molesto.' },
    ],
  },
  {
    id: 'dlg-b5-dolor-1',
    sector: 'm131',
    topic: 'Salud',
    title: 'Dolor de cabeza',
    lines: [
      { who: 'A', hanzi: '同样痛，头痛厉害。', pinyin: 'tóngyàng tòng, tóutòng lìhai.', es: 'Igual de doloroso; el dolor de cabeza es fuerte.' },
      { who: 'B', hanzi: '看图片，土里有个桶。', pinyin: 'kàn túpiàn, tǔ li yǒu ge tǒng.', es: 'Mira la foto: hay un cubo en la tierra.' },
      { who: 'A', hanzi: '同时推图，童年回忆。', pinyin: 'tóngshí tuī tú, tóngnián huíyì.', es: 'A la vez muevo la imagen: recuerdos de infancia.' },
    ],
  },
  {
    id: 'dlg-b5-compra-1',
    sector: 'm132',
    topic: 'Vida diaria',
    title: 'Compras y noche',
    lines: [
      { who: 'A', hanzi: '网购外套，推迟快递。', pinyin: 'wǎnggòu wàitào, tuīchí kuàidì.', es: 'Compra online el abrigo; retrasa el paquete.' },
      { who: 'B', hanzi: '推出新款，脱袜子休息。', pinyin: 'tuīchū xīnkuǎn, tuō wàzi xiūxi.', es: 'Lanzan modelo nuevo; quítate los calcetines y descansa.' },
      { who: 'A', hanzi: '完全好了，外出吃晚餐。', pinyin: 'wánquán hǎo le, wàichū chī wǎncān.', es: 'Ya está todo bien; salimos a cenar.' },
    ],
  },
  {
    id: 'dlg-b5-red-1',
    sector: 'm133',
    topic: 'Tecnología',
    title: 'Sitios web',
    lines: [
      { who: 'A', hanzi: '网页网址往往很长。', pinyin: 'wǎngyè wǎngzhǐ wǎngwǎng hěn cháng.', es: 'Las direcciones web suelen ser muy largas.' },
      { who: 'B', hanzi: '网友为卫生写文章。', pinyin: 'wǎngyǒu wèi wèishēng xiě wénzhāng.', es: 'Un internauta escribe un artículo sobre higiene.' },
      { who: 'A', hanzi: '文件里文字有味。', pinyin: 'wénjiàn li wénzì yǒu wèi.', es: 'El texto del documento tiene sabor.' },
    ],
  },
  {
    id: 'dlg-b5-comida-1',
    sector: 'm134',
    topic: 'Comida',
    title: 'Almuerzo y tomates',
    lines: [
      { who: 'A', hanzi: '闻香味，吃午餐。', pinyin: 'wén xiāngwèi, chī wǔcān.', es: 'Huele el aroma y come el almuerzo.' },
      { who: 'B', hanzi: '西部西红柿无污染。', pinyin: 'xībù xīhóngshì wú wūrǎn.', es: 'Los tomates del oeste no tienen contaminación.' },
      { who: 'A', hanzi: '无论多忙，无法吸这烟。', pinyin: 'wúlùn duō máng, wúfǎ xī zhè yān.', es: 'No importa cuán ocupado, no se puede fumar esto.' },
    ],
  },
  {
    id: 'dlg-b5-tienda-1',
    sector: 'm135',
    topic: 'Compras',
    title: 'Flores y tienda',
    lines: [
      { who: 'A', hanzi: '鲜花吸引细心顾客。', pinyin: 'xiānhuā xīyǐn xìxīn gùkè.', es: 'Las flores frescas atraen al cliente atento.' },
      { who: 'B', hanzi: '线上现有货，线下下降。', pinyin: 'xiànshàng xiànyǒu huò, xiànxià xiàjiàng.', es: 'En línea hay existencias; presencial baja.' },
      { who: 'A', hanzi: '我羡慕你的细心。', pinyin: 'wǒ xiànmù nǐ de xìxīn.', es: 'Admiro tu cuidado.' },
    ],
  },
  {
    id: 'dlg-b5-opiniones-1',
    sector: 'm136',
    topic: 'Opiniones',
    title: 'Ideas y novelas',
    lines: [
      { who: 'A', hanzi: '相比相反，相互帮助。', pinyin: 'xiāngbǐ xiāngfǎn, xiānghù bāngzhù.', es: 'En comparación, al contrario, nos ayudamos.' },
      { who: 'B', hanzi: '详细说说这个想法。', pinyin: 'xiángxì shuōshuo zhège xiǎngfǎ.', es: 'Cuenta en detalle esta idea.' },
      { who: 'A', hanzi: '小伙子写小说，响了一声。', pinyin: 'xiǎohuǒzi xiě xiǎoshuō, xiǎng le yì shēng.', es: 'El chico escribe una novela; sonó un ruido.' },
    ],
  },
  {
    id: 'dlg-b5-animo-1',
    sector: 'm137',
    topic: 'Emociones',
    title: 'Ánimo y estrellas',
    lines: [
      { who: 'A', hanzi: '小组讲笑话，效果很好。', pinyin: 'xiǎozǔ jiǎng xiàohua, xiàoguǒ hěn hǎo.', es: 'El grupo cuenta un chiste; el efecto es bueno.' },
      { who: 'B', hanzi: '他流血，心里辛苦。', pinyin: 'tā liú xiě, xīnlǐ xīnkǔ.', es: 'Le sale sangre; está sufriendo por dentro.' },
      { who: 'A', hanzi: '信心兴奋，看星星醒。', pinyin: 'xìnxīn xīngfèn, kàn xīngxing xǐng.', es: 'Con confianza y emoción, miran las estrellas despiertos.' },
    ],
  },
  {
    id: 'dlg-b5-escuela-1',
    sector: 'm138',
    topic: 'Estudios',
    title: 'Escuela y osos',
    lines: [
      { who: 'A', hanzi: '性别不同，兄弟都来。', pinyin: 'xìngbié bùtóng, xiōngdì dōu lái.', es: 'De distinto sexo; los hermanos vienen todos.' },
      { who: 'B', hanzi: '学院修宿舍，他买牙膏。', pinyin: 'xuéyuàn xiū sùshè, tā mǎi yágāo.', es: 'La facultad repara el dormitorio; él compra pasta de dientes.' },
      { who: 'A', hanzi: '许多学费，压力很大。', pinyin: 'xǔduō xuéfèi, yālì hěn dà.', es: 'Muchas tasas académicas; mucha presión.' },
    ],
  },
  {
    id: 'dlg-b5-asia-1',
    sector: 'm139',
    topic: 'Cultura',
    title: 'Asia y estudios',
    lines: [
      { who: 'A', hanzi: '亚洲烟多，严格管理。', pinyin: 'Yàzhōu yān duō, yángé guǎnlǐ.', es: 'En Asia hay mucho tabaco; gestión estricta.' },
      { who: 'B', hanzi: '严重的问题，眼前研究。', pinyin: 'yánzhòng de wèntí, yǎnqián yánjiū.', es: 'Un problema grave; investigación inmediata.' },
      { who: 'A', hanzi: '研究生演唱演出。', pinyin: 'yánjiūshēng yǎnchàng yǎnchū.', es: 'El estudiante de posgrado canta y actúa.' },
    ],
  },
  {
    id: 'dlg-b5-noche-1',
    sector: 'm140',
    topic: 'Vida diaria',
    title: 'Noche de verano',
    lines: [
      { who: 'A', hanzi: '阳光下，叶子很美。', pinyin: 'yángguāng xià, yèzi hěn měi.', es: 'Bajo el sol, las hojas son muy bellas.' },
      { who: 'B', hanzi: '养成好样子，邀请他。', pinyin: 'yǎngchéng hǎo yàngzi, yāoqǐng tā.', es: 'Cultiva buenos hábitos e invítalo.' },
      { who: 'A', hanzi: '要是夜晚，也许来。', pinyin: 'yàoshi yèwǎn, yěxǔ lái.', es: 'Si es de noche, quizá venga.' },
    ],
  },
  {
    id: 'dlg-b5-vida-1',
    sector: 'm141',
    topic: 'Vida',
    title: 'Toda una vida',
    lines: [
      { who: 'A', hanzi: '一生已过，意见很多。', pinyin: 'yìshēng yǐ guò, yìjiàn hěn duō.', es: 'Ha pasado toda una vida y hay muchas opiniones.' },
      { who: 'B', hanzi: '因此引起印象，赢比赛。', pinyin: 'yīncǐ yǐnqǐ yìnxiàng, yíng bǐsài.', es: 'Por eso causa impresión y gana la competición.' },
      { who: 'A', hanzi: '赢得永远，以内很好。', pinyin: 'yíngdé yǒngyuǎn, yǐnèi hěn hǎo.', es: 'Ganar para siempre; dentro del plazo está bien.' },
    ],
  },
  {
    id: 'dlg-b5-amistad-1',
    sector: 'm142',
    topic: 'Personas',
    title: 'Valentía y amistad',
    lines: [
      { who: 'A', hanzi: '勇敢的人，优点优秀。', pinyin: 'yǒnggǎn de rén, yōudiǎn yōuxiù.', es: 'La persona valiente tiene virtudes excelentes.' },
      { who: 'B', hanzi: '尤其友好，用来帮忙。', pinyin: 'yóuqí yǒuhǎo, yònglái bāngmáng.', es: 'Sobre todo amistoso; sirve para ayudar.' },
      { who: 'A', hanzi: '由于游戏，游玩由他。', pinyin: 'yóuyú yóuxì, yóuwán yóu tā.', es: 'Por el juego, la diversión depende de él.' },
    ],
  },
]
