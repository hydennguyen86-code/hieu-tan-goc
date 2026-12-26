/* [Gemini] c8-solutions/mix-lab. Bản 3: ba trò đoán trước rồi mới thấy kết quả (C%, bão hoà, C_M). Chỉ tính lần đoán đầu của mỗi câu.
 * Solubilities are rounded (g/100 g water): KNO3 32 at 20 °C and 85 at 50 °C, KCl 34 and NaHCO3 9.6 at 20 °C; sources at the top of lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4, NB = '\u00a0';

  function percent(mct, mdd) {
    var ct = Number(mct), dd = Number(mdd);
    if (!(dd > 0) || ct < 0) return 0;
    return Math.round((ct / dd) * 10000) / 100;
  }
  function molar(n, V) {
    var mol = Number(n), vol = Number(V);
    if (!(vol > 0) || mol < 0) return 0;
    return Math.round((mol / vol) * 1000) / 1000;
  }
  function solubility(mct, mWater) {
    var ct = Number(mct), w = Number(mWater);
    if (!(w > 0) || ct < 0) return 0;
    return Math.round((ct / w) * 10000) / 100;
  }
  function isSaturated(m, water, S) {
    var w = Number(water);
    if (!(w > 0)) return false;
    return (Number(m) / w) * 100 >= Number(S);
  }
  function dissolvedMass(m, water, S) {
    var maxM = (Number(S) * Number(water)) / 100;
    return Math.round(Math.min(Number(m), maxM) * 100) / 100;
  }
  /** Numbers as shown: decimal comma in Vietnamese, decimal point in English. */
  function vi(n) { return String(n).replace('.', ','); }
  function round(n, d) { var k = Math.pow(10, d); return Math.round(n * k) / k; }
  function q(v, e) { return { vi: v, en: e }; }
  /** the same sentence in both languages with its numbers: {0}, {1} ... */
  function fill(v, e, list) {
    function put(s, f) { return s.replace(/\{(\d)\}/g, function (_, i) { return f(list[i]); }); }
    return q(put(v, vi).replace(/(\d) (?=(?:g|mL|L|mol|M|°C)(?![\wÀ-ỹ]))/g, '$1' + NB), put(e, String));
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- game 1: which cup is more concentrated? a, b = [solute g, whole solution g] ---------- */
  var CUPS = [
    { id: 'more-water', name: q('Nước đường', 'Sugar water'), a: [6, 100], b: [8, 200], order: ['a', 'same', 'b'],
      say: q('Cốc A: 6 g đường và 94 g nước. Cốc B: 8 g đường và 192 g nước.', 'Cup A: 6 g of sugar and 94 g of water. Cup B: 8 g of sugar and 192 g of water.'),
      why: q('Cốc B nhiều đường hơn một chút nhưng cả cốc nặng gấp đôi.', 'Cup B has a little more sugar, but the whole cup weighs twice as much.') },
    { id: 'label-same', name: q('Có nhãn 10%', 'Labelled 10%'), a: [10, 100], b: [10, 100], order: ['b', 'a', 'same'],
      say: q('Cốc A: 10 g đường và 90 g nước. Cốc B: nhãn ghi nước đường 10%.', 'Cup A: 10 g of sugar and 90 g of water. Cup B: the label says 10% sugar water.'),
      why: q('Cả cốc A nặng 100 g, trong đó 10 g là đường.', 'The whole of cup A weighs 100 g, and 10 g of it is sugar.') },
    { id: 'label-off', name: q('Có nhãn 12%', 'Labelled 12%'), a: [12, 112], b: [12, 100], order: ['same', 'a', 'b'],
      say: q('Cốc A: 12 g đường và 100 g nước. Cốc B: nhãn ghi nước đường 12%.', 'Cup A: 12 g of sugar and 100 g of water. Cup B: the label says 12% sugar water.'),
      why: q('Cả cốc A nặng 112 g chứ không phải 100 g.', 'The whole of cup A weighs 112 g, not 100 g.') },
    { id: 'big-small', name: q('Cốc to, cốc nhỏ', 'Big and small'), a: [5, 50], b: [14, 140], order: ['a', 'same', 'b'],
      say: q('Cốc A: 5 g muối và 45 g nước. Cốc B: 14 g muối và 126 g nước.', 'Cup A: 5 g of salt and 45 g of water. Cup B: 14 g of salt and 126 g of water.'),
      why: q('Trong cả hai cốc, muối đều là một phần mười dung dịch.', 'In both cups, salt is one tenth of the solution.') },
    { id: 'less-salt', name: q('Nước muối', 'Salt water'), a: [15, 300], b: [8, 100], order: ['same', 'b', 'a'],
      say: q('Cốc A: 15 g muối và 285 g nước. Cốc B: 8 g muối và 92 g nước.', 'Cup A: 15 g of salt and 285 g of water. Cup B: 8 g of salt and 92 g of water.'),
      why: q('Muối ở cốc A gần gấp đôi, nhưng dung dịch nặng gấp ba.', 'Cup A has almost twice the salt, but its solution weighs three times as much.') },
    { id: 'salt-sugar', name: q('Muối và đường', 'Salt and sugar'), a: [3, 25], b: [3, 50], order: ['a', 'b', 'same'],
      say: q('Cốc A: 3 g muối và 22 g nước. Cốc B: 3 g đường và 47 g nước.', 'Cup A: 3 g of salt and 22 g of water. Cup B: 3 g of sugar and 47 g of water.'),
      why: q('C% chỉ nhìn khối lượng. Cùng 3 g, dung dịch nhẹ hơn thì đặc hơn.', 'C% looks only at mass. With the same 3 g, the lighter solution is more concentrated.') }
  ];
  CUPS.forEach(function (c) { var x = percent(c.a[0], c.a[1]), y = percent(c.b[0], c.b[1]); c.result = x === y ? 'same' : x > y ? 'a' : 'b'; });

  /* ---------- game 2: does it all dissolve? m g of solute, w g of water, S at t °C ---------- */
  var MIX = [
    { id: 'soda', name: q('Baking soda', 'Baking soda'), sub: q('baking soda', 'baking soda'), m: 15, w: 100, t: 20, S: 9.6, order: ['room', 'left', 'full'] },
    { id: 'warm', name: q('KNO₃, nước ấm', 'KNO₃, warm'), sub: q('potassium nitrate (KNO₃)', 'potassium nitrate (KNO₃)'), m: 60, w: 100, t: 50, S: 85, order: ['room', 'full', 'left'] },
    { id: 'kcl', name: q('KCl', 'KCl'), sub: q('potassium chloride (KCl)', 'potassium chloride (KCl)'), m: 102, w: 300, t: 20, S: 34, order: ['full', 'left', 'room'] },
    { id: 'cool', name: q('KNO₃, nước mát', 'KNO₃, cool'), sub: q('potassium nitrate (KNO₃)', 'potassium nitrate (KNO₃)'), m: 60, w: 100, t: 20, S: 32, order: ['full', 'room', 'left'] },
    { id: 'soda-more', name: q('Baking soda, thêm nước', 'Baking soda, more water'), sub: q('baking soda', 'baking soda'), m: 15, w: 200, t: 20, S: 9.6, order: ['left', 'full', 'room'] },
    { id: 'double', name: q('KNO₃, nhiều nước', 'KNO₃, more water'), sub: q('potassium nitrate (KNO₃)', 'potassium nitrate (KNO₃)'), m: 64, w: 200, t: 20, S: 32, order: ['room', 'full', 'left'] }
  ];
  MIX.forEach(function (c) {
    c.most = round(c.S * c.w / 100, 2); c.rest = round(c.m - dissolvedMass(c.m, c.w, c.S), 2);
    c.result = c.rest > 0 ? 'left' : isSaturated(c.m, c.w, c.S) ? 'full' : 'room';
    c.say = fill('Ở {0} °C, cho {1} g ' + c.sub.vi + ' vào {2} g nước rồi khuấy kĩ. Độ tan S ở nhiệt độ này lấy tròn là {3} g/100 g nước.', 'At {0} °C, {1} g of ' + c.sub.en + ' goes into {2} g of water and is stirred well. Its solubility S here is rounded to {3} g/100 g water.', [c.t, c.m, c.w, c.S]);
    c.why = c.result === 'left' ? fill('{0} g nước chỉ hoà tan được {1} g, nên {2} g nằm lại ở đáy.', '{0} g of water dissolves only {1} g, so {2} g stays at the bottom.', [c.w, c.most, c.rest])
      : c.result === 'full' ? fill('{0} g nước hoà tan được nhiều nhất {1} g, vừa bằng lượng cho vào.', '{0} g of water dissolves at most {1} g, exactly what was added.', [c.w, c.most])
      : fill('{0} g nước hoà tan được tới {1} g, mà mới cho {2} g.', '{0} g of water can dissolve up to {1} g, and only {2} g was added.', [c.w, c.most, c.m]);
  });

  /* ---------- game 3: molarity against 1 M. n mol in V litres; tag = the volume as written ---------- */
  var FLASK = [
    { id: 'one-ml', n: 0.4, V: 0.4, tag: [400, 'mL'], order: ['low', 'high', 'one'] },
    { id: 'over-ml', n: 0.5, V: 0.4, tag: [400, 'mL'], order: ['high', 'low', 'one'] },
    { id: 'big', n: 3, V: 4, tag: [4, 'L'], order: ['low', 'one', 'high'] },
    { id: 'grams', g: 58.5, M: 58.5, n: 1, V: 1, tag: [1, 'L'], order: ['high', 'one', 'low'] },
    { id: 'half', n: 0.4, V: 0.8, tag: [0.8, 'L'], order: ['one', 'low', 'high'] },
    { id: 'small', n: 0.1, V: 0.05, tag: [50, 'mL'], order: ['low', 'one', 'high'] }
  ];
  FLASK.forEach(function (c) {
    var cm = molar(c.n, c.V), u = ' ' + c.tag[1];
    c.cm = cm; c.result = cm === 1 ? 'one' : cm < 1 ? 'low' : 'high';
    c.name = c.g ? fill('{0} g, {1}' + u, '{0} g, {1}' + u, [c.g, c.tag[0]]) : fill('{0} mol, {1}' + u, '{0} mol, {1}' + u, [c.n, c.tag[0]]);
    c.say = c.g ? fill('Bình có {0}' + u + ' dung dịch, trong đó tan {1} g NaCl (M = {2} g/mol).', 'The flask holds {0}' + u + ' of solution with {1} g of NaCl dissolved in it (M = {2} g/mol).', [c.tag[0], c.g, c.M])
      : fill('Bình có {0}' + u + ' dung dịch, trong đó tan {1} mol đường.', 'The flask holds {0}' + u + ' of solution with {1} mol of sugar dissolved in it.', [c.tag[0], c.n]);
    c.why = fill((c.g ? '{3} g là {0} mol. ' : c.tag[1] === 'mL' ? '{4} mL = {1} L. ' : '') + 'C_M = {0} / {1} = {2} M.', (c.g ? '{3} g is {0} mol. ' : c.tag[1] === 'mL' ? '{4} mL = {1} L. ' : '') + 'C_M = {0} / {1} = {2} M.', [c.n, c.V, cm, c.g, c.tag[0]]);
  });

  /* ---------- pictures ---------- */
  function text(x, y, v, e, size, color) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 700, fill: color || '#0f172a' }); }
  function num(x, y, n, unit, color, pre) { pre = pre || ''; return text(x, y, pre + vi(n) + unit, pre + n + unit, 23, color); }
  function glass(x, top, w, base, level, water) {
    return '<rect x="' + x + '" y="' + (base - level) + '" width="' + w + '" height="' + level + '" fill="' + water + '"/>' +
      '<path d="M' + x + ',' + top + ' V' + base + ' H' + (x + w) + ' V' + top + '" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>';
  }
  var BACK = '<rect width="400" height="262" rx="16" fill="#f1f5f9"/>';
  /** n dots spread evenly over the whole liquid (golden-ratio steps), because a solution is the same everywhere */
  function spread(n, cls, x, y, w, h, color) {
    for (var i = 0, s = ''; i < n; i++) s += '<circle class="' + cls + '" cx="' + round(x + w * ((0.3 + i * 0.618034) % 1), 1) + '" cy="' + round(y + h * (i + 0.5) / n, 1) + '" r="6" fill="' + color + '"/>';
    return s;
  }
  /** The water is the same pale blue until the guess; then one dot stands for each 1% and the percent appears. */
  function drawCups(c, open) {
    return BACK + [['A', c.a, 30], ['B', c.b, 220]].map(function (r) {
      var p = percent(r[1][0], r[1][1]), s = glass(r[2], 60, 150, 200, 110, '#dbeafe'), name = 'Cốc ' + r[0], en = 'Cup ' + r[0];
      if (open) s += spread(Math.round(p), 'dot-' + r[0], r[2] + 16, 98, 118, 94, '#7c3aed');
      return s + (open ? num(r[2] + 75, 40, round(p, 1), '%', '#6d28d9', p === round(p, 1) ? '' : '≈ ') : text(r[2] + 75, 40, '?', '?', 30)) + text(r[2] + 75, 224, name, en);
    }).join('');
  }
  function drawMix(c, open) {
    var s = BACK + glass(30, 46, 150, 196, 120, '#dbeafe'), k = Math.round(dissolvedMass(c.m, c.w, c.S) / c.w * 20), low = c.rest ? Math.max(8, 100 * c.rest / c.w) : 0;
    s += text(105, 222, c.w + ' g nước', c.w + ' g water', 23, '#0369a1') + num(292, 84, c.m, ' g', '#0f172a') + text(292, 34, 'Cho vào', 'Added', 23, '#475569');
    if (!open) return s + '<path d="M70,38 Q105,-6 140,38 Z" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' + text(105, 146, '?', '?', 34);
    s += spread(Math.max(2, k), 'solute', 46, 84, 118, 104 - low, '#0369a1');
    if (low) s += '<rect class="rest" data-g="' + c.rest + '" x="32" y="' + (194 - low) + '" width="146" height="' + low + '" fill="#f59e0b"/>' + text(292, 144, 'Còn ở đáy', 'Left over', 23, '#b45309') + num(292, 194, c.rest, ' g', '#b45309');
    return s;
  }
  function drawFlask(c, open) {
    function px(v) { return 190 + 80 * v; }
    var s = BACK + '<path d="M78,28 V72 L38,160 Q34,172 46,172 H134 Q146,172 142,160 L102,72 V28 Z" fill="#dbeafe" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/><path d="M72,50 H108" stroke="#dc2626" stroke-width="3"/>' +
      num(90, 206, c.tag[0], ' ' + c.tag[1], '#0369a1') + text(280, 46, 'Có ' + vi(c.g || c.n) + (c.g ? ' g' : ' mol'), 'Holds ' + (c.g || c.n) + (c.g ? ' g' : ' mol')), v;
    s += '<path d="M' + px(0) + ',140 H' + px(2.3) + '" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
    for (v = 0; v <= 2; v++) s += '<path d="M' + px(v) + ',140 v10" stroke="#0f172a" stroke-width="3"/>' + text(px(v), 178, v === 1 ? '1 M' : String(v), v === 1 ? '1 M' : String(v));
    return open ? s + '<path class="at" data-x="' + px(c.cm) + '" d="M' + px(c.cm) + ',100 V132 m-8,-10 l8,10 l8,-10" fill="none" stroke="#7c3aed" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' : s + text(280, 116, '?', '?', 32);
  }

  var GAMES = {
    percent: { task: 't-percent', list: CUPS, draw: drawCups, tab: q('Đặc hay loãng', 'Strong or weak'), pickCase: q('Con chọn cặp cốc', 'Pick a pair of cups'),
      ask: q('Cốc nào có C% lớn hơn?', 'Which cup has the higher C%?'),
      labels: { a: q('Cốc A đặc hơn', 'Cup A is stronger'), b: q('Cốc B đặc hơn', 'Cup B is stronger'), same: q('Hai cốc đặc như nhau', 'Both are equally strong') },
      alt: q('Hai cốc A và B; đoán xong mới hiện C% và số chấm, mỗi chấm là 1%', 'Cups A and B; C% and the dots, one per 1%, show only after the guess') },
    saturated: { task: 't-saturated', list: MIX, draw: drawMix, tab: q('Tan hết không', 'All dissolved?'), pickCase: q('Pha thứ gì?', 'What goes in?'),
      ask: q('Cốc nước lúc này thế nào?', 'What is the glass like now?'),
      labels: { room: q('Tan hết, còn tan thêm được', 'All gone, more could dissolve'), full: q('Tan vừa hết, đã bão hoà', 'All gone, just saturated'), left: q('Bão hoà, còn dư ở đáy', 'Saturated, some left over') },
      alt: q('Cốc nước và đống chất rắn sắp cho vào; đoán xong mới hiện phần tan và phần còn ở đáy', 'A glass of water and a heap of solid; what dissolves and what is left show only after the guess') },
    molar: { task: 't-molar', list: FLASK, draw: drawFlask, tab: q('So với 1 M', 'Against 1 M'), pickCase: q('Bình nào?', 'Which flask?'),
      ask: q('Nồng độ mol so với 1 M thế nào?', 'How does its molarity compare with 1 M?'),
      labels: { low: q('Nhỏ hơn 1 M', 'Less than 1 M'), one: q('Vừa bằng 1 M', 'Exactly 1 M'), high: q('Lớn hơn 1 M', 'More than 1 M') },
      alt: q('Bình đựng dung dịch và trục nồng độ từ 0 đến 2 M; đoán xong mới hiện mũi tên chỉ nồng độ', 'A flask and a molarity line from 0 to 2 M; the arrow shows only after the guess') }
  };

  function mixLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-solutions-w', '.c8so .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8so .wk-seg{flex-wrap:wrap}.c8so .wk-seg button{min-height:46px;min-width:48px}.c8so .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8so'), redraw = [], mode = 'percent';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return q(g.labels[c.result].vi + '. ' + c.why.vi, g.labels[c.result].en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, 262, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(q(c.say.vi + ' ' + g.ask.vi, c.say.en + ' ' + g.ask.en))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  CUPS.forEach(function (c) { c.say = fill(c.say.vi, c.say.en, []); c.why = fill(c.why.vi, c.why.en, []); });
  mixLab.model = { percent: percent, molar: molar, solubility: solubility, isSaturated: isSaturated, dissolvedMass: dissolvedMass, marks: marks, CUPS: CUPS, MIX: MIX, FLASK: FLASK, NEED: NEED };
  KL.registerWidget('c8-solutions/mix-lab', mixLab);
})(typeof window === 'undefined' ? globalThis : window);
