/* ==========================================================
   act1.js — 奥尔良 → 兰斯
   ========================================================== */

S('orleans_1', {
  bg: 'orleans_dusk',
  chars: [{ id: 'lahire', pos: 'right' }, { id: 'jeanne', pos: 'left' }],
  ops: [
    TAG('［Histoire］ Avril 1429, de Blois à Orléans. Le convoi de vivres remonte la Loire.', '［史实］一四二九年四月，自布卢瓦往奥尔良。粮队沿卢瓦尔河上溯。'),
    N('En avril, des chatons de saule flottaient sur la Loire. Nous étions quatre cents, avec deux cents charrettes de vivres, cloués dans un coude du fleuve par un vent contraire, de l’après-midi jusqu’à la nuit.', '四月里，柳絮在卢瓦尔河上漂着。我们四百人、两百车粮，被逆风钉在河湾里，从午后一直到入夜。'),
    P('lahire', 'Le vent est mauvais. On ne partira pas aujourd’hui.', '风不对。今天走不了。'),
    N('Sur l’eau, les bateaux à fond plat se touchaient presque ; les bateliers fumaient accroupis à la proue, comme une rangée d’enfants qui attendent d’être grondés.', '水面上平底船几乎挨在一起；船夫蹲在船头抽烟，像一排等着挨骂的孩子。'),
    P('lahire', 'Cette guerre me dégoûte. À Orléans, on mange les chevaux ; nous, on attend le vent sur un fleuve.', '这仗让我恶心。奥尔良城里在吃马；我们在这儿等风。'),
    G('Demain matin, le vent tournera peut-être.', '明天早上，风或许会转。'),
    P('lahire', 'Le vent ne tourne pas parce qu’on est du bon côté.', '风不会因为我们在正理这一边就转。'),
    N('Elle était à genoux sur la grève, dos à nous. La boue lui montait jusqu’au haut des bottes. Elle resta si longtemps que je la crus endormie.', '她跪在河滩上，背对我们。泥没到靴口以上。她跪得太久，我以为她睡着了。'),
    P('lahire', 'À quoi pense Monseigneur ?', '大人在想什么？'),
    G('Je calcule combien d’hommes mourraient si nous déchargions les vivres maintenant pour les porter par la terre.', '我在算：要是现在卸了粮、改走陆路，会死多少人。'),
    P('lahire', 'Et alors ?', '那么呢？'),
    G('La moitié.', '一半。'),
    P('lahire', '… Alors attendons le vent.', '……那就等风吧。'),
    N('La nuit tomba sur le convoi. Le vent mollit tout à fait, les voiles pendirent le long des mâts. Un canonnier tira de sa besace un échiquier de cuir et des pièces taillées au couteau ; dans cette armée, on jouait pour ne pas penser aux chevaux qu’on avait mangés à Orléans.', '夜色落在粮队上。风彻底息了，帆软软地垂在桅杆上。一个炮手从背囊里掏出一副皮棋盘，棋子是小刀削的；在这支军队里，人下棋是为了不去想奥尔良城里那些被吃掉的马。'),
    P('lahire', 'Monseigneur, trois fins de partie. Elles ne viennent pas de moi.', '大人，三个残局。不是我摆的。'),
    G('D’où viennent-elles ?', '哪儿来的？'),
    P('lahire', 'D’un homme qui tenait un café à Paris, et d’un autre qui est mort dans une chambre à Londres. Il paraît qu’on les montre encore dans les écoles.', '一个是在巴黎开咖啡馆的人摆的，另一个死在伦敦一间屋子里。听说学塾里还在拿它们教人。'),
    N('Trois positions, trois fois le trait aux blancs. « Un coup », dit-il. « Il n’y a jamais qu’un coup. »', '三个局面，三次轮到白方。「一步。」他说，「永远只有一步。」'),
    BAT('blois'),
    IF(st => (st.flags.chess_blois || 0) === 3, [
      N('Il rangea les pièces dans un chiffon sans rien dire. Puis : « En vingt-deux ans, je n’ai vu personne les faire toutes. »', '他用一块布把棋子收起来，什么也没说。然后开口：「二十二年里，我没见过谁全做出来。」'),
      P('lahire', 'Vous avez la main d’un homme qui ne perd pas. Ça se voit tout de suite, et ça ne se pardonne pas.', '您有一双不会输的手。一眼就看得出来，而且没人会原谅。'),
      N('Il avait raison sur les deux points. Le second m’a coûté plus cher que le premier.', '他两点都说对了。第二点比第一点更费我的钱。')
    ], [
      IF(st => (st.flags.chess_blois || 0) >= 2, [
        P('lahire', 'Il en manque une.', '差一个。'),
        G('Je sais laquelle.', '我知道是哪个。'),
        P('lahire', 'Alors vous savez aussi pourquoi. C’est ça qui compte, monseigneur, et pas le compte des pièces.', '那您也知道是为什么。要紧的是这个，大人，不是棋子的数目。')
      ], [
        P('lahire', 'Monseigneur, vous n’avez pas regardé l’échiquier. Vous regardiez la grève.', '大人，您没看棋盘。您在看河滩。'),
        G('…', '……'),
        P('lahire', 'Ce n’est pas un reproche. C’est un renseignement : ça se verra, un jour, sur un champ de bataille.', '我不是在责备。我是在告诉您一件事：总有一天，这在战场上会被人看见。'),
        N('Il remit l’échiquier dans sa besace. Il n’en reparla plus de toute la campagne.', '他把棋盘收回背囊。整个战役期间，他再没提过这件事。')
      ])
    ]),
    FX('wind'),
    N('Et le vent tourna.', '风转了。'),
    N('Pas peu à peu. D’un coup — comme si quelqu’un, très loin, avait tourné un gond. Les voiles se gonflèrent d’un seul mouvement, les bateliers sautèrent debout, les cordes tombèrent dans l’eau.', '不是渐渐转。是一下子——仿佛很远的地方有人拧动了门轴。帆一齐鼓满，船夫一齐跳起来，缆绳落进水里。'),
    P('lahire', '…', '……'),
    P('lahire', 'Monseigneur.', '大人。'),
    G('J’ai vu.', '我看见了。'),
    P('lahire', 'Vous y croyez ?', '您信吗？'),
    G('J’ai vu le vent tourner. Croire, c’est autre chose.', '我看见风转了。信，是另一回事。'),
    CH('Elle se lève sur la grève et se retourne vers vous.', '她从河滩上站起来，转过身看着你。', [
      {
        t: '« Embarquons. Nous entrons dans la ville cette nuit. »', z: '「上船。今夜我们进城。」', light: 1, flag: 'night_cross',
        reply: [
          G('Le vent a tourné, ne le gâchons pas. Cette nuit, les Anglais de l’autre rive ne verront pas nos bateaux.', '风转了，别浪费它。今夜对岸的英国人看不见我们的船。'),
          P('lahire', 'Remonter le courant de nuit, c’est plus dangereux.', '夜里逆流而上，更危险。'),
          G('Le danger, c’est qu’ils nous découvrent demain matin.', '危险的是明早被他们发现。'),
          J('Embarquez.', '上船。'),
          N('Elle ne remercia personne et n’expliqua rien. Elle monta sur le bateau, se tint à la proue, comme si ce vent était à elle.', '她没有谢任何人，也没有解释一句。她上了船，立在船头，仿佛这风是她的。')
        ]
      },
      {
        t: '« Attendons encore une heure. Je veux envoyer des hommes sur l’autre rive. »', z: '「再等一个时辰。我要派人到对岸去。」', dark: 1, flag: 'careful_1',
        reply: [
          P('lahire', 'Voilà qui est raisonnable.', '这话才叫稳妥。'),
          J('Dans une heure, le vent tombera.', '一个时辰以后，风就停了。'),
          G('Comment le savez-vous ?', '您怎么知道？'),
          J('Je ne le sais pas. Je l’ai entendu.', '我不知道。我听见了。'),
          G('Alors j’envoie des éclaireurs.', '那我就派斥候过去。'),
          N('Les éclaireurs revinrent à la nuit noire. Le vent tenait toujours. Nous passâmes le fleuve de nuit et perdîmes deux bateaux et un cheval.', '斥候到天黑透了才回来。风一直没停。我们夜里过了河，丢了两条船、一匹马。'),
          N('Aujourd’hui encore, je ne sais pas si ces deux bateaux devaient être perdus.', '直到今天，我也不知道那两条船是不是非得丢。')
        ]
      }
    ]),
    BG('orleans_battle'),
    N('Nous entrâmes dans Orléans le lendemain matin. Quand les portes s’ouvrirent, les gens s’écrasaient dans les rues, le visage gris de cendre, mais les yeux très clairs.', '第二天早上我们进了奥尔良。城门开时，街上挤得水泄不通；人们的脸灰得像灰烬，眼睛却很亮。'),
    N('Une femme sortit de la foule, saisit son étrier et parla sans parvenir à se faire comprendre. Elle baissa la tête, écouta longtemps, puis acquiesça.', '一个女人从人群里出来，抓住她的马镫，说个不停，却没人听懂。她低下头，听得很久，然后点了点头。'),
    G('Qu’est-ce qu’elle dit ?', '她说什么？'),
    P('lahire', 'Que son enfant est mort de faim hier.', '说她孩子昨天饿死了。'),
    G('…', '……'),
    P('lahire', 'Elle veut qu’on l’enterre dans le rempart. Ainsi, quand les canons anglais tireront, l’enfant comptera aussi parmi les défenseurs.', '她要把孩子埋进城墙里。这样英国人的炮打来时，那孩子也算一份守城的人。'),
    N('J’annulai le conseil de guerre du soir.', '我取消了当晚的军议。'),
    CH('Les vivres sont entre vos mains.', '粮在您手里。', [
      {
        t: '« Distribuez d’abord aux habitants. Pour l’armée, comptez trois jours. »', z: '「先分给居民。军队按三天算。」', light: 2, flag: 'feed_city',
        reply: [
          P('lahire', 'Trois jours ? Pas de quoi finir cette bataille.', '三天？不够打完这一仗。'),
          G('Alors on en fera venir d’autre. D’abord, garder les gens en vie.', '那就再运来。先把人保住。'),
          N('Ce soir-là, pour la première fois, j’entendis chanter dans les rues d’Orléans. C’était fort laid.', '那一夜，我第一次听见奥尔良的街上有人唱歌。唱得很难听。'),
          J('Gilles.', '吉尔。'),
          G('Hmm.', '嗯。'),
          J('Tout à l’heure, en distribuant, votre main tremblait.', '刚才分粮的时候，您的手在抖。'),
          G('Je comptais.', '我在数。'),
          J('Vous aviez mal au cœur.', '您心里难受。'),
          G('…', '……'),
          J('C’est une bonne chose, d’avoir mal au cœur. Ne le perdez pas.', '心里难受是好事。别把它弄丢了。')
        ]
      },
      {
        t: '« Les vivres à la troupe. Les habitants tiendront trois jours de plus. »', z: '「粮给军队。居民再多撑三天。」', dark: 2, flag: 'hoard',
        reply: [
          P('lahire', 'Voilà la guerre.', '这才叫打仗。'),
          N('Le lendemain matin, on emporta sept corps par la porte. Deux étaient des enfants.', '第二天早上，七具尸体从城门抬出去。其中两具是孩子。'),
          J('On dit que vous gardez les vivres pour l’armée.', '听说您把粮留给军队。'),
          G('L’armée doit gagner.', '军队得赢。'),
          J('Et quand elle aura gagné, qui se souviendra du nom de ceux-là ?', '等它赢了，谁还记得那些人的名字？'),
          G('…', '……'),
          J('Je ne connais pas beaucoup de lettres. Mais je retiens. Je retiens toujours.', '我认不了几个字。可我记得住。我总是记得住。'),
          N('Elle partit après cela. Ce jour-là, elle ne me regarda plus.', '那之后她就走了。那一天，她再没看我一眼。')
        ]
      }
    ]),
    N('La nuit, les cloches sonnèrent une heure entière. Personne ne l’avait ordonné ; le sonneur en avait eu envie.', '夜里，钟声响了整整一个时辰。没有人下令；敲钟的人自己想敲。'),
    CHAP('Orléans', '奥尔良', 'Le vent d’avril, le feu de mai', '四月的风，五月的火', 'orleans_2')
  ]
});

