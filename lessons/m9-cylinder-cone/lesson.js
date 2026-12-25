/* m9-cylinder-cone — Hình trụ và hình nón
 * (Toán 9 tập hai, Chương X Bài 31, Kết nối tri thức; trang 93–100).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * v2. Real sizes checked on 2026-12-25 (read as search extracts):
 * - Tall slim 330 ml can: about 57 mm across and 146 mm tall. aluminum-can.com, "330ml Sleek Can Specs: Height and End",
 *   https://www.aluminum-can.com/blog/specifications-330ml-sleek-can.html (rounded to 6 cm and 15 cm in w2).
 * - Nón lá: 40 cm across, 19–20 cm tall. Mỹ nghệ Tony Khải, "Nón lá trơn", https://mynghetonykhai.com/san-pham/non-la-tron-63.html;
 *   Ecolotus, "Nón lá sen 4 sao", https://ecolotus.vn/blogs/news/non-la-sen-4-sao (p4 uses 40 cm and 21 cm).
 * - Slope of a heap of damp sand: about 40°. The Engineering ToolBox, "Angles of Repose", https://www.engineeringtoolbox.com/dumping-angles-d_1531.html
 *   (a2: height 1.5 m on radius 2 m, slope 36.9°).
 * - Prices, pots, the tea tin, the sand heap and the metal sheet are invented data.
 * π: exact answers keep π; w2 (explain), p4 (explain), a1 and a2 use π ≈ 3,14.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', BLUE = '#1e3a8a', GREEN = '#166534', ORANGE = '#9a3412', LINE = '#1d4ed8', RED = '#b91c1c';
  var CYL = '#dbeafe', CONE = '#dcfce7', PAPER = '#fef3c7', BROWN = '#92400e', FLAT = 0.26;

  /** Thousands groups, and a number with its unit, stay on one line. */
  function tie(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d|π) (?=(?:c?m[²³]?|lít|litres?)(?![A-Za-zÀ-ỹ]))/g, '$1\u00a0'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r1(v) { return Math.round(v * 100) / 100; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(r1(x), r1(y), vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function seg(x1, y1, x2, y2, color, dash, w) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function pts(p) { return p.map(function (a) { return r1(a[0]) + ',' + r1(a[1]); }).join(' '); }
  function poly(p, fill, line, cls) { return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + pts(p) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"/>'; }
  /** Length marks with two end ticks: level and upright. */
  function wide(x1, x2, y) { return '<path d="M' + r1(x1) + ',' + (y - 6) + ' V' + (y + 6) + ' M' + r1(x2) + ',' + (y - 6) + ' V' + (y + 6) + ' M' + r1(x1) + ',' + y + ' H' + r1(x2) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function tall(x, y1, y2) { return '<path d="M' + (x - 6) + ',' + r1(y1) + ' H' + (x + 6) + ' M' + (x - 6) + ',' + r1(y2) + ' H' + (x + 6) + ' M' + x + ',' + r1(y1) + ' V' + r1(y2) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }

  /* Solids seen a little from above: a circle of radius r becomes an ellipse r by 0.26r; heights keep their length. */
  function arc(cx, cy, r, s, color) { var p = []; for (var i = 0; i <= 30; i++) p.push([cx + r * Math.cos(Math.PI * i / 30), cy + s * FLAT * r * Math.sin(Math.PI * i / 30)]); return '<polyline points="' + pts(p) + '" fill="none" stroke="' + color + '" stroke-width="2.5"' + (s < 0 ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function disc(cx, cy, r, fill, stroke, cls) { return '<ellipse' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(r) + '" ry="' + r1(FLAT * r) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2.5"/>'; }
  /** Cylinder standing on y, radius r, height h. */
  function tube(cx, y, r, h, fill, line, top) {
    fill = fill || CYL; line = line || LINE;
    return disc(cx, y, r, fill) + '<rect class="cyl" x="' + r1(cx - r) + '" y="' + r1(y - h) + '" width="' + r1(2 * r) + '" height="' + r1(h) + '" fill="' + fill + '"/>' + arc(cx, y, r, 1, line) + arc(cx, y, r, -1, line) +
      seg(cx - r, y - h, cx - r, y, line) + seg(cx + r, y - h, cx + r, y, line) + disc(cx, y - h, r, top || '#eff6ff', line);
  }
  /** Cone with its base circle at y; s = 1: point up, s = −1: point down (then the mouth is seen in full). */
  function horn(cx, y, r, h, s, fill, line, mouth) {
    fill = fill || CONE; line = line || '#15803d';
    var ry = FLAT * r, ty = y - s * ry * ry / h, tx = r * Math.sqrt(1 - ry * ry / (h * h)), top = y - s * h;
    return (s > 0 ? disc(cx, y, r, fill) : '') + '<polygon class="cone" points="' + pts([[cx, top], [cx + r, y], [cx - r, y]]) + '" fill="' + fill + '"/>' +
      (s > 0 ? arc(cx, y, r, 1, line) + arc(cx, y, r, -1, line) : disc(cx, y, r, mouth || '#f0fdf4', line)) + seg(cx, top, cx - tx, ty, line) + seg(cx, top, cx + tx, ty, line);
  }
  /** Sector, corner at (cx, y), opening downwards; angle in degrees. */
  function sector(cx, y, l, a) {
    var t = a * Math.PI / 360, x = l * Math.sin(t), d = l * Math.cos(t);
    return '<path class="net" d="M' + cx + ',' + y + ' L' + r1(cx - x) + ',' + r1(y + d) + ' A' + l + ',' + l + ' 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + r1(cx + x) + ',' + r1(y + d) + ' Z" fill="' + PAPER + '" stroke="' + BROWN + '" stroke-width="3"/>';
  }
  function corner(x, y, s) { return '<path d="M' + x + ',' + (y - 12) + ' H' + (x + s * 12) + ' V' + y + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }
  /** Axis with a turning arrow at its top. */
  function axis(x, y1, y2) { return seg(x, y1, x, y2, RED, true, 3) + '<path d="M' + (x - 16) + ',' + (y1 + 6) + ' A17,17 0 0 0 ' + (x + 16) + ',' + (y1 + 6) + '" fill="none" stroke="' + RED + '" stroke-width="3"/><path d="M' + (x + 7) + ',' + (y1 + 5) + ' L' + (x + 17) + ',' + (y1 + 3) + ' L' + (x + 18) + ',' + (y1 + 14) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>'; }

  /* Hook: a cone bag and a round box, same mouth and same height. */
  var corn = [[-22, 1], [-8, -4], [6, 3], [20, -2], [-14, 6], [12, -6]];
  function popcorn(cx, y) { return corn.map(function (p) { return '<circle cx="' + (cx + p[0]) + '" cy="' + (y + p[1]) + '" r="6" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>'; }).join(''); }
  var picHook = card(seg(30, 44, 370, 44, '#94a3b8', true, 2) + seg(30, 164, 370, 164, '#94a3b8', true, 2) + horn(110, 44, 44, 120, -1, '#fecaca', RED, '#fef9c3') + popcorn(110, 44) + tube(290, 164, 44, 120, '#bfdbfe', LINE, '#fef9c3') + popcorn(290, 44) +
    lab(110, 208, '15 000 đồng', '15,000 dong') + lab(290, 208, '30 000 đồng', '30,000 dong'), 244);

  /* Turning a rectangle and a right triangle. */
  var picSpinRect = card(poly([[60, 168], [110, 168], [110, 68], [60, 68]], PAPER, BROWN) + axis(60, 32, 180) + same(122, 126, 'l', ORANGE, 'start') + S.arrow(172, 118, 208, 118) + tube(290, 168, 50, 100) + axis(290, 20, 68) + seg(340, 68, 340, 168, '#c2410c', false, 5) + same(352, 126, 'l', ORANGE, 'start'), 200);
  var picSpinTri = card(poly([[60, 168], [120, 168], [60, 58]], PAPER, BROWN) + corner(60, 168, 1) + axis(60, 24, 180) + same(104, 106, 'l', ORANGE, 'start') + S.arrow(162, 118, 198, 118) + horn(284, 168, 60, 110, 1) + axis(284, 20, 58) + seg(284, 58, 344, 168, '#c2410c', false, 5) + same(328, 106, 'l', ORANGE, 'start'), 200);

  /* Side of a cylinder: r = 26, h = 84, so the rectangle is 2π · 26 = 163.4 long. */
  var NETW = 2 * Math.PI * 26;
  var picCylNet = card(tube(66, 136, 26, 84) + seg(66, 52, 92, 52, INK) + same(72, 38, 'r') + S.arrow(116, 96, 150, 96) + '<rect class="net" x="180" y="52" width="' + r1(NETW) + '" height="84" fill="' + PAPER + '" stroke="' + BROWN + '" stroke-width="3"/>' +
    same(180 + NETW / 2, 38, '2πr', ORANGE) + same(360, 102, 'h', ORANGE, 'start') + same(262, 180, 'S = 2πr · h', BLUE), 198);

  /* Thin equal discs in a pile. */
  function pile(cx, y, r, t, n) { var s = ''; for (var i = 0; i < n; i++) s += tube(cx, y - i * t, r, t, i % 2 ? '#bfdbfe' : CYL); return s; }
  var picStack = card(tube(80, 160, 46, 12) + same(80, 118, 'πr²', BLUE) + S.arrow(146, 120, 182, 120) + pile(264, 160, 46, 12, 9) + tall(328, 52, 160) + same(344, 114, 'h', ORANGE, 'start') + same(200, 206, 'V = πr²h', BLUE), 222);

  /* Side of a cone: r = 34, l = 110, so the sector has angle 360° · 34/110 = 111.3°. */
  var AN = 360 * 34 / 110, HN = Math.sqrt(110 * 110 - 34 * 34);
  var picConeNet = card(horn(66, 144, 34, HN, 1) + seg(66, 144, 100, 144, INK) + same(94, 82, 'l', ORANGE, 'start') + same(72, 178, 'r') + S.arrow(122, 96, 156, 96) + sector(274, 34, 110, AN) + same(214, 62, 'l', ORANGE, 'end') + same(274, 176, '2πr', ORANGE) + same(200, 212, 'S = πr · l', GREEN), 228);

  /* r, h and l in one right triangle. */
  var picTri = card(horn(130, 158, 84, 118, 1) + poly([[130, 158], [214, 158], [130, 40]], '#ffedd5', INK) + corner(130, 158, 1) + same(118, 112, 'h', INK, 'end') + same(168, 198, 'r') + same(188, 92, 'l', ORANGE, 'start') + same(306, 126, 'l² = r² + h²', ORANGE), 214);

  /* Three pours. */
  var picPour = card([50, 122, 194].map(function (x) { return horn(x, 60, 26, 90, -1, '#bae6fd', '#0369a1', '#e0f2fe'); }).join('') + S.arrow(236, 106, 270, 106) + tube(326, 150, 26, 90, '#bae6fd', '#0369a1', '#e0f2fe') + same(122, 194, 'V = (1/3)πr²h', GREEN) + same(326, 194, 'πr²h', BLUE), 210);

  /* Same base area and height: pyramid (square side 80) and cone (radius 80/√π). */
  function pyramid(cx, y, a, h, fill, line, cls) { // base seen with the same flattening, turned 30°
    var c = [15, 105, 195, 285].map(function (d) { var t = d * Math.PI / 180, k = a / Math.SQRT2; return [cx + k * Math.cos(t), y + FLAT * k * Math.sin(t)]; }), top = [cx, y - h];
    return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + pts([c[0], c[1], c[2], c[3]]) + '" fill="' + fill + '"/>' + '<polygon points="' + pts([top, c[0], c[1], c[2]]) + '" fill="' + fill + '"/>' +
      seg(c[0][0], c[0][1], c[1][0], c[1][1], line) + seg(c[1][0], c[1][1], c[2][0], c[2][1], line) + seg(c[2][0], c[2][1], c[3][0], c[3][1], line, true) + seg(c[3][0], c[3][1], c[0][0], c[0][1], line, true) +
      seg(top[0], top[1], c[0][0], c[0][1], line) + seg(top[0], top[1], c[1][0], c[1][1], line) + seg(top[0], top[1], c[2][0], c[2][1], line) + seg(top[0], top[1], c[3][0], c[3][1], line, true);
  }
  var picPyrCone = card(pyramid(110, 140, 80, 100, CYL, LINE) + horn(290, 140, 80 / Math.sqrt(Math.PI), 100, 1) + same(200, 100, 'h') + seg(190, 40, 210, 40, INK) + seg(200, 40, 200, 74, INK) + seg(200, 112, 200, 140, INK) + seg(190, 140, 210, 140, INK) +
    lab(200, 194, 'V = (1/3) · Sđáy · h', 'V = (1/3) · base · h', GREEN), 226);

  /* w1: 60 units for 1 m. */
  var picTree = card(horn(196, 176, 60, 144, 1, '#bbf7d0') + seg(196, 32, 256, 176, '#c2410c', false, 5) + '<circle cx="196" cy="32" r="6" fill="#facc15" stroke="#a16207" stroke-width="2"/>' + tall(112, 32, 176) + lab(98, 106, '2,4 m', '2.4 m', INK, 'end') + wide(136, 256, 206) + same(196, 236, '2 m') + same(246, 98, '?', ORANGE, 'start'), 250);
  /* w2: 9 units for 1 cm. */
  var picCan = card(tube(200, 164, 27, 135, '#fecaca', RED, '#e2e8f0') + tall(256, 29, 164) + same(270, 104, '15 cm', INK, 'start') + wide(173, 227, 190) + same(200, 220, '6 cm'), 236);
  /* p1: 11 units for 1 cm. */
  var picTea = card(tube(200, 158, 55, 132, '#bbf7d0', GREEN, '#f0fdf4') + tall(276, 26, 158) + same(290, 100, '12 cm', INK, 'start') + wide(145, 255, 192) + same(200, 222, '10 cm'), 238);
  /* p2: 6.6 units for 1 cm. */
  var picHorn = card(horn(170, 184, 46.2, 158.4, 1) + seg(170, 25.6, 216.2, 184, '#c2410c', false, 4) + seg(170, 184, 216.2, 184, INK) + same(210, 104, '25 cm', ORANGE, 'start') + seg(196, 184, 250, 184, '#94a3b8', true, 2) + same(260, 192, '7 cm', INK, 'start'), 214);
  /* p3: 9 units for 1 cm; both bases face on, 10 cm across. */
  var picBases = card(pyramid(105, 104, 72, 76, CYL, LINE) + horn(295, 104, 36, 76, 1) + '<rect class="face" x="69" y="144" width="72" height="72" fill="' + CYL + '" stroke="' + LINE + '" stroke-width="3"/><circle class="face" cx="295" cy="180" r="36" fill="' + CONE + '" stroke="#15803d" stroke-width="3"/>' + wide(69, 141, 232) + wide(259, 331, 232) + same(105, 262, '10 cm') + same(295, 262, '10 cm'), 278);
  /* p4: 5 units for 1 cm. */
  var picHat = card(horn(160, 146, 100, 105, 1, '#fef3c7', BROWN) + tall(292, 41, 146) + same(306, 102, '21 cm', INK, 'start') + wide(60, 260, 190) + same(160, 220, '40 cm'), 236);
  /* p5: 6 units for 1 cm; the wide glass is twice as wide; its water level is not drawn. */
  function glass(cx, y, r, h) { return seg(cx - r, y - h, cx - r, y, '#475569') + seg(cx + r, y - h, cx + r, y, '#475569') + arc(cx, y, r, 1, '#475569') + disc(cx, y - h, r, 'none', '#475569'); }
  var picGlass = card(tube(136, 164, 18, 108, '#bae6fd', '#0369a1', '#e0f2fe') + glass(136, 164, 18, 126) + tall(96, 56, 164) + same(82, 118, '18 cm', INK, 'end') + S.arrow(182, 110, 218, 110) + glass(296, 164, 36, 126) + same(296, 126, '?', ORANGE) + same(136, 204, 'd') + same(296, 204, '2d'), 220);
  /* p6: 4.2 units for 1 cm; sectors on top, the hats rolled from them below. */
  function hat(cx, r) { return horn(cx, 274, 4.2 * r, 4.2 * Math.sqrt(400 - r * r), 1, PAPER, BROWN); }
  var picHats = card(sector(100, 40, 84, 90) + sector(284, 94, 84, 216) + same(100, 90, '90°') + same(284, 130, '216°') + hat(100, 5) + hat(284, 12) + same(46, 282, 'A', ORANGE) + same(366, 282, 'B', ORANGE), 300);
  /* a1: five one-litre cartons and an empty pot. */
  var box = '';
  for (var i = 0; i < 5; i++) box += '<rect class="litre" x="' + (24 + 32 * i) + '" y="64" width="26" height="86" rx="3" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/><rect x="' + (32 + 32 * i) + '" y="54" width="10" height="10" fill="#0369a1"/>';
  var picPot = card(box + S.arrow(192, 108, 224, 108) + tube(300, 142, 52, 66, '#e2e8f0', '#475569', '#f8fafc') + seg(234, 94, 248, 94, '#475569', false, 6) + seg(352, 94, 366, 94, '#475569', false, 6) + lab(200, 194, '1 lít = 1 000 cm³', '1 litre = 1,000 cm³', BLUE), 226);
  /* a2: 56 units for 1 m. */
  var picSand = card(horn(180, 132, 112, 84, 1, '#fde68a', '#a16207') + seg(180, 48, 292, 132, '#c2410c', false, 4) + lab(262, 66, '2,5 m', '2.5 m', ORANGE, 'start') + wide(68, 292, 178) + same(180, 208, '4 m'), 224);
  /* a3: 1.4 units for 1 cm. */
  function sheet(x, w, y) { return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="56" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>'; }
  function drum(cx, y, c) { return tube(cx, y, 1.4 * c / (2 * Math.PI), 56, '#e2e8f0', '#475569', '#f8fafc'); }
  var picSheet = card(same(116, 28, '120 cm') + sheet(32, 168, 40) + same(212, 76, '40 cm', INK, 'start') + S.arrow(290, 68, 314, 68) + drum(352, 98, 120) +
    same(74, 146, '60 cm') + sheet(32, 84, 158) + same(162, 146, '60 cm') + sheet(120, 84, 158) + S.arrow(218, 186, 250, 186) + drum(298, 214, 60) + drum(352, 214, 60), 236);

  /* Summary map. */
  function row(k, icon, a, c) { return '<rect x="12" y="' + (10 + 74 * k) + '" width="376" height="66" rx="12" fill="#ffffff" stroke="' + c + '" stroke-width="2"/>' + icon + same(222, 51 + 74 * k, a, c); }
  var picMap = card(row(0, tube(36, 62, 14, 36), 'S = 2πr·h, V = πr²h', BLUE) + row(1, horn(36, 138, 15, 42, 1), 'S = πr·l, V = (1/3)πr²h', GREEN) + row(2, poly([[24, 212], [50, 212], [24, 172]], '#ffedd5', INK), 'l² = r² + h²', ORANGE), 236);

  KL.registerLesson({
    id: 'm9-cylinder-cone',
    version: 2,
    minutes: 30,
    summary: q('Túi bỏng hình nón và hộp bỏng hình trụ rộng bằng nhau, cao bằng nhau, loại nào đáng tiền hơn? Con quay hình, trải phẳng rồi rót thử để biết.',
      'A cone bag and a round box of popcorn have the same width and height. Which is better value? Spin shapes, lay them flat and pour to find out.'),

    terms: [
      { vi: 'hình trụ', en: 'cylinder', note: q('có được khi quay hình chữ nhật một vòng quanh một cạnh', 'what you get when a rectangle turns once about one of its sides') },
      { vi: 'hình nón', en: 'cone', note: q('có được khi quay tam giác vuông một vòng quanh một cạnh góc vuông', 'what you get when a right triangle turns once about one of its legs') },
      { vi: 'đường sinh (l)', en: 'slant height / generator (l)', note: q('cạnh quét ra mặt xung quanh; ở hình trụ l = h, ở hình nón l = √(r² + h²)', 'the side that sweeps out the lateral surface; l = h for a cylinder, l = √(r² + h²) for a cone') },
      { vi: 'hình khai triển', en: 'net', note: q('hình phẳng có được khi cắt rời đáy rồi trải mặt xung quanh; hình trụ cho hình chữ nhật, hình nón cho hình quạt', 'the flat shape you get by cutting off the bases and opening the side: a rectangle for a cylinder, a sector for a cone') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hình trụ và hình nón', en: 'Cylinders and cones' }, url: 'https://www.youtube.com/watch?v=JLwoiL9eaVQ' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Diện tích, thể tích trụ và nón', en: 'Area and volume of cylinders and cones' }, url: 'https://www.youtube.com/watch?v=kPDCR5SfT6M' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 31 Chương X', en: 'Lesson 31, Chapter X' }, url: 'https://www.youtube.com/watch?v=ruZBTT_0qOo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Volume of a cone vs cylinder (tiếng Anh)', 'Volume of a cone vs cylinder (English)'), url: search('volume of cone is one third of cylinder demonstration') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Surface area of cylinder and cone nets (tiếng Anh)', 'Surface area of cylinder and cone nets (English)'), url: search('surface area of cylinder and cone using nets') }
    ],

    steps: {
      hook: {
        scenario: q('Rạp phim bán bỏng ngô theo hai kiểu. Túi hình nón giá 15 000 đồng, hộp hình trụ giá 30 000 đồng. Miệng rộng bằng nhau, cao bằng nhau, đều đổ đầy ngang miệng.',
          'A cinema sells popcorn in two ways. A cone bag costs 15,000 dong and a round box costs 30,000 dong. They have the same width at the mouth and the same height, and both are filled level.'),
        figure: { svg: picHook, alt: q('Túi bỏng hình nón đặt cạnh hộp bỏng hình trụ, miệng rộng bằng nhau và cao bằng nhau.', 'A cone bag of popcorn next to a cylindrical box with the same mouth and the same height.') },
        prompt: q('Cùng một số tiền, mua kiểu nào được nhiều bỏng hơn?', 'For the same money, which one gives you more popcorn?'),
        options: [
          { text: q('Túi hình nón', 'The cone bag') },
          { text: q('Hộp hình trụ', 'The round box') },
          { text: q('Hai kiểu như nhau', 'They are equal') }
        ],
        answer: 1,
        reveal: q('Mua hộp hình trụ lợi hơn. Nhìn ngang, tam giác bằng nửa hình chữ nhật nên dễ tưởng túi chứa bằng nửa hộp. Thật ra phải 3 túi mới đầy một hộp, mà hộp chỉ đắt gấp 2.',
          'The round box is better value. Seen from the side, the triangle is half of the rectangle, so the bag seems to hold half as much. In fact it takes 3 bags to fill one box, and the box costs only twice as much.')
      },

      explore: {
        intro: q('Con chọn trò Quay hình hoặc Trải phẳng. Chọn một câu, đoán, rồi xem hình cho biết kết quả. Câu nào cũng chỉ tính lần đoán đầu.',
          'Choose Spin it or Lay it flat. Pick a case, guess, and the picture shows the result. Only your first guess in each case counts.'),
        widget: 'm9-cylinder-cone/spin-shape',
        tasks: [
          { id: 'change-r', auto: true, text: q('Trò Quay hình: đoán đúng ngay lần đầu 4 câu.', 'Spin it: get 4 cases right on the first guess.') },
          { id: 'change-h', auto: true, text: q('Trò Trải phẳng: đoán đúng ngay lần đầu 4 câu.', 'Lay it flat: get 4 cases right on the first guess.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Quay hình rồi trải phẳng', 'Spin the shape, then lay it flat'),
            items: [
              {
                svg: picSpinRect,
                alt: q('Hình chữ nhật quay quanh một cạnh thành hình trụ; cạnh đối diện là đường sinh l.', 'A rectangle turning about one side makes a cylinder; the opposite side is the generator l.'),
                text: q('Quay hình chữ nhật quanh một cạnh thì được hình trụ. Cạnh đối diện quét ra mặt xung quanh, gọi là đường sinh.', 'Turn a rectangle once about one side and you get a cylinder. The opposite side sweeps out the lateral surface; it is called a generator.')
              },
              {
                svg: picSpinTri,
                alt: q('Tam giác vuông quay quanh một cạnh góc vuông thành hình nón; cạnh huyền là đường sinh l.', 'A right triangle turning about a leg makes a cone; the hypotenuse is the slant height l.'),
                text: q('Quay tam giác vuông quanh một cạnh góc vuông thì được hình nón. Cạnh huyền là đường sinh.', 'Turn a right triangle once about a leg and you get a cone. The hypotenuse is its slant height.')
              },
              {
                svg: picCylNet,
                alt: q('Mặt xung quanh hình trụ trải ra thành hình chữ nhật, một cạnh 2πr, một cạnh h.', 'The side of a cylinder opened into a rectangle with sides 2πr and h.'),
                text: q('Rạch dọc mặt xung quanh hình trụ rồi trải ra. Cạnh cuộn quanh đáy dài 2πr, cạnh kia là h, nên Sxq = 2πrh.', 'Slit the side of a cylinder and open it. The edge round the base is 2πr, the other is h. So the area is 2πrh.')
              },
              {
                svg: picConeNet,
                alt: q('Mặt xung quanh hình nón trải ra thành hình quạt bán kính l, cung dài 2πr.', 'The side of a cone opened into a sector of radius l with arc 2πr.'),
                text: q('Mặt xung quanh hình nón trải ra thành hình quạt bán kính l, cung dài 2πr. Vậy Sxq = 2πr · l/2 = πrl.', 'The side of a cone opens into a sector of radius l with an arc of 2πr. So the area is 2πr · l/2 = πrl.')
              },
              {
                svg: picTri,
                alt: q('Trong hình nón, r, h và l là ba cạnh của một tam giác vuông, l là cạnh huyền.', 'In a cone, r, h and l are the sides of a right triangle, with l the hypotenuse.'),
                text: q('Cắt hình nón qua trục sẽ thấy r, h, l nằm trong một tam giác vuông. Vậy l² = r² + h².', 'Cut a cone through its axis and you see r, h and l in one right triangle. So l² = r² + h².')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'm9cc-w1', type: 'mcq', kind: 'compute',
              figure: { svg: picTree, alt: q('Cây thông hình nón cao 2,4 m, đáy rộng 2 m, dây đèn căng từ đỉnh xuống mép đáy.', 'A cone-shaped tree 2.4 m tall and 2 m wide at the base, with a light string from the top to the edge of the base.') },
              prompt: q('Cây thông trang trí hình nón cao 2,4 m, đáy có đường kính 2 m. Một dây đèn căng thẳng từ đỉnh xuống mép đáy. Dây dài bao nhiêu, làm tròn đến 0,1 m?',
                'A cone-shaped Christmas tree is 2.4 m tall and its base is 2 m in diameter. A light string is pulled straight from the top to the edge of the base. How long is it, to the nearest 0.1 m?'),
              options: [
                { text: q('2,6 m', '2.6 m'), correct: true, feedback: q('Dây đèn là cạnh huyền của tam giác vuông có hai cạnh 2,4 m và 1 m.', 'The string is the hypotenuse of a right triangle with legs 2.4 m and 1 m.') },
                { text: q('3,4 m', '3.4 m'), feedback: q('Con đã cộng hai cạnh. Đi thẳng từ đỉnh xuống mép phải ngắn hơn đi vòng qua tâm đáy.', 'You added the two sides. The straight way from the top to the edge must be shorter than going round by the centre of the base.') },
                { text: q('3,1 m', '3.1 m'), feedback: q('Con xem lại số 2 m đo từ đâu đến đâu. Tam giác vuông bắt đầu từ tâm đáy.', 'Look again at what the 2 m measures. The right triangle starts at the centre of the base.') },
                { text: q('2,2 m', '2.2 m'), feedback: q('Như vậy dây còn ngắn hơn cả chiều cao cây. Con xem lại cạnh nào là cạnh huyền.', 'That is even shorter than the tree is tall. Check which side is the hypotenuse.') }
              ],
              explain: q('Bán kính đáy r = 2 : 2 = 1 m, nên l = √(1² + 2,4²) = √6,76 = 2,6 m.', 'The base radius is r = 2 : 2 = 1 m, so l = √(1² + 2.4²) = √6.76 = 2.6 m.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9cc-w2', type: 'mcq', kind: 'predict',
              figure: { svg: picCan, alt: q('Lon nước cao gầy, cao 15 cm, đường kính 6 cm.', 'A tall slim can, 15 cm tall and 6 cm across.') },
              prompt: q('Lon nước cao gầy, cao 15 cm, đường kính 6 cm. Nhãn giấy dán vừa kín mặt xung quanh. Bóc nhãn theo một đường thẳng đứng rồi trải ra thì được hình gì?',
                'A tall slim can is 15 cm tall and 6 cm in diameter. A paper label just covers its side. Slit the label straight down and lay it flat. What shape is it?'),
              options: [
                { text: q('Hình chữ nhật có bề ngang dài hơn chiều cao', 'A rectangle that is wider than it is tall'), correct: true, feedback: q('Bề ngang của nhãn là cả một vòng quanh lon, dài hơn ta tưởng.', 'The width of the label is a whole turn around the can, longer than it looks.') },
                { text: q('Hình chữ nhật có bề ngang ngắn hơn chiều cao', 'A rectangle that is narrower than it is tall'), feedback: q('Mắt con đang so với đường kính lon. Nhãn thì quấn hết một vòng. Con tính thử vòng đó.', 'Your eye compares with the diameter of the can. The label goes all the way round. Work out that distance.') },
                { text: q('Hình vuông có mỗi cạnh đúng bằng chiều cao lon', 'A square with every side equal to the height'), feedback: q('Muốn vậy, một vòng quanh lon phải dài đúng 15 cm. Con tính thử xem.', 'For that, one turn around the can would have to be exactly 15 cm. Try working it out.') },
                { text: q('Hình quạt tròn có hai mép thẳng dài bằng nhau', 'A sector with two straight edges of equal length'), feedback: q('Hình quạt có khi các đường sinh gặp nhau ở một đỉnh. Lon nước có đỉnh như vậy không?', 'You get a sector when the generators meet at one point. Does a can have such a point?') }
              ],
              explain: q('Bề ngang bằng chu vi đáy 2π · 3 = 6π cm. Lấy π ≈ 3,14 thì được khoảng 18,8 cm, dài hơn chiều cao 15 cm.', 'The width is the circumference of the base, 2π · 3 = 6π cm. With π ≈ 3.14 that is about 18.8 cm, more than the height of 15 cm.')
            }
          },
          {
            type: 'chain',
            title: q('Xếp chồng rồi rót thử', 'Pile up discs, then pour'),
            items: [
              {
                svg: picStack,
                alt: q('Nhiều tấm tròn mỏng bằng nhau xếp chồng thành hình trụ cao h.', 'Many equal thin discs piled into a cylinder of height h.'),
                text: q('Xếp chồng những tấm tròn mỏng bằng nhau thì được hình trụ. Thể tích bằng diện tích đáy nhân chiều cao, V = πr²h.', 'Pile up equal thin discs and you get a cylinder. The volume is the base area times the height, V = πr²h.')
              },
              {
                svg: picPour,
                alt: q('Nước từ ba phễu hình nón rót vừa đầy một hình trụ cùng đáy, cùng chiều cao.', 'Water from three cones just fills one cylinder with the same base and height.'),
                text: q('Nước trong 3 phễu hình nón rót vừa đầy một hình trụ cùng đáy, cùng chiều cao. Vậy hình nón có V = (1/3)πr²h.', 'Water from 3 cones just fills a cylinder with the same base and height. So a cone has V = (1/3)πr²h.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Có bạn nghĩ hình nón bằng nửa hình trụ. Chỉ hình vẽ phẳng mới bằng nửa. Càng lên gần đỉnh, hình nón hẹp lại cả chiều ngang lẫn chiều sâu.',
              'Some think a cone is half a cylinder. Only the flat drawing is half. Towards its tip a cone gets narrower both from side to side and from front to back.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Hình nón thì cái gì cũng chia 3.” Không phải. Số 1/3 đến từ ba lần rót nước nên chỉ có ở thể tích, không có ở diện tích.',
              '“With cones, everything is divided by 3.” Not so. The 1/3 comes from the three pours, so it belongs only to volume, not to area.')
          }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Công thức diện tích xung quanh S và thể tích V của hình trụ, hình nón; quan hệ giữa l, r và h trong hình nón.', 'The formulas for lateral area S and volume V of a cylinder and a cone, and how l, r and h are linked in a cone.') },
        keyPoints: [
          { svg: picCylNet, alt: q('Mặt xung quanh hình trụ trải ra thành hình chữ nhật.', 'The side of a cylinder opened into a rectangle.'), text: q('Hình trụ: Sxq = 2πrh và V = πr²h.', 'Cylinder: lateral area = 2πrh and V = πr²h.') },
          { svg: picPour, alt: q('Nước trong ba hình nón rót vừa đầy hình trụ.', 'Water from three cones fills the cylinder.'), text: q('Hình nón: Sxq = πrl và V = (1/3)πr²h.', 'Cone: lateral area = πrl and V = (1/3)πr²h.') },
          { svg: picTri, alt: q('Tam giác vuông r, h, l trong hình nón.', 'The right triangle r, h, l inside a cone.'), text: q('Trong hình nón, l là cạnh huyền nên l² = r² + h².', 'In a cone l is the hypotenuse, so l² = r² + h².') }
        ],
        links: [
          { lesson: 'm9-arc-length', note: q('Mặt xung quanh hình nón trải ra là hình quạt, nên dùng được công thức S = l · R/2 của hình quạt.', 'The side of a cone opens into a sector, so the sector formula S = l · R/2 works here.') },
          { lesson: 'm8-pyramids', note: q('Hình chóp đều cũng có thể tích bằng 1/3 diện tích đáy nhân chiều cao.', 'A regular pyramid also has a volume of 1/3 of the base area times the height.') },
          { lesson: 'm7-prisms', note: q('Hình lăng trụ đứng cũng có thể tích bằng diện tích đáy nhân chiều cao.', 'A right prism also has a volume of base area times height.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9cc-p1', type: 'mcq', kind: 'compute',
            figure: { svg: picTea, alt: q('Hộp trà hình trụ, đường kính đáy 10 cm, cao 12 cm.', 'A cylindrical tea tin, 10 cm across and 12 cm tall.') },
            prompt: q('Hộp trà hình trụ có đường kính đáy 10 cm, cao 12 cm. Diện tích xung quanh và thể tích của hộp lần lượt là bao nhiêu?',
              'A cylindrical tea tin is 10 cm in diameter and 12 cm tall. What are its lateral area and its volume, in that order?'),
            options: [
              { text: q('120π cm² và 300π cm³', '120π cm² and 300π cm³'), correct: true, feedback: q('Con đã đổi đường kính ra bán kính rồi thay vào cả hai công thức.', 'You changed the diameter to the radius and used it in both formulas.') },
              { text: q('60π cm² và 300π cm³', '60π cm² and 300π cm³'), feedback: q('Thể tích ổn. Diện tích xung quanh thì con mới lấy π · 5 · 12, chưa đủ một vòng quanh đáy.', 'The volume is fine. For the lateral area you used only π · 5 · 12, which is not a full turn around the base.') },
              { text: q('240π cm² và 1 200π cm³', '240π cm² and 1,200π cm³'), feedback: q('Cả hai số đều quá lớn vì con thay 10 cm vào chỗ của r.', 'Both numbers are too large because you put 10 cm in place of r.') },
              { text: q('120π cm² và 120π cm³', '120π cm² and 120π cm³'), feedback: q('Diện tích ổn. Ở thể tích, con đã nhân 2r thay vì bình phương r.', 'The area is fine. For the volume you used 2r instead of squaring r.') }
            ],
            explain: q('r = 10 : 2 = 5 cm. Sxq = 2π · 5 · 12 = 120π cm². V = π · 5² · 12 = 300π cm³.', 'r = 10 : 2 = 5 cm. Lateral area = 2π · 5 · 12 = 120π cm². V = π · 5² · 12 = 300π cm³.')
          },
          {
            id: 'm9cc-p2', type: 'mcq', kind: 'compute',
            figure: { svg: picHorn, alt: q('Hình nón có bán kính đáy 7 cm, đường sinh 25 cm.', 'A cone with base radius 7 cm and slant height 25 cm.') },
            prompt: q('Hình nón có bán kính đáy 7 cm, đường sinh 25 cm. Diện tích xung quanh và thể tích của hình nón lần lượt là bao nhiêu?',
              'A cone has base radius 7 cm and slant height 25 cm. What are its lateral area and its volume, in that order?'),
            options: [
              { text: q('175π cm² và 392π cm³', '175π cm² and 392π cm³'), correct: true, feedback: q('Diện tích dùng đường sinh, còn thể tích dùng chiều cao mà con phải tính thêm.', 'Area uses the slant height; volume uses the height, which you had to work out.') },
              { text: q('168π cm² và 392π cm³', '168π cm² and 392π cm³'), feedback: q('Thể tích ổn. Ở diện tích, con thử nhớ lại bán kính hình quạt khi trải mặt xung quanh ra.', 'The volume is fine. For the area, think of the radius of the sector when the side is laid flat.') },
              { text: q('175π cm² và 1 176π cm³', '175π cm² and 1,176π cm³'), feedback: q('Diện tích ổn. Thể tích con tính là của hình trụ cùng đáy, cùng chiều cao.', 'The area is fine. The volume you found belongs to a cylinder with the same base and height.') },
              { text: q('350π cm² và 392π cm³', '350π cm² and 392π cm³'), feedback: q('Thể tích ổn. Ở diện tích, con thừa số 2, có lẽ vì lẫn với hình trụ.', 'The volume is fine. The area has an extra 2, perhaps from the cylinder formula.') }
            ],
            explain: q('Sxq = π · 7 · 25 = 175π cm². Chiều cao h = √(25² − 7²) = 24 cm, nên V = (1/3)π · 7² · 24 = 392π cm³.', 'Lateral area = π · 7 · 25 = 175π cm². The height is h = √(25² − 7²) = 24 cm, so V = (1/3)π · 7² · 24 = 392π cm³.')
          },
          {
            id: 'm9cc-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picBases, alt: q('Hình chóp và hình nón cao bằng nhau; đáy hình chóp là hình vuông cạnh 10 cm, đáy hình nón là hình tròn đường kính 10 cm.', 'A pyramid and a cone of equal height; the pyramid’s base is a square of side 10 cm, the cone’s base is a circle 10 cm across.') },
            prompt: q('Hình chóp có đáy là hình vuông cạnh 10 cm. Hình nón có đáy đường kính 10 cm. Hai hình cao bằng nhau. So sánh thể tích thì thế nào?',
              'A pyramid has a square base of side 10 cm. A cone has a base of diameter 10 cm. They are equally tall. How do their volumes compare?'),
            options: [
              { text: q('Hình chóp có thể tích lớn hơn', 'The pyramid has the larger volume'), correct: true, feedback: q('Hai công thức giống nhau, chỉ khác diện tích đáy.', 'The two formulas are the same; only the base areas differ.') },
              { text: q('Hình nón có thể tích lớn hơn', 'The cone has the larger volume'), feedback: q('Con thử đặt hình tròn đáy lên hình vuông đáy xem bên nào thừa ra.', 'Try placing the round base on the square base and see which one sticks out.') },
              { text: q('Hai hình có thể tích bằng nhau', 'The two volumes are equal'), feedback: q('Cùng có 1/3, cùng chiều cao, nhưng cùng số 10 cm chưa chắc đã cùng diện tích đáy.', 'Both have 1/3 and the same height, but the same 10 cm does not mean the same base area.') },
              { text: q('Phải biết chiều cao mới so được', 'You need the height to compare'), feedback: q('Chiều cao nhân vào cả hai bên như nhau. Con so phần còn lại của hai công thức xem.', 'The height multiplies both sides equally. Compare the rest of the two formulas.') }
            ],
            explain: q('Cả hai có V = (1/3) · Sđáy · h. Đáy vuông rộng 10² = 100 cm², đáy tròn rộng π · 5² = 25π cm², chưa đến 79 cm².', 'Both have V = (1/3) · base · h. The square base is 10² = 100 cm², the round one is π · 5² = 25π cm², less than 79 cm².')
          },
          {
            id: 'm9cc-p4', type: 'mcq', kind: 'find-error',
            figure: { svg: picHat, alt: q('Chiếc nón lá hình nón, đường kính 40 cm, cao 21 cm.', 'A cone-shaped leaf hat, 40 cm across and 21 cm tall.') },
            prompt: q('Nón lá hình nón có đường kính 40 cm, cao 21 cm. Nga tính diện tích lá phủ kín một lớp mặt ngoài: r = 20 cm, S = π · 20 · 21 = 420π cm². Nga sai ở đâu?',
              'A cone-shaped leaf hat is 40 cm in diameter and 21 cm tall. Nga finds the area of one layer of leaves on the outside: r = 20 cm, S = π · 20 · 21 = 420π cm². What is the mistake?'),
            options: [
              { text: q('Dùng chiều cao ở chỗ của đường sinh', 'The height is used where the slant height belongs'), correct: true, feedback: q('Lá nằm dọc theo mặt nghiêng, nên phải tính theo đường sinh.', 'The leaves lie along the slope, so the slant height is needed.') },
              { text: q('Thiếu số 2, vì diện tích là 2 · π · 20 · 21', 'The 2 is missing: the area is 2 · π · 20 · 21'), feedback: q('Số 2 đó có ở hình trụ. Con nhớ lại công thức hình quạt khi trải chiếc nón ra.', 'That 2 belongs to a cylinder. Remember the sector you get when the hat is laid flat.') },
              { text: q('Phải giữ nguyên 40 cm, không được chia đôi', 'The 40 cm must be kept, not halved'), feedback: q('Công thức dùng bán kính, mà đề cho đường kính. Bước này Nga làm ổn.', 'The formula uses the radius and the diameter is given, so Nga’s halving is fine.') },
              { text: q('Phải cộng thêm diện tích hình tròn đáy nữa', 'The area of the base circle must be added too'), feedback: q('Chỗ đó để đội đầu vào, không có lá. Đề chỉ hỏi mặt ngoài.', 'That is where the head goes; there are no leaves. The question is only about the outside.') }
            ],
            explain: q('l = √(20² + 21²) = 29 cm, nên S = π · 20 · 29 = 580π cm². Lấy π ≈ 3,14 thì được khoảng 1 821 cm².', 'l = √(20² + 21²) = 29 cm, so S = π · 20 · 29 = 580π cm². With π ≈ 3.14 that is about 1,821 cm².')
          },
          {
            id: 'm9cc-p5', type: 'mcq', kind: 'what-if',
            figure: { svg: picGlass, alt: q('Cốc hẹp đường kính d có nước cao 18 cm; cốc rộng đường kính 2d còn rỗng.', 'A narrow glass of diameter d holds water 18 cm deep; a wide glass of diameter 2d is empty.') },
            prompt: q('Nước trong cốc hình trụ cao 18 cm. Nếu đổ hết sang một cốc hình trụ khác có đường kính gấp đôi thì mực nước cao bao nhiêu?',
              'The water in a cylindrical glass is 18 cm deep. If you pour it all into another cylindrical glass with twice the diameter, how deep is the water?'),
            options: [
              { text: q('4,5 cm', '4.5 cm'), correct: true, feedback: q('Lượng nước giữ nguyên, còn diện tích đáy lớn hơn nhiều.', 'The amount of water stays the same, but the base area is much larger.') },
              { text: q('9 cm', '9 cm'), feedback: q('Con đang chia theo đường kính. Nước trải theo cả diện tích đáy.', 'You divided according to the diameter. Water spreads over the whole base area.') },
              { text: q('18 cm', '18 cm'), feedback: q('Lượng nước thì như cũ, nhưng cốc rộng hơn nên nước phải trải ra.', 'The amount of water is the same, but the glass is wider, so the water spreads out.') },
              { text: q('2,25 cm', '2.25 cm'), feedback: q('Con đã chia cho 2³. Ở đây chỉ đáy to ra, còn chiều cao chính là số cần tìm.', 'You divided by 2³. Only the base is enlarged here; the height is what you are looking for.') }
            ],
            explain: q('Bán kính gấp 2 thì đáy πr² gấp 2² = 4 lần. Thể tích nước không đổi nên chiều cao còn 18 : 4 = 4,5 cm.', 'With twice the radius, the base πr² is 2² = 4 times as large. The volume stays the same, so the depth is 18 : 4 = 4.5 cm.')
          },
          {
            id: 'm9cc-p6', type: 'mcq', kind: 'explain',
            figure: { svg: picHats, alt: q('Hai hình quạt cùng bán kính, góc 90° và 216°. Bên dưới là mũ A nhọn, mũ B thấp và rộng.', 'Two sectors with the same radius, 90° and 216°. Below them, hat A is pointed; hat B is low and wide.') },
            prompt: q('Hai hình quạt giấy có cùng bán kính 20 cm. Quạt 90° cuộn thành mũ A, quạt 216° cuộn thành mũ B. Vì sao mũ A nhọn và cao hơn mũ B?',
              'Two paper sectors have the same radius, 20 cm. The 90° one is rolled into hat A, the 216° one into hat B. Why is hat A more pointed and taller than hat B?'),
            options: [
              { text: q('Cung ngắn hơn cho đáy nhỏ hơn, còn đường sinh hai mũ bằng nhau', 'Its shorter arc makes a smaller base, while both slant heights are equal'), correct: true, feedback: q('Cạnh huyền không đổi mà một cạnh góc vuông ngắn lại thì cạnh kia phải dài ra.', 'When the hypotenuse is fixed and one leg gets shorter, the other must get longer.') },
              { text: q('Hình quạt hẹp hơn thì khi cuộn lại đường sinh của mũ sẽ dài ra', 'A narrower sector makes the slant height longer when it is rolled'), feedback: q('Đường sinh là mép thẳng của hình quạt. Con so mép thẳng của hai hình quạt xem.', 'The slant height is the straight edge of the sector. Compare the straight edges of the two sectors.') },
              { text: q('Mũ ít giấy hơn phải cao lên để thể tích hai mũ vẫn bằng nhau', 'The hat with less paper must be taller to keep the two volumes equal'), feedback: q('Không có gì buộc hai mũ chứa bằng nhau. Con tìm xem thật ra độ dài nào bằng nhau.', 'Nothing forces the two hats to hold the same amount. Look for the length that really is equal.') }
            ],
            explain: q('Hai mũ đều có l = 20 cm. Từ 2πr bằng độ dài cung, mũ A có r = 5 cm, mũ B có r = 12 cm. Vì h² = l² − r² nên mũ A cao khoảng 19,4 cm, mũ B cao 16 cm.', 'Both hats have l = 20 cm. Since 2πr equals the arc length, hat A has r = 5 cm and hat B has r = 12 cm. As h² = l² − r², hat A is about 19.4 cm tall and hat B is 16 cm.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng thể tích và diện tích xung quanh để chọn nồi, ước lượng đống cát và gò thùng tôn.', 'Use volume and lateral area to choose a pot, size up a heap of sand and make metal drums.'),
        questions: [
          {
            id: 'm9cc-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picPot, alt: q('Năm chai nước, mỗi chai 1 lít, đặt cạnh một chiếc nồi hình trụ rỗng.', 'Five one-litre bottles of water next to an empty cylindrical pot.') },
            prompt: q('Con cần một nồi hình trụ chứa được 5 lít nước. Cửa hàng có bốn cỡ, số đo tính ở lòng nồi. Nồi nào nhỏ nhất mà vẫn đủ (lấy π ≈ 3,14)?',
              'You need a cylindrical pot that holds 5 litres of water. The shop has four sizes, measured inside. Which is the smallest one that is big enough (π ≈ 3.14)?'),
            options: [
              { text: q('Đường kính 22 cm, cao 14 cm', '22 cm across, 14 cm tall'), correct: true, feedback: q('Nồi này chứa khoảng 5,3 lít, vừa đủ mà không thừa nhiều.', 'It holds about 5.3 litres: enough, with little to spare.') },
              { text: q('Đường kính 20 cm, cao 15 cm', '20 cm across, 15 cm tall'), feedback: q('Nồi này cao nhất, nhưng con tính thử πr²h rồi so với 5 000 cm³.', 'It is the tallest, but work out πr²h and compare it with 5,000 cm³.') },
              { text: q('Đường kính 24 cm, cao 11 cm', '24 cm across, 11 cm tall'), feedback: q('Suýt soát lắm. Con tính kĩ xem có qua được 5 000 cm³ không.', 'It is very close. Work it out carefully and see whether it passes 5,000 cm³.') },
              { text: q('Đường kính 26 cm, cao 12 cm', '26 cm across, 12 cm tall'), feedback: q('Nồi này đủ chỗ, nhưng con xem còn cỡ nào nhỏ hơn mà vẫn đủ không.', 'It is big enough, but check whether a smaller size would also do.') }
            ],
            explain: q('Nồi 20 × 15 chứa 4 710 cm³, nồi 24 × 11 chứa khoảng 4 974 cm³, đều thiếu. Nồi 22 × 14 chứa 3,14 · 11² · 14 ≈ 5 319 cm³, còn nồi 26 × 12 tới khoảng 6 368 cm³.',
              'The 20 × 15 pot holds 4,710 cm³ and the 24 × 11 pot about 4,974 cm³: both too small. The 22 × 14 pot holds 3.14 · 11² · 14 ≈ 5,319 cm³, and the 26 × 12 pot about 6,368 cm³.')
          },
          {
            id: 'm9cc-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picSand, alt: q('Đống cát hình nón, đường kính chân 4 m, thước dây dọc sườn từ đỉnh xuống chân dài 2,5 m.', 'A cone-shaped heap of sand, 4 m across at the foot; the tape down its slope measures 2.5 m.') },
            prompt: q('Đống cát hình nón có đường kính chân 4 m. Thước dây kéo dọc sườn từ đỉnh xuống chân đo được 2,5 m. Bác thợ cần 8 m³ cát. Đống này đủ chưa (lấy π ≈ 3,14)?',
              'A cone-shaped heap of sand is 4 m across at the foot. A tape down its slope from top to foot reads 2.5 m. The builder needs 8 m³ of sand. Is this heap enough (π ≈ 3.14)?'),
            options: [
              { text: q('Chưa đủ, thiếu khoảng 1,7 m³', 'No, about 1.7 m³ short'), correct: true, feedback: q('Con đã tìm chiều cao trước rồi mới tính thể tích.', 'You found the height first and then the volume.') },
              { text: q('Đủ, thừa khoảng 2,5 m³', 'Yes, about 2.5 m³ left over'), feedback: q('Có thể con lấy 2,5 m làm chiều cao. Thước nằm dọc sườn, không đứng thẳng.', 'You may have used 2.5 m as the height. The tape lies along the slope, not straight up.') },
              { text: q('Đủ, thừa khoảng 10,8 m³', 'Yes, about 10.8 m³ left over'), feedback: q('Có thể con tính như hình trụ. Đống cát nhọn dần lên đỉnh.', 'You may have worked as if it were a cylinder. The heap narrows towards the top.') },
              { text: q('Chưa đủ, thiếu khoảng 4,9 m³', 'No, about 4.9 m³ short'), feedback: q('Có thể con quên bình phương bán kính khi tính diện tích đáy.', 'You may have forgotten to square the radius in the base area.') }
            ],
            explain: q('r = 2 m, h = √(2,5² − 2²) = 1,5 m. V ≈ (1/3) · 3,14 · 2² · 1,5 = 6,28 m³. Còn thiếu 8 − 6,28 = 1,72 m³.', 'r = 2 m and h = √(2.5² − 2²) = 1.5 m. V ≈ (1/3) · 3.14 · 2² · 1.5 = 6.28 m³. The builder is 8 − 6.28 = 1.72 m³ short.')
          },
          {
            id: 'm9cc-a3', type: 'open', kind: 'real-world',
            figure: { svg: picSheet, alt: q('Tấm tôn 40 cm × 120 cm gò thành một thùng, hoặc cắt đôi thành hai tấm 40 cm × 60 cm gò thành hai thùng nhỏ.', 'A 40 cm × 120 cm sheet makes one drum, or is cut into two 40 cm × 60 cm sheets for two small drums.') },
            prompt: q('Tấm tôn 40 cm × 120 cm gò thành mặt xung quanh thùng hình trụ cao 40 cm. Nên gò một thùng lớn, hay cắt đôi tấm tôn để gò hai thùng nhỏ cao 40 cm thì chứa được nhiều hơn? Giải thích.',
              'A 40 cm × 120 cm metal sheet is bent into the side of a drum 40 cm tall. Which holds more: one large drum, or two small drums 40 cm tall made by cutting the sheet in half? Explain.'),
            points: [
              q('Thùng lớn có chu vi đáy 120 cm, mỗi thùng nhỏ có chu vi đáy 60 cm.', 'The large drum has a base circumference of 120 cm, each small one 60 cm.'),
              q('Chu vi bằng một nửa nên bán kính thùng nhỏ cũng bằng một nửa, diện tích đáy chỉ bằng 1/4.', 'Half the circumference means half the radius, so the base area is only 1/4.'),
              q('Mỗi thùng nhỏ chứa bằng 1/4 thùng lớn, hai thùng chứa bằng một nửa, nên gò một thùng lớn.', 'Each small drum holds 1/4 of the large one and two hold half of it, so make one large drum.')
            ],
            model: q('Gọi bán kính thùng lớn là r. Chu vi đáy thùng nhỏ bằng một nửa nên bán kính là r/2. Hai loại cao bằng nhau, mà π(r/2)² = πr²/4, nên mỗi thùng nhỏ chứa bằng 1/4 thùng lớn. Hai thùng nhỏ gộp lại chứa bằng 2/4, tức là một nửa. Vậy nên gò một thùng lớn, chứa được gấp đôi.',
              'Let the large drum have radius r. A small drum has half the circumference, so its radius is r/2. The heights are equal and π(r/2)² = πr²/4, so each small drum holds 1/4 of the large one. Two of them hold 2/4, that is, half. So make one large drum: it holds twice as much.'),
            explain: q('Hai cách dùng cùng một tấm tôn nên tổng diện tích xung quanh bằng nhau, nhưng thể tích khác nhau vì phụ thuộc vào r².', 'Both ways use the same sheet, so the total lateral area is the same, but the volumes differ because they depend on r².')
          }
        ],
        mission: q('Con lấy một lon nước hình trụ, đo đường kính và chiều cao rồi tính thể tích ra cm³ (1 cm³ = 1 ml). So với số ml in trên vỏ lon. Hai số lệch nhau thì con thử đoán vì sao.',
          'Take a drink can, measure its diameter and height, and work out its volume in cm³ (1 cm³ = 1 ml). Compare it with the ml printed on the can. If the two numbers differ, try to guess why.')
      },

      review: {
        cards: [
          { id: 'r-cc-cyl', front: q('Công thức diện tích xung quanh và thể tích hình trụ bán kính r, cao h?', 'Lateral area and volume of a cylinder (r, h)?'), back: q('Sxq = 2πrh và V = πr²h.', 'S_lat = 2πrh and V = πr²h.'), figure: { svg: picCylNet, alt: q('Mặt xung quanh hình trụ trải ra thành hình chữ nhật.', 'The side of a cylinder opened into a rectangle.') } },
          { id: 'r-cc-cone', front: q('Công thức diện tích xung quanh và thể tích hình nón (r, h, l)?', 'Lateral area and volume of a cone (r, h, l)?'), back: q('Sxq = πrl và V = (1/3)πr²h.', 'S_lat = πrl and V = (1/3)πr²h.'), figure: { svg: picConeNet, alt: q('Mặt xung quanh hình nón trải ra thành hình quạt.', 'The side of a cone opened into a sector.') } },
          { id: 'r-cc-slant', front: q('Đường sinh l của hình nón liên hệ gì với bán kính r và chiều cao h?', 'How does cone slant height l relate to r and h?'), back: q('l² = r² + h² (l = √(r² + h²)), nên l luôn lớn hơn cả r và h.', 'l² = r² + h², so l always exceeds both r and h.'), figure: { svg: picTri, alt: q('Tam giác vuông r, h, l trong hình nón.', 'The right triangle r, h, l inside a cone.') } },
          { id: 'r-cc-ratio', front: q('Tỉ số thể tích của hình nón và hình trụ cùng bán kính đáy, cùng chiều cao?', 'Volume ratio of a cone to a cylinder with equal r and h?'), back: q('V nón : V trụ = 1 : 3.', 'V_cone : V_cylinder = 1 : 3.'), figure: { svg: picPour, alt: q('Nước trong ba hình nón rót vừa đầy hình trụ.', 'Water from three cones fills the cylinder.') } },
          { id: 'r-cc-connect', front: q('Hình nón giống hình chóp đều ở điểm nào khi tính thể tích?', 'How is a cone’s volume formula like a regular pyramid’s?'), back: q('Cả hai đều bằng (1/3) · Sđáy · h.', 'Both equal (1/3) · Base area · h.'), figure: { svg: picPyrCone, alt: q('Hình chóp và hình nón cao bằng nhau.', 'A pyramid and a cone of equal height.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
