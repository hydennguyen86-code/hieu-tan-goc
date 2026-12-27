/* Widget for c10-redox: (1) the missing oxidation number; (2) which reactant gives electrons.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function sg(n) { return n > 0 ? '+' + n : n < 0 ? '−' + (-n) : '0'; }
  /** parts: [text, element count, known number or null for the one asked]; charge of the whole. */
  function num1(id, parts, charge, keys, answer, why) { var f = parts.map(function (p) { return p[0]; }).join('') + (charge === -1 ? '⁻' : ''), el = parts.filter(function (p) { return p[2] === null; })[0][0].replace(/[₀-₉]/g, ''); return { id: id, game: 'ox', f: f, el: el, parts: parts, charge: charge, keys: keys, opts: keys.map(function (k) { return q(sg(k), sg(k)); }), answer: answer, ask: q('Số oxi hoá của ' + el + ' trong ' + f + ' là bao nhiêu?', 'What is the oxidation number of ' + el + ' in ' + f + '?'), why: why }; }
  var OXS = [
    num1('x1', [['S', 1, null], ['O₂', 2, -2]], 0, [4, 2, -2], 0, q('Hai O là −4, nên S phải là +4 để tổng bằng 0.', 'Two O make −4, so S must be +4 for a total of 0.')),
    num1('x2', [['H₂', 2, 1], ['S', 1, null], ['O₄', 4, -2]], 0, [4, -2, 6], 2, q('+2 của H và −8 của O: còn thiếu +6.', '+2 from H and −8 from O: +6 is missing.')),
    num1('x3', [['N', 1, null], ['H₃', 3, 1]], 0, [3, 0, -3], 2, q('N hút electron mạnh hơn H, nên N mang số âm.', 'N pulls electrons harder than H, so N gets the negative number.')),
    num1('x4', [['O₂', 2, null]], 0, [-2, 0, 2], 1, q('Hai nguyên tử giống nhau, không bên nào lấy được electron.', 'The two atoms are alike, so neither side wins electrons.')),
    num1('x5', [['Mn', 1, null], ['O₄', 4, -2]], -1, [8, 7, 4], 1, q('Tổng phải bằng điện tích ion là −1, không phải 0.', 'The total must equal the ion charge, −1, not 0.')),
    num1('x6', [['Fe₂', 2, null], ['O₃', 3, -2]], 0, [3, 6, 2], 0, q('Ba O là −6, chia đều cho hai Fe.', 'Three O make −6, shared between two Fe.'))
  ];
  var NONE = q('Không chất nào', 'Neither');
  /** left: two reactants; moves: [element, before, after, index of the reactant that holds it] */
  function who(id, left, right, moves, opts, answer, why) { return { id: id, game: 'who', left: left, right: right, moves: moves, keys: opts, opts: opts.map(function (o) { return o === null ? NONE : q(o, o); }), answer: answer, ask: q('Chất nào nhường electron?', 'Which substance gives electrons away?'), why: why }; }
  var WHOS = [
    who('y1', ['CuO', 'H₂'], ['Cu', 'H₂O'], [['Cu', 2, 0, 0], ['H', 0, 1, 1]], ['CuO', null, 'H₂'], 2, q('Số oxi hoá của H tăng, tức là H mất electron.', 'The number of H goes up, so H loses electrons.')),
    who('y2', ['Fe', 'CuSO₄'], ['FeSO₄', 'Cu'], [['Fe', 0, 2, 0], ['Cu', 2, 0, 1]], ['Fe', 'CuSO₄', null], 0, q('Mỗi Fe trao 2 electron cho một Cu²⁺.', 'Each Fe passes 2 electrons to one Cu²⁺.')),
    who('y3', ['CH₄', '2O₂'], ['CO₂', '2H₂O'], [['C', -4, 4, 0], ['O', 0, -2, 1]], ['CH₄', 'O₂', null], 0, q('C đi từ −4 lên +4: nhường tới 8 electron.', 'C goes from −4 to +4: it gives away as many as 8 electrons.')),
    who('y4', ['NaOH', 'HCl'], ['NaCl', 'H₂O'], [], ['NaOH', null, 'HCl'], 1, q('Các ion chỉ đổi bạn. Không số nào thay đổi.', 'The ions just swap partners. No number changes.')),
    who('y5', ['AgNO₃', 'KCl'], ['AgCl', 'KNO₃'], [], ['AgNO₃', null, 'KCl'], 1, q('Có kết tủa trắng, nhưng Ag vẫn +1 và Cl vẫn −1.', 'A white solid forms, yet Ag stays +1 and Cl stays −1.')),
    who('y6', ['Cl₂', '2KI'], ['2KCl', 'I₂'], [['Cl', 0, -1, 0], ['I', -1, 0, 1]], ['Cl₂', null, 'KI'], 2, q('I đi từ −1 lên 0: nó mất electron vào tay chlorine.', 'I goes from −1 to 0: it loses its electron to chlorine.'))
  ];
  var GAMES = [
    { id: 'ox', task: 'c10rx-t1', name: q('Tìm số còn thiếu', 'Find the number'), rule: q('Cộng số oxi hoá của mọi nguyên tử thì được điện tích của cả hạt.', 'Add up the oxidation numbers of all the atoms to get the charge of the whole particle.'), cases: OXS },
    { id: 'who', task: 'c10rx-t2', name: q('Ai cho electron?', 'Who gives electrons?'), rule: q('Mất electron thì số oxi hoá tăng. Nhận electron thì số giảm.', 'Losing electrons raises the number. Gaining them lowers it.'), cases: WHOS }
  ];
  var NEED = 4;

  function found(c) {
    if (c.game === 'ox') { var sum = 0, n = 1; c.parts.forEach(function (p) { if (p[2] === null) n = p[1]; else sum += p[1] * p[2]; }); return (c.charge - sum) / n; }
    var up = c.moves.filter(function (m) { return m[2] > m[1]; })[0];
    return up ? c.left[up[3]].replace(/^\d/, '') : null;
  }
  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** A formula in tiles, with each oxidation number above it; null shows "?". */
  function formula(x, y, parts, ans) {
    var W = 74, x0 = x - (parts.length - 1) * W / 2;
    return parts.map(function (p, i) { var ask = p[2] === null, v = ask ? ans : p[2]; return '<rect x="' + (x0 + i * W - 34) + '" y="' + (y - 38) + '" width="68" height="54" rx="8" fill="' + (ask ? '#fef08a' : '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>' + big(x0 + i * W, y, p[0], INK, 28) + big(x0 + i * W, y - 54, v === null ? '?' : sg(v), ask ? RED : BLUE); }).join('');
  }
  function oxPic(c, done) {
    var n = found(c), s = formula(200, 112, c.parts, done ? n : null) + (c.charge ? big(200 + c.parts.length * 37 + 22, 86, '−', INK, 30) : '');
    if (!done) return s + same(200, 212, '?', RED);
    var X = function (v) { return r1(136 + v * 28); }, i, t = path('M' + X(-4) + ',206 H' + X(8), INK, 4);
    for (i = -4; i <= 8; i++) t += path('M' + X(i) + ',' + (i ? 200 : 194) + ' V' + (i ? 212 : 218), INK, 3);
    return s + t + big(X(0), 244, '0', INK, 22) + '<g class="found" data-n="' + n + '">' + path('M' + X(n) + ',194 l-9,-16 h18 z', RED, 4) + (n ? big(X(n), 244, sg(n), RED, 24) : '') + '</g>';
  }
  function whoPic(c, done) {
    var s = big(72, 50, c.left[0]) + big(134, 50, '+') + big(196, 50, c.left[1], INK, 26) + big(72, 100, c.right[0], '#64748b', 24) + big(134, 100, '+', '#64748b', 24) + big(196, 100, c.right[1], '#64748b', 24) + KL.svg.arrow(318, 36, 318, 92, '#94a3b8', 5);
    if (!done) return s + same(200, 192, '?', RED);
    var f = found(c);
    if (!c.moves.length) return s + '<g class="found" data-n="none">' + KL.svg.t(200, 184, 'không số nào đổi', 'no number changes', { size: 24, weight: 800, fill: INK }) + '</g>';
    return s + '<g class="found" data-n="' + f + '">' + c.moves.map(function (m, i) { var up = m[2] > m[1]; return big(96, 172 + i * 62, m[0], INK, 28) + big(170, 172 + i * 62, sg(m[1]), BLUE) + KL.svg.arrow(204, 164 + i * 62, 248, 164 + i * 62, up ? RED : '#2563eb', 5) + big(284, 172 + i * 62, sg(m[2]), up ? RED : BLUE) + KL.svg.arrow(340, up ? 180 + i * 62 : 148 + i * 62, 340, up ? 148 + i * 62 : 180 + i * 62, up ? RED : '#2563eb', 5); }).join('') + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'ox' ? oxPic(c, done) : whoPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-redox-w', '.c10rx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10rx .wk-seg{flex-wrap:wrap}.c10rx .wk-seg button{min-height:46px;min-width:48px}.c10rx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10rx'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, OXS: OXS, WHOS: WHOS, sg: sg, formula: formula, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-redox/electron-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
