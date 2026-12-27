/* Widget for b10-enzyme: (1) how fast a team of enzymes works; (2) what became of the enzyme.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Rate rises with substrate until every enzyme is busy. One enzyme turns over k substrates a second. */
  function rate(e, s, k) { return Math.min(e, s) * k; }
  function found(c) { return c.game === 'busy' ? rate(c.e, c.s, c.k) : { fit: 0, block: 1, melt: 2 }[c.state]; }
  function busy(id, e, s, k, keys, answer, why) { return { id: id, game: 'busy', e: e, s: s, k: k, keys: keys, opts: keys.map(function (n) { return q(n + ' chất mỗi giây', n + ' a second'); }), answer: answer, ask: q(e + ' enzyme, lúc nào cũng có ' + s + ' cơ chất chờ. Mỗi enzyme cắt ' + k + ' cái mỗi giây. Cả nhóm cắt được bao nhiêu?', e + ' enzymes, with ' + s + ' substrates always waiting. Each cuts ' + k + ' a second. How many does the team cut?'), why: why }; }
  var TEAMS = [
    busy('b1', 3, 3, 2, [6, 9, 12], 0, q('Cả 3 enzyme đều bận.', 'All 3 enzymes are busy.')),
    busy('b2', 3, 6, 2, [12, 18, 6], 2, q('Thêm cơ chất cũng vậy thôi: 3 enzyme đã kín việc.', 'More substrate changes nothing: all 3 are full.')),
    busy('b3', 4, 2, 3, [12, 8, 6], 2, q('Chỉ 2 enzyme có việc, 2 cái ngồi không.', 'Just 2 enzymes have work; 2 sit idle.')),
    busy('b4', 5, 9, 2, [18, 10, 45], 1, q('Có 5 enzyme thì tối đa 5 cơ chất được cắt cùng lúc.', 'With 5 enzymes at most 5 are cut at once.')),
    busy('b5', 6, 4, 5, [30, 20, 24], 1, q('4 enzyme bận, mỗi cái cắt 5.', '4 enzymes are busy, cutting 5 each.')),
    busy('b6', 2, 8, 7, [14, 56, 16], 0, q('Muốn nhanh hơn nữa thì phải thêm enzyme.', 'To go faster you must add enzyme.'))
  ];
  var FATE = [q('Vẫn chạy tốt', 'It works well'), q('Bị chiếm chỗ', 'Its slot is taken'), q('Hỏng dáng, ngừng hẳn', 'It loses its shape and stops')];
  function test(id, state, answer, ask, why) { return { id: id, game: 'state', state: state, opts: FATE, answer: answer, ask: ask, why: why }; }
  var TESTS = [
    test('s1', 'melt', 2, q('Amylase nước bọt, đun sôi 5 phút rồi để nguội. Nó ra sao?', 'Saliva amylase is boiled for 5 minutes, then cooled. How is it?'), q('Enzyme là protein, sôi thì bung ra, nguội cũng không gấp lại đúng.', 'An enzyme is a protein: boiling opens it and cooling does not refold it.')),
    test('s2', 'fit', 0, q('Pepsin của dạ dày ở pH 2 và 37 °C. Nó ra sao?', 'Stomach pepsin at pH 2 and 37 °C. How is it?'), q('Pepsin sinh ra để làm việc trong acid.', 'Pepsin is built to work in acid.')),
    test('s3', 'fit', 0, q('Enzyme của vi khuẩn suối nóng ở 75 °C. Nó ra sao?', 'An enzyme from a hot-spring germ at 75 °C. How is it?'), q('Mỗi enzyme có nhiệt độ hợp riêng.', 'Each enzyme has its own best temperature.')),
    test('s4', 'block', 1, q('Thêm một chất có dáng gần giống cơ chất nhưng không cắt được. Enzyme ra sao?', 'Add a substance shaped almost like the substrate but uncuttable. How is the enzyme?'), q('Nó kẹt trong khe, cơ chất thật phải chờ.', 'It sits in the slot and the real substrate must wait.')),
    test('s5', 'block', 1, q('Penicillin chui vào khe của enzyme xây thành vi khuẩn. Enzyme ra sao?', 'Penicillin gets into the slot of the enzyme that builds the germ’s wall. How is the enzyme?'), q('Không còn khe trống thì không xây được thành.', 'With no free slot, no wall is built.')),
    test('s6', 'melt', 2, q('Pepsin rời dạ dày, rơi vào ruột non có pH 8. Nó ra sao?', 'Pepsin leaves the stomach for the small intestine at pH 8. How is it?'), q('pH lạ làm lệch các chỗ mang điện nên khối gấp bung ra.', 'A strange pH shifts the charges, so the fold comes apart.'))
  ];
  var GAMES = [
    { id: 'busy', task: 'b10en-t1', name: q('Đội thợ có kịp không?', 'Can the team keep up?'), rule: q('Mỗi lúc, một enzyme chỉ ôm được một cơ chất.', 'An enzyme can hold just one substrate at a time.'), cases: TEAMS },
    { id: 'state', task: 'b10en-t2', name: q('Enzyme ra sao?', 'How is the enzyme?'), rule: q('Khe phải đúng dáng và còn trống thì enzyme mới làm việc.', 'An enzyme works just when its slot has the right shape and is free.'), cases: TESTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Enzyme with a V-shaped slot on top; x, y = centre, k = scale. */
  function enzyme(x, y, k, c) { return '<path class="enz" d="M' + r1(x - 34 * k) + ',' + r1(y - 18 * k) + ' L' + r1(x - 15 * k) + ',' + r1(y - 18 * k) + ' L' + x + ',' + r1(y + 6 * k) + ' L' + r1(x + 15 * k) + ',' + r1(y - 18 * k) + ' L' + r1(x + 34 * k) + ',' + r1(y - 18 * k) + ' Q' + r1(x + 42 * k) + ',' + r1(y + 26 * k) + ' ' + x + ',' + r1(y + 26 * k) + ' Q' + r1(x - 42 * k) + ',' + r1(y + 26 * k) + ' ' + r1(x - 34 * k) + ',' + r1(y - 18 * k) + ' Z" fill="' + (c || '#93c5fd') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Substrate that fits the slot; its tip sits at x, y. */
  function sub(x, y, k, c) { return '<path class="sub" d="M' + x + ',' + r1(y) + ' L' + r1(x - 15 * k) + ',' + r1(y - 24 * k) + ' L' + r1(x + 15 * k) + ',' + r1(y - 24 * k) + ' Z" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Unfolded enzyme: a loose thread. */
  function thread(x, y, k) { return path('M' + r1(x - 44 * k) + ',' + y + ' q' + r1(14 * k) + ',' + r1(-34 * k) + ' ' + r1(24 * k) + ',0 q' + r1(10 * k) + ',' + r1(34 * k) + ' ' + r1(22 * k) + ',' + r1(-4 * k) + ' q' + r1(12 * k) + ',' + r1(-34 * k) + ' ' + r1(22 * k) + ',' + r1(4 * k) + ' q' + r1(8 * k) + ',' + r1(24 * k) + ' ' + r1(22 * k) + ',' + r1(-8 * k), '#3b82f6', 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, x, w = Math.min(c.e, c.s);
    if (c.game === 'busy') {
      for (i = 0; i < c.e; i++) { x = 200 + (i - (c.e - 1) / 2) * 62; s += enzyme(x, 176, 0.8) + (done && i < w ? '<g class="busy">' + sub(x, 180, 0.8) + '</g>' : ''); }
      for (i = 0; i < c.s - (done ? w : 0); i++) s += sub(200 + (i - (c.s - (done ? w : 0) - 1) / 2) * 38, 80, 0.8);
      return s + (done ? '<g class="found" data-n="' + n + '">' + big(200, 250, w + ' × ' + c.k + ' = ' + n, RED, 28) + '</g>' : '');
    }
    if (!done) return s + enzyme(200, 170, 2) + sub(200, 78, 2);
    return s + '<g class="found" data-n="' + n + '">' + (n === 2 ? thread(200, 180, 2) + sub(200, 78, 2) : enzyme(200, 170, 2) + sub(200, 182, 2, n === 1 ? '#94a3b8' : '#fdba74') + (n === 1 ? sub(330, 78, 1.6) : '')) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-enzyme-w', '.b10en .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10en .wk-seg{flex-wrap:wrap}.b10en .wk-seg button{min-height:46px;min-width:48px}.b10en .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10en'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TEAMS: TEAMS, TESTS: TESTS, rate: rate, enzyme: enzyme, sub: sub, thread: thread, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-enzyme/slot-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