/* ---------------- 圣卢堡 ---------------- */
S('orleans_2', {
  bg: 'orleans_battle',
  chars: [{ id: 'jeanne', pos: 'left' }, { id: 'lahire', pos: 'right' }],
  ops: [
    TAG('［Histoire］ 4 mai 1429. Les Français prennent la bastille de Saint-Loup.', '［史实］一四二九年五月四日，法军攻下圣卢堡。'),
    N('Le quatre mai. Elle dormit jusqu’à midi — elle ne dormait jamais jusqu’à midi.', '五月四日。她睡到正午——她从不睡到正午。'),
    N('À son réveil, elle demanda un cheval et un heaume, puis partit seule vers la porte de l’est.', '醒来后，她只要了一匹马和一顶头盔，独自往东门去了。'),
    P('lahire', 'Monseigneur, elle va attaquer Saint-Loup. Le conseil n’a rien décidé.', '大人，她要去打圣卢。军议什么都没定。'),
    G('Le conseil n’avait pas non plus décidé qu’elle entrerait dans la ville.', '军议也没定过她进城。'),
    P('lahire', 'Que fait-on ?', '那我们怎么办？'),
    N('Aux portes, elle était déjà à cheval. Elle leva son étendard ; le vent le tendit droit. Les gens de la rue se mirent à la suivre : d’abord une douzaine, puis des centaines.', '到城门时，她已经上了马。她举起旗，风把旗绷得笔直。街上的人开始跟上去：先十来个，然后几百个。'),
    P('lahire', 'Elle emmène toute une ville à la mort.', '她带着一整座城去送死。'),
    CH('Vous êtes sous la porte.', '你就站在城门下。', [
      {
        t: '« Laissez-la faire. Il lui faut quelqu’un pour tenir son flanc. »', z: '「由她去。总得有人替她守侧翼。」', light: 2, flag: 'side_flank',
        reply: [
          G('Je prends la cavalerie et je contourne par le nord. Elle attire l’attention de face ; j’entre par le côté.', '我带骑兵从北面绕。她在正面吸引注意；我从侧面进去。'),
          P('lahire', 'Vous croyez qu’elle peut attirer assez ?', '您觉得她吸引得住？'),
          G('Vous avez vu les gens dans la rue ? Elle n’a même pas besoin d’agiter son étendard.', '你看见街上那些人了吗？她连旗都不用挥。'),
          N('La bataille dura trois heures. Elle resta au premier rang ; une flèche perça l’étendard de deux trous, il tenait encore.', '那一仗打了三个时辰。她一直在第一线；一支箭在旗上穿了两个洞，旗还立着。'),
          N('Quand Saint-Loup fut pris, elle ne sourit pas. Elle s’agenouilla pour comprimer la plaie d’un blessé anglais. Il mourut tout de même.', '圣卢拿下后，她没有笑。她跪下去，替一个英国伤兵按住伤口。他还是死了。')
        ]
      },
      {
        t: '« Arrêtez-la. Enfermez-la dans la ville. »', z: '「拦住她。把她关回城里。」', dark: 2, flag: 'stop_her',
        reply: [
          G('Qu’on la fasse descendre de cheval.', '让她下马。'),
          P('lahire', 'Vous-même ?', '您自己去？'),
          G('… J’y vais.', '……我去。'),
          N('Je saisis sa rêne. Sa main était plus forte que je ne croyais ; la corde me laissa une marque de sang dans la paume.', '我抓住她的缰绳。她的手比我想的有力；绳子在我掌心勒出一道血痕。'),
          J('Lâchez.', '松开。'),
          G('Le conseil n’a rien ordonné.', '军议什么都没下令。'),
          J('Le conseil est dans la ville. Saint-Loup est dehors.', '军议在城里。圣卢在城外。'),
          G('Vous allez mourir.', '您会死的。'),
          J('Alors je mourrai.', '那就死。'),
          G('…', '……'),
          N('Je lâchai.', '我松了手。'),
          N('Elle partit avec ses hommes et gagna. À son retour, elle ne me dit pas un mot. Elle ne parla que trois jours plus tard, et sa première phrase fut : « Ce jour-là, votre main saignait. »', '她带着人去了，赢了。回来时她一句话也没对我说。直到三天后她才开口，第一句是：「那天，您的手在流血。」'),
          N('Elle ne m’a pas demandé si j’avais mal. Elle avait seulement retenu la chose.', '她没有问我疼不疼。她只是把这件事记住了。')
        ]
      },
      {
        t: '« Je monte avec elle. »', z: '「我随她上阵。」', light: 3, flag: 'with_her',
        reply: [
          G('Qu’on me donne un cheval.', '给我一匹马。'),
          P('lahire', 'Monseigneur, vous êtes maréchal, pas son écuyer.', '大人，您是元帅，不是她的马夫。'),
          G('Je sais ce que je suis.', '我知道我是什么。'),
          N('Cette bataille-là, je restai à sa gauche. Elle levait l’étendard, je levais l’épée. Un cheval nous séparait ; personne ne parla.', '那一仗，我一直留在她左边。她举旗，我举剑。我们之间隔着一匹马；没有人说话。'),
          N('Quand un Anglais se jeta sur elle, j’arrivai le premier. Elle me regarda ; dans ce regard il n’y avait ni peur ni gratitude.', '一个英国人扑向她时，我先到了。她看了我一眼；那眼神里既没有怕，也没有感激。'),
          N('Comme si elle disait : tu vois, j’avais dit que je viendrais.', '仿佛在说：你看，我说过我会来。')
        ]
      }
    ]),
    N('Le soir, les habitants démontèrent le bois de Saint-Loup pour le brûler. La flamme éclairait la rue comme en plein jour.', '当晚，居民把圣卢的木料拆下来烧。火光把街道照得像白昼。'),
    N('Elle s’assit sur un tas de planches et se laissa défaire son heaume. Ses cheveux trempés lui collaient au visage.', '她坐在一堆木板上，任人替她解下头盔。湿头发贴在脸上。'),
    J('Gilles.', '吉尔。'),
    G('Hmm.', '嗯。'),
    J('Vous avez vu cet Anglais, tout à l’heure ? En mourant, il a appelé un nom.', '刚才那个英国人，您看见了吗？他死的时候喊了一个名字。'),
    G('Non.', '没有。'),
    J('Il a appelé « Marie ». Sa mère, peut-être.', '他喊的是「玛丽」。也许是他母亲。'),
    G('…', '……'),
    J('Je l’ai retenu. Je ne savais pas quoi faire d’autre, alors je l’ai retenu.', '我记住了。我不知道还能做什么，就把它记住了。'),
    CHAP('Orléans', '奥尔良', 'Après le 4 mai, plus personne ne demanda de quel côté était Dieu', '五月四日之后，再没有人问上帝站在哪一边', 'orleans_3')
  ]
});

