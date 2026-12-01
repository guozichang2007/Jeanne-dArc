/* ==========================================================
   art.js — 程序化场景绘制 / 立绘剪影
   外部图片优先：assets/bg/<sceneId>.jpg|png、assets/chars/<charId>.png
   两者都默认关闭，需要显式打开 window.ART_BITMAPS / window.ART_SPRITES === true；
   不开就不会去探测，也就不会为不存在的图片发 404 请求。
   找不到图片就用这里的 Canvas 绘制层，所以屏幕永远不会空着。
   ========================================================== */
const Art = (function () {

  const W = 1280, H = 720;

  /* ---------- 工具 ---------- */
  function rng(seed) {
    let a = seed >>> 0 || 1;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function lg(g, x0, y0, x1, y1, stops) {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => gr.addColorStop(s[0], s[1]));
    return gr;
  }
  function rg(g, x, y, r0, r1, stops) {
    const gr = g.createRadialGradient(x, y, r0, x, y, r1);
    stops.forEach(s => gr.addColorStop(s[0], s[1]));
    return gr;
  }
  function fill(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }

  function sky(g, stops) {
    g.fillStyle = lg(g, 0, 0, 0, H * 0.8, stops);
    g.fillRect(0, 0, W, H);
  }
  function stars(g, n, seed, yMax) {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = r() * (yMax || 330), s = r() * 1.5 + .3;
      g.globalAlpha = .18 + r() * .62;
      g.fillStyle = '#f2ead6';
      g.fillRect(x, y, s, s);
    }
    g.globalAlpha = 1;
  }
  function moon(g, x, y, r, a) {
    g.save();
    g.globalAlpha = a === undefined ? .9 : a;
    g.fillStyle = rg(g, x, y, 0, r * 6, [[0, 'rgba(226,220,196,.5)'], [.16, 'rgba(226,220,196,.14)'], [1, 'rgba(226,220,196,0)']]);
    g.beginPath(); g.arc(x, y, r * 6, 0, 7); g.fill();
    g.fillStyle = '#e9e2c9';
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.restore();
  }
  function hills(g, baseY, amp, color, seed, step) {
    const r = rng(seed);
    g.beginPath(); g.moveTo(0, H);
    let y = baseY;
    for (let x = 0; x <= W + 40; x += (step || 90)) {
      y = baseY - r() * amp;
      g.lineTo(x, y);
    }
    g.lineTo(W, H); g.closePath();
    g.fillStyle = color; g.fill();
  }
  function tower(g, x, baseY, w, h, color, opt) {
    opt = opt || {};
    fill(g, color, x, baseY - h, w, h);
    const n = Math.max(2, Math.round(w / 14));
    const bw = w / n;
    for (let i = 0; i < n; i += 2) fill(g, color, x + i * bw, baseY - h - 12, bw, 14);
    if (opt.windows !== false) {
      g.fillStyle = opt.winColor || 'rgba(255,190,96,.42)';
      for (let i = 0; i < 2; i++) {
        g.fillRect(x + w * .3, baseY - h * .7 + i * 36, 7, 15);
        g.fillRect(x + w * .58, baseY - h * .7 + i * 36, 7, 15);
      }
    }
    if (opt.roof) {
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(x - 8, baseY - h - 12);
      g.lineTo(x + w / 2, baseY - h - 12 - Math.max(34, w * .9));
      g.lineTo(x + w + 8, baseY - h - 12);
      g.closePath(); g.fill();
    }
  }
  function wallRun(g, x0, x1, baseY, h, color) {
    fill(g, color, x0, baseY - h, x1 - x0, h);
    const bw = 20;
    for (let x = x0; x < x1; x += bw * 2) fill(g, color, x, baseY - h - 10, bw, 12);
    g.fillStyle = 'rgba(0,0,0,.32)';
    for (let x = x0 + 60; x < x1 - 40; x += 150) {
      g.beginPath();
      g.moveTo(x, baseY); g.lineTo(x, baseY - 44);
      g.quadraticCurveTo(x + 16, baseY - 64, x + 32, baseY - 44);
      g.lineTo(x + 32, baseY); g.closePath(); g.fill();
    }
  }
  function roofs(g, baseY, color, seed, count, scale) {
    const r = rng(seed); scale = scale || 1;
    for (let i = 0; i < (count || 22); i++) {
      const w = (34 + r() * 62) * scale, h = (26 + r() * 48) * scale;
      const x = r() * (W + 60) - 30;
      fill(g, color, x, baseY - h, w, h);
      g.beginPath();
      g.moveTo(x - 6, baseY - h);
      g.lineTo(x + w / 2, baseY - h - (18 + r() * 26) * scale);
      g.lineTo(x + w + 6, baseY - h);
      g.closePath(); g.fill();
    }
  }
  function crowd(g, baseY, color, seed, n, opt) {
    const r = rng(seed); opt = opt || {};
    for (let i = 0; i < n; i++) {
      const x = r() * W;
      const s = (opt.scale || 1) * (0.7 + r() * 0.5);
      const hh = 26 * s + r() * 10 * s;
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(x - 7 * s, baseY);
      g.quadraticCurveTo(x - 8 * s, baseY - hh * .62, x, baseY - hh * .62);
      g.quadraticCurveTo(x + 8 * s, baseY - hh * .62, x + 7 * s, baseY);
      g.closePath(); g.fill();
      g.beginPath(); g.arc(x, baseY - hh * .74, 5.2 * s, 0, 7); g.fill();
      if (opt.decor) {
        g.strokeStyle = opt.decor; g.lineWidth = 1.1; g.globalAlpha = .45;
        g.beginPath(); g.moveTo(x + 5 * s, baseY - hh * .5); g.lineTo(x + 5 * s, baseY - hh * 1.2); g.stroke();
        g.globalAlpha = 1;
      }
    }
  }
  function gallows(g, x, baseY, s, color) {
    g.fillStyle = color;
    g.fillRect(x - 74 * s, baseY - 168 * s, 9 * s, 168 * s);
    g.fillRect(x - 74 * s, baseY - 168 * s, 96 * s, 8 * s);
    g.strokeStyle = 'rgba(0,0,0,.72)'; g.lineWidth = 2.4 * s;
    g.beginPath(); g.moveTo(x + 18 * s, baseY - 160 * s);
    g.lineTo(x + 18 * s, baseY - 118 * s); g.stroke();
    g.beginPath(); g.ellipse(x + 18 * s, baseY - 106 * s, 9 * s, 12 * s, 0, 0, 7); g.stroke();
    g.fillStyle = color;
    g.fillRect(x - 100 * s, baseY - 22 * s, 150 * s, 22 * s);
  }
  function fireGlow(g, x, y, w, h, t, alpha) {
    const fl = 1 + Math.sin(t * 5.2) * .09 + Math.sin(t * 11.7) * .05;
    const a0 = alpha === undefined ? .9 : alpha;
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = a0;
    g.fillStyle = rg(g, x, y, 0, w * .8 * fl, [
      [0, 'rgba(255,226,150,.85)'], [.18, 'rgba(255,150,50,.55)'],
      [.5, 'rgba(180,62,12,.26)'], [1, 'rgba(120,30,6,0)']
    ]);
    g.beginPath(); g.ellipse(x, y, w * .8 * fl, h * .55 * fl, 0, 0, 7); g.fill();
    for (let i = 0; i < 7; i++) {
      const px = x + (i - 3) * w * .16;
      const ph = h * (0.32 + 0.16 * Math.sin(t * 6 + i * 1.7));
      g.globalAlpha = .5 * a0;
      g.fillStyle = rg(g, px, y - ph * .2, 0, ph * .8, [
        [0, 'rgba(255,236,182,.9)'], [.4, 'rgba(255,140,40,.4)'], [1, 'rgba(200,60,10,0)']
      ]);
      g.beginPath();
      g.moveTo(px - w * .07, y);
      g.quadraticCurveTo(px - w * .02, y - ph * .6, px, y - ph);
      g.quadraticCurveTo(px + w * .03, y - ph * .6, px + w * .07, y);
      g.closePath(); g.fill();
    }
    g.restore();
  }
  function pyre(g, x, baseY, s, color, t) {
    g.fillStyle = color;
    for (let i = 0; i < 7; i++) {
      const w = (64 + i * 4) * s;
      g.fillRect(x - w / 2, baseY - i * 11 * s, w, 11 * s);
    }
    g.fillStyle = 'rgba(0,0,0,.55)';
    g.fillRect(x - 6 * s, baseY - 150 * s, 12 * s, 120 * s);
    if (t !== undefined) fireGlow(g, x, baseY - 18 * s, 220 * s, 330 * s, t, .95);
  }
  function embers(g, t, n, seed, yBase) {
    const r = rng(seed || 3);
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const bx = r() * W, sp = .25 + r() * .7, off = r() * 1000;
      const y = ((yBase || 640) - ((t * 42 * sp + off) % 700));
      const x = bx + Math.sin(t * .8 + off) * 22;
      g.globalAlpha = .14 + .46 * Math.abs(Math.sin(t * 2 + off));
      g.fillStyle = '#ffb066';
      g.fillRect(x, y, 1.8, 1.8);
    }
    g.restore();
  }
  function smokePlumes(g, t, seed, yBase, n) {
    const r = rng(seed);
    g.save();
    for (let i = 0; i < (n || 5); i++) {
      const x = r() * W, ph = r() * 10, w = 150 + r() * 210;
      const rise = ((t * 12 + ph * 40) % 300);
      g.globalAlpha = .05 + .05 * Math.sin(t * .6 + ph);
      g.fillStyle = '#2a2621';
      g.beginPath();
      g.ellipse(x + Math.sin(t * .4 + ph) * 30, (yBase || 470) - rise, w * .5, 70, 0, 0, 7);
      g.fill();
    }
    g.restore();
  }
  function rain(g, t, n, seed) {
    const r = rng(seed);
    g.save(); g.strokeStyle = 'rgba(180,196,206,.26)'; g.lineWidth = 1;
    for (let i = 0; i < n; i++) {
      const bx = r() * W, sp = 620 + r() * 520, off = r() * 2000;
      const y = ((t * sp + off) % (H + 120)) - 60;
      const x = bx - y * .16;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5, y + 30); g.stroke();
    }
    g.restore();
  }
  function fog(g, y, alpha, color) {
    g.save();
    g.globalAlpha = alpha === undefined ? .5 : alpha;
    g.fillStyle = lg(g, 0, y - 90, 0, y + 120, [[0, 'rgba(0,0,0,0)'], [.5, color || 'rgba(120,124,120,.5)'], [1, 'rgba(0,0,0,0)']]);
    g.fillRect(0, y - 90, W, 210);
    g.restore();
  }
  function arches(g, baseY, n, color, opt) {
    opt = opt || {};
    const w = W / n;
    for (let i = 0; i < n; i++) {
      const x = i * w + w * .12, aw = w * .76;
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(x, baseY);
      g.lineTo(x, baseY - 250);
      g.quadraticCurveTo(x + aw / 2, baseY - 400, x + aw, baseY - 250);
      g.lineTo(x + aw, baseY);
      g.closePath(); g.fill();
      g.fillStyle = opt.pillar || color;
      g.fillRect(x - 9, baseY - 300, 12, 300);
      g.fillRect(x + aw - 3, baseY - 300, 12, 300);
    }
  }
  function candles(g, t, list) {
    g.save(); g.globalCompositeOperation = 'lighter';
    list.forEach((c, i) => {
      const flick = .8 + .2 * Math.sin((t || 0) * 7 + i * 2.3);
      g.globalAlpha = .45 * flick;
      g.fillStyle = rg(g, c[0], c[1], 0, c[2] * 3.6, [[0, 'rgba(255,214,140,.7)'], [1, 'rgba(255,180,90,0)']]);
      g.beginPath(); g.arc(c[0], c[1], c[2] * 3.6, 0, 7); g.fill();
      g.globalAlpha = .9 * flick;
      g.fillStyle = '#ffe6ae';
      g.beginPath(); g.ellipse(c[0], c[1], 2.1, 4.4, 0, 0, 7); g.fill();
    });
    g.restore();
  }
  function beams(g, x, y, color, alpha) {
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = alpha || .14;
    g.fillStyle = color || '#ffe6b0';
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.moveTo(x + i * 120, y);
      g.lineTo(x + i * 120 + 60, y);
      g.lineTo(x + i * 120 + 320, H);
      g.lineTo(x + i * 120 + 120, H);
      g.closePath(); g.fill();
    }
    g.restore();
  }
  function banner(g, x, y, w, h, color, color2) {
    g.fillStyle = 'rgba(30,24,18,.9)';
    g.fillRect(x - 2, y - 44, 4, h + 64);
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(x + 2, y); g.lineTo(x + 2 + w, y);
    g.lineTo(x + 2 + w, y + h * .82);
    g.lineTo(x + 2 + w / 2, y + h);
    g.lineTo(x + 2, y + h * .82);
    g.closePath(); g.fill();
    if (color2) {
      g.save(); g.globalAlpha = .85; g.fillStyle = color2;
      g.fillRect(x + 8, y + h * .22, w - 12, 3);
      g.fillRect(x + w / 2 - 1, y + h * .12, 3, h * .5);
      g.restore();
    }
  }
  function vg(g) {
    g.save();
    g.fillStyle = rg(g, W / 2, H * .46, H * .28, H * .95, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.6)']]);
    g.fillRect(0, 0, W, H);
    g.restore();
  }
  function grain(g, seed) {
    const r = rng(seed || 9);
    g.save(); g.globalAlpha = .04;
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() > .5 ? '#fff' : '#000';
      g.fillRect(r() * W, r() * H, 1.4, 1.4);
    }
    g.restore();
  }

  /* ================= 立绘剪影 ================= */
  /* 七色一组：body 暗面 / robe 亮面 / hair 发须 / trim 金属与带饰 /
     rim 受光边 / skin 纸片肤色 / ink 墨线。
     画法与背景同源：整块剪影 + 手撕纸边 + 纸纤维 + 单侧反光。 */
  const PAL = {
    jeanne:     { body:'#1b232a', robe:'#2e3c45', hair:'#6a5c42', trim:'#b3c2c7', rim:'#e9f4f8', skin:'#d8cbb6', ink:'#1b1712' },
    gilles:     { body:'#131922', robe:'#222b37', hair:'#2a241e', trim:'#9c7b36', rim:'#d8b055', skin:'#c2b29a', ink:'#14100c' },
    lahire:     { body:'#241a13', robe:'#352619', hair:'#3a2c20', trim:'#8a7448', rim:'#cc9450', skin:'#bda68b', ink:'#160f0a' },
    dunois:     { body:'#1a1f27', robe:'#29323d', hair:'#3a332b', trim:'#6f7c8a', rim:'#aec2d1', skin:'#c6b9a4', ink:'#15120f' },
    alencon:    { body:'#20222c', robe:'#303442', hair:'#4a3b2c', trim:'#8d8fa0', rim:'#c8ceda', skin:'#c9bca7', ink:'#16131a' },
    charles:    { body:'#1d1a24', robe:'#2c2836', hair:'#332c26', trim:'#6a5a3a', rim:'#bfa877', skin:'#cbbca7', ink:'#151218' },
    gelu:       { body:'#191712', robe:'#27231a', hair:'#161310', trim:'#5a5038', rim:'#9a8d5f', skin:'#b9ad96', ink:'#14110c' },
    prelati:    { body:'#1b1418', robe:'#2a1d24', hair:'#151013', trim:'#7a4050', rim:'#c07080', skin:'#c0ad9c', ink:'#150e12' },
    blanchet:   { body:'#181714', robe:'#26231c', hair:'#201c16', trim:'#585040', rim:'#9a8f74', skin:'#b8ab92', ink:'#131109' },
    bishop:     { body:'#161420', robe:'#262338', hair:'#101018', trim:'#5a5a84', rim:'#9a9ac4', skin:'#c2b2a2', ink:'#0f0d16' },
    duke:       { body:'#141a1e', robe:'#222c31', hair:'#2a241c', trim:'#7a7f6a', rim:'#d3d8c3', skin:'#c8bda9', ink:'#11151a' },
    ferron:     { body:'#1a1812', robe:'#282419', hair:'#241f18', trim:'#5c5238', rim:'#a89a72', skin:'#bdae94', ink:'#131009' },
    inquisitor: { body:'#131318', robe:'#20202c', hair:'#0e0e12', trim:'#4a4a5c', rim:'#8a8aa4', skin:'#b3a898', ink:'#0b0b10' },
    promoter:   { body:'#17161c', robe:'#232130', hair:'#1c1a20', trim:'#54506a', rim:'#9b96b4', skin:'#bcb0a2', ink:'#111017' },
    catherine:  { body:'#1c1620', robe:'#2a2230', hair:'#3e3226', trim:'#6f5a62', rim:'#c0aab4', skin:'#cbbba9', ink:'#171015' },
    marie:      { body:'#1e1a20', robe:'#2c2732', hair:'#4a3a2a', trim:'#7a6a72', rim:'#d0bec6', skin:'#d2c4b2', ink:'#171219' },
    child:      { body:'#191c1c', robe:'#262c2c', hair:'#31281f', trim:'#5a6060', rim:'#a3b0b0', skin:'#cfc2ad', ink:'#141311' },
    guard:      { body:'#171a1a', robe:'#232828', hair:'#221c18', trim:'#5a5a48', rim:'#98987c', skin:'#b9ab96', ink:'#121211' },
    crowd:      { body:'#141212', robe:'#1e1b19', hair:'#1a1614', trim:'#403c34', rim:'#7a7466', skin:'#a89d8c', ink:'#0d0b09' }
  };
  const INK = '#16120e';

  /* 统一的纸色：把肤色整体压暗，免得在暗背景上像戴了张白面具 */
  (function darkenSkins() {
    const f = v => Math.round(parseInt(v, 16) * .66).toString(16).padStart(2, '0');
    const r2 = v => Math.min(255, Math.round(parseInt(v, 16) * .7)).toString(16).padStart(2, '0');
    Object.keys(PAL).forEach(function (k) {
      PAL[k].skin = PAL[k].skin.replace(/^#(..)(..)(..)$/,
        (_, r, gg, b) => '#' + r2(r) + f(gg) + f(b));
    });
  })();

  /* ---------- 纸片零件 ---------- */
  /* 手撕纸边多边形：pts 是轮廓点，amp 是毛边幅度 */
  function cut(g, pts, seed, amp, cont) {
    const r = rng(seed || 5);
    amp = amp === undefined ? 2 : amp;
    if (!cont) g.beginPath();
    let first = true;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 24));
      for (let k = 0; k < n; k++) {
        const t = k / n;
        const x = a[0] + (b[0] - a[0]) * t + (r() - .5) * amp;
        const y = a[1] + (b[1] - a[1]) * t + (r() - .5) * amp;
        if (first) { g.moveTo(x, y); first = false; } else g.lineTo(x, y);
      }
    }
    g.closePath();
  }
  /* 纸纤维：调用前需 clip */
  function fib(g, seed, a) {
    const r = rng(seed || 7);
    g.save();
    g.globalAlpha = a === undefined ? .05 : a;
    for (let i = 0; i < 240; i++) {
      g.fillStyle = r() > .5 ? '#fff' : '#000';
      g.fillRect(r() * 460, r() * 720, 1 + r() * 2, 1);
    }
    g.restore();
  }
  function rimLine(g, color, alpha, w, fn) {
    g.save();
    g.strokeStyle = color; g.globalAlpha = alpha; g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); fn(g); g.stroke();
    g.restore();
  }

  function torsoPath(g, cx, gownTop, shoulder, bot) {
    g.beginPath();
    g.moveTo(cx - bot, 730);
    // 先收到腰，再往下摆——别一泻到底变成帐篷
    g.bezierCurveTo(cx - bot + 2, 646, cx - shoulder - 3, 588, cx - shoulder, gownTop + 26);
    // 斜肩：从肩头一路收到领口，人就不会像只钟
    g.quadraticCurveTo(cx - shoulder + 10, gownTop - 8, cx - 26, gownTop - 18);
    g.lineTo(cx + 26, gownTop - 18);
    g.quadraticCurveTo(cx + shoulder - 10, gownTop - 8, cx + shoulder, gownTop + 26);
    g.bezierCurveTo(cx + shoulder + 3, 588, cx + bot - 2, 646, cx + bot, 730);
    g.closePath();
  }

  function torso(g, p, o) {
    const cx = 230, gownTop = o.gownTop, shoulder = o.shoulder, spread = o.spread;
    const bot = shoulder + (spread - shoulder) * .48;
    // 纸片之间的投影
    g.save();
    g.globalAlpha = .55; g.fillStyle = '#000'; g.translate(5, 7);
    torsoPath(g, cx, gownTop, shoulder, bot); g.fill();
    g.restore();

    torsoPath(g, cx, gownTop, shoulder, bot);
    g.fillStyle = lg(g, cx - bot, 0, cx + bot, 0, [[0, p.robe], [.42, p.body], [1, '#040506']]);
    g.fill();

    // 两条手臂：只做压暗的带子，别贴浅色方板，否则肩头会出现硬台阶
    g.save();
    g.fillStyle = '#000'; g.globalAlpha = .2;
    cut(g, [
      [cx - shoulder + 6, gownTop + 24], [cx - bot * .95, 520], [cx - bot * .9, 570],
      [cx - shoulder + 34, 566], [cx - shoulder + 16, gownTop + 30]
    ], 34, 2.4);
    g.fill();
    cut(g, [
      [cx + shoulder - 6, gownTop + 24], [cx + bot * .95, 520], [cx + bot * .9, 570],
      [cx + shoulder - 34, 566], [cx + shoulder - 16, gownTop + 30]
    ], 35, 2.4);
    g.fill();
    // 手臂与衣身之间的接缝
    g.globalAlpha = .14; g.strokeStyle = p.rim; g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(cx - shoulder + 22, gownTop + 42);
    g.quadraticCurveTo(cx - shoulder + 14, 470, cx - shoulder + 24, 562);
    g.stroke();
    g.beginPath();
    g.moveTo(cx + shoulder - 22, gownTop + 42);
    g.quadraticCurveTo(cx + shoulder - 14, 470, cx + shoulder - 24, 562);
    g.stroke();
    // 袖口的一道亮边
    g.globalAlpha = .16; g.strokeStyle = p.trim; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(cx - bot * .9 + 2, 570);
    g.quadraticCurveTo(cx - shoulder + 4, 578, cx - shoulder + 30, 564);
    g.moveTo(cx + bot * .9 - 2, 570);
    g.quadraticCurveTo(cx + shoulder - 4, 578, cx + shoulder - 30, 564);
    g.stroke();
    g.restore();

    g.save();
    torsoPath(g, cx, gownTop, shoulder, bot); g.clip();
    // 亮面纸块
    g.globalAlpha = .16; g.fillStyle = p.robe;
    g.beginPath();
    g.moveTo(cx - shoulder + 1, gownTop + 26);
    g.quadraticCurveTo(cx - shoulder + 10, gownTop - 6, cx - 26, gownTop - 16);
    g.lineTo(cx - 30, gownTop - 14); g.lineTo(cx - 30, gownTop + 4);
    g.bezierCurveTo(cx - shoulder - 8, 520, cx - bot * .8, 620, cx - bot * .86, 730);
    g.lineTo(cx - 26, 730); g.lineTo(cx - 30, gownTop);
    g.closePath(); g.fill();
    // 布料折痕
    g.strokeStyle = p.trim; g.lineWidth = 1.8; g.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      g.globalAlpha = .085;
      g.beginPath();
      g.moveTo(cx + i * 22, gownTop + 30);
      g.quadraticCurveTo(cx + i * 34, 580, cx + i * 46, 730);
      g.stroke();
    }
    g.globalAlpha = 1;
    fib(g, o.seed || 21, .05);
    g.restore();

    // 单侧受光边
    g.save();
    g.strokeStyle = p.rim; g.globalAlpha = .28; g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(cx - shoulder + 1, gownTop + 26);
    g.bezierCurveTo(cx - shoulder - 8, 512, cx - bot * .98, 620, cx - bot + 1, 728);
    g.stroke();
    g.restore();

    return { cx: cx, gownTop: gownTop, shoulder: shoulder, spread: spread, bot: bot };
  }

  /* 脸型：上圆下收，带一点下巴，不是一颗蛋 */
  function headPath(g, cx, y, rx, ry) {
    g.beginPath();
    g.moveTo(cx, y - ry);
    g.bezierCurveTo(cx + rx * .9, y - ry * .94, cx + rx, y - ry * .06, cx + rx * .74, y + ry * .44);
    g.bezierCurveTo(cx + rx * .56, y + ry * .84, cx + rx * .26, y + ry, cx, y + ry);
    g.bezierCurveTo(cx - rx * .26, y + ry, cx - rx * .56, y + ry * .84, cx - rx * .74, y + ry * .44);
    g.bezierCurveTo(cx - rx, y - ry * .06, cx - rx * .9, y - ry * .94, cx, y - ry);
    g.closePath();
  }

  /* 肩、颈、脸皮：脸是一张单独的纸片，压在剪影上 */
  function headAt(g, p, m, o) {
    const cx = m.cx;
    const rx = o.headR || 32, ry = o.headRy || 38;
    const headY = m.gownTop - (o.hy || 76);
    // 领口：只包住脖子，别做成一件大披肩把肩全糊黑
    g.save();
    g.fillStyle = 'rgba(10,11,12,.92)';
    cut(g, [
      [cx - 30, m.gownTop + 6], [cx - 24, m.gownTop - 18],
      [cx - 15, m.gownTop - 26], [cx + 15, m.gownTop - 26],
      [cx + 24, m.gownTop - 18], [cx + 30, m.gownTop + 6]
    ], 32, 1.6);
    g.fill();
    g.globalAlpha = .3; g.strokeStyle = p.rim; g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(cx - 29, m.gownTop - 2);
    g.quadraticCurveTo(cx - 22, m.gownTop - 20, cx - 8, m.gownTop - 25);
    g.stroke();
    g.restore();
    // 肩线：一道浅缝，把衣领和衣身分开
    g.save();
    g.globalAlpha = .22; g.strokeStyle = p.trim; g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(cx - m.shoulder + 2, m.gownTop + 12);
    g.quadraticCurveTo(cx, m.gownTop + 2, cx + m.shoulder - 2, m.gownTop + 12);
    g.stroke();
    g.restore();

    // 颈：皮肤压一层阴影，不然脖子是根黑管子
    g.fillStyle = p.skin;
    cut(g, [
      [cx - 16, headY + ry * .72], [cx + 16, headY + ry * .72],
      [cx + 20, m.gownTop - 20], [cx - 20, m.gownTop - 20]
    ], 33, 1.2);
    g.fill();
    g.fillStyle = 'rgba(8,9,10,.5)'; g.fill();
    g.save(); g.globalAlpha = .34; g.fillStyle = '#000';
    g.beginPath(); g.ellipse(cx, headY + ry * .78, rx * .86, 10, 0, 0, 7); g.fill();
    g.restore();

    // 脸皮
    g.save();
    headPath(g, cx, headY, rx, ry);
    g.fillStyle = p.skin; g.fill();
    g.clip();
    // 光从左上来：整张脸用一道渐变过渡，别切一条硬边
    const fg = g.createLinearGradient(cx - rx, headY - ry, cx + rx, headY + ry * .6);
    fg.addColorStop(0, 'rgba(255,248,232,.12)');
    fg.addColorStop(.42, 'rgba(0,0,0,0)');
    fg.addColorStop(1, 'rgba(16,12,10,.34)');
    g.fillStyle = fg;
    g.fillRect(cx - rx - 2, headY - ry - 2, rx * 2 + 4, ry * 2 + 4);
    // 下颌与额头的暗部
    g.fillStyle = 'rgba(20,15,12,.16)';
    g.beginPath(); g.ellipse(cx, headY + ry * .88, rx * 1.1, ry * .42, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(20,15,12,.1)';
    g.beginPath(); g.ellipse(cx, headY - ry * .96, rx * 1.1, ry * .3, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,246,226,.1)';
    g.beginPath(); g.ellipse(cx - rx * .38, headY - ry * .28, rx * .32, ry * .22, -.3, 0, 7); g.fill();
    g.fillStyle = 'rgba(150,96,72,.09)';
    g.beginPath(); g.ellipse(cx - rx * .44, headY + ry * .26, rx * .24, ry * .13, 0, 0, 7); g.fill();
    fib(g, (o.seed || 21) + 7, .06);
    g.restore();

    // 脸的受光边
    g.save();
    g.strokeStyle = p.rim; g.globalAlpha = .4; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(cx - rx * .82, headY - ry * .34);
    g.bezierCurveTo(cx - rx * .96, headY - ry * .9, cx - rx * .3, headY - ry, cx, headY - ry);
    g.stroke();
    g.restore();
    return headY;
  }

  /* 五官：整部戏都不画——脸就是一张空白的纸片。
     情绪不靠眉眼，靠肩线、衣褶、兜帽和受光边推出来；
     以后若要恢复墨线五官，把画法直接填进这里即可。 */
  function face(g, p, cx, headY, look, rx) { }

  /* 发型：剪出来的纸片，边缘留毛口 */
  function hair(g, p, cx, headY, style) {
    if (!style || style === 'none') return;
    g.save();
    g.fillStyle = p.hair;
    if (style === 'jeanne') {
      cut(g, [
        [cx - 30, headY + 16], [cx - 34, headY - 8], [cx - 27, headY - 29],
        [cx - 9, headY - 39], [cx + 13, headY - 36], [cx + 30, headY - 19],
        [cx + 31, headY + 13], [cx + 22, headY + 20], [cx + 17, headY - 2],
        [cx + 6, headY - 13], [cx - 9, headY - 13], [cx - 19, headY - 1],
        [cx - 22, headY + 21]
      ], 41, 1.4);
      g.fill();
      rimLine(g, p.rim, .22, 1.4, function (c) {
        c.moveTo(cx - 22, headY - 21); c.quadraticCurveTo(cx - 4, headY - 31, cx + 15, headY - 24);
      });
    } else if (style === 'long') {
      cut(g, [
        [cx - 33, headY - 4], [cx - 37, headY - 27], [cx - 18, headY - 43],
        [cx + 15, headY - 41], [cx + 34, headY - 22], [cx + 36, headY + 11],
        [cx + 29, headY + 48], [cx + 21, headY + 39], [cx + 25, headY + 7],
        [cx + 12, headY - 17], [cx - 12, headY - 17], [cx - 25, headY + 5],
        [cx - 27, headY + 41], [cx - 33, headY + 47]
      ], 43, 2.2);
      g.fill();
      rimLine(g, p.rim, .16, 1.6, function (c) {
        c.moveTo(cx - 27, headY - 23); c.quadraticCurveTo(cx - 6, headY - 35, cx + 17, headY - 27);
      });
    } else if (style === 'bald') {
      // 剃过的头：只在后脑留一圈影子，别贴两条黑边当假发
      g.globalAlpha = .55;
      cut(g, [
        [cx - 31, headY + 10], [cx - 34, headY - 16], [cx - 18, headY - 34],
        [cx + 16, headY - 33], [cx + 34, headY - 14], [cx + 31, headY + 11],
        [cx + 22, headY - 2], [cx + 10, headY - 15], [cx - 12, headY - 15], [cx - 23, headY - 1]
      ], 45, 1.6);
      g.fill();
      g.globalAlpha = .26; g.fillStyle = p.rim;
      g.beginPath(); g.ellipse(cx - 9, headY - 24, 16, 9, -.3, 0, 7); g.fill();
    } else {
      cut(g, [
        [cx - 30, headY + 3], [cx - 32, headY - 20], [cx - 15, headY - 38],
        [cx + 12, headY - 37], [cx + 30, headY - 20], [cx + 31, headY + 3],
        [cx + 22, headY + 7], [cx + 16, headY - 12], [cx - 14, headY - 12],
        [cx - 21, headY + 8]
      ], 44, 1.6);
      g.fill();
    }
    g.restore();
  }

  /* 前发：压在额头上的一片，脸才不会像个光头纸人 */
  function frontHair(g, p, cx, headY, style, rx, ry) {
    if (!style || style === 'none' || style === 'bald') return;
    g.save();
    g.fillStyle = p.hair;
    cut(g, [
      [cx - rx - 1, headY - ry * .3], [cx - rx + 3, headY - ry * .88],
      [cx - 8, headY - ry - 1], [cx + rx * .84, headY - ry * .84],
      [cx + rx + 1, headY - ry * .08], [cx + rx * .52, headY - ry * .26],
      [cx + rx * .16, headY - ry * .52], [cx - rx * .3, headY - ry * .48],
      [cx - rx * .66, headY - ry * .18]
    ], 87, 1.4);
    g.fill();
    if (style === 'long' || style === 'jeanne') {
      // 两缕落在肩前的长发
      cut(g, [
        [cx - rx - 3, headY - ry * .18], [cx - rx + 8, headY + ry * .22],
        [cx - rx + 4, headY + ry * 1.5], [cx - rx - 7, headY + ry * 1.28]
      ], 88, 1.6);
      g.fill();
      cut(g, [
        [cx + rx + 3, headY - ry * .28], [cx + rx - 7, headY + ry * .12],
        [cx + rx - 3, headY + ry * 1.2], [cx + rx + 7, headY + ry * .98]
      ], 89, 1.6);
      g.fill();
    }
    // 发丝亮边
    g.globalAlpha = .3; g.strokeStyle = p.rim; g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(cx - rx + 5, headY - ry * .78);
    g.quadraticCurveTo(cx - rx * .2, headY - ry * 1.02, cx + rx * .5, headY - ry * .78);
    g.stroke();
    g.restore();
  }

  /* 胡须：从下颌往下压，中间留一道缝 */
  function beard(g, p, cx, headY, style) {
    if (!style || style === 'none') return;
    g.save();
    g.fillStyle = p.hair;
    if (style === 'full') {
      cut(g, [
        [cx - 24, headY + 8], [cx - 27, headY + 36], [cx - 14, headY + 58],
        [cx, headY + 62], [cx + 16, headY + 56], [cx + 26, headY + 34],
        [cx + 23, headY + 8], [cx + 16, headY + 27], [cx, headY + 31],
        [cx - 16, headY + 27]
      ], 51, 2);
      g.fill();
    } else if (style === 'short') {
      g.globalAlpha = .85;
      cut(g, [
        [cx - 22, headY + 10], [cx - 24, headY + 31], [cx - 11, headY + 41],
        [cx + 11, headY + 41], [cx + 24, headY + 29], [cx + 22, headY + 10],
        [cx + 15, headY + 25], [cx, headY + 28], [cx - 15, headY + 25]
      ], 52, 1.6);
      g.fill();
    } else {
      g.globalAlpha = .3;
      cut(g, [
        [cx - 20, headY + 12], [cx - 21, headY + 29], [cx - 8, headY + 35],
        [cx + 8, headY + 35], [cx + 21, headY + 27], [cx + 20, headY + 12]
      ], 53, 1.4);
      g.fill();
    }
    g.restore();
  }

  /* 兜帽 / 面纱：画成纸环，脸从中间露出来 */
  function hoodShape(g, p, cx, headY, style, hr) {
    const rx = (hr && hr.rx) || 32, ry = (hr && hr.ry) || 38;
    const veil = (style === 'veil' || style === 'wimple');
    const wide = style === 'point' ? 54 : (veil ? rx + 21 : 50);
    const top = style === 'point' ? headY - 78 : (veil ? headY - ry * 1.42 : headY - 50);
    const bottom = veil ? headY + ry + 26 : headY + 50;
    const inner = veil ? headY + ry * .94 : headY + 40;
    const domeC = headY - ry * .18, domeRy = ry * 1.24;
    g.save();
    g.fillStyle = veil ? p.robe : p.body;
    g.beginPath();
    if (veil) {
      // 头巾：上半是一个椭圆拱，再垂到肩上。方框形状会像画框，拱起来才像布
      g.moveTo(cx - wide * 1.12, bottom);
      g.lineTo(cx - wide, domeC + ry * .2);
      g.ellipse(cx, domeC, wide, domeRy, 0, Math.PI, Math.PI * 2);
      g.lineTo(cx + wide, domeC + ry * .2);
      g.lineTo(cx + wide * 1.12, bottom);
      g.closePath();
      const opC = headY - ry * .06, opRy = ry * 1.0, opRx = rx * 1.1;
      g.moveTo(cx - opRx, inner);
      g.lineTo(cx - opRx, opC);
      g.ellipse(cx, opC, opRx, opRy, 0, Math.PI, Math.PI * 2);
      g.lineTo(cx + opRx, inner);
      g.closePath();
    } else {
      cut(g, [
        [cx - wide, bottom], [cx - wide - 4, headY + 2], [cx - wide + 6, headY - 34],
        [cx, top], [cx + wide - 6, headY - 34], [cx + wide + 4, headY + 2], [cx + wide, bottom]
      ], 62, 2, true);
      cut(g, [
        [cx - 37, inner], [cx - 39, headY - 4], [cx - 18, headY - 34],
        [cx, top + 16], [cx + 18, headY - 34], [cx + 39, headY - 4], [cx + 37, inner]
      ], 63, 1.6, true);
    }
    g.fill('evenodd');
    // 外缘受光
    g.strokeStyle = p.rim; g.globalAlpha = .38; g.lineWidth = 2.1;
    g.beginPath();
    if (veil) {
      g.moveTo(cx - wide + 1, bottom - 6);
      g.lineTo(cx - wide + 1, domeC);
      g.ellipse(cx, domeC, wide - 1, domeRy - 1, 0, Math.PI, Math.PI * 1.62);
    } else {
      g.moveTo(cx - wide + 5, headY - 26);
      g.quadraticCurveTo(cx - wide - 1, headY + 6, cx - wide + 3, bottom - 5);
    }
    g.stroke();
    g.globalAlpha = .26;
    g.beginPath();
    g.moveTo(cx - wide + 8, headY - 30);
    g.quadraticCurveTo(cx - wide * .5, top + 8, cx - 4, top + 2);
    g.stroke();
    // 帽口内侧的暗，让脸是“陷”进去的
    g.globalAlpha = veil ? .34 : .5; g.fillStyle = '#000';
    g.beginPath();
    g.ellipse(cx, headY - 2, rx + 8, ry + 4, 0, Math.PI * 1.05, Math.PI * 1.95);
    g.lineTo(cx + rx + 8, headY - 2);
    g.fill();
    g.restore();
    if (style === 'point') {          // 审判官：兜帽里是一团黑，不留眼缝
      g.save();
      g.fillStyle = 'rgba(3,3,4,.94)';
      g.beginPath(); g.ellipse(cx, headY, 29, 34, 0, 0, 7); g.fill();
      g.strokeStyle = p.rim; g.globalAlpha = .16; g.lineWidth = 1.6;
      g.beginPath(); g.ellipse(cx, headY, 29, 34, 0, -2.4, .3); g.stroke();
      g.restore();
    }
  }

  /* 帽子：铁盔 / 主教冠 / 王冠 / 公爵冠 / 羽帽 / 小帽 */
  function hat(g, p, cx, headY, style) {
    g.save();
    // 冠帽都要往头顶上挪一点，才压得住这张脸
    if (style === 'crown' || style === 'coronet' || style === 'plume' || style === 'cap') g.translate(0, -14);
    if (style === 'helm') {
      // 盔体盖住头顶，帽檐停在额前，别把脸压掉
      g.fillStyle = '#20242a';
      cut(g, [
        [cx - 36, headY - 31], [cx - 30, headY - 44], [cx - 14, headY - 53],
        [cx + 15, headY - 52], [cx + 31, headY - 42], [cx + 36, headY - 31],
        [cx + 32, headY - 22], [cx - 32, headY - 22]
      ], 71, 1.4);
      g.fill();
      // 帽檐
      g.fillStyle = '#161a1f';
      cut(g, [
        [cx - 37, headY - 30], [cx + 37, headY - 30], [cx + 34, headY - 20], [cx - 34, headY - 20]
      ], 72, 1.2);
      g.fill();
      // 鼻梁护条
      g.fillStyle = '#2b3138';
      cut(g, [[cx - 4, headY - 24], [cx + 4, headY - 24], [cx + 3, headY + 4], [cx - 3, headY + 4]], 73, .6);
      g.fill();
      g.fillStyle = p.trim; g.globalAlpha = .5;
      g.fillRect(cx - 27, headY - 27, 3, 3); g.fillRect(cx + 24, headY - 27, 3, 3);
      g.fillRect(cx - 1.5, headY - 47, 3, 3);
      rimLine(g, p.rim, .5, 1.9, function (c) {
        c.moveTo(cx - 33, headY - 29);
        c.quadraticCurveTo(cx - 28, headY - 46, cx - 8, headY - 52);
      });
    } else if (style === 'mitre') {
      g.fillStyle = '#8f8875'; g.globalAlpha = .95;
      cut(g, [
        [cx - 29, headY - 13], [cx - 18, headY - 52], [cx - 8, headY - 82],
        [cx + 2, headY - 76], [cx + 9, headY - 80], [cx + 19, headY - 48], [cx + 29, headY - 13]
      ], 73, 1.4);
      g.fill();
      g.globalAlpha = 1;
      g.fillStyle = 'rgba(16,14,20,.42)';
      cut(g, [
        [cx + 4, headY - 15], [cx + 10, headY - 50], [cx + 15, headY - 76],
        [cx + 19, headY - 48], [cx + 29, headY - 13]
      ], 74, 1.2);
      g.fill();
      g.strokeStyle = p.trim; g.globalAlpha = .55; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(cx - 26, headY - 15); g.lineTo(cx + 26, headY - 15); g.stroke();
      g.globalAlpha = .3;
      g.beginPath(); g.moveTo(cx, headY - 74); g.lineTo(cx, headY - 22); g.stroke();
      g.globalAlpha = 1;
      g.fillStyle = p.robe;
      cut(g, [[cx - 30, headY - 11], [cx - 47, headY + 26], [cx - 40, headY + 62], [cx - 24, headY + 30]], 75, 1.4);
      g.fill();
      cut(g, [[cx + 30, headY - 11], [cx + 47, headY + 26], [cx + 40, headY + 62], [cx + 24, headY + 30]], 76, 1.4);
      g.fill();
    } else if (style === 'crown') {
      g.fillStyle = p.trim;
      cut(g, [[cx - 26, headY - 16], [cx + 26, headY - 16], [cx + 26, headY - 26], [cx - 26, headY - 26]], 77, 1);
      g.fill();
      for (let i = -1; i <= 1; i++) {
        cut(g, [[cx + i * 18 - 5, headY - 26], [cx + i * 18, headY - 42], [cx + i * 18 + 5, headY - 26]], 78 + i, 1);
        g.fill();
      }
      g.fillStyle = 'rgba(255,250,232,.5)';
      g.fillRect(cx - 22, headY - 24, 44, 2);
    } else if (style === 'coronet') {
      g.fillStyle = p.trim; g.globalAlpha = .9;
      cut(g, [[cx - 30, headY - 15], [cx + 30, headY - 15], [cx + 30, headY - 25], [cx - 30, headY - 25]], 81, 1);
      g.fill();
      for (let i = -2; i <= 2; i++) {
        cut(g, [[cx + i * 13 - 4, headY - 25], [cx + i * 13, headY - 38], [cx + i * 13 + 4, headY - 25]], 82 + i, .8);
        g.fill();
      }
    } else if (style === 'plume') {
      g.fillStyle = p.body;
      cut(g, [
        [cx - 40, headY - 16], [cx - 26, headY - 34], [cx + 8, headY - 38],
        [cx + 34, headY - 28], [cx + 40, headY - 14], [cx + 10, headY - 20],
        [cx - 18, headY - 12]
      ], 86, 1.6);
      g.fill();
      rimLine(g, p.rim, .3, 1.6, function (c) {
        c.moveTo(cx - 34, headY - 18); c.quadraticCurveTo(cx - 16, headY - 32, cx + 8, headY - 34);
      });
      g.fillStyle = p.trim; g.globalAlpha = .8;
      cut(g, [[cx + 22, headY - 30], [cx + 44, headY - 62], [cx + 50, headY - 44], [cx + 30, headY - 24]], 87, 1.4);
      g.fill();
    } else if (style === 'cap') {
      g.fillStyle = p.body;
      cut(g, [
        [cx - 27, headY - 14], [cx - 24, headY - 31], [cx - 5, headY - 41],
        [cx + 17, headY - 38], [cx + 28, headY - 23], [cx + 27, headY - 13],
        [cx + 15, headY - 17], [cx - 8, headY - 17]
      ], 88, 1.4);
      g.fill();
      g.fillStyle = p.trim; g.globalAlpha = .6;
      g.fillRect(cx - 3, headY - 35, 9, 7);
      rimLine(g, p.rim, .25, 1.4, function (c) {
        c.moveTo(cx - 22, headY - 26); c.quadraticCurveTo(cx - 4, headY - 36, cx + 16, headY - 32);
      });
    }
    g.restore();
  }

  /* ---------- 道具与服饰 ---------- */
  function swordAt(g, p, x, yTop, yBot) {
    g.save();
    // 刃：先压暗边，再贴一条亮钢
    g.strokeStyle = '#0a0a0c'; g.lineWidth = 9; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(x, yTop + 34); g.lineTo(x - 24, yBot); g.stroke();
    g.strokeStyle = '#6d757d'; g.lineWidth = 5.4;
    g.beginPath(); g.moveTo(x, yTop + 34); g.lineTo(x - 24, yBot); g.stroke();
    g.strokeStyle = '#b9c2c8'; g.globalAlpha = .55; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(x - 2, yTop + 40); g.lineTo(x - 24, yBot - 10); g.stroke();
    g.globalAlpha = 1;
    // 护手
    g.strokeStyle = p.trim; g.lineWidth = 7.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 20, yTop + 32); g.lineTo(x + 18, yTop + 38); g.stroke();
    // 柄与圆头
    g.strokeStyle = '#2a2018'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(x, yTop + 32); g.lineTo(x + 3, yTop + 8); g.stroke();
    g.fillStyle = p.trim;
    g.beginPath(); g.arc(x + 3, yTop + 4, 7, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,.45)';
    g.beginPath(); g.arc(x + 3, yTop + 4, 3, 0, 7); g.fill();
    g.restore();
  }
  function spearAt(g, p, x, yTop, yBot) {
    g.save();
    g.strokeStyle = '#3b332a'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(x, yTop + 56); g.lineTo(x, yBot); g.stroke();
    g.fillStyle = '#b9bfc4';
    g.beginPath();
    g.moveTo(x, yTop); g.lineTo(x + 7, yTop + 30); g.lineTo(x, yTop + 56); g.lineTo(x - 7, yTop + 30);
    g.closePath(); g.fill();
    g.strokeStyle = p.trim; g.globalAlpha = .8; g.lineWidth = 3;
    g.beginPath(); g.moveTo(x - 9, yTop + 44); g.lineTo(x + 9, yTop + 44); g.stroke();
    g.restore();
  }
  /* 贞德的旗：一根长杆，一块手撕白布，布上一道金十字 */
  function bannerAt(g, p, x, yTop, yBot) {
    g.save();
    g.strokeStyle = '#2b2418'; g.lineWidth = 5.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, yTop); g.lineTo(x - 3, yBot); g.stroke();
    g.fillStyle = '#c2bba4'; g.globalAlpha = .8;
    cut(g, [
      [x - 2, yTop + 40], [x - 62, yTop + 62], [x - 66, yTop + 128],
      [x - 52, yTop + 176], [x - 6, yTop + 196]
    ], 91, 2.4);
    g.fill();
    g.globalAlpha = .55; g.fillStyle = '#8f8874';
    cut(g, [[x - 6, yTop + 96], [x - 60, yTop + 108], [x - 58, yTop + 150], [x - 6, yTop + 158]], 92, 2);
    g.fill();
    g.globalAlpha = .8; g.fillStyle = '#b08a34';
    g.fillRect(x - 34, yTop + 82, 8, 74);
    g.fillRect(x - 52, yTop + 108, 44, 8);
    g.globalAlpha = 1;
    g.strokeStyle = p.rim; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(x, yTop + 38); g.lineTo(x, yTop + 198); g.stroke();
    g.restore();
  }
  function crozierAt(g, p, x, yTop, yBot) {
    g.save();
    g.strokeStyle = p.trim; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, yTop + 40); g.lineTo(x, yBot); g.stroke();
    g.beginPath(); g.arc(x + 12, yTop + 24, 18, Math.PI * .85, Math.PI * 1.9); g.stroke();
    g.globalAlpha = .55; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x - 8, yTop + 60); g.lineTo(x + 8, yTop + 60); g.stroke();
    g.restore();
  }
  function bookAt(g, p, x, y, w, h, tilt) {
    g.save();
    if (tilt) { g.translate(x, y); g.rotate(tilt); g.translate(-x, -y); }
    g.fillStyle = '#2a231b';
    cut(g, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h], [x - w / 2, y + h]], 93, 1.2);
    g.fill();
    g.fillStyle = '#8e8570'; g.globalAlpha = .72;
    g.fillRect(x - w / 2 + 4, y + 4, w - 8, h - 8);
    g.globalAlpha = .4; g.fillStyle = '#4f4838';
    for (let i = 0; i < 4; i++) g.fillRect(x - w / 2 + 8, y + 10 + i * (h - 18) / 4, w - 16, 1.4);
    g.restore();
  }
  function scrollAt(g, p, x, y) {
    g.save();
    g.fillStyle = '#8d846d'; g.globalAlpha = .72;
    cut(g, [[x - 16, y], [x + 14, y - 10], [x + 30, y + 62], [x + 6, y + 78], [x - 14, y + 70]], 94, 1.8);
    g.fill();
    g.globalAlpha = .34; g.fillStyle = '#4f4838';
    for (let i = 0; i < 5; i++) g.fillRect(x - 6, y + 12 + i * 12, 30, 1.8);
    g.globalAlpha = .3; g.strokeStyle = p.trim; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(x - 15, y + 5); g.lineTo(x + 17, y - 4); g.stroke();
    g.restore();
  }

  function rosaryAt(g, p, x, y) {
    g.save();
    g.strokeStyle = p.trim; g.globalAlpha = .55; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(x - 20, y); g.quadraticCurveTo(x, y + 46, x + 20, y); g.stroke();
    g.fillStyle = p.trim; g.globalAlpha = .8;
    for (let i = 0; i < 7; i++) {
      const t = i / 6, bx = x - 20 + 40 * t, by = y + 46 * Math.sin(Math.PI * t);
      g.beginPath(); g.arc(bx, by, 1.8, 0, 7); g.fill();
    }
    g.restore();
  }
  /* 金羊毛链：吉尔身上的那串东西 */
  function chainAt(g, p, cx, gownTop) {
    g.save();
    g.strokeStyle = p.trim; g.globalAlpha = .8; g.lineWidth = 3;
    g.beginPath(); g.moveTo(cx - 54, gownTop + 4);
    g.quadraticCurveTo(cx, gownTop + 74, cx + 54, gownTop + 4); g.stroke();
    g.globalAlpha = .45; g.lineWidth = 1.3;
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const bx = cx - 54 + 108 * t, by = gownTop + 4 + 70 * Math.sin(Math.PI * t);
      g.beginPath(); g.arc(bx, by, 2.6, 0, 7); g.stroke();
    }
    g.globalAlpha = .85; g.fillStyle = p.trim;
    g.beginPath(); g.arc(cx, gownTop + 74, 7, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,.4)';
    g.beginPath(); g.arc(cx, gownTop + 74, 3.4, 0, 7); g.fill();
    g.restore();
  }
  function handsAt(g, p, cx, y) {
    g.save();
    // 两只手合在身前，小一点，别做成一块发白的板子
    g.fillStyle = p.skin; g.globalAlpha = .9;
    cut(g, [[cx - 15, y + 2], [cx + 3, y - 3], [cx + 16, y + 3], [cx + 13, y + 19], [cx - 13, y + 18]], 95, 1.4);
    g.fill();
    g.fillStyle = 'rgba(10,9,8,.5)'; g.globalAlpha = 1;
    g.fillRect(cx - 1.6, y + 1, 3.2, 17);
    g.globalAlpha = .45; g.strokeStyle = p.ink || INK; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(cx - 11, y + 7); g.lineTo(cx - 4, y + 8); g.stroke();
    g.beginPath(); g.moveTo(cx + 4, y + 8); g.lineTo(cx + 12, y + 7); g.stroke();
    g.restore();
  }
  /* 白鼬皮领：浅色纸带 + 黑色尾点 */
  function ermineAt(g, p, m) {
    g.save();
    g.fillStyle = '#8d8778'; g.globalAlpha = .7;
    cut(g, [
      [m.cx - m.shoulder - 4, m.gownTop + 4], [m.cx - 24, m.gownTop - 14],
      [m.cx, m.gownTop - 2], [m.cx + 24, m.gownTop - 14],
      [m.cx + m.shoulder + 4, m.gownTop + 4], [m.cx + m.shoulder - 2, m.gownTop + 22],
      [m.cx - m.shoulder + 2, m.gownTop + 22]
    ], 96, 1.8);
    g.fill();
    g.strokeStyle = p.rim; g.globalAlpha = .22; g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(m.cx - m.shoulder - 2, m.gownTop + 6);
    g.quadraticCurveTo(m.cx - 24, m.gownTop - 12, m.cx, m.gownTop - 1);
    g.stroke();
    g.fillStyle = '#15171a'; g.globalAlpha = .7;
    for (let i = -3; i <= 3; i++) {
      g.beginPath(); g.ellipse(m.cx + i * 17, m.gownTop + 11 + Math.abs(i) * 1.6, 2.4, 3.6, 0, 0, 7); g.fill();
    }
    g.restore();
  }
  /* 贞德的护肩：两片顺着肩线弯下去的薄钢板 */
  function mailAt(g, p, m) {
    g.save();
    for (let s = -1; s <= 1; s += 2) {
      g.fillStyle = '#2f3841'; g.globalAlpha = .8;
      cut(g, [
        [m.cx + s * (m.shoulder - 2), m.gownTop + 6],
        [m.cx + s * (m.shoulder - 26), m.gownTop - 16],
        [m.cx + s * 14, m.gownTop - 6],
        [m.cx + s * 22, m.gownTop + 44],
        [m.cx + s * (m.shoulder - 10), m.gownTop + 40]
      ], s < 0 ? 97 : 98, 1.6);
      g.fill();
      // 沿肩头的一道亮边
      g.globalAlpha = .34; g.strokeStyle = p.rim; g.lineWidth = 2;
      g.beginPath();
      g.moveTo(m.cx + s * (m.shoulder - 24), m.gownTop - 14);
      g.quadraticCurveTo(m.cx + s * (m.shoulder + 2), m.gownTop + 8, m.cx + s * (m.shoulder - 12), m.gownTop + 38);
      g.stroke();
      // 铆钉
      g.globalAlpha = .4; g.fillStyle = p.trim;
      for (let i = 0; i < 3; i++) {
        g.beginPath();
        g.arc(m.cx + s * (m.shoulder - 20 - i * 9), m.gownTop + 4 + i * 11, 1.9, 0, 7);
        g.fill();
      }
    }
    g.restore();
  }
  /* 身后的大氅 */
  function cloakLayer(g, p, o) {
    g.save();
    g.fillStyle = p.body; g.globalAlpha = .95;
    cut(g, [
      [230 - o.spread - 26, 730], [230 - o.shoulder - 34, 470],
      [200, o.gownTop - 18], [260, o.gownTop - 18],
      [230 + o.shoulder + 34, 470], [230 + o.spread + 26, 730]
    ], 99, 3);
    g.fill();
    g.globalAlpha = .18; g.strokeStyle = p.rim; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(230 - o.shoulder - 32, 476);
    g.quadraticCurveTo(230 - o.spread - 20, 600, 230 - o.spread - 24, 728);
    g.stroke();
    g.restore();
  }
  function halo(g) {
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = .5;
    g.fillStyle = rg(g, 230, 300, 10, 260, [[0, 'rgba(255,236,190,.26)'], [.4, 'rgba(240,200,120,.09)'], [1, 'rgba(240,200,120,0)']]);
    g.beginPath(); g.arc(230, 300, 260, 0, 7); g.fill();
    g.restore();
  }

  /* ---------- 体型与神态表 ---------- */
  const SPEC = {
    jeanne:     { gownTop: 400, shoulder: 66, spread: 92,  look: 'calm', hair: 'jeanne', halo: true, seed: 41 },
    gilles:     { gownTop: 388, shoulder: 96, spread: 140, look: 'grim', hair: 'long',  beard: 'short', cloak: true, seed: 43 },
    lahire:     { gownTop: 396, shoulder: 92, spread: 130, look: 'hard', hair: 'crop',  beard: 'stubble', hat: 'helm', cloak: true, seed: 45 },
    dunois:     { gownTop: 398, shoulder: 76, spread: 104, look: 'calm', hair: 'crop',  hood: 'cowl', cloak: true, seed: 47 },
    alencon:    { gownTop: 394, shoulder: 84, spread: 118, look: 'hard', hair: 'crop',  beard: 'stubble', hat: 'plume', cloak: true, seed: 49 },
    charles:    { gownTop: 394, shoulder: 70, spread: 98,  look: 'weak', hair: 'crop',  hat: 'crown', cloak: true, seed: 51 },
    duke:       { gownTop: 386, shoulder: 90, spread: 132, look: 'hard', hair: 'crop',  hat: 'coronet', cloak: true, seed: 53 },
    gelu:       { gownTop: 392, shoulder: 82, spread: 112, look: 'down', hair: 'bald',  seed: 55 },
    prelati:    { gownTop: 396, shoulder: 86, spread: 122, look: 'down', hair: 'crop',  hood: 'cowl', seed: 57 },
    blanchet:   { gownTop: 392, shoulder: 88, spread: 126, look: 'down', hair: 'bald',  beard: 'full', hood: 'friar', seed: 59 },
    bishop:     { gownTop: 390, shoulder: 90, spread: 128, look: 'down', hair: 'crop',  hat: 'mitre', cloak: true, seed: 61 },
    ferron:     { gownTop: 396, shoulder: 78, spread: 108, look: 'sly',  hair: 'crop',  hat: 'cap', seed: 63 },
    inquisitor: { gownTop: 388, shoulder: 94, spread: 142, look: 'void', hood: 'point', cloak: true, seed: 65 },
    promoter:   { gownTop: 396, shoulder: 80, spread: 112, look: 'hard', hair: 'crop',  hat: 'cap', seed: 67 },
    catherine:  { gownTop: 408, shoulder: 56, spread: 82,  look: 'fear', hood: 'veil', seed: 69 },
    marie:      { gownTop: 496, shoulder: 44, spread: 62,  look: 'calm', hood: 'wimple', hy: 68, headR: 24, headRy: 29, seed: 71 },
    child:      { gownTop: 500, shoulder: 42, spread: 58,  look: 'calm', hair: 'crop',  hy: 66, headR: 24, headRy: 29, seed: 73 },
    guard:      { gownTop: 398, shoulder: 82, spread: 112, look: 'hard', hair: 'crop',  beard: 'stubble', hat: 'helm', seed: 75 },
    crowd:      { gownTop: 380, shoulder: 110, spread: 150, look: 'calm', seed: 77 }
  };

  function figure(g, kind) {
    const p = PAL[kind] || PAL.gilles;
    const o = SPEC[kind] || SPEC.gilles;
    const headY0 = o.gownTop - (o.hy || 76);
    if (o.halo) halo(g);
    if (o.cloak) cloakLayer(g, p, o);
    const m = torso(g, p, o);
    hair(g, p, m.cx, headY0, o.hair);
    const headY = headAt(g, p, m, o);
    face(g, p, m.cx, headY, o.look, o.headR || 32);
    if (!o.hood) frontHair(g, p, m.cx, headY, o.hair, o.headR || 32, o.headRy || 38);
    beard(g, p, m.cx, headY, o.beard);
    if (o.hood) hoodShape(g, p, m.cx, headY, o.hood, { rx: o.headR || 32, ry: o.headRy || 38 });
    if (o.hat) hat(g, p, m.cx, headY, o.hat);
    wear(g, p, m, headY, kind);
    return m;
  }

  function claspAt(g, p, cx, y) {
    g.save();
    g.fillStyle = p.trim; g.globalAlpha = .85;
    g.beginPath(); g.arc(cx, y, 8, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,.45)';
    g.beginPath(); g.arc(cx, y, 3.6, 0, 7); g.fill();
    g.restore();
  }
  function beltAt(g, p, m) {
    g.save();
    const y = m.gownTop + 152, hw = m.shoulder - 4;
    g.fillStyle = p.body; g.globalAlpha = .85;
    cut(g, [
      [m.cx - hw, y], [m.cx + hw, y + 2], [m.cx + hw - 1, y + 20], [m.cx - hw + 1, y + 22]
    ], 103, 1.6);
    g.fill();
    g.strokeStyle = p.trim; g.globalAlpha = .34; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(m.cx - hw, y + 1); g.lineTo(m.cx + hw, y + 3); g.stroke();
    g.beginPath(); g.moveTo(m.cx - hw + 1, y + 20); g.lineTo(m.cx + hw - 1, y + 18); g.stroke();
    // 扣：一小块金属，别做成发光的白方块
    g.globalAlpha = .5; g.fillStyle = p.trim;
    g.fillRect(m.cx - 8, y + 3, 16, 16);
    g.globalAlpha = .55; g.fillStyle = '#0d0e10';
    g.fillRect(m.cx - 4, y + 7, 8, 8);
    g.restore();
  }
  function stoleAt(g, p, m) {
    g.save();
    g.fillStyle = p.trim; g.globalAlpha = .34;
    cut(g, [
      [m.cx - 20, m.gownTop + 8], [m.cx - 6, m.gownTop + 8],
      [m.cx - 2, 700], [m.cx - 18, 700]
    ], 101, 1.6);
    g.fill();
    cut(g, [
      [m.cx + 6, m.gownTop + 8], [m.cx + 20, m.gownTop + 8],
      [m.cx + 18, 700], [m.cx + 2, 700]
    ], 102, 1.6);
    g.fill();
    g.globalAlpha = .5;
    g.fillRect(m.cx - 14, m.gownTop + 60, 20, 3);
    g.fillRect(m.cx - 14, m.gownTop + 72, 20, 3);
    g.restore();
  }
  function crossAt(g, p, cx, y, s) {
    g.save();
    g.strokeStyle = p.trim; g.globalAlpha = .7; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(cx, y - s); g.lineTo(cx, y + s);
    g.moveTo(cx - s * .68, y - s * .34); g.lineTo(cx + s * .68, y - s * .34);
    g.stroke();
    g.restore();
  }
  function ropeAt(g, p, m) {
    g.save();
    g.strokeStyle = p.trim; g.globalAlpha = .55; g.lineWidth = 3.4;
    g.beginPath();
    g.moveTo(m.cx - m.shoulder + 8, m.gownTop + 156);
    g.quadraticCurveTo(m.cx, m.gownTop + 172, m.cx + m.shoulder - 8, m.gownTop + 156);
    g.stroke();
    g.fillStyle = p.trim;
    for (let i = -1; i <= 1; i++) {
      g.beginPath(); g.arc(m.cx + i * 22, m.gownTop + 168, 3.4, 0, 7); g.fill();
    }
    g.globalAlpha = .4; g.lineWidth = 2.6;
    g.beginPath(); g.moveTo(m.cx + 12, m.gownTop + 168); g.lineTo(m.cx + 16, m.gownTop + 250); g.stroke();
    g.restore();
  }
  function purseAt(g, p, x, y) {
    g.save();
    g.fillStyle = p.body; g.globalAlpha = .95;
    cut(g, [[x - 14, y], [x + 14, y], [x + 17, y + 26], [x, y + 34], [x - 17, y + 26]], 103, 1.4);
    g.fill();
    g.strokeStyle = p.trim; g.globalAlpha = .5; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x - 14, y + 6); g.lineTo(x + 14, y + 6); g.stroke();
    g.restore();
  }
  function dollAt(g, p, x, y) {
    g.save();
    // 布娃娃：一个小脑袋、一条裙子、两条胳膊，别糊成一块白纸
    g.fillStyle = '#6c4a52'; g.globalAlpha = .95;
    cut(g, [[x - 9, y + 8], [x + 9, y + 8], [x + 12, y + 30], [x, y + 34], [x - 12, y + 30]], 104, 1.2);
    g.fill();
    g.strokeStyle = p.ink || INK; g.globalAlpha = .45; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(x - 9, y + 15); g.lineTo(x + 9, y + 15); g.stroke();
    g.beginPath(); g.moveTo(x - 12, y + 9); g.lineTo(x - 14, y + 24); g.stroke();
    g.beginPath(); g.moveTo(x + 12, y + 9); g.lineTo(x + 15, y + 22); g.stroke();
    // 头
    g.fillStyle = p.skin; g.globalAlpha = .95;
    g.beginPath(); g.arc(x, y, 7.4, 0, 7); g.fill();
    // 头发
    g.fillStyle = '#3a2c22'; g.globalAlpha = .95;
    g.beginPath(); g.arc(x, y - 1.4, 7.6, Math.PI * 1.04, Math.PI * 1.96); g.fill();
    g.globalAlpha = .6; g.fillStyle = p.ink || INK;
    g.beginPath(); g.arc(x - 2.6, y + 1.4, .9, 0, 7); g.fill();
    g.beginPath(); g.arc(x + 2.6, y + 1.4, .9, 0, 7); g.fill();
    g.restore();
  }
  function candleAt(g, p, x, y) {
    g.save();
    g.fillStyle = '#d8d0ba'; g.globalAlpha = .9;
    g.fillRect(x - 4, y, 8, 34);
    g.fillStyle = '#b08a34';
    g.beginPath(); g.ellipse(x, y - 4, 4.6, 9, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,236,180,.55)';
    g.beginPath(); g.arc(x, y - 2, 13, 0, 7); g.fill();
    g.restore();
  }
  function tabardCross(g, p, m) {
    g.save();
    g.fillStyle = p.trim; g.globalAlpha = .42;
    g.fillRect(m.cx - 5, m.gownTop + 46, 10, 96);
    g.fillRect(m.cx - 30, m.gownTop + 74, 60, 10);
    g.restore();
  }

  /* 每个角色身上「贴」的那几块：道具、带饰、纹样 */
  function wear(g, p, m, headY, kind) {
    const cx = m.cx, top = m.gownTop;
    switch (kind) {
      case 'jeanne':
        mailAt(g, p, m);
        bannerAt(g, p, cx + 108, 230, 716);
        break;
      case 'gilles':
        chainAt(g, p, cx, top);
        swordAt(g, p, cx - 106, 448, 706);
        break;
      case 'lahire':
        claspAt(g, p, cx, top - 6);
        swordAt(g, p, cx - 104, 452, 704);
        break;
      case 'guard':
        tabardCross(g, p, m);
        spearAt(g, p, cx + 92, 286, 716);
        break;
      case 'dunois':
        claspAt(g, p, cx, top - 4);
        swordAt(g, p, cx - 98, 460, 706);
        break;
      case 'alencon':
        beltAt(g, p, m);
        claspAt(g, p, cx, top + 34);
        break;
      case 'charles':
        ermineAt(g, p, m);
        break;
      case 'duke':
        ermineAt(g, p, m);
        break;
      case 'gelu':
        stoleAt(g, p, m);
        handsAt(g, p, cx, top + 206);
        break;
      case 'prelati':
        crossAt(g, p, cx, top + 96, 15);
        handsAt(g, p, cx + 46, top + 196);
        bookAt(g, p, cx + 66, top + 122, 54, 70, -.16);
        break;
      case 'blanchet':
        ropeAt(g, p, m);
        handsAt(g, p, cx + 44, top + 200);
        bookAt(g, p, cx + 64, top + 132, 52, 66, -.12);
        break;
      case 'bishop':
        crossAt(g, p, cx, top + 92, 16);
        crozierAt(g, p, cx - 100, 296, 716);
        break;
      case 'ferron':
        handsAt(g, p, cx + 50, top + 196);
        bookAt(g, p, cx + 72, top + 112, 58, 74, -.1);
        purseAt(g, p, cx + 92, top + 200);
        break;
      case 'promoter':
        handsAt(g, p, cx + 44, top + 198);
        scrollAt(g, p, cx + 62, top + 112);
        break;
      case 'inquisitor':
        rosaryAt(g, p, cx, top + 46);
        break;
      case 'catherine':
        claspAt(g, p, cx, top + 6);
        handsAt(g, p, cx, top + 186);
        break;
      case 'marie':
        dollAt(g, p, cx + 24, top + 16);
        break;
      case 'child':
        candleAt(g, p, cx + 30, top + 4);
        break;
      default:
        break;
    }
  }

  /* 人群：几个错落的背影纸人，肩窄、有头有兜帽，单侧受光 */
  function crowdFigure(g) {
    const spec = [
      { x: 76,  s: .96, top: 352, hat: 0 },
      { x: 188, s: 1.12, top: 296, hat: 1 },
      { x: 300, s: 1.04, top: 330, hat: 0 },
      { x: 404, s: .9,  top: 372, hat: 1 }
    ];
    const baseY = 740;
    g.save();
    for (let i = 0; i < spec.length; i++) {
      const s = spec[i], w = 56 * s.s, top = s.top;
      const headR = 24 * s.s, headY = top - 16;
      const dark = i % 2 === 0 ? '#1c1915' : '#141210';
      function bodyPath(offX, offY) {
        const x = s.x + offX, y = offY;
        cut(g, [
          [x - w * 1.4, baseY + y], [x - w * 1.16, top + 128], [x - w * 1.02, top + 26],
          [x - w * .52, top + 6], [x + w * .52, top + 6], [x + w * 1.02, top + 26],
          [x + w * 1.16, top + 128], [x + w * 1.4, baseY + y]
        ], 140 + i, 2.6);
      }
      // 纸片投影
      g.save(); g.globalAlpha = .55; g.fillStyle = '#000';
      bodyPath(6, 7); g.fill(); g.restore();
      // 身体
      g.fillStyle = dark; bodyPath(0, 0); g.fill();
      // 头
      g.fillStyle = '#100e0c';
      g.beginPath(); g.ellipse(s.x, headY, headR * .92, headR, 0, 0, 7); g.fill();
      // 兜帽 / 帽子
      g.fillStyle = s.hat ? '#241f1a' : '#1d1a17';
      cut(g, [
        [s.x - headR * 1.32, headY + 12], [s.x - headR * 1.2, headY - headR * .66],
        [s.x - headR * .5, headY - headR * 1.32], [s.x + headR * .5, headY - headR * 1.32],
        [s.x + headR * 1.2, headY - headR * .66], [s.x + headR * 1.32, headY + 12],
        [s.x + headR * .7, headY - headR * .2], [s.x - headR * .7, headY - headR * .2]
      ], 160 + i, 1.8);
      g.fill();
      // 左缘反光
      g.strokeStyle = '#8d8676'; g.globalAlpha = .4; g.lineWidth = 2.1;
      g.beginPath();
      g.moveTo(s.x - w * 1.02, top + 30);
      g.quadraticCurveTo(s.x - w * 1.2, top + 140, s.x - w * 1.36, baseY - 12);
      g.stroke();
      g.globalAlpha = .3;
      g.beginPath();
      g.arc(s.x, headY, headR * 1.06, Math.PI * .92, Math.PI * 1.5);
      g.stroke();
      // 肩线
      g.globalAlpha = .16; g.lineWidth = 1.6; g.strokeStyle = '#d8d2c0';
      g.beginPath();
      g.moveTo(s.x - w * .98, top + 34);
      g.quadraticCurveTo(s.x, top + 12, s.x + w * .98, top + 34);
      g.stroke();
      // 背上的竖折
      g.globalAlpha = .1; g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(s.x - w * .3, top + 60); g.quadraticCurveTo(s.x - w * .42, top + 260, s.x - w * .5, baseY);
      g.moveTo(s.x + w * .34, top + 60); g.quadraticCurveTo(s.x + w * .46, top + 260, s.x + w * .54, baseY);
      g.stroke();
    }
    g.restore();
  }

  /* ================= 场景 ================= */
  const SCENES = {};

  SCENES.scaffold_morning = function (g, t) {
    sky(g, [[0, '#2b2a2e'], [.32, '#5b4a3a'], [.6, '#8d6a45'], [1, '#c99a63']]);
    g.save(); g.globalAlpha = .5;
    fireGlow(g, 980, 470, 420, 260, t || 0, .5);
    g.restore();
    hills(g, 470, 40, '#241f1b', 11, 120);
    tower(g, 90, 500, 96, 210, '#1b1815', { roof: true });
    tower(g, 200, 500, 70, 150, '#1d1a16');
    wallRun(g, 30, 420, 502, 96, '#1e1a16');
    roofs(g, 505, '#191612', 7, 26, 1.1);
    fog(g, 500, .38, 'rgba(150,128,104,.5)');
    crowd(g, 640, '#0f0d0b', 21, 90, { scale: 1.15 });
    gallows(g, 700, 648, 1.15, '#100e0c');
    g.save(); g.globalAlpha = .3;
    fill(g, '#0d0b09', 0, 660, W, 60);
    g.restore();
    vg(g); grain(g, 4);
  };

  SCENES.chinon_hall = function (g) {
    sky(g, [[0, '#1d1a18'], [1, '#2a241d']]);
    fill(g, '#221d18', 0, 0, W, H);
    arches(g, 700, 4, '#100e0c', { pillar: '#171310' });
    g.save(); g.globalAlpha = .55; fill(g, '#3a2f22', 0, 640, W, 80); g.restore();
    beams(g, 380, -40, '#ffdca0', .13);
    banner(g, 210, 120, 66, 190, '#7a1f26', '#c8a24a');
    banner(g, 1010, 120, 66, 190, '#233a6a', '#c8a24a');
    candles(g, 0, [[300, 520, 5], [980, 520, 5], [640, 480, 4]]);
    vg(g); grain(g, 12);
  };

  SCENES.chinon_night = function (g, t) {
    fill(g, '#100e0c', 0, 0, W, H);
    arches(g, 700, 4, '#080706', { pillar: '#0d0b0a' });
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .18;
    g.fillStyle = rg(g, 640, 420, 20, 520, [[0, 'rgba(255,190,110,.5)'], [1, 'rgba(160,90,30,0)']]);
    g.fillRect(0, 0, W, H); g.restore();
    banner(g, 210, 130, 60, 180, '#4a1418', '#8a6f36');
    banner(g, 1010, 130, 60, 180, '#161f38', '#8a6f36');
    candles(g, t, [[420, 560, 6], [640, 520, 5], [880, 560, 6]]);
    vg(g); grain(g, 15);
  };

  SCENES.chinon_quarter = function (g, t) {
    sky(g, [[0, '#070a12'], [.55, '#0d1220'], [1, '#161a24']]);
    stars(g, 150, 31, 300);
    moon(g, 1050, 120, 26, .8);
    roofs(g, 560, '#0a0c10', 5, 20, 1);
    wallRun(g, 0, W, 600, 70, '#0b0d11');
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .35;
    g.fillStyle = rg(g, 380, 560, 10, 340, [[0, 'rgba(255,170,80,.45)'], [1, 'rgba(120,60,20,0)']]);
    g.fillRect(0, 0, W, H); g.restore();
    candles(g, t, [[380, 545, 5]]);
    fog(g, 600, .4, 'rgba(40,48,62,.6)');
    vg(g); grain(g, 21);
  };

  SCENES.orleans_dusk = function (g, t) {
    sky(g, [[0, '#20222e'], [.3, '#4a3b3c'], [.58, '#8a5a3a'], [.82, '#c07a3c'], [1, '#e0a45c']]);
    g.save(); g.globalAlpha = .6; fireGlow(g, 300, 470, 520, 300, t || 0, .45); g.restore();
    hills(g, 470, 26, '#2a2220', 3, 140);
    wallRun(g, 60, 1220, 500, 130, '#1c1917');
    tower(g, 120, 500, 76, 190, '#191614', { roof: true, winColor: 'rgba(255,180,90,.5)' });
    tower(g, 980, 500, 88, 220, '#191614', { roof: true });
    tower(g, 700, 500, 58, 150, '#1b1715', { roof: true });
    roofs(g, 498, '#151312', 9, 30, .9);
    smokePlumes(g, t || 0, 8, 470, 6);
    crowd(g, 650, '#12100e', 13, 60, { scale: .95, decor: '#3a3128' });
    fog(g, 520, .3, 'rgba(150,120,90,.45)');
    vg(g); grain(g, 33);
  };

  SCENES.orleans_battle = function (g, t) {
    sky(g, [[0, '#1a1410'], [.4, '#3a2016'], [.75, '#7a3418'], [1, '#a85a22']]);
    hills(g, 460, 34, '#20140f', 17, 110);
    g.save(); g.globalAlpha = .8; fireGlow(g, 860, 430, 560, 340, t, .6); g.restore();
    wallRun(g, 0, 460, 500, 180, '#140f0d');
    tower(g, 120, 500, 80, 240, '#100c0a', { roof: true });
    g.save();
    g.fillStyle = '#0d0a08';
    for (let i = 0; i < 5; i++) {
      const x = 520 + i * 120;
      g.fillRect(x, 330, 14, 190);
      g.beginPath();
      g.moveTo(x - 8, 340); g.lineTo(x + 22, 300); g.lineTo(x + 22, 380); g.closePath(); g.fill();
    }
    g.restore();
    fireGlow(g, 620, 520, 260, 240, t + 1.7, .8);
    embers(g, t, 140, 6, 640);
    crowd(g, 660, '#0b0908', 29, 80, { scale: 1.05, decor: '#2a211a' });
    smokePlumes(g, t, 11, 440, 7);
    vg(g); grain(g, 41);
  };

  SCENES.reims_cathedral = function (g, t) {
    sky(g, [[0, '#1a1713'], [.5, '#241f18'], [1, '#181410']]);
    fill(g, '#151210', 0, 0, W, H);
    // 大拱窗
    g.save();
    g.fillStyle = lg(g, 0, 100, 0, 560, [[0, '#4e3a22'], [1, '#886a3a']]);
    g.beginPath();
    g.moveTo(500, 560); g.lineTo(500, 260);
    g.quadraticCurveTo(640, 80, 780, 260);
    g.lineTo(780, 560); g.closePath(); g.fill();
    g.globalAlpha = .5; g.strokeStyle = '#0d0b09'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(640, 110); g.lineTo(640, 560); g.stroke();
    g.beginPath(); g.moveTo(500, 350); g.lineTo(780, 350); g.stroke();
    g.beginPath(); g.moveTo(500, 450); g.lineTo(780, 450); g.stroke();
    g.restore();
    beams(g, 470, 150, '#ffe0a8', .16);
    g.save(); g.fillStyle = '#0e0c0a';
    for (let i = 0; i < 3; i++) { g.fillRect(i * 460 + 60, 0, 56, 720); }
    g.restore();
    candles(g, t, [[260, 500, 6], [1020, 500, 6], [640, 610, 5]]);
    crowd(g, 690, '#0a0908', 55, 70, { scale: 1.25 });
    vg(g); grain(g, 61);
  };

  SCENES.reims_night = function (g, t) {
    fill(g, '#0b0a09', 0, 0, W, H);
    g.save();
    g.fillStyle = rg(g, 640, 320, 20, 520, [[0, 'rgba(70,54,34,.7)'], [1, 'rgba(0,0,0,0)']]);
    g.fillRect(0, 0, W, H);
    g.restore();
    g.save();
    g.fillStyle = '#161310';
    g.beginPath();
    g.moveTo(520, 560); g.lineTo(520, 280);
    g.quadraticCurveTo(640, 120, 760, 280); g.lineTo(760, 560);
    g.closePath(); g.fill();
    g.restore();
    candles(g, t, [[640, 470, 9], [560, 500, 5], [720, 500, 5]]);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .1;
    g.fillStyle = '#ffd08a';
    g.beginPath(); g.ellipse(640, 480, 320, 240, 0, 0, 7); g.fill();
    g.restore();
    vg(g); grain(g, 63);
  };

  SCENES.compiegne_night = function (g, t) {
    sky(g, [[0, '#05070d'], [.45, '#0b1120'], [.8, '#141a26'], [1, '#1b2230']]);
    stars(g, 200, 91, 320);
    moon(g, 220, 130, 22, .7);
    hills(g, 430, 24, '#070a0f', 13, 150);
    // 河
    g.save();
    g.fillStyle = lg(g, 0, 560, 0, 720, [[0, '#0c121b'], [1, '#05070b']]);
    g.fillRect(0, 560, W, 160);
    g.globalAlpha = .16; g.strokeStyle = '#9fb4c4'; g.lineWidth = 2;
    for (let i = 0; i < 26; i++) {
      const y = 570 + i * 6;
      g.beginPath(); g.moveTo(60 + Math.sin(i) * 90, y); g.lineTo(420 + Math.sin(i + 2) * 120, y); g.stroke();
    }
    g.restore();
    // 桥
    g.save(); g.fillStyle = '#0a0c10';
    g.fillRect(380, 500, 540, 26);
    for (let i = 0; i < 5; i++) g.fillRect(420 + i * 110, 520, 22, 70);
    g.restore();
    tower(g, 900, 500, 84, 200, '#090b0f', { roof: true, winColor: 'rgba(255,180,90,.55)' });
    g.save(); g.globalAlpha = .5; fireGlow(g, 980, 420, 340, 260, t, .5); g.restore();
    embers(g, t, 70, 97, 500);
    fog(g, 520, .34, 'rgba(60,72,92,.6)');
    vg(g); grain(g, 71);
  };

  SCENES.compiegne_rain = function (g, t) {
    sky(g, [[0, '#1c2028'], [.6, '#2a2f38'], [1, '#343a42']]);
    hills(g, 470, 20, '#1a1d22', 19, 160);
    wallRun(g, 0, W, 520, 120, '#15181c');
    tower(g, 140, 520, 80, 210, '#12151a', { roof: true, windows: false });
    roofs(g, 518, '#13161a', 27, 22, .9);
    rain(g, t, 320, 5);
    g.save(); g.globalAlpha = .3; fill(g, '#0d0f12', 0, 620, W, 100); g.restore();
    fog(g, 540, .4, 'rgba(90,98,110,.5)');
    vg(g); grain(g, 73);
  };

  SCENES.rouen_market = function (g, t) {
    sky(g, [[0, '#2a2622'], [.35, '#544440'], [.7, '#8b6a4e'], [1, '#b98a58']]);
    roofs(g, 520, '#1a1614', 61, 26, 1.15);
    g.save(); g.fillStyle = '#141110';
    g.fillRect(0, 300, 300, 240);
    g.fillRect(1000, 260, 300, 280);
    g.restore();
    crowd(g, 690, '#0d0c0a', 33, 130, { scale: 1.2 });
    pyre(g, 640, 660, 1.25, '#0e0c0a', t);
    g.save(); g.globalAlpha = .55;
    fireGlow(g, 640, 500, 700, 460, t, .55);
    g.restore();
    smokePlumes(g, t, 44, 460, 8);
    embers(g, t, 200, 47, 660);
    vg(g); grain(g, 77);
  };

  SCENES.rouen_after = function (g, t) {
    sky(g, [[0, '#26221f'], [.5, '#4b4137'], [1, '#7a6a55']]);
    roofs(g, 520, '#181513', 63, 22, 1.1);
    crowd(g, 690, '#0e0d0b', 35, 40, { scale: 1.1 });
    g.save(); g.fillStyle = '#0d0b0a';
    g.fillRect(540, 560, 200, 100);
    g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .25;
    fireGlow(g, 640, 610, 340, 180, t, .3);
    g.restore();
    embers(g, t, 40, 51, 640);
    fog(g, 560, .42, 'rgba(150,140,120,.5)');
    vg(g); grain(g, 79);
  };

  SCENES.orleans_wall = function (g, t) {
    sky(g, [[0, '#080a12'], [.5, '#101828'], [1, '#1c2431']]);
    stars(g, 190, 77, 340);
    moon(g, 300, 150, 30, .85);
    hills(g, 470, 30, '#080a0e', 23, 130);
    wallRun(g, 0, W, 560, 140, '#0a0c10');
    g.save(); g.globalAlpha = .5; fireGlow(g, 1000, 470, 420, 300, t, .4); g.restore();
    roofs(g, 558, '#080a0e', 19, 24, .85);
    embers(g, t, 60, 31, 560);
    fog(g, 540, .34, 'rgba(50,60,78,.6)');
    vg(g); grain(g, 52);
  };

  SCENES.machecoul_hall = function (g, t) {
    fill(g, '#0d0b0a', 0, 0, W, H);
    g.save();
    g.fillStyle = rg(g, 640, 300, 30, 560, [[0, 'rgba(60,40,26,.55)'], [1, 'rgba(0,0,0,0)']]);
    g.fillRect(0, 0, W, H); g.restore();
    arches(g, 700, 4, '#070606', { pillar: '#0c0a09' });
    g.save(); g.globalAlpha = .5;
    fill(g, '#241a16', 250, 200, 150, 330);
    fill(g, '#1e1a24', 900, 200, 150, 330);
    g.restore();
    candles(g, t, [[420, 560, 4], [860, 560, 4]]);
    vg(g); grain(g, 83);
  };

  SCENES.machecoul_chapel = function (g, t) {
    fill(g, '#080706', 0, 0, W, H);
    g.save();
    g.fillStyle = rg(g, 640, 380, 0, 480, [[0, 'rgba(255,200,130,.16)'], [1, 'rgba(0,0,0,0)']]);
    g.fillRect(0, 0, W, H); g.restore();
    arches(g, 690, 5, '#0a0908', { pillar: '#0d0c0a' });
    g.save(); g.fillStyle = '#151210';
    g.fillRect(560, 560, 160, 130); g.restore();
    candles(g, t, [[600, 545, 4], [640, 535, 5], [680, 545, 4], [420, 580, 3], [880, 580, 3]]);
    vg(g); grain(g, 89);
  };

  SCENES.machecoul_night = function (g, t) {
    sky(g, [[0, '#05060a'], [.5, '#0a0d14'], [1, '#12141a']]);
    stars(g, 170, 103, 320);
    moon(g, 900, 110, 24, .75);
    hills(g, 450, 26, '#06070a', 37, 150);
    tower(g, 140, 540, 110, 300, '#08090c', { roof: true, winColor: 'rgba(255,170,80,.5)' });
    tower(g, 280, 540, 70, 210, '#0a0b0e', { roof: true });
    wallRun(g, 60, 900, 542, 130, '#080a0d');
    tower(g, 860, 540, 96, 250, '#08090c', { roof: true });
    roofs(g, 540, '#07090c', 41, 20, .9);
    g.save(); g.globalAlpha = .4; fireGlow(g, 200, 460, 320, 240, t, .4); g.restore();
    fog(g, 540, .36, 'rgba(40,50,64,.6)');
    vg(g); grain(g, 97);
  };

  SCENES.orleans_theatre = function (g, t) {
    sky(g, [[0, '#0d0a08'], [.6, '#1a120c'], [1, '#100b08']]);
    g.save(); g.fillStyle = '#1c1611';
    g.fillRect(0, 500, W, 220); g.restore();
    g.save(); g.fillStyle = '#15100c';
    g.fillRect(120, 300, 1040, 26);
    for (let i = 0; i < 6; i++) g.fillRect(160 + i * 190, 326, 20, 190);
    g.restore();
    g.save(); g.fillStyle = '#0d0a08';
    g.fillRect(340, 380, 610, 140);
    for (let i = 0; i < 12; i++) g.fillRect(340 + i * 52, 366, 24, 20);
    g.restore();
    crowd(g, 700, '#0a0806', 71, 90, { scale: 1.2 });
    candles(g, t, [[200, 470, 5], [1080, 470, 5], [420, 440, 4], [860, 440, 4]]);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .16;
    g.fillStyle = rg(g, 640, 420, 20, 460, [[0, 'rgba(255,180,90,.6)'], [1, 'rgba(0,0,0,0)']]);
    g.fillRect(0, 0, W, H); g.restore();
    vg(g); grain(g, 101);
  };

  SCENES.trial_hall = function (g, t) {
    fill(g, '#0b0b0e', 0, 0, W, H);
    g.save();
    g.fillStyle = lg(g, 0, 0, 0, 560, [[0, '#1a1b22'], [1, '#0b0b0f']]);
    g.fillRect(0, 0, W, 560);
    g.restore();
    arches(g, 690, 5, '#07070a', { pillar: '#0c0c11' });
    g.save(); g.globalAlpha = .32; g.fillStyle = '#6a6f80';
    g.beginPath(); g.moveTo(580, 130); g.quadraticCurveTo(640, 40, 700, 130);
    g.lineTo(700, 200); g.lineTo(580, 200); g.closePath(); g.fill();
    g.restore();
    beams(g, 520, 150, '#c8d0e0', .09);
    g.save(); g.fillStyle = '#12121a';
    g.fillRect(180, 520, 240, 26); g.fillRect(200, 546, 20, 120); g.fillRect(380, 546, 20, 120);
    g.fillRect(880, 520, 240, 26); g.fillRect(900, 546, 20, 120); g.fillRect(1080, 546, 20, 120);
    g.restore();
    candles(g, t, [[240, 505, 4], [400, 505, 4], [960, 505, 4], [1080, 505, 4]]);
    crowd(g, 700, '#09090c', 81, 40, { scale: 1.15 });
    vg(g); grain(g, 103);
  };

  SCENES.cell = function (g, t) {
    fill(g, '#0a0908', 0, 0, W, H);
    g.save();
    g.fillStyle = rg(g, 980, 300, 10, 420, [[0, 'rgba(140,150,170,.16)'], [1, 'rgba(0,0,0,0)']]);
    g.fillRect(0, 0, W, H); g.restore();
    g.save(); g.fillStyle = '#20262e';
    g.fillRect(940, 120, 90, 110);
    g.fillStyle = '#0a0908';
    for (let i = 0; i < 4; i++) g.fillRect(940 + i * 24, 120, 6, 110);
    g.restore();
    g.save(); g.globalAlpha = .45; g.fillStyle = '#0e0d0c';
    g.fillRect(0, 500, W, 220); g.restore();
    g.save(); g.strokeStyle = 'rgba(255,255,255,.04)'; g.lineWidth = 2;
    for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, 520 + i * 18); g.lineTo(W, 520 + i * 18); g.stroke(); }
    g.restore();
    vg(g); grain(g, 107);
  };

  SCENES.road = function (g) {
    sky(g, [[0, '#4a5568'], [.5, '#8a8b83'], [1, '#b8ac93']]);
    hills(g, 420, 40, '#5c6158', 43, 160);
    hills(g, 470, 30, '#40443e', 47, 120);
    g.save(); g.fillStyle = '#6b6a5c';
    g.beginPath();
    g.moveTo(560, 720); g.lineTo(700, 720); g.lineTo(660, 470); g.lineTo(620, 470);
    g.closePath(); g.fill(); g.restore();
    roofs(g, 470, '#33352f', 53, 10, .7);
    g.save(); g.globalAlpha = .35; fill(g, '#7b7a68', 0, 560, W, 160); g.restore();
    vg(g); grain(g, 109);
  };

  SCENES.archive = function (g) {
    fill(g, '#14120f', 0, 0, W, H);
    g.save(); g.fillStyle = '#1b1815';
    for (let i = 0; i < 5; i++) g.fillRect(60 + i * 250, 90, 200, 420);
    g.restore();
    g.save(); g.globalAlpha = .5; g.fillStyle = '#2a241c';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) g.fillRect(70 + i * 250, 110 + j * 56, 180, 40);
    g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .45;
    g.fillStyle = rg(g, 640, 470, 20, 380, [[0, 'rgba(255,214,150,.55)'], [1, 'rgba(0,0,0,0)']]);
    g.fillRect(0, 0, W, H); g.restore();
    g.save(); g.fillStyle = '#0d0b09'; g.fillRect(280, 520, 720, 26); g.restore();
    g.save(); g.fillStyle = '#d8cdb2'; g.globalAlpha = .72;
    g.fillRect(520, 476, 240, 44);
    g.fillStyle = '#8b8171'; g.globalAlpha = .45;
    for (let i = 0; i < 5; i++) g.fillRect(536, 486 + i * 7, 206, 2);
    g.restore();
    vg(g); grain(g, 113);
  };

  SCENES.fire_abstract = function (g, t) {
    fill(g, '#050302', 0, 0, W, H);
    fireGlow(g, 640, 620, 1000, 700, t, 1);
    embers(g, t, 260, 7, 720);
    vg(g); grain(g, 127);
  };

  SCENES.black = function (g) {
    fill(g, '#050403', 0, 0, W, H);
  };

  SCENES.white_ash = function (g, t) {
    sky(g, [[0, '#3a3733'], [.6, '#6b655c'], [1, '#8f887c']]);
    roofs(g, 540, '#2a2724', 67, 18, 1);
    g.save(); g.globalAlpha = .45; fill(g, '#4a4640', 0, 600, W, 120); g.restore();
    for (let i = 0; i < 120; i++) {
      const x = (i * 137 + Math.sin(t * .4 + i) * 40) % W;
      const y = (i * 71 + t * 18) % H;
      g.globalAlpha = .16;
      g.fillStyle = '#d8d2c4'; g.fillRect(x, y, 2, 2);
    }
    g.globalAlpha = 1;
    vg(g); grain(g, 131);
  };

  /* ================= 运行时 ================= */
  let ctx = null, curId = null, curT0 = 0, raf = 0, imgMode = false, img = null;

  function paint(t) {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    if (imgMode && img && img.complete) {
      const r = Math.max(W / img.width, H / img.height);
      const w = img.width * r, h = img.height * r;
      ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
      return;
    }
    const fn = SCENES[curId] || SCENES.black;
    fn(ctx, t);
  }

  function loop(now) {
    const t = (now - curT0) / 1000;
    paint(t);
    raf = requestAnimationFrame(loop);
  }

  /* 位图背景开关：把图片放到 assets/bg/<场景id>.jpg|png，再把 window.ART_BITMAPS 设为 true，
     就会用真实图片覆盖程序化绘制。默认关闭 —— 线上部署时不会为每个场景发 404 探测请求。 */
  function useBitmap() {
    return (typeof window !== 'undefined') && window.ART_BITMAPS === true;
  }

  function setScene(id) {
    curId = id || 'black';
    curT0 = performance.now();
    imgMode = false;
    img = null;
    if (useBitmap()) {
      const paths = ['assets/bg/' + curId + '.jpg', 'assets/bg/' + curId + '.png'];
      (function attempt(i) {
        if (i >= paths.length) return;
        const im = new Image();
        im.onload = function () {
          if (curId !== id) return;
          img = im; imgMode = true; paint(0);
        };
        im.onerror = function () { attempt(i + 1); };
        im.src = paths[i];
      })(0);
    }
    paint(0);
  }

  function bind(canvas) {
    ctx = canvas.getContext('2d');
    if (raf) cancelAnimationFrame(raf);
    curT0 = performance.now();
    raf = requestAnimationFrame(loop);
  }

  function drawSprite(canvas, kind) {
    const g = canvas.getContext('2d');
    g.clearRect(0, 0, canvas.width, canvas.height);

    // 脚下落影
    g.save();
    g.fillStyle = rg(g, 230, 714, 10, 156, [[0, 'rgba(0,0,0,.62)'], [1, 'rgba(0,0,0,0)']]);
    g.beginPath(); g.ellipse(230, 714, 156, 26, 0, 0, 7); g.fill();
    g.restore();

    if (kind === 'crowd') crowdFigure(g);
    else figure(g, kind);

    // 整张纸的颗粒：让立绘和背景像是同一张纸上剪下来的
    g.save();
    g.globalAlpha = .035;
    const r = rng(202);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() > .5 ? '#fff' : '#000';
      g.fillRect(r() * 460, r() * 720, 1.4, 1.4);
    }
    g.restore();
  }

  return { bind, setScene, drawSprite, hasScene: id => !!SCENES[id], scenes: SCENES };

})();

