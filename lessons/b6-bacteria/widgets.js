/* b6-bacteria/preserve-food: five foods left for a day. For each one the child predicts what the bacteria do, sees it, then chooses the reason.
 * - Only the first answers count, and both must be right. A missed food stays closed until ANOTHER food is right on the first try;
 *   when every food left was missed, they open again as soon as the child leaves the food, so nobody gets stuck.
 * - Before the prediction the second dish shows only "?". Coming back or "Back to the first" clears nothing.
 * - The dots are a sketch, not a count. Cold, drying, salt and sugar slow bacteria down; they do not kill them all.
 * Sources (2026-12-25): https://www.cdc.gov/food-safety/prevention/index.html ; low water, salt and sugar (search extracts):
 *   https://hgic.clemson.edu/available-moisture-in-foods/
 * Pure model: KL.widgets['b6-bacteria/preserve-food'].model (no DOM). Drawings and texts are self-made.
 */
(function (root) {
  'use strict';
  var KL = root.KL, INK = '#1e293b';
  function w(vi, en) { return { vi: vi, en: en }; }

  var PREDS = { many: w('Tăng lên rất nhiều', 'Grow to very many'), slow: w('Tăng rất chậm', 'Grow very slowly'), dead: w('Chết hết', 'All die') };
  var WHYS = { good: w('Vì ấm và có đủ nước', 'It is warm and moist'), cold: w('Vì quá lạnh', 'It is too cold'), thirst: w('Vì thiếu nước', 'Water is short') };
  var ORDER = ['warmOpen', 'fridge', 'dry', 'salt', 'sugar'];
  var DATA = {
    warmOpen: { slows: false, name: w('Cá để trên bàn', 'Fish on the table'), scene: w('Cá tươi để trên bàn, trời nóng.', 'Fresh fish left on the table on a hot day.'), predKey: 'many', whyKey: 'good', preds: ['slow', 'many', 'dead'], whys: ['cold', 'thirst', 'good'],
      see: w('Vi khuẩn tăng lên rất nhiều, cá sắp ôi.', 'The bacteria grow to very many; the fish will soon spoil.'), wrong: { cold: w('Trời đang nóng cơ mà.', 'But it is a hot day.'), thirst: w('Cá tươi còn rất nhiều nước.', 'Fresh fish holds plenty of water.') },
      why: w('Ấm và đủ nước là lúc vi khuẩn sinh sôi nhanh.', 'Warmth and water let bacteria multiply fast.') },
    fridge: { slows: true, name: w('Cá trong tủ lạnh', 'Fish in the fridge'), scene: w('Cá tươi cất trong ngăn mát tủ lạnh.', 'Fresh fish kept in the fridge.'), predKey: 'slow', whyKey: 'cold', preds: ['dead', 'many', 'slow'], whys: ['cold', 'good', 'thirst'],
      see: w('Vi khuẩn tăng rất chậm, nhưng không chết hết.', 'The bacteria grow very slowly, but they do not all die.'), wrong: { good: w('Trong tủ lạnh có ấm không?', 'Is it warm inside a fridge?'), thirst: w('Cá tươi trong tủ vẫn còn ướt.', 'Fresh fish in the fridge is still wet.') },
      why: w('Lạnh làm vi khuẩn chậm lại. Lấy cá ra chỗ nóng thì chúng lại tăng nhanh.', 'Cold slows bacteria. Back in the warm, they speed up again.') },
    dry: { slows: true, name: w('Cá phơi khô', 'Dried fish'), scene: w('Cá đã phơi thật khô, treo chỗ ấm.', 'Fish dried right through, hung in a warm place.'), predKey: 'slow', whyKey: 'thirst', preds: ['many', 'slow', 'dead'], whys: ['good', 'thirst', 'cold'],
      see: w('Vi khuẩn tăng rất chậm, nhưng không chết hết.', 'The bacteria grow very slowly, but they do not all die.'), wrong: { good: w('Chỗ treo thì ấm. Còn cá thì sao, còn ướt không?', 'The place is warm. But is the fish still wet?'), cold: w('Con đọc lại chỗ treo cá: nóng hay lạnh?', 'Read again where the fish hangs: warm or cold?') },
      why: w('Vi khuẩn cần nước. Cá khô bị ẩm trở lại thì vẫn hỏng.', 'Bacteria need water. Dried fish that gets damp can still spoil.') },
    salt: { slows: true, name: w('Cá ướp muối', 'Salted fish'), scene: w('Cá ướp thật nhiều muối trong hũ, để trong bếp ấm.', 'Fish packed in plenty of salt, kept in a warm kitchen.'), predKey: 'slow', whyKey: 'thirst', preds: ['slow', 'dead', 'many'], whys: ['thirst', 'cold', 'good'],
      see: w('Vi khuẩn tăng rất chậm, nhưng không chết hết.', 'The bacteria grow very slowly, but they do not all die.'), wrong: { good: w('Bếp ấm thật. Vậy muối đã lấy đi thứ gì của cá?', 'The kitchen is warm. So what did the salt take from the fish?'), cold: w('Hũ cá để trong bếp ấm cơ mà.', 'But the jar stands in a warm kitchen.') },
      why: w('Muối giữ lấy nước, vi khuẩn không còn đủ nước để dùng.', 'Salt holds the water, so the bacteria cannot get enough.') },
    sugar: { slows: true, name: w('Mứt dâu', 'Strawberry jam'), scene: w('Mứt dâu rất nhiều đường, đậy kín, để trong bếp ấm.', 'Jam with plenty of sugar, closed, in a warm kitchen.'), predKey: 'slow', whyKey: 'thirst', preds: ['many', 'dead', 'slow'], whys: ['cold', 'good', 'thirst'],
      see: w('Vi khuẩn tăng rất chậm, nhưng không chết hết.', 'The bacteria grow very slowly, but they do not all die.'), wrong: { good: w('Bếp ấm thật. Nhưng nước trong mứt đang bị thứ gì giữ lại?', 'The kitchen is warm. But what holds the water in the jam?'), cold: w('Lọ mứt để trong bếp ấm cơ mà.', 'But the jar stands in a warm kitchen.') },
      why: w('Thật nhiều đường cũng giữ lấy nước như muối.', 'A lot of sugar holds water just as salt does.') }
  };
  var NOTE = w('Các chấm chỉ là hình minh hoạ, không phải số đếm thật.', 'The dots are only a sketch, not a real count.');

  function slowsGrowth(k) { var d = Object.prototype.hasOwnProperty.call(DATA, k) ? DATA[k] : null; return d ? { method: k, slows: d.slows, why: d.why } : null; }
  function choices(k, step) { return DATA[k][step === 'pred' ? 'preds' : 'whys']; }
  function answer(k, step) { return DATA[k][step === 'pred' ? 'predKey' : 'whyKey']; }

  /* ---------- state ---------- */
  function createState() { return { at: 0, pred: {}, why: {}, ok: {}, lock: {}, again: false }; }
  function stepOf(s) { var id = ORDER[s.at]; return s.pred[id] === DATA[id].predKey ? 'why' : 'pred'; }
  function reopen(s) { Object.keys(s.lock).forEach(function (k) { delete s.pred[k]; delete s.why[k]; }); s.lock = {}; s.again = false; }
  function choose(s, idx) { if (idx === s.at) return; if (s.again) reopen(s); s.at = idx; }
  function nextIdx(s) {
    for (var k = 1; k < ORDER.length; k++) { var i = (s.at + k) % ORDER.length, id = ORDER[i]; if (!s.ok[id] && (!s.lock[id] || s.again)) return i; }
    return (s.at + 1) % ORDER.length;
  }
  function guess(s, step, value) {
    var id = ORDER[s.at];
    if (s.ok[id] || s.lock[id] || s[step][id] !== undefined || (step === 'why' && stepOf(s) !== 'why')) return false;
    s[step][id] = value;
    if (value !== answer(id, step)) { s.lock[id] = true; s.again = ORDER.every(function (k) { return s.ok[k] || s.lock[k]; }); }
    else if (step === 'why') { s.ok[id] = true; reopen(s); }
    return true;
  }
  function tasksDone(s) {
    var t = [];
    if (ORDER.some(function (k) { return s.ok[k] && DATA[k].slows; })) t.push('try-preserve');
    if (s.ok.fridge && s.ok.dry && s.ok.salt) t.push('try-all-three');
    return t;
  }

  /* ---------- picture (400 x 206): the food, a dish at first, a dish the next day ---------- */
  function P(d, fill, edge, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, fill, edge, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function T(x, y, vi, en) { return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + vi + '</text><text class="en" x="' + x + '" y="' + (y + 25) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">' + en + '</text></g>'; }
  function fish(x, y, k, turn, col) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ') scale(' + k + ')">' + P('M-32,0 Q-4,-24 22,0 L38,-14 L38,14 L22,0 Q-4,24 -32,0 Z', col || '#cbd5e1', '#475569') + C(-18, -3, 2.5, INK) + '</g>'; }
  var SCENE = {
    warmOpen: function () { return C(32, 34, 13, '#fde047', '#f59e0b') + P('M32,10 L32,15 M8,34 L13,34 M50,16 L46,20 M14,16 L18,20 M50,52 L46,48 M14,52 L18,48', null, '#f59e0b') + '<ellipse cx="80" cy="104" rx="52" ry="12" fill="#ffffff" stroke="#475569" stroke-width="3"/>' + fish(78, 92, 1) + P('M12,122 L148,122 M28,124 L28,144 M132,124 L132,144', null, '#92400e', 6); },
    fridge: function () { return P('M34,10 L126,10 L126,144 L34,144 Z', '#f1f5f9', '#475569') + P('M42,18 L118,18 L118,136 L42,136 Z', '#e0f2fe', '#7dd3fc') + P('M42,100 L118,100', null, '#64748b') + fish(80, 80, 0.85) + P('M80,26 L80,54 M68,33 L92,47 M92,33 L68,47', null, '#0284c7'); },
    dry: function () { return P('M12,24 L148,24', null, '#92400e', 5) + [44, 80, 116].map(function (x) { return P('M' + x + ',24 L' + x + ',46', null, '#64748b', 2) + fish(x, 82, 0.95, 90, '#e7c9a0'); }).join(''); },
    salt: function () { return P('M36,34 L124,34 L130,142 L30,142 Z', '#ffffff', '#475569') + P('M30,16 L130,16 L130,34 L30,34 Z', '#a16207', '#78350f') + fish(80, 70, 0.95) + fish(80, 110, 0.95) + [[48, 48], [66, 46], [92, 46], [112, 50], [44, 90], [62, 90], [96, 90], [116, 90], [46, 130], [70, 132], [96, 132], [114, 130]].map(function (d) { return P('M' + d[0] + ',' + d[1] + ' h5 v5 h-5 Z', '#ffffff', '#64748b', 1.5); }).join(''); },
    sugar: function () { return P('M40,34 L120,34 Q132,44 132,60 L132,142 L28,142 L28,60 Q28,44 40,34 Z', '#fecdd3', '#475569') + P('M30,66 L130,66 L130,140 L30,140 Z', '#e11d48') + P('M36,14 L124,14 L124,34 L36,34 Z', '#fde047', '#a16207') + [[58, 100], [100, 108]].map(function (d) { return P('M' + d[0] + ',' + (d[1] + 18) + ' Q' + (d[0] - 20) + ',' + (d[1] - 4) + ' ' + d[0] + ',' + (d[1] - 10) + ' Q' + (d[0] + 20) + ',' + (d[1] - 4) + ' ' + d[0] + ',' + (d[1] + 18) + ' Z', '#fb7185', '#ffe4e6', 2); }).join(''); }
  };
  var SPOTS = [[-20, -14], [14, -20], [4, 16], [-26, 10], [26, 6], [-4, -28], [-6, 0], [18, 26], [-16, 28], [30, -14], [-34, -4], [12, 2], [-10, 14], [-14, -36], [4, 36], [34, 18], [22, -34], [-32, 24]];
  function dish(x, n, cls) { return C(x, 78, 52, '#ffffff', '#64748b', 4) + SPOTS.slice(0, n).map(function (d) { return '<circle class="' + cls + '" cx="' + (x + d[0]) + '" cy="' + (78 + d[1]) + '" r="5" fill="#15803d"/>'; }).join(''); }
  function renderSvg(k, shown) {
    var d = DATA[k] || DATA.warmOpen, s = '<svg viewBox="0 0 400 206" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="206" rx="12" fill="#f8fafc"/>' + SCENE[DATA[k] ? k : 'warmOpen']();
    s += dish(218, 3, 'before') + dish(340, shown ? (d.slows ? 4 : 18) : 0, 'after');
    if (!shown) s += '<text x="340" y="90" text-anchor="middle" font-size="34" font-weight="800" fill="#1d4ed8">?</text>';
    return s + T(218, 160, 'lúc đầu', 'at first') + T(340, 160, 'hôm sau', 'next day') + '</svg>';
  }

  /* ---------- words, always worked out from the state ---------- */
  function message(s) {
    var id = ORDER[s.at], d = DATA[id], p = s.pred[id], f = s.why[id];
    if (p === undefined) return { tone: '', vi: 'Con đọc món ăn rồi đoán trước vi khuẩn sẽ thế nào.', en: 'Read about the food, then predict what the bacteria will do.' };
    var more = s.again ? w(' Các món làm sai sẽ mở lại khi con sang món khác.', ' The missed foods open again when you move on.') : w(' Con làm đúng một món khác rồi quay lại.', ' Get another food right, then come back.');
    if (p !== d.predKey) return { tone: 'warn', vi: 'Khác con đoán. ' + d.see.vi + more.vi, en: 'Not what you predicted. ' + d.see.en + more.en };
    if (f === undefined) return { tone: 'ok', vi: 'Con đoán đúng. ' + d.see.vi, en: 'Your prediction was right. ' + d.see.en };
    if (f !== d.whyKey) return { tone: 'warn', vi: d.wrong[f].vi + more.vi, en: d.wrong[f].en + more.en };
    return { tone: 'ok', vi: 'Đúng lí do. ' + d.why.vi, en: 'That is the reason. ' + d.why.en };
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('b6-ba-keep',
      '.b6ba-wrap [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;border:1px solid #cbd5e1;border-radius:12px}' +
      '.b6ba-wrap .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.b6ba-wrap .wk-label{display:block;margin-top:8px}.b6ba-wrap .wk-seg button,.b6ba-wrap .wk-btn{min-height:44px;min-width:44px}' +
      '.b6ba-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.b6ba-wrap .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.b6ba-wrap .wk-seg button:disabled{cursor:default;opacity:.6}.b6ba-wrap .wk-seg button[aria-pressed="true"]:disabled{opacity:1}' +
      '.b6ba-wrap .wk-seg button.hit{background:#dcfce7;color:#14532d;border-color:#15803d}' +
      '.b6ba-wrap [data-role="msg"].ok{background:#dcfce7;color:#14532d}.b6ba-wrap [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.b6ba-wrap [data-role="msg"] .en{color:#334155}');
    var foodRow = h('div.wk-seg', { role: 'group', 'data-role': 'methods' });
    var scene = h('div.wk-value', { 'data-role': 'scene' }), pic = h('div', { 'data-role': 'picture' });
    var rows = { pred: h('div.wk-seg', { role: 'group', 'data-role': 'preds' }), why: h('div.wk-seg', { role: 'group', 'data-role': 'whys' }) };
    var whyBox = h('div', { 'data-role': 'why-step' }, [h('div.wk-label', null, bi(w('Bước 2. Vì sao như vậy?', 'Step 2. Why is that?'))), rows.why]);
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    function focus(el) { if (el && el.focus) el.focus({ preventScroll: true }); }
    function open(step) { return Array.prototype.filter.call(rows[step].children, function (b) { return !b.disabled; })[0]; }
    function go(idx) { choose(state, idx); render(); }
    var next = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { go(nextIdx(state)); focus(open(stepOf(state)) || next); } }, bi(w('Món khác', 'Another food')));
    var first = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { go(0); } }, bi(w('Về món đầu', 'Back to the first')));
    ORDER.forEach(function (k, i) { foodRow.appendChild(h('button', { type: 'button', 'data-role': 'm-' + k, onclick: function () { go(i); } })); });
    host.appendChild(h('div.b6ba-wrap', null, [h('div.wk-row', null, [foodRow]), scene, pic, h('div.muted.small', { 'data-role': 'note' }, bi(NOTE)), h('div.wk-label', null, bi(w('Bước 1. Sau một ngày, vi khuẩn thế nào?', 'Step 1. After a day, what have the bacteria done?'))), rows.pred, whyBox, msg, h('div.wk-row', null, [next, first])]));

    function render() {
      var id = ORDER[state.at];
      Array.prototype.forEach.call(foodRow.children, function (b, i) {
        var k = ORDER[i], mark = state.ok[k] ? ' ✓' : state.lock[k] && !(state.again && i !== state.at) ? ' ✗' : '';
        clear(b).appendChild(bi({ vi: DATA[k].name.vi + mark, en: DATA[k].name.en + mark }));
        b.setAttribute('aria-pressed', String(i === state.at));
      });
      clear(scene).appendChild(bi(DATA[id].scene));
      pic.innerHTML = renderSvg(id, state.pred[id] !== undefined);
      ['pred', 'why'].forEach(function (step) {
        var g = state[step][id]; clear(rows[step]);
        choices(id, step).forEach(function (v) {
          rows[step].appendChild(h('button' + (g === v && g === answer(id, step) ? '.hit' : ''), { type: 'button', 'data-role': step + '-' + v, 'aria-pressed': String(g === v), disabled: g !== undefined || !!state.lock[id], onclick: function () {
            if (!guess(state, step, v)) return;
            tasksDone(state).forEach(function (t) { if (ctx && ctx.done) ctx.done(t); });
            render();
            focus(open(stepOf(state)) || next);
          } }, bi(step === 'pred' ? PREDS[v] : WHYS[v])));
        });
      });
      whyBox.hidden = stepOf(state) !== 'why';
      var t = message(state);
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg).appendChild(bi({ vi: t.vi, en: t.en }));
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = { ORDER: ORDER, DATA: DATA, PREDS: PREDS, WHYS: WHYS, NOTE: NOTE, slowsGrowth: slowsGrowth, choices: choices, answer: answer, createState: createState, stepOf: stepOf, choose: choose, nextIdx: nextIdx, guess: guess, tasksDone: tasksDone, message: message, renderSvg: renderSvg };
  KL.registerWidget('b6-bacteria/preserve-food', mount);
})(typeof window !== 'undefined' ? window : globalThis);
