/* Widget for b10-microbes: (1) doubling in a dish; (2) the four parts of the growth curve.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (con|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Doubling every g minutes for t minutes. */
  function grow(n0, g, t) { var k = t / g, n = n0, i; for (i = 0; i < k; i++) n *= 2; return n; }
  var CURVE = { lag: 0, log: 1, stationary: 2, death: 3 };
  function found(c) { return c.game === 'count' ? grow(c.n0, c.g, c.t) : c.phase === 'log' ? 0 : c.phase === 'death' ? 1 : 2; }
  function count(id, n0, g, t, keys, answer, ask, why) { return { id: id, game: 'count', n0: n0, g: g, t: t, keys: keys, opts: keys.map(function (k) { return q(k + ' con', k + ' cells'); }), answer: answer, ask: ask, why: why }; }
  var DISHES = [
    count('n1', 1, 20, 60, [8, 3, 6], 0, q('Có 1 vi khuẩn, cứ 20 phút chia đôi. Sau 60 phút có bao nhiêu?', 'There is 1 bacterium, dividing every 20 minutes. How many after 60 minutes?'), q('Ba lần chia: 1, 2, 4, 8.', 'Three divisions: 1, 2, 4, 8.')),
    count('n2', 3, 30, 60, [6, 9, 12], 2, q('Có 3 con, cứ 30 phút chia đôi. Sau 60 phút có bao nhiêu?', 'There are 3 cells, dividing every 30 minutes. How many after 60 minutes?'), q('Hai lần chia: 3, 6, 12.', 'Two divisions: 3, 6, 12.')),
    count('n3', 2, 15, 60, [8, 16, 32], 2, q('Có 2 con, cứ 15 phút chia đôi. Sau 60 phút có bao nhiêu?', 'There are 2 cells, dividing every 15 minutes. How many after 60 minutes?'), q('Bốn lần gấp đôi, bắt đầu từ 2.', 'Doubled four times, starting from 2.')),
    count('n4', 5, 40, 80, [10, 20, 15], 1, q('Có 5 con, cứ 40 phút chia đôi. Sau 80 phút có bao nhiêu?', 'There are 5 cells, dividing every 40 minutes. How many after 80 minutes?'), q('5, 10, rồi 20.', '5, 10, then 20.')),
    count('n5', 4, 30, 90, [12, 32, 16], 1, q('Có 4 con, cứ 30 phút chia đôi. Sau 90 phút có bao nhiêu?', 'There are 4 cells, dividing every 30 minutes. How many after 90 minutes?'), q('4, 8, 16, rồi 32.', '4, 8, 16, then 32.')),
    count('n6', 7, 60, 60, [14, 8, 49], 0, q('Có 7 con, cứ 60 phút chia đôi. Sau 60 phút có bao nhiêu?', 'There are 7 cells, dividing every 60 minutes. How many after 60 minutes?'), q('Mới đủ thời gian cho một lần chia.', 'There is time for just one division.'))
  ];
  var TREND = [q('Tăng vọt', 'It shoots up'), q('Giảm dần', 'It falls'), q('Gần như không đổi', 'It hardly changes')];
  function flask(id, phase, answer, ask, why) { return { id: id, game: 'curve', phase: phase, opts: TREND, answer: answer, ask: ask, why: why }; }
  var FLASKS = [
    flask('u1', 'lag', 2, q('Vi khuẩn vừa được chuyển vào bình thức ăn mới. Số con lúc này thế nào?', 'Bacteria have just been moved to a flask of new food. What is their number doing?'), q('Chúng còn đang làm enzyme cho món mới.', 'They are still making enzymes for the new meal.')),
    flask('u2', 'log', 0, q('Đã quen thức ăn, chỗ còn rộng, chất thải chưa nhiều. Số con thế nào?', 'They are used to the food, with plenty of room and little waste. What is their number doing?'), q('Ai cũng chia đôi đều đặn.', 'Every one divides steadily.')),
    flask('u3', 'log', 0, q('Người ta liên tục thêm thức ăn và rút chất thải ra khỏi bình đang lớn nhanh. Số con thế nào?', 'Food keeps being added and waste removed from a fast-growing flask. What is their number doing?'), q('Không có gì cản thì chúng cứ chia.', 'With nothing in the way they go on dividing.')),
    flask('u4', 'death', 1, q('Thức ăn hết sạch, acid đặc lại. Số con sống thế nào?', 'The food is gone and acid has built up. What is the number of living cells doing?'), q('Số chết nhiều hơn số sinh ra.', 'More die than are born.')),
    flask('u5', 'death', 1, q('Bình cũ đã để quên hai tuần. Số con sống thế nào?', 'An old flask was forgotten for two weeks. What is the number of living cells doing?'), q('Không ai tiếp thức ăn cho chúng.', 'Nobody has fed them.')),
    flask('u6', 'stationary', 2, q('Thức ăn bắt đầu thiếu. Cứ một con sinh ra thì có một con chết. Tổng số thế nào?', 'Food is running short. For each cell born, one dies. What is the total doing?'), q('Sinh bù chết nên tổng đứng yên.', 'Births match deaths, so the total stands still.'))
  ];
  var GAMES = [
    { id: 'count', task: 'b10mi-t1', name: q('Đĩa có bao nhiêu con?', 'How many in the dish?'), rule: q('Đếm xem có mấy lần chia, rồi gấp đôi bấy nhiêu lần.', 'Count the divisions, then double that many times.'), cases: DISHES },
    { id: 'curve', task: 'b10mi-t2', name: q('Đường cong đi đâu?', 'Which way does the curve go?'), rule: q('Hỏi hai điều: có đủ thức ăn không, chất thải nhiều chưa?', 'Ask two things: is there enough food, and how much waste is there?'), cases: FLASKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function germ(x, y, k) { return '<rect class="germ" x="' + r1(x - 14 * k) + '" y="' + r1(y - 7 * k) + '" width="' + 28 * k + '" height="' + 14 * k + '" rx="' + 7 * k + '" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>'; }
  /** The four-part growth curve inside a box; hot = index of the part drawn in red. */
  function curve(x, y, w, h, hot) {
    var P = [['M0,1 L0.18,0.98', 0], ['M0.18,0.98 C0.3,0.94 0.36,0.2 0.5,0.12', 1], ['M0.5,0.12 C0.56,0.08 0.66,0.08 0.74,0.1', 2], ['M0.74,0.1 C0.84,0.14 0.92,0.5 1,0.72', 3]];
    var at = function (d) { return d.replace(/([\d.]+),([\d.]+)/g, function (m, a, b) { return r1(x + a * w) + ',' + r1(y - h + b * h); }); };
    return path('M' + x + ',' + r1(y - h - 6) + ' V' + (y + 4) + ' H' + (x + w + 8), INK, 3.5) + P.map(function (p, i) { return path(at(p[0]), hot === i ? RED : '#94a3b8', hot === i ? 9 : 6); }).join('');
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, m, cols;
    if (c.game === 'count') {
      s += '<ellipse cx="200" cy="116" rx="186" ry="100" fill="#fefce8" stroke="' + INK + '" stroke-width="4"/>';
      m = done ? n : c.n0; cols = m > 20 ? 8 : m > 8 ? 5 : 4;
      for (i = 0; i < m; i++) s += germ(200 + ((i % cols) - (Math.min(cols, m) - 1) / 2) * 36, 116 + ((i / cols | 0) - (Math.ceil(m / cols) - 1) / 2) * 28, 1);
      return s + (done ? '<g class="found" data-n="' + n + '">' + big(200, 254, String(n), RED, 30) + '</g>' : '');
    }
    return s + (done ? '<g class="found" data-n="' + n + '">' + curve(44, 236, 312, 180, CURVE[c.phase]) + '</g>' : curve(44, 236, 312, 180, -1));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-microbes-w', '.b10mi .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10mi .wk-seg{flex-wrap:wrap}.b10mi .wk-seg button{min-height:46px;min-width:48px}.b10mi .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10mi'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DISHES: DISHES, FLASKS: FLASKS, grow: grow, germ: germ, curve: curve, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-microbes/growth-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
