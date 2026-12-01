/* ==========================================================
   boot.js — 启动收尾
   engine.js 已在 window.load 时调用 VN.boot()；
   这里只做环境检查与提示，不改变流程。
   ========================================================== */
(function () {
  if (typeof window.VN === 'undefined') {
    document.body.innerHTML =
      '<pre style="color:#c00;font:14px/1.7 Consolas,monospace;padding:24px">' +
      'Le moteur n’a pas pu se charger.\n' +
      '引擎未能加载。\n\n' +
      'Vérifiez l’arborescence / 请检查目录结构：\n' +
      '  index.html\n  css/vn.css\n  js/art.js\n  js/engine.js\n  js/boot.js\n  js/story/*.js\n\n' +
      '(Si vous ouvrez le fichier directement en file://, vérifiez que tous les fichiers de js/story/ sont enregistrés.)\n' +
      '（如果是以 file:// 直接打开，请确认 js/story/ 下的文件都已保存。）</pre>';
    return;
  }

  window.addEventListener('load', function () {
    const need = ['prologue', 'chinon_1', 'chinon_2', 'chinon_3', 'orleans_1', 'orleans_2',
      'orleans_3', 'reims_1', 'reims_2', 'compiegne_1', 'compiegne_2', 'rouen_1',
      'rouen_2', 'void_1', 'void_2', 'void_3', 'ferron', 'trial_1', 'trial_2',
      'chapel_last', 'route_clear_pre', 'route_clear_trial', 'route_clear_end',
      'route_clear_coda', 'route_damned_pre', 'route_damned_end',
      'route_damned_coda_confession', 'route_damned_coda_bluebeard'];
    const needEnd = ['end_bluebeard', 'end_confession', 'end_vindicated', 'end_ash'];
    const missing = [];
    need.forEach(id => { if (!window.SCENES || !window.SCENES[id]) missing.push(id); });
    needEnd.forEach(id => { if (!window.ENDINGS || !window.ENDINGS[id]) missing.push('Fin : ' + id); });

    if (missing.length) {
      console.warn('[Cendre et étendard] Scènes/fins manquantes : ', missing.join(', '));
    } else {
      console.log('[Cendre et étendard] Scénario chargé : ' + Object.keys(window.SCENES).length + ' scènes, ' +
        Object.keys(window.ENDINGS || {}).length + ' fins.');
    }
  });
})();
