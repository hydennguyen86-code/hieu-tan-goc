/* Lesson: b12-linkage — Liên kết gene và hoán vị gene (Sinh học 12, Bài 11). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-linkage/map-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#ea580c', YE = '#facc15';
  function rodh(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w), c, 14); }
  function tom(x, r) { return dot(x, 66, r, '#ef4444') + path('M' + (x - 8) + ',' + (66 - r - 2) + ' L' + x + ',' + (66 - r + 5) + ' L' + (x + 8) + ',' + (66 - r - 2), '#16a34a', 5); }
  function plant(x, k) { var t = 104 - 64 * k; return path('M' + x + ',104 V' + t + ' M' + x + ',' + (t + 14) + ' L' + (x + 11) + ',' + (t - 2) + ' M' + x + ',' + (t + 14) + ' L' + (x - 11) + ',' + (t - 2) + ' M' + x + ',' + (t + 32) + ' L' + (x + 11) + ',' + (t + 16) + ' M' + x + ',' + (t + 32) + ' L' + (x - 11) + ',' + (t + 16), '#ca8a04', 5); }
  function bus(x) { return tile(x, 38, 92, 46, '#fde047') + tile(x + 8, 46, 20, 16, '#e0f2fe') + tile(x + 36, 46, 20, 16, '#e0f2fe') + tile(x + 64, 46, 20, 16, '#e0f2fe') + dot(x + 22, 86, 9, INK) + dot(x + 70, 86, 9, INK); }

  var figHook = card(tom(60, 30) + sep(116) + tom(164, 16) + '<path d="M212,34 L238,44 V64 Q238,84 212,96 Q186,84 186,64 V44 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + sep(262) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSame = card(rodh(34, 44, 130, BL) + dot(68, 44, 11, YE) + dot(130, 44, 11, '#ef4444') + rodh(34, 86, 130, OR) + dot(68, 86, 11, YE) + dot(130, 86, 11, '#ef4444') + sep(200) + go(222, 62, 258, 62, INK) + rodh(284, 62, 88, BL) + dot(308, 62, 10, YE) + dot(348, 62, 10, '#ef4444'), 126);
  var figMorgan = card(tile(40, 26, 46, 78, '#94a3b8') + tile(110, 90, 46, 14, '#cbd5e1') + tile(180, 90, 46, 14, '#475569') + tile(250, 26, 46, 78, '#1e293b') + sep(322) + big(360, 74, '4', INK, 34), 126);
  var figSwap = card(path('M34,44 H100', BL, 14) + path('M100,44 H164', BL, 14) + path('M34,86 H164', OR, 14) + sep(196) + path('M224,44 H290', BL, 14) + path('M290,44 H366', OR, 14) + path('M224,86 H290', OR, 14) + path('M290,86 H366', BL, 14), 126);

  /* learning part 2 */
  var figFreq = card(big(100, 58, '23', INK, 34) + path('M62,68 H138', INK, 4) + big(100, 104, '100', INK, 34) + sep(186) + big(290, 76, '23%', '#ea580c', 40), 126);
  var figMap = card(rodh(40, 70, 320, BL) + dot(62, 70, 13, YE) + dot(140, 70, 13, YE) + dot(338, 70, 13, YE) + big(62, 40, 'A', INK, 28) + big(140, 40, 'B', INK, 28) + big(338, 40, 'C', INK, 28), 126);
  var figBoth = card(rodh(34, 62, 60, BL) + dot(52, 62, 10, YE) + dot(78, 62, 10, '#ef4444') + sep(126) + man(172, 40) + sep(222) + path('M250,44 H300', BL, 13) + path('M300,44 H366', OR, 13) + path('M250,86 H300', OR, 13) + path('M300,86 H366', BL, 13), 126);

  /* where you meet it */
  var figMark = card(rodh(34, 62, 130, BL) + dot(78, 62, 12, '#ef4444') + dot(112, 62, 12, '#22c55e') + sep(196) + plant(236, 1) + path('M286,64 L308,88 L350,36', '#16a34a', 9), 126);
  var figFamily = card(man(48, 40) + man(98, 40) + go(130, 62, 166, 62, INK) + kid(200, 36, 0.95) + kid(246, 36, 0.95) + kid(292, 36, 0.95) + kid(338, 36, 0.95), 126);

  /* questions */
  var figC1 = card(tile(40, 26, 34, 78, '#94a3b8') + tile(86, 90, 34, 14, '#cbd5e1') + tile(132, 90, 34, 14, '#475569') + tile(178, 26, 34, 78, '#1e293b') + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(rodh(28, 70, 216, BL) + dot(48, 70, 12, YE) + dot(82, 70, 12, YE) + dot(226, 70, 12, YE) + big(48, 40, 'A', INK, 26) + big(82, 40, 'B', INK, 26) + big(226, 40, 'D', INK, 26) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(path('M34,44 H100', BL, 14) + path('M100,44 H164', OR, 14) + path('M34,86 H100', OR, 14) + path('M100,86 H164', BL, 14) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rodh(34, 44, 130, BL) + rodh(34, 86, 130, OR) + path('M182,40 L224,90 M224,40 L182,90', RED, 6) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(rodh(34, 62, 130, BL) + dot(84, 62, 12, '#ef4444') + dot(114, 62, 12, '#22c55e') + sep(196) + plant(232, 1) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(tile(36, 28, 36, 76, '#94a3b8') + tile(84, 86, 36, 18, '#cbd5e1') + tile(132, 86, 36, 18, '#475569') + tile(180, 28, 36, 76, '#1e293b') + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rodh(34, 74, 170, BL) + dot(70, 74, 12, YE) + dot(160, 74, 12, YE) + big(115, 46, '12', INK, 30) + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(plant(50, 1) + plant(86, 1) + plant(122, 1) + plant(158, 1) + sep(196) + man(238, 40) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(bus(34) + sep(150) + bus(174) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(46, 40) + man(92, 40) + sep(126) + kid(164, 36, 0.95) + kid(214, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(path('M34,44 H100', BL, 14) + path('M100,44 H164', OR, 14) + path('M34,86 H100', OR, 14) + path('M100,86 H164', BL, 14) + sep(200) + rodh(226, 70, 140, BL) + dot(250, 70, 11, YE) + dot(282, 70, 11, YE) + dot(346, 70, 11, YE), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-linkage',
    version: 1,
    minutes: 45,
    summary: q('Các gene nằm trên cùng một nhiễm sắc thể thường đi cùng nhau. Đôi khi hai chiếc đổi đoạn, tạo ra kiểu ghép mới. Nhờ đếm kiểu mới, người ta vẽ được bản đồ gene.', 'Genes on the same chromosome usually travel together. Sometimes two chromosomes swap pieces and make new combinations. By counting those, people can draw a gene map.'),
    terms: [q('liên kết gene', 'gene linkage'), q('hoán vị gene', 'crossing over'), q('tần số hoán vị', 'recombination frequency'), q('bản đồ di truyền', 'genetic map')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh học 12, Bài 11: Liên kết gene và hoán vị gene', 'Grade 12 biology: linkage and crossing over (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4h_XJtfdDfA' },
      { kind: 'video', lang: 'en', source: 'Bozeman Science', verified: '2026-12-27', title: q('Tái tổ hợp và bản đồ gene (tiếng Anh)', 'Genetic Recombination and Gene Mapping'), url: 'https://www.youtube.com/watch?v=TU44tR0hJ8A' }
    ],
    steps: {
      hook: {
        scenario: q('Người ta lai cà chua trái to với cà chua dại kháng bệnh. Đời con đời cháu, cứ cây nào kháng bệnh thì trái lại nhỏ xíu.', 'Breeders cross big tomatoes with a wild kind that resists disease. Through the generations, every plant that resists disease turns out to have tiny fruit.'),
        prompt: q('Sao hai tính ấy cứ dính nhau?', 'Why do the two traits stick together?'),
        figure: { svg: figHook, alt: q('Trái to; trái nhỏ và cái khiên.', 'A big fruit; a small one with a shield.') },
        options: [
          { text: q('Cây chống bệnh mệt quá nên trái nhỏ', 'Fighting disease tires the plant out') },
          { text: q('Trái nhỏ thì vi khuẩn không thấy', 'Germs cannot see small fruit') },
          { text: q('Hai gene nằm cạnh nhau', 'The two genes sit side by side') }
        ],
        answer: 2,
        reveal: q('Gene kháng bệnh và gene trái nhỏ nằm gần nhau trên một nhiễm sắc thể, nên thường đi cùng một giao tử. Muốn tách, phải chờ lúc hai nhiễm sắc thể đổi đoạn đúng khúc giữa. Chuyện ấy hiếm, nên nhà chọn giống trồng hàng nghìn cây để tìm một cây vừa ý.', 'The gene for resistance and the gene for small fruit are close together on one chromosome, so they usually go into the same gamete. To part them, two chromosomes must swap pieces in just that gap. It is rare, so breeders grow thousands of plants to find the one they want.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-linkage/map-lab',
        tasks: [
          { id: 'b12lk-t1', auto: true, text: q('Mở Dính hay rời. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Linked or not. Get 4 cases right on the first guess.') },
          { id: 'b12lk-t2', auto: true, text: q('Mở Ai đứng giữa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who is in the middle. Get 4 cases right on the first guess.') },
          { id: 'b12lk-t3', auto: false, text: q('Lấy hai dải giấy khác màu, viết ba chữ hoa lên dải này, ba chữ thường lên dải kia. Cắt ở cùng một chỗ, đổi khúc, dán lại. Chữ nào dễ bị tách? Làm xong thì đánh dấu.', 'Take two paper strips of different colours. Write three capitals on one, three small letters on the other. Cut at the same spot, swap, tape. Which letters part easily? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cùng chiếc thì đi cùng', 'Same chromosome, same trip'), items: [
              { svg: figSame, alt: q('Hai gene trên một chiếc vào cùng giao tử.', 'Two genes on one chromosome go to one gamete.'), text: q('**Liên kết gene**: gene trên **cùng một nhiễm sắc thể** thường vào **cùng một giao tử**.', '**Gene linkage**: genes on the **same chromosome** usually go into the **same gamete**.') },
              { svg: figMorgan, alt: q('Hai nhóm nhiều, hai nhóm ít.', 'Two big groups and two small ones.'), text: q('Morgan lai ruồi và đếm: hai kiểu **giống bố mẹ** rất nhiều, hai kiểu **mới** thì ít.', 'Morgan crossed flies and counted: very many of the two **parental** types, few of the two **new** ones.') },
              { svg: figSwap, alt: q('Hai chiếc đổi khúc cho nhau.', 'Two chromosomes swap pieces.'), text: q('**Hoán vị gene**: trong giảm phân, hai chiếc tương đồng **đổi đoạn** cho nhau, tạo cách ghép mới.', '**Crossing over**: in meiosis two homologous chromosomes **swap pieces**, giving new combinations.') }
          ] },
          { type: 'check', question: mc('b12lk-c1', 'explain',
            q('Ruồi con phần lớn giống bố hoặc mẹ, chỉ ít con mang kiểu ghép mới. Vì sao kiểu mới ít như vậy?', 'Most of the young flies look like one parent or the other; few have a new combination. Why are the new ones so few?'),
            [
              [q('Vì ruồi kiểu mới yếu ớt nên chết gần hết từ trong trứng', 'The new ones are weak and nearly all die in the egg'), q('Trong tự nhiên chúng vẫn sống khoẻ thì sao?', 'What if they live perfectly well?')],
              [q('Vì phải đổi đoạn đúng khúc giữa hai gene mới ra kiểu mới', 'The swap must fall between the two genes to make them'), q('Phần lớn tế bào không đổi ở khúc ấy.', 'In most cells there is no swap in that stretch.'), true],
              [q('Vì ruồi mẹ biết chọn, chỉ đẻ những trứng giống mình thôi', 'The mother picks and lays just the eggs that are like her'), q('Ruồi có biết gene trong trứng của mình không?', 'Does a fly know the genes in her eggs?')],
              [q('Vì gene kiểu mới phải chờ có đột biến rồi mới sinh ra được', 'New types have to wait until a mutation makes the gene'), q('Kiểu mới dùng gene mới hay gene cũ ghép lại?', 'Are they new genes, or old ones joined another way?')]
            ],
            q('Morgan đếm được khoảng 17 con kiểu mới trong 100. Ông đoán đúng: con số ấy cho biết hai gene cách nhau bao xa.', 'Morgan counted about 17 new ones in 100. He guessed right that the figure tells how far apart the two genes are.'),
            { svg: figC1, alt: q('Hai cột cao, hai cột thấp.', 'Two tall bars and two short ones.') }) },
          { type: 'chain', title: q('Đếm để vẽ bản đồ', 'Count to draw a map'), items: [
              { svg: figFreq, alt: q('23 trong 100 là 23%.', '23 out of 100 is 23%.'), text: q('**Tần số hoán vị** bằng số con **kiểu mới** chia cho **tổng số** con.', '**Recombination frequency** is the number of **new types** divided by the **total**.') },
              { svg: figMap, alt: q('Ba gene trên một đường thẳng.', 'Three genes on a line.'), text: q('Tần số ấy dùng làm **khoảng cách**. Đo nhiều cặp gene thì xếp được chúng lên **bản đồ di truyền**.', 'That frequency serves as a **distance**. Measure many pairs and you can place genes on a **genetic map**.') },
              { svg: figBoth, alt: q('Đi chung thì ổn định, đổi đoạn thì đa dạng.', 'Together is steady; swapping is varied.'), text: q('Liên kết giữ các gene tốt **đi cùng nhau**. Hoán vị thì cho **nhiều kiểu mới**.', 'Linkage keeps good genes **together**. Crossing over gives **many new types**.') }
          ] },
          { type: 'check', question: mc('b12lk-c2', 'predict',
            q('Trên một nhiễm sắc thể, gene A nằm sát gene B và cách rất xa gene D. Cặp nào hay bị tách ra hơn?', 'On one chromosome gene A is right next to gene B and very far from gene D. Which pair gets separated more often?'),
            [
              [q('A và B, vì chúng chật chội quá', 'A and B, as they are cramped'), q('Khúc giữa A và B dài hay ngắn?', 'Is the stretch between A and B long or short?')],
              [q('Hai cặp bị tách bằng nhau', 'Both pairs equally often'), q('Sợi dây dài và sợi ngắn, sợi nào dễ bị cắt trúng hơn?', 'Is a long or a short string easier to cut by chance?')],
              [q('A và D, vì khúc giữa dài', 'A and D, as the gap is long'), q('Càng dài thì càng nhiều chỗ để đổi đoạn.', 'A longer gap has more places for a swap.'), true],
              [q('Không cặp nào tách được', 'Neither pair can separate'), q('Vậy ruồi kiểu mới ở đâu ra?', 'Then where do the new flies come from?')]
            ],
            q('Nhờ ý này, một học trò 19 tuổi của Morgan là Sturtevant thức một đêm vẽ ra bản đồ gene đầu tiên.', 'From this idea Sturtevant, a student of Morgan’s aged 19, stayed up one night and drew the first gene map.'),
            { svg: figC2, alt: q('A sát B, xa D.', 'A next to B and far from D.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figMark, alt: q('Hai dấu sát nhau, chọn được cây lúa.', 'Two marks close by; the rice is chosen.'), text: q('Nhà chọn giống đọc một **đoạn DNA dễ thấy** nằm sát gene quý để **chọn cây non**.', 'Breeders read an **easy stretch of DNA** close to a valuable gene to **choose seedlings**.') },
              { svg: figFamily, alt: q('Bốn con, bốn bộ ghép khác nhau.', 'Four children, four different mixes.'), text: q('Hoán vị xáo gene mỗi lần tạo trứng, tinh trùng, nên **anh chị em** ai cũng **khác nhau**.', 'Crossing over shuffles genes each time eggs and sperm form, so **brothers and sisters** all **differ**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hai gene cùng chiếc mà ở rất xa nhau thì đổi đoạn nhiều, đếm ra giống hệt phân li độc lập.', 'Two genes on one chromosome but very far apart swap so often that the counts look just like independent assortment.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai chiếc đổi đoạn; ba gene trên bản đồ.', 'Two chromosomes swap; three genes on a map.') },
        keyPoints: [
          { svg: figSame, alt: q('Đi cùng.', 'Together.'), text: q('Gene cùng chiếc thường đi cùng nhau.', 'Genes on one chromosome usually travel together.') },
          { svg: figSwap, alt: q('Đổi đoạn.', 'Swapping.'), text: q('Đổi đoạn tạo cách ghép mới, ít hơn kiểu cũ.', 'Swaps make new combinations, fewer than the old ones.') },
          { svg: figMap, alt: q('Bản đồ.', 'A map.'), text: q('Tần số hoán vị cho biết khoảng cách gene.', 'Recombination frequency shows the distance between genes.') }
        ],
        links: [
          { lesson: 'b12-mendel', note: q('Phân li độc lập chỉ đúng khi hai gene không dính nhau.', 'Independent assortment holds just when two genes are not linked.') },
          { lesson: 'b12-chromosome', note: q('Đổi đoạn xảy ra giữa hai nhiễm sắc thể tương đồng.', 'Swaps happen between two homologous chromosomes.') },
          { lesson: 'b12-sex-linked', note: q('Morgan cũng dùng ruồi giấm để tìm ra gene trên X.', 'Morgan also used fruit flies to find a gene on the X.') }
        ]
      },
      practice: {
        questions: [
          mc('b12lk-p1', 'find-error',
            q('Một bạn viết: “Hoán vị gene làm gene này biến thành gene khác, nên sinh ra allele mới.” Bạn nhầm ở đâu?', 'A classmate writes: “Crossing over turns one gene into a different one and so makes new alleles.” Where is the slip?'),
            [
              [q('Nó chỉ xảy ra ở tế bào da', 'It happens just in skin cells'), q('Giảm phân diễn ra để tạo loại tế bào nào?', 'Which cells does meiosis make?')],
              [q('Nó làm mất hẳn một gene', 'It removes a gene for good'), q('Đổi hai khúc bằng nhau thì có mất gì không?', 'Is anything lost when equal pieces are swapped?')],
              [q('Nó cần có tia X mới chạy', 'It needs X-rays to happen'), q('Ruồi trong lọ của Morgan có bị chiếu tia X không?', 'Were Morgan’s flies under X-rays?')],
              [q('Nó chỉ ghép lại allele có sẵn', 'It just rejoins existing alleles'), q('Muốn có allele mới thì phải có đột biến.', 'New alleles need a mutation.'), true]
            ],
            q('Đột biến viết ra chữ mới, hoán vị xáo bài. Hai việc ấy cùng làm cho sinh vật đa dạng.', 'Mutation writes new letters; crossing over shuffles the cards. Together they make living things varied.'),
            { svg: figP1, alt: q('Hai chiếc đã đổi đoạn.', 'Two chromosomes that have swapped pieces.') }),
          mc('b12lk-p2', 'what-if',
            q('Ở ruồi giấm đực, hai nhiễm sắc thể tương đồng không đổi đoạn. Một ruồi đực có AB ở chiếc này, ab ở chiếc kia. Nó cho giao tử nào?', 'In male fruit flies, homologous chromosomes do not swap pieces. A male has AB on one and ab on the other. Which gametes does he make?'),
            [
              [q('Đủ bốn loại đều nhau', 'All four, in equal shares'), q('Muốn có Ab thì chữ A phải rời chữ nào?', 'To get Ab, which letter must A leave?')],
              [q('Chỉ có Ab và aB', 'Just Ab and aB'), q('Hai loại ấy có sẵn trên chiếc nào không?', 'Is either of them on a chromosome he has?')],
              [q('Chỉ có AB và ab', 'Just AB and ab'), q('Chiếc nào đi nguyên chiếc ấy.', 'Each chromosome travels whole.'), true],
              [q('Không tạo được giao tử', 'He makes no gametes'), q('Ruồi đực ấy vẫn sinh con bình thường mà?', 'He still has young, does he not?')]
            ],
            q('Vì vậy khi muốn đo khoảng cách gene, Morgan phải dùng ruồi cái làm con lai để đếm.', 'So to measure distances between genes, Morgan had to use female flies as the hybrids in his crosses.'),
            { svg: figP2, alt: q('Hai chiếc không đổi đoạn.', 'Two chromosomes with no swap.') }),
          mc('b12lk-p3', 'explain',
            q('Gene chịu mặn của lúa khó nhìn ra khi cây còn nhỏ. Người ta tìm một đoạn DNA dễ đọc nằm sát nó. Để làm gì?', 'It is hard to tell a salt-tolerant rice seedling. Scientists look for an easily read stretch of DNA right next to that gene. What for?'),
            [
              [q('Để đoạn ấy bảo vệ gene chịu mặn khỏi bị nắng làm hỏng', 'So the stretch shields the salt gene from the sun'), q('DNA nằm cạnh có che được nắng cho nhau không?', 'Can one bit of DNA shade another?')],
              [q('Để thấy đoạn ấy là gần như chắc có gene chịu mặn đi kèm', 'If the stretch is there, the salt gene almost surely is too'), q('Hai chỗ sát nhau ít khi bị tách ra.', 'Places that close are rarely separated.'), true],
              [q('Để cây lúa mang đoạn ấy sẽ lớn nhanh gấp đôi cây thường', 'So plants with that stretch grow twice as fast as others'), q('Đoạn ấy chỉ để đọc, hay nó làm ra protein giúp lớn?', 'Is it there to be read, or does it make a growth protein?')],
              [q('Để gene chịu mặn bị kéo sang một nhiễm sắc thể khác', 'So the salt gene is pulled onto another chromosome'), q('Dời gene đi chỗ khác thì có giúp nhận ra nó không?', 'Would moving the gene help to spot it?')]
            ],
            q('Cách này gọi là chọn giống nhờ dấu chuẩn. Đọc một mẩu lá non là biết, khỏi trồng cả ruộng rồi tưới nước mặn.', 'This is called marker-assisted breeding. A scrap of young leaf tells you, with no need to grow a field and water it with salt.'),
            { svg: figP3, alt: q('Hai gene nằm sát nhau và cây lúa.', 'Two genes side by side, and rice.') }),
          {
            id: 'b12lk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lai phân tích một con cái dị hợp hai cặp gene, đếm 1 000 con: 410 và 410 giống bố mẹ, 90 và 90 kiểu mới. Tần số hoán vị là bao nhiêu phần trăm?', 'A female with two mixed gene pairs is test-crossed and 1 000 young are counted: 410 and 410 like the parents, 90 and 90 new types. What is the recombination frequency in per cent?'),
            figure: { svg: figP4, alt: q('Hai cột cao, hai cột thấp.', 'Two tall bars and two short ones.') },
            answer: 18, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 9, feedback: q('Có mấy nhóm kiểu mới?', 'How many new groups are there?') },
              { value: 82, feedback: q('Đó là phần giống bố mẹ.', 'That is the share like the parents.') }
            ],
            wrongFeedback: q('Cộng tất cả các con kiểu mới lại.', 'Add up all the new ones.'),
            hint: q('Chia cho tổng số con rồi đổi ra phần trăm.', 'Divide by the total and change to per cent.'),
            explain: q('Kiểu mới: 90 + 90 = 180. 180 : 1 000 = 18%.', 'New types: 90 + 90 = 180. 180 : 1 000 = 18%.')
          },
          {
            id: 'b12lk-p5', type: 'order', kind: 'predict',
            prompt: q('Đổi đoạn xảy ra thế nào trong giảm phân? Xếp các bước.', 'How does a swap happen in meiosis? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hai nhiễm sắc thể tương đồng nằm sát nhau', 'The two homologous chromosomes lie side by side') },
              { text: q('Hai sợi đứt ở cùng một chỗ', 'Two strands break at the same place') },
              { text: q('Hai khúc đổi chỗ rồi nối lại', 'The pieces change places and are joined') },
              { text: q('Chúng tách ra, mỗi giao tử nhận một chiếc', 'They part, and each gamete receives one') }
            ],
            wrongFeedback: q('Muốn đổi cho nhau thì trước hết phải ở đâu?', 'Where must they be before they can swap?'),
            hint: q('Sát lại, đứt, nối chéo, tách ra.', 'Pair up, break, cross-join, part.'),
            explain: q('Ở người, mỗi cặp nhiễm sắc thể thường đổi đoạn ít nhất một lần. Đổi đoạn còn giúp hai chiếc giữ nhau cho tới lúc chia.', 'In humans each pair usually swaps at least once. The swap also helps hold the two together until they part.')
          },
          mc('b12lk-p6', 'compute',
            q('Hai gene cách nhau 12 đơn vị bản đồ, tức tần số hoán vị 12%. Lai phân tích được 500 con. Chờ đợi bao nhiêu con kiểu mới?', 'Two genes are 12 map units apart, a recombination frequency of 12%. A test cross gives 500 young. How many new types do you expect?'),
            [
              [q('60 con', '60 young'), q('500 × 12 : 100 = 60.', '500 × 12 : 100 = 60.'), true],
              [q('30 con', '30 young'), q('Đó là một nhóm. Có mấy nhóm kiểu mới?', 'That is one group. How many new groups are there?')],
              [q('440 con', '440 young'), q('Đó là số con giống bố mẹ.', 'Those are the ones like the parents.')],
              [q('12 con', '12 young'), q('12% của 100 con hay của 500 con?', 'Is it 12% of 100, or of 500?')]
            ],
            q('Hai gene càng xa thì con số càng lớn, nhưng không vượt quá một nửa. Tới mức ấy trông y như phân li độc lập.', 'The farther apart, the bigger the number, but it never passes one half. At that point it looks just like independent assortment.'),
            { svg: figP6, alt: q('Hai gene cách nhau 12.', 'Two genes 12 units apart.') })
        ]
      },
      apply: {
        intro: q('Ruộng lúa của cô, hai xe buýt, và chuyện con giống ai.', 'Aunt’s rice field, two buses, and who takes after whom.'),
        questions: [
          mc('b12lk-a1', 'real-world',
            q('Cô con lai giống lúa thơm nhưng dễ đổ với giống cứng cây. Trồng 30 cây con, cây nào thơm cũng dễ đổ. Cô định bỏ cuộc. Con góp ý gì?', 'Your aunt crosses fragrant rice that falls over with a sturdy kind. Of 30 young plants, every fragrant one falls over. She wants to give up. What do you suggest?'),
            [
              [q('Trồng thật nhiều cây hơn để tìm cây hiếm vừa thơm vừa cứng', 'Grow far more plants to find a rare one fragrant and sturdy'), q('Đổi đoạn vẫn xảy ra, chỉ là hiếm nên phải tìm trong số đông.', 'Swaps do happen, but rarely, so you need large numbers.'), true],
              [q('Bỏ luôn đi, vì hai tính ấy do trời định, không tách được đâu', 'Give up, as the two traits are fated and can never be parted'), q('Trong bài, ruồi kiểu mới có xuất hiện không?', 'In the lesson, did new types of flies appear?')],
              [q('Bón thật nhiều phân đạm vào thì cây thơm nào cũng cứng lên', 'Add plenty of nitrogen so that all the fragrant ones stiffen'), q('Bón dư đạm thì lúa cứng cây hay càng dễ đổ?', 'Does too much nitrogen make rice sturdier or floppier?')],
              [q('Trộn hạt của hai giống vào chung một bao là ra giống vừa ý', 'Mix seed of both kinds in one bag to get the kind she wants'), q('Trộn hạt có làm gene của chúng ghép lại không?', 'Does mixing seeds join their genes?')]
            ],
            q('Cô nên hỏi thêm trạm giống. Ở đó người ta đọc DNA cây non để lọc hàng nghìn cây trong vài tuần.', 'She could also ask a seed station. They read the DNA of seedlings and sort thousands within weeks.'),
            { svg: figA1, alt: q('Mấy cây lúa và người trồng.', 'Some rice plants and a grower.') }),
          mc('b12lk-a2', 'connect',
            q('Hai bạn đi chung một xe buýt thì gần như luôn tới cùng lúc. Đi hai xe khác nhau thì ai tới trước là tuỳ. Giống ý nào trong bài?', 'Two friends on the same bus almost always arrive together. On two different buses, either may come first. Which idea here is like that?'),
            [
              [q('Đột biến tạo ra allele mới', 'Mutation makes new alleles'), q('Trên xe có thêm người nào mới sinh ra không?', 'Is anyone new born on the bus?')],
              [q('Kiểu mới chiếm nhiều nhất', 'New types are the most common'), q('Hai bạn cùng xe hay tới lệch nhau à?', 'Do friends on one bus often arrive apart?')],
              [q('Lấy số kiểu mới chia tổng', 'New types divided by the total'), q('Ví dụ có phép chia nào không?', 'Is there any division in the example?')],
              [q('Gene cùng chiếc thì đi cùng nhau', 'Genes on one chromosome travel together'), q('Khác chiếc thì mỗi gene đi một đường.', 'On different ones, each goes its own way.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đang đi, xe buýt không cắt đôi rồi đổi khúc cho nhau như nhiễm sắc thể.', 'The picture breaks at one point: buses do not split on the way and swap halves as chromosomes do.'),
            { svg: figA2, alt: q('Hai xe buýt.', 'Two buses.') }),
          {
            id: 'b12lk-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn nói: “Con gái giống mẹ hết, con trai giống bố hết.” Nhìn anh chị em mình, con thấy sao? Con giải thích thế nào?', 'A friend says: “Girls are all like Mum and boys are all like Dad.” Looking at brothers and sisters, what do you see? How do you explain?'),
            figure: { svg: figA3, alt: q('Bố mẹ và hai con.', 'Parents and two children.') },
            points: [
              q('Con nào cũng nhận một nửa từ bố, một nửa từ mẹ.', 'Every child gets half from Dad and half from Mum.'),
              q('Các chiếc chia ngẫu nhiên, lại còn đổi đoạn cho nhau.', 'Chromosomes are dealt by chance and also swap pieces.'),
              q('Nên mỗi con là một bộ ghép riêng, chẳng ai giống hẳn ai.', 'So each child is a new mix, and no two are quite alike.')
            ],
            model: q('Không phải đâu bạn. Con trai hay con gái đều nhận một nửa gene từ bố, một nửa từ mẹ. Khi tạo trứng và tinh trùng, nhiễm sắc thể chia ngẫu nhiên, lại đổi đoạn cho nhau, nên mỗi đứa ra một bộ riêng. Như mình có mũi giống bố mà em trai lại có mắt giống mẹ.', 'That is not so. Boys and girls all get half of their genes from Dad and half from Mum. When eggs and sperm form, chromosomes are dealt by chance and swap pieces too, so each child is a mix of their own. I have Dad’s nose, for example, and my brother has Mum’s eyes.'),
            explain: q('Chỉ có vài thứ đi theo giới, như gene trên X và Y. Có bạn sống với bố mẹ nuôi, nên đừng lấy chuyện giống hay không ra trêu.', 'Just a few things go with sex, such as genes on the X and Y. Some children live with adoptive parents, so never tease about looking alike.')
          }
        ],
        mission: q('Xâu mười hạt vòng màu xanh, mười hạt màu đỏ thành hai dây. Nhắm mắt cắt cả hai ở cùng một chỗ, đổi khúc. Làm vài lần: hai hạt sát nhau có hay bị tách không?', 'String ten blue beads and ten red beads as two threads. Eyes shut, have someone cut both at the same place and swap the ends. Repeat: how often are two neighbours parted?')
      },
      review: {
        cards: [
          { id: 'b12lk-r1', front: q('Liên kết gene là gì?', 'What is gene linkage?'), back: q('Gene cùng nhiễm sắc thể thường đi cùng nhau.', 'Genes on one chromosome usually travel together.') },
          { id: 'b12lk-r2', front: q('Hoán vị gene là gì?', 'What is crossing over?'), back: q('Hai nhiễm sắc thể tương đồng đổi đoạn.', 'Two homologous chromosomes swap pieces.') },
          { id: 'b12lk-r3', front: q('Tính tần số hoán vị thế nào?', 'How do you find recombination frequency?'), back: q('Số con kiểu mới chia tổng số con.', 'New types divided by the total.') },
          { id: 'b12lk-r4', front: q('Hai gene càng xa thì sao?', 'What if two genes are farther apart?'), back: q('Càng hay bị tách.', 'They are separated more often.') },
          { id: 'b12lk-r5', front: q('Hoán vị có tạo allele mới không?', 'Does crossing over make new alleles?'), back: q('Không, chỉ ghép lại allele có sẵn.', 'No, it just rejoins those that exist.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
