/* m9-sphere — Hình cầu
 * (Toán 9 tập hai, Chương X Bài 32, Kết nối tri thức; trang 101–107).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * v2. Real sizes checked on 2026-12-25:
 * - Basketball, size 7: circumference 750–770 mm, so the diameter is about 24 cm. Wikipedia, "Basketball (ball)" (cites the FIBA equipment rules),
 *   https://en.wikipedia.org/wiki/Basketball_(ball) (read as a search extract).
 * - Small round watermelon: about 18 cm long, 17 cm wide, 2.7 kg. Washington State University Extension, "2003 Research Study Report: Icebox Watermelons",
 *   https://vegetables.wsu.edu/icebox-watermelons-new-crop-for-new-markets (read as a search extract). A cut of 300 cm² means a diameter of 19.5 cm.
 * - Glass marbles: about 0.5 to 3.5 cm across. Wikipedia, "Marble (toy)", https://en.wikipedia.org/wiki/Marble_(toy) (read as a search extract).
 * - The water lorry (2 m³), the tank and the ice cream are invented data.
 * π: exact answers keep π; a1 and a2 use π ≈ 3,14.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', BLUE = '#1e3a8a', GREEN = '#166534', ORANGE = '#9a3412', LINE = '#1d4ed8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(r1(x), r1(y), vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function circle(cx, cy, r, fill, line, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>'; }
  function seg(x1, y1, x2, y2, color, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (color || INK) + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function dot(x, y) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="4" fill="' + INK + '"/>'; }
  function poly(p, fill, line, cls) { return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + p.map(function (a) { return r1(a[0]) + ',' + r1(a[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  /** A length mark with two end ticks. */
  function measure(x1, x2, y) { return '<path d="M' + r1(x1) + ',' + (y - 6) + ' V' + (y + 6) + ' M' + r1(x2) + ',' + (y - 6) + ' V' + (y + 6) + ' M' + r1(x1) + ',' + y + ' H' + r1(x2) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** A level circle seen from above at a slant: front half full, back half dashed. */
  function ring(cx, cy, rx, ry, color, fill) {
    function half(s) { var p = []; for (var i = 0; i <= 30; i++) p.push(r1(cx + rx * Math.cos(Math.PI * i / 30)) + ',' + r1(cy + s * ry * Math.sin(Math.PI * i / 30))); return p.join(' '); }
    return (fill ? '<ellipse class="cut" cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"/>' : '') +
      '<polyline points="' + half(1) + '" fill="none" stroke="' + color + '" stroke-width="2.5"/><polyline points="' + half(-1) + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-dasharray="6 5"/>';
  }

  /* Hook: two round watermelons, one twice as wide as the other. */
  function melon(cx, cy, r) {
    return circle(cx, cy, r, '#86efac', GREEN, 'melon') + [0.72, 0.3].map(function (k) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r1(k * r) + '" ry="' + r + '" fill="none" stroke="#15803d" stroke-width="' + r1(r / 14) + '"/>'; }).join('');
  }
  var picHook = card(seg(30, 184, 370, 184, '#94a3b8') + melon(90, 143, 40) + melon(270, 103, 80) + measure(50, 130, 200) + measure(190, 350, 200) + same(90, 232, 'd') + same(270, 232, '2d'), 246);

  /* A half disc turned about its diameter. */
  var picSpin = card('<path class="half" d="M100,34 A64,64 0 0 1 100,162 Z" fill="#bfdbfe" stroke="' + LINE + '" stroke-width="3"/>' + seg(100, 14, 100, 182, INK, true) + dot(100, 98) +
    '<path d="M78,22 Q100,38 124,22" fill="none" stroke="#c2410c" stroke-width="3.5"/><path d="M113,20 L125,20 L123,32" fill="none" stroke="#c2410c" stroke-width="3.5"/>' +
    S.arrow(188, 98, 220, 98) + circle(306, 98, 64, '#dbeafe', LINE) + ring(306, 98, 64, 20, LINE) + dot(306, 98) + seg(306, 14, 306, 182, INK, true) +
    lab(100, 208, 'Nửa hình tròn', 'Half disc') + lab(306, 208, 'Hình cầu', 'Sphere', BLUE), 244);

  /* Two level cuts of one sphere (R = 80, tilt 24°): through O, and 48 above it, so r = 64. */
  var TILT = 24 * Math.PI / 180;
  function cutAt(cx, cy, R, h, color, fill) { var r = Math.sqrt(R * R - h * h); return ring(cx, cy - h * Math.cos(TILT), r, r * Math.sin(TILT), color, fill); }
  var picSection = card(circle(116, 104, 80, '#eff6ff', LINE) + cutAt(116, 104, 80, 0, LINE, '#93c5fd') + cutAt(116, 104, 80, 48, GREEN, '#86efac') + dot(116, 104) + same(98, 112, 'O') +
    seg(116, 104, 196, 104, INK) + seg(186, 60, 246, 60, GREEN) + seg(202, 104, 246, 104, LINE) + same(256, 68, 'r < R', GREEN, 'start') + same(256, 112, 'r = R', BLUE, 'start'), 208);

  /* Orange peel: four discs of the same radius. */
  function peel(cx, cy) { return circle(cx, cy, 44, '#fdba74', '#c2410c', 'disc') + same(cx, cy + 8, 'πR²', ORANGE); }
  var picPeel = card(circle(72, 112, 44, '#fb923c', '#c2410c', 'orange') + seg(72, 112, 116, 112, INK) + dot(72, 112) + same(92, 100, 'R') + S.arrow(134, 112, 170, 112) +
    peel(236, 64) + peel(336, 64) + peel(236, 162) + peel(336, 162) + same(200, 242, 'S = 4πR²', BLUE), 260);

  /* One thin pyramid: base on the sphere, top at O; drawn again, 1.5 times as large, beside the sphere. */
  var patch = [[38, 8], [66, 8], [66, 36], [38, 36]].map(function (a) { var o = a[0] * Math.PI / 180, l = a[1] * Math.PI / 180; return [80 * Math.cos(l) * Math.sin(o), -80 * Math.sin(l)]; });
  function pyramid(x, y, k) {
    var p = patch.map(function (a) { return [x + k * a[0], y + k * a[1]]; });
    return [[0, 1], [3, 0], [2, 3], [1, 2]].map(function (e) { return poly([[x, y], p[e[0]], p[e[1]]], '#fed7aa', '#c2410c'); }).join('') + poly(p, '#fb923c', '#c2410c', 'patch') + dot(x, y);
  }
  var picVolume = card(circle(104, 100, 80, '#eff6ff', LINE) + '<ellipse cx="104" cy="100" rx="42" ry="80" fill="none" stroke="#93c5fd" stroke-width="2"/>' + pyramid(104, 100, 1) + same(88, 122, 'O') +
    S.arrow(202, 100, 238, 100) + pyramid(256, 142, 1.5) + same(236, 162, 'O') + same(322, 158, 'R') + same(200, 216, 'V = (1/3) · S · R', BLUE), 234);

  /* Doubling every length: 1 square -> 2 by 2, 1 cube -> 2 by 2 by 2 (unit 38). */
  function squares(x, y, k) { var s = ''; for (var i = 0; i < k; i++) for (var j = 0; j < k; j++) s += '<rect class="sq' + k + '" x="' + (x + 38 * i) + '" y="' + (y + 38 * j) + '" width="38" height="38" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>'; return s; }
  function cube(x, y, k) {
    var u = 38, d = 16, s = '', i, j;
    for (i = 0; i < k; i++) for (j = 0; j < k; j++) {
      s += '<rect class="front' + k + '" x="' + (x + u * i) + '" y="' + (y + u * j) + '" width="' + u + '" height="' + u + '" fill="#bfdbfe" stroke="' + LINE + '" stroke-width="2.5"/>' +
        poly([[x + u * i + d * j, y - d * j], [x + u * i + u + d * j, y - d * j], [x + u * i + u + d * j + d, y - d * j - d], [x + u * i + d * j + d, y - d * j - d]], '#dbeafe', LINE) +
        poly([[x + u * k + d * i, y + u * j - d * i], [x + u * k + d * i + d, y + u * j - d * i - d], [x + u * k + d * i + d, y + u * j - d * i - d + u], [x + u * k + d * i, y + u * j - d * i + u]], '#93c5fd', LINE);
    }
    return s;
  }
  var picScale = card(squares(40, 38, 1) + S.arrow(104, 58, 138, 58) + squares(160, 20, 2) + same(326, 66, 'S: k²', ORANGE) +
    cube(40, 174, 1) + S.arrow(108, 186, 142, 186) + cube(160, 154, 2) + same(326, 190, 'V: k³', BLUE), 250);

  /* A ball that touches the side, the bottom and the lid of a can: radius R, height 2R (R = 72). */
  function can(wall) {
    return '<rect class="wall" x="64" y="34" width="144" height="144" fill="' + (wall ? '#fde68a' : '#f1f5f9') + '" stroke="' + INK + '" stroke-width="3"/>' + circle(136, 106, 72, '#fdba74', '#c2410c', 'ball') + dot(136, 106) + seg(136, 106, 208, 106, INK) + same(172, 96, 'R') +
      '<path d="M226,34 H242 M226,178 H242 M234,34 V178" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + same(248, 114, '2R', INK, 'start');
  }
  var picCan = card(can(false), 212);
  var picLabel = card(can(true) + '<rect class="strip" x="318" y="38" width="24" height="24" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>' + lab(330, 90, 'Giấy', 'Paper'), 212);

  /* w1: a melon cut through its centre. */
  var picMelon = card(melon(104, 92, 68) + same(104, 192, 'S = ?', GREEN) + S.arrow(188, 92, 220, 92) + circle(304, 92, 68, '#fca5a5', GREEN, 'face') + same(304, 100, '300 cm²', INK), 210);

  /* p1, p2: one length on each ball. */
  var picGym = card(circle(200, 98, 82, '#ddd6fe', '#6d28d9') + ring(200, 98, 82, 24, '#a78bfa') + dot(200, 98) + seg(200, 98, 282, 98, INK) + same(300, 106, '30 cm', INK, 'start'), 196);
  var picBasket = card(circle(200, 92, 76, '#fdba74', '#9a3412') + '<path d="M124,92 H276 M200,16 V168" stroke="#9a3412" stroke-width="2.5" fill="none"/><ellipse cx="200" cy="92" rx="38" ry="76" fill="none" stroke="#9a3412" stroke-width="2.5"/>' + measure(124, 276, 184) + same(200, 216, '24 cm'), 232);

  /* p5: 27 small balls (radius 12) and the big one made from them (radius 36). */
  var small = '';
  for (var n = 0; n < 27; n++) small += circle(32 + 25.5 * (n % 9), 74 + 26 * Math.floor(n / 9), 11, '#d6b48c', '#78350f', 'small');
  var picClay = card(small + S.arrow(256, 100, 292, 100) + circle(346, 100, 33, '#d6b48c', '#78350f', 'big'), 176);

  /* p6: side view of an orange (R = 80); cut A is 24 from O, cut B is 60 from O. */
  function chord(h, s) { var w = Math.sqrt(80 * 80 - h * h); return '<line class="chord" x1="' + r1(150 - w) + '" y1="' + (104 - h) + '" x2="' + r1(150 + w) + '" y2="' + (104 - h) + '" stroke="' + INK + '" stroke-width="4"/>' + seg(150 + w, 104 - h, 262, 104 - h, '#64748b', true) + same(274, 112 - h, s, INK, 'start'); }
  var picCuts = card(circle(150, 104, 80, '#fed7aa', '#c2410c') + chord(24, 'A') + chord(60, 'B') + dot(150, 104) + same(150, 136, 'O'), 200);

  /* a1: 50 units for 1 m. a2: 14 units for 1 cm (glass 6 cm wide). a3: 14 units for 1 cm. */
  var picTank = card('<path class="end" d="M100,24 A50,50 0 0 0 100,124 Z" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/><path class="end" d="M300,24 A50,50 0 0 1 300,124 Z" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/><rect class="body" x="100" y="24" width="200" height="100" fill="#dbeafe" stroke="' + LINE + '" stroke-width="3"/>' +
    seg(300, 74, 300, 24, '#b91c1c') + dot(300, 74) + same(288, 58, '1 m', '#b91c1c', 'end') + measure(100, 300, 146) + same(200, 178, '4 m'), 194);
  var picGlass = card('<rect class="water" x="80" y="38.9" width="84" height="125.1" fill="#bae6fd"/><path d="M80,24 V164 H164 V24" fill="none" stroke="' + INK + '" stroke-width="3.5"/>' + seg(80, 38.9, 164, 38.9, '#0369a1') +
    circle(270, 80, 14, '#a7f3d0', GREEN, 'marble') + measure(256, 284, 108) + same(270, 140, '2 cm'), 184);
  function scoop(cx, r) { return circle(cx, 104 - r, r, '#92400e', '#451a03', 'scoop') + seg(cx, 104 - r, cx + r, 104 - r, '#ffffff'); }
  var picIce = card(seg(24, 106, 136, 106, '#64748b') + seg(180, 106, 376, 106, '#64748b') + scoop(80, 42) + scoop(216, 28) + scoop(278, 28) + scoop(340, 28) + same(80, 136, '3 cm') + same(278, 136, '2 cm') + same(80, 172, 'A', BLUE) + same(278, 172, 'B', BLUE), 188);

  /* Summary map. */
  function row(k, icon, s, c) { return '<rect x="12" y="' + (10 + 70 * k) + '" width="376" height="62" rx="12" fill="#ffffff" stroke="' + c + '" stroke-width="2"/>' + icon + same(244, 49 + 70 * k, s, c); }
  var picMap = card(row(0, circle(62, 41, 24, '#eff6ff', LINE) + '<ellipse cx="62" cy="41" rx="24" ry="8" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2"/>', 'r = R', BLUE) +
    row(1, circle(62, 111, 24, '#fdba74', '#c2410c'), 'S = 4πR²', ORANGE) + row(2, circle(62, 181, 24, '#bbf7d0', GREEN), 'V = (4/3)πR³', GREEN), 222);

  KL.registerLesson({
    id: 'm9-sphere',
    version: 2,
    minutes: 30,
    summary: q('Quả dưa có đường kính gấp đôi thì vỏ và ruột nhiều lên gấp mấy lần? Con cắt, bóc vỏ và phóng to hình cầu để tìm ra.',
      'If a melon is twice as wide, how many times as much rind and flesh does it have? Cut, peel and enlarge spheres to find out.'),

    terms: [
      { vi: 'hình cầu / mặt cầu', en: 'sphere (solid / surface)', note: q('hình cầu là cả khối đặc, mặt cầu chỉ là lớp vỏ ngoài', 'the solid sphere is the whole ball; the spherical surface is only its skin') },
      { vi: 'đường tròn lớn', en: 'great circle', note: q('đường tròn có được khi cắt mặt cầu bằng mặt phẳng đi qua tâm; xích đạo gần đúng là một đường tròn lớn của Trái Đất', 'the circle you get when a plane through the centre cuts the surface; the Equator is very nearly a great circle of the Earth') },
      { vi: 'diện tích mặt cầu', en: 'surface area of a sphere', note: q('S = 4πR², với R là bán kính', 'S = 4πR², where R is the radius') },
      { vi: 'thể tích hình cầu', en: 'volume of a sphere', note: q('V = (4/3)πR³, với R là bán kính', 'V = (4/3)πR³, where R is the radius') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hình cầu', en: 'Spheres' }, url: 'https://www.youtube.com/watch?v=wALMRTfck5A' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Diện tích mặt cầu, thể tích', en: 'Sphere area and volume' }, url: 'https://www.youtube.com/watch?v=ggE-5SK7Dak' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 32 Chương X', en: 'Lesson 32, Chapter X' }, url: 'https://www.youtube.com/watch?v=cn6OBzbtHnI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Why is sphere surface area 4πR² (tiếng Anh)', 'Why is sphere surface area 4πR² (English)'), url: search('why is surface area of a sphere 4 pi r squared visual') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sphere volume compared to cylinder (tiếng Anh)', 'Sphere volume compared to cylinder (English)'), url: search('volume of a sphere is two thirds of cylinder') }
    ],

    steps: {
      hook: {
        scenario: q('Ở chợ có hai quả dưa hấu tròn cùng giống. Quả to có đường kính gấp đôi quả nhỏ. Cô bán hàng tính tiền theo cân nặng.',
          'A market stall has two round watermelons of the same kind. The big one is twice as wide as the small one. The seller charges by weight.'),
        figure: { svg: picHook, alt: q('Quả dưa nhỏ đường kính d đặt cạnh quả dưa to đường kính 2d.', 'A small melon of diameter d next to a big melon of diameter 2d.') },
        prompt: q('Quả to nặng gấp khoảng mấy lần quả nhỏ?', 'About how many times as heavy is the big melon?'),
        options: [
          { text: q('Gấp 2 lần', '2 times') },
          { text: q('Gấp 4 lần', '4 times') },
          { text: q('Gấp 8 lần', '8 times') }
        ],
        answer: 2,
        reveal: q('Gấp khoảng 8 lần. Quả to dài gấp 2, rộng gấp 2 và cao cũng gấp 2, nên chứa được gấp 2 · 2 · 2 = 8 lần. Vỏ dưa chỉ trải theo hai chiều nên gấp 2 · 2 = 4 lần.',
          'About 8 times. The big melon is 2 times as long, 2 times as wide and 2 times as tall, so it holds 2 · 2 · 2 = 8 times as much. The rind spreads in only two directions, so there is 2 · 2 = 4 times as much of it.')
      },

      explore: {
        intro: q('Con chọn trò Cắt quả cầu hoặc Phóng to. Chọn một câu, đoán, rồi xem hình cho biết kết quả. Câu nào cũng chỉ tính lần đoán đầu.',
          'Choose Cut the ball or Enlarge. Pick a case, guess, and the picture shows the result. Only your first guess in each case counts.'),
        widget: 'm9-sphere/inflate-ball',
        tasks: [
          { id: 'drag-r', auto: true, text: q('Trò Cắt quả cầu: đoán đúng ngay lần đầu 4 câu.', 'Cut the ball: get 4 cases right on the first guess.') },
          { id: 'hit-double', auto: true, text: q('Trò Phóng to: đoán đúng ngay lần đầu 4 câu.', 'Enlarge: get 4 cases right on the first guess.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ nửa hình tròn đến hai công thức', 'From a half disc to two formulas'),
            items: [
              {
                svg: picSpin,
                alt: q('Nửa hình tròn quay quanh đường kính thành hình cầu.', 'A half disc turning about its diameter makes a sphere.'),
                text: q('Quay nửa hình tròn một vòng quanh đường kính thì được hình cầu. Lớp vỏ ngoài gọi là mặt cầu.', 'Turn a half disc once around its diameter and you get a sphere. Its outer skin is the spherical surface.')
              },
              {
                svg: picSection,
                alt: q('Hai mặt cắt ngang của hình cầu: mặt cắt qua tâm O to hơn mặt cắt ở phía trên.', 'Two level cuts of a sphere: the one through centre O is larger than the one above it.'),
                text: q('Cắt hình cầu bằng mặt phẳng luôn được hình tròn. Cắt qua tâm thì được đường tròn lớn, bán kính bằng R.', 'A flat cut through a sphere always gives a circle. A cut through the centre gives a great circle, with radius R.')
              },
              {
                svg: picPeel,
                alt: q('Quả cam bán kính R và bốn hình tròn bán kính R phủ kín vỏ cam.', 'An orange of radius R and four discs of radius R covered with its peel.'),
                text: q('Vỏ một quả cam tròn xếp vừa kín 4 hình tròn cùng bán kính R, nên S = 4πR².', 'The peel of a round orange just covers 4 discs of the same radius R, so S = 4πR².')
              },
              {
                svg: picVolume,
                alt: q('Một hình chóp mỏng có đỉnh ở tâm O, đáy nằm trên mặt cầu, chiều cao R.', 'A thin pyramid with its top at centre O, its base on the surface and height R.'),
                text: q('Chia hình cầu thành rất nhiều hình chóp nhỏ đỉnh O, cao R. Cộng lại được V = (1/3)·4πR²·R = (4/3)πR³.', 'Split the sphere into many tiny pyramids with top O and height R. Together, V = (1/3)·4πR²·R = (4/3)πR³.')
              },
              {
                svg: picScale,
                alt: q('Ô vuông có cạnh gấp đôi gồm nhiều ô nhỏ; khối lập phương có cạnh gấp đôi gồm nhiều khối nhỏ hơn nữa.', 'A square with doubled sides is made of several small squares; a cube with doubled edges is made of even more small cubes.'),
                text: q('Bán kính gấp k lần thì diện tích mặt cầu gấp k² lần, còn thể tích gấp k³ lần.', 'Make the radius k times as long: the surface area becomes k² times, the volume k³ times as large.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Có bạn nghĩ cắt xiên thì được hình elip. Thật ra hình chỉ dẹt vì ta nhìn nghiêng. Nhìn thẳng vào, mặt cắt nào của hình cầu cũng tròn.',
              'Some think a slanted cut gives an ellipse. It only looks flattened because we see it at an angle. Seen face on, every cut of a sphere is round.')
          },
          {
            type: 'check',
            question: {
              id: 'm9sp-w1', type: 'mcq', kind: 'compute',
              figure: { svg: picMelon, alt: q('Quả dưa tròn và mặt cắt qua tâm của quả dưa đó.', 'A round melon and its cut face through the centre.') },
              prompt: q('Bổ đôi quả dưa hấu tròn đúng qua tâm, mỗi mặt cắt có diện tích 300 cm². Lúc chưa bổ, vỏ quả dưa có diện tích bao nhiêu?',
                'A round watermelon is cut in half exactly through its centre. Each cut face has area 300 cm². What was the area of the rind before cutting?'),
              options: [
                { text: q('1 200 cm²', '1 200 cm²'), correct: true, feedback: q('Mặt cắt qua tâm có diện tích πR², còn mặt cầu là 4πR².', 'The face through the centre has area πR², and the surface is 4πR².') },
                { text: q('600 cm²', '600 cm²'), feedback: q('Đó là hai mặt cắt đỏ vừa lộ ra, chưa phải lớp vỏ xanh.', 'That is the two red faces you have just opened, not the green rind.') },
                { text: q('2 400 cm²', '2 400 cm²'), feedback: q('Con tính vỏ hai lần rồi. Bổ đôi quả dưa không làm có thêm vỏ.', 'You counted the rind twice. Cutting the melon does not make more rind.') },
                { text: q('942 cm²', '942 cm²'), feedback: q('Con đã nhân thêm π. Số 300 đã là diện tích hình tròn, có π ở trong rồi.', 'You multiplied by π. The number 300 is already the area of the disc, with π included.') }
              ],
              explain: q('Diện tích mặt cầu bằng 4 lần diện tích hình tròn qua tâm: 4 · 300 = 1 200 cm². Không cần tìm R.', 'The surface area is 4 times the disc through the centre: 4 · 300 = 1 200 cm². There is no need to find R.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Dễ lẫn hai công thức vì đều có 4π. Con nhìn đơn vị: diện tích đo bằng cm² nên đi với R², thể tích đo bằng cm³ nên đi với R³.',
              'The formulas are easy to mix up, as both have 4π. Look at the units: area is in cm², so it goes with R²; volume is in cm³, so it goes with R³.')
          },
          {
            type: 'check',
            question: {
              id: 'm9sp-w2', type: 'mcq', kind: 'predict',
              figure: { svg: picCan, alt: q('Quả bóng bán kính R nằm trong hộp hình trụ cao 2R, chạm thành hộp, đáy và nắp.', 'A ball of radius R in a cylindrical can of height 2R, touching the side, the bottom and the lid.') },
              prompt: q('Quả bóng nằm khít trong hộp hình trụ, chạm cả thành hộp, đáy và nắp. Chỗ trống quanh quả bóng chiếm bao nhiêu phần của hộp?',
                'A ball fits tightly in a cylindrical can, touching the side, the bottom and the lid. What fraction of the can is empty space?'),
              options: [
                { text: q('1/3 hộp', '1/3 of the can'), correct: true, feedback: q('Quả bóng chiếm 2/3 hộp, phần còn lại là chỗ trống.', 'The ball fills 2/3 of the can and the rest is empty.') },
                { text: q('1/2 hộp', '1/2 of the can'), feedback: q('Nếu vậy quả bóng chỉ chiếm nửa hộp. Con so (4/3)πR³ với πR² · 2R xem.', 'Then the ball would fill only half the can. Compare (4/3)πR³ with πR² · 2R.') },
                { text: q('2/3 hộp', '2/3 of the can'), feedback: q('Con xem lại câu hỏi đang hỏi quả bóng hay chỗ trống.', 'Check whether the question asks about the ball or the empty space.') },
                { text: q('1/4 hộp', '1/4 of the can'), feedback: q('Nhìn hình phẳng dễ đoán thiếu. Bốn góc trên hình là cả một vòng trống quanh quả bóng.', 'A flat picture makes you guess too little. The corners you see are a whole ring of space around the ball.') }
              ],
              explain: q('Hộp chứa πR² · 2R = 2πR³, quả bóng chiếm (4/3)πR³, tức là 2/3 hộp. Chỗ trống còn 1 − 2/3 = 1/3 hộp.', 'The can holds πR² · 2R = 2πR³ and the ball takes (4/3)πR³, which is 2/3 of it. The empty part is 1 − 2/3 = 1/3.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Mặt cắt qua tâm có bán kính R; công thức diện tích mặt cầu và thể tích hình cầu.', 'The cut through the centre has radius R; the formulas for surface area and volume.') },
        keyPoints: [
          { svg: picSection, alt: q('Mặt cắt qua tâm và mặt cắt không qua tâm.', 'A cut through the centre and a cut away from it.'), text: q('Mặt cắt luôn là hình tròn, to nhất khi qua tâm.', 'Every cut is a circle, largest through the centre.') },
          { svg: picPeel, alt: q('Vỏ cam phủ kín bốn hình tròn bán kính R.', 'Orange peel covering four discs of radius R.'), text: q('Diện tích mặt cầu: S = 4πR².', 'Surface area: S = 4πR².') },
          { svg: picVolume, alt: q('Hình chóp mỏng có đỉnh ở tâm hình cầu.', 'A thin pyramid with its top at the centre of the sphere.'), text: q('Thể tích hình cầu: V = (4/3)πR³.', 'Volume: V = (4/3)πR³.') }
        ],
        links: [
          { lesson: 'm9-cylinder-cone', note: q('Hình cầu bán kính R chiếm đúng 2/3 hình trụ khít quanh nó, bán kính đáy R và cao 2R.', 'A sphere of radius R fills exactly 2/3 of the cylinder that fits around it, with base radius R and height 2R.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9sp-p1', type: 'mcq', kind: 'compute',
            figure: { svg: picGym, alt: q('Quả bóng tập có bán kính 30 cm.', 'An exercise ball of radius 30 cm.') },
            prompt: q('Quả bóng tập thể dục hình cầu có bán kính 30 cm. Diện tích mặt cầu và thể tích của quả bóng lần lượt là bao nhiêu?',
              'A spherical exercise ball has radius 30 cm. What are its surface area and its volume, in that order?'),
            options: [
              { text: q('3 600π cm² và 36 000π cm³', '3 600π cm² and 36 000π cm³'), correct: true, feedback: q('Con dùng R² cho diện tích và R³ cho thể tích, đủ cả hệ số.', 'You used R² for area and R³ for volume, with both factors in place.') },
              { text: q('120π cm² và 36 000π cm³', '120π cm² and 36 000π cm³'), feedback: q('Thể tích ổn, còn diện tích thì con mới nhân với R, chưa bình phương.', 'The volume is fine, but for the area you multiplied by R without squaring it.') },
              { text: q('3 600π cm² và 108 000π cm³', '3 600π cm² and 108 000π cm³'), feedback: q('Diện tích ổn. Thể tích thì con xem lại hệ số đứng trước πR³.', 'The area is fine. For the volume, check the factor in front of πR³.') },
              { text: q('900π cm² và 27 000π cm³', '900π cm² and 27 000π cm³'), feedback: q('Con mới tính πR² và πR³, còn thiếu hệ số của cả hai công thức.', 'You found only πR² and πR³; the factors of both formulas are missing.') }
            ],
            explain: q('S = 4π · 30² = 3 600π cm². V = (4/3)π · 30³ = (4/3) · 27 000π = 36 000π cm³.', 'S = 4π · 30² = 3 600π cm². V = (4/3)π · 30³ = (4/3) · 27 000π = 36 000π cm³.')
          },
          {
            id: 'm9sp-p2', type: 'mcq', kind: 'compute',
            figure: { svg: picBasket, alt: q('Quả bóng rổ có đường kính 24 cm.', 'A basketball 24 cm across.') },
            prompt: q('Quả bóng rổ hình cầu có đường kính 24 cm. Cần bao nhiêu xăng-ti-mét vuông da để bọc vừa kín quả bóng, không tính mép nối?',
              'A spherical basketball has diameter 24 cm. How many square centimetres of leather just cover it, ignoring the seams?'),
            options: [
              { text: q('576π cm²', '576π cm²'), correct: true, feedback: q('Con đã đổi đường kính ra bán kính trước khi bình phương.', 'You changed the diameter to the radius before squaring.') },
              { text: q('2 304π cm²', '2 304π cm²'), feedback: q('Con xem lại số 24 đo từ đâu đến đâu trên quả bóng.', 'Look again at what the 24 measures on the ball.') },
              { text: q('144π cm²', '144π cm²'), feedback: q('Chừng đó da chỉ phủ được một hình tròn đi qua tâm.', 'That much leather covers only one disc through the centre.') },
              { text: q('288π cm²', '288π cm²'), feedback: q('Chừng đó da mới bọc được nửa quả bóng.', 'That much leather covers only half of the ball.') }
            ],
            explain: q('Bán kính R = 24 : 2 = 12 cm, nên S = 4π · 12² = 576π cm².', 'The radius is R = 24 : 2 = 12 cm, so S = 4π · 12² = 576π cm².')
          },
          {
            id: 'm9sp-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picLabel, alt: q('Quả bóng nằm khít trong hộp hình trụ cao 2R, mặt xung quanh hộp dán kín giấy.', 'A ball fits tightly in a cylindrical can of height 2R; the side of the can is covered with paper.') },
            prompt: q('Quả bóng nằm khít trong hộp hình trụ. Người ta dán giấy vừa kín mặt xung quanh của hộp, không dán đáy và nắp. So với mặt cầu của quả bóng, diện tích giấy thế nào?',
              'A ball fits tightly in a cylindrical can. Paper just covers the side of the can, not the bottom or the lid. How does the paper’s area compare with the ball’s surface?'),
            options: [
              { text: q('Hai diện tích bằng nhau', 'The two areas are equal'), correct: true, feedback: q('Hai công thức khác nhau nhưng thay 2R vào thì ra cùng một số.', 'The formulas differ, but putting in 2R gives the same result.') },
              { text: q('Giấy có diện tích lớn hơn', 'The paper has the larger area'), feedback: q('Hộp bao ngoài quả bóng thật, nhưng ở đây chỉ tính mặt xung quanh. Con thử viết 2πrh với h là 2R.', 'The can does surround the ball, but only its side counts here. Try writing 2πrh with h equal to 2R.') },
              { text: q('Giấy có diện tích nhỏ hơn', 'The paper has the smaller area'), feedback: q('Quả bóng cong nên trông nhiều mặt hơn. Con tính cả hai theo R rồi so lại.', 'The ball is curved, so it seems to have more surface. Work out both in terms of R and compare.') },
              { text: q('Còn tuỳ quả bóng to hay nhỏ', 'It depends on the size of the ball'), feedback: q('Con thử với hai giá trị R khác nhau xem kết quả so sánh có đổi không.', 'Try two different values of R and see whether the comparison changes.') }
            ],
            explain: q('Mặt xung quanh hộp: 2πR · 2R = 4πR². Mặt cầu cũng có diện tích 4πR², với R nào cũng vậy.', 'The side of the can: 2πR · 2R = 4πR². The surface of the ball is also 4πR², whatever R is.')
          },
          {
            id: 'm9sp-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Khoa sơn kín mọi mặt của một nửa khối cầu gỗ đặc, bán kính 3 cm. Khoa tính diện tích cần sơn là 4π · 3² : 2 = 18π cm². Khoa sai ở đâu?',
              'Khoa paints every face of a solid wooden half ball of radius 3 cm. Khoa works out the area to paint as 4π · 3² : 2 = 18π cm². What is the mistake?'),
            options: [
              { text: q('Bỏ sót mặt phẳng hình tròn ở chỗ cắt', 'The flat round face at the cut is left out'), correct: true, feedback: q('Nửa khối đặc có một mặt cong và một mặt phẳng.', 'A solid half ball has one curved face and one flat face.') },
              { text: q('Lấy nhầm đường kính làm bán kính', 'The diameter is used in place of the radius'), feedback: q('Đề cho sẵn bán kính 3 cm và Khoa thay đúng số đó.', 'The radius, 3 cm, is given, and Khoa used that number.') },
              { text: q('Dùng nhầm công thức tính thể tích', 'The formula for volume is used by mistake'), feedback: q('Khoa dùng R² và ghi đơn vị cm². Con xem đó là công thức của đại lượng nào.', 'Khoa used R² and wrote cm². Think which quantity that formula is for.') },
              { text: q('Chia 2 là sai, phải để nguyên cả mặt cầu', 'Dividing by 2 is wrong; keep the whole surface'), feedback: q('Phần cong của nửa khối cầu đúng là một nửa mặt cầu, bước này Khoa làm ổn.', 'The curved part of a half ball really is half the surface, so that step is fine.') }
            ],
            explain: q('Mặt cong: 18π cm². Mặt phẳng là hình tròn bán kính 3 cm: 9π cm². Cần sơn 18π + 9π = 27π cm².', 'Curved face: 18π cm². The flat face is a disc of radius 3 cm: 9π cm². The total is 18π + 9π = 27π cm².')
          },
          {
            id: 'm9sp-p5', type: 'mcq', kind: 'what-if',
            figure: { svg: picClay, alt: q('27 hòn bi đất sét nhỏ và hòn bi to nặn từ chúng.', '27 small clay balls and the big ball made from them.') },
            prompt: q('Bạn Mai có 27 hòn bi đất sét bằng nhau. Nếu nặn tất cả thành một hòn bi to thì tổng diện tích mặt ngoài cần tô màu thay đổi thế nào?',
              'Mai has 27 equal clay balls. If they are all moulded into one big ball, how does the total outside area to colour change?'),
            options: [
              { text: q('Còn một phần ba', 'It falls to one third'), correct: true, feedback: q('Gộp lại thì lượng đất giữ nguyên nhưng mặt ngoài ít đi.', 'The amount of clay stays the same, but there is less outside surface.') },
              { text: q('Vẫn như cũ', 'It stays the same'), feedback: q('Lượng đất sét giữ nguyên, còn mặt ngoài thì nhiều chỗ đã bị ép vào trong.', 'The amount of clay stays the same, but much of the outside has been pressed inside.') },
              { text: q('Tăng gấp ba lần', 'It grows to three times'), feedback: q('Con đang so bán kính. Hãy tính mặt ngoài của hòn to rồi so với cả 27 hòn nhỏ.', 'You are comparing radii. Find the surface of the big ball and compare it with all 27 small ones.') },
              { text: q('Tăng gấp chín lần', 'It grows to nine times'), feedback: q('Đó là so với một hòn bi nhỏ. Lúc đầu Mai phải tô tới 27 hòn.', 'That compares it with one small ball. At first Mai had 27 of them to colour.') }
            ],
            explain: q('Thể tích gấp 27 = 3³ nên bán kính gấp 3 và mặt cầu gấp 3² lần một hòn nhỏ. So với 27 hòn thì được 3²/3³ = 1/3.', 'The volume is 27 = 3³ times, so the radius is 3 times and the surface 3² times that of one small ball. Compared with 27 balls, that is 3²/3³ = 1/3.')
          },
          {
            id: 'm9sp-p6', type: 'mcq', kind: 'explain',
            figure: { svg: picCuts, alt: q('Quả cam tâm O nhìn ngang. Nhát cắt A gần tâm hơn nhát cắt B.', 'An orange with centre O seen from the side. Cut A is nearer the centre than cut B.') },
            prompt: q('Nhát cắt A gần tâm quả cam hơn nhát cắt B. Vì sao mặt cắt ở A to hơn?', 'Cut A is nearer the centre of the orange than cut B. Why is the cut face at A larger?'),
            options: [
              { text: q('Bán kính quả cam là cạnh huyền không đổi, cạnh này ngắn thì cạnh kia phải dài', 'The orange’s radius is a fixed hypotenuse, so when one leg is short the other must be long'), correct: true, feedback: q('Hai cạnh góc vuông là khoảng cách từ tâm và bán kính mặt cắt.', 'The two legs are the distance from the centre and the radius of the cut face.') },
              { text: q('Nhát cắt gần tâm cho mặt cắt hình tròn, còn nhát cắt xa tâm cho mặt cắt hình elip nhỏ', 'A cut near the centre gives a round face, while a cut far from it gives a small ellipse'), feedback: q('Con thử cắt ngang một quả cam gần cuống rồi nhìn thẳng vào mặt cắt xem hình gì.', 'Slice an orange near its stem, look at the face straight on and see what shape it is.') },
              { text: q('Nhát cắt gần tâm chia quả cam thành hai phần bằng nhau nên mặt cắt của nó to nhất', 'A cut near the centre splits the orange into two equal parts, so its face is always the largest'), feedback: q('Chỉ nhát đi đúng qua tâm mới chia đều. Nhát A trên hình có đi qua O không?', 'Only a cut exactly through the centre splits it equally. Does cut A pass through O in the picture?') }
            ],
            explain: q('Gọi d là khoảng cách từ tâm đến nhát cắt, r là bán kính mặt cắt. Theo định lí Pythagore, r² = R² − d². Nhát A có d nhỏ hơn nên r lớn hơn.', 'Let d be the distance from the centre to the cut and r the radius of the cut face. By the Pythagorean theorem, r² = R² − d². Cut A has a smaller d, so r is larger.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng thể tích và diện tích để gọi xe nước, thả bi vào cốc và chọn phần kem.', 'Use volume and area to order water lorries, drop marbles into a glass and choose an ice cream.'),
        questions: [
          {
            id: 'm9sp-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picTank, alt: q('Bồn gồm thân hình trụ dài 4 m và hai đầu là nửa hình cầu bán kính 1 m.', 'A tank with a cylindrical body 4 m long and half-sphere ends of radius 1 m.') },
            prompt: q('Bồn chứa có thân hình trụ dài 4 m, hai đầu là hai nửa hình cầu, bán kính đều 1 m. Mỗi xe chở 2 m³ nước. Cần ít nhất mấy xe để bơm đầy bồn (π ≈ 3,14)?',
              'A tank has a cylindrical body 4 m long and two half-sphere ends, all of radius 1 m. Each lorry carries 2 m³ of water. At least how many lorries are needed to fill it (π ≈ 3.14)?'),
            options: [
              { text: q('9 xe', '9 lorries'), correct: true, feedback: q('Con đã cộng đủ hai đầu bồn và làm tròn lên.', 'You added both ends and rounded up.') },
              { text: q('7 xe', '7 lorries'), feedback: q('Chừng đó đủ cho thân bồn. Con xem lại hai đầu.', 'That is enough for the body. Look again at the two ends.') },
              { text: q('11 xe', '11 lorries'), feedback: q('Có thể con đã tính mỗi đầu bồn là cả một hình cầu.', 'You may have counted each end as a whole sphere.') },
              { text: q('13 xe', '13 lorries'), feedback: q('Có thể con quên chia 3 trong công thức thể tích hình cầu.', 'You may have forgotten to divide by 3 in the volume of a sphere.') }
            ],
            explain: q('Hai đầu ghép lại thành một hình cầu: V = π · 1² · 4 + (4/3)π · 1³ = (16/3)π ≈ 16,75 m³. Tám xe chỉ chở 16 m³ nên phải có 9 xe.', 'The two ends make one sphere: V = π · 1² · 4 + (4/3)π · 1³ = (16/3)π ≈ 16.75 m³. Eight lorries carry only 16 m³, so 9 are needed.')
          },
          {
            id: 'm9sp-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picGlass, alt: q('Cốc nước còn trống một đoạn ở trên, bên cạnh là viên bi đường kính 2 cm.', 'A glass with a small empty part at the top, next to a marble 2 cm across.') },
            prompt: q('Cốc nước còn trống 30 cm³. Con thả chìm các viên bi thuỷ tinh hình cầu đường kính 2 cm vào cốc. Thả được nhiều nhất mấy viên mà nước chưa tràn (π ≈ 3,14)?',
              'A glass of water has 30 cm³ of space left. You drop in glass marbles, spheres 2 cm in diameter, and they sink. At most how many can you add before water spills (π ≈ 3.14)?'),
            options: [
              { text: q('7 viên', '7 marbles'), correct: true, feedback: q('Thêm một viên nữa thì quá 30 cm³, nên ở đây phải làm tròn xuống.', 'One more would go over 30 cm³, so here you round down.') },
              { text: q('2 viên', '2 marbles'), feedback: q('Con xem lại thể tích một viên. Có thể con quên chia 3.', 'Check the volume of one marble. You may have forgotten to divide by 3.') },
              { text: q('9 viên', '9 marbles'), feedback: q('Có thể con lấy thể tích một viên là πR³, thiếu mất hệ số.', 'You may have used πR³ for one marble, without its factor.') },
              { text: q('8 viên', '8 marbles'), feedback: q('Con tính thử tổng thể tích của chừng đó viên rồi so với 30 cm³.', 'Work out the total volume of that many marbles and compare it with 30 cm³.') }
            ],
            explain: q('R = 1 cm nên mỗi viên có thể tích (4/3) · 3,14 ≈ 4,19 cm³. Vì 7 viên chiếm khoảng 29,3 cm³, còn 8 viên chiếm khoảng 33,5 cm³ nên chỉ thả được 7 viên.', 'R = 1 cm, so each marble has volume (4/3) · 3.14 ≈ 4.19 cm³. Since 7 marbles take about 29.3 cm³ and 8 take about 33.5 cm³, only 7 fit.')
          },
          {
            id: 'm9sp-a3', type: 'open', kind: 'real-world',
            figure: { svg: picIce, alt: q('Phần A có một viên kem bán kính 3 cm. Phần B có ba viên kem bán kính 2 cm.', 'Portion A is one scoop of radius 3 cm. Portion B is three scoops of radius 2 cm.') },
            prompt: q('Phần A có 1 viên kem bán kính 3 cm, phần B có 3 viên bán kính 2 cm, đều phủ sô-cô-la mỏng như nhau. Muốn nhiều kem thì chọn phần nào, muốn nhiều sô-cô-la thì sao? Giải thích.',
              'Portion A is 1 scoop of radius 3 cm; portion B is 3 scoops of radius 2 cm. All have an equally thin chocolate coat. Which gives more ice cream, and which gives more chocolate? Explain.'),
            points: [
              q('Lượng kem so bằng thể tích, lượng sô-cô-la so bằng diện tích mặt cầu.', 'Ice cream is compared by volume, chocolate by surface area.'),
              q('Thể tích: A là 36π cm³, B là 32π cm³, nên thích nhiều kem thì chọn A.', 'Volume: A is 36π cm³ and B is 32π cm³, so choose A for more ice cream.'),
              q('Diện tích: A là 36π cm², B là 48π cm², nên thích nhiều sô-cô-la thì chọn B.', 'Area: A is 36π cm² and B is 48π cm², so choose B for more chocolate.')
            ],
            model: q('Lượng kem phụ thuộc thể tích. Phần A có (4/3)π · 3³ = 36π cm³, phần B có 3 · (4/3)π · 2³ = 32π cm³, nên A nhiều kem hơn. Lượng sô-cô-la phụ thuộc diện tích mặt cầu. Phần A có 4π · 3² = 36π cm², phần B có 3 · 4π · 2² = 48π cm², nên B nhiều sô-cô-la hơn.',
              'The amount of ice cream depends on volume. A has (4/3)π · 3³ = 36π cm³ and B has 3 · (4/3)π · 2³ = 32π cm³, so A has more ice cream. The chocolate depends on surface area. A has 4π · 3² = 36π cm² and B has 3 · 4π · 2² = 48π cm², so B has more chocolate.'),
            explain: q('Nhiều viên nhỏ có nhiều mặt ngoài hơn, dù tổng thể tích ít hơn. Muốn chọn đúng phải biết mình cần so thể tích hay diện tích.', 'Several small scoops have more outside surface even though their total volume is smaller. To choose well, first decide whether volume or area matters.')
          }
        ],
        mission: q('Quấn thước dây quanh chỗ rộng nhất của một quả bóng để đo chu vi. Từ số đo đó, con tính bán kính, rồi tính diện tích vỏ và thể tích quả bóng.',
          'Wrap a tape measure around the widest part of a ball to find its circumference. From that, work out the radius, then the surface area and the volume of the ball.')
      },

      review: {
        cards: [
          { id: 'r-sp-def', front: q('Hình cầu và mặt cầu được tạo thành như thế nào?', 'How are a sphere and spherical surface formed?'), back: q('Quay nửa hình tròn (hoặc nửa đường tròn) một vòng quanh đường kính cố định.', 'Rotate a semicircular disc (or arc) one full turn about its diameter.'), figure: { svg: picSpin, alt: q('Nửa hình tròn quay thành hình cầu.', 'A half disc turning into a sphere.') } },
          { id: 'r-sp-great', front: q('Khi nào mặt cắt của mặt cầu bởi một mặt phẳng là đường tròn lớn?', 'When is a plane section of a sphere a great circle?'), back: q('Khi mặt phẳng cắt đi qua tâm O của mặt cầu; đường tròn lớn có bán kính bằng R.', 'When the plane passes through center O; its radius equals R.'), figure: { svg: picSection, alt: q('Mặt cắt qua tâm O và mặt cắt không qua tâm.', 'A cut through O and a cut away from it.') } },
          { id: 'r-sp-area', front: q('Công thức diện tích mặt cầu bán kính R?', 'Formula for the surface area of a sphere of radius R?'), back: q('S = 4πR² (bằng 4 lần diện tích hình tròn lớn).', 'S = 4πR² (four times the area of a great circle).'), figure: { svg: picPeel, alt: q('Vỏ cam phủ kín bốn hình tròn.', 'Orange peel covering four discs.') } },
          { id: 'r-sp-vol', front: q('Công thức thể tích hình cầu bán kính R?', 'Formula for the volume of a sphere of radius R?'), back: q('V = (4/3)πR³ (bằng 2/3 thể tích hình trụ ngoại tiếp cao 2R).', 'V = (4/3)πR³ (two-thirds of the circumscribing cylinder).'), figure: { svg: picCan, alt: q('Quả bóng nằm khít trong hộp hình trụ.', 'A ball that fits tightly in a cylindrical can.') } },
          { id: 'r-sp-scale', front: q('Khi bán kính hình cầu tăng gấp k lần thì S và V tăng gấp mấy lần?', 'When radius scales by k, how do S and V scale?'), back: q('Diện tích S tăng k² lần, còn thể tích V tăng k³ lần.', 'Surface area S scales by k² and volume V scales by k³.'), figure: { svg: picScale, alt: q('Ô vuông và khối lập phương có cạnh gấp đôi.', 'A square and a cube with doubled sides.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
