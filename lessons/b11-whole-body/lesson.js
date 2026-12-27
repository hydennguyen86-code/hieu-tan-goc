/* Lesson: b11-whole-body — Cơ thể là một thể thống nhất (Sinh học 11, Chương 5, Bài 28–29). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-whole-body/link-lab'].model, D = M.draw;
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
  function heart(x, y, k) { return '<path d="M' + x + ',' + (y + 26 * k) + ' Q' + (x - 36 * k) + ',' + y + ' ' + (x - 26 * k) + ',' + (y - 18 * k) + ' Q' + (x - 12 * k) + ',' + (y - 32 * k) + ' ' + x + ',' + (y - 14 * k) + ' Q' + (x + 12 * k) + ',' + (y - 32 * k) + ' ' + (x + 26 * k) + ',' + (y - 18 * k) + ' Q' + (x + 36 * k) + ',' + y + ' ' + x + ',' + (y + 26 * k) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>'; }
  function gut(x, y) { return path('M' + (x - 26) + ',' + (y - 24) + ' H' + (x + 18) + ' Q' + (x + 34) + ',' + (y - 12) + ' ' + (x + 18) + ',' + y + ' H' + (x - 18) + ' Q' + (x - 34) + ',' + (y + 12) + ' ' + (x - 18) + ',' + (y + 24) + ' H' + (x + 26), '#f472b6', 11); }
  function muscle(x, y) { return oval(x, y, 32, 17, '#fca5a5') + path('M' + (x - 22) + ',' + y + ' H' + (x + 22) + ' M' + (x - 16) + ',' + (y - 8) + ' H' + (x + 16) + ' M' + (x - 16) + ',' + (y + 8) + ' H' + (x + 16), '#b91c1c', 2.5); }
  function brain(x, y) { return oval(x, y, 28, 22, '#f9a8d4') + path('M' + (x - 16) + ',' + y + ' Q' + (x - 8) + ',' + (y - 12) + ' ' + x + ',' + y + ' Q' + (x + 8) + ',' + (y + 12) + ' ' + (x + 16) + ',' + y, '#be185d', 4); }
  function bread(x, y) { return oval(x, y, 30, 16, '#d97706') + path('M' + (x - 12) + ',' + (y - 6) + ' L' + (x - 6) + ',' + (y + 6) + ' M' + (x + 2) + ',' + (y - 8) + ' L' + (x + 8) + ',' + (y + 6), '#fde68a', 4); }
  function kid(x, y, k) { return dot(x, y, 12 * k, '#fcd9b6') + path('M' + x + ',' + (y + 13 * k) + ' V' + (y + 40 * k) + ' M' + (x - 14 * k) + ',' + (y + 23 * k) + ' H' + (x + 14 * k) + ' M' + x + ',' + (y + 40 * k) + ' L' + (x - 11 * k) + ',' + (y + 62 * k) + ' M' + x + ',' + (y + 40 * k) + ' L' + (x + 11 * k) + ',' + (y + 62 * k), INK, 5); }
  function sprout(x, y) { return path('M' + x + ',' + y + ' V' + (y - 44) + ' M' + x + ',' + (y - 16) + ' L' + (x - 18) + ',' + (y - 32) + ' M' + x + ',' + (y - 24) + ' L' + (x + 18) + ',' + (y - 40), '#16a34a', 7); }
  function cup(x, y) { return glass(x, y, '#38bdf8'); }

  var figHook = card(path('M20,106 H60 V84 H100 V62 H140 V40 H180', INK, 6) + heart(236, 62, 0.9) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figUpDown = card(leaf(70, 34) + path('M70,54 V84', '#16a34a', 8) + path('M70,84 L46,108 M70,84 V110 M70,84 L94,108', '#a16207', 6) + go(24, 96, 24, 34, BLUE) + go(118, 34, 118, 96, '#d97706') + sep(154) + leaf(214, 62) + go(256, 48, 296, 48, '#d97706') + go(296, 78, 256, 78, BLUE) + oval(342, 62, 34, 24, '#fdba74') + path('M318,62 L328,50 L340,74 L352,50 L364,62', '#c2410c', 4), 124);
  var figStress = card(drop(40, 62) + path('M20,36 L62,90', RED, 5) + go(74, 62, 104, 62, INK) + gate(140, 62, 0) + go(176, 62, 206, 62, INK) + leaf(248, 62) + path('M226,36 L270,90', RED, 5) + go(290, 62, 320, 62, INK) + '<ellipse cx="352" cy="62" rx="14" ry="9" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>', 124);

  /* learning part 2 */
  var figLine = card(gut(48, 34) + dots([[34, 94], [62, 94]], '#fda4af') + go(92, 62, 126, 62, INK) + heart(168, 62, 1) + go(210, 62, 244, 62, INK) + muscle(284, 62) + go(322, 62, 346, 62, INK) + kidney(372, 62, -0.8), 124);
  var figBoss = card(brain(56, 62) + path('M88,46 H150 L140,38 M150,46 L140,54', '#f59e0b', 5) + dots([[98, 80], [120, 80], [142, 80]], '#7c3aed') + heart(196, 40, 0.6) + muscle(196, 90) + go(240, 62, 276, 62, INK) + duck(322, 72, 1.2), 124);
  var figSpare = card(bread(46, 62) + go(84, 62, 114, 62, INK) + tile(130, 20, 40, 84, '#e2e8f0') + tile(130, 58, 40, 46, '#f59e0b') + go(182, 62, 212, 62, INK) + kid(246, 60, 0.7) + kid(290, 34, 1.05) + sep(322) + dot(358, 62, 18, '#fda4af'), 124);

  /* learning part 3 */
  var figOpen = card(tile(130, 14, 140, 96, '#fef9c3') + go(60, 38, 122, 38, '#16a34a') + go(60, 86, 122, 86, BLUE) + go(278, 38, 340, 38, RED) + go(278, 86, 340, 86, '#a16207') + brain(200, 40).replace(/rx="28" ry="22"/, 'rx="24" ry="17"') + heart(200, 86, 0.6), 124);
  var figDial = card(path('M24,62 H376', '#94a3b8', 3) + path('M24,62 Q54,18 84,62 Q114,106 144,62 Q174,30 204,62 Q234,90 264,62 Q294,48 324,62 H376', '#16a34a', 6), 124);
  var figJobs = card(tile(24, 26, 72, 76, '#fff') + path('M60,42 V86 M38,64 H82', RED, 13) + sep(118) + sprout(170, 96) + sprout(214, 96) + sep(246) + oval(306, 74, 34, 18, '#d6a56b') + dot(344, 54, 14, '#d6a56b') + path('M286,90 V108 M326,90 V108', INK, 5), 124);

  /* questions */
  var figC1 = card(bread(46, 62) + go(84, 62, 114, 62, INK) + man(148) + path('M176,40 H214 M184,62 H224 M176,84 H214', '#38bdf8', 5) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(sun(44, 62) + gate(116, 62, 0) + path('M180,106 Q178,54 214,30', '#ca8a04', 6) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(lungs(60, 62) + path('M112,62 H142 M127,47 V77', INK, 6) + heart(196, 62, 1) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(path('M60,76 V26', '#16a34a', 7) + path('M36,26 L84,60 M84,26 L36,60', RED, 5) + path('M20,78 H224', '#92400e', 5) + tuber(60, 98) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(path('M50,20 V84', '#94a3b8', 14) + path('M50,30 V84', RED, 8) + dot(50, 92, 14, RED) + heart(130, 62, 1) + path('M176,62 L188,44 L200,80 L212,44 L224,62', RED, 5) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(heart(42, 62, 0.9) + big(118, 50, '70', INK, 28) + big(118, 100, '140', RED, 28) + big(206, 50, '80', INK, 28) + big(206, 100, '120', RED, 28) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(lungs(66, 62) + sep(130) + bread(196, 62) + sep(262) + muscle(326, 62), 124);
  var figP6 = card(heart(46, 62, 0.9) + big(120, 73, '20', INK, 32) + go(154, 62, 184, 62, RED) + big(226, 73, '4/5', RED, 32) + big(332, 84, '?', RED, 54), 126);
  var figA1 = card(sun(44, 62) + [100, 142, 184].map(function (x) { return tile(x, 34, 28, 62, '#c4b5fd') + path('M' + (x + 16) + ',44 L' + (x + 8) + ',64 H' + (x + 18) + ' L' + (x + 10) + ',84', '#facc15', 4); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(path('M20,62 H220 M120,16 V108', '#94a3b8', 22) + tile(56, 52, 30, 20, '#ef4444') + tile(152, 52, 30, 20, '#3b82f6') + tile(105, 50, 30, 24, '#16a34a') + big(326, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M20,62 H100 L88,96 H32 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + path('M40,24 L80,54 M80,24 L40,54', RED, 6) + cup(144, 62) + man(204) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(gut(46, 62) + go(88, 62, 116, 62, INK) + heart(154, 62, 0.9) + go(190, 62, 218, 62, INK) + muscle(258, 62) + sep(306) + brain(350, 62), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-whole-body',
    version: 1,
    minutes: 45,
    summary: q('Cả năm con học từng hệ riêng. Bài cuối này nối chúng lại: một chỗ thay đổi thì những chỗ khác đổi theo ra sao, ở người và ở cây.', 'All year you met each system alone. This last lesson joins them: when one part changes, how do the others follow, in people and in plants?'),
    terms: [q('cơ thể thống nhất', 'organism as a whole'), q('hệ mở', 'open system'), q('tự điều chỉnh', 'self-regulation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh 11, Bài 28: Mối quan hệ giữa các quá trình sinh lí', 'Grade 11 biology: how life processes are linked (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-QdLojqaKog' },
      { kind: 'video', lang: 'en', source: 'BODYVISION 3D', verified: '2026-12-27', title: q('Các hệ cơ quan phối hợp thế nào (tiếng Anh)', 'How Do All Your Body Systems Work Together?'), url: 'https://www.youtube.com/watch?v=UqQwR_RE6vY' }
    ],
    steps: {
      hook: {
        scenario: q('Thang máy hỏng, con leo bộ năm tầng lầu. Chỉ có chân là làm việc nặng. Vậy mà tim đập thình thịch, thở hổn hển, mặt đỏ, lưng ướt mồ hôi.', 'The lift is broken, so you climb five floors. Just your legs do the heavy work. Yet your heart pounds, you pant, your face is red and your back is wet.'),
        prompt: q('Vì sao cả người phải vất vả theo?', 'Why must the whole body strain too?'),
        figure: { svg: figHook, alt: q('Cầu thang và trái tim.', 'Stairs and a heart.') },
        options: [
          { text: q('Vì con sợ độ cao', 'You are afraid of heights') },
          { text: q('Vì leo cao thì thiếu không khí', 'There is less air up there') },
          { text: q('Vì cơ chân không tự nuôi nổi mình', 'Leg muscles cannot feed themselves') }
        ],
        answer: 2,
        reveal: q('Cơ chân cần thêm đường và oxygen, lại xả ra CO₂ và nhiệt. Phổi nạp khí, tim chở nhanh hơn, da toả nhiệt, não điều phối tất cả. Một nhóm cơ đổi nhịp thì cả cơ thể đổi nhịp theo.', 'Leg muscles need more sugar and oxygen, and give off CO₂ and heat. Lungs load gas, the heart delivers faster, skin sheds heat, and the brain directs it all. When one group of muscles changes pace, the whole body follows.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-whole-body/link-lab',
        tasks: [
          { id: 'b11wb-t1', auto: true, text: q('Mở Hệ nào lo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which system. Get 4 cases right on the first guess.') },
          { id: 'b11wb-t2', auto: true, text: q('Mở Cây hỏng ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where the plant fails. Get 4 cases right on the first guess.') },
          { id: 'b11wb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: một đêm mất ngủ làm những việc gì trong người con đổi theo?', 'Answer for yourself, then tick: what in your body changes after one sleepless night?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ở cây', 'In plants'), items: [
              { svg: figUpDown, alt: q('Nước lên, đường xuống; lá và ti thể đổi chất cho nhau.', 'Water up, sugar down; a leaf and a mitochondrion swap.'), text: q('Rễ gửi nước và khoáng lên, lá gửi đường xuống. **Quang hợp** làm ra đường; **hô hấp** đốt nó để lấy năng lượng.', 'Roots send water and minerals up; leaves send sugar down. **Photosynthesis** makes sugar; **respiration** burns it for energy.') },
              { svg: figStress, alt: q('Hết nước, khí khổng khép, lá ngừng làm, hạt nhỏ.', 'No water, pores close, leaves stop, grain is small.'), text: q('Một mắt xích đứt là **kéo cả chuỗi**: thiếu nước, khí khổng khép, quang hợp giảm, cây chậm lớn, ít hạt.', 'One broken link **pulls the whole chain**: less water, pores close, less photosynthesis, slow growth, few seeds.') }
          ] },
          { type: 'check', question: mc('b11wb-c1', 'predict',
            q('Con vừa ăn no đã chạy đuổi bắt. Máu dồn sang cơ chân. Cơ quan nào bị bớt máu nhiều nhất?', 'You eat a big meal and at once play tag. Blood rushes to your legs. Which organ loses the most?'),
            [
              [q('Não, nên con quên mất tên mình', 'The brain, so you forget your name'), q('Não có được ưu tiên giữ máu không?', 'Does the brain get priority for blood?')],
              [q('Dạ dày và ruột đang tiêu hoá', 'The digesting stomach and gut'), q('Đang cần máu để tiêu hoá mà bị chia bớt nên dễ đau bụng.', 'They need blood to digest but get less, so your belly may ache.'), true],
              [q('Tim, vì nó phải nhường', 'The heart, since it must give way'), q('Lúc này tim nghỉ hay làm nhiều hơn?', 'Is the heart resting or working harder now?')],
              [q('Da, nên mặt con trắng bệch', 'The skin, so your face goes pale'), q('Chạy một lúc mặt con đỏ hay trắng?', 'After running, is your face red or pale?')]
            ],
            q('Ăn no thì nghỉ chừng một, hai tiếng rồi hãy chạy nhảy mạnh. Đi bộ nhẹ thì không sao.', 'After a big meal, wait an hour or two before hard exercise. A gentle walk is fine.'),
            { svg: figC1, alt: q('Ổ bánh, rồi một người đang chạy.', 'Bread, then a person running.') }) },
          { type: 'chain', title: q('Ở người và động vật', 'In people and animals'), items: [
              { svg: figLine, alt: q('Ruột, phổi, tim, cơ, thận nối tiếp.', 'Gut, lungs, heart, muscle, kidney in a line.'), text: q('Ruột nạp chất, phổi nạp khí, **tuần hoàn** chở tới từng tế bào, rồi thận, phổi, da **thải** phần thừa.', 'The gut loads food, lungs load gas, **circulation** delivers to each cell; kidneys, lungs and skin **clear** the rest.') },
              { svg: figBoss, alt: q('Não gửi xung và hormone tới tim, cơ, rồi hành động.', 'The brain sends pulses and hormones to heart and muscle.'), text: q('**Thần kinh** báo nhanh, **hormone** báo chậm mà lâu. Nhờ hai kênh này, các hệ đổi nhịp **cùng lúc**.', '**Nerves** act fast; **hormones** act slowly but last. By these two channels all systems change pace **together**.') },
              { svg: figSpare, alt: q('Thức ăn, kho dự trữ, trẻ lớn lên, rồi sinh con.', 'Food, a store, a child growing, then young.'), text: q('Năng lượng **còn dư** mới dành cho **lớn lên**, rồi **sinh sản**. Đói lâu thì hai việc này dừng trước.', 'Energy **left over** after staying alive goes to **growth**, then **reproduction**. In long hunger these two stop first.') }
          ] },
          { type: 'check', question: mc('b11wb-c2', 'explain',
            q('Lúa trổ bông đúng đợt hạn. Cây khép khí khổng để giữ nước, vậy mà cuối vụ hạt vẫn lép. Vì sao?', 'Rice flowers during a drought. It closes its leaf pores to save water, yet the grains end up empty. Why?'),
            [
              [q('Khép lại làm lá nặng nên gãy', 'Closed pores make leaves heavy and snap'), q('Đóng một lỗ nhỏ có làm lá nặng thêm không?', 'Does closing a tiny pore add weight?')],
              [q('Nước dồn hết vào hạt nên loãng', 'All the water runs into the grain'), q('Đang hạn thì nước ở đâu ra mà dồn?', 'In a drought, where would it come from?')],
              [q('Lá thiếu CO₂ nên làm ít đường', 'Short of CO₂, leaves make little sugar'), q('Giữ được nước thì mất phần nguyên liệu: hai việc dính nhau.', 'Saving water cuts off raw material: the two are linked.'), true],
              [q('Hạt lép là do gió thổi bay', 'Wind blew the grain contents away'), q('Vỏ trấu còn nguyên thì gió thổi kiểu gì?', 'With the husk whole, how could wind do that?')]
            ],
            q('Vì vậy nông dân giữ nước ruộng kĩ nhất vào lúc lúa trổ. Thiếu nước lúc khác đỡ hại hơn.', 'So farmers guard field water most at flowering. Shortage at other times does less harm.'),
            { svg: figC2, alt: q('Nắng gắt, khí khổng khép, bông lúa.', 'Hot sun, a closed pore, a rice head.') }) },
          { type: 'chain', title: q('Một khối, luôn mở', 'One whole, always open'), items: [
              { svg: figOpen, alt: q('Mũi tên vào và ra quanh cơ thể.', 'Arrows going in and out of a body.'), text: q('Cơ thể là **hệ mở**: luôn lấy vào và thải ra. Ngừng trao đổi với môi trường là ngừng sống.', 'A body is an **open system**, always taking in and giving out. When exchange with its surroundings stops, life stops.') },
              { svg: figDial, alt: q('Đường dao động nhỏ dần quanh mức giữa.', 'A wave settling around a middle level.'), text: q('Nó **tự điều chỉnh**: lệch khỏi mức quen thì có lực kéo về. Lệch quá sức kéo thì thành bệnh.', 'It **regulates itself**: drift from the usual level and something pulls back. Drift too far and it becomes illness.') },
              { svg: figJobs, alt: q('Y tế, trồng trọt, chăn nuôi.', 'Medicine, farming, animal care.'), text: q('Nghề dùng tới bài này: **bác sĩ, điều dưỡng, thú y, kĩ sư nông nghiệp**, huấn luyện viên, chuyên gia dinh dưỡng.', 'Jobs that use this: **doctor, nurse, vet, farm engineer**, sports coach, nutritionist.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Vẽ các hệ thành hộp nối mũi tên cho dễ nhìn. Trong người thật, mỗi cơ quan làm nhiều việc và ranh giới không rõ như vậy.', 'We draw systems as boxes and arrows to see them. In a real body each organ does several jobs and the borders blur.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ruột, tim, cơ và não.', 'Gut, heart, muscle and brain.') },
        keyPoints: [
          { svg: figStress, alt: q('Chuỗi hỏng dây chuyền ở cây.', 'A chain of failures in a plant.'), text: q('Ở cây: nước, quang hợp, hô hấp dính chặt vào nhau.', 'In plants, water, photosynthesis and respiration are bound.') },
          { svg: figLine, alt: q('Các hệ nối nhau.', 'Linked systems.'), text: q('Ở người: nạp vào, chở đi, dùng, thải ra.', 'In people: load, deliver, use, clear.') },
          { svg: figDial, alt: q('Tự điều chỉnh.', 'Self-regulation.'), text: q('Cơ thể là hệ mở và tự điều chỉnh.', 'A body is an open system that regulates itself.') }
        ],
        links: [
          { lesson: 'b11-excretion', note: q('Thận giữ cho máu không quá mặn, quá loãng.', 'Kidneys keep blood neither too salty nor too thin.') },
          { lesson: 'b11-circulation', note: q('Tim và mạch chở hàng cho mọi hệ.', 'Heart and vessels deliver for every system.') }
        ]
      },
      practice: {
        questions: [
          mc('b11wb-p1', 'find-error',
            q('Tú nói: “Bác ấy bệnh phổi lâu năm thì chỉ hại phổi thôi, tim không liên quan.” Tú sai ở đâu?', 'Tu says: “He has had lung disease for years. That harms just his lungs; the heart is not involved.” What is wrong?'),
            [
              [q('Phổi hỏng thì tim ngừng ngay hôm đó', 'When lungs fail, the heart stops that day'), q('Bác ấy bệnh đã mấy năm rồi?', 'How many years has he been ill?')],
              [q('Tim nằm trong phổi nên cùng bị bệnh', 'The heart is inside the lungs, so both are ill'), q('Tim nằm trong hay nằm giữa hai lá phổi?', 'Is it inside, or between the two lungs?')],
              [q('Bệnh phổi là do tim đập yếu mà ra cả', 'All lung disease comes from a weak heart'), q('Khói thuốc vào tim trước hay vào phổi trước?', 'Does smoke reach the heart or the lungs first?')],
              [q('Tim phải gắng bơm qua phổi đã hỏng', 'The heart strains to pump through bad lungs'), q('Lâu ngày tim phải to ra rồi suy.', 'Over the years it enlarges and then weakens.'), true]
            ],
            q('Vì vậy bác sĩ khám phổi vẫn đo tim, thử máu. Bỏ thuốc lá là cứu một lúc cả hai.', 'So a lung doctor also checks heart and blood. Quitting smoking saves both at once.'),
            { svg: figP1, alt: q('Phổi và tim.', 'Lungs and a heart.') }),
          mc('b11wb-p2', 'what-if',
            q('Khoai lang đang phình củ. Có người cắt trụi lá đem luộc. Củ dưới đất sẽ thế nào?', 'Sweet potatoes are swelling. Someone cuts off all the leaves to cook. What happens to the roots underground?'),
            [
              [q('Lớn nhanh hơn vì khỏi nuôi lá', 'They grow faster with no leaves to feed'), q('Lá xin ăn, hay lá làm ra đồ ăn?', 'Do leaves take food, or make it?')],
              [q('Không ảnh hưởng, củ ăn từ đất', 'No effect; they feed on soil'), q('Tinh bột trong củ lấy từ đất hay từ lá?', 'Is their starch from the soil or from leaves?')],
              [q('Ngừng phình, có khi còn teo bớt', 'They stop swelling and may shrink'), q('Hết đường gửi xuống, lại phải nuôi lá non mọc lại.', 'No sugar comes down, and new leaves must be fed.'), true],
              [q('Biến thành thân rồi mọc lên trên', 'They turn into stems and rise'), q('Củ có đổi thành bộ phận khác được trong vài hôm không?', 'Can a root become another part in days?')]
            ],
            q('Muốn vừa có rau vừa có củ thì mỗi lần chỉ hái ít ngọn, chừa lại phần lớn lá.', 'To have both greens and roots, pick a few tips at a time and leave most of the leaves.'),
            { svg: figP2, alt: q('Cây khoai bị cắt lá, củ dưới đất.', 'A leafless plant with a root below ground.') }),
          mc('b11wb-p3', 'explain',
            q('Con sốt cao, ngồi yên mà tim vẫn đập nhanh, thở cũng nhanh. Vì sao?', 'You have a high fever. You sit still, yet your heart and breathing are fast. Why?'),
            [
              [q('Vì vi khuẩn đẩy tim đập giùm', 'Germs push the heart to beat'), q('Sốt do nắng nóng, không có vi khuẩn, tim có nhanh không?', 'In heatstroke, with no germs, is the heart fast?')],
              [q('Nóng lên thì tế bào dùng nhiều oxygen', 'Warmer cells use more oxygen'), q('Phản ứng chạy nhanh hơn nên cần chở tới nhiều hơn.', 'Reactions run faster, so more must be delivered.'), true],
              [q('Vì con sợ nên tim mới đập nhanh', 'You are scared, so your heart races'), q('Ngủ say mà sốt thì tim có đập nhanh không?', 'Asleep with a fever, is the heart still fast?')],
              [q('Vì máu đặc lại, không chảy được nữa', 'Your blood thickens and stops flowing'), q('Máu không chảy thì con còn ngồi được không?', 'If blood stopped, could you still sit up?')]
            ],
            q('Sốt làm mất nước qua mồ hôi và hơi thở, nên phải uống nhiều. Trên 39 °C, lừ đừ, co giật hay khó thở thì đi khám ngay.', 'Fever loses water by sweat and breath, so drink plenty. Above 39 °C, or with drowsiness, fits or hard breathing, see a doctor at once.'),
            { svg: figP3, alt: q('Nhiệt kế đỏ, tim đập nhanh.', 'A red thermometer and a racing heart.') }),
          {
            id: 'b11wb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lúc nghỉ, tim đập 70 lần mỗi phút, mỗi lần đẩy 80 mL. Lúc chạy, tim đập 140 lần mỗi phút, mỗi lần đẩy 120 mL. Mỗi phút, lúc chạy tim bơm nhiều gấp mấy lần lúc nghỉ?', 'At rest a heart beats 70 times a minute, pushing 80 mL each time. Running, it beats 140 times a minute, pushing 120 mL. Per minute, how many times more does it pump when running?'),
            figure: { svg: figP4, alt: q('70 và 140 lần; 80 và 120 mL.', '70 and 140 beats; 80 and 120 mL.') },
            answer: 3, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 2, feedback: q('Con mới so số lần đập. Mỗi lần đẩy có bằng nhau không?', 'You compared just the beats. Is each push the same?') },
              { value: 11200, feedback: q('Đó là phần nhiều hơn tính bằng mL, chưa phải số lần.', 'That is the extra in mL, not how many times.') }
            ],
            wrongFeedback: q('Tính số mL mỗi phút cho từng lúc trước đã.', 'First find the mL a minute for each state.'),
            hint: q('Nhân, nhân, rồi chia.', 'Multiply, multiply, then divide.'),
            explain: q('140 × 120 : (70 × 80) = 16800 : 5600 = 3. Tập đều thì mỗi lần đẩy nhiều hơn, nên lúc nghỉ tim được đập chậm lại.', '140 × 120 : (70 × 80) = 16800 : 5600 = 3. Regular training makes each push bigger, so at rest the heart can beat more slowly.')
          },
          {
            id: 'b11wb-p5', type: 'order', kind: 'predict',
            prompt: q('Từ miếng bánh mì tới bước chân, rồi tới hơi thở ra. Xếp thứ tự.', 'From a bite of bread to a step, then to a breath out. Put it in order.'),
            figure: { svg: figP5, alt: q('Phổi, bánh mì, bắp cơ.', 'Lungs, bread, a muscle.') },
            items: [
              { text: q('Tinh bột bị cắt nhỏ, chui qua vách ruột', 'Starch is cut up and passes the gut wall') },
              { text: q('Máu đưa đường tới bắp đùi', 'Blood takes the sugar to the thigh') },
              { text: q('Ti thể đốt đường, cơ co lại', 'Mitochondria burn it and the muscle pulls') },
              { text: q('CO₂ theo máu về rồi bay ra mũi', 'CO₂ rides back in blood and leaves by the nose') }
            ],
            wrongFeedback: q('Cái gì phải có trong máu trước khi cơ co được?', 'What must be in the blood before the muscle can pull?'),
            hint: q('Tiêu hoá, chở đi, đốt, thải.', 'Digest, deliver, burn, clear.'),
            explain: q('Bốn hệ cùng góp tay cho một bước chân. Thêm thần kinh ra lệnh co là năm.', 'Four systems share the work of one step. Add the nerves that give the order and it is five.')
          },
          mc('b11wb-p6', 'compute',
            q('Lúc chạy hết sức, tim bơm 20 lít máu mỗi phút, 4/5 đi tới cơ. Cơ nhận bao nhiêu lít mỗi phút?', 'Running flat out, the heart pumps 20 litres of blood a minute, and 4/5 goes to muscle. How many litres a minute do muscles get?'),
            [
              [q('16 lít', '16 litres'), q('Bốn phần trong năm phần bằng nhau.', 'Four of five equal parts.'), true],
              [q('4 lít', '4 litres'), q('Đó là phần của cơ, hay phần còn lại?', 'Is that the muscles’ share, or what is left?')],
              [q('25 lít', '25 litres'), q('Cơ có nhận nhiều hơn tim bơm được không?', 'Can muscles get more than the heart pumps?')],
              [q('15 lít', '15 litres'), q('Con đang lấy ba phần tư à?', 'Did you take three quarters?')]
            ],
            q('20 × 4/5 = 16 lít. Lúc nghỉ, cơ chỉ nhận chừng một phần năm; phần lớn máu tới ruột, thận và não.', '20 × 4/5 = 16 litres. At rest muscles get about a fifth; most goes to gut, kidneys and brain.'),
            { svg: figP6, alt: q('Tim bơm 20, lấy 4/5.', 'A heart pumps 20, take 4/5.') })
        ]
      },
      apply: {
        intro: q('Ba lon nước tăng lực, một ngã tư kẹt xe, một bạn nhịn ăn.', 'Three energy drinks, a jammed crossroads, a friend who will not eat.'),
        questions: [
          mc('b11wb-a1', 'real-world',
            q('Trưa nắng gắt, anh con uống liền ba lon nước tăng lực rồi định chạy 5 km. Con khuyên anh thế nào?', 'At a blazing noon your brother gulps three energy drinks and plans a 5 km run. What do you advise?'),
            [
              [q('Đừng chạy, vào mát, uống nước lọc', 'Do not run; cool down and drink water'), q('Caffeine, nắng nóng và gắng sức cùng ép lên một trái tim.', 'Caffeine, heat and effort all press on one heart.'), true],
              [q('Cứ chạy cho mau tiêu hết caffeine', 'Run, to burn the caffeine off faster'), q('Chạy làm tim nhẹ việc hay nặng việc hơn?', 'Does running ease the heart’s work or add to it?')],
              [q('Uống thêm một lon để bù mồ hôi', 'Have one more to replace the sweat'), q('Nhiều đường và caffeine có giúp giữ nước không?', 'Do sugar and caffeine help you keep water?')],
              [q('Mặc áo dày để ra mồ hôi nhiều hơn', 'Wear thick clothes to sweat a lot more'), q('Mồ hôi không bay được thì người có mát không?', 'If sweat cannot dry, does it cool you?')]
            ],
            q('Đau ngực, tim đập loạn, choáng thì dừng ngay và gọi 115. Trẻ em không nên uống nước tăng lực.', 'With chest pain, a wild heartbeat or dizziness, stop at once and call 115. Children should not have energy drinks.'),
            { svg: figA1, alt: q('Mặt trời và ba lon nước.', 'The sun and three cans.') }),
          mc('b11wb-a2', 'connect',
            q('Một ngã tư kẹt cứng. Xe rác không vào được, chợ hết rau, học sinh trễ giờ. Giống điều gì trong bài?', 'One crossroads is jammed. Rubbish trucks cannot get in, the market runs out of greens, pupils are late. What is this like?'),
            [
              [q('Tóc dài ra mỗi tháng', 'Hair growing longer'), q('Tóc dài có kéo chỗ khác hỏng theo không?', 'Does longer hair make other parts fail?')],
              [q('Cây ra hoa đúng mùa', 'A plant blooming on time'), q('Ở đó có chỗ nào bị tắc không?', 'Is anything blocked there?')],
              [q('Con ngủ đủ tám tiếng', 'You sleeping eight hours'), q('Ngủ đủ thì các việc khác tốt lên hay hỏng?', 'Does good sleep help or harm the rest?')],
              [q('Tim yếu, cả người mệt', 'A weak heart tires all'), q('Một chỗ tắc thì chỗ nào cũng thiếu hàng và ứ rác.', 'One blockage leaves every part short and full of waste.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: phố cần cảnh sát tới gỡ, còn cơ thể tự báo và tự chỉnh, tới khi quá sức mới chịu thua.', 'The picture breaks at one point: a street needs police, while a body senses and adjusts by itself until it is overwhelmed.'),
            { svg: figA2, alt: q('Ngã tư đầy xe.', 'A crossroads full of cars.') }),
          {
            id: 'b11wb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con muốn ốm nhanh nên bỏ cả bữa trưa lẫn bữa tối, chỉ uống nước. Con nói gì với bạn?', 'Your friend wants to get thin fast, skipping lunch and dinner and drinking just water. What do you say?'),
            figure: { svg: figA3, alt: q('Bát cơm bị gạch, ly nước, một bạn.', 'A crossed-out bowl, a glass of water, a child.') },
            points: [
              q('Não và tim cần đường suốt ngày; nhịn thì choáng, học không vào.', 'Brain and heart need sugar all day; fasting brings dizziness and poor focus.'),
              q('Thiếu chất kéo theo cơ teo, dễ bệnh, rối loạn hormone.', 'Lack of food also shrinks muscle, weakens immunity and upsets hormones.'),
              q('Ăn đủ bữa, vận động đều; lo về cân nặng thì hỏi bác sĩ.', 'Eat regular meals and move; if worried about weight, ask a doctor.')
            ],
            model: q('Đừng nhịn. Cơ thể nối với nhau: thiếu ăn thì não thiếu đường, tim mệt, cơ teo, hay ốm, có bạn còn mất kinh. Mình đang lớn nên cần đủ chất hơn cả người lớn. Ăn đủ bữa, chơi thể thao với mình nhé, còn lo thì rủ ba mẹ đi hỏi bác sĩ.', 'Please do not starve. The body is linked: with no food the brain lacks sugar, the heart tires, muscles shrink, you fall ill, and some girls lose their periods. We are still growing and need plenty. Eat regular meals, play sport with me, and if you worry, ask your parents to see a doctor.'),
            explain: q('Ai cứ sợ ăn hoặc ghét cơ thể mình thì cần được giúp, giống như bị bệnh vậy, không phải do yếu đuối.', 'Anyone who keeps fearing food or hating their body needs help, as with any illness. It is not weakness.')
          }
        ],
        mission: q('Đếm nhịp tim và nhịp thở trong một phút lúc ngồi yên. Nhảy dây một phút rồi đếm lại, cứ mỗi phút một lần tới khi trở về như cũ. Mất mấy phút?', 'Count your pulse and breaths for a minute sitting still. Skip rope for one minute and count again each minute until both are back to normal. How long did it take?')
      },
      review: {
        cards: [
          { id: 'b11wb-r1', front: q('Vì sao gọi cơ thể là hệ mở?', 'Why is a body called an open system?'), back: q('Vì nó luôn trao đổi chất và năng lượng với môi trường.', 'It always exchanges matter and energy with its surroundings.') },
          { id: 'b11wb-r2', front: q('Hệ nào nối mọi hệ khác trong người?', 'Which system joins all the others in the body?'), back: q('Hệ tuần hoàn.', 'The circulatory system.') },
          { id: 'b11wb-r3', front: q('Khí khổng khép thì cây được gì, mất gì?', 'When leaf pores close, what does a plant gain and lose?'), back: q('Giữ được nước, mất CO₂ cho quang hợp.', 'It keeps water but loses CO₂ for photosynthesis.') },
          { id: 'b11wb-r4', front: q('Đói lâu ngày thì cơ thể bỏ việc nào trước?', 'In long hunger, which jobs does the body drop first?'), back: q('Lớn lên và sinh sản.', 'Growth and reproduction.') },
          { id: 'b11wb-r5', front: q('Hai kênh điều phối các hệ là gì?', 'Which two channels coordinate the systems?'), back: q('Thần kinh và hormone.', 'Nerves and hormones.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
