/* Widget for p10-moment: (1) which way a loaded rod tips, (2) the moment of one force (or a couple) about an axis.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from moment(c),
 * and arrows are drawn from the same numbers. Frame copied from p10-newton-laws. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (N·m|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var WAY = [q('Nghiêng trái', 'Tips left'), q('Nghiêng phải', 'Tips right'), q('Nằm yên', 'Stays level')];
  /** Downward forces on a rod pivoted in the middle: [place in marks from the pivot (left is negative), newtons]. */
  function turn(id, fs, answer, ask, why) { return { id: id, game: 'turn', fs: fs, opts: WAY, answer: answer, ask: ask, why: why }; }
  var TURNS = [
    turn('j1', [[-3, 20], [2, 20]], 0, q('Hai lực bằng nhau, bên trái xa trục hơn.', 'Two equal forces; the left one is further out.'), q('Trái 3 × 20 = 60, phải 2 × 20 = 40. Bên trái thắng.', 'Left 3 × 20 = 60, right 2 × 20 = 40. The left wins.')),
    turn('j2', [[-2, 30], [3, 20]], 2, q('Trái 30 N ở vạch 2, phải 20 N ở vạch 3.', 'Left 30 N at mark 2, right 20 N at mark 3.'), q('Hai bên cùng bằng 60, tác dụng quay bù nhau.', 'Both sides give 60, so the turning effects cancel.')),
    turn('j3', [[-4, 10], [1, 40]], 2, q('Lực nhỏ ở xa, lực lớn ở gần.', 'A small force far out, a large one close in.'), q('4 × 10 bằng 1 × 40. Lực nhỏ ở xa giữ được lực lớn ở gần.', '4 × 10 equals 1 × 40. Far out, a small force holds a large one.')),
    turn('j4', [[-1, 50], [3, 20]], 1, q('Trái 50 N ở vạch 1, phải 20 N ở vạch 3.', 'Left 50 N at mark 1, right 20 N at mark 3.'), q('Trái 50, phải 60. Lực lớn hơn vẫn thua vì ở gần trục.', 'Left 50, right 60. The larger force loses: it is too close in.')),
    turn('j5', [[-2, 30], [1, 20], [3, 20]], 1, q('Bên phải có hai lực.', 'There are two forces on the right.'), q('Trái 60. Phải cộng lại: 20 + 60 = 80.', 'Left 60. Add the right side: 20 + 60 = 80.')),
    turn('j6', [[-4, 20], [1, 10], [3, 20]], 0, q('Một lực bên trái, hai lực bên phải.', 'One force on the left, two on the right.'), q('Trái 80. Phải chỉ có 10 + 60 = 70.', 'Left 80. The right has just 10 + 60 = 70.'))
  ];
  /** art: how the force acts; f in N; len: handle in m; d: distance from the axis to the line of the force, in m; two: a couple. */
  function arm(id, art, f, len, d, keys, answer, ask, why) { return { id: id, game: 'arm', art: art, f: f, len: len, d: d, keys: keys, opts: keys.map(function (n) { return q(n + ' N·m', n + ' N·m'); }), answer: answer, ask: ask, why: why }; }
  var ARMS = [
    arm('k1', 'square', 50, 0.2, 0.2, [100, 250, 10], 2, q('Cờ lê dài 0,2 m, ấn vuông góc 50 N.', 'A 0.2 m spanner, pushed at right angles with 50 N.'), q('50 × 0,2. Nhân lực với khoảng cách tới trục.', '50 × 0.2. Multiply the force by the distance to the axis.')),
    arm('k2', 'square', 50, 0.4, 0.4, [20, 10, 5], 0, q('Vẫn 50 N, cờ lê dài gấp đôi.', 'Still 50 N, a spanner twice as long.'), q('Xa trục gấp đôi thì tác dụng quay gấp đôi.', 'Twice as far from the axis, twice the turning effect.')),
    arm('k3', 'square', 100, 0.2, 0.2, [20, 10, 40], 0, q('Cờ lê ngắn 0,2 m, ấn mạnh 100 N.', 'The short 0.2 m spanner, pushed hard with 100 N.'), q('Lực gấp đôi cũng được như cán dài gấp đôi.', 'Twice the force does the same as twice the handle.')),
    arm('k4', 'along', 50, 0.4, 0, [20, 0, 10], 1, q('Cán 0,4 m, kéo 50 N dọc theo cán.', 'A 0.4 m handle, pulled with 50 N along itself.'), q('Đường của lực đi qua trục nên không làm quay chút nào.', 'The line of the force runs through the axis, so it turns nothing.')),
    arm('k5', 'slant', 50, 0.4, 0.2, [20, 10, 0], 1, q('Cán 0,4 m, lực 50 N xiên. Đường của lực cách trục 0,2 m.', 'A 0.4 m handle and a slanted 50 N. The line of the force passes 0.2 m from the axis.'), q('Tính theo khoảng cách vuông góc 0,2 m, không theo chiều dài cán.', 'Use the perpendicular distance 0.2 m, not the length of the handle.')),
    arm('k6', 'wheel', 30, 0.2, 0.2, [0, 6, 12], 2, q('Vô lăng bán kính 0,2 m, hai tay kéo ngược chiều nhau, mỗi tay 30 N.', 'A wheel of radius 0.2 m; two hands pull opposite ways, 30 N each.'), q('Hợp lực bằng 0, nhưng hai tay cùng làm quay một chiều: 6 + 6.', 'The resultant is 0, yet both hands turn it the same way: 6 + 6.'))
  ];
  var GAMES = [
    { id: 'turn', task: 'p10mo-t1', name: q('Thanh nghiêng về đâu?', 'Which way does it tip?'), rule: q('Thanh nhẹ, trục ở giữa. Mỗi vạch cách nhau như nhau.', 'A light rod with its axis in the middle. The marks are evenly spaced.'), cases: TURNS },
    { id: 'arm', task: 'p10mo-t2', name: q('Quay mạnh cỡ nào?', 'How strong is the turn?'), rule: q('Chấm đen là trục quay. Con tính tác dụng làm quay quanh trục.', 'The black dot is the axis. Work out the turning effect about it.'), cases: ARMS }
  ];
  var NEED = 4, STEP = 40;

  /** Turning effect: positive to the right (clockwise). In marks x newtons for a rod, in N·m for a spanner. */
  function moment(c) { return c.game === 'turn' ? c.fs.reduce(function (t, f) { return t + f[0] * f[1]; }, 0) : r1(c.f * c.d * (c.art === 'wheel' ? 2 : 1)); }
  function rod(fs, tilt) {   // the rod, its marks and its loads, turned by tilt degrees
    var s = '<rect x="22" y="120" width="356" height="10" rx="3" fill="#d6a26a" stroke="' + INK + '" stroke-width="2"/>';
    for (var k = -4; k <= 4; k++) if (k) s += path('M' + (200 + k * STEP) + ',114 V120', INK, 2.5);
    s += fs.map(function (f) { return KL.svg.arrow(200 + f[0] * STEP, 118 - 14 - f[1] * 1.1, 200 + f[0] * STEP, 112, BLUE, 6); }).join('');
    return '<g transform="rotate(' + (tilt || 0) + ' 200 125)">' + s + '</g>';
  }
  function pivot() { return '<path d="M200,132 L176,176 H224 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function turnPic(c, done) {
    var m = moment(c), L = 0, R = 0; c.fs.forEach(function (f) { if (f[0] < 0) L -= f[0] * f[1]; else R += f[0] * f[1]; });
    var s = rod(c.fs, 0) + pivot() + c.fs.map(function (f) { return num(200 + f[0] * STEP, 92 - f[1] * 1.1, f[1], 'N', BLUE); }).join('');
    if (done) s += '<g class="found" data-m="' + m + '">' + same(90, 210, String(L), RED) + same(310, 210, String(R), RED) + (m ? KL.svg.arrow(200, 240, m > 0 ? 270 : 130, 240, GREEN, 7) : same(200, 246, '=', GREEN)) + '</g>';
    return s;
  }
  function armPic(c, done) {
    var len = c.len * 550, s = '', x = 70, y = 160;
    if (c.art === 'wheel') s += '<circle cx="200" cy="130" r="70" fill="none" stroke="' + INK + '" stroke-width="9"/>' + path('M130,130 H270', INK, 6) + dot(200, 130, 9, INK) + KL.svg.arrow(118, 130, 118, 70, BLUE, 7) + KL.svg.arrow(282, 130, 282, 190, BLUE, 7) + num(76, 110, c.f, 'N', BLUE) + num(328, 160, c.f, 'N', BLUE);
    else {
      s += '<rect x="' + (x - 18) + '" y="' + (y - 18) + '" width="' + (len + 30) + '" height="36" rx="16" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x, y, 9, INK);
      if (c.art === 'square') s += KL.svg.arrow(x + len, y - 24 - c.f * 0.9, x + len, y - 22, BLUE, 7) + num(x + len + 46, y - 44, c.f, 'N', BLUE);
      if (c.art === 'along') s += KL.svg.arrow(x + len + 18, y, x + len + 78, y, BLUE, 7) + num(x + len + 46, y - 22, c.f, 'N', BLUE);
      if (c.art === 'slant') s += path('M' + (x + len) + ',' + y + ' L' + r1(x + len - 200 * 0.866) + ',' + (y - 100 + 200) + '', '#64748b', 2, ' stroke-dasharray="6 5"') + KL.svg.arrow(x + len, y, r1(x + len + 60 * 0.866), y - 30, BLUE, 7) + num(x + len + 42, y - 48, c.f, 'N', BLUE) + path('M' + x + ',' + y + ' L' + r1(x + len * 0.25) + ',' + r1(y + len * 0.433), RED, 4);
      var up = c.art === 'slant'; s += path('M' + x + ',' + (up ? y - 32 : y + 40) + ' H' + (x + len), INK, 2) + num(x + len / 2, up ? y - 64 : y + 66, c.len, 'm');
    }
    if (done) s += '<g class="found" data-m="' + moment(c) + '">' + num(200, 40, moment(c), 'N·m', RED) + '</g>';
    return s;
  }
  function draw(c, done) { return '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' + (c.game === 'turn' ? turnPic(c, done) : armPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-moment-w', '.p10mo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10mo .wk-seg{flex-wrap:wrap}.p10mo .wk-seg button{min-height:46px;min-width:48px}.p10mo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10mo'), redraw = [];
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

  mount.model = { marks: marks, TURNS: TURNS, ARMS: ARMS, GAMES: GAMES, NEED: NEED, STEP: STEP, moment: moment, rod: rod, pivot: pivot, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-moment/turn-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
