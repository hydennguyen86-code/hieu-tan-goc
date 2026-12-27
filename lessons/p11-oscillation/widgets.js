/* Widget for p11-oscillation: (1) reading amplitude, period and frequency from a graph; (2) where the block is after a given time.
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
  function value(c) { return c.game === 'graph' ? (c.want === 'A' ? c.A : c.want === 'T' ? c.T : 1 / c.T) : Math.cos(2 * Math.PI * c.t / c.T); }
  function found(c) { var v = value(c); return c.game === 'graph' ? c.vals.indexOf(v) : v < -0.5 ? 0 : v > 0.5 ? 2 : 1; }
  var U = { A: 'cm', T: 's', f: 'Hz' };
  function graph(id, A, T, n, want, vals, answer, ask, why, span) {
    return { id: id, game: 'graph', A: A, T: T, n: n, want: want, vals: vals, span: span, opts: vals.map(function (v) { var s = v + ' ' + U[want]; return q(s.replace('.', ','), s); }), answer: answer, ask: ask, why: why };
  }
  var GRAPHS = [
    graph('g1', 3, 2, 2, 'A', [3, 6, 2], 0, q('Biên độ là bao nhiêu?', 'What is the amplitude?'), q('Đo từ giữa ra tới đỉnh, không đo từ đáy lên đỉnh.', 'Measure from the middle to the top, not from bottom to top.')),
    graph('g2', 7, 4, 1.5, 'T', [2, 8, 4], 2, q('Chu kì là bao nhiêu?', 'What is the period?'), q('Từ đỉnh này đến đỉnh kế tiếp là trọn một chu kì.', 'From one peak to the next is one full period.')),
    graph('g3', 5, 0.5, 2, 'f', [0.5, 1, 2], 2, q('Mỗi vòng mất nửa giây. Tần số là bao nhiêu?', 'Each cycle takes half a second. What is the frequency?'), q('Tần số đếm số vòng trong một giây.', 'Frequency counts the cycles in one second.')),
    graph('g4', 2, 6, 1.5, 'T', [3, 6, 12], 1, q('Đường này thưa hơn. Chu kì là bao nhiêu?', 'This curve is more stretched. What is the period?'), q('Qua giữa hai lần mới được nửa vòng. Phải trở lại đúng chỗ cũ, đúng chiều cũ.', 'Two passes through the middle are only half a cycle. It must be back at the same place, going the same way.')),
    graph('g5', 5, 8, 2, 'A', [10, 5, 8], 1, q('Từ đáy lên đỉnh cao 10 cm. Biên độ là bao nhiêu?', 'From bottom to top is 10 cm. What is the amplitude?'), q('Biên độ chỉ bằng nửa khoảng ấy.', 'The amplitude is only half of that.'), true),
    graph('g6', 9, 4, 2, 'f', [0.25, 4, 2], 0, q('Tần số là bao nhiêu?', 'What is the frequency?'), q('Bốn giây mới xong một vòng, nên mỗi giây chỉ được một phần tư vòng.', 'One cycle needs four seconds, so each second holds a quarter of a cycle.'))
  ];
  var SIDES = [q('Mép trái', 'Left edge'), q('Chính giữa', 'The middle'), q('Mép phải', 'Right edge')];
  function spot(id, T, t, answer, why) { return { id: id, game: 'spot', T: T, t: t, opts: SIDES, answer: answer, ask: q('Thả vật ở mép phải. Mỗi vòng mất ' + T + ' giây. Sau ' + t + ' giây vật ở đâu?', 'The block is let go at the right edge. Each cycle takes ' + T + ' seconds. Where is it after ' + t + ' seconds?'), why: why }; }
  var SPOTS = [
    spot('s1', 3, 3, 2, q('Trọn một vòng thì về chỗ xuất phát.', 'After one full cycle it is back where it began.')),
    spot('s2', 6, 3, 0, q('Nửa vòng: sang tận mép bên kia.', 'Half a cycle: right over to the far edge.')),
    spot('s3', 2, 5, 0, q('Hai vòng rưỡi. Bỏ hai vòng tròn, còn nửa vòng.', 'Two and a half cycles. Drop the two whole ones; half is left.')),
    spot('s4', 8, 2, 1, q('Một phần tư vòng: vừa về tới giữa, và đang nhanh nhất.', 'A quarter of a cycle: just reaching the middle, at top speed.')),
    spot('s5', 4, 7, 1, q('Một vòng và ba phần tư: đang qua giữa, đi về bên phải.', 'One cycle and three quarters: passing the middle, heading right.')),
    spot('s6', 5, 10, 2, q('Đúng hai vòng.', 'Exactly two cycles.'))
  ];
  var GAMES = [
    { id: 'graph', task: 'p11os-t1', name: q('Đọc đồ thị', 'Read the graph'), rule: q('Trục đứng là li độ (cm), trục ngang là thời gian (giây).', 'Up the side is displacement (cm); along the bottom is time (seconds).'), cases: GRAPHS },
    { id: 'spot', task: 'p11os-t2', name: q('Vật đang ở đâu?', 'Where is the block?'), rule: q('Đếm xem đã qua bao nhiêu vòng. Vòng trọn thì bỏ đi.', 'Count how many cycles have passed. Whole cycles can be dropped.'), cases: SPOTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Cosine curve: n cycles in width w, amplitude h pixels, round the line y. */
  function wave(x, y, w, h, n, c, lw) { var d = '', i, N = 80; for (i = 0; i <= N; i++) d += (i ? ' L' : 'M') + r1(x + w * i / N) + ',' + r1(y - h * Math.cos(2 * Math.PI * n * i / N)); return path(d, c, lw || 5); }
  function spring(x1, x2, y, c) { var d = 'M' + r1(x1) + ',' + y + ' h8', i, n = 8, s = (x2 - x1 - 16) / n; for (i = 0; i < n; i++) d += ' l' + r1(s / 2) + ',' + (i % 2 ? 11 : -11) + ' l' + r1(s / 2) + ',' + (i % 2 ? -11 : 11); return path(d + ' h8', c || '#64748b', 3.5); }
  function block(x, y, c) { return '<rect x="' + r1(x - 22) + '" y="' + (y - 22) + '" width="44" height="44" rx="7" fill="' + (c || '#93c5fd') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', x0 = 66, w = 300, y = 128, h = 78, one, x;
    if (c.game === 'graph') {
      one = w / c.n;
      s += path('M' + x0 + ',26 V236', INK, 3) + path('M' + x0 + ',' + y + ' H384', INK, 3) + path('M' + x0 + ',' + (y - h) + ' H372 M' + x0 + ',' + (y + h) + ' H372', '#cbd5e1', 2) + wave(x0, y, w, h, c.n, '#2563eb', 5);
      s += c.span ? path('M40,' + (y - h) + ' V' + (y - 20) + ' M40,' + (y + 16) + ' V' + (y + h) + ' M32,' + (y - h) + ' h16 M32,' + (y + h) + ' h16', INK, 3) + big(34, y + 6, String(2 * c.A), INK, 24) : big(36, y - h + 9, String(c.A), INK, 24) + big(32, y + h + 9, '−' + c.A, INK, 24);
      if (c.want !== 'A') s += path('M' + r1(x0 + one) + ',' + (y - h) + ' V236', '#94a3b8', 2.5) + big(r1(x0 + one), 262, c.T === 0.5 ? '½ s' : c.T + ' s', INK, 24);
      return s + (done ? '<g class="found" data-n="' + found(c) + '">' + (c.want === 'A' ? path('M' + r1(x0 + one) + ',' + y + ' V' + (y - h), RED, 8) : path('M' + x0 + ',236 H' + r1(x0 + one), RED, 8)) + '</g>' : '');
    }
    x = 236 + 100 * value(c);
    s += path('M30,70 V172 H384', INK, 5) + path('M136,172 v12 M236,172 v12 M336,172 v12', INK, 3) + big(120, 40, 'T = ' + c.T + ' s', INK, 26) + big(280, 40, 't = ' + c.t + ' s', INK, 26);
    if (!done) return s + spring(33, 314, 146) + block(336, 147) + big(336, 226, 't = 0', '#475569', 24);
    return s + '<g class="found" data-n="' + found(c) + '">' + spring(33, x - 22, 146) + block(x, 147, '#fca5a5') + big(r1(Math.min(x, 324)), 226, 't = ' + c.t + ' s', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-oscillation-w', '.p11os .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11os .wk-seg{flex-wrap:wrap}.p11os .wk-seg button{min-height:46px;min-width:48px}.p11os .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11os'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GRAPHS: GRAPHS, SPOTS: SPOTS, wave: wave, spring: spring, block: block, value: value, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-oscillation/swing-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
