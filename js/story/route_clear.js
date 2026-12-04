/* ==========================================================
   route_clear.js — 被诬陷线
   ========================================================== */

S('route_clear_pre', {
  bg: 'cell',
  chars: [{ id: 'inquisitor', pos: 'right' }, { id: 'bishop', pos: 'left' }],
  ops: [
    N('Cette nuit-là, je ne dormis pas.', '那天夜里，我没有睡。'),
    N('Pas de peur. Non : depuis que j’avais jeté la clé dans le puits, je me sentais soudain léger.', '不是害怕。不是：自从我把钥匙扔进井里，我忽然觉得自己轻了。'),
    N('Le lendemain matin, les gens du tribunal vinrent avec trois personnes : mon intendant, mon palefrenier, et une femme que je ne connaissais pas.', '第二天早上，法庭的人带了三个人来：我的管家、我的马夫，还有一个我不认识的女人。'),
    P('inquisitor', 'Accusé. Ces trois personnes déclarent vous avoir vu détenir des enfants dans votre château.', '被告。这三个人声称看见你在城堡里关押孩童。'),
    G('Elles mentent.', '他们撒谎。'),
    P('inquisitor', 'Toutes trois vous ont désigné.', '三个人都指认了你。'),
    G('Elles désignent mon nom, pas ce qu’elles ont vu.', '他们指认的是我的名字，不是他们看见的东西。'),
    P('inquisitor', '…', '……'),
    P('inquisitor', 'Accusé, ce tribunal vous donne une dernière chance.', '被告，本庭给你最后一次机会。'),
    N('Ils firent apporter une machine, couverte d’un drap. Quand le drap fut ôté, tout le monde recula d’un demi-pas.', '他们抬来一架机器，蒙着布。布揭开时，所有人都退了半步。'),
    P('inquisitor', 'Vous connaissez ceci.', '你认得这个。'),
    G('Oui.', '认得。'),
    P('inquisitor', 'Si vous n’avouez pas, demain matin vous serez allongé dessus.', '你若不招，明天早上就躺上去。'),
    N('Je la regardai longtemps. Ce n’est pas un instrument de torture. C’est une machine à faire parler.', '我看了它很久。这不是刑具。这是一架让人说话的机器。'),
    N('Elle ne demande pas « qu’avez-vous fait ». Elle demande « voulez-vous dire que vous voulez vivre ».', '它问的不是“你做了什么”。它问的是“你想不想活命”。'),
    CH('Dans la salle, on n’entend que les torches.', '厅里只听得见火把的声音。', [
      {
        t: '« J’avoue. »', z: '「我招。」', dark: 2, flag: 'confessed_false',
        reply: [
          G('J’avoue.', '我招。'),
          N('Je dis beaucoup de choses. Ils disaient une phrase, je la répétais. À la moitié, je m’aperçus que je n’avais plus besoin de répéter : je pouvais inventer moi-même.', '我说了很多事。他们说一句，我重复一句。说到一半我发现我已经不必重复了：我自己就能编。'),
          N('Inventer, je savais faire. J’avais inventé des livres de comptes, des rapports de guerre, une chanson.', '编，我会。我编过账册，编过战报，编过一首歌。'),
          N('À la fin, je ne pouvais plus m’écouter moi-même.', '到最后，我连自己的声音都听不下去了。'),
          N('Quand le greffier en fut à la septième page, sa plume cassa. Il leva les yeux ; ils étaient rouges.', '书记官写到第七页时，笔尖断了。他抬起头；眼睛是红的。'),
          N('Il dit : Monseigneur, vous n’êtes pas obligé.', '他说：大人，您不必这样。'),
          N('Je dis : Continuez.', '我说：接着写。'),
          N('Parce que je savais que si j’avouais, ils s’arrêteraient. Au moins cette nuit, personne ne serait allongé sur cette machine.', '因为我知道，我一招，他们就会停手。至少那一夜，没有人会躺到那架机器上。')
        ]
      },
      {
        t: '« J’avoue. Mais je veux qu’ils disent devant moi quel jour ils ont vu cela. »', z: '「我招。但我要他们当着我的面说清，是哪一天看见的。」', light: 3, flag: 'cornered_them',
        reply: [
          G('J’avoue. Mais avant, je veux que ces trois-là disent clairement : quel jour, dans quelle chambre, et ce qu’ils ont vu.', '我招。但先让这三个人说清楚：哪一天，在哪间屋，看见了什么。'),
          P('inquisitor', 'Ce n’est pas vous qui interrogez ici.', '在这里审问的不是你。'),
          G('Alors je ne dirai rien.', '那我什么也不说。'),
          N('La salle se tut. L’évêque et l’inquisiteur échangèrent quelques mots à voix basse.', '厅里静了下来。主教和审判官低声交谈了几句。'),
          N('Puis l’intendant parla le premier. Il dit : en novembre.', '然后管家先开口。他说：十一月。'),
          G('En novembre, j’étais à Nantes. J’ai ici mes baux, mes reçus, et mon cuisinier.', '十一月，我在南特。我的租契、收据，还有我的厨子，都在这里。'),
          N('Le second dit : en mars.', '第二个人说：三月。'),
          G('En mars, j’étais à Orléans. Toute une rue m’y a vu.', '三月，我在奥尔良。一整条街的人都看见了我。'),
          N('La troisième ne dit rien. Elle pleurait sans arrêt.', '第三个人什么也没说。她一直哭。'),
          P('inquisitor', '… Emmenez-la.', '……把她带出去。'),
          N('Cet après-midi-là, le tribunal fit remporter les instruments.', '那天下午，法庭让人把刑具抬走了。'),
          N('Ils ne revinrent plus sur cette affaire.', '他们再也没有提这件事。'),
          N('Mais des quarante-neuf chefs, pas un ne fut retiré.', '可那四十九条罪状，一条也没有撤。')
        ]
      },
      {
        t: '« Je n’avoue pas. Si vous voulez m’y mettre, mettez-m’y. »', z: '「我不招。你们要上刑，就上吧。」', light: 2, flag: 'defied_torture',
        reply: [
          G('Je n’avoue pas. Si vous voulez m’y mettre, mettez-m’y.', '我不招。你们要上刑，就上吧。'),
          P('inquisitor', 'Vous savez ce que vous dites.', '你知道自己在说什么。'),
          G('Je dis que je ne reconnaîtrai pas une chose que je n’ai pas faite, pour vous faciliter la besogne.', '我说，我不会为了省你们的事，去认一件我没做过的事。'),
          N('Ils me hissèrent, à moitié seulement. La corde mordit mes poignets jusqu’au sang.', '他们只把我吊起一半。绳子勒进手腕，勒出血来。'),
          N('Puis ils me descendirent.', '然后他们把我放了下来。'),
          N('Pas par pitié. Un noble qui s’obstine à ne rien avouer leur sert moins qu’un noble qui a avoué.', '不是因为怜悯。一个硬不肯招的贵族，比一个招了的贵族对他们更没用。'),
          N('Il leur faut un aveu. Je ne compte pas le donner.', '他们要的是一份口供。我不打算给。')
        ]
      }
    ]),
    N('Le 21 octobre, on me ramena dans la salle. Elle était plus pleine encore ; il y avait du monde jusque dans l’embrasure.', '十月二十一日，他们把我带回厅里。人比上次还多；连门框里都站满了人。'),
    N('Debout sur la dalle, je retrouvai la fissure.', '站在石板上，我又找到了那道裂缝。'),
    G('Messieurs.', '诸位。'),
    G('Je veux dire ici une chose, jusqu’au bout.', '我要在这里把一件事说完。'),
    P('bishop', 'Accusé, si c’est une confession que vous avez à faire, ce tribunal écoute.', '被告，如果你要认罪，本庭听着。'),
    G('Ce n’est pas une confession. C’est un procès-verbal.', '这不是认罪。这是一份笔录。'),
    G('Ces dix ans, j’ai vendu toutes mes terres et dépensé tout mon argent. J’ai bâti une chapelle, entretenu vingt-quatre enfants pour le chant.', '这十年，我卖光了所有的地，花光了所有的钱。我盖了一座礼拜堂，养了二十四个孩子唱诗。'),
    G('Ces choses-là, c’est moi qui les ai faites. Je ne le nie pas.', '这些事是我做的。我不否认。'),
    G('Mais la chose dont vous parlez, je ne l’ai jamais faite.', '但你们说的那件事，我从来没有做过。'),
    G('Vous me tuez parce que j’ai des terres.', '你们杀我，是因为我有地。'),
    G('Le duc de Bretagne veut mes terres, l’évêque veut mon argent, et vous avez besoin d’un homme plus mauvais que moi pour que l’affaire de 1431 paraisse une bonne action.', '布列塔尼公爵要我的地，主教要我的钱，而你们需要一个比我更坏的人，好让一四三一年的那件事看起来像一桩善举。'),
    P('bishop', '… Vous accusez ce tribunal.', '……你在指控本庭。'),
    G('J’expose des faits.', '我在陈述事实。'),
    CHAP('Le jugement', '判决', '26 OCTOBRE 1440', '一四四〇年十月二十六日', 'route_clear_trial')
  ]
});

