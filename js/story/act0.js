/* ==========================================================
   act0.js — 序章（南特绞架）+ 第一部（希农）
   ========================================================== */

S('prologue', {
  bg: 'scaffold_morning',
  ops: [
    TAG('［Histoire］ Octobre 1440, Nantes. Gilles de Rais est pendu sur le Vieux-Marché.', '［史实］一四四〇年十月，南特。吉尔·德·雷在老市集广场被绞死。'),
    N('Le jour n’était pas encore levé. Sur la terre battue du Vieux-Marché se dressaient deux potences ; le bois sentait neuf, comme un cercueil qu’on vient de scier.', '天还没有亮。老市集的夯土地上立着两座绞架；木头的气味很新，像刚锯开的棺材。'),
    N('Les gardes m’avaient amené de Machecoul jusqu’ici ; quatre jours de marche. En route, personne ne m’a frappé. Cela m’a un peu surpris.', '卫兵把我从马什库勒押到这里，走了四天。路上没有一个人打我。这让我有点意外。'),
    CHARS_IN(['bishop', 'guard']),
    P('bishop', 'Gilles de Rais, baron de Rais, maréchal de France. Le tribunal de l’Église vous a reconnu coupable d’hérésie, d’apostasie, de blasphème et de meurtre. Le tribunal séculier exécute aujourd’hui.', '吉尔·德·雷，德·雷男爵，法兰西元帅。教会法庭已判你犯下异端、背教、亵渎与杀人诸罪。世俗法庭今日执行。'),
    P('bishop', 'Avez-vous quelque chose à dire ?', '你还有什么话要说？'),
    G('Raccourcissez la corde.', '把绳子收短些。'),
    P('bishop', 'Comment ?', '什么？'),
    G('Elle est trop longue. La nuque ne casse pas du premier coup ; on gigote là-haut très longtemps. J’ai vu.', '太长了。脖子一下断不了；人在上面要蹬很久。我见过。'),
    N('Quelqu’un rit dans la foule ; un fût de lance eut tôt fait de le faire taire.', '人群里有人笑；一杆枪柄很快让他闭了嘴。'),
    P('bishop', 'Un homme qui va mourir ne plaisante pas.', '将死之人不说笑。'),
    G('Je ne plaisante pas. Je dis que je n’ai pas l’intention de gigoter.', '我不是说笑。我是说我不打算在上面蹬腿。'),
    P('bishop', '… Avez-vous autre chose à dire ?', '……你还有别的话要说吗？'),
    G('Oui. Accordez-moi un peu de temps.', '有。给我一点时间。'),
    P('bishop', 'Le temps est court. On exécute au lever du jour.', '时间不多。天亮就行刑。'),
    G('Pas beaucoup. Je me suis souvenu d’une chose.', '不用很多。我想起了一件事。'),
    P('bishop', 'Laquelle ?', '什么事？'),
    G('Une voix. Celle d’une personne.', '一个声音。一个人的声音。'),
    N('Le vent montait de la Loire et soulevait la paille à mes pieds. Cette odeur, je la connaissais : herbe mouillée, crottin, et le fer.', '风从卢瓦尔河上升起来，掀起我脚边的干草。那气味我认得：湿草、马粪，还有铁。'),
    P('bishop', 'Vous pensez à cette femme venue de l’est.', '你在想那个从东边来的女人。'),
    G('Comment l’avez-vous appelée, tout à l’heure, au tribunal ?', '刚才在法庭上，你们怎么称呼她？'),
    P('bishop', 'Sorcière. L’Église a déjà jugé.', '女巫。教会已经判了。'),
    G('…', '……'),
    G('Monseigneur, je vais vous demander une chose. Aujourd’hui je meurs de votre main ; j’accepte. Mais pendant la demi-heure qui vient, ne prononcez plus ce mot.', '大人，我要向您求一件事。今天我死在你们手上，我认。但接下来这半个时辰，请不要再提那个词。'),
    P('bishop', 'Vous marchandez ?', '你在讨价还价？'),
    G('Je vous prie. C’est la seule chose que je vous demanderai aujourd’hui.', '我求您。这是我今天唯一的请求。'),
    N('Il me regarda longtemps, puis roula le papier qu’il tenait.', '他看了我很久，然后把手里的纸卷了起来。'),
    P('bishop', 'Parlez. Le greffier notera chacune de vos paroles.', '说吧。书记官会记下你的每一句话。'),
    G('Notez. Vous avez déjà noté tant de choses fausses.', '记吧。你们已经记下过那么多假话。'),
    G('… Il y a onze ans, à Chinon, je l’ai entendue parler pour la première fois. J’avais vingt-quatre ans, je portais une robe neuve et mes bottes étaient couvertes de boue. Je croyais que c’était le plus beau jour de ma vie.', '……十一年前，在希农，我第一次听她说话。我二十四岁，穿着新袍子，靴子上全是泥。我以为那是我一生中最好的一天。'),
    G('Ce ne l’était pas.', '并不是。'),
    P('bishop', 'Et quel fut ce plus beau jour ?', '那最好的一天是哪一天？'),
    G('Reims. Le jour du sacre. Elle se tenait à côté de moi, avec des souliers empruntés.', '兰斯。加冕那天。她站在我旁边，脚上是一双借来的鞋。'),
    P('bishop', '…', '……'),
    G('Pas si vite. L’histoire commence à Chinon.', '别急。故事从希农开始。'),
    N('Je fermai les yeux. Le jour n’atteignait pas encore la poutre de la potence.', '我闭上眼睛。天光还没有照到绞架的横梁。'),
    CHAP('Première partie', '第一部', 'LA PUCELLE · 1429', '圣女 · 一四二九', 'chinon_1')
  ]
});

