/* ==========================================================
   engine.js — 视觉小说执行器
   ========================================================== */
const VN = (function () {

  const $ = id => document.getElementById(id);
  const el = {
    stage: $('stage'), bg: $('bg'), slots: document.querySelectorAll('.slot'),
    dialogue: $('dialogue'), nametag: $('nametag'), text: $('text'),
    next: $('next-indicator'), choices: $('choices'), tag: $('tag'),
    card: $('chapter-card'), flash: $('flash'), title: $('title-screen'),
    ending: $('ending-screen'), endTitle: $('end-title'), endText: $('end-text'),
    log: $('log-panel'), logList: $('log-list'), menu: $('menu-panel'),
    note: $('note-panel'), noteBody: $('note-body'), toast: $('toast')
  };

  const SAVE_KEY = 'grey_and_banner_save_v1';
  const UNLOCK_KEY = 'grey_and_banner_unlocked_v1';
  const OPT_KEY = 'grey_and_banner_opts_v1';

  const st = {
    scene: null, light: 0, dark: 0, flags: {}, route: null,
    history: [], ended: null
  };
  let frames = [];
  let typing = null, typingDone = false, autoTimer = null;
  let autoOn = false, waitingChoice = false, inGame = false;
  let opts = { speed: 42, autoDelay: 1500, vol: 55, bgm: true };
  /* 双语：记住「此刻屏幕上是什么」，切换语言时据此重绘 */
  let lastSay = null, lastTag = null, lastChapter = null, currentChoice = null, currentChoiceFrame = null;

  /* ---------------- 选项 / 存档 ---------------- */
  function loadOpts() {
    try {
      const raw = localStorage.getItem(OPT_KEY);
      if (raw) Object.assign(opts, JSON.parse(raw));
    } catch (e) { }
    const set = (id, v) => { const n = $(id); if (n) { n.value = v; const t = $(id + '-val'); if (t) t.textContent = v; } };
    set('opt-speed', opts.speed);
    set('opt-auto', opts.autoDelay);
    set('opt-vol', opts.vol);
  }
  function saveOpts() {
    try { localStorage.setItem(OPT_KEY, JSON.stringify(opts)); } catch (e) { }
  }
  function unlocked() {
    try { return JSON.parse(localStorage.getItem(UNLOCK_KEY) || '[]'); } catch (e) { return []; }
  }
  function unlock(id) {
    const u = unlocked(); if (u.indexOf(id) < 0) { u.push(id); }
    try { localStorage.setItem(UNLOCK_KEY, JSON.stringify(u)); } catch (e) { }
  }

  function serialize() {
    return {
      st: { scene: st.scene, light: st.light, dark: st.dark, flags: st.flags, route: st.route },
      frames: frames.map(f => ({ path: f.path, ip: f.ip }))
    };
  }

  function saveGame() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(serialize()));
      toast(I18N.ui('toast.saved'));
    } catch (e) { toast(I18N.ui('toast.save_fail')); }
  }

  function loadGameData(data) {
    Object.assign(st, { scene: data.st.scene, light: data.st.light, dark: data.st.dark, route: data.st.route });
    st.flags = data.st.flags || {};
    st.history = [];
    const scene = SCENES[st.scene];
    if (!scene) return false;
    frames = [];
    data.frames.forEach((rec, i) => {
      let ops = (i === 0) ? scene.ops : null;
      if (i > 0) {
        const parent = frames[i - 1];
        const p = rec.path[rec.path.length - 1];
        const op = parent.ops[p.k];
        if (op.op === 'if') ops = (p.br === 'then' ? op.then : op.else) || [];
        else if (op.op === 'choice') ops = (op.options[p.oi].reply) || [];
      }
      frames.push({ ops: ops || [], ip: rec.ip, path: rec.path });
    });
    if (scene.bg) Art.setScene(scene.bg);
    applyCharsForScene(scene);
    return true;
  }

  function continueGame() {
    let raw = null;
    try { raw = localStorage.getItem(SAVE_KEY); } catch (e) { }
    if (!raw) { toast(I18N.ui('toast.no_save')); return; }
    let data = null;
    try { data = JSON.parse(raw); } catch (e) { toast(I18N.ui('toast.bad_save')); return; }
    if (!loadGameData(data)) { toast(I18N.ui('toast.invalid_save')); return; }
    enterGame();
    step();
  }

  /* ---------------- 立绘 ---------------- */
  function slotOf(pos) {
    return el.stage.querySelector('.slot[data-slot="' + pos + '"]');
  }
  function showChar(id, pos) {
    const meta = (window.CHARS && CHARS[id]) || {};
    pos = pos || meta.pos || 'right';
    const s = slotOf(pos);
    if (!s) return;
    // 同一角色不重复出现在两个槽位
    el.slots.forEach(o => {
      if (o !== s && o.dataset.char === id) {
        o.classList.remove('visible', 'speaking', 'breathe', 'dim');
        o.dataset.char = '';
      }
    });
    if (s.dataset.char === id && s.classList.contains('visible')) return;
    s.dataset.char = id;
    const cv = s.querySelector('canvas'), im = s.querySelector('img');
    // 外部立绘优先，但默认关闭（见 window.ART_SPRITES）：仓库里没有 assets/chars/，
    // 不加开关就会为每个出场角色发一次 404 探测请求。开关关着时只用 Canvas 剪影。
    s.classList.remove('has-img');
    if (window.ART_SPRITES === true && im.dataset.tried !== id) {
      im.dataset.tried = id;
      im.onload = function () { s.classList.add('has-img'); };
      im.onerror = function () { s.classList.remove('has-img'); };
      im.src = 'assets/chars/' + id + '.png';
    }
    Art.drawSprite(cv, meta.sprite || id);
    s.classList.add('visible', 'breathe');
    s.classList.remove('dim');
  }
  function clearChars() {
    el.slots.forEach(s => {
      s.classList.remove('visible', 'speaking', 'breathe');
      s.dataset.char = '';
    });
  }
  function applyCharsForScene(scene) {
    if (scene.chars) {
      clearChars();
      scene.chars.forEach(c => showChar(c.id, c.pos));
    }
  }
  function highlight(id) {
    el.slots.forEach(s => {
      if (!s.classList.contains('visible')) { s.classList.remove('dim', 'speaking'); return; }
      if (id && s.dataset.char === id) { s.classList.remove('dim'); s.classList.add('speaking'); }
      else { s.classList.add('dim'); s.classList.remove('speaking'); }
    });
  }

  /* ---------------- 文字 ---------------- */
  /* 打字机：法文/中文标点处的停顿 */
  const PAUSE_CH = ',;:—，、；：';
  const STOP_CH = '.!?…。！？';

  function renderSay(who, text, zh, instant) {
    const meta = (window.CHARS && CHARS[who]) || null;
    const shown = (window.I18N ? I18N.t(text, zh) : text);
    if (!instant) lastSay = { who: who, text: text, zh: zh };
    if (meta) {
      el.nametag.classList.add('show');
      el.nametag.querySelector('span').textContent = window.I18N ? I18N.charName(who) : meta.name;
      el.nametag.style.color = meta.color || '#c8a24a';
    } else {
      el.nametag.classList.remove('show');
    }
    el.text.className = meta ? '' : 'narr';
    el.next.classList.remove('show');
    if (instant) {
      if (typing) { cancelAnimationFrame(typing.raf); typing = null; }
      el.text.textContent = shown || '';
      typingDone = true;
      el.next.classList.add('show');
    } else {
      typeOut(shown || '');
      st.history.push({ who: who || null, text: text || '', zh: zh || '' });
      if (st.history.length > 400) st.history.shift();
    }
    highlight(who);
  }

  function typeOut(text) {
    if (typing) { cancelAnimationFrame(typing.raf); typing = null; }
    el.text.textContent = '';
    if (!text) { typingDone = true; el.next.classList.add('show'); return; }
    const chars = Array.from(text);
    let shown = 0, acc = 0, last = performance.now();
    typingDone = false;
    const cps = Math.max(4, opts.speed);
    const tick = function (now) {
      const dt = Math.min(80, now - last); last = now;
      acc += dt / 1000 * cps;
      while (acc >= 1 && shown < chars.length) {
        const c = chars[shown];
        shown++; acc -= 1;
        if (PAUSE_CH.indexOf(c) >= 0) acc -= 2.2;
        else if (STOP_CH.indexOf(c) >= 0) acc -= 4.2;
      }
      el.text.textContent = chars.slice(0, shown).join('');
      if (shown < chars.length) typing.raf = requestAnimationFrame(tick);
      else finishTyping();
    };
    typing = { raf: 0, skip: finishTyping };
    typing.raf = requestAnimationFrame(tick);

    function finishTyping() {
      if (typing) cancelAnimationFrame(typing.raf);
      typing = null; typingDone = true;
      el.text.textContent = text;
      el.next.classList.add('show');
      scheduleAuto();
    }
  }

  function scheduleAuto() {
    clearTimeout(autoTimer);
    if (autoOn && !waitingChoice) {
      autoTimer = setTimeout(() => { if (autoOn && inGame && !waitingChoice) advance(); }, opts.autoDelay);
    }
  }

  /* ---------------- 控制流 ---------------- */
  function top() { return frames[frames.length - 1]; }

  function startScene(id) {
    const scene = SCENES[id];
    if (!scene) { console.error('Scène introuvable : ' + id); return; }
    st.scene = id;
    if (id.indexOf('route_damned') === 0) st.route = 'damned';
    else if (id.indexOf('route_clear') === 0) st.route = 'clear';
    frames = [{ ops: scene.ops || [], ip: 0, path: [] }];
    if (scene.bg) Art.setScene(scene.bg);
    if (scene.chars) applyCharsForScene(scene);
    el.tag.classList.remove('show');
  }

  function jump(id) { startScene(id); step(); }

  function step() {
    if (!inGame) return;
    clearTimeout(autoTimer);
    let guard = 0;
    while (guard++ < 4000) {
      const f = top();
      if (!f) return;
      if (f.ip >= f.ops.length) {
        if (frames.length === 1) { console.warn('Scène terminée sans transition : ' + st.scene); return; }
        frames.pop(); continue;
      }
      const op = f.ops[f.ip];
      switch (op.op) {

        case 'say':
          f.ip++;
          renderSay(op.who, op.text, op.zh);
          return;

        case 'bg':
          f.ip++;
          Art.setScene(op.id);
          break;

        case 'chars':
          f.ip++;
          if (op.clear) clearChars();
          (op.list || []).forEach(c => showChar(c.id, c.pos));
          break;

        case 'fx':
          f.ip++;
          doFx(op.name);
          break;

        case 'tag':
          f.ip++;
          lastTag = op.text ? op : null;
          if (op.text) { el.tag.textContent = I18N.t(op.text, op.zh); el.tag.classList.add('show'); }
          else el.tag.classList.remove('show');
          break;

        case 'chapter':
          f.ip++;
          showChapter(op);
          return;

        case 'set':
          f.ip++;
          if (typeof op.fn === 'function') op.fn(st);
          break;

        case 'battle':
          f.ip++;
          showBattle(op);
          return;

        case 'if': {
          const k = f.ip;
          f.ip++;
          const br = op.test(st) ? 'then' : 'else';
          frames.push({ ops: (br === 'then' ? op.then : op.else) || [], ip: 0, path: f.path.concat([{ k: k, br: br }]) });
          break;
        }

        case 'branch':
          f.ip++;
          if (op.test) {
            const target = op.test(st) ? op.a : op.b;
            if (target) startScene(target);
          }
          break;

        case 'goto':
          f.ip++;
          startScene(op.scene);
          break;

        case 'choice':
          showChoices(op, f);
          return;

        case 'end':
          f.ip++;
          showEnding(op.id);
          return;

        default:
          f.ip++;
      }
    }
    console.error('Nombre d’étapes dépassé : boucle probable');
  }

  function advance() {
    if (waitingChoice || !inGame) return;
    if (typing) { typing.skip(); return; }
    if (!typingDone) return;
    el.next.classList.remove('show');
    step();
  }

  /* ---------------- 选项 ---------------- */
  function showChoices(op, f) {
    waitingChoice = true;
    currentChoice = op;
    currentChoiceFrame = f || currentChoiceFrame;
    clearTimeout(autoTimer);
    el.choices.innerHTML = '';
    if (op.prompt) {
      const p = document.createElement('div');
      p.className = 'prompt'; p.textContent = I18N.t(op.prompt, op.promptZh);
      el.choices.appendChild(p);
    }
    op.options.filter(o => !o.show || o.show(st)).forEach((o, i) => {
      const b = document.createElement('button');
      b.style.animationDelay = (i * 70) + 'ms';
      b.textContent = I18N.t(o.t, o.z);
      if (o.hint) {
        const h = document.createElement('span');
        h.className = 'hint'; h.textContent = I18N.t(o.hint, o.hintZ);
        b.appendChild(h);
      }
      b.onclick = () => pickOption(op, f, o);
      el.choices.appendChild(b);
    });
    el.choices.classList.add('show');
    el.dialogue.classList.add('hidden');
  }

  function pickOption(op, f, o) {
    waitingChoice = false;
    currentChoice = null;
    el.choices.classList.remove('show');
    el.dialogue.classList.remove('hidden');
    if (o.light) st.light += o.light;
    if (o.dark) st.dark += o.dark;
    if (o.flag) st.flags[o.flag] = true;
    if (o.unflag) delete st.flags[o.unflag];
    if (o.route) st.route = o.route;
    if (typeof o.set === 'function') o.set(st);
    st.history.push({ who: '—', text: '▸ ' + o.t, zh: o.z ? '▸ ' + o.z : '' });
    const k = f.ip;
    f.ip++;
    if (o.reply && o.reply.length) {
      frames.push({ ops: o.reply, ip: 0, path: f.path.concat([{ k: k, oi: op.options.indexOf(o) }]) });
    }
    step();
  }

  function score() { return st.light - st.dark; }

  /* ---------------- 战斗：一局棋 ---------------- */
  /* 结束后把分数写进 flags.chess_<id>（0–3），并累加到 flags.chess_total；
     剧本用 IF 读这两个数决定后文，用 LET 做别的记账。 */
  function showBattle(op) {
    const settle = function (res) {
      const sc = (res && typeof res.score === 'number') ? res.score : 0;
      waitingChoice = false;
      el.dialogue.classList.remove('hidden');
      st.flags['chess_' + op.id] = sc;
      st.flags.chess_total = (st.flags.chess_total || 0) + sc;
      const name = (window.BATTLE && BATTLE.nameOf) ? BATTLE.nameOf(op.id) : op.id;
      st.history.push({ who: '—', text: '▸ ' + name + ' · ' + sc + '/3', zh: '▸ ' + name + ' · ' + sc + '/3' });
      toast(name + ' · ' + sc + '/3');
      step();
    };
    if (!window.BATTLE) { settle({ score: 0 }); return; }
    waitingChoice = true;
    clearTimeout(autoTimer);
    if (typing) { typing.skip(); }
    el.next.classList.remove('show');
    el.dialogue.classList.add('hidden');
    BATTLE.start(op.id, settle);
  }

  /* ---------------- 演出 ---------------- */
  function doFx(name) {
    if (!name) return;
    if (name === 'shake') {
      el.stage.classList.remove('shake');
      void el.stage.offsetWidth;
      el.stage.classList.add('shake');
      setTimeout(() => el.stage.classList.remove('shake'), 500);
      return;
    }
    const cls = (name === 'fire' || name === 'blood' || name === 'ash') ? name : '';
    el.flash.className = cls;
    void el.flash.offsetWidth;
    el.flash.classList.add('on');
    setTimeout(() => { el.flash.className = cls; }, 600);
  }

  function showChapter(op) {
    lastChapter = op;
    el.card.querySelector('.cc-title').textContent = I18N.t(op.title, op.titleZh) || '';
    el.card.querySelector('.cc-sub').textContent = I18N.t(op.sub, op.subZh) || '';
    el.card.classList.add('show');
    el.dialogue.classList.add('hidden');
    const done = function () {
      el.card.classList.remove('show');
      el.card.removeEventListener('click', done);
      el.dialogue.classList.remove('hidden');
      if (op.goto) jump(op.goto); else step();
    };
    setTimeout(() => el.card.addEventListener('click', done), 700);
  }

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.toast.classList.remove('show'), 1600);
  }

  /* ---------------- 结局 ---------------- */
  function showEnding(id) {
    const e = (window.ENDINGS && ENDINGS[id]) || { title: I18N.ui('ending.fallback'), text: '' };
    unlock(id);
    st.ended = id;
    inGame = false;
    waitingChoice = false;
    clearTimeout(autoTimer);
    el.choices.classList.remove('show');
    el.endTitle.textContent = I18N.t(e.title, e.titleZh);
    el.endText.textContent = I18N.t(e.text, e.textZh);
    el.ending.classList.add('show');
    el.dialogue.classList.add('hidden');
    el.tag.classList.remove('show');
  }

  function openNotes() {
    const n = window.HISTORICAL_NOTES;
    const txt = (n && typeof n === 'object')
      ? I18N.t(n.fr, n.zh)
      : (n || I18N.ui('note.missing'));
    el.noteBody.textContent = txt;
    el.note.classList.add('show');
  }

  /* ---------------- 回溯 ---------------- */
  function openLog() {
    el.logList.innerHTML = '';
    st.history.slice(-160).forEach(h => {
      const d = document.createElement('div');
      d.className = 'entry' + (h.who ? '' : ' narr');
      if (h.who && window.CHARS && CHARS[h.who]) {
        const b = document.createElement('b');
        b.textContent = I18N.charName(h.who);
        d.appendChild(b);
      }
      d.appendChild(document.createTextNode(I18N.t(h.text, h.zh)));
      el.logList.appendChild(d);
    });
    el.log.classList.add('show');
    el.logList.scrollTop = el.logList.scrollHeight;
  }

  /* ---------------- 双语切换 ---------------- */
  function switchLang() {
    I18N.toggle();          /* 触发 onChange → refreshLang() */
    toast(I18N.ui(I18N.lang === 'zh' ? 'toast.lang_zh' : 'toast.lang_fr'));
  }

  /* 把「此刻屏幕上的东西」按新语言重绘一遍 */
  function refreshLang() {
    I18N.applyStatic();
    const qb = el.dialogue.querySelector('[data-act="lang"]');
    if (qb) qb.textContent = I18N.ui('quick.lang');
    if (window.BATTLE && BATTLE.isOpen()) { BATTLE.redraw(); return; }

    if (el.ending.classList.contains('show') && st.ended) { showEnding(st.ended); return; }
    if (lastTag && el.tag.classList.contains('show')) el.tag.textContent = I18N.t(lastTag.text, lastTag.zh);
    if (lastChapter && el.card.classList.contains('show')) {
      el.card.querySelector('.cc-title').textContent = I18N.t(lastChapter.title, lastChapter.titleZh) || '';
      el.card.querySelector('.cc-sub').textContent = I18N.t(lastChapter.sub, lastChapter.subZh) || '';
    }
    if (currentChoice && el.choices.classList.contains('show')) {
      showChoices(currentChoice, currentChoiceFrame);
    } else if (lastSay && inGame) {
      renderSay(lastSay.who, lastSay.text, lastSay.zh, true);
    }
    if (el.log.classList.contains('show')) openLog();
    if (el.note.classList.contains('show')) openNotes();
  }

  /* ---------------- 进入游戏 ---------------- */
  function enterGame() {
    inGame = true;
    el.title.classList.add('hide');
    el.ending.classList.remove('show');
    el.dialogue.classList.remove('hidden');
  }

  function newGame() {
    if (window.BATTLE) BATTLE.close();
    st.light = 0; st.dark = 0; st.flags = {}; st.route = null; st.history = []; st.ended = null;
    waitingChoice = false; typingDone = false;
    el.choices.classList.remove('show');
    el.log.classList.remove('show');
    el.menu.classList.remove('show');
    el.note.classList.remove('show');
    clearChars();
    enterGame();
    jump('prologue');
  }

  /* ---------------- 键盘 / 点击 ---------------- */
  function bindInput() {
    el.stage.addEventListener('click', e => {
      if (e.target.closest('#battle-screen')) return;
      if (e.target.closest('#choices') || e.target.closest('#quickbar') ||
        e.target.closest('#log-panel') || e.target.closest('#menu-panel') ||
        e.target.closest('#note-panel') || e.target.closest('#title-screen') ||
        e.target.closest('#ending-screen') || e.target.closest('#chapter-card')) return;
      if (!inGame) return;
      advance();
    });

    document.addEventListener('keydown', e => {
      if (window.BATTLE && BATTLE.isOpen()) {
        if (e.key === 'l' || e.key === 'L') switchLang();
        return;
      }
      const overlays = [el.log, el.menu, el.note];
      const openOverlay = overlays.filter(o => o.classList.contains('show'));
      if (e.key === 'Escape') {
        if (openOverlay.length) { openOverlay.forEach(o => o.classList.remove('show')); return; }
        el.menu.classList.add('show');
        return;
      }
      if (openOverlay.length) return;
      if (e.key === 'h' || e.key === 'H') { openLog(); return; }
      if (e.key === 'l' || e.key === 'L') { switchLang(); return; }
      if (e.key === ' ' || e.key === 'Enter') {
        if (el.choices.classList.contains('show')) return;
        if (el.ending.classList.contains('show')) return;
        e.preventDefault();
        if (!inGame) return;
        advance();
      }
    });
  }

  /* ---------------- 自适应缩放 ---------------- */
  function fit() {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    el.stage.style.transform = 'scale(' + s + ')';
  }

  /* ---------------- UI 事件 ---------------- */
  function on(id, fn) { const n = $(id); if (n) n.onclick = fn; }
  function bindUI() {
    on('btn-start', () => newGame());
    on('btn-continue', () => continueGame());
    on('btn-gallery', () => {
      const u = unlocked();
      const lines = Object.keys(window.ENDINGS || {}).map(k => {
        const got = u.indexOf(k) >= 0;
        const e = (window.ENDINGS && ENDINGS[k]) || {};
        return got ? I18N.ui('gallery.got') + I18N.t(e.title, e.titleZh) : I18N.ui('gallery.locked');
      });
      alert(I18N.ui('gallery.head') + '\n\n' + lines.join('\n'));
    });
    on('btn-note', () => openNotes());
    on('btn-end-note', () => openNotes());
    on('btn-end-title', () => {
      el.ending.classList.remove('show');
      el.title.classList.remove('hide');
      inGame = false;
    });
    on('btn-log-close', () => el.log.classList.remove('show'));
    on('btn-menu-close', () => el.menu.classList.remove('show'));
    on('btn-note-close', () => el.note.classList.remove('show'));
    on('btn-save-slot', () => { saveGame(); el.menu.classList.remove('show'); });
    on('btn-load-slot', () => { el.menu.classList.remove('show'); continueGame(); });
    on('btn-lang', () => switchLang());
    on('btn-lang-menu', () => switchLang());
    on('btn-toggle-bgm', () => {
      opts.bgm = !opts.bgm; saveOpts();
      toast(I18N.ui(opts.bgm ? 'toast.bgm_on' : 'toast.bgm_off'));
    });
    on('btn-to-title', () => {
      if (window.BATTLE) BATTLE.close();
      el.menu.classList.remove('show');
      el.log.classList.remove('show');
      el.note.classList.remove('show');
      el.choices.classList.remove('show');
      el.ending.classList.remove('show');
      el.dialogue.classList.add('hidden');
      el.tag.classList.remove('show');
      clearChars();
      waitingChoice = false;
      inGame = false;
      el.title.classList.remove('hide');
    });

    document.querySelectorAll('#quickbar button').forEach(b => {
      b.onclick = e => {
        e.stopPropagation();
        const a = b.dataset.act;
        if (a === 'auto') {
          autoOn = !autoOn;
          b.classList.toggle('active', autoOn);
          if (autoOn) { if (typingDone && !waitingChoice) advance(); } else clearTimeout(autoTimer);
          toast(I18N.ui(autoOn ? 'toast.auto_on' : 'toast.auto_off'));
        }
        if (a === 'log') openLog();
        if (a === 'save') saveGame();
        if (a === 'menu') el.menu.classList.add('show');
        if (a === 'lang') switchLang();
      };
    });

    const range = (id, apply) => {
      const n = $(id);
      if (!n) return;
      n.oninput = function () { apply(+this.value); const t = $(id + '-val'); if (t) t.textContent = this.value; saveOpts(); };
    };
    range('opt-speed', v => { opts.speed = v; });
    range('opt-auto', v => { opts.autoDelay = v; });
    range('opt-vol', v => { opts.vol = v; });

    window.addEventListener('resize', fit);
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    loadOpts();
    if (window.I18N) {
      I18N.applyStatic();
      I18N.onChange(refreshLang);
      const qb = el.dialogue.querySelector('[data-act="lang"]');
      if (qb) qb.textContent = I18N.ui('quick.lang');
    }
    bindUI();
    bindInput();
    fit();
    Art.bind(el.bg);
    Art.setScene('scaffold_morning');
    const hasSave = (() => { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } })();
    if (!hasSave) $('btn-continue').disabled = true;
  }

  return {
    boot, jump, newGame, saveGame, continueGame, score, state: st, toast,
    lang: () => (window.I18N ? I18N.lang : 'fr'),
    setLang: l => { if (window.I18N) I18N.setLang(l); },
    switchLang
  };
})();

window.VN = VN;
window.addEventListener('load', function () { VN.boot(); });
