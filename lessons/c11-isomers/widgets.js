/* Widget for c11-isomers: (1) one substance, isomers or different formulas; (2) homologues, isomers or neither.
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
  /** Skeletons on a grid: atoms [column, row, element], bonds [i, j]. H atoms are not drawn. */
  var MOLS = {
    C4: { p: [[0, 1], [1, 1], [2, 1], [3, 1]], b: [[0, 1], [1, 2], [2, 3]] },
    C4bent: { p: [[0, 0], [0, 1], [1, 1], [2, 1]], b: [[0, 1], [1, 2], [2, 3]] },
    C4branch: { p: [[0, 1], [1, 1], [2, 1], [1, 0]], b: [[0, 1], [1, 2], [1, 3]] },
    C5: { p: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1]], b: [[0, 1], [1, 2], [2, 3], [3, 4]] },
    C5left: { p: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0]], b: [[0, 1], [1, 2], [2, 3], [1, 4]] },
    C5right: { p: [[0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], b: [[0, 1], [1, 2], [2, 3], [2, 4]] },
    C3: { p: [[0, 1], [1, 1], [2, 1]], b: [[0, 1], [1, 2]] },
    C3Oend: { p: [[0, 1], [1, 1], [2, 1], [3, 1, 'O']], b: [[0, 1], [1, 2], [2, 3]] },
    C3Omid: { p: [[0, 1], [1, 1], [2, 1], [1, 0, 'O']], b: [[0, 1], [1, 2], [1, 3]] }
  };
  function el(a) { return a[2] || 'C'; }
  function count(m) { var c = 0, o = 0; m.p.forEach(function (a) { if (el(a) === 'O') o++; else c++; }); return c + ',' + o; }
  /** Same joining gives the same name, however the picture is turned or bent. */
  function name(m) {
    function walk(i, from) { return el(m.p[i]) + '(' + m.b.filter(function (e) { return e.indexOf(i) >= 0; }).map(function (e) { return e[0] === i ? e[1] : e[0]; }).filter(function (j) { return j !== from; }).map(function (j) { return walk(j, i); }).sort().join('') + ')'; }
    return m.p.map(function (a, i) { return walk(i, -1); }).sort()[0];
  }
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  function atoms(f) { var a = { C: 0, H: 0, O: 0 }; f.replace(/([CHO])([₀-₉]*)/g, function (m, e, s) { a[e] += s ? +s.split('').map(function (d) { return SUB.indexOf(d); }).join('') : 1; return m; }); return a; }
  function found(c) {
    if (c.game === 'draw') { var a = MOLS[c.a], b = MOLS[c.b]; return name(a) === name(b) ? 0 : count(a) === count(b) ? 1 : 2; }
    var x = atoms(c.a), y = atoms(c.b), k = y.C - x.C;
    if (k === 0 && x.H === y.H && x.O === y.O) return 1;
    return c.ga === c.gb && k !== 0 && y.H - x.H === 2 * k && x.O === y.O ? 0 : 2;
  }
  var SAME = [q('Cùng một chất', 'One substance'), q('Đồng phân', 'Isomers'), q('Khác công thức', 'Different formulas')];
  function two(id, a, b, answer, ask, why) { return { id: id, game: 'draw', a: a, b: b, opts: SAME, answer: answer, ask: ask, why: why }; }
  var DRAWS = [
    two('a1', 'C4', 'C4bent', 0, q('Bên trái mạch thẳng, bên phải mạch bẻ góc. Hai hình là gì của nhau?', 'A straight chain on the left, a bent one on the right. How are they related?'), q('Vẫn bốn C nối thành một hàng. Mạch thật cũng quay và gập liên tục.', 'Still four C in one row. Real chains twist and fold all the time.')),
    two('a2', 'C3', 'C4', 2, q('Đếm số nguyên tử ở mỗi hình. Hai hình là gì của nhau?', 'Count the atoms in each picture. How are they related?'), q('Một bên ba C, một bên bốn C.', 'One has three C, the other four.')),
    two('a3', 'C4branch', 'C5left', 2, q('Cả hai đều có nhánh. Hai hình là gì của nhau?', 'Both are branched. How are they related?'), q('Có nhánh giống nhau, nhưng số C là 4 và 5.', 'Both branch, but with 4 and 5 C.')),
    two('a4', 'C4', 'C4branch', 1, q('Đi dọc mạch ở mỗi hình. Hai hình là gì của nhau?', 'Trace the chain in each picture. How are they related?'), q('Bên phải có một C nối với ba C khác. Bên trái không có C nào như vậy.', 'On the right one C is joined to three others. On the left none is.')),
    two('a5', 'C3Oend', 'C3Omid', 1, q('Chấm đỏ là O. Hai hình là gì của nhau?', 'The red dot is O. How are they related?'), q('O gắn ở đầu mạch hay giữa mạch là hai chất khác nhau.', 'O at the end or in the middle makes two different substances.')),
    two('a6', 'C5left', 'C5right', 0, q('Nhánh ở hai chỗ khác nhau? Hai hình là gì của nhau?', 'Are the branches in different places? How are they related?'), q('Xoay hình bên phải nửa vòng là trùng hình bên trái.', 'Turn the right one half way round and it matches the left.'))
  ];
  var KIN = [q('Đồng đẳng', 'Homologues'), q('Đồng phân', 'Isomers'), q('Không phải cả hai', 'Neither')];
  function kin(id, a, b, ga, gb, sa, sb, answer, ask, why) { return { id: id, game: 'kin', a: a, b: b, ga: ga, gb: gb, sa: sa, sb: sb, opts: KIN, answer: answer, ask: ask, why: why }; }
  var KINS = [
    kin('b1', 'CH₄O', 'C₂H₄O₂', 'OH', 'COOH', 'CH₃–OH', 'CH₃–COOH', 2, q('Methanol và acid của giấm là gì của nhau?', 'How are methanol and the acid in vinegar related?'), q('Hơn nhau một C và một O, nhóm chức cũng khác.', 'They differ by one C and one O, and in functional group.')),
    kin('b2', 'CH₄O', 'C₂H₆O', 'OH', 'OH', 'CH₃–OH', 'C₂H₅–OH', 0, q('Hai chất đều có nhóm OH. Chúng là gì của nhau?', 'Both have an OH group. How are they related?'), q('Hơn nhau đúng một nhóm CH₂, cùng nhóm chức nên tính chất hoá học giống nhau.', 'They differ by just one CH₂ and share a group, so their chemistry is alike.')),
    kin('b3', 'C₂H₄O₂', 'C₄H₈O₂', 'COOH', 'COOH', 'CH₃–COOH', 'C₃H₇–COOH', 0, q('Hai chất đều có nhóm COOH. Chúng là gì của nhau?', 'Both have a COOH group. How are they related?'), q('Hơn nhau hai nhóm CH₂ vẫn cùng một dãy.', 'Two CH₂ apart is still the same series.')),
    kin('b4', 'C₃H₆O₂', 'C₃H₆O₂', 'COOH', 'COO', 'C₂H₅–COOH', 'CH₃–COO–CH₃', 1, q('Một chất là acid mùi hăng, một chất là ester thơm. Chúng là gì của nhau?', 'One is a sharp-smelling acid, one a fragrant ester. How are they related?'), q('Cùng C₃H₆O₂, chỉ khác cách nối.', 'Both are C₃H₆O₂; only the joining differs.')),
    kin('b5', 'C₃H₆O', 'C₃H₆O', 'CHO', 'CO', 'C₂H₅–CHO', 'CH₃–CO–CH₃', 1, q('Chất bên dưới là acetone, dùng chùi sơn móng tay. Hai chất là gì của nhau?', 'The lower one is acetone, a nail polish remover. How are they related?'), q('Đếm cả hai đều ra C₃H₆O.', 'Count them: both are C₃H₆O.')),
    kin('b6', 'CH₄O', 'C₃H₆O₂', 'OH', 'COO', 'CH₃–OH', 'CH₃–COO–CH₃', 2, q('Một chất có nhóm OH, một chất có nhóm COO. Chúng là gì của nhau?', 'One has OH, the other COO. How are they related?'), q('Khác nhóm chức, cũng khác công thức phân tử.', 'Different groups, and different molecular formulas.'))
  ];
  var GAMES = [
    { id: 'draw', task: 'c11is-t1', name: q('Bẻ mạch', 'Bend the chain'), rule: q('Chấm đen là C, chấm đỏ là O, không vẽ H. Nhìn xem ai nối với ai.', 'Black dots are C, red are O; H is not drawn. See who is joined to whom.'), cases: DRAWS },
    { id: 'kin', task: 'c11is-t2', name: q('Anh em hay họ hàng', 'Twins or cousins'), rule: q('Đồng đẳng: cùng nhóm chức, hơn nhau vài CH₂. Đồng phân: cùng công thức phân tử.', 'Homologues: same group, some CH₂ apart. Isomers: same molecular formula.'), cases: KINS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function mol(id, x, y, g) { var m = MOLS[id]; g = g || 38; return m.b.map(function (e) { var a = m.p[e[0]], b = m.p[e[1]]; return path('M' + (x + a[0] * g) + ',' + (y + a[1] * g) + ' L' + (x + b[0] * g) + ',' + (y + b[1] * g), INK, 5); }).join('') + m.p.map(function (a) { return dot(x + a[0] * g, y + a[1] * g, 10, el(a) === 'O' ? '#ef4444' : '#334155'); }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), f, g;
    if (c.game === 'draw') {
      s += mol(c.a, 28, 60) + mol(c.b, 222, 60) + path('M200,24 V250', '#94a3b8', 3);
      if (!done) return s;
      f = count(MOLS[c.a]).split(','); g = count(MOLS[c.b]).split(',');
      return s + '<g class="found" data-n="' + n + '">' + big(100, 220, f[0] + ' C' + (+f[1] ? ' + ' + f[1] + ' O' : ''), GREEN, 28) + big(300, 220, g[0] + ' C' + (+g[1] ? ' + ' + g[1] + ' O' : ''), GREEN, 28) + '</g>';
    }
    s += big(200, 62, c.sa, INK, 32) + big(200, 128, c.sb, INK, 32) + path('M40,164 H360', '#94a3b8', 3);
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '" data-f="' + c.a + ';' + c.b + '">' + big(110, 224, c.a, GREEN, 30) + big(290, 224, c.b, GREEN, 30) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-isomers-w', '.c11is .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11is .wk-seg{flex-wrap:wrap}.c11is .wk-seg button{min-height:46px;min-width:48px}.c11is .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11is'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DRAWS: DRAWS, KINS: KINS, MOLS: MOLS, name: name, count: count, atoms: atoms, mol: mol, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-isomers/isomer-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
