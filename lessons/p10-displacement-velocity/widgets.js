/* Widget for p10-displacement-velocity: (1) how long is the displacement arrow of a walk, (2) what speed does a bystander measure.
 * Every guess comes before its result; only the first guess of a case counts. All numbers are made up; answers follow from the drawn
 * corners (game 1) and from adding the two drawn velocities (game 2). Frame copied from p10-displacement-velocity. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (km\/h|m\/s|km|m)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d', CELL = 30, OX = 50, OY = 236;
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function X(c) { return OX + CELL * c; }
  function Y(c) { return OY - CELL * c; }
  /** Way walked on a grid. pts: corners (cells, 1 cell = 100 m). A way back along the same street is drawn 9 px higher. */
  function walk(pts) {
    var s = '', n = pts.length, last = pts[n - 1], home = last[0] === pts[0][0] && last[1] === pts[0][1];
    for (var i = 0; i <= 10; i++) s += path('M' + X(i) + ',' + Y(0) + ' V' + Y(7), '#cbd5e1', 1);
    for (var j = 0; j <= 7; j++) s += path('M' + X(0) + ',' + Y(j) + ' H' + X(10), '#cbd5e1', 1);
    for (var k = 1; k < n; k++) {
      var a = pts[k - 1], b = pts[k], back = b[0] < a[0] ? -9 : 0;
      s += KL.svg.arrow(X(a[0]), Y(a[1]) + back, X(b[0]), Y(b[1]) + back, BLUE, 5);
    }
    s += dot(X(pts[0][0]), Y(pts[0][1]), 8, '#86efac');
    return s + (home ? '' : '<rect class="end" x="' + (X(last[0]) - 8) + '" y="' + (Y(last[1]) - 8) + '" width="16" height="16" fill="#fca5a5" stroke="' + INK + '" stroke-width="2"/>');
  }

  /* ---------- cases ---------- */
  function m(n) { return q(String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0') + ' m', String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1,') + ' m'); }
  function way(id, pts, keys, answer, ask, why) { return { id: id, game: 'way', pts: pts, keys: keys, opts: keys.map(m), answer: answer, ask: ask, why: why }; }
  var WAY = [
    way('w1', [[1, 1], [4, 1], [4, 5]], [500, 700, 100], 0, q('Lan đi 300 m rồi rẽ trái đi 400 m.', 'Lan walks 300 m, turns left and walks 400 m.'), q('Mũi tên đỏ là cạnh huyền của tam giác vuông có hai cạnh 300 m và 400 m.', 'The red arrow is the hypotenuse of a right triangle with sides 300 m and 400 m.')),
    way('w2', [[2, 3], [7, 3], [2, 3]], [1000, 500, 0], 2, q('Lan đi 500 m tới hiệu sách rồi quay về đúng chỗ cũ.', 'Lan walks 500 m to a bookshop and comes back to the same spot.'), q('Chỗ đầu và chỗ cuối trùng nhau nên mũi tên không còn độ dài nào.', 'Start and finish are the same spot, so the arrow has no length left.')),
    way('w3', [[1, 3], [7, 3], [5, 3]], [800, 600, 400], 2, q('Lan đi thẳng 600 m, lỡ quá nhà bạn nên lùi lại 200 m.', 'Lan walks 600 m straight on, goes past a friend’s house and walks back 200 m.'), q('Đoạn quay lại kéo Lan về gần chỗ đầu, nên phải trừ đi.', 'The way back brings Lan closer to the start, so it is taken away.')),
    way('w4', [[2, 2], [2, 4], [6, 4], [6, 2]], [800, 400, 0], 1, q('Đường bị rào. Lan đi lên 200 m, đi ngang 400 m rồi đi xuống 200 m.', 'The street is closed. Lan goes up 200 m, across 400 m and down 200 m.'), q('Đoạn lên và đoạn xuống bù hết cho nhau. Chỉ còn đoạn đi ngang.', 'The way up and the way down cancel out. Only the way across is left.')),
    way('w5', [[1, 0], [5, 0], [5, 3], [9, 3], [9, 6]], [1400, 1000, 200], 1, q('Lan rẽ mấy lần: ngang 400 m, lên 300 m, ngang 400 m, lên 300 m.', 'Lan turns a few times: 400 m across, 300 m up, 400 m across, 300 m up.'), q('Gộp lại là 800 m ngang và 600 m lên. Mũi tên là cạnh huyền của tam giác ấy.', 'Together that is 800 m across and 600 m up. The arrow is the hypotenuse of that triangle.')),
    way('w6', [[3, 1], [5, 1], [5, 5], [6, 5]], [500, 700, 300], 0, q('Lan đi ngang 200 m, lên 400 m, rồi ngang thêm 100 m.', 'Lan walks 200 m across, 400 m up, then 100 m across.'), q('Đường đi khác câu 1 nhưng cũng là 300 m ngang và 400 m lên. Mũi tên y hệt nhau.', 'The way differs from case 1, but it is also 300 m across and 400 m up. The arrow is the same.'))
  ];
  /** a: velocity of the thing measured on its carrier; b: velocity of the carrier; [x, y], right and up are positive. k: px per unit. */
  function sum(id, a, b, k, unit, nameA, nameB, opts, answer, ask, why) { return { id: id, game: 'sum', a: a, b: b, k: k, unit: unit, nameA: nameA, nameB: nameB, opts: opts, answer: answer, ask: ask, why: why }; }
  function sp(n, unit) { return q(n + ' ' + unit, n + ' ' + unit); }
  var BOAT = q('thuyền so với nước', 'boat on the water'), WATER = q('nước so với bờ', 'water past the bank');
  var LEFT = q('Lùi sang trái', 'Moving left'), STILL = q('Đứng yên', 'Not moving'), RIGHT = q('Trôi sang phải', 'Moving right');
  var SUM = [
    sum('s1', [12, 0], [3, 0], 11, 'km/h', BOAT, WATER, [sp(9, 'km/h'), sp(12, 'km/h'), sp(15, 'km/h')], 2, q('Thuyền chạy cùng chiều nước chảy.', 'The boat runs the same way as the water.'), q('Nước chở thêm thuyền đi, nên hai mũi tên nối dài ra.', 'The water carries the boat along, so the two arrows add up.')),
    sum('s2', [10, 0], [-4, 0], 12, 'km/h', BOAT, WATER, [sp(6, 'km/h'), sp(10, 'km/h'), sp(14, 'km/h')], 0, q('Thuyền chạy ngược chiều nước chảy.', 'The boat runs against the water.'), q('Trong mỗi giờ, thuyền tiến 10 km trên mặt nước nhưng bị nước kéo lùi 4 km.', 'Each hour the boat gains 10 km on the water but is carried back 4 km.')),
    sum('s3', [0, 0], [2, 0], 50, 'km/h', BOAT, WATER, [RIGHT, STILL, LEFT], 0, q('Thuyền tắt máy. Người trên bờ thấy thuyền thế nào?', 'The engine is off. What does a person on the bank see?'), q('Thuyền không chạy so với nước, nhưng nước đang mang nó đi 2 km/h.', 'The boat does not move on the water, but the water carries it at 2 km/h.')),
    sum('s4', [-3, 0], [3, 0], 45, 'km/h', BOAT, WATER, [LEFT, STILL, RIGHT], 1, q('Bạn nhỏ chèo ngược dòng. Người trên bờ thấy thuyền thế nào?', 'A child rows against the current. What does a person on the bank see?'), q('Tiến được bao nhiêu thì nước đẩy lùi bấy nhiêu.', 'Whatever is gained by rowing is lost to the current.')),
    sum('s5', [-1, 0], [20, 0], 8, 'm/s', q('Nam so với tàu', 'Nam on the train'), q('tàu so với đất', 'train past the ground'), [sp(21, 'm/s'), sp(19, 'm/s'), sp(1, 'm/s')], 1, q('Tàu chạy tới, Nam đi bộ về phía đuôi tàu.', 'The train runs forward while Nam walks towards its rear.'), q('Nam vẫn bị tàu mang đi, chỉ chậm hơn tàu 1 m/s.', 'The train still carries Nam along, only 1 m/s slower than the train itself.')),
    sum('s6', [0, 4], [3, 0], 30, 'km/h', BOAT, WATER, [sp(7, 'km/h'), sp(1, 'km/h'), sp(5, 'km/h')], 2, q('Mũi thuyền hướng thẳng qua sông, nước chảy ngang.', 'The bow points straight across the river, the water runs sideways.'), q('Hai mũi tên vuông góc nên kết quả là cạnh huyền: 3² + 4² = 5².', 'The arrows are at right angles, so the result is the hypotenuse: 3² + 4² = 5².'))
  ];
  var GAMES = [
    { id: 'way', task: 'p10dv-t1', name: q('Mũi tên dài bao nhiêu?', 'How long is the arrow?'), rule: q('Mỗi ô vuông là 100 m. Chấm tròn là chỗ đầu, ô vuông hồng là chỗ cuối. Mũi tên nối thẳng từ chỗ đầu tới chỗ cuối dài bao nhiêu?', 'Each square is 100 m. The round dot is the start, the pink square the finish. How long is an arrow drawn straight from start to finish?'), cases: WAY },
    { id: 'sum', task: 'p10dv-t2', name: q('Người đứng yên thấy gì?', 'What does the bystander see?'), rule: q('Hai mũi tên vẽ theo cùng tỉ lệ. Người đứng yên trên bờ hay dưới đất đo được bao nhiêu?', 'Both arrows are drawn to the same scale. What does a person standing on the bank or the ground measure?'), cases: SUM }
  ];
  var NEED = 4;

  function label(y, name, v, unit, fill) { return KL.svg.t(200, y, name.vi + ': ' + v + '\u00a0' + unit, name.en + ': ' + v + '\u00a0' + unit, { size: 22, weight: 700, fill: fill }); }
  function flat(y, x, n, k, fill, cls) { return '<g class="' + cls + '" data-v="' + n + '">' + (n ? KL.svg.arrow(r1(x), y, r1(x + n * k), y, fill, 7) : dot(x, y, 6, fill)) + '</g>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'way') {
      var a = c.pts[0], b = c.pts[c.pts.length - 1];
      s += walk(c.pts);
      if (!done) return s;
      return s + '<g class="found" data-dx="' + (b[0] - a[0]) + '" data-dy="' + (b[1] - a[1]) + '">' + (c.keys[c.answer] ? KL.svg.arrow(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), RED, 6) : dot(X(a[0]), Y(a[1]), 15, 'none', RED)) + '</g>';
    }
    var A = Math.abs(c.a[0] + c.a[1]), B = Math.abs(c.b[0]);
    if (c.a[1]) {   // at right angles
      var x0 = 40, y0 = 206;
      s += '<g class="va" data-v="' + c.a[1] + '">' + KL.svg.arrow(x0, y0, x0, y0 - c.a[1] * c.k, BLUE, 7) + '</g><g class="vb" data-v="' + c.b[0] + '">' + KL.svg.arrow(x0, y0, x0 + c.b[0] * c.k, y0, ORANGE, 7) + '</g>';
      s += KL.svg.t(262, 80, c.nameA.vi, c.nameA.en, { size: 22, weight: 700, fill: BLUE }) + KL.svg.t(262, 130, '↑ ' + A + '\u00a0' + c.unit, '↑ ' + A + '\u00a0' + c.unit, { size: 22, weight: 800, fill: BLUE });
      s += KL.svg.t(262, 176, c.nameB.vi, c.nameB.en, { size: 22, weight: 700, fill: ORANGE }) + KL.svg.t(262, 226, '→ ' + B + '\u00a0' + c.unit, '→ ' + B + '\u00a0' + c.unit, { size: 22, weight: 800, fill: ORANGE });
      return s + (done ? '<g class="found">' + KL.svg.arrow(x0, y0, x0 + c.b[0] * c.k, y0 - c.a[1] * c.k, RED, 7) + '</g>' : '');
    }
    var t = c.a[0] + c.b[0], lo = Math.min(0, c.a[0], c.b[0], t), hi = Math.max(0, c.a[0], c.b[0], t), x = 200 - (lo + hi) / 2 * c.k;
    s += label(32, c.nameA, A, c.unit, BLUE) + flat(76, x, c.a[0], c.k, BLUE, 'va') + label(120, c.nameB, B, c.unit, ORANGE) + flat(164, x, c.b[0], c.k, ORANGE, 'vb');
    return s + (done ? '<g class="found">' + flat(218, x, t, c.k, RED, 'vt') + '</g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-displacement-velocity-w', '.p10dv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10dv .wk-seg{flex-wrap:wrap}.p10dv .wk-seg button{min-height:46px;min-width:48px}.p10dv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10dv'), redraw = [];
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
    var pic = KL.svg.create(400, 256, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, WAY: WAY, SUM: SUM, GAMES: GAMES, NEED: NEED, CELL: CELL, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-displacement-velocity/way-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
