/* [Opus] m9-linear-systems widgets: "line-lab" = two straight lines on a coordinate grid.
 *   graph : the child changes a, b, c of  (1) a1x + b1y = c1  and  (2) a2x + b2y = c2  with +/− buttons;
 *           each line is drawn exactly from its equation; the lab shows the crossing point (read on the grid
 *           and checked by substitution), or says "parallel: no solution" / "the same line: infinitely many".
 *   steps : solving by elimination (phương pháp cộng đại số): multiply (1) by k1 and (2) by k2, add them,
 *           read the one-unknown equation, then substitute back to find the other unknown.
 *           The new equation k1·(1) + k2·(2) is itself a line through the same crossing point (drawn dashed).
 * Pure model (no DOM): KL.widgets['m9-linear-systems/line-lab'].model. Whole numbers and exact fractions only,
 * never rounded. A fraction is { n, d } in lowest terms with d > 0. An equation is { a, b, c } meaning ax + by = c.
 * The string SVG helpers (svgGrid, svgLine, svgPoint) are shared with lesson.js so figures and lab look the same.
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

  /* ================= the lab ================= */
  function lineLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var C1 = '#2563eb', C2 = '#ea580c', CNEW = '#7c3aed', CPT = '#dc2626';
    var st = {
      mode: 'graph',
      eqs: [Object.assign({}, model.START[0]), Object.assign({}, model.START[1])],
      changedC: false,
      preset: 0, k1: 1, k2: 1, sum: null, back: null
    };
    KL.ui.addStyle('m9-linear-systems', '.m9l-lab .wk-seg button{min-height:44px;min-width:44px}' +
      '.m9l-row{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .8rem;margin-top:.5rem}' +
      '.m9l-eq{font-weight:800;font-size:1.05rem;min-width:9.5rem}.m9l-eq1{color:#1d4ed8}.m9l-eq2{color:#c2410c}.m9l-new{color:#6d28d9}' +
      '.m9l-step{display:flex;align-items:center;gap:.2rem}.m9l-step b{min-width:2.2rem;text-align:center;font-size:1rem}' +
      '.m9l-step span.k{font-weight:800;color:var(--muted);margin-right:.15rem}' +
      '.m9l-lab [hidden]{display:none!important}.m9l-lab .wk-readout{flex-direction:column;align-items:flex-start}' +
      '.m9l-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}');
    var wrap = h('div.m9l-lab');
    host.appendChild(wrap);
    function same(s) { return { vi: s, en: s }; }

    /* mode switch */
    var modeBox = h('div.wk-seg', { role: 'group', 'data-role': 'mode' });
    function drawMode() {
      KL.ui.clear(modeBox);
      [['graph', { vi: 'Đồ thị', en: 'Graph' }], ['steps', { vi: 'Giải từng bước', en: 'Step by step' }]].forEach(function (m) {
        modeBox.appendChild(h('button', { type: 'button', 'data-value': m[0], 'aria-pressed': st.mode === m[0] ? 'true' : 'false',
          onclick: function () { st.mode = m[0]; resetSteps(); redraw(); } }, bi(m[1])));
      });
    }
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chế độ', en: 'Mode' }, 'span', 'wk-label'), modeBox])]));

    var svg = S.create(360, 360, { alt: { vi: 'Lưới toạ độ với hai đường thẳng vẽ đúng theo hai phương trình; điểm đỏ là giao điểm nếu có.', en: 'A coordinate grid with two straight lines drawn exactly from the two equations; the red dot is the crossing point, if there is one.' }, maxWidth: 420 });
    wrap.appendChild(svg);

    /* ---- graph mode: steppers ---- */
    function stepper(i, key) {
      var box = h('span.m9l-step', { 'data-role': 'stepper', 'data-eq': String(i + 1), 'data-key': key });
      var minus = h('button.wk-btn', { type: 'button', 'data-role': 'dec', 'aria-label': key + (i + 1) + ' −1', onclick: function () { bump(i, key, -1); } }, '−');
      var shown = h('b', { 'data-role': 'val' });
      var plus = h('button.wk-btn', { type: 'button', 'data-role': 'inc', 'aria-label': key + (i + 1) + ' +1', onclick: function () { bump(i, key, 1); } }, '+');
      box.appendChild(h('span.k', null, key + ' ='));
      box.appendChild(minus); box.appendChild(shown); box.appendChild(plus);
      box.refresh = function () { shown.textContent = num(st.eqs[i][key]); };
      return box;
    }
    function bump(i, key, d) {
      var e = st.eqs[i], range = key === 'c' ? model.C_RANGE : model.A_RANGE, v = e[key] + d;
      if (key !== 'c' && v === 0 && e[key === 'a' ? 'b' : 'a'] === 0) v += d;   // a and b are never both 0
      if (v < range[0] || v > range[1]) return;
      e[key] = v;
      if (key === 'c') st.changedC = true;
      redraw();
    }
    var steppers = [], eqLabels = [];
    var graphPane = h('div', { 'data-role': 'graph-pane' });
    [0, 1].forEach(function (i) {
      var lab = h('span.m9l-eq.m9l-eq' + (i + 1), { 'data-role': 'eq' + (i + 1) });
      eqLabels.push(lab);
      var row = h('div.m9l-row');
      ['a', 'b', 'c'].forEach(function (k) { var sp = stepper(i, k); steppers.push(sp); row.appendChild(sp); });
      graphPane.appendChild(h('div.m9l-row', null, [lab]));
      graphPane.appendChild(row);
    });
    graphPane.appendChild(h('div.m9l-row', null, [h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () {
      st.eqs = [Object.assign({}, model.START[0]), Object.assign({}, model.START[1])]; st.changedC = false; redraw();
    } }, bi({ vi: 'Về hệ ban đầu', en: 'Back to the first system' }))]));
    wrap.appendChild(graphPane);

    /* ---- steps mode ---- */
    var stepsPane = h('div', { 'data-role': 'steps-pane' });
    var presetBox = h('div.wk-seg', { role: 'group', 'data-role': 'preset' });
    function presetEqs(i) { return i < model.PRESETS.length ? model.PRESETS[i].eqs : st.eqs; }
    function presetBoxOf(i) { return i < model.PRESETS.length ? model.PRESETS[i].box : BOX; }
    function drawPresets() {
      KL.ui.clear(presetBox);
      model.PRESETS.forEach(function (p, i) {
        presetBox.appendChild(h('button', { type: 'button', 'data-value': p.id, 'aria-pressed': st.preset === i ? 'true' : 'false',
          onclick: function () { st.preset = i; resetSteps(); redraw(); } }, bi(i === model.PRESETS.length - 1 ? { vi: 'Gà và chó', en: 'Hens and dogs' } : same('#' + (i + 1)))));
      });
      presetBox.appendChild(h('button', { type: 'button', 'data-value': 'graph', 'aria-pressed': st.preset === model.PRESETS.length ? 'true' : 'false',
        onclick: function () { st.preset = model.PRESETS.length; resetSteps(); redraw(); } }, bi({ vi: 'Hệ đang vẽ ở Đồ thị', en: 'The system from Graph' })));
    }
    stepsPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Chọn hệ', en: 'Choose a system' }, 'span', 'wk-label'), presetBox]));
    var kRows = [], kShown = [];
    [0, 1].forEach(function (i) {
      var shown = h('b', { 'data-role': 'k' + (i + 1) });
      kShown.push(shown);
      var line = h('span.m9l-eq.m9l-eq' + (i + 1), { 'data-role': 'scaled' + (i + 1) });
      kRows.push(line);
      stepsPane.appendChild(h('div.m9l-row', null, [
        h('span.m9l-step', null, [bi({ vi: 'Nhân (' + (i + 1) + ') với', en: 'Multiply (' + (i + 1) + ') by' }, 'span', 'k'),
          h('button.wk-btn', { type: 'button', 'data-role': 'k' + (i + 1) + '-dec', onclick: function () { bumpK(i, -1); } }, '−'), shown,
          h('button.wk-btn', { type: 'button', 'data-role': 'k' + (i + 1) + '-inc', onclick: function () { bumpK(i, 1); } }, '+')]),
        line]));
    });
    function bumpK(i, d) {
      var key = i ? 'k2' : 'k1', v = st[key] + d;
      if (v === 0) v += d;
      if (v < model.K_RANGE[0] || v > model.K_RANGE[1]) return;
      st[key] = v; st.sum = null; st.back = null; redraw();
    }
    var addBtn = h('button.wk-btn', { type: 'button', 'data-role': 'add', onclick: function () {
      var e = presetEqs(st.preset);
      st.sum = model.eliminate(e[0], e[1], st.k1, st.k2); st.back = null; redraw();
    } }, bi({ vi: 'Cộng hai phương trình', en: 'Add the two equations' }));
    var backBtn = h('button.wk-btn', { type: 'button', 'data-role': 'back', onclick: function () {
      if (!st.sum) return;
      var e = presetEqs(st.preset), r = model.reduced(st.sum);
      if (r.left !== 'x' && r.left !== 'y') return;
      var use = model.backSubstitute(e[0], r.left, r.value) ? 0 : 1;
      st.back = { eq: use, r: r, res: model.backSubstitute(e[use], r.left, r.value) };
      redraw();
      ctx.done('steps');
    } });
    var sumLine = h('span.m9l-eq.m9l-new', { 'data-role': 'sum' });
    stepsPane.appendChild(h('div.m9l-row', null, [addBtn, sumLine]));
    stepsPane.appendChild(h('div.m9l-row', null, [backBtn]));
    wrap.appendChild(stepsPane);
    function resetSteps() { st.k1 = 1; st.k2 = 1; st.sum = null; st.back = null; }

    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);
    function values(list) { KL.ui.clear(out); list.forEach(function (v) { out.appendChild(bi(v, 'span', 'wk-value')); }); }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }

    /* ---- drawing ---- */
    function picture(box, eqs, extra) {
      var span = box.xmax - box.xmin, u = 300 / span, v = model.view(box, 34, 30, u);
      var step = span > 20 ? 5 : 1, labStep = span > 20 ? 10 : 2, labs = [];
      for (var t = Math.ceil(box.xmin / labStep) * labStep; t <= box.xmax; t += labStep) if (t !== 0) labs.push(t);
      var s = model.svgGrid(v, { step: step, xLabels: labs, yLabels: labs.filter(function (t) { return t !== box.ymin; }), size: 16 });   // ymin would sit on the corner x label
      s += model.svgLine(v, eqs[0].a, eqs[0].b, eqs[0].c, C1, { width: 4 });
      s += model.svgLine(v, eqs[1].a, eqs[1].b, eqs[1].c, C2, { width: 4, dash: sameLine(eqs) ? '10 8' : null });
      return { v: v, s: s + (extra ? extra(v) : '') };
    }
    function sameLine(eqs) { return model.solveSystem(eqs[0], eqs[1]).kind === 'many'; }
    function inside(box, x, y) { var X = value(x), Y = value(y); return X >= box.xmin && X <= box.xmax && Y >= box.ymin && Y <= box.ymax; }

    function drawGraph() {
      var e = st.eqs, r = model.solveSystem(e[0], e[1]);
      var pic = picture(BOX, e, function (v) { return r.kind === 'one' && inside(BOX, r.x, r.y) ? model.svgPoint(v, r.x, r.y, CPT, { guides: true, r: 8 }) : ''; });
      svg.innerHTML = pic.s;
      eqLabels[0].textContent = '(1) ' + formatEq(e[0]);
      eqLabels[1].textContent = '(2) ' + formatEq(e[1]);
      steppers.forEach(function (sp) { sp.refresh(); });
      var list = [same('(1) ' + formatEq(e[0])), same('(2) ' + formatEq(e[1]))];
      if (r.kind === 'one') {
        list.push({ vi: 'Nghiệm của hệ: ' + pairStr(r.x, r.y, 'vi'), en: 'Solution of the system: ' + pairStr(r.x, r.y, 'en') });
        var whole = r.x.d === 1 && r.y.d === 1;
        if (whole) { list.push(same('(1) ' + model.checkStr(e[0], r.x.n, r.y.n) + ' ✓')); list.push(same('(2) ' + model.checkStr(e[1], r.x.n, r.y.n) + ' ✓')); }
        values(list);
        say(!inside(BOX, r.x, r.y)
          ? { vi: 'Hai đường cắt nhau tại một điểm nằm ngoài khung hình. Hệ vẫn có đúng một nghiệm ' + pairStr(r.x, r.y, 'vi') + '.', en: 'The lines cross at a point outside the picture. The system still has exactly one solution ' + pairStr(r.x, r.y, 'en') + '.' }
          : whole
            ? { vi: 'Hai đường cắt nhau tại đúng một điểm. Con đọc toạ độ theo hai đường nét đứt rồi thế vào cả hai phương trình sẽ thấy đều đúng.', en: 'The lines cross at exactly one point. Read its coordinates along the dashed lines, then put them into both equations: both are true.' }
            : { vi: 'Giao điểm không nằm đúng nút lưới, nên khó đọc chính xác từ hình. Giải bằng phép thế hay phép cộng mới ra số đúng.', en: 'The crossing point is not on a grid corner, so it is hard to read exactly from the picture. Substitution or elimination gives the exact numbers.' });
        if (st.changedC) ctx.done('cross');
      } else if (r.kind === 'none') {
        values(list.concat([{ vi: 'Hệ vô nghiệm', en: 'No solution' }]));
        say({ vi: 'Hai đường song song, không bao giờ gặp nhau. Không có cặp (x; y) nào đúng với cả hai phương trình nên hệ vô nghiệm.', en: 'The lines are parallel and never meet. No pair (x, y) makes both equations true: the system has no solution.' });
        ctx.done('parallel');
      } else {
        values(list.concat([{ vi: 'Hệ có vô số nghiệm', en: 'Infinitely many solutions' }]));
        say({ vi: 'Hai phương trình cho cùng một đường thẳng (đường cam nét đứt nằm đè lên đường xanh). Mọi điểm trên đường đều là nghiệm nên hệ có vô số nghiệm.', en: 'Both equations give the same line (the dashed orange line lies on the blue one). Every point on it is a solution: infinitely many solutions.' });
        ctx.done('same');
      }
    }

    function drawSteps() {
      var e = presetEqs(st.preset), box = presetBoxOf(st.preset), r = model.solveSystem(e[0], e[1]);
      var red = st.sum ? model.reduced(st.sum) : null, solved = st.back && st.back.res;
      var pic = picture(box, e, function (v) {
        var s = '';
        if (st.sum && (st.sum.a !== 0 || st.sum.b !== 0)) s += model.svgLine(v, st.sum.a, st.sum.b, st.sum.c, CNEW, { width: 4, dash: '9 7' });
        if (solved && r.kind === 'one' && inside(box, r.x, r.y)) s += model.svgPoint(v, r.x, r.y, CPT, { guides: true, r: 8 });
        return s;
      });
      svg.innerHTML = pic.s;
      kShown[0].textContent = num(st.k1); kShown[1].textContent = num(st.k2);
      kRows[0].textContent = num(st.k1) + ' × (1): ' + formatEq(model.scale(e[0], st.k1));
      kRows[1].textContent = num(st.k2) + ' × (2): ' + formatEq(model.scale(e[1], st.k2));
      sumLine.textContent = st.sum ? '→ ' + formatEq(st.sum) : '';
      var oneLeft = red && (red.left === 'x' || red.left === 'y');
      backBtn.hidden = !oneLeft || !!solved;
      if (oneLeft) KL.ui.clear(backBtn).appendChild(bi({ vi: 'Thế ' + red.left + ' = ' + fracStr(red.value) + ' vào một phương trình để tìm ' + (red.left === 'x' ? 'y' : 'x'),
        en: 'Put ' + red.left + ' = ' + fracStr(red.value) + ' into one equation to find ' + (red.left === 'x' ? 'y' : 'x') }));
      var list = [same('(1) ' + formatEq(e[0])), same('(2) ' + formatEq(e[1]))];
      if (!st.sum) {
        values(list);
        say({ vi: 'Chọn số nhân cho mỗi phương trình sao cho hệ số của x (hoặc của y) thành hai số đối nhau, rồi bấm Cộng.', en: 'Choose a multiplier for each equation so that the coefficients of x (or of y) become opposite numbers, then press Add.' });
        return;
      }
      if (red.left === 'both') {
        values(list.concat([same(formatEq(st.sum))]));
        say({ vi: 'Chưa khử được ẩn nào: hệ số của x là ' + num(st.sum.a) + ', của y là ' + num(st.sum.b) + '. Đường tím vẫn đi qua giao điểm nhưng còn hai ẩn. Chọn lại số nhân.', en: 'No unknown has gone: the coefficient of x is ' + num(st.sum.a) + ' and of y is ' + num(st.sum.b) + '. The purple line still passes through the crossing point, but it has two unknowns. Choose new multipliers.' });
        return;
      }
      if (red.left === 'none') {
        values(list.concat([same(formatEq(st.sum))]));
        say(red.truth
          ? { vi: 'Cả hai ẩn đều mất và còn 0 = 0, luôn đúng. Hai phương trình vẽ ra cùng một đường thẳng nên hệ có vô số nghiệm.', en: 'Both unknowns are gone and 0 = 0 is left, which is always true. The two equations are one line: infinitely many solutions.' }
          : { vi: 'Cả hai ẩn đều mất và còn ' + formatEq(st.sum) + ', vô lí. Hai đường song song: hệ vô nghiệm.', en: 'Both unknowns are gone and ' + formatEq(st.sum) + ' is left, which is impossible. The lines are parallel: no solution.' });
        return;
      }
      var lv = red.left, other = lv === 'x' ? 'y' : 'x';
      var lines = list.concat([same(formatEq(st.sum) + '  →  ' + lv + ' = ' + fracStr(red.value))]);
      if (!solved) {
        values(lines);
        say({ vi: 'Ẩn ' + other + ' đã mất vì hai hệ số của nó đối nhau. Ta có ' + lv + ' = ' + fracStr(red.value) + '. Đừng dừng ở đây: còn phải tìm ' + other + '.', en: 'The unknown ' + other + ' has gone because its two coefficients are opposite. So ' + lv + ' = ' + fracStr(red.value) + '. Do not stop here: ' + other + ' is still missing.' });
        return;
      }
      var b = st.back, res = b.res;
      lines.push(same('(' + (b.eq + 1) + ') ' + model.substituted(e[b.eq], lv, red.value) + '  →  ' + other + ' = ' + fracStr(res.value)));
      var x = lv === 'x' ? red.value : res.value, y = lv === 'x' ? res.value : red.value;
      lines.push({ vi: 'Nghiệm của hệ: ' + pairStr(x, y, 'vi'), en: 'Solution of the system: ' + pairStr(x, y, 'en') });
      if (x.d === 1 && y.d === 1) { lines.push(same('(1) ' + model.checkStr(e[0], x.n, y.n) + ' ✓')); lines.push(same('(2) ' + model.checkStr(e[1], x.n, y.n) + ' ✓')); }
      values(lines);
      say(st.preset === model.PRESETS.length - 1
        ? { vi: 'Có ' + fracStr(x) + ' con gà và ' + fracStr(y) + ' con chó. Đường tím nét đứt đi qua đúng giao điểm của hai đường.', en: 'There are ' + fracStr(x) + ' hens and ' + fracStr(y) + ' dogs. The dashed purple line passes exactly through the crossing point.' }
        : { vi: 'Xong cả hai ẩn. Đường tím nét đứt (phương trình sau khi cộng) đi qua đúng giao điểm của hai đường.', en: 'Both unknowns found. The dashed purple line (the equation after adding) passes exactly through the crossing point.' });
    }

    function redraw() {
      drawMode(); drawPresets();
      graphPane.hidden = st.mode !== 'graph';
      stepsPane.hidden = st.mode !== 'steps';
      if (st.mode === 'graph') drawGraph(); else drawSteps();
    }
    redraw();
    return { destroy: function () {} };
  }
  lineLab.model = model;

  KL.registerWidget('m9-linear-systems/line-lab', lineLab);
})(typeof window !== 'undefined' ? window : globalThis);
