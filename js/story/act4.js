/* ==========================================================
   act4.js — 南特审判 / 转折
   ========================================================== */

S('trial_1', {
  bg: 'trial_hall',
  chars: [{ id: 'bishop', pos: 'right' }, { id: 'promoter', pos: 'center' }],
  ops: [
    TAG('［Histoire］ À partir du 8 octobre 1440, à Nantes : le tribunal d’Église et le tribunal séculier jugent Gilles de Rais.', '［史实］自一四四〇年十月八日起，南特的教会法庭与世俗法庭共同审判吉尔·德·雷。'),
    N('La salle d’audience de Nantes est une boîte de pierre. Une petite fenêtre au plafond y laisse tomber la lumière de biais, et cette lumière tombe juste sur la dalle où se tient l’accusé.', '南特的审判厅是一只石头盒子。天花板上一扇小窗把光斜斜地投下来，那道光正好落在被告站的那块石板上。'),
    N('Je les ai comptées : sur cette dalle, il y a une fissure qui va de mon pied gauche à mon pied droit.', '我数过：那块石板上有一道裂缝，从我的左脚一直通到右脚。'),
    P('promoter', 'L’accusé Gilles de Rais, baron de Rais. Quarante-neuf chefs d’accusation.', '被告吉尔·德·雷，德·雷男爵。四十九条罪状。'),
    P('promoter', 'Premier chef : l’accusé a renié la foi catholique et fait pacte avec le diable.', '第一条：被告背弃天主教信仰，与魔鬼立约。'),
    P('promoter', 'Septième chef : l’accusé a évoqué les esprits mauvais dans une chapelle.', '第七条：被告在礼拜堂中召唤恶灵。'),
    P('promoter', 'Quatorzième chef : sous prétexte d’office et de chant, l’accusé a rassemblé des enfants.', '第十四条：被告以日课与歌咏为名，聚集孩童。'),
    P('promoter', 'Vingt-troisième chef : l’accusé a installé des instruments de torture dans son château et tourmenté lesdits enfants.', '第二十三条：被告在城堡中设置刑具，折磨上述孩童。'),
    P('promoter', 'Trente et unième chef : l’accusé a pris part lui-même aux meurtres, et y a pris plaisir.', '第三十一条：被告亲自参与杀人，并以此为乐。'),
    P('promoter', 'Quarante-neuvième chef : de tous ces faits, l’accusé est sciemment coupable.', '第四十九条：上述一切，被告明知故犯。'),
    N('La lecture dura deux heures. Quand on arrivait au mot « enfants », la langue de celui qui lisait s’y arrêtait une seconde.', '宣读持续了两个钟头。念到“孩童”这个词时，念的人舌头总要停上一停。'),
    N('La salle était pleine. Mes anciens hommes, mes créanciers, des bourgeois venus voir. Et les parents de quelques enfants.', '厅里挤满了人。我以前的部下，我的债主，来看热闹的市民。还有几个孩子的父母。'),
    N('Ils ne criaient pas, ils ne pleuraient pas. Ils me regardaient.', '他们不喊，也不哭。他们看着我。'),
    P('bishop', 'Accusé. Que répondez-vous à ces chefs ?', '被告。你对这些罪状如何回答？'),
    G('Je veux une copie.', '我要一份副本。'),
    P('bishop', 'Comment ?', '什么？'),
    G('Quarante-neuf. Je veux une copie, et je veux les examiner un par un.', '四十九条。我要一份副本，我要一条一条地看。'),
    P('promoter', 'L’accusé n’a pas le droit…', '被告没有这个权利……'),
    P('bishop', 'Donnez-la-lui.', '给他。'),
    N('Ils me la donnèrent. Copiée sur parchemin, d’une écriture très soignée. Je la lus sept jours en prison.', '他们给了我。抄在羊皮纸上，字写得极工整。我在牢里读了七天。'),
    N('Je lisais lentement. Certains mots m’étaient étrangers. Étrangers parce que je ne les avais jamais mis à côté de ce que j’avais fait.', '我读得很慢。有些词对我很陌生。陌生，是因为我从没把它们和我做过的事放在一起。'),
    IF(st => st.light - st.dark >= 6, [
      N('À la fin, je remarquai une chose : sur quarante-neuf chefs, trente et un disaient ce que « l’accusé » avait fait, et pas un seul ne nommait qui l’avait vu.', '读到最后，我注意到一件事：四十九条里，三十一条说的是“被告”做了什么，却没有一条写出是谁看见的。'),
      N('J’entourai tous les blancs. Le parchemin, après cela, ressemblait à du bois mangé par les vers.', '我把所有空白都圈了起来。圈完之后，那张羊皮纸像被虫蛀过的木头。'),
      N('J’ai gardé ce parchemin. Il m’a sauvé la vie — ou plutôt, il m’a fait vivre trente jours de plus.', '我留着这张羊皮纸。它救了我的命——或者说，它让我多活了三十天。')
    ], [
      N('En arrivant au quarante-neuvième chef, je posai le parchemin.', '读到第四十九条时，我把羊皮纸放下。'),
      N('Je comptai : sur dix-sept points, je pouvais me rappeler où j’étais ce jour-là.', '我数了数：有十七处，我能想起那天自己在什么地方。'),
      N('Dans ces endroits-là, il y avait toujours quelqu’un. Mon cuisinier, mon palefrenier, mon intendant.', '那些地方总有人。我的厨子，我的马夫，我的管家。'),
      N('Quand j’eus fini de compter, je souris.', '数完，我笑了。'),
      N('Parce que je me souvenais : eux aussi sont à Nantes, en ce moment. On les interroge, eux aussi.', '因为我想到：他们此刻也在南特。他们也在被审问。')
    ]),
    P('bishop', 'Accusé. On vous interrogera de nouveau le 15 octobre.', '被告。十月十五日再审。'),
    P('bishop', 'D’ici là, avez-vous quelque chose à dire ?', '在那之前，你还有什么要说？'),
    G('Oui.', '有。'),
    P('bishop', 'Parlez.', '说。'),
    G('La femme que vous avez brûlée à Rouen, en 1431.', '一四三一年，你们在鲁昂烧死的那个女人。'),
    P('bishop', '… Ce tribunal n’a rien à voir avec cette affaire.', '……本庭与那件事无关。'),
    G('Il y a à voir.', '有关。'),
    P('bishop', 'Accusé !', '被告！'),
    G('Quand elle est morte, il y avait des gens de chez vous dans la foule.', '她死的时候，人群里有你们的人。'),
    P('bishop', 'Si vous revenez sur ce sujet, ce tribunal vous jugera pour outrage.', '你若再提此事，本庭将以藐视法庭审判你。'),
    G('Alors je vais le dire autrement.', '那我就换个说法。'),
    G('Je veux poser une question : quand quelqu’un a été brûlé, n’a-t-on plus le droit de le nommer ?', '我只想问一句：一个人被烧死之后，就不许再提他的名字了吗？'),
    N('La salle devint très silencieuse. Le vent sifflait entre les pierres.', '厅里变得极静。风从石头缝里吹过，发出哨声。'),
    P('bishop', '… L’audience est levée.', '……退庭。'),
    CHAP('Nantes', '南特', 'Quarante-neuf chefs, une fissure', '四十九条罪状，一道裂缝', 'trial_2')
  ]
});

