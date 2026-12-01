/* ==========================================================
   act3.js — 马什库勒的九年
   ========================================================== */

S('void_1', {
  bg: 'machecoul_hall',
  chars: [{ id: 'catherine', pos: 'center' }],
  ops: [
    TAG('［Histoire］ À partir de 1432, Gilles de Rais se retire sur ses terres, dépense sans compter, et commence à entretenir à Machecoul une maîtrise de garçons chanteurs.', '［史实］一四三二年起，吉尔·德·雷退居自己的领地，挥金如土，并开始在马什库勒供养一支男童唱诗班。'),
    N('La première année après mon retour à Machecoul, je fis changer tous les rideaux du château. L’étoffe venait de Bruges ; elle était rouge comme du sang.', '回到马什库勒的头一年，我让人把城堡里所有的帷幔都换了。料子从布鲁日来；红得像血。'),
    N('La seconde année, je commençai à vendre des terres.', '第二年，我开始卖地。'),
    N('D’abord quelques friches à la frontière. Puis la vigne de Tiffauges. Puis le moulin que mon grand-père avait laissé.', '先是边境上几块荒地。然后是蒂福日的葡萄园。然后是我祖父留下的磨坊。'),
    N('À chaque vente, mon intendant inscrivait une ligne sur son registre. Il a produit ces registres au tribunal. Il s’en souvenait mieux que moi.', '每卖一笔，我的管家就在他的账册上记一行。他把这些账册呈给了法庭。他记得比我还清楚。'),
    P('catherine', 'Gilles.', '吉尔。'),
    G('Hmm.', '嗯。'),
    P('catherine', 'Vous avez encore vendu une terre.', '您又卖了一块地。'),
    G('Une seule.', '就一块。'),
    P('catherine', 'L’an dernier, vous disiez déjà cela.', '去年您也这么说过。'),
    G('L’an dernier, c’était l’an dernier.', '去年是去年。'),
    P('catherine', '…', '……'),
    P('catherine', 'Combien nous reste-t-il ?', '我们还剩多少？'),
    G('De quoi vivre.', '够活。'),
    P('catherine', 'De quoi vivre, cela veut dire quoi ?', '够活，是什么意思？'),
    G('De quoi vivre toute notre vie, et de quoi doter Marie.', '够我们活一辈子，也够给玛丽置办嫁妆。'),
    P('catherine', 'Marie a un an.', '玛丽才一岁。'),
    G('Alors nous en avons encore plus.', '那我们就更够了。'),
    N('Elle ne posa plus de questions. Elle avait appris à ne pas en poser. Quand j’y ai repensé, au tribunal, cela m’a fait plus de mal que n’importe quel chef d’accusation.', '她不再问了。她学会了不问。后来在法庭上想起这件事，它比任何一条罪名都更让我难受。'),
    N('Cet automne-là, je commençai à faire bâtir une chapelle.', '那年秋天，我开始让人盖一座礼拜堂。'),
    N('Une chapelle pour les enfants. La chapelle des Saints-Innocents.', '一座给孩子的礼拜堂。无辜者礼拜堂。'),
    N('Je pris les meilleurs tailleurs de pierre, les meilleurs peintres. Le vitrail montrait le massacre des Innocents — ces enfants, ceux qu’Hérode avait fait tuer.', '我请了最好的石匠、最好的画师。彩窗上画的是无辜者之屠——那些孩子，希律下令杀掉的那些孩子。'),
    N('Le tailleur de pierre me demanda pourquoi on peindrait une chose si affreuse.', '石匠问我，为什么画这么可怕的东西。'),
    G('Parce qu’ils n’avaient pas de péché.', '因为他们没有罪。'),
    N('Il dit qu’il ne comprenait pas.', '他说他不懂。'),
    G('Vous n’avez pas besoin de comprendre. Faites seulement que leurs visages soient beaux.', '您不需要懂。只要把他们的脸画好看。'),
    N('Et puis il y eut la maîtrise.', '然后就是唱诗班。'),
    N('Je choisis douze garçons sur mes terres. Il fallait des voix nettes, claires. J’écoutais moi-même, un par un.', '我在自己的领地上挑了十二个男孩。要清亮、干净的声音。我亲自一个一个听。'),
    N('Quand ils chantaient, je m’asseyais au fond, les yeux fermés.', '他们唱的时候，我坐在最后面，闭着眼睛。'),
    N('Parfois je croyais qu’elle était à côté. Elle ne disait rien ; elle écoutait.', '有时我以为她就坐在旁边。她什么也不说；她在听。'),
    CH('Douze enfants chantent le Kyrie.', '十二个孩子唱着《垂怜经》。', [
      {
        t: '« Qu’ils mangent à leur faim. Tous les jours. »', z: '「让他们吃饱。每天都吃饱。」', light: 2, flag: 'feed_choir',
        reply: [
          N('J’ordonnai à la cuisine de préparer douze parts de plus chaque jour. Du pain blanc, sans son.', '我吩咐厨房每天多做十二份。白面包，不去麸皮。'),
          N('L’intendant dit que cela n’était pas dans les règles.', '管家说这不合规矩。'),
          G('Les règles, c’est moi qui les fais.', '规矩是我定的。'),
          N('Cet hiver-là, aucun enfant ne mourut de faim sur mes terres. Personne ne l’a noté.', '那年冬天，我的领地上没有一个孩子饿死。没有人记下这件事。'),
          N('Je racontai la chose au tribunal. Le greffier ne l’écrivit pas. Il dit que cela n’avait pas de rapport avec le procès.', '我在法庭上讲过这件事。书记官没有记。他说这与案子无关。')
        ]
      },
      {
        t: '« Trouvez-en d’autres. Douze ne suffisent pas. »', z: '「再去找。十二个不够。」', dark: 2, flag: 'more_boys',
        reply: [
          G('Pas assez. Il en faut vingt-quatre.', '不够。要二十四个。'),
          N('L’intendant s’en alla chercher. Il s’y employa avec zèle : il savait que je payais.', '管家出去找了。他办得很卖力：他知道我付钱。'),
          N('Vingt-quatre voix font plus belle musique que douze. Mais assis au fond, je ne distinguais plus qui était qui.', '二十四个声音比十二个更好听。可坐在最后面，我已经分不清谁是谁了。'),
          N('Ne plus distinguer qui est qui : voilà la chose la plus dangereuse que j’aie faite de ma vie.', '分不清谁是谁：这是我这辈子做过的最危险的一件事。')
        ]
      },
      {
        t: '« Renvoyez-les chez eux. Aujourd’hui même. »', z: '「把他们送回家。就在今天。」', light: 1, flag: 'send_home',
        reply: [
          G('Renvoyez-les.', '送他们回去。'),
          N('L’intendant resta interdit.', '管家愣住了。'),
          G('Tous. Aujourd’hui.', '全部。今天。'),
          N('Ce soir-là, la chapelle était vide. Assis au fond, seul, je n’entendais que le vent.', '那天晚上，礼拜堂是空的。我一个人坐在最后面，只听见风。'),
          N('Le lendemain, je les fis revenir.', '第二天，我又把他们叫了回来。'),
          N('J’ai pensé ensuite que si je ne les avais pas fait revenir ce jour-là, bien des choses auraient été différentes.', '后来我想，那天要是我没把他们叫回来，很多事情都会不一样。')
        ]
      }
    ]),
    BG('machecoul_chapel'),
    N('En novembre, Catherine vint me trouver à la chapelle, Marie dans les bras.', '十一月，卡特琳抱着玛丽到礼拜堂来找我。'),
    P('catherine', 'Gilles.', '吉尔。'),
    G('Vous venez écouter, vous aussi ?', '您也来听？'),
    P('catherine', 'Je m’en vais.', '我走。'),
    G('…', '……'),
    P('catherine', 'Je ramène ma fille chez mon père.', '我把女儿带回我父亲家。'),
    G('Marie est ma fille.', '玛丽是我的女儿。'),
    P('catherine', 'Elle l’est. Mais quand l’avez-vous prise dans vos bras pour la dernière fois ?', '她是。可您上一次抱她是什么时候？'),
    G('…', '……'),
    P('catherine', 'Vous ne vous en souvenez pas, n’est-ce pas.', '您不记得了，是不是。'),
    N('Je ne m’en souvenais pas. Ma tête était déjà pleine d’autre chose.', '我确实不记得了。我的脑子里已经装满了别的东西。'),
    P('catherine', 'Gilles, je ne vous interrogerai pas sur ces choses.', '吉尔，这些事我不问您。'),
    G('Quelles choses ?', '哪些事？'),
    P('catherine', 'Vous savez de quoi je parle.', '您知道我说的是什么。'),
    G('…', '……'),
    P('catherine', 'Je ne vous demande qu’une chose.', '我只求您一件事。'),
    G('Dites.', '说。'),
    P('catherine', 'La nuit, fermez la porte de la chapelle à clé, et jetez la clé dans le puits.', '夜里，把礼拜堂的门锁上，把钥匙扔进井里。'),
    N('Là-dessus elle partit. Elle ne se retourna pas. Marie dormait dans ses bras, le visage tourné vers moi.', '说完她就走了。她没有回头。玛丽在她怀里睡着，脸朝着我。'),
    N('Je ne jetai pas la clé dans le puits.', '我没有把钥匙扔进井里。'),
    N('Je la mis sous mon oreiller.', '我把它放在枕头底下。'),
    CHAP('Machecoul', '马什库勒', 'Une chapelle, vingt-quatre voix qui chantent', '一座礼拜堂，二十四个唱歌的嗓子', 'void_2')
  ]
});

