/* [Claude] m3-shapes-make - Thực hành đo, vẽ và lắp ghép hình (Toán 3). Yêu cầu cần đạt T3-HH-2.
 * Nội dung: Gemini soạn, Claude rà ("Gemini sua tieng Viet/bai-thieu-cau-de/m3-shapes-make.md", ngoài repo; bản "Sửa lần 1").
 * Tham chiếu SGK: CẦN KIỂM SGK (Chủ đề Hình phẳng và hình khối: góc vuông, đường tròn, thực hành vẽ và lắp ghép hình trong Toán 3 KNTT).
 *   Chưa đối chiếu tên và số bài cụ thể (tập một và tập hai); không đoán số bài.
 * Nguồn ý tưởng: Illustrative Mathematics K–5 lớp 3 (đơn vị hình học: ghép mảnh hình, đếm ô trên lưới, dùng ê ke và compa), tự viết lại.
 * Hình tự vẽ theo tỉ lệ (1 cm = U px của từng hình). Đếm được trong test (tests/m3-shapes-make.test.js):
 * <rect class="ruler" data-cm>, <line class="seg" data-from data-to> (đoạn trên thước), <circle class="circle" data-r>,
 * <rect class="sq" data-cm>, <polygon class="tri">, <g class="cube">. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, esc = KL.svg.esc;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c', BLUE = '#2563eb';
  var LBL = { size: 22, weight: 800, fill: INK };

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function f(n) { return (Math.round(n * 10) / 10).toString(); }
  function num(x, y, s, size, fill) {
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  function opt(s, fbVi, fbEn, correct) { var o = { text: Array.isArray(s) ? q(s[0], s[1]) : q(s, s), feedback: q(fbVi, fbEn) }; if (correct) o.correct = true; return o; }
  function mcq(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: q(pVi, pEn), options: options, explain: q(eVi, eEn) };
    if (figure) x.figure = figure;
    return x;
  }

  /** a ruler from x0, top y0, `cm` long, u px per cm; numbers under every cm (size 22); red 0 when red0 */
  function ruler(x0, y0, cm, u, red0) {
    var s = '<rect class="ruler" data-cm="' + cm + '" x="' + (x0 - 10) + '" y="' + y0 + '" width="' + (cm * u + 20) + '" height="56" rx="6" fill="#fef9c3" stroke="#a16207" stroke-width="2"/>';
    for (var i = 0; i <= cm; i++) {
      var x = x0 + i * u;
      s += '<line x1="' + f(x) + '" y1="' + y0 + '" x2="' + f(x) + '" y2="' + (y0 + 18) + '" stroke="' + INK + '" stroke-width="2"/>';
      if (i < cm) s += '<line x1="' + f(x + u / 2) + '" y1="' + y0 + '" x2="' + f(x + u / 2) + '" y2="' + (y0 + 10) + '" stroke="' + INK + '" stroke-width="1.5"/>';
      s += num(x, y0 + 44, String(i), 22, red0 && i === 0 ? RED : INK);
    }
    return s;
  }
  /** a segment lying on the ruler from mark a to mark b (drawn just above it) */
  function seg(x0, y, u, a, b, color, cls) {
    return '<line class="' + (cls || 'seg') + '" data-from="' + a + '" data-to="' + b + '" x1="' + f(x0 + a * u) + '" y1="' + y + '" x2="' + f(x0 + b * u) + '" y2="' + y + '" stroke="' + color + '" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="' + f(x0 + a * u) + '" cy="' + y + '" r="6" fill="' + color + '"/><circle cx="' + f(x0 + b * u) + '" cy="' + y + '" r="6" fill="' + color + '"/>';
  }
  /** square grid cells from (x0, y0), cols × rows of u px */
  function grid(x0, y0, cols, rows, u) {
    var s = '';
    for (var i = 0; i <= cols; i++) s += '<line x1="' + (x0 + i * u) + '" y1="' + y0 + '" x2="' + (x0 + i * u) + '" y2="' + (y0 + rows * u) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
    for (var j = 0; j <= rows; j++) s += '<line x1="' + x0 + '" y1="' + (y0 + j * u) + '" x2="' + (x0 + cols * u) + '" y2="' + (y0 + j * u) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
    return s;
  }
  function sq(x, y, cm, u, fill) { return '<rect class="sq" data-cm="' + cm + '" x="' + x + '" y="' + y + '" width="' + cm * u + '" height="' + cm * u + '" fill="' + fill + '" fill-opacity="0.8" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** right-angle mark at vertex (x, y) between directions right (+x) and up (−y) */
  function corner(x, y, k) { return '<path d="M' + (x + k) + ',' + y + ' L' + (x + k) + ',' + (y - k) + ' L' + x + ',' + (y - k) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }
  /** set square: right-angle corner at (x, y), legs a (right) and b (up) */
  function setSquare(x, y, a, b) { return '<polygon class="set-square" points="' + x + ',' + y + ' ' + (x + a) + ',' + y + ' ' + x + ',' + (y - b) + '" fill="#fde047" fill-opacity="0.75" stroke="#a16207" stroke-width="3"/>'; }
  /** circle centre (cx, cy), radius r cm at u px/cm */
  function circle(cx, cy, r, u, fill) { return '<circle class="circle" data-r="' + r + '" cx="' + cx + '" cy="' + cy + '" r="' + r * u + '" fill="' + (fill || '#eff6ff') + '" stroke="' + BLUE + '" stroke-width="4"/>'; }
  function dotO(cx, cy, dy) { return '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + INK + '"/>' + num(cx, cy + (dy || 30), 'O', 22); }
  /** right triangle with the right angle at bottom-left of the box (x, y, s) */
  function tri(x, y, s, fill) { return '<polygon class="tri" points="' + x + ',' + y + ' ' + x + ',' + (y + s) + ' ' + (x + s) + ',' + (y + s) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>'; }

  /* hook: circle, radius 3 cm drawn to the right (1 cm = 30 px) */
  var figHook = card(circle(200, 110, 3, 30) + '<line class="radius" x1="200" y1="110" x2="290" y2="110" stroke="' + ORANGE + '" stroke-width="5"/>' +
    dotO(200, 110) + num(245, 98, '3 cm', 22, ORANGE), 220);

  /* why 1: ruler 0..8 cm (1 cm = 44 px), AB from 0 to 5 */
  var figMeasure = card(seg(24, 44, 44, 0, 5, BLUE) + num(24, 30, 'A', 22, BLUE) + num(24 + 5 * 44, 30, 'B', 22, BLUE) +
    ruler(24, 64, 8, 44, true) + T(200, 170, 'AB = 5 cm', 'AB = 5 cm', LBL), 210);

  /* why 2: a right angle (blue) with the set square fitted in it */
  var figRight = card(setSquare(110, 180, 120, 100) +
    '<path class="angle" data-deg="90" d="M290,180 L110,180 L110,30" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' + corner(110, 180, 18) +
    T(300, 90, 'Góc vuông', 'Right angle', { size: 22, weight: 800, fill: BLUE }), 220);

  /* why 3: circle radius 3 cm (1 cm = 26 px), diameter AB in two halves */
  var figDiam = card(circle(200, 112, 3, 26) +
    '<line class="half" x1="122" y1="112" x2="200" y2="112" stroke="' + BLUE + '" stroke-width="6"/><line class="half" x1="200" y1="112" x2="278" y2="112" stroke="' + ORANGE + '" stroke-width="6"/>' +
    dotO(200, 112) + num(161, 100, '3 cm', 22, BLUE) + num(239, 100, '3 cm', 22, ORANGE) + num(104, 120, 'A', 22) + num(296, 120, 'B', 22), 220);

  /* why 6: two 8 cm squares side by side on a grid (1 cm = 11 px -> 88 px each) */
  var figTwo = card(grid(84, 24, 20, 12, 11) + sq(106, 46, 8, 11, '#93c5fd') + sq(194, 46, 8, 11, '#86efac') +
    num(194, 174, '16 cm', 22) + num(60, 96, '8 cm', 22), 200);

  /* summary map: centre + 4 rows, each a label and a small picture */
  var figMap = (function () {
    var s = '<rect x="70" y="12" width="260" height="62" rx="31" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(200, 40, 'Đo, vẽ và ghép hình', 'Measure, draw, build', { size: 22, weight: 800, fill: '#1d4ed8' });
    var rows = [
      ['Đo từ vạch 0', 'Measure from 0', function (y) { return '<rect x="270" y="' + (y + 30) + '" width="100" height="26" fill="#fef9c3" stroke="#a16207" stroke-width="2"/>' + num(276, y + 24, '0', 22, RED) + '<line x1="276" y1="' + (y + 30) + '" x2="276" y2="' + (y + 42) + '" stroke="' + INK + '" stroke-width="2"/><line x1="276" y1="' + (y + 18) + '" x2="350" y2="' + (y + 18) + '" stroke="' + BLUE + '" stroke-width="6"/>'; }],
      ['Ê ke kiểm góc vuông', 'Set square for 90°', function (y) { return setSquare(290, y + 72, 70, 56); }],
      ['Đường kính gấp đôi', 'Diameter = 2 radii', function (y) { return '<circle cx="320" cy="' + (y + 43) + '" r="34" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/><line x1="286" y1="' + (y + 43) + '" x2="354" y2="' + (y + 43) + '" stroke="' + ORANGE + '" stroke-width="4"/><circle cx="320" cy="' + (y + 43) + '" r="4" fill="' + INK + '"/>'; }],
      ['Ghép mảnh trên lưới', 'Build on a grid', function (y) { return tri(290, y + 12, 60, '#93c5fd') + '<polygon points="290,' + (y + 12) + ' 350,' + (y + 12) + ' 350,' + (y + 72) + '" fill="#fdba74" stroke="' + INK + '" stroke-width="2"/>'; }]
    ];
    rows.forEach(function (r, i) {
      var y = 90 + i * 100;
      s += '<line x1="200" y1="' + (y - 16) + '" x2="200" y2="' + y + '" stroke="' + MUTED + '" stroke-width="2"/>';
      s += '<rect class="box" x="14" y="' + y + '" width="372" height="86" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/>';
      s += '<g class="bi-svg"><text class="vi" x="30" text-anchor="start" y="' + (y + 38) + '" font-size="22" font-weight="800" fill="' + INK + '">' + esc(r[0]) + '</text>' +
        '<text class="en" x="30" text-anchor="start" y="' + (y + 62) + '" font-size="18" font-weight="800" fill="' + INK + '">' + esc(r[1]) + '</text></g>';
      s += r[2](y);
    });
    return card(s, 90 + 4 * 100);
  })();

  /* key points */
  var kpZero = card(seg(40, 34, 40, 0, 5, BLUE) + ruler(40, 50, 8, 40, true), 130);
  var kpSet = card(setSquare(150, 120, 110, 90) + '<path d="M290,120 L150,120 L150,16" fill="none" stroke="' + BLUE + '" stroke-width="5"/>' + corner(150, 120, 16), 140);
  var kpTwice = card(circle(110, 70, 3, 18) + '<line x1="56" y1="70" x2="164" y2="70" stroke="' + ORANGE + '" stroke-width="5"/>' + '<circle cx="110" cy="70" r="5" fill="' + INK + '"/>' +
    num(290, 80, 'd = 2 × r', 30), 140);
  var kpBuild = card(sq(80, 40, 2, 25, '#93c5fd') + sq(130, 40, 2, 25, '#86efac') + arrow(200, 65, 240, 65, MUTED) +
    '<rect x="260" y="40" width="100" height="50" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2.5"/>', 130);

  /* practice */
  var figNam = card(seg(20, 44, 40, 1, 7, ORANGE) + num(60, 30, 'A', 22, ORANGE) + num(300, 30, 'B', 22, ORANGE) + ruler(20, 64, 9, 40), 140);
  var figCut = card(grid(100, 14, 5, 5, 40) + '<rect class="sq" data-cm="4" x="100" y="14" width="160" height="160" fill="#bfdbfe" fill-opacity="0.6" stroke="' + INK + '" stroke-width="3"/>' +
    '<line class="cut" x1="180" y1="6" x2="180" y2="182" stroke="' + RED + '" stroke-width="4" stroke-dasharray="10 7"/>' + num(180, 208, '4 cm', 22) + num(60, 100, '4 cm', 22), 220);
  var figTris = card(tri(20, 70, 50, '#fdba74') + tri(84, 70, 50, '#fdba74') + tri(148, 70, 50, '#fdba74') + tri(212, 70, 50, '#fdba74') +
    arrow(276, 95, 312, 95, MUTED) + '<rect x="322" y="70" width="50" height="50" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="6 5"/>' + num(347, 104, '?', 26, MUTED), 180);

  /* apply */
  var figBowl = card('<circle class="circle" data-r="7" cx="200" cy="110" r="90" fill="#fff7ed" stroke="#c2410c" stroke-width="6"/>' +
    '<line x1="110" y1="110" x2="290" y2="110" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 6"/>' + dotO(200, 110) + num(236, 94, '14 cm', 22), 220);
  var figCubes = (function () {
    var s = '', e = 56, dx = 22, dy = 18;
    function cube(x, y) {   // front face at (x, y), top and side in oblique view
      return '<g class="cube"><polygon points="' + x + ',' + y + ' ' + (x + dx) + ',' + (y - dy) + ' ' + (x + e + dx) + ',' + (y - dy) + ' ' + (x + e) + ',' + y + '" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
        '<polygon points="' + (x + e) + ',' + y + ' ' + (x + e + dx) + ',' + (y - dy) + ' ' + (x + e + dx) + ',' + (y + e - dy) + ' ' + (x + e) + ',' + (y + e) + '" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + e + '" height="' + e + '" fill="#fef3c7" stroke="#92400e" stroke-width="2"/></g>';
    }
    for (var i = 0; i < 3; i++) s += cube(110 + dx + i * e, 70 - dy);   // back row
    for (var j = 0; j < 3; j++) s += cube(110 + j * e, 70);            // front row
    return card(s, 170);
  })();

  /* ---------- Added 11/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 7, CC BY 4.0; words and pictures our own) ---------- */
  /* why, after c-join: two 16 cm × 8 cm rectangles (1 cm = 6 px) join along their long sides into a 16 cm square */
  function piece(x, y, w, h, u, fill) { return '<rect class="piece" data-w="' + w + '" data-h="' + h + '" x="' + x + '" y="' + y + '" width="' + w * u + '" height="' + h * u + '" fill="' + fill + '" fill-opacity="0.8" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var figRectSq = card(piece(74, 52, 16, 8, 6, '#93c5fd') + piece(74, 116, 16, 8, 6, '#86efac') +
    num(122, 42, '16 cm', 22) + num(36, 84, '8 cm', 22) + arrow(184, 110, 222, 110, MUTED) +
    '<g class="joined">' + piece(234, 60, 16, 8, 6, '#93c5fd') + piece(234, 108, 16, 8, 6, '#86efac') + '</g>' +
    num(282, 48, '16 cm', 22) + num(364, 114, '16 cm', 22), 200);
  /* apply, after a-cubes: four 2 cm square cards (1 cm = 30 px) in 2 rows of 2; the side of the big square is asked, not drawn */
  var figFourSq = card(sq(140, 44, 2, 30, '#fde68a') + sq(200, 44, 2, 30, '#bfdbfe') + sq(140, 104, 2, 30, '#bfdbfe') + sq(200, 104, 2, 30, '#fde68a') +
    num(170, 34, '2 cm', 22) + num(102, 82, '2 cm', 22) +
    '<path class="brace" d="M140,174 V182 H260 V174" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    num(200, 208, '? cm', 22, ORANGE), 220);

  KL.registerLesson({
    id: 'm3-shapes-make',
    version: 4,
    minutes: 20,
    summary: q('Mở compa 3 cm thì đường kính dài bao nhiêu? Cùng đo bằng thước, kiểm góc vuông bằng ê ke, vẽ đường tròn và ghép hình.', 'Open a compass to 3 cm: how long is the diameter? Measure with a ruler, check right angles with a set square, draw circles and build shapes.'),

    terms: [
      { vi: 'ê ke', en: 'set square', note: q('thước hình tam giác có một góc vuông, dùng kiểm và vẽ góc vuông', 'a triangular ruler with one right angle, for checking and drawing right angles') },
      { vi: 'compa', en: 'compass', note: q('dụng cụ có hai chân dùng để vẽ đường tròn', 'a two-legged tool used to draw circles') },
      { vi: 'tâm', en: 'centre', note: q('điểm nằm chính giữa đường tròn, nơi đặt mũi nhọn compa', 'the middle point of a circle, where the compass point rests') },
      { vi: 'bán kính', en: 'radius', note: q('đoạn thẳng nối từ tâm đến một điểm trên đường tròn', 'a segment from the centre to a point on the circle') },
      { vi: 'đường kính', en: 'diameter', note: q('đoạn thẳng đi qua tâm nối hai điểm trên đường tròn, dài gấp đôi bán kính', 'a segment through the centre joining two points on the circle, twice the radius') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đặt ê ke kiểm tra góc vuông, góc không vuông', en: 'Checking right angles with a set square' },
        url: 'https://www.youtube.com/watch?v=ryRrJm-vqLw' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Vẽ góc vuông bằng ê ke, vẽ đường tròn bằng compa', en: 'Drawing right angles with a set square and circles with compasses' },
        url: 'https://www.youtube.com/watch?v=HgW0mOAWue0' },
      { kind: 'video', lang: 'vi', source: 'Lớp Cô Giang', verified: '2026-12-16',
        title: { vi: 'Thực hành từng bước vẽ hình vuông, hình chữ nhật', en: 'Step by step: drawing squares and rectangles' },
        url: 'https://www.youtube.com/watch?v=pS2X4Qlma4k' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bán kính và đường kính cho trẻ em (tiếng Anh)', 'Radius and diameter for kids'),
        url: search('radius and diameter of a circle for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Con mở compa rộng 3 cm để vẽ một đường tròn.', 'You open a compass to 3 cm to draw a circle.'),
        figure: { svg: figHook, alt: q('Đường tròn tâm O. Bán kính từ O nằm ngang sang phải, ghi 3 cm.', 'A circle with centre O. A radius goes right from O, labelled 3 cm.') },
        prompt: q('Đường kính đường tròn đó dài bao nhiêu?', 'How long is its diameter?'),
        options: [{ text: q('3 cm', '3 cm') }, { text: q('6 cm', '6 cm') }, { text: q('9 cm', '9 cm') }, { text: q('1 cm', '1 cm') }],
        answer: 1,
        reveal: q('Độ mở compa chính là bán kính. Đường kính gồm hai bán kính nối thẳng qua tâm, nên dài gấp đôi bán kính đó.\n3 cm mới là bán kính, từ tâm ra mép. Đường kính chỉ gấp đôi bán kính, không phải 3 × 3.', 'The compass opening is the radius. A diameter is two radii straight through the centre, so it is twice that radius.\n3 cm is only the radius, from centre to edge. The diameter is twice the radius, not 3 × 3.')
      },

      explore: {
        intro: q('Chọn một dụng cụ: **ê ke** để kiểm góc vuông, **compa** để vẽ đường tròn, hoặc **ghép hình** trên lưới ô vuông.', 'Pick a tool: the **set square** to check right angles, the **compass** to draw circles, or **build** shapes on a grid.'),
        widget: 'm3-shapes-make/tool-lab',
        tasks: [
          { id: 'right', auto: true, text: q('Dùng ê ke kiểm tra xem góc nào trong ba góc là góc vuông.', 'Use the set square to find which of the three angles is a right angle.') },
          { id: 'circle', auto: true, text: q('Chọn một độ mở compa rồi chọn đúng độ dài đường kính.', 'Pick a compass opening, then choose the matching diameter.') },
          { id: 'square', auto: true, text: q('Ghép hai mảnh tam giác vuông bằng nhau thành một hình vuông.', 'Join two equal right triangles to make one square.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Thước, ê ke và compa', 'Ruler, set square and compass'), items: [
            { svg: figMeasure, alt: q('Thước chia vạch từ 0 đến 8 cm. Đoạn thẳng AB màu xanh từ vạch 0 đến vạch 5. AB = 5 cm.', 'A ruler marked 0 to 8 cm. Segment AB in blue runs from mark 0 to mark 5. AB = 5 cm.'),
              text: q('Đặt vạch 0 trùng đầu đoạn thẳng để đo đúng độ dài.', 'Put the ruler\'s 0 mark on one end to read the true length.') },
            { svg: figRight, alt: q('Ê ke màu vàng áp sát vào một góc vuông màu xanh có kí hiệu ô vuông nhỏ ở đỉnh.', 'A yellow set square fitted into a blue right angle with a small square mark at the vertex.'),
              text: q('Góc vuông khít đúng hai cạnh góc vuông của ê ke.', 'A right angle fits both right-angle edges of a set square.') },
            { svg: figDiam, alt: q('Đường tròn tâm O, đường kính AB nằm ngang gồm đoạn xanh 3 cm và đoạn cam 3 cm.', 'A circle with centre O. Diameter AB is made of a blue 3 cm part and an orange 3 cm part.'),
              text: q('Đường kính đi qua tâm và dài gấp 2 lần bán kính.', 'The diameter goes through the centre and equals 2 radii.') }
          ] },
          { type: 'check', question: mcq('c-radius', 'compute', 'Đường tròn tâm O có đường kính dài 8 cm. Bán kính dài bao nhiêu?', 'A circle with centre O has a diameter of 8 cm. How long is its radius?', [
            opt('4 cm', 'Đúng! Bán kính bằng một nửa đường kính 8 cm (lấy 8 chia 2).', 'Yes! The radius is half of 8 cm (divide 8 by 2).', true),
            opt('16 cm', 'Bán kính nhỏ hơn đường kính, con lấy 8 chia 2 thay vì nhân 2.', 'The radius is half the diameter, so divide 8 by 2 instead of doubling.'),
            opt('8 cm', '8 cm là cả đường kính đi qua tâm. Bán kính chỉ tính từ tâm ra mép.', '8 cm is the whole diameter. The radius goes only from centre to edge.')
          ], 'Bán kính luôn bằng một nửa đường kính, nên con lấy 8 chia 2.', 'The radius is always half the diameter, so divide 8 by 2.') },
          { type: 'callout', kind: 'myth', text: q('**“Đo từ vạch 1 cm đến vạch 9 cm thì đoạn dài 9 cm.”** Không phải. Bỏ 1 cm đầu nên độ dài thật là 9 − 1 = 8 cm.', '**“From the 1 cm mark to the 9 cm mark means 9 cm.”** No. The first 1 cm was skipped, so the true length is 9 − 1 = 8 cm.') },
          { type: 'chain', title: q('Ghép hình trên lưới', 'Building on a grid'), items: [
            { svg: figTwo, alt: q('Lưới ô vuông. Hai hình vuông cạnh 8 cm đặt sát nhau, trái xanh dương, phải xanh lá. Dưới ghi 16 cm, bên trái ghi 8 cm.', 'A square grid. Two 8 cm squares side by side, blue on the left, green on the right. 16 cm below, 8 cm on the left.'),
              text: q('Ghép 2 hình vuông cạnh 8 cm được hình chữ nhật dài 16 cm.', 'Two 8 cm squares side by side make a rectangle 16 cm long.') },
            { svg: kpBuild, alt: q('Hai hình vuông, mũi tên, một hình chữ nhật.', 'Two squares, an arrow, one rectangle.'),
              text: q('Ghép mảnh nhỏ thành hình lớn hơn.', 'Small pieces join into a bigger shape.') }
          ] },
          { type: 'check', question: mcq('c-join', 'compute', 'Ghép 2 hình vuông cạnh 3 cm sát cạnh nhau. Hình chữ nhật mới dài mấy cm?', 'Join two 3 cm squares side by side. How long is the new rectangle?', [
            opt('3 cm', '3 cm là chiều rộng. Chiều dài gồm hai cạnh ghép nối nhau, con cộng lại nhé.', '3 cm is the width. The length is two sides joined together, so add them up.'),
            opt('6 cm', 'Đúng! Hai cạnh 3 cm nối tiếp nhau: 3 + 3 = 6 cm.', 'Yes! Two 3 cm sides end to end: 3 + 3 = 6 cm.', true),
            opt('9 cm', '3 × 3 là diện tích một hình vuông. Con chỉ cần cộng hai cạnh nối nhau thôi.', '3 × 3 is the area of one square. You only need to add the two joined sides.')
          ], 'Hai cạnh 3 cm nối tiếp nhau tạo chiều dài 3 + 3 = 6 cm, chiều rộng giữ nguyên 3 cm.', 'Two 3 cm sides end to end give a length of 3 + 3 = 6 cm.') },
          /* Added 11/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 7, CC BY 4.0; words and pictures our own) */
          { type: 'figure', id: 'm3-sm-chain-rect-sq', svg: figRectSq,
            alt: q('Hai hình chữ nhật dài 16 cm, rộng 8 cm đặt tách nhau, mũi tên chỉ sang hình vuông cạnh 16 cm ghép từ hai mảnh đó.', 'Two separate 16 cm by 8 cm rectangles, with an arrow pointing to a 16 cm square made by joining them.'),
            caption: q('Hai hình chữ nhật dài 16 cm, rộng 8 cm ghép thành hình vuông.', 'Two 16 cm by 8 cm rectangles join into one square.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Ý giữa: đo, vẽ và ghép hình. Bốn ô: đo từ vạch 0 (thước); ê ke kiểm góc vuông; đường kính bằng 2 bán kính (đường tròn); ghép mảnh trên lưới (hai tam giác thành hình vuông).', 'Centre: measure, draw, build. Four boxes: measure from 0 (ruler); set square for right angles; diameter = 2 radii (circle); build on a grid (two triangles make a square).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-measure', note: q('Ở bài đo lường, con đã dùng thước và đơn vị cm, mm. Bài này dùng thước để đo đúng từ vạch 0.', 'In measuring you used a ruler with cm and mm. Here you measure correctly from the 0 mark.') },
          { lesson: 'm3-perimeter-area', note: q('Ở bài chu vi, diện tích, con đã gặp hình vuông, hình chữ nhật trên lưới ô vuông. Bài này ghép chúng lại.', 'In perimeter and area you met squares and rectangles on a grid. Here you put them together.') }
        ],
        keyPoints: [
          { svg: kpZero, alt: q('Thước có vạch 0 tô đỏ, đoạn thẳng bắt đầu ở vạch 0.', 'A ruler with the 0 mark in red; the segment starts at 0.'), text: q('Đo độ dài đặt từ vạch 0.', 'Start measuring at the 0 mark.') },
          { svg: kpSet, alt: q('Ê ke đặt sát một góc vuông.', 'A set square fitted into a right angle.'), text: q('Dùng ê ke vẽ góc vuông.', 'Use a set square for right angles.') },
          { svg: kpTwice, alt: q('Đường tròn có đường kính, bên cạnh ghi d = 2 × r.', 'A circle with a diameter; next to it d = 2 × r.'), text: q('Đường kính gấp đôi bán kính.', 'The diameter is twice the radius.') },
          { svg: kpBuild, alt: q('Hai hình vuông ghép thành hình chữ nhật.', 'Two squares join into a rectangle.'), text: q('Ghép mảnh nhỏ thành hình lớn.', 'Combine small shapes into big ones.') }
        ]
      },

      practice: {
        questions: [
          mcq('p-compass', 'compute', 'Con mở compa rộng 5 cm để vẽ đường tròn. Đường kính đường tròn đó dài bao nhiêu?', 'You open a compass to 5 cm to draw a circle. How long is its diameter?', [
            opt('5 cm', '5 cm là bán kính. Đường kính dài gấp đôi bán kính, con tính lại nhé.', '5 cm is the radius. The diameter is twice the radius, so calculate again.'),
            opt('10 cm', 'Đúng! 5 × 2 = 10 cm.', 'Yes! 5 × 2 = 10 cm.', true),
            opt('7 cm', 'Đường kính dài gấp 2 lần bán kính, con dùng phép nhân thay vì cộng nhé.', 'The diameter is twice the radius, so use multiplication rather than addition.'),
            opt('25 cm', 'Con lấy 5 × 5 rồi. Đường kính chỉ dài gấp đôi bán kính, con nhân với 2 nhé.', 'You did 5 × 5. The diameter is only twice the radius, so multiply by 2.')
          ], 'Bán kính bằng độ mở compa là 5 cm, nên đường kính bằng 5 × 2 = 10 cm.', 'The radius is 5 cm, so the diameter is 5 × 2 = 10 cm.'),

          mcq('p-error', 'find-error', 'Nam đo AB từ vạch 1 cm đến vạch 7 cm rồi ghi 7 cm. Nam sai ở đâu?', 'Nam puts A at 1 cm and B at 7 cm, then writes AB = 7 cm. What is wrong?', [
            opt(['Quên trừ 1 cm đầu, đúng là 6 cm', 'Forgot to subtract 1 cm; it is 6 cm'], 'Đúng! Vạch cuối trừ vạch đầu: 7 − 1 = 6 cm.', 'Yes! End mark minus start mark: 7 − 1 = 6 cm.', true),
            opt(['Quên cộng thêm 1 cm thành 8 cm', 'Forgot to add 1 cm to get 8 cm'], 'Đoạn AB từ vạch 1 đến vạch 7 không dài thêm. Con đếm lại số khoảng 1 cm nhé.', 'Segment AB from 1 to 7 does not get longer. Recount the 1 cm intervals.'),
            opt(['Nam đo đúng rồi, dài 7 cm', 'Nam is right: 7 cm'], 'Chỉ đọc ngay vạch cuối khi đầu kia đặt đúng vạch 0.', 'You can read the end mark directly only when the start is at 0.'),
            opt(['Thước kẻ bị hỏng vạch chia', 'The ruler marks are broken'], 'Thước vẫn chia đều từng 1 cm. Con xem lại vạch bắt đầu Nam đặt đoạn thẳng nhé.', 'The ruler is marked evenly in 1 cm steps. Check which mark Nam started from.')
          ], 'Khi đo không bắt đầu từ vạch 0, độ dài bằng vạch cuối trừ vạch đầu: 7 − 1 = 6 cm.', 'When you do not start at 0, subtract the start mark from the end mark: 7 − 1 = 6 cm.',
            { svg: figNam, alt: q('Thước chia vạch 0 đến 9 cm. Đoạn AB màu cam từ vạch 1 đến vạch 7.', 'A ruler marked 0 to 9 cm. Segment AB in orange from mark 1 to mark 7.') }),

          mcq('p-cut', 'what-if', 'Hình vuông cạnh 4 cm được cắt đôi thành hai hình chữ nhật bằng nhau. Mỗi hình rộng mấy cm?', 'A 4 cm square is cut down the middle into two equal rectangles. How wide is each?', [
            opt('4 cm', '4 cm là chiều dài không đổi. Chiều rộng đã bị chia đôi còn một nửa.', '4 cm is the length, which stays. The width is cut in half.'),
            opt('2 cm', 'Đúng! Cạnh 4 cm chia đôi nên chiều rộng mới bằng một nửa.', 'Yes! Half of the 4 cm side gives the new width.', true),
            opt('1 cm', 'Hình vuông chỉ cắt đôi một lần, con lấy 4 chia 2 thôi.', 'The square is cut in half once, so just divide 4 by 2.'),
            opt('8 cm', 'Cắt nhỏ ra thì chiều rộng phải bé hơn cạnh hình vuông ban đầu.', 'Cutting makes the width smaller than the 4 cm side.')
          ], 'Cạnh 4 cm chia đôi nên chiều rộng mỗi hình chữ nhật bằng một nửa cạnh ban đầu.', 'Cutting the 4 cm side in half makes each rectangle half as wide.',
            { svg: figCut, alt: q('Lưới ô 1 cm. Hình vuông 4 × 4 ô màu xanh nhạt, nét đứt đỏ chia dọc đúng giữa. Cạnh ghi 4 cm.', 'A 1 cm grid. A light blue 4 by 4 square with a red dashed line down the middle. Sides marked 4 cm.') }),

          mcq('p-place', 'explain', 'Khi dùng ê ke kiểm tra một góc có vuông không, con đặt đỉnh góc vuông ê ke ở đâu?', 'When you check an angle with a set square, where do you put its right-angle corner?', [
            opt(['Đặt ở giữa một cạnh của góc đó', 'At the middle of one side'], 'Đặt giữa cạnh thì không so được độ mở tại đỉnh góc.', 'On the middle of a side you cannot check the opening at the corner.'),
            opt(['Đặt ở bất kì chỗ nào gần góc đó', 'Anywhere close to the angle'], 'Phải đặt trùng khít đỉnh và một cạnh của góc mới kiểm chính xác được.', 'The corner and one edge must line up exactly to check it.'),
            opt(['Đặt trùng đúng đỉnh của góc đó', 'Right on the angle vertex'], 'Đúng! Đỉnh ê ke trùng đỉnh góc, một cạnh trùng cạnh góc, rồi xem cạnh kia.', 'Yes! Corner on the vertex, one edge on one side, then look at the other side.', true)
          ], 'Đặt đỉnh góc vuông ê ke trùng đỉnh góc, một cạnh trùng cạnh góc, rồi xem cạnh kia có khít không.', 'Put the set square\'s corner on the vertex and one edge on one side, then check the other side.'),

          mcq('p-wider', 'what-if', 'Giữ nguyên tâm O, mở rộng compa từ 3 cm lên 5 cm. Đường kính tăng thêm bao nhiêu cm?', 'Keeping centre O, widen the compass from 3 cm to 5 cm. How much longer is the diameter?', [
            opt('2 cm', '2 cm là phần tăng của bán kính. Đường kính tăng gấp đôi phần tăng đó.', '2 cm is how much the radius grew. The diameter grows twice as much.'),
            opt('10 cm', '10 cm là đường kính mới. Con cần lấy đường kính mới trừ đường kính cũ 6 cm.', '10 cm is the new diameter. Subtract the old 6 cm diameter from it.'),
            opt('4 cm', 'Đúng! Đường kính tăng từ 6 cm lên 10 cm, lấy 10 trừ 6.', 'Yes! The diameter grows from 6 cm to 10 cm: subtract 6 from 10.', true),
            opt('8 cm', 'Đường kính cũ là 6 cm, mới là 10 cm; con lấy 10 trừ 6 để tìm phần tăng.', 'Old diameter 6 cm, new 10 cm; subtract 6 from 10 to find the increase.')
          ], 'Đường kính cũ 3 × 2 = 6 cm, mới 5 × 2 = 10 cm. Lấy 10 trừ 6 để tìm phần tăng thêm.', 'Old diameter 6 cm, new 10 cm. Subtract 6 from 10 to find the increase.'),

          mcq('p-halves', 'compute', 'Mỗi tam giác vuông bằng nửa một ô vuông. Ghép 4 tam giác như thế được mấy ô vuông?', 'Each right triangle is half a grid square. How many squares do 4 such triangles make?', [
            opt(['4 ô vuông', '4 squares'], 'Phải 2 tam giác mới ghép đủ 1 ô vuông, con chia 4 tam giác theo từng cặp nhé.', 'It takes 2 triangles to make 1 square, so group the 4 triangles into pairs.'),
            opt(['2 ô vuông', '2 squares'], 'Đúng! Cứ 2 nửa ô ghép thành 1 ô.', 'Yes! Every 2 halves make 1 square.', true),
            opt(['8 ô vuông', '8 squares'], 'Mỗi tam giác nhỏ hơn 1 ô nên số ô vuông phải ít hơn 4.', 'Each triangle is half a square, so the total must be less than 4.'),
            opt(['1 ô vuông', '1 square'], '2 tam giác đã đủ 1 ô vuông rồi. Với 4 tam giác, con đếm xem ghép được mấy ô.', '2 triangles already make 1 square. With 4 triangles, count how many squares you can make.')
          ], 'Cứ 2 nửa ô ghép thành 1 ô vuông, nên 4 nửa ô ghép thành 4 : 2 = 2 ô vuông.', 'Every 2 half-squares make 1 whole square, so 4 halves make 2 squares.',
            { svg: figTris, alt: q('4 tam giác vuông màu cam rời nhau, mỗi tam giác là nửa ô vuông. Mũi tên chỉ sang một ô vuông có dấu hỏi.', '4 separate orange right triangles, each half a square. An arrow points to a square with a question mark.') })
        ]
      },

      apply: {
        intro: q('Thước, ê ke, compa và cách ghép hình có ở khắp nơi trong nhà con.', 'Rulers, set squares, compasses and building shapes are all around your home.'),
        questions: [
          mcq('a-bowl', 'real-world', 'Miệng chiếc bát hình tròn có đường kính 14 cm. Từ tâm miệng bát ra mép bát dài bao nhiêu?', 'A round bowl rim has a diameter of 14 cm. How far is it from the centre to the rim?', [
            opt('7 cm', 'Đúng! Từ tâm ra mép là bán kính: 14 : 2 = 7 cm.', 'Yes! Centre to rim is the radius: 14 ÷ 2 = 7 cm.', true),
            opt('28 cm', 'Khoảng cách từ tâm ra mép là bán kính, chỉ bằng nửa đường kính, con chia 2 nhé.', 'The distance from centre to rim is the radius, half the diameter, so divide by 2.'),
            opt('14 cm', '14 cm là từ mép này qua tâm sang mép kia. Từ tâm ra mép chỉ bằng một nửa.', '14 cm goes from rim to rim through the centre. Centre to rim is only half of that.'),
            opt('12 cm', 'Con lấy 14 trừ 2 rồi. Để tìm bán kính, con lấy đường kính chia 2 nhé.', 'You subtracted 2 from 14. To find the radius, divide the diameter by 2.')
          ], 'Khoảng cách từ tâm ra mép là bán kính, bằng 14 : 2 = 7 cm.', 'The distance from centre to rim is the radius: 14 ÷ 2 = 7 cm.',
            { svg: figBowl, alt: q('Miệng bát hình tròn nhìn từ trên xuống, đường kính nét đứt ghi 14 cm, chấm tâm O.', 'A round bowl rim seen from above, a dashed diameter labelled 14 cm, centre O.') }),

          mcq('a-frame', 'real-world', 'Bác thợ áp góc vuông của ê ke vào góc khung ảnh. Một cạnh khung trùng cạnh ê ke, cạnh kia lại chĩa ra ngoài, hở khỏi ê ke. Góc khung ảnh là góc gì?', 'A carpenter puts the right-angle corner of a set square on a frame corner. One edge matches, but the other sticks out away from the set square. What angle is the frame corner?', [
            opt(['Góc không vuông', 'Not a right angle'], 'Đúng! Cạnh thứ hai không khít cạnh ê ke nên góc khung không phải góc vuông.', 'Yes! The second edge does not fit the set square, so the corner is not a right angle.', true),
            opt(['Góc vuông chuẩn', 'A true right angle'], 'Góc vuông phải khít cả hai cạnh ê ke. Ở đây có một cạnh bị hở.', 'A right angle must fit both edges of the set square. Here one edge does not.'),
            opt(['Chưa đo được rõ', 'Cannot tell at all'], 'Ê ke sinh ra chính để kiểm tra góc vuông một cách nhanh và chuẩn.', 'A set square is made exactly for checking right angles.')
          ], 'Chỉ khi khít cả hai cạnh góc vuông của ê ke, góc mới là góc vuông. Hở một cạnh là góc không vuông.', 'Only when both edges fit the set square\'s right angle is it a right angle. One edge off means not a right angle.'),

          mcq('a-cubes', 'connect', 'Xếp 6 khối lập phương giống nhau thành 2 hàng, mỗi hàng 3 khối. Đó là khối gì?', 'You put 6 identical cubes in 2 rows of 3, touching. What solid do you build?', [
            opt(['Khối lập phương', 'A cube'], 'Khối mới dài 3 khối, rộng 2 khối, cao 1 khối, không bằng nhau nên không phải lập phương.', 'It is 3 long, 2 wide and 1 high; the edges are not equal, so it is not a cube.'),
            opt(['Khối trụ', 'A cylinder'], 'Khối ghép có các mặt là hình chữ nhật phẳng, không có mặt cong như khối trụ.', 'The solid has flat rectangular faces, not a curved one like a cylinder.'),
            opt(['Khối hộp chữ nhật', 'A cuboid'], 'Đúng! Dài 3, rộng 2, cao 1: khối hộp chữ nhật.', 'Yes! 3 long, 2 wide, 1 high: a cuboid.', true),
            opt(['Khối cầu', 'A sphere'], 'Khối cầu tròn đều, không có đỉnh hay cạnh thẳng.', 'A sphere is round all over, with no straight edges or corners.')
          ], 'Ở bài khối hình, con đã biết khối hộp chữ nhật. Xếp 2 hàng, mỗi hàng 3 khối lập phương được khối hộp dài 3, rộng 2, cao 1.', 'In the solids lesson you met the cuboid. Two rows of 3 cubes make a cuboid 3 long, 2 wide and 1 high.',
            { svg: figCubes, alt: q('6 khối lập phương nhỏ màu gỗ vàng xếp 2 hàng, mỗi hàng 3 khối.', '6 small pale wooden cubes in 2 rows of 3.') }),

          /* Added 11/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 7, CC BY 4.0; words and pictures our own) */
          mcq('m3-sm-apply-four-sq', 'real-world', 'Ghép 4 tấm bìa vuông cạnh 2 cm thành 2 hàng, mỗi hàng 2 tấm. Hình vuông lớn cạnh mấy cm?', 'You join 4 square cards of side 2 cm into 2 rows of 2. How long is each side of the big square?', [
            opt('4 cm', 'Đúng! Mỗi cạnh gồm 2 tấm bìa ghép sát nhau: 2 + 2 = 4 cm.', 'Right! Each side is 2 cards end to end: 2 + 2 = 4 cm.', true),
            opt('8 cm', '8 cm là xếp cả 4 tấm một hàng. Xếp 2 hàng, mỗi hàng 2 tấm thì cạnh mấy cm?', '8 cm is all 4 tiles in one row. In 2 rows of 2, how long is each side?'),
            opt('2 cm', '2 cm mới là cạnh một tấm nhỏ. Cạnh hình lớn gồm 2 tấm nối nhau, con cộng lại nhé.', "2 cm is one small tile. Each side of the big square has 2 tiles joined, so add them.")
          ], 'Xếp 2 hàng, mỗi hàng 2 tấm bìa cạnh 2 cm thì chiều ngang và chiều dọc đều dài 2 + 2 = 4 cm.', 'Arranged in 2 rows of 2 cards of side 2 cm, both width and height are 2 + 2 = 4 cm.',
            { svg: figFourSq, alt: q('Bốn tấm bìa hình vuông cạnh 2 cm xếp thành 2 hàng, mỗi hàng 2 tấm tạo hình vuông lớn, cạnh dưới ghi ? cm.', 'Four 2 cm square cards arranged in 2 rows of 2 to make a big square, with ? cm under the bottom side.') })
        ],
        mission: q('Con tìm một đồ vật hình tròn ở nhà (nắp hộp, đĩa). Đo đường kính bằng thước rồi tính bán kính.', 'Find something round at home (a lid, a plate). Measure its diameter with a ruler, then work out the radius.')
      },

      review: {
        cards: [
          { id: 'zero', front: q('Đo đoạn thẳng bằng thước, đặt đầu đoạn ở vạch nào?', 'Where does one end of a segment go on a ruler?'),
            back: q('Đặt đúng vạch 0 của thước, rồi đọc số ở đầu kia.', 'On the 0 mark, then read the number at the other end.'),
            figure: { svg: kpZero, alt: q('Thước có vạch 0 tô đỏ.', 'A ruler with the 0 mark in red.') } },
          { id: 'set-square', front: q('Dùng dụng cụ gì để kiểm tra và vẽ góc vuông?', 'Which tool checks and draws a right angle?'),
            back: q('Dùng ê ke, đặt đỉnh góc vuông ê ke trùng đỉnh góc.', 'A set square, with its right-angle corner on the vertex.') },
          { id: 'compass', front: q('Dùng dụng cụ gì để vẽ đường tròn?', 'Which tool draws a circle?'),
            back: q('Dùng compa. Độ mở compa chính là bán kính đường tròn.', 'A compass. Its opening is the radius of the circle.') },
          { id: 'twice', front: q('Đường kính và bán kính liên hệ với nhau thế nào?', 'How are the diameter and the radius related?'),
            back: q('Đường kính dài gấp 2 lần bán kính.', 'The diameter is twice as long as the radius.'),
            figure: { svg: kpTwice, alt: q('Đường tròn, d = 2 × r.', 'A circle, d = 2 × r.') } },
          { id: 'grid', front: q('Vẽ hình chữ nhật dài 5 cm, rộng 3 cm trên giấy kẻ ô 1 cm thì đếm thế nào?', 'How do you draw a 5 cm by 3 cm rectangle on 1 cm grid paper?'),
            back: q('Đếm 5 ô theo chiều ngang và 3 ô theo chiều dọc rồi nối kín.', 'Count 5 squares across and 3 squares down, then close the sides.') },
          { id: 'halves', front: q('Ghép 2 tam giác vuông bằng nhau, mỗi hình là nửa ô vuông, được hình gì?', 'What do two equal right triangles, each half a square, make?'),
            back: q('Ghép sát cạnh dài nhất sẽ được 1 hình vuông.', 'Joined along their longest sides, they make 1 square.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-shapes-make", {
 "figures": {
  "p-compass": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><circle cx=\"268\" cy=\"110\" r=\"68\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"268\" cy=\"110\" r=\"4\" fill=\"#1e293b\"/><line x1=\"200\" y1=\"110\" x2=\"336\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><text x=\"268\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">? cm</text><line x1=\"68\" y1=\"54\" x2=\"40\" y2=\"152\" stroke=\"#1e293b\" stroke-width=\"4\"/><line x1=\"68\" y1=\"54\" x2=\"116\" y2=\"152\" stroke=\"#1e293b\" stroke-width=\"4\"/><line x1=\"47\" y1=\"166\" x2=\"109\" y2=\"166\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"40,166 47,169.2 47,162.9\" fill=\"#2563eb\"/><polygon points=\"116,166 109,169.2 109,162.9\" fill=\"#2563eb\"/><text x=\"78\" y=\"198\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">5 cm</text></svg>",
   "alt": {
    "vi": "Compa mở 5 cm vẽ đường tròn hỏi đường kính",
    "en": "Compass open 5 cm drawing circle asking diameter"
   }
  },
  "p-place": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><polyline points=\"72,174 176,174 176,72\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\"/><polygon points=\"244,44 352,136 244,136\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"290\" cy=\"174\" r=\"22\" fill=\"#ea580c\"/><text x=\"290\" y=\"182\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Góc trên giấy và chiếc ê ke lơ lửng kèm dấu hỏi",
    "en": "Angle on paper with floating set square and question mark"
   }
  },
  "p-wider": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"112\" cy=\"114\" r=\"84\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3\" stroke-dasharray=\"7,5\"/><circle cx=\"112\" cy=\"114\" r=\"52\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"112\" cy=\"114\" r=\"4\" fill=\"#1e293b\"/><text x=\"98\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">O</text><line x1=\"112\" y1=\"114\" x2=\"164\" y2=\"114\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"112\" y=\"146\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">3 cm</text><line x1=\"112\" y1=\"114\" x2=\"176.3\" y2=\"60\" stroke=\"#ea580c\" stroke-width=\"3\"/><text x=\"216\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">5 cm</text><rect x=\"234\" y=\"60\" width=\"152\" height=\"140\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"94\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đường kính</text><text class=\"en\" x=\"310\" y=\"117\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Diameter</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"154\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">tăng ? cm</text><text class=\"en\" x=\"310\" y=\"179\" text-anchor=\"middle\" font-size=\"19\" fill=\"#ea580c\">grows by ? cm</text></g></svg>",
   "alt": {
    "vi": "Hai đường tròn đồng tâm bán kính 3 cm và 5 cm",
    "en": "Concentric circles radius 3 cm and 5 cm"
   }
  }
 },
 "optionPics": {
  "p-place": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polyline points=\"30,110 156,110 156,24\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><polygon points=\"72,108 118,108 72,62\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2.5\"/></svg>",
    "alt": {
     "vi": "Ê ke đặt lệch giữa cạnh góc",
     "en": "Set square placed mid-side off vertex"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polyline points=\"24,114 96,114 96,36\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><polygon points=\"122,94 174,94 122,42\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2.5\"/></svg>",
    "alt": {
     "vi": "Ê ke đặt rời hẳn ra ngoài góc",
     "en": "Set square placed away from angle"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polyline points=\"30,110 156,110 156,24\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><polygon points=\"154,108 94,108 154,48\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2.5\"/></svg>",
    "alt": {
     "vi": "Đỉnh góc vuông ê ke trùng khít đỉnh góc",
     "en": "Set square corner aligned right on angle vertex"
    }
   }
  ]
 },
 "cards": {
  "set-square": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><polyline points=\"62,164 186,164 186,40\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\"/><polygon points=\"184,162 104,162 184,82\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"168\" y=\"146\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Góc vuông</text><text class=\"en\" x=\"296\" y=\"119\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Right angle</text></g></svg>",
   "alt": {
    "vi": "Ê ke áp khít góc vuông màu xanh",
    "en": "Set square fitting snugly in a right angle"
   }
  },
  "compass": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><circle cx=\"136\" cy=\"110\" r=\"68\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"136\" cy=\"110\" r=\"4\" fill=\"#1e293b\"/><line x1=\"136\" y1=\"110\" x2=\"204\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"4\"/><text x=\"170\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">r</text><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bán kính</text><text class=\"en\" x=\"304\" y=\"119\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Radius</text></g></svg>",
   "alt": {
    "vi": "Đường tròn tâm O với bán kính bằng độ mở compa",
    "en": "Circle at O showing radius = compass width"
   }
  },
  "grid": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"90\" y=\"44\" width=\"200\" height=\"120\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M130,44V164M170,44V164M210,44V164M250,44V164M90,84H290M90,124H290\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"190\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 cm</text><text x=\"322\" y=\"112\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3 cm</text></svg>",
   "alt": {
    "vi": "Hình chữ nhật 5×3 vẽ trên lưới ô 1 cm",
    "en": "5×3 rectangle drawn on 1 cm grid"
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-tool-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi việc vẽ hoặc đo vào đúng dụng cụ học tập cần dùng.",
     "en": "Sort each drawing or measuring task into the right maths tool."
    },
    "explain": {
     "vi": "Thước thẳng để đo và kẻ thẳng, ê ke để kiểm tra và vẽ góc vuông, compa để vẽ đường tròn.",
     "en": "Use a ruler to measure, a set square for right angles, and a compass to draw circles."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Thước thẳng",
       "en": "Ruler"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Ê ke",
       "en": "Set square"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Compa",
       "en": "Compass"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Vẽ đường tròn",
       "en": "Draw circle at O"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"70\" r=\"44\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><circle cx=\"100\" cy=\"70\" r=\"4\" fill=\"#1e293b\"/><text x=\"114\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">O</text></svg>",
      "alt": {
       "vi": "Đường tròn tâm O nét đứt",
       "en": "Dashed circle at O"
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Muốn vẽ đường tròn đều quanh tâm O, con dùng compa.",
       "en": "Use a compass to draw an even circle around centre O."
      }
     },
     {
      "text": {
       "vi": "Đo góc khung ảnh",
       "en": "Check frame corner"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polyline points=\"44,108 154,108 154,32\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\"/><circle cx=\"116\" cy=\"72\" r=\"20\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"116\" y=\"80\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">?</text></svg>",
      "alt": {
       "vi": "Góc khung ảnh vuông kèm dấu hỏi",
       "en": "Frame corner with question mark"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Để kiểm tra một góc có vuông hay không, con áp ê ke vào đỉnh góc.",
       "en": "Place a set square on the corner to check for a right angle."
      }
     },
     {
      "text": {
       "vi": "Đo dài bút chì",
       "en": "Measure pencil length"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"26\" y=\"42\" width=\"18\" height=\"24\" rx=\"3\" fill=\"#f472b6\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"44\" y=\"42\" width=\"10\" height=\"24\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"54\" y=\"42\" width=\"88\" height=\"24\" fill=\"#facc15\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"54\" y1=\"50\" x2=\"142\" y2=\"50\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/><line x1=\"54\" y1=\"58\" x2=\"142\" y2=\"58\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/><polygon points=\"142,42 172,54 142,66\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"162,50 172,54 162,58\" fill=\"#1e293b\"/><line x1=\"32\" y1=\"98\" x2=\"168\" y2=\"98\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"24,98 34,93 34,103\" fill=\"#1e293b\"/><polygon points=\"176,98 166,93 166,103\" fill=\"#1e293b\"/></svg>",
      "alt": {
       "vi": "Bút chì nằm ngang kèm mũi tên đo dài",
       "en": "Horizontal pencil with length arrow"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Đo độ dài đoạn thẳng hay đồ vật thẳng thì con dùng thước thẳng.",
       "en": "Use a straight ruler to measure the length of a pencil."
      }
     },
     {
      "text": {
       "vi": "Vẽ góc vuông",
       "en": "Draw a right angle"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polyline points=\"50,108 148,108 148,26\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"4\"/><rect x=\"130\" y=\"90\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\"/></svg>",
      "alt": {
       "vi": "Hai tia tạo góc vuông có kí hiệu ô vuông",
       "en": "Right angle with square corner mark"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Ê ke có sẵn góc vuông chuẩn nên giúp con vẽ góc vuông chính xác.",
       "en": "A set square has a true right angle to trace neatly."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-circle-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn đường tròn theo kích thước từ nhỏ nhất đến lớn nhất.",
     "en": "Order the four circles from smallest to largest."
    },
    "explain": {
     "vi": "Đổi cùng về đường kính (gấp đôi bán kính): 4 cm < 6 cm < 8 cm < 10 cm.",
     "en": "Convert all to diameters (double the radius): 4 cm < 6 cm < 8 cm < 10 cm."
    },
    "items": [
     {
      "text": {
       "vi": "Bán kính 2 cm",
       "en": "Radius 2 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"56\" r=\"34\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"100\" cy=\"56\" r=\"3\" fill=\"#1e293b\"/><line x1=\"100\" y1=\"56\" x2=\"134\" y2=\"56\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"120\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">r = 2 cm</text></svg>",
      "alt": {
       "vi": "Đường tròn bán kính 2 cm",
       "en": "Circle radius 2 cm"
      }
     },
     {
      "text": {
       "vi": "Đường kính 6 cm",
       "en": "Diameter 6 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"56\" r=\"34\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"100\" cy=\"56\" r=\"3\" fill=\"#1e293b\"/><line x1=\"100\" y1=\"56\" x2=\"134\" y2=\"56\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"120\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">d = 6 cm</text></svg>",
      "alt": {
       "vi": "Đường tròn đường kính 6 cm",
       "en": "Circle diameter 6 cm"
      }
     },
     {
      "text": {
       "vi": "Bán kính 4 cm",
       "en": "Radius 4 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"56\" r=\"34\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"100\" cy=\"56\" r=\"3\" fill=\"#1e293b\"/><line x1=\"100\" y1=\"56\" x2=\"134\" y2=\"56\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"120\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">r = 4 cm</text></svg>",
      "alt": {
       "vi": "Đường tròn bán kính 4 cm",
       "en": "Circle radius 4 cm"
      }
     },
     {
      "text": {
       "vi": "Đường kính 10 cm",
       "en": "Diameter 10 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"56\" r=\"34\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"100\" cy=\"56\" r=\"3\" fill=\"#1e293b\"/><line x1=\"100\" y1=\"56\" x2=\"134\" y2=\"56\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"120\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">d = 10 cm</text></svg>",
      "alt": {
       "vi": "Đường tròn đường kính 10 cm",
       "en": "Circle diameter 10 cm"
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bán kính 2 cm có đường kính 4 cm, là đường tròn nhỏ nhất.",
     "en": "Radius 2 cm means diameter 4 cm, the smallest circle."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "An muốn vẽ đường tròn có đường kính 8 cm nên mở compa rộng 8 cm. An làm đúng hay sai? Cần mở mấy cm?",
   "en": "An wants a circle with an 8 cm diameter, so An opens the compass to 8 cm. Is An right? How wide should it be?"
  },
  "points": [
   {
    "vi": "An sai vì độ mở compa là bán kính, không phải đường kính.",
    "en": "An is wrong because compass width is the radius, not diameter."
   },
   {
    "vi": "An cần mở compa rộng bằng nửa đường kính: 8 : 2 = 4 cm.",
    "en": "An must open the compass to half the diameter: 8 ÷ 2 = 4 cm."
   }
  ],
  "model": {
   "vi": "An làm sai. Mở compa 8 cm sẽ cho đường kính 16 cm. An chỉ cần mở 8 : 2 = 4 cm thôi.",
   "en": "An is wrong. Compass width is the radius, so 8 cm makes a 16 cm diameter. An should open it to 8 ÷ 2 = 4 cm."
  },
  "explain": {
   "vi": "Đường kính luôn dài gấp đôi bán kính, nên độ mở compa bằng một nửa đường kính muốn vẽ.",
   "en": "Diameter is always twice the radius, so compass width must be half of the target diameter."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"88\" cy=\"110\" r=\"58\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"30\" y1=\"110\" x2=\"146\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"3\"/><circle cx=\"88\" cy=\"110\" r=\"4\" fill=\"#1e293b\"/><text x=\"88\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">O</text><rect x=\"166\" y=\"42\" width=\"222\" height=\"60\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"277\" y=\"70\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đường kính 8 cm</text><text class=\"en\" x=\"277\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Diameter 8 cm</text></g><rect x=\"166\" y=\"120\" width=\"222\" height=\"58\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"277\" y=\"146\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Bán kính = ? cm</text><text class=\"en\" x=\"277\" y=\"169\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Radius = ? cm</text></g></svg>",
   "alt": {
    "vi": "Compa mở 8 cm cạnh mục tiêu đường kính 8 cm",
    "en": "Compass at 8 cm beside target diameter 8 cm"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