/* ---------------- 希农 一 ---------------- */
S('chinon_1', {
  bg: 'chinon_hall',
  chars: [{ id: 'lahire', pos: 'right' }, { id: 'alencon', pos: 'center' }],
  ops: [
    TAG('［Histoire］ Mars 1429, château de Chinon. Gilles de Rais vient à l’appel du Dauphin.', '［史实］一四二九年三月，希农城堡。吉尔·德·雷应王太子之召前来。'),
    N('Les couloirs de Chinon étaient plus froids que ceux de n’importe quel château de Bretagne. Entre les pierres, de la paille de l’an dernier ; personne ne l’avait changée.', '希农的走廊比布列塔尼任何一座城堡都冷。石头缝里塞着去年的麦秸，没有人换过。'),
    P('lahire', 'Monseigneur, vous avez trois jours de retard.', '大人，您迟了三天。'),
    G('Mon cheval avait plus envie de repos que moi.', '我的马比我更想歇着。'),
    P('lahire', 'Votre cheval portait vingt charretées de sel, quatre cents tonneaux de vin et trois mois de solde. Il avait de quoi vouloir se reposer.', '您的马驮了二十车盐、四百桶酒，还有三个月的军饷。它当然有理由想歇着。'),
    G('Je n’avais promis que de l’argent. Pas des hommes.', '我只答应了钱。没答应人。'),
    P('lahire', 'Et vous voilà.', '可您还是来了。'),
    G('Je viens voir le spectacle.', '我来看热闹。'),
    P('alencon', 'Monseigneur ! Vous êtes au courant ?', '大人！您听说了吗？'),
    G('De quoi ?', '听说什么？'),
    P('alencon', 'La fille. Celle qui vient de Lorraine. Elle dit qu’elle a vu saint Michel, et que le Dauphin sera sacré à Reims.', '那个姑娘。从洛林来的那个。她说她见过圣弥额尔，说王太子要在兰斯加冕。'),
    G('Reims est aux mains des Bourguignons.', '兰斯在勃艮第人手里。'),
    P('alencon', 'C’est bien pour cela qu’on en rit.', '正因为如此，大家才笑。'),
    G('Alors j’en ris aussi.', '那我也笑。'),
    P('alencon', 'De quoi riez-vous ?', '您笑什么？'),
    G('Je ris de ceci : nous perdons depuis quatre ans autour d’Orléans, au point de garder les ponts à califourchon sur des tonneaux. Et voilà qu’une bergère arrive en disant que Dieu est de notre côté. Il faut encore que des théologiens la vérifient.', '我笑这个：我们在奥尔良周围输了四年，输到把桥架在酒桶上守。如今来了个牧羊女，说上帝站在我们这边。还得先让神学家去验一验她。'),
    P('lahire', 'Ils la vérifient déjà. À Poitiers. Depuis trois semaines.', '他们正在验。在普瓦捷。已经三个星期。'),
    G('Et qu’ont-ils trouvé ?', '验出什么了？'),
    P('lahire', 'Qu’elle est très impatiente.', '验出她非常急躁。'),
    CH('Que répondez-vous ?', '你怎么回答？', [
      {
        t: '« Il n’y a que les impatients pour faire vraiment la guerre. »', z: '「只有急躁的人才真肯打仗。」', light: 1, flag: 'trust_early',
        reply: [
          P('lahire', 'Ha. De votre bouche, je la retiens, celle-là.', '「哈。这话从您嘴里说出来，我可记住了。」'),
          P('alencon', 'Vous y croyez aussi ?', '「您也信这个？」'),
          G('Je crois à l’impatience. Croire en Dieu fatigue trop.', '「我信急躁。信上帝太累人。」'),
          N('La Hire rit comme un vieux chien. Je ne savais pas encore qu’il ferait un jour pour elle une chose qui faillit le tuer.', '「拉伊尔笑起来像一条老狗。我还不知道，有一天他会为她做一件几乎送掉自己性命的事。」')
        ]
      },
      {
        t: '« Un général impatient perd son armée. »', z: '「急躁的将军会丢掉整支军队。」', dark: 1, flag: 'cold_early',
        reply: [
          P('lahire', 'C’est vrai. Mais nos généraux à nous perdent patiemment.', '「这话不假。可我们的将军们输得很有耐心。」'),
          G('Perdre patiemment, c’est perdre.', '「输得再有耐心，也是输。」'),
          P('lahire', 'Alors prenez le commandement ?', '「那您来接掌帅印？」'),
          G('Je paie. Le commandement, c’est pour les autres.', '「我出钱。指挥的事，留给别人。」'),
          N('Je disais cela légèrement. Il m’a fallu quatorze ans pour comprendre ce que voulait dire « pour les autres ».', '「我说这话时很轻率。要过十四年，我才明白『留给别人』是什么意思。」')
        ]
      }
    ]),
    N('Au bout du couloir, des pas. Deux gardes amenaient une personne vêtue d’habits d’homme ; elle marchait si vite que les gardes trottaient presque.', '走廊尽头传来脚步声。两名卫兵押着一个穿男装的人；她走得极快，卫兵几乎要小跑。'),
    CHARS_IN(['jeanne'], true),
    N('Elle était plus petite que je ne l’imaginais. Les cheveux coupés par sa propre main, de travers. Des bottes d’homme, deux tailles de trop.', '她比我想的更小。头发是自己剪的，剪得歪歪斜斜。男靴大出两号。'),
    J('Votre robe est neuve.', '您的袍子是新的。'),
    G('Pardon ?', '什么？'),
    J('Les poignets ne sont pas usés. Vous l’avez mise ce matin.', '袖口没有磨旧。您今早才穿上的。'),
    G('Comment…', '怎么……'),
    J('J’ai cousu de cette étoffe. Les gens riches la portent une fois, puis la changent.', '这种料子我缝过。有钱人穿一次就换。'),
    P('lahire', 'Elle en est aux poignets du maréchal.', '她已经数到元帅的袖口了。'),
    J('Je ne regarde pas les poignets. Je regarde combien de terres vous avez.', '我不看袖口。我看您有多少地。'),
    G('Et combien, selon vous ?', '依你看，有多少？'),
    J('Assez pour nourrir trois cents personnes. Pas assez pour vous nourrir vous-même.', '够养活三百人。不够养活您自己。'),
    N('Je ne répondis rien. Elle tombait plus juste que mon intendant.', '我没有回答。她比我的管家算得更准。'),
    J('On dit que vous payez. Combien avez-vous donné ?', '听说您出钱。您给了多少？'),
    G('De quoi acheter ce château.', '够买下这座城堡。'),
    J('Et vous n’aurez plus d’argent ?', '那您就没钱了？'),
    G('… Si.', '……还有。'),
    J('Alors pourquoi donnez-vous ?', '那您为什么给？'),
    G('Parce que personne d’autre ne donne.', '因为没有别人给。'),
    J('…', '……'),
    J('Bien. Alors moi aussi, je vous donnerai quelque chose.', '好。那我也给您一样东西。'),
    G('Que pouvez-vous me donner ?', '你能给我什么？'),
    J('Je retiens votre nom. Gilles de Rais. Je le dirai dans mes prières.', '我记住您的名字。吉尔·德·雷。我会在祷告里念它。'),
    CH('Elle attend votre réponse.', '她在等你回答。', [
      {
        t: '« Alors, en les disant, ajoutez-y mes péchés. »', z: '「那念的时候，把我的罪也一并加上。」', light: 2, flag: 'honest',
        reply: [
          J('Quels péchés avez-vous ?', '「您有什么罪？」'),
          G('Je ne saurais les compter.', '「数不清。」'),
          J('Commencez par le plus grand. Un par un.', '「从最大的那件说起。一件一件来。」'),
          G('… Vous ne demandez pas lequel ?', '「……您不问是哪一件？」'),
          J('Vous le direz quand vous voudrez. Je ne force personne.', '「您想说的时候自然会说。我不逼人。」'),
          N('Je souris. Cette année-là, j’avais vingt-quatre ans, et je savais encore sourire.', '「我笑了。那一年我二十四岁，还笑得出来。」')
        ]
      },
      {
        t: '« Les prières ne valent pas des murailles. Vous feriez mieux d’apprendre l’épée. »', z: '「祷告比不过城墙。您还是去学剑吧。」', dark: 2, flag: 'harsh',
        reply: [
          J('L’épée, je sais m’en servir.', '「剑，我会用。」'),
          G('À la bonne heure.', '「那就好。」'),
          J('Mais l’épée n’est pas faite pour remplacer des murailles.', '「可剑不是用来替代城墙的。」'),
          G('Elle est faite pour quoi, alors ?', '「那它是用来做什么的？」'),
          J('Pour qu’on n’ose plus brûler des villages.', '「为了让人不敢再烧村子。」'),
          N('Elle ne haussa pas la voix. J’eus pourtant l’impression que toutes les pierres du couloir l’avaient entendue.', '「她并没有提高声音。可我觉得，走廊里的每一块石头都听见了。」')
        ]
      }
    ]),
    CHAP('Chinon', '希农', 'MARS 1429', '一四二九年三月', 'chinon_2')
  ]
});