/* ---------------- 奥尔良的神秘剧 ---------------- */
S('void_2', {
  bg: 'orleans_theatre',
  chars: [{ id: 'crowd', pos: 'center' }],
  ops: [
    TAG('［Histoire］ 1435 : Gilles de Rais finance à Orléans le Mystère du siège d’Orléans.', '［史实］一四三五年：吉尔·德·雷出资在奥尔良上演《奥尔良围城之谜》。'),
    N('En quatorze cent trente-cinq, les bourgeois d’Orléans me demandèrent de payer une pièce de théâtre.', '一四三五年，奥尔良的市民请我出钱排一出戏。'),
    N('Elle s’appelait Le Siège d’Orléans. Elle racontait des choses de six ans plus tôt.', '戏叫《奥尔良围城》。讲的是六年前的事。'),
    N('Je payai. Dix fois ce qu’ils demandaient. Je ne mis qu’une condition : être assis au milieu, au premier rang.', '我付了钱。他们要多少，我给十倍。我只提了一个条件：让我坐在正中间，第一排。'),
    N('Ils acceptèrent.', '他们答应了。'),
    N('On dressa le théâtre sur la place, trois étages, deux mois rien que pour les décors. L’enfant qui jouait l’ange devait descendre d’en haut, au moyen de cordes.', '戏台搭在广场上，三层高，光布景就做了两个月。演天使的孩子要从高处用绳子吊下来。'),
    N('Le troisième jour vint la scène de son entrée dans la ville.', '第三天，演到她进城那一场。'),
    N('La fille qui la jouait était du pays, et avait dix-neuf ans. Ils avaient cherché longtemps pour la trouver : il fallait quelqu’un capable de marcher sur scène aussi vite qu’elle.', '演她的姑娘是本地人，十九岁。他们找了很久才找到：得有人能在台上走得和她一样快。'),
    N('En robe blanche, elle traversa la scène. Dans le public, des gens pleuraient.', '她穿着白袍走过戏台。台下有人在哭。'),
    N('J’étais assis, immobile.', '我坐着，一动不动。'),
    N('La fille dit les paroles qu’elle avait dites. Les mots, je les avais corrigés — « Je vous chasserai de cette ville ». L’original était plus dur.', '那姑娘念了她念过的话。那些词是我改的——「我要把你们赶出这座城」。原文更硬。'),
    N('À la scène de l’assaut, l’acteur qui me jouait entra. Il portait mon armure, levait mon étendard, cria quelque chose.', '演到攻城那一场，演我的那个戏子上了台。他穿着我的甲，举着我的旗，喊了句什么。'),
    N('Le public applaudit.', '台下鼓掌。'),
    N('C’est à cet instant que je compris : dans cette pièce, je suis un second rôle.', '就在那一刻我明白了：在这出戏里，我是个配角。'),
    P('crowd', 'Monseigneur de Rais ! Regardez, il me ressemble ?', '德·雷大人！您看，我像他吗？'),
    G('… Il me ressemble.', '……像我。'),
    N('Le cinquième jour vint la scène de sa capture.', '第五天，演到她被擒那一场。'),
    N('Ils avaient fait une charrette de bois, qu’on tirait avec des cordes. La fille y était assise, les mains liées.', '他们做了一辆木车，用绳子拉着。那姑娘坐在上面，双手绑着。'),
    N('Je regardai cette charrette aller du côté gauche au côté droit de la scène. Soudain, je me levai.', '我看着那辆车从戏台左边走到右边。忽然，我站了起来。'),
    CH('Les torches de la scène éclairent toute la place.', '戏台上的火把照亮了整个广场。', [
      {
        t: '(Se rasseoir. Regarder jusqu’au bout.)', z: '（重新坐下。看到最后。）', light: 1, flag: 'watched_play',
        reply: [
          N('Je me rassis. Je posai les mains sur mes genoux et regardai jusqu’à la dernière scène.', '我重新坐下。我把手放在膝上，一直看到最后一场。'),
          N('La dernière scène était sa mort. Ils ne pouvaient pas brûler quelqu’un sur les planches ; ils remplacèrent par du drap rouge et un tambour.', '最后一场是她的死。他们没法在台上烧人；就用红布和一面鼓来代替。'),
          N('Le tambour battit longtemps, longtemps.', '鼓响了很久，很久。'),
          N('À la sortie, la fille vint me remercier. Elle avait encore de la cendre au visage.', '散场时，那姑娘来谢我。她脸上还有灰。'),
          P('crowd', 'Monseigneur, est-ce que je joue bien ?', '大人，我演得好吗？'),
          G('… Non.', '……不好。'),
          N('Son visage tomba.', '她的脸沉了下去。'),
          G('Elle marchait plus vite que vous.', '她走得比您快。'),
          N('Je lui donnai une pièce d’or. Elle partit. Je restai sur la place vide jusqu’au jour.', '我给了她一枚金币。她走了。我在空荡的广场上坐到天亮。')
        ]
      },
      {
        t: '« Arrêtez. Cette scène ne sera pas jouée. »', z: '「停下来。这一场不许演。」', light: 2, flag: 'stopped_play',
        reply: [
          G('Arrêtez.', '停。'),
          N('Le tambour s’arrêta. Sur scène, les gens restèrent figés ; les cordes tiraient toujours la charrette.', '鼓停了。台上的人僵在原地；绳子还在拉那辆车。'),
          G('Supprimez cette scène.', '把这一场删掉。'),
          P('crowd', 'Monseigneur, c’est l’Histoire…', '大人，这是史实……'),
          G('Supprimez.', '删掉。'),
          N('Ils la supprimèrent. Trois jours de répétition, on changea les mots, l’ordre. La sixième représentation fut un nouveau début.', '他们删了。三天的排练，改词，改顺序。第六场演出成了一个新开头。'),
          N('Le Siège d’Orléans fut joué un mois entier, à Orléans, et du début à la fin, personne ne fut fait prisonnier.', '《奥尔良围城》在奥尔良演了整整一个月，从头到尾，没有一个人被擒。'),
          N('Les bourgeois étaient contents. Ils disaient que c’était ainsi que cela devait être.', '市民们很高兴。他们说，本来就该是这样。'),
          N('À la dernière scène, je la vis debout sur les planches, victorieuse.', '最后一场，我看见她站在台上，胜利了。'),
          N('Je savais que c’était faux. J’y allai pourtant chaque soir.', '我知道那是假的。可我还是每晚都去。'),
          N('Au bout de trente jours, la troupe partit. Je rentrai à Machecoul, j’allumai toutes les chandelles du cabinet, et je restai assis jusqu’au jour.', '三十天后，戏班走了。我回到马什库勒，把小屋里所有的蜡烛都点上，坐着到天亮。')
        ]
      },
      {
        t: '« Faites qu’elle vive. Qu’elle vive jusqu’au bout, sur scène. »', z: '「让她活着。让她一直活到戏的结尾，活在台上。」', dark: 2, flag: 'rewrite',
        reply: [
          G('Changez la dernière scène. Elle ne meurt pas.', '改最后一场。她不死。'),
          P('crowd', 'Mais… alors la pièce n’aura pas de fin.', '可是……那这出戏就没有结尾了。'),
          G('La fin, c’est : elle gagne, et elle rentre chez elle.', '结尾是：她赢了，然后回家。'),
          P('crowd', 'Chez elle, où ?', '回家？回哪儿？'),
          G('À Domrémy. Elle va traire les vaches.', '回栋雷米。她去挤牛奶。'),
          N('Le chef de troupe me regarda longtemps. C’était un homme habile. Il ne discuta pas.', '班主看了我很久。他是个聪明人。他没有争辩。'),
          N('Cette version du Siège d’Orléans fut jouée deux fois. Après la seconde, les bourgeois vinrent se faire rembourser.', '这个版本的《奥尔良围城》演了两场。第二场之后，市民们来退钱。'),
          N('Ils disaient que la pièce n’était pas bonne. Il n’y avait ni mort, ni bûcher.', '他们说这戏不好。没有死，没有火刑柱。'),
          N('Je rendis tout l’argent.', '我把钱全部退了。'),
          N('J’avais compris : ce qu’ils voulaient, c’était ce feu-là. Ce qu’ils étaient venus voir, c’était elle qu’on brûle.', '我明白了：他们要看的就是那场火。他们来看的，就是她被烧。'),
          N('Et moi, ce que je voulais, c’était un monde qui n’avait jamais eu lieu.', '而我想要的，是一个从未发生过的世界。'),
          N('À partir de ce jour, je ne retournai plus à Orléans.', '从那天起，我再也没有去奥尔良。')
        ]
      }
    ]),
    CHAP('Machecoul', '马什库勒', '1435 — 1440', '一四三五 — 一四四〇', 'void_3')
  ]
});

