/* Lesson: b11-animal-growth — Sinh trưởng và phát triển ở động vật (Sinh học 11, Chương 3, Bài 22). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-animal-growth/change-lab'].model, D = M.draw;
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
  function tad(x, y, k) { return path('M' + x + ',' + y + ' Q' + (x + 30 * k) + ',' + (y - 16 * k) + ' ' + (x + 54 * k) + ',' + (y + 6 * k), '#475569', 9 * k) + oval(x, y, 20 * k, 14 * k, '#475569') + dot(x - 9 * k, y - 4 * k, 3 * k, '#fff'); }
  function frog(x, y, k) { return path('M' + (x - 18 * k) + ',' + (y + 8 * k) + ' L' + (x - 34 * k) + ',' + (y + 20 * k) + ' M' + (x + 18 * k) + ',' + (y + 8 * k) + ' L' + (x + 34 * k) + ',' + (y + 20 * k), '#15803d', 7) + oval(x, y, 26 * k, 17 * k, '#4ade80') + dot(x - 12 * k, y - 16 * k, 6 * k, '#fff') + dot(x + 12 * k, y - 16 * k, 6 * k, '#fff'); }
  function grub(x, y) { return [0, 16, 32, 48].map(function (d) { return dot(x + d, y, 11, '#84cc16'); }).join(''); }
  function pupa(x, y) { return oval(x, y, 14, 28, '#b45309'); }
  function fly(x, y) { return oval(x - 20, y - 8, 17, 23, '#fdba74') + oval(x + 20, y - 8, 17, 23, '#fdba74') + oval(x, y, 5, 28, '#78350f'); }
  function hopper(x, y, k, w) { return oval(x, y, 28 * k, 9 * k, '#84cc16') + (w ? oval(x - 6, y - 11, 26, 7, '#d9f99d') : '') + path('M' + (x - 8 * k) + ',' + (y + 6 * k) + ' L' + (x - 18 * k) + ',' + (y - 18 * k) + ' L' + (x - 27 * k) + ',' + (y + 20 * k), '#4d7c0f', 5); }
  function bust(x, at) { return oval(x, 34, 19, 20, '#fcd9b6') + tile(x - 26, 64, 52, 44, '#fcd9b6') + tile(x - 8, 52, 16, 14, '#fcd9b6') + dot(x, at, 7, RED); }
  function bone(x, y) { return tile(x, y - 10, 80, 20, '#fff7ed') + [x, x + 80].map(function (a) { return dot(a, y - 9, 11, '#fff7ed') + dot(a, y + 9, 11, '#fff7ed'); }).join('') + path('M' + (x + 14) + ',' + (y - 9) + ' V' + (y + 9) + ' M' + (x + 66) + ',' + (y - 9) + ' V' + (y + 9), BLUE, 6); }
  function jar(x, y) { return '<path d="M' + (x - 24) + ',' + (y - 34) + ' H' + (x + 24) + ' Q' + (x + 48) + ',' + (y + 4) + ' ' + (x + 22) + ',' + (y + 38) + ' H' + (x - 22) + ' Q' + (x - 48) + ',' + (y + 4) + ' ' + (x - 24) + ',' + (y - 34) + ' Z" fill="#bae6fd" stroke="#92400e" stroke-width="6"/>'; }
  function kid(x, y, k) { return dot(x, y, 12 * k, '#fcd9b6') + path('M' + x + ',' + (y + 13 * k) + ' V' + (y + 40 * k) + ' M' + (x - 14 * k) + ',' + (y + 23 * k) + ' H' + (x + 14 * k) + ' M' + x + ',' + (y + 40 * k) + ' L' + (x - 11 * k) + ',' + (y + 62 * k) + ' M' + x + ',' + (y + 40 * k) + ' L' + (x + 11 * k) + ',' + (y + 62 * k), INK, 5); }

  var figHook = card(tad(40, 62, 0.8) + go(100, 62, 134, 62, INK) + tad(178, 62, 1.5) + big(330, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWhole = card(dot(36, 62, 14, '#fda4af') + go(60, 62, 92, 62, INK) + kid(124, 48, 0.8) + go(152, 62, 184, 62, INK) + kid(222, 20, 1.3) + sep(268) + path('M290,100 H380', INK, 4) + path('M294,94 Q322,34 344,34 H378', '#16a34a', 7), 124);
  var figBone = card(bone(36, 62) + sep(154) + duck(196, 82, 0.8) + go(238, 62, 270, 62, INK) + duck(318, 74, 1.4), 124);
  var figMeta = card(grub(20, 62) + go(84, 62, 104, 62, INK) + pupa(126, 62) + go(146, 62, 166, 62, INK) + fly(206, 64) + sep(250) + hopper(294, 34, 0.8, 0) + go(330, 40, 346, 62, INK) + hopper(326, 94, 1, 1), 124);

  /* learning part 2 */
  var figGh = card(bust(50, 34) + go(88, 62, 124, 62, INK) + bone(150, 62) + sep(262) + kid(296, 58, 0.7) + kid(352, 20, 1.3), 124);
  var figThy = card(bust(50, 60) + go(88, 62, 124, 62, INK) + tad(152, 62, 0.8) + go(208, 62, 240, 62, INK) + frog(290, 64, 1), 124);
  var figSex = card(oval(50, 34, 19, 20, '#fcd9b6') + tile(24, 56, 52, 52, '#fcd9b6') + dot(40, 96, 7, RED) + dot(60, 96, 7, RED) + go(88, 62, 124, 62, INK) + kid(160, 44, 0.9) + go(190, 62, 222, 62, INK) + kid(262, 20, 1.3) + kid(330, 26, 1.2), 124);

  /* learning part 3 */
  var figInsect = card(dot(26, 30, 9, '#2563eb') + dot(26, 92, 9, '#dc2626') + go(46, 62, 76, 62, INK) + grub(98, 62) + sep(178) + path('M196,20 L216,40 M216,20 L196,40', INK, 5) + dot(206, 92, 9, '#dc2626') + go(224, 62, 246, 62, INK) + pupa(268, 62) + go(288, 62, 308, 62, INK) + fly(352, 64), 124);
  var figOut = card('<path d="M26,58 H86 L78,92 H34 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + dots([[44, 50], [58, 46], [72, 50]], '#fbbf24') + sep(114) + moon(160, 62) + sep(200) + path('M236,24 V84', '#94a3b8', 14) + path('M236,46 V84', RED, 8) + dot(236, 92, 13, RED) + sep(270) + path('M300,20 Q356,34 348,62 Q300,90 308,110 M348,20 Q292,34 300,62 Q348,90 340,110', BLUE, 6), 124);

  /* questions */
  var figC1 = card(leaf(56, 40) + leaf(116, 40) + pupa(86, 88).replace('ry="28"', 'ry="20"') + path('M150,40 H198', '#84cc16', 12) + path('M156,20 L192,60 M192,20 L156,60', RED, 5) + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(oval(76, 30, 20, 22, '#fcd9b6') + oval(76, 68, 28, 16, '#fca5a5') + tile(44, 86, 64, 24, '#fcd9b6') + tile(160, 34, 48, 62, '#e0f2fe') + dots([[176, 56], [192, 66], [178, 80]], '#fff') + big(320, 84, '?', RED, 54), 126);
  var figP1 = card(kid(60, 24, 1.2) + kid(130, 42, 0.95) + kid(186, 42, 0.95) + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(tile(24, 28, 150, 78, '#bae6fd') + tad(54, 70, 0.6) + tad(116, 86, 0.6) + drop(100, 16) + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(hopper(60, 66, 1.2, 0) + path('M126,62 Q146,36 178,46 Q206,56 206,76', '#a3a3a3', 6) + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(kid(36, 28, 1.1) + big(98, 73, '145', INK, 28) + big(160, 73, '+8', BLUE, 28) + big(224, 73, '+3', '#16a34a', 28) + big(328, 84, '?', RED, 54), 126);
  var figP5 = card(pupa(66, 62) + sep(130) + fly(196, 64) + sep(262) + leaf(326, 66) + dots([[314, 58], [330, 56]], '#fde047'), 124);
  var figP6 = card(grub(30, 62) + big(140, 73, '×10', '#7c3aed', 30) + big(224, 73, '4×', INK, 30) + big(328, 84, '?', RED, 54), 126);
  var figA1 = card(jar(84, 62) + path('M66,60 Q74,50 82,62 Q90,74 98,64 M76,82 Q84,72 92,82', INK, 5) + big(320, 84, '?', RED, 54), 126);
  var figA2 = card(tile(30, 46, 58, 60, '#fca5a5') + path('M24,46 L59,18 L94,46', INK, 5) + go(108, 62, 140, 62, INK) + tile(160, 88, 26, 16, '#fca5a5') + tile(190, 88, 26, 16, '#fca5a5') + tile(175, 68, 26, 16, '#fca5a5') + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(kid(44, 48, 0.85) + tile(110, 44, 50, 60, '#c4b5fd') + tile(120, 28, 30, 16, '#7c3aed') + path('M200,100 V28 M186,42 L200,26 L214,42', '#16a34a', 7) + big(320, 84, '?', RED, 54), 126);
  var figSummary = card(grub(18, 62) + go(82, 62, 98, 62, INK) + fly(136, 64) + sep(178) + bust(220, 34) + sep(262) + kid(296, 58, 0.7) + kid(350, 20, 1.3), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-animal-growth',
    version: 1,
    minutes: 45,
    summary: q('Có con chỉ to ra, có con đổi hẳn hình dạng. Con phân biệt các kiểu biến thái, và xem hormone nào điều khiển việc lớn lên, kể cả của con.', 'Some animals just get bigger; others change shape completely. Tell the kinds of metamorphosis apart, and see which hormones control growing up, yours included.'),
    terms: [q('biến thái', 'metamorphosis'), q('hormone tăng trưởng', 'growth hormone'), q('thyroxine', 'thyroxine'), q('dậy thì', 'puberty')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh trưởng và phát triển ở động vật, Sinh học 11', 'Growth and development in animals, grade 11 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WPWgWlJF7nM' },
      { kind: 'video', lang: 'en', source: 'Goggles On: Science and Math', verified: '2026-12-27', title: q('Biến thái hoàn toàn và không hoàn toàn (tiếng Anh)', 'Complete vs Incomplete Metamorphosis: Pupa or No Pupa?'), url: 'https://www.youtube.com/watch?v=EEtAm1l1MrA' }
    ],
    steps: {
      hook: {
        scenario: q('Hơn một trăm năm trước, một nhà khoa học mổ lấy đi một tuyến nhỏ ở cổ nòng nọc. Chúng vẫn ăn, vẫn lớn, to hơn hẳn bạn bè, mà mãi không thành ếch.', 'Over a century ago a scientist removed a small gland from the necks of tadpoles. They ate and grew, far bigger than the others, but never became frogs.'),
        prompt: q('Chúng thiếu cái gì?', 'What were they missing?'),
        figure: { svg: figHook, alt: q('Nòng nọc nhỏ rồi nòng nọc rất to.', 'A small tadpole, then a very big one.') },
        options: [
          { text: q('Thiếu thức ăn', 'Food') },
          { text: q('Thiếu ánh nắng', 'Sunlight') },
          { text: q('Thiếu một tín hiệu hoá học', 'A chemical signal') }
        ],
        answer: 2,
        reveal: q('Tuyến ở cổ là tuyến giáp, tiết ra thyroxine. Nòng nọc có đủ đồ ăn để to ra, nhưng không có tín hiệu “đổi hình đi”. Lớn lên và đổi hình là hai việc khác nhau, mỗi việc có hormone riêng.', 'The neck gland is the thyroid, which makes thyroxine. The tadpoles had food to get bigger but no signal saying “change now”. Growing and changing shape are separate jobs, each with its own hormone.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-animal-growth/change-lab',
        tasks: [
          { id: 'b11ag-t1', auto: true, text: q('Mở Đổi hình kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How shape changes. Get 4 cases right on the first guess.') },
          { id: 'b11ag-t2', auto: true, text: q('Mở Tuyến nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which gland. Get 4 cases right on the first guess.') },
          { id: 'b11ag-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: từ lớp 5 tới nay, cơ thể con đổi những gì?', 'Answer for yourself, then tick: what has changed in your body since fifth grade?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lớn và đổi hình', 'Growing and changing'), items: [
              { svg: figWhole, alt: q('Phôi, em bé, người lớn; đường chiều cao đi ngang.', 'An embryo, a child, an adult; a height curve levels off.'), text: q('Động vật lớn ở **khắp cơ thể**, tới một cỡ thì dừng. Có hai chặng: **phôi**, rồi sau khi nở hoặc sinh.', 'Animals grow **all over**, then stop at a certain size. There are two phases: **embryo**, then after hatching or birth.') },
              { svg: figBone, alt: q('Xương có hai đĩa sụn; chim con thành chim lớn.', 'A bone with two cartilage plates; a chick becomes a bird.'), text: q('**Không biến thái**: con non giống bố mẹ, như người. Xương dài ra nhờ **đĩa sụn** gần hai đầu; sụn đóng thì thôi cao.', '**No metamorphosis**: young look like adults, as in people. Bones lengthen at **cartilage plates**; once these close, height stops.') },
              { svg: figMeta, alt: q('Sâu, nhộng, bướm; châu chấu có dần cánh.', 'Larva, pupa, butterfly; a grasshopper gaining wings.'), text: q('**Hoàn toàn**: ấu trùng, **nhộng**, rồi con trưởng thành khác hẳn. **Không hoàn toàn**: không có nhộng, lột xác vài lần.', '**Complete**: a larva, a **pupa**, then a very different adult. **Incomplete**: no pupa, just several moults.') }
          ] },
          { type: 'check', question: mc('b11ag-c1', 'predict',
            q('Vườn cải bị sâu ăn. Mẹ bắt hết sâu nhưng để lại mấy con nhộng: “Nó nằm im, có ăn gì đâu.” Hai tuần sau thì sao?', 'Caterpillars eat the cabbages. Mum picks them all off but leaves some pupae: “They lie still and eat nothing.” What happens in two weeks?'),
            [
              [q('Nhộng biến ngược lại thành sâu', 'The pupae turn back into caterpillars'), q('Con đã thấy con vật nào lớn ngược chưa?', 'Have you seen any animal grow backwards?')],
              [q('Bướm nở ra và đẻ trứng tiếp', 'Butterflies come out and lay eggs'), q('Nằm im bên ngoài, bên trong đang xây lại cả cơ thể.', 'Still on the outside, it is rebuilding its body inside.'), true],
              [q('Nhộng chết đói vì không ăn', 'The pupae starve, as they never eat'), q('Lúc còn là sâu nó ăn nhiều để làm gì?', 'Why did it eat so much as a caterpillar?')],
              [q('Không có gì, vườn yên mãi', 'Nothing; the garden stays safe'), q('Nhộng là chỗ kết thúc hay chỗ nghỉ giữa đường?', 'Is a pupa the end or a stop on the way?')]
            ],
            q('Bướm chỉ hút mật, không cắn lá, còn giúp thụ phấn. Muốn giữ cả hai thì trồng riêng một góc rau cho sâu.', 'Butterflies sip nectar, do not bite leaves, and help pollinate. To keep both, spare a corner of greens for caterpillars.'),
            { svg: figC1, alt: q('Lá cải, một con nhộng, con sâu bị gạch.', 'Cabbage leaves, a pupa, a caterpillar crossed out.') }) },
          { type: 'chain', title: q('Hormone ở người và thú', 'Hormones in people and animals'), items: [
              { svg: figGh, alt: q('Tuyến yên trong đầu, xương dài ra; người thấp, người cao.', 'The pituitary in the head, a bone lengthens; short and tall.'), text: q('**Hormone tăng trưởng (GH)** từ tuyến yên làm xương dài, cơ lớn. Lúc nhỏ thừa thì khổng lồ, thiếu thì rất thấp.', '**Growth hormone (GH)** from the pituitary builds bone and muscle. In childhood, excess makes giants, lack makes very short people.') },
              { svg: figThy, alt: q('Tuyến giáp ở cổ; nòng nọc thành ếch.', 'The thyroid in the neck; a tadpole becomes a frog.'), text: q('**Thyroxine** từ tuyến giáp, làm từ iodine: tăng tốc chuyển hoá, giúp não trẻ phát triển, biến nòng nọc thành ếch.', '**Thyroxine** from the thyroid, made with iodine: speeds metabolism, helps young brains develop, turns tadpoles into frogs.') },
              { svg: figSex, alt: q('Tuyến sinh dục; trẻ em thành người lớn.', 'Sex glands; children become adults.'), text: q('**Testosterone** và **estrogen** gây **dậy thì**: vọt cao, đổi dáng, có thể sinh con. Sau đó đĩa sụn đóng dần.', '**Testosterone** and **estrogen** bring **puberty**: a height spurt, a new shape, the ability to have children. Then the plates close.') }
          ] },
          { type: 'check', question: mc('b11ag-c2', 'explain',
            q('Vùng ăn thiếu iodine, nhiều người có cổ phình to. Thiếu chất mà sao lại to ra?', 'Where food lacks iodine, many people have a swollen neck. Something is missing, so why does it get bigger?'),
            [
              [q('Iodine trong máu dồn hết về cổ', 'All the iodine in the blood collects there'), q('Đang thiếu thì lấy đâu ra mà dồn?', 'If it is lacking, what would collect?')],
              [q('Cổ bị viêm vì muối mặn quá', 'The neck is sore from too much salt'), q('Vùng này thiếu hay thừa muối tốt?', 'Is good salt lacking or plentiful there?')],
              [q('Tuyến giáp bị giục nên nở thêm', 'The thyroid is pushed and swells'), q('Não thấy thiếu thyroxine nên cứ ra lệnh làm thêm.', 'The brain sees little thyroxine and keeps ordering more.'), true],
              [q('Xương cổ mọc dài ra từng năm', 'The neck bones lengthen every year'), q('Người lớn còn mọc dài xương không?', 'Do adult bones still lengthen?')]
            ],
            q('Muối có iodine giá rẻ đã làm bệnh này hiếm hẳn. Nêm sau khi tắt bếp thì iodine đỡ bay mất.', 'Cheap iodised salt has made this rare. Add it after turning off the heat so less iodine is lost.'),
            { svg: figC2, alt: q('Cổ phình to và gói muối.', 'A swollen neck and a bag of salt.') }) },
          { type: 'chain', title: q('Côn trùng và môi trường', 'Insects and surroundings'), items: [
              { svg: figInsect, alt: q('Đủ hai chất: vẫn là sâu; mất chất xanh: thành nhộng rồi bướm.', 'With both: still a larva; without the blue one: a pupa, then a butterfly.'), text: q('**Ecdysone** gây lột xác. **Juvenile hormone** giữ dạng sâu; khi chất này cạn, sâu hoá nhộng rồi thành bướm.', '**Ecdysone** triggers moulting. **Juvenile hormone** keeps the larval form; when it runs out, a pupa forms, then a butterfly.') },
              { svg: figOut, alt: q('Bát cơm, trăng, nhiệt kế, chuỗi DNA.', 'A bowl of food, the moon, a thermometer, DNA.'), text: q('Gene đặt giới hạn. **Thức ăn**, giấc ngủ, nhiệt độ, bệnh tật quyết định có tới được giới hạn đó không.', 'Genes set the limit. **Food**, sleep, temperature and illness decide whether you reach it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Chia ba kiểu biến thái cho gọn thôi. Ếch có đường đi riêng, và trong một nhóm vẫn có loài khác lệ.', 'Three kinds of metamorphosis is a tidy summary. Frogs take their own path, and every group has exceptions.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sâu thành bướm, tuyến yên, trẻ thành người lớn.', 'Larva to butterfly, the pituitary, child to adult.') },
        keyPoints: [
          { svg: figMeta, alt: q('Có nhộng và không có nhộng.', 'With and without a pupa.'), text: q('Có nhộng là hoàn toàn; không nhộng là không hoàn toàn.', 'A pupa means complete; no pupa means incomplete.') },
          { svg: figThy, alt: q('Tuyến giáp.', 'The thyroid.'), text: q('GH, thyroxine, hormone sinh dục điều khiển việc lớn lên.', 'GH, thyroxine and sex hormones control growing up.') },
          { svg: figBone, alt: q('Đĩa sụn trong xương.', 'Cartilage plates in a bone.'), text: q('Đĩa sụn đóng thì thôi cao; trước đó hãy ngủ và ăn đủ.', 'When plates close, height stops; until then sleep and eat well.') }
        ],
        links: [
          { lesson: 'b11-plant-growth', note: q('Cây lớn suốt đời ở vài chỗ; con vật lớn khắp người rồi dừng.', 'Plants grow for life in a few spots; animals grow all over, then stop.') },
          { lesson: 'b11-nerve', note: q('Não ra lệnh cho tuyến yên.', 'The brain directs the pituitary.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ag-p1', 'find-error',
            q('Mai 12 tuổi cao hơn hết các bạn trai. Mai nói: “Con trai lớp mình sẽ thấp mãi.” Mai sai ở đâu?', 'Mai is 12 and taller than all the boys. She says: “The boys in our class will stay short.” What is wrong?'),
            [
              [q('Chiều cao chỉ do ăn nhiều hay ít', 'Height depends just on how much you eat'), q('Hai anh em ăn chung mâm có cao bằng nhau không?', 'Do siblings at one table end up equally tall?')],
              [q('Con gái không bao giờ ngừng cao', 'Girls never stop growing taller'), q('Mẹ con năm nay có cao hơn năm ngoái không?', 'Is your mum taller than last year?')],
              [q('Bạn trai sẽ thấp đi khi lớn', 'The boys will shrink as they grow up'), q('Đang lớn thì thấp đi bằng cách nào?', 'How would a growing child shrink?')],
              [q('Con trai thường dậy thì muộn hơn', 'Boys usually reach puberty later'), q('Các bạn chưa tới lúc vọt lên, thường trễ hơn một hai năm.', 'Their spurt is still to come, often a year or two later.'), true]
            ],
            q('Mỗi người có đồng hồ riêng. Sớm hay muộn vài năm đều bình thường, đừng đem ra trêu nhau.', 'Everyone has their own clock. A few years early or late is normal, so do not tease.'),
            { svg: figP1, alt: q('Một bạn cao và hai bạn thấp hơn.', 'One tall child and two shorter ones.') }),
          mc('b11ag-p2', 'what-if',
            q('Bể có nòng nọc còn bé tí. Nhà khoa học nhỏ thêm ít thyroxine vào nước. Chuyện gì xảy ra?', 'A tank holds tiny tadpoles. A scientist adds a little thyroxine to the water. What happens?'),
            [
              [q('Lớn thành nòng nọc khổng lồ', 'They become giant tadpoles'), q('Đó là khi có hay khi thiếu hormone này?', 'Is that with this hormone or without it?')],
              [q('Mọc vảy và thành cá con', 'They grow scales and become fish'), q('Hormone có đổi được loài không?', 'Can a hormone change the species?')],
              [q('Hoá ếch sớm, bé như con ruồi', 'They turn into frogs the size of a fly'), q('Đổi hình trước khi kịp lớn.', 'They change shape before they have time to grow.'), true],
              [q('Bơi nhanh hơn, hình dáng như cũ', 'They swim faster, same shape'), q('Rụng đuôi, mọc chân là do chất nào bật?', 'What switches on losing the tail and growing legs?')]
            ],
            q('Vì vậy ngoài tự nhiên chất này phải tiết đúng lúc. Sớm quá thì ếch bé xíu, khó sống.', 'So in nature it must come at the right time. Too early makes tiny frogs that struggle to live.'),
            { svg: figP2, alt: q('Bể có nòng nọc và một giọt hormone.', 'A tank of tadpoles and a drop of hormone.') }),
          mc('b11ag-p3', 'explain',
            q('Tôm, cua, châu chấu muốn lớn thì phải lột vỏ. Vì sao không lớn từ từ như con?', 'Shrimps, crabs and grasshoppers must shed their shell to grow. Why not grow steadily as you do?'),
            [
              [q('Vì vỏ cũ bẩn quá, phải thay mới', 'The old shell is too dirty and must go'), q('Vậy rửa sạch là khỏi lột à?', 'Then would washing it do?')],
              [q('Vỏ cứng bọc ngoài không giãn ra', 'The hard outer case cannot stretch'), q('Lột xong vỏ còn mềm, nó phồng người lên thật nhanh.', 'While the new case is soft, it swells up fast.'), true],
              [q('Vì chúng không có chất dinh dưỡng', 'They have no nutrients to grow with'), q('Tôm có ăn không?', 'Do shrimps eat?')],
              [q('Vì chúng muốn đổi sang màu khác', 'They want to change to another colour'), q('Có con nào lột mà vẫn y màu cũ không?', 'Do some moult and keep the same colour?')]
            ],
            q('Vừa lột xong là lúc yếu nhất nên chúng trốn kĩ. Người nuôi tôm thả thêm chỗ núp cho kì này.', 'Just after moulting they are weakest and hide. Shrimp farmers add shelters for this time.'),
            { svg: figP3, alt: q('Châu chấu và cái vỏ cũ.', 'A grasshopper and its old case.') }),
          {
            id: 'b11ag-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một bạn cao 145 cm. Hai năm tới bạn cao thêm 8 cm mỗi năm. Ba năm sau đó chỉ thêm 3 cm mỗi năm, rồi dừng. Bạn sẽ cao bao nhiêu cm?', 'A child is 145 cm tall. For the next two years they gain 8 cm a year. For three years after that, just 3 cm a year, then stop. What height do they reach, in cm?'),
            figure: { svg: figP4, alt: q('145, thêm 8, thêm 3.', '145, plus 8, plus 3.') },
            answer: 170, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 156, feedback: q('Con mới cộng mỗi giai đoạn một năm.', 'You added just one year of each stage.') },
              { value: 161, feedback: q('Còn giai đoạn tăng chậm nữa.', 'The slow stage is still missing.') }
            ],
            wrongFeedback: q('Tính riêng từng giai đoạn rồi mới cộng.', 'Work out each stage, then add.'),
            hint: q('Mỗi giai đoạn: số cm một năm nhân số năm.', 'For each stage: cm a year times years.'),
            explain: q('145 + 2 × 8 + 3 × 3 = 170 cm. Tăng chậm lại là vì đĩa sụn hai đầu xương mỏng dần rồi đóng hẳn.', '145 + 2 × 8 + 3 × 3 = 170 cm. It slows as the cartilage near the bone ends thins and then closes.')
          },
          {
            id: 'b11ag-p5', type: 'order', kind: 'predict',
            prompt: q('Con để ý một chiếc lá cam trong một tháng. Xếp thứ tự.', 'You watch one orange leaf for a month. Put it in order.'),
            figure: { svg: figP5, alt: q('Con nhộng, con bướm, trứng trên lá.', 'A pupa, a butterfly, eggs on a leaf.') },
            items: [
              { text: q('Chấm tròn vàng dính trên lá', 'Round yellow dots stuck on the leaf') },
              { text: q('Con vật dài, gặm lá suốt ngày', 'A long creature chews all day') },
              { text: q('Cái bọc treo im dưới cành', 'A still case hangs from the twig') },
              { text: q('Cánh ướt mở ra, phơi khô rồi bay', 'Wet wings open, dry, then fly') }
            ],
            wrongFeedback: q('Con nào phải ăn trước để có đủ sức đổi hình?', 'Which one must eat first to have the strength to change?'),
            hint: q('Trứng, sâu, nhộng, bướm.', 'Egg, larva, pupa, adult.'),
            explain: q('Sâu và bướm ăn hai món khác nhau, nên mẹ con không giành nhau. Đó là cái lợi của biến thái hoàn toàn.', 'Larva and adult eat different foods, so they never compete. That is the gain of complete metamorphosis.')
          },
          mc('b11ag-p6', 'compute',
            q('Giả sử tằm mới nở nặng 1 mg, và cứ qua một lần lột xác thì nặng gấp 10. Sau 4 lần lột nó nặng bao nhiêu? (1000 mg = 1 g)', 'Suppose a silkworm hatches at 1 mg and gets 10 times heavier with each moult. How heavy is it after 4 moults? (1000 mg = 1 g)'),
            [
              [q('10 g', '10 g'), q('Bốn lần nhân mười là mười nghìn.', 'Four times-tens make ten thousand.'), true],
              [q('40 g', '40 g'), q('Con đang nhân 10 với 4 à?', 'Did you multiply 10 by 4?')],
              [q('1 g', '1 g'), q('Đếm lại số lần lột.', 'Count the moults again.')],
              [q('4 g', '4 g'), q('Mỗi lần là nhân 10, không phải cộng.', 'Each time multiplies by 10; it does not add.')]
            ],
            q('1 × 10 × 10 × 10 × 10 = 10 000 mg = 10 g. Tằm thật cũng nặng lên cỡ mười nghìn lần trong một tháng.', '1 × 10 × 10 × 10 × 10 = 10 000 mg = 10 g. Real silkworms also grow about ten thousand times heavier in a month.'),
            { svg: figP6, alt: q('Con tằm, nhân 10, bốn lần.', 'A silkworm, times 10, four times.') })
        ]
      },
      apply: {
        intro: q('Lu nước có lăng quăng, căn nhà xây lại, lọ thuốc tăng chiều cao.', 'A jar of mosquito larvae, a rebuilt house, a bottle of height pills.'),
        questions: [
          mc('b11ag-a1', 'real-world',
            q('Lu nước sau nhà có lăng quăng bơi lúc nhúc. Cách nào chặn muỗi vằn tốt nhất?', 'The water jar behind the house is full of wriggling mosquito larvae. What stops the dengue mosquito best?'),
            [
              [q('Đổ nước, cọ thành lu, đậy kín', 'Empty it, scrub the sides, cover it'), q('Mất nước là mất chỗ sống của cả ấu trùng lẫn nhộng.', 'No water means no home for larvae or pupae.'), true],
              [q('Chờ thành muỗi rồi mới xịt thuốc', 'Wait for adults, then spray them'), q('Đợi chúng bay tứ tán thì dễ hay khó diệt?', 'Are they easier to kill once spread out?')],
              [q('Đốt nhang muỗi cạnh lu mỗi tối', 'Burn a coil beside the jar at night'), q('Khói có xuống được dưới nước không?', 'Does smoke reach under the water?')],
              [q('Hớt hết lăng quăng, giữ nguyên nước', 'Skim off the larvae, keep the water'), q('Trứng bám trên thành lu thì sao?', 'What about eggs stuck to the sides?')]
            ],
            q('Làm mỗi tuần một lần, vì muỗi cần hơn một tuần để lớn. Ai sốt cao hai ngày chưa dứt thì đi khám ngay.', 'Do it weekly, as mosquitoes need over a week to grow up. Anyone with a high fever for two days should see a doctor.'),
            { svg: figA1, alt: q('Lu nước có lăng quăng.', 'A water jar with larvae.') }),
          mc('b11ag-a2', 'connect',
            q('Chủ nhà dỡ căn nhà cũ ra từng viên gạch, rồi dùng chính gạch ấy xây một căn kiểu khác hẳn. Giống điều gì trong bài?', 'An owner takes an old house apart brick by brick, then builds a totally different one with the same bricks. What is this like?'),
            [
              [q('Trẻ cao dần mỗi năm', 'A child slowly growing'), q('Trẻ có bị dỡ ra để xây lại không?', 'Is a child taken apart and rebuilt?')],
              [q('Gà con thành gà lớn', 'A chick becoming a hen'), q('Kiểu nhà có đổi khác hẳn không?', 'Does the design change completely?')],
              [q('Châu chấu lột vỏ', 'A grasshopper moulting'), q('Lột vỏ có tháo cả bên trong không?', 'Does moulting take apart the inside?')],
              [q('Sâu ở trong nhộng', 'A caterpillar in its pupa'), q('Mô cũ tan ra làm vật liệu cho cơ thể mới.', 'Old tissue breaks down to supply the new body.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nhà cần thợ đến làm. Trong nhộng, vài cụm tế bào có sẵn tự xây lấy.', 'The picture breaks at one point: a house needs builders. In a pupa, small groups of cells already there do the work.'),
            { svg: figA2, alt: q('Căn nhà và đống gạch.', 'A house and a pile of bricks.') }),
          {
            id: 'b11ag-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn Khoa 13 tuổi, thấp nhất lớp, định mua “thuốc tăng chiều cao” trên mạng. Con nói gì với bạn?', 'Khoa is 13, the shortest in class, and plans to buy “height pills” online. What do you tell him?'),
            figure: { svg: figA3, alt: q('Một bạn nhỏ và lọ thuốc.', 'A small child and a bottle of pills.') },
            points: [
              q('Mỗi người dậy thì một lúc; thấp bây giờ chưa phải thấp mãi.', 'Puberty comes at different times; short now is not short for ever.'),
              q('Thuốc lạ có thể hại; hormone chỉ bác sĩ mới được chỉ định.', 'Unknown pills can harm; hormones are for a doctor to prescribe.'),
              q('Ngủ đủ, ăn đủ, vận động; còn lo thì đi khám.', 'Sleep, eat well, move; if still worried, see a doctor.')
            ],
            model: q('Khoa ơi, nhiều bạn trai tới 14, 15 tuổi mới vọt lên. Đừng uống thuốc lạ, hormone dùng bậy hại lắm. Tối ngủ sớm vì lúc ngủ sâu cơ thể tiết nhiều hormone tăng trưởng, ăn đủ, chơi thể thao. Còn lo thì nhờ ba mẹ dẫn đi khám nhé.', 'Khoa, many boys shoot up at 14 or 15. Do not take unknown pills; misused hormones do real harm. Sleep early, since deep sleep releases much growth hormone, eat well and play sport. If you still worry, ask your parents to take you to a doctor.'),
            explain: q('Bác sĩ chụp X-quang bàn tay là biết đĩa sụn còn mở không, tức là còn cao được nữa không.', 'With an X-ray of the hand a doctor can see whether the growth cartilage is still open, so whether more height is possible.')
          }
        ],
        mission: q('Đo chiều cao cả nhà lúc vừa ngủ dậy và lúc tối trước khi ngủ. Ai cũng thấp đi một chút vào buổi tối. Con đoán vì sao?', 'Measure everyone’s height just after waking and again at bedtime. Everyone is a bit shorter at night. Can you guess why?')
      },
      review: {
        cards: [
          { id: 'b11ag-r1', front: q('Biến thái hoàn toàn khác không hoàn toàn ở đâu?', 'How does complete differ from incomplete metamorphosis?'), back: q('Hoàn toàn có giai đoạn nhộng, con non khác hẳn.', 'Complete has a pupa and very different young.') },
          { id: 'b11ag-r2', front: q('Hormone tăng trưởng do tuyến nào tiết?', 'Which gland makes growth hormone?'), back: q('Tuyến yên, nằm dưới não.', 'The pituitary, under the brain.') },
          { id: 'b11ag-r3', front: q('Vì sao cần ăn đủ iodine?', 'Why do we need enough iodine?'), back: q('Tuyến giáp cần iodine để làm thyroxine.', 'The thyroid needs it to make thyroxine.') },
          { id: 'b11ag-r4', front: q('Khi nào người ta thôi cao?', 'When do people stop getting taller?'), back: q('Khi đĩa sụn ở xương đã đóng.', 'When the cartilage plates in bones have closed.') },
          { id: 'b11ag-r5', front: q('Juvenile hormone làm gì?', 'What does juvenile hormone do?'), back: q('Giữ cho sâu vẫn là sâu qua mỗi lần lột.', 'Keeps a larva a larva through each moult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