/* ---------------- 希农 二（夜） ---------------- */
S('chinon_2', {
  bg: 'chinon_night',
  chars: [{ id: 'jeanne', pos: 'left' }],
  ops: [
    BG('chinon_quarter'),
    N('La nuit même, les gens du Dauphin la logèrent dans une tour du château. Elle vint me trouver au milieu de la nuit : les gardes lui avaient dit que, dans tout Chinon, ma chambre était la seule encore éclairée.', '就在那一夜，王太子的人把她安置在城堡的一座塔楼里。半夜她来找我：卫兵告诉她，整个希农只有我的房间还亮着灯。'),
    BG('chinon_night'),
    N('Je copiais un livre. Copier me rassurait plus que prier.', '我在抄一本书。抄书比祷告更让我安心。'),
    J('Qu’est-ce que vous faites ?', '您在做什么？'),
    G('Je copie.', '抄书。'),
    J('C’est de vous ?', '是您写的？'),
    G('De quelqu’un d’autre. Je le recopie, et les mots sont à moitié à moi.', '别人的。我照抄一遍，字就有一半算我的。'),
    J('… Des mots peuvent être à moitié à quelqu’un ?', '……字也能有一半算谁的吗？'),
    G('Certaines choses le peuvent.', '有些东西可以。'),
    J('Alors lisez-moi.', '那就念给我听。'),
    G('C’est du latin. Vous ne comprendrez pas.', '是拉丁文。您听不懂。'),
    J('Alors lisez le latin. Lisez comme on chante.', '那就念拉丁文。像唱歌那样念。'),
    N('Je lus. Le psaume cent trente-sept. Il commence ainsi : « Au bord des fleuves de Babylone, nous nous sommes assis, et nous avons pleuré. »', '我念了。第一百三十七篇诗。开头是这样：「在巴比伦的河边，我们坐下，哭了。」'),
    J('…', '……'),
    J('Cette phrase, je l’ai comprise.', '这一句，我听懂了。'),
    G('Vous ne pouvez pas l’avoir comprise.', '您不可能听懂。'),
    J('Vous vous êtes arrêté là. Votre souffle s’est arrêté.', '您在那里停住了。您的呼吸停住了。'),
    N('Je fermai le livre. La mèche de la chandelle éclata.', '我合上书。烛芯爆了一下。'),
    G('Je ne crois pas à tout cela.', '这些我都不信。'),
    J('Je sais.', '我知道。'),
    G('Vous le savez ?', '您知道？'),
    J('Qui croit ne copie pas avec tant de soin. Qui croit lit mieux que vous.', '真信的人抄书不会这么仔细。真信的人念得比您好。'),
    G('Et pourtant vous me faites lire.', '可您还是让我念。'),
    J('Vous copiez avec application. Les gens appliqués sont rares.', '您抄得很用心。用心的人很少。'),
    N('Je la regardai. Assise sur un vieux coffre, les genoux serrés, comme prête à se lever.', '我看着她。她坐在一只旧木箱上，双膝并紧，像随时要站起来。'),
    G('Ces voix que vous entendez, comment sont-elles ?', '您听见的那些声音，是什么样子？'),
    J('Comme quelqu’un qui parle tout près. Mais quand je me retourne, il n’y a personne.', '像有人贴着耳边说话。可我回头看，没有人。'),
    G('Vous avez peur ?', '您怕吗？'),
    J('Oui.', '怕。'),
    G('Et vous y allez quand même.', '那您还是去。'),
    J('Ce qui me fait peur, c’est de ne pas y aller.', '让我怕的，是不去。'),
    J('Si je restais à Domrémy, à traire les vaches et coudre des habits tous les jours, jusqu’à soixante ans, et puis mourir. En mourant, je me souviendrais qu’à vingt-quatre ans j’ai entendu des voix, et que je n’ai rien fait.', '要是我留在栋雷米，每天挤奶、缝衣，一直到六十岁，然后死掉。死的时候我会想起，二十四岁那年我听见过声音，却什么也没做。'),
    J('Alors de toute ma vie, une seule chose serait vraie : j’ai fui.', '那我这一辈子就只有一件事是真的：我逃了。'),
    N('J’ai entendu bien des gens jurer devant moi. Tous leurs serments étaient plus beaux que cette phrase-là, et tous coûtaient moins cher.', '我听过很多人对我起誓。他们的誓言都比这句话好听，也都比这句话便宜。'),
    G('… Quand j’étais enfant, le vitrail de notre chapelle était brisé. Le vent entrait sans arrêt.', '……我小时候，家里小教堂的彩窗是破的。风一直往里灌。'),
    J('On l’a réparé, depuis ?', '后来修好了吗？'),
    G('Non. Mon père disait que Dieu a des yeux à lui et n’a pas besoin de verre.', '没有。父亲说，上帝有自己的眼睛，用不着玻璃。'),
    J('Vous y croyiez ?', '您信这话？'),
    G('J’y ai cru dix ans. Puis j’ai appris à lire.', '信了十年。后来我学会了读书。'),
    J('Et vous n’y avez plus cru ?', '就不信了？'),
    G('En apprenant à lire, j’ai découvert que cette phrase, mon père l’avait inventée le jour où il n’avait pas de quoi payer la fenêtre.', '学会读书以后我才发现，那句话是我父亲在付不起窗钱的那天编出来的。'),
    J('…', '……'),
    J('Et vous, qu’avez-vous inventé ?', '那您编出了什么？'),
    G('Rien encore.', '还没有。'),
    J('Alors suivez-moi d’abord. Quand vous aurez trouvé, vous me le direz.', '那就先跟着我。等您想出来了，再告诉我。'),
    CH('La chandelle pousse son ombre au mur ; elle est bien plus grande qu’elle.', '烛火把它的影子推到墙上；影子比它自己大得多。', [
      {
        t: '« Je viens avec vous à Orléans. »', z: '「我跟您去奥尔良。」', light: 2, flag: 'oath',
        reply: [
          J('Vous disiez tout à l’heure que vous ne donniez que de l’argent.', '「您刚才说，您只出钱。」'),
          G('L’argent ne suffit pas. Il faut bien quelqu’un pour garder les ponts à votre place.', '「钱不够用。总得有人替您守桥。」'),
          J('Vous vous tiendrez à côté de moi ?', '「您会站在我身边吗？」'),
          G('… Je me tiendrai là où il vous suffira de vous retourner pour me voir.', '「……我站在您一回头就能看见我的地方。」'),
          J('Bien.', '「好。」'),
          N('Elle tendit la main. Je crus qu’elle allait serrer la mienne ; elle pinça seulement ma manche, comme on tâte une étoffe.', '「她伸出手。我以为她要握我的手；她只是捏了捏我的袖子，像摸一块料子。」')
        ]
      },
      {
        t: '« Je ne crois pas en Dieu, mais je crois en vous. Ce sont deux choses différentes. »', z: '「我不信上帝，但我信您。这是两回事。」', light: 1, flag: 'trust_her',
        reply: [
          J('Différentes en quoi ?', '「哪里不一样？」'),
          G('Dieu ne reçoit pas de flèche pendant un assaut. Vous, si.', '「上帝在攻城时不会中箭。您会。」'),
          J('…', '「……」'),
          J('Alors il faut vous tenir à côté de moi.', '「那您就更该站在我身边。」'),
          G('Pourquoi ?', '「为什么？」'),
          J('Parce que vous comptez les flèches. Moi, non.', '「因为您会数箭。我不数。」')
        ]
      },
      {
        t: '« Vous mourrez à Orléans. Je n’ai pas envie de mourir avec vous. »', z: '「您会死在奥尔良。我不想跟您一起死。」', dark: 2, flag: 'doubt',
        reply: [
          J('Alors pourquoi êtes-vous venu à Chinon ?', '「那您为什么来希农？」'),
          G('…', '「……」'),
          J('Vous n’êtes pas obligé de répondre.', '「您不必回答。」'),
          J('Je vais vous dire une chose. Ceux qui craignent la mort vivent plus longtemps, mais ils se souviennent de moins.', '「我跟您说一件事。怕死的人活得久些，可记住的东西少些。」'),
          G('Je me souviens de beaucoup de choses.', '「我记得很多事。」'),
          J('Alors cela suffit.', '「那就够了。」'),
          N('Elle se leva pour partir. À la porte, elle se retourna.', '「她起身要走。到了门口，她回过头来。」'),
          J('Gilles.', '「吉尔。」'),
          G('Hmm.', '「嗯。」'),
          J('Vous pouvez ne pas croire. Mais ne le dites pas devant les soldats. Ils ont besoin que quelqu’un croie avant eux.', '「您可以不信。但别在士兵面前说出来。他们需要有人先信。」')
        ]
      }
    ]),
    N('Elle allait partir. Arrivée à la porte, elle eut soudain une idée.', '她要走了。到了门口，她忽然想起一件事。'),
    J('Une autre chose.', '还有一件事。'),
    G('Quoi ?', '什么？'),
    J('Je ne sais pas lire.', '我不识字。'),
    G('Je sais.', '我知道。'),
    J('Quand cette guerre sera finie, apprenez-moi à écrire mon nom.', '这场仗打完以后，教我写我的名字。'),
    G('… Entendu.', '……好。'),
    J('Écrivez-le joliment. Je dois le signer sur des lettres qu’on envoie.', '写得好看些。我要在送出去的信上签名。'),
    N('Elle partit. Dans la marge du livre, j’écrivis « Jeanne », d’une main très laide.', '她走了。我在书页边上写下「贞德」两个字，字迹很难看。'),
    N('Ce livre fut perdu à Orléans. Je ne sais pas si les mots y sont encore.', '这本书在奥尔良丢了。我不知道那些字还在不在。'),
    CHAP('Mars à Chinon', '希农的三月', 'Une fille envoyée par Dieu, ou le couteau dont les généraux avaient besoin', '一个上帝派来的姑娘，还是将军们需要的一把刀', 'chinon_3')
  ]
});

