/* Widget for p11-resonance: (1) which pushing beat makes the swing go highest; (2) dying down, forced or resonance.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Swing width (1 = at rest pull) when pushed at f while its own rate is f0: the driven, damped oscillator. */
  function reply(f, f0) { var k = f / f0; return 1 / Math.sqrt((1 - k * k) * (1 - k * k) + 0.09 * k * k); }
  var KIND = { fade: 0, forced: 1, tuned: 2 };
  function found(c) { if (c.game === 'kind') return KIND[c.kind]; var a = c.f.map(function (f) { return reply(f, c.f0); }); return a.indexOf(Math.max.apply(null, a)); }
  function push(id, f0, f, answer, ask, why) { return { id: id, game: 'push', f0: f0, f: f, opts: f.map(function (v) { return q(v + ' lần/phút', v + ' a minute'); }), answer: answer, ask: ask, why: why }; }
  var PUSHES = [
    push('r1', 30, [30, 20, 45], 0, q('Xích đu tự đu 30 vòng mỗi phút. Đẩy nhịp nào thì lên cao nhất?', 'The swing’s own beat is 30 cycles a minute. Which pushing beat takes it highest?'), q('Cú đẩy nào cũng trúng lúc, năng lượng dồn lại.', 'Every push comes at the right moment, so energy piles up.')),
    push('r2', 50, [20, 90, 52], 2, q('Nhịp riêng là 50 vòng mỗi phút. Không có nhịp nào khớp hẳn. Chọn nhịp nào?', 'Its own beat is 50 cycles a minute. No beat fits exactly. Which one?'), q('Lệch một chút vẫn còn đáp mạnh.', 'Slightly off still gives a strong reply.')),
    push('r3', 20, [3, 60, 20], 2, q('Mỗi vòng mất 3 giây. Đẩy nhịp nào thì lên cao nhất?', 'Each cycle takes 3 seconds. Which pushing beat takes it highest?'), q('Một phút có 60 giây, chia cho 3.', 'A minute has 60 seconds; divide by 3.')),
    push('r4', 40, [80, 38, 20], 1, q('Nhịp riêng là 40 vòng mỗi phút. Đẩy nhịp nào thì lên cao nhất?', 'Its own beat is 40 cycles a minute. Which pushing beat takes it highest?'), q('Đẩy dày gấp đôi thì một nửa số cú là đẩy ngược.', 'Push twice as often and half the pushes go the wrong way.')),
    push('r5', 30, [60, 30, 2], 1, q('Mỗi vòng mất 2 giây. Đẩy nhịp nào thì lên cao nhất?', 'Each cycle takes 2 seconds. Which pushing beat takes it highest?'), q('Đổi giây mỗi vòng ra vòng mỗi phút rồi mới so.', 'Turn seconds per cycle into cycles per minute, then compare.')),
    push('r6', 70, [65, 35, 120], 0, q('Nhịp riêng là 70 vòng mỗi phút. Đẩy nhịp nào thì lên cao nhất?', 'Its own beat is 70 cycles a minute. Which pushing beat takes it highest?'), q('Nhịp gần nhịp riêng nhất thắng.', 'The beat closest to its own wins.'))
  ];
  var TYPES = [q('Tắt dần', 'Dying down'), q('Cưỡng bức', 'Forced'), q('Cộng hưởng', 'Resonance')];
  function type(id, kind, answer, ask, why) { return { id: id, game: 'kind', kind: kind, opts: TYPES, answer: answer, ask: ask, why: why }; }
  var TYPE_CASES = [
    type('k1', 'tuned', 2, q('Loa phát đúng nốt mà cái ly kêu khi gõ. Ly rung mạnh dần rồi vỡ.', 'A speaker plays the very note the glass gives when tapped. The glass shakes harder and harder, then breaks.'), q('Nhịp ngoài khớp nhịp riêng của ly.', 'The outside beat fits the glass’s own.')),
    type('k2', 'fade', 0, q('Xe máy qua ổ gà, nhún một hai cái rồi êm.', 'A motorbike hits a pothole, bounces once or twice, then settles.'), q('Dầu trong giảm xóc lấy bớt năng lượng.', 'Oil in the shock absorber takes the energy.')),
    type('k3', 'fade', 0, q('Gảy dây đàn một lần. Tiếng ngân nhỏ dần rồi im.', 'Pluck a guitar string once. The sound fades, then stops.'), q('Không ai đẩy thêm, năng lượng đi mất theo âm thanh và ma sát.', 'Nobody adds energy; it leaves as sound and friction.')),
    type('k4', 'forced', 1, q('Máy bơm chạy, ống nước rung nhè nhẹ theo đúng nhịp máy, không mạnh lên.', 'The pump runs and the pipe trembles gently at the pump’s beat, never growing.'), q('Bị lay thì rung theo nhịp của kẻ lay.', 'Shaken things follow the beat of the shaker.')),
    type('k5', 'forced', 1, q('Màng loa rung theo mọi nốt nhạc, nốt nào cũng đều đều.', 'A speaker cone follows every note of the song, none much stronger than another.'), q('Loa tốt được làm để không nốt nào vọt lên.', 'Good speakers are built so that no note leaps out.')),
    type('k6', 'tuned', 2, q('Xe buýt nổ máy chờ đèn. Đúng một tốc độ máy, cửa kính bỗng rung bần bật.', 'A bus idles at a red light. At just one engine speed, a window rattles wildly.'), q('Chỉ một tốc độ máy trùng nhịp riêng của cửa kính.', 'Only one engine speed matches the window’s own beat.'))
  ];
  var GAMES = [
    { id: 'push', task: 'p11re-t1', name: q('Đẩy nhịp nào?', 'Which beat?'), rule: q('Ba người đẩy cùng một xích đu, lực như nhau, nhịp khác nhau.', 'Three people push the same swing with equal force but different beats.'), cases: PUSHES },
    { id: 'kind', task: 'p11re-t2', name: q('Rung kiểu gì?', 'What kind of shaking?'), rule: q('Nhìn xem có ai đẩy không, và độ rung có vọt lên không.', 'Ask: is anything pushing, and does the shaking leap up?'), cases: TYPE_CASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Pendulum swinging a degrees to each side. */
  function swing(x, y, l, a, c) {
    var s = path('M' + (x - 34) + ',' + y + ' h68', INK, 6), k = a * Math.PI / 180;
    [-1, 1].forEach(function (d) { var bx = r1(x + d * l * Math.sin(k)), by = r1(y + l * Math.cos(k)); s += path('M' + x + ',' + y + ' L' + bx + ',' + by, INK, 3) + '<circle cx="' + bx + '" cy="' + by + '" r="11" fill="' + (d > 0 ? c : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; });
    return s;
  }
  /** Wave whose height goes from h0 to h1 in n cycles. */
  function trace(x, y, w, h0, h1, n, c) { var d = '', i, N = 90; for (i = 0; i <= N; i++) d += (i ? ' L' : 'M') + r1(x + w * i / N) + ',' + r1(y - (h0 + (h1 - h0) * i / N) * Math.sin(2 * Math.PI * n * i / N)); return path(d, c, 4); }
  function wide(f, f0) { return 6 + 34 * reply(f, f0) / reply(f0, f0); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), xs = [76, 200, 324];
    if (c.game === 'push') {
      c.f.forEach(function (f, i) { s += swing(xs[i], 50, 84, done ? wide(f, c.f0) : 10, i === n && done ? '#fca5a5' : '#93c5fd') + big(xs[i], 226, String(f), INK, 28); });
      return s + (done ? '<g class="found" data-n="' + n + '"><rect x="' + (xs[n] - 40) + '" y="196" width="80" height="42" rx="10" fill="none" stroke="' + RED + '" stroke-width="6"/></g>' : '');
    }
    s += path('M20,130 H128 M146,130 H254 M272,130 H380', '#94a3b8', 2.5) + trace(20, 130, 108, 52, 2, 5, '#2563eb') + trace(146, 130, 108, 18, 18, 5, '#2563eb') + trace(272, 130, 108, 4, 62, 5, '#2563eb');
    return s + (done ? '<g class="found" data-n="' + n + '"><rect x="' + [12, 138, 264][n] + '" y="56" width="124" height="148" rx="14" fill="none" stroke="' + RED + '" stroke-width="7"/></g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-resonance-w', '.p11re .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11re .wk-seg{flex-wrap:wrap}.p11re .wk-seg button{min-height:46px;min-width:48px}.p11re .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11re'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PUSHES: PUSHES, TYPE_CASES: TYPE_CASES, reply: reply, swing: swing, trace: trace, wide: wide, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-resonance/push-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
