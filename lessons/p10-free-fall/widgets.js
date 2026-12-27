/* Widget for p10-free-fall: (1) which of two dropped things lands first, (2) how fast and how far something falls second by second.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up, g = 10 m/s² on Earth and 1.6 m/s² on the
 * Moon; answers follow from the heights (game 1) and the times (game 2). Frame copied from p10-acceleration. Drawing functions are pure. */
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
  function dec(n) { return { vi: String(n).replace('.', ','), en: String(n) }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  /** One dropped thing. h: height in m, late: s after the first one is let go, v0: speed it is thrown down with, air: landing time when the air holds it up a lot. */
  function thing(look, h, more) { var o = { look: look, h: h, late: 0, v0: 0, air: 0 }; for (var k in more || {}) o[k] = more[k]; return o; }
  /** Landing time in s, one decimal. */
  function lands(o, g) { return r1(o.late + (o.air || (Math.sqrt(o.v0 * o.v0 + 2 * g * o.h) - o.v0) / g)); }
  var FIRST = [q('A trước', 'A first'), q('B trước', 'B first'), q('Cùng lúc', 'Together')];
  function drop(id, a, b, g, answer, ask, why) { return { id: id, game: 'drop', a: a, b: b, g: g, opts: FIRST, answer: answer, ask: ask, why: why }; }
  var DROP = [
    drop('d1', thing('wad', 1.8), thing('sheet', 1.8, { air: 1.5 }), 10, 0, q('Hai tờ giấy giống hệt nhau. A vo tròn, B để phẳng.', 'Two identical sheets of paper. A is crumpled, B is flat.'), q('Hai tờ nặng như nhau, nhưng không khí cản tờ phẳng nhiều hơn hẳn.', 'They weigh the same, but the air holds back the flat one far more.')),
    drop('d2', thing('big', 5), thing('small', 5), 10, 2, q('A là quả tạ sắt 5 kg, B là viên bi sắt 5 g.', 'A is a 5 kg iron ball, B a 5 g iron marble.'), q('Quả tạ nặng gấp 1000 lần mà không rơi nhanh hơn. Ở đây không khí cản không đáng kể.', 'The big ball is 1000 times heavier but falls no faster. Here the air hardly matters.')),
    drop('d3', thing('hammer', 0.8), thing('feather', 0.8), 1.6, 2, q('Trên Mặt Trăng không có không khí. A là cái búa, B là chiếc lông chim.', 'The Moon has no air. A is a hammer, B a feather.'), q('Không có không khí cản, lông chim rơi y như búa. Năm 1971 phi hành gia tàu Apollo 15 đã làm thử.', 'With no air in the way a feather falls just like a hammer. An Apollo 15 astronaut tried it in 1971.')),
    drop('d4', thing('small', 5), thing('small', 1.8), 10, 1, q('Hai viên bi giống nhau, thả cùng lúc từ hai độ cao.', 'Two equal marbles, let go together from two heights.'), q('B rơi quãng ngắn hơn nên tới đất sớm hơn.', 'B has less far to fall, so it lands sooner.')),
    drop('d5', thing('small', 20), thing('small', 5, { late: 0.5 }), 10, 1, q('Thả bi A trước. Nửa giây sau mới thả bi B.', 'Marble A is let go first. Marble B follows half a second later.'), q('A cần 2 s. B chỉ rơi 1 s, cộng nửa giây chờ vẫn sớm hơn.', 'A needs 2 s. B falls for only 1 s, so even with the wait it is sooner.')),
    drop('d6', thing('small', 10, { v0: 5 }), thing('small', 10), 10, 0, q('Bi A bị ném thẳng xuống. Bi B chỉ được buông tay.', 'Marble A is thrown straight down. Marble B is just let go.'), q('Mỗi giây hai bi thêm vận tốc như nhau, nhưng A có sẵn vận tốc lúc đầu.', 'Both gain speed at the same rate, but A had some from the start.'))
  ];
  function opt(n, unit) { return q(n + ' ' + unit, n + ' ' + unit); }
  /** kind v: speed after t2 s; d: distance fallen from t1 to t2; t: time to fall from the top to where it is at t2. */
  function fall(id, kind, t1, t2, keys, answer, ask, why) { var u = { v: 'm/s', d: 'm', t: 's' }[kind]; return { id: id, game: 'fall', kind: kind, t1: t1, t2: t2, keys: keys, unit: u, opts: keys.map(function (n) { return opt(n, u); }), answer: answer, ask: ask, why: why }; }
  var FALL = [
    fall('f1', 'v', 0, 3, [15, 45, 30], 2, q('Buông viên bi. Sau 3 s, vận tốc của bi là bao nhiêu?', 'A marble is let go. What is its velocity after 3 s?'), q('Mỗi giây thêm 10 m/s, ba giây là ba lần thêm.', 'It gains 10 m/s each second, three times over.')),
    fall('f2', 'd', 0, 1, [5, 10, 1], 0, q('Trong giây đầu tiên bi rơi được bao xa?', 'How far does it fall in the first second?'), q('Cuối giây bi mới đạt 10 m/s. Trung bình cả giây chỉ là 5 m/s.', 'It reaches 10 m/s only at the end. The average over that second is 5 m/s.')),
    fall('f3', 'd', 0, 2, [20, 10, 40], 0, q('Trong 2 s đầu bi rơi được bao xa?', 'How far does it fall in the first 2 s?'), q('Trung bình 10 m/s trong 2 s. Thời gian gấp đôi mà quãng rơi gấp bốn.', 'An average of 10 m/s for 2 s. Twice the time, four times the distance.')),
    fall('f4', 'd', 2, 3, [30, 25, 5], 1, q('Chỉ riêng giây thứ ba, bi rơi được bao xa?', 'How far does it fall during the third second alone?'), q('Từ 20 m/s lên 30 m/s, trung bình là 25 m/s trong 1 s.', 'It goes from 20 to 30 m/s, an average of 25 m/s for 1 s.')),
    fall('f5', 't', 0, 3, [9, 3, 5], 1, q('Bi rơi 45 m thì mất bao lâu?', 'How long does it take to fall 45 m?'), q('45 = 5 × 3 × 3, nên bi rơi trong 3 s.', '45 = 5 × 3 × 3, so it falls for 3 s.')),
    fall('f6', 'v', 0, 2, [2, 40, 20], 2, q('Bi rơi được 20 m thì vận tốc là bao nhiêu?', 'What is its velocity once it has fallen 20 m?'), q('Rơi 20 m mất 2 s, mỗi giây thêm 10 m/s.', 'Falling 20 m takes 2 s, gaining 10 m/s each second.'))
  ];
  var GAMES = [
    { id: 'drop', task: 'p10ff-t1', name: q('Cái nào chạm đất trước?', 'Which lands first?'), rule: q('Hai vật A và B được thả từ độ cao vẽ trong hình. Con đoán trước, thời gian rơi hiện sau.', 'A and B are dropped from the heights in the picture. Guess first, then the falling times appear.'), cases: DROP },
    { id: 'fall', task: 'p10ff-t2', name: q('Rơi từng giây một', 'Second by second'), rule: q('Bi rơi từ đỉnh thước, không bị cản. Lấy tròn mỗi giây vận tốc thêm 10 m/s. Con đoán rồi xem ảnh chụp từng giây.', 'A marble falls from the top of the scale with nothing in its way. Take a round gain of 10 m/s each second. Guess, then see a photo for every second.'), cases: FALL }
  ];
  var NEED = 4;

  var LOOK = {
    small: function (x, y) { return dot(x, y - 8, 8, '#94a3b8'); },
    big: function (x, y) { return dot(x, y - 18, 18, '#475569'); },
    wad: function (x, y) { return '<path d="M' + (x - 12) + ',' + (y - 4) + ' L' + (x - 14) + ',' + (y - 16) + ' L' + (x - 3) + ',' + (y - 24) + ' L' + (x + 11) + ',' + (y - 20) + ' L' + (x + 14) + ',' + (y - 7) + ' L' + (x + 3) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; },
    sheet: function (x, y) { return path('M' + (x - 30) + ',' + (y - 4) + ' Q' + (x - 12) + ',' + (y - 14) + ' ' + x + ',' + (y - 6) + ' Q' + (x + 14) + ',' + (y + 2) + ' ' + (x + 30) + ',' + (y - 8), INK, 5, ' stroke-linecap="round"'); },
    hammer: function (x, y) { return path('M' + x + ',' + y + ' V' + (y - 26), '#92400e', 6) + '<rect x="' + (x - 16) + '" y="' + (y - 38) + '" width="32" height="14" rx="3" fill="#475569"/>'; },
    feather: function (x, y) { return '<path d="M' + (x - 22) + ',' + (y - 2) + ' Q' + (x - 10) + ',' + (y - 26) + ' ' + (x + 20) + ',' + (y - 20) + ' Q' + (x + 8) + ',' + y + ' ' + (x - 22) + ',' + (y - 2) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x - 26) + ',' + y + ' L' + (x + 12) + ',' + (y - 17), INK, 2); }
  };
  var GROUND = 212;
  /** One column: the thing at its height (k px for 1 m), a dashed line down to the ground, its letter. */
  function column(x, o, k, letter) {
    var y = r1(GROUND - o.h * k), mid = r1((y + GROUND) / 2);
    return '<g class="col" data-h="' + o.h + '" data-y="' + y + '">' + path('M' + x + ',' + y + ' V' + GROUND, '#94a3b8', 2, ' stroke-dasharray="7 6"') + LOOK[o.look](x, y) + (o.v0 ? KL.svg.arrow(x + 30, y - 14, x + 30, y + 36, ORANGE, 6) : '') + '</g>' + KL.svg.t(x + 58, y - 2, letter, letter, { size: 26, weight: 800, fill: BLUE }) + num(x - 48, Math.min(mid + 4, 180), o.h, 'm');
  }
  var TOP = 34, PX = 4.6;
  function deep(t) { return r1(TOP + 5 * t * t * PX); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'drop') {
      var k = 150 / Math.max(c.a.h, c.b.h);
      s += path('M20,' + GROUND + ' H380', c.g < 5 ? '#94a3b8' : '#65a30d', 6) + column(120, c.a, k, 'A') + column(300, c.b, k, 'B');
      return s + (done ? '<g class="found">' + num(120, 242, lands(c.a, c.g), 's', RED) + num(300, 242, lands(c.b, c.g), 's', RED) + '</g>' : '');
    }
    s += path('M90,' + TOP + ' V' + r1(TOP + 45 * PX), INK, 3);
    for (var m = 0; m <= 40; m += 10) s += path('M82,' + r1(TOP + m * PX) + ' H98', INK, 3) + same(48, r1(TOP + m * PX + 7), m + '\u00a0m', '#475569');
    if (!done) return s + dot(170, TOP, 9, '#fde68a');
    s += '<g class="found">';
    for (var t = 0; t <= c.t2; t++) s += '<g class="shot" data-t="' + t + '">' + dot(170, deep(t), 9, '#fde68a') + '</g>' + same(212, deep(t) + 7, t + '\u00a0s', c.kind === 't' && t === c.t2 ? RED : INK);
    if (c.kind === 'd') { var a = deep(c.t1), b = deep(c.t2); s += path('M250,' + a + ' H270 M250,' + b + ' H270 M260,' + a + ' V' + b, RED, 4) + same(320, r1((a + b) / 2 + 9), c.keys[c.answer] + '\u00a0m', RED); }
    if (c.kind === 'v') s += same(300, deep(c.t2) + 7, c.keys[c.answer] + '\u00a0m/s', RED);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-free-fall-w', '.p10ff .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10ff .wk-seg{flex-wrap:wrap}.p10ff .wk-seg button{min-height:46px;min-width:48px}.p10ff .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10ff'), redraw = [];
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

  mount.model = { marks: marks, DROP: DROP, FALL: FALL, GAMES: GAMES, NEED: NEED, lands: lands, LOOK: LOOK, num: num, draw: { path: path, dot: dot, r1: r1, axes: axes, line: line } };
  KL.registerWidget('p10-free-fall/drop-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
