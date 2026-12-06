/* [Opus] m6-fractions widgets: "fraction-bars" = two fraction bars on one number line (same unit length),
 * the child sets numerator and denominator of each bar with buttons; the lab compares the two bar lengths,
 * shows the cross products a·d and b·c, the common positive denominator, the mixed number, and can
 * multiply both terms by 2 or by −1 and simplify by the GCD (tính chất cơ bản của phân số).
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
    var W = 640, H = 300, U = 140, ZERO = 320;     // 1 unit = 140 viewBox units; 0 at x = 320, −2 at 40, 2 at 600
    var ROWS = [{ y: 44, fill: '#93c5fd', ink: '#1d4ed8', tag: 'A' }, { y: 144, fill: '#fdba74', ink: '#c2410c', tag: 'B' }];
    var BH = 52, LY = 236;
    var st = { f: [[2, 3], [1, 6]] };
    KL.ui.addStyle('m6-fractions', '.fb6 .wk-btn{min-height:44px;min-width:46px}.fb6 .wk-btn:disabled{opacity:.3;cursor:not-allowed}' +
      '.fb6-row{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center;margin-top:.5rem}.fb6-tag{font-weight:800;font-size:1.05rem;min-width:5.2rem}' +
      '.fb6-cmp{font-weight:800;font-size:1.4rem;margin-top:.6rem}.fb6 .wk-value{display:block}');
    var wrap = h('div.fb6');
    host.appendChild(wrap);

    var svg = S.create(W, H, { alt: { vi: 'Hai thanh phân số A và B đặt trên cùng một trục số từ −2 đến 2, mỗi đơn vị dài như nhau', en: 'Two fraction bars A and B on the same number line from −2 to 2, every unit the same length' } });
    wrap.appendChild(svg);

    function X(v) { return +(ZERO + v * U).toFixed(2); }
    function draw() {
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
      st.f.forEach(function (f, r) {
        var R = ROWS[r];
        svg.appendChild(el('text', { x: 18, y: R.y + BH / 2 + 11, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: R.ink, text: R.tag }));
        model.cells(f[0], f[1]).forEach(function (c) {
          svg.appendChild(el('rect', { x: X(c.from), y: R.y, width: +(U * (c.to - c.from)).toFixed(2), height: BH, fill: c.on ? R.fill : '#ffffff',
            stroke: C.ink, 'stroke-width': 2, 'data-role': c.on ? 'cell-on' : 'cell', 'data-row': R.tag }));
        });
        /* unit edges drawn thick so the child sees where one whole ends */
        model.cells(f[0], f[1]).forEach(function (c) {
          [c.from, c.to].forEach(function (v) {
            if (Math.abs(v - Math.round(v)) < 1e-9) svg.appendChild(el('line', { x1: X(v), y1: R.y - 4, x2: X(v), y2: R.y + BH + 4, stroke: C.ink, 'stroke-width': 4 }));
          });
        });
      });
      /* end markers: where each shaded part stops; equal fractions stop at the same place */
      st.f.forEach(function (f, r) {
        var R = ROWS[r], v = f[0] / f[1];
        svg.appendChild(el('line', { x1: X(v), y1: 30, x2: X(v), y2: LY, stroke: R.ink, 'stroke-width': 3, 'stroke-dasharray': r ? '3 6' : '9 5', 'data-role': 'end-' + R.tag }));
      });
      /* the number line under both bars */
      svg.appendChild(el('line', { x1: 30, y1: LY, x2: 612, y2: LY, stroke: C.ink, 'stroke-width': 3 }));
      svg.appendChild(el('path', { d: 'M624,' + LY + ' l-13,-7 l0,14 z', fill: C.ink }));
      for (var v = -2; v <= 2; v++) {
        svg.appendChild(el('line', { x1: X(v), y1: LY - 10, x2: X(v), y2: LY + 10, stroke: C.ink, 'stroke-width': 3 }));
        svg.appendChild(el('text', { x: X(v), y: LY + 44, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: C.ink, text: num(v) }));
      }
    }

    /* ---------- controls ---------- */
    var NAMES = {
      numDown: { vi: 'Tử −', en: 'Top −' }, numUp: { vi: 'Tử +', en: 'Top +' },
      denDown: { vi: 'Mẫu −', en: 'Bottom −' }, denUp: { vi: 'Mẫu +', en: 'Bottom +' },
      times2: { vi: '× 2 cả hai', en: '× 2 both' }, negate: { vi: '× (−1) cả hai', en: '× (−1) both' },
      reduce: { vi: 'Rút gọn', en: 'Simplify' }
    };
    var btns = [[], []], valueBox = [];
    var last = null;   // last action, for the message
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
    var PRESETS = [[[2, 3], [4, 6]], [[2, 3], [2, 5]], [[2, 3], [3, 4]], [[-2, 5], [2, -5]], [[5, 3], [7, 4]]];
    var presetRow = h('div.wk-controls', null, [bi({ vi: 'Thử nhanh:', en: 'Quick try:' }, 'span', 'wk-label')]);
    PRESETS.forEach(function (p, i) {
      presetRow.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'preset-' + i, onclick: function () { st.f = [p[0].slice(), p[1].slice()]; last = null; update(); } },
        model.fmt(p[0][0], p[0][1]) + ' ; ' + model.fmt(p[1][0], p[1][1])));
    });
    wrap.appendChild(presetRow);
    var cmpBox = h('div.fb6-cmp', { 'data-role': 'cmp', 'aria-live': 'polite' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(cmpBox); wrap.appendChild(readout); wrap.appendChild(msg);

    function press(r, k) {
      var f = st.f[r], nf = model.act[k](f[0], f[1]);
      if (!nf) return;
      var before = f.slice();
      st.f[r] = nf; last = { r: r, k: k, before: before };
      if (k === 'reduce') ctx.done('reduce');
      if (k === 'negate') ctx.done('sign');
      update();
    }

    function update() {
      draw();
      var A = st.f[0], B = st.f[1];
      ROWS.forEach(function (R, r) {
        var f = st.f[r];
        KL.ui.clear(valueBox[r]).appendChild(document.createTextNode(R.tag + ' = ' + model.fmt(f[0], f[1])));
        btns[r].forEach(function (b) { b.node.disabled = !model.act[b.key](f[0], f[1]); });
      });
      var c = model.compare(A[0], A[1], B[0], B[1]), x = model.cross(A[0], A[1], B[0], B[1]);
      KL.ui.clear(cmpBox).appendChild(document.createTextNode(model.fmt(A[0], A[1]) + '  ' + model.sign(c) + '  ' + model.fmt(B[0], B[1])));
      KL.ui.clear(readout);
      readout.appendChild(bi({ vi: 'Nhân chéo: ' + x.adText + ' và ' + x.bcText + (x.equal ? ' (bằng nhau)' : ' (khác nhau)'),
        en: 'Cross products: ' + x.adText + ' and ' + x.bcText + (x.equal ? ' (equal)' : ' (different)') }, 'span', 'wk-value'));
      var q = model.toCommon([A, B]);
      readout.appendChild(bi({ vi: 'Quy đồng mẫu dương, mẫu chung ' + q.den + ': ' + model.fmt(q.fracs[0][0], q.den) + ' và ' + model.fmt(q.fracs[1][0], q.den) + ', so hai tử ' + num(q.fracs[0][0]) + ' và ' + num(q.fracs[1][0]),
        en: 'Common positive denominator ' + q.den + ': ' + model.fmt(q.fracs[0][0], q.den) + ' and ' + model.fmt(q.fracs[1][0], q.den) + ', compare the tops ' + num(q.fracs[0][0]) + ' and ' + num(q.fracs[1][0]) }, 'span', 'wk-value'));
      [A, B].forEach(function (f, r) {
        var m = model.toMixed(f[0], f[1]);
        if (m && m.whole >= 1 && m.num > 0) readout.appendChild(bi({ vi: ROWS[r].tag + ' = ' + model.fmt(f[0], f[1]) + ' = ' + model.mixedText(m) + ' (hỗn số: ' + m.whole + ' và ' + m.num + '/' + m.den + ')',
          en: ROWS[r].tag + ' = ' + model.fmt(f[0], f[1]) + ' = ' + model.mixedText(m) + ' (mixed number: ' + m.whole + ' and ' + m.num + '/' + m.den + ')' }, 'span', 'wk-value'));
      });
      /* tasks */
      if (x.equal && (A[0] !== B[0] || A[1] !== B[1])) ctx.done('equal');
      if (A[0] === B[0] && A[0] > 0 && A[1] > 0 && B[1] > 0 && A[1] !== B[1]) ctx.done('same-num');
      KL.ui.clear(msg).appendChild(bi(message(A, B, c, x)));
    }

    function message(A, B, c, x) {
      if (last && last.k === 'reduce') {
        var g = model.gcd(last.before[0], last.before[1]), f = st.f[last.r];
        return { vi: 'Đã chia cả tử và mẫu cho ƯCLN = ' + g + ': ' + model.fmt(last.before[0], last.before[1]) + ' = ' + model.fmt(f[0], f[1]) + '. Thanh tô vẫn dài như cũ. ' + (model.isLowest(f[0], f[1]) ? 'Đây là phân số tối giản.' : ''),
          en: 'Top and bottom divided by their GCD ' + g + ': ' + model.fmt(last.before[0], last.before[1]) + ' = ' + model.fmt(f[0], f[1]) + '. The shaded part is just as long. ' + (model.isLowest(f[0], f[1]) ? 'It is now in lowest terms.' : '') };
      }
      if (last && last.k === 'times2') return { vi: 'Mỗi ô bị cắt đôi: số ô gấp đôi, số ô tô cũng gấp đôi. Phân số mới bằng phân số cũ.', en: 'Each cell is cut in two: twice as many cells, twice as many shaded. The new fraction equals the old one.' };
      if (last && last.k === 'negate') return { vi: 'Nhân cả tử và mẫu với −1: ' + model.fmt(last.before[0], last.before[1]) + ' = ' + model.fmt(st.f[last.r][0], st.f[last.r][1]) + '. Thanh không đổi, vì hai phân số bằng nhau.', en: 'Top and bottom times −1: ' + model.fmt(last.before[0], last.before[1]) + ' = ' + model.fmt(st.f[last.r][0], st.f[last.r][1]) + '. The bar does not move: the fractions are equal.' };
      if (c === 0) return { vi: 'Hai phần tô dừng ở cùng một chỗ, và hai tích chéo bằng nhau. Hai phân số bằng nhau.', en: 'Both shaded parts stop at the same place and the cross products are equal: the fractions are equal.' };
      var big = c > 0 ? 'A' : 'B';
      if (A[0] === B[0] && A[0] > 0 && A[1] > 0 && B[1] > 0) return { vi: 'Cùng tử ' + A[0] + '. Mẫu lớn hơn thì mỗi ô nhỏ hơn, nên ' + big + ' lớn hơn.', en: 'Same top ' + A[0] + '. A bigger bottom means smaller cells, so ' + big + ' is greater.' };
      return { vi: 'Phần tô của ' + big + ' dừng xa hơn về bên phải, nên ' + big + ' lớn hơn. Quy đồng mẫu rồi so hai tử cũng ra như vậy.', en: 'The shaded part of ' + big + ' ends further right, so ' + big + ' is greater. A common denominator and comparing the tops gives the same answer.' };
    }

    update();
    return { destroy: function () {} };
  }
  fractionBars.model = model;

  KL.registerWidget('m6-fractions/fraction-bars', fractionBars);
})(typeof window !== 'undefined' ? window : globalThis);
