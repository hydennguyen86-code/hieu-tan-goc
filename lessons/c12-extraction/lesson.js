/* Lesson: c12-extraction — Kim loại trong tự nhiên và phương pháp tách kim loại (Hoá học 12, Chương 6, Bài 20). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-extraction/ore-lab'].model, D = M.draw;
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
  function rock(x, c, k) { return '<path d="M' + x + ',92 L' + (x + 16) + ',44 L' + (x + 50) + ',34 L' + (x + 72) + ',92 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 28, 72, 5, k) + dot(x + 48, 62, 5, k); }
  function oven(x) { return '<path d="M' + x + ',102 L' + (x + 12) + ',28 H' + (x + 52) + ' L' + (x + 64) + ',102 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + fire(x + 32, 88, 1); }
  function rod(x, y, c, h) { return tile(x - 8, y, 16, h || 62, c); }
  function phone(x) { return tile(x, 24, 46, 80, '#1e293b') + tile(x + 6, 34, 34, 54, '#bae6fd'); }

  var figHook = card(path('M30,56 Q74,120 118,56 Z', INK, 4) + dot(62, 66, 5, '#facc15') + dot(80, 74, 5, '#facc15') + dot(90, 62, 4, '#facc15') + sep(146) + rock(170, '#b45309', '#7c2d12') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figOre = card(dot(58, 62, 16, '#facc15') + dot(92, 72, 10, '#facc15') + sep(126) + rock(148, '#b45309', '#7c2d12') + sep(242) + big(318, 74, 'Fe₂O₃', INK, 32), 126);
  var figPull = card(big(74, 73, 'Mⁿ⁺ + e⁻', INK, 25) + go(148, 62, 194, 62, INK) + dot(236, 62, 24, '#fbbf24') + big(236, 72, 'M', INK, 28) + sep(284) + path('M306,62 L324,80 L358,42', '#16a34a', 6), 126);
  var figLadder = card(path('M30,112 V16 M22,26 L30,14 L38,26', '#64748b', 4) + [['Al', 98, '#fbbf24'], ['C', 80, '#475569'], ['Fe', 62, '#93c5fd'], ['Au', 32, '#facc15']].map(function (p, i) { return tile(60 + i * 84, p[1], 44, 10, p[2]) + big(82 + i * 84, p[1] - 9, p[0], INK, 24); }).join(''), 126);

  /* learning part 2 */
  var figSmelt = card(oven(30) + sep(120) + big(170, 73, 'Fe₂O₃', INK, 25) + go(222, 62, 258, 62, INK) + big(288, 73, 'Fe', INK, 28) + big(348, 73, 'CO₂', '#64748b', 26), 126);
  var figWet = card(rock(28, '#94a3b8', '#e2e8f0') + go(112, 62, 154, 62, INK) + tile(172, 44, 56, 58, '#93c5fd') + sep(254) + big(292, 74, 'Zn', INK, 30) + big(350, 74, 'Ag', INK, 30), 126);
  var figPower = card(tile(34, 50, 120, 54, '#fdba74') + rod(66, 26, '#64748b', 66) + rod(122, 26, '#64748b', 66) + path('M36,34 H50', '#2563eb', 5) + path('M138,34 H152 M145,27 V41', '#dc2626', 5) + sep(180) + big(222, 74, 'Na', INK, 30) + big(284, 74, 'Mg', INK, 30) + big(346, 74, 'Al', INK, 30), 126);

  /* where you meet it */
  var figSteel = card(oven(34) + go(112, 62, 152, 62, INK) + path('M176,86 Q230,30 284,86 M170,88 H290 M204,64 V88 M230,58 V88 M256,64 V88', INK, 5) + sep(314) + tile(336, 44, 40, 40, '#94a3b8'), 126);
  var figCity = card(phone(40) + sep(112) + dot(150, 62, 14, '#facc15') + dot(192, 62, 14, '#e2e8f0') + dot(234, 62, 14, '#c2410c') + sep(268) + path('M300,80 Q300,34 340,34 M330,24 L342,34 L330,44 M352,48 Q352,92 312,92 M322,82 L310,92 L322,102', '#16a34a', 5), 126);

  /* questions */
  var figC1 = card(oven(34) + sep(122) + big(184, 74, 'Al₂O₃', INK, 32) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(tile(36, 50, 70, 26, '#1e293b') + fire(71, 98, 1) + go(116, 62, 158, 62, INK) + tile(176, 40, 56, 62, '#e0f2fe') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(rock(38, '#b45309', '#7c2d12') + sep(132) + oven(158) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tile(36, 60, 40, 30, '#94a3b8') + tile(62, 40, 40, 30, '#64748b') + sep(130) + oven(156) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(rock(38, '#a8a29e', '#facc15') + sep(132) + tile(160, 44, 60, 58, '#a7f3d0') + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rock(38, '#b45309', '#7c2d12') + go(122, 62, 164, 62, INK) + tile(182, 44, 60, 34, '#94a3b8') + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M30,82 V62 L56,60 L76,36 H128 L148,60 L168,66 V82 Z', INK, 4) + dot(64, 88, 12, '#475569') + dot(134, 88, 12, '#475569') + sep(194) + big(238, 74, 'Cu', '#c2410c', 34) + big(344, 84, '?', RED, 54), 126);
  var figA1 = card(tile(34, 50, 70, 50, '#334155') + tile(44, 38, 14, 12, '#dc2626') + tile(80, 38, 14, 12, '#2563eb') + sep(132) + fire(166, 88, 1.4) + kid(222, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M40,34 V68 Q40,96 66,96 Q92,96 92,68 V34', RED, 13) + rod(66, 24, '#94a3b8', 44) + sep(126) + path('M158,48 V66 Q158,84 174,84 Q190,84 190,66 V48', '#f87171', 8) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(phone(46) + sep(124) + tile(152, 42, 66, 62, '#64748b') + path('M144,38 H226', INK, 5) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(oven(28) + sep(118) + tile(142, 44, 56, 58, '#93c5fd') + sep(222) + tile(246, 50, 120, 54, '#fdba74') + rod(278, 26, '#64748b', 66) + rod(334, 26, '#64748b', 66), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-extraction',
    version: 1,
    minutes: 45,
    summary: q('Hầu hết kim loại nằm trong đá dưới dạng hợp chất. Tách kim loại là trả electron lại cho ion của nó. Kim loại giữ càng chặt thì càng phải dùng cách mạnh.', 'Most metals sit in rock as compounds. Extracting a metal means giving electrons back to its ions. The tighter the hold, the stronger the method needed.'),
    terms: [q('quặng', 'ore'), q('nhiệt luyện', 'smelting'), q('thuỷ luyện', 'hydrometallurgy'), q('tái chế kim loại', 'metal recycling')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 20: Kim loại trong tự nhiên và phương pháp tách kim loại', 'Grade 12 chemistry: metals in nature and how to extract them (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4nRR7xtfi7E' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Tách kim loại khỏi oxide (tiếng Anh)', 'Separating Metals from Metal Oxides'), url: 'https://www.youtube.com/watch?v=lvEJiiUkrWg' }
    ],
    steps: {
      hook: {
        scenario: q('Đãi cát sông, người ta có khi gặp hạt vàng sáng lấp lánh. Trong vỏ Trái Đất, sắt nhiều hơn vàng hàng triệu lần. Vậy mà đãi cả đời cũng không gặp hạt sắt nào sáng bóng.', 'Pan river sand and you may find glittering grains of gold. The Earth’s crust has millions of times more iron than gold. Yet pan all your life and you will never find a shiny grain of iron.'),
        prompt: q('Vì sao không gặp hạt sắt?', 'Why no grains of iron?'),
        figure: { svg: figHook, alt: q('Cái chảo đãi có hạt vàng và cục đá đỏ.', 'A pan with gold grains and a red rock.') },
        options: [
          { text: q('Sắt nặng nên chìm hết xuống biển', 'Iron is heavy and sank into the sea') },
          { text: q('Sắt đã phản ứng, hoá thành đá quặng', 'Iron has reacted and become ore') },
          { text: q('Người xưa đã nhặt hết sắt rồi', 'People long ago picked it all up') }
        ],
        answer: 2,
        reveal: q('Vàng rất khó mất electron nên hàng triệu năm vẫn là vàng. Sắt thì dễ nhường electron cho oxygen, hoá thành Fe₂O₃, chính là đá đỏ và đất đỏ. Sắt ở ngay dưới chân mình, chỉ là không còn dạng kim loại. Muốn có sắt, phải lấy oxygen ra.', 'Gold hardly ever loses electrons, so after millions of years it is still gold. Iron gives electrons to oxygen and becomes Fe₂O₃: red rock and red soil. Iron is right under our feet, just not as metal. To get it, the oxygen must be taken out.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-extraction/ore-lab',
        tasks: [
          { id: 'c12ex-t1', auto: true, text: q('Mở Lấy bằng cách nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How to get it. Get 4 cases right on the first guess.') },
          { id: 'c12ex-t2', auto: true, text: q('Mở Gọi tên. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Name it. Get 4 cases right on the first guess.') },
          { id: 'c12ex-t3', auto: false, text: q('Đếm trong bếp xem có bao nhiêu món bằng kim loại. Món nào làm từ nhôm, thép, đồng? Món nào tái chế được? Làm xong thì đánh dấu.', 'Count the metal things in your kitchen. Which are aluminium, steel or copper? Which can be recycled? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kim loại nằm ở đâu', 'Where metals are'), items: [
              { svg: figOre, alt: q('Vàng dạng hạt, sắt trong quặng.', 'Gold as grains, iron in ore.'), text: q('**Vàng, bạch kim** nằm sẵn dạng kim loại. Hầu hết kim loại khác ở trong **quặng**: oxide, sulfide, muối.', '**Gold and platinum** occur as metal. Most others are in **ores**: oxides, sulfides and salts.') },
              { svg: figPull, alt: q('Ion nhận electron thành kim loại.', 'Ions take electrons to become metal.'), text: q('Tách kim loại là **khử** ion của nó: **trả electron lại** để ion thành nguyên tử kim loại.', 'To extract a metal is to **reduce** its ions: **give electrons back** and they become metal atoms.') },
              { svg: figLadder, alt: q('Than đứng giữa nhôm và sắt.', 'Carbon stands between aluminium and iron.'), text: q('**Than** hay **CO** kéo oxygen được của kim loại **từ kẽm trở lên** trên thang thế điện cực.', '**Carbon** or **CO** can take oxygen from metals **from zinc upwards** on the potential ladder.') }
          ] },
          { type: 'check', question: mc('c12ex-c1', 'explain',
            q('Nung quặng sắt với than thì ra sắt. Nung Al₂O₃ với than trong cùng lò ấy thì vẫn chỉ là Al₂O₃. Vì sao?', 'Heat iron ore with carbon and you get iron. Heat Al₂O₃ with carbon in the same furnace and it is still Al₂O₃. Why?'),
            [
              [q('Vì quặng nhôm có màu nhạt hơn quặng sắt', 'Aluminium ore is paler than iron ore'), q('Sơn quặng nhôm màu đỏ thì có tách được không?', 'Would painting the ore red help?')],
              [q('Vì nhôm giữ oxygen chặt hơn than kéo', 'Aluminium holds oxygen harder than carbon pulls'), q('Phải dùng dòng điện mới giành lại được.', 'It takes an electric current to win.'), true],
              [q('Vì nhôm nhẹ nên bay hết lên khỏi lò', 'Aluminium is light and floats out of the furnace'), q('Nếu nhôm bay mất thì sao Al₂O₃ vẫn còn đó?', 'If it flew off, why is Al₂O₃ still there?')],
              [q('Vì trong quặng nhôm không có oxygen', 'There is no oxygen in aluminium ore'), q('Đọc lại công thức trong đề.', 'Look at the formula in the question again.')]
            ],
            q('Ở nhiệt độ rất cao than cũng khử được, nhưng lại sinh ra hợp chất nhôm với carbon nên người ta không làm vậy.', 'At extreme heat carbon can do it, but aluminium then joins with carbon, so nobody makes it that way.'),
            { svg: figC1, alt: q('Lò nung và Al₂O₃.', 'A furnace and Al₂O₃.') }) },
          { type: 'chain', title: q('Ba cách tách', 'Three ways to extract'), items: [
              { svg: figSmelt, alt: q('Lò nung cho sắt và CO₂.', 'A furnace giving iron and CO₂.'), text: q('**Nhiệt luyện**: nung oxide với chất khử như **C, CO, H₂**. Dùng cho **Zn, Fe, Sn, Pb, Cu**.', '**Smelting**: heat the oxide with a reducing agent such as **C, CO or H₂**. Used for **Zn, Fe, Sn, Pb and Cu**.') },
              { svg: figWet, alt: q('Hoà tan quặng rồi dùng kẽm đẩy bạc.', 'Dissolve the ore, then zinc pushes silver out.'), text: q('**Thuỷ luyện**: hoà tan quặng, rồi dùng kim loại **mạnh hơn** đẩy ra. Dùng cho **Cu, Ag, Au**.', '**Hydrometallurgy**: dissolve the ore, then push the metal out with a **more active** one. For **Cu, Ag and Au**.') },
              { svg: figPower, alt: q('Bình điện phân nóng chảy cho Na, Mg, Al.', 'A molten cell giving Na, Mg and Al.'), text: q('**Điện phân nóng chảy**: dành cho kim loại rất mạnh như **Na, Ca, Mg, Al**. Tốn nhiều điện nhất.', '**Molten electrolysis**: for very active metals such as **Na, Ca, Mg and Al**. It uses the most power.') }
          ] },
          { type: 'check', question: mc('c12ex-c2', 'predict',
            q('Trộn bột CuO đen với bột than, nung trong ống nghiệm. Khí bay ra dẫn vào nước vôi trong. Con thấy gì?', 'Mix black CuO with carbon powder and heat it in a tube. The gas is led into clear limewater. What do you see?'),
            [
              [q('Bột vẫn đen, nước vôi vẫn trong', 'Powder stays black, limewater clear'), q('Than có lấy được oxygen của đồng không?', 'Can carbon take oxygen from copper?')],
              [q('Bột hoá xanh lam, nước vôi sôi lên', 'Powder turns blue, limewater boils'), q('Màu xanh lam là của đồng kim loại hay của ion đồng trong nước?', 'Is blue the colour of copper metal or its ions in water?')],
              [q('Bột hoá đỏ, nước vôi vẩn đục', 'Powder turns red, limewater cloudy'), q('Đỏ là đồng mới sinh, đục là do CO₂.', 'Red is new copper; the cloud is from CO₂.'), true],
              [q('Bột hoá trắng, nước vôi hoá đỏ', 'Powder turns white, limewater red'), q('Kim loại đồng có màu gì?', 'What colour is copper metal?')]
            ],
            q('Người thời đồ đồng cũng làm đúng phản ứng này: đốt than củi trên lớp quặng xanh rồi nhặt giọt đồng dưới đáy.', 'People of the Bronze Age used just this reaction: burn charcoal over green ore and pick copper beads from the bottom.'),
            { svg: figC2, alt: q('Bột đen được nung và ly nước vôi.', 'Black powder being heated and a glass of limewater.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figSteel, alt: q('Từ lò luyện tới cây cầu.', 'From the furnace to a bridge.'), text: q('**Gang và thép** từ lò cao thành cầu, nhà, xe. Đây là kim loại con người làm ra nhiều nhất.', '**Iron and steel** from blast furnaces become bridges, houses and vehicles. We make more of it than any other metal.') },
              { svg: figCity, alt: q('Điện thoại cũ có vàng, bạc, đồng.', 'Old phones hold gold, silver, copper.'), text: q('**Tái chế** đỡ đào mỏ và đỡ tốn điện. **Điện thoại cũ** có vàng, bạc, đồng lấy lại được.', '**Recycling** saves mining and power. **Old phones** hold gold, silver and copper that can be recovered.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Thang thế điện cực chỉ gợi ý cách làm. Nhiệt độ cao, giá điện, độ giàu của quặng cũng quyết định cách nhà máy chọn.', 'The potential ladder is just a guide. High temperature, power prices and ore grade also decide what a factory does.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ba cách: lò nung, dung dịch, điện phân.', 'Three ways: furnace, solution, electrolysis.') },
        keyPoints: [
          { svg: figPull, alt: q('Khử ion.', 'Reducing ions.'), text: q('Tách kim loại là trả electron lại cho ion.', 'Extracting a metal is giving electrons back to its ions.') },
          { svg: figLadder, alt: q('Than ở giữa.', 'Carbon in between.'), text: q('Than khử được oxide từ kẽm trở lên, không khử được nhôm.', 'Carbon reduces oxides from zinc up, not aluminium.') },
          { svg: figCity, alt: q('Tái chế.', 'Recycling.'), text: q('Tái chế đỡ tốn quặng, đỡ tốn điện.', 'Recycling saves ore and power.') }
        ],
        links: [
          { lesson: 'c12-metals', note: q('Kim loại dễ nhường electron, nên ion của nó khó lấy lại.', 'Metals give electrons easily, so their ions are hard to win back.') },
          { lesson: 'c12-electrolysis', note: q('Dòng điện ép được cả Na⁺, Al³⁺ nhận electron.', 'A current can force electrons even on Na⁺ and Al³⁺.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ex-p1', 'find-error',
            q('Một bạn viết: “Luyện gang là đun cho sắt có sẵn trong đá đỏ chảy ra, giống như rán mỡ.” Bạn nhầm ở đâu?', 'A classmate writes: “Making iron means heating red rock until the iron in it melts and runs out, like lard from fat.” Where is the slip?'),
            [
              [q('Đá đỏ không chứa nguyên tố sắt', 'Red rock has no iron element in it'), q('Màu đỏ nâu ấy giống màu của thứ gì trên đinh cũ?', 'What on an old nail has that red-brown colour?')],
              [q('Sắt không thể nào chảy lỏng được', 'Iron can never be melted at all'), q('Người ta đúc nồi gang bằng cách nào?', 'How are cast iron pots made?')],
              [q('Rán mỡ mới cần nhiệt, luyện thì không', 'Lard needs heat but iron does not'), q('Lò cao nóng hay nguội?', 'Is a blast furnace hot or cold?')],
              [q('Trong đá là oxide, phải lấy oxygen ra', 'The rock is an oxide; oxygen must go'), q('Cần chất khử như CO, không chỉ cần nóng.', 'It needs a reducing agent such as CO, not just heat.'), true]
            ],
            q('Nung quặng sắt mà không có than thì nóng mấy cũng chỉ được đá nóng.', 'Heat iron ore without carbon and all you ever get is hot rock.'),
            { svg: figP1, alt: q('Quặng đỏ và lò nung.', 'Red ore and a furnace.') }),
          mc('c12ex-p2', 'what-if',
            q('Một nhà máy đổi từ luyện quặng bằng than sang nấu lại sắt vụn trong lò điện. Lượng CO₂ thải ra cho mỗi tấn thép sẽ thế nào?', 'A plant switches from smelting ore with coal to remelting scrap in an electric furnace. What happens to the CO₂ for each tonne of steel?'),
            [
              [q('Tăng lên gấp đôi', 'It doubles'), q('Sắt vụn có còn oxygen cần than lấy ra nhiều không?', 'Does scrap hold much oxygen for carbon to remove?')],
              [q('Y như lúc trước', 'It stays as before'), q('CO₂ trong lò cao sinh ra từ phản ứng nào?', 'Which reaction makes CO₂ in a blast furnace?')],
              [q('Giảm đi rất nhiều', 'It drops a lot'), q('Sắt vụn đã là kim loại, chỉ cần nấu chảy.', 'Scrap is already metal and just needs melting.'), true],
              [q('Bằng 0 hoàn toàn', 'It is exactly 0'), q('Điện chạy lò lấy từ đâu ra?', 'Where does the furnace’s electricity come from?')]
            ],
            q('Ngành thép thải ra khoảng 7% lượng CO₂ do con người tạo ra. Vì vậy sắt vụn là thứ đáng gom.', 'Steel making gives off about 7% of all CO₂ from human activity. So scrap iron is worth collecting.'),
            { svg: figP2, alt: q('Đống sắt vụn và lò nung.', 'A pile of scrap and a furnace.') }),
          mc('c12ex-p3', 'explain',
            q('Ở nhiều mỏ, mỗi tấn đá chỉ có vài gam vàng. Người ta nghiền đá, ngâm hoá chất cho vàng tan ra rồi mới lấy lại, chứ không nung cả đống đá. Vì sao?', 'In many mines a tonne of rock holds just a few grams of gold. Workers crush it, soak it so the gold dissolves, then recover it, rather than heat it all. Why?'),
            [
              [q('Vàng gặp lửa là cháy mất, không còn lại gì cả', 'Gold burns away in a flame and nothing is left'), q('Thợ kim hoàn nấu vàng bằng gì?', 'What does a goldsmith melt gold with?')],
              [q('Vàng quá ít, nung chảy cả tấn đá thì quá tốn', 'There is so little that melting tonnes costs too much'), q('Dung dịch đi len vào đá, gom vàng lại một chỗ.', 'The liquid creeps through the rock and gathers the gold.'), true],
              [q('Đá ở mỏ vàng không thể nào nóng lên được', 'Rock from a gold mine cannot be made hot at all'), q('Đá phơi nắng trưa có nóng không?', 'Does rock get hot in the midday sun?')],
              [q('Hoá chất ấy tự biến đá thường thành ra vàng', 'The chemical turns plain rock into more gold'), q('Phản ứng hoá học có đổi nguyên tố được không?', 'Can a chemical reaction change one element into another?')]
            ],
            q('Hoá chất hay dùng là cyanide, cực độc. Đào vàng lậu còn dùng thuỷ ngân. Suối gần bãi vàng lậu không được uống, không được bắt cá.', 'The usual chemical is cyanide, a deadly poison. Illegal miners also use mercury. Never drink or fish in streams near such sites.'),
            { svg: figP3, alt: q('Đá có vàng và bể ngâm.', 'Gold-bearing rock and a soaking tank.') }),
          {
            id: 'c12ex-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lò cao khử Fe₂O₃ bằng CO: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Từ 32 tấn Fe₂O₃ (M = 160) lấy được nhiều nhất bao nhiêu tấn sắt (Fe = 56)?', 'A blast furnace reduces Fe₂O₃ with CO: Fe₂O₃ + 3CO → 2Fe + 3CO₂. At most, how many tonnes of iron (Fe = 56) come from 32 tonnes of Fe₂O₃ (M = 160)?'),
            figure: { svg: figP4, alt: q('Quặng sắt thành thỏi sắt.', 'Iron ore into an iron bar.') },
            answer: 22.4, tolerance: 0, unit: q('tấn', 'tonnes'),
            commonErrors: [
              { value: 11.2, feedback: q('Mỗi Fe₂O₃ có mấy nguyên tử sắt?', 'How many iron atoms are in each Fe₂O₃?') },
              { value: 32, feedback: q('Oxygen trong quặng đi đâu rồi?', 'Where did the oxygen in the ore go?') }
            ],
            wrongFeedback: q('Tìm phần sắt trong 160 phần quặng.', 'Find the iron in 160 parts of ore.'),
            hint: q('Hai nguyên tử sắt nặng 2 × 56.', 'Two iron atoms weigh 2 × 56.'),
            explain: q('Sắt chiếm 112/160 = 0,7. Lấy 32 × 0,7 = 22,4 tấn.', 'Iron is 112/160 = 0.7 of it. So 32 × 0.7 = 22.4 tonnes.')
          },
          {
            id: 'c12ex-p5', type: 'order', kind: 'predict',
            prompt: q('Từ quặng sắt tới gang lỏng trong lò cao. Xếp các bước.', 'From iron ore to liquid iron in a blast furnace. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nghiền quặng, bỏ bớt đất đá', 'Crush the ore and remove waste rock') },
              { text: q('Đổ quặng, than cốc, đá vôi vào miệng lò', 'Load ore, coke and limestone at the top') },
              { text: q('Than cháy thành CO, CO lấy oxygen của quặng', 'Coke burns to CO, which takes oxygen from the ore') },
              { text: q('Gang lỏng đọng dưới đáy, tháo ra khuôn', 'Liquid iron gathers below and is run into moulds') }
            ],
            wrongFeedback: q('Trong lò, cái gì phải có trước thì mới khử được quặng?', 'What must exist in the furnace before the ore can be reduced?'),
            hint: q('Chuẩn bị, nạp lò, phản ứng, tháo gang.', 'Prepare, load, react, drain.'),
            explain: q('Đá vôi gom cát và tạp chất thành xỉ nổi lên trên. Xỉ được dùng làm xi măng, làm đường.', 'Limestone gathers sand and dirt into slag that floats on top. Slag goes into cement and roads.')
          },
          mc('c12ex-p6', 'compute',
            q('Một chiếc ô tô điện cần khoảng 80 kg đồng. Quặng đồng ở mỏ chỉ chứa 0,5% đồng. Phải đào bao nhiêu tấn quặng cho một chiếc xe?', 'An electric car needs about 80 kg of copper. Ore from the mine is just 0.5% copper. How many tonnes of ore must be dug for one car?'),
            [
              [q('16 tấn', '16 tonnes'), q('80 : 0,005 = 16 000 kg.', '80 : 0.005 = 16 000 kg.'), true],
              [q('1,6 tấn', '1.6 tonnes'), q('0,5% viết thành số thập phân là bao nhiêu?', 'What is 0.5% as a decimal?')],
              [q('160 tấn', '160 tonnes'), q('Con đếm lại số chữ số 0 khi đổi ra tấn.', 'Count the zeros again when changing to tonnes.')],
              [q('40 tấn', '40 tonnes'), q('Con nhân 80 với 0,5. Quặng phải nặng gấp mấy lần đồng trong đó?', 'You did 80 times 0.5. How many times heavier than its copper is the ore?')]
            ],
            q('Vì vậy dây điện cũ, mô-tơ hỏng rất đáng tái chế: một ký dây đồng đỡ phải đào khoảng 200 kg đá.', 'So old wires and broken motors are well worth recycling: one kilo of copper wire saves digging about 200 kg of rock.'),
            { svg: figP6, alt: q('Chiếc xe điện và đồng.', 'An electric car and copper.') })
        ]
      },
      apply: {
        intro: q('Khói nấu chì bên hàng xóm, hai cái nam châm, và ba chiếc điện thoại hỏng.', 'Lead smoke next door, two magnets, and three dead phones.'),
        questions: [
          mc('c12ex-a1', 'real-world',
            q('Hàng xóm mua bình acquy cũ về, đập ra, nấu chảy lấy chì ngay trong sân. Khói xám bay sang chỗ các em nhỏ chơi. Con làm gì?', 'A neighbour buys old vehicle batteries, breaks them open and melts the lead in the yard. Grey smoke drifts to where small children play. What do you do?'),
            [
              [q('Đưa các em đi chỗ khác, kể bố mẹ để báo phường', 'Move the children away and have parents report it'), q('Bụi và khói chì vào máu, hại não trẻ em, không có mùi báo trước.', 'Lead dust and fumes enter the blood and harm children’s brains, with no warning smell.'), true],
              [q('Đứng xem cho biết, vì khói loãng ra thì hết độc', 'Stay and watch, as thinned smoke is no longer toxic'), q('Chì trong khói rơi xuống đâu? Tay các em chạm vào đâu?', 'Where does lead in smoke land, and what do little hands touch?')],
              [q('Dội nước vào nồi chì đang sôi cho lửa tắt nhanh', 'Throw water on the boiling lead to stop it quickly'), q('Nước gặp kim loại lỏng rất nóng thì sao?', 'What does water do on very hot liquid metal?')],
              [q('Xin một cục chì nguội đem về nhà làm đồ chơi', 'Ask for a cooled lump of lead to play with at home'), q('Trẻ nhỏ hay đưa đồ chơi vào đâu?', 'Where do small children put their toys?')]
            ],
            q('Trẻ sống gần chỗ nấu chì nên đi khám và thử máu tìm chì. Rửa tay trước khi ăn, lau nhà bằng khăn ướt, đừng quét khô.', 'Children living near lead melting should see a doctor for a blood lead test. Wash hands before eating and wipe floors wet, not dry.'),
            { svg: figA1, alt: q('Bình acquy, lửa và em nhỏ.', 'A vehicle battery, a fire and a child.') }),
          mc('c12ex-a2', 'connect',
            q('Cây đinh dính chặt vào nam châm lớn. Nam châm nhỏ kéo hoài không ra. Đổi nam châm mạnh hơn thì giật được đinh. Giống ý nào trong bài?', 'A nail sticks to a large magnet. A small magnet cannot pull it off. A stronger one can. Which idea here is like that?'),
            [
              [q('Vàng nằm sẵn trong cát sông', 'Gold lies ready in river sand'), q('Đinh trong ví dụ có nằm một mình không?', 'Is the nail lying by itself?')],
              [q('Xỉ nhẹ nên nổi lên trên gang', 'Slag is light and floats on iron'), q('Ví dụ nói về nặng nhẹ hay về giành nhau?', 'Is it about weight or about a tug of war?')],
              [q('Quặng nghèo thì phải đào nhiều', 'Poor ore means more digging'), q('Trong ví dụ có bao nhiêu cây đinh? Số ấy có quan trọng không?', 'How many nails are there, and does it matter?')],
              [q('Chất khử phải kéo oxygen mạnh hơn', 'The reducing agent must pull harder'), q('Kéo yếu hơn kim loại thì oxygen vẫn ở lại.', 'If it pulls less than the metal, the oxygen stays.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nam châm giật xong thì gỡ đinh ra được ngay, còn carbon lấy oxygen rồi thì hoá thành khí bay đi.', 'The picture breaks at one point: a nail can be taken off the magnet again, but carbon with its oxygen becomes a gas and is gone.'),
            { svg: figA2, alt: q('Nam châm lớn hút đinh và nam châm nhỏ.', 'A big magnet holding a nail and a small magnet.') }),
          {
            id: 'c12ex-a3', type: 'open', kind: 'explain',
            prompt: q('Dọn ngăn kéo có ba cái điện thoại hỏng. Anh con nói: “Đồ bỏ, quăng vào thùng rác đi.” Con trả lời sao?', 'Clearing a drawer, you find three dead phones. Your brother says: “Junk. Throw them in the bin.” What do you answer?'),
            figure: { svg: figA3, alt: q('Điện thoại hỏng và thùng rác.', 'A dead phone and a rubbish bin.') },
            points: [
              q('Trong đó có vàng, bạc, đồng, nhiều hơn cùng khối lượng quặng.', 'They hold gold, silver and copper, more than the same mass of ore.'),
              q('Pin lithium trong máy có thể cháy khi bị ép trong xe rác.', 'The lithium cell can catch fire when crushed in a rubbish truck.'),
              q('Xoá dữ liệu rồi đem tới điểm thu gom rác điện tử.', 'Wipe the data, then take them to an e-waste collection point.')
            ],
            model: q('Khoan anh. Một tấn điện thoại cũ có nhiều vàng hơn hẳn một tấn quặng. Bỏ thùng rác thì phí, mà pin bị ép còn cháy xe rác nữa. Mình xoá hết ảnh, tháo sim, rồi đem tới điểm thu rác điện tử. Đừng bán cho người đốt lấy đồng, khói độc lắm.', 'Wait. A tonne of old phones holds far more gold than a tonne of ore. Binning them is a waste, and a crushed battery can set the truck on fire. Let us wipe the photos, take out the SIM and bring them to an e-waste point. Do not sell to people who burn them for copper: that smoke is toxic.'),
            explain: q('Người ta gọi việc này là “đào mỏ trong thành phố”.', 'People call this “urban mining”.')
          }
        ],
        mission: q('Gói nam châm trong túi ni lông, rê trong cát khô. Các hạt đen bám vào là quặng sắt từ. Gỡ túi ra là lấy được. Con gom được bao nhiêu?', 'Wrap a magnet in a plastic bag and drag it through dry sand. The black grains that stick are magnetic iron ore. Turn the bag inside out to collect them. How much did you get?')
      },
      review: {
        cards: [
          { id: 'c12ex-r1', front: q('Tách kim loại là làm gì với ion?', 'What does extraction do to metal ions?'), back: q('Khử ion: cho chúng nhận lại electron.', 'It reduces them: they take electrons back.') },
          { id: 'c12ex-r2', front: q('Nhiệt luyện dùng cho kim loại nào?', 'Which metals are smelted?'), back: q('Zn, Fe, Sn, Pb, Cu.', 'Zn, Fe, Sn, Pb and Cu.') },
          { id: 'c12ex-r3', front: q('Vì sao không dùng than tách nhôm?', 'Why not use carbon for aluminium?'), back: q('Nhôm giữ oxygen quá chặt, phải điện phân.', 'It holds oxygen too tightly; electrolysis is needed.') },
          { id: 'c12ex-r4', front: q('Thuỷ luyện gồm hai bước nào?', 'What are the two steps of hydrometallurgy?'), back: q('Hoà tan quặng, rồi dùng kim loại mạnh hơn đẩy ra.', 'Dissolve the ore, then push the metal out with a more active one.') },
          { id: 'c12ex-r5', front: q('Vì sao nên tái chế kim loại?', 'Why recycle metals?'), back: q('Đỡ quặng, đỡ điện, đỡ CO₂.', 'It saves ore, power and CO₂.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
