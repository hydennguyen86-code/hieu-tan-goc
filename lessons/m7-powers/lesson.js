/* [Qoder-dot10] m7-powers - lesson: powers with a natural exponent of a rational number
 * (Toan 7 tap 1, KNTT Bai 3 only). Original wording and figures; the textbook is used only
 * for scope, order and terminology.
 * Colour code: RED = negative base, BLUE = positive base / first power, GREEN = result,
 * ORANGE = the version without brackets, PURPLE = rule or note.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626', PURPLE = '#7c3aed';
  var M = '\u2212';

  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function toks(list, y, size) { return list.map(function (t) { return L(t[1], y, t[0], t[2] || INK, size); }).join(''); }
  function check(x, y, color) { return '<path d="M' + x + ',' + y + ' l10,12 l20,-24" fill="none" stroke="' + (color || GREEN) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, color) { return '<path d="M' + x + ',' + y + ' l20,20 M' + (x + 20) + ',' + y + ' l-20,20" stroke="' + (color || RED) + '" stroke-width="5" stroke-linecap="round"/>'; }
  function arrowR(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = function (d) { return (x2 - 14 * Math.cos(a + d)).toFixed(1) + ',' + (y2 - 14 * Math.sin(a + d)).toFixed(1); };
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + h(0.5) + ' L' + x2 + ',' + y2 + ' L' + h(-0.5) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** n little squares in a row, each holding one label (draws exactly n of them) */
  function row(x0, y, n, cw, ch, gap, label, fill, stroke) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = x0 + i * (cw + gap);
      s += box(x, y, cw, ch, fill, stroke) + L(x + cw / 2, y + ch / 2 + 8, label, INK, 22);
    }
    return s;
  }
  /** rows of k dots each, drawn as a tidy heap of exactly rows*k dots */
  function dots(rows, per, cx, top, gy, color) {
    var s = '';
    for (var r = 0; r < rows; r++) {
      var x0 = cx - (per - 1) * 15;
      for (var i = 0; i < per; i++) s += dot(x0 + i * 30, top + r * gy, 9, color);
    }
    return s;
  }

  /* ---------- hook figure: a yeast cell dividing once an hour ---------- */
  var figDivide = (function () {
    /* 1 -> 2 -> 4 cells, then a question mark: the hook asks for the 3-hour count, so it is not drawn */
    var s = '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="250" rx="16" fill="#f8fafc"/>';
    function cell(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>'; }
    var cols = [40, 120, 206, 330], counts = [1, 2, 4], G = 26;
    counts.forEach(function (k, i) {
      var per = Math.min(k, 2), rows = Math.ceil(k / per);
      for (var j = 0; j < k; j++) s += cell(cols[i] + ((j % per) - (per - 1) / 2) * G, 118 + (Math.floor(j / per) - (rows - 1) / 2) * G);
      s += L(cols[i], 178, String(k), INK, 26);
    });
    s += L(cols[3], 130, '?', RED, 40) + L(cols[3], 178, '?', RED, 26);
    [[52, 88], [150, 178], [238, 304]].forEach(function (a) { s += arrowR(a[0], 118, a[1], 118, PURPLE) + L((a[0] + a[1]) / 2, 98, '\u00d72', PURPLE, 20); });
    s += T(200, 34, 'mỗi giờ mỗi tế bào chia đôi', 'every hour each cell splits in two', { size: 22, weight: 800, fill: PURPLE });
    s += T(200, 214, 'số tế bào sau 0, 1, 2, 3 giờ', 'cells after 0, 1, 2, 3 hours', { size: 20, weight: 700, fill: MUTED });
    return s + '</svg>';
  })();

  /* ---------- chain 1: a power is a product of equal factors ---------- */
  var picDef = (function () {
    var s = row(14, 40, 4, 52, 46, 12, '2', '#eff6ff', BLUE) + toks([['\u00b7', 72], ['\u00b7', 136], ['\u00b7', 200]], 72, 26) +
      L(296, 72, '= 2\u2074', INK, 26) + L(364, 72, '= 16', GREEN, 26);
    s += ln(40, 96, 40, 116, BLUE, 3) + ln(222, 96, 222, 116, BLUE, 3) + ln(40, 110, 222, 110, BLUE, 3);
    s += T(131, 140, 'cơ số 2', 'base 2', { size: 22, weight: 800, fill: BLUE });
    s += T(330, 122, 'số mũ 4', 'exponent 4', { size: 22, weight: 800, fill: ORANGE });
    s += box(30, 172, 340, 54, '#ffffff', PURPLE) + T(200, 195, 'x\u207f = x\u00b7x\u00b7\u2026\u00b7x (n thừa số)', 'x\u207f = x\u00b7x\u2026x (n factors)', { size: 22, weight: 800, fill: PURPLE });
    return pic(s, 240);
  })();
  var picDoubling = (function () {
    var s = '', xs = [36, 116, 204, 324], counts = [1, 2, 4, 8];
    counts.forEach(function (k, i) {
      var cols = k <= 2 ? k : (k === 4 ? 2 : 4), rows = Math.ceil(k / cols);
      for (var j = 0; j < k; j++) s += dot(xs[i] + ((j % cols) - (cols - 1) / 2) * 24, 96 + (Math.floor(j / cols) - (rows - 1) / 2) * 24, 9, i === 3 ? GREEN : BLUE);
      s += L(xs[i], 160, String(k), INK, 24);
    });
    [[52, 92], [138, 176], [232, 270]].forEach(function (a) { s += arrowR(a[0], 96, a[1], 96, MUTED); });
    s += L(200, 200, '1 \u2192 2 \u2192 4 \u2192 8 = 2\u00b3', INK, 24);
    s += L(200, 44, '2\u00b72\u00b72 = 2\u00b3 = 8', GREEN, 24);
    return pic(s, 220);
  })();
  var picFracSq = (function () {
    var s = '', x = 60, y = 52, cw = 30;
    for (var i = 0; i <= 4; i++) { s += ln(x, y + i * cw, x + 4 * cw, y + i * cw, INK, 2.5) + ln(x + i * cw, y, x + i * cw, y + 4 * cw, INK, 2.5); }
    s += '<rect x="' + x + '" y="' + y + '" width="' + (3 * cw) + '" height="' + (3 * cw) + '" fill="' + GREEN + '" fill-opacity="0.55"/>';
    s += T(120, 28, 'cạnh 3/4', 'side 3/4', { size: 22, weight: 800, fill: BLUE });
    s += L(290, 76, '(3/4)\u00b2', INK, 26) + L(290, 112, '= 3\u00b2/4\u00b2', INK, 24) + L(290, 148, '= 9/16', GREEN, 26);
    s += T(200, 202, '16 ô bằng nhau, tô 9 ô', '16 equal cells, 9 shaded', { size: 22, weight: 800, fill: INK });
    return pic(s, 228);
  })();
  var picConv = (function () {
    var s = box(24, 26, 160, 88, '#eff6ff', BLUE) + L(104, 60, '(\u22123)\u2070 = 1', INK, 24) + T(104, 88, 'mũ 0', 'exponent 0', { size: 22, weight: 800, fill: BLUE });
    s += box(216, 26, 160, 88, '#eff6ff', BLUE) + L(296, 60, 'x\u00b9 = x', INK, 24) + T(296, 88, 'mũ 1', 'exponent 1', { size: 22, weight: 800, fill: BLUE });
    s += box(24, 126, 352, 58, '#ffffff', PURPLE) + T(200, 152, 'quy ước: x\u2070 = 1 (x \u2260 0)', 'convention: x\u2070 = 1 (x \u2260 0)', { size: 22, weight: 800, fill: PURPLE });
    s += L(110, 214, '(2/3)\u00b9 = 2/3', INK, 24) + L(290, 214, '(\u22125)\u2070 = 1', INK, 24);
    return pic(s, 230);
  })();

  /* ---------- chain 2: brackets decide the sign ---------- */
  var picParenEven = (function () {
    var s = row(24, 30, 4, 56, 44, 10, '\u22123', '#fef2f2', RED);
    s += L(356, 60, '= 81', GREEN, 26) + L(200, 108, '(\u22123)\u2074 = 81', INK, 26);
    var s2 = row(24, 128, 4, 56, 44, 10, '3', '#fff7ed', ORANGE);
    s += s2 + L(356, 156, M + '81', RED, 26) + L(200, 200, M + '3\u2074 = ' + M + '81', INK, 26);
    return pic(s, 216);
  })();
  var picParenOdd = (function () {
    var s = row(24, 30, 3, 60, 44, 12, '\u22122', '#fef2f2', RED) + L(352, 60, M + '8', RED, 26);
    s += L(200, 108, '(\u22122)\u00b3 = ' + M + '8', INK, 26);
    s += row(24, 128, 3, 60, 44, 12, '2', '#fff7ed', ORANGE) + L(352, 158, M + '8', RED, 26);
    s += L(140, 200, M + '2\u00b3 = ' + M + '8', INK, 24) + T(300, 184, 'bằng nhau', 'equal', { size: 22, weight: 800, fill: GREEN });
    return pic(s, 216);
  })();
  var picFracParen = (function () {
    var s = L(190, 50, '(\u22123/4)\u00b2 = 9/16', INK, 26) + check(320, 32, GREEN);
    s += ln(40, 74, 360, 74, '#cbd5e1', 2.5, '6 5');
    s += L(190, 118, M + '(3/4)\u00b2 = ' + M + '9/16', INK, 26) + cross(320, 100, RED);
    s += box(12, 146, 376, 60, '#ffffff', PURPLE);
    s += T(200, 172, 'có ngoặc: dấu trừ bị nâng mũ', 'in brackets the minus is raised', { size: 22, weight: 800, fill: PURPLE });
    return pic(s, 220);
  })();
  var picSignTable = (function () {
    var s = L(200, 32, '(\u22121)\u207f', INK, 24), vals = [M + '1', '1', M + '1', '1', M + '1', '1'];
    for (var i = 0; i < 6; i++) {
      var x = 26 + (i % 3) * 120, y = 46 + Math.floor(i / 3) * 66;
      s += box(x, y, 108, 58, vals[i] === '1' ? '#dcfce7' : '#fee2e2', vals[i] === '1' ? GREEN : RED) +
        L(x + 54, y + 24, 'n = ' + (i + 1), MUTED, 22) + L(x + 54, y + 50, vals[i], INK, 24);
    }
    s += T(200, 202, 'mũ chẵn cho +, mũ lẻ cho \u2212', 'even exponent: +, odd exponent: \u2212', { size: 22, weight: 800, fill: PURPLE });
    return pic(s, 234);
  })();

  /* ---------- chain 3: same base: multiply and divide ---------- */
  var picMulSame = (function () {
    var s = row(16, 34, 3, 56, 40, 6, '\u22123', '#fef2f2', RED) + L(204, 62, '\u00d7', INK, 24) + row(226, 34, 2, 76, 40, 8, '\u22123', '#fef2f2', RED);
    s += T(200, 104, '3 + 2 = 5 thừa số', '3 + 2 = 5 factors', { size: 22, weight: 800, fill: INK });
    s += box(30, 130, 340, 40, '#ffffff', PURPLE) + L(200, 158, '(\u22123)\u00b3 \u00b7 (\u22123)\u00b2 = (\u22123)\u2075', INK, 24);
    s += L(200, 204, '(\u22123)\u2075 = ' + M + '243   (' + M + '27 \u00b7 9)', GREEN, 24);
    return pic(s, 220);
  })();
  var picDivSame = (function () {
    var s = row(20, 30, 5, 62, 40, 8, '\u22125', '#fef2f2', RED);
    s += L(200, 92, '(\u22125)\u2075 : (\u22125)\u2075', INK, 24);
    var s2 = '';
    for (var i = 0; i < 5; i++) s2 += cross(24 + i * 70, 108, MUTED);
    s += s2 + box(30, 134, 340, 40, '#ffffff', PURPLE) + L(200, 162, '5 \u2212 5 = 0 \u2192 (\u22125)\u2070 = 1', INK, 24);
    s += T(200, 202, 'hết thừa số thì còn 1', 'no factors left, 1 remains', { size: 22, weight: 800, fill: MUTED });
    return pic(s, 232);
  })();
  var picFracSame = (function () {
    var s = L(200, 46, '(2/3)\u2074 \u00b7 (2/3)\u2074', INK, 26) + arrowR(200, 62, 200, 92, MUTED) +
      L(200, 124, '= (2/3)\u2078', INK, 26) + L(200, 162, '= 2\u2078/3\u2078 = 256/6561', INK, 24);
    s += T(200, 200, '4 + 4 = 8 thừa số 2/3', '4 + 4 = 8 factors of 2/3', { size: 22, weight: 800, fill: PURPLE });
    return pic(s, 228);
  })();

  /* ---------- chain 4: power of a power, power of a product ---------- */
  var picNested = (function () {
    var s = '';
    for (var g = 0; g < 3; g++) {
      s += box(24 + g * 124, 30, 108, 96, '#ffffff', BLUE);
      for (var d = 0; d < 2; d++) s += box(34 + g * 124 + d * 46, 56, 40, 44, '#eff6ff', BLUE) + L(54 + g * 124 + d * 46, 86, '2', INK, 24);
      s += L(78 + g * 124, 146, '2\u00b2', INK, 24);
    }
    s += L(200, 182, '(2\u00b2)\u00b3 = 2\u00b2\u00b72\u00b2\u00b72\u00b2 = 2\u2076', INK, 22);
    s += L(200, 212, '6 thừa số 2 \u2192 2\u2076', GREEN, 22);
    return pic(s, 226);
  })();
  var picExpRule = (function () {
    var s = box(24, 22, 352, 72, '#eff6ff', BLUE) + T(200, 54, '(x\u1d50)\u207f = x\u1d50\u00b7\u207f', '(x\u1d50)\u207f = x\u1d50\u00b7\u207f: multiply', { size: 24, weight: 800, fill: INK });
    s += L(200, 128, '[(\u22125)\u00b3]\u2077 = (\u22125)\u00b3\u00b7\u2077', INK, 24) + L(200, 162, '= (\u22125)\u00b2\u00b9', GREEN, 24);
    s += L(110, 204, '3 \u00b7 7 = 21', PURPLE, 24) + L(290, 204, '3 + 7 = 10', RED, 24) + cross(358, 186, RED);
    return pic(s, 224);
  })();
  var picProdPow = (function () {
    var s = L(200, 44, '(x \u00b7 y)\u207f = x\u207f \u00b7 y\u207f', INK, 24) + L(200, 84, '2\u00b2 \u00d7 3\u00b2 = 4 \u00d7 9 = 36', INK, 22) +
      L(200, 118, '= (2 \u00d7 3)\u00b2 = 6\u00b2', GREEN, 22);
    s += ln(40, 140, 360, 140, '#cbd5e1', 2.5, '6 5');
    s += L(200, 174, '(x/y)\u207f = x\u207f/y\u207f   (y \u2260 0)', INK, 24) + L(200, 208, '(1/3)\u2074 = 1/81', INK, 22);
    return pic(s, 224);
  })();

  /* ---------- check figures ---------- */
  var figCubes = (function () {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var x = 26 + (i % 4) * 62, y = 40 + Math.floor(i / 4) * 62;
      s += box(x, y, 54, 54, i === 0 ? GREEN : '#ffffff', i === 0 ? GREEN : MUTED);
    }
    s += L(310, 76, '(1/2)\u00b3', INK, 26, 'start') + L(310, 112, '= ?', RED, 26, 'start');
    s += T(200, 184, 'tám phần bằng nhau, tô 1', 'eight equal parts, one shaded', { size: 22, weight: 800, fill: PURPLE });
    return pic(s, 214);
  })();
  var figMinus16 = (function () {
    var s = box(24, 34, 168, 60, '#fef2f2', RED) + L(108, 74, '(\u22122)\u2074 = ?', INK, 26);
    s += box(208, 34, 168, 60, '#fff7ed', ORANGE) + L(292, 74, M + '2\u2074 = ?', INK, 26);
    s += box(24, 118, 168, 60, '#eff6ff', BLUE) + L(108, 158, '(\u22124)\u00b2 = ?', INK, 26);
    s += T(292, 140, 'dấu trừ có', 'is the minus', { size: 22, weight: 800, fill: PURPLE }) + T(292, 186, 'bị nâng mũ?', 'raised too?', { size: 22, weight: 800, fill: PURPLE });
    return pic(s, 226);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 510" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="510" rx="16" fill="#f8fafc"/>';
    function cell(x, y, stroke, vi, en, l1, l2) {
      return '<rect x="' + x + '" y="' + y + '" width="188" height="170" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        T(x + 94, y + 30, vi, en, { size: 20, weight: 800, fill: stroke }) + L(x + 94, y + 98, l1, INK, 22) + L(x + 94, y + 140, l2, INK, 22);
    }
    s += '<rect x="40" y="12" width="320" height="64" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      T(200, 40, 'LUỸ THỪA: n thừa số x', 'POWER: n factors of x', { size: 22, weight: 800, fill: '#4c1d95' });
    s += cell(8, 88, RED, 'Ngoặc, dấu trừ', 'Brackets, minus', '(\u22123)\u2074 = 81', M + '3\u2074 = ' + M + '81');
    s += cell(204, 88, BLUE, 'Dấu theo số mũ', 'Sign by exponent', '(\u22121)\u2074 = 1', '(\u22121)\u2075 = ' + M + '1');
    s += cell(8, 270, ORANGE, 'Cùng cơ số', 'Same base', 'x\u1d50\u00b7x\u207f = x\u1d50\u207a\u207f', 'x\u1d50:x\u207f = x\u1d50\u207b\u207f');
    s += cell(204, 270, PURPLE, 'Mũ của mũ', 'Power of a power', '(x\u1d50)\u207f = x\u1d50\u00b7\u207f', '(2\u00b2)\u00b3 = 2\u2076');
    s += '<rect x="10" y="452" width="380" height="48" rx="14" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/>' +
      L(110, 484, 'x\u2070 = 1 (x \u2260 0)', INK, 22) + L(296, 484, 'x\u00b2\u00b7x\u00b3 = x\u2075', INK, 22);
    return s + '</svg>';
  })();

  /* ---------- apply figure: paper folded in half ---------- */
  var figFold = (function () {
    var s = '<svg viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="270" rx="16" fill="#f8fafc"/>';
    var folds = [0, 1, 2, 3, 5], counts = [1, 2, 4, 8, 32], sups = ['\u2070', '\u00b9', '\u00b2', '\u00b3', '\u2075'];
    folds.forEach(function (f, i) {
      var x = 22 + i * 74, layers = counts[i], draw = Math.min(layers, 8);
      for (var j = 0; j < draw; j++) s += '<rect x="' + (x + j * 3) + '" y="' + (108 - j * 3) + '" width="44" height="44" rx="5" fill="#dbeafe" stroke="' + INK + '" stroke-width="2"/>';
      s += L(x + 32, 56, '2' + sups[i], BLUE, 24) + L(x + 32, 184, String(layers), INK, 26);
    });
    s += T(200, 218, 'số lớp sau 0, 1, 2, 3, 5 lần gấp', 'layers after 0, 1, 2, 3, 5 folds', { size: 20, weight: 700, fill: MUTED });
    return s + '</svg>';
  })();


  /* ---------- Added 10/12/2026: nguồn mở đợt 3 (idea only from Illustrative Mathematics 6–8, grade 8 unit 7, CC BY 4.0; words and pictures our own) ---------- */
  var DIAG = { size: 18, weight: 800, fill: MUTED, anchor: 'end' };
  /* practice find-error: (−6)²·(−6)³ written out as five factors of −6 (answer not shown) */
  var picErrBase = (function () {
    var s = box(14, 50, 140, 56, '#eff6ff', BLUE) + box(186, 50, 200, 56, '#f0fdf4', GREEN);
    s += L(84, 38, '(' + M + '6)²', BLUE, 20) + L(286, 38, '(' + M + '6)³', GREEN, 20) + L(170, 86, '·', INK, 26);
    [49, 119].forEach(function (x) { s += L(x, 86, M + '6', INK, 20); });
    s += L(84, 86, '·', MUTED, 20);
    [219, 286, 353].forEach(function (x) { s += L(x, 86, M + '6', INK, 20); });
    s += L(252, 86, '·', MUTED, 20) + L(320, 86, '·', MUTED, 20);
    s += '<path d="M20,122 v10 h360 v-10" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-linejoin="round"/>' + ln(200, 132, 200, 146, PURPLE, 3);
    s += T(200, 176, '5 thừa số ' + M + '6 = ?', '5 factors of ' + M + '6 = ?', { size: 20, weight: 800, fill: PURPLE });
    return pic(s, 220);
  })();
  /* practice what-if: six factors of −2, the last two removed, the first four grouped */
  var picExpDown = (function () {
    var s = L(200, 34, '(' + M + '2)⁶ = 64', BLUE, 20);
    for (var i = 0; i < 6; i++) {
      var x = 22 + i * 60, off = i >= 4;
      s += '<rect x="' + x + '" y="94" width="52" height="48" rx="10" fill="' + (off ? '#f1f5f9' : '#dbeafe') + '" stroke="' + (off ? RED : BLUE) + '" stroke-width="2.5"' + (off ? ' stroke-dasharray="6 4" opacity="0.7"' : '') + '/>' + L(x + 26, 126, M + '2', off ? MUTED : INK, 20);
      if (off) s += ln(x + 6, 136, x + 46, 100, RED, 3);
    }
    s += T(318, 58, 'bớt 2 thừa số', 'remove 2 factors', { size: 18, weight: 800, fill: RED });
    s += '<path d="M24,154 v10 h230 v-10" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' + ln(139, 164, 139, 176, BLUE, 3);
    s += L(139, 204, '(' + M + '2)⁴ = ?', BLUE, 20);
    return pic(s, 222);
  })();
  /* apply: timeline of 20-minute steps, 2⁴ at 80 min and 2⁶ at 120 min, two ×2 hops */
  var picBactRatio = (function () {
    var x0 = 34, step = 55.33, y = 128, s = ln(x0, y, 366, y, MUTED, 3);
    for (var i = 0; i <= 6; i++) s += ln(x0 + i * step, y - 7, x0 + i * step, y + 7, MUTED, 3);
    var x80 = x0 + 4 * step, x100 = x0 + 5 * step, x120 = x0 + 6 * step;
    [[x80, x100], [x100, x120]].forEach(function (a) {
      s += '<path d="M' + (a[0] + 4).toFixed(1) + ',' + (y - 10) + ' Q' + ((a[0] + a[1]) / 2).toFixed(1) + ',' + (y - 58) + ' ' + (a[1] - 4).toFixed(1) + ',' + (y - 10) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
        L(((a[0] + a[1]) / 2).toFixed(1), y - 44, '×2', ORANGE, 20);
    });
    s += dot(x80, y, 8, BLUE) + dot(x120, y, 8, GREEN) + L(x80, y - 70, '2⁴', BLUE, 22) + L(x120 - 6, y - 70, '2⁶', GREEN, 22);
    s += T(x80, y + 32, '80 phút', '80 min', { size: 18, weight: 800, fill: BLUE }) + T(x120 - 30, y + 32, '120 phút', '120 min', { size: 18, weight: 800, fill: GREEN });
    s += L(x0 + 4, y + 32, '0', MUTED, 18);
    s += L(140, 196, '2⁶ : 2⁴ = ?', INK, 20);
    return pic(s, 214);
  })();
  /* apply: a 5 cm cube next to a 10 cm cube split 2×2×2 (answer not shown) */
  var picCubeDouble = (function () {
    function cube(x, y, a, d, fill, top, side, grid) {
      var s = '<polygon points="' + x + ',' + y + ' ' + (x + d) + ',' + (y - d) + ' ' + (x + a + d) + ',' + (y - d) + ' ' + (x + a) + ',' + y + '" fill="' + top + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<polygon points="' + (x + a) + ',' + y + ' ' + (x + a + d) + ',' + (y - d) + ' ' + (x + a + d) + ',' + (y + a - d) + ' ' + (x + a) + ',' + (y + a) + '" fill="' + side + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + a + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>';
      if (grid) {
        var h = a / 2, e = d / 2, g = 'stroke="' + INK + '" stroke-width="1.2" opacity="0.45"';
        s += '<path d="M' + (x + h) + ',' + y + ' v' + a + ' M' + x + ',' + (y + h) + ' h' + a +
          ' M' + (x + h) + ',' + y + ' l' + d + ',' + (-d) + ' M' + (x + e) + ',' + (y - e) + ' h' + a +
          ' M' + (x + a) + ',' + (y + h) + ' l' + d + ',' + (-d) + ' M' + (x + a + e) + ',' + (y - e) + ' v' + a + '" ' + g + ' fill="none"/>';
      }
      return s;
    }
    var s = cube(50, 96, 44, 18, '#dbeafe', '#eff6ff', '#bfdbfe', false) + cube(226, 54, 88, 36, '#93c5fd', '#bfdbfe', '#60a5fa', true);
    s += L(72, 162, '5 cm', BLUE, 18) + L(270, 166, '10 cm', '#1d4ed8', 18);
    s += arrowR(140, 110, 196, 110, MUTED);
    s += L(84, 200, '5³ = 125 cm³', INK, 18) + L(290, 200, '10³ = ?', INK, 18);
    return pic(s, 220);
  })();

  KL.registerLesson({
    id: 'm7-powers',
    version: 5,
    minutes: 30,
    summary: { vi: 'Vì sao (−3)⁴ = 81 mà −3⁴ = −81, và vì sao 2³ không phải là 6.', en: 'Why (-3)^4 = 81 but -3^4 = -81, and why 2^3 is not 6.' },

    terms: [
      { vi: 'luỹ thừa', en: 'power (exponentiation)', note: { vi: 'xⁿ là tích của n thừa số x', en: 'x\u207f is the product of n factors equal to x' } },
      { vi: 'cơ số', en: 'base', note: { vi: 'số được lặp lại trong tích', en: 'the factor that is repeated' } },
      { vi: 'số mũ', en: 'exponent', note: { vi: 'số lượng thừa số bằng nhau', en: 'how many equal factors there are' } },
      { vi: 'luỹ thừa bậc n của x', en: 'the n-th power of x', note: { vi: 'đọc là "x mũ n"', en: 'read as "x to the power n"' } },
      { vi: 'mũ chẵn', en: 'even exponent', note: { vi: 'chia hết cho 2: 0, 2, 4, 6…', en: 'divisible by 2: 0, 2, 4, 6…' } },
      { vi: 'mũ lẻ', en: 'odd exponent', note: { vi: 'không chia hết cho 2: 1, 3, 5…', en: 'not divisible by 2: 1, 3, 5…' } },
      { vi: 'khai triển luỹ thừa', en: 'expanding a power', note: { vi: 'viết lại thành tích các thừa số bằng nhau', en: 'rewriting it as a product of equal factors' } },
      { vi: 'số hữu tỉ', en: 'rational number', note: { vi: 'số viết được dạng a/b, b khác 0', en: 'a number writable as a/b, b not 0' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhân, chia hai luỹ thừa cùng cơ số', en: 'Multiplying and dividing powers with the same base' },
        url: 'https://www.youtube.com/watch?v=k0dQQubCMm8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Luỹ thừa của số hữu tỉ và của phân số', en: 'Powers of rational numbers and fractions' },
        url: 'https://www.youtube.com/watch?v=Uo_scokuhxQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Luỹ thừa của luỹ thừa', en: 'A power of a power' },
        url: 'https://www.youtube.com/watch?v=as_ELzzlt3k' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Luỹ thừa của số âm và vai trò dấu ngoặc (tiếng Anh)', en: 'Negative bases and why brackets matter' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('negative base exponent parentheses order of operations') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Trong một lọ nước đường có 1 tế bào nấm men. Mỗi giờ tế bào chia đôi: một thành hai, hai thành bốn. Bạn Bảo đoán sau 3 giờ chỉ có 6 tế bào vì "hai nhân ba bằng sáu".', en: 'A jar of sugar water holds one yeast cell. Every hour each cell splits in two: one becomes two, two become four. Bao guesses there are only 6 cells after 3 hours because "two times three is six".' },
        figure: { svg: figDivide, alt: { vi: 'Số tế bào sau 0, 1, 2 giờ: 1, 2, 4; mỗi mũi tên ghi ×2. Sau 3 giờ là dấu hỏi.', en: 'Cell counts after 0, 1, 2 hours: 1, 2, 4, each arrow marked ×2. After 3 hours there is a question mark.' } },
        prompt: { vi: 'Sau 3 giờ, trong lọ có bao nhiêu tế bào nấm men?', en: 'How many yeast cells are in the jar after 3 hours?' },
        options: [
          { text: { vi: '6 tế bào, vì 2 nhân 3 bằng 6', en: '6 cells, because 2 times 3 is 6' } },
          { text: { vi: '8 tế bào, vì 2 nhân đôi 3 lần', en: '8 cells, because 2 doubles 3 times' } },
          { text: { vi: '9 tế bào, vì 3 nhân 3 bằng 9', en: '9 cells, because 3 times 3 is 9' } }
        ],
        answer: 1,
        reveal: { vi: 'Đúng là 8 tế bào. Giờ 1 có 2, giờ 2 có 4, giờ 3 có 8, tức là 2·2·2 = **2³**. Số mũ 3 cho biết có bao nhiêu thừa số 2, chứ không phải một số để nhân. Hôm nay con sẽ học cách viết gọn tích các thừa số bằng nhau, và gặp một bất ngờ: (−3)² và −3² viết gần giống nhau mà cho hai số khác nhau.', en: 'It is 8 cells: hour 1 gives 2, hour 2 gives 4, hour 3 gives 8, that is 2·2·2 = **2³**. The exponent tells how many factors there are, it is not a number to multiply by. Today you will write repeated products shortly, and meet a surprise: (-3)² and -3² look almost the same but give two different numbers.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là máy luỹ thừa. Con **chọn cơ số** (có cả phân số âm như −3/4), rồi bấm **Thêm mũ / Bớt mũ** để xem tích dài ra hay ngắn lại. Dòng dưới hình ghi đúng số thừa số. Bấm **So sánh dấu ngoặc** để đặt (−a)ⁿ cạnh −aⁿ.', en: 'This is the power machine. **Pick a base** (including negative fractions such as -3/4), then press **More / Less** to watch the product grow or shrink. The line under the picture shows exactly that many factors. Press **Compare brackets** to put (−a)ⁿ next to −aⁿ.' },
        widget: 'm7-powers/machine',
        tasks: [
          { id: 'expand', auto: true, text: { vi: 'Chọn cơ số là phân số (−3/4 hoặc 3/4), đặt số mũ bằng 3. Đếm xem hình vẽ mấy ô thừa số.', en: 'Pick a fraction base (-3/4 or 3/4) and set the exponent to 3. Count how many factor boxes the picture draws.' } },
          { id: 'even-sign', auto: true, text: { vi: 'Chọn cơ số âm, đặt số mũ chẵn (2, 4 hoặc 6). Kết quả mang dấu gì?', en: 'Choose a negative base and an even exponent (2, 4 or 6). What sign does the result have?' } },
          { id: 'odd-sign', auto: true, text: { vi: 'Vẫn cơ số âm đó, đổi số mũ thành lẻ. Dấu kết quả đổi theo không?', en: 'Keep that negative base and switch to an odd exponent. Does the sign flip?' } },
          { id: 'brackets', auto: true, text: { vi: 'Bấm "So sánh dấu ngoặc" với cơ số âm và số mũ chẵn. Hai kết quả bằng nhau hay khác nhau?', en: 'Press "Compare brackets" with a negative base and an even exponent. Are the two results equal or different?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Lớp 6 con đã viết 2·2·2·2 = 2⁴. Với số hữu tỉ, cách viết này vẫn dùng được, kể cả khi cơ số mang dấu trừ. Câu hỏi đầu tiên: số mũ đếm cái gì?', en: 'In grade 6 you wrote 2·2·2·2 = 2⁴. The same shorthand works for rationals, even with a negative base. First question: what does the exponent count?' } },
          { type: 'chain', title: { vi: 'Luỹ thừa là tích các thừa số bằng nhau', en: 'A power is a product of equal factors' }, items: [
            { svg: picDef, alt: { vi: 'Bốn ô số 2 nhân nhau bằng 2 mũ 4 bằng 16; ngoặc chỉ cơ số và số mũ.', en: 'Four boxes with 2 multiplied give 2⁴ = 16; labels point at the base and the exponent.' },
              text: { vi: '2·2·2·2 = **2⁴ = 16**. Số 2 lặp lại 4 lần: 2 là **cơ số**, 4 là **số mũ**.', en: '2·2·2·2 = **2⁴ = 16**. The 2 repeats 4 times: 2 is the **base**, 4 is the **exponent**.' } },
            { svg: picDoubling, alt: { vi: 'Bốn cụm chấm: 1, 2, 4, 8 chấm; mũi tên nối; dòng 2³ = 8.', en: 'Four dot groups: 1, 2, 4, 8 dots with arrows; the line 2³ = 8.' },
              text: { vi: 'Số mũ không phải một thừa số. 2³ nghĩa là nhân 2 cho chính nó **ba lần**, được 8 chứ không phải 6.', en: 'The exponent is not a factor. 2³ means multiplying 2 by itself **three times**, giving 8, not 6.' } },
            { svg: picFracSq, alt: { vi: 'Hình vuông cạnh 3/4 chia 4×4 = 16 ô, tô 9 ô: diện tích 9/16.', en: 'A square of side 3/4 cut into 4×4 = 16 cells with 9 shaded: area 9/16.' },
              text: { vi: 'Cơ số là phân số: tử và mẫu cùng nâng mũ. (3/4)² = 9/16 vì tô 3×3 = 9 ô trong 16 ô.', en: 'Fraction base: raise top and bottom. (3/4)² = 9/16, since 4×4 = 16 cells and 3×3 = 9 are shaded.' } },
            { svg: picConv, alt: { vi: 'Hai thẻ: (−3)⁰ = 1 và x¹ = x; dòng quy ước x⁰ = 1 với x khác 0.', en: 'Two cards: (-3)⁰ = 1 and x¹ = x; the convention line x⁰ = 1 for x not 0.' },
              text: { vi: 'Quy ước: **x⁰ = 1** (với x ≠ 0) và **x¹ = x**. Vậy (−5)⁰ = 1, còn 2/3 mũ 1 vẫn là 2/3.', en: 'Convention: **x⁰ = 1** (x ≠ 0) and **x¹ = x**. So (-5)⁰ = 1, while (2/3)¹ stays 2/3.' } }
          ] },
          { type: 'check', question: { id: 'c-power', type: 'mcq',
            figure: { svg: figCubes, alt: { vi: 'Tám ô vuông bằng nhau, tô 1 ô; bên cạnh ghi (1/2)³ = ?', en: 'Eight equal squares with one shaded; next to them (1/2)³ = ?' } },
            prompt: { vi: 'Tính (1/2)³. Kết quả nào đúng?', en: 'Compute (1/2)³. Which answer is right?' },
            options: [
              { text: { vi: '1/8, vì 2·2·2 = 8', en: '1/8, because 2·2·2 = 8' }, correct: true, feedback: { vi: 'Đúng. Ba thừa số 1/2: tử 1·1·1 = 1, mẫu 2·2·2 = 8, nên được 1/8.', en: 'Right. Three factors of 1/2: top 1·1·1 = 1, bottom 2·2·2 = 8, so 1/8.' } },
              { text: { vi: '1/6, vì lấy 2 nhân 3', en: '1/6, because 2 times 3' }, feedback: { vi: 'Số mũ 3 không phải một thừa số để nhân. Mẫu phải là 2·2·2 = 8, không phải 2·3 = 6.', en: 'The exponent 3 is not a factor to multiply. The bottom is 2·2·2 = 8, not 2·3 = 6.' } },
              { text: { vi: '3/2, vì đổi 1/2 thành 2 rồi nhân 3', en: '3/2, because flipping 1/2 gives 2 times 3' }, feedback: { vi: '3/2 là lấy 1/2 nhân với 3, không phải nâng lên mũ 3. Nâng mũ là nhân lặp ba thừa số 1/2.', en: '3/2 comes from multiplying 1/2 by 3, not cubing. Raising to the power 3 multiplies three factors of 1/2.' } }
            ],
            explain: { vi: '(a/b)ⁿ = aⁿ/bⁿ (b ≠ 0). Số mũ lặp cả tử lẫn mẫu đúng n lần.', en: '(a/b)ⁿ = aⁿ/bⁿ (b ≠ 0). The exponent repeats both top and bottom exactly n times.' } } },
          { type: 'chain', title: { vi: 'Dấu ngoặc quyết định tất cả', en: 'Brackets decide everything' }, items: [
            { svg: picParenEven, alt: { vi: 'Hàng bốn ô −3 nhân nhau bằng 81; hàng bốn ô 3 nhân nhau rồi lấy số đối bằng −81.', en: 'Row of four (−3) boxes gives 81; row of four 3 boxes then negated gives −81.' },
              text: { vi: '(**−3**)⁴ = (−3)·(−3)·(−3)·(−3) = **81**. Còn −3⁴ = −(3·3·3·3) = **−81**. Hai số khác nhau.', en: '(**−3**)⁴ = (−3)·(−3)·(−3)·(−3) = **81**. But −3⁴ = −(3·3·3·3) = **−81**. Two different numbers.' } },
            { svg: picParenOdd, alt: { vi: 'Ba ô −2 cho −8; ba ô 2 rồi lấy đối cũng cho −8.', en: 'Three (−2) boxes give −8; three 2 boxes negated also give −8.' },
              text: { vi: 'Với mũ lẻ thì trùng nhau: (−2)³ = −8 và −2³ = −8. Ba dấu trừ không triệt tiêu hết.', en: 'With an odd exponent they agree: (−2)³ = −8 and −2³ = −8. Three minus signs do not cancel out.' } },
            { svg: picFracParen, alt: { vi: '−3/4 bình phương bằng 9/16 được tích; −(3/4)² bằng −9/16 bị gạch.', en: '(−3/4)² = 9/16 is ticked; −(3/4)² = −9/16 is crossed.' },
              text: { vi: '(−3/4)² = 9/16, vì hai số âm nhân nhau ra số dương. Viết −(3/4)² mới cho −9/16.', en: '(−3/4)² = 9/16, since two negatives multiply to a positive. Only −(3/4)² gives −9/16.' } },
            { svg: picSignTable, alt: { vi: 'Sáu ô (−1) mũ n với n từ 1 đến 6: xen kẽ −1 và +1.', en: 'Six boxes (−1)ⁿ for n from 1 to 6: alternating −1 and +1.' },
              text: { vi: 'Đếm dấu trừ: chẵn thì **dương**, lẻ thì **âm**. Bảng (−1)ⁿ lặp đều: −1, 1, −1, 1…', en: 'Count the minus signs: even means **positive**, odd means **negative**. The (−1)ⁿ table alternates: −1, 1, −1, 1…' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"(−3)² = −9" và "(−3)⁴ = −3⁴".** Sai. (−3)² = (−3)·(−3) = 9, vì dấu trừ nằm **trong** ngoặc nên cũng được nhân lên. Chỉ −3² mới bằng −9: bình phương chỉ áp cho số 3.', en: '**"(−3)² = −9" and "(−3)⁴ = −3⁴."** Wrong. (−3)² = (−3)·(−3) = 9: the minus sits **inside** the brackets so it is squared too. Only −3² equals −9, because the square hits just the number 3.' } },
          { type: 'check', question: { id: 'c-sign', type: 'mcq',
            figure: { svg: figMinus16, alt: { vi: 'Ba thẻ (−2)⁴, −2⁴, (−4)², mỗi thẻ ghi = ?, và câu hỏi: dấu trừ có bị nâng mũ không?', en: 'Three cards (-2)⁴, -2⁴, (-4)², each with = ?, and the question: is the minus raised too?' } },
            prompt: { vi: 'Biểu thức nào có giá trị âm?', en: 'Which expression is negative?' },
            options: [
              { text: { vi: '−2⁴', en: '-2⁴' }, correct: true, feedback: { vi: 'Đúng. Dấu trừ đứng ngoài nên không được nâng mũ: tính 2⁴ (dương) rồi lấy số đối, được số âm.', en: 'Right. The minus stands outside, so it is not raised: 2⁴ is positive, then negate it to get a negative.' } },
              { text: { vi: '(−2)⁴', en: '(-2)⁴' }, feedback: { vi: 'Dấu trừ nằm trong ngoặc nên có bốn dấu trừ. Mũ chẵn ghép hết thành cặp, kết quả dương.', en: 'The minus is inside the brackets, so there are four minus signs. An even exponent pairs them all: positive.' } },
              { text: { vi: '(−4)²', en: '(-4)²' }, feedback: { vi: 'Hai thừa số −4 nhân nhau ra số dương vì mũ chẵn. Cơ số khác nhưng dấu vẫn do số mũ quyết định.', en: 'Two factors of −4 multiply to a positive since the exponent is even. Different base, same sign rule.' } }
            ],
            explain: { vi: 'Có ngoặc: cả dấu trừ nằm trong luỹ thừa. Không ngoặc: chỉ số bên cạnh bị nâng mũ, rồi mới lấy số đối.', en: 'With brackets the minus is inside the power. Without them only the adjacent number is raised, then negated.' } } },
          { type: 'chain', title: { vi: 'Nhân và chia hai luỹ thừa cùng cơ số', en: 'Multiplying and dividing powers of one base' }, items: [
            { svg: picMulSame, alt: { vi: 'Ba ô −3 nhân hai ô −3: tổng 5 ô, ghi (−3)⁵ = −243.', en: 'Three (−3) boxes times two (−3) boxes: five in total, written (−3)⁵ = −243.' },
              text: { vi: '(−3)³·(−3)² có 3 + 2 = 5 thừa số −3, tức (−3)⁵ = **−243**. Giữ cơ số, **cộng** số mũ.', en: '(−3)³·(−3)² has 3 + 2 = 5 factors of −3, so (−3)⁵ = **−243**. Keep the base, **add** exponents.' } },
            { svg: picDivSame, alt: { vi: 'Năm ô −5 chia năm ô −5 gạch bỏ hết, còn (−5)⁰ = 1.', en: 'Five (−5) boxes divided by five crossed out boxes, leaving (−5)⁰ = 1.' },
              text: { vi: '(−5)⁵ : (−5)⁵: năm thừa số bị triệt tiêu, còn **(−5)⁰ = 1**. Khi chia thì **trừ** số mũ.', en: '(−5)⁵ : (−5)⁵: five factors cancel, leaving **(−5)⁰ = 1**. Division **subtracts** exponents.' } },
            { svg: picFracSame, alt: { vi: '(2/3)⁴ nhân (2/3)⁴ bằng (2/3)⁸ = 256/6561.', en: '(2/3)⁴ times (2/3)⁴ equals (2/3)⁸ = 256/6561.' },
              text: { vi: 'Cơ số là phân số vẫn vậy: (2/3)⁴·(2/3)⁴ = (2/3)⁸ = 256/6561, vì 2⁸ = 256 và 3⁸ = 6561.', en: 'Same with a fraction base: (2/3)⁴·(2/3)⁴ = (2/3)⁸ = 256/6561, since 2⁸ = 256 and 3⁸ = 6561.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"x²·x³ = x⁶" rồi "(x³)² = x⁵".** Ngược cả hai. Nhân hai luỹ thừa cùng cơ số là **cộng** mũ: x²·x³ = x⁵. Nâng một luỹ thừa lên mũ nữa là **nhân** mũ: (x³)² = x⁶. Hai quy tắc hay bị đảo cho nhau.', en: '**"x²·x³ = x⁶" and "(x³)² = x⁵."** Both are backwards. Multiplying same-base powers **adds** exponents: x²·x³ = x⁵. Raising a power to another power **multiplies** them: (x³)² = x⁶. The two rules get swapped.' } },
          { type: 'check', question: { id: 'c-samebase', type: 'mcq',
            prompt: { vi: '(1/2)⁵ : (1/2)³ bằng bao nhiêu?', en: 'What is (1/2)⁵ : (1/2)³?' },
            options: [
              { text: { vi: '1/4', en: '1/4' }, correct: true, feedback: { vi: 'Trừ số mũ: 5 − 3 = 2, nên (1/2)² = 1/4. Kiểm: 1/32 : 1/8 = 8/32 = 1/4.', en: 'Subtract exponents: 5 − 3 = 2, so (1/2)² = 1/4. Check: 1/32 ÷ 1/8 = 8/32 = 1/4.' } },
              { text: { vi: '1/256', en: '1/256' }, feedback: { vi: 'Đó là (1/2)⁸, tức là **cộng** hai số mũ. Cộng mũ dùng khi **nhân**, còn đây là chia.', en: 'That is (1/2)⁸, i.e. **adding** exponents. Adding belongs to multiplication; this is division.' } },
              { text: { vi: '1, vì hai luỹ thừa giống nhau', en: '1, since the two powers look alike' }, feedback: { vi: 'Chỉ bằng 1 khi số mũ **bằng nhau** (5 − 5 = 0). Ở đây 5 − 3 = 2 nên còn (1/2)².', en: 'It equals 1 only when the exponents match (5 − 5 = 0). Here 5 − 3 = 2, so (1/2)² remains.' } }
            ],
            explain: { vi: 'xᵐ : xⁿ = xᵐ⁻ⁿ (x ≠ 0, m ≥ n). Giữ cơ số, lấy hiệu hai số mũ.', en: 'xᵐ ÷ xⁿ = xᵐ⁻ⁿ (x ≠ 0, m ≥ n). Keep the base, take the difference of exponents.' } } },
          { type: 'chain', title: { vi: 'Luỹ thừa của luỹ thừa, luỹ thừa của một tích', en: 'A power of a power, a power of a product' }, items: [
            { svg: picNested, alt: { vi: 'Ba khung 2², mỗi khung hai ô số 2: tổng cộng 6 thừa số 2; ghi (2²)³ = 2⁶.', en: 'Three 2² frames, each with two boxes of 2: six factors of 2 in all; the note (2²)³ = 2⁶.' },
              text: { vi: '(2²)³ = 2²·2²·2²: ba nhóm, mỗi nhóm hai thừa số 2. Tất cả 2·3 = 6 thừa số, được 2⁶.', en: '(2²)³ = 2²·2²·2²: three groups, each with two factors of 2. That is 2·3 = 6 factors, giving 2⁶.' } },
            { svg: picExpRule, alt: { vi: 'Công thức (xᵐ)ⁿ = xᵐⁿ; ví dụ [(−5)³]⁷ = (−5)²¹; ghi 3×7 = 21 đúng, 3+7 sai.', en: 'The rule (xᵐ)ⁿ = xᵐⁿ; example [(−5)³]⁷ = (−5)²¹; 3×7 = 21 right, 3+7 wrong.' },
              text: { vi: '**(xᵐ)ⁿ = xᵐ·ⁿ**. Ví dụ SGK: [(−5)³]⁷ = (−5)³·⁷ = (−5)²¹. Ở đây ta **nhân** hai số mũ.', en: '**(xᵐ)ⁿ = xᵐ·ⁿ**. Textbook example: [(−5)³]⁷ = (−5)³·⁷ = (−5)²¹. Here you **multiply** exponents.' } },
            { svg: picProdPow, alt: { vi: '(x·y)ⁿ = xⁿyⁿ với 2²×3² = 36 = 6²; (x/y)ⁿ = xⁿ/yⁿ với (1/3)⁴ = 1/81.', en: '(x·y)ⁿ = xⁿyⁿ with 2²×3² = 36 = 6²; (x/y)ⁿ = xⁿ/yⁿ with (1/3)⁴ = 1/81.' },
              text: { vi: 'Muốn nhân hai luỹ thừa **cùng số mũ**: gộp cơ số rồi nâng mũ. (xy)ⁿ = xⁿyⁿ và (x/y)ⁿ = xⁿ/yⁿ (y ≠ 0).', en: 'To multiply powers with the **same exponent**: combine the bases first. (xy)ⁿ = xⁿyⁿ and (x/y)ⁿ = xⁿ/yⁿ (y ≠ 0).' } }
          ] },
          { type: 'check', question: { id: 'c-powpow', type: 'mcq',
            prompt: { vi: 'Giá trị của [(−1/2)²]³ là bao nhiêu?', en: 'What is the value of [(−1/2)²]³?' },
            options: [
              { text: { vi: '1/64', en: '1/64' }, correct: true, feedback: { vi: 'Nhân số mũ: 2·3 = 6, được (−1/2)⁶ = 1/64. Mũ chẵn nên kết quả dương. Kiểm: (1/4)³ = 1/64.', en: 'Multiply exponents: 2·3 = 6, giving (−1/2)⁶ = 1/64. Even exponent, so positive. Check: (1/4)³ = 1/64.' } },
              { text: { vi: '−1/64', en: '-1/64' }, feedback: { vi: 'Con mang dấu trừ từ (−1/2)². Nhưng (−1/2)² = 1/4 đã dương, nên mọi luỹ thừa tiếp theo của nó đều dương.', en: 'You carried the minus out of (−1/2)². But (−1/2)² = 1/4 is already positive, so every later power stays positive.' } },
              { text: { vi: '1/12', en: '1/12' }, feedback: { vi: 'Đó là lấy 4·3 ở mẫu, tức coi số mũ như thừa số. Số mũ lặp cả tử lẫn mẫu: mẫu là sáu thừa số 2, không phải 4·3.', en: 'That multiplies the bottom by 3, treating the exponent as a factor. The exponent repeats top and bottom: the bottom is six factors of 2, not 4·3.' } }
            ],
            explain: { vi: '[(xᵐ)ⁿ] = xᵐ·ⁿ, rồi xét dấu bằng số mũ cuối cùng: chẵn thì dương.', en: '(xᵐ)ⁿ = xᵐ·ⁿ, then read the sign from the final exponent: even means positive.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Trái Đất cách Mặt Trời cỡ 1,5·10⁸ km, Mộc tinh cách Mặt Trời cỡ 7,78·10⁸ km. Tỉ số thì 10⁸ triệt tiêu, còn 7,78 : 1,5 ≈ **5,2 lần**. Luỹ thừa của 10 giúp so sánh nhanh, khỏi chép tám số 0.', en: 'Earth is about 1.5·10⁸ km from the Sun, Jupiter about 7.78·10⁸ km. In the ratio the 10⁸ cancels and 7.78 ÷ 1.5 ≈ **5.2 times**. Powers of 10 let you compare fast without writing eight zeros.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: trên cùng là LUỸ THỪA, n thừa số x. Bốn ô: ngoặc và dấu trừ ((−3)⁴ = 81, −3⁴ = −81); dấu theo số mũ ((−1)⁴ = 1, (−1)⁵ = −1); cùng cơ số (xᵐ·xⁿ = xᵐ⁺ⁿ, xᵐ : xⁿ = xᵐ⁻ⁿ); luỹ thừa của luỹ thừa ((xᵐ)ⁿ = xᵐ·ⁿ, (2²)³ = 2⁶). Dải dưới: x⁰ = 1 (x ≠ 0) và x²·x³ = x⁵.', en: 'Map: on top POWER, n factors of x. Four boxes: brackets and the minus ((−3)⁴ = 81, −3⁴ = −81); the sign follows the exponent ((−1)⁴ = 1, (−1)⁵ = −1); same base (xᵐ·xⁿ = xᵐ⁺ⁿ, xᵐ ÷ xⁿ = xᵐ⁻ⁿ); power of a power ((xᵐ)ⁿ = xᵐⁿ, (2²)³ = 2⁶). Bottom strip: x⁰ = 1 (x ≠ 0) and x²·x³ = x⁵.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picDef, alt: { vi: '2·2·2·2 = 2⁴ = 16 với cơ số và số mũ.', en: '2·2·2·2 = 2⁴ = 16 with base and exponent.' },
            text: { vi: 'xⁿ = tích n thừa số x.', en: 'xⁿ = a product of n factors x.' } },
          { svg: picSignTable, alt: { vi: 'Bảng (−1)ⁿ xen kẽ −1 và 1.', en: 'The (−1)ⁿ table alternating −1 and 1.' },
            text: { vi: 'Cơ số âm: mũ chẵn cho kết quả dương.', en: 'Negative base: an even exponent gives positive.' } },
          { svg: picFracParen, alt: { vi: '(−3/4)² = 9/16 còn −(3/4)² = −9/16.', en: '(−3/4)² = 9/16 while −(3/4)² = −9/16.' },
            text: { vi: 'Có ngoặc thì dấu trừ cũng được nâng mũ.', en: 'Inside brackets the minus is raised too.' } },
          { svg: picMulSame, alt: { vi: '(−3)³·(−3)² = (−3)⁵ = −243.', en: '(−3)³·(−3)² = (−3)⁵ = −243.' },
            text: { vi: 'Cùng cơ số: nhân thì cộng mũ, chia thì trừ mũ.', en: 'Same base: add on ×, subtract on ÷.' } },
          { svg: picExpRule, alt: { vi: '(xᵐ)ⁿ = xᵐⁿ, ví dụ [(−5)³]⁷ = (−5)²¹.', en: '(xᵐ)ⁿ = xᵐⁿ, e.g. [(−5)³]⁷ = (−5)²¹.' },
            text: { vi: 'Luỹ thừa của luỹ thừa: nhân hai số mũ.', en: 'Power of a power: multiply exponents.' } },
          { svg: picConv, alt: { vi: 'Quy ước x⁰ = 1 và x¹ = x.', en: 'The conventions x⁰ = 1 and x¹ = x.' },
            text: { vi: 'Quy ước: x⁰ = 1 (x ≠ 0), x¹ = x.', en: 'Convention: x⁰ = 1 (x ≠ 0), x¹ = x.' } }
        ],
        links: [
          { lesson: 'm7-rational', note: { vi: 'Luỹ thừa chỉ là phép nhân số hữu tỉ lặp lại: quy tắc dấu (âm·âm = dương) và nhân phân số tử×tử, mẫu×mẫu con học ở bài trước.', en: 'A power is repeated rational multiplication: the sign rule (negative × negative = positive) and top×top, bottom×bottom come from the previous lesson.' } },
          { lesson: 'm7-real', note: { vi: 'Bài sau dùng luỹ thừa để viết số thập phân vô hạn và căn bậc hai: √2 cũng liên quan tới mũ 2.', en: 'The next lesson uses powers for repeating decimals and square roots: √2 is tied to exponent 2.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-paren', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Đức viết: "(−2/3)² = −4/9, vì số âm bình phương vẫn âm." Đức sai ở đâu?', en: 'Duc writes: "(−2/3)² = −4/9, because squaring a negative stays negative." Where is Duc wrong?' },
            options: [
              { text: { vi: 'Âm nhân âm ra dương, nên phải là 4/9', en: 'Negative times negative is positive, so 4/9' }, correct: true, feedback: { vi: 'Đúng. (−2/3)² = (−2/3)·(−2/3): hai số cùng dấu nên tích dương, độ lớn 2·2/(3·3) = 4/9.', en: 'Right. (−2/3)² = (−2/3)·(−2/3): same signs give a positive product, size 2·2/(3·3) = 4/9.' } },
              { text: { vi: 'Đức đúng, luỹ thừa giữ nguyên dấu cơ số', en: 'Duc is right, a power keeps the base sign' }, feedback: { vi: 'Chỉ mũ **lẻ** mới giữ dấu. Mũ chẵn ghép các cặp số âm thành số dương. Hãy xem bảng (−1)ⁿ ở bước 3.', en: 'Only an **odd** exponent keeps the sign. Even exponents pair the negatives into positives. Look at the (−1)ⁿ table in step 3.' } },
              { text: { vi: 'Sai ở độ lớn: phải là 4/6 chứ không phải 4/9', en: 'The size is wrong: it should be 4/6, not 4/9' }, feedback: { vi: 'Mẫu phải nhân lặp: 3·3 = 9. Lấy 3·2 = 6 là coi số mũ như thừa số, tức ngộ nhận 2³ = 6.', en: 'The bottom repeats: 3·3 = 9. Using 3·2 = 6 treats the exponent as a factor, the 2³ = 6 mistake.' } },
              { text: { vi: 'Sai vì phải viết (−2/3)² = −2²/3²', en: 'Wrong because (−2/3)² = −2²/3²' }, feedback: { vi: 'Đề nghị đó cho −4/9, tức lại âm. Dấu trừ nằm trong ngoặc thì nó cũng được bình phương.', en: 'That suggestion gives −4/9, still negative. A minus inside brackets is squared as well.' } }
            ],
            explain: { vi: 'Dấu của luỹ thừa cơ số âm do **tính chẵn lẻ của số mũ** quyết định, không do cơ số.', en: 'The sign of a power with a negative base is set by whether the **exponent is even or odd**.' } },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi biểu thức vào nhóm giá trị đúng của nó.', en: 'Put each expression into the group of its value.' },
            buckets: [
              { id: 'pos', label: { vi: 'Bằng 16', en: 'Equals 16' } },
              { id: 'neg', label: { vi: 'Bằng −16', en: 'Equals −16' } },
              { id: 'one', label: { vi: 'Bằng 1', en: 'Equals 1' } }
            ],
            items: [
              { text: { vi: '2⁴', en: '2⁴' }, bucket: 'pos', feedback: { vi: 'Bốn thừa số 2: 2·2·2·2 = 16, cơ số dương nên kết quả dương.', en: 'Four factors of 2: 2·2·2·2 = 16, positive because the base is positive.' } },
              { text: { vi: '−2⁴', en: '-2⁴' }, bucket: 'neg', feedback: { vi: 'Số mũ chỉ áp cho 2: 2⁴ = 16 rồi lấy số đối, được −16.', en: 'The power hits only 2: 2⁴ = 16, then negate to get −16.' } },
              { text: { vi: '(−2)⁰', en: '(-2)⁰' }, bucket: 'one', feedback: { vi: 'Quy ước x⁰ = 1 với mọi x ≠ 0, nên (−2)⁰ = 1.', en: 'The convention x⁰ = 1 holds for every nonzero x, so (−2)⁰ = 1.' } },
              { text: { vi: '(−1)¹⁰', en: '(-1)¹⁰' }, bucket: 'one', feedback: { vi: 'Mũ chẵn: mười dấu trừ ghép thành năm cặp dương, kết quả 1.', en: 'Even exponent: ten minus signs pair into five positives, giving 1.' } },
              { text: { vi: '−4²', en: '-4²' }, bucket: 'neg', feedback: { vi: 'Không có ngoặc nên mũ chỉ áp cho 4: 4² = 16 rồi lấy số đối, được −16.', en: 'No brackets, so the power hits only 4: 4² = 16, then negate to get −16.' } },
              { text: { vi: '(−4)²', en: '(-4)²' }, bucket: 'pos', feedback: { vi: '(−4)·(−4) = 16. Cơ số khác nhưng mũ chẵn vẫn cho số dương.', en: '(−4)·(−4) = 16. A different base, but an even exponent is still positive.' } }
            ],
            explain: { vi: 'Hãy trả lời hai câu: dấu trừ có nằm trong ngoặc không? số mũ chẵn hay lẻ? Rồi mới tính độ lớn.', en: 'Answer two questions first: is the minus inside brackets, and is the exponent even or odd? Then compute the size.' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp các bước tính (−3)² · (−3)⁴ theo **thứ tự hợp lí**.', en: 'Order the steps for (−3)² · (−3)⁴ from FIRST to LAST.' },
            items: [
              { text: { vi: 'Nhận ra hai luỹ thừa có cùng cơ số −3', en: 'Notice both powers share the base −3' } },
              { text: { vi: 'Cộng hai số mũ: 2 + 4 = 6', en: 'Add the exponents: 2 + 4 = 6' } },
              { text: { vi: 'Viết (−3)⁶ và thấy mũ chẵn nên kết quả dương', en: 'Write (−3)⁶ and see the even exponent makes it positive' } },
              { text: { vi: 'Tính độ lớn 3⁶ = 729, kết quả 729', en: 'Compute 3⁶ = 729, giving +729' } }
            ],
            wrongFeedback: { vi: 'Bước đầu là nhìn cơ số có giống nhau không. Sau đó mới cộng số mũ, rồi hãy tính ra số. Ai nhảy thẳng vào 9 · 81 vẫn đúng nhưng dài hơn.', en: 'Start by checking whether the bases match. Then add the exponents, and only then turn it into a number. Jumping straight to 9 × 81 still works but takes longer.' } ,
            explain: { vi: 'xᵐ · xⁿ = xᵐ⁺ⁿ: giữ cơ số, cộng số mũ, cuối cùng mới tính giá trị và xét dấu.', en: 'xᵐ · xⁿ = xᵐ⁺ⁿ: keep the base, add exponents, and only at the end compute the value and the sign.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Con biết (−2)⁶ = 64. Nếu tăng số mũ thêm 1 thành (−2)⁷, kết quả đổi thế nào?', en: 'You know (−2)⁶ = 64. If the exponent grows by 1 to (−2)⁷, what happens to the result?' },
            options: [
              { text: { vi: 'Thành −128: gấp đôi độ lớn và đổi sang âm', en: 'It becomes −128: double the size and flip to negative' }, correct: true, feedback: { vi: 'Đúng. (−2)⁷ = (−2)⁶ · (−2) = 64 · (−2) = −128. Thêm một thừa số âm làm dấu đổi.', en: 'Right. (−2)⁷ = (−2)⁶ · (−2) = 64 · (−2) = −128. One more negative factor flips the sign.' } },
              { text: { vi: 'Thành 128, vì độ lớn vẫn gấp đôi như mọi lần', en: 'It becomes 128, since the size doubles as always' }, feedback: { vi: 'Độ lớn đúng là gấp đôi, nhưng nhân thêm một số âm thì dấu phải đổi. Mũ 7 là mũ lẻ nên kết quả âm.', en: 'The size does double, but multiplying by a negative flips the sign. Exponent 7 is odd, so the result is negative.' } },
              { text: { vi: 'Thành 65, vì cộng thêm 1 vào kết quả', en: 'It becomes 65, because you add 1 to the result' }, feedback: { vi: 'Tăng số mũ không cộng thêm 1 vào kết quả mà nhân thêm một lần cơ số −2. Con tính lại nhé.', en: 'Increasing the exponent does not add 1 to the result; it multiplies by another factor of −2. Try again.' } }
            ],
            explain: { vi: 'Thêm một đơn vị vào số mũ là nhân thêm đúng một cơ số. Với cơ số âm, mỗi bước như vậy lật dấu.', en: 'One more in the exponent means one more factor. With a negative base each such step flips the sign.' } },

          { id: 'm7-pw-err-base', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hà tính (−6)² · (−6)³ = 36⁵ vì lấy (−6) · (−6) = 36 và 2 + 3 = 5. Hà sai ở chỗ nào?', en: 'Ha writes (−6)² · (−6)³ = 36⁵ by doing (−6) · (−6) = 36 and 2 + 3 = 5. What is her mistake?' },
            figure: { svg: picErrBase,
              alt: { vi: 'Hai thừa số −6 trong khung (−6)² nhân với ba thừa số −6 trong khung (−6)³, gom lại thành 5 thừa số −6 kèm dấu hỏi.', en: 'Two factors of −6 in a (−6)² box times three factors of −6 in a (−6)³ box, grouped as five factors of −6 with a question mark.' } },
            options: [
              { text: { vi: 'Không nhân cơ số: tích có 5 thừa số −6, nên bằng (−6)⁵', en: 'Keep base −6: five factors of −6 give (−6)⁵' }, correct: true, feedback: { vi: 'Đúng. (−6)² · (−6)³ = (−6)⁵ = −7 776 (số âm), còn 36⁵ lại dương và lớn hơn rất nhiều.', en: 'Right. (−6)² · (−6)³ = (−6)⁵ = −7 776 (negative), whereas 36⁵ is positive and far too large.' } },
              { text: { vi: 'Phải nhân cả số mũ: kết quả là 36⁶', en: 'Multiply the exponents too, giving 36⁶' }, feedback: { vi: 'Đếm thừa số chỉ có 2 + 3 = 5 thừa số −6, không phải 6, và cơ số vẫn giữ nguyên là −6.', en: 'Counting factors gives 2 + 3 = 5 factors of −6, not 6, and the base stays −6.' } },
              { text: { vi: 'Hà làm đúng, vì hai số âm nhân nhau thành dương', en: 'Ha is right, because two negatives make a positive' }, feedback: { vi: 'Năm thừa số âm nhân nhau vẫn cho số âm, còn 36⁵ lại dương (sai cả dấu lẫn độ lớn).', en: 'Five negative factors multiply to a negative number, whereas 36⁵ is positive (wrong in both sign and size).' } }
            ],
            explain: { vi: 'Viết thành tích: (−6)² · (−6)³ gồm 2 thừa số −6 nhân 3 thừa số −6, tổng là 5 thừa số −6, tức (−6)⁵ = −7 776 (âm).', en: 'Expand into factors: (−6)² · (−6)³ has two −6s times three −6s, making five −6s in total: (−6)⁵ = −7 776 (negative).' } },

          { id: 'm7-pw-whatif-exp', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Vẫn biết (−2)⁶ = 64. Nếu giảm số mũ đi 2 thành (−2)⁴, kết quả đổi thành số nào?', en: 'Knowing (−2)⁶ = 64, if you decrease the exponent by 2 to get (−2)⁴, what is the new value?' },
            figure: { svg: picExpDown,
              alt: { vi: 'Sáu ô ghi −2 tạo thành (−2)⁶ = 64, hai ô cuối bị gạch mờ; bốn ô đầu gom lại ghi (−2)⁴ = ?.', en: 'Six boxes of −2 forming (−2)⁶ = 64 with the last two crossed out; the first four are grouped as (−2)⁴ = ?.' } },
            options: [
              { text: { vi: '16, vì chia cho (−2)² = 4', en: '16, because we divide by (−2)² = 4' }, correct: true, feedback: { vi: 'Đúng. Giảm số mũ đi 2 tức bớt hai thừa số −2: 64 : 4 = 16, và số mũ 4 chẵn nên dương.', en: 'Right. Reducing the exponent by 2 removes two factors of −2: 64 ÷ 4 = 16, positive since 4 is even.' } },
              { text: { vi: '−16, vì cơ số là số âm', en: '−16, because the base is negative' }, feedback: { vi: 'Cơ số âm nhưng số mũ 4 là số chẵn: bốn thừa số −2 ghép thành hai cặp dương nên kết quả phải dương.', en: 'The base is negative, but the exponent 4 is even: four factors of −2 pair up into positive products, so the answer is positive.' } },
              { text: { vi: '32, vì giảm số mũ đi 2 thì chia cho 2', en: '32, because reducing the exponent by 2 divides by 2' }, feedback: { vi: 'Giảm số mũ đi 1 mới chia cho −2; giảm đi 2 phải chia cho (−2)² = 4. Con chia lại 64 cho 4 nhé.', en: 'Lowering the exponent by 1 divides by −2; lowering it by 2 divides by (−2)² = 4. Divide 64 by 4 again.' } }
            ],
            explain: { vi: '(−2)⁶ : (−2)² = (−2)⁴ = 64 : 4 = 16. Mỗi khi giảm số mũ đi 2, giá trị chia cho bình phương của cơ số.', en: '(−2)⁶ : (−2)² = (−2)⁴ = 64 : 4 = 16. Each time the exponent drops by 2, divide by the square of the base.' } },

          { id: 'p-val', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính giá trị của (−0,5)³. Trả lời bằng số thập phân.', en: 'Compute (−0,5)³. Answer with a decimal.' },
            answer: -0.125, tolerance: 0.0001,
            commonErrors: [
              { value: 0.125, feedback: { vi: 'Độ lớn đúng (0,5·0,5·0,5 = 0,125) nhưng con quên dấu. Số mũ 3 là lẻ nên kết quả âm.', en: 'The size is right (0.5 × 0.5 × 0.5 = 0.125) but you dropped the sign. Exponent 3 is odd, so it is negative.' } },
              { value: -1.5, feedback: { vi: 'Con lấy 0,5 · 3 = 1,5 rồi thêm dấu. Số mũ là lặp thừa số: 0,5·0,5·0,5 = 0,125.', en: 'You did 0.5 × 3 = 1.5 and added the minus. An exponent repeats factors: 0.5 × 0.5 × 0.5 = 0.125.' } }
            ],
            wrongFeedback: { vi: 'Khai triển: (−0,5)·(−0,5)·(−0,5). Hai thừa số đầu cho 0,25, nhân thừa số âm cuối cho −0,125.', en: 'Expand: (−0.5)·(−0.5)·(−0.5). The first two give 0.25; times the last negative gives −0.125.' },
            explain: { vi: '(−0,5)³ = −0,125. Cơ số âm, mũ lẻ nên kết quả âm; độ lớn 0,5³ = 0,125.', en: '(−0.5)³ = −0.125: negative base with an odd exponent, size 0.5³ = 0.125.' } },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối quy tắc nhân hai số âm với dấu của luỹ thừa cơ số âm\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Nhân số âm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Multiplying negatives</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">(−) × (−) = (+)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Mỗi cặp dấu trừ khử nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Each pair of minuses cancels</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Luỹ thừa (−a)ⁿ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Power (−a)ⁿ</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">n chẵn → (+), n lẻ → (−)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">n even → (+), n odd → (−)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Ghép từng cặp dấu trừ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Pair up negative factors</text></g></svg>", alt: {"vi":"Vì hai số âm nhân nhau ra dương nên luỹ thừa bậc chẵn của số âm là dương, bậc lẻ là âm.","en":"Since two negatives multiply to a positive, even powers of a negative base are positive and odd powers are negative."} },
            prompt: { vi: 'Bài trước con học "hai số âm nhân nhau được số dương". Điều đó giải thích gì cho (−2)⁴ = 16?', en: 'Last lesson you learned "two negatives multiply to a positive". What does that explain about (−2)⁴ = 16?' },
            options: [
              { text: { vi: 'Bốn thừa số −2 ghép thành hai cặp dương', en: 'Four factors of −2 pair into two positives' }, correct: true, feedback: { vi: 'Đúng. (−2)·(−2) = 4 và (−2)·(−2) = 4, rồi 4·4 = 16. Dấu của luỹ thừa suy ra từ quy tắc dấu khi nhân.', en: 'Right. (−2)·(−2) = 4 twice, then 4·4 = 16. The sign of a power follows the multiplication sign rule.' } },
              { text: { vi: 'Số mũ 4 lớn hơn 2 nên kết quả lớn hơn', en: 'The exponent 4 is bigger than 2 so the result is bigger' }, feedback: { vi: 'So sánh độ lớn không giải thích được **dấu**. Chính quy tắc dấu của phép nhân mới cho biết vì sao tích dương.', en: 'Comparing sizes never explains the **sign**. Only the sign rule for multiplication says why the product is positive.' } },
              { text: { vi: 'Luỹ thừa là phép cộng nên 4 dấu trừ triệt tiêu', en: 'A power is addition, so four minuses cancel' }, feedback: { vi: 'Luỹ thừa là phép **nhân** lặp. Dấu triệt theo cặp: 2 cặp cho tích dương, không phải vì cộng.', en: 'A power is repeated **multiplication**. Minuses cancel in pairs: two pairs give a positive, not any summing.' } }
            ],
            explain: { vi: 'Luỹ thừa kế thừa toàn bộ quy tắc dấu của phép nhân số hữu tỉ: chẵn số lần nhân âm thì dương.', en: 'Powers inherit the sign rules of rational multiplication: an even number of negative factors gives positive.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Gấp giấy, xếp khối, tế bào chia đôi, số khách du lịch viết gọn theo 10 mũ: chỗ nào có "nhân lên theo cấp số" là chỗ đó có luỹ thừa. Con hãy tính bằng cách đếm thừa số thay vì bấm máy.', en: 'Folding paper, stacking cubes, dividing cells, tourist counts written with powers of 10: anywhere things grow by repeated multiplication, a power is hiding. Work by counting factors instead of reaching for a calculator.' },
        figure: { svg: figFold, alt: { vi: 'Năm chồng giấy sau 0, 1, 2, 3, 5 lần gấp: 1, 2, 4, 8 và 32 lớp (chồng cuối chỉ vẽ 8 tờ); phía trên là 2⁰, 2¹, 2², 2³, 2⁵.', en: 'Five paper stacks after 0, 1, 2, 3, 5 folds: 1, 2, 4, 8 and 32 layers (the last stack shows only 8 sheets); above them 2⁰, 2¹, 2², 2³, 2⁵.' },
          caption: { vi: 'Mỗi lần gấp đôi: số lớp nhân 2.', en: 'Each fold doubles the layer count.' } },
        questions: [
          { id: 'a-bacteria', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một chủng vi khuẩn trong lọ chia đôi mỗi 20 phút. Từ 1 vi khuẩn, sau 2 giờ có bao nhiêu con?', en: 'A bacterium in a jar divides every 20 minutes. Starting from one, how many are there after 2 hours?' },
            options: [
              { text: { vi: '64, vì 2 giờ = 6 lần chia đôi nên 2⁶', en: '64, since 2 hours = 6 doublings, so 2⁶' }, correct: true, feedback: { vi: 'Đúng. 2 giờ = 120 phút = 6 khoảng 20 phút, số lượng là 2⁶ = 64. Khai triển: 2·2·2·2·2·2.', en: 'Right. 2 hours = 120 minutes = six 20-minute slots, so 2⁶ = 64. Expanded: 2·2·2·2·2·2.' } },
              { text: { vi: '12, vì 2 nhân 6', en: '12, because 2 times 6' }, feedback: { vi: 'Con biến số mũ thành thừa số rồi. 6 là số lần nhân đôi, không phải số để nhân với 2.', en: 'You treated the exponent as a factor. 6 is the number of doublings, not a number to multiply by 2.' } },
              { text: { vi: '36, vì 6 lần chia đôi nên lấy 6 bình phương', en: '36, because 6 doublings means 6 squared' }, feedback: { vi: 'Con đổi chỗ cơ số và số mũ rồi. Cơ số là 2 (nhân đôi), số mũ là 6 (số lần chia), không phải 6².', en: 'You swapped the base and the exponent. The base is 2 (doubling) and the exponent is 6 (number of splits), not 6².' } }
            ],
            explain: { vi: 'Đếm số lần chia đôi để lấy số mũ, cơ số là 2. Sau 2 giờ: 2⁶ = 64 vi khuẩn.', en: 'Count the doublings for the exponent; the base is 2. After 2 hours: 2⁶ = 64 bacteria.' } },

          { id: 'a-jar', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một hộp sữa dạng hình lập phương có cạnh 5 cm. Thể tích hộp là bao nhiêu xăng-ti-mét khối?', en: 'A milk carton is a cube with a 5 cm edge. What is its volume in cubic centimetres?' },
            answer: 125, tolerance: 0, unit: { vi: 'cm³', en: 'cm³' },
            commonErrors: [
              { value: 15, feedback: { vi: 'Con lấy 5·3. Số mũ 3 nghĩa là nhân cạnh cho chính nó ba lần: 5·5·5.', en: 'You did 5 × 3. The exponent 3 means multiplying the edge by itself three times: 5·5·5.' } },
              { value: 25, feedback: { vi: '25 = 5² là diện tích một mặt. Thể tích cần ba thừa số: 5³ = 125.', en: '25 = 5² is the area of one face. Volume needs three factors: 5³ = 125.' } }
            ],
            wrongFeedback: { vi: 'Thể tích hình lập phương cạnh a là a³. Với a = 5: 5³ = 5·5·5 = 125.', en: 'A cube of edge a has volume a³. With a = 5: 5³ = 5·5·5 = 125.' },
            explain: { vi: 'V = a³ = 5³ = 125 cm³. SGK cũng dùng luỹ thừa để viết gọn công thức thể tích hình lập phương.', en: 'V = a³ = 5³ = 125 cm³. The textbook uses exactly this to shorten the volume formula with a power.' } },

          { id: 'a-sign', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Không tính hết, số nào lớn hơn trong hai số (−1)¹⁰⁰ và (−1)¹⁰¹?', en: 'Without full computation, which is greater: (−1)¹⁰⁰ or (−1)¹⁰¹?' },
            options: [
              { text: { vi: '(−1)¹⁰⁰, vì nó bằng 1', en: '(−1)¹⁰⁰, because it equals 1' }, correct: true, feedback: { vi: 'Đúng. 100 là số chẵn nên (−1)¹⁰⁰ = 1, còn 101 lẻ nên (−1)¹⁰¹ = −1. Số dương lớn hơn số âm.', en: 'Right. 100 is even so (−1)¹⁰⁰ = 1, while 101 is odd so (−1)¹⁰¹ = −1. A positive beats a negative.' } },
              { text: { vi: '(−1)¹⁰¹, vì mũ lớn hơn thì số lớn hơn', en: '(−1)¹⁰¹, because a bigger exponent gives a bigger number' }, feedback: { vi: 'Với cơ số −1, số mũ chỉ đổi **dấu**, không đổi độ lớn. Mũ lẻ cho −1, nhỏ hơn 1.', en: 'With base −1 the exponent only changes the **sign**, not the size. An odd exponent gives −1, which is smaller than 1.' } },
              { text: { vi: 'Hai số bằng nhau vì cùng cơ số', en: 'They are equal because the base is the same' }, feedback: { vi: 'Cùng cơ số nhưng số mũ khác tính chẵn lẻ thì kết quả khác nhau: 1 và −1.', en: 'Same base, but exponents of different parity give different results: 1 and −1.' } }
            ],
            explain: { vi: 'Với cơ số −1: mũ chẵn cho 1, mũ lẻ cho −1. Chỉ cần nhìn chữ số tận cùng của số mũ.', en: 'For base −1: even exponent gives 1, odd gives −1. Only the last digit of the exponent matters.' } },

          { id: 'm7-pw-apply-bacteria-ratio', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vi khuẩn chia đôi mỗi 20 phút: sau 80 phút có 2⁴ con, sau 120 phút có 2⁶ con. Số vi khuẩn ở 120 phút gấp mấy lần ở 80 phút?', en: 'Bacteria double every 20 minutes: after 80 minutes there are 2⁴, and after 120 minutes there are 2⁶. How many times greater is the count at 120 minutes?' },
            figure: { svg: picBactRatio,
              alt: { vi: 'Trục thời gian 6 bước 20 phút đánh dấu 2⁴ ở 80 phút và 2⁶ ở 120 phút, giữa hai mốc có hai cung ×2.', en: 'A timeline of six 20-minute steps marking 2⁴ at 80 min and 2⁶ at 120 min, with two ×2 hops between them.' } },
            options: [
              { text: { vi: '2² = 4 lần', en: '2² = 4 times' }, correct: true, feedback: { vi: 'Đúng. 2⁶ : 2⁴ = 2⁶⁻⁴ = 2² = 4 lần, ứng với thêm 2 lần chia đôi trong 40 phút cuối.', en: 'Right. 2⁶ ÷ 2⁴ = 2⁶⁻⁴ = 2² = 4 times, matching 2 more doublings in the last 40 minutes.' } },
              { text: { vi: '2 lần', en: '2 times' }, feedback: { vi: '2 mới là hiệu hai số mũ (6 − 4 = 2), chưa phải tỉ số. Con giữ cơ số 2 rồi tính luỹ thừa đó nhé.', en: '2 is only the difference of the exponents (6 − 4 = 2), not the ratio. Keep base 2 and evaluate that power.' } },
              { text: { vi: '2¹⁰ lần', en: '2¹⁰ times' }, feedback: { vi: 'Con cộng số mũ thay vì trừ. Tìm "gấp mấy lần" là phép chia 2⁶ : 2⁴, nên lấy 6 − 4 = 2.', en: 'You added exponents instead of subtracting. Finding "how many times" divides 2⁶ by 2⁴, giving 6 − 4 = 2.' } }
            ],
            explain: { vi: 'Dùng chia hai luỹ thừa cùng cơ số: 2⁶ : 2⁴ = 2⁶⁻⁴ = 2² = 4 (lần). Thử lại: 64 : 16 = 4.', en: 'Divide powers with the same base: 2⁶ ÷ 2⁴ = 2⁶⁻⁴ = 2² = 4 (times). Check: 64 ÷ 16 = 4.' } },

          { id: 'm7-pw-apply-cube-double', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Hộp sữa hình lập phương cạnh 5 cm có thể tích 5³ = 125 cm³. Nếu tăng cạnh hộp lên gấp đôi thành 10 cm, thể tích hộp mới gấp mấy lần hộp cũ?', en: 'A cube milk carton of side 5 cm has volume 5³ = 125 cm³. If the side doubles to 10 cm, how many times larger is the new volume?' },
            figure: { svg: picCubeDouble,
              alt: { vi: 'Hộp lập phương nhỏ cạnh 5 cm thể tích 125 cm³ đặt cạnh hộp lập phương lớn cạnh 10 cm có lưới chia mờ 2 × 2 × 2.', en: 'A small 5 cm cube of volume 125 cm³ beside a 10 cm cube with faint 2 × 2 × 2 grid lines.' } },
            options: [
              { text: { vi: '8 lần, vì 10³ = 1 000 = 8 · 125', en: '8 times, because 10³ = 1 000 = 8 · 125' }, correct: true, feedback: { vi: 'Đúng. Cả ba chiều đều gấp đôi nên thể tích gấp 2³ = 2 · 2 · 2 = 8 lần.', en: 'Right. All three edges double, so the volume grows by 2³ = 2 · 2 · 2 = 8 times.' } },
              { text: { vi: '2 lần, vì cạnh chỉ tăng gấp đôi', en: '2 times, because the side only doubled' }, feedback: { vi: 'Thể tích là tích ba cạnh: 10 · 10 · 10 = 1 000 cm³. Con chia 1 000 cho 125 xem gấp mấy lần nhé.', en: 'Volume is the product of three sides: 10 · 10 · 10 = 1 000 cm³. Divide 1 000 by 125 to find the ratio.' } },
              { text: { vi: '6 lần, vì 2 · 3 = 6', en: '6 times, because 2 · 3 = 6' }, feedback: { vi: 'Con tính 2 · 3 thay vì 2³. Cạnh gấp đôi ở cả 3 chiều nên con phải tính 2 · 2 · 2 nhé.', en: 'You did 2 · 3 instead of 2³. Doubling all three dimensions means multiplying 2 · 2 · 2.' } }
            ],
            explain: { vi: 'Hộp cũ có thể tích 5³ = 125 cm³, hộp mới là 10³ = 1 000 cm³. Vì 1 000 : 125 = 8 = 2³, thể tích gấp 8 lần.', en: 'The old volume is 5³ = 125 cm³ and the new one is 10³ = 1 000 cm³. Since 1 000 ÷ 125 = 8 = 2³, the volume is 8 times larger.' } }
        ],
        mission: { vi: 'Lấy một tờ giấy A4, gấp đôi liên tiếp và đếm số lớp sau mỗi lần gấp: 1, 2, 4, 8… Con ghi lại tới lần gấp thứ 5 hoặc thứ 6 rồi viết mỗi kết quả dưới dạng luỹ thừa của 2. Gấp 5 lần đã là 2⁵ = 32 lớp; gấp thêm vài lần nữa thì giấy dày cộm, con hết gấp nổi – đó là lúc luỹ thừa "thắng" tờ giấy. Nhờ bố mẹ đo bề dày rồi tính mỗi lớp giấy dày bao nhiêu milimét.', en: 'Take one A4 sheet and keep folding it in half, counting the layers after each fold: 1, 2, 4, 8… Write each result as a power of 2 up to the 5th or 6th fold. Five folds already give 2⁵ = 32 layers; a few more folds and the stack is too thick to fold – that is when a power beats the paper. Ask a parent to measure the stack and work out how thick one layer is in millimetres.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'def', front: { vi: 'xⁿ là gì? Chỉ ra cơ số và số mũ của (−2/3)⁴.', en: 'What is xⁿ? Name the base and exponent of (−2/3)⁴.' },
            back: { vi: 'xⁿ là tích của n thừa số x. Trong (−2/3)⁴, cơ số là −2/3, số mũ là 4.', en: 'xⁿ is the product of n factors x. In (−2/3)⁴ the base is −2/3 and the exponent is 4.' } },
          { id: 'conv', front: { vi: 'Vì sao x⁰ = 1 (x ≠ 0)? Lấy ví dụ với cơ số âm.', en: 'Why is x⁰ = 1 (x ≠ 0)? Give a negative-base example.' },
            back: { vi: 'Vì xᵐ : xᵐ = xᵐ⁻ᵐ = x⁰ mà một số chia cho chính nó bằng 1. Ví dụ (−5)⁰ = 1.', en: 'Because xᵐ ÷ xᵐ = xᵐ⁻ᵐ = x⁰, and any nonzero number divided by itself is 1. Example: (−5)⁰ = 1.' } },
          { id: 'myth-paren', front: { vi: 'Đúng hay sai? "(−2)⁴ và −2⁴ là một."', en: 'True or false: "(-2)⁴ and -2⁴ are the same number."' },
            back: { vi: 'Sai. (−2)⁴ = 16 vì dấu trừ nằm trong ngoặc được nhân bốn lần; −2⁴ = −16 vì chỉ 2 bị nâng mũ.', en: 'False. (−2)⁴ = 16 since the minus inside brackets is multiplied four times; −2⁴ = −16 since only 2 is raised.' } },
          { id: 'sign-rule', front: { vi: 'Dấu của luỹ thừa có cơ số âm phụ thuộc vào điều gì?', en: 'What decides the sign of a power with a negative base?' },
            back: { vi: 'Vào tính chẵn lẻ của số mũ: mũ chẵn cho số dương, mũ lẻ cho số âm. (−2)⁵ = −32, (−4)² = 16.', en: 'The parity of the exponent: even gives positive, odd gives negative. (−2)⁵ = −32, (−4)² = 16.' } },
          { id: 'same-base', front: { vi: 'Viết (−3)²·(−3)⁴ dưới dạng một luỹ thừa rồi tính.', en: 'Write (−3)²·(−3)⁴ as one power and evaluate it.' },
            back: { vi: 'Giữ cơ số, cộng số mũ: (−3)⁶ = 729 (mũ chẵn nên dương).', en: 'Keep the base, add exponents: (−3)⁶ = 729 (even, so positive).' } },
          { id: 'quotient', front: { vi: '(1/2)⁵ : (1/2)³ bằng bao nhiêu?', en: 'What is (1/2)⁵ ÷ (1/2)³?' },
            back: { vi: 'Trừ số mũ: (1/2)² = 1/4. Điều kiện: cơ số khác 0.', en: 'Subtract exponents: (1/2)² = 1/4. The base must be nonzero.' } },
          { id: 'power-power', front: { vi: '(2²)³ bằng 2 mũ mấy? Vì sao không phải 2⁵?', en: 'Is (2²)³ equal to 2 to what power? Why not 2⁵?' },
            back: { vi: '(2²)³ = 2²·2²·2² = 2⁶ = 64. Với luỹ thừa của luỹ thừa thì **nhân** mũ, còn 2⁵ là kết quả của 2²·2³.', en: '(2²)³ = 2²·2²·2² = 2⁶ = 64. A power of a power **multiplies** exponents; 2⁵ comes from 2²·2³.' } },
          { id: 'link', front: { vi: 'Quy tắc dấu của phép nhân số hữu tỉ giúp gì khi tính (−2)⁴?', en: 'How does the sign rule for rational multiplication help with (−2)⁴?' },
            back: { vi: 'Luỹ thừa là phép nhân lặp, nên ghép (−2)·(−2) = 4 hai lần rồi nhân: 4·4 = 16.', en: 'A power is repeated multiplication, so pair (−2)·(−2) = 4 twice: 4·4 = 16.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-powers", {
 "figures": {
  "p-paren": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"34\" width=\"222\" height=\"152\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"127\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">(−2/3)²</text><text x=\"127\" y=\"138\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">= (−2/3)·(−2/3)</text><rect x=\"254\" y=\"34\" width=\"130\" height=\"152\" rx=\"12\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"319\" y=\"108\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">−(2/3)²</text><text x=\"319\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">= ?</text></svg>",
   "alt": {
    "vi": "Hai thẻ so sánh (−2/3)² trong khung xanh dương và −(2/3)² trong khung xám.",
    "en": "Two cards comparing (-2/3)² in a blue frame versus -(2/3)² in a grey frame."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"106\" width=\"144\" height=\"74\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"96\" y=\"150\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">(−2)⁶ = 64</text><line x1=\"174\" y1=\"136\" x2=\"217.8\" y2=\"101\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"224,96 220,103.8 215.5,98.2\" fill=\"#ea580c\"/><text x=\"184\" y=\"94\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#ea580c\">× (−2)</text><rect x=\"230\" y=\"42\" width=\"146\" height=\"74\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"303\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">(−2)⁷ = ?</text></svg>",
   "alt": {
    "vi": "Hai bậc thang luỹ thừa: (−2)⁶ = 64 nối bằng mũi tên nhân (−2) sang (−2)⁷ chấm hỏi.",
    "en": "Two power steps from (−2)⁶ = 64 with arrow times (−2) to (−2)⁷ question mark."
   }
  },
  "p-val": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"76\" width=\"84\" height=\"62\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"58\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">−0,5</text><text x=\"112\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">×</text><rect x=\"124\" y=\"76\" width=\"84\" height=\"62\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"166\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">−0,5</text><text x=\"220\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">×</text><rect x=\"232\" y=\"76\" width=\"84\" height=\"62\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"274\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">−0,5</text><text x=\"352\" y=\"115\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">= ?</text></svg>",
   "alt": {
    "vi": "Ba ô vuông nhân nhau (−0,5) × (−0,5) × (−0,5) bằng dấu chấm hỏi.",
    "en": "Three boxes multiplying (-0.5) times (-0.5) times (-0.5) equals question mark."
   }
  },
  "p-order": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"200\" y=\"116\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">(−3)²  ·  (−3)⁴</text><line x1=\"150\" y1=\"160\" x2=\"137.1\" y2=\"134.3\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"134,128 139.9,132.9 134.3,135.7\" fill=\"#2563eb\"/><line x1=\"246\" y1=\"160\" x2=\"257.2\" y2=\"134.4\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"260,128 260.1,135.7 254.3,133.2\" fill=\"#2563eb\"/><text x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">−3</text><line x1=\"176\" y1=\"62\" x2=\"171.7\" y2=\"79.2\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"170,86 168.6,78.4 174.8,80\" fill=\"#ea580c\"/><line x1=\"296\" y1=\"62\" x2=\"300.3\" y2=\"79.2\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"302,86 297.2,80 303.4,78.4\" fill=\"#ea580c\"/><text x=\"236\" y=\"48\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">2 , 4</text></svg>",
   "alt": {
    "vi": "Biểu thức (−3)² · (−3)⁴ với mũi tên chỉ vào cơ số −3 và hai số mũ 2, 4.",
    "en": "Expression (−3)² times (−3)⁴ with arrows pointing to base −3 and exponents 2 and 4."
   }
  },
  "a-bacteria": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"48\" cy=\"110\" r=\"14\" fill=\"#059669\"/><text x=\"48\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">1</text><line x1=\"64\" y1=\"102\" x2=\"106.8\" y2=\"77\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"112,74 108.2,79.4 105.5,74.7\" fill=\"#475569\"/><line x1=\"64\" y1=\"118\" x2=\"106.8\" y2=\"143\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"112,146 105.5,145.3 108.2,140.6\" fill=\"#475569\"/><circle cx=\"132\" cy=\"70\" r=\"14\" fill=\"#059669\"/><circle cx=\"132\" cy=\"150\" r=\"14\" fill=\"#059669\"/><text x=\"132\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">2</text><line x1=\"150\" y1=\"70\" x2=\"194.5\" y2=\"50.4\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"200,48 195.6,52.9 193.4,47.9\" fill=\"#475569\"/><line x1=\"150\" y1=\"76\" x2=\"194.3\" y2=\"90.2\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"200,92 193.5,92.7 195.1,87.6\" fill=\"#475569\"/><line x1=\"150\" y1=\"144\" x2=\"194.3\" y2=\"129.8\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"200,128 195.1,132.4 193.5,127.3\" fill=\"#475569\"/><line x1=\"150\" y1=\"150\" x2=\"194.5\" y2=\"169.6\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"200,172 193.4,172.1 195.6,167.1\" fill=\"#475569\"/><circle cx=\"216\" cy=\"46\" r=\"10\" fill=\"#10b981\"/><circle cx=\"216\" cy=\"94\" r=\"10\" fill=\"#10b981\"/><circle cx=\"216\" cy=\"126\" r=\"10\" fill=\"#10b981\"/><circle cx=\"216\" cy=\"174\" r=\"10\" fill=\"#10b981\"/><text x=\"272\" y=\"116\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#475569\">...</text><rect x=\"306\" y=\"78\" width=\"76\" height=\"64\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"344\" y=\"118\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">?</text><text x=\"48\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">0</text><text x=\"132\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">20</text><text x=\"216\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">40</text><text x=\"344\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">120 min</text></svg>",
   "alt": {
    "vi": "Sơ đồ vi khuẩn phân đôi từ 1 ở 0 phút qua 20, 40 tới 120 phút.",
    "en": "Bacteria doubling diagram: 0 min has 1, 20 min has 2, 40 min has 4 up to 120 min."
   }
  },
  "a-jar": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"74,78 164,78 164,168 74,168\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"74,78 114,44 204,44 164,78\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"164,78 204,44 204,134 164,168\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"119\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">5 cm</text><text x=\"44\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">5 cm</text><text x=\"206\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">5 cm</text><text x=\"314\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">V = ? cm³</text></svg>",
   "alt": {
    "vi": "Hộp sữa hình lập phương xanh nhạt ghi ba cạnh đều 5 cm và nhãn V chấm hỏi.",
    "en": "Light blue cube milk box with all three sides 5 cm and volume V question mark."
   }
  }
 },
 "cards": {
  "def": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"190\" y=\"120\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"700\" fill=\"#2563eb\">a</text><text x=\"222\" y=\"86\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">n</text><line x1=\"124\" y1=\"110\" x2=\"159\" y2=\"110\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"166,110 159,113.2 159,106.9\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Cơ số</text><text class=\"en\" x=\"68\" y=\"121\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Base</text></g><line x1=\"276\" y1=\"76\" x2=\"245\" y2=\"76\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"238,76 245,72.9 245,79.2\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Số mũ</text><text class=\"en\" x=\"332\" y=\"87\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Exponent</text></g><text x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">a · a · ... · a  (n)</text></svg>",
   "alt": {
    "vi": "Biểu thức aⁿ cỡ lớn với mũi tên chỉ cơ số a, số mũ n và tích n thừa số.",
    "en": "Large power aⁿ with arrows naming base a, exponent n, and product of n factors."
   }
  },
  "myth-paren": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"20\" width=\"180\" height=\"180\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"104\" y=\"68\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">(−3)²</text><text x=\"104\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">= (−3)(−3)</text><text x=\"104\" y=\"166\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#059669\">= 9</text><rect x=\"206\" y=\"20\" width=\"180\" height=\"180\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"296\" y=\"68\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">−3²</text><text x=\"296\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">= −(3 · 3)</text><text x=\"296\" y=\"166\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">= −9</text></svg>",
   "alt": {
    "vi": "Chia đôi khung: trái (−3)² bằng 9 trên nền xanh, phải −3² bằng −9 trên nền cam.",
    "en": "Split card: left (-3)² = 9 on blue versus right -3² = -9 on orange."
   }
  },
  "sign-rule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"76\" width=\"126\" height=\"68\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"79\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Cơ số âm</text><text class=\"en\" x=\"79\" y=\"123\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Negative base</text></g><line x1=\"146\" y1=\"96\" x2=\"199.1\" y2=\"64.1\" stroke=\"#059669\" stroke-width=\"3\"/><polygon points=\"206,60 201,67.2 197.3,61\" fill=\"#059669\"/><line x1=\"146\" y1=\"124\" x2=\"199.1\" y2=\"155.9\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"206,160 197.3,159 201,152.8\" fill=\"#dc2626\"/><rect x=\"210\" y=\"24\" width=\"174\" height=\"68\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Mũ chẵn → (+)</text><text class=\"en\" x=\"297\" y=\"71\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Even → (+)</text></g><rect x=\"210\" y=\"126\" width=\"174\" height=\"68\" rx=\"12\" fill=\"#fff1f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Mũ lẻ → (−)</text><text class=\"en\" x=\"297\" y=\"173\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Odd → (-)</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ cơ số âm chia hai nhánh: mũ chẵn ra dương và mũ lẻ ra âm.",
    "en": "Negative base diagram branching to even exponent positive and odd exponent negative."
   }
  },
  "same-base": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"86\" y=\"124\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#2563eb\">a</text><text x=\"106\" y=\"98\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">m</text><text x=\"136\" y=\"120\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">·</text><text x=\"166\" y=\"124\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#2563eb\">a</text><text x=\"186\" y=\"98\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">n</text><text x=\"224\" y=\"120\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">=</text><text x=\"266\" y=\"124\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#2563eb\">a</text><text x=\"308\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">m + n</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"172\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Giữ cơ số, cộng mũ</text><text class=\"en\" x=\"200\" y=\"191\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Keep base, add exponents</text></g></svg>",
   "alt": {
    "vi": "Công thức nhân cùng cơ số aᵐ · aⁿ = aᵐ⁺ⁿ với cơ số xanh và tổng mũ cam.",
    "en": "Same-base product rule aᵐ times aⁿ = aᵐ⁺ⁿ with blue base and orange exponent sum."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Gấp giấy đôi mỗi lần làm độ dày nhân 2. Vì sao gấp 3 lần rồi gấp thêm 2 lần nữa thì độ dày tăng 2⁵ lần chứ không phải 2⁶ lần?",
   "en": "In paper folding (doubling thickness each fold) and multiplying equal-base powers, why do 3 folds followed by 2 more folds multiply thickness by 2⁵ instead of 2⁶?"
  },
  "points": [
   {
    "vi": "Sau 3 lần gấp có 2³ lớp; gấp thêm 2 lần thì nhân thêm 2², tổng là 2³ · 2².",
    "en": "Three folds give 2³ layers; two more folds multiply by 2², giving 2³ · 2²."
   },
   {
    "vi": "Khi nhân hai luỹ thừa cùng cơ số, giữ nguyên cơ số và cộng hai số mũ: 3 + 2 = 5.",
    "en": "When multiplying same-base powers, keep the base and add the exponents: 3 + 2 = 5."
   },
   {
    "vi": "Không nhân hai số mũ (3 · 2 = 6 chỉ dùng cho luỹ thừa của luỹ thừa).",
    "en": "Do not multiply exponents (3 · 2 = 6 is for a power of a power)."
   }
  ],
  "model": {
   "vi": "Sau 3 lần gấp, số lớp giấy là 2³. Gấp thêm 2 lần nữa thì số lớp nhân thêm 2², thành 2³ · 2². Vì hai luỹ thừa cùng cơ số 2, ta giữ nguyên cơ số và cộng số mũ 3 + 2 = 5, được 2⁵ lớp (không nhân 3 với 2).",
   "en": "After 3 folds there are 2³ layers. Two more folds multiply by 2², giving 2³ · 2². With the same base 2, we keep the base and add exponents 3 + 2 = 5 to get 2⁵ layers, not 3 × 2."
  },
  "explain": {
   "vi": "Nhân hai luỹ thừa cùng cơ số thì cộng số mũ vì ta đang nối tiếp các nhóm thừa số giống nhau.",
   "en": "Multiplying powers with the same base adds their exponents because we join groups of identical factors."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"28\" y=\"96\" width=\"110\" height=\"36\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"28\" y1=\"108\" x2=\"138\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><line x1=\"28\" y1=\"120\" x2=\"138\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"83\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">2³ lớp</text><text class=\"en\" x=\"83\" y=\"177\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">2³ layers</text></g><line x1=\"146\" y1=\"114\" x2=\"232\" y2=\"114\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"240,114 232,117.6 232,110.4\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"193\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">+2 lần gấp</text><text class=\"en\" x=\"193\" y=\"79\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">+2 folds</text></g><rect x=\"240\" y=\"68\" width=\"144\" height=\"86\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"312\" y=\"118\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">2³ · 2² = ?</text></svg>",
   "alt": {
    "vi": "Tờ giấy gấp 3 lần ghi 2³ lớp, mũi tên gấp thêm 2 lần sang 2³ · 2² chấm hỏi.",
    "en": "Paper folded 3 times (2³ layers) with arrow fold 2 more times to 2³ · 2² = ?."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
