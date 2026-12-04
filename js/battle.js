/* ==========================================================
   battle.js — 棋局战斗（三步杀）
   ----------------------------------------------------------
   设计：
     每场战斗 = 三道「一步将杀」题（真实名局 / 古谱图案）。
     玩家只走一步；引擎判这一步是否合法、是否将杀；
     不与电脑对弈，只对照标准答案，按对题数记 0–3 分。
     分数写回剧本 flags（chess_<id>），由剧情分支取用。

   题面来源全部可考：FEN 由 tools/check_chess.py 从真实棋谱复现，
   答案（唯一一步杀）同样由该工具枚举核对，见 `python tools/check_chess.py`。

   对外接口：
     BATTLE.start(id, cb)   cb({score}) 结束后回调
     BATTLE.close()         强制关闭（回标题/重开时用）
     BATTLE.isOpen()        是否正在战斗
     BATTLE.redraw()        切换语言后重绘
     BATTLE.nameOf(id)      当前语言的战斗名
   ========================================================== */
const BATTLE = (function () {
  'use strict';

  /* ---------- 迷你国象内核（只够判一步将杀，不含易位/吃过路兵：
                题面 FEN 的易位权一律为 '-'，见 tools/check_chess.py 的校验） ---------- */
  const FILES = 'abcdefgh';
  const KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  const KG = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const DG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  const OR = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  const inb = (r, f) => r >= 0 && r < 8 && f >= 0 && f < 8;
  const isWhite = p => p !== '.' && p === p.toUpperCase();
  const mine = (p, c) => p !== '.' && (c === 'w' ? isWhite(p) : !isWhite(p));
  const other = c => (c === 'w' ? 'b' : 'w');
  const sq = (r, f) => FILES[f] + (8 - r);

  function parseFen(fen) {
    const parts = fen.trim().split(/\s+/);
    const rows = parts[0].split('/');
    const b = [];
    for (let r = 0; r < 8; r++) {
      const line = [];
      for (const ch of rows[r]) {
        if (ch >= '1' && ch <= '8') { for (let i = 0; i < +ch; i++) line.push('.'); }
        else line.push(ch);
      }
      b.push(line);
    }
    return { b: b, turn: parts[1] || 'w' };
  }

  function apply(pos, mv) {
    const b = pos.b.map(r => r.slice());
    const fr = mv[0], ff = mv[1], tr = mv[2], tf = mv[3], pr = mv[4];
    const p = b[fr][ff];
    b[fr][ff] = '.';
    b[tr][tf] = pr ? (isWhite(p) ? pr.toUpperCase() : pr) : p;
    return { b: b, turn: other(pos.turn) };
  }

  function gen(pos, color) {
    const b = pos.b, out = [];
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const p = b[r][f];
        if (!mine(p, color)) continue;
        const k = p.toLowerCase();
        if (k === 'p') {
          const d = color === 'w' ? -1 : 1;
          const start = color === 'w' ? 6 : 1;
          const last = color === 'w' ? 0 : 7;
          const tr = r + d;
          if (inb(tr, f) && b[tr][f] === '.') {
            out.push([r, f, tr, f, tr === last ? 'q' : null]);
            if (r === start && b[r + 2 * d][f] === '.') out.push([r, f, r + 2 * d, f, null]);
          }
          for (const df of [-1, 1]) {
            const tf = f + df;
            if (!inb(tr, tf)) continue;
            const t = b[tr][tf];
            if (t !== '.' && !mine(t, color)) out.push([r, f, tr, tf, tr === last ? 'q' : null]);
          }
        } else if (k === 'n' || k === 'k') {
          const set = k === 'n' ? KN : KG;
          for (let i = 0; i < set.length; i++) {
            const tr = r + set[i][0], tf = f + set[i][1];
            if (inb(tr, tf) && !mine(b[tr][tf], color)) out.push([r, f, tr, tf, null]);
          }
        } else {
          const dirs = [];
          if (k === 'b' || k === 'q') for (const d of DG) dirs.push(d);
          if (k === 'r' || k === 'q') for (const d of OR) dirs.push(d);
          for (const d of dirs) {
            let tr = r + d[0], tf = f + d[1];
            while (inb(tr, tf)) {
              const t = b[tr][tf];
              if (t === '.') out.push([r, f, tr, tf, null]);
              else { if (!mine(t, color)) out.push([r, f, tr, tf, null]); break; }
              tr += d[0]; tf += d[1];
            }
          }
        }
      }
    }
    return out;
  }

  function attacked(b, r, f, by) {
    const d = by === 'w' ? 1 : -1;          /* 白兵在下方，朝上吃 */
    for (const df of [-1, 1]) {
      const pr = r + d, pf = f + df;
      if (inb(pr, pf) && b[pr][pf] !== '.' && mine(b[pr][pf], by) && b[pr][pf].toLowerCase() === 'p') return true;
    }
    for (const o of KN) {
      const tr = r + o[0], tf = f + o[1];
      if (inb(tr, tf) && mine(b[tr][tf], by) && b[tr][tf].toLowerCase() === 'n') return true;
    }
    for (const o of KG) {
      const tr = r + o[0], tf = f + o[1];
      if (inb(tr, tf) && mine(b[tr][tf], by) && b[tr][tf].toLowerCase() === 'k') return true;
    }
    const scan = function (dirs, kinds) {
      for (const dd of dirs) {
        let tr = r + dd[0], tf = f + dd[1];
        while (inb(tr, tf)) {
          const p = b[tr][tf];
          if (p !== '.') {
            if (mine(p, by) && kinds.indexOf(p.toLowerCase()) >= 0) return true;
            break;
          }
          tr += dd[0]; tf += dd[1];
        }
      }
      return false;
    };
    return scan(DG, 'bq') || scan(OR, 'rq');
  }

  function kingSq(pos, color) {
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const p = pos.b[r][f];
      if (p !== '.' && p.toLowerCase() === 'k' && mine(p, color)) return [r, f];
    }
    return null;
  }

  function inCheck(pos, color) {
    const k = kingSq(pos, color);
    return k ? attacked(pos.b, k[0], k[1], other(color)) : false;
  }

  function legal(pos) {
    return gen(pos, pos.turn).filter(m => !inCheck(apply(pos, m), pos.turn));
  }

  function isMate(pos) {
    return inCheck(pos, pos.turn) && legal(pos).length === 0;
  }

  /* SAN：只用于显示（玩家走的那一步、以及标准答案） */
  function san(pos, mv) {
    const fr = mv[0], ff = mv[1], tr = mv[2], tf = mv[3], pr = mv[4];
    const p = pos.b[fr][ff], k = p.toLowerCase();
    const cap = pos.b[tr][tf] !== '.';
    let s;
    if (k === 'p') {
      s = (cap ? FILES[ff] + 'x' : '') + sq(tr, tf) + (pr ? '=' + pr.toUpperCase() : '');
    } else {
      let dis = '';
      const rivals = legal(pos).filter(m =>
        m[2] === tr && m[3] === tf && pos.b[m[0]][m[1]].toLowerCase() === k &&
        !(m[0] === fr && m[1] === ff));
      if (rivals.length) {
        if (!rivals.some(m => m[1] === ff)) dis = FILES[ff];
        else if (!rivals.some(m => m[0] === fr)) dis = String(8 - fr);
        else dis = FILES[ff] + (8 - fr);
      }
      s = k.toUpperCase() + dis + (cap ? 'x' : '') + sq(tr, tf);
    }
    const np = apply(pos, mv);
    if (inCheck(np, np.turn)) s += isMate(np) ? '#' : '+';
    return s;
  }

  /* 所有「一步将杀」的着法 —— 题面的正解（若不止一条，任一条都算对） */
  function matingMoves(pos) {
    const out = [];
    for (const mv of legal(pos)) {
      const np = apply(pos, mv);
      if (inCheck(np, np.turn) && legal(np).length === 0) out.push({ mv: mv, san: san(pos, mv) });
    }
    return out;
  }

  const L = (fr, zh) => (window.I18N ? I18N.t(fr, zh) : fr);

  /* ---------- 三场战斗：各三题，由易到难 ---------- */
  const BATTLES = {
    blois: {
      title: 'Trois fins de partie', titleZh: '三个残局',
      sub: 'Le convoi est cloué sur la Loire ; on attend le vent.',
      subZh: '粮队钉在卢瓦尔河湾里；等风。',
      poses: ['polerio_1590', 'damiano_1512', 'legal_1750']
    },
    compiegne: {
      title: 'Trois façons de passer une rivière', titleZh: '过河的三条路',
      sub: 'Rive est, une heure avant le jour.', subZh: '东岸，天亮前一个时辰。',
      poses: ['philidor_1749', 'arabian', 'morphy_1858']
    },
    rouen: {
      title: 'Trois calculs pour une seule nuit', titleZh: '一夜之内的三道算题',
      sub: 'Rouen, la veille du 24 mai.', subZh: '鲁昂，五月二十四日的前一夜。',
      poses: ['reti_1910', 'anderssen_1851', 'anderssen_1852']
    }
  };

  /* 结算语（0–3 分各一句） */
  const VERDICTS = [
    { fr: 'Trois sur trois pour l’adversaire. « Monseigneur », dit La Hire, « vous n’avez pas regardé l’échiquier. »',
      zh: '三题全错。「大人，」拉伊尔说，「您没看棋盘。」' },
    { fr: 'Une sur trois. Il rangea les pièces sans un mot : il avait compté, lui aussi, et il n’aimait pas compter.',
      zh: '三题一中。他一声不响地收棋子：他也算过，他不喜欢算。' },
    { fr: 'Deux sur trois. « Le troisième, je le connaissais », dit La Hire. C’était vrai : il l’avait vu coûter un homme.',
      zh: '三题两中。「第三题我见过。」拉伊尔说。这话不假：他见过有人为它丢了命。' },
    { fr: 'Trois sur trois. La Hire ne dit rien ; il rangea les pièces une à une, comme on remet une épée au fourreau.',
      zh: '三题全中。拉伊尔什么也没说；他把棋子一颗颗收好，像把剑收回鞘里。' }
  ];

  const ROUNDS = [
    { fr: 'Première partie', zh: '第一局' },
    { fr: 'Deuxième partie', zh: '第二局' },
    { fr: 'Troisième partie', zh: '第三局' }
  ];

  const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };

  /* ---------- 界面 ---------- */
  const E = {};
  let mounted = false;
  let cur = null;
  let cb = null;

  function mount() {
    if (mounted) return true;
    const host = document.getElementById('stage');
    if (!host) return false;
    const box = document.createElement('div');
    box.id = 'battle-screen';
    box.innerHTML = [
      '<div class="bt-head">',
      '  <div class="bt-kicker"></div>',
      '  <div class="bt-title"></div>',
      '  <div class="bt-sub"></div>',
      '  <div class="bt-pips"></div>',
      '</div>',
      '<div class="bt-body">',
      '  <div class="bt-board"></div>',
      '  <div class="bt-panel">',
      '    <div class="bt-round"></div>',
      '    <div class="bt-ptitle"></div>',
      '    <div class="bt-src"></div>',
      '    <div class="bt-ask"></div>',
      '    <div class="bt-msg"></div>',
      '    <div class="bt-foot">',
      '      <span class="bt-legend"></span>',
      '      <button class="bt-btn" type="button"></button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
    host.appendChild(box);
    E.root = box;
    E.kicker = box.querySelector('.bt-kicker');
    E.title = box.querySelector('.bt-title');
    E.sub = box.querySelector('.bt-sub');
    E.pips = box.querySelector('.bt-pips');
    E.board = box.querySelector('.bt-board');
    E.round = box.querySelector('.bt-round');
    E.ptitle = box.querySelector('.bt-ptitle');
    E.src = box.querySelector('.bt-src');
    E.ask = box.querySelector('.bt-ask');
    E.msg = box.querySelector('.bt-msg');
    E.legend = box.querySelector('.bt-legend');
    E.btn = box.querySelector('.bt-btn');
    for (let i = 0; i < 64; i++) {
      const c = document.createElement('div');
      c.className = 'bt-sq';
      c.dataset.r = String(i >> 3);
      c.dataset.f = String(i & 7);
      c.addEventListener('click', onCellClick);
      E.board.appendChild(c);
    }
    E.btn.addEventListener('click', onBtn);
    mounted = true;
    return true;
  }

  function paintPips() {
    const n = cur.cfg.poses.length;
    let html = '';
    for (let i = 0; i < n; i++) {
      let cls = 'bt-pip';
      if (i < cur.results.length) cls += cur.results[i] ? ' hit' : ' miss';
      else if (i === cur.pidx && cur.phase !== 'done') cls += ' now';
      html += '<i class="' + cls + '"></i>';
    }
    E.pips.innerHTML = html;
  }

  function paintBoard() {
    const pos = cur.pos;
    const answer = cur.phase === 'reveal' && cur.answer ? cur.answer : null;
    const tried = cur.phase === 'reveal' ? cur.tried : null;
    const cells = E.board.children;
    for (let i = 0; i < 64; i++) {
      const r = i >> 3, f = i & 7;
      const c = cells[i];
      const p = pos.b[r][f];
      let cls = 'bt-sq ' + ((r + f) % 2 ? 'dk' : 'lt');
      const isSel = cur.sel && cur.sel[0] === r && cur.sel[1] === f;
      if (isSel) cls += ' sel';
      if (cur.hints.some(m => m[2] === r && m[3] === f)) cls += p === '.' ? ' hint' : ' tgt';
      const onAnswer = answer && ((answer[0] === r && answer[1] === f) || (answer[2] === r && answer[3] === f));
      const onTried = tried && ((tried[0] === r && tried[1] === f) || (tried[2] === r && tried[3] === f));
      if (onTried && !(answer && tried && tried[0] === answer[0] && tried[1] === answer[1] && tried[2] === answer[2] && tried[3] === answer[3])) cls += ' bad';
      if (onAnswer) cls += ' good';
      c.className = cls;
      if (p === '.') { c.textContent = ''; }
      else {
        c.innerHTML = '<span class="bt-pc ' + (isWhite(p) ? 'w' : 'b') + '">' + GLYPH[p.toLowerCase()] + '</span>';
      }
    }
  }
  function paint() {
    if (!cur) return;
    E.kicker.textContent = L('［Combat］ Les échecs', '［战斗］ 棋');
    E.title.textContent = L(cur.cfg.title, cur.cfg.titleZh);
    E.sub.textContent = L(cur.cfg.sub, cur.cfg.subZh);
    paintPips();
    paintBoard();

    if (cur.phase === 'done') {
      E.round.textContent = L('Résultat', '结算');
      E.ptitle.textContent = cur.score + ' / ' + cur.cfg.poses.length;
      E.src.textContent = L('Le reste appartient au récit.', '余下的归故事。');
      E.ask.textContent = '';
      const v = VERDICTS[cur.score] || VERDICTS[0];
      E.msg.textContent = L(v.fr, v.zh);
      E.msg.className = 'bt-msg';
      E.legend.textContent = '';
      E.btn.textContent = L('Terminer', '结束');
      E.btn.classList.remove('hidden');
      return;
    }

    const p = cur.p;
    E.round.textContent = L(ROUNDS[cur.pidx].fr, ROUNDS[cur.pidx].zh) +
      ' · ' + (cur.pidx + 1) + ' / ' + cur.cfg.poses.length;
    E.ptitle.textContent = L(p.t, p.tz);
    E.src.textContent = L(p.src, p.srcz);
    E.ask.textContent = L(p.ask, p.askz);

    if (cur.phase === 'play') {
      E.msg.textContent = cur.msg || L('À vous. Une seule réponse : le mat en un coup.',
        '请您走棋。只有一个答案：一步将杀。');
      E.msg.className = 'bt-msg';
      E.legend.textContent = L('Trait aux blancs.', '轮到白方。');
      E.btn.classList.add('hidden');
    } else {
      const head = cur.msgOk
        ? L('Juste : ' + cur.playerSan + '.', '对了：' + cur.playerSan + '。')
        : L('Raté. La réponse était ' + cur.mates[0].san + '.', '错了。正解是 ' + cur.mates[0].san + '。');
      E.msg.textContent = head + ' ' + L(p.tell, p.tellz);
      E.msg.className = 'bt-msg ' + (cur.msgOk ? 'ok' : 'no');
      E.legend.textContent = '';
      E.btn.textContent = cur.pidx + 1 < cur.cfg.poses.length
        ? L('Question suivante', '下一题') : L('Voir le résultat', '看结算');
      E.btn.classList.remove('hidden');
    }
  }

  function loadRound(i) {
    const p = PUZZLES[cur.cfg.poses[i]];
    cur.pidx = i;
    cur.p = p;
    cur.pos = parseFen(p.fen);
    cur.sel = null;
    cur.hints = [];
    cur.tried = null;
    cur.playerSan = '';
    cur.phase = 'play';
    cur.msg = '';
    cur.msgOk = null;
    cur.mates = matingMoves(cur.pos);
    cur.answer = cur.mates.length ? cur.mates[0].mv : null;
  }

  function onCellClick(e) {
    if (!cur || cur.phase !== 'play') return;
    const r = +e.currentTarget.dataset.r;
    const f = +e.currentTarget.dataset.f;
    if (cur.sel) {
      if (r === cur.sel[0] && f === cur.sel[1]) {
        cur.sel = null; cur.hints = []; cur.msg = '';
        paint(); return;
      }
      const hit = cur.hints.filter(m => m[2] === r && m[3] === f);
      if (hit.length) { playMove(hit); return; }
      if (mine(cur.pos.b[r][f], cur.pos.turn)) {
        cur.sel = [r, f];
        cur.hints = legal(cur.pos).filter(m => m[0] === r && m[1] === f);
        cur.msg = '';
        paint(); return;
      }
      cur.sel = null;
      cur.hints = [];
      if (cur.pos.b[r][f] !== '.') {
        cur.msg = L('Ce coup n’est pas dans les règles.', '这一步不合规则。');
      }
      paint();
      return;
    }
    if (mine(cur.pos.b[r][f], cur.pos.turn)) {
      cur.sel = [r, f];
      cur.hints = legal(cur.pos).filter(m => m[0] === r && m[1] === f);
      cur.msg = '';
    }
    paint();
  }

  function playMove(hit) {
    const isAns = m => cur.mates.some(a => a.mv[0] === m[0] && a.mv[1] === m[1] &&
      a.mv[2] === m[2] && a.mv[3] === m[3]);
    /* 同一格有时不止一个子能过去：先取能一步将杀的，免得把对的走法判成错 */
    const mv = hit.find(isAns) || hit.find(m => m[4] === 'q') || hit[0];
    const ok = isAns(mv);
    cur.playerSan = san(cur.pos, mv);
    cur.tried = mv;
    cur.sel = null;
    cur.hints = [];
    cur.phase = 'reveal';
    cur.msgOk = ok;
    cur.results.push(ok);
    if (ok) cur.score++;
    paint();
  }

  function onBtn() {
    if (!cur) return;
    if (cur.phase === 'done') { finish(); return; }
    if (cur.phase !== 'reveal') return;
    if (cur.pidx + 1 < cur.cfg.poses.length) { loadRound(cur.pidx + 1); paint(); }
    else { cur.phase = 'done'; paint(); }
  }

  function finish() {
    const out = cb;
    const score = cur ? cur.score : 0;
    cb = null;
    if (E.root) E.root.classList.remove('show');
    cur = null;
    if (out) out({ score: score });
  }

  function close() {
    cb = null;
    cur = null;
    if (mounted) E.root.classList.remove('show');
    const d = document.getElementById('dialogue');
    if (d) d.classList.remove('hidden');
  }

  function redraw() {
    if (mounted && cur) paint();
  }

  /* ---------- 题库：九个局面，全部来自可考棋谱，正解为唯一的「一步杀」 ---------- */
  const PUZZLES = {

    polerio_1590: {
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w - - 0 1',
      mate: 'Qxf7#',
      t: 'Le mat de l’écolier', tz: '学堂里的杀',
      src: 'Polerio, manuscrits, vers 1590', srcz: '波莱里奥手稿，约一五九〇年',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Qxf7 : la dame prend le pion du roi, et le fou de c4 la couvre. Le tort est à ...Nf6 — ce qu’on apprend aux enfants au troisième coup, on l’oublie encore à quarante ans.',
      tellz: '后吃 f7 兵，c4 的象替它撑腰。错在……马 f6——第三堂课教给孩子的东西，四十岁的人还在忘。'
    },

    damiano_1512: {
      fen: 'r6k/pp1Q4/6P1/8/8/8/5P1P/5RK1 w - - 0 1',
      mate: 'Qh7#',
      t: 'Le mat du coin', tz: '角落里的杀',
      src: 'Damiano, « Questo libro e da imparare », 1512', srcz: '达米亚诺《这本是给人学的书》，一五一二',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Qh7 : la dame se colle au roi, et le pion de g6 la couvre. Ce mat est si vieux qu’on l’a oublié deux fois.',
      tellz: '后贴到王身边，g6 的兵护着它。这个杀法老到被人忘过两遍。'
    },

    legal_1750: {
      fen: 'rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w - - 0 1',
      mate: 'Nd5#',
      t: 'Le mat de Légal', tz: '莱加尔的杀',
      src: 'Légal – Saint Brie, café de la Régence, Paris, 1750',
      srcz: '莱加尔对圣布里，摄政咖啡馆，巴黎，一七五〇',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Nd5 : la dame, les deux tours et les deux fous sont pendus ; le roi meurt au milieu de son propre camp. On appelle cela le mat de Légal depuis deux cent soixante-quinze ans.',
      tellz: '马到 d5：后、双车、双象全都吊着；王死在自己的营盘当中。这个杀法叫「莱加尔的杀」，已经叫了二百七十五年。'
    },

    philidor_1749: {
      fen: '6rk/6pp/3N4/8/8/8/5PPP/5RK1 w - - 0 1',
      mate: 'Nf7#',
      t: 'Le mat étouffé', tz: '闷杀',
      src: 'Philidor, « L’analyze des échecs », 1749', srcz: '菲利多尔《棋艺分析》，一七四九',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Nf7 : le roi n’a pas une seule case, parce que ses propres pièces lui bouchent la figure. Étouffer, au jeu, veut dire exactement cela.',
      tellz: '马到 f7：王一格也没有，因为它自己的子堵住了它的脸。棋里说「闷」，就是这个意思。'
    },

    arabian: {
      fen: 'r6k/pR6/5Np1/8/8/8/5PPP/6K1 w - - 0 1',
      mate: 'Rh7#',
      t: 'Le mat arabe', tz: '阿拉伯杀',
      src: 'traités arabes, avant l’an mil', srcz: '阿拉伯棋书，公元一千年前',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Rh7 : la tour se colle au roi, le cavalier la couvre. Quand l’Europe apprit les échecs, ce coup avait déjà quatre siècles.',
      tellz: '车贴到王身边，马护住车。欧洲学会下棋的时候，这一步已经有四百年了。'
    },

    morphy_1858: {
      fen: '1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w - - 0 1',
      mate: 'Rd8#',
      t: 'La partie de l’Opéra', tz: '歌剧院那一局',
      src: 'Morphy – duc de Brunswick et comte Isouard, Paris, 1858',
      srcz: '莫菲对布伦斯维克公爵与伊苏阿尔伯爵，巴黎，一八五八',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Rd8 : la seule pièce blanche restée sur l’échiquier donne mat. Morphy avait donné tout le reste ; il avait gardé cette tour-là.',
      tellz: '车到 d8：白方留在棋盘上的最后一颗子，将了杀。莫菲把别的都送掉了；他留着这一台车。'
    },

    reti_1910: {
      fen: 'rnb2b1r/ppk2ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR w - - 0 1',
      mate: 'Bd8#',
      t: 'Le mat de Réti', tz: '雷蒂的杀',
      src: 'Réti – Tartakower, Vienne, 1910', srcz: '雷蒂对塔塔科维，维也纳，一九一〇',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Bd8 : la dame donnée, les tours données, et c’est un fou de case noire qui reste pour finir. Douze coups en tout.',
      tellz: '象到 d8：后送掉了，车送掉了，收尾的是一只在黑格上的象。全局十二步。'
    },

    anderssen_1851: {
      fen: 'r1bk3r/p2p1pNp/n2B1n2/1p1NP2P/6P1/3P4/P1P1K3/q5b1 w - - 0 1',
      mate: 'Be7#',
      t: 'L’Immortelle', tz: '不朽之局',
      src: 'Anderssen – Kieseritzky, Londres, 1851', srcz: '安德森对基泽里茨基，伦敦，一八五一',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Be7 : dame, deux tours et un fou offerts en chemin, et le roi mat par un fou que personne ne peut prendre. On l’appelle l’Immortelle.',
      tellz: '象到 e7：路上送掉一个后、两台车、一只象，最后将死王的象谁也吃不到。这局棋叫「不朽」。'
    },

    anderssen_1852: {
      fen: '1r3kr1/pbpBnp1p/1b3P2/8/8/B1P2q2/P4PPP/3R2K1 w - - 0 1',
      mate: 'Bxe7#',
      t: 'L’Éternelle', tz: '常青之局',
      src: 'Anderssen – Dufresne, Berlin, 1852', srcz: '安德森对杜弗雷斯纳，柏林，一八五二',
      ask: 'Les blancs jouent. Un coup, et c’est mat.', askz: '白方走。一步，即将杀。',
      tell: 'Bxe7 : la même main, un an plus tard, et la combinaison va deux coups plus loin. On l’appelle l’Éternelle parce qu’on ne s’en lasse pas.',
      tellz: '象吃 e7：同一只手，一年之后，算得比上一局还深两步。它叫「常青」，因为人看不厌。'
    }
  };

  /* ---------- 自检：题面必须存在唯一的「一步杀」，且与标注的答案一致 ---------- */
  function selfCheck(id) {
    const cfg = BATTLES[id];
    const bad = [];
    if (!cfg) return ['battle inconnue : ' + id];
    cfg.poses.forEach(function (key) {
      const p = PUZZLES[key];
      if (!p) { bad.push(key + ' : 题面缺失'); return; }
      const mates = matingMoves(parseFen(p.fen));
      if (!mates.length) { bad.push(key + ' : 没有一步杀'); return; }
      if (!mates.some(m => m.san === p.mate)) {
        bad.push(key + ' : 标注 ' + p.mate + ' 不在 ' + mates.map(m => m.san).join('/'));
      }
    });
    return bad;
  }

  function start(id, done) {
    const cfg = BATTLES[id];
    if (!cfg) { if (done) done({ score: 0 }); return; }

    /* 自动模式（自测用）：不画界面，直接按策略给分，同时校验题面 */
    if (window.__BATTLE_AUTO) {
      const problems = selfCheck(id);
      if (problems.length) console.error('battle/' + id + ' : ' + problems.join(' ; '));
      const score = window.__BATTLE_AUTO === 'worst' ? 0 : cfg.poses.length;
      window.__BATTLE_LOG = (window.__BATTLE_LOG || []).concat(id + '=' + score);
      if (done) setTimeout(function () { done({ score: score, auto: true }); }, 0);
      return;
    }

    if (!mount()) { if (done) done({ score: 0 }); return; }
    cb = done || null;
    cur = {
      id: id, cfg: cfg, pidx: 0, score: 0, results: [], phase: 'play',
      pos: null, p: null, sel: null, hints: [], tried: null, answer: null,
      mates: [], playerSan: '', msg: '', msgOk: null
    };
    loadRound(0);
    E.root.classList.add('show');
    paint();
  }

  return {
    start: start,
    close: close,
    redraw: redraw,
    selfCheck: selfCheck,
    isOpen: function () { return !!(mounted && cur && E.root.classList.contains('show')); },
    nameOf: function (id) {
      const cfg = BATTLES[id];
      return cfg ? L(cfg.title, cfg.titleZh) : id;
    },
    list: function () { return Object.keys(BATTLES); }
  };
})();

/* 与其他模块一致：classic script 里的顶层 const 不会挂到 window 上，
   engine.js 查的是 window.BATTLE，所以这里显式导出一次。 */
window.BATTLE = BATTLE;

