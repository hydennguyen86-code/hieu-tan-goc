/* Widget for c11-alkane: (1) how many places a halogen can take; (2) cracking, reforming or substitution.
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
  /** Carbon skeletons on a grid: atoms [column, row], bonds [i, j]. */
  var MOLS = {
    C2: { p: [[1, 1], [2, 1]], b: [[0, 1]] },
    C3: { p: [[0, 1], [1, 1], [2, 1]], b: [[0, 1], [1, 2]] },
    C4: { p: [[0, 1], [1, 1], [2, 1], [3, 1]], b: [[0, 1], [1, 2], [2, 3]] },
    C5: { p: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1]], b: [[0, 1], [1, 2], [2, 3], [3, 4]] },
    C6: { p: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1]], b: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
    neo: { p: [[1, 1], [0, 1], [2, 1], [1, 0], [1, 2]], b: [[0, 1], [0, 2], [0, 3], [0, 4]] }
  };
  function next(m, i) { return m.b.filter(function (e) { return e.indexOf(i) >= 0; }).map(function (e) { return e[0] === i ? e[1] : e[0]; }); }
  /** How the molecule looks from one carbon: equal views mean equal places. */
  function view(m, i, from) { return '(' + next(m, i).filter(function (j) { return j !== from; }).map(function (j) { return view(m, j, i); }).sort().join('') + ')'; }
  /** Group number of every carbon; -1 when it has no H to give up. */
  function places(m) { var seen = []; return m.p.map(function (a, i) { if (next(m, i).length === 4) return -1; var v = view(m, i, -1), k = seen.indexOf(v); if (k < 0) { seen.push(v); k = seen.length - 1; } return k; }); }
  function kinds(m) { return Math.max.apply(null, places(m)) + 1; }
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  function carbons(f) { var r = f.match(/C(?!l)([₀-₉]*)/); return !r ? 0 : r[1] ? +r[1].split('').map(function (d) { return SUB.indexOf(d); }).join('') : 1; }
  function found(c) {
    if (c.game === 'swap') return kinds(MOLS[c.m]) - 1;
    if (/Cl|Br/.test(c.to[0])) return 2;
    return carbons(c.to[0]) < carbons(c.from) ? 0 : 1;
  }
  var HOW = [q('Một chất', 'One product'), q('Hai chất', 'Two products'), q('Ba chất', 'Three products')];
  function swap(id, m, answer, ask, why) { return { id: id, game: 'swap', m: m, opts: HOW, answer: answer, ask: ask, why: why }; }
  var SWAPS = [
    swap('a1', 'C2', 0, q('Thay một H của ethane bằng Cl. Có thể ra mấy chất?', 'Swap one H of ethane for Cl. How many products are possible?'), q('Hai C giống hệt nhau, gắn bên nào cũng như nhau.', 'The two C are identical, so either side gives the same.')),
    swap('a2', 'C5', 2, q('Năm C thành một hàng. Thay một H bằng Cl, có thể ra mấy chất?', 'Five C in a row. Swap one H for Cl: how many products?'), q('C đầu, C kế đầu, C giữa. Hai bên đối xứng nhau.', 'End C, next C, middle C. The two sides mirror each other.')),
    swap('a3', 'C6', 2, q('Dài thêm một C nữa. Có thể ra mấy chất?', 'One C longer. How many products are possible?'), q('Sáu C nhưng đối xứng qua giữa, nên chỉ còn ba kiểu.', 'Six C, but mirrored about the middle, so only three kinds.')),
    swap('a4', 'C3', 1, q('Thay một H của propane bằng Cl. Có thể ra mấy chất?', 'Swap one H of propane for Cl. How many products are possible?'), q('Gắn ở đầu mạch hoặc ở giữa.', 'At an end or in the middle.')),
    swap('a5', 'C4', 1, q('Bốn C thành một hàng. Có thể ra mấy chất?', 'Four C in a row. How many products are possible?'), q('Hai C đầu giống nhau, hai C trong giống nhau.', 'The two end C match, and so do the two inner ones.')),
    swap('a6', 'neo', 0, q('Một C ở giữa nối bốn C khác. Có thể ra mấy chất?', 'One C in the middle joined to four others. How many products?'), q('Bốn C ngoài giống hệt nhau. C ở giữa không còn H nào.', 'The four outer C are identical. The middle one has no H left.'))
  ];
  var TYPE = [q('Cracking: bẻ mạch', 'Cracking: break the chain'), q('Reforming: xếp lại mạch', 'Reforming: rearrange the chain'), q('Phản ứng thế', 'Substitution')];
  function react(id, from, plus, to, answer, ask, why) { return { id: id, game: 'react', from: from, plus: plus, to: to, opts: TYPE, answer: answer, ask: ask, why: why }; }
  var REACTS = [
    react('b1', 'CH₄', 'Cl₂', ['CH₃Cl', 'HCl'], 2, q('Có ánh sáng. Đây là loại phản ứng nào?', 'In light. Which kind of reaction is this?'), q('Một Cl vào, một H ra. Mạch carbon giữ nguyên.', 'One Cl comes in, one H goes out. The carbon chain stays.')),
    react('b2', 'C₁₀H₂₂', '', ['C₈H₁₈', 'C₂H₄'], 0, q('Đun nóng với chất xúc tác. Đây là loại phản ứng nào?', 'Heated with a catalyst. Which kind of reaction is this?'), q('Mười C tách thành tám và hai.', 'Ten C split into eight and two.')),
    react('b3', 'C₈H₁₈', '', ['C₅H₁₂', 'C₃H₆'], 0, q('Chất có tám C biến đổi. Đây là loại phản ứng nào?', 'An eight-C molecule changes. Which kind of reaction is this?'), q('Mạch ngắn đi, và một mảnh có nối đôi.', 'The chains are shorter, and one piece has a double bond.')),
    react('b4', 'C₆H₁₄', '', ['C₆H₆', '4 H₂'], 1, q('Mạch thẳng cuộn thành vòng benzene. Đây là loại phản ứng nào?', 'A straight chain curls into a benzene ring. Which kind of reaction is this?'), q('Vẫn sáu C, chỉ nối lại và nhả hydrogen.', 'Still six C, just rejoined, giving off hydrogen.')),
    react('b5', 'C₇H₁₆', '', ['C₇H₁₆ (*)'], 1, q('Dấu (*) nghĩa là mạch có nhánh. Đây là loại phản ứng nào?', 'The (*) means a branched chain. Which kind of reaction is this?'), q('Số nguyên tử y nguyên, chỉ đổi cách nối. Xăng cháy êm hơn nhờ thế.', 'The atoms are unchanged, only the joining. It makes petrol burn more smoothly.')),
    react('b6', 'C₂H₆', 'Br₂', ['C₂H₅Br', 'HBr'], 2, q('Có ánh sáng. Đây là loại phản ứng nào?', 'In light. Which kind of reaction is this?'), q('Br₂ làm giống Cl₂ nhưng chậm hơn.', 'Br₂ behaves like Cl₂, only more slowly.'))
  ];
  var GAMES = [
    { id: 'swap', task: 'c11ak-t1', name: q('Đếm chỗ gắn', 'Count the places'), rule: q('Mỗi chấm là một C. Hai C có cùng vị trí trong mạch thì cho cùng một chất.', 'Each dot is a C. Two C in matching places give the same product.'), cases: SWAPS },
    { id: 'react', task: 'c11ak-t2', name: q('Phản ứng loại nào', 'Which reaction'), rule: q('Đếm C trước và sau. Xem có halogen vào không.', 'Count C before and after. See whether a halogen comes in.'), cases: REACTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  var TINT = ['#f97316', '#0ea5e9', '#22c55e'];
  function mol(id, x, y, g, paint) { var m = MOLS[id], k = places(m); return m.b.map(function (e) { var a = m.p[e[0]], b = m.p[e[1]]; return path('M' + (x + a[0] * g) + ',' + (y + a[1] * g) + ' L' + (x + b[0] * g) + ',' + (y + b[1] * g), INK, 6); }).join('') + m.p.map(function (a, i) { return dot(x + a[0] * g, y + a[1] * g, 15, paint && k[i] >= 0 ? TINT[k[i]] : '#334155'); }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), w;
    if (c.game === 'swap') {
      w = Math.max.apply(null, MOLS[c.m].p.map(function (a) { return a[0]; })) + Math.min.apply(null, MOLS[c.m].p.map(function (a) { return a[0]; }));
      s += mol(c.m, 200 - w * 30, 50, 60, done);
      return done ? s + '<g class="found" data-n="' + n + '">' + big(200, 250, String(n + 1), GREEN, 46) + '</g>' : s;
    }
    s += big(200, 62, c.from + (c.plus ? ' + ' + c.plus : ''), INK, 34) + path('M200,82 V120 M188,106 L200,120 L212,106', '#f97316', 6) + big(200, 162, c.to.join(' + '), INK, 34);
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '" data-c="' + carbons(c.from) + ';' + carbons(c.to[0]) + '">' + big(200, 238, carbons(c.from) + ' C → ' + c.to.map(carbons).filter(Boolean).map(function (k) { return k + ' C'; }).join(' + '), GREEN, 34) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-alkane-w', '.c11ak .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11ak .wk-seg{flex-wrap:wrap}.c11ak .wk-seg button{min-height:46px;min-width:48px}.c11ak .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11ak'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SWAPS: SWAPS, REACTS: REACTS, MOLS: MOLS, kinds: kinds, carbons: carbons, mol: mol, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-alkane/alkane-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
