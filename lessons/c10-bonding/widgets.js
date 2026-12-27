/* Widget for c10-bonding: (1) share or hand over, from electronegativity; (2) electron dots, shared and lone pairs, formulas.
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
  var EN = { H: 2.2, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Cl: 3.16, Br: 2.96, I: 2.66 };
  var CUT = [0.4, 1.7];   // below the first: shared evenly; from the second up: handed over
  var KINDS = [q('Chia đều', 'Shared evenly'), q('Chia lệch', 'Shared unevenly'), q('Nhường hẳn', 'Handed over')];
  function gap(a, b) { return Math.round(Math.abs(EN[a] - EN[b]) * 100) / 100; }
  function pair(id, a, b, answer, why) { return { id: id, game: 'pair', a: a, b: b, opts: KINDS, answer: answer, ask: q('Hai nguyên tử này xử lí đôi electron thế nào?', 'What do these two atoms do with the pair of electrons?'), why: why }; }
  var PAIRS = [
    pair('b1', 'H', 'H', 0, q('Hai bên hút ngang nhau, chênh lệch bằng 0.', 'Both pull equally; the gap is 0.')),
    pair('b2', 'Na', 'Cl', 2, q('Chênh 2,23: chlorine giật hẳn electron, tạo ion.', 'A gap of 2.23: chlorine takes the electron outright and ions form.')),
    pair('b3', 'Mg', 'O', 2, q('Chênh 2,13, lớn hơn 1,7: magnesium nhường hẳn.', 'A gap of 2.13, above 1.7: magnesium hands them over.')),
    pair('b4', 'H', 'Cl', 1, q('Chênh 0,96: vẫn dùng chung nhưng lệch về chlorine.', 'A gap of 0.96: still shared, but leaning to chlorine.')),
    pair('b5', 'C', 'O', 1, q('Chênh 0,89: dùng chung, lệch về oxygen.', 'A gap of 0.89: shared, leaning to oxygen.')),
    pair('b6', 'C', 'H', 0, q('Chênh 0,35, dưới 0,4: coi như chia đều.', 'A gap of 0.35, below 0.4: as good as even.'))
  ];
  /** Dots: el with outer electrons v, bonds to other atoms; the answer is worked out from v and the need for 8. */
  function dots(id, o, want, keys, answer, ask, why) { return { id: id, game: 'dots', o: o, want: want, keys: keys, opts: keys.map(function (k) { return q(String(k), String(k)); }), answer: answer, ask: ask, why: why }; }
  var DOTS = [
    dots('l1', { left: ['N', 5], right: ['N', 5] }, 'share', [1, 2, 3], 2, q('Hai nguyên tử N dùng chung mấy cặp electron?', 'How many pairs do two N atoms share?'), q('Mỗi N có 5, thiếu 3 để đủ 8, nên góp mỗi bên 3.', 'Each N has 5 and needs 3 more for 8, so each puts in 3.')),
    dots('l2', { left: ['O', 6], mid: ['C', 4], right: ['O', 6] }, 'share', [2, 1, 3], 0, q('Trong CO₂, carbon dùng chung mấy cặp với mỗi oxygen?', 'In CO₂, how many pairs does carbon share with each oxygen?'), q('Mỗi O thiếu 2. Carbon thiếu 4, chia cho hai bên.', 'Each O needs 2. Carbon needs 4, split between both sides.')),
    dots('l3', { ion: ['Ca', 2] }, 'charge', ['2+', '1+', '2−'], 0, q('Calcium có 2 electron ngoài cùng. Ion của nó mang điện gì?', 'Calcium has 2 outer electrons. What charge does its ion carry?'), q('Nhường 2 electron âm thì còn dư 2 điện tích dương.', 'Giving away 2 negative electrons leaves 2 extra positive charges.')),
    dots('l4', { mid: ['N', 5], around: 3 }, 'lone', [0, 1, 3], 1, q('Trong NH₃, nitrogen còn mấy cặp electron riêng?', 'In NH₃, how many lone pairs does nitrogen keep?'), q('5 electron, góp 3 với ba H, còn 2 electron, tức một cặp.', 'Of 5 electrons, 3 are shared with H. That leaves 2, one pair.')),
    dots('l5', { salt: [['Al', 3], ['O', 2]] }, 'formula', ['AlO', 'Al₂O₃', 'Al₃O₂'], 1, q('Al³⁺ gặp O²⁻. Công thức của oxide?', 'Al³⁺ meets O²⁻. What is the formula of the oxide?'), q('2 × 3 = 3 × 2: hai Al và ba O thì điện tích bù hết.', '2 × 3 = 3 × 2: two Al and three O cancel all the charge.')),
    dots('l6', { mid: ['O', 6], around: 2 }, 'lone', [0, 1, 2], 2, q('Trong H₂O, oxygen còn mấy cặp electron riêng?', 'In H₂O, how many lone pairs does oxygen keep?'), q('6 electron, góp 2 với hai H, còn 4 electron, tức hai cặp.', 'Of 6 electrons, 2 are shared with H. That leaves 4, two pairs.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'c10bo-t1', name: q('Chia hay nhường?', 'Share or give?'), rule: q('Số dưới mỗi nguyên tử là độ âm điện.', 'The number under each atom is its electronegativity.'), cases: PAIRS },
    { id: 'dots', task: 'c10bo-t2', name: q('Đếm chấm electron', 'Count the dots'), rule: q('Mỗi chấm là một electron lớp ngoài. Mỗi vạch là một cặp dùng chung.', 'Each dot is an outer electron. Each line is a shared pair.'), cases: DOTS }
  ];
  var NEED = 4;

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function found(c) {
    if (c.game === 'pair') { var d = gap(c.a, c.b); return d < CUT[0] ? 0 : d < CUT[1] ? 1 : 2; }
    var o = c.o;
    if (c.want === 'share') return 8 - o.left[1];
    if (c.want === 'lone') return (o.mid[1] - o.around) / 2;
    if (c.want === 'charge') return o.ion[1] + '+';
    var a = o.salt[0][1], b = o.salt[1][1], g = gcd(a, b), SUB = ['', '', '₂', '₃'];
    return o.salt[0][0] + SUB[b / g] + o.salt[1][0] + SUB[a / g];
  }
  function big(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 34, weight: 800, fill: fill || INK }); }
  /** v electron dots around a symbol centred at (x, y): singles on four sides first, then pairs. */
  function cloud(x, y, v) {
    var s = '', i;
    for (i = 0; i < v; i++) { var side = i % 4, two = i + 4 < v || i >= 4, off = two ? (i >= 4 ? 7 : -7) : 0; s += '<circle class="e" cx="' + (side % 2 ? x + (side === 1 ? 34 : -34) : x + off) + '" cy="' + (side % 2 ? y + off : y + (side ? 32 : -32)) + '" r="4.5" fill="' + BLUE + '"/>'; }
    return s;
  }
  function lone(x, y, dx, dy) { return dx ? cloudPair(x + dx * 34, y, 0, 7) : cloudPair(x, y + dy * 32, 7, 0); }
  function cloudPair(x, y, ox, oy) { return '<g class="lone"><circle cx="' + (x - ox) + '" cy="' + (y - oy) + '" r="4.5" fill="' + GREEN + '"/><circle cx="' + (x + ox) + '" cy="' + (y + oy) + '" r="4.5" fill="' + GREEN + '"/></g>'; }
  function lines(x1, x2, y, n) { var s = '', i; for (i = 0; i < n; i++) s += '<path class="bond" d="M' + x1 + ',' + (y + (i - (n - 1) / 2) * 11) + ' H' + x2 + '" stroke="' + RED + '" stroke-width="4" fill="none"/>'; return s; }
  function at(x, y, s) { return big(x, y + 12, s); }
  function dotsPic(c, done) {
    var o = c.o, n = found(c), Y = 120, s;
    if (o.ion) return at(120, Y, o.ion[0]) + (done ? '' : cloud(120, Y, o.ion[1])) + KL.svg.arrow(180, Y, 240, Y, '#94a3b8', 5) + (done ? '<g class="found" data-n="' + n + '">' + big(310, Y + 12, 'Ca²⁺', RED) + '</g>' : same(310, Y + 8, '?', RED));
    if (o.salt) return big(120, 90, 'Al³⁺', RED) + big(290, 90, 'O²⁻', BLUE) + (done ? '<g class="found" data-n="' + n + '">' + big(205, 180, n) + '</g>' : same(205, 176, '?', RED));
    if (o.around) {
      if (!done) return at(200, Y, o.mid[0]) + cloud(200, Y, o.mid[1]) + at(80, Y, 'H') + cloud(80, Y, 1) + at(320, Y, 'H') + cloud(320, Y, 1) + (o.around > 2 ? at(200, 226, 'H') + '<circle class="e" cx="234" cy="226" r="4.5" fill="' + BLUE + '"/>' : '');
      s = at(200, Y, o.mid[0]) + at(80, Y, 'H') + at(320, Y, 'H') + lines(106, 172, Y, 1) + lines(228, 294, Y, 1) + (o.around > 2 ? at(200, 226, 'H') + '<path class="bond" d="M200,142 V200" stroke="' + RED + '" stroke-width="4" fill="none"/>' : '') + lone(200, Y, 0, -1) + (n > 1 ? lone(200, Y, 0, 1) : '');
      return s + '<g class="found" data-n="' + n + '"></g>';
    }
    var X = o.mid ? [70, 200, 330] : [120, 200, 280], L = o.left, R = o.right;
    s = at(X[0], Y, L[0]) + at(X[2], Y, R[0]) + (o.mid ? at(200, Y, o.mid[0]) : '');
    if (!done) return s + cloud(X[0], Y, L[1]) + cloud(X[2], Y, R[1]) + (o.mid ? cloud(200, Y, o.mid[1]) : '');
    s += o.mid ? lines(96, 174, Y, n) + lines(226, 304, Y, n) + lone(X[0], Y, 0, -1) + lone(X[0], Y, 0, 1) + lone(X[2], Y, 0, -1) + lone(X[2], Y, 0, 1) : lines(146, 254, Y, n) + lone(X[0], Y, -1, 0) + lone(X[2], Y, 1, 0);
    return s + '<g class="found" data-n="' + n + '"></g>';
  }
  function pairPic(c, done) {
    var a = dec(EN[c.a]), b = dec(EN[c.b]), n = found(c), g = gap(c.a, c.b), X = function (v) { return 40 + v * 100; }, dir = EN[c.b] > EN[c.a] ? 1 : -1, px = 200 + (done ? dir * [0, 24, 58][n] * (g ? 1 : 0) : 0), d = dec(g);
    var s = dot(80, 64, 40, '#dbeafe') + dot(320, 64, 40, '#ffedd5') + big(80, 76, c.a) + big(320, 76, c.b) + '<g class="pair" data-x="' + px + '">' + dot(px, 54, 7, '#2563eb') + dot(px, 74, 7, '#2563eb') + '</g>';
    s += KL.svg.t(80, 132, a.vi, a.en, { size: 23, weight: 800, fill: INK }) + KL.svg.t(320, 132, b.vi, b.en, { size: 23, weight: 800, fill: INK });
    s += [[0, CUT[0], '#bbf7d0'], [CUT[0], CUT[1], '#fef08a'], [CUT[1], 3.2, '#fecaca']].map(function (z) { return '<rect x="' + X(z[0]) + '" y="190" width="' + r1((z[1] - z[0]) * 100) + '" height="20" fill="' + z[2] + '"/>'; }).join('');
    s += CUT.map(function (v) { var k = dec(v); return KL.svg.t(X(v), 238, k.vi, k.en, { size: 22, weight: 700, fill: INK }); }).join('');
    if (!done) return s + same(200, 172, '?', RED);
    return s + '<g class="found" data-n="' + n + '" data-gap="' + g + '">' + path('M' + r1(X(g)) + ',184 l-9,-14 h18 z', RED, 4) + KL.svg.t(200, 128, 'Δ = ' + d.vi, 'Δ = ' + d.en, { size: 22, weight: 800, fill: RED }) + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'pair' ? pairPic(c, done) : dotsPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-bonding-w', '.c10bo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10bo .wk-seg{flex-wrap:wrap}.c10bo .wk-seg button{min-height:46px;min-width:48px}.c10bo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10bo'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAIRS: PAIRS, DOTS: DOTS, EN: EN, CUT: CUT, gap: gap, cloud: cloud, lines: lines, lone: lone, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-bonding/bond-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
