/* [Opus] m9-square-roots widgets: "square-stretch" (hình vuông co giãn).
 *   area    : press +/− to set the area S (0..50). A square of area S stands on a number line, drawn to scale on a unit grid:
 *             its side ends exactly at √S on the line. Perfect squares give a whole side; otherwise the two neighbouring
 *             perfect squares k² < S < (k + 1)² are drawn as dashed outlines, so k < √S < k + 1.
 *   abs     : choose A (−8..8): A² and √(A²) = |A|, shown as the distance from A to 0 on a number line.
 *   formula : choose a, b among 0, 1, 4, 9, 16, 25, 36 and compare √(a + b) with √a + √b, as lengths at the same scale.
 * Pure model: KL.widgets['m9-square-roots/square-stretch'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  /** k = floor(√n) for a whole number n ≥ 0, exact (no floating-point drift); null for negative or non-integer input. */
  function isqrt(n) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0 || Math.floor(n) !== n) return null;
    var r = Math.floor(Math.sqrt(n));
    while (r * r > n) r--;
    while ((r + 1) * (r + 1) <= n) r++;
    return r;
  }
  function isPerfectSquare(n) { var r = isqrt(n); return r !== null && r * r === n; }

  /** √n rounded to `places` decimals (default 2); exact whole number for a perfect square; null for n < 0. */
  function sqrtApprox(n, places) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0) return null;
    if (isPerfectSquare(n)) return isqrt(n);
    var p = places == null ? 2 : places, f = Math.pow(10, p);
    return Math.round(Math.sqrt(n) * f) / f;
  }

  /** [k, k + 1] with k² ≤ n < (k + 1)², i.e. k ≤ √n < k + 1 (n ≥ 0). For a perfect square k = √n exactly. */
  function bounds(n) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0) return null;
    var k = Math.floor(n) === n ? isqrt(n) : Math.floor(Math.sqrt(n));
    while (k * k > n) k--;
    while ((k + 1) * (k + 1) <= n) k++;
    return [k, k + 1];
  }

  /** The square roots of a: [] for a < 0, [0] for a = 0, [r, −r] for a > 0 (r = √a, a whole number when a is a perfect square). */
  function roots(a) {
    if (typeof a !== 'number' || !isFinite(a) || a < 0) return [];
    if (a === 0) return [0];
    var r = isPerfectSquare(a) ? isqrt(a) : Math.sqrt(a);
    return [r, -r];
  }

  /** √(a²) = |a|. For whole numbers it is computed from the square itself (exactly), not just by dropping the sign. */
  function absSqrtSq(a) {
    var sq = a * a, r = isqrt(sq);
    return r !== null && r * r === sq ? r : Math.sqrt(sq);
  }

  /** Number text: Vietnamese decimal comma, English decimal point, true minus sign. places = null keeps the number as is. */
  function fmt(x, places, sep) {
    var neg = x < 0, v = Math.abs(x);
    var s = places == null ? String(v) : v.toFixed(places);
    if (s.indexOf('.') >= 0 && places == null) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return (neg && Number(s) !== 0 ? MINUS : '') + s.replace('.', sep);
  }
  function formatVi(x, places) { return fmt(x, places, ','); }
  function formatEn(x, places) { return fmt(x, places, '.'); }

  /** Compare √(a + b) with √a + √b (a, b ≥ 0). They are equal only when a = 0 or b = 0. */
  function sumCheck(a, b) {
    var left = Math.sqrt(a + b), right = Math.sqrt(a) + Math.sqrt(b);
    return { a: a, b: b, left: left, right: right, equal: Math.abs(left - right) < 1e-9 };
  }

  /** Everything the area mode shows for S (0..50). */
  function areaInfo(S) {
    var exact = isPerfectSquare(S), b = bounds(S);
    return { S: S, side: Math.sqrt(S), exact: exact, approx: sqrtApprox(S, 2), bounds: b, low: b[0] * b[0], high: b[1] * b[1], roots: roots(S) };
  }

  var model = {
    MIN: 0, MAX: 50, A_MIN: -8, A_MAX: 8,
    SQUARES: [0, 1, 4, 9, 16, 25, 36],
    isqrt: isqrt, isPerfectSquare: isPerfectSquare, sqrtApprox: sqrtApprox, bounds: bounds, roots: roots, absSqrtSq: absSqrtSq,
    formatVi: formatVi, formatEn: formatEn, sumCheck: sumCheck, areaInfo: areaInfo,
    clamp: function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  };

  function squareStretch(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', PURPLE = '#6d28d9', RED = '#dc2626';
    var st = { mode: 'area', S: 7, A: -5, a: 9, b: 16 };
    var seen = { perfect: false, other: false, two: false, neg: false, unequal: false };

    KL.ui.addStyle('m9-square-roots', '.m9r-lab .wk-seg button{min-height:46px;min-width:46px}.m9r-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.m9r-lab [hidden]{display:none}.m9r-big{font-size:1.1rem}.m9r-lab .wk-readout{flex-direction:column;align-items:flex-start}');
    var wrap = h('div.m9r-lab');
    host.appendChild(wrap);
    function same(s) { return { vi: s, en: s }; }
    function both(x, places) { return { vi: formatVi(x, places), en: formatEn(x, places) }; }

    /* a row of toggle buttons */
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); redraw(); } }, bi(o.label)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }
    /* a row of step buttons (−5, −1, +1, +5) */
    function steps(label, list, apply, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      list.forEach(function (d) {
        box.appendChild(h('button', { type: 'button', 'data-step': String(d), 'aria-label': (d > 0 ? '+' : MINUS) + Math.abs(d),
          onclick: function () { apply(d); redraw(); } }, bi(same((d > 0 ? '+' : MINUS) + Math.abs(d)))));
      });
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }

    var modeSeg = seg({ vi: 'Chế độ', en: 'Mode' }, [
      { value: 'area', label: { vi: 'Hình vuông', en: 'Square' } },
      { value: 'abs', label: same('√(A²)') },
      { value: 'formula', label: { vi: 'Thử công thức', en: 'Test a formula' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; }, 'mode');
    wrap.appendChild(h('div.wk-controls', null, [modeSeg]));

    var svg = S.create(340, 340, { alt: { vi: 'Hình vẽ đúng tỉ lệ trên lưới ô vuông đơn vị và trục số', en: 'A picture drawn to scale on a grid of unit squares and a number line' }, maxWidth: 460 });
    wrap.appendChild(svg);

    var rowArea = h('div.m9r-row', null, [steps({ vi: 'Diện tích S (từ 0 đến 50)', en: 'Area S (0 to 50)' }, [-5, -1, 1, 5],
      function (d) { st.S = model.clamp(st.S + d, model.MIN, model.MAX); }, 'area-steps')]);
    var rowAbs = h('div.m9r-row', null, [steps({ vi: 'Số A (từ −8 đến 8)', en: 'Number A (−8 to 8)' }, [-1, 1],
      function (d) { st.A = model.clamp(st.A + d, model.A_MIN, model.A_MAX); }, 'a-steps')]);
    var segA = seg(same('a ='), model.SQUARES.map(function (n) { return { value: n, label: same(String(n)) }; }), function () { return st.a; }, function (v) { st.a = v; }, 'a');
    var segB = seg(same('b ='), model.SQUARES.map(function (n) { return { value: n, label: same(String(n)) }; }), function () { return st.b; }, function (v) { st.b = v; }, 'b');
    var rowFormula = h('div.m9r-row', null, [segA, segB]);
    wrap.appendChild(rowArea); wrap.appendChild(rowAbs); wrap.appendChild(rowFormula);

    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function values(list) { KL.ui.clear(out); list.forEach(function (v) { out.appendChild(bi(v, 'span', 'wk-value m9r-big')); }); }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }
    function text(x, y, s, fill, size, anchor, role) {
      svg.appendChild(el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 18, 'font-weight': 800, fill: fill || INK,
        stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null }));
    }
    function line(x1, y1, x2, y2, stroke, w, dash) {
      svg.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke, 'stroke-width': w || 2, 'stroke-dasharray': dash || null, 'stroke-linecap': 'round' }));
    }
    function r2(v) { return Math.round(v * 100) / 100; }
    function sq(n) { return n + '²'; }

    /* ---------- area mode: square of area S on a number line, u px per unit in both directions ---------- */
    function drawArea() {
      var U = 34, X0 = 34, BASE = 286, N = 8, info = model.areaInfo(st.S), s = info.side, k = info.bounds[0];
      svg.setAttribute('viewBox', '0 0 340 340');
      /* unit grid 8 × 8 */
      for (var i = 0; i <= N; i++) {
        line(X0 + i * U, BASE - N * U, X0 + i * U, BASE, '#e2e8f0', 1);
        line(X0, BASE - i * U, X0 + N * U, BASE - i * U, '#e2e8f0', 1);
      }
      /* the square of area S */
      if (s > 0) {
        svg.appendChild(el('rect', { x: X0, y: r2(BASE - s * U), width: r2(s * U), height: r2(s * U), fill: '#ddd6fe', 'fill-opacity': 0.85,
          stroke: PURPLE, 'stroke-width': 3, 'data-role': 'square', 'data-side': r2(s) }));
        if (info.exact) {
          for (var c = 1; c < s; c++) {
            line(X0 + c * U, BASE - s * U, X0 + c * U, BASE, PURPLE, 1, null);
            line(X0, BASE - c * U, X0 + s * U, BASE - c * U, PURPLE, 1, null);
          }
        }
        if (s * U >= 40) {
          /* not a perfect square: keep the label inside the dashed square k² (or above the square when k² is too small), never across its edge */
          var lw = info.exact ? s * U : k * U;
          if (info.exact || lw >= 56) text(X0 + lw / 2, BASE - lw / 2 + 7, 'S = ' + st.S, PURPLE, 20, 'middle', 'area-label');
          else text(X0 + s * U / 2, BASE - s * U - 10, 'S = ' + st.S, PURPLE, 20, 'middle', 'area-label');
        }
      }
      /* the neighbouring perfect squares (dashed) when S is not a perfect square */
      if (!info.exact) {
        [k + 1, k].forEach(function (m, j) {
          if (m <= 0) return;
          svg.appendChild(el('rect', { x: X0, y: BASE - m * U, width: m * U, height: m * U, fill: 'none', stroke: j ? BLUE : ORANGE,
            'stroke-width': 2.5, 'stroke-dasharray': '7 5', 'data-role': j ? 'low-square' : 'high-square', 'data-side': m }));
        });
      }
      /* number line along the bottom side */
      line(X0 - 8, BASE, X0 + N * U + 14, BASE, INK, 3);
      svg.appendChild(el('path', { d: 'M' + (X0 + N * U + 18) + ',' + BASE + ' l-10,-6 l0,12 z', fill: INK }));
      for (var t = 0; t <= N; t++) {
        line(X0 + t * U, BASE - 7, X0 + t * U, BASE + 7, INK, 2.5);
        text(X0 + t * U, BASE + 26, String(t), (!info.exact && (t === k || t === k + 1)) ? (t === k ? BLUE : ORANGE) : MUTED, 17, 'middle');
      }
      /* the point √S on the line */
      svg.appendChild(el('circle', { cx: r2(X0 + s * U), cy: BASE, r: 7, fill: GREEN, stroke: '#fff', 'stroke-width': 2, 'data-role': 'root-point', 'data-x': r2(s) }));
      text(r2(X0 + s * U), BASE + 48, '√' + st.S, GREEN, 18, 'middle', 'root-label');

      var A = both(info.approx, 2);
      var sideLine = info.exact ? same('√' + st.S + ' = ' + info.approx) : { vi: '√' + st.S + ' ≈ ' + A.vi, en: '√' + st.S + ' ≈ ' + A.en };
      var lines = [{ vi: 'Diện tích S = ' + st.S + ', cạnh = ' + sideLine.vi, en: 'Area S = ' + st.S + ', side = ' + sideLine.en }];
      if (!info.exact) lines.push(same(info.low + ' < ' + st.S + ' < ' + info.high + '  ⇒  ' + k + ' < √' + st.S + ' < ' + (k + 1)));
      if (st.S === 0) lines.push({ vi: 'Số 0 chỉ có một căn bậc hai là 0.', en: '0 has only one square root: 0.' });
      else lines.push(info.exact
        ? { vi: 'Căn bậc hai của ' + st.S + ': ' + info.approx + ' và ' + MINUS + info.approx, en: 'Square roots of ' + st.S + ': ' + info.approx + ' and ' + MINUS + info.approx }
        : { vi: 'Căn bậc hai của ' + st.S + ': √' + st.S + ' và ' + MINUS + '√' + st.S, en: 'Square roots of ' + st.S + ': √' + st.S + ' and ' + MINUS + '√' + st.S });
      values(lines);
      if (info.exact && st.S > 0) say({ vi: st.S + ' là số chính phương (' + sq(info.approx) + ' = ' + st.S + '), nên cạnh là số nguyên ' + info.approx + '. Đếm thử số ô trong hình vuông tím nhé.',
        en: st.S + ' is a perfect square (' + sq(info.approx) + ' = ' + st.S + '), so the side is the whole number ' + info.approx + '. Count the cells in the purple square.' });
      else if (st.S === 0) say({ vi: 'Diện tích bằng 0 thì cạnh bằng 0, hình vuông co lại thành một điểm.', en: 'Area 0 means side 0: the square shrinks to a point.' });
      else {
        var sqA = both(info.approx * info.approx, 4);
        say({ vi: st.S + ' nằm giữa hai số chính phương ' + info.low + ' và ' + info.high + ', nên cạnh nằm giữa ' + k + ' và ' + (k + 1) + '. Số ' + A.vi + ' chỉ là gần đúng: ' + A.vi + '² = ' + sqA.vi + ', chưa đúng bằng ' + st.S + '.',
          en: st.S + ' lies between the perfect squares ' + info.low + ' and ' + info.high + ', so the side is between ' + k + ' and ' + (k + 1) + '. ' + A.en + ' is only approximate: ' + A.en + '² = ' + sqA.en + ', not exactly ' + st.S + '.' });
      }
      if (info.exact && st.S > 0) seen.perfect = true;
      if (!info.exact) seen.other = true;
      if (st.S === 2) seen.two = true;
      if (seen.perfect && seen.other) ctx.done('perfect');
      if (seen.two) ctx.done('two');
    }

    /* ---------- abs mode: A, A², √(A²) = |A| on a number line from −8 to 8 ---------- */
    function drawAbs() {
      var U = 19, X0 = 18, Y = 150, A = st.A, r = model.absSqrtSq(A);
      function px(v) { return X0 + (v + 8) * U; }
      svg.setAttribute('viewBox', '0 0 340 225');
      line(X0 - 8, Y, px(8) + 12, Y, INK, 3);
      svg.appendChild(el('path', { d: 'M' + (px(8) + 16) + ',' + Y + ' l-10,-6 l0,12 z', fill: INK }));
      for (var t = -8; t <= 8; t++) {
        line(px(t), Y - (t % 2 ? 4 : 7), px(t), Y + (t % 2 ? 4 : 7), INK, 2);
        if (t % 2 === 0) text(px(t), Y + 28, (t < 0 ? MINUS : '') + Math.abs(t), MUTED, 16);
      }
      /* distance from 0 to A, drawn above the line */
      if (A !== 0) {
        var yb = Y - 34;
        line(px(Math.min(0, A)), yb, px(Math.max(0, A)), yb, GREEN, 4);
        line(px(0), yb - 8, px(0), yb + 8, GREEN, 3); line(px(A), yb - 8, px(A), yb + 8, GREEN, 3);
        text((px(0) + px(A)) / 2, yb - 12, String(r), GREEN, 18, 'middle', 'distance');
      }
      svg.appendChild(el('circle', { cx: px(A), cy: Y, r: 8, fill: A < 0 ? ORANGE : BLUE, stroke: '#fff', 'stroke-width': 2, 'data-role': 'a-point', 'data-x': A }));
      if (A < 0) svg.appendChild(el('circle', { cx: px(r), cy: Y, r: 8, fill: GREEN, stroke: '#fff', 'stroke-width': 2, 'data-role': 'abs-point', 'data-x': r }));
      text(px(A), Y + 56, 'A', A < 0 ? ORANGE : BLUE, 18);
      if (A < 0) text(px(r), Y + 56, '|A|', GREEN, 18);
      text(170, 46, '√(A²) = |A|', PURPLE, 24, 'middle');

      var a = (A < 0 ? MINUS : '') + Math.abs(A), aPar = A < 0 ? '(' + a + ')' : a;
      values([
        same('A = ' + a + ',  A² = ' + aPar + '² = ' + A * A),
        same('√(A²) = √' + A * A + ' = ' + r + ' = |' + a + '|')
      ]);
      if (A < 0) say({ vi: 'A âm, nhưng A² = ' + A * A + ' vẫn dương, và √' + A * A + ' là số không âm. Vì thế √(A²) = ' + r + ', bằng −A, chứ không bằng A.',
        en: 'A is negative, but A² = ' + A * A + ' is positive, and √' + A * A + ' is never negative. So √(A²) = ' + r + ', which is −A, not A.' });
      else if (A === 0) say({ vi: 'A = 0 thì A² = 0 và √0 = 0.', en: 'A = 0 gives A² = 0 and √0 = 0.' });
      else say({ vi: 'A dương thì √(A²) = A. Bây giờ con bấm − để thử một số âm xem.', en: 'For a positive A, √(A²) = A. Now press − to try a negative number.' });
      if (A < 0) { seen.neg = true; ctx.done('abs-neg'); }
    }

    /* ---------- formula mode: √a + √b and √(a + b) as lengths at one scale ---------- */
    function drawFormula() {
      var a = st.a, b = st.b, ra = Math.sqrt(a), rb = Math.sqrt(b), c = model.sumCheck(a, b), rs = c.left;
      /* one scale for all three squares, as large as the width allows (at most 30 px per unit) */
      var U = Math.min(30, Math.floor(280 / (ra + rb + rs || 1))), X0 = 16, BASE = 166;
      svg.setAttribute('viewBox', '0 0 340 230');
      var gx = X0 + (ra + rb) * U + 24;     /* the right group starts after the left one */
      if (ra > 0) svg.appendChild(el('rect', { x: X0, y: BASE - ra * U, width: ra * U, height: ra * U, fill: '#bfdbfe', stroke: BLUE, 'stroke-width': 2.5, 'data-role': 'sq-a', 'data-side': ra }));
      if (rb > 0) svg.appendChild(el('rect', { x: r2(X0 + ra * U), y: BASE - rb * U, width: rb * U, height: rb * U, fill: '#fed7aa', stroke: ORANGE, 'stroke-width': 2.5, 'data-role': 'sq-b', 'data-side': rb }));
      if (rs > 0) svg.appendChild(el('rect', { x: r2(gx), y: r2(BASE - rs * U), width: r2(rs * U), height: r2(rs * U), fill: '#bbf7d0', stroke: GREEN, 'stroke-width': 2.5, 'data-role': 'sq-sum', 'data-side': r2(rs) }));
      if (ra * U >= 30) text(X0 + ra * U / 2, BASE - ra * U / 2 + 6, String(a), BLUE, 17);
      if (rb * U >= 30) text(X0 + ra * U + rb * U / 2, BASE - rb * U / 2 + 6, String(b), ORANGE, 17);
      if (rs * U >= 30) text(gx + rs * U / 2, BASE - rs * U / 2 + 6, String(a + b), GREEN, 17);
      /* length bars under the bases */
      var yb = BASE + 18;
      if (ra > 0) line(X0 + 2, yb, X0 + ra * U - 2, yb, BLUE, 5);
      if (rb > 0) line(X0 + ra * U + 2, yb, X0 + (ra + rb) * U - 2, yb, ORANGE, 5);
      if (rs > 0) line(gx + 2, yb, gx + rs * U - 2, yb, GREEN, 5);
      var L = both(rs, 2);
      var left = c.equal || model.isPerfectSquare(a + b) ? same(formatEn(r2(rs))) : { vi: '≈ ' + L.vi, en: '≈ ' + L.en };
      /* language-neutral labels: a whole number, or √n when the root is not whole (the decimal is in the HTML readout) */
      if (ra + rb > 0) text(X0 + (ra + rb) * U / 2, yb + 26, String(ra + rb), RED, 18, 'middle', 'sum-length');
      if (rs > 0) text(gx + rs * U / 2, yb + 26, model.isPerfectSquare(a + b) ? String(rs) : '√' + (a + b), GREEN, 18, 'middle', 'root-length');
      values([
        model.isPerfectSquare(a + b) ? same('√(' + a + ' + ' + b + ') = √' + (a + b) + ' = ' + rs) : { vi: '√(' + a + ' + ' + b + ') = √' + (a + b) + ' ' + left.vi, en: '√(' + a + ' + ' + b + ') = √' + (a + b) + ' ' + left.en },
        same('√' + a + ' + √' + b + ' = ' + ra + ' + ' + rb + ' = ' + (ra + rb)),
        same(c.equal ? '√(a + b) = √a + √b' : '√(a + b) ≠ √a + √b')
      ]);
      say(c.equal
        ? { vi: 'Hai bên bằng nhau chỉ vì a hoặc b bằng 0. Con chọn hai số đều khác 0 thử xem.', en: 'The two sides are equal only because a or b is 0. Pick two numbers that are not 0.' }
        : { vi: 'Hình vuông xanh lá có diện tích ' + (a + b) + ', bằng tổng hai hình vuông kia, nhưng cạnh của nó ngắn hơn ' + (ra + rb) + '. Cộng diện tích không phải là cộng cạnh.',
            en: 'The green square has area ' + (a + b) + ', the two other squares together, but its side is shorter than ' + (ra + rb) + '. Adding areas is not adding sides.' });
      if (!c.equal) { seen.unequal = true; ctx.done('formula'); }
    }

    function redraw() {
      [modeSeg, segA, segB].forEach(function (g) { g.redraw(); });
      S.clear(svg);
      rowArea.hidden = st.mode !== 'area'; rowAbs.hidden = st.mode !== 'abs'; rowFormula.hidden = st.mode !== 'formula';
      if (st.mode === 'area') drawArea();
      else if (st.mode === 'abs') drawAbs();
      else drawFormula();
    }
    redraw();
    return { destroy: function () {} };
  }
  squareStretch.model = model;

  KL.registerWidget('m9-square-roots/square-stretch', squareStretch);
})(typeof window !== 'undefined' ? window : globalThis);
