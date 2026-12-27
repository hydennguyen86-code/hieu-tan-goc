/* Widget for b10-photosynthesis: (1) counting molecules in and out; (2) where each step happens.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mol|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  var MUL = { sugar: [1, 6], gas: [1, 1], atp: [3, 1], carbon: [6, 1], nadph: [2, 1], split: [1, 2] };
  var SPOT = { pore: 2, splitting: 0, catching: 0, fixing: 1, making: 1, veins: 2 };
  function found(c) { return c.game === 'count' ? c.n * MUL[c.rule][0] / MUL[c.rule][1] : SPOT[c.step]; }
  function count(id, n, rule, from, to, keys, answer, ask, why) { return { id: id, game: 'count', n: n, rule: rule, from: from, to: to, keys: keys, opts: keys.map(function (k) { return q(k + ' ' + to, k + ' ' + to); }), answer: answer, ask: ask, why: why }; }
  var COUNTS = [
    count('n1', 12, 'sugar', 'CO₂', 'glucose', [2, 6, 12], 0, q('Lá gắn được 12 CO₂. Ghép được mấy glucose C₆H₁₂O₆?', 'A leaf fixes 12 CO₂. How many glucose C₆H₁₂O₆ can it build?'), q('Mỗi glucose có 6 carbon.', 'Each glucose has 6 carbons.')),
    count('n2', 6, 'gas', 'CO₂', 'O₂', [1, 12, 6], 2, q('Cứ gắn một CO₂ thì lá thả ra một O₂. Gắn 6 CO₂ thì thả ra mấy O₂?', 'For each CO₂ fixed the leaf frees one O₂. How many O₂ for 6 CO₂?'), q('Hai bên bằng nhau.', 'The two are equal.')),
    count('n3', 5, 'atp', 'CO₂', 'ATP', [5, 8, 15], 2, q('Gắn một CO₂ tốn 3 ATP. Gắn 5 CO₂ tốn mấy ATP?', 'Fixing one CO₂ costs 3 ATP. How many ATP for 5 CO₂?'), q('5 lần, mỗi lần 3.', '5 times, 3 each.')),
    count('n4', 3, 'carbon', 'glucose', 'CO₂', [9, 18, 3], 1, q('Muốn có 3 glucose, lá cần mấy CO₂?', 'How many CO₂ does a leaf need for 3 glucose?'), q('6 carbon cho mỗi glucose.', '6 carbons for each glucose.')),
    count('n5', 4, 'nadph', 'CO₂', 'NADPH', [12, 8, 4], 1, q('Gắn một CO₂ tốn 2 NADPH. Gắn 4 CO₂ tốn mấy NADPH?', 'Fixing one CO₂ costs 2 NADPH. How many NADPH for 4 CO₂?'), q('4 lần, mỗi lần 2.', '4 times, 2 each.')),
    count('n6', 10, 'split', 'H₂O', 'O₂', [5, 10, 20], 0, q('Tách 10 H₂O thì được mấy O₂?', 'How many O₂ come from splitting 10 H₂O?'), q('Mỗi H₂O chỉ có một O, còn O₂ cần hai.', 'Each H₂O has one O, but O₂ needs two.'))
  ];
  var PLACES = [q('Trên màng xếp chồng', 'On the stacked membranes'), q('Trong chất nền quanh chồng', 'In the fluid around them'), q('Ngoài lục lạp', 'Outside the chloroplast')];
  function spot(id, step, answer, ask, why) { return { id: id, game: 'place', step: step, opts: PLACES, answer: answer, ask: ask, why: why }; }
  var SPOTS = [
    spot('s1', 'pore', 2, q('CO₂ chui qua lỗ khí vào lá. Chuyện này ở đâu?', 'CO₂ slips into the leaf through a pore. Where is this?'), q('Lỗ khí ở mặt lá, còn lục lạp nằm trong tế bào.', 'Pores are in the leaf skin; chloroplasts are inside cells.')),
    spot('s2', 'splitting', 0, q('Nước bị tách, khí O₂ bay ra. Chuyện này ở đâu?', 'Water is split and O₂ comes off. Where is this?'), q('Cạnh diệp lục, nơi vừa mất electron.', 'Next to chlorophyll that has just lost electrons.')),
    spot('s3', 'catching', 0, q('Diệp lục bắt ánh sáng. Chuyện này ở đâu?', 'Chlorophyll catches light. Where is this?'), q('Diệp lục cắm trên màng.', 'Chlorophyll sits in the membrane.')),
    spot('s4', 'fixing', 1, q('CO₂ được gắn vào một đường 5 carbon. Chuyện này ở đâu?', 'CO₂ is joined to a 5-carbon sugar. Where is this?'), q('Enzyme làm việc này trôi trong chất lỏng.', 'The enzyme for this floats in the fluid.')),
    spot('s5', 'making', 1, q('ATP và NADPH được tiêu để làm ra đường. Chuyện này ở đâu?', 'ATP and NADPH are spent to make sugar. Where is this?'), q('Đường được ghép trong chất lỏng quanh chồng đĩa.', 'Sugar is put together in the fluid around the discs.')),
    spot('s6', 'veins', 2, q('Đường theo gân lá đi xuống rễ. Chuyện này ở đâu?', 'Sugar goes down the veins to the roots. Where is this?'), q('Gân lá là ống dẫn của cả cây.', 'Veins are the pipes of the whole plant.'))
  ];
  var GAMES = [
    { id: 'count', task: 'b10ph-t1', name: q('Đổi được mấy?', 'How many do you get?'), rule: q('Đếm nguyên tử hai bên. Không nguyên tử nào tự mất đi hay tự sinh ra.', 'Count atoms on both sides. None vanish and none appear.'), cases: COUNTS },
    { id: 'place', task: 'b10ph-t2', name: q('Chuyện này ở đâu?', 'Where does it happen?'), rule: q('Lục lạp có những chồng đĩa màng, quanh chúng là chất lỏng.', 'A chloroplast has stacks of membrane discs with fluid around them.'), cases: SPOTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function hexa(x, y, r) { var s = [], i; for (i = 0; i < 6; i++) s.push(r1(x + r * Math.cos(i * Math.PI / 3)) + ',' + r1(y + r * Math.sin(i * Math.PI / 3))); return '<polygon points="' + s.join(' ') + '" fill="#fcd34d" stroke="#92400e" stroke-width="3"/>'; }
  /** One molecule as balls; glucose is a six-sided ring. */
  function mol(kind, x, y) {
    var s = kind === 'glucose' ? hexa(x, y, 19) : kind === 'CO₂' ? dot(x - 13, y, 9, '#ef4444') + dot(x + 13, y, 9, '#ef4444') + dot(x, y, 10, '#475569') : kind === 'O₂' ? dot(x - 8, y, 10, '#ef4444') + dot(x + 8, y, 10, '#ef4444') : kind === 'H₂O' ? dot(x - 10, y + 8, 6, '#fff') + dot(x + 10, y + 8, 6, '#fff') + dot(x, y, 10, '#ef4444') : '<rect x="' + (x - 18) + '" y="' + (y - 10) + '" width="36" height="20" rx="6" fill="' + (kind === 'ATP' ? '#fde047' : '#c4b5fd') + '" stroke="#334155" stroke-width="2"/>';
    return '<g class="mol">' + s + '</g>';
  }
  /** Chloroplast: green oval, w x h around (x, y), with three stacks of discs. */
  function plastid(x, y, w, h) {
    var s = '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w / 2 + '" ry="' + h / 2 + '" fill="#dcfce7" stroke="#15803d" stroke-width="4"/>', i, k;
    for (i = -1; i < 2; i++) for (k = 0; k < 4; k++) s += '<rect x="' + r1(x + i * w * 0.24 - w * 0.08) + '" y="' + r1(y - h * 0.2 + k * h * 0.11) + '" width="' + r1(w * 0.16) + '" height="' + r1(h * 0.085) + '" rx="4" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>';
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, cols, p;
    if (c.game === 'count') {
      cols = Math.min(c.n, 6);
      for (i = 0; i < c.n; i++) s += mol(c.from, 200 + (i % cols - (cols - 1) / 2) * 58, (c.n > 6 ? 40 : 62) + (i / cols | 0) * 46);
      s += KL.svg.arrow(200, 124, 200, 166, INK, 5) + '<rect x="70" y="180" width="260" height="70" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/>';
      return s + (done ? '<g class="found" data-n="' + n + '">' + big(146, 226, String(n) + ' ×', RED, 32) + mol(c.to, 246, 215).replace('class="mol"', 'class="res"') + '</g>' : big(200, 227, '?', '#94a3b8', 36));
    }
    s += plastid(228, 137, 300, 200) + path('M36,24 V250', '#166534', 9) + path('M36,120 V154', '#f1f5f9', 10);
    p = [[156, 117], [190, 205], [36, 137]][n];
    return s + (done ? '<g class="found" data-n="' + n + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (n === 0 ? 46 : n === 1 ? 20 : 27) + '" fill="none" stroke="' + RED + '" stroke-width="7"/></g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-photosynthesis-w', '.b10ph .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10ph .wk-seg{flex-wrap:wrap}.b10ph .wk-seg button{min-height:46px;min-width:48px}.b10ph .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10ph'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, COUNTS: COUNTS, SPOTS: SPOTS, mol: mol, plastid: plastid, hexa: hexa, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-photosynthesis/leaf-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