/* ---------------- 炼金术士 ---------------- */
S('void_3', {
  bg: 'machecoul_night',
  chars: [{ id: 'prelati', pos: 'right' }],
  ops: [
    TAG('［Histoire］ Vers 1437, l’Italien François Prelati entre au service de Gilles de Rais.', '［史实］约一四三七年，意大利人弗朗索瓦·普雷拉蒂进入吉尔·德·雷的府中。'),
    N('En quatorze cent trente-sept, un Italien vint à Machecoul. Il disait avoir étudié l’alchimie ; il parlait lentement, et souriait avec des dents très blanches.', '一四三七年，一个意大利人来到马什库勒。他说他学过炼金术；他说话很慢，笑的时候牙齿白得发亮。'),
    P('prelati', 'Monseigneur, ce que vous cherchez n’est pas à cet étage.', '大人，您要找的东西不在这一层。'),
    G('À quel étage, alors ?', '那在哪一层？'),
    P('prelati', 'Sous terre.', '地下。'),
    N('Il creusa une salle sous la chapelle. Il couvrit les murs de signes de sa main. Il exigea que je regarde, sans parler.', '他在礼拜堂底下挖出一间屋子。他用自己的手在墙上画满符号。他要我只看，不许出声。'),
    N('Il récita trois jours. La troisième nuit, il y eut du vent dans la salle, et les fenêtres étaient fermées.', '他念了三天咒。第三天夜里，屋里起了风，可窗户都是关着的。'),
    P('prelati', 'Il est venu.', '他来了。'),
    G('Je n’ai rien vu.', '我什么都没看见。'),
    P('prelati', 'Il est là. Si vous ne le voyez pas, c’est qu’il y a autre chose dans votre cœur.', '他就在这里。您看不见，是因为您心里有别的什么东西。'),
    G('Quoi ?', '什么？'),
    P('prelati', 'Une femme.', '一个女人。'),
    N('Je ne répondis pas. Je levai ma chandelle vers le mur.', '我没有回答。我把蜡烛举向墙壁。'),
    G('Combien vous faut-il ?', '您要多少？'),
    P('prelati', 'Pour quoi faire ?', '用来做什么？'),
    G('Pour l’or. Combien ?', '用来炼金。多少？'),
    P('prelati', 'Du sang.', '血。'),
    N('Il souriait en disant cela. Il croyait sans doute que je tremblais.', '他说这话时在笑。他大概以为我在发抖。'),
    N('Je ne tremblais pas. Je pensais seulement à l’air de Rouen. Cette odeur douceâtre.', '我没有发抖。我只是想起了鲁昂的气味。那股甜腻的味。'),
    N('Je découvrais que ce n’était pas cette odeur qui me faisait peur. Ce qui me faisait peur, c’est qu’elle ne me faisait plus peur.', '我发现，让我害怕的并不是那股味。让我害怕的是：它已经不再让我害怕了。'),
    N('L’or ne venait pas. Mon argent, lui, s’en allait.', '金子没有来。我的钱却在往外流。'),
    N('En 1438, je vendis deux manoirs de Tiffauges. En 1439, je vendis le château de Saint-Étienne — et pour le reprendre, je fis un jour un malheur.', '一四三八年，我卖了蒂福日的两座庄园。一四三九年，我卖了圣艾蒂安城堡——为了把它赎回来，有一天我闯下了大祸。'),
    CH('Cette nuit-là, Prelati posa devant moi un livre ouvert.', '那天夜里，普雷拉蒂在我面前摊开一本书。', [
      {
        t: '« Brûlez-le. Et demain, vous partez. »', z: '「烧了它。明天您就走。」', light: 3, flag: 'expel_prelati',
        reply: [
          G('Brûlez-le.', '烧了它。'),
          P('prelati', 'Monseigneur ?', '大人？'),
          G('J’ai dit : brûlez-le.', '我说，烧了它。'),
          N('Je jetai le livre au feu. La flamme monta d’un coup, allongeant toutes les ombres du mur.', '我把书扔进火里。火苗一下窜起来，把墙上的影子拉得很长。'),
          P('prelati', 'Monseigneur, savez-vous ce que vous venez de brûler ?', '大人，您知道您刚才烧掉的是什么吗？'),
          G('Oui. Un prétexte.', '知道。一个借口。'),
          P('prelati', '…', '……'),
          G('Tout ce que j’ai fait ces années avait un prétexte. Brûler des livres, évoquer des démons, bâtir une chapelle, faire chanter. Des prétextes.', '这些年我做的一切都有一个借口。烧书，召魔，盖礼拜堂，养唱诗班。都是借口。'),
          G('Je n’ai plus besoin de prétexte. J’ai besoin qu’on cesse de frapper à ma porte.', '我不需要借口了。我需要的是没有人再来敲我的门。'),
          N('Il partit le lendemain. Trois mois plus tard, il était revenu.', '第二天他走了。三个月后，他又回来了。'),
          N('Les gens ne s’en vont pas d’eux-mêmes. Il suffit qu’ils attendent dehors un moment, que je leur ouvre.', '人是不会自己走开的。只要让他们在门外等一会儿，我就会开门。'),
          N('Trois mois après, je lui ouvris.', '三个月后，我给他开了门。')
        ]
      },
      {
        t: '« Continuez. J’ai encore de l’argent. »', z: '「继续。我还有钱。」', dark: 3, flag: 'keep_alchemy',
        reply: [
          G('Continuez.', '继续。'),
          P('prelati', 'L’or viendra.', '金子会来的。'),
          G('Je ne veux pas d’or.', '我不要金子。'),
          P('prelati', 'Que voulez-vous, alors ?', '那您要什么？'),
          G('…', '……'),
          N('Je ne répondis pas. Je ne savais pas comment dire cela à un Italien.', '我没有回答。我不知道怎么对一个意大利人说这件事。'),
          N('Ce n’était pas de l’or que je voulais. Je voulais une chose qui fît plus de bruit que ce feu.', '我要的不是金子。我要的是一样比那场火更响的东西。'),
          N('Je voulais faire surgir en ce pays une chose telle que, quand on dirait « Rouen », on pensât d’abord à moi.', '我要在这片土地上弄出一样东西，让人一提起“鲁昂”，先想到的是我。'),
          N('J’y suis parvenu. Le prix, aujourd’hui encore, je ne saurais le dire.', '我做到了。代价是什么，直到今天我也说不清。')
        ]
      }
    ]),
    N('Cet hiver-là, il manqua quelqu’un à la maîtrise.', '那年冬天，唱诗班少了一个人。'),
    N('L’intendant dit que l’enfant était retourné au village. Je demandai lequel. Il dit un village très loin.', '管家说那孩子回村了。我问是哪个村。他说一个很远的村。'),
    N('Le lendemain matin, au bout du couloir, je vis une petite robe pliée avec soin, posée sur l’appui de la fenêtre.', '第二天早上，我在走廊尽头，看见一件小袍子被仔细地叠好，放在窗台上。'),
    N('Pliée trop soigneusement. Un enfant n’aurait pas plié ainsi.', '叠得太仔细了。孩子不会那样叠。'),
    N('Je restai longtemps devant cette robe.', '我在那件袍子前站了很久。'),
    N('Puis j’avançai et je fermai la fenêtre — il y avait trop de vent, elle allait s’envoler.', '然后我上前，把窗户关上了——风太大，它会被吹走。'),
    N('Voilà ce que j’ai fait. J’ai fermé la fenêtre.', '我做的就是这件事。我把窗户关上了。'),
    N('Les trois années qui suivirent, je ne saurais dire combien d’appuis de fenêtre semblables il y eut.', '此后三年，有多少个这样的窗台，我说不清。'),
    N('Au tribunal, ils dirent « cent quarante ». D’autres dirent « deux cents ». Je ne saurais compter. À ce moment-là, je ne comptais plus.', '在法庭上，他们说“一百四十个”。也有人说“两百个”。我数不清。那时候，我已经不再数了。'),
    N('Je ne chercherai pas ici d’excuse à cela, et je ne le dirai pas non plus à la légère.', '我在这里不为这件事找借口，也不会轻描淡写地说它。'),
    N('Je dirai une chose : cette porte, c’est moi qui l’ai fermée à clé. La clé était sous mon oreiller.', '我只说一件事：那扇门，是我锁上的。钥匙在我的枕头底下。'),
    CHAP('L’an 1440', '一四四〇年', 'La porte de Saint-Étienne', '圣艾蒂安的门', 'ferron')
  ]
});

