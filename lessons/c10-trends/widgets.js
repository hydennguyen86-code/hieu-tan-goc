/* Widget for c10-trends: (1) compare the sizes of atoms, (2) which way a shared pair of electrons leans.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (pm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** [shells of electrons, radius in pm, electronegativity]; radii are covalent, the sodium ion is ionic. */
  var EL = { H: [[1], 31, 2.2], Li: [[2, 1], 128, 0.98], C: [[2, 4], 76, 2.55], N: [[2, 5], 71, 3.04], O: [[2, 6], 66, 3.44], F: [[2, 7], 57, 3.98], Na: [[2, 8, 1], 166, 0.93], 'Na⁺': [[2, 8], 102, 0], Mg: [[2, 8, 2], 141, 1.31], S: [[2, 8, 6], 105, 2.58], Cl: [[2, 8, 7], 102, 3.16], K: [[2, 8, 8, 1], 203, 0.82], Br: [[2, 8, 18, 7], 120, 2.96] };
  function size(id, want, keys, answer, why) { return { id: id, game: 'size', want: want, keys: keys, opts: keys.map(function (k) { return q(k, k); }), answer: answer, ask: want === 'big' ? q('Hạt nào lớn nhất?', 'Which one is the largest?') : q('Hạt nào nhỏ nhất?', 'Which one is the smallest?'), why: why }; }
  var SIZES = [
    size('s1', 'big', ['Na', 'Mg', 'Cl'], 0, q('Cùng ba lớp. Sodium ít proton nhất nên giữ lớp ngoài lỏng nhất.', 'All have three shells. Sodium has the fewest protons, so it holds the outer shell most loosely.')),
    size('s2', 'big', ['F', 'Cl', 'Br'], 2, q('Bromine có bốn lớp, nhiều nhất.', 'Bromine has four shells, the most.')),
    size('s3', 'small', ['Na', 'S', 'Cl'], 2, q('Cùng ba lớp. Chlorine nhiều proton nhất nên kéo các lớp lại gần nhất.', 'All have three shells. Chlorine has the most protons and pulls them in closest.')),
    size('s4', 'big', ['Li', 'K', 'Na'], 1, q('Cùng nhóm IA, potassium có nhiều lớp nhất.', 'All in group IA; potassium has the most shells.')),
    size('s5', 'big', ['Na⁺', 'Na', 'Cl'], 1, q('Khi thành ion Na⁺, sodium mất hẳn lớp ngoài nên nhỏ lại.', 'As the ion Na⁺, sodium loses its whole outer shell and shrinks.')),
    size('s6', 'small', ['F', 'O', 'N'], 0, q('Cùng hai lớp, fluorine nhiều proton nhất.', 'All have two shells; fluorine has the most protons.'))
  ];
  var SIDES = [q('Bên trái', 'To the left'), q('Bên phải', 'To the right'), q('Ở chính giữa', 'In the middle')];
  function tug(id, a, b, answer, why) { return { id: id, game: 'tug', a: a, b: b, opts: SIDES, answer: answer, ask: q('Đôi electron dùng chung lệch về đâu?', 'Which way does the shared pair lean?'), why: why }; }
  var TUGS = [
    tug('t1', 'Cl', 'Cl', 2, q('Hai bên giống hệt nhau nên hoà.', 'Both sides are the same, so it is a draw.')),
    tug('t2', 'O', 'H', 0, q('Oxygen hút mạnh hơn hydrogen nhiều. Vì thế nước có đầu âm, đầu dương.', 'Oxygen pulls far harder than hydrogen. That is why water has a negative and a positive end.')),
    tug('t3', 'F', 'C', 0, q('Fluorine hút electron mạnh nhất trong mọi nguyên tố.', 'Fluorine pulls electrons harder than any other element.')),
    tug('t4', 'H', 'Cl', 1, q('Chlorine thiếu một electron là đầy lớp và hút mạnh hơn.', 'Chlorine is one electron short of a full shell and pulls harder.')),
    tug('t5', 'C', 'O', 1, q('Cùng chu kì 2, oxygen ở bên phải nên hút mạnh hơn.', 'Both are in period 2; oxygen is farther right, so it pulls harder.')),
    tug('t6', 'N', 'N', 2, q('Hai nitrogen hút ngang nhau.', 'Two nitrogens pull equally.'))
  ];
  var GAMES = [
    { id: 'size', task: 'c10tr-t1', name: q('To hay nhỏ?', 'Large or small?'), rule: q('Dãy số là electron ở từng lớp, từ trong ra ngoài. Kết quả là bán kính (pm).', 'The numbers are electrons in each shell, from the inside out. Results are radii (pm).'), cases: SIZES },
    { id: 'tug', task: 'c10tr-t2', name: q('Giằng co electron', 'Electron tug of war'), rule: q('Hai nguyên tử dùng chung một đôi electron.', 'Two atoms share one pair of electrons.'), cases: TUGS }
  ];
  var NEED = 4;

  /** Index of the largest or smallest; for a tug: 0 left, 1 right, 2 middle. */
  function found(c) {
    if (c.game === 'tug') { var d = EL[c.a][2] - EL[c.b][2]; return d > 0 ? 0 : d < 0 ? 1 : 2; }
    var r = c.keys.map(function (k) { return EL[k][1]; });
    return r.indexOf((c.want === 'big' ? Math.max : Math.min).apply(null, r));
  }
  function big(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 30, weight: 800, fill: fill || INK }); }
  function sizePic(c, done) {
    var n = found(c), X = [60, 176, 312];
    return c.keys.map(function (k, i) {
      var e = EL[k], shells = e[0].join(', ');
      return big(X[i], 40, k) + same(X[i], 74, shells, BLUE) + (done ? '<circle class="atom" data-el="' + k + '" cx="' + X[i] + '" cy="160" r="' + r1(e[1] * 0.3) + '" fill="' + (i === n ? '#bbf7d0' : '#dbeafe') + '" stroke="' + INK + '" stroke-width="2.5"/>' + same(X[i], 256, String(e[1]), i === n ? GREEN : INK) : same(X[i], 168, '?', RED));
    }).join('') + (done ? '<g class="found" data-n="' + n + '"></g>' : '');
  }
  function tugPic(c, done) {
    var a = EL[c.a], b = EL[c.b], n = found(c), at = 200 + (done ? Math.max(-34, Math.min(34, (b[2] - a[2]) * 26)) : 0);
    var s = path('M128,120 H272', '#94a3b8', 4) + dot(80, 120, 46, '#dbeafe') + dot(320, 120, 46, '#ffedd5') + big(80, 131, c.a) + big(320, 131, c.b);
    s += '<g class="pair" data-x="' + r1(at) + '">' + dot(at - 9, 120, 7, '#2563eb') + dot(at + 9, 120, 7, '#2563eb') + '</g>';
    if (!done) return s + same(200, 78, '?', RED);
    var l = dec(a[2]), r = dec(b[2]);
    return s + '<g class="found" data-n="' + n + '">' + KL.svg.t(80, 200, l.vi, l.en, { size: 24, weight: 800, fill: n === 0 ? GREEN : INK }) + KL.svg.t(320, 200, r.vi, r.en, { size: 24, weight: 800, fill: n === 1 ? GREEN : INK }) + lab(200, 236, 'độ âm điện', 'electronegativity') + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'size' ? sizePic(c, done) : tugPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-trends-w', '.c10tr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10tr .wk-seg{flex-wrap:wrap}.c10tr .wk-seg button{min-height:46px;min-width:48px}.c10tr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10tr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SIZES: SIZES, TUGS: TUGS, EL: EL, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-trends/tug-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
