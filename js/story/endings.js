/* ==========================================================
   endings.js — 结局表与史实注记
   ========================================================== */

const ENDINGS = {
  end_bluebeard: {
    title: 'Barbe-Bleue',
    titleZh: '蓝胡子',
    textZh: '他招了。不是为了得到宽恕，而是为了让人不必再去想这件事。\n' +
      '一个被变成故事的人，从此不必再有理由。\n\n' +
      '「她要一个怪物。我做了。」\n' +
      '一四三一年她死的时候，他站在人群里。此后九年，每一天他都有机会停下来。',
    text: 'Il avoua. Non pour obtenir le pardon, mais pour que personne n’eût plus besoin d’y penser.\n' +
      'Un homme transformé en histoire n’a plus, désormais, à avoir de raison.\n\n' +
      '« Elle voulait un monstre. Je l’ai fait. »\n' +
      'En 1431, quand elle mourut, il se tenait dans la foule. Pendant les neuf années qui suivirent, chaque jour, il eut la possibilité de s’arrêter.'
  },
  end_confession: {
    title: 'La confession du démon',
    titleZh: '魔鬼的忏悔',
    textZh: '他把一切说了出来，包括这一句：「我本来可以不上去。」\n' +
      '在一个爱听故事的世纪里，他拒绝把自己的罪做成一个故事。\n\n' +
      '「那一夜，我确实听见有人在楼梯上面唱歌，很远。」\n' +
      '忏悔救不了任何人。但至少他没有撒谎。',
    text: 'Il dit tout, jusqu’à cette phrase : « Je pouvais bien ne pas monter. »\n' +
      'Dans un siècle qui aimait les histoires, il refusa de faire de son crime une histoire.\n\n' +
      '« Cette nuit-là, j’ai bien entendu quelqu’un chanter en haut d’un escalier, très loin. »\n' +
      'L’aveu ne sauve personne. Mais du moins n’a-t-il pas menti.'
  },
  end_vindicated: {
    title: 'L’homme calomnié',
    titleZh: '被诽谤的人',
    textZh: '他一寸一寸地守住那些空白：没有证人的日子，没有日期的指控，签了字的债主。\n' +
      '他们还是把他吊死了——因为这场审判从来要的就不是事实。\n\n' +
      '「你们杀我，是因为我有地。」\n' +
      '四百年后，一位埋首档案的人写道：数份证词之间，存在明显的矛盾。',
    text: 'Il défendit les blancs, pouce par pouce : le jour sans témoin, l’accusation sans date, le débiteur qui avait signé.\n' +
      'On le pendit tout de même — car ce procès n’avait jamais voulu les faits.\n\n' +
      '« Vous me tuez parce que j’ai des terres. »\n' +
      'Quatre cents ans plus tard, un homme occupé d’archives écrivit : entre plusieurs témoignages, il existe des contradictions évidentes.'
  },
  end_ash: {
    title: 'Cendre et étendard',
    titleZh: '灰与旗',
    textZh: '他守住了那一夜，却没守住那九年。\n' +
      '在绞架下，他讲完了一四二九年那面白旗的故事，然后抬眼看了看天。\n\n' +
      '「我闭上眼睛。黑暗里，一面白旗在动。」\n' +
      '灰仍旧是灰。旗一直都在。',
    text: 'Il tint la dernière nuit, mais il ne tint pas les neuf années.\n' +
      'Sous la potence, il acheva l’histoire de l’étendard blanc de 1429, puis il leva les yeux vers le ciel.\n\n' +
      '« Je ferme les yeux. Dans le noir, un étendard blanc bouge. »\n' +
      'La cendre reste cendre. L’étendard est toujours là.'
  }
};

