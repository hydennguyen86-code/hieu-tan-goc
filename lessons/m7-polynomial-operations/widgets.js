/* [Qoder-dot10] m7-polynomial-operations widgets: "poly-ops" = a workbench for cộng / trừ / nhân đa thức một biến
 * (Toán 7 tập hai, Bài 26–27, Kết nối tri thức) + a panel that puts the SAME number in for x on both sides.
 * Pure model: KL.widgets['m7-polynomial-operations/poly-ops'].model — no DOM, unit-testable (docs/spec-lop7/…).
 *
 * A polynomial is an array of coefficients ASCENDING by degree: 2x + 5 -> [5, 2]; 3x − 2x³ + 1 -> [1, 3, 0, −2].
 * Every model function returns a NEW trimmed array (trailing zeros dropped) and never edits its arguments.
 * clean() removes floating point noise (|v| < 1e-9 -> 0), so the decimal coefficients the SGK uses (0,5; −2,5)
 * never leave 1e-17 behind.
 * Area-model cells are drawn to scale: the side "x" is RATIO = 2.6 unit squares long, "1" is one square, so the
 * cell for 3x really is 3 × 2.6 = 7.8 unit squares of area and the cell for 6 really is 6.
 * Worded instructions live in HTML (wk-msg / wk-value / wk-label); the 640-wide SVG carries formulas only, size ≥ 28.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MINUS = '−';                       // the true minus sign (U+2212), never a hyphen
  var RATIO = 2.6;                       // side "x" is 2.6 unit squares (same ratio as the m7-polynomial tiles)
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };

  function sup(n) { return String(n).split('').map(function (d) { return SUP[d]; }).join(''); }
  function clean(v) { var a = Math.abs(v) < 1e-9 ? 0 : +v.toFixed(9); return a === 0 ? 0 : a; }
  /** 0.5 -> "0,5" in Vietnamese, "0.5" in English; negatives with the real minus sign. */
  function num(v, lang) {
    var s = String(Math.abs(clean(v)));
    if (lang !== 'en') s = s.replace('.', ',');
    return (v < 0 ? MINUS : '') + s;
  }
  function power(e) { return e === 0 ? '' : 'x' + (e > 1 ? sup(e) : ''); }
  /** parts: [{ neg, body }] -> "a − b + c". */
  function join(parts) {
    var out = '';
    parts.forEach(function (p) {
      if (!out) out = (p.neg ? MINUS : '') + p.body;
      else out += (p.neg ? ' ' + MINUS + ' ' : ' + ') + p.body;
    });
    return out || '0';
  }
  function trim(P) {
    var q = (P || []).map(clean);
    while (q.length && q[q.length - 1] === 0) q.pop();
    return q;
  }
  /** one term -> "−2x³" (e is the degree, c the coefficient). */
  function termText(c, e, lang) {
    if (clean(c) === 0) return '';
    var a = Math.abs(c);
    return (c < 0 ? MINUS : '') + ((a === 1 && e > 0) ? '' : num(a, lang)) + power(e);
  }
  /** a number put in for x: negative values keep their brackets. */
  function xNum(x, lang) { return x < 0 ? '(' + num(x, lang) + ')' : num(x, lang); }

  var model = {
    MINUS: MINUS,
    RATIO: RATIO,
    SUP: SUP,
    /** The zero polynomial is the empty array; it has no degree. */
    ZERO: [],
    /** Preset polynomials shared by the lesson, the spec and the widget (docs/spec-lop7/m7-polynomial-operations.md §3). */
    POLYS: [
      { id: 'A', coeffs: [5, 2] },                 // 2x + 5
      { id: 'B', coeffs: [-3, 1] },                // x − 3
      { id: 'P', coeffs: [-2, 3, 1] },             // x² + 3x − 2
      { id: 'Q', coeffs: [4, 5, -1] },             // −x² + 5x + 4
      { id: 'E', coeffs: [1, 3, 0, -2] },          // −2x³ + 3x + 1  (khuyết x²)
      { id: 'S', coeffs: [-4, 2, -1] },            // −x² + 2x − 4
      { id: 'M', coeffs: [2, 1] },                 // x + 2
      { id: 'N', coeffs: [-3, 1] },                // x − 3
      { id: 'U', coeffs: [3, 1] },                 // x + 3
      { id: 'D', coeffs: [4, -5, 2] },             // 2x² − 5x + 4
      { id: 'L', coeffs: [0, 3] },                 // 3x
      { id: 'F', coeffs: [1, 5] },                 // 5x + 1   (explore subtract pair, kept apart from the questions)
      { id: 'G', coeffs: [-4, 2] },                // 2x − 4
      { id: 'H', coeffs: [5, 1] },                 // x + 5    (explore multiply pair)
      { id: 'K', coeffs: [-1, 1] }                 // x − 1
    ],
    /** The subtract pair the widget opens with: (5x + 1) − (2x − 4) = 3x + 5, and the trap answer 3x − 3.
     *  Different numbers from the lesson questions, so exploring does not hand out their answers. */
    HOOK: { A: [1, 5], B: [-4, 2], sum: [-3, 7], diff: [5, 3], wrongDiff: [-3, 3] },
    /** The multiply pair the widget opens with: (x + 5)(x − 1) = x² + 4x − 5; at x = 5 both sides are 40. */
    PRODUCT: { M: [5, 1], N: [-1, 1], ok: [-5, 4, 1], noCross: [-5, 0, 1] },
    /** Values offered in the check panel (integers so the hand arithmetic stays easy). */
    XS: [-3, -2, -1, 0, 1, 2, 3, 5],

    /** [{c, e}, …] -> coefficient array. Same-degree terms add, zero coefficients vanish. */
    fromTerms: function (terms) {
      var out = [];
      (terms || []).forEach(function (t) {
        if (!t || !isFinite(t.e) || t.e < 0 || Math.floor(t.e) !== t.e || !isFinite(t.c)) return;
        out[t.e] = clean((out[t.e] || 0) + t.c);
      });
      return trim(out);
    },
    /** Coefficient array -> [{c, e}, …] HIGHEST power first (the collected form the SGK writes). */
    termList: function (P) {
      var t = trim(P), out = [];
      for (var e = t.length - 1; e >= 0; e--) if (t[e]) out.push({ c: t[e], e: e });
      return out;
    },

    /** P + Q column by column: coefficients of the same degree add, the power stays. */
    add: function (P, Q) {
      P = P || []; Q = Q || [];
      var n = Math.max(P.length, Q.length), out = [], i;
      for (i = 0; i < n; i++) out[i] = clean((P[i] || 0) + (Q[i] || 0));
      return trim(out);
    },
    /** −P: EVERY term flips sign — the whole point of the subtraction lesson. */
    neg: function (P) { return trim(P || []).map(function (c) { return clean(-c); }); },
    /** P − Q, written as P + (−Q) so the sign flip stays visible. */
    sub: function (P, Q) { return model.add(P, model.neg(Q)); },

    /** P · Q: each term of one times each term of the other, then collect. deg(P·Q) = deg P + deg Q. */
    mul: function (P, Q) {
      P = trim(P); Q = trim(Q);
      if (!P.length || !Q.length) return [];
      var out = new Array(P.length + Q.length - 1), i, j;
      for (i = 0; i < out.length; i++) out[i] = 0;
      for (i = 0; i < P.length; i++) for (j = 0; j < Q.length; j++) out[i + j] = clean(out[i + j] + P[i] * Q[j]);
      return trim(out);
    },
    /** Only outer×outer and last×last: the classic (x + 2)(x − 3) = x² − 6 mistake, for the check panel. */
    dropCross: function (P, Q) {
      P = trim(P); Q = trim(Q);
      if (!P.length || !Q.length) return [];
      var out = new Array(P.length + Q.length - 1), i;
      for (i = 0; i < out.length; i++) out[i] = 0;
      out[0] = P[0] * Q[0];
      out[P.length - 1 + Q.length - 1] = P[P.length - 1] * Q[Q.length - 1];
      return trim(out);
    },
    /** Only the two leading terms: the "3x(2x² − 5x + 4) = 6x³" mistake (quên nhân phân phối). */
    onlyLeading: function (P, Q) {
      P = trim(P); Q = trim(Q);
      if (!P.length || !Q.length) return [];
      var out = new Array(P.length + Q.length - 1), i;
      for (i = 0; i < out.length; i++) out[i] = 0;
      out[P.length - 1 + Q.length - 1] = P[P.length - 1] * Q[Q.length - 1];
      return trim(out);
    },

    /** P(a) by Horner from the highest power. a may be any number, integer or decimal. */
    evalAt: function (P, x) {
      var t = trim(P), v = 0, i;
      for (i = t.length - 1; i >= 0; i--) v = v * x + t[i];
      return clean(v);
    },
    /** Highest power with a non-zero coefficient; null for the zero polynomial. */
    degree: function (P) { var t = trim(P); return t.length ? t.length - 1 : null; },
    /** Leading coefficient ("hệ số cao nhất"); null for the zero polynomial. */
    leading: function (P) { var t = trim(P); return t.length ? t[t.length - 1] : null; },
    /** Constant term ("hệ số tự do") = a0; 0 when the polynomial has none. */
    constant: function (P) { return clean((P && P[0]) || 0); },
    /** True when the array is already collected: finite numbers, no trailing zero. */
    isCollected: function (P) {
      if (!Array.isArray(P) || !P.length) return true;
      if (!P.every(function (c) { return typeof c === 'number' && isFinite(c); })) return false;
      return trim(P).length === P.length;
    },
    /** Does this subtraction change any sign? (false only when Q is the zero polynomial). */
    hasNegativeTerm: function (P) { return trim(P).some(function (c) { return c < 0; }); },

    /** "−2x³ + 3x + 1"; the zero polynomial -> "0". */
    format: function (P, lang) {
      return join(model.termList(P).map(function (t) { return { neg: t.c < 0, body: termText(Math.abs(t.c), t.e, lang) }; }));
    },
    formatVi: function (P) { return model.format(P, 'vi'); },
    formatEn: function (P) { return model.format(P, 'en'); },
    /** One string per term, highest first, sign attached: ["−2x³", "3x", "1"] — the rows of the column layout. */
    termStrings: function (P, lang) { return model.termList(P).map(function (t) { return termText(t.c, t.e, lang); }); },
    /** Column captions, highest power first: ["x³", "x²", "x", "1"]. */
    columnHeads: function (P, Q) {
      var n = Math.max(trim(P).length, trim(Q).length), out = [];
      for (var e = Math.max(n, 1) - 1; e >= 0; e--) out.push(e === 0 ? '1' : power(e));
      return out;
    },
    /** One polynomial at one x, written out: 3x − 2x³ + 1 at −2 -> "(−2) + 3·(−2) − 2·(−2)³". */
    substitute: function (P, x, lang) {
      var xa = xNum(x, lang);
      return join(model.termList(P).map(function (t) {
        var f = [];
        if (Math.abs(t.c) !== 1 || !t.e) f.push(num(Math.abs(t.c), lang));
        if (t.e) f.push(xa + (t.e > 1 ? sup(t.e) : ''));
        return { neg: t.c < 0, body: f.join('·') };
      }));
    },
    /** P · Q with x put into both factors: "(5 + 2) · (5 − 3)". */
    substituteProduct: function (P, Q, x, lang) {
      return '(' + model.substitute(P, x, lang) + ') · (' + model.substitute(Q, x, lang) + ')';
    },
    /**
     * The multiplication grid, terms highest first.
     * type 'area'  — both factors have degree ≤ 1, so every cell is a real rectangle sized by its numbers
     *                (side x = RATIO squares); w and h are in unit squares.
     * type 'table' — a factor has degree 2, so cells cannot be areas: a plain product table instead.
     */
    grid: function (P, Q, lang) {
      var rows = model.termList(P), cols = model.termList(Q);
      var g = { rows: rows, cols: cols, cells: [], type: rows.length && cols.length && model.degree(P) <= 1 && model.degree(Q) <= 1 ? 'area' : 'table' };
      rows.forEach(function (r) {
        var line = [];
        cols.forEach(function (c) {
          var prod = { c: clean(r.c * c.c), e: r.e + c.e };
          line.push({
            a: r, b: c, prod: prod, neg: prod.c < 0, label: termText(prod.c, prod.e, lang) || '0',
            w: g.type === 'area' ? model.spanOf(c) : 1,
            h: g.type === 'area' ? model.spanOf(r) : 1,
            text: (r.c < 0 ? MINUS : '') + (Math.abs(r.c) === 1 && r.e ? '' : num(Math.abs(r.c), lang)) + power(r.e),
            textB: (c.c < 0 ? MINUS : '') + (Math.abs(c.c) === 1 && c.e ? '' : num(Math.abs(c.c), lang)) + power(c.e)
          });
        });
        g.cells.push(line);
      });
      return g;
    },
    /** Length of one factor term in unit squares (a·x spans |a|·RATIO, a plain number spans |a|). */
    spanOf: function (t) { return t.e ? Math.abs(t.c) * RATIO : Math.abs(t.c); },
    /** P · Q written out collected. */
    productText: function (P, Q, lang) { return model.format(model.mul(P, Q), lang); },
    /** A whole table: for each x, LHS = P(x)·Q(x) against RHS = (P·Q)(x). */
    tableOfProduct: function (P, Q, xs, lang) {
      var R = model.mul(P, Q);
      return (xs || model.XS).map(function (a) { return model.checkAgainst(P, Q, R, a, lang); });
    },
    /** One check line against any candidate result (right or wrong). */
    checkAgainst: function (P, Q, candidate, x, lang) {
      var lhs = clean(model.evalAt(P, x) * model.evalAt(Q, x)), rhs = model.evalAt(candidate, x);
      return { x: x, lhs: lhs, rhs: rhs, match: clean(lhs - rhs) === 0, lhsText: model.substituteProduct(P, Q, x, lang), rhsText: model.substitute(candidate, x, lang) };
    },
    clean: clean, num: num, sup: sup, power: power, termText: termText,
    polyOf: function (id) {
      var p = model.POLYS.filter(function (q) { return q.id === id; })[0];
      return p ? p.coeffs.slice() : [];
    },
    labelOf: function (id, lang) { return model.format(model.polyOf(id), lang); },
    /** A factor or a subtracted polynomial in brackets when it has more than one term: "(x − 3)", but "3x" stays bare. */
    paren: function (P, lang) { var f = model.format(P, lang); return model.termList(P).length > 1 ? '(' + f + ')' : f; }
  };

  /* --------------------------------------------------------------- the widget --------------------------------------------------------------- */

  function polyOps(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var W = 640, U = 42;                                 // 640-wide frame, 42 px per unit square
    var ADD_SUB = ['F', 'G', 'P', 'Q', 'E', 'S'], MUL = ['H', 'U', 'K', 'L', 'D'];
    var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', PURPLE = '#6d28d9';
    var st = { mode: 'addsub', a: 'F', b: 'G', op: 'add', mulP: 'H', mulQ: 'K', opened: {}, cand: 'ok', x: null, tried: [] };
    var bad = false, cells = [];

    KL.ui.addStyle('m7-polynomial-operations', '.po7 .wk-seg button,.po7 .wk-btn{min-height:46px;min-width:54px;font-size:1.05rem}' +
      '.po7-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.po7-svg{background:#fff;border:2px dashed #cbd5e1;border-radius:14px}' +
      '.po7-x{display:flex;flex-wrap:wrap;gap:.5rem;align-items:flex-end}' +
      '.po7-x input{min-height:48px;font-size:1.2rem;width:7rem;padding:0 .5rem;border:2px solid #cbd5e1;border-radius:12px}' +
      '.po7-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.4rem}' +
      '.po7-chip{padding:.25rem .6rem;border-radius:999px;border:2px solid #cbd5e1;background:#f8fafc;font-weight:800}' +
      '.po7-chip.ok{border-color:#15803d;background:#dcfce7;color:#14532d}' +
      '.po7-chip.no{border-color:#b91c1c;background:#fee2e2;color:#7f1d1d}');

    var wrap = h('div.po7');
    host.appendChild(wrap);
    var svg = S.create(W, 340, { class: 'po7-svg', alt: { vi: 'Bảng làm việc với đa thức: cột theo bậc, lưới nhân, hoặc bảng thay số.', en: 'The polynomial workbench: columns by degree, a product grid, or a substitution table.' } });
    wrap.appendChild(svg);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function redraw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); redraw(); } }, bi(o.label)));
        });
      }
      redraw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), draw: redraw };
    }
    function byId(list) { return list.map(function (k) { return { value: k, label: { vi: k + ' = ' + model.labelOf(k, 'vi'), en: k + ' = ' + model.labelOf(k, 'en') } }; }); }
    function bare(list) { return list.map(function (k) { return { value: k, label: { vi: model.labelOf(k, 'vi'), en: model.labelOf(k, 'en') } }; }); }

    var modeSeg = seg({ vi: 'Bảng', en: 'Panel' }, [
      { value: 'addsub', label: { vi: 'Cộng / trừ', en: 'Add / subtract' } },
      { value: 'mul', label: { vi: 'Nhân', en: 'Multiply' } },
      { value: 'check', label: { vi: 'Thay số kiểm tra', en: 'Check by substituting' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; draw(); }, 'mode');
    var aSeg = seg({ vi: 'Đa thức thứ nhất', en: 'First polynomial' }, byId(ADD_SUB), function () { return st.a; }, function (v) { st.a = v; draw(); }, 'polyA');
    var bSeg = seg({ vi: 'Đa thức thứ hai', en: 'Second polynomial' }, byId(ADD_SUB), function () { return st.b; }, function (v) { st.b = v; draw(); }, 'polyB');
    var opSeg = seg({ vi: 'Phép tính', en: 'Operation' }, [
      { value: 'add', label: { vi: '+ cộng', en: '+ add' } },
      { value: 'sub', label: { vi: MINUS + ' trừ', en: MINUS + ' subtract' } }
    ], function () { return st.op; }, function (v) { st.op = v; draw(); }, 'op');
    var pSeg = seg({ vi: 'Thừa số thứ nhất', en: 'First factor' }, bare(MUL), function () { return st.mulP; }, function (v) { st.mulP = v; st.opened = {}; st.tried = []; st.x = null; draw(); }, 'factorP');
    var qSeg = seg({ vi: 'Thừa số thứ hai', en: 'Second factor' }, bare(MUL), function () { return st.mulQ; }, function (v) { st.mulQ = v; st.opened = {}; st.tried = []; st.x = null; draw(); }, 'factorQ');
    var candSeg = seg({ vi: 'Kết quả mang kiểm tra', en: 'Result to check' }, [
      { value: 'ok', label: { vi: 'Nhân đủ mọi hạng tử', en: 'All terms multiplied' } },
      { value: 'cross', label: { vi: 'Bỏ hạng tử chéo', en: 'Cross terms dropped' } },
      { value: 'lead', label: { vi: 'Chỉ nhân hạng tử đầu', en: 'Only the first terms' } }
    ], function () { return st.cand; }, function (v) { st.cand = v; st.tried = []; st.x = null; draw(); }, 'candidate');

    var xInput = h('input', { type: 'text', inputmode: 'text', 'data-role': 'xinput', 'aria-label': KL.i18n.plain({ vi: 'Nhập giá trị của x', en: 'Type a value for x' }), value: '' });
    var quick = h('div.wk-seg', { 'data-role': 'quickx' });
    model.XS.forEach(function (v) {
      quick.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'quick', 'data-x': String(v), text: num(v), onclick: function () { tryX(v); } }, []));
    });
    var xBox = h('div.po7-x', null, [
      h('div.wk-group', null, [bi({ vi: 'Nhập một giá trị của x', en: 'Type a value of x' }, 'span', 'wk-label'), xInput]),
      h('button.wk-btn', { type: 'button', 'data-role': 'tryx', onclick: function () { tryX(null); } }, bi({ vi: 'Kiểm tra', en: 'Check' })),
      h('div.wk-group', null, [bi({ vi: 'Hoặc bấm một số', en: 'Or press a number' }, 'span', 'wk-label'), quick])
    ]);

    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var chips = h('div.po7-chips', { 'data-role': 'chips' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var rowMode = h('div.po7-row', null, [modeSeg.node]);
    var rowAS = h('div.po7-row', { 'data-role': 'controls-addsub' }, [aSeg.node, bSeg.node, opSeg.node]);
    var rowMul = h('div.po7-row', { 'data-role': 'controls-mul' }, [pSeg.node, qSeg.node]);
    var rowCheck = h('div.po7-row', { 'data-role': 'controls-check' }, [candSeg.node, xBox]);
    wrap.appendChild(rowMode); wrap.appendChild(rowAS); wrap.appendChild(rowMul); wrap.appendChild(rowCheck);
    wrap.appendChild(out); wrap.appendChild(chips); wrap.appendChild(msg);

    /* ---------- text helpers (formulas are identical in both languages, so they stay on one line) ---------- */
    function F(x, y, s, size, fill, anchor) {
      return S.t(x, y, s, s, { size: size || 30, weight: 800, fill: fill || INK, anchor: anchor || 'middle' });
    }
    function r1(v) { return +v.toFixed(1); }
    function rect(x, y, w, ht, stroke, fill) {
      return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(ht) + '" rx="8" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="3"/>';
    }
    function openSvg(inner, height) {
      return '<svg viewBox="0 0 ' + W + ' ' + Math.round(height) + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
    }

    /* ---------- panel 1: columns lined up by degree, with the sign-flip row ---------- */
    function panelAddSub() {
      var P = model.polyOf(st.a), Q = model.polyOf(st.b), isSub = st.op === 'sub';
      var R = isSub ? model.sub(P, Q) : model.add(P, Q);
      var heads = model.columnHeads(P, Q);
      var cols = heads.length, colW = Math.min(126, Math.floor(360 / cols)), x0 = 208, y0 = 116, rowH = 64;
      var nRows = isSub ? 4 : 3, H = y0 + rowH * nRows + 26;
      function colText(arr, e) {
        var c = trim(arr)[e];
        return (c === undefined || c === 0) ? '' : termText(c, e, 'vi');
      }
      function line(arr, y, fill) {
        var s = '';
        heads.forEach(function (hd, i) { s += F(x0 + i * colW + colW / 2, y, colText(arr, cols - 1 - i), 32, fill); });
        return s;
      }
      /* rows: A, B, (−B with every sign flipped, when subtracting), result */
      var s = F(W / 2, 48, model.paren(P, 'vi') + ' ' + (isSub ? MINUS : '+') + ' ' + model.paren(Q, 'vi'), 34);
      s += rect(x0 - 168, y0 - 66, cols * colW + 200, rowH * nRows + 12, MUTED, '#f8fafc');
      heads.forEach(function (hd, i) { s += F(x0 + i * colW + colW / 2, y0 - 34, hd, 28, MUTED); });
      s += '<line x1="' + r1(x0 - 150) + '" y1="' + r1(y0 - 18) + '" x2="' + r1(x0 + cols * colW + 14) + '" y2="' + r1(y0 - 18) + '" stroke="' + MUTED + '" stroke-width="2"/>';
      s += line(P, y0 + 18, INK) + F(x0 - 152, y0 + 18, st.a, 30, MUTED, 'end');
      s += line(Q, y0 + 18 + rowH, MUTED) + F(x0 - 152, y0 + 18 + rowH, (isSub ? MINUS : '+') + ' ' + st.b, 30, isSub ? RED : GREEN, 'end');
      var yR = y0 + 18 + rowH * 2;
      if (isSub) {
        s += line(model.neg(Q), yR, RED) + F(x0 - 152, yR, MINUS + ' ' + st.b, 28, RED, 'end');
        yR += rowH;
      }
      s += '<line x1="' + r1(x0 - 150) + '" y1="' + r1(yR - 44) + '" x2="' + r1(x0 + cols * colW + 14) + '" y2="' + r1(yR - 44) + '" stroke="' + INK + '" stroke-width="3"/>';
      s += line(R, yR, GREEN) + F(x0 - 152, yR, '= ' + st.a + (isSub ? MINUS : '+') + st.b, 28, GREEN, 'end');
      return { svg: openSvg(s, H), R: R, P: P, Q: Q, isSub: isSub, heads: heads };
    }

    /* ---------- panel 2: the product grid (to-scale areas for linear factors, a table otherwise) ---------- */
    function panelMul() {
      var P = model.polyOf(st.mulP), Q = model.polyOf(st.mulQ), g = model.grid(P, Q, 'vi'), total = model.mul(P, Q);
      cells = [];
      var s = F(W / 2, 46, model.paren(P, 'vi') + ' · ' + model.paren(Q, 'vi'), 36);
      if (g.type === 'area') {
        var padL = 172, padT = 104;
        var totW = g.cols.reduce(function (a, c) { return a + model.spanOf(c) * U; }, 0);
        var totH = g.rows.reduce(function (a, r) { return a + model.spanOf(r) * U; }, 0);
        var oy = padT;
        g.rows.forEach(function (r, ri) {
          var ox = padL, spanR = model.spanOf(r) * U;
          g.cols.forEach(function (c, ci) {
            var cell = g.cells[ri][ci], spanC = model.spanOf(c) * U, open = !!st.opened[ri + '-' + ci];
            var zero = cell.prod.c === 0;
            var fill = zero ? '#f1f5f9' : cell.neg ? '#fee2e2' : '#dbeafe';
            var edge = zero ? MUTED : cell.neg ? RED : BLUE;
            s += rect(ox, oy, spanC, spanR, edge, fill);
            s += F(ox + spanC / 2, oy + spanR / 2 + 12, open ? cell.label : '?', 34, open ? (cell.neg ? RED : INK) : MUTED);
            cells.push({ key: ri + '-' + ci, x: ox, y: oy, w: spanC, h: spanR });
            ox += spanC;
          });
          s += F(padL - 40, oy + spanR / 2 + 12, g.cells[0][0] ? g.cells[ri][0].text : '', 32, PURPLE, 'end');
          oy += spanR;
        });
        var ox2 = padL;
        g.cols.forEach(function (c, ci) {
          var spanC = model.spanOf(c) * U;
          s += F(ox2 + spanC / 2, padT - 28, g.cells[0][ci].textB, 32, PURPLE);
          ox2 += spanC;
        });
        s += F(padL + totW / 2, padT + totH + 52, '= ' + model.formatVi(total), 34, GREEN);
        var H = padT + totH + 86;
        return { svg: openSvg(s, Math.max(H, 340)), grid: g, total: total, area: true, n: g.rows.length * g.cols.length };
      }
      var colW = Math.min(170, Math.floor((W - 300) / Math.max(1, g.cols.length))), rowH = 84, x0 = 250, y0 = 120;
      s += rect(x0 - 150, y0 - 62, colW * g.cols.length + 190, rowH * (g.rows.length + 1) + 34, MUTED, '#f8fafc');
      g.cols.forEach(function (c, ci) { s += F(x0 + ci * colW + colW / 2, y0 - 22, g.cells[0][ci].textB, 32, PURPLE); });
      g.rows.forEach(function (r, ri) {
        s += F(x0 - 82, y0 + ri * rowH + 52, g.cells[ri][0].text, 32, PURPLE, 'end');
        g.cols.forEach(function (c, ci) {
          var cell = g.cells[ri][ci], open = !!st.opened[ri + '-' + ci];
          s += rect(x0 + ci * colW + 8, y0 + ri * rowH + 10, colW - 16, rowH - 20, cell.neg ? RED : BLUE, cell.neg ? '#fee2e2' : '#dbeafe');
          s += F(x0 + ci * colW + colW / 2, y0 + ri * rowH + 56, open ? cell.label : '?', 32, cell.neg ? RED : INK);
          cells.push({ key: ri + '-' + ci, x: x0 + ci * colW + 8, y: y0 + ri * rowH + 10, w: colW - 16, h: rowH - 20 });
        });
      });
      var yB = y0 + g.rows.length * rowH + 46;
      s += F(W / 2, yB, '= ' + model.formatVi(total), 34, GREEN);
      return { svg: openSvg(s, yB + 24), grid: g, total: total, area: false, n: g.rows.length * g.cols.length };
    }

    /* ---------- panel 3: the same x on both sides ---------- */
    function candidate() {
      var P = model.polyOf(st.mulP), Q = model.polyOf(st.mulQ);
      return st.cand === 'cross' ? model.dropCross(P, Q) : st.cand === 'lead' ? model.onlyLeading(P, Q) : model.mul(P, Q);
    }
    function panelCheck() {
      var P = model.polyOf(st.mulP), Q = model.polyOf(st.mulQ), cand = candidate();
      var s = F(W / 2, 48, model.paren(P, 'vi') + ' · ' + model.paren(Q, 'vi') + ' = ' + model.formatVi(cand), 32);
      var y = 100;
      if (st.x !== null) {
        var r = model.checkAgainst(P, Q, cand, st.x, 'vi'), col = r.match ? GREEN : RED;
        s += rect(24, y - 34, W - 48, 210, col, r.match ? '#f0fdf4' : '#fef2f2');
        s += F(W / 2, y, r.lhsText, 28, INK) + F(W / 2, y + 40, '= ' + num(r.lhs), 30, BLUE);
        s += F(W / 2, y + 88, r.rhsText, 28, INK) + F(W / 2, y + 128, '= ' + num(r.rhs), 30, BLUE);
        y += 230;
      } else {
        s += F(W / 2, y + 10, 'x = ?', 36, MUTED);
        y += 70;
      }
      st.tried.slice().sort(function (a, b) { return a.x - b.x; }).forEach(function (row, i) {
        var col = row.match ? GREEN : RED, yy = y + i * 48;
        s += rect(48, yy - 32, W - 96, 42, col, row.match ? '#f0fdf4' : '#fef2f2');
        s += F(80, yy, 'x = ' + num(row.x), 30, INK, 'start');
        s += F(330, yy, num(row.lhs), 30, INK) + F(410, yy, row.match ? '=' : '≠', 32, col) + F(490, yy, num(row.rhs), 30, INK);
      });
      return { svg: openSvg(s, Math.max(340, y + st.tried.length * 48 + 10)), cand: cand };
    }

    function tryX(v) {
      var val = v;
      if (val === null) {
        val = KL.util.parseNumber(xInput.value);
        if (typeof val !== 'number' || !isFinite(val)) { bad = true; draw(); return; }
      }
      bad = false;
      st.x = val;
      var row = model.checkAgainst(model.polyOf(st.mulP), model.polyOf(st.mulQ), candidate(), val, 'vi');
      var at = -1;
      st.tried.forEach(function (t, i) { if (t.x === val) at = i; });
      if (at < 0) st.tried.push(row); else st.tried[at] = row;
      if (st.cand === 'ok' && st.tried.filter(function (t) { return t.match; }).length >= 2) ctx.done('match');
      draw();
    }

    function draw() {
      var panel = st.mode === 'addsub' ? panelAddSub() : st.mode === 'mul' ? panelMul() : panelCheck();
      S.clear(svg);
      svg.innerHTML = panel.svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
      var vb = panel.svg.match(/viewBox="0 0 \d+ (\d+)"/);
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (vb ? vb[1] : 340));
      if (st.mode === 'mul') {
        cells.forEach(function (c) {
          var g = S.el('rect', { class: 'cell-hit', x: r1(c.x), y: r1(c.y), width: r1(c.w), height: r1(c.h), fill: 'transparent', stroke: 'none',
            role: 'button', tabindex: 0, cursor: 'pointer', 'data-role': 'cell', 'data-key': c.key,
            'aria-label': KL.i18n.plain({ vi: 'Mở ô tích', en: 'Open this product cell' }) });
          function toggle() { st.opened[c.key] = !st.opened[c.key]; draw(); }
          g.addEventListener('click', toggle);
          g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
          svg.appendChild(g);
        });
        var g2 = panel.grid, opened = 0;
        g2.rows.forEach(function (r, ri) { g2.cols.forEach(function (c, ci) { if (st.opened[ri + '-' + ci]) opened++; }); });
        if (panel.n && opened === panel.n) ctx.done('cells');
      }
      readout(panel);
      rowAS.style.display = st.mode === 'addsub' ? '' : 'none';
      rowMul.style.display = st.mode === 'mul' || st.mode === 'check' ? '' : 'none';
      rowCheck.style.display = st.mode === 'check' ? '' : 'none';
    }

    function readout(panel) {
      KL.ui.clear(out); KL.ui.clear(chips);
      var m;
      if (st.mode === 'addsub') {
        var R = panel.R, dA = model.degree(panel.P), dB = model.degree(panel.Q), dR = model.degree(R);
        var top = Math.max(dA === null ? 0 : dA, dB === null ? 0 : dB);
        out.appendChild(bi({ vi: st.a + ' ' + (panel.isSub ? MINUS : '+') + ' ' + st.b + ' = ' + model.formatVi(R), en: st.a + ' ' + (panel.isSub ? MINUS : '+') + ' ' + st.b + ' = ' + model.formatEn(R) }, 'span', 'wk-value'));
        out.appendChild(bi({ vi: 'Bậc: ' + (dA === null ? '—' : dA) + ' và ' + (dB === null ? '—' : dB) + ' → ' + (dR === null ? 'đa thức không' : dR),
          en: 'Degrees: ' + (dA === null ? '—' : dA) + ' and ' + (dB === null ? '—' : dB) + ' → ' + (dR === null ? 'zero polynomial' : dR) }, 'span', 'wk-value'));
        if (panel.isSub) {
          if (model.hasNegativeTerm(panel.Q)) ctx.done('flip');
          m = { vi: 'Dòng đỏ là ' + st.b + ' ĐÃ ĐỔI DẤU: mọi hạng tử, không chỉ hạng tử đầu. Sau đó cộng theo từng cột.', en: 'The red row is ' + st.b + ' with every sign flipped, not just the first term. Then add down each column.' };
        } else m = { vi: 'Hạng tử cùng bậc thẳng cột. Cộng hệ số, số mũ giữ nguyên.', en: 'Same powers line up in columns. Add the coefficients; the exponents stay.' };
        if (dR !== null && dR < top) {
          ctx.done('drop');
          m = { vi: 'Hai đa thức bậc ' + top + ' mà kết quả chỉ bậc ' + dR + ': hệ số bậc cao nhất cộng lại thành 0 nên hạng tử đó biến mất.', en: 'Two polynomials of degree ' + top + ' give degree ' + dR + ': the top coefficients add to 0, so that term vanishes.' };
        }
        if (dR === null) m = { vi: 'Mọi hạng tử khử nhau: còn đa thức không, không có bậc.', en: 'Everything cancels: the zero polynomial is left, and it has no degree.' };
      } else if (st.mode === 'mul') {
        var g = panel.grid;
        out.appendChild(bi({ vi: model.paren(model.polyOf(st.mulP), 'vi') + ' · ' + model.paren(model.polyOf(st.mulQ), 'vi') + ' = ' + model.formatVi(panel.total),
          en: model.paren(model.polyOf(st.mulP), 'en') + ' · ' + model.paren(model.polyOf(st.mulQ), 'en') + ' = ' + model.formatEn(panel.total) }, 'span', 'wk-value'));
        out.appendChild(bi({ vi: 'Bậc tích: ' + model.degree(panel.total) + ' = ' + model.degree(model.polyOf(st.mulP)) + ' + ' + model.degree(model.polyOf(st.mulQ)),
          en: 'Product degree: ' + model.degree(panel.total) + ' = ' + model.degree(model.polyOf(st.mulP)) + ' + ' + model.degree(model.polyOf(st.mulQ)) }, 'span', 'wk-value'));
        if (panel.n > 0 && Object.keys(st.opened).filter(function (k) { return st.opened[k]; }).length < panel.n) {
          m = { vi: 'Có ' + g.rows.length + ' × ' + g.cols.length + ' = ' + panel.n + ' ô tích. Bấm mở hết các ô rồi đọc hàng kết quả.', en: 'There are ' + g.rows.length + ' × ' + g.cols.length + ' = ' + panel.n + ' product cells. Open them all, then read the result line.' };
        } else if (panel.area) {
          m = { vi: 'Mỗi ô là một hình chữ nhật thật: cạnh x dài ' + RATIO + ' ô, nên ô 3x rộng gấp 3 ô đơn vị. Ô đỏ mang dấu trừ.', en: 'Each cell is a real rectangle: the side x is ' + RATIO + ' squares long, so a 3x cell is 3 squares wide. Red cells carry a minus.' };
        } else {
          m = { vi: 'Một thừa số có bậc 2 nên ô không còn là diện tích: đây là bảng tích, mỗi ô một cặp nhân.', en: 'One factor has degree 2, so cells are no longer areas: this is a product table, one cell per pair.' };
        }
      } else {
        out.appendChild(bi({ vi: model.paren(model.polyOf(st.mulP), 'vi') + ' · ' + model.paren(model.polyOf(st.mulQ), 'vi') + ' = ' + model.formatVi(panel.cand),
          en: model.paren(model.polyOf(st.mulP), 'en') + ' · ' + model.paren(model.polyOf(st.mulQ), 'en') + ' = ' + model.formatEn(panel.cand) }, 'span', 'wk-value'));
        st.tried.slice().sort(function (a, b) { return a.x - b.x; }).forEach(function (row) {
          chips.appendChild(h('span.po7-chip ' + (row.match ? 'ok' : 'no'), { 'data-x': String(row.x), text: 'x = ' + num(row.x) + ': ' + num(row.lhs) + (row.match ? ' = ' : ' ≠ ') + num(row.rhs) }));
        });
        if (bad) m = { vi: 'Con nhập một số vào ô trước (số âm thì viết −3).', en: 'Type a number in the box first (write -3 for minus three).' };
        else if (!st.tried.length) m = { vi: 'Nhập một giá trị của x rồi bấm Kiểm tra: máy tính riêng từng vế.', en: 'Type a value of x and press Check: each side is worked out on its own.' };
        else if (st.cand === 'ok') m = { vi: 'Dòng trên là vế trái (thay x vào hai thừa số), dòng dưới là vế phải (thay x vào kết quả). Hai vế khớp ở ' + st.tried.filter(function (t) { return t.match; }).length + ' giá trị.', en: 'The top line is the left side (x put into both factors), the lower line the right side (x put into the result). The sides agree at ' + st.tried.filter(function (t) { return t.match; }).length + ' value(s).' };
        else m = { vi: 'Dòng trên là vế trái, dòng dưới là vế phải. Có giá trị làm hai vế lệch nhau, nên kết quả này SAI. Thay số bắt được lỗi mà không cần nhân lại.', en: 'The top line is the left side, the lower line the right side. Some value makes them differ, so this result is WRONG. Substituting caught it with no recomputing.' };
      }
      KL.ui.clear(msg).appendChild(bi(m));
    }

    draw();
    return { destroy: function () {} };
  }
  polyOps.model = model;

  KL.registerWidget('m7-polynomial-operations/poly-ops', polyOps);
})(typeof window !== 'undefined' ? window : globalThis);
