/* s3-leaf-area - Lá nào to hơn? Đếm ô vuông xăng-ti-mét (Liên môn TNXH 3 Thực vật x Toán 3 Diện tích cm²).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All leaf grid counts and areas (cm²) are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  /* Grade 3 Rule 91: explicit bilingual SVG text with VI >= 22 and EN >= 18 */
  function BI(x, y, vi, en, viSize, color, anchor) {
    var vs = Math.max(22, viSize || 22);
    var es = Math.max(18, vs - 4);
    var a = anchor || 'middle';
    var c = color || INK;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + a + '" font-size="' + vs + '" font-weight="800" fill="' + c + '">' + vi + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + Math.round(vs * 1.14)) + '" text-anchor="' + a + '" font-size="' + es + '" font-weight="700" fill="' + c + '">' + en + '</text>' +
      '</g>';
  }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l14,14 M' + (x + 14) + ',' + y + ' l-14,14" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* ---- Leaves. Shape = numbers in cell (or length) units: base bx, tip tx, midrib y, widest at ax, half width W, curve handles h1..h4. ---- */
  function side(p, s) {   // s = -1 upper edge, 1 lower edge: base -> widest -> tip, two cubic curves
    return [[p.bx, p.y], [p.bx + p.h1x, p.y + s * p.h1y], [p.ax - p.h2, p.y + s * p.W], [p.ax, p.y + s * p.W],
      [p.ax + p.h3, p.y + s * p.W], [p.tx - p.h4x, p.y + s * p.h4y], [p.tx, p.y]];
  }
  function outline(p, ox, oy, k) {
    function pt(q) { return Math.round((ox + q[0] * k) * 100) / 100 + ' ' + Math.round((oy + q[1] * k) * 100) / 100; }
    var u = side(p, -1).map(pt), d = side(p, 1).map(pt);
    return 'M' + u[0] + ' C' + u.slice(1, 4).join(' ') + ' C' + u.slice(4, 7).join(' ') +
      ' C' + [d[5], d[4], d[3]].join(' ') + ' C' + [d[2], d[1], d[0]].join(' ') + ' Z';
  }
  function halfWidth(p, x) {   // half width of the leaf at length x, read from the lower edge
    var q = side(p, 1), best = 9, w = 0;
    [0, 3].forEach(function (i) {
      for (var j = 0; j <= 40; j++) {
        var t = j / 40, v = 1 - t, a = v * v * v, b = 3 * v * v * t, c = 3 * v * t * t, e = t * t * t;
        var X = a * q[i][0] + b * q[i + 1][0] + c * q[i + 2][0] + e * q[i + 3][0];
        if (Math.abs(X - x) < best) { best = Math.abs(X - x); w = a * q[i][1] + b * q[i + 1][1] + c * q[i + 2][1] + e * q[i + 3][1] - p.y; }
      }
    });
    return w;
  }
  /* Stalk (outside the outline), blade, midrib and side veins. */
  function leaf(p, ox, oy, k, fill, stroke, o) {
    o = o || {};
    function X(v) { return ox + v * k; }
    function Y(v) { return oy + v * k; }
    var L = p.tx - p.bx, sw = o.sw || 2.5, s = '';
    s += seg(X(p.bx - (o.stalk || 0.14) * L), Y(p.y), X(p.bx), Y(p.y), stroke, sw + 1.5);
    s += '<path data-outline="' + (o.name || 'leaf') + '" d="' + outline(p, ox, oy, k) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    s += seg(X(p.bx), Y(p.y), X(p.tx - 0.06 * L), Y(p.y), stroke, Math.max(1.2, sw - 1));
    [0.2, 0.4, 0.6].forEach(function (t) {
      var x = p.bx + t * L, x2 = x + 0.13 * L, w = halfWidth(p, x2) * 0.72;
      s += seg(X(x), Y(p.y), X(x2), Y(p.y - w), stroke, 1.2) + seg(X(x), Y(p.y), X(x2), Y(p.y + w), stroke, 1.2);
    });
    return s;
  }
  /* Decorative leaves, length 1 */
  var ALMOND = { bx: 0, tx: 1, y: 0, ax: 0.62, W: 0.31, h1x: 0.2, h1y: 0.07, h2: 0.26, h3: 0.24, h4x: 0.07, h4y: 0.15 };
  var BAMBOO = { bx: 0, tx: 1, y: 0, ax: 0.32, W: 0.031, h1x: 0.03, h1y: 0.025, h2: 0.18, h3: 0.35, h4x: 0.2, h4y: 0.006 };
  var OVAL = { bx: 0, tx: 1, y: 0, ax: 0.47, W: 0.27, h1x: 0.08, h1y: 0.16, h2: 0.22, h3: 0.24, h4x: 0.14, h4y: 0.06 };
  var HEART = { bx: 0.12, tx: 1, y: 0, ax: 0.32, W: 0.37, h1x: -0.2, h1y: 0.34, h2: 0.24, h3: 0.28, h4x: 0.2, h4y: 0.07 };
  var OVATE = { bx: 0, tx: 1, y: 0, ax: 0.36, W: 0.32, h1x: 0.02, h1y: 0.2, h2: 0.17, h3: 0.24, h4x: 0.22, h4y: 0.04 };

  /* Leaves on the grid (cell units). Every colour below is checked against the drawn outline in the lesson test. */
  var RULE_LEAF = { bx: 0.05, tx: 4.9, y: 2, ax: 2.05, W: 1.98, h1x: 0, h1y: 1.2, h2: 0.58, h3: 1.25, h4x: 1.25, h4y: 0.18 };
  var RULE_ROWS = [[0, 1, 1, 0, -1], [1, 2, 2, 1, 0], [1, 2, 2, 1, 0], [0, 1, 1, 0, -1]];
  var POTHOS_LEAF = { bx: 0.38, tx: 5.75, y: 2, ax: 2.63, W: 1.98, h1x: -0.99, h1y: 2.23, h2: 2.13, h3: 2.13, h4x: 1.81, h4y: 0.7 };
  var POTHOS_ROWS = [[1, 2, 2, 1, 0, -1], [1, 2, 2, 2, 1, 0], [1, 2, 2, 2, 1, 0], [1, 2, 2, 1, 0, -1]];

  var CELL = { 2: ['#86efac', GREEN], 1: ['#93c5fd', BLUE], 0: ['#fde68a', ORANGE], '-1': ['#ffffff', '#cbd5e1'] };
  /* Real 1 cm² grid: 2 = full (green), 1 = over half (blue), 0 = under half (yellow), -1 = not touched */
  function drawGrid(ox, oy, k, rows) {
    return rows.map(function (row, r) {
      return row.map(function (v, c) {
        return '<rect data-cell="' + v + '" x="' + (ox + c * k) + '" y="' + (oy + r * k) + '" width="' + k + '" height="' + k + '" fill="' + CELL[v][0] + '" stroke="#64748b" stroke-width="1.2"/>';
      }).join('');
    }).join('');
  }
  function count(rows, v) { return rows.reduce(function (n, r) { return n + r.filter(function (x) { return x === v; }).length; }, 0); }
  function swatch(x, y, v, text) {
    return '<rect x="' + x + '" y="' + y + '" width="44" height="40" rx="6" fill="' + CELL[v][0] + '" stroke="' + CELL[v][1] + '" stroke-width="2"/>' + (text == null ? '' : F(x + 22, y + 28, text, INK, 22));
  }
  function tick(x, y) { return '<path d="M' + x + ',' + (y + 8) + ' l7,8 l13,-17" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* One grid square with a piece of leaf in it: 2 = full, 1 = over half, 0 = under half */
  function piece(x, y, k, v) {
    var b = '<rect x="' + x + '" y="' + y + '" width="' + k + '" height="' + k + '" fill="' + (v === 2 ? '#4ade80' : '#ffffff') + '" stroke="' + INK + '" stroke-width="2.2"/>';
    var h = v === 1 ? [0.35, 0.12, 0.3] : [0.95, 0.62, 0.6];
    if (v === 2) return b;
    return '<rect x="' + x + '" y="' + y + '" width="' + k + '" height="' + k + '" fill="#ffffff"/><path d="M' + r1(x) + ' ' + r1(y + h[0] * k) + ' Q' + r1(x + k / 2) + ' ' + r1(y + h[1] * k) + ' ' + r1(x + k) + ' ' + r1(y + h[2] * k) +
      ' L' + (x + k) + ' ' + (y + k) + ' L' + x + ' ' + (y + k) + ' Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + k + '" height="' + k + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  }
  function sun(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += seg(x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), x + Math.cos(a) * (r + 13), y + Math.sin(a) * (r + 13), '#f59e0b', 3);
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#facc15" stroke="#d97706" stroke-width="2"/>';
  }
  /* Tree crown seen from below: a row of dark green puffs, w wide */
  function crown(x, y, w) {
    var s = '', n = Math.round(w / 26);
    for (var i = 0; i < n; i++) s += '<circle cx="' + r1(x + 17 + i * (w - 34) / (n - 1)) + '" cy="' + (y + (i % 2 ? 24 : 18)) + '" r="17" fill="' + (i % 2 ? '#166534' : '#15803d') + '"/>';
    return s;
  }
  function panel(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>'; }

  /* Hook: both leaves on one table at the same scale (areas 32 : 14); no numbers, the child judges by eye */
  var figHook = card(
    panel(10, 10, 380, 250, '#fef9ee', '#d6b98c') +
    leaf(ALMOND, 52, 80, 144, '#4ade80', GREEN) + BI(292, 74, 'Lá bàng', 'Almond leaf', 24, GREEN) +
    leaf(BAMBOO, 66, 172, 294, '#a3e635', '#4d7c0f', { stalk: 0.06, sw: 2 }) + BI(200, 218, 'Lá tre', 'Bamboo leaf', 24, '#4d7c0f'), 270);

  /* Why 1: count full and over-half squares, skip the rest */
  var picRule = card(
    panel(10, 10, 380, 352, '#ffffff', GREEN) +
    BI(200, 38, '1 ô vuông = 1 cm²', '1 square = 1 cm²', 22, GREEN) +
    drawGrid(100, 78, 40, RULE_ROWS) + leaf(RULE_LEAF, 100, 78, 40, 'rgba(22,101,52,0.10)', '#14532d', { name: 'rule', stalk: 0.1 }) +
    swatch(24, 256, 2, count(RULE_ROWS, 2)) + F(80, 284, '+', INK, 26) + swatch(92, 256, 1, count(RULE_ROWS, 1)) +
    F(144, 284, '= ' + (count(RULE_ROWS, 2) + count(RULE_ROWS, 1)) + ' cm²', INK, 24, 'start') + BI(80, 322, 'Đếm', 'Count', 22, GREEN) +
    swatch(290, 256, 0, count(RULE_ROWS, 0)) + cross(346, 269) + BI(312, 322, 'Bỏ', 'Skip', 22, ORANGE), 372);

  /* Why 2: a shade leaf and a sun leaf at the same scale (assumed 28 and 11 cm²) */
  var picShade = card(
    panel(10, 10, 184, 262, '#d1fae5', GREEN) + crown(12, 12, 180) +
    leaf(OVAL, 40, 124, 134, '#4ade80', GREEN) + F(102, 200, '28 cm²', GREEN, 24) + BI(102, 230, 'Nơi râm', 'In the shade', 22, GREEN) +
    panel(206, 10, 184, 262, '#fef9c3', ORANGE) + sun(352, 48, 15) +
    leaf(OVAL, 262, 124, 84, '#a3e635', '#4d7c0f') + F(298, 200, '11 cm²', ORANGE, 24) + BI(298, 230, 'Nơi nắng gắt', 'In strong sun', 22, ORANGE), 282);

  /* p1: pothos leaf; the key names the colours only, the child counts */
  var picConnect = card(
    panel(10, 10, 380, 334, '#ffffff', GREEN) +
    BI(200, 38, 'Lá trầu bà', 'Pothos leaf', 22, GREEN) +
    drawGrid(80, 78, 40, POTHOS_ROWS) + leaf(POTHOS_LEAF, 80, 78, 40, 'rgba(22,101,52,0.10)', '#14532d', { name: 'pothos', stalk: 0.2 }) +
    [[2, 70, 'Trọn', 'Full', GREEN], [1, 196, 'Quá nửa', 'Half+', BLUE], [0, 322, 'Dưới nửa', 'Under half', ORANGE]].map(function (k) {
      return '<rect x="' + (k[1] - 14) + '" y="254" width="28" height="22" rx="4" fill="' + CELL[k[0]][0] + '" stroke="' + CELL[k[0]][1] + '" stroke-width="2"/>' + BI(k[1], 302, k[2], k[3], 22, k[4]);
    }).join(''), 354);

  /* p2: what each leaf covers, as a small table */
  var picTwoLeaves = card(
    panel(10, 10, 380, 296, '#ffffff', GREEN) +
    leaf(OVAL, 186, 44, 80, '#4ade80', GREEN, { sw: 2 }) + BI(226, 94, 'Lá ổi', 'Guava', 22, GREEN) +
    leaf(OVATE, 300, 44, 72, '#a3e635', '#4d7c0f', { sw: 2 }) + BI(336, 94, 'Lá mận', 'Plum', 22, '#4d7c0f') +
    [[2, 'Trọn', 'Full', 14, 12], [1, 'Quá nửa', 'Half+', 5, 3], [0, 'Dưới nửa', 'Under half', 4, 10]].map(function (k, i) {
      var y = 128 + i * 58;
      return seg(10, y, 390, y, '#cbd5e1', 1.6) + '<rect x="20" y="' + (y + 18) + '" width="22" height="22" rx="4" fill="' + CELL[k[0]][0] + '" stroke="' + CELL[k[0]][1] + '" stroke-width="2"/>' +
        BI(52, y + 26, k[1], k[2], 22, CELL[k[0]][1], 'start') + F(226, y + 38, k[3], INK, 26) + F(336, y + 38, k[4], INK, 26);
    }).join('') + seg(170, 10, 170, 306, '#cbd5e1', 1.6) + seg(282, 10, 282, 306, '#cbd5e1', 1.6), 316);

  /* Apply: three leaves drawn at the same scale (36 : 19 : 15) */
  var figApply = card(
    panel(10, 10, 380, 306, '#ffffff', GREEN) +
    [[HEART, 116, 36, 'Lá môn', 'Taro leaf', '#4ade80', GREEN], [OVAL, 97, 19, 'Lá chanh', 'Lime leaf', '#86efac', '#166534'], [OVATE, 82, 15, 'Lá hoa giấy', 'Paperflower', '#a3e635', '#4d7c0f']].map(function (k, i) {
      var y = 10 + i * 102;
      return (i ? seg(10, y, 390, y, '#cbd5e1', 1.6) : '') + leaf(k[0], 80 - k[1] / 2, y + 51, k[1], k[5], k[6], { sw: 2 }) +
        BI(152, y + 48, k[3], k[4], 22, k[6], 'start') + F(340, y + 59, k[2] + ' cm²', INK, 24);
    }).join(''), 326);

  /* Summary map: four pictures, few words */
  var figMap = card(
    BI(200, 34, 'Đo diện tích lá', 'Measuring leaf area', 24, '#14532d') +
    panel(10, 74, 184, 170, '#ffffff', GREEN) + piece(24, 92, 46, 2) + piece(79, 92, 46, 1) + piece(134, 92, 46, 0) +
    tick(37, 148) + tick(92, 148) + cross(150, 150) + BI(102, 200, 'Ô nào đếm?', 'Which count?', 22, GREEN) +
    panel(206, 74, 184, 170, '#ffffff', BLUE) + piece(268, 94, 60, 2) + F(298, 178, '1 cm', BLUE, 22) + BI(298, 206, '1 ô = 1 cm²', '1 square = 1 cm²', 22, BLUE) +
    panel(10, 256, 184, 170, '#d1fae5', GREEN) + crown(12, 258, 180) + leaf(OVAL, 60, 334, 92, '#4ade80', GREEN) + BI(102, 390, 'Lá nơi râm', 'Shade leaf', 22, GREEN) +
    panel(206, 256, 184, 170, '#ffffff', RED) + leaf(ALMOND, 262, 294, 78, '#4ade80', GREEN, { sw: 2 }) + leaf(BAMBOO, 222, 344, 158, '#a3e635', '#4d7c0f', { stalk: 0.04, sw: 2 }) +
    BI(298, 384, 'Dài mà hẹp', 'Long but narrow', 22, RED), 436);

  /* Key point cards: pictures */
  var kpRule = card(
    [[2, 80, 'Đếm', 'Count', GREEN], [1, 200, 'Đếm', 'Count', GREEN], [0, 320, 'Bỏ', 'Skip', ORANGE]].map(function (k) {
      return piece(k[1] - 38, 18, 76, k[0]) + BI(k[1], 122, k[2], k[3], 22, k[4]);
    }).join(''), 160);
  var kpUnit = card(
    piece(150, 16, 100, 2) + F(200, 74, '1 cm²', INK, 24) + F(200, 142, '1 cm', BLUE, 22) + F(286, 74, '1 cm', BLUE, 22), 160);
  var kpLight = card(
    '<rect x="8" y="8" width="384" height="144" rx="12" fill="#d1fae5"/>' + sun(44, 42, 16) + crown(90, 6, 300) +
    [140, 160, 180].map(function (x) { return seg(x, 52, x + 12, 76, '#f59e0b', 3); }).join('') + leaf(OVAL, 200, 100, 150, '#4ade80', GREEN), 160);
  var kpLong = card(
    leaf(ALMOND, 40, 62, 122, '#4ade80', GREEN) + BI(98, 124, 'To hơn', 'Bigger', 22, GREEN) +
    leaf(BAMBOO, 186, 62, 200, '#a3e635', '#4d7c0f', { stalk: 0.04, sw: 2 }) + BI(288, 124, 'Dài hơn', 'Longer', 22, '#4d7c0f'), 160);

  KL.registerLesson({
    id: 's3-leaf-area',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Chiếc lá có viền cong không phải hình chữ nhật: làm sao đếm ô cm² để biết lá nào to hơn và hứng nhiều nắng hơn?',
      en: 'Leaves have curved edges, not rectangles: how do you count cm² squares to tell which leaf is bigger and catches more light?'
    },

    terms: [
      { vi: 'xăng-ti-mét vuông (cm²)', en: 'square centimetre (cm²)', note: { vi: 'diện tích một ô vuông có cạnh dài 1 cm', en: 'area of a 1 cm by 1 cm square' } },
      { vi: 'ước lượng diện tích', en: 'area estimate', note: { vi: 'đếm ô trọn cộng ô bị che quá nửa, bỏ ô dưới nửa', en: 'counting full squares plus those over half covered' } },
      { vi: 'phiến lá', en: 'leaf blade', note: { vi: 'phần rộng và dẹt của lá', en: 'the flat, wide part of a leaf' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 3 Bài 51: Diện tích, xăng-ti-mét vuông', en: 'Maths 3: area and square centimetres' },
        url: 'https://www.youtube.com/watch?v=sxHoL_dgOtg' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'TNXH 3 Bài 13: Bộ phận của thực vật', en: 'Nature & Society 3: parts of a plant' },
        url: 'https://www.youtube.com/watch?v=4J5vHuBsPig' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 3: Diện tích của một hình (tiết 3)', en: 'Maths 3: area of a shape (part 3)' },
        url: 'https://www.youtube.com/watch?v=C7bRA-be6lg' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đo diện tích lá bằng giấy ô vuông (tiếng Anh)', en: 'Measuring leaf area with grid paper kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('measuring leaf area with square grid paper for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ước lượng diện tích hình cong lớp 3 (tiếng Anh)', en: 'Estimating area of irregular shapes grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('estimating area of irregular shapes grid grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Lan đặt một chiếc lá bàng rộng cạnh một chiếc lá tre dài nhọn. Em của Lan reo: "Lá tre dài hơn hẳn nên lá tre to hơn!"',
          en: 'Lan places a wide almond leaf next to a longer, narrow bamboo leaf. Her brother cheers: "The bamboo leaf is longer, so it is bigger!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Lá bàng rộng nằm cạnh lá tre dài và hẹp.', en: 'A wide almond leaf beside a long, narrow bamboo leaf.' }
        },
        prompt: { vi: 'Theo con, nhận xét của em Lan đúng hay chưa đúng?', en: 'Is Lan’s brother right or not?' },
        options: [
          { text: { vi: 'Chưa đúng, lá bàng có diện tích lớn hơn', en: 'Not right, almond leaf has more area' } },
          { text: { vi: 'Đúng, lá dài hơn luôn có diện tích lớn hơn', en: 'Right, longer leaves always have more area' } },
          { text: { vi: 'Chưa đúng, hai lá có diện tích bằng nhau', en: 'Not right, both leaves have equal area' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Chưa đúng!** Lá tre tuy dài hơn nhưng rất hẹp nên chỉ phủ 14 cm², còn lá bàng rộng phủ tới **32 cm²** (giả sử).',
          en: '**Not right!** The bamboo leaf is longer yet very narrow (14 cm²), while the wider almond leaf covers **32 cm²** (assumed).'
        }
      },

      explore: {
        intro: {
          vi: 'Xem hai chiếc lá trên lưới ô 1 cm² (giả sử), bấm chấm thử các ô rồi hoàn thành hai nhiệm vụ.',
          en: 'Inspect two leaves on the 1 cm² grid (assumed), tap squares to mark them, then complete both tasks.'
        },
        widget: 's3-leaf-area/leaf-grid',
        tasks: [
          { id: 'tap-leaf', auto: true, text: { vi: 'Mở xem cả Lá mít và Lá rau muống trên lưới.', en: 'View both the Jackfruit and Water spinach leaves.' } },
          { id: 'mark-cells', auto: true, text: { vi: 'Bấm đánh dấu ít nhất 3 ô vuông trên lưới.', en: 'Tap to mark at least 3 grid squares.' } },
          { id: 'check-count', auto: true, text: { vi: 'Ước lượng đúng diện tích Lá mít theo luật quá nửa.', en: 'Estimate the Jackfruit leaf area using the half+ rule.' } },
          { id: 'check-compare', auto: true, text: { vi: 'Chọn đúng chiếc lá có diện tích lớn hơn.', en: 'Pick the leaf with the larger area.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đặt lá lên lưới 1 cm² thì đo được cả hình cong. Lá to hay nhỏ tuỳ nơi cây mọc.',
            en: 'A 1 cm² grid measures curved shapes too. Leaf size depends on where a plant grows.'
          } },
          { type: 'chain', title: { vi: 'Quy tắc đếm ô và lá ở bóng râm', en: 'Grid rule and shade leaves' }, items: [
            { svg: picRule, alt: { vi: 'Chiếc lá trên lưới 1 cm²: 4 ô trọn xanh lá, 8 ô quá nửa xanh dương, 6 ô dưới nửa vàng bỏ đi: 4 cộng 8 bằng 12 cm².', en: 'A leaf on a 1 cm² grid: 4 full green, 8 half+ blue, and 6 under-half yellow squares that are skipped: 4 plus 8 equals 12 cm².' },
              text: { vi: 'Tính **ô trọn + ô quá nửa**, bỏ ô dưới nửa để ước lượng.', en: 'Count **full + half+ squares**, skip under-half ones to estimate.' } },
            { svg: picShade, alt: { vi: 'Dưới tán cây có chiếc lá to 28 cm², ngoài nắng gắt có chiếc lá nhỏ 11 cm² (giả sử).', en: 'A big 28 cm² leaf under a tree and a small 11 cm² leaf in strong sun (assumed).' },
              text: { vi: 'Cây ở **bóng râm** và cây **ngoài nắng** có cỡ lá khác nhau.', en: '**Shade plants** and **full-sun plants** grow different leaf sizes.' } }
          ] },
          { type: 'check', question: { id: 's3la-c1', type: 'mcq',
            prompt: { vi: 'Lá được ước lượng 14 cm², có 9 ô trọn và 3 ô dưới nửa. Có mấy ô quá nửa?', en: 'A leaf is estimated at 14 cm². It has 9 full and 3 under-half squares. How many are half+?' },
            options: [
              { text: { vi: '5 ô', en: '5 squares' }, correct: true, feedback: { vi: 'Đúng! 14 − 9 = 5.', en: 'Right! 14 − 9 = 5.' } },
              { text: { vi: '2 ô', en: '2 squares' }, feedback: { vi: 'Con đã trừ cả 3 ô dưới nửa. Các ô đó không được tính vào 14.', en: 'You also took away the 3 under-half squares. They are not part of the 14.' } },
              { text: { vi: '11 ô', en: '11 squares' }, feedback: { vi: 'Con lấy 14 − 3. Phải trừ 9 ô trọn chứ.', en: 'That is 14 − 3. Take away the 9 full squares instead.' } },
              { text: { vi: '8 ô', en: '8 squares' }, feedback: { vi: 'Con đã cộng thêm 3 ô dưới nửa. Quy tắc bỏ các ô đó.', en: 'You added the 3 under-half squares. The rule skips them.' } }
            ],
            explain: { vi: 'Diện tích = ô trọn + ô quá nửa, nên có 14 − 9 = 5 ô quá nửa.', en: 'Area = full + half+ squares, so there are 14 − 9 = 5 half+ squares.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Nhớ nhé:** Đếm ô trên lá cong cho kết quả **ước lượng gần đúng**, giúp so sánh công bằng hai chiếc lá khác dáng.',
            en: '**Remember:** Counting grid squares on a curved leaf gives an **approximate estimate** to compare leaf shapes fairly.'
          } },
          { type: 'check', question: { id: 's3la-c2', type: 'mcq',
            prompt: { vi: 'Vì sao nhiều cây mọc dưới tán râm thường có phiến lá to và mỏng hơn cây ngoài nắng gắt?', en: 'Why do many shade plants have wider, thinner leaves than plants in harsh sun?' },
            options: [
              { text: { vi: 'Để hứng nhiều ánh sáng làm thức ăn', en: 'To catch more sunlight to make food' }, correct: true, feedback: { vi: 'Chính xác! Nơi râm ít nắng nên phiến lá rộng giúp đón nhiều ánh sáng hơn.', en: 'Exactly! Shade has less sun, so a wider blade gathers more light.' } },
              { text: { vi: 'Để đựng được nhiều nước mưa trong lá', en: 'To store lots of rainwater inside' }, feedback: { vi: 'Lá nhận nước từ rễ đưa lên qua thân; lá rộng chủ yếu để đón ánh sáng.', en: 'Roots bring water up; wide leaves mainly gather light.' } },
              { text: { vi: 'Vì bóng râm làm mép lá tự kéo dài', en: 'Because shade stretches the leaf edges' }, feedback: { vi: 'Bóng râm không kéo được mép lá. Lá rộng ra là nhờ cây lớn lên như vậy.', en: 'Shade cannot pull an edge. The plant itself grows the leaf wide.' } },
              { text: { vi: 'Để che cho đất dưới gốc khỏi bị khô', en: 'To keep the soil below from drying' }, feedback: { vi: 'Lá có che đất, nhưng đó không phải lý do lá to ra.', en: 'Leaves may shade soil, but that is not why they grow wide.' } }
            ],
            explain: { vi: 'Lá dùng ánh sáng chế tạo thức ăn, nên cây ở bóng râm thường có lá to mỏng để hứng nhiều ánh sáng hơn.', en: 'Leaves use light to make food, so shade plants grow wider leaves to catch more light.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn hình: đếm ô trọn và ô quá nửa, bỏ ô dưới nửa; 1 ô là 1 cm²; chiếc lá to dưới tán cây; lá tre dài mà hẹp cạnh lá bàng rộng.', en: 'Four pictures: count full and half+ squares, skip under-half ones; 1 square is 1 cm²; a big leaf under a tree; a long narrow bamboo leaf beside a wide almond leaf.' },
          caption: { vi: 'Tóm tắt cách ước lượng diện tích lá bằng lưới cm² và lá ở nơi râm.', en: 'Summary: estimating leaf area on a cm² grid, and leaves in the shade.' }
        },
        keyPoints: [
          { svg: kpRule, alt: { vi: 'Ba ô vuông: ô trọn thì đếm, ô quá nửa thì đếm, ô dưới nửa thì bỏ.', en: 'Three squares: full is counted, half+ is counted, under half is skipped.' },
            text: { vi: 'Đếm ô trọn và ô quá nửa.', en: 'Count full and half+ squares.' } },
          { svg: kpUnit, alt: { vi: 'Một ô vuông cạnh 1 cm, bên trong ghi 1 cm².', en: 'A square with 1 cm sides, marked 1 cm² inside.' },
            text: { vi: 'Diện tích lá đo bằng cm².', en: 'Leaf area uses cm².' } },
          { svg: kpLight, alt: { vi: 'Chiếc lá to dưới tán cây, vài tia nắng lọt xuống.', en: 'A big leaf under a tree with a few sunbeams coming through.' },
            text: { vi: 'Nhiều lá bóng râm to để hứng sáng.', en: 'Many shade leaves grow wide for light.' } },
          { svg: kpLong, alt: { vi: 'Lá bàng rộng ghi “To hơn”, lá tre hẹp ghi “Dài hơn”.', en: 'A wide almond leaf marked “Bigger”, a narrow bamboo leaf marked “Longer”.' },
            text: { vi: 'Lá dài hơn chưa chắc to hơn.', en: 'Longer is not always larger.' } }
        ],
        links: [
          { lesson: 's3-plant-parts', note: { vi: 'Bài Bộ phận của thực vật giải thích cách lá dùng ánh sáng, nước và khí để làm thức ăn.', en: 'Plant parts explains how leaves use light, water, and air to make food.' } },
          { lesson: 'm3-perimeter-area', note: { vi: 'Bài Chu vi và diện tích giúp con phân biệt viền mép (cm) với bề mặt phủ ô (cm²).', en: 'Perimeter and area helps separate edge length (cm) from surface coverage (cm²).' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3la-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
alt: { vi: 'Lá trầu bà trên lưới 4 hàng, xanh lá là ô trọn, xanh dương là ô quá nửa, vàng là ô dưới nửa. Hàng 1 và hàng 4: 1 xanh dương, 2 xanh lá, 1 xanh dương, 1 vàng. Hàng 2 và hàng 3: 1 xanh dương, 3 xanh lá, 1 xanh dương, 1 vàng.', en: 'A pothos leaf on a grid of 4 rows; green is full, blue is half+, yellow is under half. Rows 1 and 4: 1 blue, 2 green, 1 blue, 1 yellow. Rows 2 and 3: 1 blue, 3 green, 1 blue, 1 yellow.' }
            },
            prompt: { vi: 'Kết nối bài Chu vi và diện tích: nhìn lá trầu bà trên lưới 1 cm² (giả sử). Theo quy tắc đếm, lá có diện tích ước lượng bao nhiêu?', en: 'Linking to Perimeter and Area: look at the pothos leaf on the 1 cm² grid (assumed). By the counting rule, what is its estimated area?' },
            options: [
              { text: { vi: '18 cm²', en: '18 cm²' }, correct: true, feedback: { vi: 'Đúng! 10 ô trọn và 8 ô quá nửa.', en: 'Right! 10 full and 8 half+ squares.' } },
              { text: { vi: '22 cm²', en: '22 cm²' }, feedback: { vi: 'Con đã đếm cả 4 ô vàng. Đó là ô dưới nửa, phải bỏ.', en: 'You also counted the 4 yellow squares. They are under half, so skip them.' } },
              { text: { vi: '10 cm²', en: '10 cm²' }, feedback: { vi: 'Đó mới là ô trọn. Con cộng thêm ô quá nửa nữa nhé.', en: 'Those are only the full squares. Add the half+ ones too.' } },
              { text: { vi: '14 cm²', en: '14 cm²' }, feedback: { vi: 'Con cộng nhầm 4 ô dưới nửa thay cho 8 ô quá nửa.', en: 'You added the 4 under-half squares instead of the 8 half+ ones.' } }
            ],
            explain: { vi: '10 + 8 = 18 cm², bỏ 4 ô dưới nửa.', en: '10 + 8 = 18 cm²; skip the 4 under-half squares.' } },

          { id: 's3la-p2', type: 'numeric', kind: 'compute',
            figure: {
              svg: picTwoLeaves,
              alt: { vi: 'Bảng số ô mỗi lá che. Lá ổi: 14 ô trọn, 5 ô quá nửa, 4 ô dưới nửa. Lá mận: 12 ô trọn, 3 ô quá nửa, 10 ô dưới nửa.', en: 'Table of the squares each leaf covers. Guava: 14 full, 5 half+, 4 under half. Plum: 12 full, 3 half+, 10 under half.' }
            },
            prompt: { vi: 'An cần một chiếc lá từ 18 cm² trở lên. Bảng ghi số ô mỗi lá che trên lưới 1 cm² (giả sử). Chiếc lá An chọn được có diện tích ước lượng bao nhiêu cm²?', en: 'An needs a leaf of at least 18 cm². The table shows the squares each leaf covers on a 1 cm² grid (assumed). What is the estimated area, in cm², of the leaf An can use?' },
            answer: 19, tolerance: 0, unit: { vi: 'cm²', en: 'cm²' },
            commonErrors: [
              { value: 23, feedback: { vi: 'Con đếm cả 4 ô dưới nửa của lá ổi rồi. Các ô đó phải bỏ.', en: 'You counted the guava leaf’s 4 under-half squares too. Skip them.' } },
              { value: 14, feedback: { vi: 'Đó mới là ô trọn của lá ổi. Con cộng thêm ô quá nửa nhé.', en: 'Those are only the guava leaf’s full squares. Add its half+ squares.' } },
              { value: 15, feedback: { vi: 'Đó là lá mận, chưa đủ 18 cm².', en: 'That is the plum leaf, less than 18 cm².' } },
              { value: 25, feedback: { vi: 'Con đếm cả 10 ô dưới nửa của lá mận rồi.', en: 'You counted the plum leaf’s 10 under-half squares too.' } }
            ],
            wrongFeedback: { vi: 'Với mỗi lá, con cộng ô trọn với ô quá nửa, rồi xem lá nào đủ 18 cm².', en: 'For each leaf, add full and half+ squares, then see which one reaches 18 cm².' },
            explain: { vi: 'Lá ổi: 14 + 5 = 19 cm², đủ 18 cm². Lá mận: 12 + 3 = 15 cm², chưa đủ.', en: 'Guava: 14 + 5 = 19 cm², enough. Plum: 12 + 3 = 15 cm², not enough.' } },

          { id: 's3la-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Sâu ăn thủng mấy lỗ giữa chiếc lá, viền ngoài vẫn nguyên. Nam nói: "Viền không đổi nên lá hứng nắng như cũ." Nam sai ở đâu?', en: 'Bugs ate holes in the middle of a leaf; its outer edge is whole. Nam says, "Same edge, so it catches the same sunlight." What is Nam’s mistake?' },
            options: [
              { text: { vi: 'Chỗ thủng mất mặt lá nên diện tích giảm', en: 'The holes take away surface, so area drops' }, correct: true, feedback: { vi: 'Đúng! Mặt lá ít đi thì hứng nắng ít đi.', en: 'Right! Less surface catches less sunlight.' } },
              { text: { vi: 'Lá thủng thì không đo diện tích được nữa', en: 'A leaf with holes has no area to measure' }, feedback: { vi: 'Vẫn đếm ô được, chỉ bỏ chỗ thủng.', en: 'You can still count squares; just skip the holes.' } },
              { text: { vi: 'Lá thủng có thêm mép nên diện tích tăng', en: 'The holes add more edge, so area goes up' }, feedback: { vi: 'Thêm mép không làm mặt lá rộng ra.', en: 'More edge does not mean more surface.' } },
              { text: { vi: 'Lá thủng nhẹ đi, còn diện tích giữ nguyên', en: 'The leaf is lighter, but its area is the same' }, feedback: { vi: 'Mất một phần mặt lá thì diện tích cũng giảm.', en: 'Losing part of the surface lowers the area too.' } }
            ],
            explain: { vi: 'Diện tích là phần mặt lá còn lại. Lá thủng có ít mặt lá hơn nên hứng ít nắng hơn.', en: 'Area is the surface that is left. A leaf with holes has less surface, so it catches less sunlight.' } },

          { id: 's3la-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Mặt đất trong chậu mầm cây rộng 42 cm². Lan đặt một lá xoài 25 cm² nằm gọn trong chậu (giả sử). Lan cần phủ thêm bao nhiêu cm² nữa thì kín chậu?', en: 'The soil in a seedling pot covers 42 cm². Lan lays a 25 cm² mango leaf fully inside it (assumed). How many more cm² must Lan cover to hide all the soil?' },
            answer: 17, tolerance: 0, unit: { vi: 'cm²', en: 'cm²' },
            commonErrors: [
              { value: 67, feedback: { vi: 'Con đã cộng. Lá xoài nằm trong chậu rồi, chỉ cần tìm phần đất còn hở.', en: 'You added. The mango leaf is already in the pot; find the soil still showing.' } },
              { value: 27, feedback: { vi: 'Kiểm lại phép trừ có nhớ: 12 − 5 = 7, nhớ 1 vào 2 thành 3, 4 − 3 = 1.', en: 'Check the borrow: 12 − 5 = 7, carry 1 to make 3, then 4 − 3 = 1.' } }
            ],
            wrongFeedback: { vi: 'Lấy diện tích chậu trừ phần lá xoài đã che.', en: 'Take the part the mango leaf covers away from the pot’s area.' },
            explain: { vi: '42 − 25 = 17 (cm²). Còn 17 cm² đất chưa được che.', en: '42 − 25 = 17 cm². There are 17 cm² of soil not covered yet.' } },

          { id: 's3la-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu bạn đếm luôn cả 6 ô chỉ bị mép lá chạm một góc tí xíu (dưới nửa ô), thì kết quả thay đổi thế nào so với khi đếm đúng quy tắc?', en: 'If someone also counts 6 squares barely touched by the leaf edge (under half), how does the result change compared with the counting rule?' },
            options: [
              { text: { vi: 'Tăng thêm 6 ô so với quy tắc đếm', en: '6 more squares than the counting rule' }, correct: true, feedback: { vi: 'Chuẩn! Mỗi ô tính thêm là 1 cm², nên kết quả tăng thêm 6 cm² so với khi làm đúng quy tắc (bỏ ô dưới nửa).', en: 'Right! Each extra square adds 1 cm², so the result is 6 cm² more than with the rule (skip under-half squares).' } },
              { text: { vi: 'Giảm đi 6 ô so với quy tắc đếm', en: '6 fewer squares than the counting rule' }, feedback: { vi: 'Đếm thêm 6 ô thì kết quả tăng lên chứ không giảm đi.', en: 'Counting 6 extra squares makes the result go up, not down.' } },
              { text: { vi: 'Vẫn bằng kết quả theo quy tắc đếm', en: 'Same as the counting rule result' }, feedback: { vi: 'Có thêm 6 ô được cộng vào nên kết quả không thể giữ nguyên.', en: '6 extra squares are added, so the result cannot stay the same.' } },
              { text: { vi: 'Đơn vị sẽ đổi từ cm² sang cm', en: 'The unit changes from cm² to cm' }, feedback: { vi: 'Vẫn là đếm ô vuông nên đơn vị là cm²; chỉ có số ô tăng thêm 6.', en: 'You are still counting squares (cm²); only the count goes up by 6.' } }
            ],
            explain: { vi: 'Đếm luôn 6 ô dưới nửa thì kết quả nhiều hơn 6 ô (6 cm²) so với quy tắc đếm. Quy tắc bỏ ô dưới nửa để bù cho phần trống ở ô quá nửa, giúp mọi người đếm cùng một cách.', en: 'Counting the 6 under-half squares gives 6 squares (6 cm²) more than the counting rule. The rule skips under-half squares to balance the gaps in half+ squares, so everyone counts the same way.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng đo giả sử 3 chiếc lá trong vườn trường trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed school-garden leaf area table above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng đo giả sử có hình ba chiếc lá: lá môn 36 cm², lá chanh 19 cm², lá hoa giấy 15 cm².', en: 'Assumed table with pictures of three leaves: taro 36 cm², lime 19 cm², paperflower 15 cm².' }
        },
        questions: [
          { id: 's3la-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Nhóm con chọn hai chiếc lá lớn nhất trong bảng để ép vào vở. Hai lá phủ tổng cộng bao nhiêu cm²?', en: 'Your group presses the two largest leaves in the table into an album. How many cm² do they cover together?' },
            answer: 55, tolerance: 0, unit: { vi: 'cm²', en: 'cm²' },
            commonErrors: [
              { value: 51, feedback: { vi: '36 + 15 = 51 là cộng với lá hoa giấy; lá chanh là 19 cm².', en: '36 + 15 = 51 used paperflower; lime leaf is 19 cm².' } },
              { value: 45, feedback: { vi: 'Kiểm lại phép cộng có nhớ: 6 + 9 = 15, viết 5 nhớ 1 → 3 + 1 + 1 = 5.', en: 'Check the carry: 6 + 9 = 15, carry 1 → 3 + 1 + 1 = 5.' } }
            ],
            wrongFeedback: { vi: 'Tìm hai số lớn nhất trong bảng rồi cộng lại.', en: 'Find the two largest numbers in the table, then add them.' },
            explain: { vi: 'Lá môn và lá chanh lớn nhất: 36 + 19 = 55 (cm²).', en: 'The taro and lime leaves are the largest: 36 + 19 = 55 cm².' } },

          { id: 's3la-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Trong bảng, lá lớn nhất hơn lá nhỏ nhất bao nhiêu cm²?', en: 'In the table, how many cm² larger is the biggest leaf than the smallest?' },
            answer: 21, tolerance: 0, unit: { vi: 'cm²', en: 'cm²' },
            commonErrors: [
              { value: 51, feedback: { vi: 'So rộng hơn bao nhiêu thì trừ: 36 − 15 = 21 cm².', en: 'Subtract 36 − 15 = 21 cm², do not add.' } },
              { value: 17, feedback: { vi: '36 − 19 = 17 là so với lá chanh; lá hoa giấy là 15 cm².', en: '36 − 19 = 17 compared with lime; paperflower is 15 cm².' } }
            ],
            wrongFeedback: { vi: 'Lấy số lớn nhất trừ số nhỏ nhất trong bảng.', en: 'Take the smallest number in the table away from the largest.' },
            explain: { vi: 'Lá môn hơn lá hoa giấy: 36 − 15 = 21 (cm²).', en: 'Taro minus paperflower: 36 − 15 = 21 cm².' } },

          { id: 's3la-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trên cùng một cây bàng, Mai hái 1 lá ở cành râm phía dưới và 1 lá ở ngọn nhiều nắng. Đếm trên lưới 1 cm²: lá cành râm được 34 cm², lá ngọn nắng được 21 cm² (giả sử). Câu nào đúng với hai lá này?', en: 'On one almond tree, Mai picks 1 leaf from a shaded lower branch and 1 from the sunny top. On a 1 cm² grid: shade leaf 34 cm², sunny leaf 21 cm² (assumed). Which is true for these two leaves?' },
            options: [
              { text: { vi: 'Lá cành râm này phủ nhiều hơn 13 ô', en: 'This shade leaf covers 13 more squares' }, correct: true, feedback: { vi: 'Đúng! 34 − 21 = 13 ô. Đây mới là 2 chiếc lá; muốn nói chung cho cả cây phải đo thêm nhiều lá.', en: 'Right! 34 − 21 = 13 squares. That is just 2 leaves; to say it for the whole tree, measure many more leaves.' } },
              { text: { vi: 'Hai lá cùng cây nên phủ số ô bằng nhau', en: 'Leaves on one tree cover equal squares' }, feedback: { vi: 'Số đo là 34 cm² và 21 cm², không bằng nhau.', en: 'The measurements are 34 cm² and 21 cm², not equal.' } },
              { text: { vi: 'Mọi lá ở chỗ râm đều to hơn lá ngoài nắng', en: 'Every shade leaf is bigger than sunny ones' }, feedback: { vi: 'Mới đo 2 chiếc lá thì chưa nói được cho mọi lá. Nhiều cây có lá chỗ râm to hơn, nhưng không phải lá nào cũng vậy.', en: 'Two leaves cannot prove it for every leaf. Many plants have bigger shade leaves, but not every leaf.' } },
              { text: { vi: 'Lá ngọn nắng này phủ nhiều ô hơn', en: 'This sunny leaf covers more squares' }, feedback: { vi: 'Lá ngọn nắng chỉ 21 cm², ít hơn 34 cm² của lá cành râm.', en: 'The sunny leaf is only 21 cm², less than the shade leaf’s 34 cm².' } }
            ],
            explain: { vi: 'So hai số đo: 34 − 21 = 13 (cm²), nên lá cành râm này phủ nhiều hơn 13 ô. Kết luận chỉ đúng cho hai lá đã đo; nhiều cây có lá chỗ râm rộng hơn để hứng sáng, nhưng phải đo nhiều lá mới nói chung được.', en: 'Compare the two numbers: 34 − 21 = 13 cm², so this shade leaf covers 13 more squares. This is only true for the two leaves measured; many plants grow wider shade leaves to catch light, but you must measure many leaves to say it in general.' } }
        ],
        mission: {
          vi: 'Con hãy nhặt 2 chiếc lá rụng khác loại ngoài sân, đặt lên giấy kẻ ô li (hoặc lưới 1 cm²), đếm ô theo luật quá nửa rồi so xem lá nào lớn hơn bao nhiêu ô nhé.',
          en: 'Pick 2 fallen leaves of different shapes, trace them on grid paper, count using the half+ rule, and find the difference.'
        }
      },

      review: {
        cards: [
          { id: 's3la-r1', front: { vi: 'Khi đặt chiếc lá cong lên lưới ô 1 cm², ta đếm ô theo quy tắc nào?', en: 'What rule estimates a curved leaf on a 1 cm² grid?' },
            back: { vi: 'Đếm mọi ô nằm trọn trong lá cộng các ô bị che quá nửa, bỏ qua ô bị che dưới nửa.', en: 'Count all full squares plus squares over half covered; skip those under half.' } },
          { id: 's3la-r2', front: { vi: 'Vì sao chiếc lá dài hơn chưa chắc đã có diện tích lớn hơn?', en: 'Why is a longer leaf not always larger in area?' },
            back: { vi: 'Vì diện tích phụ thuộc cả chiều dài lẫn bề rộng; lá dài mà hẹp vẫn phủ ít ô cm² hơn lá rộng.', en: 'Area depends on both length and width; a long narrow leaf covers fewer cm² squares.' } },
          { id: 's3la-r3', front: { vi: 'Vì sao nhiều cây mọc trong bóng râm có phiến lá to và mỏng?', en: 'Why do many shade plants have wide, thin leaf blades?' },
            back: { vi: 'Để mở rộng bề mặt hứng ánh sáng giúp lá chế tạo đủ thức ăn cho cây.', en: 'To widen the surface catching sunlight so leaves can make enough food.' } },
          { id: 's3la-r4', front: { vi: 'Trên cùng một cây, lá mọc ở tầng cành râm và lá mọc trên ngọn nắng thường khác nhau thế nào về diện tích?', en: 'On the same tree, how do shaded lower leaves and sunny top leaves differ in area?' },
            back: { vi: 'Ở nhiều cây, lá chỗ râm rộng hơn để đón đủ ánh sáng, nhưng không phải lá nào cũng vậy. Phải đo từng lá, ví dụ 30 cm² và 20 cm² (giả sử), rồi mới so.', en: 'On many plants, shaded leaves are wider to catch enough light, but not every leaf. Measure each leaf, e.g. 30 cm² vs 20 cm² (assumed), before comparing.' } },
          { id: 's3la-r5', front: { vi: 'Lá sen nhỏ 48 cm² và lá khế 22 cm². Muốn biết lá sen lớn hơn bao nhiêu cm², ta tính sao?', en: 'A small lotus leaf is 48 cm² and a starfruit leaf is 22 cm². How do you find the difference?' },
            back: { vi: 'Lấy số lớn trừ số bé: 48 − 22 = 26 cm².', en: 'Subtract the smaller area from the larger: 48 − 22 = 26 cm².' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
