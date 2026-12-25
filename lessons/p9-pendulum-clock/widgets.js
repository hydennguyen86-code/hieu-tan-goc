/* p9-pendulum-clock/widgets.js: guess first, then two pendulums swing in real time (one period on screen = one period in life).
 * Game 1 (task predict-angle): is the period of pendulum 2 longer, shorter or the same? Game 2 (task tune-length): how long do 10 swings take?
 * Only the first guess of a case counts. T ≈ 2√L, angles up to 10°, drawn with true angles and lengths to scale. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  var COEFF = 2, DEFAULT_L = 1.0, DEFAULT_MASS = 100, DEFAULT_ANGLE = 8, TARGET_T = 1.6, TARGET_L = 0.64;
  function period(lengthM) { return COEFF * Math.sqrt(lengthM); }   // small angles: neither mass nor angle matters
  function tenSwings(lengthM) { return 10 * period(lengthM); }
  function lengthFromPeriod(T) { var r = T / COEFF; return r * r; }
  function bobPosition(pivotX, pivotY, rodPx, angleDeg) {
    var rad = angleDeg * Math.PI / 180;
    return { x: Math.round((pivotX + rodPx * Math.sin(rad)) * 10) / 10, y: Math.round((pivotY + rodPx * Math.cos(rad)) * 10) / 10 };
  }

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

  var WORDS = { same: q('Gần như bằng nhau', 'Almost the same'), long: q('Con lắc 2 lâu hơn', 'Pendulum 2 takes longer'), short: q('Con lắc 2 mau hơn', 'Pendulum 2 is quicker') };
  /* a, b: { L (m), m (g), d (degrees) } of pendulums 1 and 2 */
  var PAIRS = [
    { id: 'c1', a: { L: 0.8, m: 100, d: 4 }, b: { L: 0.8, m: 100, d: 8 }, options: ['long', 'short', 'same'], answer: 2, why: q('Đường đi dài gấp đôi, nhưng quả lắc cũng đi nhanh gần gấp đôi.', 'The path is twice as long, but the bob also moves almost twice as fast.') },
    { id: 'c2', a: { L: 0.5, m: 100, d: 8 }, b: { L: 0.9, m: 100, d: 8 }, options: ['same', 'long', 'short'], answer: 1, why: q('Dây dài hơn thì quả lắc đi cung dài hơn, mỗi dao động tốn nhiều thời gian hơn.', 'A longer string gives a longer path, so each swing takes more time.') },
    { id: 'c3', a: { L: 0.7, m: 100, d: 8 }, b: { L: 0.7, m: 300, d: 8 }, options: ['long', 'same', 'short'], answer: 1, why: q('Quả nặng gấp 3 bị kéo mạnh gấp 3, nhưng cũng khó tăng tốc gấp 3.', 'A bob 3 times as heavy is pulled 3 times as hard, but is also 3 times as hard to speed up.') },
    { id: 'c4', a: { L: 1.1, m: 100, d: 8 }, b: { L: 0.6, m: 300, d: 8 }, options: ['short', 'same', 'long'], answer: 0, why: q('Dây ngắn đi nên chu kì ngắn lại. Khối lượng không góp phần nào.', 'The string is shorter, so the period is shorter. The mass plays no part.') },
    { id: 'c5', a: { L: 0.6, m: 300, d: 8 }, b: { L: 1, m: 100, d: 8 }, options: ['long', 'short', 'same'], answer: 0, why: q('Dây dài ra nên chu kì dài ra. Quả nhẹ đi không làm chu kì đổi.', 'The string is longer, so the period is longer. The lighter bob changes nothing.') },
    { id: 'c6', a: { L: 1, m: 100, d: 4 }, b: { L: 0.7, m: 100, d: 8 }, options: ['same', 'long', 'short'], answer: 2, why: q('Dây ngắn đi nên chu kì ngắn lại. Góc nhỏ đổi từ 4° lên 8° hầu như không ảnh hưởng.', 'The string is shorter, so the period is shorter. Going from 4° to 8° hardly matters.') }
  ];
  /* L in metres, root = √L; options are seconds for 10 swings; pendulum 1 is always 1 m, 20 s */
  function time(id, L, root, options, answer) {
    var l = String(L), r = String(root), t = 20 * root;
    return { id: id, L: L, a: { L: 1, m: 100, d: 8 }, b: { L: L, m: 100, d: 8 }, options: options, answer: answer,
      why: q('√' + l.replace('.', ',') + ' = ' + r.replace('.', ',') + ' và 20 · ' + r.replace('.', ',') + ' = ' + t + ', nên 10 dao động hết ' + t + ' s.', '√' + l + ' = ' + r + ' and 20 · ' + r + ' = ' + t + ', so 10 swings take ' + t + ' s.') };
  }
  var TIMES = [
    time('t1', 4, 2, [80, 40, 60], 1), time('t2', 0.49, 0.7, [14, 7, 10], 0), time('t3', 2.56, 1.6, [32, 51, 20], 0),
    time('t4', 0.81, 0.9, [16, 22, 18], 2), time('t5', 1.69, 1.3, [34, 30, 26], 2), time('t6', 0.64, 0.8, [13, 16, 10], 1)
  ];
  var GAMES = [
    { id: 'compare', task: 'predict-angle', name: q('So sánh', 'Compare'), cases: PAIRS, px: 150, sec: 14 },
    { id: 'time', task: 'tune-length', name: q('Đoán thời gian', 'Guess the time'), cases: TIMES, px: 44, sec: 6.5 }
  ];
  var NEED = 4;
  function vi(n) { return String(n).replace('.', ','); }
  function ask(g, c) {
    if (g === 1) return q('Con lắc 1 dài 1 m, 10 dao động hết 20 s. Con lắc 2 dài ' + vi(c.L) + ' m. 10 dao động của con lắc 2 hết khoảng bao lâu?', 'Pendulum 1 is 1 m long and 10 swings take 20 s. Pendulum 2 is ' + c.L + ' m long. About how long do its 10 swings take?');
    function one(n, p) { return q('Con lắc ' + n + ': dây ' + vi(p.L) + ' m, quả ' + p.m + ' g, lệch ' + p.d + '°. ', 'Pendulum ' + n + ': ' + p.L + ' m string, ' + p.m + ' g bob, pulled ' + p.d + '°. '); }
    var a = one(1, c.a), b = one(2, c.b);
    return q(a.vi + b.vi + 'Chu kì của con lắc nào lâu hơn?', a.en + b.en + 'Which one has the longer period?');
  }

  var INK = '#1e293b';
  function text(x, y, s, anchor) { return KL.svg.t(x, y, s, s, { size: 22, weight: 700, fill: INK, anchor: anchor }); }
  /** One pendulum hung at (x, 24). swing: it moves, one period on screen lasting one real period. */
  function hang(x, p, px, fill, swing) {
    var len = p.L * px, b = bobPosition(x, 24, len, p.d), r = Math.round((px > 100 ? 9 : 7) * Math.cbrt(p.m / 100) * 10) / 10;
    var move = swing ? '<animateTransform attributeName="transform" type="rotate" values="0 ' + x + ' 24;' + 2 * p.d + ' ' + x + ' 24;0 ' + x + ' 24" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.37 0 0.63 1;0.37 0 0.63 1" dur="' + period(p.L).toFixed(3) + 's" repeatCount="indefinite"/>' : '';
    return '<line x1="' + (x - 36) + '" y1="24" x2="' + (x + 36) + '" y2="24" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="' + x + '" y1="24" x2="' + x + '" y2="' + (24 + len + 14).toFixed(1) + '" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>' +
      '<g>' + move + '<line class="rod" x1="' + x + '" y1="24" x2="' + b.x + '" y2="' + b.y + '" stroke="' + INK + '" stroke-width="3"/><circle class="bob" cx="' + b.x + '" cy="' + b.y + '" r="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/></g>';
  }
  function bar(y, p, sec, fill, words) {
    var w = Math.round(tenSwings(p.L) * sec * 10) / 10;
    return '<rect class="bar" x="50" y="' + y + '" width="' + w + '" height="20" rx="4" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' + (words ? text(62 + w, y + 18, Math.round(tenSwings(p.L)) + ' s', 'start') : '');
  }
  function draw(g, c, open, moving) {
    var G = GAMES[g];
    return '<rect width="400" height="296" rx="16" fill="#f8fafc"/>' + text(56, 60, '1') + text(236, 60, '2') + hang(110, c.a, G.px, '#93c5fd', moving) + hang(290, c.b, G.px, '#f59e0b', moving) +
      text(28, 246, '1') + text(28, 280, '2') + bar(228, c.a, G.sec, '#93c5fd', g === 1) +
      (open ? bar(262, c.b, G.sec, '#f59e0b', g === 1) : '<rect class="blank" x="50" y="262" width="300" height="20" rx="4" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function pendulumLabWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, still = KL.svg.reducedMotion();
    KL.ui.addStyle('p9-pendulum-w', '.p9pc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9pc .wk-seg{flex-wrap:wrap}.p9pc .wk-seg button{min-height:46px;min-width:48px}.p9pc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p9pc'), redraw = [];
    host.appendChild(wrap);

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
    var pic = KL.svg.create(400, 296, { alt: q('Hai con lắc 1 và 2 vẽ đúng tỉ lệ. Hai thanh bên dưới là thời gian 10 dao động; thanh 2 chỉ hiện sau khi đoán.', 'Pendulums 1 and 2 drawn to scale. The bars below show the time for 10 swings; bar 2 appears after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var o = now().options[i], s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: WORDS[o] || q(o + ' s', o + ' s') };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Hai thanh bên dưới là thời gian 10 dao động. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'The bars show the time for 10 swings. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    var drawn = '';
    function render() {
      var c = now(), open = !!st.shown[st.game], key = c.id + open;
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(st.game, c)));
      if (drawn !== key) {
        pic.innerHTML = draw(st.game, c, open, open && !still);
        if (pic.setCurrentTime) pic.setCurrentTime(0);   // both pendulums are let go together
        drawn = key;
      }
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  pendulumLabWidget.model = {
    COEFF: COEFF, DEFAULT_L: DEFAULT_L, DEFAULT_MASS: DEFAULT_MASS, DEFAULT_ANGLE: DEFAULT_ANGLE, TARGET_T: TARGET_T, TARGET_L: TARGET_L,
    period: period, tenSwings: tenSwings, lengthFromPeriod: lengthFromPeriod, bobPosition: bobPosition,
    check: function (task, val) {
      if (task === 'predict-angle') return val === 'same';
      if (task === 'tune-length') return Math.abs(period(Number(val)) - TARGET_T) < 0.02;
      return false;
    },
    marks: marks, WORDS: WORDS, PAIRS: PAIRS, TIMES: TIMES, GAMES: GAMES, NEED: NEED, ask: ask, draw: draw
  };
  KL.registerWidget('p9-pendulum-clock/pendulum-lab', pendulumLabWidget);
})(typeof window !== 'undefined' ? window : globalThis);
