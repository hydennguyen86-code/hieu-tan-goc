/* [Opus] m8-polynomials - Đơn thức và đa thức (Toán 8, Chương I). Original text and figures; SGK only for scope and terms.
 * Algebra tiles come from the widget model (KL.widgets['m8-polynomials/tile-board'].model.tileSvg), so lesson and lab match:
 * every tile is <rect class="tile k-<kind> pos|neg"> (ghost = a removed zero pair), unit squares inside a tile drawn with
 * given x, y are <rect class="cell">. Bank notes are <rect class="note ...">. tests/m8-polynomials.test.js counts them.
 * Tile sizes: side x = 3.2 units, side y = 2.2 units everywhere, except figures that say "x = 3, y = 2" (drawn at exactly 3 and 2).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-polynomials/tile-board'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', PURPLE = '#6d28d9', ORANGE = '#c2410c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* a formula: the same in both languages, so one line only */
  function F(x, y, s, size, fill, anchor) { return T(x, y, s, s, { size: size || 24, weight: 800, fill: fill || INK, anchor: anchor }); }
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
      '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="3" fill="none" stroke="' + c[1] + '" stroke-width="1" opacity="0.6"/>' +
      F(x + w / 2, y + h / 2 + size * 0.36, label, size, c[1]);
  }
  function box(x, y, w, h, stroke, fill, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }

  /* ---------- hook: 2 notes of x đồng and 3 notes of y đồng ---------- */
  var picHook = card(note(24, 34, 100, 40, 'x', 'nx', 24) + note(24, 86, 100, 40, 'x', 'nx', 24) +
    note(146, 22, 100, 40, 'y', 'ny', 24) + note(146, 74, 100, 40, 'y', 'ny', 24) + note(146, 126, 100, 40, 'y', 'ny', 24) +
    F(328, 78, '2x + 3y', 30) + F(328, 128, '= 5xy ?', 30, RED) +
    T(200, 204, '2 tờ x đồng và 3 tờ y đồng', '2 notes of x dong, 3 notes of y dong', { size: 18, weight: 700, fill: MUTED }), 236);

  /* ---------- chain A: algebra tiles (u = 30: x = 96, y = 66) ---------- */
  var SIDE = { size: 20, weight: 800, fill: MUTED };
  var picTiles1 = card(tile('x2', 1, 40, 30, 30, { font: 26 }) + F(88, 150, 'x', 20, MUTED) + F(24, 86, 'x', 20, MUTED) +
    tile('x', 1, 190, 30, 30, { font: 22 }) + F(205, 150, '1', 20, MUTED) + F(234, 86, 'x', 20, MUTED) +
    tileOn('one', 1, 290, 126, 30, { font: 22 }) + F(305, 150, '1', 20, MUTED) + F(334, 118, '1', 20, MUTED) +
    T(200, 192, 'tên thẻ = diện tích của thẻ', 'tile name = its area', { size: 18, weight: 700, fill: INK }));
  var picTiles2 = card(tile('xy', 1, 40, 40, 30, { font: 26 }) + F(88, 130, 'x', 20, MUTED) + F(24, 80, 'y', 20, MUTED) +
    tile('y2', 1, 176, 40, 30, { font: 24 }) + F(209, 130, 'y', 20, MUTED) + F(256, 80, 'y', 20, MUTED) +
    tile('y', 1, 290, 40, 30, { font: 22 }) + F(305, 130, '1', 20, MUTED) + F(336, 80, 'y', 20, MUTED) +
    T(200, 182, 'cạnh y ngắn hơn cạnh x', 'side y is shorter than side x', { size: 18, weight: 700, fill: INK }), 220);
  var picZero = card(tile('x2', 1, 40, 36, 30, { font: 26 }) + F(168, 96, '+', 34) + tile('x2', -1, 196, 36, 30, { font: 26 }) + F(340, 96, '= 0', 34, GREEN) +
    T(200, 182, 'thẻ đỏ là thẻ âm', 'a red tile is a negative tile', { size: 18, weight: 700, fill: RED }));

  /* ---------- chain B: a monomial in its simplest form ---------- */
  var picShrink = card(F(200, 50, '2x · 3xy', 32) + arrow(200, 62, 200, 90, MUTED) +
    F(200, 124, '(2 · 3) · (x · x) · y', 24, PURPLE) + arrow(200, 136, 200, 158, MUTED) + F(200, 196, '= 6x²y', 34, GREEN));
  var picParts = card(F(160, 104, '6', 60, ORANGE) + F(224, 104, 'x²y', 60, BLUE) +
    arrow(108, 150, 140, 122, ORANGE, 4) + arrow(288, 150, 256, 124, BLUE, 4) +
    T(96, 172, 'hệ số', 'coefficient', { size: 20, weight: 800, fill: ORANGE }) + T(300, 172, 'phần biến', 'variable part', { size: 20, weight: 800, fill: BLUE }));
  var picDeg = card(F(70, 110, '6', 56, '#94a3b8') + F(126, 110, 'x', 60, BLUE) + F(154, 70, '2', 30, RED) +
    F(194, 110, 'y', 60, BLUE) + F(222, 70, '1', 30, '#f87171') +
    T(330, 72, 'số mũ', 'exponents', { size: 20, weight: 800, fill: RED }) + arrow(290, 66, 240, 62, RED, 3) +
    T(70, 150, 'không tính', 'not counted', { size: 18, weight: 700, fill: MUTED }) +
    T(240, 184, 'bậc = 2 + 1 = 3', 'degree = 2 + 1 = 3', { size: 24, weight: 800, fill: GREEN }));

  /* ---------- chain C: like terms, gathered like notes of the same value ---------- */
  var picMoney = (function () {
    var s = '', i;
    for (i = 0; i < 2; i++) s += note(14, 46 + i * 32, 78, 26, '10 000', 'n10', 18);
    for (i = 0; i < 3; i++) s += note(126, 30 + i * 32, 78, 26, '10 000', 'n10', 18);
    for (i = 0; i < 5; i++) s += note(250, 8 + i * 32, 78, 26, '10 000', 'n10', 18);
    return card(s + F(109, 86, '+', 28) + F(227, 86, '=', 28) +
      T(200, 192, '2 tờ + 3 tờ = 5 tờ', '2 notes + 3 notes = 5 notes', { size: 20, weight: 800, fill: INK }));
  })();
  var picLike = (function () {
    var s = '', u = 14, i;
    for (i = 0; i < 2; i++) s += tile('x2', 1, 60 + i * 50, 18, u, { font: 18 });
    s += F(178, 50, '+', 26);
    for (i = 0; i < 3; i++) s += tile('x2', 1, 196 + i * 50, 18, u, { font: 18 });
    s += F(52, 130, '=', 26);
    for (i = 0; i < 5; i++) s += tile('x2', 1, 76 + i * 50, 98, u, { font: 18 });
    return card(s + F(200, 192, '2x² + 3x² = 5x²', 26, GREEN));
  })();
  var picUnlike = card(F(110, 62, 'x²y', 40, BLUE) + F(200, 62, '≠', 40, RED) + F(290, 62, 'xy²', 40, PURPLE) +
    F(110, 112, 'x · x · y', 22, BLUE) + F(290, 112, 'x · y · y', 22, PURPLE) +
    F(200, 150, 'x = 2, y = 1', 18, MUTED) + F(110, 190, '2·2·1 = 4', 22, BLUE) + F(290, 190, '2·1·1 = 2', 22, PURPLE));
  var picSub = (function () {
    var s = '', u = 12, i;
    for (i = 0; i < 5; i++) s += tile('xy', 1, 62 + i * 58, 26, u, { font: 18 });
    for (i = 0; i < 2; i++) s += tile('xy', -1, 62 + i * 58, 64, u, { font: 18 });
    for (i = 0; i < 2; i++) s += box(56 + i * 58, 20, 50.4, 76.4, RED, null, true) + F(81 + i * 58, 124, '= 0', 18, RED);
    s += box(170, 20, 166.4, 38.4, GREEN);
    return card(s + F(253, 90, '3xy', 22, GREEN) + F(200, 188, '5xy − 2xy = 3xy', 26, GREEN));
  })();

  /* ---------- chain D: polynomial, collecting, degree ---------- */
  var picTerms = card(F(200, 52, '3x² + 2x − 5', 34) +
    arrow(140, 66, 96, 104, MUTED, 4) + arrow(200, 66, 200, 104, MUTED, 4) + arrow(262, 66, 304, 104, MUTED, 4) +
    box(46, 108, 96, 50, BLUE, '#eff6ff') + box(152, 108, 96, 50, BLUE, '#eff6ff') + box(258, 108, 96, 50, BLUE, '#eff6ff') +
    F(94, 142, '3x²', 26, BLUE) + F(200, 142, '2x', 26, BLUE) + F(306, 142, '−5', 26, BLUE) +
    T(200, 194, '3 hạng tử', '3 terms', { size: 20, weight: 800, fill: INK }));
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
    return card(F(200, 30, 'x² + 2x + 2x² − x + 1', 22) + s + F(170, 276, '= 3x² + x + 1', 24, GREEN), 292);
  })();
  var picFirst = card(F(200, 52, 'x³ + 2x − x³', 34) + F(200, 112, '= 2x', 36, GREEN) +
    T(100, 176, 'bậc 1', 'degree 1', { size: 26, weight: 800, fill: GREEN }) + tick(150, 150, 0.9) +
    T(280, 176, 'bậc 3', 'degree 3', { size: 26, weight: 800, fill: RED }) + cross(330, 152, 0.9));
  var picHighest = card(F(80, 62, 'x²y', 32) + F(140, 62, '+', 30) + F(200, 62, '3xy', 32) + F(260, 62, '−', 30) + F(316, 62, '4', 32) +
    [[80, '3'], [200, '2'], [316, '0']].map(function (d) {
      return '<circle class="deg" cx="' + d[0] + '" cy="110" r="19" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' + F(d[0], 118, d[1], 22, '#92400e');
    }).join('') +
    T(92, 178, 'lớn nhất: 3', 'highest: 3', { size: 22, weight: 800, fill: GREEN }) + tick(170, 152, 0.7) +
    F(290, 178, '3 + 2 + 0 = 5', 22, RED) + cross(368, 158, 0.6));

  /* ---------- chain E: value of a polynomial (tiles drawn at x = 3, y = 2 with a unit grid) ---------- */
  var V = { x: 3, y: 2 };
  var picGrid = card(F(200, 36, 'x = 3, y = 2', 24) +
    tileOn('x2', 1, 40, 126, 20, { vals: V, label: false }) + tileOn('xy', 1, 160, 126, 20, { vals: V, label: false }) + tileOn('y2', 1, 280, 126, 20, { vals: V, label: false }) +
    F(70, 158, 'x² = 9', 20, BLUE) + F(190, 158, 'xy = 6', 20, GREEN) + F(300, 158, 'y² = 4', 20, PURPLE) +
    T(200, 198, 'đếm ô vuông', 'count the squares', { size: 18, weight: 700, fill: MUTED }));
  var picValue = card(F(200, 34, 'P = x² + 2xy − y²', 24) +
    tileOn('x2', 1, 30, 122, 18, { vals: V, label: false }) + F(102, 110, '+', 24) +
    tileOn('xy', 1, 120, 122, 18, { vals: V, label: false }) + F(186, 110, '+', 24) +
    tileOn('xy', 1, 200, 122, 18, { vals: V, label: false }) + F(272, 110, '−', 24) +
    tileOn('y2', -1, 292, 122, 18, { vals: V, label: false }) +
    F(57, 150, '9', 22, BLUE) + F(147, 150, '6', 22, GREEN) + F(227, 150, '6', 22, GREEN) + F(310, 150, '4', 22, RED) +
    F(200, 196, 'P = 9 + 6 + 6 − 4 = 17', 24, GREEN));
  var picFast = card(F(200, 44, 'Q = 4x² + 3x − 4x² − 2x', 22) + arrow(200, 58, 200, 76, MUTED, 4) + F(200, 108, 'Q = x', 34, GREEN) +
    F(200, 156, 'x = 7', 24, MUTED) + F(200, 200, 'Q = 7', 32, GREEN));

  /* ---------- summary map: "Đa thức" in the middle, four corners ---------- */
  var figMap = (function () {
    function cell(x, y, stroke, title, inner) {
      return '<rect x="' + x + '" y="' + y + '" width="188" height="280" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        T(x + 94, y + 32, title[0], title[1], { size: 20, weight: 800, fill: stroke }) + inner;
    }
    var s = '<svg viewBox="0 0 400 640" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="640" rx="16" fill="#f8fafc"/>', i;
    /* top left: a monomial */
    s += cell(8, 8, ORANGE, ['Đơn thức', 'Monomial'], F(102, 120, '6x²y', 44) +
      T(102, 170, 'hệ số 6', 'coefficient 6', { size: 18, weight: 800, fill: ORANGE }) +
      T(102, 220, 'bậc 2 + 1 = 3', 'degree 2 + 1 = 3', { size: 18, weight: 800, fill: GREEN }));
    /* top right: like terms, 2 + 3 = 5 small x² tiles */
    var like = '';
    for (i = 0; i < 2; i++) like += tile('x2', 1, 222 + i * 27, 78, 7, { label: false });
    like += F(288, 97, '+', 22);
    for (i = 0; i < 3; i++) like += tile('x2', 1, 304 + i * 27, 78, 7, { label: false });
    s += cell(204, 8, GREEN, ['Đồng dạng', 'Like terms'], like + F(298, 146, '2x² + 3x² = 5x²', 18, GREEN) +
      F(298, 188, '2x + 3y ≠ 5xy', 18, RED) + T(298, 230, 'cùng phần biến', 'same variable part', { size: 18, weight: 700, fill: MUTED }));
    /* bottom left: collect, then degree */
    s += cell(8, 352, BLUE, ['Thu gọn', 'Simplify'],
      tile('x', 1, 40, 418, 22, { font: 18 }) + tile('x', -1, 72, 418, 22, { font: 18 }) + F(142, 464, '= 0', 28, BLUE) +
      F(102, 532, 'x³ + 2x − x³ = 2x', 18) + T(102, 576, 'bậc 1', 'degree 1', { size: 20, weight: 800, fill: GREEN }));
    /* bottom right: value, x² at x = 3 is 9 unit squares */
    s += cell(204, 352, PURPLE, ['Giá trị', 'Value'], tile('x2', 1, 274, 416, 16, { vals: { x: 3, y: 2 }, label: false }) +
      F(298, 494, 'x = 3: x² = 9', 18, PURPLE) + F(298, 536, 'x² + 2x = 9 + 6', 18, INK) +
      T(298, 578, 'thay số rồi tính', 'put numbers in', { size: 18, weight: 700, fill: MUTED }));
    s += '<circle cx="200" cy="320" r="52" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(200, 318, 'Đa thức', 'Polynomial', { size: 19, weight: 800, fill: '#4c1d95' });
    return s + '</svg>';
  })();

  /* ---------- apply: a room x by x and a hallway 2 by x, drawn to scale for x = 4 (36 px per metre) ---------- */
  var figFloor = card(box(60, 30, 144, 144, BLUE, '#dbeafe') + box(204, 30, 72, 144, GREEN, '#dcfce7') +
    T(132, 108, 'phòng', 'room', { size: 20, weight: 800, fill: BLUE }) + T(340, 60, 'hành lang', 'hallway', { size: 18, weight: 800, fill: GREEN }) + arrow(318, 90, 262, 90, GREEN, 3) +
    F(132, 200, 'x', 22, MUTED) + F(44, 110, 'x', 22, MUTED) + F(240, 200, '2', 22, MUTED) + F(292, 140, 'x', 22, MUTED), 220);

  /* ---------- review: x² + 2xy + y² tiles make a square of side x + y (for the next lesson) ---------- */
  var picSquare = (function () {
    var u = 24, X = M.RATIO.x * u, Y = M.RATIO.y * u, x0 = 40, y0 = 40;
    return card(tile('x2', 1, x0, y0, u, { font: 24 }) + tile('xy', 1, +(x0 + X).toFixed(1), y0, u, { turn: true, font: 20 }) +
      tile('xy', 1, x0, +(y0 + X).toFixed(1), u, { font: 20 }) + tile('y2', 1, +(x0 + X).toFixed(1), +(y0 + X).toFixed(1), u, { font: 20 }) +
      F(x0 + X / 2, 30, 'x', 20, MUTED) + F(+(x0 + X + Y / 2).toFixed(1), 30, 'y', 20, MUTED) +
      F(26, +(y0 + X / 2 + 7).toFixed(1), 'x', 20, MUTED) + F(26, +(y0 + X + Y / 2 + 7).toFixed(1), 'y', 20, MUTED) +
      F(290, 96, 'x² + 2xy + y²', 22) + T(290, 146, 'hình vuông cạnh x + y', 'a square of side x + y', { size: 18, weight: 800, fill: GREEN }));
  })();

  /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương I, Bài 1–2, nguồn mở đợt 3 nhóm N; words and pictures our own) */
  /* practice what-if: (x² + 3x) + 2x² as tiles at the shared ratio (u = 20), the result left as "?" */
  var picAddCoef = (function () {
    var u = 20, base = 92, s = tileOn('x2', 1, 30, base, u, { font: 22 }), i;
    for (i = 0; i < 3; i++) s += tileOn('x', 1, 104 + i * 26, base, u, { font: 18 });
    s += F(206, 70, '+', 30);
    for (i = 0; i < 2; i++) s += tileOn('x2', 1, 232 + i * 72, base, u, { font: 22 });
    s += F(200, 128, '(x² + 3x) + 2x²', 22);
    s += box(70, 142, 260, 66, ORANGE, '#fff7ed', true) +
      T(200, 170, 'Thu gọn và bậc = ?', 'Simplified, degree = ?', { size: 20, weight: 800, fill: ORANGE });
    return card(s, 220);
  })();

  KL.registerLesson({
    id: 'm8-polynomials',
    version: 5,
    minutes: 30,
    summary: q('Vì sao 2x + 3x = 5x mà 2x + 3y lại không bằng 5xy? Con sẽ dùng thẻ đại số để gom các thẻ cùng loại, thu gọn và tìm bậc của đa thức.',
      'Why is 2x + 3x = 5x, but 2x + 3y is not 5xy? Use algebra tiles to gather like terms, simplify, and find the degree.'),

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
        scenario: q('Trong ví có 2 tờ tiền mệnh giá x đồng và 3 tờ mệnh giá y đồng (x, y khác nhau). Tổng số tiền là 2x + 3y, nhưng bạn Nam viết gọn thành 2x + 3y = 5xy.',
          'A wallet holds 2 notes worth x dong each and 3 notes worth y dong each (two different values). The money is 2x + 3y. Nam shortens it: 2x + 3y = 5xy.'),
        figure: { svg: picHook, alt: q('2 tờ tiền xanh lá ghi x, 3 tờ tiền xanh dương ghi y. Bên cạnh là 2x + 3y = 5xy kèm dấu hỏi.', '2 green notes marked x, 3 blue notes marked y. Next to them: 2x + 3y = 5xy with a question mark.') },
        prompt: q('Nam viết như thế có đúng không?', 'Is Nam right?'),
        options: [
          { text: q('Đúng, vì 2 + 3 = 5', 'Yes, because 2 + 3 = 5') },
          { text: q('Sai, 2x và 3y khác loại nên để nguyên', 'No: 2x and 3y are different kinds, so leave them') },
          { text: q('Sai, phải là 6xy vì 2 · 3 = 6', 'No: it should be 6xy, because 2 · 3 = 6') }
        ],
        answer: 1,
        reveal: q('Nam viết sai rồi. Tờ x đồng và tờ y đồng là hai loại khác nhau, nên 2x + 3y phải giữ nguyên. Thử với x = 10, y = 5 thì 2x + 3y = 35, còn 5xy = 250.\nChỉ những thứ cùng loại mới gộp được với nhau, như 2x + 3x = 5x.',
          'Nam is wrong. x notes and y notes are different kinds, so 2x + 3y stays as it is. Try x = 10, y = 5: 2x + 3y = 35, but 5xy = 250.\nOnly things of the same kind can be combined, like 2x + 3x = 5x.')
      },

      explore: {
        intro: q('Mỗi thẻ là một hình có diện tích x², xy, y², x, y hoặc 1. Thẻ đỏ là thẻ âm. Con đặt thẻ lên bàn, bấm **Thu gọn** rồi xem đa thức, bậc và giá trị.',
          'Each tile is a shape with area x², xy, y², x, y or 1. Red tiles are negative. Put tiles on the board, press **Collect** and read the polynomial, its degree and its value.'),
        widget: 'm8-polynomials/tile-board',
        tasks: [
          { id: 'not-like', auto: true, text: q('Đặt 2 thẻ x và 3 thẻ y rồi bấm Thu gọn. Các thẻ đó có gộp thành 5xy không?', 'Put 2 x tiles and 3 y tiles, then press Collect. Do they become 5xy?') },
          { id: 'zero-pair', auto: true, text: q('Đặt một thẻ x² và một thẻ đỏ −x² rồi bấm Thu gọn. Hai thẻ đó đi đâu mất?', 'Put one x² tile and one red −x² tile, then press Collect. Where do they go?') },
          { id: 'degree', auto: true, text: q('Con thử tạo một đa thức có thẻ x², nhưng sau khi thu gọn chỉ còn bậc 1.', 'Build a polynomial that has an x² tile but has degree 1 after collecting.') },
          { id: 'value', auto: true, text: q('Tạo đa thức x² − 2x + 1 rồi chọn x = 3. Giá trị của đa thức bằng mấy?', 'Build x² − 2x + 1 and choose x = 3. What is its value?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Đơn thức** là một số, một biến, hoặc một tích các số và các biến, như 5, x, −3x²y. Nhiều đơn thức vẽ được bằng thẻ hình.',
            'A **monomial** is a number, a variable, or a product of numbers and variables, like 5, x, -3x²y. Many monomials can be drawn as tiles.') },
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
            prompt: q('Đơn thức −5xy³ có bậc là bao nhiêu?', 'What is the degree of the monomial −5xy³?'),
            options: [
              { text: q('4', '4'), correct: true, feedback: q('Đúng rồi, x có số mũ 1, y có số mũ 3, nên bậc là 1 + 3 = 4.', 'Right. x has exponent 1 and y has exponent 3, so the degree is 1 + 3 = 4.') },
              { text: q('3', '3'), feedback: q('Con mới tính số mũ của y thôi. Khi x không ghi số mũ nghĩa là mũ 1, nên cộng lại là 1 + 3 = 4.', 'You only took the exponent of y. x on its own has exponent 1, so add it: 1 + 3 = 4.') },
              { text: q('−5', '−5'), feedback: q('−5 là hệ số, còn tìm bậc thì chỉ cộng số mũ của các biến thôi.', '−5 is the coefficient. The degree adds only the exponents of the variables.') }
            ],
            explain: q('Bậc của đơn thức là tổng số mũ của tất cả các biến, không tính hệ số.', 'The degree of a monomial is the sum of the exponents of all its variables; the coefficient does not count.') } },
          { type: 'chain', title: q('Gom cùng loại: đơn thức đồng dạng', 'Gather the same kind: like terms'), items: [
            { svg: picMoney, alt: q('2 tờ 10 000 đồng cộng 3 tờ 10 000 đồng bằng 5 tờ 10 000 đồng.', '2 notes of 10 000 dong plus 3 notes of 10 000 dong make 5 notes of 10 000 dong.'),
              text: q('Tiền cùng mệnh giá thì đếm gộp lại, 2 tờ cộng 3 tờ thành 5 tờ.', 'Notes of the same value are counted together: 2 notes plus 3 notes is 5 notes.') },
            { svg: picLike, alt: q('2 thẻ x² cộng 3 thẻ x² bằng 5 thẻ x².', '2 x² tiles plus 3 x² tiles make 5 x² tiles.'),
              text: q('Thẻ cùng hình cũng gộp như thế, 2x² + 3x² = 5x². Đó là hai đơn thức đồng dạng.', 'Same-shaped tiles combine the same way: 2x² + 3x² = 5x². These are like terms.') },
            { svg: picUnlike, alt: q('x²y bằng x · x · y, còn xy² bằng x · y · y. Với x = 2, y = 1 thì ra 4 và 2.', 'x²y is x · x · y, but xy² is x · y · y. With x = 2, y = 1 they give 4 and 2.'),
              text: q('x²y và xy² khác phần biến, thử x = 2, y = 1 ra 4 và 2, nên không đồng dạng.', 'x²y and xy² have different variable parts. With x = 2, y = 1 they give 4 and 2. Not alike.') },
            { svg: picSub, alt: q('5 thẻ xy, bên dưới 2 thẻ −xy đỏ. Mỗi cặp bằng 0, còn lại 3 thẻ xy.', '5 xy tiles with 2 red −xy tiles below. Each pair is 0, so 3 xy tiles are left.'),
              text: q('Phép trừ cũng vậy, con trừ hệ số và giữ nguyên phần biến, nên 5xy − 2xy = 3xy.', 'Subtraction works the same way: subtract the coefficients, keep the variable part. 5xy − 2xy = 3xy.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“2x + 3y = 5xy.”** Sai rồi. x và y là hai loại khác nhau, như tờ 10 000 đồng và tờ 5 000 đồng. Thử x = 10, y = 5 thì vế trái bằng 35, còn vế phải bằng 250.',
            '**“2x + 3y = 5xy.”** Wrong. x and y are different kinds, like a 10 000 note and a 5 000 note. Try x = 10, y = 5: the left side is 35, the right side is 250.') },
          { type: 'callout', kind: 'myth', text: q('**“x²y và xy² đồng dạng vì cùng có x và y.”** Sai. Đồng dạng thì từng biến phải có cùng số mũ. Với x = 2, y = 1 thì x²y = 4 còn xy² = 2.',
            '**“x²y and xy² are alike because both have x and y.”** Wrong. Like terms need the same exponent on each variable. With x = 2, y = 1: x²y = 4 but xy² = 2.') },
          { type: 'chain', title: q('Đa thức: thu gọn rồi mới tìm bậc', 'Polynomials: simplify first, then find the degree'), items: [
            { svg: picTerms, alt: q('Đa thức 3x² + 2x − 5 có 3 hạng tử: 3x², 2x và −5.', 'The polynomial 3x² + 2x − 5 has 3 terms: 3x², 2x and −5.'),
              text: q('Đa thức là tổng các đơn thức. Mỗi đơn thức trong tổng là một hạng tử.', 'A polynomial is a sum of monomials. Each monomial in the sum is a term.') },
            { svg: picCollect, alt: q('Các thẻ x², x, x, x², x², −x, 1 gom lại thành 3 thẻ x², 1 thẻ x, 1 thẻ 1. Một thẻ x và thẻ −x bị gạch bỏ.', 'Tiles x², x, x, x², x², −x, 1 are gathered into 3 x² tiles, 1 x tile and 1 unit tile. One x tile and the −x tile are crossed out.'),
              text: q('Thu gọn là gom các hạng tử đồng dạng. Thẻ x và thẻ −x khử nhau, còn 3x² + x + 1.', 'Simplifying gathers like terms. An x and a −x cancel: 3x² + x + 1 is left.') },
            { svg: picFirst, alt: q('x³ + 2x − x³ thu gọn còn 2x, có bậc 1, không phải bậc 3.', 'x³ + 2x − x³ simplifies to 2x, degree 1, not degree 3.'),
              text: q('Thu gọn trước rồi mới tìm bậc, nên x³ + 2x − x³ = 2x có bậc 1.', 'Simplify before finding the degree: x³ + 2x − x³ = 2x has degree 1.') },
            { svg: picHighest, alt: q('Đa thức x²y + 3xy − 4 có các hạng tử bậc 3, 2, 0. Bậc của đa thức là 3, không phải 3 + 2 + 0 = 5.', 'In x²y + 3xy − 4 the terms have degrees 3, 2, 0. The degree is 3, not 3 + 2 + 0 = 5.'),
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
          { type: 'callout', kind: 'myth', text: q('**“Bậc của đa thức là tổng bậc các hạng tử.”** Sai rồi. Bậc của đa thức là bậc cao nhất của các hạng tử ở dạng thu gọn, nên x² + x + 1 có bậc 2, không phải 3.',
            '**“The degree of a polynomial is the sum of the degrees of its terms.”** Wrong. It is the degree of the highest term in the simplest form. x² + x + 1 has degree 2, not 3.') },
          { type: 'chain', title: q('Tính giá trị của đa thức', 'The value of a polynomial'), items: [
            { svg: picGrid, alt: q('Với x = 3, y = 2: thẻ x² có 9 ô vuông, thẻ xy có 6 ô, thẻ y² có 4 ô.', 'With x = 3, y = 2: the x² tile holds 9 unit squares, the xy tile 6, the y² tile 4.'),
              text: q('Cho x = 3, y = 2. Thẻ x² có 9 ô vuông, thẻ xy có 6 ô, thẻ y² có 4 ô.', 'Let x = 3, y = 2. The x² tile holds 9 unit squares, the xy tile 6, the y² tile 4.') },
            { svg: picValue, alt: q('P = x² + 2xy − y² vẽ bằng 1 thẻ x², 2 thẻ xy và 1 thẻ −y² đỏ. P = 9 + 6 + 6 − 4 = 17.', 'P = x² + 2xy − y² drawn as 1 x² tile, 2 xy tiles and 1 red −y² tile. P = 9 + 6 + 6 − 4 = 17.'),
              text: q('Con thay số vào từng hạng tử rồi tính, được P = 9 + 12 − 4 = 17.', 'Put the numbers into each term and work it out: P = 9 + 12 − 4 = 17.') },
            { svg: picFast, alt: q('Q = 4x² + 3x − 4x² − 2x thu gọn còn x. Khi x = 7 thì Q = 7.', 'Q = 4x² + 3x − 4x² − 2x simplifies to x. When x = 7, Q = 7.'),
              text: q('Thu gọn trước sẽ tính nhanh hơn nhiều, Q chỉ còn x nên khi x = 7 thì Q = 7.', 'Simplifying first is faster: Q is just x, so when x = 7, Q = 7.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Thẻ phẳng chỉ vẽ được hạng tử bậc 0, 1, 2 với x, y dương, vì độ dài cạnh luôn dương. Những hạng tử như x³ hay x²y vẫn là đơn thức, chỉ là không vẽ được bằng thẻ thôi.',
            'Flat tiles only show terms of degree 0, 1, 2 with positive x and y, because sides are lengths. Terms like x³ or x²y are still monomials; tiles just cannot show them.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ có “Đa thức” ở giữa và bốn góc. Đơn thức 6x²y có hệ số 6, bậc 2 + 1 = 3. Đồng dạng: 2x² + 3x² = 5x², còn 2x + 3y khác 5xy. Thu gọn: x + (−x) = 0, x³ + 2x − x³ = 2x có bậc 1. Giá trị: x = 3 thì x² = 9, x² + 2x = 9 + 6; thay số rồi tính.',
            'A map with “Polynomial” in the middle and four corners. The monomial 6x²y has coefficient 6, degree 2 + 1 = 3. Like terms: 2x² + 3x² = 5x², but 2x + 3y is not 5xy. Simplify: x + (−x) = 0, x³ + 2x − x³ = 2x has degree 1. Value: x = 3 gives x² = 9 and x² + 2x = 9 + 6; put the numbers in.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picParts, alt: q('6 là hệ số, x²y là phần biến.', '6 is the coefficient, x²y the variable part.'), text: q('Đơn thức thu gọn gồm hệ số và phần biến.', 'A monomial in simplest form has a coefficient and a variable part.') },
          { svg: picDeg, alt: q('Bậc của 6x²y là 2 + 1 = 3.', 'The degree of 6x²y is 2 + 1 = 3.'), text: q('Bậc của đơn thức là tổng số mũ của các biến.', 'The degree of a monomial is the sum of the exponents.') },
          { svg: picLike, alt: q('2x² + 3x² = 5x² bằng thẻ.', '2x² + 3x² = 5x² with tiles.'), text: q('Chỉ cộng, trừ được các đơn thức đồng dạng, tức là cùng phần biến.', 'Only like terms, with the same variable part, can be added or subtracted.') },
          { svg: picCollect, alt: q('Thu gọn x² + 2x + 2x² − x + 1 thành 3x² + x + 1.', 'x² + 2x + 2x² − x + 1 simplifies to 3x² + x + 1.'), text: q('Thu gọn bằng cách gom hạng tử đồng dạng, cặp đối nhau bằng 0.', 'To simplify, gather like terms; opposite pairs make 0.') },
          { svg: picHighest, alt: q('Bậc của x²y + 3xy − 4 là 3.', 'The degree of x²y + 3xy − 4 is 3.'), text: q('Bậc đa thức là bậc cao nhất của hạng tử sau khi thu gọn.', 'Degree of a polynomial: the highest term degree, after simplifying.') },
          { svg: picValue, alt: q('P = 9 + 6 + 6 − 4 = 17 khi x = 3, y = 2.', 'P = 9 + 6 + 6 − 4 = 17 when x = 3, y = 2.'), text: q('Muốn tính giá trị, con thay số vào từng hạng tử rồi tính.', 'To find the value, put the numbers into each term.') }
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
            prompt: q('Bạn An viết: 2x + 3y = 5xy. An sai ở đâu?', 'An writes: 2x + 3y = 5xy. What is An\'s mistake?'),
            options: [
              { text: q('2x và 3y không đồng dạng', '2x and 3y are not like terms'), correct: true, feedback: q('Chuẩn rồi, khác phần biến thì không gộp được nên 2x + 3y phải giữ nguyên.', 'Right. Different variable parts cannot be combined, so 2x + 3y stays as it is.') },
              { text: q('An đúng rồi, vì 2 cộng 3 bằng 5', 'An is right, because 2 plus 3 is 5'), feedback: q('Thử với x = 10, y = 5 thì 2x + 3y = 35, còn 5xy = 250. Hai vế khác nhau nên An sai.', 'Try x = 10, y = 5: 2x + 3y = 35 but 5xy = 250. The sides differ, so An is wrong.') },
              { text: q('An phải viết là 6xy mới đúng', 'An should have written 6xy'), feedback: q('6xy là kết quả của phép nhân 2x · 3y. Ở đây là phép cộng, mà 2x và 3y thì không gộp được.', '6xy is what you get from 2x · 3y. This is an addition, and 2x and 3y cannot be combined.') }
            ],
            explain: q('Chỉ cộng được các đơn thức đồng dạng. Khác phần biến thì con giữ nguyên tổng.', 'Only like terms can be added. With different variable parts, leave the sum as it is.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Đa thức x² + 3x có bậc 2. Nếu thêm hạng tử −x² thì bậc thay đổi thế nào?', 'x² + 3x has degree 2. What happens to the degree if you add the term −x²?'),
            options: [
              { text: q('Bậc giảm từ 2 xuống 1', 'It drops from 2 to 1'), correct: true, feedback: q('Đúng thế, x² − x² = 0 nên chỉ còn 3x, có bậc 1.', 'Right. x² − x² = 0, only 3x is left, with degree 1.') },
              { text: q('Vẫn bậc 2, vì vẫn còn viết x²', 'Still 2, because x² is still written'), feedback: q('Con chưa thu gọn rồi. x² và −x² khử nhau nên không còn hạng tử bậc 2 nữa.', 'You did not simplify. x² and −x² cancel, so no degree-2 term is left.') },
              { text: q('Tăng thành 5, vì 2 + 1 + 2 = 5', 'It rises to 5, since 2 + 1 + 2 = 5'), feedback: q('Bậc đa thức không phải tổng bậc các hạng tử, và con còn phải thu gọn trước nữa.', 'The degree is not the sum of the term degrees, and you must simplify first.') }
            ],
            explain: q('Thêm một hạng tử có thể khử mất hạng tử cũ, nên con luôn thu gọn trước rồi mới tìm bậc.', 'Adding a term can cancel an old one; always simplify before finding the degree.') },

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
              { value: 3, feedback: q('Con mới lấy số mũ lớn nhất của một biến thôi. Hạng tử 3x²y³ có bậc là 2 + 3 = 5.', 'You took only the largest single exponent. The term 3x²y³ has degree 2 + 3 = 5.') },
              { value: 7, feedback: q('Con đang cộng bậc các hạng tử lại (5 + 2 + 0). Bậc đa thức là bậc lớn nhất, tức là 5.', 'You added the term degrees: 5 + 2 + 0. The degree is the highest one: 5.') }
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

          /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương I, Bài 1–2, nguồn mở đợt 3 nhóm N; words and pictures our own) */
          { id: 'm8-poly-whatif-change-coef', type: 'mcq', kind: 'what-if',
            prompt: q('Đa thức x² + 3x có bậc 2. Nếu thay vì thêm −x², con thêm hạng tử 2x² thì đa thức thu gọn và bậc mới là gì?', 'The polynomial x² + 3x has degree 2. If you add 2x² instead of −x², what are the simplified polynomial and its degree?'),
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
          caption: q('Diện tích nền nhà là x² + 2x (m²).', 'The floor area is x² + 2x (m²).') },
        questions: [
          { id: 'a-area', type: 'numeric', kind: 'connect',
            prompt: q('Nền nhà gồm phòng vuông cạnh x mét và hành lang dài x mét, rộng 2 mét, nên diện tích là x² + 2x. Khi x = 4, diện tích là bao nhiêu?', 'The floor is a square room of side x metres and a hallway x metres long and 2 metres wide, so the area is x² + 2x. When x = 4, what is the area?'),
            figure: {
              svg: '<svg viewBox="0 0 400 408" role="img" aria-label="Sơ đồ nối diện tích hình ghép với đa thức x² + 2x"><rect x="14" y="14" width="372" height="176" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/><g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="#1D4ED8" font-weight="700" y="48" font-size="22">Hình học (Lớp 3–7)</text><text class="en" x="200" text-anchor="middle" fill="#1D4ED8" font-weight="700" y="71" font-size="18">Geometry (Grades 3–7)</text></g><rect x="137" y="94" width="72" height="72" rx="3" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><text x="173" y="138" text-anchor="middle" font-size="22" font-weight="700" fill="#1E3A8A">x²</text><rect x="213" y="94" width="36" height="72" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="231" y="138" text-anchor="middle" font-size="22" font-weight="700" fill="#92400E">2x</text><path d="M200,196 L200,224 M193,215 L200,224 L207,215" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="230" width="372" height="164" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2"/><g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="#047857" font-weight="700" y="264" font-size="22">Đa thức biểu diễn diện tích</text><text class="en" x="200" text-anchor="middle" fill="#047857" font-weight="700" y="287" font-size="18">Polynomial for the total area</text></g><text x="200" y="321" text-anchor="middle" font-size="24" font-weight="700" fill="#065F46">S = x² + 2x</text><g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="#047857" y="353" font-size="22">Thay x = 4 vào từng hạng tử</text><text class="en" x="200" text-anchor="middle" fill="#047857" y="376" font-size="18">Put x = 4 into each term</text></g></svg>',
              alt: q('Hai mảnh nền nhà ghép lại thành đa thức x² + 2x; thay x = 4 vào từng hạng tử rồi cộng.', 'The two floor pieces form x² + 2x; put x = 4 into each term and add.')
            },
            answer: 24, tolerance: 0, unit: q('m²', 'm²'),
            commonErrors: [
              { value: 16, feedback: q('Đó mới là diện tích phòng thôi. Con nhớ cộng thêm hành lang 2 · 4 = 8 m² nữa.', 'That is just the room. Add the hallway: 2 · 4 = 8 m².') },
              { value: 36, feedback: q('Con đang tính như hình vuông cạnh x + 2 = 6, nhưng hình ghép này không phải hình vuông.', 'You treated it as a square of side x + 2 = 6. The shape is not a square.') }
            ],
            wrongFeedback: q('Con thay x = 4 vào từng hạng tử, được x² = 16 và 2x = 8.', 'Put x = 4 into each term: x² = 16 and 2x = 8.'),
            explain: q('x² + 2x = 16 + 8 = 24 m².', 'x² + 2x = 16 + 8 = 24 m².') },

          { id: 'a-sales', type: 'mcq', kind: 'real-world',
            prompt: q('Buổi sáng cửa hàng thu 5x + 2y đồng, buổi chiều thu 3x − y đồng (x là giá 1 kg cam, y là giá 1 kg táo). Cả ngày thu bao nhiêu?', 'The shop takes 5x + 2y dong in the morning and 3x − y dong in the afternoon (x is the price of 1 kg of oranges, y of 1 kg of apples). How much in the whole day?'),
            options: [
              { text: q('8x + y', '8x + y'), correct: true, feedback: q('Đúng rồi, 5x + 3x = 8x và 2y − y = y.', 'Right. 5x + 3x = 8x and 2y − y = y.') },
              { text: q('8x + 3y', '8x + 3y'), feedback: q('Con quên dấu trừ trước y rồi. Buổi chiều là −y nên 2y − y = y.', 'You lost the minus in front of y. The afternoon has −y, so 2y − y = y.') },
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
          { id: 'mono-parts', front: q('Trong đơn thức −4x²y³, đâu là hệ số, phần biến và bậc?', 'In the monomial −4x²y³, what are the coefficient, the variable part and the degree?'),
            back: q('Hệ số −4, phần biến x²y³, bậc 2 + 3 = 5.', 'Coefficient −4, variable part x²y³, degree 2 + 3 = 5.') },
          { id: 'not-alike', front: q('Vì sao x²y và xy² không đồng dạng?', 'Why are x²y and xy² not like terms?'),
            back: q('Vì phần biến khác nhau, x²y = x·x·y còn xy² = x·y·y. Thay x = 2, y = 1 thì ra 4 và 2.', 'Their variable parts differ: x²y = x·x·y but xy² = x·y·y. With x = 2, y = 1 they give 4 and 2.'),
            figure: { svg: picUnlike, alt: q('x²y khác xy²: với x = 2, y = 1 thì ra 4 và 2.', 'x²y is not xy²: with x = 2, y = 1 they give 4 and 2.') } },
          { id: 'myth-5xy', front: q('Vì sao 2x + 3y không bằng 5xy?', 'Why is 2x + 3y not equal to 5xy?'),
            back: q('Vì 2x và 3y không đồng dạng nên không gộp được. Thử x = 10, y = 5 thì 35 khác 250.', '2x and 3y are not like terms, so they cannot be combined. Try x = 10, y = 5: 35 is not 250.') },
          { id: 'zero-pair', front: q('Vì sao đặt thẻ x cạnh thẻ −x thì bỏ được cả hai?', 'Why can an x tile and a −x tile both be removed?'),
            back: q('Vì x + (−x) = 0. Thêm 0 không làm đổi đa thức.', 'Because x + (−x) = 0, and adding 0 does not change the polynomial.') },
          { id: 'poly-degree', front: q('Tìm bậc của một đa thức thế nào?', 'How do you find the degree of a polynomial?'),
            back: q('Thu gọn trước, rồi lấy bậc cao nhất của các hạng tử còn lại.', 'Simplify first, then take the highest degree of the terms that are left.'),
            figure: { svg: picFirst, alt: q('x³ + 2x − x³ = 2x có bậc 1.', 'x³ + 2x − x³ = 2x has degree 1.') } },
          { id: 'constant', front: q('Số 7 có phải là đơn thức không? Nếu có thì bậc mấy?', 'Is the number 7 a monomial? If so, what degree?'),
            back: q('Có. Mỗi số khác 0 là đơn thức bậc 0. Riêng số 0 là đơn thức không có bậc.', 'Yes. Every non-zero number is a monomial of degree 0. The number 0 is a monomial with no degree.') },
          { id: 'value', front: q('Tính giá trị của x² + 2x tại x = 3 thế nào?', 'How do you find the value of x² + 2x at x = 3?'),
            back: q('Thay x = 3 vào từng hạng tử, ta được 9 + 6 = 15.', 'Put x = 3 into each term: 9 + 6 = 15.') },
          { id: 'to-identities', front: q('Ghép 1 thẻ x², 2 thẻ xy và 1 thẻ y² thì được hình gì?', 'What shape do 1 x² tile, 2 xy tiles and 1 y² tile make?'),
            back: q('Một hình vuông cạnh x + y. Sang bài sau, con sẽ dùng hình này để thấy (x + y)² = x² + 2xy + y².', 'A square of side x + y. The next lesson uses it to show (x + y)² = x² + 2xy + y².'),
            figure: { svg: picSquare, alt: q('Thẻ x², hai thẻ xy và thẻ y² ghép thành hình vuông cạnh x + y.', 'An x² tile, two xy tiles and a y² tile form a square of side x + y.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
