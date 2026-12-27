/* Lesson: p12-latent — Nhiệt nóng chảy riêng, nhiệt hoá hơi riêng (Vật lí 12, Chương I, Bài 5–6). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-latent/latent-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function man(x, y, c) { return dot(x, y, 14, c || '#fcd9b6') + path('M' + x + ',' + (y + 14) + ' V' + (y + 52) + ' M' + (x - 18) + ',' + (y + 28) + ' H' + (x + 18) + ' M' + x + ',' + (y + 52) + ' L' + (x - 13) + ',' + (y + 76) + ' M' + x + ',' + (y + 52) + ' L' + (x + 13) + ',' + (y + 76), INK, 6); }
  function sun(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y + 26) + ' M' + (x - 18) + ',' + (y - 18) + ' L' + (x + 18) + ',' + (y + 18) + ' M' + (x - 18) + ',' + (y + 18) + ' L' + (x + 18) + ',' + (y - 18), '#f59e0b', 4) + dot(x, y, 14, '#fde047'); }
  function leaf(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + x + ',' + (y - 40) + ' ' + (x + 34) + ',' + y + ' Q' + x + ',' + (y + 40) + ' ' + (x - 34) + ',' + y + ' Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 26) + ',' + y + ' H' + (x + 26), '#15803d', 4); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' Q' + (x + 15) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 15) + ',' + (y + 8) + ' ' + x + ',' + (y - 13) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  function tree(x, y) { return tile(x - 8, y + 24, 16, 52, '#a16207') + '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="27" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>'; }
  function roots(x, y) { return path('M' + x + ',' + y + ' V' + (y + 66) + ' M' + x + ',' + (y + 18) + ' L' + (x - 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 18) + ' L' + (x + 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 40) + ' L' + (x - 16) + ',' + (y + 60) + ' M' + x + ',' + (y + 40) + ' L' + (x + 16) + ',' + (y + 60), '#a16207', 6); }
  function dots(list, c) { return list.map(function (p) { return dot(p[0], p[1], 8, c); }).join(''); }
  function tuber(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="19" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>'; }
  function gate(x, y, open) { var d = open ? 22 : 11, r = open ? 13 : 10; return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * d) + '" cy="' + y + '" rx="' + r + '" ry="36" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function sep(x) { return path('M' + x + ',14 V110', '#94a3b8', 3); }

  function fish(x, y) { return '<path d="M' + (x - 44) + ',' + y + ' Q' + (x - 6) + ',' + (y - 38) + ' ' + (x + 30) + ',' + y + ' L' + (x + 50) + ',' + (y - 18) + ' V' + (y + 18) + ' L' + (x + 30) + ',' + y + ' Q' + (x - 6) + ',' + (y + 38) + ' ' + (x - 44) + ',' + y + ' Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 28, y - 4, 4, '#fff') + path('M' + (x - 12) + ',' + (y - 13) + ' Q' + (x - 4) + ',' + y + ' ' + (x - 12) + ',' + (y + 13), '#dc2626', 4); }
  function worm(x, y) { return path('M' + (x - 40) + ',' + (y + 8) + ' Q' + (x - 20) + ',' + (y - 22) + ' ' + x + ',' + y + ' Q' + (x + 20) + ',' + (y + 22) + ' ' + (x + 40) + ',' + (y - 8), '#f472b6', 14); }
  function lungs(x, y) { return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * 23) + '" cy="' + (y + 10) + '" rx="18" ry="32" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + path('M' + x + ',' + (y - 44) + ' V' + (y - 14) + ' M' + x + ',' + (y - 14) + ' L' + (x - 17) + ',' + y + ' M' + x + ',' + (y - 14) + ' L' + (x + 17) + ',' + y, INK, 5); }
  function sacs(x, y) { return [[0, -16], [-15, -2], [15, -2], [-8, 15], [9, 15]].map(function (p) { return dot(x + p[0], y + p[1], 12, '#fda4af'); }).join(''); }
  function insect(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="48" ry="22" fill="#bef264" stroke="' + INK + '" stroke-width="3"/>' + [-26, 0, 26].map(function (d) { return dot(x + d, y + 14, 4, INK) + path('M' + (x + d) + ',' + (y + 12) + ' V' + (y - 10), '#0369a1', 4); }).join(''); }

  function germ(x, y, r) { var k = r * 1.6, d = k * 0.7; return path('M' + (x - k) + ',' + y + ' H' + (x + k) + ' M' + x + ',' + (y - k) + ' V' + (y + k) + ' M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), '#7c3aed', 4) + dot(x, y, r, '#a78bfa'); }
  function wye(x, y) { return path('M' + x + ',' + (y + 18) + ' V' + y + ' L' + (x - 12) + ',' + (y - 13) + ' M' + x + ',' + y + ' L' + (x + 12) + ',' + (y - 13), '#0369a1', 6); }
  function needle(x, y) { return tile(x, y - 11, 60, 22, '#bae6fd') + path('M' + (x + 60) + ',' + y + ' H' + (x + 92), INK, 4) + path('M' + (x - 18) + ',' + y + ' H' + x + ' M' + (x - 18) + ',' + (y - 12) + ' V' + (y + 12), INK, 5); }

  function kidney(x, y, k) { return '<path d="M' + (x - 7 * k) + ',' + (y - 34) + ' C' + (x + 27 * k) + ',' + (y - 42) + ' ' + (x + 27 * k) + ',' + (y + 42) + ' ' + (x - 7 * k) + ',' + (y + 34) + ' C' + (x - 19 * k) + ',' + (y + 22) + ' ' + x + ',' + (y + 14) + ' ' + x + ',' + y + ' C' + x + ',' + (y - 14) + ' ' + (x - 19 * k) + ',' + (y - 22) + ' ' + (x - 7 * k) + ',' + (y - 34) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>'; }
  function glass(x, y, c) { return path('M' + (x - 22) + ',' + (y - 32) + ' L' + (x - 15) + ',' + (y + 32) + ' H' + (x + 15) + ' L' + (x + 22) + ',' + (y - 32), INK, 4) + '<path d="M' + (x - 17) + ',' + (y - 6) + ' H' + (x + 17) + ' L' + (x + 13) + ',' + (y + 28) + ' H' + (x - 13) + ' Z" fill="' + c + '"/>'; }

  function duck(x, y, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 22 * k + '" ry="' + 14 * k + '" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 28 * k) + ',' + (y - 16 * k) + ' H' + (x + 36 * k), '#ea580c', 6) + dot(x + 18 * k, y - 16 * k, 10 * k, '#fde047'); }
  function man(x) { return dot(x, 28, 13, '#fcd9b6') + path('M' + x + ',44 V78 M' + (x - 16) + ',56 H' + (x + 16) + ' M' + x + ',78 L' + (x - 12) + ',106 M' + x + ',78 L' + (x + 12) + ',106', INK, 5); }
  function bee(x, y) { return '<ellipse cx="' + (x - 6) + '" cy="' + (y - 14) + '" rx="10" ry="8" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="12" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 6) + ',' + (y - 9) + ' V' + (y + 9) + ' M' + (x + 5) + ',' + (y - 9) + ' V' + (y + 9), INK, 4); }
  function flower(x, y) { return [[0, -13], [12, -4], [8, 11], [-8, 11], [-12, -4]].map(function (p) { return dot(x + p[0], y + p[1], 9, '#f9a8d4'); }).join('') + dot(x, y, 8, '#fde047'); }

  function rings(x, y, n) { var s = '', i; for (i = n; i > 0; i -= 1) s += '<circle cx="' + x + '" cy="' + y + '" r="' + 11 * i + '" fill="#fde68a" stroke="#a16207" stroke-width="3"/>'; return s; }
  function stem(x, top) { return path('M' + x + ',108 V' + top, '#16a34a', 10); }
  function lamp(x, y) { return dot(x, y, 14, '#fde047') + tile(x - 8, y + 14, 16, 12, '#94a3b8'); }
  function moon(x, y) { return '<path d="M' + x + ',' + (y - 24) + ' Q' + (x - 38) + ',' + y + ' ' + x + ',' + (y + 24) + ' Q' + (x - 12) + ',' + y + ' ' + x + ',' + (y - 24) + ' Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>'; }
  function chili(x, y) { return '<path d="M' + (x - 12) + ',' + (y - 20) + ' H' + (x + 12) + ' Q' + (x + 12) + ',' + (y + 14) + ' ' + (x - 6) + ',' + (y + 30) + ' Q' + (x + 2) + ',' + (y + 4) + ' ' + (x - 12) + ',' + (y - 20) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>'; }
  function banana(x, y, c) { return '<path d="M' + (x - 26) + ',' + (y - 16) + ' Q' + (x - 8) + ',' + (y + 14) + ' ' + (x + 26) + ',' + (y + 10) + ' Q' + x + ',' + (y + 34) + ' ' + (x - 32) + ',' + (y + 6) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  function pot(x, y, c) { return tile(x - 34, y - 14, 68, 42, c || '#94a3b8') + path('M' + (x - 50) + ',' + (y - 6) + ' H' + (x - 36) + ' M' + (x + 36) + ',' + (y - 6) + ' H' + (x + 50), INK, 6); }
  function fire(x, y, k) { return '<path d="M' + x + ',' + (y - 26 * k) + ' Q' + (x + 18 * k) + ',' + (y - 4 * k) + ' ' + (x + 10 * k) + ',' + y + ' H' + (x - 10 * k) + ' Q' + (x - 18 * k) + ',' + (y - 4 * k) + ' ' + x + ',' + (y - 26 * k) + ' Z" fill="#f97316" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function jar(x) { return path('M' + (x - 44) + ',18 V104 H' + (x + 44) + ' V18', INK, 5); }
  function balls(list, c, r) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r || 8) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }).join(''); }
  function grid(x, y, c) { var l = []; [0, 1, 2].forEach(function (r) { [0, 1, 2, 3].forEach(function (k) { l.push([x + k * 17, y + r * 17]); }); }); return balls(l, c); }
  function ice(x, y) { return tile(x - 22, y - 22, 44, 44, '#bae6fd') + path('M' + (x - 10) + ',' + (y + 8) + ' L' + (x + 8) + ',' + (y - 10), '#fff', 5); }
  function steam(x, y) { return [0, 18, 36].map(function (d) { return path('M' + (x + d) + ',' + (y + 22) + ' Q' + (x + d - 12) + ',' + (y + 10) + ' ' + (x + d) + ',' + y + ' Q' + (x + d + 12) + ',' + (y - 10) + ' ' + (x + d) + ',' + (y - 22), '#64748b', 5); }).join(''); }
  function thermo(x, h) { return path('M' + x + ',20 V84', '#94a3b8', 14) + path('M' + x + ',' + h + ' V84', RED, 8) + dot(x, 92, 14, RED); }
  function gas(x, y) { return tile(x - 46, y - 18, 92, 36, '#e11d48') + tile(x + 46, y - 7, 12, 14, '#94a3b8'); }

  function piston(x, c, down) { var y = down ? 58 : 36; return tile(x - 32, y, 64, 104 - y, c || '#fdba74') + path('M' + (x - 34) + ',18 V106 H' + (x + 34) + ' V18', INK, 5) + tile(x - 30, y - 6, 60, 11, '#475569') + path('M' + x + ',' + (y - 8) + ' V10', '#475569', 6); }
  function kid(x, y, k) { return dot(x, y, 12 * k, '#fcd9b6') + path('M' + x + ',' + (y + 13 * k) + ' V' + (y + 40 * k) + ' M' + (x - 14 * k) + ',' + (y + 23 * k) + ' H' + (x + 14 * k) + ' M' + x + ',' + (y + 40 * k) + ' L' + (x - 11 * k) + ',' + (y + 62 * k) + ' M' + x + ',' + (y + 40 * k) + ' L' + (x + 11 * k) + ',' + (y + 62 * k), INK, 5); }
  function cube(x, y) { return ice(x, y); }
  function palm(x, y) { return tile(x - 30, y - 8, 60, 18, '#fcd9b6') + path('M' + (x + 30) + ',' + (y + 2) + ' H' + (x + 52), '#2563eb', 16); }
  function plantling(x) { return path('M' + x + ',104 V50 M' + x + ',82 L' + (x - 20) + ',64 M' + x + ',68 L' + (x + 20) + ',50', '#16a34a', 7); }
  function frost(x, y) { return path('M' + x + ',' + (y - 16) + ' V' + (y + 16) + ' M' + (x - 14) + ',' + (y - 8) + ' L' + (x + 14) + ',' + (y + 8) + ' M' + (x - 14) + ',' + (y + 8) + ' L' + (x + 14) + ',' + (y - 8), '#38bdf8', 5); }

  var figHook = card(steam(40, 44) + palm(62, 92) + sep(134) + drop(196, 40) + palm(192, 92) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLam = card(cube(56, 62) + go(90, 62, 124, 62, RED) + drop(150, 62) + sep(186) + big(286, 78, 'Q = λ·m', INK, 42), 126);
  var figPlate = card(path('M30,106 H376 M30,106 V14', INK, 4) + path('M36,98 L90,74', '#94a3b8', 6) + path('M90,74 H196', RED, 9) + path('M196,74 L330,24', '#94a3b8', 6) + cube(143, 38), 124);
  var figFreeze = card(drop(50, 62) + go(78, 62, 110, 62, BLUE) + cube(146, 62) + [[176, 34, 204, 18], [180, 62, 212, 62], [176, 90, 204, 106]].map(function (a) { return go(a[0], a[1], a[2], a[3], RED); }).join('') + sep(236) + frost(270, 40) + plantling(326), 124);

  /* learning part 2 */
  var figL = card(glass(56, 62, '#38bdf8') + go(90, 62, 122, 62, RED) + steam(140, 62) + sep(196) + big(304, 78, 'Q = L·m', INK, 36), 126);
  var figSweat = card(man(56) + drop(92, 44) + drop(26, 70) + go(116, 62, 150, 62, INK) + steam(172, 62) + sep(224) + thermo(262, 40) + go(288, 62, 320, 62, BLUE) + thermo(352, 72), 124);
  var figDew = card(steam(36, 62) + go(92, 62, 124, 62, BLUE) + glass(164, 62, '#bae6fd') + drop(202, 50) + drop(202, 86) + sep(228) + go(262, 62, 300, 62, RED) + thermo(344, 40), 124);

  /* learning part 3 */
  var figBars = card(tile(24, 18, 47, 22, '#94a3b8') + tile(24, 51, 37, 22, '#60a5fa') + tile(24, 84, 254, 22, '#fb923c') + big(108, 38, '420', INK, 24) + big(98, 71, '334', INK, 24) + big(324, 104, '2260', INK, 24), 124);
  var figAir = card(tile(24, 30, 86, 64, '#e0f2fe') + steam(48, 62) + go(118, 46, 176, 46, RED) + go(176, 80, 118, 80, BLUE) + tile(186, 30, 86, 64, '#fca5a5') + drop(230, 62) + go(284, 62, 330, 62, RED) + sun(362, 62), 124);

  /* questions */
  var figC1 = card(glass(50, 74, '#d97706') + tile(36, 10, 28, 26, '#bae6fd') + sep(108) + glass(168, 74, '#d97706') + drop(168, 24) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(moon(38, 40) + frost(92, 44) + plantling(148) + drop(200, 40) + drop(222, 78) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(man(56) + steam(92, 50) + thermo(176, 60) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(man(50) + [[92, 34], [126, 60], [98, 88], [160, 36], [152, 90], [196, 62]].map(function (p) { return drop(p[0], p[1]); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(cube(50, 62) + big(98, 74, '1', INK, 34) + sep(134) + steam(160, 62) + big(234, 74, '7', RED, 34) + big(332, 84, '?', RED, 54), 126);
  var figP4 = card(tile(30, 24, 110, 84, '#f8fafc') + cube(66, 76) + cube(110, 76) + go(194, 62, 152, 62, RED) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(man(50) + go(82, 62, 112, 62, INK) + steam(132, 62) + big(228, 73, '2400', INK, 30) + big(342, 84, '?', RED, 54), 126);
  var figA1 = card(pot(76, 74) + path('M36,54 H116 M76,54 V44', INK, 6) + fire(168, 100, 0.9) + path('M150,78 L186,104', RED, 6) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(tile(30, 30, 124, 60, '#facc15') + dot(56, 94, 13, INK) + dot(128, 94, 13, INK) + tile(42, 42, 26, 22, '#e0f2fe') + tile(78, 42, 26, 22, '#e0f2fe') + kid(184, 44, 0.9) + kid(214, 44, 0.9) + big(330, 84, '?', RED, 54), 126);
  var figA3 = card(tile(34, 18, 66, 88, '#e2e8f0') + path('M46,36 H88 M46,50 H88 M46,64 H88', INK, 4) + go(108, 50, 142, 50, BLUE) + drop(164, 36) + drop(190, 62) + drop(162, 88) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(cube(46, 62) + go(78, 62, 106, 62, RED) + drop(128, 62) + go(152, 62, 180, 62, RED) + go(152, 82, 180, 82, RED) + go(152, 42, 180, 42, RED) + steam(204, 62) + sep(262) + thermo(296, 56) + path('M326,54 H350 M326,70 H350', INK, 6), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-latent',
    version: 1,
    minutes: 45,
    summary: q('Muốn đổi thể thì phải trả một khoản nhiệt riêng, dù nhiệt độ không nhích. Con tính khoản đó khi tan, khi hoá hơi, và lúc nó được trả lại.', 'To change state, matter pays a separate bill of heat though its temperature does not move. Work it out for melting and vaporising, and see when it is paid back.'),
    terms: [q('nhiệt nóng chảy riêng', 'specific latent heat of fusion'), q('nhiệt hoá hơi riêng', 'specific latent heat of vaporisation'), q('sự ngưng tụ', 'condensation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-27', title: q('Nhiệt nóng chảy riêng, Vật lí 12', 'Grade 12 physics: specific latent heat of fusion (Vietnamese)'), url: 'https://www.youtube.com/watch?v=q3yUhBaTbAk' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Nhiệt hoá hơi riêng và nhiệt nóng chảy riêng (tiếng Anh)', 'Specific Latent Heat: Vaporisation and Fusion'), url: 'https://www.youtube.com/watch?v=VFwf1JldiJA' }
    ],
    steps: {
      hook: {
        scenario: q('Hai người cùng bị phỏng tay trong bếp. Một người dính vài giọt nước sôi. Người kia mở nắp nồi cơm, hơi nước phả vào. Nước và hơi đều 100 °C, vậy mà người bị hơi phả đau hơn nhiều.', 'Two people burn a hand in the kitchen. One is hit by a few drops of boiling water. The other opens a rice cooker and steam hits the hand. Both are at 100 °C, yet the steam burn hurts far more.'),
        prompt: q('Vì sao hơi nước làm bỏng nặng hơn?', 'Why does steam burn worse?'),
        figure: { svg: figHook, alt: q('Hơi nước và giọt nước trên bàn tay.', 'Steam and a drop above a hand.') },
        options: [
          { text: q('Hơi thật ra nóng hơn 100 °C nhiều', 'Steam is really far above 100 °C') },
          { text: q('Hơi có chất làm hỏng da', 'Steam holds something that harms skin') },
          { text: q('Hơi nhả thêm nhiệt khi đọng thành nước', 'Steam gives extra heat as it turns to water') }
        ],
        answer: 2,
        reveal: q('Chạm da, hơi đọng thành nước và trả lại toàn bộ nhiệt đã nhận lúc hoá hơi: mỗi gam hơn 2200 J. Sau đó nó mới là nước 100 °C, làm bỏng tiếp như thường. Mỗi gam hơi vì vậy đưa vào da nhiều nhiệt gấp mấy lần một gam nước sôi.', 'On skin, steam turns to water and gives back all the heat it took to vaporise: over 2200 J per gram. Only then is it 100 °C water, which burns as usual. So each gram of steam gives skin several times the heat of a gram of boiling water.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-latent/latent-lab',
        tasks: [
          { id: 'p12lh-t1', auto: true, text: q('Mở Công thức nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which formula. Get 4 cases right on the first guess.') },
          { id: 'p12lh-t2', auto: true, text: q('Mở Việc nào tốn hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which costs more. Get 4 cases right on the first guess.') },
          { id: 'p12lh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ngoài ly nước đá, con thấy hơi nước đọng ở đâu trong nhà?', 'Answer for yourself, then tick: besides an iced glass, where at home do you see vapour condense?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Rắn thành lỏng', 'Solid to liquid'), items: [
              { svg: figLam, alt: q('Đá thành nước; Q bằng lambda nhân m.', 'Ice to water; Q equals lambda times m.'), text: q('**Nhiệt nóng chảy riêng λ**: nhiệt làm **1 kg** chất rắn chảy hết ở nhiệt độ nóng chảy. **Q = λ·m**.', '**Specific latent heat of fusion λ**: heat to melt **1 kg** of a solid at its melting point. **Q = λ·m**.') },
              { svg: figPlate, alt: q('Đoạn nằm ngang trên đồ thị ứng với lúc tan.', 'The flat part of the graph is the melting.'), text: q('Khoản nhiệt này không làm nhiệt kế nhích. Với nước đá, λ khoảng **334 kJ/kg**.', 'This heat does not move the thermometer. For ice, λ is about **334 kJ/kg**.') },
              { svg: figFreeze, alt: q('Nước đông, nhiệt toả ra; sương giá và cây non.', 'Freezing water gives out heat; frost and a seedling.'), text: q('Khi **đông lại**, chất lỏng **trả lại** đúng khoản nhiệt đó cho xung quanh.', 'When it **freezes**, the liquid **gives back** exactly that heat to its surroundings.') }
          ] },
          { type: 'check', question: mc('p12lh-c1', 'predict',
            q('Hai ly trà nóng giống nhau. Ly đầu thả 150 g đá 0 °C, ly sau rót 150 g nước 0 °C, rồi khuấy đều. Ly nào mát hơn?', 'Two matching cups of hot tea. One gets 150 g of ice at 0 °C, the other 150 g of water at 0 °C. Stir both. Which ends up cooler?'),
            [
              [q('Bằng nhau, vì cùng 0 °C và cùng 150 g', 'Equal: both 0 °C, both 150 g'), q('Nước lạnh có phải tan ra nữa không?', 'Does cold water still have to melt?')],
              [q('Ly có đá, vì đá còn lấy nhiệt để tan', 'The ice one, as melting takes heat'), q('Tan xong nó mới là nước 0 °C rồi lại ấm lên tiếp.', 'Only then is it 0 °C water, which warms further.'), true],
              [q('Ly có nước, vì nước hoà vào nhanh hơn', 'The water one, since it mixes faster'), q('Hoà nhanh có làm nó lấy được nhiều nhiệt hơn không?', 'Does mixing fast make it take more heat?')],
              [q('Không ly nào mát đi nếu cứ khuấy hoài', 'Neither, if you keep on stirring'), q('Khuấy trà đá thì trà có nóng lên không?', 'Does stirring iced tea make it hot?')]
            ],
            q('150 g đá lấy khoảng 50 kJ chỉ để tan. Vì vậy vài cục đá làm mát hơn hẳn chừng ấy nước lạnh.', '150 g of ice takes about 50 kJ just to melt. So a few cubes cool far better than as much cold water.'),
            { svg: figC1, alt: q('Một ly thả đá, một ly rót nước.', 'One cup with ice, one with water.') }) },
          { type: 'chain', title: q('Lỏng thành hơi', 'Liquid to vapour'), items: [
              { svg: figL, alt: q('Nước thành hơi; Q bằng L nhân m.', 'Water to vapour; Q equals L times m.'), text: q('**Nhiệt hoá hơi riêng L**: nhiệt làm **1 kg** chất lỏng thành hơi ở một nhiệt độ. **Q = L·m**.', '**Specific latent heat of vaporisation L**: heat to turn **1 kg** of liquid into vapour at one temperature. **Q = L·m**.') },
              { svg: figSweat, alt: q('Mồ hôi bay hơi, nhiệt kế giảm.', 'Sweat evaporates and the reading falls.'), text: q('**Bay hơi thu nhiệt** từ chỗ nó rời đi. Cơ thể, vườn cây và quạt hơi nước mát nhờ vậy.', '**Evaporation takes heat** from what it leaves. Bodies, gardens and mist coolers cool this way.') },
              { svg: figDew, alt: q('Hơi nước đọng ngoài ly lạnh, nhiệt toả ra.', 'Vapour condenses on a cold glass, giving out heat.'), text: q('**Ngưng tụ toả nhiệt**: hơi thành lỏng thì trả lại đúng phần nhiệt đã lấy khi hoá hơi.', '**Condensing gives out heat**: vapour turning liquid returns just what it took to vaporise.') }
          ] },
          { type: 'check', question: mc('p12lh-c2', 'explain',
            q('Đêm sương giá, nông dân Đà Lạt phun nước lên vườn rau suốt đêm. Nước đông thành băng mà rau bên trong lại đỡ chết. Vì sao?', 'On a frosty night, Da Lat farmers spray water on vegetables all night. It freezes, yet the plants inside survive better. Why?'),
            [
              [q('Vì băng ấm hơn không khí bình thường', 'Ice is warmer than normal air'), q('Băng có bao giờ ấm hơn 0 °C không?', 'Is ice ever warmer than 0 °C?')],
              [q('Vì tiếng nước đuổi hơi lạnh đi', 'The sound of water drives cold off'), q('Âm thanh có mang hơi lạnh đi chỗ khác không?', 'Can sound carry cold away?')],
              [q('Vì nước đông lại thì toả nhiệt', 'Water gives out heat as it sets'), q('Mỗi kg nước đông nhả ra hơn 330 kJ cho lá.', 'Each kg that freezes releases over 330 kJ to the leaves.'), true],
              [q('Vì rau uống nước nên hết lạnh', 'The plants drink and stop being cold'), q('Uống nước 0 °C có làm ai ấm lên không?', 'Does drinking 0 °C water warm anyone?')]
            ],
            q('Phải phun liên tục tới khi trời ấm. Ngừng giữa chừng thì hết nguồn nhiệt, băng lại lấy nhiệt của cây.', 'It must go on until the air warms. Stop midway and the supply of heat ends, and the plants lose heat again.'),
            { svg: figC2, alt: q('Đêm lạnh, cây non, giọt nước.', 'A cold night, a seedling and drops.') }) },
          { type: 'chain', title: q('So sánh và ứng dụng', 'Comparing and using it'), items: [
              { svg: figBars, alt: q('Ba thanh: đun nóng, làm tan, hoá hơi.', 'Three bars: warming, melting, vaporising.'), text: q('Với 1 kg nước: đun từ 0 tới 100 °C tốn 420 kJ, làm tan 334 kJ, hoá hơi tới **2260 kJ**.', 'For 1 kg of water: warming from 0 to 100 °C takes 420 kJ, melting 334 kJ, vaporising **2260 kJ**.') },
              { svg: figAir, alt: q('Bay hơi trong nhà, đọng lại ngoài trời.', 'Vaporising indoors, condensing outdoors.'), text: q('**Máy lạnh, tủ lạnh**: chất lỏng hoá hơi ở trong để **lấy nhiệt**, rồi đọng lại ở ngoài để **nhả nhiệt**.', '**Air conditioners, fridges**: liquid vaporises inside to **take heat**, then condenses outside to **release it**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi λ và L là số cố định. Thật ra L nhỏ dần khi nóng lên: mồ hôi ở da cần khoảng 2400 kJ/kg, nước sôi cần 2260.', 'We treat λ and L as fixed. In fact L falls as things get hotter: sweat on skin needs about 2400 kJ/kg, boiling water 2260.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tan tốn ít, hoá hơi tốn nhiều, nhiệt độ đứng yên.', 'Melting costs little, vaporising much; temperature holds.') },
        keyPoints: [
          { svg: figLam, alt: q('Nóng chảy.', 'Melting.'), text: q('Tan: Q = λ·m. Đông lại thì toả ra bằng vậy.', 'Melting: Q = λ·m. Freezing gives out the same.') },
          { svg: figL, alt: q('Hoá hơi.', 'Vaporising.'), text: q('Hoá hơi: Q = L·m. Ngưng tụ thì toả ra bằng vậy.', 'Vaporising: Q = L·m. Condensing gives it back.') },
          { svg: figPlate, alt: q('Đoạn nằm ngang.', 'The flat part.'), text: q('Đang đổi thể: có nhiệt vào mà nhiệt độ đứng yên.', 'During a change: heat goes in, temperature holds.') }
        ],
        links: [
          { lesson: 'p12-heat-capacity', note: q('Chưa đổi thể thì dùng Q = m·c·ΔT.', 'With no change of state use Q = m·c·ΔT.') },
          { lesson: 'p12-states', note: q('Hạt rời hàng khi tan, rời hẳn nhau khi hoá hơi.', 'Particles break rank in melting, part in vaporising.') }
        ]
      },
      practice: {
        questions: [
          mc('p12lh-p1', 'find-error',
            q('Khoa giải thích: “Mồ hôi bay hơi thì toả nhiệt ra, nên da con mát.” Khoa nhầm ở chỗ nào?', 'Khoa explains: “When sweat evaporates it gives out heat, so skin feels cool.” Where is the mistake?'),
            [
              [q('Mồ hôi không bay hơi, nó chỉ chảy xuống', 'Sweat never evaporates; it just runs down'), q('Áo ướt mồ hôi để một lát thì sao?', 'What becomes of a sweaty shirt later?')],
              [q('Da không mát đi, chỉ là tưởng tượng', 'Skin does not cool; you just imagine it'), q('Đo nhiệt độ da lúc có gió thì thấy gì?', 'What does a skin thermometer show in wind?')],
              [q('Mồ hôi mát sẵn từ trong người ra', 'Sweat is already cold inside the body'), q('Trong người nóng bao nhiêu độ?', 'How warm is it inside you?')],
              [q('Bay hơi thu nhiệt từ da, không toả ra', 'Evaporation takes heat from the skin'), q('Muốn rời đi, hạt nước phải lấy năng lượng của da.', 'To leave, water must take energy from the skin.'), true]
            ],
            q('Tắm xong bật quạt thấy lạnh hơn cũng vì vậy: gió giúp nước bay nhanh, nhiệt mất nhanh.', 'That is why a fan feels colder after a shower: wind speeds up evaporation, so heat leaves faster.'),
            { svg: figP1, alt: q('Người đang ra mồ hôi, hơi bay lên.', 'A sweating person and rising vapour.') }),
          mc('p12lh-p2', 'what-if',
            q('Trưa oi bức, không khí ẩm gần 100%. Con đá banh, mồ hôi chảy ròng ròng mà không khô. Chuyện gì dễ xảy ra?', 'A muggy noon with humidity near 100%. You play football; sweat pours but will not dry. What is likely?'),
            [
              [q('Mát hơn ngày khô, vì mồ hôi nhiều hơn', 'Cooler than a dry day, with more sweat'), q('Mồ hôi chảy xuống đất có lấy nhiệt để hoá hơi không?', 'Does sweat dripping off use heat to vaporise?')],
              [q('Không sao cả, vì người tự quen với nóng', 'Nothing, as bodies just get used to heat'), q('Cơ thể đang mất nhiệt bằng cách nào lúc này?', 'How is your body shedding heat right now?')],
              [q('Người khó hạ nhiệt, dễ bị say nóng', 'Hard to cool down; heatstroke is a risk'), q('Nước không bay hơi thì không mang nhiệt đi.', 'Without evaporating, water carries no heat off.'), true],
              [q('Mồ hôi đông lại thành muối trên da', 'Sweat freezes into salt on the skin'), q('Muối còn lại khi nước đi đâu mất?', 'Salt is left when the water has gone where?')]
            ],
            q('Ngày ẩm nóng nên đá banh sáng sớm hoặc chiều muộn, nghỉ và uống nước thường xuyên. Chóng mặt, buồn nôn thì dừng ngay, vào chỗ mát.', 'On hot humid days play early or late, and rest and drink often. If dizzy or sick, stop at once and get somewhere cool.'),
            { svg: figP2, alt: q('Người giữa không khí đầy hơi nước.', 'A person in very damp air.') }),
          mc('p12lh-p3', 'explain',
            q('Cùng 1 kg nước, làm hoá hơi tốn nhiệt gấp gần 7 lần làm tan đá. Vì sao chênh nhiều vậy?', 'For the same 1 kg of water, turning it to vapour takes nearly 7 times the heat of melting it as ice. Why such a gap?'),
            [
              [q('Vì hơi nước nặng hơn nước đá', 'Vapour is heavier than ice'), q('Cùng 1 kg thì cái nào nặng hơn?', 'At 1 kg each, which is heavier?')],
              [q('Vì phải kéo phân tử rời hẳn nhau', 'Molecules must be pulled right apart'), q('Lúc tan, chúng chỉ mới lệch hàng, vẫn ở sát nhau.', 'In melting they just break rank and stay close.'), true],
              [q('Vì 100 °C lớn hơn 0 °C đúng 7 lần', '100 °C is exactly 7 times 0 °C'), q('Nhân 0 với 7 thì được bao nhiêu?', 'What is 7 times 0?')],
              [q('Vì lửa dưới nồi nước yếu hơn lửa lò', 'The flame under a pot is weaker'), q('Lửa yếu làm lâu hơn. Nó có đổi lượng nhiệt cần không?', 'A weak flame takes longer. Does it change the heat needed?')]
            ],
            q('Nhờ vậy hơi nước chở được rất nhiều nhiệt: nhà máy dùng nó để sưởi, hấp, và quay tua-bin.', 'So steam can carry a huge amount of heat: factories use it for heating, steaming and turning turbines.'),
            { svg: figP3, alt: q('Tan ứng với 1, hoá hơi ứng với 7.', 'Melting is 1, vaporising is 7.') }),
          {
            id: 'p12lh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thùng xốp giữ cá có 5 kg đá ở 0 °C. Mỗi giờ có 167 kJ nhiệt lọt vào. Mỗi kg đá cần 334 kJ để tan. Mấy giờ thì đá tan hết?', 'A foam fish box holds 5 kg of ice at 0 °C. Each hour 167 kJ of heat leaks in. Each kg of ice needs 334 kJ to melt. In how many hours is it all melted?'),
            figure: { svg: figP4, alt: q('Thùng đá và nhiệt lọt vào.', 'An ice box with heat leaking in.') },
            answer: 10, tolerance: 0, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 2, feedback: q('Đó là cho một kg. Trong thùng có mấy kg?', 'That is for one kg. How many are in the box?') },
              { value: 1670, feedback: q('Đó là tổng số kJ. Mỗi giờ lọt vào bao nhiêu?', 'That is the total in kJ. How much leaks in each hour?') }
            ],
            wrongFeedback: q('Tìm tổng nhiệt làm tan hết đá trước.', 'First find the total heat to melt all the ice.'),
            hint: q('Khối lượng × 334, rồi chia cho mỗi giờ.', 'Mass × 334, then divide by the hourly leak.'),
            explain: q('5 × 334 : 167 = 10 giờ. Muốn giữ lâu hơn: thùng dày hơn, đậy kín, để chỗ râm, và đừng mở hoài.', '5 × 334 : 167 = 10 hours. To last longer: a thicker box, a tight lid, shade, and fewer openings.')
          },
          {
            id: 'p12lh-p5', type: 'order', kind: 'predict',
            prompt: q('Máy lạnh chở nhiệt từ trong phòng ra ngoài trời. Bắt đầu ở cục lạnh trong phòng, xếp thứ tự.', 'An air conditioner carries heat from a room to outdoors. Starting at the indoor unit, put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chất lỏng lạnh hoá hơi, hút nhiệt của phòng', 'Cold liquid vaporises, taking the room’s heat') },
              { text: q('Máy nén ép hơi, hơi nóng hẳn lên', 'A compressor squeezes the vapour hot') },
              { text: q('Ngoài trời, hơi đọng lại và nhả nhiệt', 'Outdoors it condenses and gives out heat') },
              { text: q('Qua van hẹp, chất lỏng lạnh đi, quay vào', 'Through a narrow valve it cools and returns') }
            ],
            wrongFeedback: q('Trong phòng cần lấy nhiệt đi. Đổi thể nào thu nhiệt?', 'Indoors heat must be removed. Which change takes heat in?'),
            hint: q('Hoá hơi, nén, đọng, qua van.', 'Vaporise, squeeze, condense, valve.'),
            explain: q('Tủ lạnh cũng vậy, nên lưng tủ ấm. Đừng kê sát tường, để nhiệt còn chỗ thoát.', 'A fridge does the same, so its back is warm. Do not push it against the wall; let the heat escape.')
          },
          mc('p12lh-p6', 'compute',
            q('Chạy bộ một buổi, 0,5 kg mồ hôi bay hơi khỏi da. Ở nhiệt độ da, mỗi kg cần khoảng 2400 kJ. Mồ hôi mang đi bao nhiêu nhiệt?', 'In one run 0.5 kg of sweat evaporates off your skin. At skin temperature each kg needs about 2400 kJ. How much heat is carried off?'),
            [
              [q('1200 kJ', '1200 kJ'), q('Nửa kg thì lấy một nửa.', 'Half a kg takes half.'), true],
              [q('4800 kJ', '4800 kJ'), q('Con chia cho 0,5 hay nhân với 0,5?', 'Did you divide by 0.5 or multiply?')],
              [q('2400 kJ', '2400 kJ'), q('Đó là của một kg. Ở đây có một kg không?', 'That is for one kg. Is there one kg here?')],
              [q('2900 kJ', '2900 kJ'), q('Khối lượng và nhiệt thì cộng với nhau được không?', 'Can mass and heat be added together?')]
            ],
            q('0,5 × 2400 = 1200 kJ, đủ đun gần 4 kg nước từ 25 °C tới sôi. Mất nước chừng đó thì phải uống bù.', '0.5 × 2400 = 1200 kJ, enough to bring nearly 4 kg of water from 25 °C to the boil. Drink to replace that water.'),
            { svg: figP6, alt: q('Người ra mồ hôi, số 2400.', 'A sweating person and the number 2400.') })
        ]
      },
      apply: {
        intro: q('Nồi hấp, xe buýt vào bến, và chiếc quạt hơi nước mùa nồm.', 'A steamer, a bus at its stop, and a mist cooler in the damp season.'),
        questions: [
          mc('p12lh-a1', 'real-world',
            q('Nồi hấp vừa tắt bếp, nắp còn đậy kín, bên trong đầy hơi. Con cần lấy bánh ra. Con làm sao?', 'The steamer has just been switched off, its lid shut and full of steam. You need to take the buns out. How?'),
            [
              [q('Đợi một lát, mở nắp nghiêng ra phía xa mặt', 'Wait, then tilt the lid open away from you'), q('Hơi đọng trên da nhả ra rất nhiều nhiệt.', 'Steam condensing on skin releases a great deal of heat.'), true],
              [q('Mở toang nắp thật nhanh rồi cúi xuống nhìn', 'Whip the lid off and lean over to look'), q('Hơi bay lên thì gặp cái gì trước?', 'As steam rises, what does it meet first?')],
              [q('Thò tay vào liền, vì bếp đã tắt nên hết nóng', 'Reach right in, since the stove is off'), q('Tắt bếp thì hơi trong nồi nguội ngay không?', 'Does the steam cool the moment you switch off?')],
              [q('Quấn khăn ướt quanh tay rồi cầm nắp cho mát', 'Wrap a wet cloth on your hand and grip the lid'), q('Khăn ướt truyền nhiệt nhanh hay chậm hơn khăn khô?', 'Does a wet cloth pass heat faster than a dry one?')]
            ],
            q('Lỡ bị bỏng hơi: xả nước mát khoảng 20 phút. Bỏng ở mặt, mắt, hay vùng rộng thì đi cấp cứu.', 'If steam burns you, run cool water for about 20 minutes. For burns on the face or eyes, or wide ones, go to emergency.'),
            { svg: figA1, alt: q('Nồi hấp có nắp, bếp đã tắt.', 'A lidded steamer, stove off.') }),
          mc('p12lh-a2', 'connect',
            q('Xe buýt vào bến cho khách xuống. Máy vẫn nổ, vẫn tốn xăng, mà đồng hồ tốc độ đứng yên ở 0. Giống điều gì trong bài?', 'A bus stops to let people off. The engine runs and burns fuel, yet the speedometer stays at 0. What is this like?'),
            [
              [q('Nước ấm lên dần', 'Water slowly warming'), q('Lúc đó nhiệt kế đứng yên hay chạy?', 'Is the reading still or moving then?')],
              [q('Trà nguội trong phòng', 'Tea cooling in a room'), q('Ở đó có cấp thêm nhiệt không?', 'Is heat being supplied there?')],
              [q('Sắt nóng nhanh hơn nước', 'Iron warming faster than water'), q('Có so hai chất ở đây không?', 'Are two substances compared here?')],
              [q('Đá tan ở 0 °C mãi', 'Ice melting at a steady 0 °C'), q('Vẫn nhận nhiệt, nhưng dùng cho việc khác.', 'Heat still comes in, but goes to another job.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xăng nổ máy tại chỗ là phí, còn nhiệt làm tan đá sẽ được trả lại khi nước đông.', 'The picture breaks at one point: idling wastes fuel, while the heat of melting is given back when water freezes.'),
            { svg: figA2, alt: q('Xe buýt đang dừng, khách xuống.', 'A stopped bus with people getting off.') }),
          {
            id: 'p12lh-a3', type: 'open', kind: 'explain',
            prompt: q('Phòng con kín, đang mùa nồm ẩm. Ba thấy quảng cáo quạt hơi nước “mát như máy lạnh” nên định mua. Con khuyên gì?', 'Your room is closed up in the damp season. Dad sees an ad for a water-mist cooler “as cold as an air conditioner” and wants it. Your advice?'),
            figure: { svg: figA3, alt: q('Quạt hơi nước thổi giọt nước.', 'A mist cooler blowing droplets.') },
            points: [
              q('Nước bay hơi lấy nhiệt của không khí nên làm mát.', 'Evaporating water takes heat from air, so it cools.'),
              q('Trời ẩm thì nước khó bay hơi, gần như không mát.', 'In damp air water hardly evaporates, so it barely cools.'),
              q('Phòng kín càng ẩm thêm, dễ mốc; nên hút ẩm hoặc máy lạnh.', 'A closed room gets damper and mouldy; use a dehumidifier or AC.')
            ],
            model: q('Ba ơi, quạt này mát nhờ nước bay hơi lấy nhiệt của không khí. Trời đang nồm, không khí đầy hơi nước rồi, nước không bay thêm được bao nhiêu, phòng kín lại càng ẩm và mốc. Quạt đó hợp với trưa hè khô nóng, chỗ thoáng. Mùa này nhà mình cần máy hút ẩm hoặc máy lạnh hơn.', 'Dad, it cools because evaporating water takes heat from the air. Right now the air is already full of vapour, so little more can evaporate, and a closed room gets damper and mouldy. It suits hot, dry noons in open spaces. This season a dehumidifier or air conditioner is better.'),
            explain: q('Dùng quạt hơi nước thì mở cửa cho thoáng và rửa thùng nước thường xuyên để khỏi sinh vi khuẩn.', 'With a mist cooler, open windows and wash its tank often so germs do not grow.')
          }
        ],
        mission: q('Quấn khăn giấy ướt quanh một lon nước, lon kia để khô. Đặt cả hai trước quạt 30 phút rồi đo hoặc sờ. Lon nào mát hơn? Nhiệt đã đi đâu?', 'Wrap one can of drink in wet tissue and leave another dry. Put both in front of a fan for 30 minutes, then measure or feel. Which is cooler? Where did the heat go?')
      },
      review: {
        cards: [
          { id: 'p12lh-r1', front: q('Công thức nhiệt để làm nóng chảy?', 'What is the formula for heat of melting?'), back: q('Q = λ·m.', 'Q = λ·m.') },
          { id: 'p12lh-r2', front: q('Công thức nhiệt để hoá hơi?', 'What is the formula for heat of vaporising?'), back: q('Q = L·m.', 'Q = L·m.') },
          { id: 'p12lh-r3', front: q('Hơi nước đọng lại thì thu hay toả nhiệt?', 'Does condensing vapour take in or give out heat?'), back: q('Toả nhiệt.', 'It gives out heat.') },
          { id: 'p12lh-r4', front: q('Vì sao L lớn hơn λ nhiều?', 'Why is L much larger than λ?'), back: q('Hoá hơi phải kéo các phân tử rời hẳn nhau.', 'Vaporising must pull molecules right apart.') },
          { id: 'p12lh-r5', front: q('Vì sao ngày ẩm khó mát?', 'Why is it hard to cool down on a humid day?'), back: q('Mồ hôi khó bay hơi nên ít lấy nhiệt đi.', 'Sweat hardly evaporates, so little heat leaves.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
