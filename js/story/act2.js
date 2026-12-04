/* ==========================================================
   act2.js — 贡比涅 → 鲁昂
   ========================================================== */

S('compiegne_1', {
  bg: 'compiegne_night',
  chars: [{ id: 'jeanne', pos: 'left' }, { id: 'lahire', pos: 'right' }],
  ops: [
    TAG('［Histoire］ 23 mai 1430, Compiègne. Jeanne sort de la ville pour attaquer le camp de Margny ; elle est prise par les Bourguignons.', '［史实］一四三〇年五月二十三日，贡比涅。贞德出城袭击马尔尼营地，为勃艮第人所擒。'),
    N('À Compiègne, en mai, les nuits sont encore froides. Elle devait sortir avant le jour pour frapper le camp bourguignon de Margny.', '五月的贡比涅，夜里还冷。她要在天亮前出城，去袭勃艮第人的马尔尼营地。'),
    N('Le conseil refusait. Elle dit qu’elle reviendrait.', '军议不同意。她说她会回来。'),
    P('lahire', 'Monseigneur, parlez-lui.', '大人，劝劝她。'),
    G('Je lui ai parlé.', '我劝过了。'),
    P('lahire', 'Et vous la laissez partir ?', '那您就放她走？'),
    G('Je l’ai retenue une fois. Elle m’en a voulu trois jours ; elle ne m’a reparlé que le quatrième.', '我拦过她一次。她怨了我三天；第四天才跟我说话。'),
    P('lahire', '…', '……'),
    N('J’étais sur la rive est. Trois cents hommes avec moi, à l’autre bout du pont : c’était la condition du conseil. Elle sortait, je gardais la retraite.', '我在东岸。三百人跟着我，守在桥的另一头：这是军议的条件。她出城，我守退路。'),
    N('On attendait. L’eau montait et descendait contre les piles ; les hommes dormaient assis, l’épée entre les genoux. La Hire posa son échiquier sur un tambour et le couvrit d’un pan de manteau.', '我们在等。河水在桥桩上一涨一落；士兵坐着睡，剑夹在膝间。拉伊尔把棋盘架在一面鼓上，用一角斗篷遮住。'),
    P('lahire', 'Trois façons de passer une rivière, monseigneur. Il y aura bien un jour où ce sera une vraie rivière.', '三条过河的办法，大人。总有一天，河会是真的河。'),
    G('« Un jour » ne coûte rien.', '「总有一天」不花什么钱。'),
    P('lahire', 'Justement. C’est maintenant qu’on paie.', '正是这话。要付钱，是现在。'),
    BAT('compiegne'),
    IF(st => (st.flags.chess_compiegne || 0) === 3, [
      N('Il ramassa les pièces une à une. « Dans les trois que je vous ai montrées, il n’y a pas de troisième solution », dit-il. « Dans la vraie, il y en a toujours une. Il faudra la trouver tout à l’heure. »', '他把棋子一颗颗捡起来。「我给您摆的三个里，没有第三条解法。」他说，「真的那条里，总有第三条。等一会儿您得把它找出来。」'),
      P('lahire', 'Moi, je ne sais que prendre le pont.', '我只会夺桥。')
    ], [
      IF(st => (st.flags.chess_compiegne || 0) >= 2, [
        N('Il compta sur ses doigts. « Deux. Vous voyez les combinaisons, monseigneur. Vous ne voyez pas encore la fin, mais vous voyez les combinaisons. »', '他在手指上数：「两个。您看得见组合，大人。您还看不见结局，但您看得见组合。」')
      ], [
        P('lahire', 'Vous avez joué trop vite.', '您下得太快了。'),
        G('Il fallait décider vite.', '得快。'),
        P('lahire', 'Non. Il fallait décider juste. Ce n’est pas la même dépense.', '不对。得快而准。这两种花费不是一回事。'),
        N('Il ne rangea pas l’échiquier. Il le laissa sur le tambour, les pièces en désordre, et alla voir les chevaux.', '他没有收棋盘，就那么乱着留在鼓上，去看马了。')
      ])
    ]),
    N('Un instant avant le jour, elle sortit. On distinguait mal l’étendard dans la nuit ; on voyait seulement une tache blanche qui bougeait.', '天亮前一刻，她出城了。夜色里看不清旗，只看得见一团白在动。'),
    BG('compiegne_rain'),
    N('La pluie tomba après sa sortie.', '她出城之后，下起雨来。'),
    N('Quelques gouttes d’abord, puis tout le ciel. La pluie éteignit les torches et changea la terre en boue liquide.', '先是几滴，然后整个天都落下来。雨浇灭火把，把地面变成稀泥。'),
    N('J’entendis des cris du côté de Margny. Puis les cloches : les Bourguignons en ont, ils s’en servent pour rassembler leurs troupes.', '马尔尼那边传来喊声。然后是钟声：勃艮第人有钟，用钟聚兵。'),
    FX('shake'),
    N('Elle revint. Elle ramenait ses hommes vers le pont, en bon ordre, fermant toujours la marche.', '她回来了。她带着人朝桥上退，队形齐整，始终走在最后。'),
    N('C’est alors que les Anglais parurent à l’ouest.', '就在那时，英国人从西边出现了。'),
    N('Ils ne venaient pas nous attaquer. Ils attendaient là depuis longtemps.', '他们不是来打我们的。他们在那里等了很久。'),
    G('Le tablier ! Baissez le tablier !', '吊桥！把吊桥放下来！'),
    P('guard', 'Monseigneur, le tablier est déjà baissé !', '大人，吊桥已经放下了！'),
    G('Alors ne le relevez pas !', '那就别拉起来！'),
    P('guard', 'Le gardien du pont a donné l’ordre de le relever !', '守桥的人下令起吊了！'),
    N('Je vis le tablier commencer à monter. Elle était encore dessus. Son cheval buta, elle tomba, et on la tira à bas de sa monture.', '我看见吊桥开始升起。她还在桥上。她的马绊了一下，她摔下来，被人从马上拖了下去。'),
    N('Entre nous : quarante pas, une rivière, et une planche qu’on relevait.', '我们之间：四十步、一条河，和一块正在升起的桥板。'),
    CH('Quarante pas.', '四十步。', [
      {
        t: '« Traversez ! Reprenez-la ! »', z: '「过河！把她抢回来！」', light: 3, flag: 'charge_bridge',
        reply: [
          N('Nous entrâmes dans l’eau. Elle montait jusqu’aux reins, le fond était de vase ; au troisième pas, des hommes s’enfoncèrent.', '我们下了水。水到腰，河底是淤泥；走到第三步，就有人陷了下去。'),
          N('Les archers de l’autre rive attendirent que nous fussions au milieu pour tirer.', '对岸的弓手等我们走到河当中才放箭。'),
          N('Quand je touchai la berge, il me restait une quarantaine d’hommes. Nous arrivâmes à la tête du pont : le tablier était relevé jusqu’en haut.', '我摸到岸边时，只剩下四十来人。我们赶到桥头：吊桥已经升到顶了。'),
          N('On l’avait jetée en travers d’une selle et emmenée. Elle ne cessait de me regarder. Aujourd’hui encore, je ne suis pas sûr qu’elle criait mon nom.', '他们把她横搭在马鞍上带走了。她一直看着我。直到今天，我也不确定她喊的是不是我的名字。'),
          G('…', '……'),
          P('lahire', 'Monseigneur, replions-nous. Insister, c’est mourir.', '大人，收兵吧。再往前就是送死。'),
          N('Nous revînmes. Quatre-vingt-onze morts. Le lendemain matin, le tablier fut baissé de nouveau, comme si rien n’était arrivé.', '我们退了回来。死了九十一人。第二天早上，吊桥又放了下来，仿佛什么都没发生过。')
        ]
      },
      {
        t: '« Le gué, mais dix hommes seulement : le reste tient le pont. »', z: '「走浅滩，但只给十个人；其余守桥。」', light: 2, flag: 'split_force',
        show: st => (st.flags.chess_compiegne || 0) === 3,
        reply: [
          G('Dix hommes au gué. Le reste avec moi, sur le pont.', '十个人去浅滩。其余跟我守桥。'),
          P('lahire', 'Aux échecs, on ne joue qu’un coup à la fois.', '下棋一次只能走一步。'),
          G('Alors jouons-le bien.', '那就把它走好。'),
          N('Les dix passèrent à gué dans la nuit. Ils touchèrent l’autre rive au moment où les Anglais sortaient du bois ; ils tirèrent, ils crièrent, ils ne firent rien du tout.', '那十个人夜里过了浅滩。他们到对岸时，英国人正从林子出来；他们开枪、喊，什么也没做成。'),
          N('Le gué, lui, était bon. On me le dit plus tard : trois cents hommes l’auraient passé. Ce n’était pas le gué qui manquait, c’étaient les hommes — et mes hommes étaient déjà de l’autre côté de la rivière, à quarante pas.', '浅滩本身是好的。后来有人告诉我：三百人也过得去。缺的不是浅滩，是人；而我的人已经在河对面，离我四十步。'),
          N('J’avais calculé deux coups dans une partie où l’on n’en joue qu’un. C’est une faute de joueur, et il n’y a pas de carte au monde où elle se voie.', '我在只能走一步的棋里算了两步。这是棋手的错，而世上没有一张地图能把它画出来。')
        ]
      },
      {
        t: '(Rester immobile. Rappeler les hommes et rentrer.)', z: '（原地不动。召回人马，回城。）', dark: 3, flag: 'held_back',
        reply: [
          G('Retraite.', '退。'),
          P('lahire', 'Monseigneur !', '大人！'),
          G('Retraite.', '退。'),
          N('Je restai sur la berge à regarder la tache blanche rétrécir, devenir un point, disparaître derrière une haie de lances. La pluie lava ce que j’avais sur le visage.', '我留在岸边，看着那团白越来越小，变成一个点，消失在一排长矛后面。雨水洗掉了我脸上的东西。'),
          N('Je me disais : je garde le pont. Le pont tient, la ville tient. La ville tient, et il y aura une prochaine bataille.', '我对自己说：我守住了桥。桥在，城就在。城在，就还有下一仗。'),
          N('Cette raison était parfaitement juste. Je m’en suis servi des années.', '这个道理完全正确。我用了它很多年。'),
          N('Elle n’a rien perdu de sa justesse.', '它一点也没有失去它的正确。'),
          G('…', '……'),
          G('J’ai souvent pensé à ce qui serait arrivé si j’étais entré dans l’eau, ce jour-là.', '我常常想，那天要是我下了水，会怎么样。'),
          G('Souvent. La réponse est toujours la même : je serais mort.', '常常想。答案总是一样：我会死。'),
          G('Mort, et elle aurait su que j’avais essayé.', '死了，而她就会知道，我试过。')
        ]
      },
      {
        t: '« Je prends vingt hommes et je passe par le gué, en aval. »', z: '「我带二十人，从下游的浅滩过河。」', light: 2, flag: 'ford',
        reply: [
          G('Le gué ! Le gué, en aval !', '浅滩！下游的浅滩！'),
          P('lahire', 'Il est encore temps ?', '还来得及吗？'),
          G('Je ne sais pas ! Suivez-moi !', '我不知道！跟我来！'),
          N('Nous courûmes deux lieues. La vase du gué était plus profonde que la rivière ; les chevaux refusèrent, et ce furent les hommes qui les tirèrent.', '我们跑了两里约。浅滩的泥比河水还深；马不肯走，是人把马拖过去的。'),
          N('Quand nous atteignîmes l’autre rive, ils reculaient déjà vers Margny. Son cheval blanc était au milieu de la colonne, bien visible.', '我们到对岸时，他们已经在往马尔尼退了。她的白马在队伍中间，看得很清楚。'),
          N('Je les suivis trois lieues. Quand j’arrivai à Margny, le jour se levait, la palissade était fermée, et derrière elle se tenaient mille hommes.', '我追了三里约。到马尔尼时天已亮，木栅关着，栅后站着上千人。'),
          N('Je restai longtemps devant cette palissade. La pluie avait cessé.', '我在栅前站了很久。雨已经停了。'),
          N('On raconta plus tard qu’un maréchal en habits trempés était resté une demi-heure devant le camp ennemi, et que personne ne put le décider à partir.', '后来有人说：一位元帅穿着湿透的衣服，在敌营前站了半个时辰，谁也劝不走他。')
        ]
      }
    ]),
    N('On disait en ville qu’au moment d’être prise, elle n’avait cessé de crier : « Retenez-les ! Ne vous occupez pas de moi ! »', '城里人说，她被擒的那一刻，一直喊：「你们挡住他们！别管我！」'),
    N('Je ne sais pas si cette phrase est vraie ou si on l’a inventée. Ce que je sais, c’est qu’après ce jour-là, plus personne ne chanta à Compiègne.', '我不知道这句话是真的，还是有人编的。我只知道，那一天之后，贡比涅再没有人唱歌。'),
    CHAP('Une captive', '一个俘虏', 'Personne n’a fait d’offre', '没有人出价', 'compiegne_2')
  ]
});

