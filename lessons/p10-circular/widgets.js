/* Widget for p10-circular: (1) period, frequency, angular speed and speed, (2) the inward pull on a ball on a string.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from found().
 * Frame copied from p10-collision. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Uniform circular motion. o: r radius (m), w angular speed (rad/s), v speed (m/s), T period (s), n turns in t seconds, inner: a second point closer in. */
  function spin(id, o, want, keys, answer, ask, why) { return { id: id, game: 'spin', o: o, want: want, keys: keys, opts: opts(keys, UNIT[want]), answer: answer, ask: ask, why: why }; }
  var UNIT = { T: 's', f: 'Hz', v: 'm/s', w: 'rad/s', F: 'N' };
  var SPINS = [
    spin('j1', { n: 10, t: 20, r: 2 }, 'T', [2, 0.5, 200], 0, q('Quay đều 10 vòng hết 20 s. Chu kì là bao nhiêu?', 'It makes 10 even turns in 20 s. What is the period?'), q('Chu kì là thời gian của một vòng: 20 : 10.', 'The period is the time for one turn: 20 : 10.')),
    spin('j2', { T: 0.5, r: 2 }, 'f', [0.5, 5, 2], 2, q('Mỗi vòng mất 0,5 s. Tần số là bao nhiêu?', 'Each turn takes 0.5 s. What is the frequency?'), q('Trong 1 s quay được 1 : 0,5 vòng.', 'In 1 s it makes 1 : 0.5 turns.')),
    spin('j3', { w: 3, r: 2 }, 'v', [1.5, 3, 6], 2, q('Biết tốc độ góc và bán kính. Tốc độ của vật?', 'You know the angular speed and the radius. How fast is it?'), q('v = ω·r = 3 × 2.', 'v = ω·r = 3 × 2.')),
    spin('j4', { w: 4, r: 0.5 }, 'v', [8, 2, 4.5], 1, q('Lần này bán kính chỉ nửa mét.', 'This time the radius is just half a metre.'), q('v = 4 × 0,5. Gần tâm thì chậm.', 'v = 4 × 0.5. Close to the centre is slow.')),
    spin('j5', { v: 12, r: 3 }, 'w', [36, 4, 15], 1, q('Biết tốc độ và bán kính. Tốc độ góc?', 'You know the speed and the radius. The angular speed?'), q('ω = v : r = 12 : 3.', 'ω = v : r = 12 : 3.')),
    spin('j6', { v: 6, r: 3, inner: 1 }, 'v', [2, 6, 18], 0, q('Điểm ngoài cách tâm 3 m, chạy 6 m/s. Điểm trong cách tâm 1 m chạy bao nhiêu?', 'The outer point, 3 m from the centre, does 6 m/s. How fast is the inner one, 1 m out?'), q('Cùng tốc độ góc 2 rad/s, bán kính nhỏ hơn ba lần.', 'The same 2 rad/s, but a radius three times smaller.'))
  ];
  /** A ball of mass m on a string of length r on a smooth table; v speed; max: the most the string can hold. */
  function pull(id, o, want, keys, answer, ask, why) { return { id: id, game: 'pull', o: o, want: want, keys: keys, opts: opts(keys, UNIT[want]), answer: answer, ask: ask, why: why }; }
  var PULLS = [
    pull('k1', { m: 1, v: 2, r: 1 }, 'F', [2, 1, 4], 2, q('Dây phải kéo bi vào tâm bằng lực bao nhiêu?', 'How hard must the string pull the ball inwards?'), q('F = m·v² : r = 1 × 4 : 1.', 'F = m·v² : r = 1 × 4 : 1.')),
    pull('k2', { m: 1, v: 4, r: 1 }, 'F', [16, 8, 4], 0, q('Vẫn viên bi và sợi dây ấy, quay nhanh gấp đôi.', 'The same ball and string, twice as fast.'), q('Vận tốc bình phương: 1 × 16 : 1.', 'The speed is squared: 1 × 16 : 1.')),
    pull('k3', { m: 2, v: 2, r: 1 }, 'F', [8, 4, 16], 0, q('Bi nặng gấp đôi, tốc độ 2 m/s.', 'Twice the mass, at 2 m/s.'), q('Khối lượng chỉ tính một lần: 2 × 4 : 1.', 'Mass counts once: 2 × 4 : 1.')),
    pull('k4', { m: 1, v: 2, r: 2 }, 'F', [4, 2, 8], 1, q('Dây dài gấp đôi, tốc độ vẫn 2 m/s.', 'Twice the string, still 2 m/s.'), q('Vòng rộng thì bẻ lái nhẹ hơn: 1 × 4 : 2.', 'A wide circle bends more gently: 1 × 4 : 2.')),
    pull('k5', { m: 1, v: 3, r: 1.5, cut: true }, 'way', [q('Văng ra xa tâm', 'Straight outwards'), q('Thẳng theo hướng đang chạy', 'Straight ahead'), q('Vẫn quay vòng', 'Still round')], 1, q('Dây đứt đúng lúc bi ở trên cùng. Bi đi đâu?', 'The string snaps when the ball is at the top. Where does it go?'), q('Không còn lực kéo thì bi giữ nguyên hướng đang chạy.', 'With no pull the ball keeps the direction it had.')),
    pull('k6', { m: 1, r: 1, F: 9 }, 'v', [9, 4.5, 3], 2, q('Dây chịu được nhiều nhất 9 N. Bi quay nhanh nhất bao nhiêu?', 'The string can hold 9 N at most. What is the top speed?'), q('v² = 9 × 1 : 1 = 9, nên v = 3 m/s.', 'v² = 9 × 1 : 1 = 9, so v = 3 m/s.'))
  ];
  var GAMES = [
    { id: 'spin', task: 'p10ci-t1', name: q('Quay nhanh cỡ nào?', 'How fast is the spin?'), rule: q('Vật quay đều. ω là tốc độ góc.', 'The motion is uniform. ω is the angular speed.'), cases: SPINS },
    { id: 'pull', task: 'p10ci-t2', name: q('Kéo vào tâm', 'Pull it in'), rule: q('Bi buộc dây, quay đều trên bàn trơn.', 'A ball on a string goes round on a smooth table.'), cases: PULLS }
  ];
  var NEED = 4;

  function found(c) {
    var o = c.o;
    if (c.want === 'T') return o.t / o.n;
    if (c.want === 'f') return 1 / o.T;
    if (c.want === 'w') return o.v / o.r;
    if (c.want === 'F') return o.m * o.v * o.v / o.r;
    if (c.want === 'v') return c.game === 'pull' ? Math.sqrt(o.F * o.r / o.m) : o.inner ? o.v / o.r * o.inner : o.w * o.r;
    return null;
  }
  function ring(x, y, r, stroke, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r1(r) + '" fill="none" stroke="' + (stroke || '#64748b') + '" stroke-width="3"' + (more || ' stroke-dasharray="7 6"') + '/>'; }
  function draw(c, done) {
    var o = c.o, x = 130, y = 150, R = 40 + o.r * 20, Y = y - R, rows = [], n = found(c), s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' + ring(x, y, R) + dot(x, y, 4, INK);
    if (c.game === 'pull') s += c.o.cut ? path('M' + x + ',' + y + ' L' + (x - 12) + ',' + r1(y - R * 0.4) + ' M' + x + ',' + r1(Y + 14) + ' L' + (x + 12) + ',' + r1(Y + 28), '#92400e', 4) : path('M' + x + ',' + y + ' V' + r1(Y), '#92400e', 4);
    var fast = o.v || (o.w ? o.w * o.r : 3), len = 20 + fast * 7;
    if (!c.o.cut || done) s += KL.svg.arrow(x + 16, r1(Y), r1(x + 16 + len), r1(Y), GREEN, 6);
    if (o.inner) s += path('M' + x + ',' + y + ' V' + r1(Y), '#64748b', 3) + dot(x, r1(y - R * o.inner / o.r), 9, '#93c5fd') + (done ? KL.svg.arrow(x + 12, r1(y - R * o.inner / o.r), x + 12 + 20 + n * 7, r1(y - R * o.inner / o.r), RED, 6) : '');
    s += dot(x, r1(Y), 12, '#f97316');
    if (c.want === 'F' && done) s += KL.svg.arrow(x - 14, r1(Y + 6), x - 14, r1(Y + 6 + Math.min(R - 12, 14 + n * 2.4)), RED, 6);
    if (o.n) rows.push(function (h) { return lab(322, h, o.n + ' vòng', o.n + ' turns'); }, function (h) { return num(322, h, o.t, 's'); });
    if (o.T) rows.push(function (h) { return num(322, h, o.T, 's'); });
    if (o.w) rows.push(function (h) { return num(322, h, o.w, 'rad/s', BLUE); });
    if (o.m && !o.cut) rows.push(function (h) { return num(322, h, o.m, 'kg'); });
    if (o.v && !o.cut) rows.push(function (h) { return num(322, h, o.v, 'm/s', GREEN); });
    if (o.F) rows.push(function (h) { return num(322, h, o.F, 'N', RED); });
    if (!o.n && !o.T && !o.cut) rows.push(function (h) { return num(322, h, o.r, 'm', ORANGE); });
    if (o.inner) rows.push(function (h) { return num(322, h, o.inner, 'm', ORANGE); });
    s += rows.map(function (t, i) { return t(96 + i * 46); }).join('');
    if (c.want === 'way') return s + (done ? '<g class="found" data-n="way"></g>' : same(322, 150, '?', RED));
    return s + (done ? '<g class="found" data-n="' + n + '">' + num(322, 250, n, UNIT[c.want], RED) + '</g>' : same(322, 250, '?', RED));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-circular-w', '.p10ci .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10ci .wk-seg{flex-wrap:wrap}.p10ci .wk-seg button{min-height:46px;min-width:48px}.p10ci .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10ci'), redraw = [];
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

  mount.model = { marks: marks, SPINS: SPINS, PULLS: PULLS, GAMES: GAMES, NEED: NEED, found: found, ring: ring, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-circular/spin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
