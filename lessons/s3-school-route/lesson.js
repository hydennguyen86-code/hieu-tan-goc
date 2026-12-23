/* s3-school-route - Đường đến trường: đi hướng nào, bao nhiêu mét? (Liên môn TNXH 3 Phương hướng x Toán 3 Mét, ki-lô-mét).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All neighbourhood street distances (m, km) are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function opt(vi, en, fvi, fen, correct) {
    var o = { text: q(vi, en) };
    if (correct) o.correct = true;
    o.feedback = q(fvi, fen);
    return o;
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  /* F: chữ dùng chung hai ngôn ngữ (số đo). B: cặp nhãn VI / EN, đổi theo ngôn ngữ bé chọn. */
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, color, anchor) {
    var a = ' x="' + r1(x) + '"', b = '" text-anchor="' + (anchor || 'middle') + '" fill="' + (color || INK) + '"';
    return '<g class="bi-svg">' +
      '<text class="vi"' + a + ' y="' + r1(y) + b + ' font-size="22" font-weight="800">' + vi + '</text>' +
      '<text class="en"' + a + ' y="' + r1(y + 25) + b + ' font-size="18">' + en + '</text></g>';
  }
  function R(x, y, w, h, fill, stroke, rx, sw) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '/>';
  }
  function C(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '/>';
  }
  function L(d, stroke, w, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function at(x, y, s, inner) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }
  var tick = function (x, y) { return C(x, y, 15, '#15803d') + L('M' + (x - 7) + ',' + y + ' l5,6 l9,-11', '#fff', 4); };

  /* ---------- Hình nhỏ: gốc toạ độ ở giữa chân hình ---------- */
  function house(x, y, s, wall) {
    return at(x, y, s, R(-20, -26, 40, 26, wall || '#fde68a', '#92400e', 1) + L('M-26,-25 L0,-48 L26,-25 Z', '#7f1d1d', 2, '#ef4444') +
      R(-6, -16, 12, 16, '#92400e') + R(-17, -20, 8, 8, '#bae6fd', '#0369a1', 0, 1) + R(9, -20, 8, 8, '#bae6fd', '#0369a1', 0, 1));
  }
  function school(x, y, s) {
    var w = [-26, -14, 8, 20].map(function (k) { return R(k, -24, 7, 9, '#bae6fd', '#0369a1', 0, 1); }).join('');
    return at(x, y, s, R(-32, -30, 64, 30, '#fef3c7', '#b45309', 1) + L('M-36,-30 L0,-46 L36,-30 Z', '#92400e', 2, '#fb923c') +
      R(-5, -17, 10, 17, '#92400e') + w + L('M0,-46 V-64', '#475569', 2) + '<path d="M0,-64 h16 v10 h-16 z" fill="#dc2626"/>');
  }
  function bus(x, y, s) {
    return at(x, y, s, R(-30, -34, 60, 28, '#38bdf8', '#0369a1', 5) + [-24, -9, 6].map(function (k) { return R(k, -29, 12, 11, '#f0f9ff', '#0369a1', 1, 1); }).join('') +
      R(20, -29, 7, 20, '#f0f9ff', '#0369a1', 1, 1) + C(-16, -5, 6, '#1e293b') + C(15, -5, 6, '#1e293b') + C(-16, -5, 2, '#cbd5e1') + C(15, -5, 2, '#cbd5e1'));
  }
  function library(x, y, s) {
    return at(x, y, s, R(-28, -32, 56, 32, '#ede9fe', '#6d28d9', 1) + R(-32, -38, 64, 7, '#a78bfa', '#6d28d9', 1) + R(-6, -12, 12, 12, '#6d28d9') +
      L('M0,-27 C-6,-31 -13,-30 -17,-28 V-17 C-13,-19 -6,-20 0,-16 C6,-20 13,-19 17,-17 V-28 C13,-30 6,-31 0,-27 V-16', '#6d28d9', 1.5, '#fff'));
  }
  function tree(x, y, s) { return at(x, y, s, R(-3, -18, 6, 18, '#92400e') + C(-9, -24, 11, '#4ade80') + C(9, -24, 11, '#4ade80') + C(0, -35, 13, '#22c55e')); }
  /* Người đi bộ: đầu, tóc, áo, hai tay, hai chân; bag = cặp sách */
  function person(x, y, s, shirt, bag, hair) {
    return at(x, y, s, (bag ? R(-15, -42, 9, 18, '#f59e0b', '#b45309', 3, 1.5) : '') +
      L('M-3,-22 L-8,-2 M3,-22 L9,-2', '#1e3a8a', 6) + L('M-8,-1 h5 M9,-1 h5', '#1e293b', 4) + R(-8, -44, 16, 25, shirt, null, 6) +
      L('M-5,-38 L-12,-25 M5,-38 L13,-27', shirt, 5) + C(-12, -24, 2.8, '#fcd9b6') + C(13, -26, 2.8, '#fcd9b6') +
      C(0, -54, 10, '#fcd9b6', '#b45309', 1) + '<path d="M-10,-54 A10,10 0 0 1 10,-55 Q2,-61 -10,-54 Z" fill="' + (hair || '#1e293b') + '"/>' +
      C(3, -53, 1.4, INK) + C(7.5, -53, 1.4, INK) + L('M3,-49 Q5.5,-47 8,-49', '#9a3412', 1.4));
  }
  function walkers(x, y, s) { return person(x, y, s, '#0ea5e9', true) + person(x + 27 * s, y, s * 1.4, '#a855f7', false, '#451a03'); }
  function moto(x, y, s, color) {
    return at(x, y, s, C(-17, -8, 8, '#fff', '#1e293b', 4) + C(17, -8, 8, '#fff', '#1e293b', 4) +
      L('M-17,-8 L-9,-18 H6 L12,-26 L17,-8 M6,-18 L2,-9 H-10', color || '#dc2626', 5) + L('M-16,-22 H-1', '#1e293b', 6) + L('M8,-31 L13,-27', '#1e293b', 3));
  }
  function signal(x, y, s) { return at(x, y, s, R(-2, -34, 4, 34, '#475569') + R(-8, -60, 16, 28, '#1e293b', null, 4) + C(0, -53, 4.5, '#ef4444') + C(0, -40, 4.5, '#22c55e')); }
  function zebra(x, y, w, h) { var s = ''; for (var i = 0; i < 4; i++) s += R(x + i * w / 4 + 1, y, w / 8, h, '#fff'); return s; }
  function sidewalk(x, y, w, h) {
    var s = R(x, y, w, h, '#fde9c8', '#a8a29e', 0, 1.2);
    for (var i = x + 16; i < x + w - 2; i += 16) s += L('M' + r1(i) + ',' + y + ' v' + h, '#d6c3a0', 1);
    return s;
  }
  var ROAD = '#94a3b8';

  /* ---------- Bốn hình ý chính, dùng cho thẻ và sơ đồ tổng kết; khung vẽ rộng 160, cao 100 ---------- */
  function pLegs(x, y, s) {
    return at(x, y, s, L('M24,84 H78', BLUE, 8) + L('M78,84 V50', ORANGE, 8) + L('M78,50 H124', GREEN, 8) +
      house(20, 86, 0.8) + school(132, 54, 0.72) + C(78, 84, 5, '#fff', INK) + C(78, 50, 5, '#fff', INK));
  }
  function pBars(x, y, s) {
    return at(x, y, s, R(8, 20, 144, 22, '#93c5fd', BLUE, 5) + R(8, 58, 92, 22, '#fdba74', ORANGE, 5) +
      '<rect x="102" y="58" width="50" height="22" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4"/>' + L('M101,46 V88 M152,46 V88', INK, 2));
  }
  function pSafe(x, y, s) {
    return at(x, y, s, R(0, 66, 160, 26, ROAD) + zebra(104, 66, 40, 26) + sidewalk(0, 50, 160, 16) + walkers(40, 61, 0.62) + tree(14, 52, 0.75) + signal(98, 58, 0.75));
  }
  /* Cột cây số bên đường: 10 vạch, mỗi vạch 100 m */
  function pKm(x, y, s) {
    var m = '';
    for (var i = 0; i <= 10; i++) m += L('M' + (10 + i * 14) + ',' + (i % 10 ? 74 : 68) + ' V86', INK, i % 10 ? 2 : 3);
    return at(x, y, s, L('M10,80 H150', BLUE, 8) + m + house(16, 66, 0.8) + school(136, 66, 0.8));
  }

  /* Hook: đường A là ngõ hẹp không vỉa hè, đường B là phố có vỉa hè, vạch qua đường và đèn. Hai ô cùng một màu. */
  var figHook = card(
    R(8, 8, 188, 254, '#fff', '#64748b', 14) + R(204, 8, 188, 254, '#fff', '#64748b', 14) +
    B(102, 36, 'Đường A', 'Route A', INK) + B(298, 36, 'Đường B', 'Route B', INK) +
    house(42, 146, 1.2) + house(102, 146, 1.2, '#bbf7d0') + house(162, 146, 1.2, '#fbcfe8') +
    R(10, 146, 184, 56, ROAD) + person(48, 184, 0.85, '#0ea5e9', true) + moto(134, 192, 1.25) +
    tree(226, 134, 1) + house(290, 134, 1.1) + house(354, 134, 1.1, '#bbf7d0') +
    sidewalk(206, 134, 184, 24) + R(206, 158, 184, 44, ROAD) + zebra(318, 158, 52, 44) + person(250, 152, 0.85, '#0ea5e9', true) + signal(310, 156, 0.95) +
    F(102, 240, '250 + 350 m', INK) + F(298, 240, '300 + 400 m', INK), 270);

  /* Ý 1: cộng các chặng (nhà - cây - trường), rồi so hai tuyến bằng thanh đúng tỉ lệ (0,4 px cho 1 m) */
  var picCompass = card(
    L('M56,96 H338', '#cbd5e1', 14) + L('M56,96 H171', BLUE, 7) + L('M171,96 H338', ORANGE, 7) +
    house(46, 98, 1.1) + school(344, 98, 1.05) + tree(171, 92, 1) + C(171, 96, 6, '#fff', INK) +
    F(114, 82, '240 m', BLUE) + F(252, 82, '350 m', ORANGE) +
    F(200, 134, '240 m + 350 m = 590 m', INK) + L('M20,152 H380', '#cbd5e1', 2) +
    R(28, 168, 344, 26, '#93c5fd', BLUE, 5) + F(200, 186, '860 m', INK) +
    R(28, 204, 236, 26, '#fdba74', ORANGE, 5) + F(146, 222, '590 m', INK) +
    '<rect x="266" y="204" width="106" height="26" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4"/>' + F(319, 222, '270 m', INK) +
    F(200, 262, '860 m − 590 m = 270 m', INK), 278);

  /* Ý 2: đổi 1 km 200 m ra mét (thanh đúng tỉ lệ 0,28 px cho 1 m) và phố an toàn */
  var picRoute = card(
    R(32, 22, 280, 32, '#93c5fd', BLUE, 5) + F(172, 45, '1 km', INK) + R(312, 22, 56, 32, '#fdba74', ORANGE, 5) + F(340, 78, '200 m', ORANGE) +
    F(172, 78, '1 000 m', BLUE) + F(200, 114, '1 km 200 m = 1 200 m', INK) + L('M20,130 H380', '#cbd5e1', 2) +
    house(52, 206, 1.1) + tree(110, 206, 1.1) + house(320, 206, 1.1, '#bbf7d0') + tree(368, 206, 1) +
    sidewalk(10, 206, 380, 22) + R(10, 228, 380, 36, ROAD) + zebra(232, 228, 64, 36) + walkers(150, 222, 0.92) + signal(222, 224, 1) +
    B(200, 290, 'Vỉa hè, đèn tín hiệu', 'Sidewalk, signals', GREEN), 328);

  /* p1: bản đồ đúng tỉ lệ 0,4 px cho 1 m; chỉ có mũi tên hướng Bắc, không ghi hướng của từng chặng */
  var picConnect = card(
    B(130, 34, 'Sơ đồ (giả sử)', 'Map (assumed)', INK) +
    KL.svg.arrow(346, 84, 346, 24, BLUE, 5) + B(346, 110, 'Bắc', 'North', BLUE) +
    seg(254, 274, 150, 274, BLUE, 7) + seg(150, 274, 150, 122, ORANGE, 7) +
    C(254, 274, 7, '#fff', INK, 3) + C(150, 274, 6, '#fff', INK, 3) + C(150, 122, 7, '#fff', INK, 3) +
    school(94, 142, 1.05) + B(210, 122, 'Trường', 'School', INK) + house(298, 290, 1.15) + B(360, 270, 'Nhà', 'Home', INK) +
    F(200, 304, '260 m', BLUE) + F(102, 206, '380 m', ORANGE), 318);

  /* Vận dụng: hai tuyến của Lan, vẽ thẳng ra theo tỉ lệ 0,27 px cho 1 m (Tuyến 2 có vỉa hè) */
  var figApply = (function () {
    function row(y, m1, m2, mid, walk, vi, en) {
      var k = 0.27, x0 = 48, xm = x0 + m1 * k, x1 = xm + m2 * k;
      return B(200, y, vi, en, INK) + (walk ? sidewalk(x0, y + 86, x1 - x0, 12) : '') + R(x0, y + 98, x1 - x0, 14, ROAD) +
        house(x0 - 8, y + 98, 0.95) + mid(xm, y + (walk ? 88 : 98), 1) + school(x1, y + 98, 0.95) +
        [x0, xm, x1].map(function (x) { return C(x, y + 105, 6, '#fff', INK, 3); }).join('');
    }
    return card(R(8, 8, 384, 146, '#fff', '#94a3b8', 14) + R(8, 162, 384, 146, '#fff', '#94a3b8', 14) +
      row(34, 480, 460, bus, false, 'Tuyến 1: 480 m + 460 m', 'Route 1: 480 m + 460 m') +
      row(188, 620, 500, library, true, 'Tuyến 2: 620 m + 500 m', 'Route 2: 620 m + 500 m'), 316);
  })();

  /* Sơ đồ tổng kết 4 ô hình */
  var figMap = (function () {
    function cell(x, y, stroke) { return R(x, y, 186, 182, '#fff', stroke, 16, 2.8); }
    return card(
      R(10, 10, 380, 64, '#dbeafe', BLUE, 16, 3) + B(200, 36, 'Đường đến trường', 'The way to school', '#1e3a8a') +
      cell(10, 84, BLUE) + pLegs(23, 88, 1) + B(103, 218, 'Cộng các đoạn', 'Add the legs', BLUE) +
      cell(204, 84, ORANGE) + pBars(217, 88, 1) + B(297, 218, 'So hai tuyến', 'Compare routes', ORANGE) +
      cell(10, 276, GREEN) + pKm(23, 282, 1) + F(103, 424, '1 km = 1 000 m', GREEN) +
      cell(204, 276, PURPLE) + pSafe(217, 282, 1) + B(297, 410, 'Đường an toàn', 'Safe path', PURPLE) +
      R(10, 468, 380, 64, '#fef2f2', RED, 14, 2.5) + L('M30,492 l16,16 m0,-16 l-16,16', RED, 4) + B(210, 494, 'Ngắn chưa chắc an toàn', 'Shortest is not always safe', RED), 542);
  })();

  /* Thẻ ý chính */
  var kpDir = card(pBars(80, 4, 1.5) + B(200, 176, 'Lấy dài trừ ngắn', 'Long minus short', BLUE), 214);
  var kpKm = card(pKm(80, 4, 1.5) + F(200, 184, '1 km = 1 000 m', GREEN), 214);
  var kpSum = card(pLegs(80, 6, 1.5) + B(200, 176, 'Cộng các đoạn', 'Add the legs', ORANGE), 214);
  var kpSafe = card(
    R(14, 26, 180, 120, '#fff', '#94a3b8', 12) + R(206, 26, 180, 120, '#fff', '#94a3b8', 12) +
    house(60, 90, 1.2) + house(140, 90, 1.2, '#bbf7d0') + R(15, 90, 178, 40, ROAD) + moto(104, 122, 1.2) +
    house(252, 84, 1.05) + tree(336, 84, 1) + sidewalk(207, 84, 178, 18) + R(207, 102, 178, 28, ROAD) + walkers(288, 98, 0.62) + tick(368, 46) +
    B(200, 176, 'An toàn trước', 'Safety first', PURPLE), 214);

  KL.registerLesson({
    id: 's3-school-route',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Nhìn sơ đồ khu phố, làm sao cộng từng chặng, so hai tuyến đường và chọn lối đến trường an toàn nhất?',
      en: 'Using a street map, how do you add route legs, compare two paths, and pick the safest walk to school?'
    },

    terms: [
      { vi: 'tuyến đường', en: 'route', note: { vi: 'đường đi nối liền nhiều đoạn đường từ điểm xuất phát tới đích', en: 'a path joining street segments from start to destination' } },
      { vi: 'chặng đường', en: 'route leg', note: { vi: 'một đoạn thẳng giữa hai ngã rẽ trong cả tuyến đường đi bộ', en: 'one straight segment between turns along a walking route' } },
      { vi: 'vỉa hè', en: 'sidewalk', note: { vi: 'phần đường dành riêng cho người đi bộ giúp tránh xe cộ an toàn', en: 'paved walkway reserved for pedestrians away from traffic' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'VTV7: Phương hướng và cách đọc bản đồ', en: 'VTV7: Cardinal directions and reading maps' },
        url: 'https://www.youtube.com/watch?v=A3mMA6Z6KLA' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Bài giảng TNXH 3: Xác định 4 phương chính', en: 'Grade 3 lesson: Finding the 4 main directions' },
        url: 'https://www.youtube.com/watch?v=ATaLaEQjs6U' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Xác định phương hướng dựa vào Mặt Trời mọc', en: 'Finding directions using sunrise and sunset' },
        url: 'https://www.youtube.com/watch?v=tXUUH4E7cwc' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc phương hướng trên bản đồ cho thiếu nhi (tiếng Anh)', en: 'Cardinal directions map skills for kids grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('cardinal directions map skills for kids grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cộng trừ mét và ki-lô-mét lớp 3 (tiếng Anh)', en: 'Metres and kilometres word problems grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('metres and kilometres word problems grade 3') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Từ nhà đến trường có hai đường (giả sử). Đường A đi ngõ nhỏ không có vỉa hè: 250 m rồi 350 m. Đường B đi phố lớn có vỉa hè và đèn tín hiệu: 300 m rồi 400 m. Minh nói: "Đường A ngắn hơn nên lúc nào cũng chọn Đường A!"',
          'Two assumed routes go to school. Route A uses a narrow alley with no sidewalk: 250 m, then 350 m. Route B uses a main street with sidewalks and traffic lights: 300 m, then 400 m. Minh says: "Route A is shorter, so always take Route A!"'),
        figure: {
          svg: figHook,
          alt: q('Đường A: ngõ hẹp có xe máy, 250 + 350 m. Đường B: phố có vỉa hè, vạch qua đường và đèn, 300 + 400 m.', 'Route A: a narrow alley with a motorbike, 250 + 350 m. Route B: a street with a sidewalk, a crossing and lights, 300 + 400 m.')
        },
        prompt: q('Con nghĩ sao về lời của Minh?', 'What do you think of Minh’s advice?'),
        options: [
          { text: q('Đúng, đường ngắn hơn luôn là lựa chọn tốt nhất', 'Right, the shortest path is always the best one') },
          { text: q('Chưa hợp lí, Đường B dài hơn 100 m nhưng an toàn', 'Not wise, Route B adds 100 m yet it is safer') },
          { text: q('Chưa hợp lí, vì Đường B thật ra ngắn hơn Đường A', 'Not wise, as Route B is in fact the shorter one') }
        ],
        answer: 1,
        reveal: q(
          '**Chưa hợp lí!** Đường A dài 600 m, Đường B dài 700 m, chỉ hơn **100 m** (đi bộ thêm khoảng 1–2 phút), mà có vỉa hè và đèn tín hiệu nên an toàn hơn nhiều.',
          '**Not wise!** Route A is 600 m and Route B is 700 m, only **100 m** longer (about 1–2 more minutes on foot), yet its sidewalks and traffic lights make it much safer.')
      },

      explore: {
        intro: q(
          'Bấm chọn từng đường (hoặc bấm thẳng vào đoạn đường) trên sơ đồ khu phố (giả sử) rồi làm hai nhiệm vụ.',
          'Pick each route (or tap a road segment) on the assumed street map, then do both tasks.'),
        widget: 's3-school-route/street-map',
        tasks: [
          { id: 'try-route1', auto: true, text: q('Xem đường qua Chợ (Bắc → Đông).', 'Inspect the route via Market (N → E).') },
          { id: 'try-route2', auto: true, text: q('Xem đường qua Công viên (Đông → Bắc → Tây).', 'Inspect the route via Park (E → N → W).') },
          { id: 'check-len', auto: true, text: q('Tính tổng quãng đường từ Nhà qua Công viên tới Trường.', 'Find the total distance from Home via Park to School.') },
          { id: 'check-safe', auto: true, text: q('Chọn tuyến đường đi bộ đến trường an toàn hơn.', 'Choose the safer walking route to school.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q(
            'Muốn chọn đường đến trường, con cộng các chặng, so hai tuyến và nghĩ tới an toàn.',
            'To choose a way to school, add the legs, compare the two routes and think about safety.') },
          { type: 'chain', title: q('Cộng các chặng, so hai tuyến và chọn đường an toàn', 'Adding legs, comparing routes and picking a safe path'), items: [
            { svg: picCompass, alt: q('Từ nhà tới trường gồm hai chặng: 240 + 350 = 590 m. Hai thanh dài 860 m và 590 m, phần chênh là 270 m.', 'From home to school there are two legs: 240 + 350 = 590 m. Two bars, 860 m and 590 m, with a gap of 270 m.'),
              text: q('Cộng **các chặng**, rồi lấy tuyến dài trừ tuyến ngắn để so.', 'Add **the legs**, then take the shorter route from the longer one.') },
            { svg: picRoute, alt: q('Thanh 1 km và 200 m ghép lại là 1 200 m; bên dưới là phố có vỉa hè, vạch qua đường và đèn tín hiệu.', 'A 1 km bar and a 200 m bar make 1 200 m; below, a street with a sidewalk, a crossing and signals.'),
              text: q('Đổi **ra mét** rồi mới so, và chọn lối **an toàn**.', 'Change to **metres** before comparing, and pick a **safe** path.') }
          ] },
          { type: 'check', question: { id: 's3sr-c1', type: 'mcq',
            prompt: q('Hai lối có vỉa hè (giả sử): A 430 m + 390 m, B 650 m. Lối nào ngắn hơn?', 'Two routes with sidewalks (assumed): A is 430 m + 390 m, B is 650 m. Which is shorter?'),
            options: [
              opt('Lối B, ngắn hơn 170 m', 'Route B, 170 m shorter', 'Đúng. A dài 820 m, và 820 − 650 = 170 m.', 'Yes. A is 820 m, and 820 − 650 = 170 m.', true),
              opt('Lối A, ngắn hơn 220 m', 'Route A, 220 m shorter', 'Con mới lấy chặng đầu 430 m. Lối A còn 390 m nữa.', 'You used only the first leg, 430 m. Route A has 390 m more.'),
              opt('Lối A, ngắn hơn 170 m', 'Route A, 170 m shorter', 'Số 170 đúng, nhưng A dài 820 m, dài hơn B.', '170 is right, but A is 820 m, longer than B.'),
              opt('Lối B, ngắn hơn 220 m', 'Route B, 220 m shorter', '220 là 650 − 430. Con cộng cả hai chặng của A trước nhé.', '220 is 650 − 430. Add both legs of A first.')
            ],
            explain: q('A: 430 + 390 = 820 m. 820 − 650 = 170 m, nên B ngắn hơn 170 m.', 'A: 430 + 390 = 820 m. 820 − 650 = 170 m, so B is 170 m shorter.') } },
          { type: 'callout', kind: 'tip', text: q(
            '**Mẹo chọn đường đi bộ:** Đổi các chặng ra **mét** rồi cộng để so, sau đó xem đường có **vỉa hè** và **đèn tín hiệu** không.',
            '**Walking route tip:** Change the legs to **metres** and add to compare, then check for **sidewalks** and **traffic lights**.') },
          { type: 'check', question: { id: 's3sr-c2', type: 'mcq',
            prompt: q('Lan muốn đi bộ đủ 1 km. Lan đã đi 420 m, rồi 380 m (giả sử). Đã đủ chưa?', 'Lan wants to walk 1 km. She has walked 420 m, then 380 m (assumed). Is that enough?'),
            options: [
              opt('Chưa, còn thiếu 200 m', 'No, 200 m short', 'Đúng. 420 + 380 = 800 m, còn 200 m nữa mới đủ 1 000 m.', 'Yes. 420 + 380 = 800 m, 200 m less than 1 000 m.', true),
              opt('Chưa, còn thiếu 300 m', 'No, 300 m short', 'Con quên nhớ 1 trăm: 420 + 380 = 800, không phải 700.', 'You forgot to carry: 420 + 380 = 800, not 700.'),
              opt('Rồi, đúng bằng 1 km', 'Yes, exactly 1 km', '1 km là 1 000 m. Con cộng hai đoạn rồi so lại.', '1 km is 1 000 m. Add the two parts and compare again.'),
              opt('Rồi, còn dư 200 m', 'Yes, 200 m extra', '200 m là phần còn thiếu, không phải phần dư.', '200 m is what is missing, not extra.')
            ],
            explain: q('420 + 380 = 800 (m). 1 000 − 800 = 200 (m), nên Lan còn thiếu 200 m.', '420 + 380 = 800 m. 1 000 − 800 = 200 m, so Lan is 200 m short.') } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 4 ô hình: cộng các đoạn đường, so hai tuyến, 1 km bằng 1 000 m, đường an toàn có vỉa hè. Dòng cuối: ngắn chưa chắc an toàn.', 'Four picture boxes: add the legs, compare two routes, 1 km is 1 000 m, a safe path with a sidewalk. Last line: shortest is not always safe.'),
          caption: q('Cộng các đoạn, so hai tuyến và chọn lối đến trường an toàn.', 'Add the legs, compare routes and pick a safe way to school.')
        },
        keyPoints: [
          { svg: kpDir, alt: q('Hai thanh dài ngắn khác nhau, phần chênh vẽ nét đứt.', 'Two bars of different lengths; the gap has a dashed outline.'),
            text: q('So hai tuyến: lấy dài trừ ngắn.', 'Compare routes: longer minus shorter.') },
          { svg: kpKm, alt: q('Đoạn đường 1 km từ nhà tới trường chia thành 10 phần, mỗi phần 100 m.', 'A 1 km road from home to school in 10 parts of 100 m each.'),
            text: q('Đổi cùng đơn vị mét rồi so.', 'Match metres before comparing routes.') },
          { svg: kpSum, alt: q('Đường từ nhà tới trường gồm ba đoạn tô ba màu.', 'A way from home to school in three coloured legs.'),
            text: q('Cộng các đoạn ra cả tuyến.', 'Add the legs to get the whole route.') },
          { svg: kpSafe, alt: q('Hai lối đi, một lối có dấu tích.', 'Two paths, one with a tick.'),
            text: q('Chọn đường an toàn trước.', 'Put safety first.') }
        ],
        links: [
          { lesson: 's3-directions', note: q('Bài Phương hướng ôn lại bốn phương chính, Mặt Trời mọc – lặn và cách dùng la bàn.', 'Directions reviews the four cardinal points, sunrise/sunset, and compasses.') },
          { lesson: 'm3-km', note: q('Bài Ki-lô-mét luyện thêm cách đổi km sang m và ước lượng quãng đường.', 'Kilometre practises converting km to m and estimating distances.') }
        ]
      },

      practice: {
        questions: [
          { id: 's3sr-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Sơ đồ giả sử, mũi tên chỉ hướng Bắc: Trường ở phía trên, đoạn dọc 380 m, đoạn ngang 260 m tới Nhà.', 'Assumed map with a North arrow: School at the top, a 380 m vertical leg, then a 260 m horizontal leg to Home.')
            },
            prompt: q('Nối bài Phương hướng: nhìn sơ đồ (giả sử). Tan học, Lan đi từ Trường về Nhà. Đoạn đầu đi hướng nào và cả đường dài mấy mét?', 'Linking Directions: look at the map (assumed). After school Lan walks from School to Home. Which way is the first leg, and how long is the whole walk?'),
            options: [
              opt('Hướng Nam, cả đường 640 m', 'South, 640 m in all', 'Đúng. Đi xuống trên sơ đồ là hướng Nam; 380 + 260 = 640 m.', 'Yes. Down on the map is South; 380 + 260 = 640 m.', true),
              opt('Hướng Bắc, cả đường 640 m', 'North, 640 m in all', 'Lúc đi học mới là hướng Bắc. Lúc về, Lan đi ngược lại.', 'North is the way to school. Going home is the opposite way.'),
              opt('Hướng Nam, cả đường 540 m', 'South, 540 m in all', 'Hướng đúng rồi. Con cộng lại 380 + 260 nhé.', 'The direction is right. Add 380 + 260 again.'),
              opt('Hướng Bắc, cả đường 540 m', 'North, 540 m in all', 'Con xem lại cả chiều đi về và phép cộng 380 + 260.', 'Check both the way home and the sum 380 + 260.')
            ],
            explain: q('Đi từ Trường xuống là hướng Nam. Cả đường: 380 + 260 = 640 (m).', 'From School down is South. The whole walk: 380 + 260 = 640 m.') },

          { id: 's3sr-p2', type: 'numeric', kind: 'compute',
            prompt: q('Lan hay đi qua chợ, dài 920 m. Hôm nay đường chợ đang sửa nên Lan đi qua công viên, dài 1 km 150 m (giả sử). Lan phải đi thêm bao nhiêu mét?', 'Lan usually walks past the market, 920 m. Today that road is being repaired, so she goes past the park, 1 km 150 m (assumed). How many extra metres does she walk?'),
            answer: 230, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 770, feedback: q('Con lấy 920 − 150 nên thiếu mất 1 km. Đổi 1 km ra mét rồi trừ lại nhé.', 'You did 920 − 150 and left out the 1 km. Change 1 km into metres, then subtract again.') },
              { value: 330, feedback: q('Gần đúng rồi. Kiểm lại phép trừ có nhớ nhé.', 'Nearly there. Check your borrowing.') }
            ],
            wrongFeedback: q('Đổi 1 km 150 m ra mét trước đã.', 'First change 1 km 150 m into metres.'),
            explain: q('1 km 150 m = 1 150 m; 1 150 − 920 = 230 (m).', '1 km 150 m = 1 150 m; 1 150 − 920 = 230 m.') },

          { id: 's3sr-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Một tuyến có 3 chặng: 220 m, 310 m và 190 m (giả sử). Tuấn nói cả tuyến dài 530 m. Tuấn sai ở đâu?', 'A route has 3 legs: 220 m, 310 m and 190 m (assumed). Tuan says the whole route is 530 m. What did he do wrong?'),
            options: [
              opt('Quên cộng chặng dài 190 m', 'He forgot the 190 m leg', 'Đúng. 220 + 310 = 530, còn thiếu 190 m.', 'Yes. 220 + 310 = 530; the 190 m is missing.', true),
              opt('Quên cộng chặng dài 220 m', 'He forgot the 220 m leg', 'Nếu quên 220 thì còn 310 + 190 = 500, không phải 530.', 'Without 220 he would get 310 + 190 = 500, not 530.'),
              opt('Quên cộng chặng dài 310 m', 'He forgot the 310 m leg', 'Nếu quên 310 thì còn 220 + 190 = 410, không phải 530.', 'Without 310 he would get 220 + 190 = 410, not 530.'),
              opt('Cộng đủ mà quên nhớ 1 trăm', 'He forgot to carry 100', 'Cộng đủ mà quên nhớ thì ra 620, không phải 530.', 'Adding all but forgetting to carry gives 620, not 530.')
            ],
            explain: q('Cả tuyến dài 220 + 310 + 190 = 720 (m). Tuấn mới cộng 220 và 310.', 'The whole route is 220 + 310 + 190 = 720 m. Tuan added only 220 and 310.') },

          { id: 's3sr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Từ nhà, An đi hướng Đông 340 m tới hiệu sách, rồi đi hướng Bắc 470 m tới thư viện. Hiệu sách cách trường 290 m (giả sử). An đi từ nhà tới thư viện hết bao nhiêu mét?', 'From home An walks East 340 m to a bookshop, then North 470 m to the library. The bookshop is 290 m from school (assumed). How many metres does An walk from home to the library?'),
            answer: 810, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 1100, feedback: q('An không đi tới trường. Số 290 m có cần không?', 'An does not go to school. Is 290 m needed?') },
              { value: 710, feedback: q('Con quên nhớ 1 trăm.', 'You forgot to carry the hundred.') },
              { value: 130, feedback: q('Tìm cả đường thì phải cộng.', 'To find the whole way, add.') }
            ],
            wrongFeedback: q('Vẽ nhanh đường An đi, rồi cộng các chặng đó.', 'Sketch An’s path, then add those legs.'),
            explain: q('Chỉ cộng hai chặng An đi: 340 + 470 = 810 (m). Số 290 m không cần dùng.', 'Add only the two legs An walks: 340 + 470 = 810 m. The 290 m is not needed.') },

          { id: 's3sr-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Con và bố đứng ở vạch qua đường. Đèn cho người đi bộ vừa xanh, nhưng một chiếc xe máy vẫn đang chạy tới. Con nên làm gì?', 'You and Dad stand at a crossing. The walking signal has just turned green, but a motorbike is still coming. What should you do?'),
            options: [
              opt('Đứng yên cùng bố, đợi xe dừng hẳn', 'Stay with Dad until it has stopped', 'Đúng. Xe dừng hẳn rồi hai bố con mới sang.', 'Yes. Cross together only after it has stopped.', true),
              opt('Cầm tay bố sang luôn, đèn xanh rồi', 'Hold Dad’s hand and go, it is green', 'Đèn xanh vẫn phải nhìn xe. Có xe không dừng kịp.', 'Even on green, look for traffic. Some drivers do not stop in time.'),
              opt('Cùng bố chạy nhanh sang trước xe', 'Run across with Dad before it comes', 'Chạy dễ vấp, và xe tới nhanh hơn con nghĩ.', 'You may trip, and it arrives faster than you think.'),
              opt('Giơ tay xin đường rồi bước xuống', 'Raise a hand, then step out at once', 'Giơ tay chưa chắc người lái đã thấy con.', 'A raised hand does not mean the driver has seen you.')
            ],
            explain: q('Đèn xanh cho người đi bộ rồi, con vẫn cùng người lớn nhìn hai bên và đợi xe dừng hẳn.', 'Even when the walking signal is green, look both ways with an adult and wait until vehicles stop.') }
        ]
      },

      apply: {
        intro: q('Nhìn hình hai tuyến đến trường của Lan (giả sử) rồi trả lời 3 câu hỏi.', 'Look at Lan’s 2 routes to school (assumed), then answer 3 questions.'),
        figure: {
          svg: figApply,
          alt: q('Hai tuyến của Lan (giả sử). Tuyến 1 qua Bến xe: 480 m + 460 m. Tuyến 2 qua Thư viện, có vỉa hè: 620 m + 500 m.', 'Lan’s 2 routes (assumed). Route 1 past the bus station: 480 m + 460 m. Route 2 past the library, with a sidewalk: 620 m + 500 m.')
        },
        questions: [
          { id: 's3sr-a1', type: 'numeric', kind: 'real-world',
            prompt: q('Đường qua Bến xe hôm nay bị rào để sửa, nên mẹ và Lan đi Tuyến 2. Nhìn hình, hai mẹ con đi bao nhiêu mét?', 'The road past the bus station is closed for repairs today, so Lan and her mum take Route 2. Look at the picture: how many metres do they walk?'),
            answer: 1120, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 940, feedback: q('Con cộng Tuyến 1 rồi. Hôm nay Lan đi Tuyến 2.', 'That is Route 1. Today they take Route 2.') },
              { value: 1020, feedback: q('Con cộng lại: 620 + 500.', 'Add again: 620 + 500.') }
            ],
            wrongFeedback: q('Tìm hai số của Tuyến 2 trên hình rồi cộng.', 'Find the two numbers for Route 2 in the picture and add.'),
            explain: q('620 + 500 = 1 120 (m), hơn 1 km một chút.', '620 + 500 = 1 120 m, a little over 1 km.') },

          { id: 's3sr-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Tuyến 1 đã sửa xong, nhưng mẹ và Lan vẫn đi Tuyến 2 vì có vỉa hè. Nhìn hình, hai mẹ con đi xa hơn Tuyến 1 bao nhiêu mét?', 'Route 1 is open again, but Lan and her mum still take Route 2 because it has a sidewalk. Look at the picture: how many metres longer than Route 1 is it?'),
            answer: 180, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 280, feedback: q('Con cộng lại Tuyến 1: 480 + 460.', 'Add Route 1 again: 480 + 460.') },
              { value: 140, feedback: q('Con mới so hai chặng đầu.', 'You compared only the first legs.') }
            ],
            wrongFeedback: q('Tính cả Tuyến 1, rồi so với Tuyến 2.', 'Work out all of Route 1, then compare it with Route 2.'),
            explain: q('Tuyến 1: 480 + 460 = 940 m. Tuyến 2: 1 120 m. 1 120 − 940 = 180 (m).', 'Route 1: 480 + 460 = 940 m. Route 2: 1 120 m. 1 120 − 940 = 180 m.') },

          { id: 's3sr-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Con đi bộ với mẹ tới trường. Tới một đoạn, vỉa hè bị xe máy đỗ kín. Đi tiếp thế nào là an toàn nhất?', 'You are walking to school with Mum. On one stretch, parked motorbikes fill the sidewalk. What is the safest way on?'),
            options: [
              opt('Nắm tay mẹ, nhìn xe, đi sát mép đường', 'Hold Mum’s hand, look, keep to the edge', 'Đúng. Nhìn không có xe tới mới đi. Mẹ đi phía ngoài, con đi phía trong, đi chậm rồi lên lại vỉa hè.', 'Yes. Go when no vehicle is coming. Mum walks on the traffic side; go slowly, then step back onto the sidewalk.', true),
              opt('Cùng mẹ chạy thật nhanh dưới lòng đường', 'Run quickly along the road with Mum', 'Chạy dưới lòng đường, xe tới không kịp tránh.', 'Drivers may not avoid someone running in the road.'),
              opt('Lách qua khe giữa các xe máy đang đỗ', 'Squeeze between the parked motorbikes', 'Xe có thể đổ, ống xả còn nóng.', 'A bike may fall over, and exhaust pipes can be hot.'),
              opt('Đi trước mẹ một đoạn cho rộng chỗ', 'Walk ahead of Mum to make more room', 'Người lái khó thấy một bạn nhỏ đi tách ra. Con đi sát bên mẹ nhé.', 'Drivers can easily miss a small child walking apart. Stay right beside Mum.')
            ],
            explain: q('Vỉa hè bị chắn thì nhìn xe trước, nắm tay người lớn, đi chậm sát mép. Hết chỗ chắn thì lên lại vỉa hè.', 'If the sidewalk is blocked, check for traffic, hold an adult’s hand and go slowly along the edge. Then step back onto the sidewalk.') }
        ],
        mission: q(
          'Cùng bố mẹ vẽ nhanh sơ đồ một đường đi bộ quen thuộc (không đưa địa chỉ thật lên mạng), ước lượng từng chặng và đánh dấu chỗ có vạch qua đường nhé.',
          'With a parent, sketch a familiar walk (never share your real address online), estimate each leg, and mark the crossings.')
      },

      review: {
        cards: [
          { id: 's3sr-r1', front: q('Vì sao nên chọn đường có vỉa hè và đèn tín hiệu, dù dài hơn 100–200 m?', 'Why choose a route with sidewalks and traffic lights even if it is 100–200 m longer?'),
            back: q('Vì an toàn quan trọng hơn vài phút đi bộ.', 'Because safety matters more than a few minutes of walking.') },
          { id: 's3sr-r2', front: q('Muốn so độ dài hai tuyến 1 km 50 m và 980 m, việc đầu tiên cần làm là gì?', 'To compare 1 km 50 m and 980 m, what must you do first?'),
            back: q('Đổi 1 km 50 m = 1 050 m để cùng đơn vị mét rồi mới so sánh hoặc trừ.', 'Convert 1 km 50 m = 1 050 m to match units before comparing or subtracting.') },
          { id: 's3sr-r3', front: q('Một tuyến đường gồm hai đoạn 410 m và 320 m (giả sử). Tổng độ dài là mấy mét?', 'A route has two segments of 410 m and 320 m (assumed). What is the total length?'),
            back: q('410 + 320 = 730 m.', '410 + 320 = 730 m.') },
          { id: 's3sr-r4', front: q('Khi sang đường, con đi cùng ai và sang ở chỗ nào?', 'When you cross a road, who goes with you and where do you cross?'),
            back: q('Đi cùng người lớn, sang ở vạch qua đường. Chờ đèn cho người đi bộ, nhìn hai bên và đợi xe dừng hẳn.', 'Go with an adult and use a crossing. Wait for the walking signal, look both ways and wait until vehicles stop.') },
          { id: 's3sr-r5', front: q('Tuyến đường đi bộ gồm ba chặng 200 m, 350 m và 150 m (giả sử) dài tổng cộng mấy mét?', 'A walking route with three legs of 200 m, 350 m, and 150 m (assumed) is how long in total?'),
            back: q('200 + 350 + 150 = 700 m.', '200 + 350 + 150 = 700 m.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
