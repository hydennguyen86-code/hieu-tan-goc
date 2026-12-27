/* Widget for p10-projectile: (1) which of two thrown marbles lands first, (2) at which flag a thrown marble comes down.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up, g = 10 m/s², no air. Answers follow from
 * heights and velocities, and the paths are drawn from the same numbers. Frame copied from p10-free-fall. Drawing functions are pure. */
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

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ','), en: String(n) }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  /** A marble thrown from height h (m) with velocity vx sideways and vy upwards (m/s). */
  function shot(h, vx, vy) { return { h: h, vx: vx, vy: vy || 0 }; }
  function time(o) { return (o.vy + Math.sqrt(o.vy * o.vy + 20 * o.h)) / 10; }
  function top(o) { return o.h + (o.vy > 0 ? o.vy * o.vy / 20 : 0); }
  /** The path from (x0, ground y0), k px for 1 m, dir 1 to the right or -1 to the left; drawn as one exact parabola (a quadratic curve). */
  function flight(o, x0, y0, k, dir, color) {
    var t = time(o), X = function (s) { return r1(x0 + dir * o.vx * s * k); }, Y = function (s) { return r1(y0 - (o.h + o.vy * s - 5 * s * s) * k); };
    return path('M' + X(0) + ',' + Y(0) + ' Q' + X(t / 2) + ',' + r1(y0 - (o.h + o.vy * t / 2) * k) + ' ' + X(t) + ',' + Y(t), color, 4, ' stroke-dasharray="9 6"');
  }
  var FIRST = [q('A trước', 'A first'), q('B trước', 'B first'), q('Cùng lúc', 'Together')];
  function race(id, a, b, answer, ask, why) { return { id: id, game: 'race', a: a, b: b, opts: FIRST, answer: answer, ask: ask, why: why }; }
  var RACE = [
    race('j1', shot(1.8, 2), shot(5, 2), 0, q('Hai bi lăn khỏi hai mặt bàn, nhanh như nhau. Bàn của B cao hơn.', 'Two marbles roll off two tables, equally fast. Table B is higher.'), q('A ở thấp hơn nên rơi ít thời gian hơn.', 'A starts lower, so it falls for less time.')),
    race('j2', shot(5, 0), shot(5, 6), 2, q('Bi A được buông tay. Bi B bị búng ngang 6 m/s.', 'Marble A is let go. Marble B is flicked sideways at 6 m/s.'), q('Búng ngang không giữ bi ở trên không lâu hơn. Hai bi rơi xuống như nhau.', 'A sideways flick does not keep it up any longer. Both fall alike.')),
    race('j3', shot(5, 2), shot(5, 6), 2, q('Cả hai bị búng ngang. A 2 m/s, B 6 m/s.', 'Both are flicked sideways, A at 2 m/s and B at 6 m/s.'), q('B đi xa gấp ba, nhưng cùng độ cao thì cùng thời gian rơi.', 'B goes three times as far, but equal heights mean equal falling times.')),
    race('j4', shot(5, 4), shot(1.8, 1), 1, q('A bay nhanh từ trên cao. B lăn chậm khỏi bàn thấp.', 'A flies off fast from high up. B rolls slowly off a low table.'), q('Chỉ độ cao quyết định. B thấp hơn nên tới đất trước.', 'Only the height decides. B is lower, so it lands first.')),
    race('j5', shot(5, 3, 5), shot(5, 3), 1, q('A bị ném chếch lên. B bị ném ngang. Cùng độ cao lúc đầu.', 'A is thrown slanting upwards, B level, from the same height.'), q('A còn phải đi lên một đoạn rồi mới rơi xuống.', 'A still climbs for a while before it comes down.')),
    race('j6', shot(9, 3, -4), shot(9, 0), 0, q('A bị ném chếch xuống. B được buông tay.', 'A is thrown slanting downwards. B is let go.'), q('A đã có sẵn vận tốc hướng xuống.', 'A already has some downward velocity.'))
  ];
  function flags(id, o, keys, answer, ask, why) { return { id: id, game: 'flag', o: o, keys: keys, opts: keys.map(function (n) { return q(n + ' m', n + ' m'); }), answer: answer, ask: ask, why: why }; }
  var FLAG = [
    flags('k1', shot(1.8, 5), [5, 1, 3], 2, q('Bi lăn khỏi bàn cao. Bi rơi cách chân bàn bao xa?', 'A marble rolls off a high table. How far from the table does it land?'), q('Rơi 1,8 m mất 0,6 s. Trong 0,6 s bi đi ngang 3 m.', 'Falling 1.8 m takes 0.6 s. In 0.6 s it goes 3 m sideways.')),
    flags('k2', shot(5, 4), [4, 8, 2], 0, q('Bi bị ném ngang từ gác xép. Bi rơi ở cờ nào?', 'A marble is thrown level from a loft. At which flag does it land?'), q('Rơi 5 m mất 1 s, đi ngang 4 m.', 'Falling 5 m takes 1 s, so it goes 4 m sideways.')),
    flags('k3', shot(5, 8), [8, 4, 2], 0, q('Vẫn gác xép ấy, ném nhanh gấp đôi.', 'The same loft, thrown twice as fast.'), q('Thời gian vẫn là 1 s, nên bi đi xa gấp đôi.', 'The time is still 1 s, so it goes twice as far.')),
    flags('k4', shot(20, 4), [20, 8, 1], 1, q('Ném ngang 4 m/s, nhưng từ chỗ cao gấp bốn gác xép.', 'Thrown level at 4 m/s, but from four times the loft’s height.'), q('Cao gấp bốn thì thời gian chỉ gấp đôi: 2 s, đi ngang 8 m.', 'Four times the height only doubles the time: 2 s, so 8 m sideways.')),
    flags('k5', shot(20, 10), [10, 20, 40], 1, q('Từ mái nhà ấy, ném ngang nhanh hơn.', 'From that same roof, a faster level throw.'), q('Trên không 2 s, mỗi giây đi ngang 10 m.', '2 s in the air, 10 m sideways each second.')),
    flags('k6', shot(0, 3, 10), [3, 9, 6], 2, q('Bóng được đá từ mặt đất. Vận tốc lúc đầu gồm phần ngang và phần hướng lên.', 'A ball is kicked from the ground. Its first velocity has a sideways part and an upward part.'), q('Lên 1 s, xuống 1 s. Trong 2 s ấy bóng đi ngang 6 m.', 'Up for 1 s, down for 1 s. In those 2 s it goes 6 m sideways.'))
  ];
  var GAMES = [
    { id: 'race', task: 'p10pj-t1', name: q('Bi nào chạm đất trước?', 'Which lands first?'), rule: q('Hai bi rời tay cùng lúc. Mũi tên là vận tốc lúc đầu. Con đoán trước, đường bay hiện sau.', 'Both marbles start at the same moment. The arrows are the first velocities. Guess first, then see the paths.'), cases: RACE },
    { id: 'flag', task: 'p10pj-t2', name: q('Rơi ở cờ nào?', 'Which flag?'), rule: q('Bỏ qua không khí, lấy g = 10 m/s². Con đoán xem vật rơi cách chỗ ném bao xa.', 'Ignore the air and take g = 10 m/s². Guess how far from the start it lands.'), cases: FLAG }
  ];
  var NEED = 4, GROUND = 222;

  function start(o, x, k, dir, color) {   // marble on its stand with the arrow of its first velocity, 11 px for 1 m/s
    var y = r1(GROUND - o.h * k), s = path('M' + (x - dir * 30) + ',' + y + ' H' + x + ' M' + (x - dir * 24) + ',' + y + ' V' + GROUND, '#92400e', 5);
    if (o.vx || o.vy) s += KL.svg.arrow(x, y - 9, r1(x + dir * o.vx * 11), r1(y - 9 - o.vy * 11), color, 5);
    return s + dot(x, y - 9, 8, '#cbd5e1');
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + path('M14,' + GROUND + ' H386', '#65a30d', 5);
    if (c.game === 'race') {
      var k = 140 / Math.max(top(c.a), top(c.b)), ya = GROUND - c.a.h * k, yb = GROUND - c.b.h * k;
      if (done) s += '<g class="found">' + flight(c.a, 60, GROUND, k, 1, BLUE) + flight(c.b, 340, GROUND, k, -1, ORANGE) + num(r1(60 + c.a.vx * time(c.a) * k), 244, r1(time(c.a)), 's', BLUE) + num(r1(340 - c.b.vx * time(c.b) * k), 244, r1(time(c.b)), 's', ORANGE) + '</g>';
      s += start(c.a, 60, k, 1, BLUE) + start(c.b, 340, k, -1, ORANGE);
      return s + KL.svg.t(46, r1(ya - 26), 'A', 'A', { size: 26, weight: 800, fill: BLUE }) + KL.svg.t(354, r1(yb - 26), 'B', 'B', { size: 26, weight: 800, fill: ORANGE });
    }
    var o = c.o, m = Math.min(150 / top(o), 300 / Math.max.apply(null, c.keys));
    if (done) s += '<g class="found" data-k="' + m + '">' + flight(o, 60, GROUND, m, 1, RED) + '</g>';
    s += start(o, 60, m, 1, BLUE);
    c.keys.forEach(function (n, i) { var x = r1(60 + n * m); s += path('M' + x + ',' + GROUND + ' V' + (GROUND - 24), INK, 3) + '<path d="M' + x + ',' + (GROUND - 24) + ' L' + r1(x + 14) + ',' + (GROUND - 18) + ' L' + x + ',' + (GROUND - 12) + ' Z" fill="' + (done && i === c.answer ? RED : '#cbd5e1') + '"/>' + same(x, 250, n + '\u00a0m', done && i === c.answer ? RED : INK); });
    if (o.vy) return s + KL.svg.t(300, 30, 'ngang ' + o.vx + '\u00a0m/s', 'sideways ' + o.vx + '\u00a0m/s', { size: 22, weight: 700, fill: BLUE }) + KL.svg.t(300, 76, 'lên ' + o.vy + '\u00a0m/s', 'up ' + o.vy + '\u00a0m/s', { size: 22, weight: 700, fill: BLUE });
    return s + KL.svg.t(300, 30, 'cao ' + dec(o.h).vi + '\u00a0m', 'height ' + o.h + '\u00a0m', { size: 22, weight: 700, fill: INK }) + KL.svg.t(300, 76, 'ngang ' + o.vx + '\u00a0m/s', 'sideways ' + o.vx + '\u00a0m/s', { size: 22, weight: 700, fill: BLUE });
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-projectile-w', '.p10pj .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10pj .wk-seg{flex-wrap:wrap}.p10pj .wk-seg button{min-height:46px;min-width:48px}.p10pj .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10pj'), redraw = [];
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

  mount.model = { marks: marks, RACE: RACE, FLAG: FLAG, GAMES: GAMES, NEED: NEED, time: time, shot: shot, flight: flight, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-projectile/throw-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
