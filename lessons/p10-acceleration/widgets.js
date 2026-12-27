/* Widget for p10-acceleration: (1) how much the velocity changes each second, (2) how far a velocity-time graph says something went.
 * Every guess comes before its result; only the first guess of a case counts. All numbers are made up; answers follow from the drawn
 * velocities (game 1) and from the area under the drawn line (game 2). Frame copied from p10-displacement-velocity. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (km\/h|m\/s|km|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Velocity-time axes. g: { x0, y0 (origin), kx (px per s), ky (px per m/s), tm, lo, hi, vs, ts (labelled values), ty (y of the time labels), top (y of the name of the v axis) }. */
  function axes(g) {
    var s = '', X = function (t) { return r1(g.x0 + g.kx * t); }, Y = function (v) { return r1(g.y0 - g.ky * v); };
    if (g.grid !== false) for (var t = 0; t <= g.tm; t += g.dt || 1) s += path('M' + X(t) + ',' + Y(g.lo) + ' V' + Y(g.hi), '#cbd5e1', 1);
    g.vs.forEach(function (v) { s += path('M' + X(0) + ',' + Y(v) + ' H' + X(g.tm), '#cbd5e1', 1) + same(g.x0 - 21, Y(v) + 7, minus(v), '#475569'); });
    s += path('M' + X(0) + ',' + Y(g.lo) + ' V' + (Y(g.hi) - 6), INK, 3) + path('M' + X(0) + ',' + Y(0) + ' H' + (X(g.tm) + 6), INK, 3);
    g.ts.forEach(function (v) { s += same(X(v), g.ty, String(v), '#475569'); });
    return s + same(g.x0 + 24, g.top, 'v (m/s)') + same(X(g.tm) + 47, Y(0) + 7, 't (s)');
  }
  /** The line through pts ([t, v]) on axes g; the area between it and the time axis is filled when `fill` is a colour. */
  function line(g, pts, color, fill) {
    var P = pts.map(function (p) { return r1(g.x0 + g.kx * p[0]) + ',' + r1(g.y0 - g.ky * p[1]); }), n = pts.length;
    var a = fill ? '<path class="area" d="M' + r1(g.x0 + g.kx * pts[0][0]) + ',' + g.y0 + ' L' + P.join(' L') + ' L' + r1(g.x0 + g.kx * pts[n - 1][0]) + ',' + g.y0 + ' Z" fill="' + fill + '" stroke="none"/>' : '';
    return a + path('M' + P.join(' L'), color || BLUE, 5, ' stroke-linejoin="round" stroke-linecap="round"');
  }

  /* ---------- cases ---------- */
  function acc(n) { var t = minus(n) + '\u00a0m/s²'; return { vi: t, en: t }; }
  function met(n) { return q(n + ' m', n + ' m'); }
  /** v0, v1: velocity at the start and after t seconds, right is positive; k: px for 1 m/s. */
  function rate(id, v0, v1, t, k, keys, answer, ask, why) { return { id: id, game: 'rate', v0: v0, v1: v1, t: t, k: k, keys: keys, opts: keys.map(acc), answer: answer, ask: ask, why: why }; }
  var RATE = [
    rate('r1', 4, 13, 3, 20, [3, 9, 13], 0, q('Xe máy vừa rời ngã tư, chạy nhanh dần.', 'A motorbike leaves a crossing and speeds up.'), q('Vận tốc thêm 9 m/s trong 3 s, tức mỗi giây thêm 3 m/s.', 'The velocity gains 9 m/s in 3 s, so 3 m/s each second.')),
    rate('r2', 12, 4, 4, 20, [2, -8, -2], 2, q('Ô tô chạy chậm lại để vào hẻm.', 'A car slows down to turn into an alley.'), q('Vận tốc bớt 8 m/s trong 4 s. Bớt đi thì ghi dấu trừ.', 'The velocity loses 8 m/s in 4 s. A loss gets a minus sign.')),
    rate('r3', 15, 15, 5, 18, [3, 15, 0], 2, q('Tàu điện chạy giữa hai ga, kim đồng hồ đứng im.', 'A metro train runs between stations, its needle still.'), q('Chạy nhanh nhưng vận tốc không đổi, nên không có gia tốc.', 'It runs fast, but the velocity does not change, so there is no acceleration.')),
    rate('r4', -2, -10, 2, 24, [4, -4, -8], 1, q('Xe goòng lùi về bên trái, càng lúc càng nhanh.', 'A cart rolls back to the left, faster and faster.'), q('Từ −2 tới −10 là đổi −8 m/s trong 2 s. Lùi nhanh dần mà gia tốc vẫn âm.', 'From −2 to −10 is a change of −8 m/s in 2 s. It speeds up, yet its acceleration is negative.')),
    rate('r5', 6, -4, 2, 24, [-1, -5, 5], 1, q('Bi lăn lên dốc bên phải, dừng rồi lăn ngược xuống.', 'A marble rolls up a slope on the right, stops and rolls back.'), q('Mũi tên lật chiều nên độ đổi là −10 m/s, không phải −2 m/s.', 'The arrow flips over, so the change is −10 m/s, not −2 m/s.')),
    rate('r6', -8, 0, 8, 30, [1, -1, -8], 0, q('Ô tô đang lùi thì đạp phanh cho tới lúc đứng yên.', 'A reversing car brakes until it stands still.'), q('Từ −8 lên 0 là đổi +8 m/s trong 8 s. Xe chậm lại mà gia tốc dương.', 'From −8 up to 0 is a change of +8 m/s in 8 s. It slows down, yet its acceleration is positive.'))
  ];
  var HI = { x0: 50, y0: 214, kx: 43, ky: 17, tm: 6, lo: 0, hi: 10, vs: [2, 4, 6, 8, 10], ts: [1, 2, 3, 4, 5, 6], ty: 240, top: 28 };
  var MID = { x0: 50, y0: 126, kx: 43, ky: 14, tm: 6, lo: -6, hi: 6, vs: [-6, -4, -2, 2, 4, 6], ts: [1, 2, 3, 4, 5, 6], ty: 240, top: 26 };
  function area(id, pts, g, keys, answer, ask, why) { return { id: id, game: 'area', pts: pts, g: g, keys: keys, opts: keys.map(met), answer: answer, ask: ask, why: why }; }
  var AREA = [
    area('g1', [[0, 6], [5, 6]], HI, [11, 6, 30], 2, q('Xe máy chạy đều. Sau 5 s xe đi được bao xa?', 'A motorbike runs steadily. How far does it go in 5 s?'), q('Phần tô là hình chữ nhật 6 × 5.', 'The shaded part is a 6 × 5 rectangle.')),
    area('g2', [[0, 0], [4, 8]], HI, [16, 32, 8], 0, q('Xe rời bến, nhanh dần. Sau 4 s xe đi được bao xa?', 'A bus leaves its stop and speeds up. How far does it go in 4 s?'), q('Phần tô là tam giác: nửa của 8 × 4.', 'The shaded part is a triangle: half of 8 × 4.')),
    area('g3', [[0, 4], [4, 10]], HI, [28, 40, 24], 0, q('Xe đang chạy thì tăng tốc. Sau 4 s xe đi được bao xa?', 'A moving car speeds up. How far does it go in 4 s?'), q('Phần tô là hình thang: (4 + 10) × 4 : 2.', 'The shaded part is a trapezium: (4 + 10) × 4 : 2.')),
    area('g4', [[0, 10], [4, 0]], HI, [40, 20, 10], 1, q('Xe phanh từ 10 m/s tới lúc dừng. Xe trượt thêm bao xa?', 'A car brakes from 10 m/s to a stop. How far does it still go?'), q('Phần tô là tam giác: nửa của 10 × 4.', 'The shaded part is a triangle: half of 10 × 4.')),
    area('g5', [[0, 0], [2, 8], [4, 8], [6, 0]], HI, [48, 32, 16], 1, q('Thang máy chạy lên, chạy đều rồi dừng. Thang lên cao bao nhiêu?', 'A lift starts, runs steadily, then stops. How high does it go?'), q('Ba mảnh: 8 + 16 + 8.', 'Three pieces: 8 + 16 + 8.')),
    area('g6', [[0, 6], [6, -6]], MID, [12, 18, 0], 2, q('Bi lăn lên dốc rồi lăn xuống. Sau 6 s bi cách chỗ đầu bao xa?', 'A marble rolls up a slope and back down. How far from its start is it after 6 s?'), q('Phần dưới trục là đoạn lăn về, bù hết phần phía trên.', 'The part under the axis is the way back. It cancels the part above.'))
  ];
  var GAMES = [
    { id: 'rate', task: 'p10ac-t1', name: q('Mỗi giây đổi bao nhiêu?', 'How much each second?'), rule: q('Chiều dương là bên phải. Hai mũi tên là vận tốc lúc đầu và lúc sau, cùng tỉ lệ. Mỗi giây vận tốc đổi bao nhiêu?', 'Right is positive. The arrows are the velocity before and after, to the same scale. How much does the velocity change each second?'), cases: RATE },
    { id: 'area', task: 'p10ac-t2', name: q('Đồ thị kể đi bao xa?', 'How far, says the graph?'), rule: q('Đường xanh cho biết vận tốc ở từng lúc. Con đoán xem xe hay bi đi được bao xa, rồi xem phần được tô.', 'The blue line gives the velocity at each moment. Guess how far, then look at the shaded part.'), cases: AREA }
  ];
  var NEED = 4;

  function label(y, vi, en, v, fill) { var t = ': ' + minus(v) + '\u00a0m/s'; return KL.svg.t(200, y, vi + t, en + t, { size: 22, weight: 700, fill: fill }); }
  function flat(y, x, n, k, fill, cls) { return '<g class="' + cls + '" data-v="' + n + '">' + (n ? KL.svg.arrow(r1(x), y, r1(x + n * k), y, fill, 7) : dot(x, y, 6, fill)) + '</g>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'area') return s + axes(c.g) + line(c.g, c.pts, BLUE, done ? '#fca5a5' : '') + (done ? '<g class="found"></g>' : '');
    var d = c.v1 - c.v0, lo = Math.min(0, c.v0, c.v1), hi = Math.max(0, c.v0, c.v1), x = 200 - (lo + hi) / 2 * c.k;
    s += label(32, 'lúc đầu', 'at first', c.v0, BLUE) + flat(76, x, c.v0, c.k, BLUE, 'va') + label(120, 'sau ' + c.t + '\u00a0s', 'after ' + c.t + '\u00a0s', c.v1, ORANGE) + flat(164, x, c.v1, c.k, ORANGE, 'vb');
    return s + (done ? '<g class="found">' + KL.svg.t(200, 208, 'phần thay đổi', 'the change', { size: 22, weight: 700, fill: RED }) + flat(252, r1(x + c.v0 * c.k), d, c.k, RED, 'vd') + '</g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-acceleration-w', '.p10ac .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10ac .wk-seg{flex-wrap:wrap}.p10ac .wk-seg button{min-height:46px;min-width:48px}.p10ac .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10ac'), redraw = [];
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

  mount.model = { marks: marks, RATE: RATE, AREA: AREA, GAMES: GAMES, NEED: NEED, HI: HI, draw: { path: path, dot: dot, r1: r1, axes: axes, line: line } };
  KL.registerWidget('p10-acceleration/graph-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
