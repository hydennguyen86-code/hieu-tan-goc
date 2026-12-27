/* Widget for p10-energy: (1) how many times the kinetic energy, (2) energy at a height, at the bottom, with heat lost.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from kinetic() and parts().
 * Frame copied from p10-power. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (N·m|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var TIMES = [q('Gấp đôi', 'Twice'), q('Gấp bốn', 'Four times'), q('Như cũ', 'The same')];
  /** Before: a 2 kg cart at 2 m/s. After: mass m, speed v (negative: rolling back). */
  var M0 = 2, V0 = 2;
  function roll(id, m, v, answer, ask, why) { return { id: id, game: 'roll', m: m, v: v, opts: TIMES, answer: answer, ask: ask, why: why }; }
  var ROLLS = [
    roll('j1', 4, 2, 0, q('Xe nặng gấp đôi, tốc độ như cũ.', 'Twice the mass, same speed.'), q('Động năng tăng đúng theo khối lượng.', 'Kinetic energy grows in step with mass.')),
    roll('j2', 2, -2, 2, q('Vẫn xe ấy, tốc độ ấy, nhưng chạy ngược lại.', 'Same cart, same speed, but rolling back.'), q('Bình phương làm mất dấu trừ. Động năng không có hướng.', 'Squaring removes the minus sign. Kinetic energy has no direction.')),
    roll('j3', 8, 1, 2, q('Xe nặng gấp bốn, tốc độ còn một nửa.', 'Four times the mass, half the speed.'), q('Khối lượng nhân 4, bình phương tốc độ chia 4. Vừa bù nhau.', 'Mass times 4, speed squared divided by 4. They cancel.')),
    roll('j4', 2, 4, 1, q('Vẫn xe ấy, tốc độ gấp đôi.', 'Same cart, twice the speed.'), q('Tốc độ được bình phương: 2 × 2.', 'The speed is squared: 2 × 2.')),
    roll('j5', 8, 2, 1, q('Xe nặng gấp bốn, tốc độ như cũ.', 'Four times the mass, same speed.'), q('Chỉ khối lượng đổi, nên tăng đúng ngần ấy lần.', 'Only the mass changed, so it grows by just as much.')),
    roll('j6', 1, 4, 0, q('Xe nhẹ còn một nửa, tốc độ gấp đôi.', 'Half the mass, twice the speed.'), q('Chia 2 vì khối lượng, nhân 4 vì tốc độ.', 'Divide by 2 for the mass, times 4 for the speed.'))
  ];
  /** m in kg; h: starting height; k0: starting kinetic energy; y: height now; lost: turned to heat; want: K (joules) or y (metres). */
  function drop(id, o, keys, answer, ask, why) { var u = o.want === 'y' ? ' m' : ' J'; return { id: id, game: 'drop', m: o.m, h: o.h, k0: o.k0 || 0, y: o.y || 0, lost: o.lost || 0, want: o.want || 'K', keys: keys, opts: keys.map(function (n) { return q(n + u, n + u); }), answer: answer, ask: ask, why: why }; }
  var DROPS = [
    drop('k1', { m: 1, h: 5 }, [5, 10, 50], 2, q('Quả 1 kg rơi từ độ cao 5 m. Động năng lúc chạm đất?', 'A 1 kg ball falls from 5 m. Its kinetic energy at the ground?'), q('Cả thế năng 1 × 10 × 5 thành động năng.', 'All the potential energy, 1 × 10 × 5, becomes kinetic.')),
    drop('k2', { m: 1, h: 5, y: 2 }, [30, 20, 50], 0, q('Vẫn quả ấy, lúc còn cách đất 2 m. Động năng?', 'The same ball, still 2 m above the ground. Its kinetic energy?'), q('Mới xuống được 3 m, nên mới đổi được 10 × 3.', 'It has come down just 3 m, so only 10 × 3 has changed form.')),
    drop('k3', { m: 2, h: 5 }, [100, 50, 10], 0, q('Quả 2 kg rơi từ 5 m. Động năng lúc chạm đất?', 'A 2 kg ball falls from 5 m. Its kinetic energy at the ground?'), q('Nặng gấp đôi thì năng lượng gấp đôi, nhưng vận tốc vẫn như quả kia.', 'Twice the mass, twice the energy, yet the same speed as the other ball.')),
    drop('k4', { m: 1, h: 5, lost: 20 }, [50, 30, 70], 1, q('Quả 1 kg trượt từ 5 m, ma sát lấy mất 20 J. Động năng ở chân dốc?', 'A 1 kg ball slides from 5 m and friction takes 20 J. Its kinetic energy at the bottom?'), q('50 J ban đầu, trừ 20 J thành nhiệt.', '50 J at the start, minus 20 J turned into heat.')),
    drop('k5', { m: 1, h: 0, k0: 40, y: 4, want: 'y' }, [400, 4, 10], 1, q('Ném quả 1 kg thẳng lên với động năng 40 J. Nó lên cao nhất bao nhiêu?', 'Throw a 1 kg ball straight up with 40 J. How high does it get?'), q('Ở đỉnh, 40 J đều là thế năng: 40 : 10.', 'At the top all 40 J is potential energy: 40 : 10.')),
    drop('k6', { m: 1, h: 2, y: 2, want: 'y' }, [0, 1, 2], 2, q('Quả lắc thả từ độ cao 2 m, bỏ qua lực cản. Sang bên kia nó lên cao bao nhiêu?', 'A pendulum is let go at 2 m, with no drag. How high does it get on the other side?'), q('Không mất gì thì lên lại đúng độ cao cũ.', 'With nothing lost it climbs back to the same height.'))
  ];
  var GAMES = [
    { id: 'roll', task: 'p10en-t1', name: q('Động năng gấp mấy?', 'How many times the energy?'), rule: q('Lúc đầu xe 2 kg, chạy 2 m/s. So động năng sau với trước.', 'At first the cart is 2 kg at 2 m/s. Compare its kinetic energy after and before.'), cases: ROLLS },
    { id: 'drop', task: 'p10en-t2', name: q('Lên cao, xuống thấp', 'Up and down'), rule: q('Lấy g = 10 m/s². Cam là thế năng, xanh là động năng, xám là nhiệt.', 'Take g = 10 m/s². Orange is potential, blue kinetic, grey heat.'), cases: DROPS }
  ];
  var NEED = 4, G = 10;

  function kinetic(m, v) { return m * v * v / 2; }
  /** Joules at the marked moment: potential, kinetic, heat. */
  function parts(c) { var t = c.m * G * c.h + c.k0, p = c.m * G * c.y; return { total: t, pot: p, heat: c.lost, kin: t - p - c.lost }; }
  function cart(x, y, m, v) {   // body size follows the mass, arrow follows the speed
    var w = 34 + m * 5, h = 16 + m * 3;
    return '<rect x="' + (x - w / 2) + '" y="' + (y - 12 - h) + '" width="' + w + '" height="' + h + '" rx="5" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x - w / 3, y - 8, 8, INK) + dot(x + w / 3, y - 8, 8, INK) + (v > 0 ? KL.svg.arrow(x + w / 2 + 6, y - 20, x + w / 2 + 6 + v * 16, y - 20, GREEN, 6) : KL.svg.arrow(x - w / 2 - 6, y - 20, x - w / 2 - 6 + v * 16, y - 20, GREEN, 6));
  }
  /** A bar of joules cut into potential (orange), kinetic (blue) and heat (grey); k px per joule. */
  function bar(x, y, p, k, h) {
    var at = x, s = '';
    [[p.pot, '#fdba74'], [p.kin, '#93c5fd'], [p.heat, '#cbd5e1']].forEach(function (a) { if (a[0] > 0) { s += '<rect x="' + r1(at) + '" y="' + y + '" width="' + r1(a[0] * k) + '" height="' + (h || 22) + '" fill="' + a[1] + '" stroke="' + INK + '" stroke-width="2"/>'; at += a[0] * k; } });
    return '<g class="bar" data-p="' + p.pot + '" data-k="' + p.kin + '" data-q="' + p.heat + '">' + s + '</g>';
  }
  function rollPic(c, done) {
    var s = path('M20,100 H380 M20,212 H380', '#64748b', 4) + cart(130, 98, M0, V0) + cart(c.v < 0 ? 170 : 130, 210, c.m, c.v) + num(330, 60, M0, 'kg') + num(330, 90, V0, 'm/s', GREEN) + num(330, 172, c.m, 'kg') + num(330, 202, Math.abs(c.v), 'm/s', GREEN);
    if (done) { var a = kinetic(M0, V0), b = kinetic(c.m, c.v); s += '<g class="found" data-k="' + b + '">' + bar(40, 112, { pot: 0, kin: a, heat: 0 }, 11, 14) + bar(40, 226, { pot: 0, kin: b, heat: 0 }, 11, 14) + num(290, 128, a, 'J', RED) + num(290, 246, b, 'J', RED) + '</g>'; }
    return s;
  }
  function dropPic(c, done) {
    var Y = function (h) { return 206 - h * 32; }, top = Math.max(c.h, c.y), p = parts(c), s = path('M20,220 H380', '#64748b', 4) + path('M70,' + (Y(top) + 14) + ' V218', INK, 2.5);
    s += '<circle cx="130" cy="' + Y(c.h) + '" r="13" fill="' + (c.h === c.y && c.want === 'K' ? '#f97316' : '#fed7aa') + '" stroke="' + INK + '" stroke-width="2.5"/>';
    if (c.want === 'K') s += dot(210, Y(c.y), 13, '#f97316') + path('M144,' + (Y(c.h) + 6) + ' Q200,' + Y((c.h + c.y) / 2 + 1) + ' 208,' + (Y(c.y) - 18), '#94a3b8', 2.5, ' stroke-dasharray="6 5"');
    else if (done) s += dot(210, Y(c.y), 13, '#f97316');
    if (c.h) s += num(38, r1((Y(top) + 218) / 2 + 6), c.h, 'm'); else if (done) s += num(38, 150, c.y, 'm', RED);
    if (c.want === 'K' && c.y) s += num(254, Y(c.y) + 8, c.y, 'm');
    s += num(130, Y(c.h) - 26 < 30 ? Y(c.h) + 46 : Y(c.h) - 26, c.m, 'kg');
    if (done) s += '<g class="found" data-k="' + p.kin + '" data-y="' + c.y + '">' + bar(40, 236, p, 2.4) + (c.want === 'K' ? num(318, 60, p.kin, 'J', RED) : num(318, 60, c.y, 'm', RED)) + '</g>';
    return s;
  }
  function draw(c, done) { return '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' + (c.game === 'roll' ? rollPic(c, done) : dropPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-energy-w', '.p10en .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10en .wk-seg{flex-wrap:wrap}.p10en .wk-seg button{min-height:46px;min-width:48px}.p10en .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10en'), redraw = [];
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

  mount.model = { marks: marks, ROLLS: ROLLS, DROPS: DROPS, GAMES: GAMES, NEED: NEED, G: G, base: [M0, V0], kinetic: kinetic, parts: parts, cart: cart, bar: bar, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-energy/energy-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
