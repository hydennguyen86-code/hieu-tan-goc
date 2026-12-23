/* [Opus] m8-polynomials - Đơn thức và đa thức (Chương trình GDPT 2018 lớp 8). Original text and figures.
 * Algebra tiles come from the widget model (KL.widgets['m8-polynomials/tile-board'].model.tileSvg), so lesson and lab match:
 * every tile is <rect class="tile k-<kind> pos|neg"> (ghost = a removed zero pair), unit squares inside a tile drawn with
 * given x, y are <rect class="cell">. Bank notes are <rect class="note ...">. tests/m8-polynomials.test.js counts them.
 * Tile sizes: side x = 3.2 units, side y = 2.2 units everywhere, except figures that say "x = 4, y = 3" (drawn at exactly 4 and 3).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-polynomials/tile-board'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', PURPLE = '#6d28d9', ORANGE = '#c2410c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function f1(v) { return +(+v).toFixed(1); }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = Math.max(21, opts.size || 21);
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 800;
    var fill = opts.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + KL.svg.esc(String(en)) + '</text>' +
      '</g>';
  }
  /* a formula: the same in both languages, so one line only */
  function F(x, y, s, size, fill, anchor) {
    var fs = Math.max(18, size || 24);
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + fs + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }
  function tile(kind, sign, x, y, u, opts) { return M.tileSvg(kind, sign, x, y, u, opts); }
  /* a tile whose bottom edge sits on the line y = base */
  function tileOn(kind, sign, x, base, u, opts) {
    var sz = M.tileSize(kind, opts && opts.vals), h = (opts && opts.turn ? sz.w : sz.h) * u;
    return tile(kind, sign, x, +(base - h).toFixed(1), u, opts);
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 26 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }
  function note(x, y, w, h, label, kind, size) {   // a bank note: kind 'nx' (green), 'ny' (blue) or 'n10'
    var c = { nx: ['#bbf7d0', '#15803d'], ny: ['#bfdbfe', '#1d4ed8'], n10: ['#fde68a', '#92400e'] }[kind];
    return '<rect class="note ' + kind + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>' +
      (h < 30 ? '' : '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="3" fill="none" stroke="' + c[1] + '" stroke-width="1" opacity="0.6"/>') +   // a low note has no room for an inner frame
      F(x + w / 2, y + h / 2 + size * 0.36, label, size, c[1]);
  }
  function box(x, y, w, h, stroke, fill, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }

  /* ---------- hook: 3 notes of x đồng and 6 notes of y đồng ---------- */
  var picHook = card(note(12, 24, 68, 38, 'x', 'nx', 22) + note(12, 74, 68, 38, 'x', 'nx', 22) + note(12, 124, 68, 38, 'x', 'nx', 22) +
    note(92, 24, 64, 38, 'y', 'ny', 22) + note(92, 74, 64, 38, 'y', 'ny', 22) + note(92, 124, 64, 38, 'y', 'ny', 22) +
    note(164, 24, 64, 38, 'y', 'ny', 22) + note(164, 74, 64, 38, 'y', 'ny', 22) + note(164, 124, 64, 38, 'y', 'ny', 22) +
    F(316, 78, '3x + 6y', 28) + F(316, 128, '= 9xy ?', 28, RED) +
    T(200, 198, '3 tờ x và 6 tờ y', '3 notes x, 6 notes y', { size: 21, weight: 700, fill: MUTED }), 242);

  /* ---------- chain A: algebra tiles (u = 30: x = 96, y = 66) ---------- */
  var picTiles1 = card(tile('x2', 1, 40, 22, 30, { font: 26 }) + F(88, 144, 'x', 21, MUTED) + F(22, 78, 'x', 21, MUTED) +
    tile('x', 1, 190, 22, 30, { font: 22 }) + F(205, 144, '1', 21, MUTED) + F(236, 78, 'x', 21, MUTED) +
    tileOn('one', 1, 290, 118, 30, { font: 22 }) + F(305, 144, '1', 21, MUTED) + F(336, 110, '1', 21, MUTED) +
    T(200, 186, 'tên thẻ = diện tích', 'tile name = its area', { size: 21, weight: 700, fill: INK }), 232);
  var picTiles2 = card(tile('xy', 1, 40, 34, 30, { font: 26 }) + F(88, 126, 'x', 21, MUTED) + F(22, 74, 'y', 21, MUTED) +
    tile('y2', 1, 176, 34, 30, { font: 24 }) + F(209, 126, 'y', 21, MUTED) + F(258, 74, 'y', 21, MUTED) +
    tile('y', 1, 290, 34, 30, { font: 22 }) + F(305, 126, '1', 21, MUTED) + F(338, 74, 'y', 21, MUTED) +
    T(200, 178, 'cạnh y ngắn hơn x', 'side y is shorter', { size: 21, weight: 700, fill: INK }), 224);
  var picZero = card(tile('x2', 1, 36, 28, 30, { font: 26 }) + F(162, 88, '+', 32) + tile('x2', -1, 190, 28, 30, { font: 26 }) + F(338, 88, '= 0', 32, GREEN) +
    T(200, 176, 'thẻ đỏ là thẻ âm', 'red tile is negative', { size: 21, weight: 700, fill: RED }), 222);

  /* ---------- chain B: a monomial in its simplest form ---------- */
  var picShrink = card(F(200, 48, '2x · 3xy', 32) + arrow(200, 60, 200, 88, MUTED) +
    F(200, 122, '(2 · 3) · (x · x) · y', 24, PURPLE) + arrow(200, 134, 200, 156, MUTED) + F(200, 194, '= 6x²y', 34, GREEN), 220);
  var picParts = card(F(156, 94, '6', 58, ORANGE) + F(224, 94, 'x²y', 58, BLUE) +
    arrow(108, 140, 138, 114, ORANGE, 4) + arrow(288, 140, 256, 116, BLUE, 4) +
    T(96, 174, 'hệ số', 'coefficient', { size: 21, weight: 800, fill: ORANGE }) + T(296, 174, 'phần biến', 'variable part', { size: 21, weight: 800, fill: BLUE }), 222);
  var picDeg = card(F(64, 96, '6', 54, '#94a3b8') + F(120, 96, 'x', 58, BLUE) + F(148, 56, '2', 28, RED) +
    F(186, 96, 'y', 58, BLUE) + F(214, 56, '1', 28, '#f87171') +
    T(324, 56, 'số mũ', 'exponents', { size: 21, weight: 800, fill: RED }) + arrow(264, 52, 232, 50, RED, 3) +
    T(76, 134, 'không tính 6', '6 not counted', { size: 21, weight: 700, fill: MUTED }) +
    T(246, 190, 'bậc = 2 + 1 = 3', 'degree 2 + 1 = 3', { size: 21, weight: 800, fill: GREEN }), 238);

  /* ---------- chain C: like terms, gathered like notes of the same value (3 + 4 = 7 to avoid leaking 5) ---------- */
  var picMoney = (function () {
    var s = '', i;
    for (i = 0; i < 3; i++) s += note(14, 42 + i * 28, 78, 22, '10 000', 'n10', 18);
    for (i = 0; i < 4; i++) s += note(126, 26 + i * 28, 78, 22, '10 000', 'n10', 18);
    for (i = 0; i < 7; i++) s += note(250, 8 + i * 22, 78, 18, '10 000', 'n10', 18);
    return card(s + F(109, 86, '+', 28) + F(227, 86, '=', 28) +
      T(200, 192, '3 tờ + 4 tờ = 7 tờ', '3 notes + 4 notes = 7', { size: 21, weight: 800, fill: INK }), 238);
  })();
  var picLike = (function () {
    var s = '', u = 11, i;
    for (i = 0; i < 3; i++) s += tile('x2', 1, 18 + i * 40, 20, u, { font: 18 });
    s += F(154, 46, '+', 24);
    for (i = 0; i < 4; i++) s += tile('x2', 1, 174 + i * 40, 20, u, { font: 18 });
    s += F(34, 124, '=', 24);
    for (i = 0; i < 7; i++) s += tile('x2', 1, 56 + i * 44, 96, u, { font: 18 });
    return card(s + F(200, 186, '3x² + 4x² = 7x²', 26, GREEN), 216);
  })();
  var picUnlike = card(F(110, 56, 'x²y', 38, BLUE) + F(200, 56, '≠', 38, RED) + F(290, 56, 'xy²', 38, PURPLE) +
    F(110, 106, 'x · x · y', 22, BLUE) + F(290, 106, 'x · y · y', 22, PURPLE) +
    F(200, 146, 'x = 3, y = 2', 21, MUTED) + F(110, 188, '3·3·2 = 18', 22, BLUE) + F(290, 188, '3·2·2 = 12', 22, PURPLE), 216);
  var picSub = (function () {
    var s = '', u = 12, i;
    for (i = 0; i < 5; i++) s += tile('xy', 1, 62 + i * 58, 26, u, { font: 18 });
    for (i = 0; i < 2; i++) s += tile('xy', -1, 62 + i * 58, 64, u, { font: 18 });
    for (i = 0; i < 2; i++) s += box(56 + i * 58, 20, 50.4, 76.4, RED, null, true) + F(81 + i * 58, 124, '= 0', 18, RED);
    s += box(170, 20, 166.4, 38.4, GREEN);
    return card(s + F(253, 90, '3xy', 22, GREEN) + F(200, 188, '5xy − 2xy = 3xy', 26, GREEN), 216);
  })();

  /* ---------- chain D: polynomial, collecting, degree ---------- */
  var picTerms = card(F(200, 48, '3x² + 2x − 5', 32) +
    arrow(140, 62, 96, 100, MUTED, 4) + arrow(200, 62, 200, 100, MUTED, 4) + arrow(262, 62, 304, 100, MUTED, 4) +
    box(46, 104, 96, 50, BLUE, '#eff6ff') + box(152, 104, 96, 50, BLUE, '#eff6ff') + box(258, 104, 96, 50, BLUE, '#eff6ff') +
    F(94, 138, '3x²', 26, BLUE) + F(200, 138, '2x', 26, BLUE) + F(306, 138, '−5', 26, BLUE) +
    T(200, 188, '3 hạng tử', '3 terms', { size: 21, weight: 800, fill: INK }), 234);
  /* x² + 2x + 2x² − x + 1: tiles x², x, x, x², x², −x, 1 -> 3x² + x + 1 (one x and the −x cancel) */
  var picCollect = (function () {
    var u = 22, s = '', x = 26, base = 118;
    [['x2', 1], ['x', 1], ['x', 1], ['x2', 1], ['x2', 1], ['x', -1], ['one', 1]].forEach(function (t) {
      s += tileOn(t[0], t[1], x, base, u, { font: 18 }); x += M.tileSize(t[0]).w * u + 8;
    });
    s += arrow(200, 126, 200, 148, MUTED, 4);
    base = 228; x = 14;
    for (var i = 0; i < 3; i++) { s += tileOn('x2', 1, x, base, u, { font: 18 }); x += 78; }
    x += 6; s += tileOn('x', 1, x, base, u, { font: 18 }); x += 34;
    s += tileOn('one', 1, x, base, u, { font: 18 }); x += 44;
    s += tileOn('x', 1, x, base, u, { font: 18, ghost: true }); x += 28;
    s += tileOn('x', -1, x, base, u, { font: 18, ghost: true });
    s += F(x - 3, 250, '= 0', 18, RED);
    return card(F(200, 30, 'x² + 2x + 2x² − x + 1', 22) + s + F(170, 276, '= 3x² + x + 1', 24, GREEN), 296);
  })();
  var picFirst = card(F(200, 48, 'x³ + 3x − x³', 32) + F(200, 102, '= 3x', 34, GREEN) +
    T(94, 160, 'bậc 1', 'degree 1', { size: 22, weight: 800, fill: GREEN }) + tick(146, 146, 0.8) +
    T(274, 160, 'bậc 3', 'degree 3', { size: 22, weight: 800, fill: RED }) + cross(334, 146, 0.8), 218);
  var picHighest = card(F(76, 56, 'x⁵y', 30) + F(136, 56, '+', 28) + F(198, 56, '3x²y', 30) + F(264, 56, '−', 28) + F(316, 56, '7', 30) +
    [[76, '6'], [198, '3'], [316, '0']].map(function (d) {
      return '<circle class="deg" cx="' + d[0] + '" cy="102" r="19" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' + F(d[0], 110, d[1], 22, '#92400e');
    }).join('') +
    T(88, 164, 'cao nhất: 6', 'highest: 6', { size: 21, weight: 800, fill: GREEN }) + tick(166, 150, 0.65) +
    F(280, 174, '6 + 3 + 0 = 9', 21, RED) + cross(362, 156, 0.55), 218);

  /* ---------- chain E: value of a polynomial (tiles drawn at x = 4, y = 3 with a unit grid; y is not 1, so x²y, x² and y², y all differ) ---------- */
  var V = { x: 4, y: 3 };
  var picGrid = card(F(200, 32, 'x = 4, y = 3', 24) +
    tileOn('x2', 1, 36, 144, 24, { vals: V, label: false }) + tileOn('xy', 1, 160, 144, 24, { vals: V, label: false }) + tileOn('y2', 1, 284, 144, 24, { vals: V, label: false }) +
    F(84, 172, 'x² = 16', 21, BLUE) + F(208, 172, 'xy = 12', 21, GREEN) + F(320, 172, 'y² = 9', 21, PURPLE) +
    T(200, 206, 'đếm ô vuông', 'count squares', { size: 21, weight: 700, fill: MUTED }), 242);
  /* the red tile is −y², so the tiles are ADDED: 16 + 12 + (−9) */
  var picValue = card(F(200, 32, 'P = x² + xy − y²', 24) +
    tileOn('x2', 1, 40, 126, 20, { vals: V, label: false }) + F(146, 94, '+', 24) +
    tileOn('xy', 1, 172, 126, 20, { vals: V, label: false }) + F(278, 94, '+', 24) +
    tileOn('y2', -1, 304, 126, 20, { vals: V, label: false }) +
    F(80, 154, '16', 22, BLUE) + F(212, 154, '12', 22, GREEN) + F(334, 154, '−9', 22, RED) +
    F(200, 198, 'P = 16 + 12 − 9 = 19', 24, GREEN), 222);
  var picFast = card(F(200, 44, 'Q = 4x² + 3x − 4x² − 2x', 22) + arrow(200, 58, 200, 76, MUTED, 4) + F(200, 108, 'Q = x', 34, GREEN) +
    F(200, 156, 'x = 7', 24, MUTED) + F(200, 200, 'Q = 7', 32, GREEN), 220);

  /* ---------- summary map: "Đa thức" in the middle, four corners ---------- */
  var figMap = (function () {
    function cell(x, y, stroke, title, inner) {
      return '<rect x="' + x + '" y="' + y + '" width="188" height="292" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        T(x + 94, y + 32, title[0], title[1], { size: 21, weight: 800, fill: stroke }) + inner;
    }
    var s = '<svg viewBox="0 0 400 668" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="668" rx="16" fill="#f8fafc"/>', i;
    /* top left: a monomial */
    s += cell(8, 8, ORANGE, ['Đơn thức', 'Monomial'], F(102, 128, '6x²y', 40) +
      T(102, 174, 'hệ số 6', 'coefficient 6', { size: 21, weight: 800, fill: ORANGE }) +
      T(102, 236, 'bậc: 2+1=3', 'degree: 2+1=3', { size: 21, weight: 800, fill: GREEN }));
    /* top right: like terms, 3 + 4 = 7 small x² tiles */
    var like = '';
    for (i = 0; i < 3; i++) like += tile('x2', 1, 214 + i * 20, 92, 5.5, { label: false });
    like += F(280, 108, '+', 20);
    for (i = 0; i < 4; i++) like += tile('x2', 1, 294 + i * 20, 92, 5.5, { label: false });
    s += cell(204, 8, GREEN, ['Đồng dạng', 'Like terms'], like + F(298, 152, '3x² + 4x² = 7x²', 20, GREEN) +
      F(298, 194, '3x + 6y ≠ 9xy', 20, RED) + T(298, 236, 'cùng phần biến', 'same variables', { size: 21, weight: 700, fill: MUTED }));
    /* bottom left: collect, then degree */
    s += cell(8, 368, BLUE, ['Thu gọn', 'Simplify'],
      tile('x', 1, 40, 444, 20, { font: 18 }) + tile('x', -1, 70, 444, 20, { font: 18 }) + F(140, 486, '= 0', 26, BLUE) +
      F(102, 548, 'x³+3x−x³ = 3x', 20) + T(102, 594, 'bậc 1', 'degree 1', { size: 21, weight: 800, fill: GREEN }));
    /* bottom right: value, x² at x = 3 is 9 unit squares */
    s += cell(204, 368, PURPLE, ['Giá trị', 'Value'], tile('x2', 1, 274, 440, 16, { vals: { x: 3, y: 2 }, label: false }) +
      F(298, 514, 'x = 3: x² = 9', 20, PURPLE) + F(298, 552, 'x²+4x = 9+12', 20, INK) +
      T(298, 594, 'thay số', 'substitute', { size: 21, weight: 700, fill: MUTED }));
    s += '<circle cx="200" cy="334" r="60" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(200, 326, 'Đa thức', 'Polynomial', { size: 21, weight: 800, fill: '#4c1d95' });
    return s + '</svg>';
  })();

  /* ---------- apply: a room x by x and a hallway 2 by x, drawn to scale for x = 4 (36 px per metre) ---------- */
  var figFloor = card(box(48, 28, 144, 144, BLUE, '#dbeafe') + box(192, 28, 72, 144, GREEN, '#dcfce7') +
    T(120, 96, 'phòng', 'room', { size: 21, weight: 800, fill: BLUE }) + T(334, 52, 'hành lang', 'hallway', { size: 21, weight: 800, fill: GREEN }) + arrow(316, 106, 260, 106, GREEN, 3) +
    F(120, 200, 'x', 22, MUTED) + F(30, 106, 'x', 22, MUTED) + F(228, 200, '2', 22, MUTED) + F(282, 148, 'x', 22, MUTED), 220);

  /* question a-area: the bare floor at 40 px per metre (x = 4), only the three given lengths; the pupil writes the areas */
  var picFloor = card(box(72, 16, 160, 160, BLUE, '#dbeafe') + box(232, 16, 80, 160, GREEN, '#dcfce7') +
    F(50, 103, 'x', 24) + F(152, 206, 'x', 24) + F(272, 206, '2 m', 24), 222);

  /* ---------- review: x² + 2xy + y² tiles make a square of side x + y (for the next lesson) ---------- */
  var picSquare = (function () {
    var u = 22, X = M.RATIO.x * u, Y = M.RATIO.y * u, x0 = 36, y0 = 36;
    return card(tile('x2', 1, x0, y0, u, { font: 22 }) + tile('xy', 1, +(x0 + X).toFixed(1), y0, u, { turn: true, font: 20 }) +
      tile('xy', 1, x0, +(y0 + X).toFixed(1), u, { font: 20 }) + tile('y2', 1, +(x0 + X).toFixed(1), +(y0 + X).toFixed(1), u, { font: 20 }) +
      F(x0 + X / 2, 26, 'x', 20, MUTED) + F(+(x0 + X + Y / 2).toFixed(1), 26, 'y', 20, MUTED) +
      F(20, +(y0 + X / 2 + 7).toFixed(1), 'x', 20, MUTED) + F(20, +(y0 + X + Y / 2 + 7).toFixed(1), 'y', 20, MUTED) +
      F(282, 82, 'x² + 2xy + y²', 21) + T(282, 134, 'hình vuông x+y', 'square side x+y', { size: 21, weight: 800, fill: GREEN }), 200);
  })();

  /* practice what-if: (x² + 3x) + 2x² as tiles at the shared ratio (u = 20), the result left as "?" */
  var picAddCoef = (function () {
    var u = 20, base = 92, s = tileOn('x2', 1, 30, base, u, { font: 22 }), i;
    for (i = 0; i < 3; i++) s += tileOn('x', 1, 104 + i * 26, base, u, { font: 18 });
    s += F(206, 70, '+', 30);
    for (i = 0; i < 2; i++) s += tileOn('x2', 1, 232 + i * 72, base, u, { font: 22 });
    s += F(200, 128, '(x² + 3x) + 2x²', 22);
    s += box(54, 142, 292, 74, ORANGE, '#fff7ed', true) +
      T(200, 174, 'Thu gọn và bậc = ?', 'Simplified, degree = ?', { size: 21, weight: 800, fill: ORANGE });
    return card(s, 230);
  })();

  KL.registerLesson({
    id: 'm8-polynomials',
    version: 6,
    minutes: 30,
    summary: q('Vì sao 3x + 4x = 7x mà 3x + 6y lại không bằng 9xy? Con sẽ dùng thẻ đại số để gom các thẻ cùng loại, thu gọn và tìm bậc của đa thức.',
      'Why is 3x + 4x = 7x, but 3x + 6y is not 9xy? Use algebra tiles to gather like terms, simplify, and find the degree.'),

    terms: [
      { vi: 'đơn thức', en: 'monomial', note: q('một số, một biến, hoặc tích của các số và các biến, như 5, x, −3x²y', 'a number, a variable, or a product of numbers and variables, like 5, x, -3x²y') },
      { vi: 'đơn thức thu gọn', en: 'monomial in simplest form', note: q('một số nhân với các biến, mỗi biến chỉ viết một lần', 'one number times the variables, each variable written once') },
      { vi: 'hệ số', en: 'coefficient', note: q('phần số của đơn thức thu gọn, như số 6 trong 6x²y', 'the number part: 6 in 6x²y') },
      { vi: 'phần biến', en: 'variable part', note: q('phần chữ của đơn thức thu gọn, như x²y trong 6x²y', 'the letter part: x²y in 6x²y') },
      { vi: 'bậc của đơn thức', en: 'degree of a monomial', note: q('tổng số mũ của các biến', 'the sum of the exponents of the variables') },
      { vi: 'đơn thức đồng dạng', en: 'like monomials (like terms)', note: q('các đơn thức có hệ số khác 0 và cùng phần biến', 'non-zero coefficients and the same variable part') },
      { vi: 'đa thức', en: 'polynomial', note: q('tổng của những đơn thức', 'a sum of monomials') },
      { vi: 'hạng tử', en: 'term', note: q('mỗi đơn thức trong tổng', 'each monomial in the sum') },
      { vi: 'đa thức thu gọn', en: 'polynomial in simplest form', note: q('đa thức không còn hai hạng tử nào đồng dạng', 'no two terms are alike') },
      { vi: 'bậc của đa thức', en: 'degree of a polynomial', note: q('bậc cao nhất của các hạng tử trong dạng thu gọn', 'the highest degree of its terms, after simplifying') },
      { vi: 'giá trị của đa thức', en: 'value of a polynomial', note: q('kết quả tính được khi thay các biến bằng số', 'the number you get when the variables are replaced by numbers') },
      { vi: 'thẻ đại số', en: 'algebra tiles', note: q('hình vuông, hình chữ nhật có diện tích là x², xy, y², x, y, 1', 'squares and rectangles with areas x², xy, y², x, y, 1') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thu gọn đa thức, tìm bậc và tính giá trị biểu thức', en: 'Simplify polynomials, find degree, and evaluate' },
        url: 'https://www.youtube.com/watch?v=ziCFEQcbJBY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm đơn thức, hệ số, phần biến và bậc đơn thức', en: 'Monomials: coefficients, variable parts, and degree' },
        url: 'https://www.youtube.com/watch?v=Pet-ZX59bgA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết và cộng, trừ các đơn thức đồng dạng', en: 'Identify, add, and subtract like monomial terms' },
        url: 'https://www.youtube.com/watch?v=pADZCNsE4PE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Gom hạng tử đồng dạng bằng thẻ đại số (tiếng Anh)', 'Combining like terms with algebra tiles (English)'),
        url: search('combining like terms with algebra tiles') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bậc của đơn thức và đa thức (tiếng Anh)', 'Degree of a monomial and a polynomial (English)'),
        url: search('degree of a monomial and polynomial') }
    ],

    steps: {
      hook: {
        scenario: q('Trong ví có 3 tờ tiền mệnh giá x đồng và 6 tờ mệnh giá y đồng (x, y khác nhau). Tổng số tiền là 3x + 6y, nhưng bạn Nam viết gọn thành 3x + 6y = 9xy.',
          'A wallet holds 3 notes worth x dong each and 6 notes worth y dong each (two different values). The money is 3x + 6y. Nam shortens it: 3x + 6y = 9xy.'),
        figure: { svg: picHook, alt: q('3 tờ tiền xanh lá ghi x, 6 tờ tiền xanh dương ghi y. Bên cạnh là 3x + 6y = 9xy kèm dấu hỏi.', '3 green notes marked x, 6 blue notes marked y. Next to them: 3x + 6y = 9xy with a question mark.') },
        prompt: q('Nam viết như thế có đúng không?', 'Is Nam right?'),
        options: [
          { text: q('Đúng, vì cộng 3 với 6 rồi ghép x và y', 'Yes, add 3 and 6 then join x and y') },
          { text: q('Sai, 3x và 6y khác loại nên để nguyên', 'No, 3x and 6y differ so leave them') },
          { text: q('Sai, phải viết 18xy vì lấy 3 nhân 6', 'No, write 18xy because 3 times 6 is 18') }
        ],
        answer: 1,
        reveal: q('Nam viết sai rồi. Tờ x đồng và tờ y đồng là hai loại khác nhau, nên 3x + 6y phải giữ nguyên. Thử với x = 20, y = 10 thì 3x + 6y = 120, còn 9xy = 1 800.\nChỉ những thứ cùng loại mới gộp được với nhau, như 3x + 4x = 7x.',
          'Nam is wrong. x notes and y notes are different kinds, so 3x + 6y stays as it is. Try x = 20, y = 10: 3x + 6y = 120, but 9xy = 1 800.\nOnly things of the same kind can be combined, like 3x + 4x = 7x.')
      },

      explore: {
        intro: q('Mỗi thẻ là một hình có diện tích x², xy, y², x, y hoặc 1. Thẻ đỏ là thẻ âm. Con đặt thẻ lên bàn, bấm **Thu gọn** rồi xem đa thức, bậc và giá trị.',
          'Each tile is a shape with area x², xy, y², x, y or 1. Red tiles are negative. Put tiles on the board, press **Collect** and read the polynomial, its degree and its value.'),
        widget: 'm8-polynomials/tile-board',
        tasks: [
          { id: 'not-like', auto: true, text: q('Đặt 3 thẻ x và 6 thẻ y rồi bấm Thu gọn. Các thẻ đó có gộp thành 9xy không?', 'Put 3 x tiles and 6 y tiles, then press Collect. Do they become 9xy?') },
          { id: 'zero-pair', auto: true, text: q('Đặt một thẻ x² và một thẻ đỏ −x² rồi bấm Thu gọn. Hai thẻ đó đi đâu mất?', 'Put one x² tile and one red −x² tile, then press Collect. Where do they go?') },
          { id: 'degree', auto: true, text: q('Con thử tạo một đa thức có thẻ x², nhưng sau khi thu gọn chỉ còn bậc 1.', 'Build a polynomial that has an x² tile but has degree 1 after collecting.') },
          { id: 'value', auto: true, text: q('Tạo đa thức x² + 2x + 1 rồi chọn x = 3. Giá trị của đa thức bằng mấy?', 'Build x² + 2x + 1 and choose x = 3. What is its value?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Đơn thức** là một số, một biến, hoặc một tích các số và các biến, như 7, x, −3x²y. Nhiều đơn thức vẽ được bằng thẻ hình.',
            'A **monomial** is a number, a variable, or a product of numbers and variables, like 7, x, -3x²y. Many monomials can be drawn as tiles.') },
          { type: 'chain', title: q('Mỗi thẻ là một đơn thức', 'Each tile is a monomial'), items: [
            { svg: picTiles1, alt: q('Thẻ x² là hình vuông cạnh x. Thẻ x dài x, rộng 1. Thẻ 1 là ô vuông cạnh 1.', 'The x² tile is a square of side x. The x tile is x long and 1 wide. The 1 tile is a square of side 1.'),
              text: q('Thẻ x² là hình vuông cạnh x, thẻ x dài x rộng 1, thẻ 1 là ô vuông cạnh 1.', 'The x² tile is a square of side x, the x tile is x by 1, the 1 tile is a 1 by 1 square.') },
            { svg: picTiles2, alt: q('Thẻ xy là hình chữ nhật dài x, rộng y. Thẻ y² là hình vuông cạnh y. Thẻ y dài y, rộng 1.', 'The xy tile is a rectangle x long and y wide. The y² tile is a square of side y. The y tile is y long and 1 wide.'),
              text: q('Thẻ xy là hình chữ nhật dài x, rộng y, còn thẻ y² là hình vuông cạnh y.', 'The xy tile is an x by y rectangle, the y² tile is a square of side y.') },
            { svg: picZero, alt: q('Một thẻ x² xanh cộng một thẻ −x² đỏ bằng 0.', 'A blue x² tile plus a red −x² tile equals 0.'),
              text: q('Thẻ đỏ là thẻ âm. Một thẻ x² với một thẻ −x² cộng lại bằng 0.', 'A red tile is negative. An x² tile and a −x² tile add up to 0.') }
          ] },
          { type: 'chain', title: q('Đơn thức thu gọn: hệ số, phần biến, bậc', 'Simplest form: coefficient, variable part, degree'), items: [
            { svg: picShrink, alt: q('2x · 3xy viết thành (2 · 3) · (x · x) · y rồi thành 6x²y.', '2x · 3xy is rewritten as (2 · 3) · (x · x) · y, then 6x²y.'),
              text: q('Nhân số với số, gom biến giống nhau: 2x · 3xy = 6x²y. Đó là đơn thức thu gọn.', 'Multiply the numbers, gather equal variables: 2x · 3xy = 6x²y. That is the simplest form.') },
            { svg: picParts, alt: q('Trong 6x²y, số 6 là hệ số, x²y là phần biến.', 'In 6x²y, the number 6 is the coefficient and x²y is the variable part.'),
              text: q('Số 6 là hệ số, còn x²y là phần biến.', '6 is the coefficient and x²y is the variable part.') },
            { svg: picDeg, alt: q('Trong 6x²y, số mũ của x là 2, của y là 1. Bậc bằng 2 + 1 = 3. Hệ số 6 không tính.', 'In 6x²y, x has exponent 2 and y has exponent 1. Degree 2 + 1 = 3. The coefficient 6 does not count.'),
              text: q('Bậc là tổng số mũ của các biến, nên 6x²y có bậc 2 + 1 = 3.', 'The degree is the sum of the exponents: 6x²y has degree 2 + 1 = 3.') }
          ] },
          { type: 'check', question: { id: 'c-degree', type: 'mcq',
            prompt: q('Đơn thức −9x⁴y³ có bậc là bao nhiêu?', 'What is the degree of the monomial −9x⁴y³?'),
            options: [
              { text: q('7', '7'), correct: true, feedback: q('Đúng rồi, x có số mũ 4, y có số mũ 3, nên bậc là 4 + 3 = 7.', 'Right. x has exponent 4 and y has exponent 3, so the degree is 4 + 3 = 7.') },
              { text: q('4', '4'), feedback: q('Con mới lấy số mũ của một biến thôi. Bậc đơn thức phải tính số mũ của cả x và y.', 'You took only one exponent. The degree of a monomial uses the exponents of both x and y.') },
              { text: q('−9', '−9'), feedback: q('−9 là hệ số, còn tìm bậc thì chỉ cộng số mũ của các biến thôi.', '−9 is the coefficient. The degree adds only the exponents of the variables.') }
            ],
            explain: q('Bậc của đơn thức là tổng số mũ của tất cả các biến, không tính hệ số.', 'The degree of a monomial is the sum of the exponents of all its variables; the coefficient does not count.') } },
          { type: 'chain', title: q('Gom cùng loại: đơn thức đồng dạng', 'Gather the same kind: like terms'), items: [
            { svg: picMoney, alt: q('3 tờ 10 000 đồng cộng 4 tờ 10 000 đồng bằng 7 tờ 10 000 đồng.', '3 notes of 10 000 dong plus 4 notes of 10 000 dong make 7 notes of 10 000 dong.'),
              text: q('Tiền cùng mệnh giá thì đếm gộp lại, 3 tờ cộng 4 tờ thành 7 tờ.', 'Notes of the same value are counted together: 3 notes plus 4 notes is 7 notes.') },
            { svg: picLike, alt: q('3 thẻ x² cộng 4 thẻ x² bằng 7 thẻ x².', '3 x² tiles plus 4 x² tiles make 7 x² tiles.'),
              text: q('Thẻ cùng hình cũng gộp như thế, 3x² + 4x² = 7x². Đó là hai đơn thức đồng dạng.', 'Same-shaped tiles combine the same way: 3x² + 4x² = 7x². These are like terms.') },
            { svg: picUnlike, alt: q('x²y bằng x · x · y, còn xy² bằng x · y · y. Với x = 3, y = 2 thì ra 18 và 12.', 'x²y is x · x · y, but xy² is x · y · y. With x = 3, y = 2 they give 18 and 12.'),
              text: q('x²y và xy² khác phần biến, thử x = 3, y = 2 ra 18 và 12, nên không đồng dạng.', 'x²y and xy² have different variable parts. With x = 3, y = 2 they give 18 and 12. Not alike.') },
            { svg: picSub, alt: q('5 thẻ xy, bên dưới 2 thẻ −xy đỏ. Mỗi cặp bằng 0, còn lại 3 thẻ xy.', '5 xy tiles with 2 red −xy tiles below. Each pair is 0, so 3 xy tiles are left.'),
              text: q('Phép trừ cũng vậy, con trừ hệ số và giữ nguyên phần biến, nên 5xy − 2xy = 3xy.', 'Subtraction works the same way: subtract the coefficients, keep the variable part. 5xy − 2xy = 3xy.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“3x + 6y = 9xy.”** Sai rồi. x và y là hai loại khác nhau, như tờ 20 000 đồng và tờ 10 000 đồng. Thử x = 20, y = 10 thì vế trái bằng 120, còn vế phải bằng 1 800.',
            '**“3x + 6y = 9xy.”** Wrong. x and y are different kinds, like a 20 000 note and a 10 000 note. Try x = 20, y = 10: the left side is 120, the right side is 1 800.') },
          { type: 'callout', kind: 'myth', text: q('**“x²y và xy² đồng dạng vì cùng có x và y.”** Sai. Đồng dạng thì từng biến phải có cùng số mũ. Với x = 3, y = 2 thì x²y = 18 còn xy² = 12.',
            '**“x²y and xy² are alike because both have x and y.”** Wrong. Like terms need the same exponent on each variable. With x = 3, y = 2: x²y = 18 but xy² = 12.') },
          { type: 'chain', title: q('Đa thức: thu gọn rồi mới tìm bậc', 'Polynomials: simplify first, then find the degree'), items: [
            { svg: picTerms, alt: q('Đa thức 3x² + 2x − 5 có 3 hạng tử: 3x², 2x và −5.', 'The polynomial 3x² + 2x − 5 has 3 terms: 3x², 2x and −5.'),
              text: q('Đa thức là tổng các đơn thức. Mỗi đơn thức trong tổng là một hạng tử.', 'A polynomial is a sum of monomials. Each monomial in the sum is a term.') },
            { svg: picCollect, alt: q('Các thẻ x², x, x, x², x², −x, 1 gom lại thành 3 thẻ x², 1 thẻ x, 1 thẻ 1. Một thẻ x và thẻ −x bị gạch bỏ.', 'Tiles x², x, x, x², x², −x, 1 are gathered into 3 x² tiles, 1 x tile and 1 unit tile. One x tile and the −x tile are crossed out.'),
              text: q('Thu gọn là gom các hạng tử đồng dạng. Thẻ x và thẻ −x khử nhau, còn 3x² + x + 1.', 'Simplifying gathers like terms. An x and a −x cancel: 3x² + x + 1 is left.') },
            { svg: picFirst, alt: q('x³ + 3x − x³ thu gọn còn 3x, có bậc 1, không phải bậc 3.', 'x³ + 3x − x³ simplifies to 3x, degree 1, not degree 3.'),
              text: q('Thu gọn trước rồi mới tìm bậc, nên x³ + 3x − x³ = 3x có bậc 1.', 'Simplify before finding the degree: x³ + 3x − x³ = 3x has degree 1.') },
            { svg: picHighest, alt: q('Đa thức x⁵y + 3x²y − 7 có các hạng tử bậc 6, 3, 0. Bậc của đa thức là 6, không phải 6 + 3 + 0 = 9.', 'In x⁵y + 3x²y − 7 the terms have degrees 6, 3, 0. The degree is 6, not 6 + 3 + 0 = 9.'),
              text: q('Bậc của đa thức là bậc cao nhất của các hạng tử, không phải tổng các bậc.', 'The degree of a polynomial is the highest degree of its terms, not their sum.') }
          ] },
          { type: 'check', question: { id: 'c-poly-degree', type: 'mcq',
            prompt: q('Đa thức x²y + 3xy − x²y có bậc là bao nhiêu?', 'What is the degree of x²y + 3xy − x²y?'),
            options: [
              { text: q('2', '2'), correct: true, feedback: q('Chính xác, x²y và −x²y khử nhau hết, chỉ còn 3xy có bậc 1 + 1 = 2.', 'Right. x²y and −x²y cancel, only 3xy is left, with degree 1 + 1 = 2.') },
              { text: q('3', '3'), feedback: q('Con quên thu gọn rồi. Vì x²y − x²y = 0 nên hạng tử bậc 3 không còn nữa.', 'You forgot to simplify. x²y − x²y = 0, so the degree-3 term is gone.') },
              { text: q('8', '8'), feedback: q('Con đang cộng bậc các hạng tử lại (3 + 2 + 3). Bậc đa thức là bậc cao nhất sau khi thu gọn.', 'You added the degrees: 3 + 2 + 3. The degree is the highest one after simplifying.') }
            ],
            explain: q('Thu gọn trước, rồi lấy bậc cao nhất của các hạng tử còn lại.', 'Simplify first, then take the highest degree of the terms that are left.') } },
          { type: 'callout', kind: 'myth', text: q('**“Bậc của đa thức là tổng bậc các hạng tử.”** Sai rồi. Bậc của đa thức là bậc cao nhất của các hạng tử ở dạng thu gọn, nên x³ + x + 1 có bậc 3, không phải 4.',
            '**“The degree of a polynomial is the sum of the degrees of its terms.”** Wrong. It is the degree of the highest term in the simplest form. x³ + x + 1 has degree 3, not 4.') },
          { type: 'chain', title: q('Tính giá trị của đa thức', 'The value of a polynomial'), items: [
            { svg: picGrid, alt: q('Với x = 4, y = 3: thẻ x² có 16 ô vuông, thẻ xy có 12 ô, thẻ y² có 9 ô.', 'With x = 4, y = 3: the x² tile holds 16 unit squares, the xy tile 12, the y² tile 9.'),
              text: q('Cho x = 4, y = 3. Thẻ x² có 16 ô vuông, thẻ xy có 12 ô, thẻ y² có 9 ô.', 'Let x = 4, y = 3. The x² tile holds 16 unit squares, the xy tile 12, the y² tile 9.') },
            { svg: picValue, alt: q('P = x² + xy − y² vẽ bằng 1 thẻ x², 1 thẻ xy và 1 thẻ −y² đỏ. P = 16 + 12 − 9 = 19.', 'P = x² + xy − y² drawn as 1 x² tile, 1 xy tile and 1 red −y² tile. P = 16 + 12 − 9 = 19.'),
              text: q('Con thay số vào từng hạng tử rồi tính, được P = 16 + 12 − 9 = 19.', 'Put the numbers into each term and work it out: P = 16 + 12 − 9 = 19.') },
            { svg: picFast, alt: q('Q = 4x² + 3x − 4x² − 2x thu gọn còn x. Khi x = 7 thì Q = 7.', 'Q = 4x² + 3x − 4x² − 2x simplifies to x. When x = 7, Q = 7.'),
              text: q('Thu gọn trước sẽ tính nhanh hơn nhiều, Q chỉ còn x nên khi x = 7 thì Q = 7.', 'Simplifying first is faster: Q is just x, so when x = 7, Q = 7.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Thẻ phẳng chỉ vẽ được hạng tử bậc 0, 1, 2 với x, y dương, vì độ dài cạnh luôn dương. Những hạng tử như x³ hay x²y vẫn là đơn thức, chỉ là không vẽ được bằng thẻ thôi.',
            'Flat tiles only show terms of degree 0, 1, 2 with positive x and y, because sides are lengths. Terms like x³ or x²y are still monomials; tiles just cannot show them.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ có “Đa thức” ở giữa và bốn góc. Đơn thức 6x²y có hệ số 6, bậc 2 + 1 = 3. Đồng dạng: 3x² + 4x² = 7x², còn 3x + 6y khác 9xy. Thu gọn: x + (−x) = 0, x³ + 3x − x³ = 3x có bậc 1. Giá trị: x = 3 thì x² = 9, x² + 4x = 9 + 12; thay số rồi tính.',
            'A map with “Polynomial” in the middle and four corners. The monomial 6x²y has coefficient 6, degree 2 + 1 = 3. Like terms: 3x² + 4x² = 7x², but 3x + 6y is not 9xy. Simplify: x + (−x) = 0, x³ + 3x − x³ = 3x has degree 1. Value: x = 3 gives x² = 9 and x² + 4x = 9 + 12; put the numbers in.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picParts, alt: q('6 là hệ số, x²y là phần biến.', '6 is the coefficient, x²y the variable part.'), text: q('Đơn thức thu gọn gồm hệ số và phần biến.', 'A monomial in simplest form has a coefficient and a variable part.') },
          { svg: picDeg, alt: q('Bậc của 6x²y là 2 + 1 = 3.', 'The degree of 6x²y is 2 + 1 = 3.'), text: q('Bậc của đơn thức là tổng số mũ của các biến.', 'The degree of a monomial is the sum of the exponents.') },
          { svg: picLike, alt: q('3x² + 4x² = 7x² bằng thẻ.', '3x² + 4x² = 7x² with tiles.'), text: q('Chỉ cộng, trừ được các đơn thức đồng dạng, tức là cùng phần biến.', 'Only like terms, with the same variable part, can be added or subtracted.') },
          { svg: picCollect, alt: q('Thu gọn x² + 2x + 2x² − x + 1 thành 3x² + x + 1.', 'x² + 2x + 2x² − x + 1 simplifies to 3x² + x + 1.'), text: q('Thu gọn bằng cách gom hạng tử đồng dạng, cặp đối nhau bằng 0.', 'To simplify, gather like terms; opposite pairs make 0.') },
          { svg: picHighest, alt: q('Bậc của x⁵y + 3x²y − 7 là 6.', 'The degree of x⁵y + 3x²y − 7 is 6.'), text: q('Bậc đa thức là bậc cao nhất của hạng tử sau khi thu gọn.', 'Degree of a polynomial: the highest term degree, after simplifying.') },
          { svg: picValue, alt: q('P = 16 + 12 − 9 = 19 khi x = 4, y = 3.', 'P = 16 + 12 − 9 = 19 when x = 4, y = 3.'), text: q('Muốn tính giá trị, con thay số vào từng hạng tử rồi tính.', 'To find the value, put the numbers into each term.') }
        ],
        links: [
          { lesson: 'm7-rational', note: q('Ở lớp 7 con đã làm quen với số hữu tỉ. Hệ số của đơn thức và số thay cho x, y có thể là số hữu tỉ bất kì, như −3 hay 0,5.', 'In grade 7 you worked with rational numbers. Coefficients and the values put in for x, y can be any rational number, like -3 or 0.5.') },
          { lesson: 'm8-identities', note: q('Ở bài sau, con sẽ ghép 1 thẻ x², 2 thẻ xy và 1 thẻ y² thành hình vuông cạnh x + y để thấy vì sao (x + y)² = x² + 2xy + y².', 'Next lesson puts 1 x² tile, 2 xy tiles and 1 y² tile into a square of side x + y, to see why (x + y)² = x² + 2xy + y².') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-like', type: 'classify', kind: 'explain',
            prompt: q('Đơn thức nào đồng dạng với x²y?', 'Which monomials are like x²y?'),
            buckets: [ { id: 'like', label: q('Đồng dạng với x²y', 'Like x²y') }, { id: 'unlike', label: q('Không đồng dạng', 'Not like x²y') } ],
            items: [
              { text: q('−3x²y', '−3x²y'), bucket: 'like', feedback: q('Cùng phần biến x²y, chỉ khác hệ số.', 'Same variable part x²y; only the coefficient differs.') },
              { text: q('xy²', 'xy²'), bucket: 'unlike', feedback: q('Số mũ bị đảo ngược rồi, ở đây x mũ 1 còn y mũ 2.', 'The exponents have swapped: here x has exponent 1 and y has 2.') },
              { text: q('5yx²', '5yx²'), bucket: 'like', feedback: q('yx² cũng là x²y, vì đổi chỗ các thừa số không làm đổi tích.', 'yx² is the same as x²y: changing the order of factors does not change a product.') },
              { text: q('x²y²', 'x²y²'), bucket: 'unlike', feedback: q('Ở đây y có số mũ 2, còn trong x²y thì y có số mũ 1.', 'Here y has exponent 2, but in x²y it has exponent 1.') },
              { text: q('0,5x²y', '0.5x²y'), bucket: 'like', feedback: q('Hệ số 0,5 vẫn khác 0, phần biến vẫn là x²y.', 'The coefficient 0.5 is not 0, and the variable part is still x²y.') },
              { text: q('3x²', '3x²'), bucket: 'unlike', feedback: q('Thiếu biến y, nên phần biến khác x²y.', 'There is no y, so the variable part is not x²y.') }
            ],
            explain: q('Đồng dạng là có hệ số khác 0 và cùng phần biến, tức là giống nhau cả biến lẫn số mũ ở từng biến.', 'Like terms have non-zero coefficients and the same variable part: same variables, same exponent on each.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('An thu gọn 2x²y − 5xy − x²y + 3xy = (2x²y − x²y) + (−5xy + 3xy) = x²y − 8xy. An sai ở chỗ nào?', 'An simplifies 2x²y − 5xy − x²y + 3xy = (2x²y − x²y) + (−5xy + 3xy) = x²y − 8xy. Where is the mistake?'),
            options: [
              { text: q('Phép tính −5xy + 3xy', 'The sum −5xy + 3xy'), correct: true, feedback: q('Đúng rồi! Cộng hệ số thì −5 + 3 = −2, nên kết quả là x²y − 2xy.', 'Right! Adding the coefficients gives −5 + 3 = −2, so the result is x²y − 2xy.') },
              { text: q('Phép tính 2x²y − x²y', 'The sum 2x²y − x²y'), feedback: q('Hệ số của −x²y là −1, mà 2 − 1 = 1 nên phép tính này đúng. Con xem lại phần còn lại nhé.', 'The coefficient of −x²y is −1, and 2 − 1 = 1, so this part is right. Check the other part.') },
              { text: q('Bước gom các hạng tử đồng dạng', 'The step of gathering like terms'), feedback: q('An gom đúng: x²y đi với x²y, xy đi với xy. Lỗi nằm ở bước tính sau đó.', 'An gathers correctly: x²y with x²y, xy with xy. The mistake comes later, in the calculation.') }
            ],
            explain: q('Gom đúng loại rồi vẫn phải cộng hệ số kèm dấu: 2x²y − 5xy − x²y + 3xy = x²y − 2xy.', 'After gathering the right kinds, add the coefficients with their signs: 2x²y − 5xy − x²y + 3xy = x²y − 2xy.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Đa thức 4x³ + 2x − 1 có bậc 3. Cộng thêm đơn thức nào thì đa thức thu gọn chỉ còn bậc 1?', 'The polynomial 4x³ + 2x − 1 has degree 3. Which monomial should you add so that the simplified polynomial has degree 1?'),
            options: [
              { text: q('−4x³', '−4x³'), correct: true, feedback: q('Đúng thế! 4x³ − 4x³ = 0 nên chỉ còn 2x − 1, có bậc 1.', 'Right! 4x³ − 4x³ = 0, leaving 2x − 1, which has degree 1.') },
              { text: q('−x³', '−x³'), feedback: q('4x³ − x³ = 3x³ vẫn còn hạng tử bậc 3, nên bậc không giảm.', '4x³ − x³ = 3x³ still has a degree-3 term, so the degree does not drop.') },
              { text: q('−4x²', '−4x²'), feedback: q('−4x² không đồng dạng với 4x³ nên hạng tử bậc 3 vẫn còn nguyên.', '−4x² is not like 4x³, so the degree-3 term is still there.') }
            ],
            explain: q('Muốn mất hạng tử bậc 3 thì cộng đơn thức đối của nó. Còn lại 2x − 1 có bậc 1.', 'To remove the degree-3 term, add its opposite. What is left, 2x − 1, has degree 1.') },

          { id: 'p-coef', type: 'mcq', kind: 'explain',
            prompt: q('Đơn thức −x³y có hệ số là bao nhiêu?', 'What is the coefficient of the monomial −x³y?'),
            options: [
              { text: q('−1', '−1'), correct: true, feedback: q('Chính xác, −x³y = (−1) · x³y, người ta chỉ viết tắt bỏ số 1 thôi.', 'Right. −x³y = (−1) · x³y; the 1 is just not written.') },
              { text: q('1', '1'), feedback: q('Con quên dấu trừ rồi. Dấu trừ đứng trước cũng thuộc về hệ số.', 'You lost the minus sign. The minus in front belongs to the coefficient.') },
              { text: q('0', '0'), feedback: q('Không ghi số không có nghĩa là hệ số 0, vì hệ số 0 thì cả đơn thức sẽ bằng 0.', 'No number written does not mean 0. With coefficient 0 the whole monomial would be 0.') },
              { text: q('−3', '−3'), feedback: q('3 là số mũ của x, không phải hệ số.', '3 is the exponent of x, not the coefficient.') }
            ],
            explain: q('Không ghi số trước phần biến thì hệ số là 1, còn có dấu trừ thì hệ số là −1.', 'No number in front means coefficient 1; a minus sign alone means −1.') },

          { id: 'p-degree', type: 'numeric', kind: 'compute',
            prompt: q('Đa thức 3x²y³ − xy + 7 có bậc là bao nhiêu?', 'What is the degree of 3x²y³ − xy + 7?'),
            answer: 5, tolerance: 0,
            commonErrors: [
              { value: 3, feedback: q('Con mới lấy số mũ lớn nhất của một biến thôi. Bậc của 3x²y³ phải cộng số mũ của cả hai biến.', 'You took only the largest single exponent. The degree of 3x²y³ adds the exponents of both variables.') },
              { value: 7, feedback: q('Con đang cộng bậc các hạng tử lại. Bậc đa thức chỉ lấy bậc lớn nhất trong các bậc đó.', 'You added the degrees of the terms. The degree of a polynomial is only the largest of them.') }
            ],
            wrongFeedback: q('Con tìm bậc của từng hạng tử 3x²y³, −xy và 7, rồi lấy bậc lớn nhất.', 'Find the degree of each term (3x²y³, −xy and 7), then take the largest.'),
            explain: q('Các hạng tử có bậc 5, 2 và 0. Đa thức đã thu gọn nên bậc là 5.', 'The terms have degrees 5, 2 and 0. The polynomial is already simplified, so its degree is 5.') },

          { id: 'p-value', type: 'numeric', kind: 'compute',
            prompt: q('Tính giá trị của đa thức x² − 2xy + y² tại x = 5, y = 3.', 'Find the value of x² − 2xy + y² at x = 5, y = 3.'),
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 64, feedback: q('Con cộng 2xy mất rồi, đúng ra phải trừ vì hạng tử đó là −2xy = −30.', 'You added 2xy instead of subtracting it. That term is −2xy = −30.') },
              { value: -11, feedback: q('Nếu con tính x² bằng 2 · 5, hãy thử lại. Bình phương 5 là 5 · 5 = 25.', 'If you treated x² as 2 · 5, try again. Squaring 5 gives 5 · 5 = 25.') },
              { value: -14, feedback: q('Nếu con nhân đôi cả x và y, hãy thử bình phương từng số. x² = 5 · 5 = 25, y² = 3 · 3 = 9.', 'If you doubled both x and y, square each number instead. x² = 5 · 5 = 25 and y² = 3 · 3 = 9.') }
            ],
            wrongFeedback: q('Con thay số vào từng hạng tử 5², 2 · 5 · 3 và 3², nhớ giữ đúng dấu khi tính.', 'Put the numbers into each term: 5², 2 · 5 · 3 and 3², and keep the signs.'),
            explain: q('25 − 30 + 9 = 4. Thay số vào từng hạng tử, giữ đúng dấu.', '25 − 30 + 9 = 4. Put the numbers into each term and keep the signs.') },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước tìm bậc của một đa thức theo đúng thứ tự.', 'Put the steps for finding the degree of a polynomial in order.'),
            items: [
              { text: q('Viết mỗi hạng tử thành đơn thức thu gọn', 'Write each term in simplest form') },
              { text: q('Cộng, trừ các hạng tử đồng dạng', 'Add and subtract like terms') },
              { text: q('Tìm bậc của từng hạng tử còn lại', 'Find the degree of each remaining term') },
              { text: q('Chọn bậc lớn nhất', 'Pick the highest degree') }
            ],
            wrongFeedback: q('Nếu tìm bậc trước khi thu gọn, con có thể tính cả hạng tử sẽ bị triệt tiêu.', 'If you find degrees before simplifying, you may count a term that later cancels.'),
            explain: q('Thu gọn xong mới tìm bậc, và bậc đa thức là bậc lớn nhất.', 'Simplify first, then find the degrees; the polynomial\'s degree is the highest.') },

          { id: 'm8-poly-whatif-change-coef', type: 'mcq', kind: 'what-if',
            prompt: q('Đa thức x² + 3x có bậc 2. Nếu con cộng thêm hạng tử 2x² thì đa thức thu gọn và bậc mới là gì?', 'The polynomial x² + 3x has degree 2. If you add the term 2x², what are the simplified polynomial and its degree?'),
            figure: { svg: picAddCoef,
              alt: q('Thẻ x² và ba thanh x cộng thêm hai thẻ x², bên dưới là khung dấu hỏi tìm đa thức thu gọn và bậc mới.', 'One x² tile and three x bars plus two x² tiles, with a question box below asking for the simplified polynomial and degree.') },
            options: [
              { text: q('3x² + 3x, bậc vẫn bằng 2', '3x² + 3x, degree stays 2'), correct: true, feedback: q('Đúng! Cộng hai đơn thức đồng dạng x² + 2x² = 3x². Hạng tử bậc cao nhất vẫn là 3x² nên bậc vẫn bằng 2.', 'Right! Adding like terms gives x² + 2x² = 3x². The highest-degree term is still 3x², so the degree stays 2.') },
              { text: q('3x⁴ + 3x, bậc tăng lên 4', '3x⁴ + 3x, degree rises to 4'), feedback: q('Khi cộng đơn thức đồng dạng, ta cộng hệ số và giữ nguyên phần biến x², không cộng số mũ thành x⁴.', 'When adding like terms, add the coefficients and keep x² unchanged; do not add exponents to get x⁴.') },
              { text: q('6x³, bậc tăng lên 3', '6x³, degree rises to 3'), feedback: q('Hạng tử 3x² và 3x khác phần biến nên không đồng dạng và không thể gộp thành 6x³.', 'The terms 3x² and 3x have different variable parts, so they are not like terms and cannot combine into 6x³.') }
            ],
            explain: q('Ta có (x² + 3x) + 2x² = 3x² + 3x. Cộng đơn thức đồng dạng giữ nguyên phần biến nên bậc vẫn là 2.', 'We get (x² + 3x) + 2x² = 3x² + 3x. Adding like terms keeps the variable part, so the degree remains 2.') }
        ]
      },

      apply: {
        intro: q('Ta hay gặp đa thức khi tính tiền hay diện tích mà chưa biết số cụ thể. Con thử làm vài bài nhé.', 'Polynomials appear when you work out money or area before you know the exact numbers. Try these.'),
        figure: { svg: figFloor,
          alt: q('Phòng hình vuông cạnh x mét ghép với hành lang dài x mét, rộng 2 mét. Hình vẽ đúng tỉ lệ khi x = 4.', 'A square room of side x metres joined to a hallway x metres long and 2 metres wide. Drawn to scale for x = 4.'),
          caption: q('Nền nhà nhìn từ trên xuống.', 'The floor seen from above.') },
        questions: [
          { id: 'a-area', type: 'numeric', kind: 'connect',
            prompt: q('Nền nhà gồm một phòng vuông cạnh x mét và một hành lang dài x mét, rộng 2 mét. Khi x = 4, diện tích cả nền là bao nhiêu mét vuông?', 'A floor has a square room of side x metres and a hallway x metres long and 2 metres wide. When x = 4, what is the area of the whole floor in square metres?'),
            figure: {
              svg: picFloor,
              alt: q('Phòng vuông cạnh x mét và hành lang dài x mét, rộng 2 mét nằm sát nhau.', 'A square room of side x metres next to a hallway x metres long and 2 metres wide.')
            },
            answer: 24, tolerance: 0, unit: q('m²', 'm²'),
            commonErrors: [
              { value: 16, feedback: q('Đó mới là diện tích phòng thôi. Con nhớ cộng thêm diện tích hành lang rộng 2 m, dài 4 m nữa.', 'That is just the room. Add the hallway of width 2 m and length 4 m.') },
              { value: 36, feedback: q('Con đang tính như hình vuông cạnh x + 2 = 6, nhưng hình ghép này không phải hình vuông.', 'You treated it as a square of side x + 2 = 6. The shape is not a square.') }
            ],
            wrongFeedback: q('Con viết diện tích phòng và diện tích hành lang theo x, thay x = 4 rồi cộng lại.', 'Write the area of the room and of the hallway with x, put in x = 4, then add.'),
            explain: q('Diện tích nền là x² + 2x. Với x = 4 thì 4² + 2 · 4 = 24 m².', 'The floor area is x² + 2x. With x = 4 it is 4² + 2 · 4 = 24 m².') },

          { id: 'a-sales', type: 'mcq', kind: 'real-world',
            prompt: q('Giá 1 kg cam là x đồng, 1 kg táo là y đồng. Sáng cửa hàng thu 5x + 2y đồng. Chiều bán 3 kg cam, trả lại tiền 1 kg táo nên thu 3x − y đồng. Cả ngày thu bao nhiêu?', '1 kg of oranges costs x dong, 1 kg of apples y dong. A shop takes 5x + 2y dong in the morning. In the afternoon it sells 3 kg of oranges and refunds 1 kg of apples, so it takes 3x − y. How much in the whole day?'),
            options: [
              { text: q('8x + y', '8x + y'), correct: true, feedback: q('Đúng rồi, 5x + 3x = 8x và 2y − y = y.', 'Right. 5x + 3x = 8x and 2y − y = y.') },
              { text: q('8x + 3y', '8x + 3y'), feedback: q('Con quên dấu trừ trước y rồi. Buổi chiều cửa hàng trả lại tiền táo.', 'You lost the minus in front of y. In the afternoon the shop refunded apples.') },
              { text: q('9xy', '9xy'), feedback: q('Con đang gộp chung cả cam lẫn táo rồi. x và y khác loại nên phải gom riêng.', 'You lumped oranges and apples together. x and y are different kinds; gather them separately.') }
            ],
            explain: q('Con gom riêng từng loại, hạng tử chứa x với nhau, hạng tử chứa y với nhau.', 'Gather each kind separately: x terms together, y terms together.') },

          { id: 'a-frame', type: 'mcq', kind: 'real-world',
            prompt: q('Một khung ảnh hình chữ nhật dài 2x cm, rộng y cm. Chu vi khung ảnh là bao nhiêu?', 'A rectangular photo frame is 2x cm long and y cm wide. What is its perimeter?'),
            options: [
              { text: q('4x + 2y', '4x + 2y'), correct: true, feedback: q('Chuẩn rồi, chu vi là 2x + y + 2x + y = 4x + 2y.', 'Right. Perimeter = 2x + y + 2x + y = 4x + 2y.') },
              { text: q('2x + 2y', '2x + 2y'), feedback: q('Con nhầm chiều dài là x rồi. Chiều dài là 2x, nên hai cạnh dài cộng lại bằng 4x.', 'You used x for the length. The length is 2x, so the two long sides give 4x.') },
              { text: q('2xy', '2xy'), feedback: q('2xy là diện tích (dài nhân rộng), không phải chu vi.', '2xy is the area (length times width), not the perimeter.') }
            ],
            explain: q('Chu vi là tổng bốn cạnh, gom các hạng tử đồng dạng ta được 4x + 2y.', 'The perimeter adds the four sides; gather like terms: 4x + 2y.') }
        ],
        mission: q('Con cắt bìa cứng thành các thẻ gồm 2 hình vuông to (x²), 3 hình chữ nhật dài (x) và 4 ô vuông nhỏ (1), rồi tô mặt sau màu đỏ làm thẻ âm. Sau đó con bày đa thức x² + 3x − x² + 1 ra bàn rồi thu gọn thử nhé.',
          'Cut thin card into tiles: 2 big squares (x²), 3 long rectangles (x) and 4 small squares (1). Colour the backs red for negative tiles. Lay out x² + 3x − x² + 1 and simplify it.')
      },

      review: {
        cards: [
          { id: 'mono-parts', front: q('Trong đơn thức −4x³y³, đâu là hệ số, phần biến và bậc?', 'In the monomial −4x³y³, what are the coefficient, the variable part and the degree?'),
            back: q('Hệ số −4, phần biến x³y³, bậc 3 + 3 = 6.', 'Coefficient −4, variable part x³y³, degree 3 + 3 = 6.') },
          { id: 'not-alike', front: q('Vì sao x²y và xy² không đồng dạng?', 'Why are x²y and xy² not like terms?'),
            back: q('Vì phần biến khác nhau, x²y = x·x·y còn xy² = x·y·y. Thay x = 3, y = 2 thì ra 18 và 12.', 'Their variable parts differ: x²y = x·x·y but xy² = x·y·y. With x = 3, y = 2 they give 18 and 12.'),
            figure: { svg: picUnlike, alt: q('x²y khác xy²: với x = 3, y = 2 thì ra 18 và 12.', 'x²y is not xy²: with x = 3, y = 2 they give 18 and 12.') } },
          { id: 'myth-5xy', front: q('Vì sao 3x + 6y không bằng 9xy?', 'Why is 3x + 6y not equal to 9xy?'),
            back: q('Vì 3x và 6y không đồng dạng nên không gộp được. Thử x = 20, y = 10 thì 120 khác 1 800.', '3x and 6y are not like terms, so they cannot be combined. Try x = 20, y = 10: 120 is not 1 800.') },
          { id: 'zero-pair', front: q('Vì sao đặt thẻ x cạnh thẻ −x thì bỏ được cả hai?', 'Why can an x tile and a −x tile both be removed?'),
            back: q('Vì x + (−x) = 0. Thêm 0 không làm đổi đa thức.', 'Because x + (−x) = 0, and adding 0 does not change the polynomial.') },
          { id: 'poly-degree', front: q('Tìm bậc của một đa thức thế nào?', 'How do you find the degree of a polynomial?'),
            back: q('Thu gọn trước, rồi lấy bậc cao nhất của các hạng tử còn lại.', 'Simplify first, then take the highest degree of the terms that are left.'),
            figure: { svg: picFirst, alt: q('x³ + 3x − x³ = 3x có bậc 1.', 'x³ + 3x − x³ = 3x has degree 1.') } },
          { id: 'constant', front: q('Số 7 có phải là đơn thức không? Nếu có thì bậc mấy?', 'Is the number 7 a monomial? If so, what degree?'),
            back: q('Có. Mỗi số khác 0 là đơn thức bậc 0. Riêng số 0 là đơn thức không có bậc.', 'Yes. Every non-zero number is a monomial of degree 0. The number 0 is a monomial with no degree.') },
          { id: 'value', front: q('Tính giá trị của x² + 4x tại x = 3 thế nào?', 'How do you find the value of x² + 4x at x = 3?'),
            back: q('Thay x = 3 vào từng hạng tử, ta được 9 + 12 = 21.', 'Put x = 3 into each term: 9 + 12 = 21.') },
          { id: 'to-identities', front: q('Ghép 1 thẻ x², 2 thẻ xy và 1 thẻ y² thì được hình gì?', 'What shape do 1 x² tile, 2 xy tiles and 1 y² tile make?'),
            back: q('Một hình vuông cạnh x + y. Sang bài sau, con sẽ dùng hình này để thấy (x + y)² = x² + 2xy + y².', 'A square of side x + y. The next lesson uses it to show (x + y)² = x² + 2xy + y².'),
            figure: { svg: picSquare, alt: q('Thẻ x², hai thẻ xy và thẻ y² ghép thành hình vuông cạnh x + y.', 'An x² tile, two xy tiles and a y² tile form a square of side x + y.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
