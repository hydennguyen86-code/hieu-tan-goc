/* Widget for c8-making-solutions: guess first, then see. Game 1: what to take for an order (C% or C_M). Game 2: does a slip make the batch stronger,
 * weaker or leave it right? Only the first guess of each case counts. Volumes and particle counts in game 2 are a simple model. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;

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

  function r2(v) { return Math.round(v * 100) / 100; }
  function vn(v) { return String(v).replace('.', ','); }
  function b(vi, en) { return { vi: vi, en: en }; }
  function planPercent(total, pct) { var s = r2(total * pct / 100); return { solute: s, water: r2(total - s) }; }
  function planMolar(cm, ml, M) { var n = cm * ml / 1000; return { mol: r2(n), solute: r2(n * M) }; }

  var SUB = { salt: b('muối', 'salt'), sugar: b('đường', 'sugar'), kno3: b('KNO₃', 'KNO₃'), glucose: b('glucose', 'glucose'), urea: b('urea', 'urea') };
  /* order: which wrong plan stands where. ok = right; all = water equal to the whole solution (or water measured first); raw = the number in the order used as grams */
  var PLANS = [
    { id: 'salt5', type: 'pct', sub: 'salt', total: 200, pct: 5, order: ['ok', 'all', 'raw'] },
    { id: 'glucose', type: 'mol', sub: 'glucose', cm: 0.5, ml: 200, M: 180, order: ['raw', 'all', 'ok'] },
    { id: 'sugar15', type: 'pct', sub: 'sugar', total: 400, pct: 15, order: ['all', 'raw', 'ok'] },
    { id: 'kno3', type: 'mol', sub: 'kno3', cm: 1, ml: 200, M: 101, order: ['all', 'ok', 'raw'] },
    { id: 'sugar8', type: 'pct', sub: 'sugar', total: 250, pct: 8, order: ['raw', 'ok', 'all'] },
    { id: 'urea', type: 'mol', sub: 'urea', cm: 2, ml: 500, M: 60, order: ['ok', 'raw', 'all'] }
  ];
  function need(c) { return c.type === 'pct' ? planPercent(c.total, c.pct) : planMolar(c.cm, c.ml, c.M); }
  function orderText(c) {
    var s = SUB[c.sub];
    return c.type === 'pct' ? b(c.total + ' g dung dịch ' + s.vi + ' ' + c.pct + '%', c.total + ' g of ' + c.pct + '% ' + s.en + ' solution')
      : b(c.ml + ' mL dung dịch ' + s.vi + ' ' + vn(c.cm) + ' M', c.ml + ' mL of ' + c.cm + ' M ' + s.en + ' solution');
  }
  function planText(c, k) {
    var n = need(c), s = SUB[c.sub], g;
    if (c.type === 'pct') {
      g = k === 'raw' ? c.pct : n.solute;
      var w = k === 'ok' ? n.water : k === 'all' ? c.total : c.total - c.pct;
      return b(g + ' g ' + s.vi + ', ' + w + ' g nước', g + ' g of ' + s.en + ', ' + w + ' g of water');
    }
    g = k === 'raw' ? r2(c.cm * c.M) : n.solute;
    return k === 'all' ? b(vn(g) + ' g, rót thêm ' + c.ml + ' mL nước', g + ' g, pour in ' + c.ml + ' mL of water') : b(vn(g) + ' g, thêm nước tới vạch ' + c.ml + ' mL', g + ' g, add water to the ' + c.ml + ' mL mark');
  }
  function planWhy(c) {
    var n = need(c);
    return c.type === 'pct'
      ? b(c.pct + '% của ' + c.total + ' g là ' + n.solute + ' g ' + SUB[c.sub].vi + '. Phần còn lại là nước: ' + c.total + ' − ' + n.solute + ' = ' + n.water + ' g.',
        c.pct + '% of ' + c.total + ' g is ' + n.solute + ' g of ' + SUB[c.sub].en + '. The rest is water: ' + c.total + ' − ' + n.solute + ' = ' + n.water + ' g.')
      : b(vn(c.cm) + ' · ' + vn(c.ml / 1000) + ' = ' + vn(n.mol) + ' mol, nhân ' + c.M + ' được ' + vn(n.solute) + ' g. Vạch đo cả dung dịch, nên hoà tan rồi mới thêm nước tới vạch.',
        c.cm + ' · ' + c.ml / 1000 + ' = ' + n.mol + ' mol, times ' + c.M + ' gives ' + n.solute + ' g. The mark measures the whole solution, so dissolve first, then add water up to it.');
  }

  var KINDS = { weak: b('Loãng hơn', 'Weaker'), same: b('Vẫn đúng', 'Still right'), strong: b('Đặc hơn', 'Stronger') };
  /* a right batch = 12 particles in 100 units of solution; n, v = what this batch holds */
  var BATCH = [
    { id: 'over', n: 12, v: 125, name: b('Quá vạch', 'Over the mark'), say: b('Lúc thêm nước, tay lỡ rót quá vạch.', 'While adding water, someone pours past the mark.'), order: ['same', 'weak', 'strong'],
      why: b('Chất tan vẫn đủ mà thể tích lớn hơn dự định.', 'The solute is all there, but the volume is larger than planned.') },
    { id: 'evap', n: 12, v: 75, name: b('Mở nắp', 'No lid'), say: b('Pha đúng rồi, nhưng cốc nước muối để hở nhiều ngày.', 'The salt water was right, but the beaker stood open for days.'), order: ['strong', 'same', 'weak'],
      why: b('Nước bay hơi bớt, còn muối ở lại hết.', 'Some water evaporated, but all the salt stayed.') },
    { id: 'half', n: 6, v: 50, name: b('Chia đôi', 'Shared out'), say: b('Pha đúng rồi, rót một nửa sang cốc khác. Phần còn lại thì sao?', 'The batch was right; half is poured into another beaker. What about the rest?'), order: ['same', 'strong', 'weak'],
      why: b('Chất tan và nước cùng ra đi một nửa, nên tỉ lệ giữ nguyên.', 'Half the solute and half the water left together, so the ratio stays.') },
    { id: 'spill', n: 8, v: 100, name: b('Rơi vãi', 'Spilled'), say: b('Cân đủ muối, nhưng khi đổ vào cốc thì một ít rơi ra bàn.', 'The salt was weighed right, but some fell on the table on its way in.'), order: ['strong', 'same', 'weak'],
      why: b('Nước đủ mà muối vào cốc bị thiếu.', 'The water is right, but too little salt got in.') },
    { id: 'lid', n: 12, v: 100, name: b('Đậy kín', 'Lid on'), say: b('Pha đúng rồi, đậy nút kín, để yên qua đêm.', 'The batch was right; it is stoppered and left overnight.'), order: ['weak', 'strong', 'same'],
      why: b('Không gì vào, không gì ra. Chất đã tan không tự lắng xuống.', 'Nothing got in or out. Dissolved solute does not settle by itself.') },
    { id: 'scale', n: 16, v: 100, name: b('Cân thiếu', 'Low balance'), say: b('Cân bị hỏng, luôn hiện ít hơn thật. Bạn xúc muối đến khi cân hiện đủ.', 'The balance is faulty and always shows too little. Salt is added until it shows the right number.'), order: ['weak', 'strong', 'same'],
      why: b('Lúc cân hiện đủ thì muối thật đã nhiều hơn số đó.', 'When the display looks right, the real salt is already more than that.') }
  ];
  function kindOf(c) { var a = c.n / c.v, z = 12 / 100; return Math.abs(a - z) < 1e-9 ? 'same' : a > z ? 'strong' : 'weak'; }

  /* ---------- pictures ---------- */
  var BG = '<rect width="400" height="230" rx="16" fill="#f8fafc"/>', INK = '#0f172a', SOL = '#b45309', WATER = '#dbeafe', GLASS = '#475569';
  function text(x, y, vi, en, fill, size) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  function f1(v) { return Math.round(v * 10) / 10; }
  function drawPlan(c, open) {
    var n = need(c), s;
    if (c.type === 'pct') {
      var W = 340, w = f1(W * c.pct / 100);
      s = BG + '<path d="M30,76 V64 H370 V76" fill="none" stroke="' + GLASS + '" stroke-width="3"/>' + text(200, 48, c.total + ' g', c.total + ' g');
      if (!open) return s + '<rect x="30" y="86" width="340" height="76" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2"/>' + text(200, 126, '?', '?', INK, 30);
      return s + '<rect class="part" x="30" y="86" width="' + w + '" height="76" fill="' + SOL + '"/><rect class="part" x="' + (30 + w) + '" y="86" width="' + f1(W - w) + '" height="76" fill="' + WATER + '"/>' +
        '<path d="M30,86 H370 V162 H30 Z" fill="none" stroke="' + INK + '" stroke-width="2"/>' + text(220, 118, n.water + ' g nước', n.water + ' g water', '#1d4ed8') +
        text(90, 196, n.solute + ' g ' + SUB[c.sub].vi, n.solute + ' g ' + SUB[c.sub].en, SOL);
    }
    s = BG + '<path d="M246,30 V176 Q246,190 260,190 H320 Q334,190 334,176 V30" fill="none" stroke="' + GLASS + '" stroke-width="4"/>';
    if (!open) return s + '<path d="M250,64 H272" stroke="#b91c1c" stroke-width="4" fill="none"/>' + text(190, 72, c.ml + ' mL', c.ml + ' mL', '#b91c1c') + text(290, 146, '?', '?', INK, 30) + text(96, 146, '? g', '? g', SOL, 30);
    return s + '<rect class="fill" x="249" y="64" width="82" height="122" fill="' + WATER + '"/><path d="M250,64 H272" stroke="#b91c1c" stroke-width="4" fill="none"/>' + text(190, 72, c.ml + ' mL', c.ml + ' mL', '#b91c1c') +
      '<path class="pile" d="M60,130 Q96,70 132,130 Z" fill="#fde68a" stroke="' + SOL + '" stroke-width="2"/>' + text(96, 162, vn(n.solute) + ' g', n.solute + ' g', SOL) + KL.svg.arrow(156, 122, 226, 122, '#0f766e');
  }
  function cup(cx, n, v, open) {   // 0.9 px of height for one unit of volume
    var h = f1(v * 0.9), top = 176 - h, s = '<path d="M' + (cx - 56) + ',50 V178 H' + (cx + 56) + ' V50" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round"/>';
    if (!open) return s + text(cx, 132, '?', '?', INK, 30);
    s += '<rect class="fill" x="' + (cx - 54) + '" y="' + f1(top) + '" width="108" height="' + h + '" fill="' + WATER + '"/>';
    for (var i = 0, rows = Math.ceil(n / 4); i < n; i++) s += '<circle class="solute" cx="' + f1(cx - 42 + (i % 4) * 24 + (Math.floor(i / 4) % 2 ? 12 : 0)) + '" cy="' + f1(top + h * (Math.floor(i / 4) + 0.5) / rows) + '" r="5" fill="' + SOL + '"/>';
    return s;
  }
  function drawBatch(c, open) {
    return BG + cup(100, 12, 100, true) + cup(300, c.n, c.v, open) + text(100, 200, 'Cần pha', 'Planned') + text(300, 200, 'Mẻ này', 'This batch');
  }

  var GAMES = [
    { task: 'c8mk-t1', list: PLANS, name: b('Lên đơn pha', 'Plan the mix'), caseLabel: b('Con chọn đơn', 'Pick an order'),
      chip: function (c) { return c.type === 'pct' ? b(SUB[c.sub].vi + ' ' + c.pct + '%', SUB[c.sub].en + ' ' + c.pct + '%') : b(SUB[c.sub].vi + ' ' + vn(c.cm) + ' M', SUB[c.sub].en + ' ' + c.cm + ' M'); },
      ask: function (c) { var o = orderText(c), m = c.type === 'mol' ? ' (M = ' + c.M + ' g/mol)' : ''; return b('Cần pha ' + o.vi + m + '. Con lấy thế nào?', 'The order is ' + o.en + m + '. What do you take?'); },
      label: planText, right: function () { return 'ok'; }, why: function (c) { return planWhy(c); }, draw: drawPlan,
      alt: b('Hình đơn pha; đoán xong mới hiện lượng chất tan và nước', 'The order; amounts of solute and water show only after the guess') },
    { task: 'c8mk-t2', list: BATCH, name: b('Soát mẻ pha', 'Check the batch'), caseLabel: b('Con chọn mẻ', 'Pick a batch'),
      chip: function (c) { return c.name; }, ask: function (c) { return b(c.say.vi + ' So với nồng độ cần pha thì thế nào?', c.say.en + ' How does it compare with the planned concentration?'); },
      label: function (c, k) { return KINDS[k]; }, right: kindOf, why: function (c) { var k = KINDS[kindOf(c)]; return b(k.vi + '. ' + c.why.vi, k.en + '. ' + c.why.en); }, draw: drawBatch,
      alt: b('Hai cốc, bên trái là dung dịch cần pha, bên phải là mẻ này; đoán xong mới hiện', 'Two beakers: the planned solution on the left, this batch on the right, shown only after the guess') }
  ];

  function prepBench(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg, redraw = [], mode = 0;
    KL.ui.addStyle('c8-making-solutions-w', '.c8mk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8mk .wk-seg{flex-wrap:wrap}.c8mk .wk-seg button{min-height:46px;min-width:48px}.c8mk .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8mk');
    host.appendChild(wrap);
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    wrap.appendChild(seg('mode', b('Con chơi trò nào?', 'Which game?'), [0, 1], function (v) { return { pressed: mode === v, label: GAMES[v].name }; }, function (v) { mode = v; }));

    GAMES.forEach(function (g, key) {
      var st = { at: 0, pick: null, seen: null, note: null }, m = marks(g.list.map(function (c) { return c.id; }));
      var WAIT = b('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      function now() { return g.list[st.at]; }
      var pic = S.create(400, 230, { alt: g.alt }), ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key }), was = '';
      pic.setAttribute('data-role', 'picture');
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg('case-' + key, g.caseLabel, g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, k = m.ok[id] ? 'ok' : m.lock[id] ? 'lock' : '', t = k === 'ok' ? ' ✓' : k ? ' ✗' : '', n = g.chip(g.list[i]);
          return { pressed: st.at === i, mark: k, label: b(n.vi + t, n.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (m.ok[now().id]) { st.seen = now().id; st.note = g.why(now()); }
          if (m.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg('pick-' + key, b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), now().order[i]) }; }, function (i) {
          var c = now(), right = c.order[i] === g.right(c), f = g.why(c), res, tail;
          if (m.lock[c.id]) { st.note = WAIT; return; }
          if (m.ok[c.id]) { st.note = b('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = m.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? b(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : b('', ''))
            : res.reopened ? b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : b(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = b((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (m.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || b('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + m.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + m.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  prepBench.model = { NEED: NEED, PLANS: PLANS, BATCH: BATCH, GAMES: GAMES, planPercent: planPercent, planMolar: planMolar, need: need, planText: planText, kindOf: kindOf, marks: marks };
  KL.registerWidget('c8-making-solutions/prep-bench', prepBench);
})(typeof window !== 'undefined' ? window : globalThis);