/* ---------------- 土雷尔 ---------------- */
S('orleans_3', {
  bg: 'orleans_wall',
  chars: [{ id: 'jeanne', pos: 'left' }, { id: 'lahire', pos: 'right' }],
  ops: [
    TAG('［Histoire］ 7 mai 1429, bastille des Tourelles. Jeanne est blessée à l’épaule par un carreau d’arbalète.', '［史实］一四二九年五月七日，图雷尔堡。贞德肩部中弩箭受伤。'),
    N('Devant les Tourelles, un fossé plein d’eau. À la surface flottaient des échelles, des boucliers, et tout ce que les hommes avaient lâché en coulant.', '图雷尔堡前有一道满水的壕沟。水面上漂着梯子、盾牌，还有人在下沉时松开的一切。'),
    N('Nous combattîmes six heures. L’eau du fossé n’était pas rouge mais noire : du sang mêlé de boue.', '我们打了六个时辰。壕沟里的水不是红的，是黑的：血混着泥。'),
    N('Elle était au premier rang. Je ne cessais de compter où elle se trouvait : elle est là, elle est là, elle est là.', '她在第一线。我不断地数她在哪里：她在，她在，她在。'),
    FX('shake'),
    P('lahire', 'Elle est touchée !', '她中箭了！'),
    N('Quand j’arrivai, elle était debout. Le trait était planté sous la clavicule ; la hampe tremblait encore.', '我赶到时，她还站着。箭扎在锁骨下方；箭杆还在颤。'),
    J('Ne vous affolez pas.', '别慌。'),
    G('…', '……'),
    J('Ce n’est pas le cœur.', '没中心口。'),
    G('Comment le savez-vous ?', '您怎么知道？'),
    J('Je ne suis pas morte.', '我还没死。'),
    N('Elle tendit la main et l’arracha elle-même. Le sang jaillit sur son pourpoint de coton et s’assombrit aussitôt.', '她伸出手，自己把箭拔了出来。血喷在她的布面甲上，立刻发暗。'),
    P('lahire', 'Monseigneur ! Faites-la descendre !', '大人！让她下来！'),
    CH('Elle lève les yeux vers vous.', '她抬眼看向你。', [
      {
        t: '(La prendre dans vos bras et descendre du rempart.)', z: '（把她抱起来，退下城墙。）', light: 3, flag: 'carried',
        reply: [
          G('Pardonnez-moi.', '恕我冒犯。'),
          J('Lâchez-moi.', '放开我。'),
          G('Non.', '不放。'),
          J('Gilles !', '吉尔！'),
          G('Vous allez mourir sur ce rempart. Moi je peux y mourir. Vous, non.', '您会死在这道城墙上。我可以死在这儿。您不行。'),
          N('Elle se débattit trois fois dans mes bras, puis cessa. Elle pesait moins que je n’aurais cru, comme une outre pleine d’eau qui a fui de moitié.', '她在我怀里挣了三次，然后不动了。她比我想的轻，像一只漏了一半的水囊。'),
          N('Le soir, elle remonta. Quand le médecin la cousit, sans rien pour la douleur, elle ne poussa pas un cri ; elle serrait seulement la hampe de son étendard à la faire craquer.', '当晚，她又上去了。医生替她缝伤口，什么止痛的东西都没有，她一声没叫；只是把旗杆攥得吱吱响。'),
          J('Vous disiez tout à l’heure que je pouvais mourir.', '您刚才说，我可以死。'),
          G('…', '……'),
          J('Gilles, vous vous trompez.', '吉尔，您错了。'),
          J('Si je meurs, quelqu’un ramassera mon étendard. Si vous mourez, personne ne comptera les flèches à votre place.', '我死了，会有人捡起我的旗。您死了，没有人替您数箭。'),
          N('C’est la chose la plus lourde qu’elle m’ait dite. Elle ne craignait pas ma mort ; elle me plaçait.', '这是她对我说过的最重的一句话。她不怕我死；她在替我安排位置。')
        ]
      },
      {
        t: '« Que l’étendard ne tombe pas. Je vous soutiens. »', z: '「别让旗倒。我撑着您。」', dark: 2, flag: 'flag_up',
        reply: [
          G('Que l’étendard ne tombe pas.', '别让旗倒。'),
          J('… Bien.', '……好。'),
          G('Je vous soutiens. Vous, tenez l’étendard.', '我撑着您。您把旗举住。'),
          P('lahire', 'Monseigneur, elle va se vider de son sang.', '大人，她的血会流干的。'),
          G('Debout, elle ne se videra pas. Tombée, si.', '站着，就流不干。倒下，才会。'),
          N('Elle tenait l’étendard, je la soutenais par la taille. Le vent faisait claquer la toile comme si on déchirait du drap. Toute l’armée le vit.', '她举着旗，我扶着她的腰。风把布面刮得噼啪响，像有人在撕裂床单。全军都看见了这个。'),
          N('Ce jour-là, le courage des hommes fut le plus haut que j’aie vu. Aujourd’hui encore je ne saurais dire si c’était son étendard, ou le fer dans son sang.', '那一天，士兵们的勇气是我见过最高的。直到今天我也说不清，那究竟是靠她的旗，还是靠她血里的铁。'),
          N('La retraite sonnée, elle s’évanouit. Je restai seul au pied du rempart jusqu’au jour.', '收兵的号声响起，她晕了过去。我一个人在城墙脚下守到天亮。'),
          N('Je pensais : je viens de faire une chose très efficace.', '我心里想：我刚才做了一件非常有效的事。'),
          N('Cette pensée me fit peur.', '这个念头让我害怕。')
        ]
      },
      {
        t: '« Elle a raison. Laissez-la porter l’étendard : toute l’armée regarde. »', z: '「她说得对。让她举旗：全军都在看。」', light: 1, flag: 'proud',
        reply: [
          G('Elle dit que ce n’est pas le cœur. Alors il n’y a rien.', '她说没中心口。那就没事。'),
          P('lahire', 'Monseigneur !', '大人！'),
          G('Elle veut porter l’étendard. Qu’elle le porte.', '她要举旗。让她举。'),
          J('Merci, Gilles.', '谢谢您，吉尔。'),
          G('Ne me remerciez pas. Remerciez votre peau dure.', '别谢我。谢您的皮够厚。'),
          N('Elle rit. Le sang ouvrit une traînée claire dans la poussière au coin de sa lèvre.', '她笑了。血在她唇边的尘土里划出一道浅痕。')
        ]
      }
    ]),
    BG('orleans_dusk'),
    TAG('［Histoire］ 8 mai 1429. Les Anglais lèvent le siège d’Orléans et se retirent.', '［史实］一四二九年五月八日，英军解奥尔良之围退走。'),
    N('Le lendemain matin, les Tourelles étaient vides. Les Anglais avaient brûlé leurs bastilles de bois et s’en étaient allés.', '第二天早上，图雷尔堡空了。英国人烧了自己的木堡，走了。'),
    N('Quand les portes d’Orléans s’ouvrirent, les gens sortirent comme une eau qui déborde. Certains s’agenouillaient dans la boue, d’autres montaient sur les tréteaux, d’autres restaient debout à pleurer.', '奥尔良的城门一开，人像决堤的水一样涌出来。有人跪在泥里，有人爬上高台，有人只是站着哭。'),
    N('On chanta le Te Deum toute la journée. Elle se tint dans l’église sans jamais lever la tête.', '一整天都在唱《谢主颂》。她立在教堂里，始终没有抬头。'),
    G('Vous devriez sourire.', '您该笑一笑。'),
    J('Je n’y arrive pas.', '我笑不出来。'),
    G('Pourquoi ? Nous avons gagné.', '为什么？我们赢了。'),
    J('Ils sont morts. Ils étaient des hommes, eux aussi.', '他们死了。他们也是人。'),
    G('Ils sont anglais.', '他们是英国人。'),
    J('…', '……'),
    J('Gilles, écoutez-moi un instant.', '吉尔，听我说一句。'),
    J('Je les combats parce qu’ils occupent cette terre. Pas parce qu’ils s’appellent Anglais.', '我跟他们打，是因为他们占着这片地。不是因为他们叫英国人。'),
    G('Y a-t-il une différence ?', '有区别吗？'),
    J('Oui.', '有。'),
    J('S’il n’y en avait pas, je ne serais pas différente d’eux.', '要是没有区别，我就跟他们一样了。'),
    N('J’ai gardé cette phrase des années. Puis j’ai employé bien des moyens pour en user le sens, peu à peu.', '这句话我记了很多年。后来我想了很多办法，让它的意思一点点被磨掉。'),
    CHAP('Reims', '兰斯', 'Une couronne, des souliers empruntés', '一顶王冠，一双借来的鞋', 'reims_1')
  ]
});

