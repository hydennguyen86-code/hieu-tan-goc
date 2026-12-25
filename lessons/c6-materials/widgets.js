/* c6-materials/pick-material: for each everyday object the child first picks the property the job needs, then a material that has it.
 * - Six objects, three choices a step. Only the first answer on a step counts. A missed step stays closed until ANOTHER object is right on
 *   the first try; when nothing else is left to answer, the missed ones open again as soon as the child leaves the object, so nobody gets stuck.
 * - A wrong material is drawn on the object with what would go wrong. "Back to the first object" and coming back to an object clear nothing.
 * - Tasks: three objects right on the first try, once for the property and once for the material (one button pressed all the time never gets there).
 * The objects differ from the hook (pot), the wire, the tyre, the bottle and the lunch box of the questions.
 * Pure model: KL.widgets['c6-materials/pick-material'].model (no DOM). All drawings and texts are self-made.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', NEED = 3;
  function w(vi, en) { return { vi: vi, en: en }; }

  var PROPS = {
    'strong-rigid': w('Cứng, chịu lực tốt', 'Stiff and strong'),
    'light-proof': w('Mềm, không thấm nước', 'Soft and waterproof'),
    'clear-light': w('Trong suốt', 'See-through'),
    'elastic-grip': w('Đàn hồi', 'Elastic'),
    'sturdy-cut': w('Dễ cưa, dễ đóng đinh', 'Easy to saw and nail'),
    'rust-free': w('Không bị ăn mòn', 'Does not corrode')
  };
  var MATERIALS = {
    metal: { vi: 'Kim loại', en: 'Metal', fill: '#94a3b8', edge: '#334155' },
    plastic: { vi: 'Nhựa', en: 'Plastic', fill: '#fdba74', edge: '#c2410c' },
    glass: { vi: 'Thuỷ tinh', en: 'Glass', fill: '#bae6fd', edge: '#0369a1' },
    rubber: { vi: 'Cao su', en: 'Rubber', fill: '#475569', edge: '#0f172a' },
    wood: { vi: 'Gỗ', en: 'Wood', fill: '#d6a25e', edge: '#78350f' },
    ceramic: { vi: 'Gốm, sứ', en: 'Ceramic', fill: '#f5e6d3', edge: '#9a3412' }
  };

  /* props / mats: [key, why it does not do the job] in button order; the right one has null. fx: what the picture shows for a wrong material. */
  var ITEMS = {
    'pot-body': { vi: 'Khung xe đạp', en: 'Bicycle frame', mat: 'metal', propKey: 'strong-rigid',
      job: w('Ống khung xe đạp khá mảnh mà phải đỡ cả người đi xe.', 'The tubes of a bicycle frame are thin, yet they hold up the rider.'),
      good: w('ống kim loại mảnh vẫn không cong dưới sức nặng của người.', 'a thin metal tube does not bend under the rider.'),
      props: [['clear-light', w('Nhìn xuyên qua được thì khung vẫn có thể gãy.', 'A frame you can see through can still break.')], ['strong-rigid', null], ['elastic-grip', w('Khung co giãn thì xe lún xuống, khó lái.', 'A stretchy frame would sag and be hard to steer.')]],
      mats: [['glass', w('Thuỷ tinh cứng nhưng giòn, gặp ổ gà là vỡ.', 'Glass is hard but brittle: a pothole breaks it.'), 'crack'], ['metal', null], ['rubber', w('Cao su mềm, người ngồi lên là khung oằn xuống.', 'Rubber is soft: the frame sags under the rider.'), 'bend']] },
    'wire-coat': { vi: 'Áo mưa', en: 'Raincoat', mat: 'plastic', propKey: 'light-proof',
      job: w('Áo mưa gấp gọn trong cặp, lúc mưa thì che cho con khô.', 'A raincoat folds up in a bag and keeps you dry in the rain.'),
      good: w('tấm nhựa mỏng gấp được và nước không ngấm qua.', 'a thin plastic sheet folds and lets no water through.'),
      props: [['light-proof', null], ['rust-free', w('Không bị ăn mòn thì áo vẫn có thể để nước ngấm qua.', 'A coat that does not corrode may still let water in.')], ['strong-rigid', w('Áo cứng thì không gấp được, tay khó cử động.', 'A stiff coat cannot be folded, and you can hardly move.')]],
      mats: [['wood', w('Gỗ vừa cứng vừa có thể ngấm nước.', 'Wood is stiff and can soak up water.'), 'soak'], ['metal', w('Kim loại không cho nước qua, nhưng áo cứng và không gấp được.', 'Metal keeps water out, but the coat is stiff and will not fold.'), 'stiff'], ['plastic', null]] },
    'window': { vi: 'Bể cá', en: 'Fish tank', mat: 'glass', propKey: 'clear-light',
      job: w('Con muốn ngồi bên ngoài mà vẫn ngắm được cá trong bể.', 'You want to sit outside the tank and still watch the fish.'),
      good: w('ánh sáng đi qua thành bể nên con nhìn rõ cá.', 'light passes through the wall, so you see the fish clearly.'),
      props: [['clear-light', null], ['elastic-grip', w('Thành bể co giãn thì bị nước ép phình ra.', 'A stretchy wall would bulge under the water.')], ['sturdy-cut', w('Dễ cưa thì tiện làm, nhưng vẫn chưa ngắm được cá.', 'Easy sawing helps the maker, but you still cannot watch the fish.')]],
      mats: [['glass', null], ['metal', w('Kim loại giữ được nước nhưng con không nhìn thấy cá.', 'Metal holds water, but you cannot see the fish.'), 'hide'], ['ceramic', w('Gốm giữ được nước nhưng con không nhìn thấy cá.', 'Ceramic holds water, but you cannot see the fish.'), 'hide']] },
    'tire': { vi: 'Vòng đệm nắp bình', en: 'Bottle-cap seal', mat: 'rubber', propKey: 'elastic-grip',
      job: w('Vặn chặt nắp thì vòng đệm bị ép dẹt. Mở ra, nó lại dùng được tiếp.', 'A tight cap squashes the seal flat. Once open, the seal can be used again.'),
      good: w('vòng cao su bị ép thì ôm khít miệng bình, mở ra lại tròn như cũ.', 'a squashed rubber ring closes the gap, then springs back.'),
      props: [['rust-free', w('Không bị ăn mòn mà cứng thì nắp vẫn hở.', 'A seal that does not corrode but is hard still leaves a gap.')], ['clear-light', w('Trong suốt không giúp vòng đệm ôm khít miệng bình.', 'Being see-through does not help the seal close the gap.')], ['elastic-grip', null]],
      mats: [['ceramic', w('Gốm cứng và giòn: vặn nhẹ thì hở, vặn mạnh thì vỡ.', 'Ceramic is hard and brittle: loose, it leaks; tight, it breaks.'), 'crack'], ['rubber', null], ['wood', w('Vòng gỗ không ép dẹt được nên nước rò ra.', 'A wooden ring does not squash, so water leaks out.'), 'soak']] },
    'pot-handle': { vi: 'Giá sách tự đóng', en: 'Home-made bookshelf', mat: 'wood', propKey: 'sturdy-cut',
      job: w('Bố con bạn An tự làm giá sách, chỉ có cưa, búa và đinh.', 'An and Dad build a bookshelf with only a saw, a hammer and nails.'),
      good: w('gỗ cưa được, giữ được đinh và đỡ được sách.', 'wood can be sawn, holds nails and carries books.'),
      props: [['clear-light', w('Trong suốt không giúp ghép các tấm lại với nhau.', 'Being see-through does not help join the boards.')], ['elastic-grip', w('Tấm giá co giãn thì đặt sách lên là võng.', 'A stretchy shelf sags under the books.')], ['sturdy-cut', null]],
      mats: [['glass', w('Đóng đinh vào thuỷ tinh là vỡ ngay.', 'Glass breaks as soon as you drive a nail in.'), 'crack'], ['rubber', w('Tấm cao su mềm, đặt sách lên là võng xuống.', 'A rubber board is soft and sags under the books.'), 'bend'], ['wood', null]] },
    'tea-cup': { vi: 'Vại muối dưa', en: 'Pickle jar', mat: 'ceramic', propKey: 'rust-free',
      job: w('Nước dưa vừa mặn vừa chua nằm trong vại nhiều ngày.', 'Salty, sour pickle water stays in the jar for many days.'),
      good: w('nước mặn và chua không làm hỏng vại gốm tráng men.', 'salty, sour water does not harm a glazed ceramic jar.'),
      props: [['light-proof', w('Vại mềm thì không đứng vững, dù nước không ngấm qua.', 'A soft jar will not stand up, even if no water gets through.')], ['rust-free', null], ['elastic-grip', w('Vại co giãn thì phình ra khi đổ đầy nước dưa.', 'A stretchy jar bulges when it is full.')]],
      mats: [['ceramic', null], ['rubber', w('Cao su mềm nên chiếc vại to không đứng vững.', 'Rubber is soft, so a big jar will not stand up.'), 'bend'], ['metal', w('Nước mặn và chua ăn mòn dần nhiều kim loại.', 'Salty, sour water slowly corrodes many metals.'), 'rust']] }
  };
  var KEYS = Object.keys(ITEMS), STEPS = ['prop', 'mat'];

  function materialOf(item) {
    var it = Object.prototype.hasOwnProperty.call(ITEMS, item) ? ITEMS[item] : null;
    return it ? { item: item, material: it.mat, propKey: it.propKey, label: w(MATERIALS[it.mat].vi, MATERIALS[it.mat].en), prop: PROPS[it.propKey] } : null;
  }
  function choices(item, step) { return ITEMS[item][step === 'prop' ? 'props' : 'mats'].map(function (c) { return c[0]; }); }
  function answer(item, step) { return step === 'prop' ? ITEMS[item].propKey : ITEMS[item].mat; }
  function reason(item, step, value) { return ITEMS[item][step === 'prop' ? 'props' : 'mats'].filter(function (c) { return c[0] === value; })[0]; }

  /* ---------- state ---------- */
  function createState() {
    var s = { at: 0 };
    STEPS.forEach(function (k) { s[k] = { guess: {}, ok: {}, lock: {}, again: false }; });
    return s;
  }
  function has(o, k) { return o[k] !== undefined; }
  function stepOf(s) { return has(s.prop.ok, KEYS[s.at]) ? 'mat' : 'prop'; }
  function free(s, step, item) { return !has(s[step].guess, item) || (s[step].again && has(s[step].lock, item)); }
  function reopen(st) { Object.keys(st.lock).forEach(function (k) { delete st.guess[k]; }); st.lock = {}; st.again = false; }
  function choose(s, idx) {
    if (idx === s.at) return;
    STEPS.forEach(function (k) { if (s[k].again) reopen(s[k]); });
    s.at = idx;
  }
  function nextIdx(s) {
    for (var k = 1; k < KEYS.length; k++) {
      var i = (s.at + k) % KEYS.length;
      if (free(s, has(s.prop.ok, KEYS[i]) ? 'mat' : 'prop', KEYS[i])) return i;
    }
    return (s.at + 1) % KEYS.length;
  }
  function guess(s, step, value) {
    var item = KEYS[s.at], st = s[step];
    if (step === 'mat' && !has(s.prop.ok, item)) return false;   // the property comes first
    if (has(st.guess, item)) return false;                       // this step of the object is used up
    st.guess[item] = value;
    if (value === answer(item, step)) { st.ok[item] = true; reopen(st); return true; }
    st.lock[item] = true;
    st.again = KEYS.every(function (k) { return has(st.ok, k) || has(st.lock, k); });
    return true;
  }
  function count(s, step) { return Object.keys(s[step].ok).length; }
  function tasksDone(s) { return [['prop', 'pick-item'], ['mat', 'match-material']].filter(function (t) { return count(s, t[0]) >= NEED; }).map(function (t) { return t[1]; }); }

  /* ---------- picture (400 x 190), drawn in the colours of the chosen material ---------- */
  function P(d, fill, edge, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, fill, edge, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function R(x, y, a, b, fill, edge, r) { return '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (edge || 'none') + '" stroke-width="3"/>'; }
  function books(y) { return [['#ef4444', 150, 40], ['#3b82f6', 166, 48], ['#22c55e', 184, 36], ['#f59e0b', 202, 46], ['#8b5cf6', 220, 40]].map(function (b) { return R(b[1], y - b[2], 14, b[2], b[0], '#334155', 2); }).join(''); }
  function fish(x, y, col) { return P('M' + (x - 22) + ',' + y + ' Q' + x + ',' + (y - 18) + ' ' + (x + 20) + ',' + y + ' Q' + x + ',' + (y + 18) + ' ' + (x - 22) + ',' + y + ' L' + (x - 36) + ',' + (y - 11) + ' L' + (x - 36) + ',' + (y + 11) + ' Z', col, '#9a3412', 2.5) + C(x + 9, y - 3, 2.5, INK); }
  function drop(x, y) { return P('M' + x + ',' + (y - 9) + ' q8,11 0,17 q-8,-6 0,-17 Z', '#38bdf8', '#0369a1', 2); }

  function drawObject(item, mat, fx) {
    var m = mat ? MATERIALS[mat] : { fill: '#ffffff', edge: '#64748b' }, f = m.fill, e = m.edge, bend = fx === 'bend', s = '';
    if (item === 'pot-body') {
      var sag = bend ? 26 : 0;
      s += C(120, 134, 34, 'none', INK, 5) + C(280, 134, 34, 'none', INK, 5);
      var fr = 'M120,134 L162,' + (72 + sag) + ' Q206,' + (72 + 2 * sag) + ' 250,72 L200,' + (134 + sag / 3) + ' Z M162,' + (72 + sag) + ' L200,' + (134 + sag / 3) + ' M244,58 L280,134';
      s += P(fr, null, e, 14) + P(fr, null, f, 8) + P('M146,' + (58 + sag) + ' L176,' + (58 + sag) + ' M162,' + (60 + sag) + ' L162,' + (70 + sag) + ' M232,52 L258,52', null, INK, 7);
      return s;
    }
    if (item === 'wire-coat') {
      s += P(fx === 'stiff' ? 'M168,44 L232,44 L300,60 L300,84 L240,80 L240,170 L160,170 L160,80 L100,84 L100,60 Z' : 'M170,48 Q200,62 230,48 L282,96 L262,116 L240,98 L248,168 Q200,178 152,168 L160,98 L138,116 L118,96 Z', f, e) + P('M176,46 Q176,14 200,14 Q224,14 224,46 Q200,60 176,46 Z', f, e) + P('M200,60 L200,' + (fx === 'stiff' ? 168 : 170), null, e, 2.5);
      return s + [[60, 40], [84, 96], [52, 140], [330, 34], [348, 90], [318, 140]].map(function (d) { return drop(d[0], d[1]); }).join('');
    }
    if (item === 'window') {
      if (fx === 'hide') return R(90, 34, 220, 136, f, e, 8) + P('M90,56 L310,56', null, e, 3);
      return R(90, 34, 220, 136, '#ffffff', 'none', 8) + R(92, 62, 216, 106, '#dbeafe') + fish(160, 104, '#fb923c') + fish(246, 134, '#facc15') + P('M112,166 Q104,146 114,130 Q122,114 112,98', null, '#16a34a', 5) +
        P('M90,34 L90,170 L310,170 L310,34', null, mat ? e : '#64748b', 6) + (mat ? '' : P('M90,34 L310,34', null, '#64748b', 3));
    }
    if (item === 'tire') {
      s += P('M150,176 L150,104 Q150,92 164,92 L236,92 Q250,92 250,104 L250,176', '#dbeafe', '#475569', 4) + P('M152,130 L248,130', null, '#3b82f6', 3);
      s += R(146, 74, 108, 14, f, e, 7);
      return s + R(140, 24, 120, 42, '#e2e8f0', '#475569', 8) + P('M160,32 L160,58 M180,32 L180,58 M200,32 L200,58 M220,32 L220,58 M240,32 L240,58', null, '#94a3b8', 3);
    }
    if (item === 'pot-handle') {
      var d = bend ? 26 : 0;
      s += R(92, 30, 16, 146, f, e, 2) + R(292, 30, 16, 146, f, e, 2);
      s += '<g transform="translate(0 ' + d * 0.7 + ')">' + books(98) + '</g>';
      s += P('M108,98 Q200,' + (98 + 2 * d) + ' 292,98 L292,112 Q200,' + (112 + 2 * d) + ' 108,112 Z', f, e) + P('M108,162 L292,162 L292,176 L108,176 Z', f, e);
      return s;
    }
    s += P(bend ? 'M164,58 Q132,92 116,136 Q112,172 156,174 L250,174 Q300,170 286,132 Q268,92 236,66 Z' : 'M160,52 Q128,84 134,126 Q138,164 160,174 L240,174 Q262,164 266,126 Q272,84 240,52 Z', f, e);
    s += P('M150,' + (bend ? 60 : 50) + ' L250,' + (bend ? 66 : 50), null, e, 9);
    return s + [[172, 116], [206, 98], [226, 134], [188, 144]].map(function (c) { return P('M' + (c[0] - 13) + ',' + c[1] + ' q13,-12 26,0 q-13,12 -26,0 Z', '#bbf7d0', '#15803d', 2); }).join('');
  }
  function effect(item, fx) {
    var at = { 'pot-body': [206, 82], 'tire': [200, 80], 'pot-handle': [200, 104] }[item] || [200, 100], x = at[0], y = at[1];
    if (fx === 'crack') return P('M' + (x - 6) + ',' + (y - 24) + ' L' + (x + 6) + ',' + (y - 8) + ' L' + (x - 8) + ',' + (y + 4) + ' L' + (x + 6) + ',' + (y + 24), null, '#ffffff', 9) + P('M' + (x - 6) + ',' + (y - 24) + ' L' + (x + 6) + ',' + (y - 8) + ' L' + (x - 8) + ',' + (y + 4) + ' L' + (x + 6) + ',' + (y + 24) + ' M' + (x + 24) + ',' + (y - 18) + ' l12,-10 M' + (x + 26) + ',' + (y + 14) + ' l14,8 M' + (x - 26) + ',' + (y - 16) + ' l-12,-10 M' + (x - 26) + ',' + (y + 14) + ' l-14,8', null, '#dc2626', 4);
    if (fx === 'soak') return (item === 'tire' ? [[132, 104], [268, 104], [124, 134], [276, 134]] : [[180, 96], [218, 112], [184, 134], [216, 150]]).map(function (d) { return drop(d[0], d[1]); }).join('');
    if (fx === 'rust') return [[160, 82, 8], [238, 78, 9], [248, 152, 8], [154, 152, 9], [204, 162, 7]].map(function (c) { return C(c[0], c[1], c[2], '#b45309', '#7c2d12', 2); }).join('');
    return '';
  }
  function renderSvg(item, mat) {
    var bad = mat ? reason(item, 'mat', mat) : null, fx = bad && bad[1] ? bad[2] : '';
    var mark = !mat ? '' : bad && !bad[1] ? C(368, 32, 18, '#15803d') + P('M359,32 L366,40 L378,24', null, '#ffffff', 4.5) : C(368, 32, 18, '#b45309') + P('M361,25 L375,39 M375,25 L361,39', null, '#ffffff', 4.5);
    return '<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="190" rx="12" fill="#f8fafc"/>' +
      P('M70,179 L330,179', null, '#a8a29e', 4) + drawObject(item, mat, fx) + effect(item, fx) + mark + '</svg>';
  }

  /* ---------- words, always worked out from the state ---------- */
  function message(s) {
    var item = KEYS[s.at], it = ITEMS[item], step = stepOf(s), g = s[step].guess[item];
    if (step === 'prop' && g === undefined) return { tone: '', vi: 'Con đọc việc của món đồ rồi chọn tính chất nó cần nhất.', en: 'Read what the object has to do, then pick the property it needs most.' };
    if (step === 'mat' && g === undefined) return { tone: 'ok', vi: 'Đúng tính chất cần có. Giờ con chọn vật liệu có tính chất đó.', en: 'That is the property it needs. Now pick a material that has it.' };
    if (step === 'mat' && has(s.mat.ok, item)) return { tone: 'ok', vi: 'Hợp rồi: ' + it.good.vi, en: 'It works: ' + it.good.en };
    var why = reason(item, step, g)[1], more = s[step].again ? w(' Các món làm sai sẽ mở lại khi con sang món khác.', ' The missed objects open again when you move on.') : w(' Con làm đúng một món khác rồi quay lại món này.', ' Get another object right, then come back to this one.');
    return { tone: 'warn', vi: why.vi + more.vi, en: why.en + more.en };
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('c6-mat-pick',
      '.c6mt [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;border:1px solid #cbd5e1;border-radius:12px}' +
      '.c6mt .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.c6mt .wk-label{display:block;margin-top:8px}.c6mt .wk-seg button,.c6mt .wk-btn{min-height:44px;min-width:44px}' +
      '.c6mt .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.c6mt .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.c6mt .wk-seg button:disabled{cursor:default;opacity:.6}.c6mt .wk-seg button[aria-pressed="true"]:disabled{opacity:1}' +
      '.c6mt .wk-seg button.hit{background:#dcfce7;color:#14532d;border-color:#15803d}' +
      '.c6mt [data-role="msg"].ok{background:#dcfce7;color:#14532d}.c6mt [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.c6mt [data-role="msg"] .en{color:#334155}');
    var itemRow = h('div.wk-seg', { role: 'group', 'data-role': 'items' });
    var job = h('div.wk-value', { 'data-role': 'job' });
    var pic = h('div', { 'data-role': 'picture' });
    var rows = { prop: h('div.wk-seg', { role: 'group', 'data-role': 'props' }), mat: h('div.wk-seg', { role: 'group', 'data-role': 'mats' }) };
    var matBox = h('div', { 'data-role': 'mat-step' }, [h('div.wk-label', null, bi(w('Bước 2. Vật liệu nào có tính chất đó?', 'Step 2. Which material has it?'))), rows.mat]);
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    var score = h('span', { 'data-role': 'score' });
    function focus(el) { if (el && el.focus) el.focus({ preventScroll: true }); }
    function open(step) { return Array.prototype.filter.call(rows[step].children, function (b) { return !b.disabled; })[0]; }
    function go(idx) { choose(state, idx); render(); }
    var next = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { go(nextIdx(state)); focus(open(stepOf(state)) || next); } }, bi(w('Món khác', 'Another object')));
    var first = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { go(0); } }, bi(w('Về món đầu', 'Back to the first')));
    KEYS.forEach(function (k, i) { itemRow.appendChild(h('button', { type: 'button', 'data-role': 'item-' + k, onclick: function () { go(i); } })); });
    host.appendChild(h('div.c6mt', null, [h('div.wk-row', null, [itemRow]), job, pic, h('div.wk-label', null, bi(w('Bước 1. Món này cần tính chất nào nhất?', 'Step 1. Which property does it need most?'))), rows.prop, matBox, msg, h('div.wk-row', null, [next, first, score])]));

    function render() {
      var item = KEYS[state.at], it = ITEMS[item];
      Array.prototype.forEach.call(itemRow.children, function (b, i) {
        var k = KEYS[i], st = has(state.prop.ok, k) ? state.mat : state.prop, mark = has(state.mat.ok, k) ? ' ✓' : has(st.lock, k) && !(st.again && i !== state.at) ? ' ✗' : '';
        clear(b).appendChild(bi({ vi: ITEMS[k].vi + mark, en: ITEMS[k].en + mark }));
        b.setAttribute('aria-pressed', String(i === state.at));
      });
      clear(job).appendChild(bi(it.job));
      pic.innerHTML = renderSvg(item, state.mat.guess[item]);
      STEPS.forEach(function (step) {
        var g = state[step].guess[item]; clear(rows[step]);
        choices(item, step).forEach(function (v) {
          rows[step].appendChild(h('button' + (g === v && g === answer(item, step) ? '.hit' : ''), { type: 'button', 'data-role': step + '-' + v, 'aria-pressed': String(g === v), disabled: g !== undefined, onclick: function () {
            if (!guess(state, step, v)) return;
            tasksDone(state).forEach(function (id) { if (ctx && ctx.done) ctx.done(id); });
            render();
            focus(open(stepOf(state)) || next);
          } }, bi(step === 'prop' ? PROPS[v] : w(MATERIALS[v].vi, MATERIALS[v].en))));
        });
      });
      matBox.hidden = !has(state.prop.ok, item);
      var t = message(state);
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg).appendChild(bi({ vi: t.vi, en: t.en }));
      var a = count(state, 'prop'), b = count(state, 'mat');
      clear(score).appendChild(bi(w('Đúng lần đầu: tính chất ' + a + ', vật liệu ' + b, 'Right first time: property ' + a + ', material ' + b)));
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = { ITEMS: ITEMS, KEYS: KEYS, PROPS: PROPS, MATERIALS: MATERIALS, NEED: NEED, materialOf: materialOf, choices: choices, answer: answer, reason: reason, createState: createState, stepOf: stepOf, choose: choose, nextIdx: nextIdx, guess: guess, tasksDone: tasksDone, message: message, renderSvg: renderSvg };
  KL.registerWidget('c6-materials/pick-material', mount);
})(typeof window !== 'undefined' ? window : globalThis);
