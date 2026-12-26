/* p6-sun-solar-system — Mặt Trời, Hệ Mặt Trời và Ngân Hà
 * (KHTN 6, Chương X Bài 52, 54, 55, Kết nối tri thức; trang 179–182, 187–192).
 * Đối chiếu CT GDPT 2018 môn KHTN 6; vị trí Hệ Mặt Trời trong Ngân Hà (~26 000 năm ánh sáng từ tâm, đường kính ~100 000 năm ánh sáng; SGK ghi "gần rìa") đối chiếu NASA Imagine the Universe (https://imagine.gsfc.nasa.gov/science/featured_science/milkyway/) và NASA Science Galactic Center (https://science.nasa.gov/asset/roman/galactic-center/); chu kì tự quay Kim tinh (~243 ngày Trái Đất, ngược chiều) đối chiếu NASA Space Place (https://spaceplace.nasa.gov/all-about-venus/) và NASA Venus Lithograph (https://www.nasa.gov/wp-content/uploads/2009/12/venus_lithograph.pdf), truy cập 2026-12-25.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * More facts checked on 2026-12-25:
 * - Distances, years and turns of the planets: https://nssdc.gsfc.nasa.gov/planetary/factsheet/ and planet_table_ratio.html next to it. Mercury turns
 *   once in 1,407.6 h = 58.6 days (the textbook writes 58.9), Venus in 243 days, the Earth in 23.9 h (the lesson says "about 24"), Mars in 24.6 h.
 *   Neptune is 30.18 times as far as the Earth there; the textbook writes 30.07 AU; the lesson uses 30.
 * - The band in the sky is the disc seen from inside (https://imagine.gsfc.nasa.gov/science/objects/milkyway1.html). NASA pages give 100 to
 *   200 billion stars (also https://spaceplace.nasa.gov/other-solar-systems/en/), so the lesson says "hundreds of billions" like the textbook.
 * - w2 is our own sum: 100,000 light years : 60 AU (width of the orbit of Neptune) is about 100 million; 5 cm x 100 million = 5,000 km.
 * - Sunlight on the Earth is about 900 times as bright as on Neptune, where noon looks like dim twilight
 *   (https://science.nasa.gov/neptune/neptune-facts/). Our own sum: still hundreds of times as bright as moonlight here.
 * - Eye safety: https://science.nasa.gov/eclipses/safety/. The space station shines by reflected sunlight: https://www.nasa.gov/spot-the-station/.
 * - A plate tilted to face the pole of the sky gives even marks of 15 degrees an hour (https://en.wikipedia.org/wiki/Sundial, equatorial dial).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  function arrow(x1, y1, x2, y2, col) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    function p(t) { return r1(x2 - 12 * Math.cos(a + t)) + ' ' + r1(y2 - 12 * Math.sin(a + t)); }
    return curve('M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + ' M ' + p(0.6) + ' L ' + x2 + ' ' + y2 + ' L ' + p(-0.6), col || MUTED, 3.5);
  }
  function at(x, y, k) { return function (a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  function rays(x, y, a, b, n, col) { var d = ''; for (var i = 0; i < n; i++) { var t = i * 2 * Math.PI / n; d += 'M ' + r1(x + a * Math.cos(t)) + ' ' + r1(y + a * Math.sin(t)) + ' L ' + r1(x + b * Math.cos(t)) + ' ' + r1(y + b * Math.sin(t)) + ' '; } return curve(d, col || '#f59e0b', 3); }
  function sun(x, y, r) { return rays(x, y, r * 1.3, r * 1.75, 8) + dot(x, y, r, '#fde047', '#d97706', 2); }
  function person(x, y, k, col) { return dot(x, y - 50 * k, 9 * k, '#fcd9b6', LINE, 1.5) + box(x - 9 * k, y - 41 * k, 18 * k, 22 * k, col || '#60a5fa', LINE, 4) + seg(x - 5 * k, y - 18 * k, x - 5 * k, y, LINE, 5 * k) + seg(x + 5 * k, y - 18 * k, x + 5 * k, y, LINE, 5 * k); }
  var NIGHT = '#1e3a5f';
  function sky(x, y, w, h) { return box(x, y, w, h, NIGHT, null, 10); }
  function stars(list, r) { return list.map(function (p) { return dot(p[0], p[1], r || 2, '#ffffff'); }).join(''); }
  /* Night side of a ball: the half turned away from the Sun. side 1 = right half. */
  function shade(x, y, r, side) { return '<path d="M ' + r1(x) + ' ' + r1(y - r) + ' A ' + r + ' ' + r + ' 0 0 ' + (side > 0 ? 1 : 0) + ' ' + r1(x) + ' ' + r1(y + r) + ' Z" fill="#0f172a" fill-opacity="0.72"/>'; }
  function globe(x, y, r) { var p = at(x, y, r / 40); return dot(x, y, r, '#7dd3fc', '#0369a1', 2) + blob('M ' + p(-28, -20) + ' Q ' + p(-12, -36) + ' ' + p(2, -26) + ' Q ' + p(8, -12) + ' ' + p(-8, -6) + ' Q ' + p(-14, 10) + ' ' + p(-22, 4) + ' Q ' + p(-34, -4) + ' ' + p(-28, -20) + ' Z', '#4ade80', GREEN, 1.5) + blob('M ' + p(6, 6) + ' Q ' + p(22, -2) + ' ' + p(28, 8) + ' Q ' + p(24, 26) + ' ' + p(10, 30) + ' Q ' + p(2, 18) + ' ' + p(6, 6) + ' Z', '#4ade80', GREEN, 1.5); }
  function orbit(x, y, rx, ry, col) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="none" stroke="' + (col || '#94a3b8') + '" stroke-width="2" stroke-dasharray="5 5"/>'; }
  function head(x, y, a, col) { var t = a * Math.PI / 180, f = function (d, l) { return r1(x + l * Math.cos(t + d)) + ' ' + r1(y + l * Math.sin(t + d)); }; return blob('M ' + r1(x) + ' ' + r1(y) + ' L ' + f(2.6, 13) + ' L ' + f(-2.6, 13) + ' Z', col || RED, col || RED, 1); }
  function moonBall(x, y, r) { return dot(x, y, r, '#e2e8f0', '#64748b', 2) + dot(x - r * 0.3, y - r * 0.2, r * 0.22, '#94a3b8') + dot(x + r * 0.3, y + r * 0.3, r * 0.17, '#94a3b8'); }
  function saturn(x, y, r) { return dot(x, y, r, '#fcd9a0', '#a16207', 2) + oval(x, y, r * 1.8, r * 0.45, 'none', '#a16207', 3); }
  var BODY = { mercury: [6, '#a8a29e'], venus: [9, '#fde68a'], earth: [10, '#38bdf8'], mars: [8, '#f87171'], jupiter: [18, '#fdba74'], saturn: [12, '#fcd9a0'], uranus: [12, '#a5f3fc'], neptune: [12, '#6366f1'] };
  /* Sizes only show small and large; they are not to scale. */
  function planet(id, x, y) { var b = BODY[id]; return '<g data-planet="' + id + '">' + (id === 'saturn' ? saturn(x, y, b[0]) : dot(x, y, b[0], b[1], LINE, 1.5) + (id === 'jupiter' ? seg(x - 16, y - 6, x + 16, y - 6, '#b45309', 2.5) + seg(x - 16, y + 6, x + 16, y + 6, '#b45309', 2.5) : '')) + '</g>'; }
  var LINEUP = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

  function picHook() { return svgWrap(194, box(8, 8, 384, 118, '#e0f2fe', null, 10) + '<path d="M 50 122 Q 200 -40 350 122" fill="none" stroke="#d97706" stroke-width="3" stroke-dasharray="7 6"/>' + sun(50, 104, 13) + sun(200, 41, 13) + sun(350, 104, 13) + box(8, 124, 384, 12, '#65a30d') + box(180, 96, 40, 28, '#fde68a', LINE, 2) + blob('M 172 98 L 200 78 L 228 98 Z', '#ef4444', LINE, 2) + T(50, 160, 'Đông', 'East') + T(350, 160, 'Tây', 'West')); }
  function picSpin() { return svgWrap(212, seg(180, 14, 220, 194, LINE, 4) + globe(200, 104, 68) + '<path d="M 108 98 Q 150 150 280 118" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' + head(292, 113, -20) + T(50, 100, 'Tây', 'West') + T(346, 100, 'Đông', 'East')); }
  /* Seen from above the North Pole: the Earth turns counter-clockwise, so whoever stands at the top is just coming into the light. */
  function picRise() { return svgWrap(216, sun(42, 112, 24) + arrow(86, 112, 126, 112) + dot(250, 134, 64, '#7dd3fc', '#0369a1', 2) + shade(250, 134, 64, 1) + person(250, 70, 0.9) + arrow(228, 40, 178, 40) + T(140, 42, 'Đông', 'East') + '<path d="M 338 146 Q 334 76 290 52" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' + head(281, 48, 205)); }
  function picStar() { return svgWrap(170, sky(8, 8, 384, 154) + stars([[40, 40], [90, 126], [330, 34], [366, 110], [290, 140], [60, 84], [130, 30]]) + '<g data-body="star">' + sun(200, 85, 36) + '</g>'); }
  function picPlanet() { return svgWrap(170, sun(70, 86, 30) + orbit(70, 86, 220, 66) + '<g data-body="planet">' + dot(290, 86, 24, '#fdba74', LINE, 2) + shade(290, 86, 24, 1) + '</g>' + arrow(136, 86, 246, 86)); }
  function picMoon() { return svgWrap(170, orbit(200, 86, 140, 62) + globe(200, 86, 34) + '<g data-body="moon">' + moonBall(322, 56, 13) + '</g>'); }
  function lineup(y) { var s = '', xs = [82, 108, 136, 164, 204, 256, 306, 346]; LINEUP.forEach(function (id, i) { s += planet(id, xs[i], y); }); return s; }
  function picEight() { return svgWrap(130, '<path d="M 8 14 A 52 52 0 0 1 8 116 Z" fill="#fde047" stroke="#d97706" stroke-width="2"/>' + seg(62, 65, 386, 65, '#cbd5e1', 2) + lineup(65)); }
  function comet(x, y, k) { return blob('M ' + r1(x) + ' ' + r1(y - 8 * k) + ' L ' + r1(x + 70 * k) + ' ' + r1(y - 26 * k) + ' L ' + r1(x + 8 * k) + ' ' + r1(y + 6 * k) + ' Z', '#bae6fd') + dot(x, y, 9 * k, '#f8fafc', '#64748b', 1.5); }
  function picNatural() { return svgWrap(180, sky(8, 8, 384, 106) + sun(56, 61, 20) + dot(176, 61, 21, '#fdba74', LINE, 2) + comet(296, 68, 1) + T(56, 146, 'Sao', 'Star') + T(176, 146, 'Hành tinh', 'Planet') + T(318, 146, 'Sao chổi', 'Comet')); }
  function picAU() { return svgWrap(188, sun(56, 60, 22) + globe(346, 60, 17) + seg(108, 60, 320, 60, INK, 3) + head(106, 60, 180, INK) + head(322, 60, 0, INK) + T(210, 40, '1 AU') + T(206, 98, '150 triệu km', '150 million km') + T(66, 154, 'Mặt Trời', 'Sun') + T(334, 154, 'Trái Đất', 'Earth')); }
  function skies(list, a, b) { return sky(8, 8, 188, 116) + sky(204, 8, 188, 116) + stars(list, 3) + stars(list.map(function (p) { return [p[0] + 196, p[1]]; }), 3) + dot(a[0], a[1], 6, '#f87171', '#ffffff', 1.5) + dot(b[0] + 196, b[1], 6, '#f87171', '#ffffff', 1.5); }
  function picShift() { return svgWrap(188, skies([[36, 40], [72, 28], [112, 46], [152, 30], [60, 98], [168, 88]], [58, 66], [128, 72]) + T(102, 152, 'Tối nay', 'Tonight') + T(298, 152, 'Tháng sau', 'Next month')); }
  /* Many dots along two winding lanes: a disc of stars seen from above. */
  function picGalaxy() { var s = sky(8, 8, 384, 184), i, t, r; for (i = 0; i < 420; i++) { r = 10 + i * 0.19; t = Math.log(r / 8) * 2.4 + (i % 2) * Math.PI + ((i * 37 % 21) - 10) * 0.055; s += dot(200 + r * 1.95 * Math.cos(t), 100 + r * 0.95 * Math.sin(t), 0.9 + (i % 4) * 0.35, i % 5 ? '#e0f2fe' : '#fde68a'); } return svgWrap(200, s + oval(200, 100, 24, 14, '#fef3c7')); }
  /* The disc from the side: 3 px = 1,000 light years; the Sun 26 of them from the middle. */
  function disc(cx, cy) { return oval(cx, cy, 150, 9, '#bfdbfe', '#60a5fa', 1.5) + oval(cx, cy, 34, 20, '#fde68a', '#f59e0b', 1.5); }
  function picPlace() { return svgWrap(204, sky(8, 8, 384, 122) + disc(200, 66) + '<circle class="here" cx="278" cy="66" r="6" fill="#ef4444" stroke="#ffffff" stroke-width="2"/>' + seg(278, 78, 278, 128, '#ffffff', 3) + seg(278, 130, 278, 144, INK, 3) + T(278, 170, 'Mặt Trời', 'Sun')); }
  function tableRows(rows, xL, xR) { var s = ''; rows.forEach(function (r, j) { if (j) s += seg(10, 4 + j * 58, 390, 4 + j * 58, '#94a3b8', 2); s += T(xL, 30 + j * 58, r[0], r[1], { anchor: 'start' }) + T(xR, r[3] ? 30 + j * 58 : 42 + j * 58, r[2], r[3], { anchor: 'middle' }); }); return svgWrap(rows.length * 58 + 6, s); }
  /* Questions */
  function picYears() { return tableRows([['Hành tinh A', 'Planet A', '3 năm', '3 years'], ['Hành tinh B', 'Planet B', '40 ngày', '40 days'], ['Hành tinh C', 'Planet C', '90 năm', '90 years'], ['Hành tinh D', 'Planet D', '300 ngày', '300 days']], 16, 320); }
  function picBiscuit() { var s = dot(90, 72, 50, '#fcd9a0', '#a16207', 2.5) + dot(90, 72, 6, '#fde047', '#d97706', 1.5); [16, 28, 40].forEach(function (r) { s += '<circle cx="90" cy="72" r="' + r + '" fill="none" stroke="#a16207" stroke-width="1.5"/>'; }); s += seg(40, 136, 140, 136, INK, 3) + seg(40, 129, 40, 143, INK, 3) + seg(140, 129, 140, 143, INK, 3); return svgWrap(230, s + T(90, 168, '5 cm') + T(98, 196, 'Hệ Mặt Trời', 'Solar System') + sky(220, 22, 166, 118) + disc(303, 81).replace('rx="150"', 'rx="72"').replace('rx="34" ry="20"', 'rx="17" ry="12"') + T(303, 168, '?') + T(303, 196, 'Ngân Hà', 'Milky Way')); }
  function num(x, y, n) { return T(x, y, String(n)); }
  function picWhich() { return svgWrap(206, sun(66, 100, 26) + orbit(66, 100, 160, 80) + orbit(66, 100, 298, 94) + dot(226, 100, 17, '#7dd3fc', LINE, 2) + orbit(226, 100, 50, 44, '#475569') + dot(261, 69, 8, '#e2e8f0', '#64748b', 2) + dot(364, 100, 14, '#f87171', LINE, 2) + num(66, 167, 1) + num(193, 108, 2) + num(288, 62, 3) + num(332, 108, 4)); }
  function picMars() { return svgWrap(188, skies([[30, 96], [58, 60], [92, 76], [124, 44], [164, 58], [40, 26]], [70, 98], [140, 90]) + T(102, 152, 'Mùng 1', 'Day 1') + T(298, 152, 'Ngày 30', 'Day 30')); }
  function picTurns() { return tableRows([['Thuỷ tinh', 'Mercury', '59 ngày', '59 days'], ['Kim tinh', 'Venus', '243 ngày', '243 days'], ['Trái Đất', 'Earth', '24 giờ', '24 hours'], ['Hoả tinh', 'Mars', '24,6 giờ', '24.6 hours']], 16, 320); }
  /* Apparent size of the Sun goes as 1 : distance: r = 40 at 1 AU, 8 at 5 AU. */
  function picSizes() { var s = '', n = [[1, 'Trái Đất', 'Earth'], [5, 'Mộc tinh', 'Jupiter'], [30, 'Hải Vương', 'Neptune']]; n.forEach(function (d, i) { var x = 8 + i * 130, c = x + 62; s += sky(x, 8, 124, 104) + (i < 2 ? '<circle class="seen" cx="' + c + '" cy="60" r="' + 40 / d[0] + '" fill="#fde047"/>' : '<text x="' + c + '" y="69" text-anchor="middle" font-size="26" font-weight="700" fill="#ffffff">?</text>') + T(c, 142, d[0] + ' AU') + T([70, 195, 327][i], 172, d[1], d[2]); }); return svgWrap(206, s); }
  /* 60 px = 1 AU */
  function picJupiter() { return svgWrap(176, '<line class="ruler" x1="30" y1="84" x2="342" y2="84" stroke="#94a3b8" stroke-width="3"/>' + sun(30, 84, 15) + '<g class="spot" data-x="90">' + dot(90, 84, 9, '#38bdf8', LINE, 2) + '</g><g class="spot" data-x="342">' + planet('jupiter', 342, 84) + '</g>' + T(90, 60, '1 AU') + T(342, 28, '5,2 AU', '5.2 AU') + T(94, 134, 'Trái Đất', 'Earth') + T(334, 134, 'Mộc tinh', 'Jupiter')); }
  function faint() { var o = [], i, t, x; for (i = 0; i < 90; i++) { x = 14 + i * 4.2; t = (x - 8) / 384; o.push([x, 86 * (1 - t) * (1 - t) + 2 * t * (1 - t) * 36 + 49 * t * t + (i * 29 % 17) - 8]); } return o; }
  function picBand() { return svgWrap(214, sky(8, 8, 384, 90) + blob('M 8 74 Q 150 20 392 36 L 392 62 Q 170 50 8 98 Z', '#7c93bd', null) + stars(faint(), 1.3) + stars([[40, 30], [120, 84], [260, 82], [330, 80], [200, 20], [90, 24]]) + sky(8, 106, 384, 100) + disc(200, 160) + '<circle class="here" cx="278" cy="160" r="6" fill="#ef4444" stroke="#ffffff" stroke-width="2"/>' + seg(292, 160, 326, 160, INK, 3) + seg(264, 160, 248, 160, INK, 3)); }
  /* The plate of the sundial seen straight on; one mark every 15 degrees, shadows at 9, 10 and 11 o'clock, clockwise. */
  function picDial() { var s = dot(200, 104, 94, '#fef3c7', '#a16207', 3), i, a; for (i = 0; i < 24; i++) { a = i * Math.PI / 12; s += seg(200 + 82 * Math.cos(a), 104 + 82 * Math.sin(a), 200 + 92 * Math.cos(a), 104 + 92 * Math.sin(a), '#a16207', 2.5); } [9, 10, 11].forEach(function (hour, j) { a = (165 + j * 15) * Math.PI / 180; s += '<path class="shadow" d="M 200 104 L ' + r1(200 + 76 * Math.cos(a)) + ' ' + r1(104 + 76 * Math.sin(a)) + '" stroke="#475569" stroke-width="' + (j === 2 ? 7 : 3) + '" fill="none"/>'; }); s += dot(200, 104, 7, RED, '#7f1d1d', 2) + '<path d="M 84 128 Q 72 96 92 60" fill="none" stroke="' + RED + '" stroke-width="4"/>' + head(97, 52, -58) + sun(345, 143, 18); return svgWrap(210, s); }
  function picStation() { var s = sky(8, 8, 384, 150) + stars([[40, 40], [90, 26], [330, 34], [366, 90], [290, 120], [60, 96], [220, 28]]) + '<path d="M 116 108 Q 214 66 350 76" fill="none" stroke="#fde68a" stroke-width="2.5" stroke-dasharray="6 6"/>' + dot(214, 84, 7, '#fef9c3', '#ffffff', 2); return svgWrap(166, s + box(8, 140, 384, 18, '#0f172a') + person(60, 146, 0.7) + person(88, 146, 0.55, '#f9a8d4')); }
  function picSafe() { var s = '', f = [function (x) { return blob('M ' + (x - 40) + ' 62 h 36 q 0 26 -18 26 q -18 0 -18 -26 Z M ' + (x + 4) + ' 62 h 36 q 0 26 -18 26 q -18 0 -18 -26 Z', '#1f2937', INK, 2) + seg(x - 6, 66, x + 6, 66, INK, 4); }, function (x) { return box(x - 32, 54, 26, 40, '#475569', INK, 6) + box(x + 6, 54, 26, 40, '#475569', INK, 6) + box(x - 8, 64, 16, 12, '#475569', INK) + oval(x - 19, 94, 16, 6, '#bae6fd', INK) + oval(x + 19, 94, 16, 6, '#bae6fd', INK); }, function (x) { return box(x - 36, 54, 72, 44, '#475569', INK, 7) + box(x - 14, 46, 28, 10, '#475569', INK, 3) + dot(x, 76, 15, '#bae6fd', INK, 3); }]; f.forEach(function (d, i) { var x = 70 + i * 130; s += d(x) + dot(x, 74, 54, 'none', RED, 6) + seg(x - 38, 112, x + 38, 36, RED, 6); }); return svgWrap(146, s); }
  function picSum() { return svgWrap(236, globe(50, 40, 26) + sun(26, 116, 12) + planet('earth', 60, 116) + planet('saturn', 96, 116) + sky(12, 164, 110, 58) + disc(67, 193).replace('rx="150" ry="9"', 'rx="46" ry="5"').replace('rx="34" ry="20"', 'rx="12" ry="9"') + T(146, 36, 'Trái Đất tự quay', 'The Earth spins', { anchor: 'start' }) + T(146, 110, 'Hệ Mặt Trời', 'Solar System', { anchor: 'start' }) + T(146, 188, 'Ngân Hà', 'Milky Way', { anchor: 'start' })); }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'p6-sun-solar-system',
    version: 2,
    minutes: 30,
    summary: q('Vì sao Mặt Trời mọc rồi lặn? Tám hành tinh xếp thế nào, và Hệ Mặt Trời nằm ở đâu trong Ngân Hà?',
      'Why does the Sun rise and set? How are the eight planets arranged, and where is the Solar System in the Milky Way?'),

    terms: [
      { vi: 'thiên thể', en: 'celestial body', note: q('vật thể tự nhiên trong vũ trụ, như sao, hành tinh, Mặt Trăng', 'a natural object in space, such as a star, a planet or the Moon') },
      { vi: 'ngôi sao', en: 'star', note: q('thiên thể tự phát sáng', 'a celestial body that gives off its own light') },
      { vi: 'hành tinh', en: 'planet', note: q('thiên thể quay quanh một ngôi sao, không tự phát sáng', 'a celestial body that orbits a star and gives off no light of its own') },
      { vi: 'vệ tinh', en: 'moon (natural satellite)', note: q('thiên thể quay quanh một hành tinh', 'a celestial body that orbits a planet') },
      { vi: 'đơn vị thiên văn (AU)', en: 'astronomical unit (AU)', note: q('khoảng cách trung bình từ Trái Đất đến Mặt Trời, khoảng 150 triệu km', 'the average distance from the Earth to the Sun, about 150 million km') },
      { vi: 'Ngân Hà', en: 'Milky Way', note: q('tập hợp hàng trăm tỉ ngôi sao, trong đó có Mặt Trời', 'a collection of hundreds of billions of stars, the Sun among them') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Hệ Mặt Trời', en: 'The Solar System' }, url: 'https://www.youtube.com/watch?v=1XsmSGbTUXY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Ngân Hà', en: 'The Milky Way' }, url: 'https://www.youtube.com/watch?v=ria6HXrNTs4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các hành tinh', en: 'The planets' }, url: 'https://www.youtube.com/watch?v=9L6YUFoOFhw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Earth rotation and apparent motion of the Sun kids (tiếng Anh)', 'Earth rotation & Sun (English)'), url: search('earth rotation sunrise sunset apparent motion of the sun kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Solar system 8 planets and Milky Way galaxy kids (tiếng Anh)', 'Solar System & Milky Way (English)'), url: search('solar system 8 planets order and milky way galaxy for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Sáng nào Mặt Trời cũng mọc ở phía đông. Chiều nào Mặt Trời cũng lặn ở phía tây.', 'Every morning the Sun rises in the east. Every evening it sets in the west.'),
        figure: { svg: picHook(), alt: q('Mặt Trời ở phía đông, trên cao, rồi ở phía tây, bên dưới là ngôi nhà.', 'The Sun in the east, high up, then in the west, above a house.') },
        text: q('Từ sáng đến chiều, con thấy Mặt Trời đi ngang bầu trời.', 'From morning to evening you see the Sun cross the sky.'),
        prompt: q('Con đoán xem: vì sao lại như vậy?', 'Make a guess: why does this happen?'),
        options: [
          { text: q('Mặt Trời quay quanh Trái Đất mỗi ngày', 'The Sun goes round the Earth every day') },
          { text: q('Trái Đất tự quay một vòng mỗi ngày', 'The Earth spins round once every day') },
          { text: q('Trái Đất quay quanh Mặt Trời mỗi ngày', 'The Earth goes round the Sun every day') }
        ],
        answer: 1,
        reveal: q('Trái Đất tự quay, mang theo con. Ngồi trên xe đang chạy, con cũng thấy hàng cây lùi về phía sau như thế.', 'The Earth spins and carries you along. In a moving car you also see the trees slide backwards.')
      },

      explore: {
        intro: q('Hành tinh càng xa Mặt Trời thì một năm của nó càng dài. Con đọc manh mối rồi xếp tám hành tinh từ gần đến xa.', 'The farther a planet is from the Sun, the longer its year. Read the clues and put the eight planets in order, nearest first.'),
        widget: 'p6-sun-solar-system/planet-order',
        tasks: [
          { id: 'try-move', auto: true, text: q('Đổi chỗ một hành tinh bằng nút lên hoặc xuống.', 'Move one planet with an up or down button.') },
          { id: 'solve-order', auto: true, text: q('Bấm kiểm tra khi cả 8 hành tinh đã đúng chỗ.', 'Press check when all 8 planets are in the right places.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trái Đất và Hệ Mặt Trời', 'The Earth and the Solar System'),
            items: [
              { svg: picSpin(), alt: q('Trái Đất có trục nghiêng; mũi tên đỏ chỉ từ tây sang đông.', 'The Earth with a tilted axis; a red arrow points from west to east.'),
                text: q('Trái Đất tự quay từ tây sang đông, mỗi vòng khoảng 24 giờ.', 'The Earth spins from west to east, once in about 24 hours.') },
              { svg: picRise(), alt: q('Nhìn từ phía trên cực Bắc: nửa Trái Đất sáng, nửa tối. Người đứng ở chỗ vừa ra ánh sáng, nhìn về phía đông thấy Mặt Trời.', 'Seen from above the North Pole: half of the Earth is lit, half is dark. A person just coming into the light looks east and sees the Sun.'),
                text: q('Khi nơi con ở quay ra phía sáng, con thấy Mặt Trời mọc ở phía đông.', 'When your place turns into the light, you see the Sun rise in the east.') },
              { svg: picStar(), alt: q('Mặt Trời sáng rực giữa nền trời có nhiều ngôi sao.', 'The Sun shines among many stars.'),
                text: q('Mặt Trời là một ngôi sao, vì nó tự phát sáng.', 'The Sun is a star because it gives off its own light.') },
              { svg: picPlanet(), alt: q('Hành tinh trên đường quay quanh Mặt Trời, nửa hướng về Mặt Trời thì sáng.', 'A planet on its path round the Sun; the half facing the Sun is lit.'),
                text: q('Hành tinh quay quanh Mặt Trời và chỉ sáng nhờ ánh sáng Mặt Trời.', 'Planets orbit the Sun and shine only by sunlight.') },
              { svg: picMoon(), alt: q('Mặt Trăng trên đường quay quanh Trái Đất.', 'The Moon on its path round the Earth.'),
                text: q('Mặt Trăng quay quanh Trái Đất, nên nó là vệ tinh của Trái Đất.', 'The Moon orbits the Earth, so it is a satellite of the Earth.') },
              { svg: picEight(), alt: q('Một phần Mặt Trời và tám hành tinh: Thuỷ, Kim, Trái Đất, Hoả, Mộc, Thổ, Thiên Vương, Hải Vương. Hình không theo tỉ lệ.', 'Part of the Sun and eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Not to scale.'),
                text: q('Tám hành tinh quay quanh Mặt Trời: càng ở xa, đi hết một vòng càng lâu.', 'Eight planets orbit the Sun: the farther out, the longer one trip takes.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p6ss-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picYears(), alt: q('Bảng: hành tinh A 3 năm, B 40 ngày, C 90 năm, D 300 ngày.', 'Table: planet A 3 years, B 40 days, C 90 years, D 300 days.') },
              prompt: q('Giả sử có bốn hành tinh quay quanh một ngôi sao khác. Bảng ghi thời gian đi hết một vòng. Hành tinh nào gần sao nhất, xa sao nhất?', 'Suppose four planets orbit another star. The table shows how long one trip takes. Which planet is nearest to the star and which is farthest?'),
              options: [
                { text: q('Gần nhất là B, xa nhất là C', 'B is nearest, C is farthest'), correct: true, feedback: q('Đúng rồi. Con đã để ý cả đơn vị ngày và năm.', 'Right. You noticed the units, days and years.') },
                { text: q('Gần nhất là A, xa nhất là D', 'A is nearest, D is farthest'), feedback: q('3 năm và 300 ngày, khoảng nào dài hơn?', 'Which is longer, 3 years or 300 days?') },
                { text: q('Gần nhất là C, xa nhất là B', 'C is nearest, B is farthest'), feedback: q('Ở xa hơn thì đi một vòng mau hơn hay lâu hơn?', 'If a planet is farther out, is its trip quicker or slower?') }
              ],
              explain: q('40 ngày là ngắn nhất, 90 năm là dài nhất. Đi một vòng càng lâu thì hành tinh càng ở xa.', '40 days is the shortest time and 90 years the longest. The longer the trip, the farther the planet.')
            }
          },
          {
            type: 'chain',
            title: q('Từ Hệ Mặt Trời ra Ngân Hà', 'From the Solar System to the Milky Way'),
            items: [
              { svg: picNatural(), alt: q('Một ngôi sao, một hành tinh và một sao chổi.', 'A star, a planet and a comet.'),
                text: q('Thiên thể là các vật thể tự nhiên trong vũ trụ.', 'Celestial bodies are the natural objects in space.') },
              { svg: picAU(), alt: q('Từ Mặt Trời đến Trái Đất là 1 AU, khoảng 150 triệu km.', 'From the Sun to the Earth is 1 AU, about 150 million km.'),
                text: q('Khoảng cách trung bình từ Trái Đất đến Mặt Trời gọi là 1 AU.', 'The average distance from the Earth to the Sun is called 1 AU.') },
              { svg: picShift(), alt: q('Cùng một vùng trời ở hai tháng: các sao giữ nguyên hình, một chấm hồng đã sang chỗ khác.', 'The same patch of sky in two months: the stars keep their pattern, one pink dot has moved.'),
                text: q('Qua nhiều đêm, hành tinh dịch chỗ dần giữa các ngôi sao.', 'Night after night, a planet slowly shifts among the stars.') },
              { svg: picGalaxy(), alt: q('Ngân Hà nhìn từ trên xuống: một đĩa xoắn gồm rất nhiều sao.', 'The Milky Way from above: a swirling disc of very many stars.'),
                text: q('Ngân Hà là một chiếc đĩa khổng lồ có hàng trăm tỉ ngôi sao.', 'The Milky Way is a huge disc of hundreds of billions of stars.') },
              { svg: picPlace(), alt: q('Ngân Hà nhìn từ bên cạnh: đĩa mỏng, giữa phồng lên. Chấm đỏ chỉ Mặt Trời ở cách xa tâm.', 'The Milky Way from the side: a thin disc with a bulge. A red dot marks the Sun far from the middle.'),
                text: q('Mặt Trời chỉ là một trong số đó, nằm khá xa tâm Ngân Hà.', 'The Sun is just one of them, quite far from the centre.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Con không nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm, khi trời có mây hay qua ống nhòm, máy ảnh. Ánh sáng mạnh làm hỏng mắt.', 'Do not look straight at the Sun, not even with sunglasses, through clouds, binoculars or a camera. Its strong light damages your eyes.')
          },
          {
            type: 'check',
            question: {
              id: 'p6ss-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picBiscuit(), alt: q('Hệ Mặt Trời vẽ thành chiếc bánh quy rộng 5 cm. Bên cạnh là Ngân Hà với dấu hỏi.', 'The Solar System drawn as a biscuit 5 cm wide. Next to it the Milky Way with a question mark.') },
              prompt: q('Ngân Hà rộng gấp khoảng 100 triệu lần Hệ Mặt Trời. Nếu Hệ Mặt Trời bằng chiếc bánh 5 cm thì Ngân Hà rộng cỡ nào?', 'The Milky Way is about 100 million times as wide as the Solar System. If the Solar System were a 5 cm biscuit, how wide would the Milky Way be?'),
              options: [
                { text: q('Khoảng 5000 km, cỡ một lục địa', 'About 5000 km, like a continent'), correct: true, feedback: q('Đúng rồi. Con đã nhân rồi đổi ra ki-lô-mét.', 'Right. You multiplied and changed to kilometres.') },
                { text: q('Khoảng 50 km, cỡ một thành phố', 'About 50 km, like a large city'), feedback: q('Con nhân ra xăng-ti-mét trước, rồi đổi: 1 km có bao nhiêu xăng-ti-mét?', 'Multiply in centimetres first, then change: how many centimetres are in 1 km?') },
                { text: q('Khoảng 5 km, cỡ một xã nhỏ', 'About 5 km, like a small village'), feedback: q('Con đếm lại số chữ số 0 của 100 triệu nhé.', 'Count the zeros of 100 million again.') }
              ],
              explain: q('5 cm × 100 000 000 = 500 000 000 cm = 5000 km. Trong đĩa rộng ấy có hàng trăm tỉ ngôi sao.', '5 cm × 100 000 000 = 500 000 000 cm = 5000 km. That wide disc holds hundreds of billions of stars.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSum(), alt: q('Trái Đất, Mặt Trời với hai hành tinh, và Ngân Hà.', 'The Earth, the Sun with two planets, and the Milky Way.') },
        keyPoints: [
          { svg: picSpin(), alt: q('Trái Đất quay từ tây sang đông.', 'The Earth spins from west to east.'), text: q('Trái Đất tự quay nên con thấy Mặt Trời mọc, lặn.', 'The Earth spins, so we see the Sun rise and set.') },
          { svg: picEight(), alt: q('Mặt Trời và tám hành tinh.', 'The Sun and eight planets.'), text: q('Sao tự phát sáng; hành tinh và vệ tinh thì không.', 'Stars give off light; planets and moons do not.') },
          { svg: picPlace(), alt: q('Mặt Trời ở xa tâm Ngân Hà.', 'The Sun is far from the centre of the Milky Way.'), text: q('Hệ Mặt Trời là một phần rất nhỏ của Ngân Hà.', 'The Solar System is a tiny part of the Milky Way.') }
        ],
        links: [
          { lesson: 'p6-moon', note: q('Mặt Trăng và các hình dạng nhìn thấy của nó.', 'The Moon and the shapes we see.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6ss-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picWhich(), alt: q('Vật 1 tự phát sáng ở giữa. Vật 2 và vật 4 quay quanh vật 1. Vật 3 quay quanh vật 2.', 'Object 1 glows in the middle. Objects 2 and 4 orbit object 1. Object 3 orbits object 2.') },
            prompt: q('Hình vẽ một hệ sao tưởng tượng, nét đứt là đường đi. Vật số 3 là gì?', 'The picture shows an imaginary star system; dashed lines are paths. What is object 3?'),
            options: [
              { text: q('Vệ tinh, vì nó quay quanh vật số 2', 'A moon, because it goes round object 2'), correct: true, feedback: q('Đúng rồi. Con đã nhìn đường đi của nó.', 'Right. You looked at its path.') },
              { text: q('Hành tinh, vì nó nhỏ hơn vật số 2', 'A planet, because it is smaller than 2'), feedback: q('Kích thước không quyết định. Nó đi quanh vật nào?', 'Size does not decide. Which object does it go round?') },
              { text: q('Ngôi sao, vì nó sáng trên nền trời', 'A star, because it is bright in the sky'), feedback: q('Trong hình, vật nào tự phát sáng?', 'Which object in the picture gives off its own light?') },
              { text: q('Hành tinh, vì nó quay quanh vật số 1', 'A planet, because it orbits object 1'), feedback: q('Con lần theo nét đứt đi qua vật số 3.', 'Trace the dashed line that passes through object 3.') }
            ],
            explain: q('Vật 1 là sao. Vật 2 và 4 quay quanh sao nên là hành tinh, còn vật 3 quay quanh một hành tinh.', 'Object 1 is a star. Objects 2 and 4 orbit it, so they are planets, while object 3 orbits a planet.')
          },
          {
            id: 'p6ss-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picMars(), alt: q('Cùng một vùng trời mùng 1 và ngày 30: các sao giữ nguyên hình, một chấm đỏ đã sang chỗ khác.', 'The same patch of sky on day 1 and day 30: the stars keep their pattern, one red dot has moved.') },
            prompt: q('Nam vẽ lại một vùng trời vào hai tối. Nam nói: “Chấm đỏ là một ngôi sao, vì nó sáng.” Nam sai ở đâu?', 'Nam drew the same patch of sky on two nights and said: “The red dot is a star because it is bright.” What is wrong?'),
            options: [
              { text: q('Nó dịch chỗ, nên là một hành tinh', 'It has moved, so it is a planet'), correct: true, feedback: q('Đúng rồi. Con đã so vị trí của nó với các sao.', 'Right. You compared its place with the stars.') },
              { text: q('Nó màu đỏ, nên là một hành tinh', 'It is red, so it is a planet'), feedback: q('Có những ngôi sao cũng màu đỏ. Hai hình khác nhau ở điểm nào?', 'Some stars are red too. What differs between the two pictures?') },
              { text: q('Nó rất sáng, nên là một vệ tinh', 'It is bright, so it is a moon'), feedback: q('Nhiều thứ trên trời đều sáng. Con so hai hình xem.', 'Many things in the sky are bright. Compare the two pictures.') },
              { text: q('Nó ở thấp, nên là một máy bay', 'It is low, so it is a plane'), feedback: q('Máy bay có ở lại cùng một vùng trời suốt cả tháng không?', 'Would a plane stay in the same patch of sky for a month?') }
            ],
            explain: q('Hoả tinh hay được gọi là “sao Hoả”, nhưng nó là hành tinh. Nó sáng vì được Mặt Trời chiếu vào.', 'In Vietnamese, Mars is often called a star, but it is a planet. It shines because sunlight falls on it.')
          },
          {
            id: 'p6ss-p3',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picTurns(), alt: q('Bảng: Thuỷ tinh 59 ngày, Kim tinh 243 ngày, Trái Đất 24 giờ, Hoả tinh 24,6 giờ.', 'Table: Mercury 59 days, Venus 243 days, Earth 24 hours, Mars 24.6 hours.') },
            prompt: q('Bảng ghi thời gian mỗi hành tinh tự quay một vòng. Hành tinh nào có một vòng tự quay gần giống Trái Đất nhất?', 'The table shows how long each planet takes to spin once. Which planet spins most like the Earth?'),
            options: [
              { text: q('Hoả tinh', 'Mars'), correct: true, feedback: q('Đúng rồi. Con đã xem cả số và đơn vị.', 'Right. You looked at both the numbers and the units.') },
              { text: q('Thuỷ tinh', 'Mercury'), feedback: q('59 gì? Con đổi ra giờ rồi so lại.', '59 of what? Change it to hours and compare.') },
              { text: q('Kim tinh', 'Venus'), feedback: q('Số 243 trông hơi giống 24, nhưng đơn vị ở đó là gì?', 'The digits look like 24, but what is the unit?') },
              { text: q('Cả ba như nhau', 'All three alike'), feedback: q('Con xếp ba khoảng thời gian từ ngắn đến dài xem.', 'Put the three times in order, shortest first.') }
            ],
            explain: q('24,6 giờ chỉ lâu hơn 24 giờ khoảng 36 phút. Thuỷ tinh và Kim tinh quay rất chậm, tính bằng ngày.', '24.6 hours is only about 36 minutes more than 24 hours. Mercury and Venus spin so slowly that we count in days.')
          },
          {
            id: 'p6ss-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picSizes(), alt: q('Mặt Trời trong ảnh chụp từ Trái Đất to, từ Mộc tinh nhỏ hơn nhiều. Ảnh từ Hải Vương tinh là dấu hỏi.', 'The Sun photographed from the Earth is large, from Jupiter much smaller. The photo from Neptune is a question mark.') },
            prompt: q('Giả sử tàu thăm dò chụp Mặt Trời từ ba nơi. Trong ảnh chụp ở Hải Vương tinh, Mặt Trời trông thế nào?', 'Suppose a probe photographs the Sun from three places. What does the Sun look like in the photo taken at Neptune?'),
            options: [
              { text: q('Nhỏ hơn nữa, nhưng vẫn rất sáng', 'Smaller still, but very bright'), correct: true, feedback: q('Đúng rồi. Con đã theo chiều thay đổi của hai ảnh đầu.', 'Right. You followed the change in the first two photos.') },
              { text: q('Nhỏ hơn nữa, và tối đen hoàn toàn', 'Smaller still, and completely dark'), feedback: q('Ở xa hơn thì Mặt Trời có thôi phát sáng không?', 'Does the Sun stop shining when you are farther away?') },
              { text: q('To hơn hẳn, và sáng chói hơn', 'Much larger, and far brighter'), feedback: q('Con so ảnh ở 1 AU với ảnh ở 5 AU.', 'Compare the photos at 1 AU and at 5 AU.') },
              { text: q('To như ở Mộc tinh, và sáng bằng', 'Same as at Jupiter, and as bright'), feedback: q('30 AU so với 5 AU thì xa hơn mấy lần?', 'How many times as far is 30 AU as 5 AU?') }
            ],
            explain: q('Xa gấp 30 lần thì Mặt Trời trông nhỏ đi 30 lần. Ánh sáng yếu đi nhiều, nhưng nó vẫn sáng hơn mọi ngôi sao khác.', '30 times as far away, the Sun looks 30 times as small. Its light is much weaker, yet it outshines every other star.')
          },
          {
            id: 'p6ss-p5',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picJupiter(), alt: q('Trái Đất cách Mặt Trời 1 AU, Mộc tinh cách 5,2 AU.', 'The Earth is 1 AU from the Sun, Jupiter 5.2 AU.') },
            prompt: q('Lấy 1 AU bằng 150 triệu km. Mộc tinh cách Mặt Trời khoảng bao nhiêu ki-lô-mét?', 'Take 1 AU as 150 million km. About how many kilometres is Jupiter from the Sun?'),
            options: [
              { text: q('780 triệu km', '780 million km'), correct: true, feedback: q('Đúng rồi. 5,2 lần của 150 triệu.', 'Right. 5.2 times 150 million.') },
              { text: q('78 triệu km', '78 million km'), feedback: q('Mộc tinh xa hơn Trái Đất. Số này có lớn hơn 150 triệu không?', 'Jupiter is farther than the Earth. Is this more than 150 million?') },
              { text: q('155,2 triệu km', '155.2 million km'), feedback: q('5,2 AU nghĩa là 5,2 lần của 1 AU. Con cộng hay nhân?', '5.2 AU means 5.2 times 1 AU. Do you add or multiply?') },
              { text: q('28,8 triệu km', '28.8 million km'), feedback: q('Con đã chia. Kết quả lại gần hơn cả Trái Đất, có hợp lí không?', 'You divided. That is nearer than the Earth; does it make sense?') }
            ],
            explain: q('150 × 5,2 = 780. Mộc tinh cách Mặt Trời khoảng 780 triệu km.', '150 × 5.2 = 780. Jupiter is about 780 million km from the Sun.')
          },
          {
            id: 'p6ss-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picBand(), alt: q('Trên: dải sáng mờ vắt ngang trời đêm. Dưới: Ngân Hà nhìn từ bên cạnh, chấm đỏ là Trái Đất, hai vạch đen chỉ hướng nhìn.', 'Top: a faint band of light across the night sky. Bottom: the Milky Way from the side; the red dot is the Earth, two black lines show where we look.') },
            prompt: q('Ngân Hà là một chiếc đĩa. Vì sao đêm trời quang con lại thấy nó là một dải sáng dài?', 'The Milky Way is a disc. Why do we see it as a long band of light on a clear night?'),
            options: [
              { text: q('Vì Trái Đất nằm bên trong chiếc đĩa', 'Because the Earth is inside the disc'), correct: true, feedback: q('Đúng rồi. Con đã nhìn từ chỗ chấm đỏ.', 'Right. You looked from the red dot.') },
              { text: q('Vì Trái Đất nằm phía trên chiếc đĩa', 'Because the Earth is above the disc'), feedback: q('Con tìm chấm đỏ trong hình dưới.', 'Find the red dot in the lower picture.') },
              { text: q('Vì mây che mất phần lớn chiếc đĩa', 'Because clouds hide most of the disc'), feedback: q('Đêm ấy trời quang. Con xem hướng của hai vạch đen.', 'The night is clear. See where the two black lines point.') },
              { text: q('Vì chiếc đĩa bị kéo dài về ban đêm', 'Because the disc is stretched at night'), feedback: q('Ngân Hà không đổi hình. Cái gì tuỳ vào chỗ con đứng?', 'The Milky Way keeps its shape. What depends on where you stand?') }
            ],
            explain: q('Nhìn dọc theo đĩa, con thấy rất nhiều sao chồng lên nhau thành dải. Nhìn ra ngoài đĩa thì sao thưa hơn.', 'Looking along the disc, you see very many stars crowded into a band. Looking out of the disc, there are fewer.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng điều vừa học với đồng hồ mặt trời và với bầu trời đêm.', 'Use what you have learned with a sundial and with the night sky.'),
        figure: { svg: picSafe(), alt: q('Kính râm, ống nhòm và máy ảnh, mỗi thứ có dấu cấm: không dùng để nhìn Mặt Trời.', 'Sunglasses, binoculars and a camera, each crossed out: do not use them to look at the Sun.') },
        mission: q('Cùng người lớn, con cắm một que thẳng ngoài nắng. Cứ mỗi giờ, con đánh dấu đầu bóng que. Con chỉ nhìn bóng, không nhìn Mặt Trời.', 'With a grown-up, stand a straight stick in the sunshine. Mark the tip of its shadow every hour. Look only at the shadow, never at the Sun.'),
        questions: [
          {
            id: 'p6ss-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picDial(), alt: q('Mặt đồng hồ mặt trời tròn, que ở giữa, bóng que ở ba giờ liền nhau, vạch chia đều.', 'A round sundial with a stick in the middle, its shadow at three hours in a row, and even marks.') },
            prompt: q('Đồng hồ mặt trời này được đặt nghiêng đúng cách. Cứ mỗi giờ, bóng que quay thêm 15°. Vì sao bóng quay đều như vậy?', 'This sundial is tilted the right way. Every hour the shadow turns 15° more. Why does it turn so evenly?'),
            options: [
              { text: q('Vì Trái Đất tự quay đều', 'The Earth spins evenly'), correct: true, feedback: q('Đúng rồi. Que đứng yên trên mặt đất đang quay.', 'Right. The stick stands still on ground that is turning.') },
              { text: q('Vì chiếc que tự quay đều', 'The stick spins evenly'), feedback: q('Chiếc que được gắn chặt. Cái gì mang nó đi?', 'The stick is fixed. What carries it along?') },
              { text: q('Vì Mặt Trời bay quanh Trái Đất', 'The Sun flies round the Earth'), feedback: q('Con nhớ lại câu hỏi đầu bài: cái gì thật sự quay?', 'Think of the first question of the lesson: what really turns?') },
              { text: q('Vì Trái Đất đi quanh Mặt Trời', 'The Earth goes round the Sun'), feedback: q('Vòng ấy mất cả năm. Bóng que thì đổi theo giờ.', 'That trip takes a year. The shadow changes by the hour.') }
            ],
            explain: q('Trái Đất quay một vòng 360° trong khoảng 24 giờ, nên mỗi giờ quay được 360° : 24 = 15°.', 'The Earth turns 360° in about 24 hours, so every hour it turns 360° : 24 = 15°.')
          },
          {
            id: 'p6ss-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picStation(), alt: q('Hai người nhìn một chấm sáng đi ngang trời đêm giữa các ngôi sao.', 'Two people watch a bright dot cross the night sky among the stars.') },
            prompt: q('Buổi tối, con thấy một chấm sáng lướt qua trời trong vài phút. Đó là trạm vũ trụ có người ở. Nó có phải là thiên thể không?', 'One evening you see a bright dot glide across the sky in a few minutes. It is a space station with people on board. Is it a celestial body?'),
            options: [
              { text: q('Không, vì nó do con người làm ra', 'No, because people built it'), correct: true, feedback: q('Đúng rồi. Trạm vũ trụ không phải vật thể tự nhiên.', 'Right. A space station is not a natural object.') },
              { text: q('Không, vì nó không tự phát sáng', 'No, because it has no light of its own'), feedback: q('Mặt Trăng cũng không tự phát sáng. Mặt Trăng có phải thiên thể không?', 'The Moon has no light of its own either. Is the Moon a celestial body?') },
              { text: q('Có, vì nó quay quanh Trái Đất', 'Yes, because it orbits the Earth'), feedback: q('Quay quanh Trái Đất thì đúng. Nhưng nó có sẵn trong vũ trụ không?', 'It does orbit the Earth. But was it always there in space?') },
              { text: q('Có, vì nó sáng trên trời đêm', 'Yes, because it shines at night'), feedback: q('Đèn máy bay cũng sáng trên trời đêm. Con cần dấu hiệu khác.', 'The lights of a plane shine at night too. Look for another sign.') }
            ],
            explain: q('Thiên thể là vật thể tự nhiên. Trạm vũ trụ là vệ tinh nhân tạo; con thấy nó sáng nhờ ánh sáng Mặt Trời.', 'Celestial bodies are natural. A space station is an artificial satellite; you see it because sunlight falls on it.')
          },
          {
            id: 'p6ss-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Con kể tên 8 hành tinh theo thứ tự từ gần đến xa Mặt Trời. Rồi con viết một lời dặn để giữ an toàn cho mắt khi ra nắng.', 'Name the 8 planets in order, nearest to the Sun first. Then write one tip that keeps eyes safe on a sunny day.'),
            points: [
              q('Bốn hành tinh gần: Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh', 'The four near planets: Mercury, Venus, Earth, Mars'),
              q('Bốn hành tinh xa: Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh', 'The four far planets: Jupiter, Saturn, Uranus, Neptune'),
              q('Lời dặn: không nhìn thẳng vào Mặt Trời, kể cả qua kính râm, ống nhòm', 'The tip: do not look straight at the Sun, not even through sunglasses or binoculars')
            ],
            model: q('Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh. Khi ra nắng, mình không nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm.', 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. On a sunny day we do not look straight at the Sun, not even with sunglasses.'),
            explain: q('Con so thứ tự của con với hình tám hành tinh trong bài.', 'Compare your order with the picture of the eight planets in the lesson.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ss-rot', front: q('Vì sao con thấy Mặt Trời mọc ở phía đông, lặn ở phía tây?', 'Why do we see the Sun rise in the east and set in the west?'), back: q('Vì Trái Đất tự quay từ tây sang đông, mỗi vòng khoảng 24 giờ. Nhờ vậy cũng có ngày và đêm.', 'Because the Earth spins from west to east, once in about 24 hours. This also gives us day and night.'), figure: { svg: picSpin(), alt: q('Trái Đất quay từ tây sang đông.', 'The Earth spins from west to east.') } },
          { id: 'r-ss-bod', front: q('Sao, hành tinh và vệ tinh khác nhau thế nào?', 'How do stars, planets and moons differ?'), back: q('Sao tự phát sáng. Hành tinh quay quanh sao. Vệ tinh quay quanh hành tinh. Hành tinh và vệ tinh chỉ sáng nhờ sao.', 'Stars give off light. Planets orbit a star. Moons orbit a planet. Planets and moons only shine by starlight.'), figure: { svg: picMoon(), alt: q('Mặt Trăng quay quanh Trái Đất.', 'The Moon orbits the Earth.') } },
          { id: 'r-ss-ord', front: q('Con đọc tên 8 hành tinh từ gần đến xa Mặt Trời.', 'Name the 8 planets, nearest to the Sun first.'), back: q('Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh.', 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'), figure: { svg: picEight(), alt: q('Mặt Trời và tám hành tinh.', 'The Sun and eight planets.') } },
          { id: 'r-ss-au', front: q('1 AU là gì? Khoảng bao nhiêu ki-lô-mét?', 'What is 1 AU? About how many kilometres?'), back: q('Là khoảng cách trung bình từ Trái Đất đến Mặt Trời, khoảng 150 triệu km.', 'It is the average distance from the Earth to the Sun, about 150 million km.'), figure: { svg: picAU(), alt: q('Từ Mặt Trời đến Trái Đất là 1 AU.', 'From the Sun to the Earth is 1 AU.') } },
          { id: 'r-ss-gal', front: q('Ngân Hà là gì, và Hệ Mặt Trời nằm ở đâu trong đó?', 'What is the Milky Way, and where in it is the Solar System?'), back: q('Là chiếc đĩa khổng lồ có hàng trăm tỉ ngôi sao. Hệ Mặt Trời nằm trong đĩa, khá xa tâm.', 'It is a huge disc of hundreds of billions of stars. The Solar System lies in the disc, quite far from the centre.'), figure: { svg: picPlace(), alt: q('Mặt Trời ở xa tâm Ngân Hà.', 'The Sun is far from the centre of the Milky Way.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
