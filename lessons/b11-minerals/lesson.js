/* Lesson: b11-minerals — Dinh dưỡng khoáng ở thực vật (Sinh học 11). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-minerals/leaf-clinic'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', G = '#4ade80', Y = '#fde047';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function shape(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function lf(x, y, k, c, rim) { return '<path d="M' + x + ',' + y + ' Q' + (x + 10 * k) + ',' + (y - 16) + ' ' + (x + 26 * k) + ',' + (y - 8) + ' Q' + (x + 16 * k) + ',' + (y + 7) + ' ' + x + ',' + y + ' Z" fill="' + c + '" stroke="' + (rim || INK) + '" stroke-width="' + (rim ? 5 : 3) + '" stroke-linejoin="round"/>'; }
  function plant(x, top, low, rim) { return path('M' + x + ',98 V38', '#15803d', 5) + lf(x, 86, 1, low, rim) + lf(x, 86, -1, low, rim) + lf(x, 46, 1, top) + lf(x, 46, -1, top) + path('M' + (x - 24) + ',100 H' + (x + 24), '#92400e', 6); }
  function up(x, c) { return path('M' + x + ',86 V46 M' + (x - 8) + ',55 L' + x + ',45 L' + (x + 8) + ',55', c, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(plant(76, G, Y) + sep(120) + plant(164, '#fef9c3', G) + sep(208) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMany = centred(big(64, 62, 'N', BL, 32) + big(98, 62, 'P', BL, 32) + big(132, 62, 'K', BL, 32) + rect(52, 78, 94, 18, '#93c5fd', 2), 101);
  var figTrace = centred(big(74, 62, 'Fe', RD, 32) + big(126, 62, 'Zn', RD, 32) + rect(94, 84, 8, 10, '#fca5a5', 1), 99);
  var figJobs = centred(big(66, 74, 'N', BL, 30) + sep(94) + [[116, 50], [134, 58], [128, 76], [148, 84]].map(function (p) { return ball(p[0], p[1], 9, '#c4b5fd'); }).join('') + sep(170) + big(204, 74, 'Mg', GN, 30) + sep(240) + lf(260, 76, 1, G) + lf(262, 52, 1, G), 28);

  /* learning part 2 */
  var figOld = centred(plant(78, G, Y) + sep(122) + big(150, 60, 'N', BL, 28) + big(150, 96, 'K', BL, 28) + sep(178) + up(202, BL), 69);
  var figYoung = centred(plant(78, '#fef9c3', G) + sep(122) + big(154, 60, 'Fe', RD, 28) + big(154, 96, 'Ca', RD, 28) + sep(186) + up(212, '#94a3b8') + cross(212, 66, 11), 62);
  var figSoil = centred(shape('M44,60 H116 V100 H44 Z', '#e7e5e4') + ball(62, 80, 6, '#f97316') + ball(82, 86, 6, '#f97316') + ball(100, 76, 6, '#f97316') + sep(134) + rect(152, 60, 36, 32, '#fde047', 3) + path('M159,58 V48 Q159,36 170,36 Q181,36 181,48 V58', INK, 5) + sep(206) + path('M240,28 V56 L224,80 M240,56 L256,84 M240,56 V98', '#a16207', 5), 50);

  /* using it */
  var figRight = card(rect(50, 40, 44, 58, '#fff') + path('M58,54 H86 M58,68 H86 M58,82 H76', INK, 3) + sep(112) + ball(142, 64, 20, '#fff') + path('M142,51 V64 H151', INK, 4) + sep(174) + tick(206, 62), 126);
  var figToo = centred([[56, 88], [70, 88], [84, 88], [98, 88], [63, 74], [77, 74], [91, 74], [70, 60], [84, 60], [77, 46]].map(function (p) { return ball(p[0], p[1], 6, '#fff'); }).join('') + sep(120) + plant(164, G, G, '#92400e') + sep(208) + path('M222,60 Q232,50 242,60 Q252,70 262,60 Q272,50 282,60', BL, 5) + ball(236, 80, 6, G) + ball(252, 86, 6, G) + ball(268, 80, 6, G), 34);

  /* questions */
  var figC1 = card(rect(48, 34, 44, 64, '#93c5fd') + sep(110) + rect(132, 92, 8, 6, '#fca5a5', 1) + sep(162) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(path('M78,98 V38', '#15803d', 5) + lf(78, 46, 1, G) + lf(78, 46, -1, G) + path('M54,100 H102', '#92400e', 6) + sep(122) + path('M138,88 L166,44 M166,88 L138,44', '#64748b', 5) + ball(136, 92, 6, '#fff') + ball(168, 92, 6, '#fff') + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(big(70, 76, 'B', RD, 34) + sep(104) + [[122, 90], [138, 90], [154, 90], [170, 90], [130, 74], [146, 74], [162, 74], [138, 58], [154, 58], [146, 42]].map(function (p) { return ball(p[0], p[1], 7, '#fca5a5'); }).join('') + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(big(72, 76, 'Fe', RD, 32) + sep(108) + up(134, GN) + sep(160) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(rect(46, 66, 76, 32, '#bae6fd', 4) + path('M84,64 V34', '#15803d', 5) + lf(84, 44, 1, G) + lf(84, 44, -1, G) + path('M84,68 V90 M84,72 L74,88 M84,72 L94,88', '#a16207', 3) + sep(142) + big(334, 84, '?', RED, 54), 126);
  function sack(x) { return shape('M' + (x - 20) + ',44 H' + (x + 20) + ' L' + (x + 25) + ',100 H' + (x - 25) + ' Z', '#fff') + path('M' + (x - 16) + ',44 L' + (x - 9) + ',32 H' + (x + 9) + ' L' + (x + 16) + ',44', INK, 3); }
  var figP4 = card(sack(74) + sep(114) + path('M132,96 H204 M140,96 Q146,60 138,44 M158,96 Q160,56 166,40 M178,96 Q176,60 186,46 M196,96 Q196,66 204,56', GN, 5) + sep(224) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(sack(74) + sep(114) + big(142, 76, 'N', BL, 32) + sep(170) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(plant(78, G, G, '#92400e') + sep(122) + sack(162) + sep(202) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(ball(66, 46, 12, '#fcd9b6') + ball(98, 46, 12, '#fcd9b6') + path('M66,60 V98 M98,60 V98', INK, 5) + sep(120) + ball(148, 62, 10, '#fcd9b6') + path('M148,74 V98', INK, 5) + sep(172) + '<path d="M190,70 H238 Q234,96 214,96 Q194,96 190,70 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(256) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(shape('M44,98 Q74,40 104,98 Z', '#92400e') + lf(74, 52, 1, G) + sep(122) + sack(162) + sep(202) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(plant(78, G, Y) + sep(122) + plant(166, '#fef9c3', G) + sep(210) + tick(242, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-minerals',
    version: 1,
    minutes: 45,
    summary: q('Cây cần nhiều N, P, K và rất ít Fe, Zn. Chất nào cây rút lại được thì lá già bệnh trước, không rút được thì ngọn non bệnh trước.', 'Plants need much N, P, K and very little Fe, Zn. If a nutrient can be moved, old leaves suffer first; if not, new tips do.'),
    terms: [q('dinh dưỡng khoáng', 'mineral nutrition'), q('nguyên tố đại lượng', 'macronutrient'), q('nguyên tố vi lượng', 'micronutrient'), q('diệp lục', 'chlorophyll')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 11: Vai trò của các nguyên tố khoáng', 'Grade 11 biology: what mineral elements do (Vietnamese)'), url: 'https://www.youtube.com/watch?v=jJLx7vqoAFw' },
      { kind: 'video', lang: 'en', source: 'Iowa State University Extension Horticulture', verified: '2026-12-27', title: q('Nhận ra thiếu khoáng ở lá non (tiếng Anh)', 'Nutrient deficiencies seen on new growth'), url: 'https://www.youtube.com/watch?v=MMBAoudYFHw' }
    ],
    steps: {
      hook: {
        scenario: q('Hai chậu rau đều vàng lá. Chậu một vàng ở lá sát gốc, chậu hai vàng ở ngọn non. Con bón cùng một thứ phân đạm. Chậu một xanh lại, chậu hai vẫn vàng.', 'Two pots of greens turn yellow: the first near the base, the second at the new tips. You give both the same nitrogen feed. The first greens up, the second stays yellow.'),
        prompt: q('Vì sao chậu hai không xanh lại?', 'Why does the second not recover?'),
        figure: { svg: figHook, alt: q('Chậu vàng lá gốc và chậu vàng ngọn.', 'One pot yellow below, one yellow on top.') },
        options: [
          { text: q('Chậu hai bị thiếu nước', 'The second needs water') },
          { text: q('Chậu hai thiếu một chất khác', 'It lacks something else') },
          { text: q('Chậu hai già quá rồi', 'It is simply too old') }
        ],
        answer: 2,
        reveal: q('Thiếu đạm thì cây tháo đạm ở lá già gửi lên ngọn, nên lá gốc vàng trước. Chậu hai thiếu sắt. Sắt đã nằm trong lá cũ thì hầu như không chuyển đi được, nên ngọn non đói trước. Bón đạm cho cây thiếu sắt thì vô ích. Nhìn chỗ vàng là đoán được bệnh.', 'Short of nitrogen, a plant takes it from old leaves and sends it up, so the base yellows first. The second pot lacks iron. Iron in an old leaf can hardly move, so new tips starve first. Nitrogen cannot cure that. Where it yellows tells you what is wrong.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-minerals/leaf-clinic',
        tasks: [
          { id: 'b11mn-t1', auto: true, text: q('Mở Cây đang thiếu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is missing. Get 4 cases right on the first guess.') },
          { id: 'b11mn-t2', auto: true, text: q('Mở Bón vậy ổn không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is this feeding right. Get 4 cases right on the first guess.') },
          { id: 'b11mn-t3', auto: false, text: q('Ra vườn hay công viên tìm một cây có lá vàng. Lá vàng ở trên hay ở dưới? Làm xong thì đánh dấu.', 'In a garden or park find a plant with yellow leaves. Are they at the top or the bottom? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ăn nhiều, ăn ít', 'Big meals, tiny pinches'), items: [
              { svg: figMany, alt: q('N, P, K và một thanh dài.', 'N, P, K and a long bar.'), text: q('**Nguyên tố đại lượng**: N, P, K, Ca, Mg, S. Cây cần **nhiều** để dựng thân lá.', '**Macronutrients**: N, P, K, Ca, Mg, S. Plants need **a lot** to build stems and leaves.') },
              { svg: figTrace, alt: q('Fe, Zn và một ô tí xíu.', 'Fe, Zn and a tiny square.'), text: q('**Nguyên tố vi lượng**: Fe, Zn, Cu, Mn, B, Mo. Cần **chút xíu**, nhưng **không thay được** bằng chất khác.', '**Micronutrients**: Fe, Zn, Cu, Mn, B, Mo. **Tiny** amounts, but **nothing else will do**.') },
              { svg: figJobs, alt: q('N làm protein, Mg làm lá xanh.', 'N makes protein, Mg makes green leaves.'), text: q('**N** có trong protein, DNA và diệp lục. **Mg** nằm giữa phân tử **diệp lục**. **K** giúp khí khổng đóng mở.', '**N** is in protein, DNA and chlorophyll. **Mg** sits at the heart of **chlorophyll**. **K** helps stomata open and close.') }
          ] },
          { type: 'check', question: mc('b11mn-c1', 'explain',
            q('Một ruộng lúa cần cả trăm kg đạm nhưng chỉ vài trăm gam kẽm. Vậy mà thiếu chút kẽm ấy, lúa vẫn lùn. Vì sao?', 'A rice field needs a hundred kg of nitrogen but just a few hundred grams of zinc. Yet without that zinc the rice is stunted. Why?'),
            [
              [q('Kẽm nặng nên kéo rễ đâm xuống sâu', 'Zinc is heavy and pulls the roots down'), q('Vài trăm gam rải cả ruộng thì nặng được bao nhiêu?', 'How heavy is a few hundred grams over a field?')],
              [q('Kẽm giúp enzyme chạy, mà enzyme dùng đi dùng lại', 'Zinc helps enzymes run, and they work again and again'), q('Một ít thợ giỏi làm được rất nhiều việc.', 'A few good workers get a lot done.'), true],
              [q('Kẽm là thức ăn chính, đạm chỉ là gia vị thêm', 'Zinc is the main food and nitrogen is just the seasoning'), q('Thứ nào cần nhiều hơn cả trăm lần?', 'Which one is needed hundreds of times more?')],
              [q('Kẽm biến thành đạm khi vào lá', 'Zinc turns into nitrogen in the leaf'), q('Phản ứng hoá học có đổi được nguyên tố này thành nguyên tố khác không?', 'Can a chemical reaction turn one element into another?')]
            ],
            q('Người cũng vậy: iodine, sắt, kẽm chỉ cần chút xíu mỗi ngày, thiếu là sinh bệnh.', 'People are the same: just a little iodine, iron and zinc a day, and illness without them.'),
            { svg: figC1, alt: q('Cột đạm cao và ô kẽm tí xíu.', 'A tall bar of nitrogen and a tiny square of zinc.') }) },
          { type: 'chain', title: q('Lá nào kêu trước', 'Which leaf complains first'), items: [
              { svg: figOld, alt: q('Lá gốc vàng, N và K đi lên.', 'Lower leaves yellow, N and K move up.'), text: q('N, P, K, Mg **chuyển đi được**: thiếu thì cây rút từ **lá già**, nên **lá già** bệnh trước.', 'N, P, K, Mg **can move**: the plant draws them from **old leaves**, so **old leaves** suffer first.') },
              { svg: figYoung, alt: q('Ngọn non vàng, Fe và Ca không đi lên.', 'New tips yellow, Fe and Ca stay put.'), text: q('Fe, Ca, B gần như **nằm yên** trong lá cũ, nên **ngọn non** bệnh trước.', 'Fe, Ca, B hardly **leave** an old leaf, so **new tips** suffer first.') },
              { svg: figSoil, alt: q('Đất có sắt, ổ khoá, bộ rễ.', 'Soil with iron, a lock, roots.'), text: q('Có trong đất chưa chắc **lấy được**: đất **kiềm** khoá sắt, đất **quá chua** khoá lân.', 'Being in the soil is not enough: **alkaline** soil locks up iron, **very acid** soil locks up phosphorus.') }
          ] },
          { type: 'check', question: mc('b11mn-c2', 'predict',
            q('Cà chua thiếu đạm, lá già bắt đầu vàng. Chị Lan cắt hết lá già cho đẹp mà không bón gì. Mấy hôm sau lá non thế nào?', 'A tomato plant is short of nitrogen and its old leaves are yellowing. Lan cuts them all off and adds no fertiliser. What happens to the young leaves?'),
            [
              [q('Xanh hơn, vì hết lá bệnh lây sang', 'Greener, as no sick leaf can infect them'), q('Thiếu đạm có phải bệnh lây không?', 'Is a lack of nitrogen catching?')],
              [q('Không đổi, vì lá nào lo phần lá nấy', 'The same, as each leaf minds itself'), q('Đạm trong lá già lúc này đang đi đâu?', 'Where is the nitrogen of the old leaves going?')],
              [q('Vàng nhanh hơn, vì mất chỗ rút đạm', 'They yellow sooner, with no store to draw on'), q('Lá già đang là cái kho của cây.', 'The old leaves were its store.'), true],
              [q('Rụng sạch ngay trong ngày hôm sau', 'They all drop off the very next day'), q('Cây còn rễ, còn nước, có sập ngay vậy không?', 'With roots and water left, would it fail so fast?')]
            ],
            q('Lá vàng hẳn, khô rồi thì cắt được. Lá mới ngả vàng thì cây còn đang rút chất ra.', 'A leaf fully yellow and dry can go. One just turning is still being emptied.'),
            { svg: figC2, alt: q('Cây chỉ còn lá ngọn và cây kéo.', 'A plant with just its top leaves, and scissors.') }) },
          { type: 'chain', title: q('Bón cho đúng', 'Feeding well'), items: [
              { svg: figRight, alt: q('Tờ hướng dẫn, đồng hồ, dấu tích.', 'A label, a clock, a tick.'), text: q('**Bốn đúng**: đúng loại, đúng liều, đúng lúc, đúng cách.', '**Four rights**: the right kind, dose, time and method.') },
              { svg: figToo, alt: q('Đống phân, lá cháy mép, tảo dưới kênh.', 'A heap, burnt leaf rims, algae in a canal.'), text: q('**Quá tay**: đất mặn làm rễ **mất nước**, lá cháy. Phần dư **trôi xuống kênh** nuôi tảo.', '**Too much**: salty soil makes roots **lose water** and leaves burn. The rest **runs off** and feeds algae.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây mỗi cây chỉ thiếu một chất. Ngoài ruộng có khi thiếu hai, ba chất, hoặc vàng lá vì úng nước, vì sâu bệnh.', 'Here each plant lacks one thing. In fields it may be two or three, or yellowing from flooding, pests or disease.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nhìn chỗ vàng: lá già hay ngọn non?', 'Look where it is yellow: old leaves or new tips?') },
        keyPoints: [
          { svg: figMany, alt: q('Cần nhiều N, P, K; cần ít Fe, Zn.', 'Much N, P, K; little Fe, Zn.'), text: q('Thiếu thứ nào cũng không lớn nổi.', 'Lacking any, a plant cannot thrive.') },
          { svg: figOld, alt: q('Lá già vàng trước: thiếu đạm.', 'Old leaves first: nitrogen.'), text: q('Cây rút chất gửi lên ngọn.', 'The plant sends it up to the tip.') },
          { svg: figYoung, alt: q('Ngọn non vàng trước: thiếu sắt.', 'New tips first: iron.'), text: q('Sắt không chuyển đi được.', 'Iron cannot be moved.') }
        ],
        links: [
          { lesson: 'b11-plant-water', note: q('Bài ấy theo ion khoáng từ đất vào rễ rồi lên lá. Bài này hỏi: tới lá rồi, chúng làm gì và có đi tiếp được không?', 'That lesson followed ions from soil to leaf. This one asks what they do there, and whether they can move on.') },
          { lesson: 'b11-photosynthesis', note: q('Diệp lục cần N và Mg, thiếu thì lá vàng, cây bắt được ít nắng và lớn chậm.', 'Chlorophyll needs N and Mg. Without them leaves yellow, catch less light and growth slows.') }
        ]
      },
      practice: {
        questions: [
          mc('b11mn-p1', 'find-error',
            q('Một bạn viết: “Cây cần boron rất ít. Vậy cứ bón dư thật nhiều cho chắc, dư thì cây không ăn thôi.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Plants need very little boron. So give plenty to be safe; they will just leave the rest.” Where is the slip?'),
            [
              [q('Boron là chất cây cần nhiều hơn mọi chất khác', 'Boron is what plants need more of than anything else'), q('Cây cần boron nhiều hơn đạm sao?', 'More boron than nitrogen?')],
              [q('Cây không khi nào cần tới boron', 'Plants never need any boron'), q('Thiếu boron thì đọt non chết, vậy có cần không?', 'Without it the tips die. So is it needed?')],
              [q('Boron bay hơi hết trước khi cây ăn', 'Boron all evaporates before it is used'), q('Muối boron rải xuống đất có bay lên không?', 'Do boron salts in soil fly away?')],
              [q('Dư một chút boron đã gây độc cho cây', 'A little too much boron already poisons plants'), q('Rễ không chặn hết được, chất ấy dồn vào lá.', 'Roots cannot shut it all out, and it piles up in leaves.'), true]
            ],
            q('Với vi lượng, khoảng cách giữa thiếu, đủ và độc rất hẹp. Vì vậy người ta pha thật loãng rồi phun lên lá.', 'For trace elements the gap between too little, enough and poison is narrow. So they are sprayed on leaves, very dilute.'),
            { svg: figP1, alt: q('Chữ B và một đống hạt.', 'The letter B and a heap of grains.') }),
          mc('b11mn-p2', 'what-if',
            q('Nếu cây rút được sắt ra khỏi lá cũ dễ như rút đạm, thì khi thiếu sắt con thấy gì?', 'What if plants could pull iron out of old leaves as easily as nitrogen? What would iron shortage look like?'),
            [
              [q('Ngọn non vàng trước, y hệt như bây giờ thôi', 'New tips yellow first, exactly as they do now'), q('Có hàng gửi lên thì ngọn còn đói không?', 'With supplies sent up, would the tip still starve?')],
              [q('Chỉ có hoa bị đổi màu thôi', 'Just the flowers change colour'), q('Diệp lục nằm nhiều ở hoa hay ở lá?', 'Is chlorophyll mostly in flowers or leaves?')],
              [q('Lá cũ vàng trước, ngọn non vẫn xanh', 'Old leaves yellow first, tips stay green'), q('Lúc ấy nhìn cây sẽ khó phân biệt với thiếu đạm.', 'It would then be hard to tell from nitrogen shortage.'), true],
              [q('Cây không cần sắt nữa', 'The plant needs no iron at all'), q('Rút được thì có làm sắt bớt cần đi không?', 'Does being movable make it less needed?')]
            ],
            q('Vì hai chất đi khác nhau nên cây mới “chỉ” cho con biết nó thiếu gì.', 'Because the two travel differently, the plant can “tell” you what it lacks.'),
            { svg: figP2, alt: q('Chữ Fe và mũi tên đi lên.', 'The letters Fe and an arrow going up.') }),
          mc('b11mn-p3', 'explain',
            q('Rau thuỷ canh mọc trong ống nước, không có hạt đất nào mà vẫn xanh tốt. Vì sao được?', 'Hydroponic greens grow in pipes of water with no soil and still thrive. How come?'),
            [
              [q('Vì rau ấy là giống lạ, sống được mà không cần tới khoáng', 'Because it is an odd variety that can live without any minerals'), q('Người trồng đổ gì vào bồn nước mỗi tuần?', 'What does the grower add to the tank each week?')],
              [q('Vì rễ chỉ cần nước, ion khoáng và oxygen, ba thứ ấy có đủ', 'Because roots need water, mineral ions and oxygen, all provided'), q('Đất chỉ là nơi chứa ba thứ đó và giữ cây đứng.', 'Soil is a store for these and holds the plant up.'), true],
              [q('Vì lá hút hết khoáng từ không khí', 'Because leaves take all the minerals from the air'), q('Trong không khí có kali, có sắt bay không?', 'Are potassium and iron floating in the air?')],
              [q('Vì nước máy đã có sẵn mọi chất, nhiều không kém gì đất ruộng', 'Because tap water already holds as much of everything as farm soil'), q('Vậy cắm rau vào ly nước máy có lớn mãi được không?', 'Then would greens in a glass of tap water keep growing?')]
            ],
            q('Phải sục khí hay để nước chảy, nếu không rễ ngạt. Mất điện lâu là cả giàn rau rũ.', 'Air must be bubbled in or the water kept moving, or roots choke. In a long power cut the whole rack droops.'),
            { svg: figP3, alt: q('Cây rau có rễ thả trong nước.', 'A plant with its roots in water.') }),
          {
            id: 'b11mn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 100 kg phân urea có 46 kg đạm. Ruộng cần 92 kg đạm thì phải mua bao nhiêu kg urea?', 'Each 100 kg of urea holds 46 kg of nitrogen. A field needs 92 kg of nitrogen. How many kg of urea is that?'),
            figure: { svg: figP4, alt: q('Bao phân và ruộng lúa.', 'A sack of fertiliser and a rice field.') },
            answer: 200, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 2, feedback: q('Con mới tìm ra gấp mấy lần. Nhân tiếp với gì?', 'You found how many times. Now multiply by what?') },
              { value: 138, feedback: q('Con cộng rồi. 92 gấp mấy lần 46?', 'You added. How many times 46 is 92?') }
            ],
            wrongFeedback: q('92 gấp mấy lần 46?', 'How many times 46 is 92?'),
            hint: q('92 : 46 × 100.', '92 : 46 × 100.'),
            explain: q('92 : 46 = 2, nên cần 2 × 100 = 200 kg. Chia làm nhiều lần bón, vì đạm dễ bay và dễ trôi.', '92 : 46 = 2, so 2 × 100 = 200 kg. Split it into several doses, as nitrogen easily evaporates or washes off.')
          },
          {
            id: 'b11mn-p5', type: 'order', kind: 'predict',
            prompt: q('Luống rau bị vàng lá. Làm theo thứ tự nào thì chắc nhất?', 'A bed of greens is yellowing. What is the surest order of steps?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Xem lá trên hay lá dưới vàng', 'See if upper or lower leaves yellow') },
              { text: q('Đoán chất đang thiếu', 'Guess what is missing') },
              { text: q('Bón thử một góc nhỏ', 'Feed one small corner') },
              { text: q('Góc ấy xanh lại mới bón cả luống', 'If it greens up, feed the whole bed') }
            ],
            wrongFeedback: q('Chưa nhìn kĩ thì đoán bằng gì?', 'Without looking, what would you guess from?'),
            hint: q('Nhìn, đoán, thử, làm.', 'Look, guess, test, act.'),
            explain: q('Góc bón thử không xanh lại thì mới đỡ tốn cả bao phân. Đó cũng là cách nhà khoa học làm.', 'If the corner stays yellow, you saved a whole sack. Scientists work the same way.')
          },
          mc('b11mn-p6', 'compute',
            q('Bao phân 50 kg ghi 20-20-15. Số đầu là phần trăm đạm. Trong bao có bao nhiêu kg đạm?', 'A 50 kg sack says 20-20-15. The first number is the percentage of nitrogen. How many kg of nitrogen are in it?'),
            [
              [q('10 kg', '10 kg'), q('50 × 20 : 100 = 10 (kg).', '50 × 20 : 100 = 10 (kg).'), true],
              [q('20 kg', '20 kg'), q('20 là phần trăm. Bao có đủ 100 kg không?', '20 is a percentage. Is the sack 100 kg?')],
              [q('30 kg', '30 kg'), q('Con lấy 50 trừ 20 rồi. Phần trăm thì tính sao?', 'You took 20 from 50. How do percentages work?')],
              [q('15 kg', '15 kg'), q('Đó là số của kali. Đạm là số thứ mấy?', 'That is the potassium number. Which one is nitrogen?')]
            ],
            q('Hai số sau là lân tính theo P₂O₅ và kali tính theo K₂O. Phần còn lại trong bao là chất độn và các chất khác.', 'The next two are phosphorus, counted as P₂O₅, and potassium, counted as K₂O. The rest is filler and other substances.'),
            { svg: figP6, alt: q('Bao phân và chữ N.', 'A sack and the letter N.') })
        ]
      },
      apply: {
        intro: q('Chậu hoa của bà, nồi cơm năm mất mùa, và lời bác hàng xóm.', 'Grandma’s flowerpot, a lean year’s rice, and a neighbour’s claim.'),
        questions: [
          mc('b11mn-a1', 'real-world',
            q('Bà thương chậu hoa nên bón một nắm phân to. Hai hôm sau đất còn ướt mà cây rũ, mép lá cháy nâu. Con giúp bà sao?', 'Grandma loves her potted flower and gave it a big handful of fertiliser. Two days later the soil is wet, yet it droops and its leaf rims are brown. How do you help?'),
            [
              [q('Hốt bớt phân, xả nhiều nước sạch cho chảy qua đáy, rồi ngưng bón', 'Scoop off what is left, flush with lots of clean water, then stop feeding'), q('Rửa bớt muối thì rễ lại hút được nước.', 'With less salt, the roots can take in water again.'), true],
              [q('Bón thêm một nắm phân nữa rồi tưới thật đẫm, vì cây rũ là do nó còn đói', 'Give another handful and water it in well, because it is drooping from great hunger'), q('Mới bón hôm trước, sao cây còn đói?', 'It was fed two days ago. How could it be hungry?')],
              [q('Cắt trụi lá rồi đem chậu ra phơi nắng', 'Strip off the leaves and put it in full sun'), q('Muối trong đất có mất đi khi phơi nắng không?', 'Does sunshine take salt out of the soil?')],
              [q('Tưới một ly nước muối loãng cho cây mau khoẻ lại', 'Water it with weak salt water so that it recovers faster'), q('Đất đang mặn hay đang nhạt?', 'Is that soil too salty or not salty enough?')]
            ],
            q('Bón chậu thì lấy ít hơn trên nhãn, rải xa gốc, tưới sau khi bón. Phân để xa tầm tay em nhỏ và chó mèo, bón xong rửa tay.', 'For pots use less than the label says, keep it off the stem and water afterwards. Store it away from children and pets, and wash your hands.'),
            { svg: figA1, alt: q('Cây cháy mép lá và bao phân.', 'A plant with burnt rims and a sack.') }),
          mc('b11mn-a2', 'connect',
            q('Năm mất mùa, nhà còn ít gạo. Ba mẹ ăn cháo loãng, nhường cơm cho em nhỏ đang lớn. Giống ý nào?', 'In a bad year there is little rice left. The parents eat thin gruel and leave the rice for the small child who is growing. Which idea is that like?'),
            [
              [q('Đất kiềm giữ chặt sắt lại', 'Alkaline soil locks iron away'), q('Gạo có bị khoá ở đâu không?', 'Is the rice locked up anywhere?')],
              [q('Vi lượng giúp enzyme chạy', 'Trace elements help enzymes run'), q('Trong nhà có ai giúp ai làm việc không?', 'Is anyone helping someone work?')],
              [q('Bón dư phân thì rễ cây mất nước', 'Too much fertiliser makes roots lose water'), q('Nhà ấy đang dư hay đang thiếu?', 'Does the family have too much or too little?')],
              [q('Lá già nhường đạm cho ngọn', 'Old leaves give nitrogen to the tip'), q('Phần đang lớn được ưu tiên.', 'The growing part comes first.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ba mẹ tự quyết định nhường. Lá già thì không quyết gì, tín hiệu trong cây khiến nó tháo protein ra.', 'The picture breaks at one point: parents choose to give. An old leaf decides nothing; signals in the plant make it take its protein apart.'),
            { svg: figA2, alt: q('Hai người lớn, một em nhỏ, bát cơm.', 'Two adults, a small child and a bowl of rice.') }),
          {
            id: 'b11mn-a3', type: 'open', kind: 'explain',
            prompt: q('Bác hàng xóm nói: “Đạm trong phân chuồng là đạm sạch, đạm trong bao là đạm độc. Rễ cây biết phân biệt.” Con nói sao?', 'A neighbour says: “Nitrogen in manure is clean, nitrogen from a sack is poison. Roots can tell.” What do you say?'),
            figure: { svg: figA3, alt: q('Đống phân chuồng và bao phân.', 'A heap of manure and a sack.') },
            points: [
              q('Rễ hút cùng một loại ion NO₃⁻, NH₄⁺.', 'Roots take in the same NO₃⁻ and NH₄⁺ ions.'),
              q('Phân chuồng nhả chậm và nuôi đất tơi xốp.', 'Manure feeds slowly and keeps soil loose.'),
              q('Loại nào bón quá tay cũng hại.', 'Too much of either does harm.')
            ],
            model: q('Con nói bác ơi, rễ chỉ hút được NO₃⁻ với NH₄⁺. Hai ion ấy từ phân chuồng hay từ bao cũng y như nhau. Phân chuồng hay ở chỗ nhả từ từ và làm đất tơi. Phân bao thì nhanh, dễ tính liều. Loại nào bón quá tay cũng làm cháy rễ và bẩn nước.', 'I would say roots can take in just NO₃⁻ and NH₄⁺, and these ions are the same from manure or from a sack. Manure is good because it feeds slowly and loosens the soil. A sack is quick and easy to measure. Too much of either burns roots and dirties water.'),
            explain: q('Phân chuồng tươi còn mang trứng giun và vi khuẩn. Phải ủ cho hoai rồi mới bón, và rửa rau thật kĩ.', 'Fresh manure carries worm eggs and germs. Compost it well first, and wash vegetables thoroughly.')
          }
        ],
        mission: q('Gieo hai li đậu xanh trên bông gòn. Một li tưới nước lã, một li tưới nước ngâm phân hữu cơ thật loãng. Hai tuần sau so màu lá đầu và lá mới. Nhớ rửa tay.', 'Sow two cups of mung beans on cotton wool. Water one plain, one with very dilute organic feed. After two weeks compare the first leaves and the new ones. Wash your hands.')
      },
      review: {
        cards: [
          { id: 'b11mn-r1', front: q('Kể ba nguyên tố đại lượng.', 'Name three macronutrients.'), back: q('N, P, K (và Ca, Mg, S).', 'N, P, K (also Ca, Mg, S).') },
          { id: 'b11mn-r2', front: q('Vi lượng thường giúp việc gì?', 'What do micronutrients mostly do?'), back: q('Giúp enzyme hoạt động.', 'Help enzymes work.') },
          { id: 'b11mn-r3', front: q('Lá già vàng đều trước thì thiếu gì?', 'Old leaves yellow evenly first. What is missing?'), back: q('Đạm, vì cây rút đạm lên ngọn.', 'Nitrogen, as the plant moves it up.') },
          { id: 'b11mn-r4', front: q('Ngọn non vàng, gân xanh là thiếu gì?', 'New tips yellow with green veins. What is missing?'), back: q('Sắt.', 'Iron.') },
          { id: 'b11mn-r5', front: q('Vì sao bón quá nhiều làm cây héo?', 'Why does overfeeding wilt a plant?'), back: q('Đất mặn hơn trong rễ, rễ mất nước.', 'The soil is saltier than the roots, so they lose water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
