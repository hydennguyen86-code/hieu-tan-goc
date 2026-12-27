/* Widget for c10-electron-balance: (1) whether an element gives, keeps or takes electrons; (2) which side needs more particles so that electrons match.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** who game: b, a = oxidation number before and after. fit game: g = electrons given by a single donor, k = electrons taken by a single acceptor. */
  function who(c) { return c.a > c.b ? 0 : c.a < c.b ? 2 : 1; }
  function fit(c) { return c.g < c.k ? 0 : c.g > c.k ? 2 : 1; }
  function found(c) { return c.game === 'who' ? who(c) : fit(c); }
  var WHO = [q('Cho electron', 'Gives electrons'), q('Không cho, không nhận', 'Neither gives nor takes'), q('Nhận electron', 'Takes electrons')];
  function g1(id, b, a, answer, vi, e, why) { return { id: id, game: 'who', b: b, a: a, opts: WHO, answer: answer, ask: q(vi, e), why: why }; }
  var ATOMS = [
    g1('a1', 0, 3, 0, 'Nhôm trong giấy bạc gói đồ ăn, tan thành Al³⁺', 'Aluminium in kitchen foil, dissolving into Al³⁺', q('Từ không lên dương thì phải mất bớt electron.', 'Going from zero to plus means losing electrons.')),
    g1('a2', 1, 0, 2, 'Bạc trong Ag₂S, trở lại thành kim loại Ag', 'Silver in Ag₂S, turning back into the metal Ag', q('Từ dương về không thì phải thêm electron.', 'Going from plus back to zero means gaining electrons.')),
    g1('a3', -1, -2, 2, 'Oxygen trong H₂O₂, thành H₂O', 'Oxygen in H₂O₂, turning into H₂O', q('Trong H₂O₂ nó mới âm một; trong nước nó âm hai.', 'In H₂O₂ it is just minus one; in water it is minus two.')),
    g1('a4', 2, 2, 1, 'Calcium trong đá vôi CaCO₃, nung thành CaO', 'Calcium in limestone CaCO₃, heated into CaO', q('Trước và sau nó đều là dương hai.', 'It is plus two before and after.')),
    g1('a5', 6, 6, 1, 'Lưu huỳnh trong H₂SO₄, gặp xút thành Na₂SO₄', 'Sulfur in H₂SO₄, meeting caustic soda to form Na₂SO₄', q('Nhóm SO₄ đi nguyên từ chất này sang chất kia.', 'The SO₄ group moves across in a single piece.')),
    g1('a6', 2, 3, 0, 'Sắt trong FeCl₂, thành FeCl₃', 'Iron in FeCl₂, turning into FeCl₃', q('Nó mất thêm một electron nữa.', 'It loses another electron.'))
  ];
  var FIT = [q('Nhiều hạt cho hơn', 'More givers'), q('Hai bên bằng nhau', 'As many of each'), q('Nhiều hạt nhận hơn', 'More takers')];
  function g2(id, g, k, answer, vi, e, why) { return { id: id, game: 'fit', g: g, k: k, opts: FIT, answer: answer, ask: q(vi, e), why: why }; }
  var PAIRS = [
    g2('b1', 3, 1, 2, 'Al cho ba electron, Ag⁺ nhận một', 'Al gives three electrons, Ag⁺ takes one', q('Một Al nuôi được ba Ag⁺.', 'A single Al feeds three Ag⁺.')),
    g2('b2', 1, 2, 0, 'Na cho một electron, Cl₂ nhận hai', 'Na gives one electron, Cl₂ takes two', q('Hai Na góp lại mới đủ cho một Cl₂.', 'Two Na must chip in for a single Cl₂.')),
    g2('b3', 1, 5, 0, 'Fe²⁺ cho một electron, MnO₄⁻ nhận năm', 'Fe²⁺ gives one electron, MnO₄⁻ takes five', q('Phải năm Fe²⁺ góp lại mới đủ.', 'Five Fe²⁺ must chip in.')),
    g2('b4', 2, 2, 1, 'Zn cho hai electron, Cu²⁺ nhận hai', 'Zn gives two electrons, Cu²⁺ takes two', q('Cho bao nhiêu nhận bấy nhiêu, một đổi một.', 'What is given is taken: a straight swap.')),
    g2('b5', 2, 2, 1, 'Mg cho hai electron, S nhận hai', 'Mg gives two electrons, S takes two', q('Vừa khít, nên công thức là MgS.', 'A perfect fit, so the formula is MgS.')),
    g2('b6', 2, 1, 2, 'Cu cho hai electron, Fe³⁺ nhận một', 'Cu gives two electrons, Fe³⁺ takes one', q('Một Cu cần tới hai Fe³⁺.', 'A single Cu needs two Fe³⁺.'))
  ];
  var GAMES = [
    { id: 'who', task: 'c10ox-t1', name: q('Ai cho, ai nhận', 'Who gives, who takes'), rule: q('Nguyên tố này làm gì với electron?', 'What does this element do with electrons?'), cases: ATOMS },
    { id: 'fit', task: 'c10ox-t2', name: q('Ghép cho vừa', 'Make it fit'), rule: q('Muốn không thừa electron nào thì cần bên nào nhiều hạt hơn?', 'To leave no electron over, which side needs more particles?'), cases: PAIRS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function ring(x, y, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-dasharray="6 5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'who') {
      s += dot(130, 138, 54, '#fde68a', 6);
      if (!done) return s + big(300, 166, '?', RED, 80);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 1) return s + path('M262,126 H324 M262,154 H324', INK, 11) + '</g>';
      return s + dot(314, 138, 16, '#60a5fa') + (n === 0 ? path('M202,138 H272 M254,120 L274,138 L254,156', GREEN, 9) : path('M280,138 H208 M226,120 L206,138 L226,156', RED, 9)) + '</g>';
    }
    for (i = 0; i < c.g; i++) s += dot(96, 137 + (i - (c.g - 1) / 2) * 42, 15, '#60a5fa');
    for (i = 0; i < c.k; i++) s += ring(214, 137 + (i - (c.k - 1) / 2) * 42, 15);
    s += path('M130,137 H176 M162,124 L178,137 L162,150', INK, 6);
    if (!done) return s + big(326, 166, '?', RED, 80);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 1) return s + path('M300,124 H352 M300,152 H352', INK, 11) + '</g>';
    return s + (n === 0 ? dot(326, 100, 15, '#60a5fa') + dot(326, 142, 15, '#60a5fa') + dot(326, 184, 15, '#60a5fa') : ring(326, 100, 15) + ring(326, 142, 15) + ring(326, 184, 15)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-electron-balance-w', '.c10ox .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10ox .wk-seg{flex-wrap:wrap}.c10ox .wk-seg button{min-height:46px;min-width:48px}.c10ox .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10ox'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ATOMS: ATOMS, PAIRS: PAIRS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-electron-balance/electron-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