/* ---------------- 兰斯加冕 ---------------- */
S('reims_1', {
  bg: 'reims_cathedral',
  chars: [{ id: 'charles', pos: 'center' }, { id: 'jeanne', pos: 'left' }],
  ops: [
    TAG('［Histoire］ 17 juillet 1429. Charles VII est sacré à Reims. Gilles de Rais reçoit la charge de maréchal.', '［史实］一四二九年七月十七日，查理七世在兰斯加冕。吉尔·德·雷受封法兰西元帅。'),
    BG('road'),
    N('D’Orléans à Reims, nous fîmes trois cents lieues. Les châteaux s’ouvraient l’un après l’autre, et les prêtres venaient au-devant de nous.', '从奥尔良到兰斯，我们走了三百里约。城堡一座接一座开门，教士一路迎出来。'),
    N('Les Anglais ne nous livrèrent pas bataille. Ils reculèrent vers le nord, en bon ordre, comme si quelqu’un leur avait donné notre programme d’avance.', '英国人没有与我们决战。他们秩序井然地退往北方，仿佛有人预先给了他们我们的行程。'),
    BG('reims_cathedral'),
    N('La cathédrale de Reims était plus haute que je ne pensais. À force de lever les yeux, on en avait le vertige.', '兰斯主教座堂比我想的高。仰头久了，人要发晕。'),
    N('Elle attendait à genoux sur les marches. Ce jour-là elle ne portait pas d’armure, mais une robe blanche empruntée, trop longue de manches, qui glissait sur ses mains.', '她跪在台阶上等着。那天她没穿甲，穿的是一件借来的白袍，袖子太长，从手上滑下来。'),
    G('Les souliers ne vont pas ?', '鞋不合脚？'),
    J('Non.', '不合。'),
    G('Changez-les.', '换一双。'),
    J('On ne m’en a prêté qu’une paire.', '只借到这一双。'),
    N('Quand la couronne fut posée, le souffle de toute l’église s’arrêta un battement. Les cheveux de Charles lui collaient au front ; il tremblait sans arrêt.', '王冠落下时，整座教堂的呼吸停了一拍。查理的头发贴在额上；他一直在抖。'),
    N('Elle pleura.', '她哭了。'),
    N('C’était la première fois que je la voyais pleurer. Sans un bruit ; les larmes coulaient, elle ne les essuyait pas.', '那是我第一次看见她哭。没有声音；眼泪流下来，她也不擦。'),
    G('Pourquoi pleurez-vous ?', '您为什么哭？'),
    J('Je pense à l’église de mon village.', '我在想我村里那座教堂。'),
    G('…', '……'),
    J('Elle n’est pas si haute. La toiture fuit. Enfant, j’y entendais les cloches et je croyais que c’était le plus grand bruit du monde.', '它没那么高。屋顶漏水。小时候我在里面听钟声，以为那是世上最大的声音。'),
    J('Maintenant je sais qu’il y a de plus grands bruits.', '现在我知道，还有更大的声音。'),
    G('Lesquels ?', '哪些？'),
    J('Beaucoup, beaucoup de gens qui parlent ensemble.', '很多很多人一起说话。'),
    N('La cérémonie finie, le roi m’appela dans le bas-côté.', '典礼散后，国王把我叫到侧廊。'),
    P('charles', 'De Rais, à genoux.', '德·雷，跪下。'),
    N('Il me donna un bâton de maréchal. De bois, plaqué d’une mince feuille d’or qui s’en va à force d’être tenue.', '他给了我一根元帅杖。木头的，贴了一层薄金箔，握久了就磨掉。'),
    P('charles', 'Je n’oublie pas votre argent.', '我没有忘记你的钱。'),
    G('Merci, Sire.', '谢陛下。'),
    P('charles', 'Demandez encore, si vous voulez.', '你还想要什么，就说。'),
    G('… Il y a une chose.', '……有一件事。'),
    P('charles', 'Dites.', '说。'),
    G('Si un jour elle tombe, ne laissez personne dire du mal d’elle.', '若有一天她倒了，别让人说她坏话。'),
    P('charles', '…', '……'),
    P('charles', 'Il n’y a pas moyen de vous comprendre avec du bon sens.', '用常理是没法跟你说话的。'),
    N('Il me tendit le bâton et s’éloigna. Je l’ai tenu onze ans. Il est creux ; on l’a rempli de sciure.', '他把杖递给我，走开了。这根杖我拿了十一年。它是空的；里面填的是锯末。'),
    CHAP('La nuit de Reims', '兰斯之夜', 'Un bâton de maréchal creux', '一根空心的元帅杖', 'reims_2')
  ]
});