const HISTORICAL_NOTES_FR =
  'I. La mort de Jeanne (30 mai 1431)\n' +
  'Jeanne fut brûlée vive sur le Vieux-Marché de Rouen ; elle avait environ dix-neuf ans. Le procès fut conduit par l’évêque de Beauvais, Cauchon, acquis aux Anglais ;' +
  ' la procédure, dès cette époque, prêtait à discussion au regard du droit canonique. Vingt-cinq ans plus tard (1456), un tribunal pontifical réexamina l’affaire,' +
  ' cassa la sentence et la nomma « martyre ». Elle fut canonisée en 1920.\n' +
  'Les pages du bûcher, dans cette œuvre, suivent la vérité historique.\n\n' +
  'II. « Son cœur ne fut pas brûlé »\n' +
  'Le bourreau Geoffroy Thérage rapporta plus tard que son cœur n’avait pas été consumé,' +
  ' et qu’il avait, avec d’autres, jeté les cendres dans la Seine. Ce récit vient de relations tardives ; il n’est pas vérifiable. L’œuvre ne le présente que comme une légende.\n\n' +
  'III. Le procès de Gilles de Rais (octobre 1440)\n' +
  'Le tribunal de Nantes retint quarante-neuf chefs d’accusation ; une centaine de témoins déposèrent, pour la plupart ses serviteurs et les tenanciers de ses terres.' +
  ' Il avoua à la fin d’octobre, et fut pendu le 26 octobre avec son complice Prélati.\n' +
  'Sur la véracité des chefs, les historiens ne s’accordent toujours pas :\n' +
  '  · thèse traditionnelle : les aveux furent libres, et de nombreux témoignages internes concordent ;\n' +
  '  · thèse révisionniste : les témoignages présentent des contradictions de dates et de lieux, les aveux furent obtenus sous la menace de la torture,' +
  ' et le duc de Bretagne comme l’évêque de Nantes étaient bénéficiaires de ses biens et de ses créances.\n' +
  'L’œuvre ne tranche pour aucun camp : les deux routes exposent les deux lectures.\n\n' +
  'IV. Barbe-Bleue\n' +
  'Charles Perrault publia en 1697 les Histoires ou contes du temps passé ; l’origine du conte de La Barbe bleue est fort discutée,' +
  ' et son rattachement à Gilles de Rais relève de la tradition populaire, non des sources contemporaines.\n\n' +
  'V. La part fictive de cette œuvre\n' +
  '· Les longues conversations entre Jeanne et Gilles, l’échange de la croix de bois et de la bague,' +
  ' les circonstances précises de la « dernière nuit » n’ont aucun fondement documentaire et relèvent de la fiction littéraire ;\n' +
  '· La présence d’un témoin sur l’échafaud, le 30 mai 1431, est également fictive : rien n’atteste qu’il y fût.\n' +
  '· La chronologie, les dates des batailles, les articles du procès, les affaires d’argent et de terres suivent, autant que possible, l’historiographie courante.\n\n' +
  'VI. Sur le sujet\n' +
  'L’œuvre évoque la guerre, l’exécution et l’enlèvement d’enfants. Tout ce qui touche aux mineurs est traité par la narration indirecte, le blanc et les relations postérieures' +
  ' — sans aucune description précise. Si ces sujets vous mettent mal à l’aise, partez quand vous voulez :' +
  'le jeu lui-même ne contient rien qui mérite que vous restiez dans l’inconfort.';

const HISTORICAL_NOTES_ZH =
  '一、贞德之死（一四三一年五月三十日）\n' +
  '贞德在鲁昂的老市场上被活活烧死；她大约十九岁。审判由依附英国人的博韦主教科雄主持；' +
  '即便在当时，按教会法来看，那场审判的程序也颇有可疑之处。二十五年后（一四五六年），教廷法庭重审此案，' +
  '撤销了判决，称她为“殉道者”。她于一九二〇年被封圣。\n' +
  '本作中写到火刑的段落，依循史实。\n\n' +
  '二、“她的心没有被烧掉”\n' +
  '刽子手若弗鲁瓦·泰拉热后来讲述说，她的心脏没有被烧尽，' +
  '他和别人一起把骨灰撒进了塞纳河。此说出自较晚的传闻，无法核实。本作只把它当作传说来呈现。\n\n' +
  '三、吉尔·德·雷的审判（一四四〇年十月）\n' +
  '南特法庭列了四十九条罪状；约一百名证人作证，其中大多是吉尔的家仆与佃户。' +
  '他在十月末招供，并于十月二十六日与同谋普雷拉蒂一同被绞死。\n' +
  '关于这些罪状是否属实，历史学家至今仍未取得一致：\n' +
  '  · 传统说法：供词出于自愿，且若干内部证词彼此吻合；\n' +
  '  · 修正说法：证词在日期与地点上互相矛盾，供词是在以刑讯相威胁的情况下取得的，' +
  '而布列塔尼公爵与南特主教都是他的财产与债权的受益者。\n' +
  '本作不为任何一方下定论：两条路线呈现两种解读。\n\n' +
  '四、蓝胡子\n' +
  '夏尔·佩罗于一六九七年出版《往日故事或传说》；《蓝胡子》这个故事来源颇有争议，' +
  '把它和吉尔·德·雷联系起来属于民间传统，并非同时代的史料。\n\n' +
  '五、本作的虚构部分\n' +
  '· 贞德与吉尔之间的长篇对话，木十字架与戒指的交换，' +
  '“最后一夜”的具体情形，都没有文献依据，属于文学虚构；\n' +
  '· 一四三一年五月三十日刑场上有一名目击者，同样是虚构：没有任何材料证明他在场。\n' +
  '· 年表、战役日期、审判的条项、钱与地的往来，则尽可能依照通行的史学叙述。\n\n' +
  '六、关于题材\n' +
  '本作涉及战争、处刑与掳掠儿童。凡涉及未成年人的部分，皆以间接叙述、留白与事后转述处理' +
  '——不作任何具体描写。若这些题材令您不适，随时可以离开：' +
  '游戏本身没有任何内容值得您勉强留在不适之中。';

const HISTORICAL_NOTES = { fr: HISTORICAL_NOTES_FR, zh: HISTORICAL_NOTES_ZH };

/* 暴露给引擎 */
window.ENDINGS = ENDINGS;
window.HISTORICAL_NOTES = HISTORICAL_NOTES;
