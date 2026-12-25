/* m9-trig-ratios — Tỉ số lượng giác của góc nhọn
 * (Toán 9 tập một, Chương IV Bài 11, Kết nối tri thức; trang 67–74, 79–81).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * v2: every figure has one scale for both axes (angles are exact) and is measured in m9-trig-ratios.test.js.
 * Wheelchair ramps (m9tr-a1): slope (height / horizontal length) not greater than 1/12, that is about 4.8°.
 *   - Bộ Xây dựng, QCVN 10:2024/BXD "Xây dựng công trình đảm bảo tiếp cận sử dụng", clause 2.2.3, page 10 (also 2.2.4: handrails on both
 *     sides; clear width at least 1 200 mm; hard, non-slip surface). Issued with Thông tư 06/2024/TT-BXD of 01/08/2024.
 *     https://thanhtra.laichau.gov.vn/Files/ttt/Users/140/2024/Thang8/TT-06-BXD-trang-2.pdf (read 2026-12-25)
 *   - The former QCVN 10:2014/BXD, clause 2.2.2, has the same limit 1/12.
 *     https://caselaw.vn/van-ban-phap-luat/249296-quy-chuan-ky-thuat-quoc-gia-qcvn-10-2014-bxd-ve-xay-dung-cong-trinh-dam-bao-nguoi-khuyet-tat-tiep-can-su-dung (read 2026-12-25)
 *   The school book speaks of "less than 6°" (tan 6° ≈ 0.105 > 1/12); m9tr-a1 gives the limit in its prompt and the explain has one short note.
 * The 30° slide of m9tr-a2 is invented and the prompt says so ("giả sử").
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, RAD = Math.PI / 180;
  var INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c', AMBER = '#92400e', GREEN = '#166534', GREY = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(r2(x), r2(y), vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + ' stroke-linecap="round"/>';
  }
  function poly(p, fill, color, cls) { return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + p.map(function (a) { return r2(a[0]) + ',' + r2(a[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function arc(x, y, r, a0, a1, color) { return '<path d="' + S.arcPath(r2(x), r2(y), r, a0, a1) + '" fill="none" stroke="' + (color || AMBER) + '" stroke-width="3"/>'; }
  /** Square mark at a right angle whose sides go right/left (sx) and down/up (sy). */
  function square(x, y, sx, sy) { return '<path d="M' + r2(x + 13 * sx) + ',' + r2(y) + ' v' + 13 * sy + ' h' + -13 * sx + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }
  function deg(up, run) { return Math.atan2(up, run) / RAD; }

  /* Hook: a road that rises 10 for every 100 across (true slope), and the sign. */
  var picHook = card(poly([[86, 24], [150, 134], [22, 134]], '#fde047', '#dc2626') + same(86, 118, '10%', INK, 'middle', 21) +
    line(30, 206, 380, 206, GREY, 2.5, 'flat', true) + line(30, 206, 380, 171, INK, 7, 'road') +
    '<g transform="translate(262 172) rotate(-5.71)"><rect x="-34" y="-20" width="68" height="17" rx="5" fill="#2563eb"/><path d="M-20,-20 L-12,-34 H12 L22,-20 Z" fill="#93c5fd" stroke="#2563eb" stroke-width="3"/><circle cx="-19" cy="0" r="7" fill="#0f172a"/><circle cx="19" cy="0" r="7" fill="#0f172a"/></g>' +
    lab(205, 236, 'góc dốc = ?', 'slope angle = ?', RED), 266);

  /* Chain 1: names of the sides seen from α. */
  var picSides = card(poly([[56, 172], [256, 172], [256, 42]], '#eff6ff', '#94a3b8', 'tri') + square(256, 172, -1, -1) + line(56, 172, 256, 42, BLUE, 6) + line(56, 172, 256, 172, GREEN, 6) + line(256, 172, 256, 42, RED, 6) + arc(56, 172, 34, 0, deg(130, 200)) +
    same(42, 180, 'α', AMBER, 'end') + lab(158, 200, 'cạnh kề', 'adjacent', GREEN) + lab(270, 108, 'cạnh đối', 'opposite', RED, 'start') + lab(150, 60, 'cạnh huyền', 'hypotenuse', BLUE, 'end'), 240);

  /* Chain 2: 2–5 inside 4–10, same corner α, 28 units for 1. */
  var picNested = card(poly([[44, 150], [324, 150], [324, 38]], '#dbeafe', '#1d4ed8', 'big') + poly([[44, 150], [184, 150], [184, 94]], '#bbf7d0', '#166534', 'small') + square(324, 150, -1, -1) + square(184, 150, -1, -1) + arc(44, 150, 40, 0, deg(2, 5)) +
    same(30, 158, 'α', AMBER, 'end') + same(198, 130, '2', GREEN, 'start') + same(338, 102, '4', BLUE, 'start') + same(114, 178, '5', GREEN) + line(44, 190, 324, 190, BLUE, 2.5) + line(44, 184, 44, 196, BLUE, 2.5) + line(324, 184, 324, 196, BLUE, 2.5) + same(184, 216, '10', BLUE) + same(122, 48, '2/5 = 4/10', INK), 234);

  /* One ratio on one small triangle: the two sides it uses are thick. */
  function mini(x, y, f, vi, en) {
    var A = [x, y], B = [x + 120, y], C = [x + 120, y - 78], side = { opp: [B, C, RED], adj: [A, B, GREEN], hyp: [A, C, BLUE] }, use = { sin: ['opp', 'hyp'], cos: ['adj', 'hyp'], tan: ['opp', 'adj'], cot: ['adj', 'opp'] }[f];
    return poly([A, B, C], '#ffffff', '#94a3b8') + use.map(function (k) { var s = side[k]; return line(s[0][0], s[0][1], s[1][0], s[1][1], s[2], 7, f + '-' + k); }).join('') + arc(x, y, 26, 0, deg(78, 120)) + same(x - 12, y + 6, 'α', AMBER, 'end') +
      same(x + 58, y + 32, f + ' α', INK) + lab(x + 58, y + 60, '= ' + vi, '= ' + en, INK);
  }
  var picSinCos = card(mini(48, 102, 'sin', 'đối/huyền', 'opp/hyp') + mini(244, 102, 'cos', 'kề/huyền', 'adj/hyp'), 196);
  var picTanCot = card(mini(48, 102, 'tan', 'đối/kề', 'opp/adj') + mini(244, 102, 'cot', 'kề/đối', 'adj/opp'), 196);
  var picFour = card(mini(48, 102, 'sin', 'đối/huyền', 'opp/hyp') + mini(244, 102, 'cos', 'kề/huyền', 'adj/hyp') + mini(48, 296, 'tan', 'đối/kề', 'opp/adj') + mini(244, 296, 'cot', 'kề/đối', 'adj/opp'), 390);

  /* Half a square; half an equilateral triangle (side 2, 80 units for 1). */
  var pic45 = card('<rect x="44" y="40" width="110" height="110" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5"/>' + poly([[44, 150], [154, 150], [154, 40]], '#dcfce7', GREEN, 'half45') + square(154, 150, -1, -1) + arc(44, 150, 30, 0, 45) +
    same(86, 142, '45°', AMBER, 'start', 21) + same(99, 178, '1', GREEN) + same(168, 104, '1', RED, 'start') + same(84, 84, '√2', BLUE, 'end') +
    same(200, 76, 'sin 45° = √2/2', INK, 'start', 21) + same(200, 110, 'cos 45° = √2/2', INK, 'start', 21) + same(200, 144, 'tan 45° = 1', INK, 'start', 21), 194);
  var H60 = 160 * Math.sin(60 * RAD);
  var pic60 = card(line(110, 178, 190, 178, '#94a3b8', 2.5, '', true) + line(190, 178, 110, 178 - H60, '#94a3b8', 2.5, '', true) + poly([[30, 178], [110, 178], [110, 178 - H60]], '#dcfce7', GREEN, 'half60') + square(110, 178, -1, -1) +
    arc(30, 178, 22, 0, 60) + arc(110, 178 - H60, 34, -120, -90) + same(82, 60, '30°', AMBER, 'end') + same(20, 206, '60°', AMBER, 'start') + same(90, 206, '1', INK) + same(56, 112, '2', BLUE, 'end') + same(119, 134, '√3', RED, 'start') +
    same(204, 62, 'sin 30° = 1/2', INK, 'start', 21) + same(204, 92, 'cos 30° = √3/2', INK, 'start', 21) + same(204, 122, 'sin 60° = √3/2', INK, 'start', 21) + same(204, 152, 'tan 60° = √3', INK, 'start', 21), 220);

  /* Two complementary angles share one triangle; the thick leg is opposite α and next to β. */
  var picComp = card(poly([[42, 170], [172, 170], [172, 60]], '#eff6ff', '#94a3b8', 'comp') + line(172, 170, 172, 60, RED, 7) + square(172, 170, -1, -1) + arc(42, 170, 32, 0, deg(110, 130)) + arc(172, 60, 28, 180 + deg(110, 130), 270, '#7c3aed') +
    same(28, 178, 'α', AMBER, 'end') + same(172, 44, 'β', '#6d28d9') + same(200, 80, 'α + β = 90°', INK, 'start') + same(200, 124, 'sin α = cos β', INK, 'start') + same(200, 160, 'tan α = cot β', INK, 'start'), 194);

  /* Calculator: from the ratio back to the angle. */
  var picCalc = card('<rect x="50" y="12" width="300" height="196" rx="16" fill="#334155"/><rect x="66" y="28" width="268" height="112" rx="6" fill="#dcfce7"/>' + same(80, 54, 'D', RED, 'start') + lab(320, 54, 'tan⁻¹(0,1)', 'tan⁻¹(0.1)', INK, 'end') + lab(320, 106, '5,71°', '5.71°', INK, 'end') +
    [0, 1].map(function (r) { return [0, 1, 2, 3, 4].map(function (c) { return '<rect x="' + (70 + c * 53) + '" y="' + (152 + r * 26) + '" width="44" height="18" rx="4" fill="#e2e8f0"/>'; }).join(''); }).join(''), 220);

  /* Values of the special angles. */
  var picTable = (function () {
    var rows = [['α', '30°', '45°', '60°'], ['sin α', '1/2', '√2/2', '√3/2'], ['cos α', '√3/2', '√2/2', '1/2'], ['tan α', '√3/3', '1', '√3'], ['cot α', '√3', '1', '√3/3']], X = [62, 158, 246, 334];
    return card('<rect x="12" y="12" width="376" height="42" fill="#dbeafe"/>' + rows.map(function (r, i) { return r.map(function (t, k) { return same(X[k], 42 + i * 42, t, i && k ? INK : BLUE); }).join('') + (i ? line(12, 12 + i * 42, 388, 12 + i * 42, '#cbd5e1', 1.5) : ''); }).join(''), 232);
  })();

  /* w1: sides 8, 15, 17 (16 units for 1), hypotenuse at the bottom. p4: right angle at B. */
  var kx = 64 + 64 / 17 * 16, ky = 164 - 120 / 17 * 16;
  var picHkl = card(poly([[kx, ky], [336, 164], [64, 164]], '#eff6ff', '#1d4ed8', 'hkl') + '<g transform="translate(' + r2(kx) + ' ' + r2(ky) + ') rotate(' + r2(deg(8, 15)) + ')"><path d="M13,0 v13 h-13" fill="none" stroke="' + INK + '" stroke-width="2"/></g>' + arc(336, 164, 44, 180 - deg(8, 15), 180) +
    same(50, 172, 'H', INK, 'end') + same(kx, ky - 12, 'K', INK) + same(350, 172, 'L', INK, 'start') + same(80, 104, '8', BLUE, 'end') + same(246, 92, '15', BLUE, 'start') + same(200, 192, '17', BLUE), 208);
  var picAbc = card(poly([[260, 36], [260, 168], [161, 168]], '#eff6ff', '#1d4ed8', 'abc') + square(260, 168, -1, -1) + arc(161, 168, 30, 0, deg(12, 9)) +
    same(147, 176, 'A', INK, 'end') + same(274, 176, 'B', INK, 'start') + same(274, 44, 'C', INK, 'start') + same(210, 196, '9', BLUE) + same(274, 112, '12', BLUE, 'start') + same(194, 98, '15', BLUE, 'end'), 212);

  /* p5: a crane arm at 20°, about to be lifted. */
  var bx = 96 + 230 * Math.cos(20 * RAD), by = 168 - 230 * Math.sin(20 * RAD);
  var picCrane = card(line(14, 206, 386, 206, GREY) + '<rect x="40" y="170" width="106" height="24" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><rect x="44" y="142" width="34" height="28" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="2"/><circle cx="62" cy="196" r="10" fill="#0f172a"/><circle cx="124" cy="196" r="10" fill="#0f172a"/>' +
    line(96, 168, 340, 168, GREY, 2, 'level', true) + line(96, 168, bx, by, '#c2410c', 8, 'arm') + arc(96, 168, 62, 0, 20) + same(170, 161, '20°', AMBER, 'start', 21) + line(bx, by, bx, by + 42, INK, 2) + '<rect x="' + r2(bx - 12) + '" y="' + r2(by + 42) + '" width="24" height="20" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' +
    '<path d="' + S.arcPath(96, 168, 170, 30, 66) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="8 6"/>' + S.arrow(178, 20, 160, 11, BLUE, 4), 220);

  /* p6: y = 0.5x, 42 units for 1 on both axes, with the point (6; 3). */
  var picLine = card(line(24, 176, 386, 176, INK, 2.5) + line(50, 206, 50, 14, INK, 2.5) + S.arrow(370, 176, 388, 176, INK, 2.5) + S.arrow(50, 30, 50, 12, INK, 2.5) + line(50 - 6, 176 + 3, 50 + 316, 176 - 158, BLUE, 4, 'graph') +
    line(302, 176, 302, 50, RED, 2.5, 'drop', true) + square(302, 176, -1, -1) + '<circle cx="302" cy="50" r="6" fill="' + BLUE + '"/>' + arc(50, 176, 54, 0, deg(1, 2)) + same(118, 168, 'α', AMBER, 'start') +
    same(36, 202, 'O', INK, 'end') + same(376, 204, 'x', INK) + same(36, 32, 'y', INK, 'end') + same(302, 204, '6', INK) + same(316, 122, '3', RED, 'start') + lab(146, 58, 'y = 0,5x', 'y = 0.5x', BLUE, 'middle'), 222);

  /* a1: 0.3 m up over 3 m across, 86 units for 1 m. */
  var picRamp = card('<rect x="314" y="34" width="46" height="92" fill="#fde68a" stroke="#92400e" stroke-width="3"/><circle cx="352" cy="84" r="4" fill="#92400e"/>' + '<rect x="298" y="126.2" width="90" height="25.8" fill="#cbd5e1"/>' + line(14, 152, 386, 152, GREY) + poly([[40, 152], [298, 152], [298, 126.2]], '#e2e8f0', '#475569', 'ramp') +
    line(40, 152, 298, 152, BLUE, 5, 'run') + line(298, 152, 298, 126.2, RED, 6, 'rise') + '<circle cx="112" cy="126" r="17" fill="none" stroke="' + INK + '" stroke-width="4"/><path d="M96,80 V108 H124 L132,132" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    same(28, 140, 'α', AMBER, 'end') + same(169, 182, '3 m', BLUE) + lab(330, 182, '0,3 m', '0.3 m', RED), 214);

  /* a2: a slide at 30°, 225 units long. */
  var sx = 78 + 225 * Math.cos(30 * RAD), sy = 172 - 112.5;
  var picSlide = card(line(14, 172, 386, 172, GREY) + line(sx, 172, sx, sy, AMBER, 6, 'post') + line(sx + 26, 172, sx + 26, sy, AMBER, 6) + [1, 2, 3, 4].map(function (i) { return line(sx, sy + i * 23, sx + 26, sy + i * 23, AMBER, 4); }).join('') + line(sx, sy, sx + 26, sy, AMBER, 6) + line(78, 172, sx, sy, '#dc2626', 8, 'slide') +
    '<circle cx="' + r2(sx + 13) + '" cy="' + r2(sy - 32) + '" r="9" fill="#fbbf24" stroke="' + INK + '" stroke-width="2"/>' + line(sx + 13, sy - 22, sx + 13, sy - 6, BLUE, 7) + arc(78, 172, 46, 0, 30) + same(134, 164, '30°', AMBER, 'start') +
    lab(150, 92, 'máng trượt', 'slide', '#b91c1c', 'end') + same(sx + 40, 124, '?', AMBER, 'start'), 192);

  /* a3: three steps, 17 cm up and 28 cm across, 2.2 units for 1 cm. Mission: a board on books. */
  var st = 28 * 2.2, sr = 17 * 2.2, sX = 116, sY = 176;
  var picStairs = card(line(14, sY, 386, sY, GREY) + poly([[sX, sY], [sX, sY - sr], [sX + st, sY - sr], [sX + st, sY - 2 * sr], [sX + 2 * st, sY - 2 * sr], [sX + 2 * st, sY - 3 * sr], [sX + 4 * st, sY - 3 * sr], [sX + 4 * st, sY]], '#e2e8f0', '#475569', 'stairs') + line(sX, sY, sX + 3 * st, sY - 3 * sr, RED, 3, 'nose', true) +
    same(sX - 14, sY - sr / 2 + 8, '17 cm', BLUE, 'end') + same(sX + 3 * st, sY - 3 * sr - 34, '28 cm', BLUE) + S.arrow(sX + 2.5 * st, sY - 3 * sr - 14, sX + 2 * st + 3, sY - 3 * sr - 14, BLUE, 3) + S.arrow(sX + 2.5 * st, sY - 3 * sr - 14, sX + 3 * st - 3, sY - 3 * sr - 14, BLUE, 3), 196);
  var picBoard = card(line(14, 164, 386, 164, GREY) + [0, 1, 2].map(function (i) { return '<rect x="' + (258 + 4 * i) + '" y="' + (142 - 22 * i) + '" width="104" height="22" rx="3" fill="' + ['#93c5fd', '#fca5a5', '#86efac'][i] + '" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + line(62, 164, 266, 96, '#b45309', 8, 'board') + arc(62, 164, 50, 0, deg(68, 204)) +
    same(48, 152, 'α', AMBER, 'end') + lab(160, 194, 'đo bề ngang', 'measure across', GREEN) + lab(262, 60, 'đo chiều cao', 'measure the height', RED), 228);

  KL.registerLesson({
    id: 'm9-trig-ratios',
    version: 2,
    minutes: 35,
    summary: q('Biển báo ghi dốc 10%, vậy góc dốc là bao nhiêu độ? Tỉ số hai cạnh của tam giác vuông cho con biết điều đó.',
      'A road sign says 10%. How many degrees is that? The ratio of two sides of a right triangle tells you.'),

    terms: [
      { vi: 'sin α (sin góc nhọn)', en: 'sine (sin α)', note: q('tỉ số giữa cạnh đối và cạnh huyền; luôn có 0 < sin α < 1', 'ratio of the opposite side to the hypotenuse; always 0 < sin α < 1') },
      { vi: 'cos α (côsin góc nhọn)', en: 'cosine (cos α)', note: q('tỉ số giữa cạnh kề và cạnh huyền; luôn có 0 < cos α < 1', 'ratio of the adjacent side to the hypotenuse; always 0 < cos α < 1') },
      { vi: 'tan α (tang góc nhọn)', en: 'tangent (tan α)', note: q('tỉ số giữa cạnh đối và cạnh kề', 'ratio of the opposite side to the adjacent side') },
      { vi: 'cot α (côtang góc nhọn)', en: 'cotangent (cot α)', note: q('tỉ số giữa cạnh kề và cạnh đối; cot α = 1 / tan α', 'ratio of the adjacent side to the opposite side; cot α = 1 / tan α') },
      { vi: 'hai góc phụ nhau', en: 'complementary angles', note: q('hai góc có tổng bằng 90°, như hai góc nhọn của một tam giác vuông', 'two angles that add up to 90°, like the two acute angles of a right triangle') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tỉ số lượng giác', en: 'Trigonometric ratios' }, url: 'https://www.youtube.com/watch?v=hFI8wkqMXCo' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Tỉ số lượng giác góc nhọn', en: 'Ratios of an acute angle' }, url: 'https://www.youtube.com/watch?v=KAazDN0Xmr0' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Sin, cos, tan, cot', en: 'Sin, cos, tan, cot' }, url: 'https://www.youtube.com/watch?v=9MMkBkWVveo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Trigonometric ratios SOH CAH TOA (tiếng Anh)', 'Trigonometric ratios SOH CAH TOA (English)'), url: search('trigonometric ratios sine cosine tangent right triangle') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Special right triangles 30-60-90 and 45-45-90 (tiếng Anh)', 'Special right triangles 30-60-90 and 45-45-90 (English)'), url: search('special right triangles 30 60 90 45 45 90 trig ratios') }
    ],

    steps: {
      hook: {
        scenario: q('Xe sắp lên đèo. Biển báo ghi dốc 10%, tức là cứ đi ngang 100 m thì lên cao 10 m.',
          'The car is about to climb a pass. The sign says 10%: for every 100 m across, the road rises 10 m.'),
        figure: { svg: picHook, alt: q('Biển báo dốc 10% và con đường đi lên, góc dốc chưa biết.', 'A 10% slope sign and a road going up; the slope angle is unknown.') },
        prompt: q('Con đoán xem mặt đường nghiêng khoảng bao nhiêu độ?', 'About how many degrees do you think the road is tilted?'),
        options: [{ text: q('Khoảng 10°', 'About 10°') }, { text: q('Khoảng 6°', 'About 6°') }, { text: q('Khoảng 20°', 'About 20°') }],
        answer: 1,
        reveal: q('Góc dốc chỉ khoảng 5,7°. Số 10% là tỉ số của hai cạnh, không phải số độ. Nhưng biết tỉ số ấy là tìm được góc, và bài này cho con biết cách tìm.',
          'The angle is only about 5.7°. 10% is a ratio of two sides, not a number of degrees. But once you know that ratio you can find the angle, and this lesson shows how.')
      },

      explore: {
        intro: q('Nhìn từ góc α, cạnh đối nằm trước mặt, cạnh kề nằm sát bên, cạnh huyền dài nhất. Con đoán trước rồi kết quả mới hiện ra. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'Seen from angle α, the opposite side is in front of you, the adjacent side is right beside you, and the hypotenuse is the longest. Guess first, then the result appears. Only your first guess counts.'),
        widget: 'm9-trig-ratios/scale-triangle',
        tasks: [
          { id: 'scale-same', auto: true, text: q('Ở trò Đổi cỡ hình, đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'In Change the size, guess right the first time in 4 different questions.') },
          { id: 'pick-angle', auto: true, text: q('Mở trò Tìm góc, đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Find the angle and guess right the first time in 4 different questions.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao tỉ số chỉ phụ thuộc vào góc', 'Why the ratio depends only on the angle'),
            items: [
              { svg: picSides, alt: q('Tam giác vuông có góc α; cạnh kề nằm sát góc α, cạnh đối ở phía trước mặt, cạnh huyền đối diện góc vuông.', 'A right triangle with angle α: the adjacent side touches α, the opposite side faces it, the hypotenuse faces the right angle.'),
                text: q('Con đứng ở góc α mà gọi tên cạnh. Đổi sang góc nhọn kia thì cạnh đối và cạnh kề đổi chỗ.', 'Stand at angle α to name the sides. Move to the other acute angle and opposite and adjacent swap.') },
              { svg: picNested, alt: q('Tam giác vuông nhỏ cạnh 2 và 5 nằm trong tam giác vuông lớn cạnh 4 và 10, chung góc α.', 'A small right triangle with legs 2 and 5 inside a large one with legs 4 and 10, sharing angle α.'),
                text: q('Hai tam giác vuông có chung góc α thì đồng dạng, nên tỉ số hai cạnh của chúng bằng nhau.', 'Two right triangles with the same angle α are similar, so their side ratios are equal.') },
              { svg: picSinCos, alt: q('Hai tam giác vuông: sin dùng cạnh đối và cạnh huyền, cos dùng cạnh kề và cạnh huyền.', 'Two right triangles: sin uses the opposite side and the hypotenuse, cos the adjacent side and the hypotenuse.'),
                text: q('sin và cos đều chia cho cạnh huyền. Cạnh huyền dài nhất nên hai số này luôn nhỏ hơn 1.', 'sin and cos both divide by the hypotenuse. It is the longest side, so they are always less than 1.') },
              { svg: picTanCot, alt: q('Hai tam giác vuông: tan là cạnh đối chia cạnh kề, cot là cạnh kề chia cạnh đối.', 'Two right triangles: tan is opposite over adjacent, cot is adjacent over opposite.'),
                text: q('tan và cot chỉ dùng hai cạnh góc vuông. Lật ngược tan thì được cot, nên cot α = 1/tan α.', 'tan and cot use only the two legs. Turn tan upside down and you get cot, so cot α = 1/tan α.') }
            ]
          },
          {
            type: 'chain',
            title: q('Các góc hay gặp và cách tìm góc', 'Common angles and finding an angle'),
            items: [
              { svg: pic45, alt: q('Nửa hình vuông cạnh 1 có góc 45° và cạnh huyền √2.', 'Half of a square of side 1, with a 45° angle and hypotenuse √2.'),
                text: q('Cắt chéo hình vuông cạnh 1 thì được góc 45°. Theo Pythagore, cạnh huyền là √2.', 'Cut a square of side 1 along its diagonal and you get 45°. By Pythagoras the hypotenuse is √2.') },
              { svg: pic60, alt: q('Nửa tam giác đều cạnh 2 có góc 30° và 60°, hai cạnh góc vuông là 1 và √3.', 'Half of an equilateral triangle of side 2, with angles 30° and 60° and legs 1 and √3.'),
                text: q('Cắt đôi tam giác đều cạnh 2 thì được góc 30° và 60°. Hai cạnh góc vuông là 1 và √3.', 'Cut an equilateral triangle of side 2 in half and you get 30° and 60°. The legs are 1 and √3.') },
              { svg: picComp, alt: q('Tam giác vuông có hai góc nhọn α và β; cạnh tô đậm đối diện α và nằm kề β.', 'A right triangle with acute angles α and β; the bold leg is opposite α and next to β.'),
                text: q('Cạnh tô đậm đối diện góc α nhưng lại kề góc β. Vì thế sin góc này bằng cos góc phụ với nó.', 'The bold leg is opposite α but next to β. So the sine of an angle is the cosine of its complement.') },
              { svg: picCalc, alt: q('Máy tính ở chế độ D, bấm tan⁻¹(0,1) ra 5,71°.', 'A calculator in D mode showing tan⁻¹(0.1) = 5.71°.'),
                text: q('Biết tỉ số, con bấm SHIFT rồi tan để tìm lại góc. Dốc 10% có góc 5,71°, tức khoảng 5°43′.', 'Knowing the ratio, press SHIFT then tan to get the angle back. A 10% slope is 5.71°, or about 5°43′.') }
            ]
          },
          { type: 'callout', kind: 'myth',
            text: q('“Góc gấp đôi thì sin cũng gấp đôi.” Không phải. sin 30° = 0,5 nhưng sin 60° chỉ khoảng 0,87.', '“Double the angle and the sine doubles.” No. sin 30° = 0.5, but sin 60° is only about 0.87.') },
          { type: 'callout', kind: 'myth',
            text: q('“tan cũng luôn nhỏ hơn 1.” Khi góc lớn hơn 45°, cạnh đối dài hơn cạnh kề nên tan lớn hơn 1.', '“tan is always less than 1 too.” Above 45° the opposite side is longer than the adjacent side, so tan is more than 1.') },
          { type: 'callout', kind: 'tip',
            text: q('Trước khi tính, con bấm thử tan 45. Máy phải ra 1. Ra số khác thì con đổi máy về chế độ độ, chữ D hoặc DEG.', 'Before you start, try tan 45. It must give 1. If not, switch the calculator to degrees: D or DEG.') },
          {
            type: 'check',
            question: {
              id: 'm9tr-w1', type: 'mcq', kind: 'explain',
              figure: { svg: picHkl, alt: q('Tam giác HKL vuông tại K, cạnh HL nằm ngang ở dưới, góc L được đánh dấu. HK = 8, KL = 15, HL = 17.', 'Triangle HKL, right-angled at K, with HL flat at the bottom and angle L marked. HK = 8, KL = 15, HL = 17.') },
              prompt: q('Tam giác HKL vuông tại K. sin L bằng bao nhiêu?', 'Triangle HKL has its right angle at K. What is sin L?'),
              options: [
                { text: q('8/17', '8/17'), correct: true, feedback: q('HK nằm trước mặt góc L, còn HL đối diện góc vuông.', 'HK faces angle L, and HL faces the right angle.') },
                { text: q('15/17', '15/17'), feedback: q('Con đặt ngón tay vào góc L. Cạnh dài 15 có chạm vào ngón tay không?', 'Put your finger on angle L. Does the side of length 15 touch it?') },
                { text: q('8/15', '8/15'), feedback: q('Hai cạnh này là hai cạnh góc vuông. sin có dùng cả hai không?', 'These are the two legs. Does sin use both of them?') },
                { text: q('17/8', '17/8'), feedback: q('Số này lớn hơn 1. sin của góc nhọn có thể lớn hơn 1 không?', 'This is more than 1. Can the sine of an acute angle be more than 1?') }
              ],
              explain: q('Từ góc L nhìn sang, cạnh đối là HK = 8. Cạnh huyền HL = 17 đối diện góc vuông K, dù nó đang nằm ngang. Vậy sin L = 8/17.', 'From angle L, the opposite side is HK = 8. The hypotenuse HL = 17 faces the right angle K, even though it lies flat. So sin L = 8/17.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picFour, alt: q('Bốn tam giác vuông, mỗi hình tô đậm hai cạnh dùng cho sin, cos, tan, cot.', 'Four right triangles, each with the two sides used for sin, cos, tan and cot in bold.') },
        keyPoints: [
          { svg: picNested, alt: q('Hai tam giác vuông chung góc α có cùng tỉ số.', 'Two right triangles sharing angle α have the same ratio.'), text: q('Cùng góc nhọn thì cùng tỉ số, dù tam giác to hay nhỏ.', 'Same acute angle, same ratios, whatever the size of the triangle.') },
          { svg: picTable, alt: q('Bảng sin, cos, tan, cot của 30°, 45° và 60°.', 'Table of sin, cos, tan and cot of 30°, 45° and 60°.'), text: q('Nhớ hình nửa vuông, nửa tam giác đều là dựng lại được bảng này.', 'Remember the half square and half equilateral triangle to rebuild this table.') },
          { svg: picComp, alt: q('Hai góc phụ nhau trong một tam giác vuông.', 'Two complementary angles in one right triangle.'), text: q('Hai góc phụ nhau: sin đổi thành cos, tan đổi thành cot.', 'Complementary angles: sin turns into cos, tan turns into cot.') }
        ],
        links: [
          { lesson: 'm8-similar-right', note: q('Ở lớp 8 con đã biết hai tam giác vuông có chung một góc nhọn thì đồng dạng. Tỉ số lượng giác dựa vào điều đó.', 'In Grade 8 you learned that right triangles sharing an acute angle are similar. Trig ratios rest on that.') },
          { lesson: 'm8-pythagoras', note: q('Khi còn thiếu một cạnh, con dùng định lí Pythagore tìm cạnh ấy rồi mới lập tỉ số.', 'When a side is missing, find it with Pythagoras before you write the ratio.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9tr-p1', type: 'mcq', kind: 'explain',
            prompt: q('Máy tính của Mai hỏng phím sin, các phím khác vẫn tốt. Mai cần sin 28°. Mai bấm gì thì ra đúng số ấy?', 'The sin key on Mai’s calculator is broken; the others work. Mai needs sin 28°. What can Mai press to get exactly that number?'),
            options: [
              { text: q('cos 62°', 'cos 62°'), correct: true, feedback: q('28° và 62° là hai góc nhọn của cùng một tam giác vuông.', '28° and 62° are the two acute angles of one right triangle.') },
              { text: q('cos 28°', 'cos 28°'), feedback: q('Ở góc 28°, cos dùng cạnh kề. Mai cần cạnh đối cơ mà.', 'At 28°, cos uses the adjacent side. Mai needs the opposite side.') },
              { text: q('tan 62°', 'tan 62°'), feedback: q('62° lớn hơn 45° nên tan 62° lớn hơn 1. sin 28° có như vậy không?', '62° is above 45°, so tan 62° is more than 1. Is sin 28° like that?') },
              { text: q('1/cos 28°', '1/cos 28°'), feedback: q('cos 28° nhỏ hơn 1, nên lấy 1 chia cho nó được số lớn hơn 1.', 'cos 28° is less than 1, so 1 divided by it is more than 1.') }
            ],
            explain: q('Tam giác vuông có một góc 28° thì góc nhọn kia là 90° − 28° = 62°. Cạnh đối của góc 28° chính là cạnh kề của góc 62°, nên sin 28° = cos 62°.', 'If one acute angle of a right triangle is 28°, the other is 90° − 28° = 62°. The side opposite 28° is the side next to 62°, so sin 28° = cos 62°.')
          },
          {
            id: 'm9tr-p2', type: 'mcq', kind: 'compute',
            prompt: q('Tam giác DEF vuông tại D có DE = 7 cm, DF = 24 cm. cos E bằng bao nhiêu?', 'Triangle DEF is right-angled at D, with DE = 7 cm and DF = 24 cm. What is cos E?'),
            options: [
              { text: q('7/25', '7/25'), correct: true, feedback: q('Con đã tìm cạnh huyền trước rồi mới lập tỉ số.', 'You found the hypotenuse first, then wrote the ratio.') },
              { text: q('24/25', '24/25'), feedback: q('Cạnh huyền thì đúng rồi. Con xem lại DF có chạm vào góc E không.', 'The hypotenuse is right. Check whether DF touches angle E.') },
              { text: q('7/24', '7/24'), feedback: q('Con chia hai cạnh góc vuông cho nhau. cos cần thêm một cạnh nữa.', 'You divided one leg by the other. cos needs a different side.') },
              { text: q('7/31', '7/31'), feedback: q('Con lấy 7 + 24 làm cạnh huyền. Đi thẳng từ E tới F có dài bằng đi vòng qua D không?', 'You used 7 + 24 as the hypotenuse. Is going straight from E to F as long as going round by D?') }
            ],
            explain: q('EF = √(7² + 24²) = √625 = 25 cm. Cạnh kề góc E là DE = 7 cm, nên cos E = 7/25.', 'EF = √(7² + 24²) = √625 = 25 cm. The side next to angle E is DE = 7 cm, so cos E = 7/25.')
          },
          {
            id: 'm9tr-p3', type: 'mcq', kind: 'compute',
            prompt: q('Không bấm máy, con tính sin 30° · cos 60° + tan 45°. Kết quả là bao nhiêu?', 'Without a calculator, work out sin 30° · cos 60° + tan 45°. What is the result?'),
            options: [
              { text: q('5/4', '5/4'), correct: true, feedback: q('Con nhớ đúng cả ba giá trị và nhân trước, cộng sau.', 'You had all three values right and multiplied before adding.') },
              { text: q('2', '2'), feedback: q('Con đã cộng cả ba số. Dấu giữa sin 30° và cos 60° là dấu nhân.', 'You added all three. The sign between sin 30° and cos 60° is times.') },
              { text: q('1 + √3/4', '1 + √3/4'), feedback: q('Con lấy cos 60° = √3/2. Ở góc 60° của nửa tam giác đều, cạnh kề dài hay ngắn?', 'You took cos 60° = √3/2. In half an equilateral triangle, is the side next to 60° the long leg or the short one?') },
              { text: q('3/4', '3/4'), feedback: q('Con lấy tan 45° = 1/2. Trong nửa hình vuông, hai cạnh góc vuông thế nào với nhau?', 'You took tan 45° = 1/2. In half a square, how do the two legs compare?') }
            ],
            explain: q('sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1. Vậy 1/2 · 1/2 + 1 = 1/4 + 1 = 5/4.', 'sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1. So 1/2 · 1/2 + 1 = 1/4 + 1 = 5/4.')
          },
          {
            id: 'm9tr-p4', type: 'mcq', kind: 'find-error',
            figure: { svg: picAbc, alt: q('Tam giác ABC vuông tại B, AB = 9, BC = 12, AC = 15, góc A được đánh dấu.', 'Triangle ABC, right-angled at B, with AB = 9, BC = 12, AC = 15 and angle A marked.') },
            prompt: q('Tam giác ABC vuông tại B. Minh viết tan A = BC/AC = 12/15. Minh sai ở đâu?', 'Triangle ABC is right-angled at B. Minh writes tan A = BC/AC = 12/15. Where is the mistake?'),
            options: [
              { text: q('Minh nhầm cạnh huyền là cạnh kề', 'Minh took the hypotenuse for the adjacent side'), correct: true, feedback: q('AC cũng chạm vào góc A, nhưng nó đối diện góc vuông.', 'AC touches angle A too, but it faces the right angle.') },
              { text: q('Minh nhầm cạnh kề là cạnh đối', 'Minh took the adjacent side for the opposite side'), feedback: q('Tử số của Minh là BC. Con đứng ở A xem BC có ở trước mặt không.', 'The top of Minh’s fraction is BC. Stand at A: is BC in front of you?') },
              { text: q('Minh viết ngược tử và mẫu của tan', 'Minh wrote the fraction for tan upside down'), feedback: q('Con thử lật lại thành 15/12. Đó có phải là hai cạnh góc vuông chia nhau không?', 'Try turning it over: 15/12. Is that one leg divided by the other?') }
            ],
            explain: q('Có hai cạnh chạm vào góc A là AB và AC. AC đối diện góc vuông nên là cạnh huyền, cạnh kề là AB. Vậy tan A = BC/AB = 12/9 = 4/3. Tỉ số 12/15 là sin A.', 'Two sides touch angle A: AB and AC. AC faces the right angle, so it is the hypotenuse and AB is the adjacent side. So tan A = BC/AB = 12/9 = 4/3. The ratio 12/15 is sin A.')
          },
          {
            id: 'm9tr-p5', type: 'mcq', kind: 'what-if',
            figure: { svg: picCrane, alt: q('Xe cẩu có cần nghiêng 20° so với phương ngang, mũi tên chỉ cần sắp được nâng lên.', 'A crane with its arm at 20° to the horizontal; an arrow shows that the arm is about to be lifted.') },
            prompt: q('Cần cẩu dài không đổi, đang nghiêng 20° thì được nâng dần lên 70°. sin và cos của góc nghiêng thay đổi thế nào?', 'A crane arm of fixed length is lifted slowly from 20° to 70°. How do sin and cos of its angle change?'),
            options: [
              { text: q('sin tăng, cos giảm', 'sin grows, cos shrinks'), correct: true, feedback: q('Đầu cần lên cao hơn và tiến lại gần xe hơn.', 'The tip gets higher and closer to the truck.') },
              { text: q('sin và cos đều tăng', 'sin and cos both grow'), feedback: q('Cần càng dựng đứng thì đầu cần ra xa hay lại gần xe?', 'As the arm gets steeper, does its tip move away from the truck or towards it?') },
              { text: q('sin giảm, cos tăng', 'sin shrinks, cos grows'), feedback: q('Con nhìn đầu cần xem nó lên cao hay hạ xuống khi góc lớn dần.', 'Look at the tip of the arm: does it go up or down as the angle grows?') }
            ],
            explain: q('Cạnh huyền là chiếc cần, dài không đổi. Góc lớn lên thì cạnh đối dài ra nên sin tăng, còn cạnh kề ngắn lại nên cos giảm.', 'The hypotenuse is the arm, and its length is fixed. As the angle grows the opposite side gets longer, so sin grows, and the adjacent side gets shorter, so cos shrinks.')
          },
          {
            id: 'm9tr-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picLine, alt: q('Đường thẳng y = 0,5x qua gốc O và điểm có hoành độ 6, tung độ 3, tạo với trục Ox góc nhọn α.', 'The line y = 0.5x through O and the point with x = 6 and y = 3, making an acute angle α with the x-axis.') },
            prompt: q('Lớp 8 gọi 0,5 là hệ số góc của đường thẳng y = 0,5x. Đường thẳng này tạo với trục Ox góc α. Câu nào đúng?', 'In Grade 8 you called 0.5 the slope of the line y = 0.5x. The line makes angle α with the x-axis. Which is true?'),
            options: [
              { text: q('Hệ số góc 0,5 bằng tan α', 'The slope 0.5 equals tan α'), correct: true, feedback: q('Tung độ là cạnh đối, hoành độ là cạnh kề của góc α.', 'The y-value is the opposite side and the x-value is the adjacent side of α.') },
              { text: q('Hệ số góc 0,5 bằng sin α', 'The slope 0.5 equals sin α'), feedback: q('Muốn có sin thì phải chia cho đoạn chéo từ O tới điểm ấy. Đoạn đó có dài 6 không?', 'For sin you divide by the slanted length from O to the point. Is that length 6?') },
              { text: q('Hệ số góc 0,5 bằng cos α', 'The slope 0.5 equals cos α'), feedback: q('cos lấy cạnh kề, tức đoạn nằm ngang, làm tử số. Ở đây 3 là đoạn nào?', 'cos puts the adjacent side, the flat one, on top. Which side is 3 here?') }
            ],
            explain: q('Điểm trên đường thẳng có hoành độ 6 thì tung độ là 3. Trong tam giác vuông, 3 là cạnh đối, 6 là cạnh kề của α, nên tan α = 3/6 = 0,5. Hệ số góc càng lớn thì đường thẳng càng dốc.', 'The point with x = 6 has y = 3. In the right triangle, 3 is opposite α and 6 is next to it, so tan α = 3/6 = 0.5. The greater the slope, the steeper the line.')
          }
        ]
      },

      apply: {
        intro: q('Ngoài đời ít khi có thước đo góc đủ lớn. Con đo hai cạnh, lập tỉ số rồi tìm ra góc.', 'In real life you rarely have a big enough protractor. Measure two sides, write a ratio and find the angle.'),
        figure: { svg: picBoard, alt: q('Tấm ván kê lên chồng sách tạo với mặt bàn góc α; cần đo bề ngang và chiều cao.', 'A board resting on a pile of books makes angle α with the table; measure across and measure the height.') },
        mission: q('Kê một tấm bìa cứng lên chồng sách để làm dốc. Con đo chiều cao và bề ngang, tính tan rồi bấm SHIFT tan tìm góc. Thêm một quyển sách nữa, con đoán góc mới trước rồi mới tính.', 'Lean stiff card on a pile of books to make a ramp. Measure the height and the distance across, work out tan, then press SHIFT tan to get the angle. Add one more book and guess the new angle before you calculate it.'),
        questions: [
          {
            id: 'm9tr-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picRamp, alt: q('Dốc cho xe lăn dẫn lên thềm nhà cao 0,3 m, bề ngang của dốc là 3 m.', 'A wheelchair ramp up to a doorstep 0.3 m high; the ramp is 3 m across.') },
            prompt: q('Quy chuẩn xây dựng yêu cầu dốc cho xe lăn có tan α không quá 1/12. Thềm nhà cao 0,3 m, thợ định làm dốc với bề ngang 3 m. Con nhận xét thế nào?', 'Building rules say a wheelchair ramp must have tan α of at most 1/12. The doorstep is 0.3 m high and the builder plans a ramp 3 m across. What do you say?'),
            options: [
              { text: q('Chưa đạt, phải kéo ngang thêm 0,6 m', 'It fails; it must go 0.6 m further across'), correct: true, feedback: q('Con đã tìm bề ngang cần có rồi mới so với 3 m.', 'You found the distance needed, then compared it with 3 m.') },
              { text: q('Đạt rồi, vì 1/10 còn nhỏ hơn 1/12', 'It passes, since 1/10 is less than 1/12'), feedback: q('Chia một cái bánh cho 10 người và cho 12 người, phần nào to hơn?', 'Share one cake among 10 people, then among 12. Which share is bigger?') },
              { text: q('Chưa đạt, phải kéo ngang thêm 2 m', 'It fails; it must go 2 m further across'), feedback: q('Con lấy 12 − 10. Hai số ấy là số lần chiều cao, chưa phải số mét.', 'You took 12 − 10. Those count how many heights, not metres.') }
            ],
            explain: q('tan α = 0,3/3 = 1/10, lớn hơn 1/12 nên dốc quá. Bề ngang phải từ 0,3 · 12 = 3,6 m, khi đó góc dốc khoảng 4,8°. Dốc thật còn phải đủ rộng, không trơn và có tay vịn. Sách học của con có thể ghi góc dưới 6°, quy chuẩn hiện nay chặt hơn.', 'tan α = 0.3/3 = 1/10, which is more than 1/12, so it is too steep. It needs at least 0.3 · 12 = 3.6 m across, giving about 4.8°. A real ramp must also be wide enough, non-slip and have handrails. Your school book may say under 6°; the current rules are stricter.')
          },
          {
            id: 'm9tr-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picSlide, alt: q('Cầu trượt có máng trượt thẳng, nghiêng 30° so với mặt đất.', 'A playground slide with a straight chute at 30° to the ground.') },
            prompt: q('Giả sử sân chơi cần cầu trượt nghiêng đúng 30° so với mặt đất. Con đặt mua cái nào?', 'Suppose a playground needs a slide at exactly 30° to the ground. Which one do you order?'),
            options: [
              { text: q('Cao 1 m, máng dài 3 m', '1 m high, chute 3 m long'), feedback: q('30° đúng là một phần ba góc vuông, nhưng tỉ số hai cạnh không chia đều theo góc.', '30° is a third of a right angle, but the ratio of the sides does not follow the angle like that.') },
              { text: q('Cao 2 m, máng dài 3 m', '2 m high, chute 3 m long'), feedback: q('Tỉ số ở đây là 2/3, khoảng 0,67. Con so với sin 45°, khoảng 0,71, xem góc này gần góc nào.', 'The ratio here is 2/3, about 0.67. Compare it with sin 45°, about 0.71. Which angle is it close to?') },
              { text: q('Cao 1,5 m, máng dài 3 m', '1.5 m high, chute 3 m long'), correct: true, feedback: q('Chiều cao là cạnh đối, máng trượt là cạnh huyền.', 'The height is the opposite side and the chute is the hypotenuse.') },
              { text: q('Cao 3 m, máng dài 1,5 m', '3 m high, chute 1.5 m long'), feedback: q('Máng là cạnh huyền. Nó có thể ngắn hơn chiều cao không?', 'The chute is the hypotenuse. Can it be shorter than the height?') }
            ],
            explain: q('Biết cạnh đối và cạnh huyền thì dùng sin. sin 30° = 1/2 nên chiều cao phải bằng nửa máng trượt, và 1,5 là nửa của 3.', 'With the opposite side and the hypotenuse, use sin. sin 30° = 1/2, so the height must be half the chute, and 1.5 is half of 3.')
          },
          {
            id: 'm9tr-a3', type: 'open', kind: 'real-world',
            figure: { svg: picStairs, alt: q('Cầu thang có bậc cao 17 cm, mặt bậc rộng 28 cm; đường nét đứt chạy chéo theo các bậc.', 'Stairs with steps 17 cm high and 28 cm deep; a dashed line runs along the steps.') },
            prompt: q('Con muốn biết cầu thang dốc bao nhiêu độ mà không có thước đo góc. Mỗi bậc cao 17 cm, mặt bậc rộng 28 cm. Con chọn tỉ số nào, vì sao, rồi tìm góc ra sao?', 'You want to know how steep some stairs are, but you have no protractor. Each step is 17 cm high and 28 cm deep. Which ratio do you choose, why, and how do you get the angle?'),
            points: [
              q('Một bậc cho tam giác vuông có cạnh đối 17 cm và cạnh kề 28 cm', 'One step gives a right triangle with opposite side 17 cm and adjacent side 28 cm'),
              q('Đã biết hai cạnh góc vuông nên dùng tan (hoặc cot), không cần cạnh huyền', 'The two legs are known, so use tan (or cot); the hypotenuse is not needed'),
              q('tan α = 17/28 ≈ 0,607, bấm SHIFT tan được α ≈ 31°', 'tan α = 17/28 ≈ 0.607, and SHIFT tan gives α ≈ 31°')
            ],
            model: q('Mỗi bậc là một tam giác vuông. Góc dốc α có cạnh đối là chiều cao bậc 17 cm, cạnh kề là mặt bậc 28 cm. Biết hai cạnh góc vuông nên con dùng tan α = 17/28 ≈ 0,607, rồi bấm SHIFT tan được khoảng 31°. Cả cầu thang cũng dốc như một bậc, vì các tam giác đồng dạng.', 'Each step is a right triangle. The slope angle α has the 17 cm height opposite it and the 28 cm depth next to it. Both legs are known, so use tan α = 17/28 ≈ 0.607. Then SHIFT tan gives about 31°. The whole staircase is as steep as one step, because the triangles are similar.'),
            explain: q('Con gọi tên hai cạnh đã biết trước, rồi mới chọn tỉ số có đúng hai cạnh ấy.', 'Name the two sides you know first, then choose the ratio that uses exactly those two.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-def', front: q('Nêu định nghĩa sin, cos, tan, cot của góc nhọn α trong tam giác vuông.', 'Define sin, cos, tan, and cot of an acute angle α.'), back: q('sin α = đối/huyền; cos α = kề/huyền; tan α = đối/kề; cot α = kề/đối = 1/tan α.', 'sin = opp/hyp; cos = adj/hyp; tan = opp/adj; cot = adj/opp = 1/tan.'), figure: { svg: picFour, alt: q('Bốn tỉ số trên bốn tam giác vuông.', 'The four ratios on four right triangles.') } },
          { id: 'r-bounds', front: q('Vì sao với mọi góc nhọn α ta luôn có 0 < sin α < 1 và 0 < cos α < 1?', 'Why are sin α and cos α always between 0 and 1 for acute α?'), back: q('Vì mọi cạnh đều dương và cạnh góc vuông luôn ngắn hơn cạnh huyền.', 'Because side lengths are positive and each leg is strictly shorter than the hypotenuse.'), figure: { svg: picSides, alt: q('Tam giác vuông có cạnh đối, cạnh kề và cạnh huyền.', 'A right triangle with its opposite side, adjacent side and hypotenuse.') } },
          { id: 'r-30', front: q('Giá trị sin, cos, tan, cot của góc 30° là bao nhiêu?', 'What are sin, cos, tan, and cot of 30°?'), back: q('sin 30° = 1/2; cos 30° = √3/2; tan 30° = √3/3; cot 30° = √3.', 'sin 30° = 1/2; cos 30° = √3/2; tan 30° = √3/3; cot 30° = √3.'), figure: { svg: pic60, alt: q('Nửa tam giác đều cạnh 2.', 'Half of an equilateral triangle of side 2.') } },
          { id: 'r-45', front: q('Giá trị sin, cos, tan, cot của góc 45° là bao nhiêu?', 'What are sin, cos, tan, and cot of 45°?'), back: q('sin 45° = cos 45° = √2/2; tan 45° = cot 45° = 1.', 'sin 45° = cos 45° = √2/2; tan 45° = cot 45° = 1.'), figure: { svg: pic45, alt: q('Nửa hình vuông cạnh 1.', 'Half of a square of side 1.') } },
          { id: 'r-comp', front: q('Liên hệ giữa tỉ số lượng giác của hai góc phụ nhau α + β = 90°?', 'How do trig ratios of complementary angles α + β = 90° relate?'), back: q('sin α = cos β, cos α = sin β, tan α = cot β, cot α = tan β.', 'sin α = cos β, cos α = sin β, tan α = cot β, cot α = tan β.'), figure: { svg: picComp, alt: q('Cạnh tô đậm đối diện α và nằm kề β.', 'The bold leg is opposite α and next to β.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