S('route_clear_trial', {
  bg: 'trial_hall',
  chars: [{ id: 'bishop', pos: 'right' }, { id: 'duke', pos: 'center' }],
  ops: [
    TAG('［Histoire］ 26 octobre 1440 : Gilles de Rais est condamné à la pendaison, pour hérésie, apostasie, blasphème et meurtre.', '［史实］一四四〇年十月二十六日：吉尔·德·雷以异端、背教、亵渎与谋杀罪被判处绞刑。'),
    N('La sentence fut lue une demi-heure.', '判决书念了半个钟头。'),
    N('J’écoutais. Au chef de « meurtre », je levai la tête et regardai le duc.', '我听着。念到“谋杀”那一条时，我抬起头，看向公爵。'),
    N('Il siégeait à la place la plus haute, dans un manteau neuf, aux poignets non usés.', '他坐在最高的位子上，穿着新袍子，袖口没有磨损。'),
    P('bishop', 'Accusé, ce tribunal vous demande une dernière fois : reconnaissez-vous vos crimes ?', '被告，本庭最后问你一次：你认罪吗？'),
    G('Non.', '不认。'),
    P('bishop', '…', '……'),
    G('Mais je ne demande pas grâce.', '但我不求饶。'),
    P('bishop', 'Que voulez-vous dire ?', '你是什么意思？'),
    G('Je veux dire : tuez-moi si vous voulez. Ne prenez pas l’air de sauver mon âme.', '我的意思是：你们要杀就杀。别摆出一副拯救我灵魂的样子。'),
    P('bishop', 'Que votre Seigneur vous pardonne.', '愿你的主宽恕你。'),
    N('En descendant de la dalle, mes genoux cédèrent ; je faillis tomber à genoux.', '从石板上下来时，我的膝盖一软；差点跪下去。'),
    N('Celui qui me retint fut le père Blanchet. Ses mains étaient vieilles, mais fermes.', '扶住我的是布朗谢神父。他的手很老，但很稳。'),
    P('blanchet', 'Tenez-vous droit.', '站直。'),
    G('…', '……'),
    P('blanchet', 'Vous devez mourir décemment.', '你应当死得体面。'),
    G('Je n’ai jamais rien fait de décent de ma vie.', '我这辈子没做过一件体面的事。'),
    P('blanchet', 'Alors cette fois.', '那就这一回。'),
    N('Je restai mes trois derniers jours en prison.', '最后三天，我留在牢里。'),
    N('La troisième nuit, je demandai du papier et une plume.', '第三天夜里，我要了纸和笔。'),
    N('On me les donna. J’écrivis une lettre, très courte.', '他们给了我。我写了一封信，很短。'),
    N('À qui, je ne sais pas. J’écrivis :', '写给谁，我不知道。我写的是：'),
    N('« Je n’ai pas récupéré la bague. L’étendard est resté à Rouen. Si quelque part vous entendez quelqu’un dire du mal d’elle, dites une chose pour moi : ce n’était pas une sorcière. »', '「戒指我没有取回来。旗留在了鲁昂。如果在哪里听见有人说她的坏话，替我说一句：她不是女巫。」'),
    N('Cela écrit, je la pliai et la glissai dans mes habits.', '写完，我把它折好，塞进衣服里。'),
    N('Le lendemain matin, quand ils me firent sortir, la lettre était encore sur moi.', '第二天早上，他们带我出去时，信还在我身上。'),
    N('Ensuite, elle disparut. Quelqu’un l’aura prise. Ou jetée dans la Loire.', '后来它不见了。大概被人拿走了。或者扔进了卢瓦尔河。'),
    N('Peut-être qu’un jour quelqu’un la trouvera dans un coffre.', '也许有一天，有人会在某只箱子里找到它。'),
    CHAP('Cendre et étendard', '灰与旗', '26 OCTOBRE 1440 · À L’AUBE', '一四四〇年十月二十六日 · 黎明', 'route_clear_end')
  ]
});

