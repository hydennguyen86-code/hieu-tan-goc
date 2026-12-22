/* [Sonnet-B] m3-fractions - Một phần mấy (lớp 3, chỉ phân số có tử số 1). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626', GREEN = '#15803d', STROKE = '#78350f';
  var PAL = ['#fde68a', '#fbcfe8', '#bfdbfe', '#bbf7d0', '#ddd6fe', '#fed7aa', '#fecaca', '#a5f3fc'];

  /* a horizontal bar cut by the given sizes (fractions of width); the first piece is coloured */
  function bar(x, y, w, h, sizes, shadeFirst) {
    var s = '', acc = 0;
    sizes.forEach(function (z, i) {
      s += '<rect x="' + (x + acc * w).toFixed(1) + '" y="' + y + '" width="' + (z * w).toFixed(1) + '" height="' + h + '" fill="' + (i === 0 && shadeFirst ? '#f59e0b' : '#fef3c7') + '" stroke="' + STROKE + '" stroke-width="4"/>';
      acc += z;
    });
    return s;
  }
  function eq(n) { var a = []; for (var i = 0; i < n; i++) a.push(1 / n); return a; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  function dot(x, y, fill, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 12) + '" fill="' + fill + '" stroke="#334155" stroke-width="2.5"/>'; }
  function pie(cx, cy, r, n) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      s += '<path d="M' + cx + ',' + cy + ' L' + (cx + r * Math.cos(a0)).toFixed(1) + ',' + (cy + r * Math.sin(a0)).toFixed(1) + ' A' + r + ',' + r + ' 0 0 1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ',' + (cy + r * Math.sin(a1)).toFixed(1) + ' Z" fill="' + (i === 0 ? '#f59e0b' : '#fef3c7') + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>';
    }
    return s;
  }

  /* Figure 1: equal versus not equal */
  var figEqual = '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="360" fill="#f8fafc"/>' +
    bar(40, 24, 560, 66, eq(3), true) + T(320, 128, 'Bằng nhau: phần tô là 1/3', 'Equal: coloured piece is 1/3', { size: 30, weight: 800, fill: GREEN }) +
    bar(40, 200, 560, 66, [0.2, 0.5, 0.3], true) + T(320, 304, 'Không bằng nhau: không phải 1/3', 'Not equal: NOT one third', { size: 30, weight: 800, fill: RED }) +
    '</svg>';

  /* Figure 3: 1/3 of 12 marbles */
  var figGroup = (function () {
    var s = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="300" fill="#f8fafc"/>', g, m;
    for (g = 0; g < 3; g++) {
      s += '<rect x="' + (24 + g * 204) + '" y="20" width="188" height="120" rx="18" fill="' + (g === 0 ? '#fef3c7' : '#ffffff') + '" stroke="' + (g === 0 ? '#d97706' : '#94a3b8') + '" stroke-width="' + (g === 0 ? 5 : 3) + '"/>';
      for (m = 0; m < 4; m++) s += dot(66 + g * 204 + (m % 2) * 80 + (m > 1 ? 0 : 0), 58 + Math.floor(m / 2) * 54, g === 0 ? '#f59e0b' : PAL[g + 1], 18);
    }
    s += T(320, 184, '12 viên bi chia 3 nhóm đều', '12 marbles in 3 equal groups', { size: 30, weight: 700, fill: INK });
    s += T(320, 252, '1/3 của 12 = 12 : 3 = 4', '1/3 of 12 = 12 ÷ 3 = 4', { size: 32, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  /* Figure 4: three shapes for the "which is one third" question */
  var figWhich = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="300" fill="#f8fafc"/>' +
    bar(48, 20, 552, 50, eq(3), true) + T(36, 56, 'A', 'A', { size: 30, weight: 800, fill: INK, anchor: 'end' }) +
    bar(48, 110, 552, 50, [0.2, 0.5, 0.3], true) + T(36, 146, 'B', 'B', { size: 30, weight: 800, fill: INK, anchor: 'end' }) +
    bar(48, 200, 552, 50, eq(4), true) + T(36, 236, 'C', 'C', { size: 30, weight: 800, fill: INK, anchor: 'end' }) +
    '</svg>';

  /* Figure 6: pizza for 4 friends */
  var figPizza = '<svg viewBox="0 0 640 276" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="276" fill="#f8fafc"/>' +
    pie(160, 100, 82, 4) + T(160, 218, '4 phần bằng nhau', '4 equal pieces', { size: 30, weight: 700, fill: INK }) +
    pie(480, 100, 82, 2) + T(480, 218, '2 phần bằng nhau', '2 equal pieces', { size: 30, weight: 700, fill: INK }) +
    '</svg>';

  /* ---------- Picture-first kit (grade 3 reads little): big shapes, numbers, very few words ---------- */
  function pic(inner, height) { return '<svg viewBox="0 0 400 ' + (height || 220) + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + (height || 220) + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  /* bar cut by sizes; piece number `shade` is orange (-1 = none) */
  function cut(x, y, w, h, sizes, shade) {
    var s = '', acc = 0;
    sizes.forEach(function (z, i) {
      s += '<rect x="' + (x + acc * w).toFixed(1) + '" y="' + y + '" width="' + (z * w).toFixed(1) + '" height="' + h + '" fill="' + (i === shade ? '#f59e0b' : '#fef3c7') + '" stroke="' + STROKE + '" stroke-width="4"/>';
      acc += z;
    });
    return s;
  }
  /* round cake cut by sizes (fractions of a turn); piece `shade` is orange */
  function cake(cx, cy, r, sizes, shade) {
    if (sizes.length === 1) return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (shade === 0 ? '#f59e0b' : '#fef3c7') + '" stroke="' + STROKE + '" stroke-width="4"/>';
    var s = '', acc = 0;
    sizes.forEach(function (z, i) {
      var a0 = acc * 2 * Math.PI - Math.PI / 2, a1 = (acc + z) * 2 * Math.PI - Math.PI / 2;
      s += '<path d="M' + cx + ',' + cy + ' L' + (cx + r * Math.cos(a0)).toFixed(1) + ',' + (cy + r * Math.sin(a0)).toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (z > 0.5 ? 1 : 0) + ' 1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ',' + (cy + r * Math.sin(a1)).toFixed(1) + ' Z" fill="' + (i === shade ? '#f59e0b' : '#fef3c7') + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>';
      acc += z;
    });
    return s;
  }
  function face(cx, cy, happy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="#fde047" stroke="#a16207" stroke-width="3"/>' +
      '<circle cx="' + (cx - 8) + '" cy="' + (cy - 6) + '" r="3.5" fill="' + INK + '"/><circle cx="' + (cx + 8) + '" cy="' + (cy - 6) + '" r="3.5" fill="' + INK + '"/>' +
      (happy ? '<path d="M' + (cx - 11) + ',' + (cy + 5) + ' Q' + cx + ',' + (cy + 17) + ' ' + (cx + 11) + ',' + (cy + 5) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'
        : '<path d="M' + (cx - 10) + ',' + (cy + 13) + ' Q' + cx + ',' + (cy + 3) + ' ' + (cx + 10) + ',' + (cy + 13) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>');
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 7 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 30 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 7 * k + '" stroke-linecap="round"/>'; }
  function marble(x, y, on, r) { return dot(x, y, on ? '#f59e0b' : '#bfdbfe', r || 14); }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* 3 boxes of 4 marbles = 12; box `on` (or -1) is coloured */
  function groups3(x0, y0, wbox, on, r) {
    var s = '', gap = wbox + 20, d = r * 1.5;
    for (var g = 0; g < 3; g++) {
      var cx = x0 + g * gap + wbox / 2, cy = y0 + wbox * 0.45;
      s += '<rect x="' + (x0 + g * gap) + '" y="' + y0 + '" width="' + wbox + '" height="' + (wbox * 0.9) + '" rx="16" fill="' + (g === on ? '#fef3c7' : '#ffffff') + '" stroke="' + (g === on ? '#d97706' : '#94a3b8') + '" stroke-width="' + (g === on ? 5 : 3) + '"/>';
      for (var m = 0; m < 4; m++) s += marble(cx + (m % 2 ? d : -d), cy + (m > 1 ? d : -d), g === on, r);
    }
    return s;
  }
  var BIG = { size: 30, weight: 800, fill: PURPLE };

  /* equal (tick) versus not equal (cross) */
  var picEqual = pic(cut(30, 30, 290, 60, eq(3), 0) + T(78, 70, '1/3', '1/3', { size: 26, weight: 800, fill: INK }) + tick(338, 54) +
    cut(30, 130, 290, 60, [0.2, 0.5, 0.3], 0) + T(59, 170, '?', '?', { size: 26, weight: 800, fill: RED }) + cross(340, 145));
  /* unequal cake: the child with the big piece is happy, the others are not */
  var picUneven = pic(face(72, 48, false) + face(184, 48, true) + face(320, 48, false) +
    cut(40, 100, 320, 70, [0.2, 0.5, 0.3], 1) + T(184, 132, 'to', 'big', { size: 24, weight: 800, fill: '#7c2d12' }) +
    T(72, 132, 'bé', 'small', { size: 22, weight: 700, fill: MUTED }) + T(312, 132, 'bé', 'small', { size: 22, weight: 700, fill: MUTED }));
  /* unequal: no piece can be called 1/3 */
  var picNoName = pic(cut(40, 26, 320, 70, [0.2, 0.5, 0.3], -1) +
    T(72, 72, '?', '?', { size: 30, weight: 800, fill: RED }) + T(184, 72, '?', '?', { size: 30, weight: 800, fill: RED }) + T(312, 72, '?', '?', { size: 30, weight: 800, fill: RED }) +
    T(200, 170, '1/3', '1/3', { size: 44, weight: 800, fill: INK }) + '<path d="M150,140 L250,180" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>');
  /* equal: every child is happy, each piece is 1/3 */
  var picFair = pic(face(93, 48, true) + face(200, 48, true) + face(307, 48, true) +
    cut(40, 100, 320, 70, eq(3), -1) + [93, 200, 307].map(function (x) { return T(x, 145, '1/3', '1/3', { size: 24, weight: 800, fill: INK }); }).join(''));
  /* the check question: one big piece, two small */
  var picBigSmall = pic(cake(200, 108, 88, [0.5, 0.25, 0.25], 0) + T(246, 120, '?', '?', { size: 40, weight: 800, fill: '#7c2d12' }));
  /* one whole cake */
  var picWhole = pic(cut(50, 40, 300, 80, [1], 0) + T(200, 178, '1 cái bánh', '1 cake', { size: 24, weight: 800, fill: INK }));
  /* same cake cut in 2, then in 4 */
  var picCuts = pic(T(36, 70, '2', '2', { size: 28, weight: 800, fill: INK }) + cut(70, 30, 300, 64, eq(2), -1) +
    T(36, 170, '4', '4', { size: 28, weight: 800, fill: INK }) + cut(70, 130, 300, 64, eq(4), -1));
  /* the 1/2 piece and the 1/4 piece taken out */
  var picSmaller = pic('<rect x="30" y="50" width="140" height="70" fill="#f59e0b" stroke="' + STROKE + '" stroke-width="4"/>' +
    T(205, 100, '>', '>', { size: 44, weight: 800, fill: PURPLE }) +
    '<rect x="240" y="50" width="70" height="70" fill="#f59e0b" stroke="' + STROKE + '" stroke-width="4"/>' +
    '<rect x="310" y="50" width="70" height="70" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="8 6"/>' +
    T(100, 176, '1/2', '1/2', { size: 32, weight: 800, fill: INK }) + T(275, 176, '1/4', '1/4', { size: 32, weight: 800, fill: INK }));
  /* the ladder: 2, 3, 4, 8 pieces */
  var picLadder = pic([2, 3, 4, 8].map(function (n, i) {
    var y = 12 + i * 51;
    return T(44, y + 28, '1/' + n, '1/' + n, { size: 24, weight: 800, fill: INK }) + cut(86, y, 296, 40, eq(n), 0);
  }).join(''));
  /* 12 marbles */
  var pic12 = (function () {
    var s = '';
    for (var i = 0; i < 12; i++) s += marble(75 + (i % 6) * 50, 60 + Math.floor(i / 6) * 50, false, 17);
    return pic(s + T(200, 178, '12 viên bi', '12 marbles', { size: 24, weight: 800, fill: INK }));
  })();
  /* 12 marbles in 3 equal groups of 4 */
  var picGroups = pic(groups3(20, 20, 107, -1, 15) + [73, 200, 327].map(function (x) { return T(x, 160, '4', '4', { size: 30, weight: 800, fill: INK }); }).join(''));
  /* one group of the three is 1/3 of 12 */
  var picThird = pic(groups3(20, 14, 107, 0, 15) + T(200, 160, '1/3 của 12 = 4', '1/3 of 12 = 4', BIG));
  /* 1/3 of 12 is the division 12 : 3 */
  var picDivide = pic(T(200, 58, '1/3 của 12', '1/3 of 12', BIG) + arrow(200, 104, 200, 136, MUTED) + T(200, 170, '12 : 3 = 4', '12 ÷ 3 = 4', { size: 30, weight: 800, fill: '#9d174d' }));
  /* not only circles: a cake, a bar, marbles and a string can all be cut equally */
  var picAnyShape = pic(cake(50, 78, 40, [0.5, 0.5], 0) +
    cut(108, 56, 84, 44, eq(3), 0) +
    marble(232, 64, true, 11) + marble(232, 92, true, 11) + marble(268, 64, false, 11) + marble(268, 92, false, 11) +
    '<path d="M250,48 L250,108" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    '<path d="M308,78 L392,78" stroke="#a16207" stroke-width="8" stroke-linecap="round"/><path d="M308,78 L329,78" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>' +
    [308, 329, 350, 371, 392].map(function (x) { return '<path d="M' + x + ',64 L' + x + ',92" stroke="' + INK + '" stroke-width="3"/>'; }).join('') +
    [['1/2', 50], ['1/3', 150], ['1/2', 250], ['1/4', 350]].map(function (p) { return T(p[1], 146, p[0], p[0], { size: 24, weight: 800, fill: INK }); }).join('') +
    [['bánh', 'cake', 50], ['thanh', 'bar', 150], ['bi', 'marbles', 250], ['dây', 'string', 350]].map(function (p) { return T(p[2], 186, p[0], p[1], { size: 22, weight: 700, fill: MUTED }); }).join(''), 230);

  /* ---------- Added 2026-12 (ideas from IM K–12 Math grade 3 unit 5, own words and pictures) ---------- */
  /* same 1/4, two shapes: 4 strips and 4 small squares of the same paper; dashed lines show both shaded parts are two 28×56 halves */
  var picSameQuarter = (function () {
    var s = '', i, P = '#fef3c7', O = '#f59e0b', SW = '3.5';
    function sq(x, y, w, h, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + STROKE + '" stroke-width="' + SW + '"/>'; }
    for (i = 0; i < 4; i++) s += sq(24 + i * 28, 24, 28, 112, i === 0 ? O : P);
    for (i = 0; i < 4; i++) s += sq(264 + (i % 2) * 56, 24 + Math.floor(i / 2) * 56, 56, 56, i === 0 ? O : P);
    var dash = ' stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    s += '<path d="M24,80 L52,80"' + dash + '<path d="M292,24 L292,80"' + dash;
    s += T(200, 92, '=', '=', { size: 40, weight: 800, fill: PURPLE });
    s += T(80, 172, '1 dải', '1 strip', { size: 22, weight: 800, fill: INK }) + T(320, 172, '1 ô', '1 square', { size: 22, weight: 800, fill: INK });
    return pic(s);
  })();
  /* small cake 112 long cut in 2 (piece 56), big cake 336 = 3 × 112 cut in 4 (piece 84): drawn to scale */
  var picWholeSize = pic(cut(32, 30, 112, 42, eq(2), 0) + cut(32, 114, 336, 42, eq(4), 0) +
    '<path d="M88,72 L88,166" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
    T(162, 52, '1/2 bánh nhỏ', '1/2 small cake', { size: 22, weight: 800, fill: INK, anchor: 'start' }) +
    T(32, 188, '1/4 bánh to', '1/4 big cake', { size: 22, weight: 800, fill: INK, anchor: 'start' }));
  /* `n` boxes of 3 things each, the first box highlighted; draw(x, y, on) draws one thing */
  function boxesOf3(n, x0, step, w, h, y0, gap, draw) {
    var s = '';
    for (var b = 0; b < n; b++) {
      var x = x0 + b * step, on = b === 0;
      s += '<rect x="' + x + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (on ? '#fef3c7' : '#ffffff') + '" stroke="' + (on ? '#d97706' : '#94a3b8') + '" stroke-width="' + (on ? 4 : 2.5) + '"/>';
      s += KL.svg.heap(x + w / 2, y0 + h / 2, 3, function (cx, cy) { return draw(cx, cy, on); }, gap);
    }
    return s;
  }
  /* 12 marbles: 4 bags of 3 (each marble is one <circle>) */
  var picBags12 = pic(boxesOf3(4, 16, 96, 80, 110, 26, 30, function (x, y, on) { return marble(x, y, on, 12); }) +
    T(200, 170, '12 viên bi · 4 túi', '12 marbles · 4 bags', { size: 22, weight: 800, fill: INK }) +
    T(200, 228, '1/4 = ?', '1/4 = ?', { size: 26, weight: 800, fill: PURPLE }), 250);
  /* 15 oranges: 5 plates of 3, each orange one <circle> with a leaf <path> */
  function orange(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#f97316" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M' + x + ',' + (y - 10) + ' q5,-7 10,-5 q-4,6 -10,5 z" fill="#16a34a"/>';
  }
  var picPlates15 = pic(boxesOf3(5, 12, 76, 68, 104, 28, 29, function (x, y) { return orange(x, y + 3); }) +
    T(200, 170, '15 quả cam · 5 đĩa', '15 oranges · 5 plates', { size: 22, weight: 800, fill: INK }) +
    T(200, 228, '1/5 = ?', '1/5 = ?', { size: 26, weight: 800, fill: PURPLE }), 250);

  /* Summary map: the whole lesson in four stacked pictures */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, stroke, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="368" height="204" rx="20" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 184, y + 138, title[0], title[1], { size: 22, weight: 800, fill: INK }) + (sum ? T(x + 184, y + 184, sum[0], sum[1], { size: 22, weight: 800, fill: ink }) : '');
    }
    var s = '<svg viewBox="0 0 400 884" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="884" fill="#f8fafc"/>';
    s += cell(16, 16, cut(36, 30, 256, 40, eq(3), 0) + tick(310, 38, 0.85) + cut(36, 84, 256, 40, [0.2, 0.5, 0.3], 0) + cross(312, 92, 0.85),
      ['Phải bằng nhau', 'Pieces must be EQUAL'], null, GREEN, GREEN);
    s += cell(16, 232, T(62, 272, '1/2', '1/2', { size: 24, weight: 800, fill: INK }) + cut(100, 246, 256, 38, eq(2), 0) +
      T(62, 322, '1/4', '1/4', { size: 24, weight: 800, fill: INK }) + cut(100, 296, 256, 38, eq(4), 0),
      ['Nhiều phần: phần bé hơn', 'More pieces: smaller pieces'], ['1/2 > 1/4', '1/2 > 1/4'], PURPLE, PURPLE);
    s += cell(16, 448, groups3(36, 462, 96, 0, 12),
      ['Một nhóm đồ vật', 'A group of things'], ['1/3 của 12 = 12 : 3', '1/3 of 12 = 12 ÷ 3'], '#9d174d', '#9d174d');
    s += cell(16, 664, cake(96, 720, 40, eq(2), 0) + cake(200, 720, 40, eq(3), 0) + cake(304, 720, 40, eq(4), 0),
      ['1/4: một phần tư', '1/4: one quarter'], ['1/2: một phần hai', '1/2: one half'], '#d97706', '#b45309');
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-fractions',
    version: 9,
    minutes: 18,
    summary: q('Hai cái bánh bằng nhau: cắt 2 phần hay 4 phần thì phần nào to hơn? Hiểu “một phần mấy” từ cái bánh.', 'Two equal cakes: is a piece bigger when cut in 2 or in 4? Understand “one of equal parts” from a cake.'),

    terms: [
      { vi: 'phần bằng nhau', en: 'equal parts' },
      { vi: 'một phần hai (một nửa)', en: 'one half', note: q('viết 1/2', 'written 1/2') },
      { vi: 'một phần ba', en: 'one third', note: q('viết 1/3', 'written 1/3') },
      { vi: 'một phần tư', en: 'one quarter', note: q('viết 1/4', 'written 1/4') },
      { vi: 'một phần năm', en: 'one fifth' },
      { vi: 'cả cái bánh', en: 'the whole', note: q('cái nguyên, chưa cắt', 'the whole cake, not cut yet') },
      { vi: 'dấu gạch (1/3)', en: 'fraction bar', note: q('số dưới gạch cho biết chia mấy phần bằng nhau', 'the number below the bar says how many equal parts') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Một phần mấy', en: 'Unit fractions' },
        url: 'https://www.youtube.com/watch?v=Gud0PAnEuHM' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Phân số của một nhóm đồ vật', en: 'Fractions of a set' },
        url: 'https://www.youtube.com/watch?v=b_QIsX1lyAs' }
    ],

    steps: {
      hook: {
        scenario: q('Mai và Nam có hai cái bánh to bằng nhau. Mai cắt bánh thành 2 phần bằng nhau.\nNam cắt bánh thành 4 phần bằng nhau. Mỗi bạn lấy một phần.', 'Mai and Nam have two cakes of the same size. Mai cuts her cake into 2 equal pieces.\nNam cuts his into 4 equal pieces. Each takes one piece.'),
        prompt: q('Phần của ai to hơn?', 'Whose piece is bigger?'),
        options: [
          { text: q('Của Nam, vì 4 lớn hơn 2', 'Nam’s, since 4 is bigger') },
          { text: q('Của Mai, vì ít phần hơn', 'Mai’s, with fewer pieces') },
          { text: q('Hai phần to bằng nhau', 'Both pieces are the same') }
        ],
        answer: 1,
        reveal: q('Phần của Mai to hơn. Cắt ít phần thì mỗi phần to.\nCắt nhiều phần thì mỗi phần bé. Hôm nay con sẽ tự thấy.', 'Mai’s piece is bigger. Fewer pieces means each piece is big.\nMore pieces means each piece is small. Today you will see it yourself.')
      },

      explore: {
        intro: q('Ba chế độ: **cắt bánh**, **so hai bánh**, **nhóm viên bi**. Bấm nút và chạm vào phần bánh.', 'Three views: **cut a cake**, **compare two cakes**, **a group of marbles**. Press the buttons and tap the pieces.'),
        widget: 'm3-fractions/slice-lab',
        tasks: [
          { id: 'equal', auto: true, text: q('Cắt bánh “Bằng nhau” thành 3 phần. Chạm vào một phần. Phần ấy tên là gì?', 'Cut the cake “Equal” into 3 pieces. Tap one piece. What is its name?') },
          { id: 'uneven', auto: true, text: q('Đổi sang “Không bằng nhau” rồi chạm vào một phần. Gọi tên được không? Vì sao?', 'Switch to “Not equal” and tap a piece. Can you name it? Why?') },
          { id: 'compare', auto: true, text: q('Vào chế độ “So sánh hai bánh”, chọn 2 và 8. Phần nào bé hơn?', 'In “Compare two cakes”: choose 2 and 8. Which piece is smaller?') },
          { id: 'group', auto: true, text: q('Vào chế độ “Nhóm viên bi”, chia 12 viên thành 3 nhóm. Một nhóm có mấy viên?', 'In “Group of marbles”: 12 marbles in 3 groups. How many in one group?') }
        ],
        phet: {
          sim: 'fractions-intro', locale: 'vi',
          title: q('Phân số: phần giới thiệu', 'Fractions: Intro'),
          task: q('Chọn chia 2 phần, tô đúng 1 ô. Rồi chọn chia 4 phần, tô đúng 1 ô. Ô nào bé hơn?', 'Choose 2 parts and colour exactly 1 cell. Then choose 4 parts and colour exactly 1 cell. Which cell is smaller?')
        }
      },

      why: {
        blocks: [
          { type: 'text', text: q('Cắt thành các phần **bằng nhau**, lấy một phần: đó là “**một phần mấy**”.', 'Cut into **equal** pieces and take one: that is “**one of the equal parts**”.') },
          { type: 'figure', svg: picEqual,
            alt: q('Thanh trên chia 3 phần bằng nhau, phần tô là 1/3, có dấu đúng. Thanh dưới chia 3 phần to nhỏ khác nhau, có dấu sai.', 'Top bar: 3 equal pieces, the coloured one is 1/3, with a tick. Bottom bar: 3 pieces of different sizes, with a cross.'),
            caption: q('Phải bằng nhau mới gọi là một phần ba.', 'Pieces must be equal to be called one third.') },
          { type: 'chain', title: q('Vì sao các phần phải bằng nhau?', 'Why must the pieces be equal?'), items: [
            { svg: picUneven, alt: q('Bánh cắt 3 phần to nhỏ khác nhau. Bạn có phần to thì cười, hai bạn có phần bé thì buồn.', 'A cake cut in 3 pieces of different sizes. The child with the big piece smiles, the two with small pieces are sad.'),
              text: q('Cắt to nhỏ khác nhau: ai lấy phần to được nhiều hơn.', 'Pieces of different sizes: whoever takes the big one gets more.') },
            { svg: picNoName, alt: q('Ba phần không bằng nhau, phần nào cũng có dấu hỏi. Chữ 1/3 bị gạch.', 'Three unequal pieces, each with a question mark. The word 1/3 is crossed out.'),
              text: q('Khi đó, “một phần ba” không cho biết phần to bao nhiêu.', 'Then “one third” does not tell you how big the piece is.') },
            { svg: picFair, alt: q('Bánh cắt 3 phần bằng nhau, mỗi phần là 1/3. Ba bạn đều cười.', 'A cake cut in 3 equal pieces, each is 1/3. All three children smile.'),
              text: q('3 phần bằng nhau: ai cũng được phần như nhau.', '3 equal pieces: everyone gets the same.') }
          ] },
          { type: 'check', question: { id: 'c-equal', type: 'mcq',
            prompt: q('Bánh cắt 3 phần: một phần to, hai phần bé. Phần to có là “một phần ba” không?', 'A cake is cut in 3 pieces: one big, two small. Is the big piece “one third”?'),
            figure: { svg: picBigSmall, alt: q('Cái bánh tròn cắt 3 phần: một nửa to tô màu và hai phần bé.', 'A round cake cut in 3 pieces: one big coloured half and two small pieces.') },
            options: [
              { text: q('Không, vì ba miếng to nhỏ khác nhau', 'No, because the three pieces differ'), correct: true, feedback: q('Đúng! Phải bằng nhau mới gọi là một phần ba.', 'Yes! The pieces must be equal to say one third.') },
              { text: q('Có, vì cái bánh được cắt thành 3 phần', 'Yes, because the cake is cut in 3 pieces'), feedback: q('Có 3 phần chưa đủ. Ở máy, cắt “Không bằng nhau” rồi chạm một phần: máy không gọi tên.', 'Having 3 pieces is not enough. In the lab, cut “Not equal” and tap a piece: it has no name.') },
              { text: q('Có, vì nó là phần to nhất', 'Yes, because it is the biggest'), feedback: q('Phần to nhất to hơn một phần ba. Ba phần phải to bằng nhau.', 'The biggest piece is bigger than one third. All three pieces must be the same size.') }
            ],
            explain: q('Một phần mấy chỉ có khi các phần bằng nhau.', 'A unit fraction exists only when the pieces are equal.') } },
          { type: 'callout', kind: 'myth', text: q('**“Số lớn hơn thì phần to hơn.”** Sai! 4 lớn hơn 2, nhưng 1/4 bé hơn 1/2. Số dưới gạch là **số phần**, không phải cỡ phần.', '**“A bigger number means a bigger piece.”** Wrong! 4 is bigger than 2, but 1/4 is smaller than 1/2. The bottom number is **how many pieces**, not their size.') },
          { type: 'chain', title: q('Vì sao nhiều phần hơn thì mỗi phần bé hơn?', 'Why are pieces smaller when there are more of them?'), items: [
            { svg: picWhole, alt: q('Một cái bánh dài, chưa cắt.', 'One long cake, not cut yet.'),
              text: q('Cái bánh chỉ có một cái.', 'There is only one cake.') },
            { svg: picCuts, alt: q('Cùng cái bánh đó: một lần cắt 2 phần, một lần cắt 4 phần.', 'The same cake: once cut in 2 pieces, once cut in 4 pieces.'),
              text: q('Cắt càng nhiều phần, mỗi phần càng ít bánh.', 'The more pieces we cut, the less cake in each piece.') },
            { svg: picSmaller, alt: q('Phần 1/2 dài gấp đôi phần 1/4. 1/2 lớn hơn 1/4.', 'The 1/2 piece is twice as long as the 1/4 piece. 1/2 is bigger than 1/4.'),
              text: q('Vậy mỗi phần bé hơn.', 'So each piece is smaller.') },
            { svg: picLadder, alt: q('Bốn thanh bằng nhau chia 2, 3, 4 và 8 phần. Phần tô màu bé dần.', 'Four equal bars cut in 2, 3, 4 and 8 pieces. The coloured piece gets smaller.'),
              text: q('Vì vậy 1/2 > 1/3 > 1/4 > 1/8.', 'So 1/2 > 1/3 > 1/4 > 1/8.') }
          ] },
          { type: 'check', question: { id: 'c-small', type: 'mcq',
            prompt: q('Cùng một cái bánh. Phần nào bé hơn: 1/3 hay 1/5?', 'The same cake. Which piece is smaller: 1/3 or 1/5?'),
            options: [
              { text: q('1/5', '1/5'), correct: true, feedback: q('Đúng! Cắt 5 phần thì mỗi phần bé hơn cắt 3 phần.', 'Yes! With 5 pieces each piece is smaller than with 3.') },
              { text: q('1/3', '1/3'), feedback: q('Cắt 3 phần thì mỗi phần to hơn cắt 5 phần. Nhìn lại các thanh 1/2, 1/3, 1/4, 1/8.', 'With 3 pieces each piece is bigger than with 5. Look at the bars for 1/2, 1/3, 1/4, 1/8 again.') },
              { text: q('Hai phần bằng nhau', 'They are equal'), feedback: q('Chia khác số phần thì phần khác cỡ. 1/5 và 1/3 không bằng nhau.', 'Different numbers of pieces give different sizes. 1/5 and 1/3 are not equal.') }
            ],
            explain: q('Nhiều phần hơn, mỗi phần bé hơn.', 'More pieces, smaller pieces.') } },
          { type: 'chain', title: q('Một phần mấy của một nhóm đồ vật', 'One part of a group of things'), items: [
            { svg: pic12, alt: q('12 viên bi xếp hai hàng, mỗi hàng 6 viên.', '12 marbles in two rows of 6.'),
              text: q('Không chỉ bánh mới chia được. Con có 12 viên bi.', 'Not only cakes can be cut. You have 12 marbles.') },
            { svg: picGroups, alt: q('12 viên bi chia vào 3 hộp, mỗi hộp 4 viên.', '12 marbles in 3 boxes, 4 in each.'),
              text: q('Chia 12 viên thành 3 nhóm bằng nhau. Mỗi nhóm 4 viên.', 'Split 12 marbles into 3 equal groups. Each group has 4.') },
            { svg: picThird, alt: q('Một trong ba hộp được tô màu. 1/3 của 12 = 4.', 'One of the three boxes is coloured. 1/3 of 12 = 4.'),
              text: q('Một nhóm là 1/3 của 12 viên. Vậy 1/3 của 12 là 4.', 'One group is 1/3 of the 12 marbles. So 1/3 of 12 is 4.') },
            { svg: picDivide, alt: q('1/3 của 12 chính là phép chia 12 : 3 = 4.', '1/3 of 12 is the division 12 ÷ 3 = 4.'),
              text: q('Đó chính là phép chia ở bài trước: 12 : 3 = 4.', 'That is the division from the last lesson: 12 ÷ 3 = 4.') }
          ] },
          { type: 'check', question: { id: 'm3-frac-apply-12marbles', type: 'mcq',
            prompt: q('An xếp đều 12 viên bi vào 4 túi rồi tặng bạn 1/4 số bi đó. An tặng mấy viên bi?', 'An puts 12 marbles equally into 4 bags and gives a friend 1/4 of them. How many marbles does An give?'),
            figure: { svg: picBags12, alt: q('12 viên bi chia đều vào 4 túi, mỗi túi 3 viên bi; túi đầu tiên được tô màu cam.', '12 marbles split equally into 4 bags of 3 marbles each; the first bag is shaded orange.') },
            options: [
              { text: q('3 viên bi', '3 marbles'), correct: true, feedback: q('Chia đều 12 viên vào 4 túi thì mỗi túi có đúng 3 viên bi (vì 3 × 4 = 12).', 'Splitting 12 marbles equally into 4 bags puts 3 marbles in each bag.') },
              { text: q('4 viên bi', '4 marbles'), feedback: q('4 là số túi, không phải số bi trong một túi. Con đếm số bi trong một túi màu cam nhé.', '4 is the number of bags, not marbles in one bag. Count the marbles in the orange bag.') },
              { text: q('8 viên bi', '8 marbles'), feedback: q('8 là 12 trừ 4. Muốn tìm 1/4 của 12 viên bi, ta chia cho 4 chứ không trừ đi 4.', '8 is 12 minus 4. To find 1/4 of 12 marbles, divide by 4 instead of subtracting 4.') }
            ],
            explain: q('Chia đều 12 viên bi cho 4 túi, mỗi túi được 3 viên bi.', 'Splitting 12 marbles equally into 4 bags gives 3 marbles per bag.') } },
          { type: 'callout', kind: 'myth', text: q('**“Phân số chỉ dùng cho hình tròn.”** Không! Bánh tròn, thanh dài, nhóm bi, sợi dây đều chia được thành các phần bằng nhau.', '**“Fractions are only for circles.”** No! A round cake, a bar, a group of marbles or a string can all be cut into equal parts.') },
          { type: 'figure', svg: picAnyShape,
            alt: q('Bánh tròn chia 2 phần, thanh chia 3 phần, 4 viên bi chia 2 nhóm, sợi dây chia 4 đoạn bằng nhau. Mỗi cái có một phần tô màu.', 'A round cake in 2 pieces, a bar in 3, 4 marbles in 2 groups, a string in 4 equal bits. One part of each is coloured.') },
          { type: 'figure', id: 'm3-frac-same-quarter', svg: picSameQuarter,
            alt: q('Hai tờ giấy vuông bằng nhau: tờ trái chia 4 dải dọc tô 1 dải, tờ phải chia 4 ô vuông nhỏ tô 1 ô. Cả hai phần tô đều là 1/4 và bằng nhau.', 'Two equal square papers: left cut into 4 strips with 1 shaded, right cut into 4 small squares with 1 shaded. Both shaded parts are 1/4 and equal.'),
            caption: q('Hai tờ giấy bằng nhau cắt khác kiểu: mỗi phần tô đều là 1/4.', 'Two equal papers cut two ways: each shaded part is still 1/4.') },
          { type: 'callout', kind: 'model', text: q('Lớp 3 mình chỉ học “một phần mấy”: lấy đúng **một** phần. Chưa cộng, trừ phân số.', 'In grade 3 we only learn “one of equal parts”: taking exactly **one** piece. We do not add or subtract fractions yet.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ 4 hình quanh một cái bánh chia 3. Phải bằng nhau: thanh bằng nhau có dấu đúng, thanh không bằng nhau có dấu sai. Nhiều phần thì phần bé hơn: 1/2 > 1/4. Một nhóm đồ vật: 12 viên bi trong 3 hộp, 1/3 của 12 = 12 : 3. Cách đọc: 1/2 một phần hai, 1/4 một phần tư.', 'A map of 4 pictures around a cake cut in 3. Pieces must be equal: an equal bar with a tick, an unequal bar with a cross. More pieces, smaller pieces: 1/2 > 1/4. A group of things: 12 marbles in 3 boxes, 1/3 of 12 = 12 ÷ 3. How we say them: 1/2 one half, 1/4 one quarter.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picEqual, alt: q('Thanh chia 3 phần bằng nhau có dấu đúng, thanh không bằng nhau có dấu sai.', 'An equal 3-piece bar with a tick, an unequal one with a cross.'),
            text: q('Chia bằng nhau, lấy một phần.', 'Cut equal pieces, take one.') },
          { svg: picNoName, alt: q('Ba phần không bằng nhau, 1/3 bị gạch.', 'Three unequal pieces, 1/3 crossed out.'),
            text: q('Không bằng nhau: không gọi được tên.', 'Not equal: no name.') },
          { svg: picSmaller, alt: q('Phần 1/2 to hơn phần 1/4.', 'The 1/2 piece is bigger than the 1/4 piece.'),
            text: q('Nhiều phần hơn, mỗi phần bé hơn.', 'More pieces, smaller pieces.') },
          { svg: picThird, alt: q('12 viên bi trong 3 hộp, một hộp là 1/3 của 12.', '12 marbles in 3 boxes, one box is 1/3 of 12.'),
            text: q('1/3 của 12 là 12 : 3.', '1/3 of 12 is 12 ÷ 3.') },
          { svg: picAnyShape, alt: q('Bánh, thanh, bi và dây đều chia được thành phần bằng nhau.', 'A cake, a bar, marbles and a string can all be cut into equal parts.'),
            text: q('Bánh, thanh, bi, dây đều chia được.', 'Cakes, bars, marbles, string: all work.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('1/3 của 12 chính là phép chia 12 : 3.', '1/3 of 12 is just the division 12 ÷ 3.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-which', type: 'mcq', kind: 'explain',
            prompt: q('Ở hình nào, phần tô màu là “một phần ba”?', 'In which picture is the coloured piece “one third”?'),
            figure: { svg: figWhich, alt: q('Ba thanh A, B, C. A chia 3 phần bằng nhau. B chia 3 phần không bằng nhau. C chia 4 phần bằng nhau. Mỗi thanh có phần đầu tô màu.', 'Three bars A, B, C. A has 3 equal pieces. B has 3 unequal pieces. C has 4 equal pieces. Each has its first piece coloured.') },
            options: [
              { text: q('Hình A', 'Picture A'), correct: true, feedback: q('Đúng! 3 phần bằng nhau, lấy một phần.', 'Yes! 3 equal pieces, take one.') },
              { text: q('Hình B', 'Picture B'), feedback: q('B cũng có 3 phần, nhưng các phần không bằng nhau.', 'B also has 3 pieces, but they are not equal.') },
              { text: q('Hình C', 'Picture C'), feedback: q('C có 4 phần bằng nhau, nên phần tô là một phần tư.', 'C has 4 equal pieces, so the coloured piece is one quarter.') }
            ],
            explain: q('Cần đủ hai điều. Phải đúng số phần, và các phần phải bằng nhau.', 'You need two things: the right number of pieces, and equal pieces.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lan cắt sợi dây thành 4 đoạn dài ngắn khác nhau. Lan lấy đoạn dài nhất và nói: “Tớ lấy một phần tư sợi dây.” Lan sai ở đâu?', 'Lan cuts a rope into 4 pieces of different lengths. She takes the longest one and says: “I take one quarter of the rope.” What is wrong?'),
            options: [
              { text: q('Các đoạn không bằng nhau nên không gọi là một phần tư', 'The pieces are not equal, so it is not one quarter'), correct: true, feedback: q('Đúng! Phải cắt 4 đoạn dài bằng nhau.', 'Yes! The 4 pieces must be equally long.') },
              { text: q('Lan phải lấy đoạn ngắn nhất mới là một phần tư', 'Lan must take the shortest piece for one quarter'), feedback: q('Đoạn ngắn nhất cũng không phải một phần tư, vì bốn đoạn không bằng nhau. Chỗ sai là các đoạn dài ngắn khác nhau.', 'The shortest piece is not one quarter either, because the four pieces are not equal. What is wrong is that the pieces differ in length.') },
              { text: q('Lan không sai: có 4 đoạn, lấy một đoạn là một phần tư', 'Lan is right: 4 pieces, take one, that is one quarter'), feedback: q('Các đoạn dài ngắn khác nhau. Con thử so đoạn dài nhất với một đoạn của cách cắt 4 đoạn bằng nhau xem.', 'The pieces differ in length. Compare the longest piece with one piece of an equal 4-way cut.') }
            ],
            explain: q('Phải chia 4 đoạn bằng nhau mới gọi được “một phần tư”.', 'The pieces must be equal to say “one quarter”.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nam cắt bánh thành 4 phần bằng nhau. Nếu cắt thành 8 phần bằng nhau thì mỗi phần thế nào?', 'Nam cuts a cake into 4 equal pieces. If he cuts 8 equal pieces instead, each piece is...'),
            options: [
              { text: q('Bé hơn, vì chia nhiều phần', 'Smaller, as there are more pieces'), correct: true, feedback: q('Đúng! Cùng một cái bánh chia cho nhiều phần hơn nên mỗi phần bé đi.', 'Yes! The same cake shared by more pieces makes each piece smaller.') },
              { text: q('To hơn, vì 8 lớn hơn 4', 'Bigger, because 8 is bigger than 4'), feedback: q('Số 8 lớn hơn, nhưng là số phần, không phải cỡ phần. Con xem lại thanh 1/4 và 1/8.', 'The 8 is bigger, but it counts pieces, not size. Look again at the 1/4 and 1/8 bars.') },
              { text: q('Vẫn to bằng lúc chia 4 phần', 'Still the same size as before'), feedback: q('Cái bánh không đổi nhưng chia nhiều phần hơn, nên mỗi phần phải khác.', 'The cake is the same but cut into more pieces, so each piece must change.') }
            ],
            explain: q('Nhiều phần hơn thì mỗi phần bé hơn.', 'More pieces make each piece smaller.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Cùng một cái bánh. Con hãy xếp các phần từ bé nhất đến lớn nhất.', 'The same cake. Put the pieces from SMALLEST to BIGGEST:'),
            items: [
              { text: q('1/8', '1/8') }, { text: q('1/4', '1/4') }, { text: q('1/3', '1/3') }, { text: q('1/2', '1/2') }
            ],
            wrongFeedback: q('Con nhớ nhé, càng chia nhiều phần thì mỗi phần càng bé. Số nào chia nhiều phần nhất?', 'Remember: more pieces means smaller pieces. Which one has the most pieces?'),
            explain: q('1/8 bé nhất vì chia 8 phần. 1/2 lớn nhất vì chỉ chia 2 phần.', '1/8 is smallest because there are 8 pieces. 1/2 is biggest because there are only 2.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Cách cắt nào cho một phần mà con gọi được tên?', 'Which cuts give a piece we can name as “one of the parts”?'),
            buckets: [ { id: 'yes', label: q('Gọi được tên', 'Can be named') }, { id: 'no', label: q('Không gọi được', 'Cannot be named') } ],
            items: [
              { text: q('4 phần bằng nhau', '4 equal pieces'), bucket: 'yes', feedback: q('Bằng nhau, nên một phần là một phần tư.', 'Equal, so one piece is one quarter.') },
              { text: q('5 phần bằng nhau', '5 equal pieces'), bucket: 'yes', feedback: q('Bằng nhau, nên một phần là một phần năm.', 'Equal, so one piece is one fifth.') },
              { text: q('3 phần cắt bừa, to nhỏ khác nhau', '3 pieces cut at random, different sizes'), bucket: 'no', feedback: q('Không bằng nhau, nên không gọi là một phần ba.', 'Not equal, so we cannot call it one third.') },
              { text: q('2 phần: một to, một bé', '2 pieces: one big, one small'), bucket: 'no', feedback: q('Muốn gọi “một nửa” thì hai phần phải bằng nhau.', 'To say “one half” the two pieces must be equal.') },
              { text: q('6 phần bằng nhau', '6 equal pieces'), bucket: 'yes', feedback: q('Bằng nhau, nên một phần là một phần sáu.', 'Equal, so one piece is one sixth.') }
            ],
            explain: q('Bằng nhau thì gọi được tên. Không bằng nhau thì không.', 'Equal pieces can be named. Unequal ones cannot.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối một phần tư với phép chia cho 4\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Phép chia</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Division</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">16 : 4 = 4</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Chia đều 16 thành 4 phần</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Split 16 into 4 equal groups</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Một phần tư (1/4)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">One quarter (1/4)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">1/4 của 16 = 4</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">1/4 of 16 = 4</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Lấy 1 phần trong 4 phần đều</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Take 1 of the 4 equal parts</text></g></svg>", alt: {"vi":"Ví dụ nối bài: tìm một phần tư của 16 viên là chia đều 16 cho 4 để lấy 1 phần.","en":"Bridge example: finding one quarter of 16 items means dividing 16 equally by 4."} },
            prompt: q('Muốn tìm 1/4 của 32 viên kẹo, ta làm phép tính nào?', 'To find 1/4 of 32 candies, which calculation do we do?'),
            options: [
              { text: q('32 : 4', '32 ÷ 4'), correct: true, feedback: q('Đúng! Chia 32 viên thành 4 nhóm bằng nhau: mỗi nhóm 8 viên.', 'Yes! Split 32 candies into 4 equal groups: 8 in each.') },
              { text: q('4 : 32', '4 ÷ 32'), feedback: q('Trong phép chia, con không đổi chỗ hai số được. Con nghĩ xem, ta chia số kẹo cho số nhóm, hay số nhóm cho số kẹo?', 'We cannot swap in a division. Think: do we divide the candies by the groups, or the groups by the candies?') },
              { text: q('32 × 4', '32 × 4'), feedback: q('Nhân sẽ làm số to lên 128. Mà 1/4 của 32 phải bé hơn 32.', 'Multiplying gives 128. But 1/4 of 32 must be smaller than 32.') }
            ],
            explain: q('Một phần mấy của một nhóm là phép chia.', 'One part of a group is a division.') },

          { id: 'p-number', type: 'numeric', kind: 'compute',
            prompt: q('1/3 của 27 viên bi là bao nhiêu viên?', 'How many marbles is 1/3 of 27?'),
            answer: 9, tolerance: 0, unit: q('viên', 'marbles'),
            commonErrors: [
              { value: 3, feedback: q('3 là số nhóm. Ta hỏi mỗi nhóm có mấy viên.', '3 is the number of groups. We want how many in one group.') },
              { value: 81, feedback: q('81 là 27 × 3. 1/3 của 27 phải bé hơn 27.', '81 is 27 × 3. 1/3 of 27 must be less than 27.') }
            ],
            wrongFeedback: q('Chia 27 viên bi thành 3 nhóm bằng nhau. Mỗi nhóm có mấy viên?', 'Split 27 marbles into 3 equal groups. How many in each?'),
            explain: q('1/3 của 27 là 27 : 3 = 9.', '1/3 of 27 is 27 ÷ 3 = 9.') },

          { id: 'm3-frac-apply-15oranges-fifth', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ xếp đều 15 quả cam vào 5 đĩa. Cả nhà ăn 1/5 số cam đó. Cả nhà ăn mấy quả?', 'Mum puts 15 oranges equally on 5 plates. The family eats 1/5 of them. How many oranges were eaten?'),
            figure: { svg: picPlates15, alt: q('15 quả cam xếp đều trên 5 đĩa, mỗi đĩa 3 quả cam; đĩa đầu tiên được tô nổi bật.', '15 oranges placed equally on 5 plates of 3 oranges each; the first plate is highlighted.') },
            options: [
              { text: q('3 quả cam', '3 oranges'), correct: true, feedback: q('Chia đều 15 quả vào 5 đĩa, mỗi đĩa có 15 : 5 = 3 quả cam.', 'Splitting 15 oranges equally onto 5 plates gives 15 ÷ 5 = 3 oranges per plate.') },
              { text: q('5 quả cam', '5 oranges'), feedback: q('5 là số đĩa cam, không phải số cam trên mỗi đĩa. Con đếm số quả trên đĩa được khoanh nhé.', '5 is the number of plates, not oranges on one plate. Count the oranges on the highlighted plate.') },
              { text: q('10 quả cam', '10 oranges'), feedback: q('10 là 15 trừ 5. Tìm 1/5 của 15 quả cam là phép chia 15 : 5, không phải phép trừ.', '10 is 15 minus 5. Finding 1/5 of 15 oranges uses 15 ÷ 5, not subtraction.') }
            ],
            explain: q('1/5 của 15 quả cam là 15 : 5 = 3 quả cam.', '1/5 of 15 oranges is 15 ÷ 5 = 3 oranges.') }
        ]
      },

      apply: {
        intro: q('Phân số có trong bữa ăn, trò chơi, chia đồ. Luôn hỏi: **các phần có bằng nhau không?**', 'Fractions are in meals, games and sharing. Always ask: **are the parts equal?**'),
        figure: { svg: figPizza,
          alt: q('Hai cái bánh pizza giống nhau. Một cái cắt 4 phần, một cái cắt 2 phần.', 'Two identical pizzas. One cut in 4 pieces, one cut in 2.'),
          caption: q('Cùng một cái bánh, hai cách cắt.', 'The same pizza, two ways to cut.') },
        questions: [
          { id: 'a-pizza', type: 'mcq', kind: 'real-world',
            prompt: q('4 bạn chia đều một cái bánh pizza. Mỗi bạn nhận một phần như thế nào?', '4 friends share a pizza equally. What part does each friend get?'),
            options: [
              { text: q('Một phần tư', 'One quarter'), correct: true, feedback: q('Đúng! 4 phần bằng nhau, mỗi bạn một phần.', 'Yes! 4 equal pieces, one for each friend.') },
              { text: q('Một phần hai', 'One half'), feedback: q('Một phần hai là chia cho 2 bạn. Ở đây có 4 bạn.', 'One half is for 2 friends. Here there are 4.') },
              { text: q('Một phần ba', 'One third'), feedback: q('Một phần ba là chia cho 3 bạn.', 'One third is for 3 friends.') }
            ],
            explain: q('Chia đều cho mấy bạn thì mỗi bạn được một phần mấy.', 'Share equally among 4 friends: each gets one quarter. Among 3: one third.') },

          { id: 'a-compare', type: 'mcq', kind: 'real-world',
            prompt: q('Hai bạn ăn hai cái bánh giống nhau. Mai ăn 1/6 cái bánh, Nam ăn 1/3 cái bánh. Ai ăn nhiều hơn?', 'Two friends eat two identical cakes. Mai eats 1/6 of a cake, Nam eats 1/3. Who eats more?'),
            options: [
              { text: q('Nam, vì 1/3 to hơn 1/6', 'Nam, because 1/3 is bigger'), correct: true, feedback: q('Đúng! 1/3 to hơn 1/6 vì chia ít phần hơn.', 'Yes! 1/3 is bigger than 1/6 because there are fewer pieces.') },
              { text: q('Mai, vì 6 lớn hơn 3', 'Mai, because 6 is bigger than 3'), feedback: q('6 là số phần, không phải cỡ phần. Nhiều phần hơn thì phần bé hơn.', '6 counts pieces, not size. More pieces means smaller pieces.') },
              { text: q('Hai bạn ăn nhiều như nhau', 'They eat the same amount'), feedback: q('1/3 và 1/6 khác nhau. Con xem lại chế độ so sánh hai bánh.', '1/3 and 1/6 are different. Look at the compare view again.') }
            ],
            explain: q('Cùng một cái bánh: ít phần hơn thì mỗi phần to hơn.', 'Same cake: fewer pieces, bigger pieces.') },

          { id: 'a-size', type: 'mcq', kind: 'what-if',
            prompt: q('Mai có một cái bánh to, Nam có một cái bánh bé. Mỗi bạn ăn một nửa cái bánh của mình. Ai ăn nhiều bánh hơn?', 'Mai has a BIG cake and Nam has a SMALL cake. Each eats half of their own cake. Who eats more cake?'),
            options: [
              { text: q('Mai, vì nửa bánh to thì to hơn', 'Mai, because half of a big cake is bigger'), correct: true, feedback: q('Đúng! Bánh to thì một nửa cũng to. Bánh bé thì một nửa cũng bé.', 'Yes! A big cake has a big half. A small cake has a small half.') },
              { text: q('Bằng nhau, vì hai bạn đều ăn nửa', 'The same, because both are half'), feedback: q('Cùng là 1/2 nhưng hai cái bánh to nhỏ khác nhau. Con thử vẽ hai cái bánh đó rồi tô một nửa mỗi cái xem.', 'Both are 1/2 but the cakes differ in size. Try drawing both cakes and colouring half of each.') },
              { text: q('Nam, vì bánh bé nên dễ ăn hết', 'Nam, because a small cake is easy to finish'), feedback: q('Nam ăn một nửa bánh bé, được ít hơn một nửa bánh to.', 'Nam eats half of a small cake, which is less than half of a big cake.') }
            ],
            explain: q('Bánh to và bánh bé thì nửa bánh cũng khác nhau. Muốn so, hai cái bánh phải to bằng nhau.', 'Half of a big cake is not the same as half of a small cake. To compare, the two cakes must be the same size.') },

          { id: 'm3-frac-whatif-whole', type: 'mcq', kind: 'what-if',
            prompt: q('Bánh to dài gấp 3 lần bánh nhỏ. Con nhìn hình: 1/2 bánh nhỏ hay 1/4 bánh to nhiều hơn?', 'The big cake is 3 times as long as the small cake. Look: is 1/2 of the small cake or 1/4 of the big cake more?'),
            figure: { svg: picWholeSize, alt: q('Hai thanh bánh vẽ đúng tỉ lệ, bánh to dài gấp 3 bánh nhỏ. Phần tô 1/4 bánh to dài hơn hẳn phần tô 1/2 bánh nhỏ.', 'Two cake bars drawn to scale, the big one 3 times as long. The shaded 1/4 of the big cake is clearly longer than 1/2 of the small cake.') },
            options: [
              { text: q('1/4 bánh to, vì bánh to dài gấp 3', '1/4 of the big cake, which is 3 times longer'), correct: true, feedback: q('Bánh to gấp 3 nên 1/4 của nó vẫn dài hơn 1/2 bánh nhỏ. Muốn so “một phần mấy” phải xem cái nguyên.', 'The big cake is 3 times as long, so 1/4 of it beats 1/2 of the small one. Always check the whole first.') },
              { text: q('1/2 bánh nhỏ, vì 1/2 luôn lớn hơn 1/4', '1/2 of the small cake, as 1/2 beats 1/4'), feedback: q('1/2 chỉ lớn hơn 1/4 khi cắt trên hai cái bánh bằng nhau. Ở đây bánh to gấp 3 lần bánh nhỏ.', '1/2 is bigger than 1/4 only for equal cakes. Here the big cake is 3 times as big.') },
              { text: q('Hai phần bánh tô màu dài bằng nhau', 'The two shaded pieces are equally long'), feedback: q('Con so trực tiếp hai phần màu cam trong hình: phần của bánh to dài hơn phần của bánh nhỏ.', 'Compare the two orange pieces in the picture: the piece from the big cake is longer.') }
            ],
            explain: q('Muốn so sánh 1/2 với 1/4 thì hai cái bánh phải bằng nhau. Bánh khác cỡ thì phần 1/4 vẫn có thể to hơn 1/2.', 'To compare 1/2 and 1/4, the two cakes must be the same size. With a much bigger cake, 1/4 can be larger than 1/2.') },

          { id: 'a-group', type: 'mcq', kind: 'real-world',
            prompt: q('18 cái kẹo chia đều cho 3 bạn. Mỗi bạn được 1/3 số kẹo. Đó là mấy cái kẹo?', '18 candies are shared equally among 3 friends. Each gets 1/3 of them. How many candies is that?'),
            options: [
              { text: q('6 cái', '6 candies'), correct: true, feedback: q('Đúng! 18 : 3 = 6.', 'Yes! 18 ÷ 3 = 6.') },
              { text: q('3 cái', '3 candies'), feedback: q('3 là số bạn, không phải số kẹo mỗi bạn. Con thử chia số kẹo cho số bạn xem.', '3 is the number of friends, not the candies each gets. Try dividing the candies by the number of friends.') },
              { text: q('15 cái', '15 candies'), feedback: q('15 là 18 trừ 3. Ta không trừ, ta chia.', '15 is 18 minus 3. We do not subtract, we divide.') }
            ],
            explain: q('1/3 của 18 = 18 : 3 = 6.', '1/3 of 18 = 18 ÷ 3 = 6.') }
        ],
        mission: q('Gấp đôi tờ giấy: hai nửa có khít nhau không? Gấp tiếp được 4 phần. So 1/2 với 1/4. Rồi chia 12 hạt đậu thành 3 nhóm bằng nhau.', 'Fold a paper in half: do the halves match? Fold again to get 4 parts. Compare 1/2 with 1/4. Then split 12 beans into 3 equal groups.')
      },

      review: {
        cards: [
          { id: 'what', front: q('“Một phần ba” cái bánh là gì?', 'What is “one third” of a cake?'),
            back: q('Chia bánh thành 3 phần bằng nhau, rồi lấy một phần.', 'Cut the cake into 3 EQUAL pieces and take one.'),
            figure: { svg: figEqual, alt: q('Thanh chia 3 phần bằng nhau và 3 phần không bằng nhau.', 'A bar cut in 3 equal pieces and a bar cut in 3 unequal pieces.') } },
          { id: 'equal', front: q('Vì sao các phần phải bằng nhau?', 'Why must the pieces be equal?'),
            back: q('Nếu không, tên “một phần ba” không cho biết phần to cỡ nào, và chia như vậy cũng không công bằng.', 'Otherwise “one third” does not tell the size and is not fair.') },
          { id: 'smaller', front: q('1/2 hay 1/4 bé hơn? Vì sao?', 'Which is smaller, 1/2 or 1/4? Why?'),
            back: q('1/4 bé hơn. Chia nhiều phần hơn thì mỗi phần bé hơn.', '1/4 is smaller. More pieces make each piece smaller.') },
          { id: 'myth-num', front: q('Số dưới gạch càng lớn thì phần càng to. Câu này đúng hay sai?', 'True or false: a bigger number below the bar means a bigger piece?'),
            back: q('Sai. Số dưới gạch là số phần. Nhiều phần hơn thì phần bé hơn.', 'False. The bottom number counts pieces. More pieces means smaller pieces.') },
          { id: 'group', front: q('1/3 của 12 viên bi là mấy viên?', 'How many marbles is 1/3 of 12?'),
            back: q('4 viên, vì 12 : 3 = 4.', '4 marbles, because 12 ÷ 3 = 4.'),
            figure: { svg: figGroup, alt: q('12 viên bi chia 3 nhóm, mỗi nhóm 4.', '12 marbles in 3 groups of 4.') } },
          { id: 'link-div', front: q('Một phần mấy của một nhóm nối với phép tính nào?', 'Which operation connects to one part of a group?'),
            back: q('Phép chia. Muốn tìm 1/4 của một nhóm, ta chia đều số đó cho 4.', 'Division. To find 1/4 of a group, divide the total by 4.') },
          { id: 'whole', front: q('Nửa cái bánh to và nửa cái bánh bé có bằng nhau không?', 'Are half of a big cake and half of a small cake equal?'),
            back: q('Không. Bánh to và bánh bé thì nửa bánh cũng khác nhau. Muốn so, hai bánh phải to bằng nhau.', 'No. Half of a big cake and half of a small cake are different. To compare, the cakes must be the same size.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-fractions", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"104\" cy=\"96\" r=\"58\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M104,96 L104,38 A58,58 0 0 1 104,154 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"104\" y1=\"96\" x2=\"104\" y2=\"154\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"104\" y=\"192\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Mai: 1/2</text><circle cx=\"200\" cy=\"96\" r=\"22\" fill=\"#2563eb\"/><text x=\"200\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text><circle cx=\"296\" cy=\"96\" r=\"58\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M296,96 L296,38 A58,58 0 0 1 354,96 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"296\" y1=\"96\" x2=\"354\" y2=\"96\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"296\" y1=\"96\" x2=\"296\" y2=\"154\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"296\" y1=\"96\" x2=\"238\" y2=\"96\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"296\" y=\"192\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">Nam: 1/4</text></svg>",
  "alt": {
   "vi": "Hai bánh tròn: Mai 1/2 và Nam 1/4 với dấu hỏi",
   "en": "Two cakes: Mai 1/2 and Nam 1/4 with question mark"
  }
 },
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"132\" y=\"24\" width=\"136\" height=\"64\" rx=\"14\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"200\" y=\"66\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">1/4 ?</text><path d=\"M110,92 L120,128\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect class=\"rope\" x=\"40\" y=\"132\" width=\"140\" height=\"26\" rx=\"6\" fill=\"#ea580c\" stroke=\"#78350f\" stroke-width=\"3\"/><rect class=\"rope\" x=\"180\" y=\"132\" width=\"60\" height=\"26\" rx=\"6\" fill=\"#fde68a\" stroke=\"#78350f\" stroke-width=\"3\"/><rect class=\"rope\" x=\"240\" y=\"132\" width=\"80\" height=\"26\" rx=\"6\" fill=\"#fde68a\" stroke=\"#78350f\" stroke-width=\"3\"/><rect class=\"rope\" x=\"320\" y=\"132\" width=\"40\" height=\"26\" rx=\"6\" fill=\"#fde68a\" stroke=\"#78350f\" stroke-width=\"3\"/></svg>",
   "alt": {
    "vi": "Sợi dây cắt thành 4 đoạn dài ngắn khác nhau, đoạn dài nhất tô cam, bên trên ghi 1/4 ?",
    "en": "A rope cut into 4 pieces of different lengths, the longest shaded orange, with 1/4 ? above it"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><circle cx=\"96\" cy=\"102\" r=\"58\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M96,102 L96,44 A58,58 0 0 1 154,102 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"96\" y1=\"102\" x2=\"154\" y2=\"102\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"96\" y1=\"102\" x2=\"96\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"96\" y1=\"102\" x2=\"38\" y2=\"102\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"96\" y=\"192\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">1/4</text><line x1=\"168\" y1=\"102\" x2=\"224\" y2=\"102\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"232,102 224,105.6 224,98.4\" fill=\"#ea580c\"/><circle cx=\"304\" cy=\"102\" r=\"58\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M304,102 L304,44 A58,58 0 0 1 345,61 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"304\" y1=\"102\" x2=\"345\" y2=\"61\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"304\" y1=\"102\" x2=\"362\" y2=\"102\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"304\" y1=\"102\" x2=\"345\" y2=\"143\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"304\" y1=\"102\" x2=\"304\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"304\" y1=\"102\" x2=\"263\" y2=\"143\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"304\" y1=\"102\" x2=\"246\" y2=\"102\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"304\" y1=\"102\" x2=\"263\" y2=\"61\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"304\" y=\"192\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">1/8 ?</text></svg>",
   "alt": {
    "vi": "Bánh 1/4 mũi tên sang bánh 1/8 cùng cỡ",
    "en": "Cake 1/4 arrow to same-size cake 1/8"
   }
  },
  "p-number": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"38\" y=\"42\" width=\"324\" height=\"32\" rx=\"10\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/><circle cx=\"56\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"92\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"128\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"164\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"200\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"236\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"272\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"308\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"344\" cy=\"58\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"56\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"92\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"128\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"164\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"200\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"236\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"272\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"308\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"344\" cy=\"90\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"56\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"92\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"128\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"164\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"200\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"236\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"272\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"308\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><circle cx=\"344\" cy=\"122\" r=\"11\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1/3 số bi là mấy viên?</text><text class=\"en\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">How many marbles is 1/3?</text></g></svg>",
   "alt": {
    "vi": "27 viên bi xanh xếp 3 hàng, mỗi hàng 9 viên, khoanh 1 hàng",
    "en": "27 blue marbles in 3 rows of 9, 1 row dashed"
   }
  },
  "a-pizza": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"136\" cy=\"110\" r=\"64\" fill=\"#fef3c7\" stroke=\"#ea580c\" stroke-width=\"4\"/><circle cx=\"114\" cy=\"92\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"154\" cy=\"96\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"132\" cy=\"130\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"262\" cy=\"74\" r=\"16\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"256.88\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"267.12\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M257,79 Q262,84 267,79\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M247.6,104 Q262,88 276.4,104 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"332\" cy=\"74\" r=\"16\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"326.88\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"337.12\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M327,79 Q332,84 337,79\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M317.6,104 Q332,88 346.4,104 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"262\" cy=\"146\" r=\"16\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"256.88\" cy=\"144\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"267.12\" cy=\"144\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M257,151 Q262,156 267,151\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M247.6,176 Q262,160 276.4,176 Z\" fill=\"#7c3aed\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"332\" cy=\"146\" r=\"16\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"326.88\" cy=\"144\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"337.12\" cy=\"144\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M327,151 Q332,156 337,151\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M317.6,176 Q332,160 346.4,176 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"208\" cy=\"46\" r=\"20\" fill=\"#ea580c\"/><text x=\"208\" y=\"54\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "1 bánh pizza tròn trước mặt 4 bạn nhỏ",
    "en": "1 round pizza in front of 4 children"
   }
  },
  "a-compare": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><circle cx=\"100\" cy=\"98\" r=\"58\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M100,98 L100,40 A58,58 0 0 1 150.2,69.0 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"98\" x2=\"100.0\" y2=\"40.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"98\" x2=\"150.2\" y2=\"69.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"98\" x2=\"150.2\" y2=\"127.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"98\" x2=\"100.0\" y2=\"156.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"98\" x2=\"49.8\" y2=\"127.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"98\" x2=\"49.8\" y2=\"69.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"100\" y=\"192\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Mai: 1/6</text><circle cx=\"200\" cy=\"98\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"106\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text><circle cx=\"300\" cy=\"98\" r=\"58\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"3\"/><path d=\"M300,98 L300,40 A58,58 0 0 1 350.2,127.0 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"300\" y1=\"98\" x2=\"300.0\" y2=\"40.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"300\" y1=\"98\" x2=\"350.2\" y2=\"127.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"300\" y1=\"98\" x2=\"249.8\" y2=\"127.0\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"300\" y=\"192\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">Nam: 1/3</text></svg>",
   "alt": {
    "vi": "Hai bánh tròn to bằng nhau: bánh của Mai chia 6 phần bằng nhau, tô 1 phần (1/6); bánh của Nam chia 3 phần bằng nhau, tô 1 phần (1/3). Giữa có dấu hỏi.",
    "en": "Two round cakes of the same size: Mai's is cut into 6 equal pieces with 1 shaded (1/6); Nam's is cut into 3 equal pieces with 1 shaded (1/3). A question mark between them."
   }
  }
 },
 "prompts": {
  "p-error": "Lan cắt sợi dây thành 4 đoạn không đều rồi nói đoạn dài nhất là 1/4. Lan sai ở đâu?"
 },
 "optionPics": {
  "a-pizza": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"70\" r=\"52\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M100,70 L100,18 A52,52 0 0 1 152,70 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"70\" x2=\"152\" y2=\"70\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"70\" x2=\"100\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"70\" x2=\"48\" y2=\"70\" stroke=\"#1e293b\" stroke-width=\"2\"/></svg>",
    "alt": {
     "vi": "Pizza chia 4 phần bằng nhau tô 1 phần",
     "en": "Pizza cut into 4 equal slices with 1 shaded"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"70\" r=\"52\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M100,70 L100,18 A52,52 0 0 1 100,122 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"70\" x2=\"100\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"2\"/></svg>",
    "alt": {
     "vi": "Pizza chia 2 phần bằng nhau tô 1 phần",
     "en": "Pizza cut into 2 equal slices with 1 shaded"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"70\" r=\"52\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M100,70 L100,18 A52,52 0 0 1 145,96 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"70\" x2=\"145\" y2=\"96\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"70\" x2=\"55\" y2=\"96\" stroke=\"#1e293b\" stroke-width=\"2\"/></svg>",
    "alt": {
     "vi": "Pizza chia 3 phần bằng nhau tô 1 phần",
     "en": "Pizza cut into 3 equal slices with 1 shaded"
    }
   }
  ]
 },
 "cards": {
  "equal": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"106\" cy=\"96\" r=\"56\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.5\"/><path d=\"M106,96 L106,40 A56,56 0 0,1 154,124 Z\" fill=\"#fb923c\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"106\" y1=\"96\" x2=\"106\" y2=\"40\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"106\" y1=\"96\" x2=\"154\" y2=\"124\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"106\" y1=\"96\" x2=\"58\" y2=\"124\" stroke=\"#92400e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"106\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Đúng 1/3</text><text class=\"en\" x=\"106\" y=\"200\" text-anchor=\"middle\" font-size=\"16\" fill=\"#166534\">True 1/3</text></g><circle cx=\"294\" cy=\"96\" r=\"56\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.5\"/><path d=\"M294,96 L294,40 A56,56 0 0,1 328,51 Z\" fill=\"#fb923c\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"294\" y1=\"96\" x2=\"294\" y2=\"40\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"294\" y1=\"96\" x2=\"328\" y2=\"51\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"294\" y1=\"96\" x2=\"244\" y2=\"120\" stroke=\"#92400e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Không phải 1/3</text><text class=\"en\" x=\"294\" y=\"200\" text-anchor=\"middle\" font-size=\"16\" fill=\"#dc2626\">Not 1/3</text></g></svg>",
   "alt": {
    "vi": "So sánh chia 3 phần đều (đúng) và 3 phần lệch (sai)",
    "en": "Comparing 3 equal parts (right) vs 3 unequal parts (wrong)"
   }
  },
  "smaller": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"40\" y=\"36\" width=\"320\" height=\"44\" rx=\"6\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"42\" y=\"38\" width=\"158\" height=\"40\" fill=\"#ffffff\"/><line x1=\"200\" y1=\"36\" x2=\"200\" y2=\"80\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"120\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1/2</text><rect x=\"40\" y=\"98\" width=\"320\" height=\"44\" rx=\"6\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"42\" y=\"100\" width=\"78\" height=\"40\" fill=\"#ffffff\"/><line x1=\"120\" y1=\"98\" x2=\"120\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"200\" y1=\"98\" x2=\"200\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"280\" y1=\"98\" x2=\"280\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"80\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1/4</text><text x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">1/4 &lt; 1/2</text></svg>",
   "alt": {
    "vi": "Hai băng giấy 1/2 và 1/4 cho thấy 1/4 < 1/2",
    "en": "Two fraction bars showing 1/4 < 1/2"
   }
  },
  "link-div": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"28\" y=\"38\" width=\"76\" height=\"76\" rx=\"10\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"54.0\" cy=\"76.0\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"78.0\" cy=\"76.0\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"116\" y=\"38\" width=\"76\" height=\"76\" rx=\"10\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"142.0\" cy=\"76.0\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"166.0\" cy=\"76.0\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"204\" y=\"38\" width=\"76\" height=\"76\" rx=\"10\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"230.0\" cy=\"76.0\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"254.0\" cy=\"76.0\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"292\" y=\"38\" width=\"76\" height=\"76\" rx=\"10\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"318.0\" cy=\"76.0\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"342.0\" cy=\"76.0\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chia đều thành 4 phần bằng nhau</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Split equally into 4 equal groups</text></g></svg>",
   "alt": {
    "vi": "Chia đều các chấm vào 4 khung bằng nhau để tìm một phần tư",
    "en": "Split dots equally into 4 boxes to find one quarter"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Mẹ chia đều 21 quả cam vào 3 đĩa. Mỗi đĩa là mấy phần và mấy quả? Con dùng phép tính nào?",
   "en": "Mom has 21 oranges and puts them equally on 3 plates. What fraction is each plate, and how many oranges? Which operation do you use?"
  },
  "points": [
   {
    "vi": "Mỗi đĩa chiếm 1/3 số cam và có 7 quả cam.",
    "en": "Each plate is 1/3 of the oranges and has 7 oranges."
   },
   {
    "vi": "Dùng phép chia 21 : 3 = 7 để tìm 1/3 của 21.",
    "en": "Use division 21 : 3 = 7 to find 1/3 of 21."
   }
  ],
  "model": {
   "vi": "Mỗi đĩa chiếm 1/3 số cam và có 7 quả cam. Muốn tìm 1/3 của 21, con dùng phép chia 21 : 3 = 7.",
   "en": "Each plate holds 1/3 of the oranges, which is 7 oranges. To find 1/3 of 21, divide 21 : 3 = 7."
  },
  "explain": {
   "vi": "Tìm một phần mấy của một số chính là chia đều số đó thành các phần bằng nhau.",
   "en": "Finding one equal part of a number means dividing that number into equal groups."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"121.0\" cy=\"32\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"147.4\" cy=\"32\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"173.8\" cy=\"32\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"200.2\" cy=\"32\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"226.6\" cy=\"32\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"253.0\" cy=\"32\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"279.4\" cy=\"32\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"121.0\" cy=\"58\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"147.4\" cy=\"58\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"173.8\" cy=\"58\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"200.2\" cy=\"58\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"226.6\" cy=\"58\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"253.0\" cy=\"58\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"279.4\" cy=\"58\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"121.0\" cy=\"84\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"147.4\" cy=\"84\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"173.8\" cy=\"84\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"200.2\" cy=\"84\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"226.6\" cy=\"84\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"253.0\" cy=\"84\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"279.4\" cy=\"84\" r=\"11\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><ellipse cx=\"84\" cy=\"166\" rx=\"46\" ry=\"18\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><ellipse cx=\"200\" cy=\"166\" rx=\"46\" ry=\"18\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><ellipse cx=\"316\" cy=\"166\" rx=\"46\" ry=\"18\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"84\" cy=\"166\" r=\"16\" fill=\"#ea580c\"/><text x=\"84\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "21 quả cam xếp 3 hàng, mỗi hàng 7 quả, và 3 đĩa trống kèm dấu hỏi",
    "en": "21 oranges in 3 rows of 7, and 3 empty plates with a question mark"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
