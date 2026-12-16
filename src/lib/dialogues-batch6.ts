import type { Dialogue } from '../types/content'

/** Diálogos de la Radio para el lote acelerado 6 (m143–m151, S-150..S-158). */
export const BATCH6_DIALOGUES: Dialogue[] = [
  {
    id: 'dlg-b6-amistad-1',
    sector: 'm143',
    topic: 'Amistad',
    title: 'Amistad y estudio',
    lines: [
      { who: 'A', hanzi: '友情和友谊有趣有效。', pinyin: 'yǒuqíng hé yǒuyì yǒuqù yǒuxiào.', es: 'La amistad es interesante y eficaz.' },
      { who: 'B', hanzi: '于是愉快，与同学预习。', pinyin: 'yúshì yūkuài, yǔ tóngxué yùxí.', es: 'Así que, contentos, preparamos la lección con los compañeros.' },
      { who: 'A', hanzi: '原来有着好办法。', pinyin: 'yuánlái yǒuzhe hǎo bànfǎ.', es: 'Resulta que había una buena solución.' },
    ],
  },
  {
    id: 'dlg-b6-familia-1',
    sector: 'm144',
    topic: 'Familia',
    title: 'Patio y perdón',
    lines: [
      { who: 'A', hanzi: '原谅原因，远离院子。', pinyin: 'yuánliàng yuányīn, yuǎnlí yuànzi.', es: 'Perdona el motivo y aléjate del patio.' },
      { who: 'B', hanzi: '约好院长，月饼月份。', pinyin: 'yuē hǎo yuànzhǎng, yuèbǐng yuèfèn.', es: 'Quedamos con el director; pastel de luna y mes.' },
      { who: 'A', hanzi: '允许再次检查。', pinyin: 'yǔnxǔ zàicì jiǎnchá.', es: 'Permiten revisar de nuevo.' },
    ],
  },
  {
    id: 'dlg-b6-orden-1',
    sector: 'm145',
    topic: 'Vida diaria',
    title: 'Incendio y orden',
    lines: [
      { who: 'A', hanzi: '再说，暂时暂停。', pinyin: 'zàishuō, zànshí zàntíng.', es: 'Además, pausemos por ahora.' },
      { who: 'B', hanzi: '早晨增加，增长快。', pinyin: 'zǎochén zēngjiā, zēngzhǎng kuài.', es: 'Por la mañana aumenta y crece rápido.' },
      { who: 'A', hanzi: '真正勇敢者，整队出发。', pinyin: 'zhēnzhèng yǒnggǎn zhě, zhěng duì chūfā.', es: 'Los realmente valientes salen con el equipo formado.' },
    ],
  },
  {
    id: 'dlg-b6-documentos-1',
    sector: 'm146',
    topic: 'Gestiones',
    title: 'Documentos',
    lines: [
      { who: 'A', hanzi: '整个房间整理正常。', pinyin: 'zhěnggè fángjiān zhěnglǐ zhèngcháng.', es: 'Ordenar toda la habitación es normal.' },
      { who: 'B', hanzi: '正好正式证明。', pinyin: 'zhènghǎo zhèngshì zhèngmíng.', es: 'Justo a tiempo la prueba oficial.' },
      { who: 'A', hanzi: '正确证件和证明。', pinyin: 'zhèngquè zhèngjiàn hé zhèngmíng.', es: 'Documentos y certificados correctos.' },
    ],
  },
  {
    id: 'dlg-b6-apoyo-1',
    sector: 'm147',
    topic: 'Sociedad',
    title: 'Apoyo y plantas',
    lines: [
      { who: 'A', hanzi: '之后之间，之前之中。', pinyin: 'zhīhòu zhījiān, zhīqián zhīzhōng.', es: 'Después y entre; antes y en medio.' },
      { who: 'B', hanzi: '支持支付，直接值得。', pinyin: 'zhīchí zhīfù, zhíjiē zhídé.', es: 'Apoyar el pago merece la pena directamente.' },
      { who: 'A', hanzi: '植物值钱，这片土好。', pinyin: 'zhíwù zhíqián, zhè piàn tǔ hǎo.', es: 'Las plantas valen dinero; esta tierra es buena.' },
    ],
  },
  {
    id: 'dlg-b6-calidad-1',
    sector: 'm148',
    topic: 'Comida',
    title: 'Comida y calidad',
    lines: [
      { who: 'A', hanzi: '只好用纸巾擦。', pinyin: 'zhǐhǎo yòng zhǐjīn cā.', es: 'No queda más remedio que limpiar con pañuelos de papel.' },
      { who: 'B', hanzi: '指出至少质量重点。', pinyin: 'zhǐchū zhìshǎo zhìliàng zhòngdiǎn.', es: 'Señala al menos la calidad como punto clave.' },
      { who: 'A', hanzi: '中餐中年人都爱。', pinyin: 'zhōngcān zhōngnián rén dōu ài.', es: 'A las personas de mediana edad les encanta la comida china.' },
    ],
  },
  {
    id: 'dlg-b6-sociedad-1',
    sector: 'm149',
    topic: 'Sociedad',
    title: 'Famosos y envíos',
    lines: [
      { who: 'A', hanzi: '重视周围主意祝贺。', pinyin: 'zhòngshì zhōuwéi zhǔyi zhùhè.', es: 'Valora las ideas del entorno y felicita.' },
      { who: 'B', hanzi: '著名专家专门转。', pinyin: 'zhùmíng zhuānjiā zhuānmén zhuǎn.', es: 'El experto famoso se dedica a reenviar.' },
      { who: 'A', hanzi: '转发转机赚到钱。', pinyin: 'zhuǎnfā zhuǎnjī zhuàn dào qián.', es: 'Con reenvíos y transbordos se gana dinero.' },
    ],
  },
  {
    id: 'dlg-b6-resumen-1',
    sector: 'm150',
    topic: 'Estudios',
    title: 'Estudiar solo',
    lines: [
      { who: 'A', hanzi: '装准准确，准时到。', pinyin: 'zhuāng zhǔn zhǔnquè, zhǔnshí dào.', es: 'Instalar bien y con precisión; llegar puntual.' },
      { who: 'B', hanzi: '资料仔细，自己自习。', pinyin: 'zīliào zǐxì, zìjǐ zìxí.', es: 'Material atento; estudia por tu cuenta.' },
      { who: 'A', hanzi: '自学总结，自己写。', pinyin: 'zìxué zǒngjié, zìjǐ xiě.', es: 'Resume el autoaprendizaje y escríbelo tú mismo.' },
    ],
  },
  {
    id: 'dlg-b6-final-1',
    sector: 'm151',
    topic: 'Cierre',
    title: 'Fin del vocabulario oficial',
    lines: [
      { who: 'A', hanzi: '最终左右都是组。', pinyin: 'zuìzhōng zuǒyòu dōu shì zǔ.', es: 'Al final, alrededor todo es grupo.' },
      { who: 'B', hanzi: '作家作为作者写作文。', pinyin: 'zuòjiā zuòwéi zuòzhě xiě zuòwén.', es: 'El escritor, como autor, escribe una composición.' },
      { who: 'A', hanzi: '座位上有座，做法做梦。', pinyin: 'zuòwèi shang yǒu zuò, zuòfǎ zuòmèng.', es: 'En el asiento hay sitio; el método es soñar.' },
    ],
  },
]