/* ---------------- 回到绞架 ---------------- */
S('route_clear_end', {
  bg: 'scaffold_morning',
  chars: [{ id: 'bishop', pos: 'right' }],
  ops: [
    N('J’ouvris les yeux. Le jour était levé. L’ombre de la potence tombait sur la terre battue, juste à mes pieds.', '我睁开眼睛。天亮了。绞架的影子落在夯实的土地上，正好落在我的脚边。'),
    P('bishop', 'L’heure est venue.', '时候到了。'),
    G('Je sais.', '我知道。'),
    P('bishop', 'Tout ce que vous avez dit, le greffier l’a noté.', '你说过的一切，书记官都记下来了。'),
    G('Cela ne servira à rien.', '那不会有什么用。'),
    P('bishop', '… Pas forcément.', '……不一定。'),
    N('En disant cela, il ne me regardait pas. Il regardait les feuilles qu’il tenait.', '说这话时，他没有看我。他看着手里的纸。'),
    N('À cet instant, je compris soudain : lui aussi avait peur. Pas de moi : des mots.', '那一刻我忽然明白：他也害怕。不是怕我：是怕那些字。'),
    N('Les mots restent. Les hommes non.', '字留下来。人不留。'),
    G('Monseigneur.', '大人。'),
    P('bishop', 'Qu’avez-vous encore à dire ?', '你还有什么要说？'),
    G('Oui. Et cette fois, c’est à eux que je parle.', '有。这回我是对他们说。'),
    N('Je me retournai. La foule était en dessous de moi, par couches, comme ce que laisse une marée en se retirant.', '我转过身。人群在我下面，一层一层，像退潮后留下的东西。'),
    N('Je haussai la voix. De ma vie je n’avais parlé devant tant de gens.', '我提高了声音。我这一辈子没在这么多人面前说过话。'),
    G('Retenez une chose !', '记住一件事！'),
    G('En 1431, sur cette terre, vous avez brûlé une fille !', '一四三一年，在这片土地上，你们烧死了一个姑娘！'),
    G('Elle n’était pas coupable !', '她没有罪！'),
    N('La foule s’agita. Les gardes commencèrent à pousser.', '人群骚动起来。卫兵开始推搡。'),
    P('bishop', 'Assez !', '够了！'),
    G('En mourant, elle a crié un nom ! Savez-vous lequel ?', '她死的时候喊了一个名字！你们知道是哪个吗？'),
    P('bishop', 'Qu’on le fasse monter !', '让他上去！'),
    N('Ils me poussèrent vers les marches. Le bois gémissait sous les pieds.', '他们把我推向台阶。木头在脚下呻吟。'),
    N('On m’ôta mon chapeau. Le vent montait de la Loire et me frappait le visage.', '有人摘下了我的帽子。风从卢瓦尔河上吹来，打在脸上。'),
    G('…', '……'),
    N('Je levai les yeux vers le ciel. Le ciel était très propre.', '我抬头看天。天很干净。'),
    N('De l’autre côté des Alpes, il y a un vieux dicton : les beaux jours font le plus de morts.', '阿尔卑斯山那边有句老话：好天气死人最多。'),
    N('Je me souvins soudain d’une phrase qu’elle avait dite à Reims, cette nuit-là. Elle avait dit : si je ne suis plus là, ne devenez pas mauvais.', '我忽然想起那夜在兰斯她说过的一句话。她说：要是我不在了，你别变坏。'),
    N('Je n’y suis pas parvenu.', '我没有做到。'),
    N('Mais cette dernière nuit, j’ai jeté la clé dans le puits.', '但最后一夜，我把钥匙扔进了井里。'),
    N('C’est la seule chose que je puisse lui montrer.', '这是我能给她看的唯一一样东西。'),
    N('Quand la corde passa, j’entendis quelqu’un pleurer en bas. Je ne sais pas qui.', '绳子套上来的时候，我听见下面有人在哭。我不知道是谁。'),
    N('Je fermai les yeux.', '我闭上了眼睛。'),
    N('Dans le noir, un étendard blanc bougeait. Très loin, très lentement.', '黑暗里，一面白旗在动。很远，很慢。'),
    N('Comme si quelqu’un marchait devant, et se retournait pour voir si je suivais.', '像有人走在前面，回过头来看我有没有跟上。'),
    N('J’ai suivi.', '我跟上了。'),
    CHAP('Épilogue', '尾声', 'LES ARCHIVES ET LA LÉGENDE', '档案与传说', 'route_clear_coda')
  ]
});

