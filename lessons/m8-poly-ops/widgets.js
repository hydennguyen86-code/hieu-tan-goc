/* [Opus] m8-poly-ops widgets: "mul-grid" = the four operations on polynomials, one picture each.
 *   mul : multiplication grid. Terms of A down the side, terms of B along the top; "Nhân một ô" fills one product
 *         at a time, "Thu gọn" gathers like terms (same colour = same variable part). When A and B only have positive
 *         terms of degree 0 or 1 in x, an area rectangle is drawn to scale for the chosen x, with a unit grid.
 *   add / sub : "Bỏ ngoặc" opens the brackets. Before a minus sign EVERY term of B flips (its colour flips to red or back,
 *         like turning an algebra tile over), then "Thu gọn".
 *   div : a polynomial divided by a monomial, one term at a time; a term that cannot be divided gets a red cross.
 * Pure model: KL.widgets['m8-poly-ops/mul-grid'].model (no DOM, unit-testable).
 *
 * A monomial (term) is { coef, x, y }: 3x²y = { coef: 3, x: 2, y: 1 }; y may be left out (= 0).
 * A polynomial is an array of terms, in the order written.
 * Colours are the algebra-tile colours of m8-polynomials: 1 yellow, x teal, x² blue, y pink, xy green, y² purple;
 * x³ orange, x⁴ lime, x⁵ magenta, x⁶ cyan. In the add/sub picture a negative term is red (the back of a tile).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MINUS = '−';
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  var COLOUR = {
    '0,0': ['#fde68a', '#b45309'], '1,0': ['#5eead4', '#0f766e'], '2,0': ['#93c5fd', '#1d4ed8'],
    '0,1': ['#f9a8d4', '#be185d'], '1,1': ['#86efac', '#15803d'], '0,2': ['#c4b5fd', '#6d28d9'],
    '3,0': ['#fdba74', '#c2410c'], '4,0': ['#bef264', '#4d7c0f'], '5,0': ['#f0abfc', '#a21caf'], '6,0': ['#a5f3fc', '#0e7490']
  };
  var OTHER = ['#e2e8f0', '#475569'], NEG = ['#fca5a5', '#b91c1c'];

  function sup(n) { return String(n).split('').map(function (d) { return SUP[d]; }).join(''); }
  function clean(v) { return Math.abs(v) < 1e-9 ? 0 : +v.toFixed(9); }
  function yOf(t) { return t.y || 0; }
  function key(t) { return t.x + ',' + yOf(t); }
  function T(coef, x, y) { return { coef: coef, x: x || 0, y: y || 0 }; }
  /** |v| as text: 6 -> "6", 1.5 -> "3/2", 0.25 -> "1/4" (fractions up to /12), otherwise a decimal (comma in Vietnamese). */
  function num(v, lang) {
    v = Math.abs(v);
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    for (var d = 2; d <= 12; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return Math.round(v * d) + '/' + d;
    var s = String(+v.toFixed(3));
    return lang === 'en' ? s : s.replace('.', ',');
  }
  function varPart(t) {
    var y = yOf(t);
    return (t.x ? 'x' + (t.x > 1 ? sup(t.x) : '') : '') + (y ? 'y' + (y > 1 ? sup(y) : '') : '');
  }
  function body(t, lang) {
    var v = varPart(t), a = Math.abs(t.coef), n = num(a, lang);
    if (!v) return n;
    if (a === 1) return v;
    return (n.indexOf('/') >= 0 ? '(' + n + ')' : n) + v;
  }

  var model = {
    MINUS: MINUS,
    MAX_TERMS: 3,
    COEF_MIN: -9, COEF_MAX: 9,
    EXP_MAX: 3,
    XS: [2, 3, 4, 5],
    term: T,
    sup: sup,
    num: num,

    /** A single term with its own sign: { coef: -2, x: 1 } -> "−2x"; { coef: 1, x: 0 } -> "1". */
    formatTerm: function (t, lang) { return (t.coef < 0 ? MINUS : '') + body(t, lang); },
    /** Written form, terms in the order given; zero terms skipped; nothing left -> "0".
     *  [{coef:1,x:2},{coef:-5,x:1},{coef:6,x:0}] -> "x² − 5x + 6". */
    format: function (p, lang) {
      var out = '';
      (p || []).forEach(function (t) {
        if (!t.coef) return;
        if (!out) out = model.formatTerm(t, lang);
        else out += (t.coef < 0 ? ' ' + MINUS + ' ' : ' + ') + body(t, lang);
      });
      return out || '0';
    },
    /** The whole exercise written out: mul "(x + 2)(x + 3)" or "2x(x² − 3x + 1)", add "(…) + (…)", sub "(…) − (…)", div "(…) : 2x". */
    expr: function (mode, p, q, lang) {
      function br(r) { return r.filter(function (t) { return t.coef; }).length > 1 || (r[0] && r[0].coef < 0) ? '(' + model.format(r, lang) + ')' : model.format(r, lang); }
      function wrap(r) { return '(' + model.format(r, lang) + ')'; }
      if (mode === 'mul') return (p.length > 1 ? wrap(p) : br(p)) + wrap(q);
      if (mode === 'add') return wrap(p) + ' + ' + wrap(q);
      if (mode === 'sub') return wrap(p) + ' ' + MINUS + ' ' + wrap(q);
      return wrap(p) + ' : ' + br(q);
    },

    /** Like terms: same exponent of x AND of y (the coefficient does not matter). */
    like: function (a, b) { return a.x === b.x && yOf(a) === yOf(b); },
    /** Highest degree among the terms of the collected form; the zero polynomial has none (null). */
    degree: function (p) {
      var n = model.normalize(p);
      return n.length ? Math.max.apply(null, n.map(function (t) { return t.x + yOf(t); })) : null;
    },
    /** Collect like terms: add coefficients of terms with the same variable part, drop zeros,
     *  order by degree (high first), then by the exponent of x. New array; input untouched. */
    normalize: function (p) {
      var sum = {}, first = [];
      (p || []).forEach(function (t) {
        var k = key(t);
        if (!(k in sum)) { sum[k] = 0; first.push(t); }
        sum[k] += t.coef;
      });
      return first.map(function (t) { return T(clean(sum[key(t)]), t.x, yOf(t)); })
        .filter(function (t) { return t.coef !== 0; })
        .sort(function (a, b) { return (b.x + b.y) - (a.x + a.y) || b.x - a.x; });
    },
    /** −p: every term changes sign. */
    neg: function (p) { return (p || []).map(function (t) { return T(clean(-t.coef), t.x, yOf(t)); }); },
    /** p + q, collected. */
    add: function (p, q) { return model.normalize((p || []).concat(q || [])); },
    /** p − q = p + (−q), collected: EVERY term of q changes sign, not only the first. */
    sub: function (p, q) { return model.normalize((p || []).concat(model.neg(q))); },
    /** "Bỏ ngoặc": the terms of p, then the terms of q (signs flipped when op = 'sub'), before collecting.
     *  Each item: { coef, x, y, from: 'p' | 'q', flipped: true when its sign was changed }. */
    openBrackets: function (p, q, op) {
      var out = [];
      (p || []).forEach(function (t) { out.push({ coef: t.coef, x: t.x, y: yOf(t), from: 'p', flipped: false }); });
      (q || []).forEach(function (t) {
        var f = op === 'sub';
        out.push({ coef: f ? clean(-t.coef) : t.coef, x: t.x, y: yOf(t), from: 'q', flipped: f });
      });
      return out;
    },

    /** Monomial times monomial: multiply the coefficients, ADD the exponents (xᵐ · xⁿ = xᵐ⁺ⁿ). 2x · 3x² = 6x³. */
    mulMono: function (a, b) { return T(clean(a.coef * b.coef), a.x + b.x, yOf(a) + yOf(b)); },
    /** The multiplication grid: grid[i][j] = p[i] · q[j] (row = term of p, column = term of q). */
    grid: function (p, q) { return (p || []).map(function (a) { return (q || []).map(function (b) { return model.mulMono(a, b); }); }); },
    /** All products in reading order (row by row), before collecting: (x + 2)(x + 3) -> x², 3x, 2x, 6. */
    products: function (p, q) { return [].concat.apply([], model.grid(p, q)); },
    /** p · q: each term of p times each term of q, then collected. */
    mul: function (p, q) { return model.normalize(model.products(p, q)); },
    /** Grid cells grouped by like terms, in the order of the collected result:
     *  [{ x, y, cells: [[i, j], …], terms: [...], sum }] (sum = 0 means the group cancels out). */
    groups: function (p, q) {
      var g = model.grid(p, q), by = {}, list = [];
      g.forEach(function (row, i) {
        row.forEach(function (t, j) {
          var k = key(t);
          if (!by[k]) { by[k] = { x: t.x, y: yOf(t), cells: [], terms: [], sum: 0 }; list.push(by[k]); }
          by[k].cells.push([i, j]); by[k].terms.push(t); by[k].sum = clean(by[k].sum + t.coef);
        });
      });
      return list.sort(function (a, b) { return (b.x + b.y) - (a.x + a.y) || b.x - a.x; });
    },
    /** The collecting step written out: "x² + (3x + 2x) + 6". */
    groupedText: function (p, q, lang) {
      return model.groups(p, q).map(function (gr, i) {
        var s = gr.terms.length > 1 ? '(' + model.format(gr.terms, lang) + ')' : model.formatTerm(gr.terms[0], lang);
        if (i === 0) return s;
        if (gr.terms.length === 1 && gr.terms[0].coef < 0) return MINUS + ' ' + body(gr.terms[0], lang);
        return '+ ' + s;
      }).join(' ');
    },

    /** Monomial a is divisible by monomial b (b ≠ 0) when every variable of b is in a with an exponent not larger. */
    divides: function (a, b) { return b.coef !== 0 && b.x <= a.x && yOf(b) <= yOf(a); },
    /** a : b = (coefficient : coefficient) · x^(m − n) …; null when a is not divisible by b. 6x³ : 2x = 3x². */
    divTerm: function (a, b) { return model.divides(a, b) ? T(clean(a.coef / b.coef), a.x - b.x, yOf(a) - yOf(b)) : null; },
    /** Polynomial p divided by monomial m, term by term (p is collected first).
     *  -> { quotient: collected terms, or null when not exact; exact: every term divisible; parts: [{ term, q }] (q null = not divisible) }. */
    divMono: function (p, m) {
      var parts = model.normalize(p).map(function (t) { return { term: t, q: model.divTerm(t, m) }; });
      var exact = parts.every(function (r) { return r.q !== null; });
      return { quotient: exact ? model.normalize(parts.map(function (r) { return r.q; })) : null, exact: exact, parts: parts };
    },

    /** Value at numbers x, y. */
    evaluate: function (p, x, y) {
      var v = 0;
      (p || []).forEach(function (t) { v += t.coef * Math.pow(x, t.x) * Math.pow(y || 0, yOf(t)); });
      return clean(v);
    },

    /** Area model for p · q, only when every term is positive and of degree 0 or 1 in x alone (lengths must be positive).
     *  -> null, or { cols: lengths of q's terms, rows: lengths of p's terms, pieces: [{ i, j, x, y, w, h, term }] } in units
     *  for the given value of x: the term 3x is a side 3·x long, the term 2 a side 2 long. */
    areaParts: function (p, q, xv) {
      var ok = function (r) { return r.length && r.every(function (t) { return t.coef > 0 && !yOf(t) && t.x <= 1; }); };
      if (!ok(p || []) || !ok(q || [])) return null;
      var len = function (t) { return t.coef * (t.x ? xv : 1); };
      var cols = q.map(len), rows = p.map(len), pieces = [], y0 = 0;
      p.forEach(function (a, i) {
        var x0 = 0;
        q.forEach(function (b, j) {
          pieces.push({ i: i, j: j, x: x0, y: y0, w: cols[j], h: rows[i], term: model.mulMono(a, b) });
          x0 += cols[j];
        });
        y0 += rows[i];
      });
      return { cols: cols, rows: rows, width: cols.reduce(function (s, v) { return s + v; }, 0), height: rows.reduce(function (s, v) { return s + v; }, 0), pieces: pieces };
    },

    /** Fill and edge colour of a term: by variable part (like terms share a colour). signed: negatives are red. */
    colour: function (t, signed) { return signed && t.coef < 0 ? NEG : (COLOUR[key(t)] || OTHER); },
    /** Width in px of a term chip (font size 20 by default). */
    chipWidth: function (t, size) { size = size || 20; return Math.max(Math.round(size * 2.2), Math.round(14 + model.formatTerm(t).length * size * 0.6)); },
    /** A term chip as SVG: <rect class="chip k-<x>-<y> pos|neg"> + its label. opts: { size, signed (red when negative), ring (orange dashed ring: a flipped sign), h } */
    chip: function (t, px, py, opts) {
      opts = opts || {};
      var size = opts.size || 20, w = model.chipWidth(t, size), h = opts.h || Math.round(size * 1.9), c = model.colour(t, opts.signed);
      var s = '<rect class="chip k-' + t.x + '-' + yOf(t) + (t.coef < 0 ? ' neg' : ' pos') + (opts.ring ? ' flipped' : '') + '" x="' + px + '" y="' + py + '" width="' + w + '" height="' + h +
        '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>';
      if (opts.ring) s += '<rect x="' + (px - 4) + '" y="' + (py - 4) + '" width="' + (w + 8) + '" height="' + (h + 8) + '" rx="12" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4"/>';
      s += '<text x="' + (px + w / 2) + '" y="' + (py + h / 2 + size * 0.36).toFixed(1) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' +
        (opts.signed && t.coef < 0 ? '#7f1d1d' : '#1e293b') + '">' + model.formatTerm(t) + '</text>';
      return s;
    },

    /** Ready-made exercises for each mode (buttons in the widget). */
    PRESETS: {
      mul: [
        { p: [T(1, 1), T(2, 0)], q: [T(1, 1), T(3, 0)] },               // (x + 2)(x + 3) = x² + 5x + 6
        { p: [T(1, 1)], q: [T(1, 1), T(3, 0)] },                         // x(x + 3) = x² + 3x
        { p: [T(2, 1)], q: [T(1, 2), T(-3, 1), T(1, 0)] },               // 2x(x² − 3x + 1) = 2x³ − 6x² + 2x
        { p: [T(1, 1), T(-1, 0)], q: [T(1, 1), T(4, 0)] },               // (x − 1)(x + 4) = x² + 3x − 4
        { p: [T(2, 1), T(-1, 0)], q: [T(1, 1), T(3, 0)] },               // (2x − 1)(x + 3) = 2x² + 5x − 3
        { p: [T(1, 1), T(1, 0)], q: [T(1, 2), T(-1, 1), T(1, 0)] }       // (x + 1)(x² − x + 1) = x³ + 1
      ],
      add: [
        { p: [T(1, 2), T(2, 1)], q: [T(1, 2), T(-1, 1)] },               // (x² + 2x) + (x² − x) = 2x² + x
        { p: [T(2, 2), T(-3, 1), T(1, 0)], q: [T(1, 2), T(3, 1), T(-4, 0)] }   // = 3x² − 3
      ],
      sub: [
        { p: [T(3, 2), T(2, 1), T(-1, 0)], q: [T(1, 2), T(-2, 1), T(1, 0)] },  // = 2x² + 4x − 2
        { p: [T(4, 1), T(5, 0)], q: [T(1, 1), T(-3, 0)] },               // (4x + 5) − (x − 3) = 3x + 8
        { p: [T(1, 2), T(1, 1)], q: [T(1, 2), T(-1, 1)] }                // (x² + x) − (x² − x) = 2x
      ],
      div: [
        { p: [T(8, 3), T(-6, 2), T(4, 1)], q: [T(2, 1)] },               // : 2x = 4x² − 3x + 2
        { p: [T(8, 2), T(4, 1)], q: [T(2, 1)] },                         // : 2x = 4x + 2
        { p: [T(8, 3), T(-6, 1)], q: [T(2, 1)] },                        // : 2x = 4x² − 3
        { p: [T(1, 3), T(2, 2), T(5, 0)], q: [T(1, 2)] }                 // : x²  not exact (5 has no x)
      ]
    }
  };

  /* ---------------------------------------------------------------- widget ---------------------------------------------------------------- */
  function mulGrid(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', ORANGE = '#f59e0b';
    var W = 360;
    var st = { mode: 'mul', preset: 0, p: [], q: [], sel: { which: 'p', i: 0 }, filled: 0, collected: false, opened: false, divided: 0, xv: 3, done: {} };
    function same(s) { return { vi: s, en: s }; }
    function copy(r) { return r.map(function (t) { return T(t.coef, t.x, t.y); }); }
    function load(mode, i) {
      var pr = model.PRESETS[mode][i];
      st.mode = mode; st.preset = i; st.p = copy(pr.p); st.q = copy(pr.q); st.sel = { which: 'p', i: 0 }; reset();
    }
    function reset() { st.filled = 0; st.collected = false; st.opened = false; st.divided = 0; }

    KL.ui.addStyle('m8-poly-ops', '.po8 .wk-seg button,.po8 .wk-btn{min-height:46px;min-width:46px}' +
      '.po8-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.po8-svg{background:#fff;border:2px solid #e2e8f0;border-radius:14px;margin-top:.5rem}' +
      '.po8 .wk-btn:disabled,.po8 .wk-seg button:disabled{opacity:.35;cursor:not-allowed}' +
      '.po8-terms button{font-size:1.05rem}.po8 [hidden]{display:none}.po8 .wk-readout{flex-direction:column;align-items:flex-start}' +
      '.po8-big{font-size:1.08rem}');
    var wrap = h('div.po8');
    host.appendChild(wrap);

    /* ---------- controls ---------- */
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options().forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); render(); } }, bi(o.label)));
        });
      }
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }
    var MODES = [
      { value: 'mul', label: { vi: 'Nhân', en: 'Multiply' } }, { value: 'add', label: { vi: 'Cộng', en: 'Add' } },
      { value: 'sub', label: { vi: 'Trừ', en: 'Subtract' } }, { value: 'div', label: { vi: 'Chia cho đơn thức', en: 'Divide by a monomial' } }
    ];
    var modeSeg = seg({ vi: 'Phép tính', en: 'Operation' }, function () { return MODES; }, function () { return st.mode; }, function (v) { load(v, 0); }, 'mode');
    var presetSeg = seg({ vi: 'Bài có sẵn', en: 'Ready-made examples' }, function () {
      return model.PRESETS[st.mode].map(function (pr, i) { return { value: i, label: { vi: model.expr(st.mode, pr.p, pr.q), en: model.expr(st.mode, pr.p, pr.q, 'en') } }; });
    }, function () { return st.preset; }, function (v) { load(st.mode, v); }, 'preset');
    wrap.appendChild(h('div.wk-controls', null, [modeSeg]));
    wrap.appendChild(h('div.po8-row', null, [presetSeg]));

    /* term editor: tap a term of A or B, then change its coefficient or exponent */
    var termsA = h('div.wk-seg.po8-terms', { role: 'group', 'data-role': 'terms-p' });
    var termsB = h('div.wk-seg.po8-terms', { role: 'group', 'data-role': 'terms-q' });
    var labelA = h('span.wk-label'), labelB = h('span.wk-label');
    function editBtn(role, text, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { fn(); edited(); } }, bi(text)); }
    function cur() { return st[st.sel.which][st.sel.i]; }
    function list() { return st[st.sel.which]; }
    var bCoefDown = editBtn('coef-down', { vi: 'Hệ số −1', en: 'Coefficient −1' }, function () { var t = cur(); t.coef = t.coef - 1 === 0 ? -1 : Math.max(model.COEF_MIN, t.coef - 1); });
    var bCoefUp = editBtn('coef-up', { vi: 'Hệ số +1', en: 'Coefficient +1' }, function () { var t = cur(); t.coef = t.coef + 1 === 0 ? 1 : Math.min(model.COEF_MAX, t.coef + 1); });
    var bExpDown = editBtn('exp-down', { vi: 'Số mũ −1', en: 'Exponent −1' }, function () { var t = cur(); t.x = Math.max(0, t.x - 1); });
    var bExpUp = editBtn('exp-up', { vi: 'Số mũ +1', en: 'Exponent +1' }, function () { var t = cur(); t.x = Math.min(model.EXP_MAX, t.x + 1); });
    var bDel = editBtn('del-term', { vi: 'Bỏ hạng tử', en: 'Remove term' }, function () { list().splice(st.sel.i, 1); st.sel.i = Math.max(0, st.sel.i - 1); });
    var bAdd = editBtn('add-term', { vi: 'Thêm hạng tử', en: 'Add a term' }, function () { list().push(T(1, 0)); st.sel.i = list().length - 1; });
    function edited() { st.preset = -1; reset(); render(); }
    wrap.appendChild(h('div.po8-row', null, [h('div.wk-group', null, [labelA, termsA]), h('div.wk-group', null, [labelB, termsB])]));
    wrap.appendChild(h('div.po8-row', null, [h('div.wk-group', null, [bi({ vi: 'Sửa hạng tử đang chọn', en: 'Change the chosen term' }, 'span', 'wk-label'),
      h('div.wk-seg', { 'data-role': 'edit' }, [bCoefDown, bCoefUp, bExpDown, bExpUp, bDel, bAdd])])]));

    /* pictures */
    var svg = S.create(W, 200, { class: 'po8-svg', alt: { vi: 'Hình của phép tính: lưới nhân, các thẻ hạng tử hoặc từng bước chia', en: 'Picture of the operation: multiplication grid, term chips or each division step' } });
    var area = S.create(W, 200, { class: 'po8-svg', alt: { vi: 'Hình chữ nhật vẽ đúng tỉ lệ với x đã chọn, mỗi mảnh là một tích', en: 'A rectangle drawn to scale for the chosen x; each piece is one product' } });
    wrap.appendChild(svg);

    /* action buttons */
    var actions = h('div.wk-seg', { 'data-role': 'actions' });
    function act(role, text, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { fn(); render(); } }, bi(text)); }
    var aStep = act('step', { vi: 'Nhân một ô', en: 'Fill one cell' }, function () { st.filled = Math.min(st.filled + 1, total()); });
    var aFill = act('fill', { vi: 'Điền hết', en: 'Fill all' }, function () { st.filled = total(); });
    var aOpen = act('open', { vi: 'Bỏ ngoặc', en: 'Remove brackets' }, function () { st.opened = true; });
    var aDivStep = act('div-step', { vi: 'Chia tiếp', en: 'Divide next term' }, function () { st.divided = Math.min(st.divided + 1, divRows().length); });
    var aDivAll = act('div-all', { vi: 'Chia mọi hạng tử', en: 'Divide every term' }, function () { st.divided = divRows().length; });
    var aCollect = act('collect', { vi: 'Thu gọn', en: 'Collect like terms' }, function () { st.collected = true; });
    var aReset = act('reset', { vi: 'Làm lại', en: 'Start again' }, function () { reset(); });
    [aStep, aFill, aOpen, aDivStep, aDivAll, aCollect, aReset].forEach(function (b) { actions.appendChild(b); });
    wrap.appendChild(h('div.po8-row', null, [h('div.wk-group', null, [bi({ vi: 'Làm từng bước', en: 'Step by step' }, 'span', 'wk-label'), actions])]));

    var xSeg = seg({ vi: 'Thử với x =', en: 'Try x =' }, function () { return model.XS.map(function (v) { return { value: v, label: same(String(v)) }; }); },
      function () { return st.xv; }, function (v) { st.xv = v; }, 'xval');
    wrap.appendChild(h('div.po8-row', null, [xSeg]));
    wrap.appendChild(area);

    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function total() { return st.p.length * st.q.length; }
    function divRows() { return model.divMono(st.p, st.q[0]).parts; }

    /* ---------- drawing helpers (SVG strings) ---------- */
    function txt(x, y, s, fill, size, anchor) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (fill || INK) +
        '" stroke="#fff" stroke-width="4" paint-order="stroke">' + s + '</text>';
    }
    function cross(x, y) { return '<path d="M' + x + ',' + y + ' l18,18 M' + (x + 18) + ',' + y + ' l-18,18" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>'; }
    function tick(x, y) { return '<path d="M' + x + ',' + (y + 9) + ' l7,8 l14,-18" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
    /* a row of items { w, svg(x, y) } laid left to right, wrapping at the width */
    function flow(items, y0, rowH) {
      var x = 10, y = y0, s = '';
      items.forEach(function (it) {
        if (it.br || (x + it.w > W - 10 && x > 10)) { x = 10; y += rowH; if (it.br) return; }
        s += it.svg(x, y); x += it.w + 6;
      });
      return { svg: s, bottom: y + rowH };
    }
    function chipItem(t, opts) { return { w: model.chipWidth(t), svg: function (x, y) { return model.chip(t, x, y + 4, opts); } }; }
    function symItem(s, fill) { var w = s.length > 1 ? 14 * s.length : 18; return { w: w, svg: function (x, y) { return txt(x + w / 2, y + 30, s, fill || INK, 24); } }; }

    function drawMul() {
      var nq = st.q.length, np = st.p.length, hw = 80, cw = Math.min(92, Math.floor((W - 16 - hw) / nq)), hh = 48, ch = 52;
      var x0 = Math.round((W - hw - nq * cw) / 2), y0 = 8, g = model.grid(st.p, st.q), s = '', n = 0;
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + hw + '" height="' + hh + '" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' + txt(x0 + hw / 2, y0 + 32, '×', MUTED, 26);
      st.q.forEach(function (t, j) {
        var cx = x0 + hw + j * cw;
        s += '<rect x="' + cx + '" y="' + y0 + '" width="' + cw + '" height="' + hh + '" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>';
        s += model.chip(t, Math.round(cx + (cw - model.chipWidth(t)) / 2), y0 + 5);
      });
      st.p.forEach(function (t, i) {
        var cy = y0 + hh + i * ch;
        s += '<rect x="' + x0 + '" y="' + cy + '" width="' + hw + '" height="' + ch + '" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>';
        s += model.chip(t, Math.round(x0 + (hw - model.chipWidth(t)) / 2), cy + 7);
        st.q.forEach(function (u, j) {
          var cx = x0 + hw + j * cw, pr = g[i][j], c = model.colour(pr), on = n < st.filled, next = n === st.filled && !st.collected;
          s += '<rect class="cell' + (on ? ' on k-' + pr.x + '-' + pr.y : '') + '" x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="' + (on ? c[0] : '#fff') +
            '" stroke="' + (next ? ORANGE : on ? c[1] : '#cbd5e1') + '" stroke-width="' + (next ? 4 : 1.5) + '"' + (on ? '' : ' stroke-dasharray="5 4"') + '/>';
          s += on ? txt(cx + cw / 2, cy + 34, model.formatTerm(pr), pr.coef < 0 ? '#7f1d1d' : INK, 21) : txt(cx + cw / 2, cy + 34, '?', '#cbd5e1', 21);
          n++;
        });
      });
      var bottom = y0 + hh + np * ch + 10;
      if (st.collected) {
        var items = [symItem('=')].concat(model.mul(st.p, st.q).map(function (t) { return chipItem(t); }));
        if (items.length === 1) items.push(symItem('0'));
        var f = flow(items, bottom, 50);
        s += f.svg; bottom = f.bottom + 4;
      }
      return { svg: s, height: bottom };
    }

    function drawAddSub() {
      var op = st.mode === 'sub' ? MINUS : '+', items = [symItem('(')];
      st.p.forEach(function (t) { items.push(chipItem(t, { signed: true })); });
      items.push(symItem(')'), symItem(op, st.mode === 'sub' ? RED : INK), symItem('('));
      st.q.forEach(function (t) { items.push(chipItem(t, { signed: true })); });
      items.push(symItem(')'));
      if (st.opened) {
        items.push({ br: true }, symItem('='));
        model.openBrackets(st.p, st.q, st.mode).forEach(function (t) { items.push(chipItem(t, { signed: true, ring: t.flipped })); });
      }
      if (st.collected) {
        items.push({ br: true }, symItem('='));
        var r = st.mode === 'sub' ? model.sub(st.p, st.q) : model.add(st.p, st.q);
        if (!r.length) items.push(symItem('0'));
        r.forEach(function (t) { items.push(chipItem(t, { signed: true })); });
      }
      var f = flow(items, 8, 56);
      return { svg: f.svg, height: f.bottom + 6 };
    }

    function drawDiv() {
      var m = st.q[0], rows = divRows(), s = '', y = 10, rh = 52;
      rows.forEach(function (r, i) {
        var x = 12;
        s += model.chip(r.term, x, y); x += model.chipWidth(r.term) + 8;
        s += txt(x + 8, y + 26, ':', INK, 24); x += 22;
        s += model.chip(m, x, y); x += model.chipWidth(m) + 8;
        s += txt(x + 10, y + 26, '=', INK, 24); x += 28;
        if (i < st.divided) {
          if (r.q) { s += model.chip(r.q, x, y); s += tick(x + model.chipWidth(r.q) + 10, y + 6); }
          else s += cross(x + 4, y + 10);
        } else s += txt(x + 14, y + 27, '?', '#cbd5e1', 24);
        y += rh;
      });
      return { svg: s, height: y + 6 };
    }

    function drawArea() {
      var ap = st.mode === 'mul' ? model.areaParts(st.p, st.q, st.xv) : null;
      area.style.display = ap ? '' : 'none';
      if (!ap) { area.innerHTML = ''; return; }
      var big = Math.max(ap.width, ap.height), u = Math.max(4, Math.min(26, Math.floor(260 / big))), X0 = 56, Y0 = 40, s = '';
      ap.pieces.forEach(function (pc) {
        var c = model.colour(pc.term), x = X0 + pc.x * u, y = Y0 + pc.y * u, w = pc.w * u, hh = pc.h * u, i;
        s += '<rect class="piece k-' + pc.term.x + '-' + pc.term.y + '" data-w="' + pc.w + '" data-h="' + pc.h + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>';
        if (u >= 8) {
          for (i = 1; i < pc.w; i++) s += '<line x1="' + (x + i * u) + '" y1="' + y + '" x2="' + (x + i * u) + '" y2="' + (y + hh) + '" stroke="' + c[1] + '" stroke-opacity="0.35" stroke-width="1"/>';
          for (i = 1; i < pc.h; i++) s += '<line x1="' + x + '" y1="' + (y + i * u) + '" x2="' + (x + w) + '" y2="' + (y + i * u) + '" stroke="' + c[1] + '" stroke-opacity="0.35" stroke-width="1"/>';
        }
        var lab = model.formatTerm(pc.term);
        if (w >= lab.length * 11 + 8 && hh >= 26) s += txt(x + w / 2, y + hh / 2 + 7, lab, INK, 19);
      });
      var x = X0;
      st.q.forEach(function (t, j) {
        var w = ap.cols[j] * u;
        s += '<line x1="' + (x + 3) + '" y1="' + (Y0 - 10) + '" x2="' + (x + w - 3) + '" y2="' + (Y0 - 10) + '" stroke="' + model.colour(t)[1] + '" stroke-width="3" stroke-linecap="round"/>';
        if (w >= 22) s += txt(x + w / 2, Y0 - 16, model.formatTerm(t), model.colour(t)[1], 18);
        x += w;
      });
      var y = Y0;
      st.p.forEach(function (t, i) {
        var hh = ap.rows[i] * u;
        s += '<line x1="' + (X0 - 10) + '" y1="' + (y + 3) + '" x2="' + (X0 - 10) + '" y2="' + (y + hh - 3) + '" stroke="' + model.colour(t)[1] + '" stroke-width="3" stroke-linecap="round"/>';
        if (hh >= 20) s += txt(X0 - 16, y + hh / 2 + 7, model.formatTerm(t), model.colour(t)[1], 18, 'end');
        y += hh;
      });
      area.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.ceil(Y0 + ap.height * u + 12));
      area.innerHTML = s;
    }

    /* ---------- text under the picture ---------- */
    function values(lines) { KL.ui.clear(out); lines.forEach(function (v) { out.appendChild(bi(v, 'span', 'wk-value po8-big')); }); }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }
    function both(fn) { return { vi: fn('vi'), en: fn('en') }; }
    function n(v, lang) { return (v < 0 ? MINUS : '') + num(v, lang); }

    function textMul() {
      var A = st.p, B = st.q, lines = [both(function (l) { return model.expr('mul', A, B, l); })], prods = model.products(A, B), tot = total();
      if (st.filled) lines.push(both(function (l) { return '= ' + model.format(prods.slice(0, st.filled), l) + (st.filled < tot ? ' + …' : ''); }));
      if (st.collected) lines.push(both(function (l) { return '= ' + model.groupedText(A, B, l) + ' = ' + model.format(model.mul(A, B), l); }));
      var a = model.evaluate(A, st.xv), b = model.evaluate(B, st.xv), r = model.evaluate(model.mul(A, B), st.xv);
      lines.push(both(function (l) {
        return (l === 'en' ? 'Check at x = ' : 'Thử x = ') + st.xv + ': ' + n(a, l) + ' · ' + n(b, l) + ' = ' + n(a * b, l) +
          (st.collected ? (l === 'en' ? '; the result gives ' : '; kết quả thu gọn cũng ra ') + n(r, l) : '');
      }));
      values(lines);
      var m;
      if (!st.filled) m = { vi: 'Bấm Nhân một ô. Mỗi hạng tử của A (cột trái) nhân với mỗi hạng tử của B (hàng trên). Lưới này có ' + tot + ' ô.', en: 'Press Fill one cell. Each term of A (left) times each term of B (top). This grid has ' + tot + ' cells.' };
      else if (st.filled < tot) {
        var i = Math.floor((st.filled - 1) / B.length), j = (st.filled - 1) % B.length, a1 = A[i], b1 = B[j], pr = model.mulMono(a1, b1);
        var ex = a1.x && b1.x ? { vi: ' (cộng số mũ: ' + a1.x + ' + ' + b1.x + ' = ' + pr.x + ')', en: ' (add the exponents: ' + a1.x + ' + ' + b1.x + ' = ' + pr.x + ')' } : { vi: '', en: '' };
        m = { vi: 'Ô vừa điền: ' + model.formatTerm(a1) + ' · ' + model.formatTerm(b1) + ' = ' + model.formatTerm(pr) + ex.vi + '. Còn ' + (tot - st.filled) + ' ô.',
          en: 'New cell: ' + model.formatTerm(a1, 'en') + ' · ' + model.formatTerm(b1, 'en') + ' = ' + model.formatTerm(pr, 'en') + ex.en + '. ' + (tot - st.filled) + ' cells left.' };
      } else if (!st.collected) m = { vi: 'Đủ ' + tot + ' tích. Ô cùng màu là hạng tử đồng dạng. Bấm Thu gọn để gom chúng.', en: 'All ' + tot + ' products are in. Cells of the same colour are like terms. Press Collect.' };
      else {
        var gs = model.groups(A, B).filter(function (gr) { return gr.cells.length > 1; });
        m = gs.length ? { vi: 'Các ô cùng màu đã gộp: ' + gs.map(function (gr) { return model.format(gr.terms) + ' = ' + model.format([T(gr.sum, gr.x, gr.y)]) + (gr.sum ? '' : ' (khử nhau)'); }).join('; ') + '.',
          en: 'Same-colour cells combined: ' + gs.map(function (gr) { return model.format(gr.terms, 'en') + ' = ' + model.format([T(gr.sum, gr.x, gr.y)], 'en') + (gr.sum ? '' : ' (they cancel)'); }).join('; ') + '.' }
          : { vi: 'Không có ô nào cùng màu, nên kết quả giữ đủ ' + tot + ' hạng tử.', en: 'No two cells share a colour, so the result keeps all ' + tot + ' terms.' };
      }
      say(m);
      if (!st.done.cross && st.filled === tot && A.length >= 2 && B.length >= 2) { st.done.cross = true; ctx.done('cross'); }
      if (!st.done.collect && st.collected && model.groups(A, B).some(function (gr) { return gr.cells.length > 1; })) { st.done.collect = true; ctx.done('collect'); }
    }

    function textAddSub() {
      var A = st.p, B = st.q, sub = st.mode === 'sub', lines = [both(function (l) { return model.expr(st.mode, A, B, l); })];
      if (st.opened) lines.push(both(function (l) { return '= ' + model.format(model.openBrackets(A, B, st.mode), l); }));
      if (st.collected) lines.push(both(function (l) { return '= ' + model.format(sub ? model.sub(A, B) : model.add(A, B), l); }));
      values(lines);
      var k = B.length, m;
      if (!st.opened) m = sub ? { vi: 'Bấm Bỏ ngoặc. Trước ngoặc thứ hai là dấu trừ nên cả ' + k + ' thẻ trong ngoặc đều phải lật mặt (đổi dấu).', en: 'Press Remove brackets. A minus sign stands before the second bracket, so all ' + k + ' tiles inside must turn over (change sign).' }
        : { vi: 'Bấm Bỏ ngoặc. Trước ngoặc là dấu cộng nên mọi hạng tử giữ nguyên dấu.', en: 'Press Remove brackets. A plus sign stands before the bracket, so every term keeps its sign.' };
      else if (!st.collected) m = sub ? { vi: 'Cả ' + k + ' hạng tử của B đã đổi dấu (vòng cam), không chỉ hạng tử đầu. Bấm Thu gọn.', en: 'All ' + k + ' terms of B changed sign (orange rings), not just the first. Press Collect.' }
        : { vi: 'Bỏ ngoặc xong, các dấu giữ nguyên. Bấm Thu gọn để gom hạng tử đồng dạng.', en: 'Brackets gone, signs unchanged. Press Collect to gather like terms.' };
      else m = { vi: 'Gom các hạng tử đồng dạng là xong. Thẻ thường và thẻ đỏ cùng loại thì khử nhau.', en: 'Gather the like terms and you are done. A tile and a red tile of the same kind cancel.' };
      say(m);
      if (!st.done.flip && sub && st.opened && B.filter(function (t) { return t.coef; }).length >= 2) { st.done.flip = true; ctx.done('flip'); }
    }

    function textDiv() {
      var A = st.p, m = st.q[0], d = model.divMono(A, m), rows = d.parts, lines = [both(function (l) { return model.expr('div', A, st.q, l); })];
      if (st.divided === rows.length && d.exact) {
        lines.push(both(function (l) { return '= ' + model.format(d.quotient, l); }));
        lines.push(both(function (l) { return (l === 'en' ? 'Check: ' : 'Thử lại: ') + model.formatTerm(m, l) + ' · (' + model.format(d.quotient, l) + ') = ' + model.format(model.mul([m], d.quotient), l); }));
      }
      values(lines);
      var msgv;
      if (!st.divided) msgv = { vi: 'Bấm Chia tiếp để chia từng hạng tử của A cho B, nhớ chia hệ số rồi trừ số mũ.', en: 'Press Divide next term. Each term of A is divided by B: divide the coefficients, subtract the exponents.' };
      else {
        var r = rows[st.divided - 1];
        if (st.divided === rows.length) {
          msgv = d.exact ? { vi: 'Mọi hạng tử đều chia hết cho ' + model.formatTerm(m) + ', nên A chia hết cho B. Nhân lại để thử: ra đúng A.', en: 'Every term is divisible by ' + model.formatTerm(m, 'en') + ', so A is divisible by B. Multiply back to check: you get A.' }
            : { vi: 'Có hạng tử không chia hết cho ' + model.formatTerm(m) + ' (dấu gạch đỏ), nên A không chia hết cho B.', en: 'A term is not divisible by ' + model.formatTerm(m, 'en') + ' (red cross), so A is not divisible by B.' };
        } else if (r.q) msgv = { vi: model.formatTerm(r.term) + ' : ' + model.formatTerm(m) + ' = ' + model.formatTerm(r.q) + '. Hệ số ' + n(r.term.coef) + ' : ' + n(m.coef) + ', số mũ ' + r.term.x + ' − ' + m.x + ' = ' + r.q.x + '.',
          en: model.formatTerm(r.term, 'en') + ' : ' + model.formatTerm(m, 'en') + ' = ' + model.formatTerm(r.q, 'en') + '. Coefficients ' + n(r.term.coef, 'en') + ' : ' + n(m.coef, 'en') + ', exponents ' + r.term.x + ' − ' + m.x + ' = ' + r.q.x + '.' };
        else msgv = { vi: model.formatTerm(r.term) + ' không chia hết cho ' + model.formatTerm(m) + ': số mũ của x là ' + r.term.x + ', nhỏ hơn ' + m.x + '.', en: model.formatTerm(r.term, 'en') + ' is not divisible by ' + model.formatTerm(m, 'en') + ': its exponent of x is ' + r.term.x + ', less than ' + m.x + '.' };
      }
      say(msgv);
      if (!st.done.divide && st.divided === rows.length && !d.exact) { st.done.divide = true; ctx.done('divide'); }
    }

    /* ---------- render everything ---------- */
    function drawTerms(box, which) {
      KL.ui.clear(box);
      st[which].forEach(function (t, i) {
        box.appendChild(h('button', { type: 'button', 'data-role': 'term', 'data-which': which, 'data-i': String(i),
          'aria-pressed': st.sel.which === which && st.sel.i === i ? 'true' : 'false',
          onclick: function () { st.sel = { which: which, i: i }; render(); }, text: model.formatTerm(t) }));
      });
    }
    function render() {
      var mode = st.mode, div = mode === 'div', maxB = div ? 1 : model.MAX_TERMS;
      if (st.sel.i >= st[st.sel.which].length) st.sel.i = st[st.sel.which].length - 1;
      modeSeg.redraw(); presetSeg.redraw(); xSeg.redraw();
      KL.ui.clear(labelA).appendChild(bi({ vi: div ? 'Đa thức A (bị chia)' : 'Đa thức A', en: div ? 'Polynomial A (to divide)' : 'Polynomial A' }));
      KL.ui.clear(labelB).appendChild(bi(div ? { vi: 'Đơn thức B (chia)', en: 'Monomial B (divisor)' } : { vi: 'Đa thức B', en: 'Polynomial B' }));
      drawTerms(termsA, 'p'); drawTerms(termsB, 'q');
      var L = list(), t = cur();
      bCoefDown.disabled = t.coef <= model.COEF_MIN; bCoefUp.disabled = t.coef >= model.COEF_MAX;
      bExpDown.disabled = t.x <= 0; bExpUp.disabled = t.x >= model.EXP_MAX;
      bDel.disabled = L.length <= 1;
      bAdd.disabled = L.length >= (st.sel.which === 'q' ? maxB : model.MAX_TERMS);
      [aStep, aFill].forEach(function (b) { b.hidden = mode !== 'mul'; });
      aStep.disabled = aFill.disabled = st.filled >= total();
      aOpen.hidden = !(mode === 'add' || mode === 'sub'); aOpen.disabled = st.opened;
      aDivStep.hidden = aDivAll.hidden = !div; aDivStep.disabled = aDivAll.disabled = st.divided >= divRows().length;
      aCollect.hidden = div;
      aCollect.disabled = st.collected || (mode === 'mul' ? st.filled < total() : !st.opened);
      xSeg.hidden = mode !== 'mul';
      var d = mode === 'mul' ? drawMul() : div ? drawDiv() : drawAddSub();
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.max(80, Math.ceil(d.height)));
      svg.innerHTML = d.svg;
      drawArea();
      if (mode === 'mul') textMul(); else if (div) textDiv(); else textAddSub();
    }

    load('mul', 0);
    render();
    return { destroy: function () {} };
  }
  mulGrid.model = model;

  KL.registerWidget('m8-poly-ops/mul-grid', mulGrid);
})(typeof window !== 'undefined' ? window : globalThis);
