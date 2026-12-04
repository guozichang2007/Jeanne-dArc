/* 自动通关自测：用真实 DOM 驱动引擎，检查两条线是否可达、是否报错。
   用法：通过 URL hash 选择策略 #first / #last / #light / #dark
   结果写入 #result（JSON）与 document.title。 */
(function () {
  const errors = [];
  const err = m => { errors.push(String(m).slice(0, 300)); };
  window.onerror = function (msg, src, line, col) { err('window.onerror: ' + msg + ' @' + src + ':' + line); };
  const ce = console.error;
  console.error = function () { err('console.error: ' + Array.prototype.join.call(arguments, ' ')); ce.apply(console, arguments); };

  const policy = (location.hash || '#first').slice(1);
  /* 棋局战斗：除 battle 策略外一律走自动模式（直接给满分），
     这样其余策略不依赖界面，也能覆盖三场战斗的结算与分支。 */
  window.__BATTLE_AUTO = policy === 'battle' ? null : 'best';
  const visited = [];
  const choicesMade = [];
  const notes = [];
  let ticks = 0;

  function finish(status, extra) {
    if (window.__done) return;
    window.__done = true;
    const out = {
      status: status,
      policy: policy,
      ending: (window.VN && VN.state && VN.state.ended) || null,
      score: window.VN ? VN.score() : null,
      light: window.VN ? VN.state.light : null,
      dark: window.VN ? VN.state.dark : null,
      route: window.VN ? VN.state.route : null,
      scenesVisited: visited,
      choices: choicesMade,
      notes: notes,
      errors: errors
    };
    const box = document.getElementById('result');
    box.textContent = 'RESULT ' + JSON.stringify(out);
    document.title = 'DONE ' + status + ' ' + (out.ending || '');
  }

  function pick(choices) {
    const btns = Array.prototype.slice.call(choices.querySelectorAll('button'));
    if (!btns.length) return;
    let idx = 0;
    if (policy === 'last' || policy === 'dark') idx = btns.length - 1;
    if (policy === 'confession') {
      const hit = btns.findIndex(b => b.textContent.indexOf('Tout est de moi') >= 0);
      idx = hit >= 0 ? hit : 0;
    }
    const b = btns[idx];
    choicesMade.push(b.textContent.trim().slice(0, 40));
    b.click();
  }

  function tick() {
    if (window.__done) return;
    if (++ticks > 40000) { finish('TIMEOUT'); return; }
    try {
      const VN = window.VN;
      if (!VN || !window.SCENES) { err('VN/SCENES 未就绪'); finish('BOOT_FAIL'); return; }
      if (VN.state.scene && visited.indexOf(VN.state.scene) < 0) visited.push(VN.state.scene);

      const ending = document.getElementById('ending-screen');
      if (ending.classList.contains('show')) { finish('OK'); return; }

      const choices = document.getElementById('choices');
      if (choices.classList.contains('show')) { pick(choices); }
      else {
        const card = document.getElementById('chapter-card');
        if (card.classList.contains('show')) card.click();
        else document.getElementById('stage').click();
      }
    } catch (e) {
      err('driver: ' + (e && e.message));
      finish('DRIVER_THROW');
      return;
    }
    setTimeout(tick, 1);
  }

  /* UI / 存档 / 回溯 / 注记 探针 */
  function uiProbe() {
    const stage = document.getElementById('stage');
    const check = (name, cond) => notes.push((cond ? 'PASS ' : 'FAIL ') + name);
    let n = 0;
    (function adv() {
      const txt = document.getElementById('text').textContent;
      const card = document.getElementById('chapter-card');
      const blocked = card && card.classList.contains('show');
      if (n++ < 300 && (txt.length < 4 || blocked)) { stage.click(); setTimeout(adv, 12); return; }
      if (n++ > 400) { finish('UI_STUCK'); return; }
      try {
        const sceneA = VN.state.scene;
        const textA = document.getElementById('text').textContent;
        check('推进到有台词的场景 ' + sceneA, !!sceneA && textA.length > 0);

        VN.saveGame();
        check('写档 localStorage', !!localStorage.getItem('grey_and_banner_save_v1'));
        VN.state.light = 99; VN.state.dark = 99; VN.state.scene = 'bogus';
        VN.continueGame();
        check('读档恢复场景 ' + VN.state.scene, VN.state.scene === sceneA);
        check('读档恢复数值 light<99', VN.state.light < 99);

        document.getElementById('quickbar').querySelector('[data-act="log"]').click();
        check('回溯面板', document.getElementById('log-panel').classList.contains('show'));
        check('回溯有内容', document.getElementById('log-list').children.length > 0);
        document.getElementById('btn-log-close').click();

        document.getElementById('quickbar').querySelector('[data-act="menu"]').click();
        check('菜单面板', document.getElementById('menu-panel').classList.contains('show'));
        document.getElementById('btn-menu-close').click();

        document.getElementById('btn-note').click();
        const noteText = document.getElementById('note-body').textContent;
        check('注记有正文', noteText.length > 100);
        document.getElementById('btn-note-close').click();

        document.getElementById('btn-start').click();
        check('重开回到 prologue', VN.state.scene === 'prologue');

        finish(notes.some(x => x.indexOf('FAIL') === 0) ? 'UI_FAIL' : 'UI_OK');
      } catch (e) { err('ui: ' + e.message); finish('UI_THROW'); }
    })();
  }

  /* 战斗界面探针：跳进第一场战斗所在的场景，点着走到棋盘出现，
     检查盘面、棋子、题面与「对话框让位」这些只有真界面才看得见的东西。 */
  function battleProbe() {
    const stage = document.getElementById('stage');
    const check = (name, cond) => notes.push((cond ? 'PASS ' : 'FAIL ') + name);
    let n = 0;

    function inspect() {
      const scr = document.getElementById('battle-screen');
      const sqs = scr ? scr.querySelectorAll('.bt-sq') : [];
      const pcs = scr ? scr.querySelectorAll('.bt-pc') : [];
      check('战斗层出现', !!scr && scr.classList.contains('show'));
      check('棋盘 64 格', sqs.length === 64);
      check('棋子已渲染 ' + pcs.length, pcs.length > 10);
      const pt = scr && scr.querySelector('.bt-ptitle');
      check('题面有标题', !!pt && pt.textContent.length > 3);
      check('对话框已让位', document.getElementById('dialogue').classList.contains('hidden'));
      check('战斗名可用', !!(window.BATTLE && BATTLE.nameOf('blois')));
      check('三场战斗已注册', !!(window.BATTLE && BATTLE.list().length === 3));
      const bad = window.BATTLE ? BATTLE.selfCheck('blois').concat(BATTLE.selfCheck('compiegne'), BATTLE.selfCheck('rouen')) : ['BATTLE 缺失'];
      check('题面自检 ' + bad.join(' ; '), bad.length === 0);
      finish(notes.some(x => x.indexOf('FAIL') === 0) ? 'BATTLE_FAIL' : 'BATTLE_UI_OK');
    }

    function adv() {
      if (window.BATTLE && BATTLE.isOpen()) { inspect(); return; }
      if (n++ > 600) { finish('BATTLE_STUCK'); return; }
      const choices = document.getElementById('choices');
      const card = document.getElementById('chapter-card');
      try {
        if (choices.classList.contains('show')) pick(choices);
        else if (card.classList.contains('show')) card.click();
        else stage.click();
      } catch (e) { err('battle: ' + e.message); finish('BATTLE_THROW'); return; }
      setTimeout(adv, 8);
    }
    adv();
  }

  window.addEventListener('load', function () {
    setTimeout(function () {
      try {
        const VN = window.VN;
        if (!VN) { finish('BOOT_FAIL'); return; }
        VN.newGame();
        if (policy === 'battle') { VN.jump('orleans_1'); battleProbe(); return; }
        if (policy === 'ui') { uiProbe(); return; }
        // 探针模式：直接跳到指定场景，验证单条收尾线
        if (policy === 'confession') VN.jump('route_damned_pre');
        if (policy === 'ash') VN.jump('route_clear_coda');
        if (policy === 'clear_pre') { VN.jump('route_clear_pre'); }
        setTimeout(tick, 30);
      } catch (e) { err('start: ' + e.message); finish('START_THROW'); }
    }, 300);
  });
})();