/* ---------------- 尾声 ---------------- */
S('route_clear_coda', {
  bg: 'archive',
  ops: [
    N('Ce procès a laissé un dossier très épais.', '这场审判留下了一份很厚的卷宗。'),
    N('On y trouve quarante-neuf chefs, plus de cent témoins, l’aveu de l’accusé, la sentence, le rapport d’exécution.', '里面有四十九条罪状，一百多个证人，被告的供词，判决书，行刑报告。'),
    N('Ce qui n’y est pas : derrière le nom de ces témoins, de quel tenancier, de quel débiteur, de quel parent ils étaient.', '里面没有的：这些证人的名字背后，他们是哪个东家、哪个债主、哪个亲属的人。'),
    N('Ce qui n’y est pas non plus : quelles terres le duc reçut trois mois après la sentence.', '里面也没有的：判决三个月后，公爵得到了哪些地。'),
    N('Il faudra quatre cents ans pour que quelqu’un, dans la poussière des archives, mette tout cela côte à côte, ligne par ligne.', '要过四百年，才会有人在档案的灰尘里把这些东西并排放在一起，一行一行地对照。'),
    N('En 1841, un érudit français publia ces pièces en volume. Dans sa préface, il écrivit une phrase très mesurée :', '一八四一年，一位法国学者把这些文件编成书出版。在序言里，他写了一句非常克制的话：'),
    N('« Sur cette affaire, il existe entre plusieurs témoignages des contradictions évidentes, qui mériteraient l’examen des savants. »', '「此案之中，数份证词之间存在明显的矛盾，值得学者加以考察。」'),
    N('Cette phrase. Une seule.', '就这一句。'),
    N('Mais cette phrase fut comme une aiguille dans un ballon très épais.', '但这一句，就像一根针刺进一只厚气球。'),
    N('Les historiens s’en sont disputés plus de cent ans. Pour les uns, il fut le premier tueur en série d’Europe ; pour les autres, le premier bouc émissaire d’Europe.', '历史学家为此争论了一百多年。有人说他是欧洲第一个连环杀手；有人说他是欧洲第一个替罪羊。'),
    N('Les deux camps ont raison. Aux deux camps il manque quelque chose.', '两边都对。两边都缺了点什么。'),
    N('Car la pièce la plus importante n’a jamais été dans les archives.', '因为最重要的那一页，从来不在档案里。'),
    N('Pourquoi un homme devient ce qu’il devient, cela, les archives ne le notent pas.', '一个人为什么变成他变成的样子，这一点，档案不记。'),
    N('Les archives ne notent que : ce qu’il a dit, ce que d’autres ont dit, qui a signé.', '档案只记：他说了什么，别人说了什么，谁签了字。'),
    /* 三场棋局的分数（flags.chess_total，满 9）在这里收一句：手在棋盘上，人不在 */
    IF(st => (st.flags.chess_total || 0) >= 7, [
      N('Elles ne notent pas non plus, dans aucune marge, qu’à Blois, à Compiègne et à Rouen un homme posa trois fois dix pièces sur un tambour et me dit : un coup, il n’y a jamais qu’un coup.', '卷宗的任何边角里也没有记：在布卢瓦、在贡比涅、在鲁昂，有个人三次把十来个棋子摆在鼓面上，对我说：一步，永远只有一步。'),
      N('Je trouvai le coup chaque fois. On ne m’a pas condamné pour cela, et cela ne m’a rien épargné : il aurait fallu qu’une autre main fût sur l’échiquier.', '每一次我都找到了那一步。没有人因此赦我，这也没有替我免掉什么：该落在棋盘上的得是另一只手。')
    ], [
      IF(st => (st.flags.chess_total || 0) <= 2, [
        N('Elles ne notent pas non plus qu’un homme, certaines nuits, alignait dix pièces de bois et attendait. Je regardais la grève, le gué, la porte — jamais l’échiquier.', '卷宗也不记：有些夜里，有人摆好十来个木棋子，等着我。我看的是河滩、是浅滩、是那扇门——从没看棋盘。')
      ], [])
    ]),
    N('Quant à ce qui s’est passé cette nuit-là dans la chapelle —', '至于那一夜在礼拜堂里发生了什么——'),
    N('C’est la seule chose de ma vie que je n’aie jamais dite.', '那是我一生中唯一从未说出的事。'),
    N('Je ne compte pas l’écrire.', '我不打算写下来。'),
    N('Je ne peux écrire qu’une phrase :', '我只能写一句：'),
    N('Ce matin d’octobre 1440, un homme debout sous une potence acheva de raconter une vieille histoire de onze ans.', '一四四〇年十月那个清晨，一个站在绞架下的人，把一个十一年的旧故事讲完了。'),
    N('Cela fini, il leva les yeux vers le ciel.', '讲完，他抬头看了看天。'),
    N('Le ciel était très propre.', '天很干净。'),
    IF(st => st.light - st.dark >= 6, [END('end_vindicated')], [END('end_ash')])
  ]
});
