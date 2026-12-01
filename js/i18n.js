/* ==========================================================
   i18n.js — 双语运行层（français / 中文）
   ----------------------------------------------------------
   1) 界面文字集中在下面的 UI 表里，index.html 用 data-i18n 标注；
   2) 剧本里每一句台词都同时带法语与中文两份文本
      （N('fr','zh') / P('who','fr','zh') …），由这里决定此刻显示哪一份；
   3) 切换语言不重新加载页面：setLang() 只改状态，引擎随即重绘当前台词、
      选项、章卡、注记与面板。
   ========================================================== */
const I18N = (function () {

  const KEY = 'grey_and_banner_lang_v1';
  const DEFAULT = 'fr';

  /* ---------------- 界面文字 ---------------- */
  const UI = {
    'doc.title':        { fr: 'Cendre et étendard — Gilles de Rais', zh: '灰与旗 —— 吉尔·德·雷' },
    'title.main':       { fr: 'Cendre et étendard', zh: '灰 与 旗' },
    'title.sub':        { fr: 'Gilles de Rais — onze années d’un homme', zh: '吉尔·德·雷 —— 一个人的十一年' },
    'title.warn': {
      fr: 'Cette œuvre évoque la guerre, les exécutions et l’enlèvement d’enfants. Tout ce qui touche aux mineurs est traité en récit indirect et en blanc.',
      zh: '本作涉及战争、处刑与掳掠儿童。凡涉及未成年人的部分，皆以间接叙述与留白处理。'
    },

    'menu.start':       { fr: 'Commencer', zh: '开 始' },
    'menu.continue':    { fr: 'Reprendre', zh: '继 续' },
    'menu.endings':     { fr: 'Les fins', zh: '结 局' },
    'menu.notes':       { fr: 'Notes historiques', zh: '史实注记' },

    'quick.auto':       { fr: 'Auto', zh: '自动' },
    'quick.auto.title': { fr: 'Lecture automatique', zh: '自动播放' },
    'quick.log':        { fr: 'Journal', zh: '回溯' },
    'quick.log.title':  { fr: 'Historique (H)', zh: '对话回溯（H）' },
    'quick.save':       { fr: 'Sauver', zh: '存档' },
    'quick.save.title': { fr: 'Enregistrer', zh: '保存进度' },
    'quick.menu':       { fr: 'Menu', zh: '菜单' },
    'quick.menu.title': { fr: 'Menu (Esc)', zh: '菜单（Esc）' },
    'quick.lang':       { fr: '中文', zh: 'Français' },
    'quick.lang.title': { fr: 'Passer en chinois', zh: '切换为法语' },

    'end.kicker':       { fr: 'ENDING', zh: '结 局' },
    'end.notes':        { fr: 'Notes historiques', zh: '史实注记' },
    'end.title':        { fr: 'Retour au titre', zh: '返回标题' },

    'log.head':         { fr: 'Journal', zh: '回 溯' },
    'log.close':        { fr: 'Fermer', zh: '关闭' },

    'menu.head':        { fr: 'Menu', zh: '菜 单' },
    'opt.speed':        { fr: 'Vitesse du texte', zh: '文字速度' },
    'opt.auto':         { fr: 'Intervalle auto', zh: '自动间隔' },
    'opt.vol':          { fr: 'Volume', zh: '音量' },
    'menu.save':        { fr: 'Sauvegarder', zh: '保存进度' },
    'menu.load':        { fr: 'Charger', zh: '读取进度' },
    'menu.bgm':         { fr: 'Musique on/off', zh: '音乐 开/关' },
    'menu.lang':        { fr: 'Langue : français', zh: '语言：中文' },
    'menu.title':       { fr: 'Retour au titre', zh: '返回标题' },
    'menu.back':        { fr: 'Retour', zh: '返回' },

    'note.head':        { fr: 'Notes historiques', zh: '史实注记' },
    'note.close':       { fr: 'Fermer', zh: '关闭' },
    'note.missing':     { fr: 'Indisponible', zh: '（暂缺）' },

    'toast.saved':      { fr: 'Progression enregistrée', zh: '进度已保存' },
    'toast.save_fail':  { fr: 'Échec de l’enregistrement', zh: '保存失败' },
    'toast.no_save':    { fr: 'Aucune partie à reprendre', zh: '没有可继续的存档' },
    'toast.bad_save':   { fr: 'Sauvegarde corrompue', zh: '存档已损坏' },
    'toast.invalid_save': { fr: 'Sauvegarde invalide', zh: '存档无效' },
    'toast.auto_on':    { fr: 'Lecture auto : oui', zh: '自动播放：开' },
    'toast.auto_off':   { fr: 'Lecture auto : non', zh: '自动播放：关' },
    'toast.bgm_on':     { fr: 'Musique : oui', zh: '音乐：开' },
    'toast.bgm_off':    { fr: 'Musique : non', zh: '音乐：关' },
    'toast.lang_fr':    { fr: 'Langue : français', zh: '语言：法语' },
    'toast.lang_zh':    { fr: 'Langue : chinois', zh: '语言：中文' },

    'gallery.head':     { fr: 'Fins débloquées', zh: '已解锁的结局' },
    'gallery.got':      { fr: '［Débloqué］ ', zh: '［已解锁］ ' },
    'gallery.locked':   { fr: '［Verrouillé］ ???', zh: '［未解锁］ ???' },
    'ending.fallback':  { fr: 'Fin', zh: '结 局' },
    'rotate.hint':      { fr: 'Passez l’appareil en paysage : la scène est plus lisible', zh: '建议把手机横过来看，画面会更清楚' }
  };

  /* ---------------- 状态 ---------------- */
  let lang = DEFAULT;
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'fr' || v === 'zh') lang = v;
  } catch (e) { }
  const listeners = [];

  /* ---------------- 取词 ---------------- */
  function t(fr, zh) {
    if (lang === 'zh') return (zh === undefined || zh === null || zh === '') ? fr : zh;
    return fr;
  }
  function ui(key) {
    const e = UI[key];
    if (!e) return key;
    return lang === 'zh' ? (e.zh || e.fr) : e.fr;
  }
  function charName(id) {
    const c = (window.CHARS && window.CHARS[id]) || null;
    if (!c) return null;
    return lang === 'zh' ? (c.zh || c.name) : c.name;
  }

  /* ---------------- 静态标记 ---------------- */
  function applyStatic(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach(n => {
      const s = ui(n.getAttribute('data-i18n'));
      if (s) n.textContent = s;
    });
    scope.querySelectorAll('[data-i18n-title]').forEach(n => {
      const s = ui(n.getAttribute('data-i18n-title'));
      if (s) n.setAttribute('title', s);
    });
    const html = document.documentElement;
    html.lang = (lang === 'zh') ? 'zh-CN' : 'fr';
    html.setAttribute('data-lang', lang);
    document.title = ui('doc.title');
  }

  /* ---------------- 切换 ---------------- */
  function setLang(next) {
    lang = (next === 'zh') ? 'zh' : 'fr';
    try { localStorage.setItem(KEY, lang); } catch (e) { }
    applyStatic();
    listeners.forEach(fn => { try { fn(lang); } catch (e) { } });
    return lang;
  }
  function toggle() { return setLang(lang === 'fr' ? 'zh' : 'fr'); }
  function onChange(fn) { if (typeof fn === 'function') listeners.push(fn); }

  return {
    get lang() { return lang; },
    langs: ['fr', 'zh'],
    t: t,
    ui: ui,
    charName: charName,
    applyStatic: applyStatic,
    setLang: setLang,
    toggle: toggle,
    onChange: onChange
  };
})();

window.I18N = I18N;
