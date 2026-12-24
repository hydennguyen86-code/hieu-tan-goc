/* [Opus] m6-fractions widgets: "fraction-bars" = two fraction bars on one number line (same unit length),
 * the child sets numerator and denominator of each bar with buttons and predicts before anything is shaded.
 * Two bars: which shaded part is longer? After the check the lab shades them and shows the cross products a·d and b·c,
 * the common positive denominator and the mixed number. Simplifying by the GCD and multiplying by −1 are predicted as well,
 * once for the top alone and once for top and bottom (tính chất cơ bản của phân số).
 * Only the first check of a case counts; a missed case opens again after another case was right first time.
 * Pure model: KL.widgets['m6-fractions/fraction-bars'].model (no DOM, unit-testable).
 * Numbers use the minus sign "−" (U+2212) as in the textbook.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function lcm(a, b) { a = Math.abs(a); b = Math.abs(b); return a && b ? a / gcd(a, b) * b : 0; }
  function sgn(x) { return x > 0 ? 1 : (x < 0 ? -1 : 0); }
  /** integer with the textbook minus sign: -3 -> "−3" */
  function num(n) { return n < 0 ? MINUS + (-n) : String(n); }
  /** factor in a product: negatives in brackets, "(−3)" */
  function par(n) { return n < 0 ? '(' + num(n) + ')' : num(n); }

  var model = {
    MINUS: MINUS,
    MAX_DEN: 12,       // the lab draws at most 12 cells per unit
    MAX_VALUE: 2,      // bars run from −2 to 2
    gcd: gcd,
    lcm: lcm,
    num: num,
    par: par,
    /** "a/b" with the textbook minus sign, e.g. fmt(2, -5) = "2/−5" */
    fmt: function (a, b) { return num(a) + '/' + num(b); },
    value: function (a, b) { return a / b; },
    /** the same fraction with a positive denominator (multiply both terms by −1 when b < 0) */
    positive: function (a, b) { return b < 0 ? [-a, -b] : [a, b]; },
    /** Quy tắc bằng nhau: a/b = c/d when a · d = b · c (b, d ≠ 0) */
    equal: function (a, b, c, d) { return a * d === b * c; },
    /** both cross products, written as in the textbook */
    cross: function (a, b, c, d) {
      return { ad: a * d, bc: b * c, equal: a * d === b * c,
        adText: par(a) + ' · ' + par(d) + ' = ' + num(a * d), bcText: par(b) + ' · ' + par(c) + ' = ' + num(b * c) };
    },
    /** Rút gọn về phân số tối giản: divide by the GCD, then make the denominator positive. 0/b -> 0/1. */
    simplify: function (a, b) {
      var g = gcd(a, b) || 1, n = a / g, d = b / g;
      if (d < 0) { n = -n; d = -d; }
      return { num: n === 0 ? 0 : n, den: n === 0 ? 1 : d, by: g };
    },
    /** one reduction step as the lab does it: divide both terms by their GCD, keep the signs as they are */
    reduceStep: function (a, b) { var g = gcd(a, b) || 1; return [a / g, b / g, g]; },
    /** Phân số tối giản: the only common divisors of a and b are 1 and −1 */
    isLowest: function (a, b) { return gcd(a, b) === 1; },
    /** −1, 0 or 1 for a/b compared with c/d (any signs, b, d ≠ 0) */
    compare: function (a, b, c, d) { return sgn(a * d - c * b) * sgn(b * d); },
    sign: function (c) { return c < 0 ? '<' : (c > 0 ? '>' : '='); },
    /** Quy đồng mẫu: positive denominators first, common denominator = BCNN of the denominators,
     *  extra factor (thừa số phụ) = common : denominator. fracs = [[a, b], ...] */
    toCommon: function (fracs) {
      var pos = fracs.map(function (f) { return model.positive(f[0], f[1]); });
      var den = pos.reduce(function (m, f) { return lcm(m, f[1]); }, 1);
      var factors = pos.map(function (f) { return den / f[1]; });
      return { den: den, factors: factors, fracs: pos.map(function (f, i) { return [f[0] * factors[i], den]; }) };
    },
    /** Hỗn số dương: a/b > 0 written as whole + num/den with 0 <= num < den. Not defined for a/b <= 0 (returns null). */
    toMixed: function (a, b) {
      var p = model.positive(a, b);
      if (p[0] <= 0) return null;
      var whole = Math.floor(p[0] / p[1]);
      return { whole: whole, num: p[0] - whole * p[1], den: p[1] };
    },
    /** text of a mixed number: "2 1/3"; a whole number stays "2" */
    mixedText: function (m) { return m.num === 0 ? String(m.whole) : (m.whole ? m.whole + ' ' : '') + m.num + '/' + m.den; },
    /** hỗn số w n/d back to a fraction: (w · d + n)/d */
    fromMixed: function (w, n, d) { return [w * d + n, d]; },
    /** may the lab show a/b? (1 <= |b| <= 12, |a/b| <= 2) */
    fits: function (a, b) { return b !== 0 && Math.abs(b) <= model.MAX_DEN && Math.abs(a) <= model.MAX_VALUE * Math.abs(b); },
    /** cells of a bar on the number line: the unit [0, 1] (or [−1, 0], further units if |a/b| > 1) cut into |b| equal
     *  cells; `on` = cells between 0 and a/b. Each cell is [from, to] in units. Exactly |a| cells (positive den) are on. */
    cells: function (a, b) {
      var p = model.positive(a, b), n = p[0], d = p[1], dir = n < 0 ? -1 : 1;
      var units = Math.min(model.MAX_VALUE, Math.max(1, Math.ceil(Math.abs(n) / d))), list = [];
      for (var k = 0; k < units * d; k++) {
        var x0 = dir * k / d, x1 = dir * (k + 1) / d;
        list.push({ from: Math.min(x0, x1), to: Math.max(x0, x1), on: k < Math.abs(n), unitEdge: (k + 1) % d === 0 });
      }
      return list;
    },
    /** Prediction cases. Two bars: the pair, in any order. One bar (simplify, times −1): the number, so 2/−5 and −2/5 are one case. */
    pairKey: function (a, b, c, d) { return [model.fmt(a, b), model.fmt(c, d)].sort().join(' ; '); },
    actKey: function (a, b) { var p = model.positive(a, b); return model.fmt(p[0], p[1]); },
    /** Which shaded part is longer: 'A', 'B' or 'same'. Lengths, so −1/2 and 1/2 are "same" although the numbers differ. */
    longer: function (a, b, c, d) { var s = model.compare(Math.abs(a), Math.abs(b), Math.abs(c), Math.abs(d)); return s > 0 ? 'A' : (s < 0 ? 'B' : 'same'); },
    /** The three guesses for a pair; the right one stands at another place from case to case. */
    pairGuesses: function (a, b, c, d) {
      var right = model.longer(a, b, c, d), key = model.pairKey(a, b, c, d), PLACE = { '2/5 ; 4/10': 2, '2/3 ; 2/5': 0, '2/5 ; 2/7': 1, '2/−5 ; −2/5': 1 };
      var at = key in PLACE ? PLACE[key] : (Math.abs(a) + Math.abs(b) + Math.abs(c) + Math.abs(d)) % 3;
      var list = ['A', 'B', 'same'].filter(function (g) { return g !== right; });
      list.splice(at, 0, right);
      return list;
    },
    /** A one-bar case: `top` = only the top changed, `both` = top and bottom; `effects` = what the shaded part does each time;
     *  `guesses` = three words, whose order changes from case to case. */
    actCase: function (k, a, b) {
      var p = model.positive(a, b), n = p[0], d = p[1], g = gcd(a, b) || 1;
      if (k === 'reduce') {
        var O = [['same', 'short', 'long'], ['short', 'long', 'same'], ['long', 'same', 'short']], R = { '4/10': 0, '6/10': 1 }, key = model.actKey(a, b);
        return { by: g, top: [a / g, b], both: [a / g, b / g], effects: { top: 'short', both: 'same' }, guesses: O[key in R ? R[key] : (Math.abs(n) + d) % 3] };
      }
      var side = n < 0 ? 'right' : 'left', N = [[side, 'same', 'long'], ['same', side, 'short'], ['short', side, 'same']];
      return { by: -1, top: [-a, b], both: [-a, -b], effects: { top: side, both: 'same' }, guesses: N[(Math.abs(n) + 2 * d) % 3] };
    },
    /** First predictions: only the first check of a case counts. */
    book: function () { return { state: {}, guess: {}, again: {} }; },
    bookOpen: function (b, key) { return !b.state[key]; },
    /** Notes the first prediction (null: the result was seen without one). A right one opens the other missed cases again. */
    bookPut: function (b, key, guess, ok) {
      if (b.state[key]) return false;
      b.state[key] = ok ? 'right' : 'used'; b.guess[key] = guess;
      if (ok) Object.keys(b.state).forEach(function (k) { if (b.state[k] === 'used') { delete b.state[k]; delete b.guess[k]; b.again[k] = true; } });
      return true;
    },
    /** the lab's button actions on a fraction [a, b]; each returns the new fraction or null if not allowed */
    act: {
      numUp: function (a, b) { return model.fits(a + 1, b) ? [a + 1, b] : null; },
      numDown: function (a, b) { return model.fits(a - 1, b) ? [a - 1, b] : null; },
      denUp: function (a, b) { var d = b === -1 ? 1 : b + 1; return model.fits(a, d) ? [a, d] : null; },     // the denominator jumps over 0
      denDown: function (a, b) { var d = b === 1 ? -1 : b - 1; return model.fits(a, d) ? [a, d] : null; },
      times2: function (a, b) { return model.fits(2 * a, 2 * b) ? [2 * a, 2 * b] : null; },
      negate: function (a, b) { return [-a === 0 ? 0 : -a, -b]; },
      reduce: function (a, b) { var r = model.reduceStep(a, b); return r[2] > 1 ? [r[0], r[1]] : null; }
    }
  };

  function fractionBars(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 400, H = 256, U = 74, ZERO = 228, LY = 208;     // 1 unit = 74 viewBox units; 0 at x = 228, −2 at 80, 2 at 376
    var ROWS = [{ y: 26, fill: '#93c5fd', ink: '#1d4ed8', tag: 'A' }, { y: 116, fill: '#fdba74', ink: '#c2410c', tag: 'B' }];
    var THREE = [16, 80, 144], RED = '#b91c1c', GREEN = '#15803d', BH = 50;
    var st = { f: [[2, 5], [1, 10]], act: null, pick: {} };   // act: { r, k, was, c, key, shown }; pick: the chosen guesses, not checked yet
    var books = { pair: model.book(), reduce: model.book(), negate: model.book() }, ticked = {}, note = null;
    function done(id) { if (!ticked[id]) { ticked[id] = true; ctx.done(id); } }
    KL.ui.addStyle('m6-fractions', '.fb6 .wk-btn,.fb6 .wk-seg button{min-height:46px;min-width:46px}.fb6 .wk-btn:disabled{opacity:.3;cursor:not-allowed}' +
      '.fb6 svg{display:block;width:100%;max-width:640px;height:auto}.fb6 [hidden]{display:none}' +
      '.fb6-row{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center;margin-top:.5rem}.fb6-tag{font-weight:800;font-size:1.05rem;min-width:5.6rem}' +
      '.fb6-ask{margin-top:.6rem;padding:.6rem .8rem;border-radius:12px;border:2px solid #c2410c;background:#fff7ed;color:#1e293b}.fb6-ask .wk-label{color:#1e293b}' +
      '.fb6-ask .wk-group{margin-bottom:.5rem}.fb6-ask button[aria-disabled="true"]{cursor:default}.fb6-ask button[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.5}' +
      '.fb6-cmp{font-weight:800;font-size:1.4rem;margin-top:.6rem}.fb6 .wk-value{display:block}');
    var wrap = h('div.fb6');
    host.appendChild(wrap);

    var svg = S.create(W, H, { alt: { vi: 'Các thanh phân số đặt trên cùng một trục số từ −2 đến 2, mỗi đơn vị dài như nhau; phần tô chỉ hiện sau khi con đoán', en: 'Fraction bars on the same number line from −2 to 2, every unit the same length; the shading appears only after the prediction' } });
    svg.setAttribute('data-role', 'bars-svg');
    wrap.appendChild(svg);

    function fmt(f) { return model.fmt(f[0], f[1]); }
    function two(vi, en) { return { vi: vi, en: en }; }
    function join() {
      var a = Array.prototype.filter.call(arguments, Boolean);
      return two(a.map(function (m) { return m.vi; }).join(' '), a.map(function (m) { return m.en; }).join(' '));
    }
    function pairNow() { var A = st.f[0], B = st.f[1]; return { A: A, B: B, key: model.pairKey(A[0], A[1], B[0], B[1]), twins: fmt(A) === fmt(B) }; }

    /* ---------- drawing ---------- */
    function X(v) { return +(ZERO + v * U).toFixed(2); }
    function label(x, y, s, fill, size) { return el('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': size || 23, 'font-weight': 800, fill: fill, text: s }); }
    /** Cells of a bar with no shading. With a minus sign the units on both sides of 0 are drawn, so the picture does not tell the side. */
    function blank(f) {
      var list = model.cells(f[0], f[1]).map(function (c) { return { from: c.from, to: c.to, on: false }; });
      if (f[0] < 0 || f[1] < 0) list = list.concat(list.map(function (c) { return { from: -c.to, to: -c.from, on: false }; }));
      return list;
    }
    function drawBar(f, y, fill, ink, tag, shaded, row) {
      var cells = shaded ? model.cells(f[0], f[1]) : blank(f), n = num(f[0]), d = num(f[1]), half = Math.round(Math.max(n.length, d.length) * 6.5 + 3), x = tag ? 47 : 40;
      if (tag) svg.appendChild(label(15, y + 33, tag, ink));
      svg.appendChild(label(x, y + 18, n, ink));
      svg.appendChild(el('line', { x1: x - half, y1: y + 25, x2: x + half, y2: y + 25, stroke: ink, 'stroke-width': 3 }));
      svg.appendChild(label(x, y + 47, d, ink));
      cells.forEach(function (c) {
        svg.appendChild(el('rect', { x: X(c.from), y: y, width: +(U * (c.to - c.from)).toFixed(2), height: BH, fill: c.on ? fill : '#ffffff',
          stroke: C.ink, 'stroke-width': 1.5, 'data-role': c.on ? 'cell-on' : 'cell', 'data-row': row }));
      });
      /* unit edges drawn thick so the child sees where one whole ends */
      var edges = {};
      cells.forEach(function (c) { [c.from, c.to].forEach(function (v) { if (Math.abs(v - Math.round(v)) < 1e-9) edges[Math.round(v)] = true; }); });
      Object.keys(edges).forEach(function (v) { svg.appendChild(el('line', { x1: X(+v), y1: y - 4, x2: X(+v), y2: y + BH + 4, stroke: C.ink, 'stroke-width': 3.5 })); });
      /* where the shaded part stops; equal fractions stop at the same place */
      if (shaded) svg.appendChild(el('line', { x1: X(f[0] / f[1]), y1: y - 8, x2: X(f[0] / f[1]), y2: LY, stroke: ink, 'stroke-width': 3, 'stroke-dasharray': row === 'A' ? '9 5' : '3 6', 'data-role': 'end-' + row }));
    }
    function draw(open) {
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
      var a = st.act;
      if (a && a.shown) {
        drawBar(a.was, THREE[0], ROWS[a.r].fill, ROWS[a.r].ink, '', true, 'was');
        drawBar(a.c.top, THREE[1], '#fecaca', RED, '', true, 'top');
        drawBar(a.c.both, THREE[2], '#bbf7d0', GREEN, '', true, 'both');
      } else st.f.forEach(function (f, r) { drawBar(f, ROWS[r].y, ROWS[r].fill, ROWS[r].ink, ROWS[r].tag, open && !a, ROWS[r].tag); });
      svg.appendChild(el('line', { x1: 70, y1: LY, x2: 388, y2: LY, stroke: C.ink, 'stroke-width': 3 }));
      svg.appendChild(el('path', { d: 'M396,' + LY + ' l-11,-6 l0,12 z', fill: C.ink }));
      for (var v = -2; v <= 2; v++) {
        svg.appendChild(el('line', { x1: X(v), y1: LY - 8, x2: X(v), y2: LY + 8, stroke: C.ink, 'stroke-width': 3 }));
        svg.appendChild(label(X(v), LY + 34, num(v), C.ink));
      }
    }

    /* ---------- controls ---------- */
    var NAMES = {
      numDown: { vi: 'Tử −', en: 'Top −' }, numUp: { vi: 'Tử +', en: 'Top +' },
      denDown: { vi: 'Mẫu −', en: 'Bottom −' }, denUp: { vi: 'Mẫu +', en: 'Bottom +' },
      times2: { vi: '× 2 cả hai', en: '× 2 both' }, negate: { vi: '× (−1)', en: '× (−1)' },
      reduce: { vi: 'Rút gọn', en: 'Simplify' }
    };
    var btns = [[], []], valueBox = [];
    ROWS.forEach(function (R, r) {
      var row = h('div.fb6-row', { 'data-role': 'row-' + R.tag });
      valueBox[r] = h('span.fb6-tag', { style: 'color:' + R.ink, 'data-role': 'val-' + R.tag });
      row.appendChild(valueBox[r]);
      Object.keys(NAMES).forEach(function (k) {
        var b = h('button.wk-btn', { type: 'button', 'data-role': k + '-' + R.tag, onclick: function () { press(r, k); } }, bi(NAMES[k]));
        btns[r].push({ key: k, node: b });
        row.appendChild(b);
      });
      wrap.appendChild(row);
    });
    var PRESETS = [[[2, 5], [4, 10]], [[2, 3], [2, 5]], [[2, 7], [2, 5]], [[-2, 5], [2, -5]], [[7, 5], [4, 3]]];
    var presetRow = h('div.wk-controls', null, [bi({ vi: 'Thử nhanh:', en: 'Quick try:' }, 'span', 'wk-label')]);
    PRESETS.forEach(function (p, i) {
      presetRow.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'preset-' + i, onclick: function () { st.f = [p[0].slice(), p[1].slice()]; move(null); } }, fmt(p[0]) + ' ; ' + fmt(p[1])));
    });
    wrap.appendChild(presetRow);

    /* ---------- the prediction box: the buttons stay the same elements, so the keyboard focus is kept ---------- */
    var WORDS = {
      A: two('A dài hơn', 'A is longer'), B: two('B dài hơn', 'B is longer'), eq: two('dài bằng nhau', 'the same length'),
      same: two('như cũ', 'stays the same'), short: two('ngắn lại', 'gets shorter'), long: two('dài ra', 'gets longer'),
      left: two('đổi sang bên trái 0', 'moves to the left of 0'), right: two('đổi sang bên phải 0', 'moves to the right of 0')
    };
    function word(slot, g) { return WORDS[slot === 'pair' && g === 'same' ? 'eq' : g]; }
    function askSeg(slot, role) {
      var title = h('div.wk-label'), box = h('div.wk-seg', { role: 'group', 'data-role': role }), node = h('div.wk-group', null, [title, box]);
      var list = [0, 1, 2].map(function () {
        var b = h('button', { type: 'button', onclick: function () {
          if (b.getAttribute('aria-disabled') === 'true') return;
          st.pick[slot] = b.getAttribute('data-guess'); note = null; update();
        } });
        box.appendChild(b);
        return b;
      });
      return { node: node, draw: function (label, guesses, chosen, open) {
        node.hidden = !guesses;
        if (!guesses) return;
        KL.ui.clear(title).appendChild(bi(label));
        box.setAttribute('aria-label', KL.i18n.plain(label));
        list.forEach(function (b, i) {
          KL.ui.clear(b).appendChild(bi(word(slot, guesses[i])));
          b.setAttribute('data-guess', guesses[i]);
          b.setAttribute('aria-pressed', chosen === guesses[i] ? 'true' : 'false');
          b.setAttribute('aria-disabled', open ? 'false' : 'true');
        });
      } };
    }
    var segPair = askSeg('pair', 'guess'), segTop = askSeg('top', 'guess-top'), segBoth = askSeg('both', 'guess-both');
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: check }, bi({ vi: 'Kiểm tra dự đoán', en: 'Check prediction' }));
    var backBtn = h('button.wk-btn', { type: 'button', 'data-role': 'two-bars', onclick: function () { move(null); } }, bi({ vi: 'Về hai thanh A và B', en: 'Back to bars A and B' }));
    wrap.appendChild(h('div.fb6-ask', { 'data-role': 'ask' }, [segPair.node, segTop.node, segBoth.node, h('div.fb6-row', null, [checkBtn, backBtn])]));

    var cmpBox = h('div.fb6-cmp', { 'data-role': 'cmp', 'aria-live': 'polite' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(msg); wrap.appendChild(cmpBox); wrap.appendChild(readout);

    /** A new picture: whatever was chosen but not checked is dropped; the books keep every first prediction. */
    function move(line) { st.act = null; st.pick = {}; note = line; update(); }

    function press(r, k) {
      var f = st.f[r], nf = model.act[k](f[0], f[1]);
      if (!nf) return;
      if (k !== 'reduce' && k !== 'negate') {
        st.f[r] = nf;
        move(k === 'times2' ? two('Đã nhân cả tử và mẫu với 2: ' + fmt(f) + ' thành ' + fmt(nf) + '. Phần tô có thay đổi không?', 'Top and bottom times 2: ' + fmt(f) + ' becomes ' + fmt(nf) + '. Does the shaded part change?') : null);
        return;
      }
      if (f[0] === 0) { st.f[r] = nf; move(two('Tử bằng 0 nên thanh không có phần tô nào để đoán.', 'The top is 0, so there is no shaded part to predict.')); return; }
      st.act = { r: r, k: k, was: f.slice(), c: model.actCase(k, f[0], f[1]), key: model.actKey(f[0], f[1]), shown: false };
      st.pick = {}; note = null;
      if (!model.bookOpen(books[k], st.act.key)) showAct();   // this case was predicted before: only show it again
      update();
    }
    /** Puts the new fraction on its bar. The equality is on screen now, so that pair of bars can no longer be a first prediction. */
    function showAct() {
      var a = st.act;
      a.shown = true; st.f[a.r] = a.c.both.slice();
      model.bookPut(books.pair, model.pairKey(a.was[0], a.was[1], a.c.both[0], a.c.both[1]), null, false);
    }

    function check() {
      if (checkBtn.getAttribute('aria-disabled') === 'true') return;
      var a = st.act, p = pairNow(), ok;
      if (a) {
        if (!st.pick.top || !st.pick.both) { note = two('Con chọn một dự đoán ở mỗi dòng rồi hãy kiểm tra.', 'Choose one prediction in each row first, then check.'); update(); return; }
        ok = st.pick.top === a.c.effects.top && st.pick.both === a.c.effects.both;
        model.bookPut(books[a.k], a.key, { top: st.pick.top, both: st.pick.both }, ok);
        showAct();
        if (ok) done(a.k === 'reduce' ? 'reduce' : 'sign');
      } else {
        if (!st.pick.pair) { note = two('Con chọn một dự đoán rồi hãy kiểm tra.', 'Choose a prediction first, then check.'); update(); return; }
        ok = st.pick.pair === model.longer(p.A[0], p.A[1], p.B[0], p.B[1]);
        /* the pair in the other order is the same case, so the guess is kept as the fraction it names */
        model.bookPut(books.pair, p.key, st.pick.pair === 'same' ? 'same' : fmt(st.pick.pair === 'A' ? p.A : p.B), ok);
        if (ok && model.equal(p.A[0], p.A[1], p.B[0], p.B[1])) done('equal');
        if (ok && p.A[0] === p.B[0] && p.A[0] > 0 && p.A[1] > 0 && p.B[1] > 0) done('same-num');
      }
      st.pick = {}; note = null; update();
    }

    /* ---------- words ---------- */
    var RIGHT = two('Dự đoán của con đúng.', 'Your prediction is right.');
    var AGAIN = two('Con được thử lại trường hợp này.', 'You can try this case again.');
    var OTHER = two('Con thử một trường hợp khác rồi hãy quay lại.', 'Try another case, then come back.');
    var SEEN = two('Con đã xem kết quả của trường hợp này trước khi đoán nên nó không tính.', 'You saw the result of this case before predicting, so it does not count.');
    function verdict(book, key, said, is) {
      if (book.state[key] === 'right') return RIGHT;
      if (book.guess[key] === null) return join(SEEN, OTHER);
      return join(two('Con đoán ' + said.vi + ', kết quả là ' + is.vi + '.', 'You predicted ' + said.en + '; the result is ' + is.en + '.'), OTHER);
    }
    function quote(m) { return two('“' + m.vi + '”', '“' + m.en + '”'); }
    function and(m, n) { return two(m.vi + ' và ' + n.vi, m.en + ' and ' + n.en); }

    function pairWords(p) {
      var A = p.A, B = p.B, long = model.longer(A[0], A[1], B[0], B[1]), c = model.compare(A[0], A[1], B[0], B[1]), sA = sgn(A[0]) * sgn(A[1]), sB = sgn(B[0]) * sgn(B[1]);
      var big = c > 0 ? 'A' : 'B';
      if (c === 0) return two('Hai phần tô dừng ở cùng một chỗ: hai phân số bằng nhau.', 'Both shaded parts stop at the same place: the fractions are equal.');
      if (!sA || !sB) return two('Thanh ' + (sA ? 'B' : 'A') + ' bằng 0 nên không có phần tô. ' + big + ' lớn hơn.', 'Bar ' + (sA ? 'B' : 'A') + ' is 0, so nothing is shaded. ' + big + ' is greater.');
      if (sA !== sB) return two('Hai phần tô nằm ở hai bên số 0. ' + big + ' ở bên phải nên ' + big + ' lớn hơn.', 'The shaded parts lie on the two sides of 0. ' + big + ' is on the right, so ' + big + ' is greater.');
      if (sA < 0) return two('Cả hai ở bên trái 0. Phần tô của ' + long + ' dài hơn, dừng xa hơn về bên trái, nên ' + long + ' bé hơn.', 'Both lie left of 0. The shaded part of ' + long + ' is longer and stops further left, so ' + long + ' is smaller.');
      if (A[0] === B[0] && A[1] > 0 && B[1] > 0) return two('Cùng tử ' + A[0] + '. Mẫu lớn hơn thì mỗi ô nhỏ hơn, nên ' + big + ' lớn hơn.', 'Same top ' + A[0] + '. A bigger bottom means smaller cells, so ' + big + ' is greater.');
      return two('Phần tô của ' + big + ' dừng xa hơn về bên phải, nên ' + big + ' lớn hơn.', 'The shaded part of ' + big + ' stops further right, so ' + big + ' is greater.');
    }
    function actWords(a) {
      var t = fmt(a.c.top), b = fmt(a.c.both), w = fmt(a.was), e = WORDS[a.c.effects.top];
      if (a.k === 'reduce') return join(two('Chỉ chia tử: ' + t + ', phần tô ' + e.vi + '. Chia cả tử và mẫu cho ƯCLN là ' + a.c.by + ': ' + w + ' = ' + b + ', phần tô như cũ.', 'Top only: ' + t + ', the shaded part ' + e.en + '. Top and bottom divided by the GCD ' + a.c.by + ': ' + w + ' = ' + b + ', the shaded part stays the same.'),
        two('Đây là phân số tối giản.', 'It is in lowest terms.'));
      return two('Chỉ nhân tử với −1: ' + t + ', phần tô ' + e.vi + '. Nhân cả tử và mẫu với −1: ' + w + ' = ' + b + ', phần tô như cũ.', 'Only the top times −1: ' + t + ', the shaded part ' + e.en + '. Top and bottom times −1: ' + w + ' = ' + b + ', the shaded part stays the same.');
    }

    function update() {
      var a = st.act, p = pairNow(), key = a ? a.key : p.key, book = books[a ? a.k : 'pair'];
      var open = a ? !a.shown : model.bookOpen(book, key) && !p.twins, g = book.guess[key], c = a && a.c, line;
      ROWS.forEach(function (R, r) {
        var f = st.f[r];
        KL.ui.clear(valueBox[r]).appendChild(document.createTextNode(R.tag + ' = ' + fmt(f)));
        btns[r].forEach(function (b) { b.node.disabled = !model.act[b.key](f[0], f[1]); });
      });
      draw(!open && !p.twins);

      var lab = null;
      if (!a) lab = g === undefined || g === null ? null : g === 'same' ? 'same' : g === fmt(p.A) ? 'A' : 'B';
      segPair.draw(two('Phần tô nào dài hơn?', 'Which shaded part is longer?'), a ? null : model.pairGuesses(p.A[0], p.A[1], p.B[0], p.B[1]), open ? st.pick.pair : lab, open);
      var R = a && ROWS[a.r].tag, by = a && num(a.c.by);
      segTop.draw(a && (a.k === 'reduce' ? two('Thanh ' + R + ': chỉ chia tử cho ' + by + ', ' + fmt(a.was) + ' thành ' + fmt(c.top) + '. Phần tô sẽ thế nào?', 'Bar ' + R + ': only the top divided by ' + by + ', ' + fmt(a.was) + ' becomes ' + fmt(c.top) + '. What will the shaded part do?')
        : two('Thanh ' + R + ': chỉ nhân tử với −1, ' + fmt(a.was) + ' thành ' + fmt(c.top) + '. Phần tô sẽ thế nào?', 'Bar ' + R + ': only the top times −1, ' + fmt(a.was) + ' becomes ' + fmt(c.top) + '. What will the shaded part do?')), a && c.guesses, open ? st.pick.top : g && g.top, open);
      segBoth.draw(a && (a.k === 'reduce' ? two('Chia cả tử và mẫu cho ' + by + ', ' + fmt(a.was) + ' thành ' + fmt(c.both) + '. Phần tô sẽ thế nào?', 'Top and bottom divided by ' + by + ', ' + fmt(a.was) + ' becomes ' + fmt(c.both) + '. What will the shaded part do?')
        : two('Nhân cả tử và mẫu với −1, ' + fmt(a.was) + ' thành ' + fmt(c.both) + '. Phần tô sẽ thế nào?', 'Top and bottom times −1, ' + fmt(a.was) + ' becomes ' + fmt(c.both) + '. What will the shaded part do?')), a && c.guesses, open ? st.pick.both : g && g.both, open);
      checkBtn.setAttribute('aria-disabled', open ? 'false' : 'true');
      backBtn.hidden = !a;

      KL.ui.clear(cmpBox); KL.ui.clear(readout);
      if (!a && !open && !p.twins) showNumbers(p);
      if (open) line = join(note, book.again[key] && AGAIN, !note && !book.again[key] && (a ? two('Con đoán ở cả hai dòng rồi bấm “Kiểm tra dự đoán”.', 'Predict in both rows, then press “Check prediction”.') : two('Con đoán trước. Phần tô chỉ hiện sau khi kiểm tra.', 'Predict first. The shading appears only after the check.')));
      else if (a) line = join(verdict(book, key, g && and(quote(WORDS[g.top]), quote(WORDS[g.both])), and(quote(WORDS[c.effects.top]), quote(WORDS.same))), actWords(a));
      else if (p.twins) line = join(note, two('Hai phân số viết giống hệt nhau nên không có gì để đoán. Con đổi một thanh nhé.', 'The two fractions are written exactly alike, so there is nothing to predict. Change one bar.'));
      else line = join(verdict(book, key, lab && quote(word('pair', lab)), quote(word('pair', model.longer(p.A[0], p.A[1], p.B[0], p.B[1])))), pairWords(p));
      KL.ui.clear(msg).appendChild(bi(line));
    }

    function showNumbers(p) {
      var A = p.A, B = p.B, c = model.compare(A[0], A[1], B[0], B[1]), x = model.cross(A[0], A[1], B[0], B[1]), q = model.toCommon([A, B]);
      cmpBox.appendChild(document.createTextNode(fmt(A) + '  ' + model.sign(c) + '  ' + fmt(B)));
      readout.appendChild(bi({ vi: 'Nhân chéo: ' + x.adText + ' và ' + x.bcText + (x.equal ? ' (bằng nhau)' : ' (khác nhau)'),
        en: 'Cross products: ' + x.adText + ' and ' + x.bcText + (x.equal ? ' (equal)' : ' (different)') }, 'span', 'wk-value'));
      readout.appendChild(bi({ vi: 'Quy đồng mẫu dương, mẫu chung ' + q.den + ': ' + model.fmt(q.fracs[0][0], q.den) + ' và ' + model.fmt(q.fracs[1][0], q.den) + ', so hai tử ' + num(q.fracs[0][0]) + ' và ' + num(q.fracs[1][0]),
        en: 'Common positive denominator ' + q.den + ': ' + model.fmt(q.fracs[0][0], q.den) + ' and ' + model.fmt(q.fracs[1][0], q.den) + ', compare the tops ' + num(q.fracs[0][0]) + ' and ' + num(q.fracs[1][0]) }, 'span', 'wk-value'));
      [A, B].forEach(function (f, r) {
        var m = model.toMixed(f[0], f[1]);
        if (m && m.whole >= 1 && m.num > 0) readout.appendChild(bi({ vi: ROWS[r].tag + ' = ' + fmt(f) + ' = ' + model.mixedText(m) + ' (hỗn số: ' + m.whole + ' và ' + m.num + '/' + m.den + ')',
          en: ROWS[r].tag + ' = ' + fmt(f) + ' = ' + model.mixedText(m) + ' (mixed number: ' + m.whole + ' and ' + m.num + '/' + m.den + ')' }, 'span', 'wk-value'));
      });
    }

    update();
    return { destroy: function () {} };
  }
  fractionBars.model = model;

  KL.registerWidget('m6-fractions/fraction-bars', fractionBars);
})(typeof window !== 'undefined' ? window : globalThis);
