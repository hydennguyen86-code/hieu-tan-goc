/* Lesson: b11-animal-repro — Sinh sản ở động vật (Sinh học 11, Chương 4, Bài 27). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-animal-repro/birth-lab'].model, D = M.draw;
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

  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function sperm(x, y) { return path('M' + (x - 34) + ',' + y + ' Q' + (x - 25) + ',' + (y - 11) + ' ' + (x - 16) + ',' + y + ' Q' + (x - 9) + ',' + (y + 8) + ' ' + x + ',' + y, BLUE, 4) + dot(x, y, 7, '#93c5fd'); }
  function egg(x, y) { return oval(x, y, 20, 27, '#fff7ed') + dot(x, y + 5, 10, '#fbbf24'); }
  function cells(x, y) { return dots([[x - 8, y - 8], [x + 8, y - 8], [x - 8, y + 8], [x + 8, y + 8]], '#fda4af'); }
  function shark(x, y, k) { return '<path d="M' + (x - 50 * k) + ',' + y + ' Q' + x + ',' + (y - 34 * k) + ' ' + (x + 40 * k) + ',' + (y - 2 * k) + ' L' + (x + 60 * k) + ',' + (y - 22 * k) + ' V' + (y + 18 * k) + ' L' + (x + 40 * k) + ',' + (y + 4 * k) + ' Q' + x + ',' + (y + 22 * k) + ' ' + (x - 50 * k) + ',' + y + ' Z M' + (x - 8 * k) + ',' + (y - 17 * k) + ' L' + (x + 8 * k) + ',' + (y - 40 * k) + ' L' + (x + 14 * k) + ',' + (y - 14 * k) + ' Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 32 * k, y - 5 * k, 3 * k, INK); }
  function star(x, y, r, c) { var p = [], i, a; for (i = 0; i < 10; i += 1) { a = Math.PI * i / 5 - Math.PI / 2; p.push(Math.round(x + (i % 2 ? r * 0.45 : r) * Math.cos(a)) + ',' + Math.round(y + (i % 2 ? r * 0.45 : r) * Math.sin(a))); } return '<path d="M' + p.join(' L') + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function baby(x, y) { return dot(x, y - 12, 14, '#fcd9b6') + oval(x + 5, y + 16, 22, 15, '#fcd9b6'); }

  var figHook = card(tile(16, 16, 250, 94, '#bae6fd') + shark(92, 68, 1) + shark(214, 78, 0.5) + big(336, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figOne = card(oval(34, 62, 20, 24, '#86efac') + oval(62, 48, 12, 12, '#86efac') + sep(94) + star(140, 62, 32, '#fb923c') + sep(186) + dot(222, 62, 18, '#fde047') + go(250, 62, 282, 62, INK) + bee(330, 66), 124);
  var figTwo = card(sperm(52, 62) + big(84, 72, '+', INK, 28) + dot(122, 62, 18, '#fde047') + go(150, 62, 182, 62, INK) + dot(210, 62, 18, '#fda4af') + go(238, 62, 270, 62, INK) + duck(308, 84, 0.7) + duck(364, 60, 0.5), 124);
  var figWhere = card(tile(16, 20, 164, 86, '#bae6fd') + sperm(64, 44) + sperm(70, 82) + dots([[112, 44], [140, 66], [116, 86]], '#fde047') + sep(200) + oval(296, 62, 76, 44, '#fecaca') + sperm(278, 62) + dot(318, 62, 12, '#fde047'), 124);

  /* learning part 2 */
  var figBirth = card(egg(48, 62) + sep(94) + oval(170, 62, 54, 40, '#fecaca') + oval(150, 62, 12, 18, '#fff7ed') + oval(188, 62, 12, 18, '#fff7ed') + sep(246) + oval(320, 62, 62, 46, '#fecaca') + oval(280, 62, 9, 24, '#b91c1c') + path('M290,62 Q302,46 314,60', '#dc2626', 5) + baby(330, 60), 124);
  var figHuman = card(dot(36, 62, 14, '#fde047') + go(58, 62, 86, 62, INK) + sperm(134, 62) + dot(154, 62, 13, '#fde047') + go(176, 62, 204, 62, INK) + cells(230, 62) + go(252, 62, 280, 62, INK) + oval(336, 62, 46, 42, '#fecaca') + baby(334, 58), 124);
  var figHormone = card(oval(44, 46, 26, 28, '#fcd9b6') + dot(44, 46, 7, RED) + go(80, 46, 112, 46, '#7c3aed') + dot(142, 46, 17, '#fde047') + go(170, 46, 202, 46, '#db2777') + oval(258, 56, 44, 40, '#fecaca') + path('M226,56 Q258,96 290,56', '#dc2626', 9) + path('M306,24 Q340,4 372,24 V84 M360,70 L372,86 L384,70', '#94a3b8', 4), 124);

  /* learning part 3 */
  var figFarm = card(tile(20, 30, 44, 74, '#e0f2fe') + sperm(56, 62) + go(78, 62, 108, 62, INK) + '<ellipse cx="164" cy="62" rx="38" ry="22" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(208, 44, 13, '#fff') + dots([[152, 56], [176, 68]], INK) + path('M142,82 V106 M186,82 V106', INK, 5) + sep(240) + dot(286, 40, 15, '#fde047') + path('M286,58 V68', INK, 6) + egg(346, 62), 124);
  var figPlan = card(man(40) + man(92) + sep(126) + '<path d="M182,28 L224,40 V66 Q220,96 182,108 Q144,96 140,66 V40 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + path('M162,66 L178,82 L206,50', '#16a34a', 8) + sep(240) + tile(284, 24, 72, 80, '#fff') + path('M320,42 V86 M298,64 H342', RED, 14), 124);

  /* questions */
  var figC1 = card(path('M40,20 L104,104', RED, 5) + star(72, 62, 40, '#fb923c') + path('M72,14 V110', RED, 5) + tile(150, 40, 90, 60, '#bae6fd') + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(fish(60, 62) + dots([[122, 40], [140, 56], [124, 72], [146, 84], [158, 38], [164, 68]], '#fde047') + sep(186) + path('M216,76 V104 M244,76 V104', '#94a3b8', 12) + oval(232, 62, 30, 22, '#94a3b8') + path('M262,58 Q286,62 282,96', '#94a3b8', 9) + oval(260, 48, 16, 17, '#cbd5e1') + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(man(40) + man(98) + big(148, 73, '+', INK, 28) + dot(196, 60, 20, '#fda4af') + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(tile(20, 66, 150, 40, '#cbd5e1') + egg(50, 56) + egg(95, 56) + egg(140, 56) + sun(214, 60) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(tile(20, 28, 92, 78, '#bae6fd') + dots([[48, 60], [66, 74], [82, 56]], '#fde047') + sep(130) + path('M146,104 Q196,76 246,104', '#eab308', 9) + oval(196, 66, 19, 14, '#fff7ed') + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(fish(58, 62) + big(158, 50, '2/3', '#16a34a', 30) + big(158, 102, '1/100', BLUE, 28) + big(320, 84, '?', RED, 54), 126);
  var figP5 = card(cells(66, 62) + sep(130) + dot(196, 62, 16, '#fde047') + sep(262) + sperm(322, 62) + dot(342, 62, 13, '#fde047'), 124);
  var figP6 = card(oval(48, 62, 22, 26, '#86efac') + oval(80, 48, 12, 12, '#86efac') + big(160, 73, '×2', '#16a34a', 30) + big(236, 73, '10', INK, 30) + big(332, 84, '?', RED, 54), 126);
  var figA1 = card(oval(74, 62, 54, 46, '#fecaca') + baby(72, 58) + tile(160, 46, 56, 58, '#c4b5fd') + tile(172, 30, 32, 16, '#7c3aed') + big(320, 84, '?', RED, 54), 126);
  var figA2 = card(path('M16,92 Q56,72 96,92 Q136,112 176,92 Q206,78 236,92', '#0284c7', 7) + [40, 104, 168].map(function (x) { return tile(x, 40, 40, 22, '#bbf7d0') + tile(x + 40, 46, 12, 10, '#a16207'); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(man(40) + man(94) + tile(136, 30, 84, 70, '#fef3c7') + path('M178,32 V98', INK, 4) + big(320, 84, '?', RED, 54), 126);
  var figSummary = card(oval(34, 66, 18, 22, '#86efac') + oval(58, 50, 11, 11, '#86efac') + sep(86) + sperm(136, 62) + dot(160, 62, 14, '#fde047') + sep(194) + egg(230, 62) + sep(264) + oval(330, 62, 54, 44, '#fecaca') + baby(328, 58), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-animal-repro',
    version: 1,
    minutes: 45,
    summary: q('Một mình cũng sinh con được, hai con thì gặp nhau ở đâu, phôi lớn lên bằng gì. Con so các cách ấy, rồi xem một em bé bắt đầu ra sao.', 'Some animals breed alone; for pairs, where do egg and sperm meet, and what feeds the embryo? Compare the ways, then see how a baby begins.'),
    terms: [q('thụ tinh', 'fertilisation'), q('trinh sinh', 'parthenogenesis'), q('nhau thai', 'placenta'), q('tránh thai', 'contraception')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học nhanh 6 phút', verified: '2026-12-27', title: q('Sinh 11, Bài 27: Sinh sản ở động vật', 'Grade 11 biology: reproduction in animals (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nOICsenQs8c' },
      { kind: 'video', lang: 'en', source: 'Study Slices', verified: '2026-12-27', title: q('Sinh sản hữu tính và vô tính khác nhau thế nào (tiếng Anh)', 'Sexual and Asexual Reproduction: the difference'), url: 'https://www.youtube.com/watch?v=oMRo2R49Akc' }
    ],
    steps: {
      hook: {
        scenario: q('Một bể ở vườn thú chỉ có mấy con cá mập cái, nuôi từ nhỏ, chưa hề gặp con đực. Một sáng, người ta thấy có một con cá mập con đang bơi.', 'A zoo tank held just a few female sharks, kept from a young age, that had never met a male. One morning a baby shark was swimming there.'),
        prompt: q('Con non từ đâu ra?', 'Where did the baby come from?'),
        figure: { svg: figHook, alt: q('Cá mập lớn và cá mập con trong bể.', 'A big shark and a baby shark in a tank.') },
        options: [
          { text: q('Có người lén thả con đực vào', 'Someone sneaked a male in') },
          { text: q('Trứng theo nước biển trôi vào bể', 'An egg drifted in with the seawater') },
          { text: q('Trứng của cá mẹ tự lớn thành con', 'The mother’s egg grew by itself') }
        ],
        answer: 2,
        reveal: q('Xét nghiệm gene cho thấy con non chỉ có gene của mẹ. Trứng không cần tinh trùng mà vẫn phát triển, gọi là trinh sinh. Ở ong, việc này xảy ra thường xuyên; ở cá mập thì rất hiếm.', 'Gene tests showed the baby had genes from its mother alone. An egg can develop with no sperm; this is called parthenogenesis. In bees it is routine; in sharks it is very rare.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-animal-repro/birth-lab',
        tasks: [
          { id: 'b11ar-t1', auto: true, text: q('Mở Gặp nhau ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where they meet. Get 4 cases right on the first guess.') },
          { id: 'b11ar-t2', auto: true, text: q('Mở Ra đời kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How they are born. Get 4 cases right on the first guess.') },
          { id: 'b11ar-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao động vật trên cạn hầu hết thụ tinh trong?', 'Answer for yourself, then tick: why do most land animals use internal fertilisation?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một mình hay hai con', 'Alone or in pairs'), items: [
              { svg: figOne, alt: q('Nảy chồi; sao biển; trứng thành ong.', 'Budding; a starfish; an egg becoming a bee.'), text: q('**Vô tính**: nảy chồi, phân đôi, phân mảnh, **trinh sinh** (trứng không thụ tinh mà lớn, như ong đực). Nhanh, chỉ cần một con.', '**Asexual**: budding, splitting, fragmentation, **parthenogenesis** (an unfertilised egg develops, as in male bees). Fast, one parent.') },
              { svg: figTwo, alt: q('Tinh trùng cộng trứng thành hợp tử, rồi các con khác nhau.', 'Sperm plus egg make a zygote, then varied young.'), text: q('**Hữu tính**: tinh trùng nhập trứng thành **hợp tử**. Con mang gene của cả hai nên mỗi đứa một khác.', '**Sexual**: sperm joins egg to make a **zygote**. Young carry genes from both, so each one differs.') },
              { svg: figWhere, alt: q('Gặp nhau trong nước; gặp nhau trong cơ thể.', 'Meeting in water; meeting inside the body.'), text: q('**Thụ tinh ngoài** cần nước, tốn nhiều trứng. **Thụ tinh trong** ít trứng hơn, không cần nước, hợp với đời sống trên cạn.', '**External fertilisation** needs water and many eggs. **Internal** takes fewer eggs and no water, which suits life on land.') }
          ] },
          { type: 'check', question: mc('b11ar-c1', 'predict',
            q('Sao biển ăn hết hàu nuôi. Người nuôi bắt chúng, chặt đôi rồi ném trả xuống biển. Vài tháng sau thì sao?', 'Starfish eat farmed oysters. The farmers catch them, chop them in half and throw them back. What happens some months later?'),
            [
              [q('Hàu tự mọc gai để chống lại chúng', 'The oysters grow spines to fight back'), q('Vài tháng có đủ để đổi gene không?', 'Are a few months enough to change genes?')],
              [q('Sao biển đông hơn trước', 'There are more starfish than before'), q('Mỗi nửa còn phần giữa thì mọc lại thành con đủ cánh.', 'Each half with part of the centre regrows into a whole animal.'), true],
              [q('Vùng đó hết sạch sao biển', 'The area has no starfish left'), q('Con vật này có chết khi mất một phần người không?', 'Does this animal die when it loses a part?')],
              [q('Mỗi nửa sống yên, không ăn nữa', 'Each half lives on but never eats'), q('Muốn mọc lại phần mất thì cần gì?', 'What is needed to regrow a lost part?')]
            ],
            q('Kiểu này gọi là phân mảnh. Ngày nay người ta gom lên bờ phơi khô, không chặt rồi ném xuống nữa.', 'This is called fragmentation. Today people bring them ashore to dry, and no longer chop and throw them back.'),
            { svg: figC1, alt: q('Sao biển bị cắt, mặt nước.', 'A starfish being cut, and water.') }) },
          { type: 'chain', title: q('Từ hợp tử tới con non', 'From zygote to young'), items: [
              { svg: figBirth, alt: q('Trứng; trứng trong bụng mẹ; thai nối nhau thai.', 'An egg; eggs inside the mother; a fetus with a placenta.'), text: q('**Đẻ trứng**: phôi ăn noãn hoàng. **Đẻ trứng thai**: trứng nở trong bụng. **Đẻ con**: phôi được nuôi qua **nhau thai**.', '**Egg-laying**: the embryo eats yolk. **Ovoviviparous**: eggs hatch inside. **Live birth**: the embryo is fed by the **placenta**.') },
              { svg: figHuman, alt: q('Trứng, thụ tinh, cụm tế bào, thai.', 'An egg, fertilisation, a ball of cells, a fetus.'), text: q('Ở người: trứng thụ tinh trong **ống dẫn trứng**, phôi làm tổ ở **tử cung**, lớn chừng 38 tuần rồi ra đời.', 'In people: the egg is fertilised in the **oviduct**, the embryo settles in the **womb**, and grows about 38 weeks.') },
              { svg: figHormone, alt: q('Tuyến yên, trứng, tử cung, rồi báo ngược lại.', 'The pituitary, an egg, the womb, then a signal back.'), text: q('**FSH** và **LH** từ tuyến yên làm trứng chín và rụng. **Estrogen**, **progesterone** dày vách tử cung, rồi báo ngược về não.', '**FSH** and **LH** from the pituitary ripen and release eggs. **Estrogen** and **progesterone** thicken the womb, then signal the brain.') }
          ] },
          { type: 'check', question: mc('b11ar-c2', 'explain',
            q('Cá chép đẻ cả trăm nghìn trứng, voi mỗi lần một con. Vậy mà ao không đầy cá. Vì sao cá phải đẻ nhiều thế?', 'A carp lays a hundred thousand eggs, an elephant has one calf at a time. Yet ponds are not packed with carp. Why so many eggs?'),
            [
              [q('Vì cá mẹ không biết đếm', 'The mother cannot count'), q('Không biết đếm thì sao loài này còn tới nay?', 'Then how has the species lasted?')],
              [q('Vì trứng cá nhỏ nên chẳng tốn gì', 'Tiny eggs cost her nothing at all'), q('Trăm nghìn trứng nhỏ gộp lại có nặng không?', 'Do a hundred thousand tiny eggs weigh much?')],
              [q('Phần lớn trứng, cá con bị ăn mất', 'Most eggs and fry get eaten'), q('Không ai canh nên phải bù bằng số lượng.', 'No one guards them, so numbers make up for it.'), true],
              [q('Vì loài cá sống lâu hơn voi rất nhiều', 'Carp live far longer than elephants'), q('Con nào sống lâu hơn?', 'Which one lives longer?')]
            ],
            q('Tính trung bình, mỗi cặp bố mẹ chỉ cần hai con sống tới lúc sinh sản là số lượng giữ nguyên.', 'On average, two young living long enough to breed are all each pair needs to keep numbers steady.'),
            { svg: figC2, alt: q('Cá và nhiều trứng; một con voi.', 'A fish with many eggs; one elephant.') }) },
          { type: 'chain', title: q('Con người điều khiển', 'People take control'), items: [
              { svg: figFarm, alt: q('Ống tinh trùng, con bò; đèn và trứng.', 'A tube of sperm, a cow; a lamp and an egg.'), text: q('Chăn nuôi: **thụ tinh nhân tạo**, cấy phôi, thắp đèn cho gà đẻ đều. Một con bò đực tốt có hàng nghìn con.', 'On farms: **artificial insemination**, embryo transfer, lamps so hens keep laying. One good bull can have thousands of calves.') },
              { svg: figPlan, alt: q('Hai người, tấm khiên, trạm y tế.', 'Two people, a shield, a health station.'), text: q('Ở người: **kế hoạch hoá gia đình**, sinh khi đủ tuổi, đủ sức, thật muốn. Biện pháp nào hợp thì hỏi trạm y tế.', 'For people: **family planning**, having children when old enough, healthy and truly willing. Ask a health station which method suits.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ba kiểu ra đời là cách chia cho dễ nhớ. Có loài cá mập vừa ăn noãn hoàng vừa nhận thêm chất từ mẹ.', 'The three kinds of birth are a simple summary. Some sharks use yolk and also get extra food from the mother.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nảy chồi, thụ tinh, trứng, thai.', 'Budding, fertilisation, an egg, a fetus.') },
        keyPoints: [
          { svg: figOne, alt: q('Các kiểu vô tính.', 'Asexual ways.'), text: q('Vô tính: một mẹ, nhanh; con mang gene của mẹ.', 'Asexual: one parent, fast; young carry her genes.') },
          { svg: figWhere, alt: q('Thụ tinh ngoài và trong.', 'External and internal.'), text: q('Thụ tinh ngoài cần nước, trong thì không.', 'External fertilisation needs water; internal does not.') },
          { svg: figHuman, alt: q('Từ trứng tới thai.', 'From egg to fetus.'), text: q('Người: rụng trứng, thụ tinh, làm tổ, thai kì.', 'People: egg release, fertilisation, settling, pregnancy.') }
        ],
        links: [
          { lesson: 'b11-animal-growth', note: q('Hormone sinh dục cũng gây dậy thì.', 'Sex hormones also bring puberty.') },
          { lesson: 'b11-plant-repro', note: q('Cây cũng có hai con đường: vô tính và hữu tính.', 'Plants also have two paths: asexual and sexual.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ar-p1', 'find-error',
            q('Bà nói với mợ: “Đẻ toàn con gái là tại con đó.” Về mặt sinh học, bà nhầm ở đâu?', 'Grandma tells an aunt: “All these girls are your doing.” Biologically, where is she wrong?'),
            [
              [q('Con trai hay gái là do món ăn lúc bầu', 'Boy or girl depends on food in pregnancy'), q('Lúc biết có bầu thì đã thụ tinh chưa?', 'By then, has fertilisation already happened?')],
              [q('Con trai hay gái là do ngày sinh', 'Boy or girl depends on the birth date'), q('Trước khi sinh, em bé đã là trai hay gái chưa?', 'Is it already a boy or girl before birth?')],
              [q('Bác sĩ chọn giúp lúc đỡ đẻ', 'The doctor picks at delivery'), q('Bác sĩ có đổi được gene không?', 'Can a doctor change genes?')],
              [q('Tinh trùng mang X hay Y mới định đoạt', 'It depends on whether sperm carries X or Y'), q('Trứng nào cũng mang X, nên mẹ không quyết định được.', 'Every egg carries X, so the mother cannot decide.'), true]
            ],
            q('Mà bố cũng không chọn được: hai loại tinh trùng gần như ngang nhau. Con nào cũng quý. Chọn giới tính thai nhi là trái luật ở Việt Nam.', 'The father cannot choose either: the two kinds of sperm are nearly equal in number. Every child is precious. Choosing a baby’s sex is illegal in Viet Nam.'),
            { svg: figP1, alt: q('Bố, mẹ và một hợp tử.', 'A father, a mother and a zygote.') }),
          mc('b11ar-p2', 'what-if',
            q('Trại chỉ nuôi gà mái, không có con trống nào. Con mua trứng ở đó về, ấp đủ ấm 21 ngày. Chuyện gì xảy ra?', 'A farm keeps hens with no rooster at all. You buy its eggs and keep them warm for 21 days. What happens?'),
            [
              [q('Nở ra toàn gà mái giống y như mẹ', 'Only hens hatch, just like the mother'), q('Trứng này có đủ hai bộ gene chưa?', 'Does this egg have two sets of genes?')],
              [q('Nở ra gà con nhưng nhỏ hơn', 'Chicks hatch but are smaller'), q('Trong trứng có phôi để lớn lên chưa?', 'Is there an embryo in the egg to grow?')],
              [q('Trứng hỏng, không nở con nào', 'They go bad and no chick appears'), q('Lòng đỏ là đồ ăn, còn hợp tử thì không có.', 'The yolk is just food; there is no zygote.'), true],
              [q('Nở chậm hơn, tới 42 ngày', 'They hatch later, after 42 days'), q('Ấp lâu hơn có tạo ra được tinh trùng không?', 'Does more time make sperm appear?')]
            ],
            q('Gà mái đẻ đều dù không có trống, giống như một cơ thể vẫn rụng trứng hằng tháng. Trứng ăn thường là loại này.', 'Hens lay with no rooster around, just as a body releases eggs each month. Most eating eggs are of this kind.'),
            { svg: figP2, alt: q('Ba quả trứng được sưởi ấm.', 'Three eggs kept warm.') }),
          mc('b11ar-p3', 'explain',
            q('Ếch phải ra nước để đẻ, còn thằn lằn đẻ ngay trên cát khô. Vì sao thằn lằn làm được?', 'Frogs must go to water to lay, while lizards lay in dry sand. How can lizards do this?'),
            [
              [q('Thằn lằn con không cần nước để sống', 'Baby lizards need no water to live'), q('Có con vật nào sống không cần nước không?', 'Is there any animal that needs no water?')],
              [q('Trứng có vỏ giữ nước, thụ tinh sẵn', 'Shelled eggs hold water, already fertilised'), q('Phôi mang theo cái “ao” riêng của mình trong vỏ.', 'The embryo carries its own “pond” in the shell.'), true],
              [q('Cát khô có nhiều đồ ăn hơn dưới nước', 'Dry sand has more food than water does'), q('Phôi ăn thứ ở ngoài hay ở trong trứng?', 'Does an embryo eat what is outside or inside?')],
              [q('Thằn lằn mẹ tưới nước cho trứng mỗi ngày', 'The mother waters the eggs every single day'), q('Đa số thằn lằn đẻ xong thì làm gì?', 'What do most lizards do after laying?')]
            ],
            q('Vỏ trứng dai kín nước là bước ngoặt: nhờ nó bò sát lên hẳn cạn, rồi sau đó mới có chim.', 'The watertight egg was a turning point: it let reptiles live fully on land, and later came birds.'),
            { svg: figP3, alt: q('Trứng ếch trong nước; trứng thằn lằn trên cát.', 'Frog eggs in water; a lizard egg on sand.') }),
          {
            id: 'b11ar-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con cá đẻ 6000 trứng. 2/3 số trứng được thụ tinh. Cứ 100 trứng thụ tinh thì 1 con sống tới lớn. Có bao nhiêu con sống tới lớn?', 'A fish lays 6000 eggs. 2/3 of them are fertilised. Of every 100 fertilised eggs, 1 lives to adulthood. How many reach adulthood?'),
            figure: { svg: figP4, alt: q('Con cá; 2/3 rồi 1/100.', 'A fish; 2/3 then 1/100.') },
            answer: 40, tolerance: 0, unit: q('con', 'fish'),
            commonErrors: [
              { value: 4000, feedback: q('Đó là số trứng được thụ tinh.', 'That is the number of fertilised eggs.') },
              { value: 60, feedback: q('Trứng nào cũng được thụ tinh sao?', 'Was every egg fertilised?') }
            ],
            wrongFeedback: q('Lọc hai lần: thụ tinh, rồi sống sót.', 'Filter twice: fertilised, then surviving.'),
            hint: q('Tìm số trứng thụ tinh trước, rồi chia 100.', 'Find fertilised eggs first, then divide by 100.'),
            explain: q('6000 × 2/3 : 100 = 40 con. Vì vậy bắt cá đang mang trứng là mất cả một đàn về sau.', '6000 × 2/3 : 100 = 40 fish. So catching a fish full of eggs loses a whole future shoal.')
          },
          {
            id: 'b11ar-p5', type: 'order', kind: 'predict',
            prompt: q('Một em bé bắt đầu như thế nào? Xếp thứ tự.', 'How does a baby begin? Put it in order.'),
            figure: { svg: figP5, alt: q('Cụm tế bào, một trứng, trứng gặp tinh trùng.', 'A ball of cells, an egg, an egg meeting a sperm.') },
            items: [
              { text: q('Một trứng rời buồng trứng', 'An egg leaves the ovary') },
              { text: q('Tinh trùng gặp trứng trong ống dẫn', 'Sperm meets it in the tube') },
              { text: q('Hợp tử chia đôi nhiều lần, trôi dần', 'The zygote divides over and over as it drifts') },
              { text: q('Phôi bám vào vách tử cung', 'The embryo settles in the wall of the womb') }
            ],
            wrongFeedback: q('Phải có trứng trước thì mới có gì để gặp.', 'There must be an egg before anything can meet it.'),
            hint: q('Rụng trứng, gặp nhau, phân chia, làm tổ.', 'Release, meeting, dividing, settling.'),
            explain: q('Từ lúc gặp nhau tới lúc bám vào mất chừng một tuần. Mẹ chưa hề biết gì.', 'From meeting to settling takes about a week. The mother does not know yet.')
          },
          mc('b11ar-p6', 'compute',
            q('Đủ ăn, số thuỷ tức trong bể tăng gấp đôi sau mỗi 2 ngày. Lúc đầu có 1 con. Sau 10 ngày có bao nhiêu con?', 'Well fed, the number of hydras in a tank doubles every 2 days. It starts with 1. How many are there after 10 days?'),
            [
              [q('32 con', '32 hydras'), q('Mười ngày chỉ có năm lần gấp đôi.', 'Ten days hold just five doublings.'), true],
              [q('1024 con', '1024 hydras'), q('Mỗi ngày có gấp đôi không?', 'Does it double every day?')],
              [q('10 con', '10 hydras'), q('Gấp đôi khác với cộng thêm một.', 'Doubling is not adding one.')],
              [q('20 con', '20 hydras'), q('Con mới lấy 10 nhân 2.', 'You just took 10 times 2.')]
            ],
            q('2 × 2 × 2 × 2 × 2 = 32. Khi nước lạnh hay thiếu ăn, thuỷ tức lại đổi sang tạo trứng và tinh trùng.', '2 × 2 × 2 × 2 × 2 = 32. When water cools or food runs low, hydras switch to making eggs and sperm.'),
            { svg: figP6, alt: q('Thuỷ tức có chồi, nhân 2, 10 ngày.', 'A budding hydra, times 2, 10 days.') })
        ]
      },
      apply: {
        intro: q('Viên thuốc trong tủ, những cái chai trên biển, một câu nói trong lớp.', 'Pills in a cupboard, bottles at sea, a remark in class.'),
        questions: [
          mc('b11ar-a1', 'real-world',
            q('Dì đang mang thai hai tháng thì bị ho. Dì định uống mấy viên thuốc còn dư trong tủ. Con khuyên dì sao?', 'Your aunt is two months pregnant and has a cough. She is about to take some pills left in the cupboard. What do you advise?'),
            [
              [q('Hỏi bác sĩ trước khi uống bất cứ thứ gì', 'Ask a doctor before taking anything at all'), q('Nhiều chất đi qua nhau thai tới em bé.', 'Many substances cross the placenta to the baby.'), true],
              [q('Cứ uống, vì thuốc chỉ ở trong bụng mẹ', 'Go ahead, as pills stay in her stomach'), q('Thuốc có vào máu không? Máu mẹ đi tới đâu?', 'Do pills enter the blood? Where does that go?')],
              [q('Uống nửa liều thì chắc chắn an toàn', 'Half a dose is sure to be safe'), q('Ai đo được liều an toàn cho em bé?', 'Who worked out a safe dose for a baby?')],
              [q('Uống chút rượu ngâm cho ấm cổ là được', 'A little herbal liquor will warm the throat'), q('Rượu có qua được nhau thai không?', 'Does alcohol cross the placenta?')]
            ],
            q('Ba tháng đầu tim, não, tay chân đang hình thành nên dễ hỏng nhất. Khó thở hay sốt cao thì đi khám ngay.', 'In the first three months heart, brain and limbs are forming and most at risk. With trouble breathing or high fever, see a doctor at once.'),
            { svg: figA1, alt: q('Em bé trong bụng và lọ thuốc.', 'A baby in the womb and a bottle of pills.') }),
          mc('b11ar-a2', 'connect',
            q('Một người viết 1000 lá thư, bỏ vào chai thả xuống biển, mong vài lá tới tay ai đó. Giống điều gì trong bài?', 'Someone puts 1000 letters in bottles and drops them in the sea, hoping a few arrive. What is this like?'),
            [
              [q('Voi mẹ nuôi một con', 'An elephant raising one calf'), q('Voi mẹ có thả con rồi bỏ đi không?', 'Does she let her calf drift away?')],
              [q('Gà mẹ ấp ổ trứng', 'A hen sitting on her eggs'), q('Gà mẹ có canh không?', 'Does the hen stand guard?')],
              [q('Thuỷ tức mọc chồi', 'A hydra growing a bud'), q('Chồi có trôi nổi hên xui không?', 'Is the bud left to luck?')],
              [q('San hô thả trứng', 'Corals releasing eggs'), q('Rất nhiều, không ai canh, chỉ cần vài cái tới nơi.', 'Very many, unguarded; a few need to make it.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lá thư nào cũng giống nhau, còn mỗi trứng mang một bộ gene khác.', 'The picture breaks at one point: the letters are alike, while each egg carries different genes.'),
            { svg: figA2, alt: q('Những cái chai trôi trên biển.', 'Bottles drifting on the sea.') }),
          {
            id: 'b11ar-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn cùng lớp nói: “Tránh thai là chuyện người lớn, mình học làm gì.” Con trả lời thế nào?', 'A classmate says: “Contraception is for adults. Why should we learn it?” What do you answer?'),
            figure: { svg: figA3, alt: q('Hai bạn và một cuốn sách.', 'Two classmates and a book.') },
            points: [
              q('Hiểu cơ thể thì biết tự bảo vệ, khỏi tin lời đồn.', 'Knowing your body lets you protect yourself and ignore rumours.'),
              q('Bao cao su giúp ngừa cả có thai lẫn bệnh lây.', 'Condoms help prevent both pregnancy and infections.'),
              q('Không ai được ép mình; cần thì tìm người lớn tin cậy, gọi 111.', 'No one may force you; find a trusted adult or call 111.')
            ],
            model: q('Dậy thì rồi là cơ thể có thể có con, nên phải biết trước chứ không đợi. Học để khỏi tin lời đồn, biết bao cao su ngừa cả thai lẫn bệnh. Quan trọng nhất: chưa muốn thì nói không, ai ép thì báo người lớn tin cậy hoặc gọi 111.', 'After puberty a body can have children, so we should know early. Learning beats rumours: condoms help prevent both pregnancy and infections. Above all, if you do not want to, say no; if anyone forces you, tell a trusted adult or call 111.'),
            explain: q('111 là tổng đài quốc gia bảo vệ trẻ em, miễn phí, trực cả ngày đêm. Trạm y tế phường cũng tư vấn kín đáo.', '111 is Viet Nam’s national child protection line, free, day and night. Local health stations also give private advice.')
          }
        ],
        mission: q('Đập một quả trứng gà ra đĩa. Tìm chấm trắng nhỏ trên lòng đỏ, hai dây trắng xoắn và khoảng trống ở đầu to. Con đoán mỗi thứ để làm gì?', 'Break a hen’s egg onto a plate. Find the small white spot on the yolk, two twisted white cords and the air space at the blunt end. Can you guess what each is for?')
      },
      review: {
        cards: [
          { id: 'b11ar-r1', front: q('Trinh sinh là gì?', 'What is parthenogenesis?'), back: q('Trứng không thụ tinh mà vẫn lớn thành con.', 'An unfertilised egg grows into a new animal.') },
          { id: 'b11ar-r2', front: q('Vì sao thụ tinh ngoài cần nước?', 'Why does external fertilisation need water?'), back: q('Tinh trùng phải bơi tới trứng.', 'Sperm must swim to the eggs.') },
          { id: 'b11ar-r3', front: q('Nhau thai làm gì?', 'What does the placenta do?'), back: q('Đưa oxygen, chất nuôi từ mẹ sang con.', 'It passes oxygen and food from mother to baby.') },
          { id: 'b11ar-r4', front: q('Phôi người làm tổ ở đâu?', 'Where does a human embryo settle?'), back: q('Ở vách tử cung.', 'In the wall of the womb.') },
          { id: 'b11ar-r5', front: q('Điều gì quyết định em bé là trai hay gái?', 'What decides whether a baby is a boy or a girl?'), back: q('Tinh trùng mang X hay Y.', 'Whether the sperm carries X or Y.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
