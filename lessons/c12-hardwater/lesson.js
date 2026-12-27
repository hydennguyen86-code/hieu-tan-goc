/* Lesson: c12-hardwater — Nguyên tố nhóm IIA và nước cứng (Hoá học 12, Chương 7, Bài 25). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-hardwater/lime-lab'].model, D = M.draw;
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
  function shells(x, n) { var s = dot(x, 62, 7, RED), i; for (i = 1; i <= n; i += 1) s += '<circle cx="' + x + '" cy="62" r="' + (7 + i * 9) + '" fill="none" stroke="#94a3b8" stroke-width="2.5"/>'; return s + dot(x + 7 + n * 9, 62, 5, '#2563eb') + dot(x - 7 - n * 9, 62, 5, '#2563eb'); }
  function kettle(x) { return tile(x, 44, 70, 56, '#cbd5e1') + path('M' + (x + 70) + ',60 L' + (x + 90) + ',46 M' + (x + 12) + ',42 Q' + (x + 35) + ',14 ' + (x + 58) + ',42', INK, 5) + tile(x + 6, 88, 58, 9, '#fff'); }
  function stone(x, c) { return '<path d="M' + x + ',92 L' + (x + 12) + ',50 L' + (x + 40) + ',38 L' + (x + 64) + ',92 Z" fill="' + (c || '#a8a29e') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cup2(x, c) { return tile(x, 40, 54, 62, '#fff') + tile(x, 54, 54, 48, c); }
  function hang(x, h) { return '<path d="M' + (x - 14) + ',22 L' + x + ',' + h + ' L' + (x + 14) + ',22 Z" fill="#d6d3d1" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(kettle(40) + sep(156) + drop(200, 62) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTwo = card(shells(60, 3) + sep(118) + big(172, 74, 'Mg', INK, 32) + big(236, 74, 'Ca', INK, 32) + big(298, 74, 'Ba', INK, 32) + sep(330) + big(362, 74, '2e⁻', '#2563eb', 24), 126);
  var figSolid = card(stone(30) + sep(114) + big(172, 74, 'CaCO₃', INK, 28) + sep(230) + big(306, 74, 'BaSO₄', INK, 32), 126);
  var figColors = card(fire(56, 92, 1.5) + big(108, 74, 'Ca', INK, 28) + sep(142) + path('M164,96 L196,30 M178,40 L196,30 L198,50', '#dc2626', 5) + big(236, 74, 'Sr', INK, 28) + sep(268) + path('M288,96 L320,30 M302,40 L320,30 L322,50', '#16a34a', 5) + big(356, 74, 'Ba', INK, 28), 126);

  /* learning part 2 */
  var figBurn = card(stone(26) + fire(116, 88, 1.2) + go(140, 62, 180, 62, INK) + big(224, 74, 'CaO', INK, 30) + sep(268) + big(330, 74, 'CO₂', '#64748b', 32), 126);
  var figSlake = card(big(54, 74, 'CaO', INK, 28) + drop(110, 62) + go(130, 62, 170, 62, INK) + big(234, 73, 'Ca(OH)₂', INK, 23) + sep(294) + steam(332, 60), 126);
  var figHard = card(cup2(34, '#bae6fd') + sep(112) + big(158, 73, 'Ca²⁺', '#c2410c', 26) + big(240, 73, 'Mg²⁺', '#c2410c', 26) + sep(286) + dot(316, 56, 9, '#fff') + path('M304,82 L330,38', RED, 5) + dot(352, 72, 9, '#fff') + path('M340,98 L366,54', RED, 5), 126);

  /* where you meet it */
  var figSoft = card(cup2(28, '#bae6fd') + fire(108, 90, 1.1) + sep(136) + big(190, 73, 'Na₂CO₃', INK, 21) + sep(244) + tile(268, 22, 36, 82, '#fde68a') + big(346, 58, 'Ca²⁺', '#c2410c', 24) + big(346, 98, 'Na⁺', '#2563eb', 24), 126);
  var figBody = card(path('M34,50 L104,78', '#e7e5e4', 14) + dot(32, 44, 9, '#e7e5e4') + dot(106, 84, 9, '#e7e5e4') + sep(136) + tile(162, 44, 80, 36, '#fff') + path('M182,44 V80 M202,44 V80 M222,44 V80', '#94a3b8', 3) + sep(268) + tile(292, 32, 84, 66, '#e7e5e4') + path('M334,32 V98', '#94a3b8', 3), 126);

  /* questions */
  var figC1 = card(cup2(38, '#fff') + sep(116) + kid(166, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(cup2(60, '#e0f2fe') + path('M96,24 L84,88', RED, 6) + sep(146) + dot(176, 74, 9, '#fff') + dot(200, 52, 9, '#fff') + dot(222, 78, 9, '#fff') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(cup2(46, '#e0f2fe') + sep(130) + path('M160,62 Q200,28 240,62 Q200,96 160,62', INK, 4) + dot(200, 62, 11, '#2563eb') + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(cup2(34, '#bae6fd') + fire(118, 90, 1.2) + go(140, 62, 180, 62, INK) + '<path d="M196,36 H256 L232,68 V100 H220 V68 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(34, 34, 60, 26, '#c2410c') + tile(64, 70, 60, 26, '#c2410c') + path('M34,65 H124', '#e7e5e4', 8) + sep(156) + go(180, 62, 250, 62, INK) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(stone(30) + fire(120, 88, 1.2) + go(146, 62, 190, 62, INK) + tile(210, 46, 54, 44, '#fef3c7') + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M24,22 H240', INK, 5) + hang(60, 80) + hang(120, 104) + hang(180, 66) + drop(120, 114) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(40, 40, 52, 60, '#fff') + dot(60, 28, 4, '#e2e8f0') + dot(84, 24, 5, '#e2e8f0') + sep(120) + path('M146,62 Q186,28 226,62 Q186,96 146,62', INK, 4) + dot(186, 62, 11, '#92400e') + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(36, 40, 60, 54, '#c2410c') + path('M54,40 Q66,20 78,40', INK, 5) + go(108, 50, 152, 50, INK) + go(152, 78, 108, 78, INK) + tile(168, 46, 44, 34, '#fde047') + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(kettle(36) + sep(150) + kid(202, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(big(62, 74, 'CaCO₃', INK, 25) + go(112, 62, 142, 62, INK) + big(176, 74, 'CaO', INK, 25) + go(212, 62, 242, 62, INK) + big(312, 74, 'Ca(OH)₂', INK, 25), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-hardwater',
    version: 1,
    minutes: 45,
    summary: q('Calcium và magnesium có mặt trong đá, xương, vôi và nước. Tan ra thì làm nước cứng, lắng xuống thì thành cặn, thành nhũ đá.', 'Calcium and magnesium are in rock, bone, lime and water. Dissolved, they make water hard; settling, they become scale and stalactites.'),
    terms: [q('kim loại kiềm thổ', 'alkaline earth metal'), q('nước cứng', 'hard water'), q('vôi sống (CaO)', 'quicklime (CaO)'), q('trao đổi ion', 'ion exchange')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 25: Nguyên tố nhóm IIA', 'Grade 12 chemistry: Group IIA elements (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_DxsxfhZWWA' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Làm mềm nước cứng (tiếng Anh)', 'Making Hard Water Soft'), url: 'https://www.youtube.com/watch?v=w7tUZIVz5LE' }
    ],
    steps: {
      hook: {
        scenario: q('Ấm mới mua, nhà mình chỉ đun nước máy trong vắt. Vài tháng sau, đáy ấm có lớp vảy trắng cứng như đá, cọ mãi không đi. Nhỏ chút giấm vào thì nó sủi bọt.', 'The kettle is new and has boiled just clear tap water. Some months later its base wears a white crust hard as rock that will not scrub off. A drop of vinegar makes it fizz.'),
        prompt: q('Lớp vảy trắng từ đâu ra?', 'Where did the crust come from?'),
        figure: { svg: figHook, alt: q('Ấm nước có lớp trắng ở đáy.', 'A kettle with a white layer at the bottom.') },
        options: [
          { text: q('Kim loại của ấm bị mòn ra', 'Metal wearing off the kettle') },
          { text: q('Đá tan sẵn trong nước hiện ra', 'Rock dissolved in the water showed up') },
          { text: q('Xà phòng rửa ấm còn sót lại', 'Dish soap left in the kettle') }
        ],
        answer: 2,
        reveal: q('Nước ngầm chảy qua đá vôi, hoà tan một ít thành Ca²⁺ và HCO₃⁻, mắt không thấy được. Đun nóng, HCO₃⁻ phân huỷ, CO₂ bay đi, CaCO₃ hiện lại thành đá bám vào đáy. Trong ấm nhà mình đang có một “hang động” rất nhỏ.', 'Ground water runs through limestone and dissolves a little as Ca²⁺ and HCO₃⁻, invisible to the eye. Heat breaks down HCO₃⁻, CO₂ leaves and CaCO₃ returns as rock stuck to the base. Your kettle is a very tiny cave.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-hardwater/lime-lab',
        tasks: [
          { id: 'c12ca-t1', auto: true, text: q('Mở Nước này cứng không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is this water hard. Get 4 cases right on the first guess.') },
          { id: 'c12ca-t2', auto: true, text: q('Mở Đá, vôi sống, vôi tôi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Rock, quick, slaked. Get 4 cases right on the first guess.') },
          { id: 'c12ca-t3', auto: false, text: q('Soi đáy ấm, vòi sen, vòi nước nhà mình xem có cặn trắng không. Nhỏ một giọt giấm lên: có sủi không? Làm xong thì đánh dấu.', 'Look for white scale in your kettle, shower head and taps. Put a drop of vinegar on it: does it fizz? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai electron ngoài cùng', 'Two outer electrons'), items: [
              { svg: figTwo, alt: q('Nguyên tử có hai electron ngoài cùng.', 'An atom with two outer electrons.'), text: q('**Kim loại kiềm thổ** (nhóm **IIA**) như **Mg, Ca, Ba** mất **hai** electron, thành **M²⁺**.', '**Alkaline earth metals** (**Group IIA**) such as **Mg, Ca and Ba** lose **two** electrons to form **M²⁺**.') },
              { svg: figSolid, alt: q('Đá vôi và BaSO₄.', 'Limestone and BaSO₄.'), text: q('Khác nhóm IA, nhiều muối của chúng **không tan**: **CaCO₃, BaSO₄, BaCO₃**.', 'Unlike Group IA, many of their salts are **insoluble**: **CaCO₃, BaSO₄ and BaCO₃**.') },
              { svg: figColors, alt: q('Lửa Ca, pháo hoa Sr và Ba.', 'A Ca flame, Sr and Ba fireworks.'), text: q('Màu lửa: **Ca** đỏ cam, **Sr** đỏ son, **Ba** lục. **Pháo hoa** lấy màu từ các muối này.', 'Flame colours: **Ca** orange-red, **Sr** crimson, **Ba** green. **Fireworks** get colours from these salts.') }
          ] },
          { type: 'check', question: mc('c12ca-c1', 'explain',
            q('Ion Ba²⁺ rất độc. Vậy mà trước khi chụp X-quang dạ dày, bác sĩ cho bệnh nhân uống cả ly bột BaSO₄ pha nước. Vì sao họ không bị ngộ độc?', 'Ba²⁺ ions are very poisonous. Yet before a stomach X-ray, doctors have patients drink a cup of BaSO₄ powder in water. Why are they not poisoned?'),
            [
              [q('Vì bác sĩ pha thêm đường cho bớt độc', 'Doctors add sugar to weaken the poison'), q('Đường có giữ được ion kim loại không?', 'Can sugar hold on to metal ions?')],
              [q('Vì chất này không tan, Ba²⁺ không vào máu', 'It does not dissolve, so no Ba²⁺ reaches the blood'), q('Bột đi qua ruột rồi ra ngoài nguyên vẹn.', 'The powder passes through the gut unchanged.'), true],
              [q('Vì dạ dày biến barium thành calcium', 'The stomach turns barium into calcium'), q('Phản ứng trong bụng có đổi nguyên tố được không?', 'Can a reaction in the belly change an element?')],
              [q('Vì tia X làm cho chất độc bay hơi hết', 'X-rays make the poison evaporate'), q('Người ta uống trước hay sau khi chụp?', 'Do they drink it before or after the X-ray?')]
            ],
            q('Nhầm sang BaCl₂ hay BaCO₃ thì chết người, vì hai chất này cho Ba²⁺ vào máu. Cùng nguyên tố, chỉ khác độ tan.', 'Mix it up with BaCl₂ or BaCO₃ and it kills, because those release Ba²⁺ into the blood. The same element; just the solubility differs.'),
            { svg: figC1, alt: q('Ly bột trắng và bệnh nhân.', 'A cup of white powder and a patient.') }) },
          { type: 'chain', title: q('Vòng đi của đá vôi', 'The limestone cycle'), items: [
              { svg: figBurn, alt: q('Nung đá được CaO và CO₂.', 'Burning rock gives CaO and CO₂.'), text: q('**Nung vôi**: CaCO₃ → **CaO** + CO₂, ở khoảng 900 °C. Khí lò vôi có thể làm người ta ngạt.', '**Lime burning**: CaCO₃ → **CaO** + CO₂ at about 900 °C. Kiln gas can suffocate people.') },
              { svg: figSlake, alt: q('CaO thêm nước, toả nhiệt.', 'CaO with water gives off heat.'), text: q('**Tôi vôi**: CaO + H₂O → **Ca(OH)₂**, toả nhiệt đủ làm nước sôi. Phải tránh xa hố vôi.', '**Slaking**: CaO + H₂O → **Ca(OH)₂**, with enough heat to boil water. Keep well away from lime pits.') },
              { svg: figHard, alt: q('Nước có Ca²⁺, Mg²⁺, ít bọt.', 'Water with Ca²⁺ and Mg²⁺ gives little lather.'), text: q('**Nước cứng** chứa nhiều **Ca²⁺, Mg²⁺**. Nó làm xà phòng **ít bọt**, ấm và ống nước đóng cặn.', '**Hard water** holds much **Ca²⁺ and Mg²⁺**. Soap gives **little lather** and kettles and pipes scale up.') }
          ] },
          { type: 'check', question: mc('c12ca-c2', 'predict',
            q('Cắm ống hút, thổi hơi vào ly nước vôi trong. Nước đục trắng như sữa. Nếu cứ thổi tiếp rất lâu nữa thì ly nước sẽ thế nào?', 'Blow through a straw into clear limewater. It turns milky. If you keep on blowing for a very long time, what happens to the water?'),
            [
              [q('Đục đặc dần tới khi đông thành đá', 'It thickens until it sets like rock'), q('Trong ly có đủ Ca²⁺ để cứ đục mãi không?', 'Is there enough Ca²⁺ to go on clouding forever?')],
              [q('Hoá xanh vì có nhiều CO₂ quá', 'It turns blue from all the CO₂'), q('Nước ngọt có ga không màu có hoá xanh không?', 'Does clear fizzy water turn blue?')],
              [q('Trong trở lại như lúc đầu', 'It clears again, as at the start'), q('CaCO₃ gặp thêm CO₂ và nước thì tan thành Ca(HCO₃)₂.', 'With more CO₂ and water, CaCO₃ dissolves as Ca(HCO₃)₂.'), true],
              [q('Vẫn đục trắng y như lúc ấy', 'It stays just as milky as then'), q('CO₂ thêm vào có làm gì với chất rắn đang có không?', 'Does the extra CO₂ do anything to the solid?')]
            ],
            q('Núi đá vôi tan thành hang động cũng bằng phản ứng này. Nước nhỏ xuống trần hang, mất CO₂, để lại đá: thành nhũ đá.', 'Limestone hills hollow into caves by this same reaction. Water drips from the roof, loses CO₂ and leaves rock behind: a stalactite.'),
            { svg: figC2, alt: q('Ống hút trong ly nước vôi.', 'A straw in a glass of limewater.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figSoft, alt: q('Đun sôi, thêm soda, cột trao đổi ion.', 'Boiling, adding soda, an ion exchange column.'), text: q('**Làm mềm nước**: đun sôi, thêm **Na₂CO₃**, hoặc cho qua **cột trao đổi ion** đổi Ca²⁺ lấy Na⁺.', '**Softening water**: boil it, add **Na₂CO₃**, or use an **ion exchange column** that swaps Ca²⁺ for Na⁺.') },
              { svg: figBody, alt: q('Xương, bó bột, tường.', 'Bone, a plaster cast, a wall.'), text: q('**Calcium** làm **xương, răng** cứng. **Thạch cao CaSO₄** dùng bó bột, đúc tượng, làm trần nhà.', '**Calcium** makes **bones and teeth** hard. **Gypsum, CaSO₄**, is used in casts, statues and ceilings.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gọi nước là cứng hoặc mềm. Thật ra có nhiều mức, người ta đo bằng mg CaCO₃ trong một lít nước.', 'This lesson calls water hard or soft. In truth there are many levels, measured in mg of CaCO₃ per litre.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Từ đá vôi tới vôi sống rồi vôi tôi.', 'From limestone to quicklime to slaked lime.') },
        keyPoints: [
          { svg: figHard, alt: q('Nước cứng.', 'Hard water.'), text: q('Nước cứng là nước có nhiều Ca²⁺, Mg²⁺.', 'Hard water has a lot of Ca²⁺ and Mg²⁺.') },
          { svg: figBurn, alt: q('Nung vôi.', 'Burning lime.'), text: q('CaCO₃ nung thành CaO, thêm nước thành Ca(OH)₂.', 'CaCO₃ burns to CaO; water turns that into Ca(OH)₂.') },
          { svg: figSoft, alt: q('Làm mềm.', 'Softening.'), text: q('Làm mềm nước: lấy Ca²⁺, Mg²⁺ ra khỏi nước.', 'To soften water, take Ca²⁺ and Mg²⁺ out.') }
        ],
        links: [
          { lesson: 'c12-alkali', note: q('Nhóm IA mất một electron, nhóm IIA mất hai.', 'Group IA loses one electron, Group IIA two.') },
          { lesson: 'c12-soap', note: q('Ca²⁺ giữ xà phòng lại thành váng nên ít bọt.', 'Ca²⁺ ties up soap as scum, so there is little lather.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ca-p1', 'find-error',
            q('Một bạn viết: “Nước giếng nhà mình trong vắt, không mùi, không màu. Vậy chắc chắn là nước mềm.” Bạn nhầm ở đâu?', 'A classmate writes: “Our well water is crystal clear, with no smell or colour. So it must be soft.” Where is the slip?'),
            [
              [q('Nước giếng thì luôn luôn đục', 'Well water is always cloudy'), q('Bạn đã thấy nước giếng nhà bạn ấy trong rồi mà?', 'The water has been seen to be clear, hasn’t it?')],
              [q('Nước mềm thì phải có màu trắng', 'Soft water has to be white'), q('Nước mưa có màu gì?', 'What colour is rain water?')],
              [q('Nước trong thì không bao giờ mềm', 'Clear water can never be soft'), q('Nước mưa trong, nó cứng hay mềm?', 'Rain is clear. Is it hard or soft?')],
              [q('Ca²⁺ tan trong nước thì không nhìn thấy', 'Dissolved Ca²⁺ cannot be seen at all'), q('Phải thử bằng xà phòng, hoặc đun lên xem cặn.', 'Test with soap, or boil it and look for scale.'), true]
            ],
            q('Muối ăn tan trong nước cũng không nhìn thấy, phải nếm mới biết. Với nước giếng thì nên đem mẫu đi thử, đừng nếm.', 'Dissolved salt cannot be seen either; you taste it. For well water, send a sample for testing rather than tasting it.'),
            { svg: figP1, alt: q('Ly nước trong và con mắt.', 'A clear glass of water and an eye.') }),
          mc('c12ca-p2', 'what-if',
            q('Nước suối vùng núi có nhiều Ca²⁺ và HCO₃⁻. Đun thật sôi, để nguội rồi lọc bỏ cặn trắng. Độ cứng của nước thay đổi thế nào?', 'Mountain spring water has much Ca²⁺ and HCO₃⁻. Boil it hard, let it cool and filter off the white solid. How does its hardness change?'),
            [
              [q('Cứng hơn trước', 'It gets harder'), q('Cặn trắng lấy Ca²⁺ từ đâu ra?', 'Where did the white solid get its Ca²⁺?')],
              [q('Không thay đổi', 'No change'), q('Trước khi đun, cặn trắng ấy nằm ở đâu?', 'Where was that white solid before boiling?')],
              [q('Giảm đi nhiều', 'It falls a lot'), q('Ca²⁺ đã đi vào cặn CaCO₃.', 'Ca²⁺ has gone into the CaCO₃ solid.'), true],
              [q('Hoá mặn chát', 'It turns salty'), q('Có thêm NaCl vào nước không?', 'Was any NaCl added?')]
            ],
            q('Đun sôi còn diệt vi khuẩn. Nhưng nếu đi cùng Ca²⁺ là Cl⁻ hay SO₄²⁻ thì đun mãi cũng không bớt cứng.', 'Boiling also kills germs. But if Cl⁻ or SO₄²⁻ comes with the Ca²⁺, no amount of boiling helps.'),
            { svg: figP2, alt: q('Đun nước rồi lọc.', 'Boiling water, then filtering.') }),
          mc('c12ca-p3', 'explain',
            q('Thợ xưa xây nhà bằng vữa vôi: Ca(OH)₂ trộn cát và nước. Mới trát thì mềm, vài năm sau cứng như đá. Vì sao?', 'Old builders used lime mortar: Ca(OH)₂ mixed with sand and water. Soft when laid, it is hard as rock some years later. Why?'),
            [
              [q('Vì cát trong vữa từ từ chảy ra rồi đông lại', 'Sand in the mortar slowly melts and then sets'), q('Cát chảy ở khoảng 1 700 °C. Tường nhà có nóng vậy không?', 'Sand melts at about 1 700 °C. Is a wall that hot?')],
              [q('Vì nó hút CO₂ trong không khí, thành CaCO₃', 'It takes CO₂ from the air and becomes CaCO₃'), q('Vôi quay về làm đá vôi, đúng chất ban đầu.', 'Lime goes back to limestone, just what it came from.'), true],
              [q('Vì nước mưa thấm vào làm vữa nặng thêm lên', 'Rain soaks in and makes the mortar heavier'), q('Nặng thêm có làm cho nó cứng hơn không?', 'Does more weight make it harder?')],
              [q('Vì gạch hai bên ép vữa lại, bao năm mới chặt', 'Bricks press on the mortar for years until tight'), q('Vữa trát ngoài tường không bị ép có cứng lại không?', 'Does mortar on an outer wall, with no pressing, set?')]
            ],
            q('Quét vôi lên tường cũng vậy: lúc ướt thì xam xám, khô rồi trắng dần vì CaCO₃ hiện ra.', 'Whitewash works the same way: greyish when wet, whiter as it dries and CaCO₃ appears.'),
            { svg: figP3, alt: q('Gạch và lớp vữa vôi.', 'Bricks and lime mortar.') }),
          {
            id: 'c12ca-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lò vôi nung 50 kg đá vôi chứa 90% CaCO₃ (M = 100), còn lại là cát. CaCO₃ → CaO + CO₂, CaO có M = 56. Được tối đa bao nhiêu kg CaO?', 'A kiln burns 50 kg of limestone that is 90% CaCO₃ (M = 100), the rest sand. CaCO₃ → CaO + CO₂; CaO has M = 56. How many kg of CaO at most?'),
            figure: { svg: figP4, alt: q('Đá vôi nung thành vôi sống.', 'Limestone burnt to quicklime.') },
            answer: 25.2, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 28, feedback: q('Cả 50 kg đều là CaCO₃ hay sao?', 'Is all of the 50 kg CaCO₃?') },
              { value: 19.8, feedback: q('Đó là phần bay đi. Đề hỏi phần nào ở lại?', 'That is the part that flew off. Which part stays?') }
            ],
            wrongFeedback: q('Tính riêng khối lượng CaCO₃ trước.', 'Work out the mass of CaCO₃ first.'),
            hint: q('Cứ 100 phần CaCO₃ cho 56 phần CaO.', 'Each 100 parts of CaCO₃ give 56 of CaO.'),
            explain: q('CaCO₃: 50 × 0,9 = 45 kg. CaO: 45 × 0,56 = 25,2 kg.', 'CaCO₃: 50 × 0.9 = 45 kg. CaO: 45 × 0.56 = 25.2 kg.')
          },
          {
            id: 'c12ca-p5', type: 'order', kind: 'predict',
            prompt: q('Bó bột cho tay gãy bằng thạch cao nung. Xếp các việc bác sĩ làm.', 'Setting a broken arm in plaster. Put the doctor’s steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chụp X-quang, nắn xương về đúng chỗ', 'Take an X-ray and set the bone in place') },
              { text: q('Quấn một lớp bông lót quanh tay', 'Wrap a layer of padding round the arm') },
              { text: q('Nhúng băng bột vào nước, quấn khi còn mềm', 'Dip plaster bandage in water and wrap it while soft') },
              { text: q('Giữ yên vài phút tới khi bột cứng lại', 'Hold still for some minutes until it sets') }
            ],
            wrongFeedback: q('Bột cứng rồi thì có nắn xương được nữa không?', 'Can the bone still be set once the plaster is hard?'),
            hint: q('Nắn, lót, quấn, chờ cứng.', 'Set, pad, wrap, wait.'),
            explain: q('Bột là CaSO₄ gần khô. Thêm nước, nó thành thạch cao cứng và toả nhiệt nên tay thấy ấm. Nếu ngón tay tím, tê, đau tăng thì phải quay lại bệnh viện ngay.', 'The powder is nearly dry CaSO₄. With water it becomes hard gypsum and gives off heat, so the arm feels warm. Blue, numb or more painful fingers mean go back to hospital at once.')
          },
          mc('c12ca-p6', 'compute',
            q('Một nhũ đá trong hang dài 2,6 m. Giả sử mỗi năm nó dài thêm 0,13 mm. Nó đã mọc khoảng bao nhiêu năm?', 'A stalactite in a cave is 2.6 m long. Suppose it grows 0.13 mm a year. For about how many years has it been growing?'),
            [
              [q('20 000 năm', '20 000 years'), q('2,6 m = 2 600 mm. Lấy 2 600 : 0,13.', '2.6 m = 2 600 mm. Then 2 600 : 0.13.'), true],
              [q('2 000 năm', '2 000 years'), q('Một mét có bao nhiêu mi-li-mét?', 'How many millimetres are in a metre?')],
              [q('200 000 năm', '200 000 years'), q('Con đếm lại số chữ số sau dấu phẩy nhé.', 'Count the decimal places again.')],
              [q('338 năm', '338 years'), q('Con nhân hay chia? Mỗi năm mọc ít thì cần nhiều hay ít năm?', 'Did you multiply? If yearly growth is small, are many years needed or few?')]
            ],
            q('Vì vậy vào hang không được bẻ, cũng không sờ vào nhũ: dầu trên tay làm nước không bám, nhũ ngừng mọc chỗ đó.', 'So never break or touch stalactites in a cave: oil from your hands keeps water off, and that spot stops growing.'),
            { svg: figP6, alt: q('Nhũ đá trên trần hang.', 'Stalactites on a cave roof.') })
        ]
      },
      apply: {
        intro: q('Gói vôi hút ẩm, quầy gửi cặp, và cái ấm đóng cặn.', 'A lime drying pack, a bag desk, and a scaled kettle.'),
        questions: [
          mc('c12ca-a1', 'real-world',
            q('Em con xé gói bột vôi hút ẩm trong hộp bánh, bột bắn vào mắt. Em khóc, dụi liên tục. Việc đầu tiên là gì?', 'Your sibling tears open a lime drying pack from a cake box and powder flies into their eye. They cry and keep rubbing. What comes first?'),
            [
              [q('Ngăn em dụi, phủi bột khô ra, xối nước thật lâu, gọi bố mẹ', 'Stop the rubbing, brush off dry powder, rinse long, call parents'), q('Vôi gặp nước mắt thành kiềm nóng, càng để lâu càng bỏng sâu.', 'Lime with tears makes a hot alkali; the longer it stays, the deeper the burn.'), true],
              [q('Nhỏ vài giọt giấm hoặc nước chanh cho trung hoà bớt chất kiềm', 'Put in some drops of vinegar or lime juice to neutralise the alkali'), q('Mắt đang bỏng mà gặp thêm acid và nhiệt thì sao?', 'What does an acid and more heat do to a burnt eye?')],
              [q('Lấy khăn bông khô chùi mạnh trong mắt cho sạch hết bột trắng', 'Wipe hard inside the eye with a dry towel until the powder is gone'), q('Hạt vôi cứng cọ vào giác mạc thì sao?', 'What do hard grains do when rubbed on the cornea?')],
              [q('Cho em nhắm mắt ngủ một giấc, nước mắt sẽ đẩy bột ra ngoài', 'Have them close the eye and sleep; tears will wash it all out'), q('Vài giọt nước mắt có đủ rửa trôi chất kiềm không?', 'Are a few tears enough to wash away an alkali?')]
            ],
            q('Phủi bột khô quanh mắt trước, vì vôi gặp nước thì nóng. Xối ít nhất 15 tới 20 phút, vạch mi mắt ra, rồi đi bệnh viện ngay để bác sĩ lấy hạt vôi còn sót. Gọi 115 nếu cần.', 'Brush dry powder from around the eye first, as lime heats up with water. Rinse for at least 15 to 20 minutes with the lids open, then go to hospital at once so a doctor can remove leftover grains. Call 115 if needed.'),
            { svg: figA1, alt: q('Gói bột trắng và con mắt.', 'A pack of white powder and an eye.') }),
          mc('c12ca-a2', 'connect',
            q('Vào siêu thị, con gửi cặp ở quầy và nhận một thẻ nhựa. Quầy giữ cặp, con đi tiếp với tấm thẻ. Giống ý nào trong bài?', 'At the supermarket you hand in your bag and get a plastic tag. The desk keeps the bag, and you walk on with the tag. Which idea here is like that?'),
            [
              [q('Đá vôi nung thì CO₂ bay đi', 'Burnt limestone loses its CO₂'), q('Trong ví dụ có thứ gì bay mất không?', 'Does anything fly off in the example?')],
              [q('Vôi sống gặp nước thì nóng lên', 'Quicklime heats up with water'), q('Quầy gửi đồ có toả nhiệt không?', 'Does the bag desk give off heat?')],
              [q('BaSO₄ đi qua ruột mà không tan', 'BaSO₄ passes the gut undissolved'), q('Cái cặp đi qua hay bị giữ lại?', 'Does the bag pass through or get kept?')],
              [q('Cột lọc giữ Ca²⁺ và thả Na⁺ ra', 'A filter column keeps Ca²⁺ and lets Na⁺ go'), q('Đổi ion này lấy ion kia nên gọi là trao đổi ion.', 'One ion is swapped for another: ion exchange.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: quầy trả lại cặp khi con về, còn cột lọc giữ Ca²⁺ tới khi người ta rửa cột bằng nước muối đặc.', 'The picture breaks at one point: the desk gives your bag back, while the column keeps Ca²⁺ until it is flushed with strong salt water.'),
            { svg: figA2, alt: q('Cái cặp đổi lấy thẻ.', 'A bag swapped for a tag.') }),
          {
            id: 'c12ca-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ thấy ấm nước đóng cặn trắng, lo lắng: “Uống nước này có bị sỏi thận không con?” Con trả lời mẹ sao?', 'Mum sees white scale in the kettle and worries: “Will this water give us kidney stones?” What do you tell her?'),
            figure: { svg: figA3, alt: q('Ấm nước đóng cặn và mẹ.', 'A scaled kettle and Mum.') },
            points: [
              q('Cặn là CaCO₃, giống vỏ trứng, tự nó không độc.', 'The scale is CaCO₃, like egg shell, and not poisonous in itself.'),
              q('Chưa có bằng chứng rõ là nước cứng gây sỏi thận.', 'There is no clear proof that hard water causes kidney stones.'),
              q('Cặn làm ấm tốn điện; ngâm giấm loãng rồi tráng sạch.', 'Scale wastes power; soak in weak vinegar, then rinse well.')
            ],
            model: q('Cặn này là đá vôi, giống vỏ trứng, tự nó không độc đâu mẹ. Con đọc thì chưa có bằng chứng rõ là nó gây sỏi thận; uống ít nước mới dễ bị. Nhưng cặn dày thì ấm tốn điện. Con ngâm giấm loãng nửa tiếng rồi tráng. Nếu là nước giếng thì mình nên đem mẫu đi thử.', 'This is limestone, like egg shell, and not poisonous in itself. From what I have read, there is no clear proof it causes kidney stones; drinking too little water is a bigger risk. But thick scale wastes power. I will soak it in weak vinegar for half an hour and rinse. If it were well water, we should have it tested.'),
            explain: q('Người đã bị sỏi thận thì nên hỏi bác sĩ về nước uống và món ăn của riêng mình.', 'Anyone who has had kidney stones should ask a doctor about their own water and diet.')
          }
        ],
        mission: q('Ngâm một quả trứng sống trong ly giấm một ngày. Vỏ biến đi đâu? Bọt khí là khí gì? Làm xong thì bỏ trứng, rửa tay.', 'Leave a raw egg in a glass of vinegar for a day. Where did the shell go? What gas are the bubbles? Then bin the egg and wash your hands.')
      },
      review: {
        cards: [
          { id: 'c12ca-r1', front: q('Nhóm IIA tạo ion gì?', 'What ion does Group IIA form?'), back: q('M²⁺, vì mất hai electron.', 'M²⁺, by losing two electrons.') },
          { id: 'c12ca-r2', front: q('Nước cứng chứa gì?', 'What is in hard water?'), back: q('Nhiều Ca²⁺ và Mg²⁺.', 'A lot of Ca²⁺ and Mg²⁺.') },
          { id: 'c12ca-r3', front: q('Nước cứng nào đun sôi thì mềm?', 'Which hard water does boiling soften?'), back: q('Loại có HCO₃⁻.', 'The kind with HCO₃⁻.') },
          { id: 'c12ca-r4', front: q('Vôi sống và vôi tôi là gì?', 'What are quicklime and slaked lime?'), back: q('CaO và Ca(OH)₂.', 'CaO and Ca(OH)₂.') },
          { id: 'c12ca-r5', front: q('Vì sao BaSO₄ uống được mà BaCl₂ thì không?', 'Why is BaSO₄ safe to drink but not BaCl₂?'), back: q('BaSO₄ không tan nên Ba²⁺ không vào máu.', 'BaSO₄ does not dissolve, so no Ba²⁺ enters the blood.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
