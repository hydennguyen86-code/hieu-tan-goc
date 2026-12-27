/* Lesson: b12-genetech — Công nghệ di truyền (Sinh học 12, Chương 1, Bài 5). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-genetech/gene-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#ea580c';
  function ring(x, y, r, g) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + BL + '" stroke-width="6"/>' + (g ? '<path d="M' + (x - r * 0.8) + ',' + (y - r * 0.6) + ' Q' + x + ',' + (y - r * 1.5) + ' ' + (x + r * 0.8) + ',' + (y - r * 0.6) + '" fill="none" stroke="' + OR + '" stroke-width="8"/>' : ''); }
  function cell(x, g) { return '<rect x="' + x + '" y="34" width="86" height="56" rx="28" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + ring(x + 43, 62, 14, g); }
  function vial(x) { return tile(x, 42, 40, 58, '#e0f2fe') + tile(x + 8, 28, 24, 14, '#94a3b8'); }
  function gene(x, y, w) { return path('M' + x + ',' + y + ' H' + (x + w), OR, 9); }
  function rice(x, c) { return '<path d="M' + x + ',28 Q' + (x + 22) + ',62 ' + x + ',98 Q' + (x - 22) + ',62 ' + x + ',28 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cut(x) { return path('M' + (x - 14) + ',28 L' + (x + 12) + ',74 M' + (x + 14) + ',28 L' + (x - 12) + ',74', INK, 5) + dot(x - 15, 86, 9, '#fff') + dot(x + 15, 86, 9, '#fff'); }

  var figHook = card(cell(30, false) + go(132, 62, 176, 62, INK) + vial(200) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figIdea = card(man(56, 40) + gene(92, 62, 40) + go(146, 62, 190, 62, INK) + cell(212, true), 126);
  var figCut = card(cut(66) + sep(122) + path('M146,50 H200 M146,74 H176', BL, 8) + path('M234,50 H290 M210,74 H290', OR, 8), 126);
  var figPaste = card(ring(70, 66, 32, true) + dot(42, 44, 8, '#22c55e') + dot(98, 44, 8, '#22c55e') + sep(140) + go(164, 62, 208, 62, INK) + cell(230, true), 126);

  /* learning part 2 */
  var figCode = card(man(56, 40) + big(136, 74, 'AUG', OR, 30) + sep(186) + '<rect x="206" y="40" width="70" height="46" rx="22" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + big(330, 74, 'AUG', OR, 30), 126);
  var figGrow = card(cell(20, true) + go(118, 62, 150, 62, INK) + '<rect x="172" y="22" width="70" height="80" rx="14" fill="#dcfce7" stroke="' + INK + '" stroke-width="3"/>' + dot(192, 48, 6, '#22c55e') + dot(220, 60, 6, '#22c55e') + dot(196, 80, 6, '#22c55e') + go(256, 62, 290, 62, INK) + vial(316), 126);
  var figGmo = card(gene(28, 62, 44) + go(86, 62, 122, 62, INK) + rice(158, '#fde047') + rice(196, '#fde047') + sep(236) + fish(296, 62, '#86efac'), 126);

  /* where you meet it */
  var figUse = card(vial(40) + sep(116) + path('M178,104 V34 M178,80 L150,58 M178,66 L206,44', '#16a34a', 7) + sep(240) + tile(276, 34, 70, 64, '#fff') + path('M290,52 H332 M290,68 H332 M290,84 H314', GREY, 5), 126);
  var figWeigh = card(path('M200,26 V96 M160,102 H240 M96,44 L304,44', INK, 6) + path('M66,74 Q96,100 126,74 Z M274,74 Q304,100 334,74 Z', INK, 5) + path('M96,44 V74 M304,44 V74', INK, 3), 126);

  /* questions */
  var figC1 = card(man(56, 40) + gene(90, 62, 40) + go(144, 62, 176, 62, INK) + cell(196, true) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(path('M30,50 H96 M30,74 H72', BL, 8) + path('M156,50 H212 M156,74 H212', OR, 8) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(tile(40, 36, 64, 62, '#fef3c7') + dot(72, 66, 16, '#fde047') + sep(134) + man(186, 40) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(ring(70, 64, 30, false) + gene(128, 62, 50) + dot(222, 62, 14, '#fff') + path('M208,48 L236,76', RED, 6) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(cell(20, true) + cell(126, false) + sep(236) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card('<rect x="24" y="40" width="70" height="46" rx="22" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + go(108, 62, 144, 62, INK) + '<rect x="162" y="22" width="56" height="34" rx="16" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/><rect x="162" y="68" width="56" height="34" rx="16" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<rect x="40" y="22" width="80" height="80" rx="14" fill="#dcfce7" stroke="' + INK + '" stroke-width="3"/>' + sep(150) + vial(186) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(vial(40) + sep(110) + leaf(172, 62) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(30, 30, 72, 70, '#fff') + path('M42,48 H90 M42,82 H90', GREY, 5) + path('M42,65 H90', OR, 7) + sep(132) + cut(194) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(tile(22, 26, 90, 76, '#fef3c7') + big(67, 72, 'GMO', INK, 24) + sep(130) + man(186, 40) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(cut(46) + go(76, 62, 104, 62, INK) + ring(148, 66, 28, true) + go(188, 62, 214, 62, INK) + cell(230, true) + go(326, 62, 352, 62, INK) + dot(374, 62, 9, '#a78bfa'), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-genetech',
    version: 1,
    minutes: 45,
    summary: q('Công nghệ gene cắt một gene, nối vào thể truyền, đưa sang tế bào khác. Tế bào nhận đọc gene ấy và làm ra protein mới.', 'Gene technology cuts out a gene, joins it to a vector and moves it into another cell. That cell reads the gene and makes a new protein.'),
    terms: [q('công nghệ gene', 'gene technology'), q('thể truyền', 'vector'), q('DNA tái tổ hợp', 'recombinant DNA'), q('sinh vật biến đổi gene', 'genetically modified organism')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 5: Công nghệ di truyền', 'Grade 12 biology: gene technology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=3BHys1Wax4o' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Kĩ thuật di truyền (tiếng Anh)', 'Genetic Engineering'), url: 'https://www.youtube.com/watch?v=CDw4WPng2iE' }
    ],
    steps: {
      hook: {
        scenario: q('Nhiều người tiểu đường phải tiêm insulin của người mỗi ngày. Nhưng phần lớn lọ insulin ấy do vi khuẩn hoặc nấm men trong bồn làm ra.', 'Many people with diabetes inject human insulin every day. Yet most of that insulin is made by bacteria or yeast in a tank.'),
        prompt: q('Sao chúng làm được insulin của người?', 'How can they make human insulin?'),
        figure: { svg: figHook, alt: q('Vi khuẩn và lọ insulin.', 'A bacterium and a vial of insulin.') },
        options: [
          { text: q('Chúng được cho ăn máu người', 'They are fed human blood') },
          { text: q('Chúng vốn đã làm từ xưa', 'They have always made it') },
          { text: q('Chúng được gắn gene của người', 'They were given a human gene') }
        ],
        answer: 2,
        reveal: q('Người ta cắt gene insulin của người, nối vào một vòng DNA nhỏ rồi đưa vào tế bào. Tế bào ấy đọc công thức như đọc gene của mình và làm ra insulin. Nuôi một bồn thật đông, tách ra, làm sạch, đóng lọ. Từ một gene mà nhiều người có thuốc.', 'Scientists cut out the human insulin gene, join it to a small DNA ring and put it into the cell. The cell reads the recipe like its own and makes insulin. Grow a full tank, take the insulin out, clean it, fill the vials. One gene, and many people have medicine.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-genetech/gene-lab',
        tasks: [
          { id: 'b12gt-t1', auto: true, text: q('Mở Chọn dụng cụ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Choose the tool. Get 4 cases right on the first guess.') },
          { id: 'b12gt-t2', auto: true, text: q('Mở Ra được gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What comes out. Get 4 cases right on the first guess.') },
          { id: 'b12gt-t3', auto: false, text: q('Cắt một băng giấy đỏ và một vòng giấy xanh, rồi dán khúc đỏ vào vòng xanh. Con cần mấy nhát cắt, mấy chỗ dán? Làm xong thì đánh dấu.', 'Cut a strip of red paper and a ring of blue paper, then paste the red piece into the blue ring. How many cuts and how many joins? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cắt, nối, đưa vào', 'Cut, join, put in'), items: [
              { svg: figIdea, alt: q('Gene đi từ người sang vi khuẩn.', 'A gene goes from a person to a bacterium.'), text: q('**Công nghệ gene** chuyển một gene từ sinh vật này sang **tế bào khác** để có protein hay tính mới.', '**Gene technology** moves a gene from one living thing into **another cell**, for a new protein or trait.') },
              { svg: figCut, alt: q('Cái kéo và hai đầu cắt so le.', 'Scissors and two staggered ends.'), text: q('**Enzyme cắt giới hạn** cắt DNA ở một dãy chữ riêng, thường để lại hai **đầu dính** so le.', 'A **restriction enzyme** cuts DNA at its own run of letters, often leaving staggered **sticky ends**.') },
              { svg: figPaste, alt: q('Gene nối vào vòng rồi vào tế bào.', 'A gene joined to a ring, then into a cell.'), text: q('**Ligase** nối gene vào **plasmid**, thành **DNA tái tổ hợp**, rồi đưa vào tế bào nhận.', '**Ligase** joins the gene to a **plasmid**, giving **recombinant DNA**, which is put into a host cell.') }
          ] },
          { type: 'check', question: mc('b12gt-c1', 'explain',
            q('Vi khuẩn nhận gene insulin của người thì làm ra được insulin của người. Vì sao chúng đọc được công thức ấy?', 'Bacteria given the human insulin gene make human insulin. How can they read that recipe?'),
            [
              [q('Vì vi khuẩn sống lâu trong ruột người nên đã học được', 'Bacteria live in our gut for so long that they learn it'), q('Vi khuẩn nuôi ở nhà máy có từng ở trong ruột ai không?', 'Have factory bacteria ever lived in anyone’s gut?')],
              [q('Vì mọi sinh vật dùng gần như chung một bảng mã bộ ba', 'Nearly all living things share one table of codons'), q('Bộ ba AUG ở vi khuẩn hay ở người đều chỉ Met.', 'AUG means Met in a bacterium and in a person.'), true],
              [q('Vì gene của người biến vi khuẩn thành tế bào của người', 'The human gene turns bacteria into human cells'), q('Thêm một công thức nấu ăn thì cái bếp có đổi chủ không?', 'Does one more recipe change who owns the kitchen?')],
              [q('Vì người ta dạy vi khuẩn đọc lại từng chữ một mỗi ngày', 'People train the bacteria to read it letter by letter'), q('Ribosome của vi khuẩn có cần ai dạy không?', 'Do bacterial ribosomes need a teacher?')]
            ],
            q('Gene người có đoạn không dùng mà vi khuẩn không cắt bỏ được. Nên người ta đưa vào bản gene đã bỏ sẵn các đoạn ấy.', 'Human genes hold stretches that bacteria cannot cut out. So scientists put in a version with those already removed.'),
            { svg: figC1, alt: q('Gene người vào vi khuẩn.', 'A human gene going into a bacterium.') }) },
          { type: 'chain', title: q('Tế bào nhận làm gì', 'What the host cell does'), items: [
              { svg: figCode, alt: q('Người và vi khuẩn đọc cùng một bộ ba.', 'A person and a bacterium read the same codon.'), text: q('Tế bào nhận **phiên mã, dịch mã** gene mới như gene của mình, ra đúng protein ấy.', 'The host **transcribes and translates** the new gene like its own and makes that very protein.') },
              { svg: figGrow, alt: q('Nuôi đông rồi lấy thuốc.', 'Grow plenty, then collect the drug.'), text: q('Vi khuẩn **sinh sôi rất nhanh**, gene mới được chép theo. Nuôi cả bồn rồi **tách protein** ra.', 'Bacteria **multiply very fast** and copy the new gene too. Grow a tank, then **collect the protein**.') },
              { svg: figGmo, alt: q('Lúa và cá có tính mới.', 'Rice and fish with a new trait.'), text: q('Đưa gene vào **cây** hay **con vật** thì được **sinh vật biến đổi gene**, viết tắt là **GMO**.', 'Put a gene into a **plant** or an **animal** and you get a **genetically modified organism**, or **GMO**.') }
          ] },
          { type: 'check', question: mc('b12gt-c2', 'predict',
            q('Cắt plasmid bằng một loại enzyme, cắt gene bằng loại khác, đầu cắt không giống nhau. Trộn lại thì sao?', 'A plasmid is cut with one enzyme and the gene with a different one, so the ends do not match. What happens when you mix them?'),
            [
              [q('Gene dính vào nhanh hơn', 'The gene sticks on faster'), q('Hai mảnh ghép hình khác kiểu có khít nhau không?', 'Do two unlike jigsaw pieces fit?')],
              [q('Plasmid tan hết ra nước', 'The plasmid dissolves away'), q('Cắt một chỗ có làm mất cả sợi DNA không?', 'Does one cut destroy the whole DNA?')],
              [q('Hai đầu không khớp, khó nối', 'The ends do not fit or join well'), q('Muốn khít thì chữ ở hai đầu phải bắt cặp được.', 'To fit, the letters at both ends must pair.'), true],
              [q('Gene tự sửa cho vừa đầu kia', 'The gene reshapes itself to fit'), q('DNA có tự biết mình cần nối vào đâu không?', 'Does DNA know where it needs to go?')]
            ],
            q('Vì vậy khi thiết kế, người ta chọn enzyme cắt trước tiên, như chọn cùng một cỡ ốc và đai ốc.', 'So the cutting enzymes are chosen first of all, like picking a bolt and nut of the same size.'),
            { svg: figC2, alt: q('Plasmid và gene có đầu khác nhau.', 'A plasmid and a gene with unlike ends.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figUse, alt: q('Thuốc, cây trồng, xét nghiệm.', 'Medicine, crops and tests.'), text: q('Thuốc **insulin**, vaccine viêm gan B, bông và bắp **ít bị sâu**, enzyme trong bột giặt.', '**Insulin**, hepatitis B vaccine, cotton and corn that **insects eat less**, enzymes in washing powder.') },
              { svg: figWeigh, alt: q('Cái cân hai bên.', 'A balance with two sides.'), text: q('Mỗi sản phẩm phải **kiểm tra riêng**: độc hay không, dị ứng, ảnh hưởng tới **ruộng đồng**. Nhãn giúp người mua chọn.', 'Each product must be **tested on its own**: poison, allergy, effects on **farmland**. Labels let buyers choose.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể cách cắt nối cổ điển. Nay người ta còn sửa gene ngay tại chỗ bằng công cụ CRISPR, không cần ghép vào plasmid trước.', 'This is the classic cut-and-join method. Today genes can also be edited in place with CRISPR, without first joining a plasmid.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Cắt, nối, đưa vào, làm ra protein.', 'Cut, join, put in, make protein.') },
        keyPoints: [
          { svg: figCut, alt: q('Cắt.', 'Cut.'), text: q('Enzyme cắt mở DNA ở đúng dãy chữ.', 'A cutting enzyme opens DNA at a set run of letters.') },
          { svg: figPaste, alt: q('Nối.', 'Join.'), text: q('Ligase nối gene vào plasmid.', 'Ligase joins the gene to the plasmid.') },
          { svg: figSummary, alt: q('Làm ra protein.', 'Making protein.'), text: q('Tế bào nhận đọc gene mới, làm ra protein.', 'The host reads the new gene and makes protein.') }
        ],
        links: [
          { lesson: 'b12-gene', note: q('Vì mã di truyền dùng chung nên tế bào khác loài vẫn đọc được gene.', 'The genetic code is shared, so cells of other species can read the gene.') },
          { lesson: 'b12-dna', note: q('Hai đầu dính bắt cặp nhờ A với T, G với C.', 'Sticky ends pair because A goes with T and G with C.') },
          { lesson: 'b12-regulation', note: q('Muốn gene mới chạy, phải có chỗ bắt đầu và công tắc phù hợp.', 'For the new gene to run, it needs the right starting place and switch.') }
        ]
      },
      practice: {
        questions: [
          mc('b12gt-p1', 'find-error',
            q('Một bạn viết: “Ăn bắp biến đổi gene thì gene của bắp sẽ chui vào gene của mình.” Bạn nhầm ở đâu?', 'A classmate writes: “If I eat genetically modified corn, its genes will get into my genes.” Where is the slip?'),
            [
              [q('Bắp thường không có gene nào cả', 'Ordinary corn has no genes at all'), q('Mọi tế bào sống có DNA không?', 'Do all living cells have DNA?')],
              [q('Gene chỉ chui vào khi ăn bắp sống', 'Genes get in just when it is raw'), q('Con ăn trái cây sống mỗi ngày, có mọc lá chưa?', 'You eat raw fruit daily: any leaves yet?')],
              [q('Người đã có sẵn gene bắp từ nhỏ', 'We have corn genes from childhood'), q('Gene của con nhận từ ai?', 'Who gave you your genes?')],
              [q('DNA trong đồ ăn bị bụng tiêu hoá', 'DNA in food is digested in the gut'), q('Món nào cũng có DNA, ruột cắt nó thành mảnh vụn.', 'All food has DNA, and the gut chops it to bits.'), true]
            ],
            q('Câu hỏi đáng hỏi hơn là: protein mới trong bắp có gây dị ứng không, trồng có ảnh hưởng gì không. Từng giống phải được kiểm riêng.', 'Better questions are whether the new protein can cause allergy and what growing it does around the field. Each variety has to be tested.'),
            { svg: figP1, alt: q('Trái bắp và người ăn.', 'Corn and someone eating it.') }),
          mc('b12gt-p2', 'what-if',
            q('Trộn plasmid đã mở với gene, đầu rất khớp, nhưng quên cho enzyme nối. Kết quả thế nào?', 'An opened plasmid is mixed with a gene and the ends fit well, but nobody added the joining enzyme. What is the result?'),
            [
              [q('Gene bị cắt vụn ra', 'The gene is cut to bits'), q('Thiếu enzyme nối, vậy có thêm nhát cắt nào không?', 'With no joining enzyme, are there any extra cuts?')],
              [q('Vẫn liền chắc như thường', 'It is sealed as firmly as ever'), q('Ai nối phần khung ngoài của DNA?', 'What seals the outer frame of the DNA?')],
              [q('Bắt cặp tạm rồi dễ rời', 'They pair, then drift apart'), q('Vài liên kết hydrogen giữ không được lâu.', 'A few hydrogen bonds do not hold for long.'), true],
              [q('Plasmid dài gấp đôi', 'The plasmid doubles in length'), q('Chất nào ở đây chép thêm được DNA?', 'What here could copy more DNA?')]
            ],
            q('Giống dán hai mép giấy bằng nước: áp vào thì dính, khô là bung. Ligase mới là keo thật.', 'It is like holding two paper edges with water: they cling, then open when dry. Ligase is the real glue.'),
            { svg: figP2, alt: q('Plasmid và gene, thiếu keo.', 'A plasmid and a gene, with no glue.') }),
          mc('b12gt-p3', 'explain',
            q('Chỉ rất ít vi khuẩn chịu nhận plasmid. Người ta gắn thêm gene kháng một loại thuốc vào plasmid. Để làm gì?', 'Very few bacteria take the plasmid in. Scientists add a gene to it that resists a certain drug. What for?'),
            [
              [q('Để con vi khuẩn to hơn, dễ nhìn bằng mắt thường hơn', 'To make bacteria bigger and easy to see by eye'), q('Gene kháng thuốc có làm vi khuẩn lớn lên không?', 'Does a resistance gene make a cell bigger?')],
              [q('Để cho thuốc vào thì chỉ con đã nhận plasmid còn sống', 'So that with the drug, just cells with the plasmid live'), q('Thuốc lọc giùm: con không có plasmid sẽ chết.', 'The drug does the sorting: cells without it die.'), true],
              [q('Để về sau người bệnh uống vào sẽ không bị nhờn thuốc', 'So that patients never have drugs stop working for them'), q('Trong lọ insulin có còn vi khuẩn không?', 'Are there still bacteria in a vial of insulin?')],
              [q('Để gene insulin chạy nhanh hơn gấp nhiều lần lúc trước', 'To make the insulin gene run many times faster than before'), q('Hai gene khác nhau, làm hai việc hay một việc?', 'Two different genes: one job or two?')]
            ],
            q('Đó gọi là gene đánh dấu. Vì ngại vi khuẩn kháng thuốc, nhiều nơi nay dùng cách đánh dấu khác, như màu sắc.', 'This is a marker gene. Because of worry about drug resistance, many now use other markers, such as colour.'),
            { svg: figP3, alt: q('Một con có plasmid, một con không.', 'One with a plasmid, one without.') }),
          {
            id: 'b12gt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một vi khuẩn mang gene insulin cứ 30 phút chia đôi một lần. Nuôi 5 giờ, đủ thức ăn. Từ một con thành bao nhiêu con?', 'A bacterium with the insulin gene divides in two every 30 minutes. It is grown for 5 hours with plenty of food. How many are there from that one cell?'),
            figure: { svg: figP4, alt: q('Một con thành hai con.', 'One cell becoming two.') },
            answer: 1024, tolerance: 0, unit: q('con', 'cells'),
            commonErrors: [
              { value: 32, feedback: q('Con đếm lại số lần chia trong 5 giờ nhé.', 'Count the divisions in 5 hours again.') },
              { value: 20, feedback: q('Mỗi lần là nhân đôi hay cộng thêm hai?', 'Is it doubling each time, or adding two?') }
            ],
            wrongFeedback: q('5 giờ có bao nhiêu lần 30 phút?', 'How many times does 30 minutes go into 5 hours?'),
            hint: q('Nhân 2 với chính nó bấy nhiêu lần.', 'Multiply 2 by itself that many times.'),
            explain: q('5 giờ là 10 lần chia. 2 nhân với nhau 10 lần: 1 024 con.', '5 hours is 10 divisions. 2 multiplied 10 times: 1 024 cells.')
          },
          {
            id: 'b12gt-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn có vi khuẩn làm insulin, xếp các bước theo thứ tự.', 'You want bacteria that make insulin. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cắt gene insulin và mở vòng plasmid', 'Cut out the insulin gene and open the plasmid') },
              { text: q('Nối gene vào plasmid', 'Join the gene into the plasmid') },
              { text: q('Đưa plasmid mới vào vi khuẩn', 'Put the new plasmid into bacteria') },
              { text: q('Lọc lấy con đã nhận gene rồi nuôi thật đông', 'Pick those with the gene and grow plenty of them') }
            ],
            wrongFeedback: q('Chưa cắt thì đã nối được chưa?', 'Can you join before you have cut?'),
            hint: q('Cắt, nối, đưa vào, chọn và nuôi.', 'Cut, join, put in, pick and grow.'),
            explain: q('Sau đó còn phải tách insulin ra và làm thật sạch, việc này tốn công và tiền nhất.', 'After that the insulin must be taken out and made very pure, which costs the most work and money.')
          },
          mc('b12gt-p6', 'compute',
            q('Giả sử mỗi lít nước nuôi cho 2 g insulin, một người bệnh dùng 0,5 g cả năm. Một bồn 1 000 lít đủ cho bao nhiêu người trong một năm?', 'Suppose each litre of culture gives 2 g of insulin and one patient uses 0.5 g in a year. How many people can a 1 000 litre tank supply for a year?'),
            [
              [q('4 000 người', '4 000 people'), q('1 000 × 2 : 0,5 = 4 000.', '1 000 × 2 : 0.5 = 4 000.'), true],
              [q('1 000 người', '1 000 people'), q('2 g chia cho 0,5 g được mấy phần?', 'How many shares of 0.5 g are in 2 g?')],
              [q('2 000 người', '2 000 people'), q('Đó là số gam. Mỗi người có dùng tới 1 g không?', 'That is the grams. Does each person need 1 g?')],
              [q('500 người', '500 people'), q('Mỗi lít đủ cho nhiều người hay ít hơn một người?', 'Does a litre serve several people, or less than one?')]
            ],
            q('Hồi trước phải lấy insulin từ tuỵ heo, tuỵ bò: rất nhiều con vật mới đủ cho một người dùng một năm.', 'Insulin used to come from the pancreas of pigs and cattle: it took a great many animals to supply one person for a year.'),
            { svg: figP6, alt: q('Bồn nuôi và lọ thuốc.', 'A culture tank and a vial.') })
        ]
      },
      apply: {
        intro: q('Lọ insulin của ông, lệnh chép dán, và gói bắp ở siêu thị.', 'Grandpa’s insulin, copy and paste, and a pack of corn.'),
        questions: [
          mc('b12gt-a1', 'real-world',
            q('Ông bị tiểu đường, đang tiêm insulin. Có người mách: “Bỏ thuốc nhân tạo đi, uống lá cây là hết.” Con làm gì?', 'Grandpa has diabetes and injects insulin. Someone tells him: “Drop that artificial drug, this leaf tea will cure you.” What do you do?'),
            [
              [q('Xin ông đừng tự bỏ thuốc, báo bố mẹ và hỏi bác sĩ của ông', 'Ask him not to stop it, tell my parents and ask his doctor'), q('Ngưng insulin đột ngột có thể nguy hiểm tính mạng.', 'Stopping insulin suddenly can be life-threatening.'), true],
              [q('Khuyên ông ngưng tiêm một tuần rồi đo lại đường xem sao', 'Tell him to stop for a week and then check his blood sugar'), q('Một tuần không thuốc, chuyện gì có thể xảy ra trước?', 'What could happen first in a week without it?')],
              [q('Giấu lọ insulin đi để ông phải uống lá cây cho lành tính', 'Hide the insulin so that he has to use the gentle leaf tea'), q('Giấu thuốc của người bệnh thì giúp hay hại họ?', 'Does hiding a sick person’s medicine help them?')],
              [q('Pha lá cây chung với insulin rồi cho ông dùng một lượt', 'Mix the leaf tea with the insulin and give them both at once'), q('Trộn thứ lạ vào thuốc tiêm có an toàn không?', 'Is it safe to mix unknown things into an injection?')]
            ],
            q('Insulin trong lọ giống insulin của cơ thể, có loại chỉnh chút ít để tác dụng nhanh hay lâu hơn. Muốn uống thêm lá gì cũng phải hỏi bác sĩ.', 'The insulin in the vial is like the body’s own; some kinds are adjusted slightly to act faster or longer. Ask the doctor before adding any herb.'),
            { svg: figA1, alt: q('Lọ insulin và chiếc lá.', 'A vial of insulin and a leaf.') }),
          mc('b12gt-a2', 'connect',
            q('Con chép một đoạn văn trong tệp của bạn, dán vào bài của con, rồi in ra năm mươi bản. Giống việc gì trong bài?', 'You copy a paragraph from a friend’s file, paste it into your own work, and print fifty copies. Which job here is like that?'),
            [
              [q('Kiểm xem bắp có gây dị ứng không', 'Testing whether corn causes allergy'), q('Trong ví dụ có ai đang kiểm tra an toàn không?', 'Is anyone testing for safety in the example?')],
              [q('Tiêu hoá DNA ở trong bụng', 'Digesting DNA in the gut'), q('Đoạn văn được giữ nguyên hay bị xé vụn?', 'Is the paragraph kept whole or torn up?')],
              [q('Ông tiêm insulin mỗi ngày', 'Grandpa injecting insulin daily'), q('Ví dụ nói về người dùng hay về cách làm ra?', 'Is it about the user or about the making?')],
              [q('Ghép gene vào plasmid rồi nuôi vi khuẩn', 'Splicing a gene in and growing bacteria'), q('Chép, dán, rồi nhân ra thật nhiều bản.', 'Copy, paste, then make many copies.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy tính dán lần nào cũng trúng, còn trong ống nghiệm phần lớn vi khuẩn chẳng nhận được gene.', 'The picture breaks at one point: a computer pastes right every time, while in the tube most bacteria never get the gene.'),
            { svg: figA2, alt: q('Tờ giấy có dòng được dán vào.', 'A page with a pasted line.') }),
          {
            id: 'b12gt-a3', type: 'open', kind: 'explain',
            prompt: q('Ở siêu thị có gói bắp ghi “biến đổi gene”. Em hỏi: “Ăn cái này có sao không?” Con trả lời em thế nào?', 'At the shop a pack of corn says “genetically modified”. Your little brother asks: “Is it safe to eat?” What do you tell him?'),
            figure: { svg: figA3, alt: q('Gói bắp và người mua.', 'A pack of corn and a shopper.') },
            points: [
              q('Người ta thêm hoặc sửa vài gene để cây có tính mới.', 'A few genes were added or changed to give a new trait.'),
              q('Giống được phép bán thì đã qua kiểm tra về an toàn.', 'Varieties allowed on sale have been checked for safety.'),
              q('Nhãn ghi rõ để mỗi nhà tự chọn mua hay không.', 'The label lets each family choose whether to buy it.')
            ],
            model: q('Bắp này được thêm vài gene, ví dụ để sâu ít ăn hơn. Giống nào được bán thì phải kiểm tra xem có độc hay gây dị ứng không. Ăn vào, bụng mình tiêu hoá DNA của nó như mọi món khác. Người ta ghi nhãn để nhà mình tự chọn. Còn chuyện ruộng đồng thì vẫn có người bàn thêm.', 'This corn has a few extra genes, for example so that insects eat less of it. Varieties on sale must be checked for poison and allergy. Our gut digests its DNA like that of any food. The label is there so that our family can choose. People still debate what it means for farmland.'),
            explain: q('Chuyện biến đổi gene có nhiều phần: an toàn khi ăn, sâu quen thuốc, giá hạt giống, đa dạng cây trồng. Mỗi phần cần bằng chứng riêng.', 'Genetic modification raises several questions: food safety, insects becoming resistant, seed prices, crop variety. Each needs its own evidence.')
          }
        ],
        mission: q('Lần tới đi siêu thị, tìm trên nhãn dầu ăn, bắp, đậu nành nhập khẩu xem có chữ “biến đổi gene” không. Chụp lại rồi cả nhà bàn: có mua không, vì sao?', 'Next time you shop, look on labels of cooking oil, corn and imported soy for the words “genetically modified”. Take a photo and talk at home: would you buy it, and why?')
      },
      review: {
        cards: [
          { id: 'b12gt-r1', front: q('Công nghệ gene là gì?', 'What is gene technology?'), back: q('Chuyển gene sang tế bào khác để có protein hay tính mới.', 'Moving a gene into another cell for a new protein or trait.') },
          { id: 'b12gt-r2', front: q('Enzyme cắt giới hạn làm gì?', 'What does a restriction enzyme do?'), back: q('Cắt DNA ở một dãy chữ riêng.', 'Cuts DNA at its own run of letters.') },
          { id: 'b12gt-r3', front: q('Ligase làm gì?', 'What does ligase do?'), back: q('Nối liền các đoạn DNA.', 'Joins pieces of DNA.') },
          { id: 'b12gt-r4', front: q('Thể truyền hay dùng là gì?', 'What is a common vector?'), back: q('Plasmid, hoặc virus đã làm yếu.', 'A plasmid, or a weakened virus.') },
          { id: 'b12gt-r5', front: q('Vì sao vi khuẩn đọc được gene người?', 'Why can bacteria read a human gene?'), back: q('Mã di truyền gần như dùng chung.', 'The genetic code is almost the same for all.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
