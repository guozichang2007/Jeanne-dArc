/* ==========================================================
   common.js — 角色表与剧本写法
   ----------------------------------------------------------
   每一条文字都写两份：先法语，再中文。
     N('法语','中文')           旁白
     P('who','法语','中文')     对白
     G / J 是 P('gilles')/P('jeanne') 的简写
     TAG('法语','中文')         史实条
     CHAP('法语标题','中文标题','法语副题','中文副题','下一幕')
     CH('法语提问','中文提问', [ { t:'法语选项', z:'中文选项', … } ])
     BAT('战名')                 棋局战斗：三道一步杀，按对题数记 0–3 分
   引擎按当前语言取用其中一份；缺中文时自动回落到法语。
   ========================================================== */
const SCENES = {};

const CHARS = {
  gilles:    { name: 'Gilles',           zh: '吉尔',         color: '#c9a24a', pos: 'right',  sprite: 'gilles' },
  jeanne:    { name: 'Jeanne',           zh: '贞德',         color: '#cfd8d4', pos: 'left',   sprite: 'jeanne' },
  lahire:    { name: 'La Hire',           zh: '拉伊尔',       color: '#c08a48', pos: 'right',  sprite: 'lahire' },
  dunois:    { name: 'Dunois',            zh: '迪努瓦',       color: '#9fb4c4', pos: 'center', sprite: 'dunois' },
  alencon:   { name: 'Duc d’Alençon',     zh: '阿朗松公爵',   color: '#b8becd', pos: 'center', sprite: 'alencon' },
  charles:   { name: 'Charles',           zh: '王太子',       color: '#a8946a', pos: 'center', sprite: 'charles' },
  gelu:      { name: 'Père Gellu',        zh: '热吕神父',     color: '#8e8258', pos: 'right',  sprite: 'gelu' },
  prelati:   { name: 'Prélati',           zh: '普雷拉蒂',     color: '#b06070', pos: 'right',  sprite: 'prelati' },
  blanchet:  { name: 'Père Blanchet',     zh: '布朗谢神父',   color: '#8a8068', pos: 'right',  sprite: 'blanchet' },
  bishop:    { name: 'L’évêque de Nantes', zh: '南特主教',    color: '#8a8ab4', pos: 'right',  sprite: 'bishop' },
  duke:      { name: 'Duc de Bretagne',   zh: '布列塔尼公爵', color: '#c8cdb8', pos: 'center', sprite: 'duke' },
  ferron:    { name: 'Le Ferron',         zh: '勒费龙',       color: '#9a8c66', pos: 'right',  sprite: 'ferron' },
  inquisitor:{ name: 'L’inquisiteur',     zh: '宗教裁判官',   color: '#7a7a92', pos: 'right',  sprite: 'inquisitor' },
  promoter:  { name: 'Le promoteur',      zh: '检察官',       color: '#8b86a4', pos: 'right',  sprite: 'promoter' },
  catherine: { name: 'Catherine',         zh: '卡特琳',       color: '#b09aa4', pos: 'center', sprite: 'catherine' },
  marie:     { name: 'Marie',             zh: '玛丽',         color: '#c4b2ba', pos: 'center', sprite: 'marie' },
  child:     { name: 'Le garçon',         zh: '男孩',         color: '#9aa8a8', pos: 'center', sprite: 'child' },
  guard:     { name: 'Le garde',          zh: '卫兵',         color: '#8a8a70', pos: 'right',  sprite: 'guard' },
  crowd:     { name: 'La foule',          zh: '人群',         color: '#6e685c', pos: 'center', sprite: 'crowd' }
};

/* ---- 剧本指令（文字一律双参数：法语在前，中文在后） ---- */
const N   = (fr, zh) => ({ op: 'say', who: null, text: fr, zh: zh });
const P   = (who, fr, zh) => ({ op: 'say', who: who, text: fr, zh: zh });
const G   = (fr, zh) => P('gilles', fr, zh);
const J   = (fr, zh) => P('jeanne', fr, zh);
const BG  = id => ({ op: 'bg', id });
const CHARS_IN  = (list, clear) => ({ op: 'chars', list: list.map(c => typeof c === 'string' ? { id: c } : c), clear: !!clear });
const CHARS_OUT = () => ({ op: 'chars', clear: true, list: [] });
const FX  = name => ({ op: 'fx', name });
const TAG = (fr, zh) => ({ op: 'tag', text: fr, zh: zh });
const CHAP = (title, titleZh, sub, subZh, go) =>
  ({ op: 'chapter', title: title, titleZh: titleZh, sub: sub, subZh: subZh, goto: go });
const CH  = (prompt, promptZh, options) => ({ op: 'choice', prompt: prompt, promptZh: promptZh, options: options });
const IF  = (test, then, els) => ({ op: 'if', test, then: then || [], else: els || [] });
const SET = fn => ({ op: 'set', fn });
const GO  = scene => ({ op: 'goto', scene });
const BRANCH = (test, a, b) => ({ op: 'branch', test, a, b });
const END = id => ({ op: 'end', id });
/* 棋局战斗：id 见 js/battle.js；结束后分数写入 flags.chess_<id> 与 flags.chess_total */
const BAT = id => ({ op: 'battle', id });

const S = (id, data) => { SCENES[id] = { bg: data.bg, chars: data.chars, ops: data.ops }; return SCENES[id]; };

/* 顶层 const 不挂在 window 上，这里显式暴露给引擎与其他脚本 */
window.SCENES = SCENES;
window.CHARS = CHARS;
