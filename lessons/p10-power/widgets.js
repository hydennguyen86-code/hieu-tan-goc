/* Widget for p10-power: (1) which of two machines has more power, (2) where the energy goes: useful, wasted, percentage.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from power(m) and found(c).
 * Frame copied from p10-work. Drawing functions are pure. */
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
  var WHO = [q('Máy A', 'Machine A'), q('Máy B', 'Machine B'), q('Bằng nhau', 'Equal')];
  /** One machine: work w (J) in t seconds, or force f (N) at speed v (m/s). */
  function byTime(w, t) { return { w: w, t: t }; }
  function bySpeed(f, v) { return { f: f, v: v }; }
  function duel(id, a, b, answer, ask, why) { return { id: id, game: 'duel', a: a, b: b, opts: WHO, answer: answer, ask: ask, why: why }; }
  var DUELS = [
    duel('j1', byTime(600, 3), byTime(600, 6), 0, q('Hai máy sinh công như nhau.', 'Both machines do the same work.'), q('Cùng 600 J, máy A chỉ mất một nửa thời gian.', 'The same 600 J, but A needs half the time.')),
    duel('j2', byTime(600, 3), byTime(1200, 6), 2, q('Máy B sinh công gấp đôi nhưng lâu gấp đôi.', 'B does twice the work in twice the time.'), q('Mỗi giây cả hai cùng sinh 200 J.', 'Each second both do 200 J.')),
    duel('j3', bySpeed(200, 5), bySpeed(500, 2), 2, q('Máy A kéo nhẹ mà nhanh, máy B kéo mạnh mà chậm.', 'A pulls lightly but fast, B hard but slowly.'), q('200 × 5 = 500 × 2. Lực đổi lấy tốc độ.', '200 × 5 = 500 × 2. Force is traded for speed.')),
    duel('j4', bySpeed(300, 4), bySpeed(200, 8), 1, q('Máy A có lực lớn hơn.', 'A has the larger force.'), q('300 × 4 = 1200, còn 200 × 8 = 1600. Lực lớn chưa chắc công suất lớn.', '300 × 4 = 1200, but 200 × 8 = 1600. A larger force need not mean more power.')),
    duel('j5', byTime(2000, 10), bySpeed(50, 5), 1, q('Một máy cho công và thời gian, máy kia cho lực và tốc độ.', 'One gives work and time, the other force and speed.'), q('2000 : 10 = 200, còn 50 × 5 = 250.', '2000 : 10 = 200, but 50 × 5 = 250.')),
    duel('j6', byTime(900, 2), bySpeed(100, 4), 0, q('Con đổi cả hai về công mỗi giây.', 'Turn both into work per second.'), q('900 : 2 = 450, còn 100 × 4 = 400.', '900 : 2 = 450, but 100 × 4 = 400.'))
  ];
  /** e: energy taken in; u: useful part; want: the unknown one (lost, rate, useful, all). */
  function flow(id, e, u, want, keys, answer, ask, why) { return { id: id, game: 'flow', e: e, u: u, want: want, keys: keys, opts: keys.map(function (n) { var t = n + (want === 'rate' ? '%' : ' J'); return q(t, t); }), answer: answer, ask: ask, why: why }; }
  var FLOWS = [
    flow('k1', 100, 20, 'lost', [20, 100, 80], 2, q('Máy nhận 100 J, dùng được 20 J. Hao phí bao nhiêu?', 'It takes in 100 J and 20 J is useful. How much is wasted?'), q('Năng lượng không tự mất: 100 − 20.', 'Energy does not vanish: 100 − 20.')),
    flow('k2', 50, 40, 'rate', [80, 40, 10], 0, q('Máy nhận 50 J, dùng được 40 J. Phần có ích chiếm bao nhiêu phần trăm?', 'It takes in 50 J and 40 J is useful. What percentage is useful?'), q('40 : 50 = 0,8, tức là 80%.', '40 : 50 = 0.8, that is 80%.')),
    flow('k3', 200, 50, 'rate', [25, 50, 150], 0, q('Máy nhận 200 J, dùng được 50 J. Bao nhiêu phần trăm có ích?', 'It takes in 200 J and 50 J is useful. What percentage is useful?'), q('50 J chỉ bằng một phần tư của 200 J.', '50 J is just a quarter of 200 J.')),
    flow('k4', 1000, 300, 'useful', [700, 300, 30], 1, q('Máy nhận 1000 J, 30% có ích. Dùng được bao nhiêu?', 'It takes in 1000 J and 30% is useful. How much is that?'), q('0,3 × 1000. Còn 700 J là hao phí.', '0.3 × 1000. The other 700 J is wasted.')),
    flow('k5', 100, 90, 'all', [81, 100, 180], 1, q('Cần 90 J có ích, máy chỉ dùng được 90%. Phải cấp bao nhiêu?', 'You need 90 J of useful energy and 90% is useful. How much must go in?'), q('Phải cấp nhiều hơn phần cần dùng: 90 : 0,9.', 'More must go in than comes out: 90 : 0.9.')),
    flow('k6', 1000, 600, 'useful', [500, 400, 600], 2, q('Mỗi giây máy nhận 500 J, 60% có ích. Dùng được bao nhiêu trong 2 giây?', 'It takes in 500 J each second and 60% is useful. How much is useful in 2 seconds?'), q('Hai giây nhận 1000 J, lấy 60% của số đó.', 'In two seconds it takes in 1000 J; take 60% of that.'))
  ];
  var GAMES = [
    { id: 'duel', task: 'p10pw-t1', name: q('Máy nào mạnh hơn?', 'Which has more power?'), rule: q('So công sinh ra mỗi giây.', 'Compare the work done each second.'), cases: DUELS },
    { id: 'flow', task: 'p10pw-t2', name: q('Năng lượng đi đâu?', 'Where does the energy go?'), rule: q('Xanh lá là phần có ích, xám là phần hao phí.', 'Green is the useful part, grey is wasted.'), cases: FLOWS }
  ];
  var NEED = 4;

  /** Power in watts. */
  function power(m) { return m.t ? m.w / m.t : m.f * m.v; }
  function found(c) { return c.want === 'lost' ? c.e - c.u : c.want === 'rate' ? Math.round(100 * c.u / c.e) : c.want === 'useful' ? c.u : c.e; }
  function motor(x, y, fill) { return '<rect x="' + (x - 34) + '" y="' + (y - 24) + '" width="68" height="48" rx="10" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x, y, 13, '#f8fafc') + path('M' + x + ',' + (y - 12) + ' V' + (y + 12) + ' M' + (x - 12) + ',' + y + ' H' + (x + 12), INK, 3); }
  function duelPic(c, done) {
    return [[c.a, 100, 'A', '#93c5fd'], [c.b, 300, 'B', '#fdba74']].map(function (r) {
      var m = r[0], x = r[1], s = motor(x, 76, r[3]) + same(x, 38, r[2]) + (m.t ? num(x, 136, m.w, 'J') + num(x, 172, m.t, 's') : num(x, 136, m.f, 'N') + num(x, 172, m.v, 'm/s'));
      if (done) { var h = power(m) / 1600 * 150; s += '<g class="found" data-w="' + power(m) + '"><rect x="' + (x - 80) + '" y="196" width="' + r1(Math.max(8, h * 160 / 150)) + '" height="16" rx="4" fill="' + r[3] + '" stroke="' + INK + '" stroke-width="2"/>' + num(x, 244, power(m), 'W', RED) + '</g>'; }
      return s;
    }).join('') + path('M200,30 V250', '#94a3b8', 2, ' stroke-dasharray="6 5"');
  }
  /** Energy in from the left splits into a green useful band and a grey wasted band, widths to scale. */
  function split(x, y, w, h, part) {
    var g = r1(h * part);
    return '<g class="split" data-part="' + part + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/><rect x="' + (x + w) + '" y="' + y + '" width="' + w + '" height="' + g + '" fill="#86efac" stroke="' + INK + '" stroke-width="2.5"/><rect x="' + (x + w) + '" y="' + r1(y + g) + '" width="' + w + '" height="' + r1(h - g) + '" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/></g>';
  }
  function flowPic(c, done) {
    var h = 150, p = c.u / c.e, q0 = function (x, y, n, w, fill) { return c.want === w && !done ? same(x, y, '?', RED) : num(x, y, n, 'J', c.want === w ? RED : fill); };
    var s = split(110, 60, 90, h, done || c.want !== 'useful' && c.want !== 'all' ? p : 0.5);
    s += q0(60, 142, c.e, 'all', INK) + q0(338, r1(68 + h * (done || c.want !== 'useful' && c.want !== 'all' ? p : 0.5) / 2), c.u, 'useful', GREEN);
    if (done || c.want === 'lost') s += q0(338, r1(68 + h * (1 + p) / 2), c.e - c.u, 'lost', '#475569');
    if (done) s += '<g class="found" data-n="' + found(c) + '">' + same(200, 246, Math.round(100 * p) + '%', c.want === 'rate' ? RED : INK) + '</g>';
    return s;
  }
  function draw(c, done) { return '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' + (c.game === 'duel' ? duelPic(c, done) : flowPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-power-w', '.p10pw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10pw .wk-seg{flex-wrap:wrap}.p10pw .wk-seg button{min-height:46px;min-width:48px}.p10pw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10pw'), redraw = [];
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

  mount.model = { marks: marks, DUELS: DUELS, FLOWS: FLOWS, GAMES: GAMES, NEED: NEED, power: power, found: found, motor: motor, split: split, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-power/power-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