/* ---------------- 勒费龙 ---------------- */
S('ferron', {
  bg: 'machecoul_hall',
  chars: [{ id: 'ferron', pos: 'right' }, { id: 'guard', pos: 'left' }],
  ops: [
    TAG('［Histoire］ 15 mai 1440 : Gilles de Rais enlève le prêtre Jean Le Ferron dans l’église de Saint-Étienne.', '［史实］一四四〇年五月十五日：吉尔·德·雷在圣艾蒂安教堂劫走神父让·勒费龙。'),
    N('J’avais vendu le château de Saint-Étienne. L’acheteur le rétrocéda aussitôt aux gens du duc de Bretagne.', '我曾把圣艾蒂安城堡卖了。买主随即把它转手给了布列塔尼公爵的人。'),
    N('En mai, un prêtre nommé Le Ferron vint. Il était trésorier du duc, et frère de l’homme à qui je devais de l’argent. Il venait prendre le château, avec quelques soldats.', '五月，一个叫勒费龙的神父来了。他是公爵的司库，也是我欠钱的那个人的兄弟。他带着几个兵，来接收城堡。'),
    N('Comme il entrait à l’église pour l’office, mes hommes passèrent par la porte latérale.', '他进教堂做日课的时候，我的人从侧门进去了。'),
    P('ferron', 'Monseigneur de Rais ! C’est une église !', '德·雷大人！这是教堂！'),
    G('Je sais.', '我知道。'),
    P('ferron', 'On n’arrête personne dans une église !', '教堂里不能抓人！'),
    G('J’en ai arrêté beaucoup, dans des églises.', '我在教堂里抓过很多。'),
    P('ferron', '…', '……'),
    G('Ce château est à moi.', '这座城堡是我的。'),
    P('ferron', 'Vous l’avez vendu !', '您把它卖了！'),
    G('J’ai vendu la terre. Pas le château.', '我卖的是地。不是城堡。'),
    P('ferron', 'C’est la même chose !', '这是一回事！'),
    G('Pas pour moi.', '对我来说不是。'),
    N('Je l’enfermai dans la tour de Tiffauges. Il cria, cria jusqu’à en perdre la voix.', '我把他关进蒂福日的塔里。他喊，喊到嗓子哑了。'),
    N('Trois jours plus tard, l’armée du duc commença à se rassembler.', '三天后，公爵的军队开始集结。'),
    N('J’avais encore une dernière chance.', '我还剩最后一次机会。'),
    CH('Le prêtre frappe à la porte de la tour.', '神父在敲塔楼的门。', [
      {
        t: '(Monter ouvrir la serrure soi-même et le libérer.)', z: '（亲自上去开锁，放他走。）', light: 3, flag: 'free_ferron',
        reply: [
          N('Je montai à la tour et j’ouvris la serrure moi-même.', '我上塔，亲手打开了锁。'),
          G('Partez.', '走吧。'),
          P('ferron', '…', '……'),
          G('Partez. Avant que je change d’avis.', '走。趁我还没改主意。'),
          P('ferron', 'Vous le regretterez.', '您会后悔的。'),
          G('Je regrette déjà. Une fois de plus ou de moins.', '我已经后悔了。多一次，少一次。'),
          N('Il partit en courant ; ce n’est qu’à l’église qu’il se retourna une fois.', '他跑着走了；到了教堂，他才回头看了一眼。'),
          N('L’armée du duc se dispersa.', '公爵的军队散了。'),
          N('De retour au château, l’intendant me dit : Monseigneur, voilà la première chose intelligente que vous faites depuis des années.', '回到城堡，管家对我说：大人，这是您这些年来做的第一件聪明事。'),
          G('Ce n’est pas une chose intelligente.', '这不是一件聪明事。'),
          G('C’est la seule chose qui me permettra de dormir cette nuit.', '这是今晚唯一一件能让我睡着的事。'),
          N('Cette nuit-là, je dormis quatre heures. Le plus long sommeil en deux ans.', '那天夜里，我睡了四个钟头。两年来睡得最长的一次。')
        ]
      },
      {
        t: '« Qu’on me donne vingt mille de sa famille. »', z: '「叫他们拿两万来赎他。」', dark: 1, flag: 'ransom_ferron',
        reply: [
          G('Dites à sa famille : vingt mille. Un écu de moins, et je le pends au haut de la tour.', '告诉他的家人：两万。少一个埃居，我就把他吊在塔顶。'),
          N('La rançon ne vint pas. Vint le héraut du duc.', '赎金没有来。来的是公爵的传令官。'),
          N('Je fus cité à Nantes. J’y allai. Je croyais qu’avec mon nom, cela se réglerait par une amende.', '我被传到南特。我去了。我以为凭我的名字，罚一笔款就能了事。'),
          N('Je me trompais. Cette fois, ils ne voulaient pas d’argent.', '我错了。这一次，他们要的不是钱。'),
          N('Ce qu’ils voulaient, c’était moi.', '他们要的是我。')
        ]
      },
      {
        t: '« Il est au duc. Alors que le duc sache que je ne crains personne. »', z: '「他既然倚着公爵，那就让公爵知道，我谁也不怕。」', dark: 3, flag: 'defy_ferron',
        reply: [
          G('Enfermez-le au plus haut. De l’eau, pas de pain.', '关到最高那一间。给水，不给面包。'),
          P('guard', 'Monseigneur, c’est un prêtre…', '大人，他是神父……'),
          G('Je sais que c’est un prêtre.', '我知道他是神父。'),
          N('Ces trois jours-là, je ne dormis pas. J’attendais que le duc bouge ; je voulais voir qui céderait le premier.', '那三天，我没有睡。我等公爵动；我想看看谁先让步。'),
          N('Celui qui céda, ce fut moi. Le troisième jour, l’après-midi, je fis monter une soupe.', '让步的是我。第三天下午，我叫人送了一碗汤上去。'),
          N('La soupe fut renvoyée.', '汤被退了回来。'),
          N('Le cinquième jour, l’armée du duc investit Machecoul.', '第五天，公爵的军队包围了马什库勒。'),
          N('Monté à la tour, je comptai leurs étendards un par un. Au quarantième, je descendis.', '我上塔楼，一面一面数他们的旗。数到第四十面，我下去了。'),
          N('Je savais que j’avais perdu. Et pourtant, il y avait en moi un endroit qui se réjouissait.', '我知道我输了。可我心里有一个地方在欢喜。'),
          N('Enfin quelqu’un venait réclamer son dû.', '终于有人来讨他该得的东西了。')
        ]
      }
    ]),
    N('En septembre, on vint me prendre à Machecoul. Ce furent les soldats de l’évêque de Nantes, et les gens du duc de Bretagne.', '九月，他们来马什库勒抓我。来的是南特主教的人，和布列塔尼公爵的人。'),
    N('Ils ne me mirent pas de fers. Ils me laissèrent même emmener mon cuisinier.', '他们没有给我上镣铐。甚至让我带上我的厨子。'),
    N('La route dura trois jours. La troisième nuit, dans une auberge, j’entendis deux soldats parler.', '路上走了三天。第三天夜里，在一家客栈，我听见两个兵在说话。'),
    N('L’un dit : cette fois, c’est pour de vrai.', '一个说：这回是真的了。'),
    N('L’autre dit : pour de vrai, comment ça ?', '另一个说：真的，怎么说？'),
    N('Le premier dit : toutes ces choses qu’il a faites.', '头一个说：他做的那些事。'),
    N('Je restai assis toute la nuit dans la chambre voisine.', '我在隔壁房间坐了整整一夜。'),
    CHAP('Septième partie', '第七部', 'NANTES · LE PROCÈS', '南特 · 审判', 'trial_1')
  ]
});