/* ---------------- 兰斯之夜 ---------------- */
S('reims_2', {
  bg: 'reims_night',
  chars: [{ id: 'jeanne', pos: 'left' }],
  ops: [
    N('La nuit du sacre, Reims ne dormit pas. On buvait dans les rues, on dansait, on sortait les tables devant les portes, chargées de tout ce qu’on pouvait donner.', '加冕那一夜，兰斯没有睡。街上有人喝酒，有人跳舞，有人把桌子搬到门前，摆上能拿得出来的一切。'),
    N('Il ne restait que les cierges dans l’église. Elle était assise sur la dernière marche, le bas de sa robe blanche traînant sur la pierre, couvert de poussière.', '教堂里只剩下蜡烛。她坐在最后一级台阶上，白袍下摆拖在石头上，全是灰。'),
    J('Qu’est-ce que vous tenez ?', '您拿着什么？'),
    G('Le bâton.', '杖。'),
    J('Il est lourd ?', '重吗？'),
    G('Non.', '不重。'),
    J('Alors pourquoi le tenir sans arrêt ?', '那为什么一直拿着？'),
    N('Je ne répondis pas. Parce que je ne savais pas.', '我没回答。因为我不知道。'),
    J('Gilles, je vais vous demander une chose.', '吉尔，我要问您一件事。'),
    G('Hmm.', '嗯。'),
    J('Vous croyez que je suis vraie, moi ?', '您觉得我是真的吗？'),
    G('… Quoi ?', '……什么？'),
    J('Les gens crient mon nom dans la rue. Ce « moi » qu’ils crient n’est pas moi.', '街上的人在喊我的名字。他们喊的那个「我」，不是我。'),
    J('Ce « moi »-là ne tombe pas malade, n’a pas peur, n’a pas envie de vomir avant un assaut.', '那个「我」不会生病，不会害怕，不会在攻城前想吐。'),
    J('Ce qui me fait peur, c’est qu’après ma mort ils se souviennent de ce « moi »-là.', '我怕的是：我死了以后，他们记住的是那个「我」。'),
    N('Je m’assis près d’elle. La pierre était froide ; le froid montait le long des jambes.', '我在她旁边坐下。石头很凉；凉气顺着腿往上爬。'),
    G('Alors souvenez-vous de vous-même.', '那就把您自己记住。'),
    J('Moi non plus, je ne me retiens pas. Je suis fatiguée tous les jours.', '我自己也留不住自己。我每天都累。'),
    G('…', '……'),
    G('Alors je me souviendrai pour vous.', '那我替您记。'),
    J('Vous ?', '您？'),
    G('Je sais lire. Je sais écrire.', '我会读。我会写。'),
    J('Ce qui est écrit, on le change.', '写下来的东西，是会被人改的。'),
    G('J’en écrirai deux. Une pour eux, une que je garderai.', '我写两份。一份给他们，一份我自己留着。'),
    J('Où la cacher ?', '藏哪儿？'),
    G('Dans un endroit où personne ne fouillera.', '藏在一个没有人会翻的地方。'),
    J('Où ?', '哪儿？'),
    G('Dans ma tête.', '我脑子里。'),
    J('…', '……'),
    N('Elle rit. Un vrai rire, très court, comme une allumette.', '她笑了。真正的一声笑，很短，像划一根火柴。'),
    N('Puis elle ôta de son cou une corde où pendait une croix de bois, polie par les doigts.', '然后她从颈上取下一根绳，绳上挂着一枚木十字，被手指磨得发亮。'),
    J('Tenez.', '拿着。'),
    G('De votre mère ?', '您母亲的？'),
    J('Oui.', '是。'),
    G('Gardez-la.', '您留着。'),
    J('Elle ne me sert à rien.', '它对我没用了。'),
    G('Pourquoi ?', '为什么？'),
    J('Parce que ce dont j’ai besoin est plus dur que ça.', '因为我需要的东西，比它硬。'),
    N('Je pris la croix dans ma main. Le bois était tiède.', '我把十字握在手里。木头是温的。'),
    N('J’avais une bague, d’un rouge sombre, celle de ma mère. Je l’ôtai et la lui donnai.', '我有一枚戒指，暗红色，是我母亲的。我取下来给了她。'),
    G('En échange.', '换。'),
    J('C’est trop cher.', '太贵了。'),
    G('Du bois contre une pierre : vous y perdez.', '木头换石头：您吃亏。'),
    J('Je n’en veux pas.', '我不要。'),
    G('Ce n’est pas pour vous. C’est en gage chez vous.', '不是给您。是押在您那儿。'),
    J('En gage de quoi ?', '押什么？'),
    G('En gage que je viendrai la reprendre.', '押我总有一天会来取。'),
    N('Elle regarda la bague longtemps, puis la passa. Ses doigts étaient plus fins que l’anneau ; il tournait à la base du doigt.', '她看了那戒指很久，然后戴上。她的手指比指环细；戒指转到了指根。'),
    J('Bien. Quand je vous verrai revenir, je vous la rendrai.', '好。等我看见您回来，我就还给您。'),
    G('C’est dit.', '说定了。'),
    CH('Elle passe la croix à votre cou.', '她把十字挂到你的颈上。', [
      {
        t: '« Quand tout cela sera fini, je vous apprendrai à écrire votre nom. »', z: '「等这一切完了，我教您写自己的名字。」', light: 2, flag: 'promise_write',
        reply: [
          J('Où ?', '写在哪儿？'),
          G('Sur votre étendard.', '写在您的旗上。'),
          J('L’étendard brûlera.', '旗会烧掉的。'),
          G('Alors sur mes livres. Les livres durent longtemps.', '那就写在我的书上。书能留很久。'),
          J('Bien. Écrivez-le joliment.', '好。写得好看些。'),
          N('Plus tard, j’ai écrit son nom dans beaucoup de livres. Au dernier, ma main ne tremblait plus.', '后来，我在很多本书里写过她的名字。写到最后一本时，我的手已经不抖了。')
        ]
      },
      {
        t: '« Si un jour vous tombez, je viendrai. »', z: '「若有一天您倒了，我会来。」', light: 3, flag: 'promise_come',
        reply: [
          J('Ce sera très dangereux.', '那会很危险。'),
          G('Je sais.', '我知道。'),
          J('Alors ne venez pas.', '那就别来。'),
          G('…', '……'),
          J('Je parle sérieusement. Ne venez pas.', '我是认真的。别来。'),
          G('Ce n’est pas vous qui décidez.', '这不是您能定的。'),
          J('Gilles.', '吉尔。'),
          G('Je n’ai jamais été raisonnable.', '我从来就不讲道理。'),
          N('Elle baissa la tête et fit tourner la bague d’un demi-tour.', '她低下头，把戒指转了半圈。'),
          J('Alors promettez-moi une chose.', '那您答应我一件事。'),
          G('Dites.', '您说。'),
          J('Quand vous viendrez, venez avec des hommes. Pas seul.', '您来的时候，带人来。别一个人来。'),
          G('… Entendu.', '……好。'),
          N('J’ai promis. J’ai amené des hommes. Cela n’a pas suffi.', '我答应了。我带了人来。可那还不够。')
        ]
      },
      {
        t: '« Je ne promets rien. Les promesses sont bonnes pour les menteurs. »', z: '「我不许诺。诺言是给说谎的人用的。」', dark: 2, flag: 'promise_none',
        reply: [
          J('…', '……'),
          J('Vous avez raison.', '您说得对。'),
          G('Vous n’êtes pas fâchée ?', '您不生气？'),
          J('Si.', '生气。'),
          J('Mais vous dites vrai, et la vérité ne me fâche pas.', '可您说的是真话，真话不让我生气。'),
          N('Elle poussa la bague jusqu’à l’articulation ; elle la portait serrée.', '她把戒指推到指节处；她戴着它，戴得很紧。'),
          J('Alors je retiendrai moi-même.', '那我自己记着。'),
          G('Retenir quoi ?', '记着什么？'),
          J('Que ce soir, quelqu’un m’a dit la vérité.', '记着今晚有人对我说了真话。'),
          N('Cette phrase pesait plus que tous les serments. Elle m’a suivi onze ans.', '这句话比所有的誓言都重。它跟了我十一年。')
        ]
      }
    ]),
    N('Dehors, on tirait des feux d’artifice de mauvaise qualité, qui fumaient plus qu’ils ne brûlaient.', '外面有人放劣质烟火，烟比火多。'),
    N('Elle leva les yeux vers le vitrail. On y voyait un saint percé de flèches.', '她抬眼看向彩窗。窗上画着一位身中数箭的圣人。'),
    J('Gilles.', '吉尔。'),
    G('Hmm.', '嗯。'),
    J('Je ne vivrai sans doute pas longtemps.', '我大概活不长。'),
    G('Ne dites pas cela.', '别这么说。'),
    J('Je n’ai pas peur. Je veux seulement que vous soyez prévenu.', '我不怕。我只是想让您先知道。'),
    G('…', '……'),
    J('Si je ne suis plus là, ne devenez pas mauvais.', '如果我不在了，别变坏。'),
    N('Je ris.', '我笑了。'),
    G('Comment pourrais-je devenir mauvais ?', '我怎么会变坏？'),
    N('Elle ne rit pas. Elle me regarda longtemps.', '她没笑。她看了我很久。'),
    J('Vous le deviendrez.', '您会的。'),
    J('Vous avez un trou très profond dans le cœur. Vous ne pouvez pas le combler vous-même, alors un jour vous voudrez le remplir d’autre chose.', '您心里有一个很深的洞。您自己填不满，所以有一天，您会想拿别的东西去填它。'),
    N('Dehors, les feux s’éteignirent. Il ne resta que les cierges.', '外面的烟火灭了。只剩下蜡烛。'),
    N('Ce fut la dernière fois que nous avons ri ensemble.', '那是我们最后一次一起笑。'),
    CHAP('Troisième partie', '第三部', 'COMPIÈGNE · 1430', '贡比涅 · 一四三〇', 'compiegne_1')
  ]
});