/* ---------------- 俘虏的冬天 ---------------- */
S('compiegne_2', {
  bg: 'machecoul_hall',
  chars: [{ id: 'lahire', pos: 'right' }],
  ops: [
    TAG('［Histoire］ 1430. Jeanne est vendue par les Bourguignons aux Anglais. Charles VII ne paie aucune rançon.', '［史实］一四三〇年，贞德被勃艮第人卖给英国人。查理七世不曾为她付赎金。'),
    N('On la vendit une fois, puis une seconde. D’abord au duc de Bourgogne, puis aux Anglais. Le prix : dix mille livres, plus une solde en retard.', '她被卖了一次，又卖了一次。先给勃艮第公爵，再给英国人。价钱：一万利弗尔，外加一份欠饷。'),
    N('J’envoyai des hommes pour négocier.', '我派人去谈。'),
    P('lahire', 'Ils ne vendent pas.', '他们不卖。'),
    G('Offrez le double.', '出双倍。'),
    P('lahire', 'Monseigneur, ce n’est pas une question d’argent.', '大人，这不是钱的问题。'),
    G('C’est quoi, alors ?', '那是什么问题？'),
    P('lahire', 'Ils veulent la juger comme sorcière. Si elle est sorcière, celui qui a été couronné à Reims ne tient plus debout.', '他们要以女巫审她。她若是女巫，在兰斯加冕的那个人就站不住了。'),
    G('…', '……'),
    P('lahire', 'Vous comprenez ? Ils ne veulent pas tuer une femme. Ils veulent tuer ce jour-là.', '您明白吗？他们不是要杀一个女人。他们是要杀那一天。'),
    N('Je restai assis longtemps sans rien dire.', '我坐了很久，一句话没说。'),
    G('Et le roi ?', '国王呢？'),
    P('lahire', 'Le roi est à Chinon. Il n’a même pas envoyé d’émissaire.', '国王在希农。他连使节都没派。'),
    G('Je paierai.', '我付。'),
    P('lahire', 'Monseigneur, vous avez déjà payé beaucoup.', '大人，您已经付了很多。'),
    G('Alors je vends des terres.', '那我就卖地。'),
    P('lahire', '…', '……'),
    P('lahire', 'Monseigneur. Je vais vous dire une chose désagréable.', '大人。我要说一句不好听的话。'),
    G('Dites.', '说。'),
    P('lahire', 'Vendez vos terres, vendez-en tant que vous voudrez : vous ne rachèterez jamais « quelqu’un qui met le roi mal à l’aise ».', '您卖地，卖多少都行：您永远赎不回一个「让国王不自在的人」。'),
    N('La Hire avait vieilli. Ses yeux brillaient encore, mais ses paupières tombaient.', '拉伊尔老了。他的眼睛还亮，眼皮却垂下来了。'),
    G('Alors pourquoi restez-vous ?', '那您为什么还留着？'),
    P('lahire', 'Parce que je ne sais pas lire et que je ne sais pas raisonner. Je sais me battre, et suivre quelqu’un qui me paraît encore droit.', '因为我不识字，也不会讲道理。我会打仗，会跟着一个在我看来还算笔直的人。'),
    G('Vous la suivez encore ?', '您还跟着她？'),
    P('lahire', 'Elle n’est pas là. Je suis son étendard.', '她不在了。我就是她的旗。'),
    CH('La carte de Rouen est étalée sur la table.', '鲁昂的地图摊在桌上。', [
      {
        t: '« Il me faut des hommes. Des hommes prêts à mourir pour elle. »', z: '「我要人。要肯为她去死的人。」', light: 2, flag: 'raise_men',
        reply: [
          P('lahire', 'Alors je vous en trouverai. Des qui ne coûtent rien.', '那我去给您找。找不用花钱的。'),
          G('Ceux qui ne coûtent rien ne sont pas sûrs.', '不用花钱的，靠不住。'),
          P('lahire', 'Sûrs, si. Ceux qui ne demandent rien viennent payer une dette.', '靠得住。什么都不图的人，是来还债的。'),
          N('En trois mois, je rassemblai deux cents hommes. Des vétérans, des sans-logis, des bateliers qu’elle avait tirés de l’eau à Orléans.', '三个月里，我聚了两百人。老兵、无家可归的人、她在奥尔良从水里拉上来的船夫。')
        ]
      },
      {
        t: '« J’achète des hommes. Le plus possible. »', z: '「我买人。越多越好。」', dark: 2, flag: 'buy_men',
        reply: [
          G('Cinq livres par cavalier.', '每名骑兵五利弗尔。'),
          P('lahire', 'À ce prix, vous aurez des hommes qui tiennent à leur argent plus qu’à leur vie.', '这个价，您买到的人爱钱胜过爱命。'),
          G('Je ne veux plus que des hommes qui ne tiennent pas à leur vie.', '我正要不爱命的人。'),
          N('J’en achetai trois cents. Ils prirent l’argent, se tinrent très droits, et n’avaient rien dans les yeux.', '我买了三百人。他们收了钱，站得很直，眼里什么都没有。'),
          N('J’ai su plus tard que les hommes achetés à prix d’argent commencent par compter, à l’instant décisif.', '后来我才知道，用钱买来的人，到了要紧的那一刻，第一件事是算账。')
        ]
      },
      {
        t: '« Attendez. Je veux d’abord savoir si cela vaut la peine. »', z: '「等等。我要先知道这事值不值。」', dark: 3, flag: 'hesitate',
        reply: [
          P('lahire', '…', '……'),
          P('lahire', 'Monseigneur.', '大人。'),
          G('J’ai dit d’attendre.', '我说了等。'),
          P('lahire', 'J’ai attendu quatre ans, qu’elle vienne de Lorraine à Chinon.', '我等了四年，等她从洛林到希农。'),
          G('…', '……'),
          P('lahire', 'Attendez, vous. Moi, j’ai fini d’attendre.', '您等吧。我等够了。'),
          N('Il partit. Trois jours après, il revint avec tous les hommes qu’il avait pu rassembler. Il ne reparla jamais de cette histoire.', '他走了。三天后，他带着能聚起来的人回来了。这件事他再没提过。'),
          N('Ce jour-là, j’économisai une somme. Cette somme servit plus tard à acheter l’argenterie de Machecoul.', '那一天，我省下一笔钱。这笔钱后来用来买马什库勒的银器。')
        ]
      }
    ]),
    N('Cet hiver-là fut très froid. À Machecoul, je brûlai beaucoup de bois ; la chaleur remplissait la salle, les vitres ruisselaient.', '那年冬天很冷。在马什库勒，我烧了很多木柴；热气塞满大厅，窗玻璃上淌水。'),
    N('Je me réveillais souvent au milieu de la nuit, parce que quelqu’un, dans mon rêve, épelait toujours le même nom : J, e, a, n, n, e. J, e, a, n, n, e.', '我常在半夜醒来，因为梦里总有人在拼同一个名字：贞、德。贞、德。'),
    N('Mon écriture était laide. Je l’écrivis bien des fois ; quand le papier n’eut plus de place, je l’écrivis sous la table.', '我的字很丑。我写了很多遍；纸上写不下了，就写在桌子底下。'),
    CHAP('Quatrième partie', '第四部', 'ROUEN · 1431', '鲁昂 · 一四三一', 'rouen_1')
  ]
});

