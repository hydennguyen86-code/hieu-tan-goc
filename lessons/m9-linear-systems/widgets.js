/* m9-linear-systems widget "line-lab": two straight lines on a coordinate grid, four guessing games.
 *   cross    : one equation changes; the child predicts the new crossing point, then sees the line move.
 *   parallel : the child finds the missing number that makes the lines parallel; same: the number that makes them one line.
 *   steps    : k1 · (1) + k2 · (2): the child predicts the new equation; its line passes through the same crossing point.
 * Only the first guess of a case counts. Every line is drawn exactly from its equation.
 * Pure model (no DOM): KL.widgets['m9-linear-systems/line-lab'].model. Whole numbers and exact fractions only,
 * never rounded. A fraction is { n, d } in lowest terms with d > 0. An equation is { a, b, c } meaning ax + by = c.
 * The string SVG helpers (svgPlane, svgLine, svgPoint) are shared with lesson.js so figures and lab look the same.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';
  var BOX = { xmin: -6, xmax: 6, ymin: -6, ymax: 6 };

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /** n/d in lowest terms, d > 0; null when d = 0. */
  function frac(n, d) {
    if (d === 0) return null;
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d) || 1;
    return { n: n / g + 0, d: d / g };   // + 0 turns −0 into 0
  }
  function toFrac(v) { return typeof v === 'number' ? frac(v, 1) : v; }
  function value(f) { f = toFrac(f); return f.n / f.d; }
  /** whole number with the true minus sign: −3 */
  function num(n) { return (n < 0 ? MINUS : '') + Math.abs(n); }
  /** 3, −3/2 (the same in both languages) */
  function fracStr(f) { f = toFrac(f); return f.d === 1 ? num(f.n) : num(f.n) + '/' + f.d; }
  /** a solution pair: Vietnamese (3; 1), English (3, 1) */
  function pairStr(x, y, lang) { return '(' + fracStr(x) + (lang === 'en' ? ', ' : '; ') + fracStr(y) + ')'; }
  function eqOf(e) { return Array.isArray(e) ? { a: e[0], b: e[1], c: e[2] } : { a: e.a, b: e.b, c: e.c }; }
  /** "2x − y = 3", "−x + 3y = 0", "4x = 16", "0 = 5" */
  function formatEq(e) {
    e = eqOf(e);
    var s = '';
    [[e.a, 'x'], [e.b, 'y']].forEach(function (t) {
      var k = t[0];
      if (k === 0) return;
      var mag = Math.abs(k) === 1 ? '' : String(Math.abs(k));
      if (!s) s = (k < 0 ? MINUS : '') + mag + t[1];
      else s += (k < 0 ? ' ' + MINUS + ' ' : ' + ') + mag + t[1];
    });
    return (s || '0') + ' = ' + num(e.c);
  }

  var model = {
    BOX: BOX,
    /** coefficient ranges of the graph mode (a and b of one equation are never both 0) */
    A_RANGE: [-4, 4], C_RANGE: [-9, 9], K_RANGE: [-4, 4],
    START: [{ a: 1, b: 1, c: 4 }, { a: 1, b: -1, c: 2 }],
    /** systems for the step-by-step mode; box = the part of the plane drawn */
    PRESETS: [
      { id: 'sum-diff', eqs: [{ a: 1, b: 1, c: 4 }, { a: 1, b: -1, c: 2 }], box: BOX },
      { id: 'times-2', eqs: [{ a: 2, b: 3, c: 13 }, { a: 1, b: 2, c: 8 }], box: BOX },
      { id: 'opposite', eqs: [{ a: 3, b: 2, c: 12 }, { a: 1, b: -2, c: 4 }], box: BOX },
      { id: 'both', eqs: [{ a: 2, b: 3, c: 7 }, { a: 3, b: -2, c: 4 }], box: BOX },
      { id: 'hens-dogs', eqs: [{ a: 1, b: 1, c: 36 }, { a: 2, b: 4, c: 100 }], box: { xmin: 0, xmax: 40, ymin: 0, ymax: 40 } }
    ],
    gcd: gcd, frac: frac, value: value, num: num, fracStr: fracStr, pairStr: pairStr, formatEq: formatEq,

    /** Solve a1x + b1y = c1, a2x + b2y = c2 exactly (Cramer's rule with whole numbers).
     *  { kind: 'one', x: {n,d}, y: {n,d} } | { kind: 'none' } (parallel) | { kind: 'many' } (the same line)
     *  | { kind: 'invalid' } when a and b of one equation are both 0 (not a linear equation in two unknowns). */
    solve: function (a1, b1, c1, a2, b2, c2) {
      if ((a1 === 0 && b1 === 0) || (a2 === 0 && b2 === 0)) return { kind: 'invalid', x: null, y: null };
      var D = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1;
      if (D !== 0) return { kind: 'one', x: frac(Dx, D), y: frac(Dy, D) };
      return Dx === 0 && Dy === 0 ? { kind: 'many', x: null, y: null } : { kind: 'none', x: null, y: null };
    },
    /** solve() for two equation objects */
    solveSystem: function (e1, e2) { e1 = eqOf(e1); e2 = eqOf(e2); return model.solve(e1.a, e1.b, e1.c, e2.a, e2.b, e2.c); },

    /** Is (x; y) a solution of ax + by = c? x, y: whole numbers or fractions {n,d}. Exact, no rounding. */
    onLine: function (a, b, c, x, y) {
      x = toFrac(x); y = toFrac(y);
      return a * x.n * y.d + b * y.n * x.d === c * x.d * y.d;
    },

    /** The two ends of the visible piece of the line ax + by = c inside box {xmin, xmax, ymin, ymax}:
     *  [{x, y}, {x, y}] (numbers), or null when the line misses the box (or a = b = 0). */
    linePoints: function (a, b, c, box) {
      box = box || BOX;
      if (a === 0 && b === 0) return null;
      var pts = [], eps = 1e-9;
      function add(x, y) {
        if (x < box.xmin - eps || x > box.xmax + eps || y < box.ymin - eps || y > box.ymax + eps) return;
        for (var i = 0; i < pts.length; i++) if (Math.abs(pts[i].x - x) < 1e-7 && Math.abs(pts[i].y - y) < 1e-7) return;
        pts.push({ x: x, y: y });
      }
      if (b !== 0) { add(box.xmin, (c - a * box.xmin) / b); add(box.xmax, (c - a * box.xmax) / b); }
      if (a !== 0) { add((c - b * box.ymin) / a, box.ymin); add((c - b * box.ymax) / a, box.ymax); }
      if (pts.length < 2) return null;
      var best = [pts[0], pts[1]], far = -1;
      for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
        var d = Math.pow(pts[i].x - pts[j].x, 2) + Math.pow(pts[i].y - pts[j].y, 2);
        if (d > far) { far = d; best = [pts[i], pts[j]]; }
      }
      return far > 1e-12 ? best : null;
    },

    /** k1 · (eq1) + k2 · (eq2): the equation obtained by multiplying and adding (phương pháp cộng đại số). */
    eliminate: function (eq1, eq2, k1, k2) {
      eq1 = eqOf(eq1); eq2 = eqOf(eq2);
      return { a: k1 * eq1.a + k2 * eq2.a, b: k1 * eq1.b + k2 * eq2.b, c: k1 * eq1.c + k2 * eq2.c };
    },
    scale: function (eq, k) { eq = eqOf(eq); return { a: k * eq.a, b: k * eq.b, c: k * eq.c }; },
    /** Smallest multipliers [k1, k2] (k1 > 0) that make the coefficients of v ('x' or 'y') opposite. */
    multipliers: function (eq1, eq2, v) {
      eq1 = eqOf(eq1); eq2 = eqOf(eq2);
      var p = v === 'y' ? eq1.b : eq1.a, q = v === 'y' ? eq2.b : eq2.a;
      if (p === 0 || q === 0) return null;
      var g = gcd(p, q), k1 = Math.abs(q) / g, k2 = -p * (q < 0 ? -1 : 1) / g;
      return [k1, k2];
    },
    /** What an equation says after adding: which unknowns are left.
     *  { left: 'x' | 'y' | 'both' | 'none', value: {n,d} (one unknown left), truth: true/false (none left: 0 = 0 or 0 = c) } */
    reduced: function (eq) {
      eq = eqOf(eq);
      if (eq.a !== 0 && eq.b !== 0) return { left: 'both' };
      if (eq.a !== 0) return { left: 'x', value: frac(eq.c, eq.a) };
      if (eq.b !== 0) return { left: 'y', value: frac(eq.c, eq.b) };
      return { left: 'none', truth: eq.c === 0 };
    },
    /** Put the known unknown v = val into eq and solve for the other one.
     *  { other: 'y'|'x', coef, rest: {n,d} (= coef · other), value: {n,d} } or null when eq has no other unknown. */
    backSubstitute: function (eq, v, val) {
      eq = eqOf(eq); val = toFrac(val);
      var known = v === 'x' ? eq.a : eq.b, coef = v === 'x' ? eq.b : eq.a;
      if (coef === 0) return null;
      var rest = frac(eq.c * val.d - known * val.n, val.d);
      return { other: v === 'x' ? 'y' : 'x', coef: coef, rest: rest, value: frac(rest.n, rest.d * coef) };
    },
    /** "2 · 3 + 3y = 13" : eq with v replaced by val (brackets around negative numbers and fractions) */
    substituted: function (eq, v, val) {
      eq = eqOf(eq); val = toFrac(val);
      var known = v === 'x' ? eq.a : eq.b, coef = v === 'x' ? eq.b : eq.a, other = v === 'x' ? 'y' : 'x';
      var p = fracStr(val), w = (val.n < 0 || val.d !== 1) ? '(' + p + ')' : p;
      var first = known === 1 ? w : known === -1 ? MINUS + w : num(known) + ' · ' + w;
      var mag = Math.abs(coef) === 1 ? '' : String(Math.abs(coef));
      if (known === 0) return formatEq(eq);
      if (coef === 0) return first + ' = ' + num(eq.c);
      if (v === 'x') return first + (coef < 0 ? ' ' + MINUS + ' ' : ' + ') + mag + other + ' = ' + num(eq.c);
      var lead = (coef < 0 ? MINUS : '') + mag + other;
      return lead + (known < 0 ? ' ' + MINUS + ' ' + (Math.abs(known) === 1 ? w : Math.abs(known) + ' · ' + w) : ' + ' + (known === 1 ? w : known + ' · ' + w)) + ' = ' + num(eq.c);
    },
    /** "3 + 1 = 4": the left side of ax + by evaluated at whole numbers x, y, for the check line. */
    checkStr: function (eq, x, y) {
      eq = eqOf(eq);
      function term(k, v, first) {
        var w = v < 0 ? '(' + num(v) + ')' : String(v);
        var t = Math.abs(k) === 1 ? w : Math.abs(k) + ' · ' + w;
        if (first) return (k < 0 ? MINUS : '') + t;
        return (k < 0 ? ' ' + MINUS + ' ' : ' + ') + t;
      }
      var s = '';
      if (eq.a !== 0) s += term(eq.a, x, true);
      if (eq.b !== 0) s += term(eq.b, y, !s);
      return s + ' = ' + num(eq.a * x + eq.b * y);
    },

    /* ---------- string SVG (pure; used by lesson.js figures and by the lab) ---------- */
    /** a view maps maths coordinates to pixels: box drawn with u px per unit, top-left corner of the box at (X0, Y0) */
    view: function (box, X0, Y0, u) {
      return { box: box, X0: X0, Y0: Y0, u: u,
        px: function (x) { return Math.round((X0 + (x - box.xmin) * u) * 10) / 10; },
        py: function (y) { return Math.round((Y0 + (box.ymax - y) * u) * 10) / 10; } };
    },
    /** grid lines every `step`, axes through 0 with arrows, labels x, y, O; tick numbers o.xLabels / o.yLabels (size o.size ≥ 16) under and left of the box */
    svgGrid: function (v, o) {
      o = o || {};
      var b = v.box, step = o.step || 1, s = '', size = o.size || 16, k;
      var x0 = v.px(b.xmin), x1 = v.px(b.xmax), y0 = v.py(b.ymax), y1 = v.py(b.ymin);
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + Math.round((x1 - x0) * 10) / 10 + '" height="' + Math.round((y1 - y0) * 10) / 10 + '" fill="#ffffff"/>';
      for (k = Math.ceil(b.xmin / step) * step; k <= b.xmax; k += step) s += '<line x1="' + v.px(k) + '" y1="' + y0 + '" x2="' + v.px(k) + '" y2="' + y1 + '" stroke="#cbd5e1" stroke-width="1"/>';
      for (k = Math.ceil(b.ymin / step) * step; k <= b.ymax; k += step) s += '<line x1="' + x0 + '" y1="' + v.py(k) + '" x2="' + x1 + '" y2="' + v.py(k) + '" stroke="#cbd5e1" stroke-width="1"/>';
      var ax = Math.min(Math.max(0, b.ymin), b.ymax), ay = Math.min(Math.max(0, b.xmin), b.xmax);   // axes at 0, or at the edge
      var X = v.py(ax), Y = v.px(ay), ink = '#475569';
      s += '<line x1="' + x0 + '" y1="' + X + '" x2="' + (x1 + 12) + '" y2="' + X + '" stroke="' + ink + '" stroke-width="2"/>';
      s += '<path d="M' + (x1 + 12) + ',' + X + ' l-9,-5 v10 z" fill="' + ink + '"/>';
      s += '<line x1="' + Y + '" y1="' + y1 + '" x2="' + Y + '" y2="' + (y0 - 12) + '" stroke="' + ink + '" stroke-width="2"/>';
      s += '<path d="M' + Y + ',' + (y0 - 12) + ' l-5,9 h10 z" fill="' + ink + '"/>';
      function lab(x, y, t, anchor, sz) {
        return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (sz || size) + '" font-weight="700" fill="' + ink +
          '" stroke="#ffffff" stroke-width="3" paint-order="stroke">' + t + '</text>';
      }
      if (o.axisNames !== false) {
        s += lab(x1 + 10, X - 9, 'x', 'middle', size + 2) + lab(Y + 12, Math.max(y0 - 6, size + 4), 'y', 'start', size + 2);
        if (ax === 0 && ay === 0) s += lab(Y - 6, X + size + 1, 'O', 'end');
      }
      /* tick numbers along the bottom and left edges of the box (graph-paper style), so lines never cover them */
      (o.xLabels || []).forEach(function (t) { s += lab(v.px(t), y1 + size + 3, num(t)); });
      (o.yLabels || []).forEach(function (t) { s += lab(x0 - 7, v.py(t) + size * 0.35, num(t), 'end'); });
      return s;
    },
    /** svgGrid for the figures of version 6: edge numbers and axis names at 21-22 units, 7 px clear of every stroke, 0 at the edge instead of O.
     *  The lowest number of the y-axis is left out: it would sit on the corner number of the x-axis. */
    svgPlane: function (v, o) {
      o = o || {};
      var b = v.box, step = o.step || 1, ink = '#475569', k, s = '';
      var x0 = v.px(b.xmin), x1 = v.px(b.xmax), y0 = v.py(b.ymax), y1 = v.py(b.ymin), X = v.py(0), Y = v.px(0);
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + Math.round((x1 - x0) * 10) / 10 + '" height="' + Math.round((y1 - y0) * 10) / 10 + '" fill="#ffffff"/>';
      for (k = b.xmin; k <= b.xmax; k++) s += '<line x1="' + v.px(k) + '" y1="' + y0 + '" x2="' + v.px(k) + '" y2="' + y1 + '" stroke="#cbd5e1" stroke-width="1"/>';
      for (k = b.ymin; k <= b.ymax; k++) s += '<line x1="' + x0 + '" y1="' + v.py(k) + '" x2="' + x1 + '" y2="' + v.py(k) + '" stroke="#cbd5e1" stroke-width="1"/>';
      s += '<line x1="' + x0 + '" y1="' + X + '" x2="' + (x1 + 12) + '" y2="' + X + '" stroke="' + ink + '" stroke-width="2"/><path d="M' + (x1 + 12) + ',' + X + ' l-9,-5 v10 z" fill="' + ink + '"/>';
      s += '<line x1="' + Y + '" y1="' + y1 + '" x2="' + Y + '" y2="' + (y0 - 12) + '" stroke="' + ink + '" stroke-width="2"/><path d="M' + Y + ',' + (y0 - 12) + ' l-5,9 h10 z" fill="' + ink + '"/>';
      if (o.labels === false) return s;
      function lab(x, y, t, anchor, size) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + (size || 21) + '" font-weight="700" fill="' + ink + '">' + t + '</text>'; }
      s += lab(x1 + 15, X + 25, 'x', 'middle', 22) + lab(Y + 21, y0 - 8, 'y', 'middle', 22);
      var low = o.from === undefined ? b.xmin : o.from;   // o.from: first number written
      for (k = b.xmin; k <= b.xmax; k++) if (k % step === 0 && k >= low) s += lab(v.px(k), y1 + 23, num(k), 'middle');
      for (k = b.ymin + 1; k <= b.ymax; k++) if (k % step === 0 && k >= low) s += lab(x0 - 9, v.py(k) + 7, num(k), 'end');
      return s;
    },
    /** the line ax + by = c clipped to the view's box (exactly from its equation) */
    svgLine: function (v, a, b, c, color, o) {
      o = o || {};
      var p = model.linePoints(a, b, c, v.box);
      if (!p) return '';
      return '<line class="eq-line" data-a="' + a + '" data-b="' + b + '" data-c="' + c + '" x1="' + v.px(p[0].x) + '" y1="' + v.py(p[0].y) + '" x2="' + v.px(p[1].x) + '" y2="' + v.py(p[1].y) +
        '" stroke="' + color + '" stroke-width="' + (o.width || 4) + '" stroke-linecap="round"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + (o.opacity ? ' stroke-opacity="' + o.opacity + '"' : '') + '/>';
    },
    /** a dot at (x; y); o.guides draws dashed lines down/across to the axes so the coordinates can be read */
    svgPoint: function (v, x, y, color, o) {
      o = o || {};
      var X = v.px(value(x)), Y = v.py(value(y)), s = '';
      if (o.guides) {
        var b = v.box, ax = v.py(Math.min(Math.max(0, b.ymin), b.ymax)), ay = v.px(Math.min(Math.max(0, b.xmin), b.xmax));
        s += '<path d="M' + X + ',' + Y + ' V' + ax + ' M' + X + ',' + Y + ' H' + ay + '" stroke="' + color + '" stroke-width="2" stroke-dasharray="5 4" fill="none"/>';
      }
      return s + '<circle class="pt" data-x="' + fracStr(x) + '" data-y="' + fracStr(y) + '" cx="' + X + '" cy="' + Y + '" r="' + (o.r || 7) + '" fill="' + (o.fill || color) + '" stroke="' + (o.stroke || '#ffffff') + '" stroke-width="2.5"/>';
    }
  };

  /* ================= data of the four games =================
   * pos = place of the right option (it differs from case to case). Every wrong option is a usual slip, named beside it. */
  function q(vi, en) { return { vi: vi, en: en }; }
  function E(a, b, c) { return { a: a, b: b, c: c }; }
  /* cross: one equation changes; where is the new crossing point? Wrong pairs fit only one equation, or are swapped. */
  var CROSS = [
    { id: 'm1', from: [E(1, 1, 2), E(1, -1, 4)], to: [E(1, 1, 2), E(1, -1, -4)], options: [[3, -1], [0, 4], [-1, 3], [0, 2]], answer: 2, why: q('Cộng hai phương trình được 2x = −2, nên x = −1, y = 3.', 'Adding the equations gives 2x = −2, so x = −1, y = 3.') },
    { id: 'm2', from: [E(2, 1, 4), E(0, 1, 2)], to: [E(2, 1, 4), E(0, 1, -2)], options: [[3, -2], [1, -2], [-2, 3], [0, 4]], answer: 0, why: q('Thế y = −2 vào (1) được 2x = 6, nên x = 3.', 'Put y = −2 into (1): 2x = 6, so x = 3.') },
    { id: 'm3', from: [E(1, -2, 2), E(1, 1, 5)], to: [E(1, -2, 2), E(1, 1, -1)], options: [[2, 0], [4, -5], [-1, 0], [0, -1]], answer: 3, why: q('Lấy (2) trừ (1) được 3y = −3, nên y = −1, x = 0.', 'Take (1) from (2): 3y = −3, so y = −1, x = 0.') },
    { id: 'm4', from: [E(3, 1, 3), E(1, -1, 1)], to: [E(3, 1, -5), E(1, -1, 1)], options: [[-2, 1], [-1, -2], [0, -1], [-2, -1]], answer: 1, why: q('Cộng hai phương trình được 4x = −4, nên x = −1, y = −2.', 'Adding the equations gives 4x = −4, so x = −1, y = −2.') }
  ];
  /* parallel, same: □ is the missing number; blank is the equation as the child sees it. */
  var PARALLEL = [
    { id: 'p1', eq: E(1, 2, 4), hole: 'b', two: E(2, null, 2), options: [2, 4, 1, -4], answer: 1, why: q('2x + 4y gấp đôi x + 2y, còn 2 không gấp đôi 4.', '2x + 4y is double x + 2y, but 2 is not double 4.') },
    { id: 'p2', eq: E(3, -1, 3), hole: 'a', two: E(null, 2, 4), options: [6, 3, -2, -6], answer: 3, why: q('−6x + 2y là −2 lần 3x − y, còn 4 không phải −2 lần 3.', '−6x + 2y is −2 times 3x − y, but 4 is not −2 times 3.') },
    { id: 'p3', eq: E(-1, 1, 2), hole: 'b', two: E(3, null, 3), options: [-3, 3, 1, -1], answer: 0, why: q('3x − 3y là −3 lần −x + y, còn 3 không phải −3 lần 2.', '3x − 3y is −3 times −x + y, but 3 is not −3 times 2.') },
    { id: 'p4', eq: E(2, 1, 3), hole: 'a', two: E(null, 3, 3), options: [2, 4, 6, 3], answer: 2, why: q('6x + 3y gấp ba 2x + y, còn hai vế phải lại bằng nhau.', '6x + 3y is three times 2x + y, but the right sides are equal.') }
  ];
  var SAME = [
    { id: 's1', eq: E(2, -1, 2), hole: 'c', two: E(-4, 2, null), options: [2, 4, -2, -4], answer: 3, why: q('−4x + 2y là −2 lần 2x − y, nên vế phải cũng là −2 lần 2.', '−4x + 2y is −2 times 2x − y, so the right side is −2 times 2 as well.') },
    { id: 's2', eq: E(1, 3, 3), hole: 'b', two: E(2, null, 6), options: [3, 6, 5, -6], answer: 1, why: q('2x và 6 đều gấp đôi x và 3, nên 3y cũng phải gấp đôi.', '2x and 6 are double x and 3, so 3y must be doubled too.') },
    { id: 's3', eq: E(3, -2, 6), hole: 'a', two: E(null, 4, -12), options: [6, 1, -6, -3], answer: 2, why: q('4y là −2 lần −2y, −12 là −2 lần 6, nên 3x cũng nhân với −2.', '4y is −2 times −2y and −12 is −2 times 6, so 3x is times −2 too.') },
    { id: 's4', eq: E(4, 2, 8), hole: 'c', two: E(2, 1, null), options: [4, 8, 16, 6], answer: 0, why: q('2x + y bằng một nửa 4x + 2y, nên vế phải là một nửa của 8.', '2x + y is half of 4x + 2y, so the right side is half of 8.') }
  ];
  /* steps: k1 · (1) + k2 · (2); options are equations [a, b, c] */
  var ADD = [
    { id: 'a1', eqs: [E(3, 2, 1), E(1, -1, -3)], k: [1, 2], options: [[5, 0, -5], [5, 0, -2], [5, 4, -5], [5, 0, 7]], answer: 0, why: q('2y và −2y triệt tiêu, vế phải là 1 − 6 = −5. Từ đó x = −1, thế ngược được y = 2.', '2y and −2y cancel; the right side is 1 − 6 = −5. So x = −1, and putting it back gives y = 2.') },
    { id: 'a2', eqs: [E(2, 5, 1), E(2, -1, -5)], k: [1, -1], options: [[0, 4, 6], [4, 4, -4], [0, 6, 6], [0, 6, -4]], answer: 2, why: q('2x và −2x triệt tiêu, 5y + y = 6y, 1 + 5 = 6. Từ đó y = 1, thế ngược được x = −2.', '2x and −2x cancel, 5y + y = 6y, 1 + 5 = 6. So y = 1, and putting it back gives x = −2.') },
    { id: 'a3', eqs: [E(1, 2, -1), E(3, 4, -1)], k: [-2, 1], options: [[1, 0, -3], [1, 0, 1], [5, 8, -3], [1, 0, -2]], answer: 1, why: q('−4y và 4y triệt tiêu, −2x + 3x = x, 2 − 1 = 1. Thế ngược x = 1 được y = −1.', '−4y and 4y cancel, −2x + 3x = x, 2 − 1 = 1. Putting x = 1 back gives y = −1.') },
    { id: 'a4', eqs: [E(3, -2, -6), E(2, 3, -4)], k: [2, -3], options: [[0, 5, 0], [12, 5, -24], [0, -13, -24], [0, -13, 0]], answer: 3, why: q('6x và −6x triệt tiêu, −4y − 9y = −13y, −12 + 12 = 0. Từ đó y = 0, thế ngược được x = −2.', '6x and −6x cancel, −4y − 9y = −13y, −12 + 12 = 0. So y = 0, and putting it back gives x = −2.') }
  ];
  var GAMES = [
    { id: 'cross', name: q('Dời đường', 'Move a line'), cases: CROSS },
    { id: 'parallel', name: q('Song song', 'Parallel'), cases: PARALLEL },
    { id: 'same', name: q('Trùng nhau', 'Same line'), cases: SAME },
    { id: 'steps', name: q('Cộng để khử', 'Add to cancel'), cases: ADD }
  ];
  var NEED = 3, HOLE = '□';
  /** the second equation with v in the hole */
  function fill(c, v) { var e = E(c.two.a, c.two.b, c.two.c); e[c.hole] = v; return e; }
  function blank(c) { return formatEq(fill(c, 987)).replace('987', HOLE); }
  /** name of option i of case c in game g */
  function label(g, c, i) {
    var o = c.options[i];
    if (g === 0) return q(pairStr(o[0], o[1], 'vi'), pairStr(o[0], o[1], 'en'));
    var s = g === 3 ? formatEq(o) : num(o);
    return q(s, s);
  }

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
  Object.assign(model, { GAMES: GAMES, NEED: NEED, HOLE: HOLE, fill: fill, blank: blank, label: label, marks: marks });

  /* ================= the lab ================= */
  var C1 = '#2563eb', C2 = '#c2410c', CNEW = '#7c3aed', CPT = '#dc2626', DASH = '13 8';
  var AGAIN = q(' Con đoán đúng một hệ mới rồi hãy quay lại hệ này.', ' Get a new system right, then come back to this one.');
  var REOPEN = q(' Các hệ còn lại đã mở lại, con bấm vào một hệ để thử tiếp.', ' The remaining systems are open again. Press one to go on.');
  var FREED = q(' Hệ đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function lineLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m9-linear-systems', '.m9l .kl-svg{max-width:440px;display:block;margin:.6rem auto}.m9l .wk-seg{flex-wrap:wrap}.m9l .wk-seg button{min-height:46px;min-width:48px}.m9l .wk-group{margin-top:.6rem}' +
      '.m9l-eqs{list-style:none;margin:.6rem 0 0;padding:0;font-weight:700}.m9l-eqs li{padding:.15rem 0}.m9l-eqs li:nth-child(1){color:#1d4ed8}.m9l-eqs li:nth-child(2){color:#c2410c}');
    var st = { game: 0, at: [0, 0, 0, 0], shown: [null, null, null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m9l'), redraw = [];
    host.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, name, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(name)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 372, { alt: q('Lưới toạ độ với các đường thẳng vẽ đúng theo phương trình; đoán xong mới hiện kết quả', 'A coordinate grid with lines drawn exactly from their equations; the result shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var eqs = h('ul.m9l-eqs', { 'data-role': 'eqs' }), ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1, 2, 3], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Hệ thứ', 'System'), [0, 1, 2, 3], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(eqs);
    wrap.appendChild(pic);
    wrap.appendChild(ask);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2, 3], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: label(st.game, now(), i) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a system first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].id);
    }));
    wrap.appendChild(msg);

    /** the number standing in the hole on the picture: the child's own guess, or the right one when an old result is opened */
    function inHole(c, s) { return c.options[s.pick === undefined ? c.answer : s.pick]; }
    function draw() {
      var c = now(), s = st.shown[st.game], v = model.view(BOX, 54, 38, 24), out = model.svgPlane(v, { step: 2 });
      function L(e, color, o) { return model.svgLine(v, e.a, e.b, e.c, color, o); }
      function P(e, color, o) { var r = model.solveSystem(e[0], e[1]); return r.kind === 'one' ? model.svgPoint(v, r.x, r.y, color, o || { r: 8 }) : ''; }
      if (st.game === 0) {
        if (s) c.from.forEach(function (e, i) { if (e.c !== c.to[i].c) out += L(e, '#94a3b8', { width: 3 }); });
        var e = s ? c.to : c.from;
        out += L(e[0], C1) + L(e[1], C2, { dash: DASH }) + P(e, s ? CPT : '#334155', { r: 8, guides: !!s });
      } else if (st.game === 3) {
        out += L(c.eqs[0], C1) + L(c.eqs[1], C2, { dash: DASH });
        if (s) { var n = model.eliminate(c.eqs[0], c.eqs[1], c.k[0], c.k[1]); out += L(n, CNEW, { width: 5, dash: '2 9' }) + P(c.eqs, CPT); }
      } else {
        out += L(c.eq, C1, { width: s ? 6 : 4 });
        if (s) { var two = fill(c, inHole(c, s)); out += L(two, C2, { dash: DASH }) + P([c.eq, two], CPT); }
      }
      pic.innerHTML = '<rect width="400" height="372" rx="16" fill="#f8fafc"/>' + out;
    }
    function facts() {
      var c = now(), s = st.shown[st.game], g = st.game, two;
      if (g === 0) two = s ? c.to : c.from; else if (g === 3) two = c.eqs; else two = [c.eq, null];
      function row(n, vi, en, text) { return q('(' + n + ') ' + vi + ': ' + text, '(' + n + ') ' + en + ': ' + text); }
      return [row(1, 'nét liền', 'solid line', formatEq(two[0])),
        two[1] ? row(2, 'nét đứt', 'dashed line', formatEq(two[1])) : row(2, 'nét đứt', 'dashed line', s ? formatEq(fill(c, inHole(c, s))) : blank(c))];
    }
    function question() {
      var c = now(), g = st.game;
      if (g === 0) {
        var i = c.from[0].c !== c.to[0].c ? 0 : 1, f = formatEq(c.to[i]);
        return q('Đổi phương trình (' + (i + 1) + ') thành ' + f + '. Giao điểm mới ở đâu?', 'Change equation (' + (i + 1) + ') to ' + f + '. Where is the new crossing point?');
      }
      if (g === 1) return q('Điền số nào vào ô □ để hai đường song song?', 'Which number in the box □ makes the two lines parallel?');
      if (g === 2) return q('Điền số nào vào ô □ để hai đường trùng nhau?', 'Which number in the box □ makes the two lines the same?');
      return q('Nhân (1) với ' + num(c.k[0]) + ', nhân (2) với ' + num(c.k[1]) + ' rồi cộng lại. Con được phương trình nào?', 'Multiply (1) by ' + num(c.k[0]) + ' and (2) by ' + num(c.k[1]) + ', then add. Which equation do you get?');
    }
    /** what the child's own wrong option does */
    function slip(c, i) {
      var g = st.game, o = c.options[i];
      if (g === 3) return null;
      if (g === 0) {
        var bad = [0, 1].filter(function (k) { return !model.onLine(c.to[k].a, c.to[k].b, c.to[k].c, o[0], o[1]); }).map(function (k) { return '(' + (k + 1) + ')'; });
        return q('Cặp ' + pairStr(o[0], o[1], 'vi') + ' không đúng với ' + bad.join(' và ') + '. ', 'The pair ' + pairStr(o[0], o[1], 'en') + ' does not fit ' + bad.join(' and ') + '. ');
      }
      var one = model.solveSystem(c.eq, fill(c, o)).kind === 'one';
      return one ? q('Với số ' + num(o) + ' hai đường vẫn cắt nhau. ', 'With ' + num(o) + ' the lines still cross. ') : q('Với số ' + num(o) + ' hai đường chỉ song song. ', 'With ' + num(o) + ' the lines are only parallel. ');
    }
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s && n >= NEED) return q('Trò này con đã xong. Con vẫn đoán tiếp được.', 'You have finished this game. You can still go on guessing.');
      if (!s) return q('Đã đúng ngay lần đầu ' + n + ' trên ' + NEED + ' hệ cần có.', 'Right on the first try: ' + n + ' of the ' + NEED + ' systems you need.');
      if (s.late) return q('Hệ này đã hiện kết quả. Con chọn một hệ khác nhé.', 'This one already shows its result. Pick another system.');
      if (s.old) return book[g].ok[s.id] ? join(q('Hệ này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      if (s.right) return join(join(q('Đúng. ', 'Right. '), c.why), s.res.freed ? FREED : null);
      return join(join(join(q('Chưa đúng. ', 'Not yet. '), slip(c, s.pick)), c.why), s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(eqs); facts().forEach(function (f) { eqs.appendChild(h('li', null, [bi(f)])); });
      clear(ask).appendChild(bi(question()));
      draw();
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  lineLab.model = model;
  KL.registerWidget('m9-linear-systems/line-lab', lineLab);
})(typeof window !== 'undefined' ? window : globalThis);
