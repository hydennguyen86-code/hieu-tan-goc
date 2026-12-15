/* [Sonnet-B] m3-perimeter-area - Chu vi và diện tích hình chữ nhật (lớp 3). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', ORANGE = '#ea580c', DORANGE = '#c2410c', DPURPLE = '#6d28d9', GREEN = '#15803d';

  /* w × h grid of unit squares; border drawn thick */
  function grid(x, y, cell, w, h, border) {
    var s = '', r, c;
    for (r = 0; r < h; r++) for (c = 0; c < w; c++) s += '<rect x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2"/>';
    if (border) s += '<rect x="' + x + '" y="' + y + '" width="' + (w * cell) + '" height="' + (h * cell) + '" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-linejoin="round"/>';
    return s;
  }
  function arrow(id, color) { return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>'; }

  /* Figure 1: an ant walks once around a 4 × 3 rectangle */
  var figBorder = '<svg viewBox="0 0 400 370" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="370" rx="16" fill="#f8fafc"/>' + arrow('pa-a', DORANGE) +
    grid(80, 52, 46, 4, 3, true) +
    '<path d="M80,52 L264,52 L264,190 L80,190 L80,82" fill="none" stroke="' + DORANGE + '" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round" marker-end="url(#pa-a)"/>' +
    '<g transform="translate(136 52)"><g stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"><line x1="-8" y1="0" x2="-14" y2="-9"/><line x1="0" y1="0" x2="-2" y2="-10"/><line x1="6" y1="0" x2="10" y2="-9"/><line x1="-8" y1="0" x2="-14" y2="9"/><line x1="0" y1="0" x2="-2" y2="10"/><line x1="6" y1="0" x2="10" y2="9"/><line x1="16" y1="-3" x2="22" y2="-9"/><line x1="16" y1="3" x2="22" y2="9"/></g>' +
    '<ellipse cx="-12" cy="0" rx="11" ry="7" fill="#1e293b"/><ellipse cx="3" cy="0" rx="6" ry="5" fill="#1e293b"/><circle cx="13" cy="0" r="5.5" fill="#1e293b"/></g>' +
    T(172, 34, '4 cm', '4 cm', { size: 22, weight: 800, fill: DORANGE }) + T(312, 128, '3 cm', '3 cm', { size: 22, weight: 800, fill: DORANGE }) +
    T(200, 232, 'Kiến bò một vòng:', 'The ant walks once round:', { size: 22, weight: 800, fill: INK }) +
    T(200, 286, '4 + 3 + 4 + 3 = 14 cm', '4 + 3 + 4 + 3 = 14 cm', { size: 24, weight: 800, fill: DORANGE }) +
    T(200, 326, 'Đó là chu vi', 'That is the perimeter', { size: 22, weight: 700, fill: INK }) +
    '</svg>';

  /* Figure 3: three gardens with the same 12 cm border */
  var figSame = '<svg viewBox="0 0 400 412" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="412" rx="16" fill="#f8fafc"/>' +
    grid(24, 26, 28, 5, 1, true) + T(276, 42, '5 × 1', '5 × 1', { size: 22, weight: 800, fill: INK }) + T(276, 70, 'Diện tích 5 cm²', 'Area 5 cm²', { size: 22, weight: 700, fill: DPURPLE }) +
    grid(24, 114, 28, 4, 2, true) + T(276, 134, '4 × 2', '4 × 2', { size: 22, weight: 800, fill: INK }) + T(276, 162, 'Diện tích 8 cm²', 'Area 8 cm²', { size: 22, weight: 700, fill: DPURPLE }) +
    grid(24, 206, 28, 3, 3, true) + T(276, 236, '3 × 3', '3 × 3', { size: 22, weight: 800, fill: INK }) + T(276, 264, 'Diện tích 9 cm²', 'Area 9 cm²', { size: 22, weight: 700, fill: DPURPLE }) +
    T(200, 326, 'Cả ba đều có chu vi 12 cm', 'All three have a 12 cm perimeter', { size: 22, weight: 800, fill: DORANGE }) +
    T(200, 376, 'mà diện tích khác nhau', 'but their areas differ', { size: 22, weight: 700, fill: INK }) +
    '</svg>';

  /* Open-source ideas, batch 2 (IM K-5 grade 3, idea only): same area, different perimeter */
  function tiles(x, y, cell, w, h, fill, line) {
    var s = '', r, c;
    for (r = 0; r < h; r++) for (c = 0; c < w; c++) s += '<rect x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + fill + '" stroke="' + line + '" stroke-width="1.5"/>';
    return s + '<rect x="' + x + '" y="' + y + '" width="' + (w * cell) + '" height="' + (h * cell) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-linejoin="round"/>';
  }
  var picSameArea = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>' +
    tiles(36, 30, 22, 6, 2, '#fef3c7', '#d97706') + T(290, 54, '12 ô · CV 16', '12 sq · P 16', { size: 22, weight: 800, fill: DORANGE }) +
    tiles(58, 124, 22, 4, 3, '#fef3c7', '#d97706') + T(290, 154, '12 ô · CV 14', '12 sq · P 14', { size: 22, weight: 800, fill: DORANGE }) +
    '</svg>';
  var picCardboard = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>' +
    tiles(24, 56, 26, 6, 2, '#fef3c7', '#d97706') + T(102, 160, 'Tấm A (2×6 cm)', 'Sheet A (2×6 cm)', { size: 22, weight: 800, fill: INK }) +
    tiles(256, 30, 26, 4, 3, '#fef3c7', '#d97706') + T(308, 160, 'Tấm B (3×4 cm)', 'Sheet B (3×4 cm)', { size: 22, weight: 800, fill: INK }) +
    '</svg>';

  /* Figure 5: garden fence */
  var figGarden = '<svg viewBox="0 0 400 380" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="380" rx="16" fill="#f8fafc"/>' +
    T(200, 32, '12 m hàng rào mỗi vườn', '12 m of fence each', { size: 22, weight: 700, fill: DORANGE }) +
    '<rect x="75" y="78" width="250" height="50" fill="#bbf7d0" stroke="#92400e" stroke-width="6" stroke-dasharray="14 6"/>' + T(200, 158, 'Vườn A: 5 m × 1 m', 'Garden A: 5 m × 1 m', { size: 22, weight: 800, fill: INK }) +
    '<rect x="135" y="206" width="130" height="114" fill="#bbf7d0" stroke="#92400e" stroke-width="6" stroke-dasharray="14 6"/>' + T(200, 348, 'Vườn B: 3 m × 3 m', 'Garden B: 3 m × 3 m', { size: 22, weight: 800, fill: INK }) +
    '</svg>';

  /* ---------- Picture-first kit (grade 3 reads little): big shapes, numbers, at most a few words ---------- */
  var BLUE = '#2563eb', RED = '#dc2626', LGREEN = '#bbf7d0';
  function pic(inner) { return '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  /* w × h unit squares; fill(r, c) picks a colour per square (default light purple) */
  function cells(x, y, cell, w, h, fill) {
    var s = '', r, c;
    for (r = 0; r < h; r++) for (c = 0; c < w; c++) {
      var f = fill ? fill(r, c) : '#ddd6fe';
      s += '<rect x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + f + '" stroke="' + (f === LGREEN ? GREEN : PURPLE) + '" stroke-width="2"/>';
    }
    return s;
  }
  function edge(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + ORANGE + '" stroke-width="6" stroke-linejoin="round"/>'; }
  /* a square that was taken away: red dashed outline */
  function ghost(x, y, cell) { return '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" fill="#fff" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 4"/>'; }
  function line(x1, y1, x2, y2, color, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 8) + '" stroke-linecap="round"/>'; }
  function arr(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function ant(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><g stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"><line x1="-8" y1="0" x2="-14" y2="-9"/><line x1="0" y1="0" x2="-2" y2="-10"/><line x1="6" y1="0" x2="10" y2="-9"/><line x1="-8" y1="0" x2="-14" y2="9"/><line x1="0" y1="0" x2="-2" y2="10"/><line x1="6" y1="0" x2="10" y2="9"/><line x1="16" y1="-3" x2="22" y2="-9"/><line x1="16" y1="3" x2="22" y2="9"/></g>' +
      '<ellipse cx="-12" cy="0" rx="11" ry="7" fill="#1e293b"/><ellipse cx="3" cy="0" rx="6" ry="5" fill="#1e293b"/><circle cx="13" cy="0" r="5.5" fill="#1e293b"/></g>';
  }
  function badge(x, y, n) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#fff7ed" stroke="' + DORANGE + '" stroke-width="2.5"/>' + T(x, y + 8, n, n, { size: 22, weight: 800, fill: DORANGE }); }
  var BIGO = { size: 30, weight: 800, fill: DORANGE }, BIGP = { size: 30, weight: 800, fill: DPURPLE };

  /* Perimeter chain: the ant walks round a 4 × 3 rectangle and passes 4 sides */
  var picWalk = pic(cells(40, 40, 36, 4, 3) + edge(40, 40, 144, 108) +
    '<path d="M40,40 L184,40 L184,148 L40,148 L40,112" fill="none" stroke="' + DORANGE + '" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>' + arr(40, 112, 40, 78, DORANGE) +
    ant(80, 40) + badge(130, 20, '1') + badge(206, 94, '2') + badge(112, 170, '3') + badge(18, 94, '4') +
    T(305, 92, '4 cạnh', '4 sides', BIGO) + T(305, 168, '1 vòng', '1 lap', { size: 26, weight: 800, fill: INK }));
  /* 2 equal long sides (orange) and 2 equal short sides (blue) */
  var picPairs = pic('<rect x="110" y="55" width="180" height="135" fill="#fff7ed"/>' +
    line(110, 55, 290, 55, ORANGE) + line(110, 190, 290, 190, ORANGE) + line(110, 55, 110, 190, BLUE) + line(290, 55, 290, 190, BLUE) +
    T(200, 40, '4 cm', '4 cm', { size: 22, weight: 800, fill: DORANGE }) + T(200, 216, '4 cm', '4 cm', { size: 22, weight: 800, fill: DORANGE }) +
    T(68, 130, '3 cm', '3 cm', { size: 22, weight: 800, fill: BLUE }) + T(332, 130, '3 cm', '3 cm', { size: 22, weight: 800, fill: BLUE }), 232);
  /* the 4 sides laid in a row: 4 + 3 + 4 + 3 = (4 + 3) × 2 (unit = 24 px) */
  var picSum = pic(line(36, 62, 124, 62, ORANGE, 14) + line(132, 62, 196, 62, BLUE, 14) + line(204, 62, 292, 62, ORANGE, 14) + line(300, 62, 364, 62, BLUE, 14) +
    T(80, 40, '4', '4', { size: 22, weight: 800, fill: DORANGE }) + T(164, 40, '3', '3', { size: 22, weight: 800, fill: BLUE }) +
    T(248, 40, '4', '4', { size: 22, weight: 800, fill: DORANGE }) + T(332, 40, '3', '3', { size: 22, weight: 800, fill: BLUE }) +
    T(200, 128, '(4 + 3) × 2', '(4 + 3) × 2', BIGO) + T(200, 186, '= 14 cm', '= 14 cm', { size: 34, weight: 800, fill: DORANGE }));
  /* the border opened into a straight line on a ruler: 14 cm long */
  var picUnroll = (function () {
    var s = line(32, 56, 128, 56, ORANGE, 10) + line(128, 56, 200, 56, BLUE, 10) + line(200, 56, 296, 56, ORANGE, 10) + line(296, 56, 368, 56, BLUE, 10);
    s += '<rect x="20" y="72" width="360" height="50" rx="6" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/>';
    for (var i = 0; i <= 14; i++) s += '<line x1="' + (32 + i * 24) + '" y1="72" x2="' + (32 + i * 24) + '" y2="' + (i % 7 === 0 ? 96 : 86) + '" stroke="#a16207" stroke-width="2"/>';
    s += T(36, 118, '0', '0', { size: 22, weight: 800, fill: '#a16207' }) + T(360, 118, '14', '14', { size: 22, weight: 800, fill: '#a16207' });
    return pic(s + T(200, 168, 'dài 14 cm', '14 cm long', { size: 32, weight: 800, fill: DORANGE }));
  })();

  /* Area chain: cover with 1 cm squares, count, see rows, multiply */
  var picUnit = pic('<rect x="58" y="64" width="44" height="44" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
    T(80, 146, '1 cm²', '1 cm²', { size: 26, weight: 800, fill: DPURPLE }) + arr(128, 86, 178, 86) +
    cells(200, 20, 44, 4, 3, function (r, c) { return r * 4 + c < 5 ? '#ddd6fe' : '#ffffff'; }) +
    '<circle cx="310" cy="108" r="22" fill="#fff"/>' + T(310, 122, '?', '?', { size: 38, weight: 800, fill: MUTED }) +
    T(288, 184, 'phủ kín', 'cover it all', { size: 22, weight: 800, fill: INK }));
  var picCount = pic(cells(30, 22, 44, 4, 3) +
    '<g font-size="22" font-weight="800" fill="' + DPURPLE + '" text-anchor="middle">' + [0, 1, 2].map(function (r) { return [0, 1, 2, 3].map(function (c) { return '<text x="' + (52 + c * 44) + '" y="' + (52 + r * 44) + '" font-size="22">' + (r * 4 + c + 1) + '</text>'; }).join(''); }).join('') + '</g>' +
    T(305, 90, '12 ô', '12 squares', { size: 34, weight: 800, fill: DPURPLE }) + T(305, 170, 'đếm lâu!', 'slow to count!', { size: 22, weight: 800, fill: MUTED }));
  var picRowsArea = pic(cells(30, 18, 44, 4, 3) +
    [0, 1, 2].map(function (r) { return [0, 1, 2, 3].map(function (c) { return '<circle cx="' + (52 + c * 44) + '" cy="' + (40 + r * 44) + '" r="9" fill="' + PURPLE + '"/>'; }).join('') + T(222, 48 + r * 44, '4', '4', { size: 24, weight: 800, fill: DPURPLE }); }).join('') +
    T(115, 196, '4 + 4 + 4', '4 + 4 + 4', { size: 26, weight: 800, fill: INK }) +
    T(315, 92, '3 hàng', '3 rows', BIGP) + T(315, 168, 'mỗi hàng 4', '4 in each', { size: 22, weight: 800, fill: INK }));
  var picAreaMul = pic(cells(72, 50, 36, 4, 3) + T(144, 38, '4 cm', '4 cm', { size: 22, weight: 800, fill: INK }) + T(36, 110, '3 cm', '3 cm', { size: 22, weight: 800, fill: INK }) +
    T(300, 98, '4 × 3 = 12', '4 × 3 = 12', BIGP) + T(300, 160, '12 cm²', '12 cm²', { size: 36, weight: 800, fill: DPURPLE }));

  /* Same 12 cm rope: length + width = 6, then squarer shapes hold more squares */
  var picRope = pic(line(44, 50, 196, 50, ORANGE, 10) + line(204, 50, 356, 50, ORANGE, 10) + T(200, 30, '12 cm', '12 cm', { size: 22, weight: 800, fill: DORANGE }) +
    T(120, 84, '6', '6', { size: 24, weight: 800, fill: DORANGE }) + T(280, 84, '6', '6', { size: 24, weight: 800, fill: DORANGE }) +
    cells(40, 118, 36, 5, 1) + edge(40, 118, 180, 36) + T(130, 186, '5', '5', { size: 22, weight: 800, fill: INK }) + T(238, 144, '1', '1', { size: 22, weight: 800, fill: INK }) +
    T(320, 146, '5 + 1 = 6', '5 + 1 = 6', { size: 26, weight: 800, fill: DORANGE }));
  var pic51 = pic(cells(60, 36, 56, 5, 1) + edge(60, 36, 280, 56) +
    '<g font-size="22" font-weight="800" fill="' + DPURPLE + '" text-anchor="middle">' + [1, 2, 3, 4, 5].map(function (n) { return '<text x="' + (32 + n * 56) + '" y="' + 72 + '" font-size="22">' + n + '</text>'; }).join('') + '</g>' +
    T(200, 145, '5 × 1 = 5', '5 × 1 = 5', BIGP) + T(200, 186, '1 hàng', '1 row', { size: 22, weight: 800, fill: INK }));
  var picStep1 = pic(cells(20, 70, 30, 4, 1) + ghost(140, 70, 30) + '<path d="M146,76 l18,18 M164,76 l-18,18" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' +
    arr(184, 85, 222, 85) + cells(240, 55, 30, 4, 2, function (r) { return r ? LGREEN : '#ddd6fe'; }) +
    T(95, 145, '5 × 1', '5 × 1', { size: 26, weight: 800, fill: INK }) + T(300, 145, '4 × 2', '4 × 2', { size: 26, weight: 800, fill: INK }) +
    T(200, 186, 'dài −1, rộng +1', 'length −1, width +1', { size: 22, weight: 800, fill: MUTED }));
  var picStep2 = pic(cells(80, 24, 40, 4, 2, function (r) { return r ? LGREEN : '#ddd6fe'; }) + ghost(240, 24, 40) +
    T(260, 52, '−1', '−1', { size: 22, weight: 800, fill: RED }) + T(268, 92, '+4', '+4', { size: 24, weight: 800, fill: GREEN }) +
    T(200, 152, '5 − 1 + 4 = 8', '5 − 1 + 4 = 8', BIGP) + T(200, 198, '8 > 5', '8 > 5', { size: 26, weight: 800, fill: GREEN }));
  var picStep3 = pic(cells(110, 14, 36, 3, 3, function (r) { return r === 2 ? LGREEN : '#ddd6fe'; }) + ghost(218, 14, 36) + ghost(218, 50, 36) +
    T(236, 40, '−1', '−1', { size: 22, weight: 800, fill: RED }) + T(236, 76, '−1', '−1', { size: 22, weight: 800, fill: RED }) +
    T(244, 110, '+3', '+3', { size: 24, weight: 800, fill: GREEN }) +
    T(200, 160, '8 − 2 + 3 = 9', '8 − 2 + 3 = 9', BIGP) + T(200, 202, '9 > 8', '9 > 8', { size: 26, weight: 800, fill: GREEN }));
  /* all four shapes with a 12 cm border, bottoms lined up (unit = 16 px) */
  var picAll = pic([[5, 1, 5, 55], [4, 2, 8, 150], [3, 3, 9, 250], [2, 4, 8, 345]].map(function (d) {
    var w = d[0] * 16, h = d[1] * 16, x = d[3] - w / 2, y = 112 - h, best = d[2] === 9;
    return cells(x, y, 16, d[0], d[1]) + edge(x, y, w, h).replace('stroke-width="6"', 'stroke-width="4"') +
      T(d[3], 142, d[0] + ' × ' + d[1], d[0] + ' × ' + d[1], { size: 22, weight: 800, fill: INK }) +
      (best ? '<circle cx="' + d[3] + '" cy="178" r="22" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' : '') +
      T(d[3], 188, String(d[2]), String(d[2]), { size: 28, weight: 800, fill: best ? GREEN : DPURPLE });
  }).join(''));

  /* cm is a length, cm² is a square */
  var picUnits = pic(line(70, 104, 130, 104, ORANGE, 8) + line(70, 92, 70, 116, ORANGE, 4) + line(130, 92, 130, 116, ORANGE, 4) +
    T(100, 72, '1 cm', '1 cm', { size: 28, weight: 800, fill: DORANGE }) + T(100, 160, 'độ dài', 'a length', { size: 24, weight: 800, fill: INK }) +
    T(200, 116, '≠', '≠', { size: 44, weight: 800, fill: RED }) +
    '<rect x="266" y="52" width="68" height="68" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="3"/>' + T(300, 94, '1 cm²', '1 cm²', { size: 22, weight: 800, fill: DPURPLE }) +
    T(300, 160, 'ô vuông', 'a square', { size: 24, weight: 800, fill: INK }));
  /* a square: 4 equal sides of 3 cm */
  var picSquare = pic(cells(68, 50, 36, 3, 3) + edge(68, 50, 108, 108) +
    T(122, 36, '3 cm', '3 cm', { size: 22, weight: 800, fill: DORANGE }) + T(122, 186, '3 cm', '3 cm', { size: 22, weight: 800, fill: DORANGE }) +
    T(34, 112, '3 cm', '3 cm', { size: 22, weight: 800, fill: DORANGE }) + T(210, 112, '3 cm', '3 cm', { size: 22, weight: 800, fill: DORANGE }) +
    T(316, 92, '3 × 4 = 12 cm', '3 × 4 = 12 cm', { size: 22, weight: 800, fill: DORANGE }) + T(316, 148, '3 × 3 = 9 cm²', '3 × 3 = 9 cm²', { size: 22, weight: 800, fill: DPURPLE }));
  /* same 12 cm border, different areas */
  var picCompare = pic(cells(30, 75, 30, 5, 1) + edge(30, 75, 150, 30) + cells(250, 45, 30, 3, 3) + edge(250, 45, 90, 90) +
    T(105, 160, '12 cm', '12 cm', { size: 22, weight: 800, fill: DORANGE }) + T(295, 160, '12 cm', '12 cm', { size: 22, weight: 800, fill: DORANGE }) +
    T(105, 202, '5 cm²', '5 cm²', { size: 26, weight: 800, fill: DPURPLE }) + T(295, 202, '9 cm²', '9 cm²', { size: 26, weight: 800, fill: GREEN }) +
    T(200, 202, '<', '<', { size: 28, weight: 800, fill: INK }));

  /* Summary map: the whole lesson in four pictures around a rectangle */
  var figMapPic = (function () {
    function cell(x, y, inner, title, sum, stroke, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="368" height="240" rx="20" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 184, y + 150, title[0], title[1], { size: 22, weight: 800, fill: INK }) + T(x + 184, y + 206, Array.isArray(sum) ? sum[0] : sum, Array.isArray(sum) ? sum[1] : sum, { size: 22, weight: 800, fill: ink });
    }
    var s = '<svg viewBox="0 0 400 1092" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1092" fill="#f8fafc"/>';
    s += '<circle cx="200" cy="40" r="27" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      '<rect x="186" y="30" width="28" height="20" fill="#ddd6fe" stroke="' + ORANGE + '" stroke-width="5"/>';
    s += cell(16, 80, cells(140, 100, 30, 4, 3, function () { return '#fff7ed'; }) + edge(140, 100, 120, 90) + ant(167, 100),
      ['CHU VI: quanh viền', 'PERIMETER: round the edge'], '(4 + 3) × 2 = 14 cm', ORANGE, DORANGE);
    s += cell(16, 336, cells(140, 356, 30, 4, 3), ['DIỆN TÍCH: đếm ô', 'AREA: count squares'], '4 × 3 = 12 cm²', PURPLE, DPURPLE);
    s += cell(16, 592, cells(64, 667, 24, 5, 1) + edge(64, 667, 120, 24) + cells(244, 632, 24, 3, 3) + edge(244, 632, 72, 72),
      ['Cùng chu vi 12 cm', 'Same perimeter: 12 cm'], '5 cm² < 9 cm²', MUTED, DPURPLE);
    s += cell(16, 848, cells(161, 876, 24, 3, 3) + edge(161, 876, 72, 72) +
      T(197, 870, '3', '3', { size: 22, weight: 800, fill: DORANGE }) + T(197, 974, '3', '3', { size: 22, weight: 800, fill: DORANGE }) +
      T(143, 920, '3', '3', { size: 22, weight: 800, fill: DORANGE }) + T(251, 920, '3', '3', { size: 22, weight: 800, fill: DORANGE }),
      ['HÌNH VUÔNG', 'SQUARE'], ['4 cạnh bằng nhau', '4 equal sides'], MUTED, DORANGE);
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function drawTrial(rows) {
    var cells = [];
    for (var row = 0; row < rows; row++) {
      for (var col = 0; col < 4; col++) {
        cells.push(KL.svg.el('rect', { x: 42 + col * 28, y: 5 + row * 28, width: 28, height: 28,
          fill: '#ffe5a8', stroke: '#bc852c' }));
      }
    }
    cells.push(KL.svg.el('rect', { x: 42, y: 5, width: 112, height: rows * 28,
      stroke: '#087660', 'stroke-width': 4, fill: 'none' }));
    return KL.explorations.picture(196, 10 + rows * 28, q(rows + ' hàng, mỗi hàng 4 ô vuông.', rows + ' rows of 4 unit squares.'), cells);
  }

  KL.registerLesson({
    id: 'm3-perimeter-area',
    exploration: {
      base: q('Tấm bìa dài 4 cm, rộng 2 cm. Mỗi ô có cạnh 1 cm.', 'A card is 4 cm by 2 cm. Each square has sides of 1 cm.'),
      draw: drawTrial, start: 2, first: 4,
      predict: q('Nếu rộng 4 cm, tấm bìa có hình gì?', 'If the width is 4 cm, what shape is the card?'),
      guesses: [q('Hình vuông', 'A square'), q('Hình tam giác', 'A triangle')], correct: 0,
      control: q('Giữ chiều dài 4 cm. Chọn chiều rộng.', 'Keep the length at 4 cm. Choose the width.'),
      choices: ['1 cm', '2 cm', '3 cm', '4 cm'], values: [1, 2, 3, 4],
      explain: function (n) {
        return [
          n === 4 ? q('Bốn cạnh bằng nhau, bốn góc vuông. Đây là hình vuông!', 'Four equal sides and four right angles make a square!') :
            q('Hình chữ nhật có hai cạnh kề dài khác nhau.', 'The rectangle has adjacent sides of different lengths.'),
          q('Viền xanh dài', 'Green border length'), '(4 + ' + n + ') × 2 = ' + (4 + n) * 2 + ' cm',
          q('Diện tích phần vàng', 'Yellow area'), '4 × ' + n + ' = ' + 4 * n + ' cm²'
        ];
      },
      transfer: q('Dán dây quanh tấm bìa 5 cm × 3 cm. Cần bao nhiêu dây?', 'How much ribbon goes around a 5 cm × 3 cm card?'),
      answers: ['15 cm', '16 cm'], solution: 1,
      hint: q('Cộng độ dài cả bốn cạnh.', 'Add all four side lengths.'),
      proof: '5 + 3 + 5 + 3 = 16 cm'
    },
    version: 9,
    minutes: 20,
    summary: q('Hai mảnh vườn cùng dùng 12 m hàng rào, mảnh nào trồng được nhiều rau hơn? Chu vi và diện tích khác nhau thế nào?', 'Two gardens use 12 m of fence each. Which grows more veggies? How do perimeter and area differ?'),

    terms: [
      { vi: 'chu vi', en: 'perimeter', note: q('độ dài đường bao quanh hình', 'the length around a shape') },
      { vi: 'diện tích', en: 'area', note: q('số ô vuông 1 cm² phủ kín hình', 'the number of 1 cm² squares that cover a shape') },
      { vi: 'hình chữ nhật', en: 'rectangle' },
      { vi: 'hình vuông', en: 'square', note: q('hình chữ nhật có 4 cạnh bằng nhau', 'a rectangle with 4 equal sides') },
      { vi: 'chiều dài, chiều rộng', en: 'length, width' },
      { vi: 'xăng-ti-mét (cm)', en: 'centimetre (cm)', note: q('đo độ dài', 'measures length') },
      { vi: 'xăng-ti-mét vuông (cm²)', en: 'square centimetre (cm²)', note: q('đơn vị đo diện tích, là một ô vuông cạnh 1 cm', 'measures area: a square with sides of 1 cm') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhà Giang Gấm', verified: '2026-11-30',
        title: { vi: 'Chu vi và diện tích hình chữ nhật', en: 'Rectangle perimeter and area' },
        url: 'https://www.youtube.com/watch?v=wEXIODp95Lk' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Chu vi và diện tích', en: 'Perimeter and area' },
        url: 'https://www.youtube.com/watch?v=nLY2bzRfQyo' }
    ],

    steps: {
      hook: {
        scenario: q('Bác nông dân rào hai mảnh vườn hình chữ nhật. Mỗi mảnh dùng 12 m hàng rào. Mảnh A dài 5 m, rộng 1 m. Mảnh B dài 3 m, rộng 3 m.', 'A farmer fences two rectangular gardens. Each one uses 12 m of fence. Garden A is 5 m long and 1 m wide. Garden B is 3 m long and 3 m wide.'),
        prompt: q('Mảnh nào có chỗ trồng rau rộng hơn?', 'Which garden has more growing space?'),
        options: [
          { text: q('Mảnh A, vì nó dài hơn', 'Garden A, because it is longer') },
          { text: q('Mảnh B', 'Garden B') },
          { text: q('Như nhau, vì cùng 12 m hàng rào', 'The same, because both use 12 m of fence') }
        ],
        answer: 1,
        reveal: q('Mảnh B rộng hơn. Hàng rào dài bằng nhau, mà chỗ trồng rau khác nhau.\nHàng rào là chu vi. Chỗ trồng rau là diện tích.', 'Garden B has more space. The fences are the same length, but the growing space is not.\nThe fence is the perimeter. The growing space is the area.')
      },

      explore: {
        intro: q('Kéo **chấm cam** ở góc để đổi hình. Mỗi ô là 1 cm × 1 cm. **Đường cam** là chu vi. **Ô tím** là diện tích.', 'Drag the **orange dot** in the corner to change the shape. Each square is 1 cm × 1 cm. The **orange line** is the perimeter. The **purple squares** are the area.'),
        widget: 'm3-perimeter-area/rect-lab',
        tasks: [
          { id: 'area', auto: true, text: q('Kéo ra một hình chữ nhật có ít nhất 6 ô tím. Đếm ô tím rồi so với phép nhân dài × rộng.', 'Make a rectangle with at least 6 purple squares. Count them and compare with length × width.') },
          { id: 'square', auto: true, text: q('Kéo thành một hình vuông (dài bằng rộng, ít nhất 2 cm). Chu vi của nó là mấy?', 'Make a square (length equals width, at least 2 cm). What is its perimeter?') },
          { id: 'rope', auto: true, text: q('Chọn “Sợi dây 12 cm”. Thử ít nhất 3 hình khác nhau bằng cách đổi cạnh ngang. Diện tích có giống nhau không?', 'Choose “12 cm rope”. Try at least 3 different shapes by changing the horizontal side. Are the areas the same?') }
        ],
        phet: {
          sim: 'area-builder', locale: 'vi',
          title: q('Diện tích', 'Area Builder'),
          task: q('Chọn màn Khám phá. Kéo các ô vuông để xếp một hình. Xem chu vi và diện tích thay đổi thế nào khi con thêm ô.', 'Choose the Explore screen. Drag squares to build a shape. Watch how the perimeter and area change when you add squares.')
        }
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Chu vi**: đi một vòng quanh viền. **Diện tích**: đếm ô vuông bên trong.', '**Perimeter**: walk once round the border. **Area**: count the squares inside.') },
          { type: 'chain', title: q('Vì sao chu vi là (dài + rộng) × 2?', 'Why is the perimeter (length + width) × 2?'), items: [
            { svg: picWalk, alt: q('Con kiến bò một vòng quanh hình chữ nhật, đi qua 4 cạnh được đánh số 1, 2, 3, 4.', 'An ant walks once round a rectangle and passes 4 sides, numbered 1, 2, 3, 4.'),
              text: q('Kiến bò một vòng, đi qua 4 cạnh.', 'The ant walks once round. It passes 4 sides.') },
            { svg: picPairs, alt: q('Hình chữ nhật: hai cạnh dài cùng 4 cm, hai cạnh rộng cùng 3 cm.', 'A rectangle: both long sides are 4 cm, both short sides are 3 cm.'),
              text: q('2 cạnh dài bằng nhau, 2 cạnh rộng bằng nhau.', '2 long sides are equal. 2 short sides are equal.') },
            { svg: picSum, alt: q('Bốn cạnh xếp thành hàng: 4 + 3 + 4 + 3 = (4 + 3) × 2 = 14 cm.', 'The four sides in a row: 4 + 3 + 4 + 3 = (4 + 3) × 2 = 14 cm.'),
              text: q('Dài + rộng + dài + rộng = (dài + rộng) × 2.', 'Length + width + length + width = (length + width) × 2.') },
            { svg: picUnroll, alt: q('Viền hình được kéo thẳng ra trên thước: dài 14 cm.', 'The border is pulled straight along a ruler: 14 cm long.'),
              text: q('Chu vi là độ dài, đo bằng cm hoặc m.', 'The perimeter is a length. We measure it in cm or m.') }
          ] },
          { type: 'check', question: { id: 'c-peri', type: 'mcq',
            prompt: q('Hình chữ nhật dài 5 cm, rộng 2 cm. Kiến bò một vòng quanh được bao nhiêu?', 'A rectangle is 5 cm long and 2 cm wide. How far does an ant walk once round?'),
            options: [
              { text: q('14 cm', '14 cm'), correct: true, feedback: q('Đúng! (5 + 2) × 2 = 14.', 'Yes! (5 + 2) × 2 = 14.') },
              { text: q('7 cm', '7 cm'), feedback: q('7 là 5 + 2, mới đi hết 2 cạnh. Còn 2 cạnh nữa.', '7 is 5 + 2, which covers only 2 sides. There are 2 more sides.') },
              { text: q('10 cm', '10 cm'), feedback: q('10 là 5 × 2. Đó là diện tích, không phải đường đi quanh viền.', '10 is 5 × 2. That is the area, not the walk round the border.') }
            ],
            explain: q('Muốn tính chu vi, con cộng dài với rộng rồi nhân 2.', 'Perimeter: add length and width, then times 2.') } },
          { type: 'chain', title: q('Vì sao diện tích là dài × rộng?', 'Why is the area length × width?'), items: [
            { svg: picUnit, alt: q('Một ô vuông 1 cm² và một hình chữ nhật mới phủ được vài ô. Cần mấy ô để phủ kín?', 'One 1 cm² square, and a rectangle only partly covered. How many squares cover it all?'),
              text: q('Diện tích: cần mấy ô 1 cm² để phủ kín hình?', 'Area: how many 1 cm² squares cover the shape?') },
            { svg: picCount, alt: q('Hình chữ nhật có 12 ô được đánh số từ 1 đến 12.', 'A rectangle with 12 squares numbered 1 to 12.'),
              text: q('Đếm từng ô: 1, 2, 3, … 12. Lâu quá!', 'Count each square: 1, 2, 3, … 12. So slow!') },
            { svg: picRowsArea, alt: q('Các ô xếp thành 3 hàng, mỗi hàng 4 ô, giống mảng chấm: 4 + 4 + 4.', 'The squares make 3 rows of 4, like a dot array: 4 + 4 + 4.'),
              text: q('3 hàng, mỗi hàng 4 ô. Giống mảng chấm ở bài nhân!', '3 rows, 4 squares in each. Like the dot arrays!') },
            { svg: picAreaMul, alt: q('Hình dài 4 cm, rộng 3 cm: 4 × 3 = 12, diện tích 12 cm².', 'A shape 4 cm long and 3 cm wide: 4 × 3 = 12, area 12 cm².'),
              text: q('4 × 3 = 12. Diện tích = dài × rộng, đo bằng cm².', '4 × 3 = 12. Area = length × width, in cm².') }
          ] },
          { type: 'check', question: { id: 'c-area', type: 'mcq',
            prompt: q('Hình chữ nhật dài 6 cm, rộng 2 cm. Cần bao nhiêu ô vuông 1 cm² để phủ kín?', 'A rectangle is 6 cm long and 2 cm wide. How many 1 cm² squares cover it?'),
            options: [
              { text: q('12 ô', '12 squares'), correct: true, feedback: q('Đúng! 2 hàng, mỗi hàng 6 ô: 6 × 2 = 12.', 'Yes! 2 rows with 6 squares each: 6 × 2 = 12.') },
              { text: q('16 ô', '16 squares'), feedback: q('16 là (6 + 2) × 2, tức là chu vi. Diện tích thì đếm ô bên trong.', '16 is (6 + 2) × 2, the perimeter. Area counts the squares inside.') },
              { text: q('8 ô', '8 squares'), feedback: q('Cộng 6 + 2 thì không đếm được số ô trong các hàng.', '8 is 6 + 2. Adding does not count the squares in the rows.') }
            ],
            explain: q('Muốn tính diện tích, con nhân số ô một hàng với số hàng.', 'Area: rows times columns.') } },
          { type: 'callout', kind: 'myth', text: q('**“Chu vi lớn hơn thì diện tích lớn hơn.”** Sai! 5 × 1: chu vi 12 cm, diện tích 5 cm². 3 × 2: chu vi 10 cm, diện tích 6 cm².', '**“A bigger perimeter means a bigger area.”** Not true! 5 × 1: perimeter 12 cm, area 5 cm². 3 × 2: perimeter 10 cm, area 6 cm².') },
          { type: 'chain', title: q('Cùng dây 12 cm: vì sao hình gần vuông được nhiều ô hơn?', 'Same 12 cm rope: why does a squarer shape hold more squares?'), items: [
            { svg: picRope, alt: q('Sợi dây 12 cm chia đôi thành 6 và 6. Hình 5 × 1 có dài + rộng = 5 + 1 = 6.', 'A 12 cm rope halved into 6 and 6. The 5 × 1 shape has length + width = 5 + 1 = 6.'),
              text: q('Dây 12 cm, nên dài + rộng luôn bằng 6.', 'The rope is 12 cm, so length + width is always 6.') },
            { svg: pic51, alt: q('Hình 5 × 1: một hàng 5 ô. Diện tích 5.', 'The 5 × 1 shape: one row of 5 squares. Area 5.'),
              text: q('Hình 5 × 1: chỉ một hàng 5 ô. Diện tích 5.', '5 × 1: just one row of 5 squares. Area 5.') },
            { svg: picStep1, alt: q('Hàng 5 ô bỏ đi 1 ô, rồi thêm một hàng: thành hình 4 × 2.', 'The row of 5 loses 1 square and a new row is added: it becomes 4 × 2.'),
              text: q('Bớt 1 ở chiều dài, thêm 1 ở chiều rộng: thành 4 × 2.', 'Take 1 off the length, add 1 to the width: 4 × 2.') },
            { svg: picStep2, alt: q('Hàng cũ mất 1 ô, hàng mới có 4 ô: 5 − 1 + 4 = 8. 8 lớn hơn 5.', 'The old row loses 1, the new row has 4: 5 − 1 + 4 = 8. 8 is more than 5.'),
              text: q('Mất 1 ô, thêm hàng mới 4 ô. Được 8, hơn trước 3 ô.', 'Lose 1, gain a new row of 4. That makes 8, 3 more.') },
            { svg: picStep3, alt: q('Thành hình 3 × 3: hai hàng cũ mất 2 ô, hàng mới có 3 ô: 8 − 2 + 3 = 9.', 'Now 3 × 3: the two old rows lose 2, the new row has 3: 8 − 2 + 3 = 9.'),
              text: q('Thành 3 × 3: mất 2, thêm 3. Được 9, hơn 1 ô.', 'Now 3 × 3: lose 2, gain 3. That makes 9, 1 more.') },
            { svg: picAll, alt: q('Bốn hình cùng chu vi 12 cm: 5 × 1 được 5 ô, 4 × 2 được 8, 3 × 3 được 9, 2 × 4 được 8.', 'Four shapes with a 12 cm border: 5 × 1 holds 5, 4 × 2 holds 8, 3 × 3 holds 9, 2 × 4 holds 8.'),
              text: q('2 × 4: lại 8. Dài, rộng càng gần nhau, diện tích càng lớn.', '2 × 4 drops back to 8. The closer length and width are, the bigger the area.') }
          ] },
          { type: 'figure', id: 'm3-pa-same-area-diff-peri', svg: picSameArea,
            alt: q('Hai hình đều gồm đúng 12 ô vuông: hình 2 hàng 6 cột có chu vi 16 đoạn, hình 3 hàng 4 cột có chu vi 14 đoạn.', 'Two shapes of 12 squares each: the 2 by 6 shape has perimeter 16, and the 3 by 4 shape has perimeter 14.'),
            caption: q('Cùng 12 ô vuông, nhưng hình dẹt dài có chu vi lớn hơn hẳn.', 'All use 12 squares, yet the long thin shape has a much bigger perimeter.') },
          { type: 'callout', kind: 'myth', text: q('**“Diện tích 12 cm² cũng là 12 cm.”** Sai! cm đo độ dài, như sợi dây. cm² đếm ô vuông phủ kín hình.', '**“An area of 12 cm² is also 12 cm.”** Not true! cm measures a length, like a string. cm² counts the squares that cover a shape.') },
          { type: 'figure', svg: picUnits,
            alt: q('Bên trái: đoạn thẳng 1 cm là độ dài. Bên phải: ô vuông 1 cm². Hai thứ khác nhau.', 'Left: a 1 cm line is a length. Right: a 1 cm² square. They are different.'),
            caption: q('cm khác cm².', 'cm is not cm².') },
          { type: 'callout', kind: 'tip', text: q('Hình vuông là hình chữ nhật có 4 cạnh bằng nhau. Cạnh 3 cm: chu vi 3 × 4 = 12 cm, diện tích 3 × 3 = 9 cm².', 'A square is a rectangle with 4 equal sides. Sides of 3 cm: perimeter 3 × 4 = 12 cm, area 3 × 3 = 9 cm².') },
          { type: 'figure', svg: picSquare,
            alt: q('Hình vuông cạnh 3 cm: chu vi 3 × 4 = 12 cm, diện tích 3 × 3 = 9 cm².', 'A square with 3 cm sides: perimeter 3 × 4 = 12 cm, area 3 × 3 = 9 cm².') }
        ]
      },

      summary: {
        conceptMap: {
          type: 'special',
          title: { vi: 'Khi nào hình chữ nhật là hình vuông?', en: 'When is a rectangle a square?' },
          nodes: [
            { title: { vi: 'Hình chữ nhật', en: 'Rectangle' },
              svg: '<svg viewBox="0 0 160 100">' + grid(20, 5, 30, 4, 3, true) + '</svg>',
              body: { vi: 'Ví dụ 4 cm × 3 cm. Đường viền dài (4 + 3) × 2 = 14 cm. Bên trong có 12 ô vuông 1 cm².',
                en: 'Example: 4 cm by 3 cm. The perimeter is (4 + 3) × 2 = 14 cm. Inside are 12 squares of 1 cm² each.' },
              skill: 'pa-peri' },
            { via: { vi: 'Khi hai cạnh kề bằng nhau', en: 'When adjacent sides are equal' },
              title: { vi: 'Hình vuông cũng là hình chữ nhật', en: 'A square is also a rectangle' },
              svg: '<svg viewBox="0 0 160 100">' + grid(35, 5, 30, 3, 3, true) + '</svg>',
              body: { vi: 'Cạnh 3 cm. Chu vi là 3 × 4 = 12 cm. Diện tích là 3 × 3 = 9 cm².',
                en: 'Side length 3 cm. Perimeter: 3 × 4 = 12 cm. Area: 3 × 3 = 9 cm².' },
              skill: 'pa-area' }
          ]
        },
        figure: { svg: figMapPic,
          alt: q('Sơ đồ 4 hình quanh một hình chữ nhật. Chu vi: kiến bò quanh viền, (4 + 3) × 2 = 14 cm. Diện tích: đếm ô, 4 × 3 = 12 cm². Cùng chu vi 12 cm: hình 5 × 1 được 5 cm², hình 3 × 3 được 9 cm². Hình vuông: 4 cạnh bằng nhau.', 'A map of 4 pictures around a rectangle. Perimeter: an ant walks round the border, (4 + 3) × 2 = 14 cm. Area: count squares, 4 × 3 = 12 cm². Same 12 cm perimeter: 5 × 1 gives 5 cm², 3 × 3 gives 9 cm². Square: 4 equal sides.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picWalk, alt: q('Kiến bò một vòng quanh viền hình chữ nhật.', 'An ant walks once round the rectangle.'), text: q('Chu vi là đi một vòng quanh viền.', 'Perimeter: once round the border.') },
          { svg: picAreaMul, alt: q('Hình 4 cm × 3 cm có 12 ô vuông 1 cm².', 'A 4 cm by 3 cm shape holds 12 squares of 1 cm².'), text: q('Diện tích: đếm ô, dài × rộng.', 'Area: count squares, length × width.') },
          { svg: picUnits, alt: q('Đoạn 1 cm và ô vuông 1 cm².', 'A 1 cm line and a 1 cm² square.'), text: q('Độ dài đo cm, diện tích đo cm².', 'Length in cm, area in cm².') },
          { svg: picCompare, alt: q('Hình 5 × 1 và hình 3 × 3 cùng chu vi 12 cm, diện tích 5 cm² và 9 cm².', 'A 5 × 1 shape and a 3 × 3 shape, both with a 12 cm border: areas 5 cm² and 9 cm².'), text: q('Cùng chu vi, diện tích có thể khác.', 'Same perimeter, maybe different areas.') },
          { svg: picSquare, alt: q('Hình vuông có 4 cạnh cùng 3 cm.', 'A square with 4 sides of 3 cm.'), text: q('Hình vuông là hình chữ nhật đặc biệt.', 'A square is a special rectangle.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Ô vuông xếp hàng và cột như mảng chấm. Đếm ô là phép nhân.', 'Squares sit in rows and columns like dot arrays. Counting them is multiplying.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-which', type: 'mcq', kind: 'explain',
            prompt: q('Bố muốn rào quanh một mảnh vườn. Bố cần biết độ dài hàng rào. Bố tính gì?', 'Dad wants to fence round a garden. He needs the length of fence. What does he work out?'),
            options: [
              { text: q('Chu vi', 'The perimeter'), correct: true, feedback: q('Đúng! Hàng rào chạy quanh viền, đó là chu vi.', 'Yes! The fence runs round the border: that is the perimeter.') },
              { text: q('Diện tích', 'The area'), feedback: q('Diện tích cho biết chỗ trồng rau bên trong, không phải độ dài hàng rào.', 'The area tells the growing space inside, not the length of fence.') },
              { text: q('Cả hai giống nhau', 'Both are the same'), feedback: q('Hai thứ này khác nhau. Vườn A và B cùng hàng rào 12 m mà chỗ trồng rau khác nhau.', 'They are different: gardens A and B have the same 12 m fence but different growing space.') }
            ],
            explain: q('Đường viền là chu vi. Phần bên trong là diện tích.', 'The border is perimeter. The inside is area.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bi tính chu vi hình chữ nhật dài 6 cm, rộng 2 cm: “6 + 2 = 8 cm”. Bi sai ở đâu?', 'Bi works out the perimeter of a rectangle 6 cm long and 2 cm wide: “6 + 2 = 8 cm”. What is wrong?'),
            options: [
              { text: q('Bi chưa nhân 2. Đúng là (6 + 2) × 2 = 16 cm', 'Bi did not multiply by 2. It is (6 + 2) × 2 = 16 cm'), correct: true, feedback: q('Đúng! (6 + 2) × 2 = 16 cm.', 'Yes! (6 + 2) × 2 = 16 cm.') },
              { text: q('Bi phải nhân dài với rộng: 6 × 2 = 12 cm', 'Bi should multiply length by width: 6 × 2 = 12 cm'), feedback: q('6 × 2 = 12 là diện tích (12 cm²), không phải chu vi.', '6 × 2 = 12 is the area (12 cm²), not the perimeter.') },
              { text: q('Bi đúng, vì 8 cm là tổng hai cạnh', 'Bi is right, since 8 cm is the two sides added'), feedback: q('Con kiến đi một vòng qua 4 cạnh, mà 6 + 2 chỉ có 2 cạnh.', 'The ant passes 4 sides, but 6 + 2 covers only 2.') }
            ],
            explain: q('Con đừng quên chu vi gồm 4 cạnh.', 'Do not forget: the perimeter has 4 sides.') },

          { id: 'p-square', type: 'mcq', kind: 'explain',
            prompt: q('Hình vuông có cạnh 3 cm. Câu nào đúng?', 'A square has sides of 3 cm. Which sentence is right?'),
            options: [
              { text: q('Chu vi 12 cm, diện tích 9 cm²', 'Perimeter 12 cm, area 9 cm²'), correct: true, feedback: q('Đúng! Chu vi: 3 × 4 = 12 vì có 4 cạnh bằng nhau. Diện tích: 3 hàng, mỗi hàng 3 ô, 3 × 3 = 9.', 'Yes! Perimeter: 3 × 4 = 12 because there are 4 equal sides. Area: 3 rows of 3 squares, 3 × 3 = 9.') },
              { text: q('Chu vi 12 cm, diện tích 12 cm²', 'Perimeter 12 cm, area 12 cm²'), feedback: q('Chu vi đúng. Nhưng diện tích là 3 hàng, mỗi hàng 3 ô: 3 × 3 = 9, chứ không phải 3 × 4.', 'The perimeter is right. But the area is 3 rows of 3 squares: 3 × 3 = 9, not 3 × 4.') },
              { text: q('Chu vi 6 cm, diện tích 9 cm²', 'Perimeter 6 cm, area 9 cm²'), feedback: q('3 + 3 = 6 mới đi hết 2 cạnh. Hình vuông có 4 cạnh, nên chu vi là 3 × 4.', '3 + 3 = 6 covers only 2 sides. A square has 4 sides, so the perimeter is 3 × 4.') }
            ],
            explain: q('Hình vuông có chu vi = cạnh × 4 và diện tích = cạnh × cạnh.', 'Square: perimeter = side × 4, area = side × side.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Hình 3 cm × 2 cm có diện tích 6 cm². Kéo dài thành 6 cm, rộng vẫn 2 cm. Diện tích thế nào?', 'A 3 cm × 2 cm shape has area 6 cm². Stretch it to 6 cm long, still 2 cm wide. What happens to the area?'),
            options: [
              { text: q('Gấp đôi: 12 cm²', 'It doubles: 12 cm²'), correct: true, feedback: q('Đúng! Mỗi hàng có 6 ô thay vì 3, mà vẫn 2 hàng: 6 × 2 = 12.', 'Yes! Each row has 6 squares instead of 3, still 2 rows: 6 × 2 = 12.') },
              { text: q('Vẫn 6 cm²', 'Still 6 cm²'), feedback: q('Hình dài ra thì có thêm ô. Con hãy kéo thử ở máy.', 'The shape gets longer, so there are more squares. Try it in the lab.') },
              { text: q('Thêm 3: thành 9 cm²', 'It grows by 3: 9 cm²'), feedback: q('Thêm 3 cm vào chiều dài thì thêm 3 ô ở mỗi hàng, mà có 2 hàng, nên thêm 6 ô.', 'Adding 3 cm of length adds 3 squares in each row, and there are 2 rows, so 6 more squares.') }
            ],
            explain: q('Chiều dài gấp đôi mà chiều rộng không đổi thì diện tích gấp đôi.', 'Double the length gives double the area (if the width stays the same).') },

          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: q('Việc nào cần tính chu vi, việc nào cần tính diện tích?', 'Which jobs need the perimeter and which need the area?'),
            buckets: [ { id: 'peri', label: q('Chu vi (độ dài viền)', 'Perimeter (length of border)') }, { id: 'area', label: q('Diện tích (ô bên trong)', 'Area (squares inside)') } ],
            items: [
              { text: q('Mua dây viền quanh tấm thảm', 'Buying ribbon to edge a rug'), bucket: 'peri', feedback: q('Dây chạy quanh mép, nên cần chu vi.', 'The ribbon runs round the edge, so we need the perimeter.') },
              { text: q('Lát gạch kín nền nhà', 'Tiling the whole floor'), bucket: 'area', feedback: q('Gạch phủ kín phần bên trong, nên cần diện tích.', 'Tiles cover the inside: we need the area.') },
              { text: q('Rào xung quanh vườn rau', 'Fencing round a vegetable garden'), bucket: 'peri', feedback: q('Hàng rào chạy quanh viền, nên cần chu vi.', 'The fence runs round the border: perimeter.') },
              { text: q('Sơn kín một bức tường', 'Painting a whole wall'), bucket: 'area', feedback: q('Sơn phủ kín mặt tường, nên cần diện tích.', 'Paint covers the wall: area.') },
              { text: q('Chạy một vòng quanh sân trường', 'Running once round the playground'), bucket: 'peri', feedback: q('Quãng đường chạy là độ dài quanh sân, nên cần chu vi.', 'The running distance is the length round the field: perimeter.') },
              { text: q('Phủ kín tờ giấy bằng ô vuông nhỏ', 'Covering a sheet of paper with small squares'), bucket: 'area', feedback: q('Phủ kín bên trong, nên cần diện tích.', 'Covering the inside: area.') }
            ],
            explain: q('Việc chạy quanh mép thì cần chu vi. Việc phủ kín thì cần diện tích.', 'Round the edge is perimeter. Covering is area.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối phép nhân với đếm số ô vuông diện tích hình chữ nhật\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Phép nhân</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Multiplication</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">3 hàng × 5 ô</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">3 rows × 5 squares</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Mỗi hàng có số ô bằng nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Equal squares in every row</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Diện tích hình chữ nhật</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Rectangle area</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">3 × 5 = 15 ô</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">3 × 5 = 15 squares</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Đếm nhanh bằng phép nhân</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Count quickly by multiplying</text></g></svg>", alt: {"vi":"Diện tích hình chữ nhật gồm 3 hàng, mỗi hàng 5 ô vuông được tính nhanh bằng phép nhân 3 × 5.","en":"A rectangle of 3 rows of 5 unit squares is counted quickly by multiplying 3 × 5."} },
            prompt: q('Một hình chữ nhật có 3 hàng ô, mỗi hàng 5 ô. Phép tính nhanh nhất để tìm số ô là gì?', 'A rectangle has 3 rows of 5 squares. What is the quickest way to find the number of squares?'),
            options: [
              { text: q('5 × 3', '5 × 3'), correct: true, feedback: q('Đúng! Giống mảng chấm ở bài nhân: 5 ô được lấy 3 lần vì có 3 hàng. Kết quả là 15 ô.', 'Yes! Like the dot arrays in the multiplication lesson: 5 squares taken 3 times (3 rows). That makes 15 squares.') },
              { text: q('5 + 3', '5 + 3'), feedback: q('Cộng chỉ cho 8, ít hơn số ô thật. Các hàng bằng nhau nên ta nhân.', 'Adding gives only 8, fewer than the real squares. The rows are equal, so we multiply.') },
              { text: q('5 : 3', '5 ÷ 3'), feedback: q('Chia là tách ra, không phải gộp lại. Ở đây ta gộp 3 hàng bằng nhau.', 'Dividing splits things. Here we join 3 equal rows.') }
            ],
            explain: q('Đếm ô theo hàng và cột chính là phép nhân.', 'Counting squares by rows and columns is multiplication.') },

          { id: 'p-number', type: 'numeric', kind: 'compute',
            prompt: q('Hình chữ nhật dài 7 cm, rộng 3 cm. Chu vi là bao nhiêu xăng-ti-mét?', 'A rectangle is 7 cm long and 3 cm wide. What is its perimeter in centimetres?'),
            answer: 20, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 10, feedback: q('10 là 7 + 3, mới đi 2 cạnh. Còn hai cạnh nữa.', '10 is 7 + 3: only 2 sides. Two more to go.') },
              { value: 21, feedback: q('21 là 7 × 3, đó là diện tích (21 cm²), không phải chu vi.', '21 is 7 × 3: that is the area (21 cm²), not the perimeter.') }
            ],
            wrongFeedback: q('Con kiến đi qua 4 cạnh là 7, 3, 7, 3. Con cộng lại xem.', 'The ant passes 4 sides: 7, 3, 7, 3. Add them up.'),
            explain: q('(7 + 3) × 2 = 20 cm.', '(7 + 3) × 2 = 20 cm.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Cả ba hình chữ nhật đều có chu vi 12 cm. Con hãy xếp chúng theo diện tích, từ bé đến lớn.', 'All three rectangles have a 12 cm perimeter. Put them in order of area, SMALLEST first:'),
            items: [
              { text: q('Dài 5 cm, rộng 1 cm', '5 cm long, 1 cm wide') },
              { text: q('Dài 4 cm, rộng 2 cm', '4 cm long, 2 cm wide') },
              { text: q('Dài 3 cm, rộng 3 cm', '3 cm long, 3 cm wide') }
            ],
            wrongFeedback: q('Con tính từng hình theo dài × rộng. 5 × 1 là bao nhiêu? 4 × 2 là bao nhiêu? 3 × 3 là bao nhiêu?', 'Work each one out: length × width. What is 5 × 1? 4 × 2? 3 × 3?'),
            explain: q('5 × 1 = 5, 4 × 2 = 8, 3 × 3 = 9. Hình càng gần vuông thì diện tích càng lớn.', '5 × 1 = 5, 4 × 2 = 8, 3 × 3 = 9. The closer to a square, the bigger the area.') }
        ]
      },

      apply: {
        intro: q('Mỗi lần hãy hỏi: **cần đường viền hay cần phủ kín?** Ở đây mỗi ô vuông có cạnh 1 m. Lớp sau con sẽ gọi nó là mét vuông (m²).', 'Each time ask: **do we need the border or the covering?** Here each square has sides of 1 m. In later grades you will call it a square metre (m²).'),
        figure: { svg: figGarden,
          alt: q('Hai mảnh vườn cùng 12 m hàng rào: vườn A dài 5 m rộng 1 m, vườn B vuông 3 m mỗi cạnh.', 'Two gardens with the same 12 m of fence: garden A is 5 m by 1 m, garden B is a 3 m square.'),
          caption: q('Cùng hàng rào, khác chỗ trồng rau.', 'Same fence, different growing space.') },
        questions: [
          { id: 'a-garden', type: 'mcq', kind: 'real-world',
            prompt: q('Vườn A (5 m × 1 m) và vườn B (3 m × 3 m). Vườn nào trồng rau được nhiều hơn? Vì sao?', 'Garden A (5 m × 1 m) and garden B (3 m × 3 m). Which has more growing space? Why?'),
            options: [
              { text: q('Vườn B: được 9 ô vuông, vườn A chỉ được 5 ô', 'Garden B: it holds 9 squares, garden A only 5'), correct: true, feedback: q('Đúng! 3 × 3 = 9 còn 5 × 1 = 5. Hàng rào bằng nhau nhưng diện tích khác.', 'Yes! 3 × 3 = 9 and 5 × 1 = 5. The fence is equal but the area is not.') },
              { text: q('Vườn A, vì nó dài hơn nên rộng hơn', 'Garden A, because it is longer so it is bigger'), feedback: q('Dài nhưng chỉ có 1 hàng ô, nên chỉ được 5 ô. Vườn B có 3 hàng.', 'Long but only 1 row of squares, so just 5 squares. Garden B has 3 rows.') },
              { text: q('Bằng nhau, vì cùng 12 m hàng rào', 'Equal, because both use 12 m of fence'), feedback: q('Chu vi bằng nhau chưa chắc diện tích bằng nhau. Con xem lại ba hình cùng chu vi 12 cm.', 'Equal perimeters do not mean equal areas. Look again at the three shapes with a 12 cm perimeter.') }
            ],
            explain: q('Cùng chu vi, hình gần vuông có diện tích lớn hơn.', 'With the same perimeter, a shape closer to a square has more area.') },

          { id: 'm3-pa-apply-cardboard', type: 'mcq', kind: 'real-world',
            prompt: q('Hai tấm bìa 12 cm²: A (2×6 cm), B (3×4 cm). Tấm nào cần ít băng dính viền mép hơn?', 'Two 12 cm² cardboard sheets: A (2×6 cm) and B (3×4 cm). Which needs less tape around the edge?'),
            figure: { svg: picCardboard, alt: q('Hai tấm bìa đều gồm 12 ô vuông 1 cm²: tấm A kích thước 2×6 cm dài hơn, tấm B kích thước 3×4 cm gọn hơn.', 'Two cardboard sheets of 12 cm² each: Sheet A is 2×6 cm and longer; Sheet B is 3×4 cm and more compact.') },
            options: [
              { text: q('Tấm B, vì chu vi 14 cm nhỏ hơn', 'Sheet B, since its 14 cm border is shorter'), correct: true, feedback: q('Băng dính viền mép tính theo chu vi. Tấm B cần 14 cm, ít hơn tấm A cần 16 cm.', 'Edge tape follows perimeter. Sheet B needs (3 + 4) × 2 = 14 cm, less than Sheet A\'s (2 + 6) × 2 = 16 cm.') },
              { text: q('Tấm A, vì cạnh rộng 2 cm ngắn hơn', 'Sheet A, since its 2 cm width is shorter'), feedback: q('Tấm A hẹp hơn nhưng cạnh dài tới 6 cm nên cả vòng là 16 cm, tốn băng dính hơn tấm B.', 'Sheet A is narrower, yet its 6 cm length makes the full border 16 cm, needing more tape than Sheet B.') },
              { text: q('Như nhau, vì cả hai tấm đều 12 cm²', 'The same, since both sheets are 12 cm²'), feedback: q('Cùng diện tích 12 cm² nhưng hình dạng khác nhau nên chu vi khác nhau: 16 cm và 14 cm.', 'Same 12 cm² area does not mean same perimeter; their borders are 16 cm and 14 cm.') }
            ],
            explain: q('Cùng diện tích 12 cm², tấm B (3 cm × 4 cm) gọn hơn nên chu vi chỉ 14 cm, tốn ít băng dính hơn tấm A (16 cm).', 'For the same 12 cm² area, Sheet B (3 cm × 4 cm) is more compact, needing only 14 cm of tape instead of 16 cm.') },

          { id: 'a-fence', type: 'numeric', kind: 'real-world',
            prompt: q('Sân trường hình chữ nhật dài 20 m, rộng 10 m. Chạy một vòng quanh sân được bao nhiêu mét?', 'A school field is a rectangle 20 m long and 10 m wide. How many metres is one run round it?'),
            answer: 60, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 30, feedback: q('30 là 20 + 10, mới có 2 cạnh. Một vòng đi qua 4 cạnh.', '30 is 20 + 10, only 2 sides. A lap passes 4 sides.') },
              { value: 200, feedback: q('200 là 20 × 10, tức là diện tích (200 ô vuông cạnh 1 m). Chạy một vòng quanh là chu vi.', '200 is 20 × 10, the area (200 squares with 1 m sides). A run round is the perimeter.') }
            ],
            wrongFeedback: q('Một vòng đi qua các cạnh 20, 10, 20, 10. Con cộng lại xem.', 'One lap passes 20, 10, 20, 10. Add them.'),
            explain: q('(20 + 10) × 2 = 60 m.', '(20 + 10) × 2 = 60 m.') },

          { id: 'a-tiles', type: 'mcq', kind: 'real-world',
            prompt: q('Sàn phòng chơi dài 4 m, rộng 3 m. Mỗi tấm xốp lót sàn là ô vuông cạnh 1 m. Cần mấy tấm để lót kín?', 'A playroom floor is 4 m long and 3 m wide. Each foam mat is a square with 1 m sides. How many mats cover it?'),
            options: [
              { text: q('12 tấm', '12 mats'), correct: true, feedback: q('Đúng! Có 3 hàng, mỗi hàng 4 tấm, nên 4 × 3 = 12.', 'Yes! 3 rows of 4 mats: 4 × 3 = 12.') },
              { text: q('14 tấm', '14 mats'), feedback: q('14 là chu vi (4 + 3) × 2. Lót sàn là phủ kín bên trong, nên cần diện tích.', '14 is the perimeter (4 + 3) × 2. Covering a floor fills the inside, so we need the area.') },
              { text: q('7 tấm', '7 mats'), feedback: q('7 là 4 + 3. Hàng nào cũng cần đủ tấm nên phải nhân.', '7 is 4 + 3. Every row needs its mats, so we multiply.') }
            ],
            explain: q('Lót kín sàn thì diện tích = dài × rộng.', 'Covering a floor: area = length × width.') },

          { id: 'a-units', type: 'mcq', kind: 'explain',
            prompt: q('Một tờ giấy dài 5 cm, rộng 2 cm. Câu nào viết đúng đơn vị?', 'A card is 5 cm long and 2 cm wide. Which sentence uses the right units?'),
            options: [
              { text: q('Chu vi 14 cm, diện tích 10 cm²', 'Perimeter 14 cm, area 10 cm²'), correct: true, feedback: q('Đúng! Chu vi là độ dài (cm), diện tích là số ô vuông (cm²).', 'Yes! Perimeter is a length (cm), area counts squares (cm²).') },
              { text: q('Chu vi 14 cm², diện tích 10 cm', 'Perimeter 14 cm², area 10 cm'), feedback: q('Hai đơn vị bị đảo. Chu vi là độ dài nên là cm.', 'The units are swapped. Perimeter is a length, so cm.') },
              { text: q('Chu vi 14 cm, diện tích 10 cm', 'Perimeter 14 cm, area 10 cm'), feedback: q('Diện tích đếm ô vuông nên viết cm² (có số 2 nhỏ).', 'Area counts squares, so we write cm² (with the small 2).') }
            ],
            explain: q('Độ dài viết cm. Diện tích viết cm².', 'Length: cm. Area: cm².') }
        ],
        mission: q('Lấy giấy kẻ ô. Vẽ hình 4 ô × 3 ô: bên trong 12 ô, quanh viền 14 cạnh ô.\nVẽ thêm hình 6 × 1 hoặc 5 × 2: viền cũng 14. Bên trong có bằng 12 không?\nRồi lấy thước đo quyển vở, tính chu vi bằng cm.', 'Take squared paper. Draw a 4 × 3 rectangle: 12 squares inside, 14 square sides round the border.\nNow draw 6 × 1 or 5 × 2: the border is 14 too. Is the inside 12?\nThen measure a notebook with a ruler and work out its perimeter in cm.')
      },

      review: {
        cards: [
          { id: 'peri', front: q('Chu vi là gì? Đo bằng đơn vị nào?', 'What is perimeter? Which unit measures it?'),
            back: q('Độ dài đường bao quanh hình. Đo bằng cm hoặc m.', 'The length round a shape. Measured in cm or m.'),
            figure: { svg: figBorder, alt: q('Kiến bò một vòng quanh hình chữ nhật 4 × 3: 14 cm.', 'An ant walks round a 4 by 3 rectangle: 14 cm.') } },
          { id: 'area', front: q('Diện tích là gì? Đo bằng đơn vị nào?', 'What is area? Which unit measures it?'),
            back: q('Số ô vuông 1 cm² phủ kín hình. Đo bằng cm².', 'The number of 1 cm² squares that cover a shape. Measured in cm².') },
          { id: 'peri-formula', front: q('Chu vi hình chữ nhật tính thế nào? Vì sao nhân 2?', 'How do you find the perimeter of a rectangle? Why times 2?'),
            back: q('(dài + rộng) × 2. Có 2 cạnh dài và 2 cạnh rộng.', '(length + width) × 2. There are 2 long and 2 short sides.') },
          { id: 'area-formula', front: q('Diện tích hình chữ nhật tính thế nào? Vì sao nhân?', 'How do you find the area of a rectangle? Why multiply?'),
            back: q('Dài × rộng. Các ô xếp thành hàng và cột như mảng chấm, nên đếm ô chính là nhân.', 'Length × width. The squares form rows and columns like an array, so counting is multiplying.') },
          { id: 'same-peri', front: q('Hai hình cùng chu vi có cùng diện tích không? Cho ví dụ.', 'Do two shapes with the same perimeter have the same area? Give an example.'),
            back: q('Chưa chắc. Cùng chu vi 12 cm, hình 5 × 1 có diện tích 5, còn hình 3 × 3 có diện tích 9.', 'Not always. Perimeter 12 cm: 5 × 1 has area 5, 3 × 3 has area 9.'),
            figure: { svg: figSame, alt: q('Ba hình chữ nhật cùng chu vi 12 cm, diện tích 5, 8 và 9.', 'Three rectangles with a 12 cm perimeter and areas 5, 8 and 9.') } },
          { id: 'units', front: q('Vì sao diện tích viết cm² còn chu vi viết cm?', 'Why is area in cm² but perimeter in cm?'),
            back: q('Chu vi là độ dài. Diện tích đếm ô vuông 1 cm × 1 cm.', 'Perimeter is a length. Area counts squares of 1 cm × 1 cm.') },
          { id: 'square', front: q('Hình vuông có phải hình chữ nhật không?', 'Is a square a rectangle?'),
            back: q('Có. Nó là hình chữ nhật có 4 cạnh bằng nhau.', 'Yes. It is a rectangle with 4 equal sides.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-perimeter-area", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"28\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">Cùng 12 m rào</text><text class=\"en\" x=\"200\" y=\"51\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">Same 12 m of fence</text></g><rect x=\"24\" y=\"96\" width=\"150\" height=\"30\" fill=\"#dcfce7\" stroke=\"#92400e\" stroke-width=\"2.5\"/><path d=\"M54,96V126M84,96V126M114,96V126M144,96V126\" stroke=\"#92400e\" stroke-width=\"1.5\"/><text x=\"99\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">A: 5 × 1</text><rect x=\"236\" y=\"58\" width=\"90\" height=\"90\" fill=\"#dcfce7\" stroke=\"#92400e\" stroke-width=\"2.5\"/><path d=\"M266,58V148M296,58V148M236,88H326M236,118H326\" stroke=\"#92400e\" stroke-width=\"1.5\"/><text x=\"281\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">B: 3 × 3</text><circle cx=\"200\" cy=\"112\" r=\"20\" fill=\"#ea580c\"/><text x=\"200\" y=\"120\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
  "alt": {
   "vi": "Hai vườn A (5×1) và B (3×3) cùng 12 m hàng rào",
   "en": "Gardens A (5x1) and B (3x3) both with 12 m fence"
  }
 },
 "figures": {
  "p-which": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"56\" y=\"48\" width=\"220\" height=\"124\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#ea580c\" stroke-width=\"7\"/><circle cx=\"334\" cy=\"110\" r=\"26\" fill=\"#ea580c\"/><text x=\"334\" y=\"120\" text-anchor=\"middle\" font-size=\"33\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Mảnh vườn có đường viền hàng rào tô cam đậm",
    "en": "Garden with bold orange perimeter fence"
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"40\" y=\"44\" width=\"168\" height=\"92\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"44\" x2=\"208\" y2=\"44\" stroke=\"#dc2626\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"44\" x2=\"40\" y2=\"136\" stroke=\"#dc2626\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><text x=\"124\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">6 cm</text><text x=\"20\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">2</text><rect x=\"224\" y=\"54\" width=\"158\" height=\"84\" rx=\"12\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><text x=\"303\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Bi: 6 + 2</text><text x=\"303\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">= 8 cm?</text><circle cx=\"356\" cy=\"176\" r=\"22\" fill=\"#ea580c\"/><text x=\"356\" y=\"185\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Hình chữ nhật 6×2 chỉ tô đậm 2 cạnh kèm lời Bi 6+2=8?",
    "en": "Rectangle 6x2 with only 2 sides highlighted and Bi 6+2=8?"
   }
  },
  "p-square": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"66\" y=\"46\" width=\"120\" height=\"120\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M106,46V166M146,46V166M66,86H186M66,126H186\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"126\" y=\"36\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">3 cm</text><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Chu vi: ? cm</text><text class=\"en\" x=\"294\" y=\"105\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Perimeter: ? cm</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"152\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">Diện tích: ? cm²</text><text class=\"en\" x=\"294\" y=\"173\" text-anchor=\"middle\" font-size=\"18\" fill=\"#16a34a\">Area: ? cm²</text></g></svg>",
   "alt": {
    "vi": "Hình vuông 3×3 ô hỏi chu vi và diện tích",
    "en": "3x3 square grid asking perimeter and area"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"44\" y=\"60\" width=\"138\" height=\"92\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><path d=\"M90,60V152M136,60V152M44,106H182\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><rect x=\"182\" y=\"60\" width=\"138\" height=\"92\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><text x=\"113\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">3 cm</text><text x=\"251\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">+ 3 cm</text><text x=\"251\" y=\"116\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">? cm²</text></svg>",
   "alt": {
    "vi": "Hình 3×2 kéo dài gấp đôi thành 6×2",
    "en": "3x2 rectangle doubled to 6x2"
   }
  },
  "p-number": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"48\" width=\"220\" height=\"104\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><text x=\"186\" y=\"36\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">7 cm</text><text x=\"342\" y=\"108\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">3 cm</text><rect x=\"92\" y=\"168\" width=\"216\" height=\"40\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Chu vi = ? cm</text><text class=\"en en-swap\" x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">Perimeter = ? cm</text></g></svg>",
   "alt": {
    "vi": "Hình chữ nhật 7 cm × 3 cm hỏi chu vi",
    "en": "Rectangle 7 cm x 3 cm asking perimeter"
   }
  },
  "a-tiles": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"128\" y=\"34\" width=\"144\" height=\"114\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4 m</text><text x=\"286\" y=\"98\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3 m</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Diện tích nền nhà: ?</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Floor area: ?</text></g></svg>",
   "alt": {
    "vi": "Sàn 4×3 ô vuông 1 m hỏi số tấm xốp",
    "en": "4x3 meter floor grid asking number of tiles"
   }
  }
 },
 "prompts": {
  "p-error": "Nhìn hình chữ nhật 6 cm × 2 cm. Bi tính chu vi là 6 + 2 = 8 cm. Bi sai ở đâu?"
 },
 "optionPics": {
  "a-tiles": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"60\" y=\"20\" width=\"80\" height=\"60\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M80,20V80M100,20V80M120,20V80M60,40H140M60,60H140\" stroke=\"#64748b\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">12 tấm</text><text class=\"en\" x=\"100\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">12 tiles</text></g></svg>",
    "alt": {
     "vi": "12 tấm xốp kèm lưới 4×3",
     "en": "12 tiles with 4x3 grid"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"54\" y=\"20\" width=\"92\" height=\"60\" rx=\"4\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">14 tấm</text><text class=\"en\" x=\"100\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">14 tiles</text></g></svg>",
    "alt": {
     "vi": "14 tấm xốp kèm viền ngoài",
     "en": "14 tiles with outer frame"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polyline points=\"56,78 56,22 144,22\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">7 tấm</text><text class=\"en\" x=\"100\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">7 tiles</text></g></svg>",
    "alt": {
     "vi": "7 tấm xốp kèm 2 cạnh góc",
     "en": "7 tiles with 2 sides"
    }
   }
  ]
 },
 "cards": {
  "area": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"100\" y=\"32\" width=\"200\" height=\"100\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M150,32V132M200,32V132M250,32V132M100,82H300\" stroke=\"#64748b\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Diện tích = 8 cm²</text><text class=\"en\" x=\"200\" y=\"189\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Area = 8 cm²</text></g></svg>",
   "alt": {
    "vi": "Hình chữ nhật phủ kín 8 ô vuông 1 cm²",
    "en": "Rectangle covered by 8 unit squares"
   }
  },
  "peri-formula": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><line x1=\"90\" y1=\"44\" x2=\"310\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"5\"/><line x1=\"90\" y1=\"128\" x2=\"310\" y2=\"128\" stroke=\"#64748b\" stroke-width=\"5\"/><line x1=\"90\" y1=\"44\" x2=\"90\" y2=\"128\" stroke=\"#64748b\" stroke-width=\"5\"/><line x1=\"310\" y1=\"44\" x2=\"310\" y2=\"128\" stroke=\"#64748b\" stroke-width=\"5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">(dài + rộng) × 2</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"19\" fill=\"#1e293b\">(length + width) × 2</text></g></svg>",
   "alt": {
    "vi": "Hình chữ nhật 2 cạnh dài xanh và 2 cạnh rộng cam",
    "en": "Rectangle with 2 blue lengths and 2 orange widths"
   }
  },
  "units": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"22\" y=\"34\" width=\"168\" height=\"152\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"86\" x2=\"162\" y2=\"86\" stroke=\"#64748b\" stroke-width=\"6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"106\" y=\"134\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chu vi: cm</text><text class=\"en\" x=\"106\" y=\"155\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Perimeter: cm</text></g><rect x=\"210\" y=\"34\" width=\"168\" height=\"152\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><rect x=\"264\" y=\"54\" width=\"60\" height=\"56\" rx=\"4\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"134\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Diện tích: cm²</text><text class=\"en\" x=\"294\" y=\"155\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Area: cm²</text></g></svg>",
   "alt": {
    "vi": "So sánh đơn vị Chu vi cm và Diện tích cm²",
    "en": "Comparing perimeter cm vs area sq cm"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Vườn A (5 m × 1 m) và B (3 m × 3 m) cùng chu vi 12 m. Vườn nào trồng nhiều rau hơn? Vì sao?",
   "en": "Garden A (5 m x 1 m) and Garden B (3 m x 3 m) both have a 12 m fence. Which grows more vegetables? Why?"
  },
  "points": [
   {
    "vi": "Diện tích vườn A là 5 × 1 = 5 m², vườn B là 3 × 3 = 9 m².",
    "en": "Garden A area is 5 x 1 = 5 sq m; Garden B is 3 x 3 = 9 sq m."
   },
   {
    "vi": "Vườn B trồng được nhiều rau hơn vì có diện tích lớn hơn.",
    "en": "Garden B grows more vegetables because it has a larger area."
   }
  ],
  "model": {
   "vi": "Vườn A có diện tích 5 × 1 = 5 m². Vườn B có diện tích 3 × 3 = 9 m². Vậy vườn B trồng được nhiều rau hơn.",
   "en": "Garden A has area 5 x 1 = 5 sq m. Garden B has area 3 x 3 = 9 sq m. So Garden B grows more vegetables."
  },
  "explain": {
   "vi": "Hai hình cùng chu vi vẫn có thể có diện tích rất khác nhau; diện tích quyết định phần đất trồng bên trong.",
   "en": "Two shapes with the same perimeter can have very different areas, and area decides the planting space inside."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"24\" y=\"72\" width=\"150\" height=\"30\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><path d=\"M54,72V102M84,72V102M114,72V102M144,72V102\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><text x=\"99\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">A: ? m²</text><rect x=\"236\" y=\"44\" width=\"90\" height=\"90\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M266,44V134M296,44V134M236,74H326M236,104H326\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"281\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">B: ? m²</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">Cùng 12 m rào</text><text class=\"en en-swap\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">Same 12 m of fence</text></g></svg>",
   "alt": {
    "vi": "Vườn A (5×1) và B (3×3) cùng 12 m rào hỏi diện tích",
    "en": "Gardens A (5x1) and B (3x3) asking areas"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