/* ---------------- 牢房 ---------------- */
S('trial_2', {
  bg: 'cell',
  chars: [{ id: 'blanchet', pos: 'right' }],
  ops: [
    TAG('［Histoire］ Octobre 1440, Nantes. Pendant le procès, Gilles de Rais est exhorté en prison par le frère franciscain Blanchet.', '［史实］一四四〇年十月，南特。审判期间，方济各会修士布朗谢在狱中劝诫吉尔·德·雷。'),
    N('La cellule est au troisième étage de la tour. Une meurtrière, à peine plus large que ma tête. Quand il pleut, l’eau coule le long du mur jusqu’à mes pieds.', '牢房在塔楼三层。一个箭孔，比我的头略宽些。下雨时，水顺着墙流到我的脚边。'),
    N('Le père Blanchet vient chaque jour. Il apporte du pain et un petit verre de vin, puis s’assoit en face de moi sans rien dire.', '布朗谢神父每天都来。他带面包和一小杯酒，然后坐在我对面，什么也不说。'),
    N('Le septième jour, il parla.', '第七天，他开口了。'),
    P('blanchet', 'Mon enfant.', '我的孩子。'),
    G('J’ai trente-quatre ans.', '我三十四岁。'),
    P('blanchet', 'À mes yeux, vous êtes un enfant.', '在我眼里，你是个孩子。'),
    G('…', '……'),
    P('blanchet', 'Pourquoi refusez-vous de répondre ?', '你为什么不肯回答？'),
    G('J’ai répondu. J’ai demandé une copie.', '我回答了。我要了一份副本。'),
    P('blanchet', 'Vous savez bien que je ne parle pas de cela.', '你清楚我说的不是这个。'),
    N('Il posa les mains sur ses genoux. Ses mains étaient très vieilles, ses ongles coupés ras.', '他把手放在膝上。他的手很老了，指甲剪得很短。'),
    P('blanchet', 'Dites seulement « j’ai eu tort », même sans le penser. C’est ce mot que ce tribunal veut.', '你只要说一句“我错了”，哪怕心里不这么想。这句正是法庭要听的话。'),
    G('Et ensuite ?', '然后呢？'),
    P('blanchet', 'Ensuite ils vous pardonneront.', '然后他们会宽恕你。'),
    G('Me pardonner quoi ?', '宽恕我什么？'),
    P('blanchet', '…', '……'),
    G('S’ils me pardonnent, c’est que j’ai reconnu la chose.', '他们若宽恕我，就等于说我已经认了这件事。'),
    G('Comprenez-vous, mon père ? Si je dis « je l’ai fait » pour sauver ma vie, alors je l’ai fait pour de bon.', '神父，您明白吗？我若为了活命说“是我做的”，那我就真的做了。'),
    P('blanchet', 'L’avez-vous fait ?', '你做了吗？'),
    N('Je ne répondis pas. Dehors, un oiseau criait, très vite.', '我没有回答。外面有只鸟在叫，叫得很急。'),
    P('blanchet', 'Je vais vous poser une question. Répondez-moi à moi, pas au tribunal.', '我问你一个问题。你回答我，不是回答法庭。'),
    P('blanchet', 'L’avez-vous fait ?', '你做了吗？'),
    G('…', '……'),
    G('Mon père, je vais vous raconter une chose.', '神父，我给您讲一件事。'),
    G('Le 30 mai 1431, à Rouen. Cet après-midi-là, j’étais dans la foule, et j’ai vu brûler quelqu’un.', '一四三一年五月三十日，鲁昂。那天下午，我在人群里，我看着一个人被烧死。'),
    G('Je suis resté du début à la fin. On me tenait le bras.', '我从头看到尾。有人抓着我的胳膊。'),
    G('Cette nuit-là, au bord de l’eau, j’ai compris une chose : les gens de bien ne viendront pas.', '那天夜里，在水边，我明白了一件事：好人不会来。'),
    G('À partir de ce jour, tout ce que j’ai fait, je l’ai fait sous cette phrase.', '从那天起，我做的一切，都是在这句话底下做的。'),
    P('blanchet', 'Ce n’est pas une raison.', '那不是理由。'),
    G('Je sais. C’est une cause.', '我知道。那是原因。'),
    P('blanchet', '…', '……'),
    P('blanchet', 'Mon enfant, il y a quelqu’un dans votre cœur.', '我的孩子，你心里有一个人。'),
    G('…', '……'),
    P('blanchet', 'Comment s’appelle-t-elle ?', '她叫什么名字？'),
    N('Je levai la tête. Il était vieux, ses yeux troubles, mais il ne se détourna pas.', '我抬起头。他很老了，眼睛浑浊，可他没有把目光移开。'),
    G('Mon père.', '神父。'),
    P('blanchet', 'Oui.', '嗯。'),
    G('Quand vous priez, pourriez-vous dire un mot pour moi ?', '您祈祷的时候，能替我念一句吗？'),
    P('blanchet', 'Quel mot ?', '念什么？'),
    G('Ne dites pas mon nom. Dites le sien.', '不要念我的名字。念她的。'),
    P('blanchet', '…', '……'),
    P('blanchet', 'Qui est-elle ?', '她是谁？'),
    G('Une femme qui ne savait pas lire.', '一个不识字的女子。'),
    N('Il baissa la tête et récita du latin. Je ne comprenais pas. Mais j’entendais que c’était une prière pour quelqu’un.', '他低下头，用拉丁文念起来。我听不懂。但我听得出，那是在为某个人祈祷。'),
    BG('black'),
    N('Cette nuit-là, je rêvai de la chapelle de Machecoul.', '那天夜里，我梦见了马什库勒的礼拜堂。'),
    BG('machecoul_chapel'),
    N('Non pas le jour : la nuit. Toutes les chandelles allumées. Un enfant assis sur le seuil.', '不是白天，是夜里。所有的蜡烛都点着。一个孩子坐在门槛上。'),
    CHAP('La dernière nuit', '最后一夜', 'SEPTEMBRE 1440', '一四四〇年九月', 'chapel_last')
  ]
});