/* ---------------- 希农 三（王太子） ---------------- */
S('chinon_3', {
  bg: 'chinon_hall',
  chars: [{ id: 'charles', pos: 'center' }, { id: 'dunois', pos: 'left' }],
  ops: [
    N('La chambre du Dauphin était petite. Il mettait son argent dans ses habits, jamais dans ses fenêtres.', '王太子的房间很小。他把钱放进衣服里，从不放在窗上。'),
    P('charles', 'Messieurs. Les théologiens disent qu’elle est sans reproche. Mais les théologiens ne vont pas au combat.', '诸位。神学家说她无可指摘。可神学家不上战场。'),
    P('dunois', 'Monseigneur, Orléans est assiégée depuis sept mois. On y mange les chevaux.', '大人，奥尔良被围七个月了。城里在吃马。'),
    P('charles', 'Je sais. Je leur envoie de l’argent chaque mois.', '我知道。我每月给他们送钱。'),
    P('dunois', 'L’argent ne leur achète qu’un mois de plus.', '钱只买得到他们多活一个月。'),
    P('charles', 'Que voulez-vous que je fasse ? Lui confier notre dernière armée et la laisser se jeter sur les bastilles anglaises ?', '你们要我怎么办？把我们最后一支军队交给她，让她去撞英国人的堡垒？'),
    P('dunois', 'Si je réponds « oui », Monseigneur me fera-t-il tuer ?', '我若答「是」，大人会杀我吗？'),
    P('charles', '…', '……'),
    P('charles', 'De Rais. Vous ne dites rien.', '德·雷。你一句话也不说。'),
    G('J’écoute.', '我在听。'),
    P('charles', 'On dit que vous êtes venu avec quatre cents hommes et trois mois de vivres.', '听说你带了四百人和三个月的粮来。'),
    G('C’est exact.', '是的。'),
    P('charles', 'Que demandez-vous ?', '你要什么？'),
    G('Je demande à venir.', '我求一个随行的资格。'),
    P('charles', 'Vous croyez en elle, vous aussi ?', '你也信她？'),
    G('Je ne crois pas en elle. Je crois une chose plus simple : depuis quatre ans, aucun de nos généraux n’a gagné. Elle, du moins, n’a pas encore perdu.', '我不信她。我信一件更简单的事：四年来，我们的将军没有一个赢过。她至少还没有输。'),
    P('charles', 'Elle n’a pas livré une seule bataille.', '她一场仗都没打过。'),
    G('C’est pour cela qu’elle ne sait pas encore ce que perdre veut dire.', '正因为如此，她还不知道输是什么意思。'),
    CHARS_IN(['jeanne'], true),
    N('Quand elle entra, toutes les voix de la pièce baissèrent d’un ton.', '她进来的时候，满屋子的声音都低了一度。'),
    P('charles', '… Combien d’hommes vous faut-il ?', '……你要多少人？'),
    J('Pas beaucoup. Des hommes qui veulent venir.', '不用多。要愿意来的人。'),
    P('charles', 'Et ceux qui ne veulent pas ?', '不愿意的呢？'),
    J('Qu’ils restent à Chinon. Ils ont de quoi faire, ici aussi.', '让他们留在希农。这里也有这里的事做。'),
    P('charles', 'Quoi donc ?', '什么事？'),
    J('Prier.', '祷告。'),
    N('Le Dauphin rit pour la première fois. Il riait comme un homme endetté qui voit enfin quelqu’un payer pour lui.', '王太子第一次笑了。他笑得像个欠了债的人，终于看见有人替他付账。'),
    CH('Le Dauphin vous regarde.', '王太子看着你。', [
      {
        t: '« Je fournis l’argent et les hommes. Laissez-la partir. »', z: '「我出钱，出人。让她去。」', light: 2, flag: 'supported',
        reply: [
          P('charles', 'Vous changez vite.', '「您变得真快。」'),
          G('Monseigneur, nous perdons depuis trop longtemps. Si nous n’allons pas plus vite, nous n’aurons même plus le temps de le regretter.', '「大人，我们输得太久了。再不快些，连后悔的时间都没有了。」'),
          P('dunois', 'On dirait la voix d’un autre.', '「听着像另一个人的声音。」'),
          G('C’est la voix d’une femme que je ne connaissais pas.', '「这是一个我不认识的女人的声音。」')
        ]
      },
      {
        t: '« Laissez-la partir. Mais son étendard restera en seconde ligne. »', z: '「让她去。但她的旗子留在第二线。」', dark: 1, flag: 'second_line',
        reply: [
          P('dunois', 'En seconde ligne ? Si son étendard est au premier rang, les hommes avancent.', '「放第二线？她的旗若在第一线，人才肯往前冲。」'),
          G('Si son étendard est au premier rang, elle meurt.', '「她的旗若在第一线，她就得死。」'),
          J('Gilles.', '「吉尔。」'),
          G('…', '「……」'),
          J('Mettez l’étendard devant. Je marche derrière lui, et les hommes derrière moi.', '「把旗放到最前面。我走在旗后，人走在我后面。」'),
          G('C’est courir à la mort.', '「这是往死里走。」'),
          J('C’est la guerre.', '「这就是打仗。」')
        ]
      },
      {
        t: '« Enfermez-la au couvent. Nous la laisserons sortir quand cette bataille sera finie. »', z: '「把她关进修道院。等这一仗打完，再放她出来。」', dark: 3, flag: 'locked',
        reply: [
          P('charles', '…', '「……」'),
          P('dunois', 'Monseigneur, ce n’est pas vous qui parlez.', '「大人，这不是您在说话。」'),
          G('Si. J’ai toujours été ainsi. Je n’aime pas que ce que je ne comprends pas coure sur un champ de bataille.', '「是我。我一直是这样的人。我不喜欢自己看不懂的东西在战场上乱跑。」'),
          J('Vous avez peur de moi.', '「您怕我。」'),
          G('J’ai peur qu’une fois morte, on dise que je ne vous ai pas surveillée.', '「我怕的是：您一旦死了，人家会说我没有看住您。」'),
          J('Alors regardez-moi.', '「那就看着我。」'),
          J('Je n’entrerai pas au couvent. Je vais à Orléans. Vous pouvez me regarder de loin.', '「我不会进修道院。我去奥尔良。您远远看着我也行。」'),
          N('Le Dauphin ne retint pas cette proposition. Il en retint beaucoup d’autres par la suite ; de celle-là seule, je me réjouis qu’il n’ait pas tenu compte.', '「王太子没有采纳这条。此后他采纳了许多别的；唯独这一条被搁下，我一直为此高兴。」')
        ]
      }
    ]),
    N('À la fin du conseil, le Dauphin me retint.', '议事散了以后，王太子把我留下。'),
    P('charles', 'De Rais.', '德·雷。'),
    G('Monseigneur.', '大人。'),
    P('charles', 'Elle ne me plaît pas.', '我不喜欢她。'),
    G('Je sais.', '我知道。'),
    P('charles', 'Mais elle me regarde comme si je n’avais jamais fui.', '可她看我，像我从没有逃过。'),
    G('…', '……'),
    P('charles', 'Peu de gens me regardent ainsi.', '很少有人这样看我。'),
    N('Je sortis. Au bout du couloir, elle roulait son étendard.', '我出来了。走廊尽头，她正在卷她的旗。'),
    N('On y voyait la main de Dieu et les mots « Jésus · Maria ». Elle ne savait pas lire, mais elle reconnaissait les mots de son étendard.', '旗上画着上帝的手，写着「耶稣 · 玛利亚」。她不识字，却认得自己旗上的字。'),
    J('C’est beau ?', '好看吗？'),
    G('C’est trop blanc. Ça se salira.', '太白了。会脏的。'),
    J('Oui. Ça se salira.', '嗯。会脏的。'),
    J('C’est pour cela qu’il faut se laver les mains avant de le prendre.', '所以要拿它之前，得先洗手。'),
    CHAP('Deuxième partie', '第二部', 'ORLÉANS · 1429', '奥尔良 · 一四二九', 'orleans_1')
  ]
});