/* ---------------- 鲁昂 · 劫狱 ---------------- */
S('rouen_1', {
  bg: 'rouen_market',
  chars: [{ id: 'lahire', pos: 'right' }],
  ops: [
    TAG('［Histoire］ De février à mai 1431, Jeanne est jugée à Rouen par un tribunal d’Église.', '［史实］一四三一年二月至五月，贞德在鲁昂受教会法庭审判。'),
    N('Il y avait beaucoup de soldats dans les rues de Rouen. Les Anglais tenaient là la moitié d’une armée pour surveiller une seule personne.', '鲁昂的街上到处是兵。英国人把半支军队放在这里，只为看守一个人。'),
    N('Je me fis marchand de laine et restai quarante jours dans la ville.', '我扮成羊毛商人，在城里住了四十天。'),
    P('lahire', 'Le capitaine des gardes a donné son prix.', '守军队长开了价。'),
    G('Combien ?', '多少？'),
    P('lahire', 'Deux mille.', '两千。'),
    G('Payez.', '付。'),
    P('lahire', 'Il demande autre chose.', '他还要别的。'),
    G('Quoi ?', '什么？'),
    P('lahire', 'Une lettre scellée du sceau du roi. En cas de malheur, il veut un paravent.', '一封盖着国王玺印的信。万一出了事，他要一块挡箭牌。'),
    N('J’écrivis une lettre. Le sceau, je le gravai moi-même. Trois jours de travail ; il était plus vrai que le vrai.', '我写了一封信。玺印是我自己刻的。刻了三天；比真的还真。'),
    P('lahire', '… Monseigneur, c’est la mort.', '……大人，这是死罪。'),
    G('Je sais.', '我知道。'),
    P('lahire', 'Je ne vous fais pas la morale. Je vous avertis : ne prenez pas cela pour un marché ordinaire.', '我不是要劝您。我是提醒您：别把这事当成一桩寻常买卖。'),
    G('La Hire.', '拉伊尔。'),
    P('lahire', 'Hmm.', '嗯。'),
    G('De ma vie, je n’ai rien fait qui ne fût calculé.', '我这一辈子，没做过一件不算计的事。'),
    P('lahire', 'Je sais.', '我知道。'),
    G('Je voudrais essayer une fois.', '我想试一次。'),
    P('lahire', '…', '……'),
    P('lahire', 'Alors j’essaie aussi.', '那我也试一次。'),
    N('Nous fixâmes un jour : le 24 mai. On devait la mener au cimetière Saint-Ouen et la faire abjurer en public. Un homme qu’on promène dans la rue, on peut l’enlever.', '我们定下了日子：五月二十四日。那天要押她去圣乌昂墓地当众弃罪。一个被押在街上走的人，是可以抢的。'),
    N('La nuit du 23 mai, le capitaine fut muté. On le remplaça par un homme venu de Normandie, qui ne nous connaissait pas.', '五月二十三日夜，队长被调走了。换上一个诺曼底来的人，他不认识我们。'),
    N('Les Anglais doublèrent la garde, au motif d’« empêcher l’hérétique de fuir ».', '英国人加了一倍的岗哨，理由是要「防异端逃跑」。'),
    N('J’avais deux cents hommes, soixante chevaux, quatre bateaux. J’avais tout. Je n’avais rien.', '我有两百人、六十匹马、四条船。我什么都有。我什么也没有。'),
    N('Cette nuit-là, je ne dormis pas. La Hire monta avec l’échiquier et le posa par terre entre nous deux, sans un mot.', '那一夜我没睡。拉伊尔带着棋盘上来，一声不响地放在我们中间的地上。'),
    P('lahire', 'Il y a un homme en bas qui parle trop. Ça ne m’empêche pas de dormir ; ça m’empêche de compter.', '楼下有个人话太多。这不妨碍我睡，妨碍我算。'),
    G('Alors comptez avec moi.', '那就跟我一起算。'),
    P('lahire', 'Je ne sais pas compter, monseigneur. Je sais regarder. Montrez-moi trois fins, je vous dirai laquelle ressemble à demain.', '我不会算，大人。我会看。您给我摆三个残局，我告诉您哪一个像明天。'),
    BAT('rouen'),
    IF(st => (st.flags.chess_rouen || 0) === 3, [
      P('lahire', 'La troisième ressemble à demain.', '第三个像明天。'),
      G('Elle ressemble à demain parce qu’on y donne tout.', '它像明天，是因为在那里得把什么都送掉。'),
      P('lahire', 'Oui.', '是。'),
      N('Il dit cela sans baisser la voix, comme on constate le temps qu’il fait.', '他说这话没有压低嗓音，像在说天气。')
    ], [
      IF(st => (st.flags.chess_rouen || 0) >= 2, [
        P('lahire', 'La deuxième ressemble à demain. La première, non : dans la première, on gagne.', '第二个像明天。第一个不像：第一个里，人赢了。')
      ], [
        P('lahire', 'Aucune ne ressemble à demain.', '没有一个像明天。'),
        G('Pourquoi ?', '为什么？'),
        P('lahire', 'Parce que dans vos trois fins, on sait où sont les pièces.', '因为在您这三个残局里，人知道子在哪里。')
      ])
    ]),
    CH('Le 24 mai au matin, on la mènera dans la rue.', '五月二十四日早上，她会被押到街上。', [
      {
        t: '« L’assaut. Aujourd’hui même. »', z: '「强攻。就在今天。」', light: 3, flag: 'assault_rouen',
        reply: [
          G('Tout le monde à cheval.', '全体上马。'),
          P('lahire', 'Monseigneur, il y a trois mille personnes dans la rue.', '大人，街上有三千人。'),
          G('Je sais.', '我知道。'),
          P('lahire', 'Alors vous savez ce que c’est, deux cents contre trois mille ?', '那您知道两百对三千是什么吗？'),
          G('Une chance.', '是一个机会。'),
          N('Quand nous entrâmes, elle était déjà sur l’estrade du cimetière. Elle portait des habits de femme ; on lui avait rasé la moitié de la tête.', '我们冲进去时，她已经站在墓地的台上了。她穿着一身女装；半边头发被剃掉了。'),
          N('Elle leva les yeux et me vit. Je ne sais pas si elle me reconnut. J’avais un heaume de fer et j’étais au milieu d’une foule.', '她抬眼看见了我。我不知道她有没有认出我。我戴着铁盔，又夹在人群里。'),
          N('Elle ouvrit la bouche et récita quelque chose. Je n’entendais pas. Ceux qui étaient près d’elle dirent qu’elle avait abjuré.', '她张了张嘴，念了一段什么。我听不见。离她近的人说，她弃了罪。'),
          N('Je m’arrêtai. Mon cheval fit un demi-tour sur place.', '我停住了。我的马在原地转了半圈。'),
          N('J’ai pensé ensuite : si j’avais chargé à cet instant, serait-elle partie avec moi ?', '后来我想：要是我在那一刻冲上去，她会不会跟我走？'),
          N('J’ai pensé aussi : si j’avais vraiment chargé, peut-être n’aurait-elle pas eu le temps d’abjurer, et on l’aurait tuée sur place.', '我又想：要是我真冲了，也许她来不及弃罪，当场就被杀了。'),
          N('Ces deux pensées, je les ai alternées pendant onze ans.', '这两个念头，我轮流想了十一年。')
        ]
      },
      {
        t: '« La troisième solution : la maison où ils la logent. Ni la rue, ni le bûcher. »', z: '「第三种解法：关她的那间屋子。不是街上，也不是火堆。」', light: 2, flag: 'third_move',
        show: st => ((st.flags.chess_blois || 0) + (st.flags.chess_compiegne || 0)) >= 5,
        reply: [
          G('Ni la rue, ni le bûcher. La maison.', '不是街上，也不是火堆。是那间屋子。'),
          P('lahire', 'Il y a douze hommes dedans.', '里面有十二个人。'),
          G('Deux suffisent, si la porte s’ouvre de l’intérieur.', '只要门从里面开，两个人就够。'),
          N('J’achetai le maçon, puis le porteur d’eau, puis un garçon de cuisine. Ce sont les gens qu’on n’achète pas qui coûtent cher ; ceux-là me coûtèrent dix livres.', '我买通了石匠，再买通挑水的，又买通厨下一个杂役。难买的人才贵；这三个人只花了我十利弗尔。'),
          N('Dans la nuit du 23, deux des miens furent dans la cour. Au matin ils n’y étaient plus : les Anglais relevèrent les sentinelles à la troisième heure, et les nouvelles ne connaissaient personne.', '二十三日的夜里，我有两个人在院子里。天亮时他们不在了：英国人在三更换了岗，新来的人谁也不认识。'),
          N('On les pendit le 25, deux jours après. Elle apprit leurs noms en prison, par une femme de service, et elle fit dire qu’on priât pour eux.', '二十五日，也就是两天之后，他们被绞死了。她在狱里从一个帮佣的女人那里知道了他们的名字，还让人传话说，替他们祈祷。'),
          N('Il y avait donc une troisième solution. Elle était juste, et elle ne suffisait pas. Aux échecs, on n’a que des pièces qui obéissent.', '所以确实有第三种解法。它是对的，只是不够。棋盘上的子，都是听话的。')
        ]
      },
      {
        t: '« Attendons le jour de l’exécution. Plus la foule est grande, plus le désordre est grand. »', z: '「等到行刑那天。人越多，乱子越大。」', dark: 2, flag: 'wait_exec',
        reply: [
          G('On ne bouge pas. Jusqu’au dernier jour.', '不动。等到最后一天。'),
          P('lahire', 'Le dernier jour, cela veut dire quoi ?', '最后一天是什么意思？'),
          G('Le jour du bûcher. La place sera pleine, et leurs propres gens seront désemparés.', '上火刑柱那天。广场会挤满人，他们自己的人也会乱。'),
          P('lahire', '… Monseigneur, en attendant ce jour, elle peut être morte.', '……大人，等到那天，她可能已经死了。'),
          G('C’est pour cela qu’il faut agir avant.', '所以才要赶在那之前动手。'),
          P('lahire', 'Et s’ils ne lui laissent pas d’« avant » ?', '要是他们不给她「之前」呢？'),
          N('Il n’ajouta rien. Nous savions tous deux que ce genre de chose ne se calcule pas.', '他没有再说。我们都知道，这种事是算不出来的。'),
          N('Ce jour-là, je la regardai abjurer sur l’estrade, je les regardai lui glisser un papier dans la main pour qu’elle y mette sa marque.', '那一天，我看着她站在台上弃罪，看着他们把一张纸塞进她手里，让她画押。'),
          N('Elle ne savait pas lire. Elle signa.', '她不识字。她画了。'),
          N('J’étais dans la foule, à trente pas, et je ne fis rien. Ces trente pas, je les ai mesurés en moi pendant onze ans.', '我在人群里，隔着三十步，什么也没做。这三十步，我在心里量了十一年。')
        ]
      },
      {
        t: '(Acheter le moine de garde et lui faire passer un billet.)', z: '（买通看守的修士，给他递一张纸条。）', light: 2, flag: 'note',
        reply: [
          G('Je ne peux pas entrer. Un billet, si.', '我进不去。纸条可以。'),
          P('lahire', 'Elle ne sait pas lire.', '她不识字。'),
          G('Je sais.', '我知道。'),
          N('Sur le papier je n’écrivis rien. Je dessinai une croix, maladroite, comme un enfant. Puis un étendard.', '纸上我一个字也没写。我画了一个十字，拙劣得像孩子画的。然后画了一面旗。'),
          N('Je fis dire au moine qu’on attendait dehors, qu’on attendait le moment où l’on pourrait agir.', '我让人告诉那修士：外面有人在等，在等能动手的时刻。'),
          N('Le lendemain, le moine sortit. Il dit qu’elle avait regardé longtemps, puis plié le billet et l’avait glissé dans ses habits.', '第二天，修士出来了。他说她看了很久，然后把纸条折起来，塞进了衣服里。'),
          N('Elle n’eut qu’une phrase en retour.', '她只回了一句话。'),
          G('Laquelle ?', '哪一句？'),
          P('lahire', 'Elle a dit : « Dites-lui de ne pas tuer pour moi. »', '她说：「叫他别为我杀人。」'),
          N('Assis près de la fenêtre, j’y pensai toute la nuit.', '我坐在窗边，想了一整夜。'),
          N('Au lever du jour, je décidai de faire comme prévu.', '天亮时，我决定照原计划做。'),
          N('Dans ma vie, j’ai pris bien des fois cette décision : entendre sa voix, et faire le contraire de ce qu’elle disait.', '这一辈子，我很多次这样决定：听见她的声音，然后做和她说的相反的事。')
        ]
      }
    ]),
    N('Le 28 mai, on annonça qu’elle était « retombée dans l’hérésie » parce qu’elle avait repris des habits d’homme.', '五月二十八日，他们宣布她「重陷异端」，因为她又穿上了男人的衣服。'),
    N('Ces habits, on les avait posés au bord de son lit. Elle avait jeté dehors la robe de femme.', '那些衣服是他们放在她床边的。她把女装扔了出去。'),
    N('Le 29, le tribunal la condamna au feu.', '二十九日，法庭判她火刑。'),
    N('Le 30 au matin, le ciel de Rouen était beau. D’une beauté indécente.', '三十日早上，鲁昂的天很好。好得不体面。'),
    CHAP('Cinquième partie', '第五部', '30 MAI 1431', '一四三一年五月三十日', 'rouen_2')
  ]
});

