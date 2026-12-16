/* [Opus] m8-poly-ops - Cộng, trừ, nhân, chia đa thức (Toán 8 KNTT, Chương I). Original text and figures;
 * the textbook is used only for scope, order and terminology.
 * Same picture language as m8-polynomials: algebra tiles x² (blue), x (teal), 1 (yellow), a red tile is negative.
 *   tiles   : <rect class="tile k-x2|k-x|k-one pos|neg[ ghost]">, side x = 3.2 units (x is unknown, not a whole number)
 *   regions : <rect class="region" data-term="3x" data-w=".." data-h=".."> outline one product of an area model (w, h in units)
 *   pieces  : <rect class="pc" data-k=".." data-w=".." data-h=".."> a piece drawn at x = 4 on a unit grid (w, h in grid cells)
 *   chips   : <rect class="chip k-<x>-<y> pos|neg"> one term (widget model M.chip), x-factors <circle class="xx ...">
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-poly-ops/mul-grid'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9', TEAL = '#0f766e', AMBER = '#f59e0b';
  var RX = 3.2;                                  // side x of a tile, in units (same as m8-polynomials)
  var TFILL = { x2: '#93c5fd', x: '#5eead4', one: '#fde68a' }, TEDGE = { x2: BLUE, x: TEAL, one: '#b45309' }, LAB = { x2: 'x²', x: 'x', one: '1' };

  function q(vi, en) { return { vi: vi, en: en }; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /** One-line label (formulas read the same in both languages). parts: string or [[text, colour], ...] */
  function F(x, y, parts, size, color, anchor) {
    var inner = typeof parts === 'string' ? parts : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + p[0] + '</tspan>'; }).join('');
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  function L(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: fill || INK }); }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 10 * k + ',' + 12 * k + ' l' + 20 * k + ',-' + 26 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 5 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 22 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 5 * k + '" stroke-linecap="round"/>'; }

  /* ---------- algebra tiles (drawing copied from m8-polynomials, no runtime call to that lesson) ---------- */
  function tileSize(kind) { return { x2: { w: RX, h: RX }, x: { w: 1, h: RX }, one: { w: 1, h: 1 } }[kind]; }
  /** opts: { turn: width and height swapped, label: false, font, ghost: crossed-out zero pair } */
  function tile(kind, sign, px, py, u, opts) {
    opts = opts || {};
    var sz = tileSize(kind); if (opts.turn) sz = { w: sz.h, h: sz.w };
    var w = r1(sz.w * u), h = r1(sz.h * u), neg = sign < 0, fill = neg ? '#fca5a5' : TFILL[kind], edge = neg ? '#b91c1c' : TEDGE[kind];
    var s = '<rect class="tile k-' + kind + (neg ? ' neg' : ' pos') + (opts.ghost ? ' ghost' : '') + '" x="' + r1(px) + '" y="' + r1(py) + '" width="' + w + '" height="' + h +
      '" rx="3" fill="' + (opts.ghost ? '#fff' : fill) + '" stroke="' + edge + '" stroke-width="2.5"' + (opts.ghost ? ' stroke-dasharray="5 4" opacity="0.8"' : '') + '/>';
    if (opts.label !== false) {
      var f = Math.min(opts.font || 18, w < 30 ? 18 : 99);   // 18 everywhere; a wide label on a narrow tile is squeezed below
      s += '<text x="' + r1(px + w / 2) + '" y="' + r1(py + h / 2 + f * 0.36) + '" text-anchor="middle" font-size="' + f + '" font-weight="800" fill="' + (neg ? '#7f1d1d' : INK) + '"' +
        (0.6 * f * ((neg ? '−' : '') + LAB[kind]).length > w - 3 ? ' textLength="' + r1(w - 3) + '" lengthAdjust="spacingAndGlyphs"' : '') +   // a label wider than its tile ('−x') is squeezed, same height
        (opts.ghost ? ' opacity="0.6"' : '') + '>' + (neg ? '−' : '') + LAB[kind] + '</text>';
    }
    if (opts.ghost) s += '<path d="M' + r1(px) + ',' + r1(py) + ' L' + r1(px + w) + ',' + r1(py + h) + '" stroke="#b91c1c" stroke-width="2" opacity="0.7"/>';
    return s;
  }
  /** tile whose bottom edge sits on y = base; returns markup, advances nothing */
  function tileOn(kind, sign, x, base, u, opts) {
    var sz = tileSize(kind), h = (opts && opts.turn ? sz.w : sz.h) * u;
    return tile(kind, sign, x, base - h, u, opts);
  }
  /** a row of tiles on a base line from x, gap 8; returns { svg, end } */
  function tileRow(list, x, base, u, font) {
    var s = '';
    list.forEach(function (t) {
      s += tileOn(t[0], t[1], x, base, u, { font: font, ghost: t[2] });
      x += tileSize(t[0]).w * u + 8;
    });
    return { svg: s, end: x - 8 };
  }
  function region(x, y, w, h, term, uw, uh) {
    return '<rect class="region" data-term="' + term + '" data-w="' + uw + '" data-h="' + uh + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  }
  /** measure bars above (horizontal) or left of (vertical) a shape: segs = [[length px, label, colour]] */
  function barsTop(x0, y, segs, size) {
    var s = '', x = x0;
    segs.forEach(function (g) {
      s += '<line x1="' + r1(x + 3) + '" y1="' + y + '" x2="' + r1(x + g[0] - 3) + '" y2="' + y + '" stroke="' + g[2] + '" stroke-width="3" stroke-linecap="round"/>' + F(r1(x + g[0] / 2), y - 8, g[1], size || 20, g[2]);
      x += g[0];
    });
    return s;
  }
  function barsLeft(x, y0, segs, size) {
    var s = '', y = y0;
    segs.forEach(function (g) {
      s += '<line x1="' + x + '" y1="' + r1(y + 3) + '" x2="' + x + '" y2="' + r1(y + g[0] - 3) + '" stroke="' + g[2] + '" stroke-width="3" stroke-linecap="round"/>' + F(x - 8, r1(y + g[0] / 2 + 7), g[1], size || 20, g[2], 'end');
      y += g[0];
    });
    return s;
  }
  /** a piece on a unit grid (x = 4 pictures): grid units from (x0, y0), u px per unit */
  function gridPiece(x0, y0, u, gx, gy, w, h, k, label) {
    var fill = { x2: TFILL.x2, x: TFILL.x, one: TFILL.one }[k], edge = TEDGE[k], X = x0 + gx * u, Y = y0 + gy * u, s, i;
    s = '<rect class="pc" data-k="' + k + '" data-w="' + w + '" data-h="' + h + '" x="' + X + '" y="' + Y + '" width="' + w * u + '" height="' + h * u + '" fill="' + fill + '" stroke="' + edge + '" stroke-width="2.5"/>';
    for (i = 1; i < w; i++) s += '<line x1="' + (X + i * u) + '" y1="' + Y + '" x2="' + (X + i * u) + '" y2="' + (Y + h * u) + '" stroke="' + edge + '" stroke-opacity="0.4" stroke-width="1"/>';
    for (i = 1; i < h; i++) s += '<line x1="' + X + '" y1="' + (Y + i * u) + '" x2="' + (X + w * u) + '" y2="' + (Y + i * u) + '" stroke="' + edge + '" stroke-opacity="0.4" stroke-width="1"/>';
    return s + F(X + w * u / 2, Y + h * u / 2 + 7, label, 20, INK);
  }
  function chip(coef, x, px, py, opts) { return M.chip(M.term(coef, x), px, py, opts); }
  function chipW(coef, x) { return M.chipWidth(M.term(coef, x)); }
  /** an "x" factor drawn as a little circle; gone = crossed out */
  function xx(cx, cy, cls, gone) {
    return '<circle class="xx ' + cls + (gone ? ' gone' : '') + '" cx="' + cx + '" cy="' + cy + '" r="15" fill="' + (gone ? '#f1f5f9' : '#dbeafe') + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      F(cx, cy + 7, 'x', 20, gone ? '#94a3b8' : BLUE) + (gone ? '<path d="M' + (cx - 16) + ',' + (cy + 16) + ' L' + (cx + 16) + ',' + (cy - 16) + '" stroke="' + RED + '" stroke-width="3.5" stroke-linecap="round"/>' : '');
  }

  /* ================= hook: a photo of side x on a card 3 cm longer and 2 cm wider (u = 20, x = 64 px) ================= */
  var figHook = (function () {
    var u = 20, X = RX * u, x0 = 48, y0 = 48;
    return card('<rect x="' + x0 + '" y="' + y0 + '" width="' + (X + 3 * u) + '" height="' + (X + 2 * u) + '" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
      tile('x2', 1, x0, y0, u, { font: 22 }) + F(x0 + X + 30, y0 + 40, '?', 28, PURPLE) + F(x0 + 32, y0 + X + 30, '?', 24, PURPLE) +
      barsTop(x0, y0 - 12, [[X, 'x', BLUE], [3 * u, '3', ORANGE]]) + barsLeft(x0 - 12, y0, [[X, 'x', BLUE], [2 * u, '2', ORANGE]]) +
      F(292, 76, '(x + 2)(x + 3)', 22) + F(292, 124, '= x² + 6 ?', 26, RED) + L(292, 176, 'Minh tính thế', 'Minh says so', 18, MUTED), 220);
  })();

  /* ================= chain A: add and subtract ================= */
  /* (x² + 2x) + (x² − x): tiles x², x, x + x², −x  ->  2x² + x (one x and the −x cancel) */
  var picPlus = (function () {
    var u = 24, s = F(200, 34, '(x² + 2x) + (x² − x)', 24);
    var a = tileRow([['x2', 1], ['x', 1], ['x', 1]], 40, 130, u, 18);
    s += a.svg + F(a.end + 26, 100, '+', 28);
    s += tileRow([['x2', 1], ['x', -1]], a.end + 52, 130, u, 18).svg;
    s += arrow(200, 140, 200, 164, MUTED, 4);
    var b = tileRow([['x2', 1], ['x2', 1], ['x', 1]], 40, 252, u, 18);
    var c = tileRow([['x', 1, true], ['x', -1, true]], b.end + 40, 252, u, 18);
    s += b.svg + c.svg + F(c.end + 30, 222, '= 0', 20, RED);
    return card(s + F(200, 284, '= 2x² + x', 26, GREEN), 298);
  })();
  /* −(x² − 2x + 1): every tile turns over: −x², +x, +x, −1 */
  var picFlip = (function () {
    var u = 24, s = F(200, 34, '−(x² − 2x + 1)', 26), xs = [], x = 80, list = [['x2', 1], ['x', -1], ['x', -1], ['one', 1]];
    s += '<rect x="66" y="44" width="' + r1(RX * u + 3 * u + 3 * 8 + 28) + '" height="96" rx="10" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + F(44, 104, '−', 40, RED);
    list.forEach(function (t) { xs.push(x); s += tileOn(t[0], t[1], x, 130, u, { font: 18 }); x += tileSize(t[0]).w * u + 8; });
    list.forEach(function (t, i) {
      var cx = r1(xs[i] + tileSize(t[0]).w * u / 2);
      s += arrow(cx, 146, cx, 170, AMBER, 3.5) + tileOn(t[0], -t[1], xs[i], 256, u, { font: 18 });
    });
    s += L(330, 160, 'lật mặt mọi thẻ', 'turn every tile over', 18, ORANGE);
    return card(s + F(200, 290, '= −x² + 2x − 1', 26, GREEN), 304);
  })();
  var picSub = card(F(200, 46, '(3x² + 2x − 1) − (x² − 2x + 1)', 21) +
    F(194, 110, '= 3x² + 2x − 1', 20, INK, 'end') + '<rect x="200" y="84" width="164" height="38" rx="8" fill="#fff7ed" stroke="' + AMBER + '" stroke-width="3" stroke-dasharray="6 4"/>' +
    F(206, 110, '− x² + 2x − 1', 20, ORANGE, 'start') +
    L(282, 150, 'đổi dấu cả 3 hạng tử', 'all 3 terms change sign', 18, ORANGE) + F(200, 204, '= 2x² + 4x − 2', 28, GREEN), 220);

  /* ================= chain B: monomial times monomial ================= */
  var picXX = (function () {
    var u = 24, X = RX * u, s = '';
    s += tile('x2', 1, 40, 36, u, { font: 24 }) + barsTop(40, 26, [[X, 'x', BLUE]], 18) + barsLeft(30, 36, [[X, 'x', BLUE]], 18);
    s += tile('x', 1, 236, 36, u, { font: 18 }) + tile('x', 1, 268, 36, u, { font: 18 }) + barsLeft(226, 36, [[X, 'x', TEAL]], 18);
    s += F(78, 150, 'x · x = x²', 24, BLUE) + F(266, 150, 'x + x = 2x', 24, TEAL) + F(172, 82, '≠', 34, RED);
    return card(s + L(200, 192, 'nhân: hình vuông; cộng: ghép dài', 'times: a square; plus: a longer strip', 18, MUTED), 220);
  })();
  var picPow = (function () {
    var s = F(71, 36, 'x²', 24, BLUE) + F(200, 36, 'x³', 24, BLUE);
    s += '<path d="M40,46 L40,52 L102,52 L102,46 M144,46 L144,52 L256,52 L256,46" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>';
    [55, 87].forEach(function (cx) { s += xx(cx, 76, 'f2'); });
    s += F(122, 84, '·', 30);
    [160, 200, 240].forEach(function (cx) { s += xx(cx, 76, 'f3'); });
    s += arrow(148, 100, 148, 124, MUTED, 4);
    [64, 106, 148, 190, 232].forEach(function (cx) { s += xx(cx, 150, 'f5'); });
    s += F(330, 84, '2 + 3 = 5', 22, GREEN) + F(330, 160, '= x⁵', 32, GREEN);
    return card(s + L(200, 192, 'không phải x⁶', 'not x⁶', 20, RED), 220);
  })();
  var picMono = card(F(200, 50, '2x · 3x²', 32) + arrow(200, 62, 200, 84, MUTED, 4) +
    F(200, 114, [['(2 · 3)', ORANGE], [' · ', INK], ['(x · x²)', BLUE]], 26) + arrow(200, 126, 200, 150, MUTED, 4) +
    L(78, 150, 'nhân hệ số', 'multiply numbers', 18, ORANGE) + L(322, 150, 'cộng số mũ', 'add exponents', 18, BLUE) +
    F(200, 196, '= 6x³', 36, GREEN), 220);

  /* ================= chain C: polynomial times polynomial ================= */
  /* x(x + 3): one x² tile and 3 x tiles standing, height x (u = 22) */
  var picMonoPoly = (function () {
    var u = 22, X = RX * u, x0 = 56, y0 = 44, s = tile('x2', 1, x0, y0, u, { font: 22 });
    for (var i = 0; i < 3; i++) s += tile('x', 1, x0 + X + i * u, y0, u, { font: 18 });
    s += region(x0, y0, X, X, 'x²', RX, RX) + region(x0 + X, y0, 3 * u, X, '3x', 3, RX);
    s += barsTop(x0, y0 - 10, [[X, 'x', BLUE], [3 * u, '3', ORANGE]], 18) + barsLeft(x0 - 10, y0, [[X, 'x', BLUE]], 18);
    s += F(306, 80, 'x(x + 3)', 26) + F(306, 128, '= x² + 3x', 26, GREEN);
    return card(s + L(200, 172, 'x nhân với từng hạng tử', 'x times each term', 19, INK), 220);
  })();
  /* (x + 2)(x + 3): x² | 3 x tiles standing / 2 x tiles lying | 6 unit tiles (u = 24, x = 76.8 px) */
  function rectXp2Xp3(x0, y0, u, big) {
    var X = RX * u, s = tile('x2', 1, x0, y0, u, { label: false }), i, j;
    for (i = 0; i < 3; i++) s += tile('x', 1, x0 + X + i * u, y0, u, { label: false });
    for (j = 0; j < 2; j++) s += tile('x', 1, x0, y0 + X + j * u, u, { turn: true, label: false });
    for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) s += tile('one', 1, x0 + X + i * u, y0 + X + j * u, u, { label: false });
    s += region(x0, y0, X, X, 'x²', RX, RX) + region(x0 + X, y0, 3 * u, X, '3x', 3, RX) + region(x0, y0 + X, X, 2 * u, '2x', RX, 2) + region(x0 + X, y0 + X, 3 * u, 2 * u, '6', 3, 2);
    var f = big || 22;
    s += F(r1(x0 + X / 2), r1(y0 + X / 2 + 8), 'x²', f + 2, BLUE) + F(r1(x0 + X + 1.5 * u), r1(y0 + X / 2 + 8), '3x', f, TEAL) +
      (u >= 22 ? F(r1(x0 + X / 2), r1(y0 + X + u / 2 + 6.5), '2x', 18, TEAL) : F(r1(x0 + X / 2), r1(y0 + X + u + 8), '2x', f, TEAL)) + F(r1(x0 + X + 1.5 * u), r1(y0 + X + u + 8), '6', f, '#92400e');
    return s;
  }
  var picRect = (function () {
    var u = 24, X = RX * u, x0 = 52, y0 = 46;
    return card(rectXp2Xp3(x0, y0, u) + barsTop(x0, y0 - 12, [[X, 'x', BLUE], [3 * u, '3', ORANGE]], 18) + barsLeft(x0 - 12, y0, [[X, 'x', BLUE], [2 * u, '2', ORANGE]], 18) +
      F(304, 66, '(x + 2)(x + 3)', 22) + F(304, 106, [['= x²', BLUE], [' + 3x', TEAL]], 22) + F(304, 140, [['+ 2x', TEAL], [' + 6', '#92400e']], 22) +
      F(304, 190, '= x² + 5x + 6', 22, GREEN), 220);
  })();
  /* x = 4: 6 × 7 grid = 16 + 12 + 8 + 6 = 42 cells (u = 18) */
  var picNum = (function () {
    var u = 18, x0 = 56, y0 = 44;
    var s = gridPiece(x0, y0, u, 0, 0, 4, 4, 'x2', '16') + gridPiece(x0, y0, u, 4, 0, 3, 4, 'x', '12') + gridPiece(x0, y0, u, 0, 4, 4, 2, 'x', '8') + gridPiece(x0, y0, u, 4, 4, 3, 2, 'one', '6');
    s += barsTop(x0, y0 - 10, [[4 * u, '4', BLUE], [3 * u, '3', ORANGE]], 18) + barsLeft(x0 - 10, y0, [[4 * u, '4', BLUE], [2 * u, '2', ORANGE]], 18);
    s += F(296, 52, 'x = 4', 22, MUTED) + F(296, 92, '6 · 7 = 42', 24) + F(296, 130, '16 + 12 + 8 + 6', 20) + F(296, 162, '= 42', 22, GREEN) +
      F(276, 204, 'x² + 6 = 22', 20, RED) + cross(346, 186, 0.8);
    return card(s, 220);
  })();
  /* (2x − 1)(x + 3) as a table: 2x², 6x, −x, −3 */
  var picTable = (function () {
    var x0 = 16, y0 = 34, hw = 60, cw = 72, hh = 40, ch = 50, s = '';
    function cellBox(x, y, w, h, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="#94a3b8" stroke-width="1.5"/>'; }
    s += cellBox(x0, y0, hw, hh, '#f1f5f9') + F(x0 + hw / 2, y0 + 28, '×', 24, MUTED);
    [['x', '#ccfbf1'], ['3', '#fef3c7']].forEach(function (c, j) { s += cellBox(x0 + hw + j * cw, y0, cw, hh, '#f1f5f9') + F(x0 + hw + j * cw + cw / 2, y0 + 28, c[0], 22); });
    var rows = [['2x', [[2, 2], [6, 1]]], ['−1', [[-1, 1], [-3, 0]]]];
    rows.forEach(function (r, i) {
      var y = y0 + hh + i * ch;
      s += cellBox(x0, y, hw, ch, '#f1f5f9') + F(x0 + hw / 2, y + 33, r[0], 22, r[0].charAt(0) === '−' ? RED : INK);
      r[1].forEach(function (p, j) {
        var t = M.term(p[0], p[1]), c = M.colour(t);
        s += '<rect class="cell k-' + p[1] + '-0" x="' + (x0 + hw + j * cw) + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/>' +
          F(x0 + hw + j * cw + cw / 2, y + 33, M.formatTerm(t), 22, p[0] < 0 ? '#7f1d1d' : INK);
      });
    });
    s += F(306, 64, '(2x − 1)(x + 3)', 19) + F(306, 104, '= 2x² + 6x', 20) + F(306, 136, '− x − 3', 20, RED) + F(306, 186, '= 2x² + 5x − 3', 21, GREEN);
    return card(s + L(118, 196, 'số âm: giữ dấu', 'negatives: keep the sign', 18, MUTED), 220);
  })();

  /* ================= chain D: division by a monomial ================= */
  var picDivMono = (function () {
    var s = F(150, 34, '6x⁵ : 2x²', 26);
    s += F(66, 88, '6', 28, ORANGE) + F(66, 150, '2', 28, ORANGE);
    [100, 136, 172, 208, 244].forEach(function (cx, i) { s += xx(cx, 80, 'top', i < 2); });
    s += '<line x1="46" y1="108" x2="264" y2="108" stroke="' + INK + '" stroke-width="3"/>';
    [100, 136].forEach(function (cx) { s += xx(cx, 138, 'bot', true); });
    s += F(330, 70, '6 : 2 = 3', 22, ORANGE) + F(330, 112, '5 − 2 = 3', 22, BLUE) + F(330, 168, '= 3x³', 32, GREEN);
    return card(s + L(156, 196, 'gạch các cặp x giống nhau', 'cross out matching x pairs', 18, MUTED), 220);
  })();
  var picDivPoly = (function () {
    var s = F(200, 36, '(6x³ − 4x² + 2x) : 2x', 24), top = [[6, 3], [-4, 2], [2, 1]], bot = [[3, 2], [-2, 1], [1, 0]], cx = [86, 200, 314];
    top.forEach(function (t, i) {
      s += chip(t[0], t[1], cx[i] - chipW(t[0], t[1]) / 2, 54) + arrow(cx[i], 98, cx[i], 124, MUTED, 3.5) + F(cx[i] + 10, 116, ': 2x', 18, MUTED, 'start');
      s += chip(bot[i][0], bot[i][1], cx[i] - chipW(bot[i][0], bot[i][1]) / 2, 130);
    });
    return card(s + F(200, 206, '= 3x² − 2x + 1', 26, GREEN), 222);
  })();
  var picNotExact = (function () {
    var s = F(200, 34, '(x³ + 2x² + 5) : x²', 24), rows = [[1, 3, 1, 1], [2, 2, 2, 0], [5, 0, null, null]], y = 50;
    rows.forEach(function (r) {
      var x = 90;
      s += chip(r[0], r[1], x, y); x += chipW(r[0], r[1]) + 10;
      s += F(x + 6, y + 26, ':', 24); x += 20;
      s += chip(1, 2, x, y); x += chipW(1, 2) + 10;
      s += F(x + 10, y + 26, '=', 24); x += 30;
      if (r[2] !== null) { s += chip(r[2], r[3], x, y); s += tick(x + chipW(r[2], r[3]) + 12, y + 20, 0.8); }
      else s += cross(x + 4, y + 8);
      y += 46;
    });
    return card(s + L(200, 208, 'cả đa thức không chia hết', 'the polynomial is not divisible', 19, RED), 236);
  })();

  /* ================= summary map ================= */
  var figMap = (function () {
    function cell(x, y, stroke, title) {
      return '<rect x="' + x + '" y="' + y + '" width="188" height="280" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + L(x + 94, y + 32, title[0], title[1], 19, stroke);
    }
    var s = '<svg viewBox="0 0 400 640" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="640" rx="16" fill="#f8fafc"/>';
    /* top left: add, subtract: −(x − 1) turns every tile over */
    s += cell(8, 8, ORANGE, ['Cộng, trừ', 'Add, subtract']) + F(28, 116, '−', 34, RED) +
      tileOn('x', 1, 40, 150, 22, { font: 18 }) + tileOn('one', -1, 70, 150, 22, { font: 18 }) +
      arrow(100, 116, 124, 116, AMBER, 3.5) + tileOn('x', -1, 134, 150, 22, { font: 18 }) + tileOn('one', 1, 164, 150, 22, { font: 18 }) +
      F(102, 196, '−(x − 1)', 20) + F(102, 226, '= −x + 1', 20, GREEN) + L(102, 256, 'đổi dấu mọi hạng tử', 'change every sign', 18, MUTED);
    /* top right: monomial times monomial */
    s += cell(204, 8, BLUE, ['Nhân đơn thức', 'Monomials']) + F(298, 112, 'x² · x³', 30) + F(298, 162, '= x⁵', 34, GREEN) +
      F(298, 214, '2 + 3 = 5', 20, BLUE) + L(298, 256, 'cộng số mũ', 'add exponents', 18, MUTED);
    /* bottom left: (x + 2)(x + 3), u = 13 */
    s += cell(8, 352, GREEN, ['Nhân đa thức', 'Multiply']) + rectXp2Xp3(52, 414, 16, 18) +
      F(102, 530, '(x + 2)(x + 3)', 18) + F(102, 560, '= x² + 5x + 6', 18, GREEN) + L(102, 596, 'nhân từng cặp', 'multiply every pair', 18, MUTED);
    /* bottom right: divide term by term */
    s += cell(204, 352, PURPLE, ['Phép chia', 'Division']) + F(298, 432, '(6x² + 4x) : 2x', 18) + F(298, 480, '= 3x + 2', 28, GREEN) +
      L(298, 528, 'thử: 2x(3x + 2)', 'check: 2x(3x + 2)', 18, PURPLE) + L(298, 596, 'chia từng hạng tử', 'divide each term', 18, MUTED);
    s += '<circle cx="200" cy="320" r="52" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + L(200, 318, 'Đa thức', 'Polynomials', 19, '#4c1d95');
    return s + '</svg>';
  })();

  /* ================= apply: a square yard x by x made 4 m longer and 2 m wider, to scale for x = 10 (1 m = 9 px) ================= */
  var figYard = (function () {
    var u = 9, x0 = 72, y0 = 46, X = 10 * u, s = '';
    s += '<rect class="yard old" data-m-w="10" data-m-h="10" x="' + x0 + '" y="' + y0 + '" width="' + X + '" height="' + X + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<rect class="yard new" data-m-w="4" data-m-h="10" x="' + (x0 + X) + '" y="' + y0 + '" width="' + 4 * u + '" height="' + X + '" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2.5"/>';
    s += '<rect class="yard new" data-m-w="10" data-m-h="2" x="' + x0 + '" y="' + (y0 + X) + '" width="' + X + '" height="' + 2 * u + '" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2.5"/>';
    s += '<rect class="yard new" data-m-w="4" data-m-h="2" x="' + (x0 + X) + '" y="' + (y0 + X) + '" width="' + 4 * u + '" height="' + 2 * u + '" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>';
    s += L(x0 + X / 2, y0 + 50, 'sân cũ', 'old yard', 18, BLUE) + F(x0 + X + 18, y0 + 52, '4x', 18, TEAL) +
      F(x0 + X / 2, y0 + X + 2 * u + 22, '2x', 18, TEAL) + F(x0 + X + 18, y0 + X + 2 * u + 22, '8', 18, '#92400e');
    s += barsTop(x0, y0 - 10, [[X, 'x', BLUE], [4 * u, '4', ORANGE]], 18) + barsLeft(x0 - 10, y0, [[X, 'x', BLUE], [2 * u, '2', ORANGE]], 18);
    s += L(310, 70, 'dài thêm 4 m', '4 m longer', 19, ORANGE) + L(310, 124, 'rộng thêm 2 m', '2 m wider', 19, ORANGE) + F(310, 186, 'x = 10', 22, MUTED);
    return card(s, 230);
  })();

  KL.registerLesson({
    id: 'm8-poly-ops',
    version: 3,
    minutes: 35,
    summary: q('Vì sao (x + 2)(x + 3) không bằng x² + 6? Con sẽ nhân đa thức bằng lưới và hình chữ nhật, rồi cộng, trừ, chia đa thức.',
      'Why is (x + 2)(x + 3) not x² + 6? Multiply polynomials with a grid and a rectangle, then add, subtract and divide them.'),

    terms: [
      { vi: 'tổng của hai đa thức', en: 'sum of two polynomials', note: q('viết hai đa thức nối bằng dấu +, bỏ ngoặc rồi thu gọn', 'write them joined by +, remove the brackets, then simplify') },
      { vi: 'hiệu của hai đa thức', en: 'difference of two polynomials', note: q('viết hai đa thức nối bằng dấu −, bỏ ngoặc rồi thu gọn', 'write them joined by -, remove the brackets, then simplify') },
      { vi: 'bỏ dấu ngoặc', en: 'removing brackets', note: q('trước ngoặc là dấu + thì giữ nguyên dấu; là dấu − thì đổi dấu mọi hạng tử trong ngoặc', 'a + before the bracket keeps every sign; a - changes the sign of every term inside') },
      { vi: 'luỹ thừa', en: 'power', note: q('xⁿ là tích của n thừa số x', 'xⁿ is the product of n factors x') },
      { vi: 'số mũ', en: 'exponent', note: q('số n viết nhỏ ở trên trong xⁿ', 'the small raised number n in xⁿ') },
      { vi: 'tích', en: 'product', note: q('kết quả của phép nhân', 'the result of a multiplication') },
      { vi: 'nhân đơn thức với đa thức', en: 'multiplying a monomial by a polynomial', note: q('nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích', 'multiply the monomial by each term, then add the products') },
      { vi: 'nhân đa thức với đa thức', en: 'multiplying two polynomials', note: q('nhân mỗi hạng tử của đa thức này với mỗi hạng tử của đa thức kia, rồi thu gọn', 'multiply each term of one by each term of the other, then simplify') },
      { vi: 'thương', en: 'quotient', note: q('kết quả của phép chia', 'the result of a division') },
      { vi: 'chia hết', en: 'divisible', note: q('đơn thức A chia hết cho B khi mỗi biến của B đều có trong A với số mũ không lớn hơn', 'monomial A is divisible by B when every variable of B is in A with an exponent that is not larger') },
      { vi: 'lưới nhân', en: 'multiplication grid', note: q('bảng ghi hạng tử của hai đa thức ở hai mép, mỗi ô là một tích (cách trình bày, không phải tên trong SGK)', 'a table with the terms on two edges, each cell one product (a layout, not a textbook term)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhân hai đa thức và vận dụng rút gọn, tính diện tích', en: 'Multiply polynomials for simplifying and area problems' },
        url: 'https://www.youtube.com/watch?v=Ge2eq1NM6rM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quy tắc bỏ dấu ngoặc để cộng và trừ hai đa thức', en: 'Use parentheses rules to add and subtract polynomials' },
        url: 'https://www.youtube.com/watch?v=mBkSvJemnQ8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách nhân đơn thức với đơn thức và với đa thức', en: 'Multiply monomials and multiply a monomial by a polynomial' },
        url: 'https://www.youtube.com/watch?v=iYHaDF3tHeI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Nhân đa thức bằng mô hình diện tích (tiếng Anh)', 'Multiplying polynomials with the area model (English)'), url: search('multiplying polynomials area model') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chia đa thức cho đơn thức (tiếng Anh)', 'Dividing a polynomial by a monomial (English)'), url: search('dividing a polynomial by a monomial') }
    ],

    steps: {
      hook: {
        scenario: q('Minh có tấm ảnh hình vuông cạnh x cm. Minh cắt tấm bìa làm nền, dài hơn ảnh 3 cm và rộng hơn ảnh 2 cm, rồi tính diện tích tấm bìa là (x + 2)(x + 3) = x² + 6.',
          'Minh has a square photo with sides of x cm. He cuts a card backing 3 cm longer and 2 cm wider than the photo. He works out its area: (x + 2)(x + 3) = x² + 6.'),
        figure: { svg: figHook, alt: q('Hình vuông xanh cạnh x là tấm ảnh, nằm trong khung nét đứt dài x + 3, rộng x + 2. Phần bìa thêm có dấu hỏi. Bên cạnh ghi (x + 2)(x + 3) = x² + 6 kèm dấu hỏi.',
          'A blue square of side x is the photo, inside a dashed outline x + 3 long and x + 2 wide. The extra card has question marks. Next to it: (x + 2)(x + 3) = x² + 6 with a question mark.') },
        prompt: q('Diện tích tấm bìa bằng biểu thức nào?', 'Which expression gives the area of the card?'),
        options: [
          { text: q('x² + 6, như Minh tính', 'x² + 6, as Minh says') },
          { text: q('x² + 5x + 6', 'x² + 5x + 6') },
          { text: q('x² + 5x', 'x² + 5x') }
        ],
        answer: 1,
        reveal: q('Đáp án là x² + 5x + 6. Minh chỉ nhân x với x và 2 với 3, nên sót hai dải bìa 3x và 2x. Thử x = 10 thì tấm bìa có diện tích 12 · 13 = 156 cm², còn x² + 6 chỉ bằng 106.\nHôm nay con sẽ nhân đa thức mà không sót mảnh nào, rồi học cả cộng, trừ, chia đa thức.',
          'It is x² + 5x + 6. Minh only multiplied x by x and 2 by 3, so he left out the two strips 3x and 2x. Try x = 10: the card is 12 · 13 = 156 cm², but x² + 6 is only 106.\nToday you will multiply polynomials without losing a piece, and also add, subtract and divide them.')
      },

      explore: {
        intro: q('Lưới nhân đặt các hạng tử của A ở cột trái, của B ở hàng trên. Con bấm **Nhân một ô** để điền từng tích, rồi bấm **Thu gọn**. Sau đó thử cả chế độ Trừ và Chia nhé.',
          'The grid puts the terms of A down the left and the terms of B along the top. Press **Fill one cell** to add one product at a time, then press **Collect**. Then try the Subtract and Divide modes.'),
        widget: 'm8-poly-ops/mul-grid',
        tasks: [
          { id: 'cross', auto: true, text: q('Chọn (x + 2)(x + 3) và điền đủ các ô. Lưới có mấy tích, nhiều hơn x² + 6 của Minh ở đâu?', 'Pick (x + 2)(x + 3) and fill every cell. How many products are there, and what does Minh\'s x² + 6 leave out?') },
          { id: 'collect', auto: true, text: q('Bấm Thu gọn. Những ô nào cùng màu và chúng gộp lại thành gì?', 'Press Collect. Which cells share a colour, and what do they combine into?') },
          { id: 'flip', auto: true, text: q('Ở chế độ Trừ, con bấm Bỏ ngoặc. Những thẻ nào đổi dấu?', 'In Subtract mode, press Remove brackets. Which tiles change sign?') },
          { id: 'divide', auto: true, text: q('Ở chế độ Chia, con tìm phép chia có hạng tử bị gạch đỏ. Vì sao hạng tử đó không chia được?', 'In Divide mode, find a division with a red-crossed term. Why can that term not be divided?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Ở bước 2, phép tính nào làm xong cũng cần **thu gọn**, tức là gom các hạng tử đồng dạng như bài trước. Ta xem từng phép tính, bắt đầu từ cộng và trừ.',
            'In step 2 every operation ended with **collecting like terms**, as in the last lesson. Let us look at each operation, starting with adding and subtracting.') },
          { type: 'chain', title: q('Cộng, trừ: bỏ ngoặc rồi thu gọn', 'Add, subtract: remove brackets, then simplify'), items: [
            { svg: picPlus, alt: q('(x² + 2x) + (x² − x): thẻ x², x, x cộng thẻ x², −x. Gom lại được 2 thẻ x² và 1 thẻ x; một thẻ x với thẻ −x bị gạch vì bằng 0. Kết quả 2x² + x.',
              '(x² + 2x) + (x² − x): tiles x², x, x plus tiles x², −x. Gathered: 2 x² tiles and 1 x tile; one x and the −x are crossed out as 0. Result 2x² + x.'),
              text: q('Trước ngoặc là dấu cộng thì giữ nguyên dấu. Thu gọn thì x và −x khử nhau, còn 2x² + x.', 'A plus sign before the bracket keeps every sign. Then simplify: x and −x cancel, leaving 2x² + x.') },
            { svg: picFlip, alt: q('−(x² − 2x + 1): thẻ x², −x, −x, 1 trong ngoặc đều lật mặt thành −x², x, x, −1. Kết quả −x² + 2x − 1.',
              '−(x² − 2x + 1): the tiles x², −x, −x, 1 in the bracket all turn over into −x², x, x, −1. Result −x² + 2x − 1.'),
              text: q('Trước ngoặc là dấu trừ thì đổi dấu **mọi** hạng tử trong ngoặc, như lật mặt từng thẻ.', 'A minus sign before the bracket changes the sign of **every** term inside, like turning each tile over.') },
            { svg: picSub, alt: q('(3x² + 2x − 1) − (x² − 2x + 1) = 3x² + 2x − 1 − x² + 2x − 1, ba hạng tử sau được khoanh vì đổi dấu. Kết quả 2x² + 4x − 2.',
              '(3x² + 2x − 1) − (x² − 2x + 1) = 3x² + 2x − 1 − x² + 2x − 1, with the last three terms boxed because they changed sign. Result 2x² + 4x − 2.'),
              text: q('Trừ hai đa thức thì bỏ ngoặc, đổi dấu cả ba hạng tử của đa thức sau, rồi thu gọn.', 'To subtract, remove the brackets, change the sign of all three terms of the second polynomial, then simplify.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Trừ đa thức chỉ đổi dấu hạng tử đầu.”** Sai. Ta trừ cả đa thức nên mọi hạng tử trong ngoặc đều đổi dấu. Ví dụ (x² + x) − (x² − x) = 2x, không phải 0.',
            '**“To subtract, change the sign of the first term only.”** Wrong. You subtract the whole polynomial, so every term in the bracket changes sign. For example (x² + x) − (x² − x) = 2x, not 0.') },
          { type: 'check', question: { id: 'c-sub', type: 'mcq',
            prompt: q('(5x + 3) − (2x − 4) bằng bao nhiêu?', 'What is (5x + 3) − (2x − 4)?'),
            options: [
              { text: q('3x + 7', '3x + 7'), correct: true, feedback: q('Đúng rồi, bỏ ngoặc được 5x + 3 − 2x + 4, cả 2x và −4 đều đổi dấu.', 'Right. Removing the brackets gives 5x + 3 − 2x + 4: both 2x and −4 change sign.') },
              { text: q('3x − 1', '3x − 1'), feedback: q('Con mới đổi dấu 2x, chưa đổi dấu −4. Trừ −4 nghĩa là cộng 4.', 'You changed the sign of 2x but kept −4. Subtracting −4 means adding 4.') },
              { text: q('7x − 1', '7x − 1'), feedback: q('Con cộng nhầm hai đa thức rồi. Dấu trừ trước ngoặc đổi 2x thành −2x.', 'You added the two polynomials. The minus before the bracket turns 2x into −2x.') }
            ],
            explain: q('Trước ngoặc có dấu trừ thì đổi dấu mọi hạng tử trong ngoặc, rồi thu gọn.', 'A minus before a bracket changes every sign inside; then simplify.') } },
          { type: 'chain', title: q('Nhân đơn thức: cộng số mũ', 'Monomial times monomial: add the exponents'), items: [
            { svg: picXX, alt: q('Bên trái, hình vuông cạnh x có diện tích x · x = x². Bên phải, hai thẻ x ghép lại là x + x = 2x. Hai kết quả khác nhau.',
              'Left: a square of side x has area x · x = x². Right: two x tiles side by side make x + x = 2x. The results differ.'),
              text: q('x · x là diện tích hình vuông cạnh x, nên x · x = x², còn x + x = 2x.', 'x · x is the area of a square of side x, so x · x = x², while x + x = 2x.') },
            { svg: picPow, alt: q('x² là 2 thừa số x, x³ là 3 thừa số x. Nhân lại được 5 thừa số x, tức x⁵, không phải x⁶.',
              'x² is 2 factors x, x³ is 3 factors x. Together they make 5 factors x, that is x⁵, not x⁶.'),
              text: q('x² · x³ gồm 2 thừa số x và 3 thừa số x, tất cả 5 thừa số, nên xᵐ · xⁿ = xᵐ⁺ⁿ.', 'x² · x³ is 2 factors x and 3 more, 5 in all, so xᵐ · xⁿ = xᵐ⁺ⁿ.') },
            { svg: picMono, alt: q('2x · 3x² viết thành (2 · 3) · (x · x²), bằng 6x³. Nhân hệ số, cộng số mũ.',
              '2x · 3x² is rewritten as (2 · 3) · (x · x²), which is 6x³. Multiply the numbers, add the exponents.'),
              text: q('Nhân hai đơn thức thì nhân các hệ số và nhân các luỹ thừa cùng biến: 2x · 3x² = 6x³.', 'To multiply two monomials, multiply the coefficients and the powers of each variable: 2x · 3x² = 6x³.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“x · x = 2x” và “x² · x³ = x⁶.”** Sai. Nhân luỹ thừa cùng cơ số thì **cộng** số mũ, nên x² · x³ = x⁵. Thử x = 2: 4 · 8 = 32 = 2⁵, không phải 2⁶ = 64.',
            '**“x · x = 2x” and “x² · x³ = x⁶.”** Wrong. To multiply powers of the same base, **add** the exponents: x² · x³ = x⁵. Try x = 2: 4 · 8 = 32 = 2⁵, not 2⁶ = 64.') },
          { type: 'chain', title: q('Nhân đa thức: mỗi hạng tử nhân với mỗi hạng tử', 'Multiplying polynomials: every term times every term'), items: [
            { svg: picMonoPoly, alt: q('Hình chữ nhật cao x, dài x + 3 gồm 1 thẻ x² và 3 thẻ x. Diện tích x(x + 3) = x² + 3x.',
              'A rectangle x tall and x + 3 long holds 1 x² tile and 3 x tiles. Its area is x(x + 3) = x² + 3x.'),
              text: q('Khi nhân đơn thức với đa thức, ta nhân x với từng hạng tử, nên x(x + 3) = x² + 3x.', 'A monomial times a polynomial: multiply x by each term, so x(x + 3) = x² + 3x.') },
            { svg: picRect, alt: q('Hình chữ nhật cạnh x + 2 và x + 3 chia 4 mảnh: x² (1 thẻ x²), 3x (3 thẻ x đứng), 2x (2 thẻ x nằm), 6 (6 ô vuông đơn vị). Tổng x² + 5x + 6.',
              'A rectangle with sides x + 2 and x + 3 cut into 4 pieces: x² (1 x² tile), 3x (3 standing x tiles), 2x (2 lying x tiles), 6 (6 unit squares). Total x² + 5x + 6.'),
              text: q('Hình chữ nhật (x + 2)(x + 3) có 4 mảnh x², 3x, 2x, 6, thu gọn còn x² + 5x + 6.', 'The rectangle (x + 2)(x + 3) has 4 pieces x², 3x, 2x, 6, which simplify to x² + 5x + 6.') },
            { svg: picNum, alt: q('Với x = 4, hình chữ nhật 6 × 7 trên lưới có 42 ô: mảnh 16, 12, 8 và 6 ô. Còn x² + 6 chỉ bằng 22.',
              'With x = 4, the 6 × 7 rectangle on a grid has 42 cells: pieces of 16, 12, 8 and 6. But x² + 6 is only 22.'),
              text: q('x = 4: hình 6 × 7 có 42 ô = 16 + 12 + 8 + 6, còn x² + 6 chỉ 22.', 'At x = 4 the 6 × 7 rectangle has 42 cells = 16 + 12 + 8 + 6, while x² + 6 is only 22.') },
            { svg: picTable, alt: q('Bảng nhân (2x − 1)(x + 3): hàng 2x cho 2x² và 6x, hàng −1 cho −x và −3. Tổng 2x² + 5x − 3.',
              'Grid for (2x − 1)(x + 3): row 2x gives 2x² and 6x, row −1 gives −x and −3. Total 2x² + 5x − 3.'),
              text: q('Có số âm thì kẻ bảng như lưới nhân và giữ nguyên dấu, chẳng hạn (−1) · 3 = −3.', 'With negative terms, use a grid and keep the signs: (−1) · 3 = −3.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“(x + 2)(x + 3) = x² + 6.”** Sai. Cách này chỉ nhân đầu với đầu, cuối với cuối nên sót hai tích 3x và 2x. Thử x = 10: 12 · 13 = 156, còn x² + 6 = 106.',
            '**“(x + 2)(x + 3) = x² + 6.”** Wrong. It only multiplies first by first and last by last, so it misses the two products 3x and 2x. Try x = 10: 12 · 13 = 156, but x² + 6 = 106.') },
          { type: 'check', question: { id: 'c-mul', type: 'mcq',
            prompt: q('(x − 2)(x + 5) bằng biểu thức nào?', 'Which expression equals (x − 2)(x + 5)?'),
            options: [
              { text: q('x² + 3x − 10', 'x² + 3x − 10'), correct: true, feedback: q('Chính xác, bốn tích là x², 5x, −2x, −10 và 5x − 2x = 3x.', 'Correct. The four products are x², 5x, −2x, −10, and 5x − 2x = 3x.') },
              { text: q('x² − 10', 'x² − 10'), feedback: q('Con quên hai tích chéo x · 5 và (−2) · x rồi.', 'You forgot the two cross products x · 5 and (−2) · x.') },
              { text: q('x² + 3x + 10', 'x² + 3x + 10'), feedback: q('Tích cuối bị sai dấu, vì (−2) · 5 = −10 (âm nhân dương ra âm).', 'The last product has the wrong sign: (−2) · 5 = −10, since negative times positive is negative.') },
              { text: q('x² − 3x − 10', 'x² − 3x − 10'), feedback: q('Con bị nhầm dấu hai tích chéo rồi. Ta có x · 5 = 5x và (−2) · x = −2x, cộng lại thành +3x.', 'You swapped the signs of the cross products: x · 5 = 5x and (−2) · x = −2x, which add to +3x.') }
            ],
            explain: q('Nhân đủ 2 × 2 = 4 tích, giữ đúng dấu từng tích rồi gom các hạng tử đồng dạng.', 'Get all 2 × 2 = 4 products, keep each sign, then gather like terms.') } },
          { type: 'chain', title: q('Chia đa thức cho đơn thức: chia từng hạng tử', 'Dividing by a monomial: divide each term'), items: [
            { svg: picDivMono, alt: q('6x⁵ : 2x²: ở trên có số 6 và 5 thừa số x, ở dưới có số 2 và 2 thừa số x. Gạch 2 cặp x giống nhau, còn 3 thừa số x. 6 : 2 = 3, nên thương là 3x³.',
              '6x⁵ : 2x²: on top the number 6 and 5 factors x, below the number 2 and 2 factors x. Cross out 2 matching pairs; 3 factors x are left. 6 : 2 = 3, so the quotient is 3x³.'),
              text: q('Chia hệ số, trừ số mũ: 6x⁵ : 2x² = 3x³, vì 6 : 2 = 3 và 5 − 2 = 3.', 'Dividing monomials: divide the coefficients, subtract the exponents. 6x⁵ : 2x² = 3x³, since 6 : 2 = 3 and 5 − 2 = 3.') },
            { svg: picDivPoly, alt: q('(6x³ − 4x² + 2x) : 2x: mỗi hạng tử 6x³, −4x², 2x chia cho 2x được 3x², −2x, 1. Thương là 3x² − 2x + 1.',
              '(6x³ − 4x² + 2x) : 2x: each term 6x³, −4x², 2x divided by 2x gives 3x², −2x, 1. The quotient is 3x² − 2x + 1.'),
              text: q('Muốn chia đa thức cho đơn thức, ta chia **từng** hạng tử cho 2x rồi cộng các kết quả lại.', 'To divide a polynomial by a monomial, divide **each** term by 2x, then add the results.') },
            { svg: picNotExact, alt: q('(x³ + 2x² + 5) : x²: x³ : x² = x và 2x² : x² = 2 được đánh dấu đúng, còn 5 : x² bị gạch đỏ. Cả đa thức không chia hết.',
              '(x³ + 2x² + 5) : x²: x³ : x² = x and 2x² : x² = 2 are ticked, but 5 : x² gets a red cross. The polynomial is not divisible.'),
              text: q('Số 5 không có x nên không chia hết cho x². Một hạng tử không chia được là cả đa thức không chia hết.', 'The term 5 has no x, so it is not divisible by x². One bad term makes the whole polynomial not divisible.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Chia đa thức cho đơn thức thì chỉ chia hạng tử đầu.”** Sai. Phải chia mọi hạng tử: (6x² + 4x) : 2x = 3x + 2, không phải 3x + 4x. Nhân lại để thử: 2x(3x + 2) = 6x² + 4x.',
            '**“Divide only the first term by the monomial.”** Wrong. Divide every term: (6x² + 4x) : 2x = 3x + 2, not 3x + 4x. Multiply back to check: 2x(3x + 2) = 6x² + 4x.') },
          { type: 'check', question: { id: 'c-div', type: 'mcq',
            prompt: q('(8x³ − 4x) : 4x bằng bao nhiêu?', 'What is (8x³ − 4x) : 4x?'),
            options: [
              { text: q('2x² − 1', '2x² − 1'), correct: true, feedback: q('Chuẩn rồi, 8x³ : 4x = 2x² và −4x : 4x = −1.', 'Right: 8x³ : 4x = 2x² and −4x : 4x = −1.') },
              { text: q('2x² − 4x', '2x² − 4x'), feedback: q('Con mới chia hạng tử đầu. Hạng tử −4x cũng phải chia cho 4x.', 'You divided only the first term. −4x must be divided by 4x too.') },
              { text: q('2x³ − 1', '2x³ − 1'), feedback: q('Con chia hệ số rồi nhưng quên trừ số mũ. Ta có x³ : x = x², vì 3 − 1 = 2.', 'You divided the numbers but did not subtract the exponents: x³ : x = x², since 3 − 1 = 2.') },
              { text: q('2x²', '2x²'), feedback: q('−4x : 4x = −1, không phải 0, vì một số khác 0 chia cho chính nó thì bằng 1.', '−4x : 4x = −1, not 0: a non-zero number divided by itself is 1.') }
            ],
            explain: q('Khi chia từng hạng tử, con chia hệ số, trừ số mũ và giữ đúng dấu.', 'Divide each term: divide the coefficients, subtract the exponents, keep the sign.') } },
          { type: 'callout', kind: 'model', text: q('Hình chữ nhật và thẻ chỉ vẽ được khi x và các hạng tử dương, vì cạnh là độ dài. Quy tắc nhân, chia thì vẫn đúng với mọi số, kể cả số âm.',
            'Rectangles and tiles only work when x and the terms are positive, because sides are lengths. The rules for multiplying and dividing hold for every number, negatives included.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ có “Đa thức” ở giữa và bốn góc. Cộng, trừ: −(x − 1) = −x + 1, đổi dấu mọi hạng tử. Nhân đơn thức: x² · x³ = x⁵, cộng số mũ 2 + 3 = 5. Nhân đa thức: hình chữ nhật (x + 2)(x + 3) chia 4 mảnh, bằng x² + 5x + 6. Phép chia: (6x² + 4x) : 2x = 3x + 2, chia từng hạng tử.',
            'A map with “Polynomials” in the middle and four corners. Add, subtract: −(x − 1) = −x + 1, change every sign. Monomials: x² · x³ = x⁵, add the exponents 2 + 3 = 5. Multiply: the rectangle (x + 2)(x + 3) in 4 pieces equals x² + 5x + 6. Division: (6x² + 4x) : 2x = 3x + 2, divide each term.'),
          caption: q('Bốn phép tính với đa thức trong một hình.', 'The four operations on polynomials in one picture.') },
        keyPoints: [
          { svg: picFlip, alt: q('−(x² − 2x + 1) = −x² + 2x − 1: mọi thẻ đều lật mặt.', '−(x² − 2x + 1) = −x² + 2x − 1: every tile turns over.'),
            text: q('Trước ngoặc có dấu trừ thì đổi dấu mọi hạng tử trong ngoặc.', 'A minus before a bracket changes the sign of every term inside.') },
          { svg: picPow, alt: q('x² · x³ = x⁵ vì có 5 thừa số x.', 'x² · x³ = x⁵ because there are 5 factors x.'),
            text: q('Nhân luỹ thừa cùng cơ số: cộng số mũ, xᵐ · xⁿ = xᵐ⁺ⁿ.', 'Multiplying powers of the same base adds the exponents: xᵐ · xⁿ = xᵐ⁺ⁿ.') },
          { svg: picRect, alt: q('(x + 2)(x + 3) gồm 4 mảnh x², 3x, 2x, 6, bằng x² + 5x + 6.', '(x + 2)(x + 3) has 4 pieces x², 3x, 2x, 6: x² + 5x + 6.'),
            text: q('Mỗi hạng tử nhân với mỗi hạng tử, rồi thu gọn.', 'Multiply every term by every term, then simplify.') },
          { svg: picDivPoly, alt: q('(6x³ − 4x² + 2x) : 2x = 3x² − 2x + 1.', '(6x³ − 4x² + 2x) : 2x = 3x² − 2x + 1.'),
            text: q('Chia đa thức cho đơn thức thì chia từng hạng tử rồi cộng lại.', 'Divide a polynomial by a monomial term by term, then add.') },
          { svg: picNotExact, alt: q('5 không chia hết cho x², nên x³ + 2x² + 5 không chia hết cho x².', '5 is not divisible by x², so x³ + 2x² + 5 is not divisible by x².'),
            text: q('Đa thức chia hết khi mọi hạng tử đều chia hết cho đơn thức.', 'It divides exactly only when every term is divisible by the monomial.') }
        ],
        links: [
          { lesson: 'm8-polynomials', note: q('Ở bài trước con đã gom các đơn thức đồng dạng để thu gọn đa thức. Bài này cộng, trừ, nhân hay chia xong đều phải thu gọn đúng như thế, ví dụ 3x + 2x = 5x.',
            'In the last lesson you gathered like terms to simplify a polynomial. Here every sum, difference, product and quotient ends with the same step, for example 3x + 2x = 5x.') },
          { lesson: 'm8-identities', note: q('Bài sau dùng ngay phép nhân đa thức: (a + b)² = (a + b)(a + b) = a² + ab + ba + b² = a² + 2ab + b².',
            'The next lesson uses polynomial multiplication straight away: (a + b)² = (a + b)(a + b) = a² + ab + ba + b² = a² + 2ab + b².') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-flip', type: 'mcq', kind: 'find-error',
            prompt: q('Hà viết (4x² + 3x − 2) − (x² − x + 5) = 3x² + 2x + 3. Hà sai ở đâu?', 'Ha writes (4x² + 3x − 2) − (x² − x + 5) = 3x² + 2x + 3. What is Ha\'s mistake?'),
            options: [
              { text: q('Hà chỉ đổi dấu hạng tử đầu', 'Ha changed only the first sign'), correct: true, feedback: q('Đúng vậy, Hà chỉ đổi x² thành −x² mà giữ nguyên −x và +5. Đổi dấu cả ba thì được 3x² + 4x − 7.', 'Yes. Ha turned x² into −x² but kept −x and +5. Changing all three gives 3x² + 4x − 7.') },
              { text: q('Hà làm đúng, không sai chỗ nào', 'Ha is right, there is no mistake'), feedback: q('Thử với x = 1 thì vế trái bằng 5 − 5 = 0, còn 3x² + 2x + 3 lại bằng 8. Hai kết quả khác nhau nên Hà sai.', 'Try x = 1: the left side is 5 − 5 = 0, but 3x² + 2x + 3 is 8. They differ, so Ha is wrong.') },
              { text: q('Hà phải đổi dấu cả đa thức đầu', 'Ha must change the first one too'), feedback: q('Dấu trừ chỉ đứng trước ngoặc thứ hai, nên đa thức thứ nhất giữ nguyên dấu.', 'The minus stands only before the second bracket, so the first polynomial keeps its signs.') }
            ],
            explain: q('Trừ một đa thức là đổi dấu mọi hạng tử của đa thức đó rồi cộng lại.', 'Subtracting a polynomial means changing the sign of all its terms and adding them.') },

          { id: 'p-pow', type: 'mcq', kind: 'explain',
            prompt: q('x³ · x⁴ bằng bao nhiêu?', 'What is x³ · x⁴?'),
            options: [
              { text: q('x⁷', 'x⁷'), correct: true, feedback: q('Chính xác, 3 thừa số x nhân 4 thừa số x là 7 thừa số x.', 'Correct: 3 factors x times 4 factors x make 7 factors x.') },
              { text: q('x¹²', 'x¹²'), feedback: q('Con nhân nhầm hai số mũ 3 · 4 rồi. Đếm số thừa số x thì chỉ có 3 + 4 = 7.', 'You multiplied the exponents, 3 · 4. Counting the factors x gives only 3 + 4 = 7.') },
              { text: q('2x⁷', '2x⁷'), feedback: q('Hệ số của mỗi đơn thức là 1, mà 1 · 1 = 1. Số 2 chỉ có khi cộng x⁷ + x⁷.', 'Each coefficient is 1, and 1 · 1 = 1. A 2 appears only when you add x⁷ + x⁷.') }
            ],
            explain: q('Nhân luỹ thừa cùng cơ số thì cộng số mũ, tức là xᵐ · xⁿ = xᵐ⁺ⁿ.', 'xᵐ · xⁿ = xᵐ⁺ⁿ: to multiply powers of the same base, add the exponents.') },

          { id: 'p-divisible', type: 'classify', kind: 'explain',
            prompt: q('Đơn thức nào chia hết cho 2x²?', 'Which monomials are divisible by 2x²?'),
            buckets: [{ id: 'yes', label: q('Chia hết cho 2x²', 'Divisible by 2x²') }, { id: 'no', label: q('Không chia hết', 'Not divisible') }],
            items: [
              { text: q('6x³', '6x³'), bucket: 'yes', feedback: q('x có mũ 3, không nhỏ hơn 2, nên 6x³ : 2x² = 3x.', 'x has exponent 3, not less than 2: 6x³ : 2x² = 3x.') },
              { text: q('4x²y', '4x²y'), bucket: 'yes', feedback: q('Có x² để chia, còn y giữ lại nên 4x²y : 2x² = 2y.', 'It has x², and y simply stays: 4x²y : 2x² = 2y.') },
              { text: q('−2x²', '−2x²'), bucket: 'yes', feedback: q('Cùng phần biến x², thương là −2 : 2 = −1.', 'Same variable part x²; the quotient is −2 : 2 = −1.') },
              { text: q('5x', '5x'), bucket: 'no', feedback: q('x chỉ có mũ 1, nhỏ hơn mũ 2 của x² nên không chia hết.', 'x has exponent 1 only, less than the 2 in x², so it is not divisible.') },
              { text: q('8xy²', '8xy²'), bucket: 'no', feedback: q('Hệ số 8 chia được, nhưng x chỉ có mũ 1. Số mũ của y không bù sang cho x được.', 'The 8 divides, but x has exponent 1 only. The exponent of y does not help x.') },
              { text: q('7', '7'), bucket: 'no', feedback: q('Số 7 không có biến x nào, nên không chia hết cho x².', '7 has no x at all, so it is not divisible by x².') }
            ],
            explain: q('Đơn thức A chia hết cho B khi mỗi biến của B đều có trong A với số mũ không nhỏ hơn.', 'A is divisible by B when every variable of B is in A with an exponent at least as large.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu đổi (x + 2)(x + 3) thành (x + 2)(x − 3) thì tích bằng biểu thức nào?', 'If (x + 2)(x + 3) becomes (x + 2)(x − 3), what is the product?'),
            options: [
              { text: q('x² − x − 6', 'x² − x − 6'), correct: true, feedback: q('Đúng thế, bốn tích là x², −3x, 2x, −6, mà −3x + 2x = −x.', 'Yes: the four products are x², −3x, 2x, −6, and −3x + 2x = −x.') },
              { text: q('x² + x − 6', 'x² + x − 6'), feedback: q('Con bị ngược dấu hai tích chéo rồi. Ta có x · (−3) = −3x còn 2 · x = 2x, cộng lại ra −x.', 'The cross products are swapped: x · (−3) = −3x and 2 · x = 2x, which add to −x.') },
              { text: q('x² − x + 6', 'x² − x + 6'), feedback: q('2 · (−3) = −6, vì dương nhân âm ra âm.', '2 · (−3) = −6: positive times negative is negative.') },
              { text: q('x² − 6', 'x² − 6'), feedback: q('Con quên hai tích chéo −3x và 2x rồi. Gộp lại vẫn còn −x chứ không mất đi đâu.', 'You left out the cross products −3x and 2x. Together they are −x, which does not vanish.') }
            ],
            explain: q('Đổi một dấu trong thừa số thì các tích chứa nó đổi dấu theo, nên kẻ lại lưới cho chắc.', 'Changing one sign in a factor changes the sign of every product that uses it, so redo the grid.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: q('Nhân (2x + 1)(x + 3) được 2x² + 6x + x + 3. Bước tiếp theo con làm gì?', 'Multiplying (2x + 1)(x + 3) gives 2x² + 6x + x + 3. What is the next step?'),
            figure: {
              svg: "<svg viewBox=\"0 0 400 373\" role=\"img\" aria-label=\"Sơ đồ nối nhân đa thức với thu gọn đơn thức đồng dạng\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"141\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bước 1: Nhân đa thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Step 1: Multiply</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">2x² + 6x + x + 3</text><text x=\"200\" text-anchor=\"middle\" fill=\"#92400E\" font-weight=\"700\" y=\"137\" font-size=\"22\">6x + x</text><path d=\"M200,161 L200,189 M193,180 L200,189 L207,180\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"195\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"229\" font-size=\"22\">Bước 2: Thu gọn (Bài trước)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"18\">Step 2: Simplify (Earlier)</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"286\" font-size=\"24\">2x² + ? + 3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"318\" font-size=\"22\">Gom các hạng tử đồng dạng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"18\">Combine like terms</text></g></svg>",
              alt: q('Nhân đa thức xong luôn nối về bước thu gọn đơn thức đồng dạng của bài trước.', 'After multiplying polynomials, always finish by combining like terms from the earlier lesson.')
            },
            options: [
              { text: q('Gộp 6x và x thành 7x', 'Combine 6x and x into 7x'), correct: true, feedback: q('Chuẩn rồi, 6x và x đồng dạng nên cộng hệ số 6 + 1 = 7, như thu gọn ở bài trước.', 'Right. 6x and x are like terms, so add the coefficients 6 + 1 = 7, as when simplifying in the last lesson.') },
              { text: q('Gộp 2x² và 6x thành 8x³', 'Combine 2x² and 6x into 8x³'), feedback: q('2x² và 6x khác phần biến nên không gộp được. Phép cộng cũng không cộng số mũ.', '2x² and 6x have different variable parts, so they do not combine. Adding never adds exponents.') },
              { text: q('Để nguyên, nhân xong là xong', 'Leave it: multiplying is all'), feedback: q('Còn hai hạng tử đồng dạng là chưa thu gọn. Kết quả cuối là 2x² + 7x + 3.', 'Two like terms are still there, so it is not simplified. The final answer is 2x² + 7x + 3.') }
            ],
            explain: q('Nhân xong luôn thu gọn, gom các hạng tử đồng dạng như ở bài Đơn thức và đa thức.', 'After multiplying, always simplify by gathering like terms, as in the lesson on monomials and polynomials.') },

          { id: 'p-expand', type: 'numeric', kind: 'compute',
            prompt: q('(x + 5)(x + 1) = x² + bx + 5. Số b bằng bao nhiêu?', '(x + 5)(x + 1) = x² + bx + 5. What is b?'),
            answer: 6, tolerance: 0,
            commonErrors: [
              { value: 5, feedback: q('Con mới lấy tích 5 · x = 5x, còn thiếu tích x · 1 = x.', 'You took only 5 · x = 5x and missed x · 1 = x.') },
              { value: 1, feedback: q('Con mới lấy tích x · 1 = x, còn thiếu tích 5 · x = 5x.', 'You took only x · 1 = x and missed 5 · x = 5x.') },
              { value: 0, feedback: q('Con bỏ quên cả hai tích chéo x · 1 và 5 · x.', 'You left out both cross products, x · 1 and 5 · x.') }
            ],
            wrongFeedback: q('Con kẻ lưới 2 × 2 để tính x · x, x · 1, 5 · x, 5 · 1 rồi gom các hạng tử chứa x.', 'Draw a 2 × 2 grid: x · x, x · 1, 5 · x, 5 · 1, then gather the x terms.'),
            explain: q('x · 1 + 5 · x = x + 5x = 6x, nên b = 6.', 'x · 1 + 5 · x = x + 5x = 6x, so b = 6.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước nhân hai đa thức bằng lưới nhân theo đúng thứ tự.', 'Put the steps for multiplying two polynomials with a grid in order.'),
            items: [
              { text: q('Viết hạng tử của A ở cột trái, của B ở hàng trên', 'Write the terms of A down the left and of B along the top') },
              { text: q('Điền mỗi ô bằng tích của hai hạng tử', 'Fill each cell with the product of its two terms') },
              { text: q('Tìm các ô đồng dạng (cùng phần biến)', 'Find the cells that are like terms') },
              { text: q('Cộng các ô đồng dạng rồi viết kết quả', 'Add the like cells and write the result') }
            ],
            wrongFeedback: q('Phải có đủ các tích rồi mới tìm được ô đồng dạng để gom.', 'You need all the products before you can find like cells to gather.'),
            explain: q('Kẻ lưới, điền đủ tích rồi thu gọn thì sẽ không sót tích nào và không gộp nhầm.', 'Draw the grid, fill in every product, then simplify: nothing missed, nothing wrongly combined.') },

          { id: 'p-div', type: 'mcq', kind: 'explain',
            prompt: q('(9x⁴ − 6x³ + 3x²) : 3x² bằng bao nhiêu?', 'What is (9x⁴ − 6x³ + 3x²) : 3x²?'),
            options: [
              { text: q('3x² − 2x + 1', '3x² − 2x + 1'), correct: true, feedback: q('Đúng rồi, ba thương là 3x², −2x và 3x² : 3x² = 1.', 'Right: the three quotients are 3x², −2x and 3x² : 3x² = 1.') },
              { text: q('3x² − 2x', '3x² − 2x'), feedback: q('3x² : 3x² = 1, không phải 0. Thiếu số 1 thì nhân lại chỉ được 9x⁴ − 6x³.', '3x² : 3x² = 1, not 0. Without the 1, multiplying back gives only 9x⁴ − 6x³.') },
              { text: q('3x² − 6x³ + 3x²', '3x² − 6x³ + 3x²'), feedback: q('Con mới chia hạng tử đầu, hai hạng tử sau cũng phải chia cho 3x².', 'You divided only the first term. The other two must be divided by 3x² as well.') },
              { text: q('3x⁶ − 2x⁵ + x⁴', '3x⁶ − 2x⁵ + x⁴'), feedback: q('Con cộng nhầm số mũ như phép nhân rồi. Phép chia thì trừ số mũ, ví dụ 4 − 2 = 2.', 'You added the exponents as in multiplication. Division subtracts them: 4 − 2 = 2.') }
            ],
            explain: q('Chia từng hạng tử rồi thử lại bằng cách nhân thương với đơn thức chia.', 'Divide each term, and check by multiplying the quotient by the divisor.') }
        ]
      },

      apply: {
        intro: q('Đa thức giúp tính diện tích hay tiền khi chưa biết số cụ thể. Con thử vài bài nhé.', 'Polynomials work out areas and money before the exact numbers are known. Try these.'),
        figure: { svg: figYard,
          alt: q('Sân vuông cũ cạnh x m (màu xanh) được nới thêm dải 4x bên phải, dải 2x bên dưới và góc 8 m². Vẽ đúng tỉ lệ khi x = 10.',
            'The old square yard of side x m (blue) gets a 4x strip on the right, a 2x strip below and an 8 m² corner. Drawn to scale for x = 10.'),
          caption: q('Sân cũ cạnh x m; sân mới dài thêm 4 m, rộng thêm 2 m.', 'Old yard: side x m. New yard: 4 m longer, 2 m wider.') },
        questions: [
          { id: 'a-extra', type: 'mcq', kind: 'real-world',
            prompt: q('Sân vuông cạnh x m được nới thành hình chữ nhật dài x + 4 (m), rộng x + 2 (m). Diện tích tăng thêm bao nhiêu mét vuông?', 'A square yard of side x m becomes a rectangle x + 4 (m) long and x + 2 (m) wide. How many square metres are added?'),
            options: [
              { text: q('6x + 8', '6x + 8'), correct: true, feedback: q('Chuẩn rồi, (x + 4)(x + 2) = x² + 6x + 8, bỏ sân cũ x² còn 6x + 8.', 'Right: (x + 4)(x + 2) = x² + 6x + 8; take away the old x² and 6x + 8 is left.') },
              { text: q('8', '8'), feedback: q('8 chỉ là mảnh góc 4 × 2. Hai dải 4x và 2x dọc hai cạnh cũng là phần thêm.', '8 is only the 4 × 2 corner. The strips 4x and 2x along the sides are added too.') },
              { text: q('x² + 6x + 8', 'x² + 6x + 8'), feedback: q('Đó là diện tích cả sân mới. Phần tăng thêm phải trừ đi sân cũ x².', 'That is the whole new yard. For the added part, subtract the old x².') },
              { text: q('6x', '6x'), feedback: q('Con quên mảnh góc 4 × 2 = 8 m² ở chỗ hai dải gặp nhau.', 'You forgot the 4 × 2 = 8 m² corner where the strips meet.') }
            ],
            explain: q('Phần thêm = diện tích mới − diện tích cũ = (x + 4)(x + 2) − x².', 'Added part = new area − old area = (x + 4)(x + 2) − x².') },

          { id: 'a-extra-10', type: 'numeric', kind: 'real-world',
            prompt: q('Với x = 10, diện tích sân tăng thêm bao nhiêu mét vuông?', 'With x = 10, how many square metres are added?'),
            answer: 68, tolerance: 0, unit: q('m²', 'm²'),
            commonErrors: [
              { value: 8, feedback: q('Đó mới là mảnh góc. Còn hai dải 4x = 40 và 2x = 20 nữa.', 'That is just the corner. The strips 4x = 40 and 2x = 20 are also added.') },
              { value: 168, feedback: q('Đó là diện tích cả sân mới 14 · 12. Con cần trừ đi sân cũ 10 · 10 = 100.', 'That is the whole new yard, 14 · 12. Subtract the old 10 · 10 = 100.') },
              { value: 60, feedback: q('Con quên mảnh góc 4 · 2 = 8 m².', 'You forgot the 4 · 2 = 8 m² corner.') }
            ],
            wrongFeedback: q('Con thay x = 10 vào 6x + 8 để tính.', 'Put x = 10 into 6x + 8.'),
            explain: q('6 · 10 + 8 = 68 m², đúng bằng 14 · 12 − 10 · 10 = 168 − 100.', '6 · 10 + 8 = 68 m², the same as 14 · 12 − 10 · 10 = 168 − 100.') },

          { id: 'a-cloth', type: 'mcq', kind: 'real-world',
            prompt: q('Tấm vải hình chữ nhật có diện tích 6x² + 3x (dm²), chiều rộng 3x dm. Chiều dài tấm vải là bao nhiêu?', 'A rectangle of cloth has area 6x² + 3x (dm²) and width 3x dm. How long is it?'),
            options: [
              { text: q('2x + 1 (dm)', '2x + 1 (dm)'), correct: true, feedback: q('Rất tốt, (6x² + 3x) : 3x = 2x + 1. Thử lại: 3x(2x + 1) = 6x² + 3x.', 'Right: (6x² + 3x) : 3x = 2x + 1. Check: 3x(2x + 1) = 6x² + 3x.') },
              { text: q('2x + 3x (dm)', '2x + 3x (dm)'), feedback: q('Con mới chia 6x² cho 3x thôi. Hạng tử 3x cũng phải chia, được 3x : 3x = 1.', 'You divided only 6x² by 3x. The term 3x must be divided too: 3x : 3x = 1.') },
              { text: q('2x (dm)', '2x (dm)'), feedback: q('3x : 3x = 1, không phải 0. Thiếu 1 thì diện tích chỉ còn 6x².', '3x : 3x = 1, not 0. Without it the area would only be 6x².') }
            ],
            explain: q('Chiều dài = diện tích : chiều rộng, chia từng hạng tử.', 'Length = area : width, dividing term by term.') },

          { id: 'a-money', type: 'mcq', kind: 'real-world',
            prompt: q('Ví của An có 3x + 5 nghìn đồng. An mua bút hết x − 2 nghìn đồng. An còn lại bao nhiêu nghìn đồng?', 'An has 3x + 5 thousand dong. A pen costs x − 2 thousand dong. How much does An have left, in thousand dong?'),
            options: [
              { text: q('2x + 7', '2x + 7'), correct: true, feedback: q('Chính xác, (3x + 5) − (x − 2) = 3x + 5 − x + 2 = 2x + 7.', 'Correct: (3x + 5) − (x − 2) = 3x + 5 − x + 2 = 2x + 7.') },
              { text: q('2x + 3', '2x + 3'), feedback: q('Con quên đổi dấu −2. Trừ đi −2 nghĩa là cộng thêm 2.', 'You did not change the sign of −2. Subtracting −2 adds 2.') },
              { text: q('4x + 3', '4x + 3'), feedback: q('Con cộng nhầm tiền bút vào rồi. Mua bút thì tiền trong ví phải bớt đi.', 'You added the pen\'s price. Buying a pen takes money away.') }
            ],
            explain: q('Số tiền còn lại = tiền có − tiền tiêu; bỏ ngoặc thì đổi dấu mọi hạng tử.', 'Money left = money held − money spent; removing the bracket changes every sign.') }
        ],
        mission: q('Con cắt bìa thành 1 hình vuông to (x²), 5 thẻ dài (x) và 6 ô vuông nhỏ (1), cạnh ô nhỏ bằng bề rộng thẻ dài. Xếp hết thành một hình chữ nhật rồi đọc hai cạnh, con sẽ thấy (x + 2)(x + 3) = x² + 5x + 6.',
          'Cut card into 1 big square (x²), 5 long strips (x) and 6 small squares (1); a small square is as wide as a strip. Fit them all into one rectangle and read its sides: (x + 2)(x + 3) = x² + 5x + 6.')
      },

      review: {
        cards: [
          { id: 'flip-all', front: q('Vì sao trước ngoặc có dấu trừ thì phải đổi dấu mọi hạng tử trong ngoặc?', 'Why does a minus before a bracket change the sign of every term inside?'),
            back: q('Vì ta trừ cả đa thức chứ không trừ riêng hạng tử đầu, nên −(a − b + c) = −a + b − c.', 'Because you subtract the whole polynomial, not just its first term: −(a − b + c) = −a + b − c.'),
            figure: { svg: picFlip, alt: q('Mọi thẻ trong ngoặc đều lật mặt.', 'Every tile in the bracket turns over.') } },
          { id: 'add-exp', front: q('Vì sao x² · x³ = x⁵ mà không phải x⁶?', 'Why is x² · x³ = x⁵ and not x⁶?'),
            back: q('Đếm số thừa số thì 2 thừa số x với 3 thừa số x là 5 thừa số, nên ta cộng số mũ chứ không nhân.', 'Count the factors: 2 factors x and 3 more make 5. Exponents add; they do not multiply.'),
            figure: { svg: picPow, alt: q('2 thừa số x và 3 thừa số x thành 5 thừa số x.', '2 factors x and 3 factors x make 5 factors x.') } },
          { id: 'x-times-x', front: q('x · x bằng bao nhiêu? Vì sao không phải 2x?', 'What is x · x? Why is it not 2x?'),
            back: q('x · x = x², là diện tích hình vuông cạnh x. Còn 2x là x + x.', 'x · x = x², the area of a square of side x. 2x is x + x.'),
            figure: { svg: picXX, alt: q('Hình vuông x² và hai thẻ x ghép thành 2x.', 'The square x² and two x tiles making 2x.') } },
          { id: 'cross-terms', front: q('(x + 2)(x + 3) gồm mấy tích? Kết quả là gì?', 'How many products are in (x + 2)(x + 3)? What is the result?'),
            back: q('Bốn tích x², 3x, 2x, 6. Thu gọn được x² + 5x + 6.', 'Four products: x², 3x, 2x, 6. Simplified: x² + 5x + 6.'),
            figure: { svg: picRect, alt: q('Hình chữ nhật (x + 2)(x + 3) chia 4 mảnh.', 'The rectangle (x + 2)(x + 3) in 4 pieces.') } },
          { id: 'div-each', front: q('Chia (6x³ − 4x² + 2x) cho 2x thế nào?', 'How do you divide (6x³ − 4x² + 2x) by 2x?'),
            back: q('Chia từng hạng tử cho 2x, được 3x² − 2x + 1.', 'Divide each term by 2x: 3x² − 2x + 1.'),
            figure: { svg: picDivPoly, alt: q('Mỗi hạng tử chia cho 2x.', 'Each term divided by 2x.') } },
          { id: 'exact', front: q('Khi nào đa thức chia hết cho đơn thức? Cho ví dụ không chia hết.', 'When is a polynomial divisible by a monomial? Give an example that is not.'),
            back: q('Khi mọi hạng tử đều chia hết cho đơn thức. Ví dụ x³ + 2x² + 5 không chia hết cho x², vì 5 không có x.', 'When every term is divisible by it. For example x³ + 2x² + 5 is not divisible by x², because 5 has no x.'),
            figure: { svg: picNotExact, alt: q('5 : x² bị gạch đỏ.', '5 : x² gets a red cross.') } },
          { id: 'check-back', front: q('Làm sao kiểm tra một phép chia đa thức cho đơn thức?', 'How do you check a division of a polynomial by a monomial?'),
            back: q('Nhân thương với đơn thức chia. Ví dụ 2x(3x + 2) = 6x² + 4x, đúng bằng đa thức bị chia.', 'Multiply the quotient by the divisor. For example 2x(3x + 2) = 6x² + 4x, exactly the polynomial you divided.') },
          { id: 'to-identities', front: q('Nhân (a + b)(a + b) được gì?', 'What do you get from (a + b)(a + b)?'),
            back: q('a² + ab + ba + b² = a² + 2ab + b². Bài sau gọi đây là bình phương của một tổng.', 'a² + ab + ba + b² = a² + 2ab + b². The next lesson calls this the square of a sum.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
