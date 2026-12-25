/* c6-fuels-food/coal-stove: an outdoor coal stove with three air vents. For each vent the child predicts flame and smoke, sees what happens,
 * then decides what the grown-up should do with the vent.
 * - Only the first answers count, and both must be right. A missed vent stays closed until ANOTHER vent is right on the first try;
 *   when every vent left was missed, they open again as soon as the child leaves the vent, so nobody gets stuck.
 * - Before the prediction the picture shows only the vent. Coming back or "Back to the first vent" clears nothing.
 * - No temperatures or amounts are made up. No vent is ever called safe: burning coal gives off carbon monoxide at every setting.
 * Pure model: KL.widgets['c6-fuels-food/coal-stove'].model (no DOM). Drawings and texts are self-made.
 */
(function (root) {
  'use strict';
  var KL = root.KL, INK = '#1e293b';
  function w(vi, en) { return { vi: vi, en: en }; }

  var PREDS = {
    smoke: w('Lửa yếu, khói nhiều', 'Weak flame, much smoke'),
    steady: w('Lửa đều, khói ít', 'Even flame, little smoke'),
    waste: w('Lửa mạnh, than hết nhanh', 'Fierce flame, coal soon gone')
  };
  var FIXES = { open: w('Mở cửa gió thêm', 'Open the vent more'), keep: w('Giữ nguyên', 'Leave it'), close: w('Khép cửa gió bớt', 'Close it a little') };
  var LEVELS = ['low', 'good', 'excess'];
  var DATA = {
    low: { name: w('Cửa gió nhỏ', 'Small vent'), predKey: 'smoke', fixKey: 'open', complete: false, preds: ['steady', 'smoke', 'waste'], fixes: ['open', 'close', 'keep'],
      see: w('Con thấy lửa yếu và khói nhiều: không khí vào ít nên than cháy không hết.', 'You see a weak flame and much smoke: little air gets in, so the coal does not burn fully.'),
      wrong: { close: w('Khép thêm thì không khí vào còn ít hơn nữa.', 'Closing it lets in even less air.'), keep: w('Giữ nguyên thì bếp vẫn khói và tốn than.', 'Left alone, the stove goes on smoking and wasting coal.') },
      good: w('Thêm không khí thì than cháy tốt hơn, bớt khói.', 'With more air the coal burns better and smokes less.') },
    good: { name: w('Cửa gió vừa', 'Medium vent'), predKey: 'steady', fixKey: 'keep', complete: true, preds: ['waste', 'smoke', 'steady'], fixes: ['keep', 'open', 'close'],
      see: w('Con thấy lửa đều và khói ít: không khí vào vừa đủ cho than cháy.', 'You see an even flame and little smoke: enough air gets in for the coal.'),
      wrong: { open: w('Mở thêm thì gió cuốn nhiệt đi, than hết nhanh hơn.', 'Opening it more lets the wind carry heat away and uses coal faster.'), close: w('Khép bớt thì than thiếu không khí và bếp lại khói.', 'Closing it starves the coal of air, and the smoke comes back.') },
      good: w('Bếp đang cháy đều. Vẫn để bếp ngoài trời, vì than cháy luôn sinh khí độc.', 'The stove burns evenly. Keep it outdoors all the same: burning coal always gives off poisonous gas.') },
    excess: { name: w('Cửa gió rất rộng', 'Very wide vent'), predKey: 'waste', fixKey: 'close', complete: true, preds: ['waste', 'steady', 'smoke'], fixes: ['keep', 'close', 'open'],
      see: w('Con thấy lửa mạnh, than vơi nhanh: gió lùa vào nhiều và cuốn bớt nhiệt đi.', 'You see a fierce flame and the coal shrinking fast: a strong draught carries heat away.'),
      wrong: { open: w('Mở thêm thì gió càng cuốn nhiều nhiệt đi.', 'Opening it more lets the wind carry off even more heat.'), keep: w('Giữ nguyên thì than vẫn hết nhanh mà nồi không nóng hơn mấy.', 'Left alone, the coal still goes fast and the pot gains little.') },
      good: w('Bớt gió thì nhiệt ở lại dưới đáy nồi nhiều hơn.', 'With less draught, more heat stays under the pot.') }
  };
  var DANGER = w('Bếp ở ngoài sân, người lớn trông. Mức gió nào thì than cháy cũng sinh khí độc carbon monoxide.', 'The stove is in the yard with a grown-up. At every vent setting, burning coal gives off the poisonous gas carbon monoxide.');

  function burnState(air) {
    var id = air === 0 ? 'low' : air === 1 ? 'good' : air === 2 ? 'excess' : air, d = DATA[id];
    return d ? { level: id, complete: d.complete, predKey: d.predKey, fixKey: d.fixKey, title: d.name, note: d.see } : null;
  }
  function choices(level, step) { return DATA[level][step === 'pred' ? 'preds' : 'fixes']; }
  function answer(level, step) { return DATA[level][step === 'pred' ? 'predKey' : 'fixKey']; }

  /* ---------- state ---------- */
  function createState() { return { at: 0, pred: {}, fix: {}, ok: {}, lock: {}, again: false }; }
  function stepOf(s) { var id = LEVELS[s.at]; return s.pred[id] === DATA[id].predKey ? 'fix' : 'pred'; }
  function reopen(s) { Object.keys(s.lock).forEach(function (k) { delete s.pred[k]; delete s.fix[k]; }); s.lock = {}; s.again = false; }
  function choose(s, idx) { if (idx === s.at) return; if (s.again) reopen(s); s.at = idx; }
  function nextIdx(s) {
    for (var k = 1; k < LEVELS.length; k++) {
      var i = (s.at + k) % LEVELS.length, id = LEVELS[i];
      if (!s.ok[id] && (!s.lock[id] || s.again)) return i;
    }
    return (s.at + 1) % LEVELS.length;
  }
  function guess(s, step, value) {
    var id = LEVELS[s.at];
    if (s.ok[id] || s.lock[id] || s[step][id] !== undefined || (step === 'fix' && stepOf(s) !== 'fix')) return false;
    s[step][id] = value;
    if (value !== answer(id, step)) {
      s.lock[id] = true;
      s.again = LEVELS.every(function (k) { return s.ok[k] || s.lock[k]; });
    } else if (step === 'fix') { s.ok[id] = true; reopen(s); }
    return true;
  }
  function tasksDone(s) { return [['low', 'test-low'], ['good', 'test-good']].filter(function (t) { return s.ok[t[0]]; }).map(function (t) { return t[1]; }); }

  /* ---------- picture (400 x 230): a yard, the stove, the pot; flame and smoke only after the prediction ---------- */
  function P(d, fill, edge, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, fill, edge, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function flame(x, y, high, wide) { return P('M' + (x - wide) + ',' + y + ' Q' + (x - wide * 1.2) + ',' + (y - high * 0.6) + ' ' + x + ',' + (y - high) + ' Q' + (x + wide * 1.2) + ',' + (y - high * 0.6) + ' ' + (x + wide) + ',' + y + ' Z', '#f97316', '#c2410c', 2) + P('M' + (x - wide / 2) + ',' + y + ' Q' + (x - wide / 2) + ',' + (y - high * 0.4) + ' ' + x + ',' + (y - high * 0.6) + ' Q' + (x + wide / 2) + ',' + (y - high * 0.4) + ' ' + (x + wide / 2) + ',' + y + ' Z', '#fde047'); }
  var VENT = { low: 10, good: 34, excess: 72 };
  function renderSvg(level, shown) {
    var half = VENT[level] / 2, s = '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="230" rx="12" fill="#e0f2fe"/><path d="M0,184 L400,184 L400,230 L0,230 Z" fill="#bbf7d0"/>';
    s += C(40, 38, 17, '#fde047', '#f59e0b') + P('M334,186 L334,140 L346,140 L346,186 Z', '#92400e') + C(340, 116, 34, '#4ade80', '#15803d') + C(316, 134, 20, '#4ade80', '#15803d') + C(364, 134, 20, '#4ade80', '#15803d');
    // pot on three stands, stove, coal, vent
    if (shown) {
      if (level === 'low') s += [[120, 92, 12], [106, 66, 16], [126, 38, 19], [286, 84, 12], [292, 54, 16], [270, 26, 17]].map(function (c) { return '<circle class="smoke" cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#64748b" fill-opacity="0.8"/>'; }).join('') + flame(200, 128, 18, 9);
      else if (level === 'good') s += '<circle class="smoke" cx="282" cy="66" r="8" fill="#cbd5e1"/>' + flame(172, 128, 30, 11) + flame(200, 128, 34, 12) + flame(228, 128, 30, 11);
      else s += '<circle class="smoke" cx="284" cy="60" r="8" fill="#cbd5e1"/>' + flame(140, 128, 60, 14) + flame(170, 128, 36, 12) + flame(200, 128, 36, 12) + flame(230, 128, 36, 12) + flame(260, 128, 60, 14);
    }
    s += P('M152,54 L248,54 L242,92 L158,92 Z', '#cbd5e1', '#475569') + P('M146,50 L254,50 M200,40 L200,48 M136,64 L150,64 M250,64 L264,64', null, '#475569', 6) + P('M152,94 L146,128 M248,94 L254,128', null, '#475569', 5);
    (level === 'excess' && shown ? [172, 200, 228] : [144, 172, 200, 228, 256]).forEach(function (x) { s += '<circle class="coal" cx="' + x + '" cy="128" r="13" fill="' + (shown ? '#7f1d1d' : '#334155') + '" stroke="#0f172a" stroke-width="2"/>'; });
    s += P('M124,130 L276,130 L262,202 L138,202 Z', '#d6a67c', '#7c2d12') + '<rect class="vent" data-open="' + VENT[level] + '" x="' + (200 - half) + '" y="164" width="' + VENT[level] + '" height="24" rx="3" fill="#1c1917"/>' + P('M160,160 L240,160 M160,192 L240,192', null, '#7c2d12', 3);
    if (shown && level === 'excess') s += P('M286,176 L312,166 M288,186 L316,180', null, '#0369a1', 4);
    if (!shown) s += C(90, 96, 24, '#ffffff', '#1d4ed8') + '<text x="90" y="106" text-anchor="middle" font-size="30" font-weight="800" fill="#1d4ed8">?</text>';
    return s + '</svg>';
  }

  /* ---------- words, always worked out from the state ---------- */
  function message(s) {
    var id = LEVELS[s.at], d = DATA[id], p = s.pred[id], f = s.fix[id];
    if (p === undefined) return { tone: '', vi: 'Con nhìn cửa gió rồi đoán trước ngọn lửa và khói.', en: 'Look at the vent, then predict the flame and the smoke.' };
    var more = s.again ? w(' Các mức làm sai sẽ mở lại khi con sang mức khác.', ' The missed vents open again when you move on.') : w(' Con làm đúng một mức khác rồi quay lại.', ' Get another vent right, then come back.');
    if (p !== d.predKey) return { tone: 'warn', vi: 'Khác con đoán. ' + d.see.vi + more.vi, en: 'Not what you predicted. ' + d.see.en + more.en };
    if (f === undefined) return { tone: 'ok', vi: 'Con đoán đúng. ' + d.see.vi, en: 'Your prediction was right. ' + d.see.en };
    if (f !== d.fixKey) return { tone: 'warn', vi: d.wrong[f].vi + more.vi, en: d.wrong[f].en + more.en };
    return { tone: 'ok', vi: 'Hợp lí. ' + d.good.vi, en: 'Good choice. ' + d.good.en };
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('c6-ff-stove',
      '.c6ff [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;border:1px solid #cbd5e1;border-radius:12px}' +
      '.c6ff .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.c6ff .wk-label{display:block;margin-top:8px}.c6ff .wk-seg button,.c6ff .wk-btn{min-height:44px;min-width:44px}' +
      '.c6ff .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.c6ff .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.c6ff .wk-seg button:disabled{cursor:default;opacity:.6}.c6ff .wk-seg button[aria-pressed="true"]:disabled{opacity:1}' +
      '.c6ff .wk-seg button.hit{background:#dcfce7;color:#14532d;border-color:#15803d}' +
      '.c6ff [data-role="msg"].ok{background:#dcfce7;color:#14532d}.c6ff [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.c6ff [data-role="msg"] .en{color:#334155}');
    var levelRow = h('div.wk-seg', { role: 'group', 'data-role': 'levels' });
    var pic = h('div', { 'data-role': 'picture' });
    var rows = { pred: h('div.wk-seg', { role: 'group', 'data-role': 'preds' }), fix: h('div.wk-seg', { role: 'group', 'data-role': 'fixes' }) };
    var fixBox = h('div', { 'data-role': 'fix-step' }, [h('div.wk-label', null, bi(w('Bước 2. Người lớn nên làm gì với cửa gió?', 'Step 2. What should the grown-up do with the vent?'))), rows.fix]);
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    function focus(el) { if (el && el.focus) el.focus({ preventScroll: true }); }
    function open(step) { return Array.prototype.filter.call(rows[step].children, function (b) { return !b.disabled; })[0]; }
    function go(idx) { choose(state, idx); render(); }
    var next = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { go(nextIdx(state)); focus(open(stepOf(state)) || next); } }, bi(w('Mức gió khác', 'Another vent')));
    var first = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { go(0); } }, bi(w('Về mức đầu', 'Back to the first')));
    LEVELS.forEach(function (k, i) { levelRow.appendChild(h('button', { type: 'button', 'data-role': 'air-' + k, onclick: function () { go(i); } })); });
    host.appendChild(h('div.c6ff', null, [h('div.wk-value', { 'data-role': 'danger' }, bi(DANGER)), h('div.wk-row', null, [levelRow]), pic, h('div.wk-label', null, bi(w('Bước 1. Con đoán bếp sẽ cháy thế nào?', 'Step 1. How will the stove burn?'))), rows.pred, fixBox, msg, h('div.wk-row', null, [next, first])]));

    function render() {
      var id = LEVELS[state.at];
      Array.prototype.forEach.call(levelRow.children, function (b, i) {
        var k = LEVELS[i], mark = state.ok[k] ? ' ✓' : state.lock[k] && !(state.again && i !== state.at) ? ' ✗' : '';
        clear(b).appendChild(bi({ vi: DATA[k].name.vi + mark, en: DATA[k].name.en + mark }));
        b.setAttribute('aria-pressed', String(i === state.at));
      });
      pic.innerHTML = renderSvg(id, state.pred[id] !== undefined);
      ['pred', 'fix'].forEach(function (step) {
        var g = state[step][id]; clear(rows[step]);
        choices(id, step).forEach(function (v) {
          rows[step].appendChild(h('button' + (g === v && g === answer(id, step) ? '.hit' : ''), { type: 'button', 'data-role': step + '-' + v, 'aria-pressed': String(g === v), disabled: g !== undefined || !!state.lock[id], onclick: function () {
            if (!guess(state, step, v)) return;
            tasksDone(state).forEach(function (t) { if (ctx && ctx.done) ctx.done(t); });
            render();
            focus(open(stepOf(state)) || next);
          } }, bi(step === 'pred' ? PREDS[v] : FIXES[v])));
        });
      });
      fixBox.hidden = stepOf(state) !== 'fix';
      var t = message(state);
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg).appendChild(bi({ vi: t.vi, en: t.en }));
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = { LEVELS: LEVELS, DATA: DATA, PREDS: PREDS, FIXES: FIXES, DANGER: DANGER, VENT: VENT, burnState: burnState, choices: choices, answer: answer, createState: createState, stepOf: stepOf, choose: choose, nextIdx: nextIdx, guess: guess, tasksDone: tasksDone, message: message, renderSvg: renderSvg };
  KL.registerWidget('c6-fuels-food/coal-stove', mount);
})(typeof window !== 'undefined' ? window : globalThis);
