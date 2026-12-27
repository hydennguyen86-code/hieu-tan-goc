/* Widget for c12-amine: (1) class of an amine from the carbons on N; (2) litmus colour in acids, bases and very weak bases.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** degree game: count the carbons bonded to N. litmus game: acid red, soluble base blue, neutral or too weak = no change. */
  function degree(c) { return c.onN - 1; }
  function litmus(c) { return c.kind === 'base' ? 0 : c.kind === 'weak' ? 1 : 2; }
  function found(c) { return c.game === 'degree' ? degree(c) : litmus(c); }
  var DEG = [q('Bậc một', 'Primary'), q('Bậc hai', 'Secondary'), q('Bậc ba', 'Tertiary')];
  function deg(id, f, onN, answer, why) { return { id: id, game: 'degree', onN: onN, opts: DEG, answer: answer, ask: q(f + ' là amine bậc mấy?', 'What class of amine is ' + f + '?'), why: why }; }
  var DEGS = [
    deg('a1', 'CH₃–NH₂', 1, 0, q('N gắn đúng một C, còn hai H.', 'N holds one C and keeps two H.')),
    deg('a2', '(CH₃)₃N', 3, 2, q('Cả ba chỗ của N đều gắn C.', 'All three places on N hold C.')),
    deg('a3', '(C₂H₅)₃N', 3, 2, q('Ba nhóm ethyl cùng gắn vào N.', 'Three ethyl groups sit on N.')),
    deg('a4', 'CH₃–NH–CH₃', 2, 1, q('N gắn hai C, còn một H.', 'N holds two C and keeps one H.')),
    deg('a5', 'C₆H₅–NH–CH₃', 2, 1, q('Một C của vòng, một C của methyl.', 'One C from the ring and one from methyl.')),
    deg('a6', 'C₆H₅–NH₂', 1, 0, q('Vòng có sáu C nhưng chỉ một C chạm vào N.', 'The ring has six C, but just one touches N.'))
  ];
  var LIT = [q('Hoá xanh', 'Turns blue'), q('Không đổi màu', 'No change'), q('Hoá đỏ', 'Turns red')];
  function lit(id, kind, v, e, answer, why) { return { id: id, game: 'litmus', kind: kind, opts: LIT, answer: answer, ask: q('Nhúng quỳ tím vào ' + v + '. Quỳ thế nào?', 'Dip purple litmus in ' + e + '. What happens?'), why: why }; }
  var LITS = [
    lit('b1', 'acid', 'giấm ăn', 'vinegar', 2, q('Giấm chứa acetic acid.', 'Vinegar holds acetic acid.')),
    lit('b2', 'base', 'dung dịch methylamine', 'methylamine solution', 0, q('N nhận H⁺ của nước, để lại OH⁻.', 'N takes H⁺ from water and leaves OH⁻.')),
    lit('b3', 'base', 'dung dịch ammonia', 'ammonia solution', 0, q('Ammonia cũng nhận H⁺ như vậy.', 'Ammonia takes H⁺ in the same way.')),
    lit('b4', 'weak', 'nước lắc với aniline', 'water shaken with aniline', 1, q('Aniline có tính base, nhưng quá yếu để đổi màu quỳ.', 'Aniline is a base, but too weak to change litmus.')),
    lit('b5', 'weak', 'nước đường', 'sugar water', 1, q('Đường không cho cũng không nhận H⁺.', 'Sugar neither gives nor takes H⁺.')),
    lit('b6', 'acid', 'nước cốt chanh', 'lemon juice', 2, q('Chanh chứa nhiều citric acid.', 'Lemon is rich in citric acid.'))
  ];
  var GAMES = [
    { id: 'degree', task: 'c12am-t1', name: q('Bậc mấy', 'Which class'), rule: q('Đếm số nguyên tử C gắn thẳng vào N.', 'Count the C atoms bonded straight to N.'), cases: DEGS },
    { id: 'litmus', task: 'c12am-t2', name: q('Quỳ đổi màu gì', 'Litmus colour'), rule: q('Base đủ mạnh làm quỳ xanh, acid làm quỳ đỏ.', 'A strong enough base turns litmus blue; an acid turns it red.'), cases: LITS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), P = [[96, 110], [304, 110], [200, 214]], i;
    if (c.game === 'degree') {
      s += path('M176,110 H120 M224,110 H280 M200,140 V190', INK, 5) + big(200, 124, 'N', '#2563eb', 44);
      for (i = 0; i < 3; i += 1) s += '<circle cx="' + P[i][0] + '" cy="' + P[i][1] + '" r="24" fill="' + (!done ? '#e2e8f0' : i < c.onN ? '#fb923c' : '#fff') + '" stroke="' + INK + '" stroke-width="4"/>';
      return done ? s + '<g class="found" data-n="' + n + '">' + big(330, 230, String(n + 1), '#c2410c', 54) + '</g>' : s + big(330, 230, '?', RED, 54);
    }
    s += '<path d="M130,110 V220 Q130,246 156,246 H244 Q270,246 270,220 V110" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>';
    s += '<rect x="184" y="26" width="32" height="90" fill="#a78bfa" stroke="' + INK + '" stroke-width="3"/><rect x="184" y="116" width="32" height="76" fill="' + (done ? ['#2563eb', '#a78bfa', '#dc2626'][n] : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>';
    return done ? s + '<g class="found" data-n="' + n + '"></g>' : s + big(330, 200, '?', RED, 54);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-amine-w', '.c12am .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12am .wk-seg{flex-wrap:wrap}.c12am .wk-seg button{min-height:46px;min-width:48px}.c12am .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12am'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DEGS: DEGS, LITS: LITS, degree: degree, litmus: litmus, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-amine/nitrogen-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