/* ---------------- 火 ---------------- */
S('rouen_2', {
  bg: 'rouen_market',
  chars: [{ id: 'lahire', pos: 'right' }],
  ops: [
    TAG('［Histoire］ 30 mai 1431, Vieux-Marché de Rouen. Jeanne est brûlée vive, à dix-neuf ans.', '［史实］一四三一年五月三十日，鲁昂老市集。贞德被活活烧死，年十九岁。'),
    N('Autour du Vieux-Marché, on avait monté trois rangs de palissades. Derrière, des soldats anglais ; derrière les soldats, toute la ville.', '老市集四周立起了三道木栅。栅后是英国兵；兵后是全城的人。'),
    N('J’étais au milieu de la foule, un peu à gauche, sous un vieux capuchon. La Hire était à ma droite ; une de ses mains me tenait le bras.', '我在人群中间，略偏左，戴着一顶旧兜帽。拉伊尔在我右边；他一只手一直抓着我的胳膊。'),
    P('lahire', 'Monseigneur, si vous bougez, nous mourons tous ici aujourd’hui.', '大人，您要是动一下，我们今天全都死在这儿。'),
    G('Je sais.', '我知道。'),
    P('lahire', 'Promettez-moi.', '答应我。'),
    G('…', '……'),
    P('lahire', 'Monseigneur.', '大人。'),
    G('Je promets.', '我答应。'),
    N('Quand on l’amena, il y avait tant de monde que je ne vis que le chapeau. Un haut chapeau de papier, couvert d’inscriptions. Elle ne voyait pas son chemin ; on la poussait.', '他们押她过来时，人太多，我只看见那顶帽子。一顶纸糊的高帽，写满了字。她看不见路；有人推着她走。'),
    N('Quelqu’un lut un long texte. La voix était belle, comme on lit un poème.', '有人念了一段很长的文。声音很好听，像在念诗。'),
    N('Elle s’assit sur le bûcher. Le bûcher était haut, il lui montait jusqu’à la poitrine.', '她在柴堆上坐下。柴堆很高，齐到她胸口。'),
    N('Puis elle leva la tête et dit une phrase. Le vent en emporta la moitié.', '然后她抬起头，说了一句话。风把一半吹走了。'),
    G('Qu’est-ce qu’elle dit ?', '她说什么？'),
    P('lahire', 'Elle demande une croix.', '她要一个十字架。'),
    N('Sur la place, il y avait tant de prêtres, tant de croix, tant de gens. Pas un ne bougea.', '广场上有那么多教士、那么多十字架、那么多人。没有一个人动。'),
    N('Finalement, ce fut un soldat anglais : il ramassa deux morceaux de bois, les lia avec ses propres lacets, et le lui passa à travers la palissade.', '最后是一个英国兵：他捡了两根木条，用自己的鞋带绑起来，隔着木栅递给她。'),
    N('Elle appuya cette croix contre sa poitrine, très fort.', '她把那十字架紧紧按在胸口。'),
    N('J’ai vu bien des miracles dans ma vie. Ils arrivent le plus souvent dans les endroits très calmes.', '我这一辈子见过不少奇迹。它们多半出现在极安静的地方。'),
    N('À cet instant, il y avait dix mille personnes sur la place, et personne ne parlait.', '那一刻，广场上有一万人，没有一个人说话。'),
    N('Puis elle dit une seconde phrase. Cette fois, j’entendis.', '接着她说了第二句。这一句，我听见了。'),
    J('Jésus.', '耶稣。'),
    N('Elle le dit deux fois.', '她说了两遍。'),
    N('Le feu fut allumé par le bas. La fumée d’abord, la flamme ensuite. La fumée était blanche, très légère, elle montait comme un drap qu’on tire lentement.', '火从下面点起来。先是烟，然后是火。烟是白的，很轻，像有人慢慢拉起床单那样升上去。'),
    FX('fire'),
    N('La main de La Hire se serrait de plus en plus sur mon bras. Ses ongles entraient dans ma chair. Je ne lui demandai pas de lâcher.', '拉伊尔的手越抓越紧。他的指甲掐进我的肉里。我没有叫他松开。'),
    N('Je comptais. Comme à Orléans. Elle est là, elle est là, elle est là —', '我在数。像在奥尔良那样。她在，她在，她在——'),
    N('Au trentième compte, je ne pus plus compter.', '数到第三十下，我数不下去了。'),
    N('Parce qu’elle cria.', '因为她喊了。'),
    N('Pas un hurlement. Quelqu’un qui appelle un nom, de toutes ses forces, comme pour le rappeler de très loin.', '不是惨叫。是一个人在用尽全力叫一个名字，像要把那名字从极远的地方喊回来。'),
    G('…', '……'),
    FX('ash'),
    BG('rouen_after'),
    N('Le feu brûla jusqu’au soir. On rajouta du bois trois fois.', '火烧到晚上。他们添了三次柴。'),
    N('Le bourreau raconta plus tard que son cœur n’avait pas brûlé. Il dit l’avoir ramassé avec les autres cendres et jeté dans la Seine.', '刽子手后来说，她的心没有烧掉。他说他把那颗心和别的灰一起收起来，扔进了塞纳河。'),
    N('Certains dirent qu’il mentait. D’autres, que c’était une chose laissée par le diable.', '有人说他撒谎。也有人说，那是魔鬼留下的东西。'),
    N('Je sais seulement qu’à la fin, elle n’a pas pu me rendre ce qu’elle tenait.', '我只知道，到最后，她没能把她手里的东西还给我。'),
    N('La bague est restée à son doigt.', '那枚戒指留在了她指上。'),
    BG('fire_abstract'),
    N('Cette nuit-là, je restai au bord de l’eau, à Rouen, jusqu’au jour.', '那一夜，我在鲁昂的河边坐到天亮。'),
    N('Il y avait des bateaux sur le fleuve, des lanternes sur les bateaux. Les Anglais buvaient en ville pour fêter la mort d’une fille de dix-neuf ans.', '河上有船，船上有灯。英国人在城里喝酒，庆祝一个十九岁女孩的死。'),
    P('lahire', 'Monseigneur. Il faut partir.', '大人。该走了。'),
    G('La Hire.', '拉伊尔。'),
    P('lahire', 'Hmm.', '嗯。'),
    G('J’ai toujours bien su compter, n’est-ce pas ?', '我一向很会算，是不是？'),
    P('lahire', '… Oui.', '……是。'),
    IF(st => (st.flags.chess_total || 0) >= 7, [
      N('Sur le quai, plus tard, je pensai à l’échiquier de cuir et aux neuf fins de partie. Je les avais toutes trouvées. Trouver ne sert à rien : il faut que la main soit sur l’échiquier, et la mienne n’y était pas.', '后来在河岸上，我想到那副皮棋盘和那九个残局。我全都找出来了。找出来没有用：手得落在棋盘上，而我的手没有落在那里。')
    ], [
      IF(st => (st.flags.chess_total || 0) <= 2, [
        N('Sur le quai, plus tard, je pensai à l’échiquier de cuir. Neuf positions, et je n’en avais presque rien vu. Ce jour-là non plus, je n’avais rien vu : j’avais vu un compte.', '后来在河岸上，我想到那副皮棋盘。九个局面，我几乎什么都没看出来。这一天我也什么都没看出来：我看见的是一笔账。')
      ], [])
    ]),
    G('Alors dites-moi : aujourd’hui, j’ai bien compté ou mal compté ?', '那您告诉我：今天这一笔，我算对了，还是算错了？'),
    P('lahire', '…', '……'),
    P('lahire', 'Monseigneur, il y a des comptes qui ne se font pas comme ça.', '大人，有些账不是这么算的。'),
    G('Comment se font-ils, alors ?', '那该怎么算？'),
    P('lahire', 'Je ne sais pas. Je ne sais que me battre.', '我不知道。我只会打仗。'),
    N('Il se leva, jeta son manteau sur son épaule. Fit deux pas, puis se retourna.', '他站起来，把斗篷往肩上一搭。走了两步，又回过头。'),
    P('lahire', 'Monseigneur.', '大人。'),
    G('Hmm.', '嗯。'),
    P('lahire', 'Moi non plus, je n’ai pas bougé aujourd’hui.', '今天，我也没有动。'),
    N('Là-dessus il partit. Ce fut notre dernière conversation. Il mourut l’année suivante, dans un siège dont je ne saurais même pas dire le nom.', '说完他就走了。那是我们最后一次说话。第二年他死在一次围城战里，我连那地方的名字都说不出来。'),
    N('Je restai seul au bord de l’eau jusqu’au lever du soleil.', '我一个人在河边待到日出。'),
    N('Le soleil frappait le fleuve, très clair, à en faire mal aux yeux.', '太阳打在河面上，亮得刺眼。'),
    N('Quand je me levai, mes genoux étaient raides. Je fis quelques pas en m’appuyant à la rambarde, et une chose me devint claire.', '我站起来时，膝盖是硬的。我扶着栏杆走了几步，有一件事忽然清楚了。'),
    N('Cette chose était simple : les gens de bien ne viendront pas.', '那件事很简单：好人不会来。'),
    N('Les gens de bien sont morts, morts sur du bois, une croix faite de deux lacets dans la main.', '好人都死了，死在木头上，手里握着一根用两根鞋带绑成的十字架。'),
    N('Alors, à partir d’aujourd’hui, c’est moi qui fixerai les règles.', '那么，从今天起，规矩由我来定。'),
    N('— Ce passage, c’est sous la potence que je l’ai dit à l’évêque. En l’entendant, il a changé de visage.', '——这一段，是我在绞架底下对主教说的。他听着，脸色变了。'),
    CHAP('Sixième partie', '第六部', 'MACHECOUL · 1432—1440', '马什库勒 · 一四三二至一四四〇', 'void_1')
  ]
});