/* ---------------- 最后一夜（转折） ---------------- */
S('chapel_last', {
  bg: 'machecoul_chapel',
  chars: [{ id: 'child', pos: 'center' }],
  ops: [
    N('C’était un jour de septembre. Je ne saurais dire lequel : ces jours-là se ressemblaient tous.', '那是九月里的一天。我说不清是哪一天：那些日子都一个样。'),
    N('Dans la chapelle, la dernière chandelle brûlait. La maîtrise était partie. J’étais assis au fond, et je ne m’en allais pas.', '礼拜堂里，最后一支蜡烛烧着。唱诗班已经散了。我坐在最后面，没有走。'),
    N('On poussa la porte depuis le dehors. Un enfant se tenait sur le seuil ; la lumière porta son ombre jusqu’à mes pieds.', '有人从外面推开了门。一个孩子站在门槛上；光把他的影子一直送到我的脚边。'),
    P('child', 'Monseigneur.', '大人。'),
    G('…', '……'),
    P('child', 'On dit que vous m’avez fait demander.', '听说您叫我来。'),
    N('Je ne l’avais pas fait demander. Je ne faisais demander personne.', '我没有叫他来。我谁也没有叫。'),
    N('Mais je savais pourquoi il venait. Il était venu trois fois. Les deux premières, j’avais dit à l’intendant de le renvoyer.', '可我知道他为什么来。他来过三次。头两次，我让管家把他打发走了。'),
    P('child', 'Monseigneur, je peux chanter. Aujourd’hui, j’ai bien la voix.', '大人，我能唱。今天我嗓子很好。'),
    N('Il se tenait là, les deux mains le long du corps, attendant que je parle.', '他就站在那儿，两只手贴着身侧，等着我说话。'),
    N('Le couloir du dehors est long. Au bout du couloir, il y a cette porte. Derrière la porte, l’escalier ; en haut de l’escalier, cette chambre.', '外面的走廊很长。走廊尽头是这扇门。门后是楼梯；楼梯上面是那个房间。'),
    N('La clé est dans ma poche.', '钥匙在我的口袋里。'),
    N('De ma vie, je n’ai jamais su aussi clairement qu’à cet instant que les trois phrases qui venaient décideraient de ce que j’étais.', '我这一辈子，从没有像那一刻那样清楚地知道：接下来的三句话，会决定我是个什么人。'),
    N('Pas de ce qu’on penserait de moi. De ce que je suis.', '不是决定别人怎么看我。是决定我是什么。'),
    CH('Il attend toujours que vous parliez.', '他还在等着您开口。', [
      {
        t: '« Va dormir. Demain matin, tu viendras chanter la première antienne. »', z: '「去睡吧。明天早上，你来唱第一首对经。」', light: 3, flag: 'refused',
        reply: [
          G('Va dormir. Demain matin, tu viendras chanter la première antienne.', '去睡吧。明天早上，你来唱第一首对经。'),
          P('child', '… Alors je viendrai demain.', '……那我明天来。'),
          G('Hmm.', '嗯。'),
          N('Il s’inclina, se retourna, partit. Il marchait si légèrement qu’on n’entendait presque rien.', '他行了礼，转过身，走了。他走得很轻，几乎听不见声音。'),
          N('Je restai dans la chapelle jusqu’à ce que la chandelle fût consumée.', '我在礼拜堂里坐到蜡烛燃尽。'),
          N('Puis je tirai la clé de ma poche, j’allai dans la cour et je la jetai dans le puits.', '然后我从口袋里掏出钥匙，走到院子里，把它扔进了井里。'),
          N('J’entendis le bruit au fond. Un bruit très faible, comme une pièce qu’on laisse tomber dans un coffre.', '我听见它落到井底的声音。很轻的一声，像一枚硬币掉进箱子。'),
          N('Le lendemain matin, il vint, se plaça au premier rang, et chanta plus fort que tous.', '第二天早上，他来了，站在第一排，唱得比谁都响。'),
          N('— Ce passage, je l’ai dit au tribunal. Le greffier l’a noté.', '——这一段，我在法庭上讲过。书记官记了下来。'),
          N('Ils s’en sont servis ensuite pour prouver que j’étais un hypocrite.', '后来他们就用它来证明我是个伪君子。')
        ]
      },
      {
        t: '(Ne rien dire, poser seulement la main sur son épaule.)', z: '（什么也不说，只把手放在他肩上。）', light: 2, flag: 'refused',
        reply: [
          N('Je posai la main sur son épaule. Il était petit, l’épaule pointue.', '我把手放在他肩上。他个子小，肩膀尖尖的。'),
          N('J’appuyai une fois sur son épaule, puis je le tournai vers la porte et le poussai un peu.', '我在他肩上按了一下，然后把他转向门口，轻轻推了一把。'),
          P('child', 'Monseigneur ?', '大人？'),
          G('Va-t’en.', '走。'),
          P('child', '…', '……'),
          G('Va-t’en. Ne te retourne pas.', '走。别回头。'),
          N('Il s’en alla, très vite ; les derniers pas, il les fit presque en courant.', '他走了，走得很快；最后几步几乎是跑着出去的。'),
          N('Je restai longtemps sur place. Ma paume était couverte de sueur.', '我在原地站了很久。我的掌心全是汗。'),
          N('Cette nuit-là, je fermai la porte de la chapelle à clé et mis la clé sous mon oreiller — comme avant.', '那天夜里，我把礼拜堂的门锁上，把钥匙放到枕头底下——跟从前一样。'),
          N('Mais je ne dormis pas. Assis au bord du lit, j’écoutai les bruits du couloir jusqu’au jour.', '可我没有睡着。我坐在床沿上，听着走廊里的声音，一直到天亮。'),
          N('Le lendemain matin, il vint. Il se plaça au premier rang. Je le regardai longtemps, puis je le laissai chanter.', '第二天早上，他来了。他站在第一排。我看了他很久，然后让他唱了。')
        ]
      },
      {
        t: '« Entre. Ferme la porte. »', z: '「进来。把门关上。」', dark: 3, flag: 'did_it',
        reply: [
          G('Entre. Ferme la porte.', '进来。把门关上。'),
          N('La porte se ferma. Dans la chapelle, il ne resta que le bruit des chandelles.', '门关上了。礼拜堂里只剩蜡烛的声响。'),
          N('Je me levai. Mon ombre se jeta au mur, bien plus grande que moi, comme son ombre à elle, à Reims, cette nuit-là.', '我站起来。我的影子扑到墙上，比我大得多，就像那夜在兰斯，她的影子一样。'),
          N('— Ce qui suivit, je ne le dirai pas ici.', '——后来发生的事，我不在这里说。'),
          N('Au tribunal, je ne l’ai pas dit non plus. Ils l’ont dit à ma place, pendant six jours.', '在法庭上我也没有说。他们替我说了，说了六天。'),
          N('Je ne dirai qu’une chose : cette porte, c’est moi qui l’ai fermée.', '我只说一件事：那扇门，是我关上的。'),
          N('Cette nuit-là, la porte au bout du couloir, je ne l’ai plus jamais rouverte.', '那天夜里，走廊尽头的那扇门，我再也没有打开过。')
        ]
      },
      {
        t: '« Qu’il monte. Prelati attend. »', z: '「让他上去。普雷拉蒂在等。」', dark: 4, flag: 'did_it', show: st => (st.light - st.dark) <= -5,
        reply: [
          G('Qu’il monte. Prelati attend.', '让他上去。普雷拉蒂在等。'),
          N('En disant cela, ma voix était très égale. Comme si je donnais un ordre à la cuisine.', '说这话时，我的声音很平。就像在吩咐厨房。'),
          N('L’enfant leva la tête. Il n’avait pas peur. Il ne savait sans doute pas encore ce que « en haut » voulait dire.', '孩子抬起头。他不害怕。他大概还不知道“上面”是什么意思。'),
          N('Un instant, cela me donna envie de me reprendre.', '有那么一瞬，我想收回这句话。'),
          N('Un instant seulement.', '只有一瞬。'),
          N('— Après ce jour-là, je ne repassai plus jamais dans ce couloir.', '——那天之后，我再也没有走过那条走廊。'),
          N('Je fis clouer les portes aux deux bouts du couloir.', '我让人把走廊两头的门钉死了。'),
          N('Au tribunal, l’intendant a dit : le jour où Monseigneur a fait clouer ces portes, c’est la première fois que je l’ai vu pleurer.', '在法庭上，管家说：大人叫人钉死那两扇门的那天，是我第一次看见他哭。')
        ]
      },
      {
        t: '(Souffler la dernière chandelle. Laisser l’obscurité répondre à votre place.)', z: '（吹灭最后一支蜡烛。让黑暗替你回答。）', dark: 2, flag: 'did_it', show: st => (st.light - st.dark) < 0,
        reply: [
          N('Je soufflai la chandelle.', '我吹灭了蜡烛。'),
          N('Dans le noir, j’entendis sa respiration. Très légère, très rapide.', '黑暗里，我听见他的呼吸。很轻，很快。'),
          N('Je ne dis rien. Je me levai seulement et j’allai vers la porte. En passant près de lui, je m’arrêtai un instant.', '我什么也没说。我只是站起来，朝门口走去。经过他身边时，我停了一下。'),
          N('Je m’arrêtai un instant. C’est la pire pause de toute ma vie.', '我停了一下。那是我这辈子最坏的一次停顿。'),
          N('Puis je montai l’escalier.', '然后我上了楼。'),
          N('— Plus tard, au tribunal, j’ai demandé à dire ce passage. Ils ont accepté.', '——后来在法庭上，我要求念这一段。他们准了。'),
          N('Quand j’eus fini, quelqu’un dans la salle vomit.', '我念完的时候，厅里有个人吐了。')
        ]
      }
    ]),
    BRANCH(st => st.flags.did_it, 'route_damned_pre', 'route_clear_pre')
  ]
});
