/* Lesson: b12-mendel — Học thuyết di truyền của Mendel (Sinh học 12, Bài 8). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-mendel/pea-lab'].model, D = M.draw;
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
  var PU = '#a855f7', WH = '#ffffff';
  function fl(x, y, r, c) { var s = '', i, a; for (i = 0; i < 5; i += 1) { a = i * 1.2566 - 1.5708; s += '<circle cx="' + (x + r * 0.62 * Math.cos(a)).toFixed(1) + '" cy="' + (y + r * 0.62 * Math.sin(a)).toFixed(1) + '" r="' + (r * 0.5).toFixed(1) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; } return s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.3).toFixed(1) + '" fill="#facc15"/>'; }
  function gam(x, y, t) { return dot(x, y, 20, '#fef9c3') + big(x, y + 8, t, INK, 22); }
  function pea(x, y, r, c, wr) { return dot(x, y, r, c) + (wr ? path('M' + (x - r * 0.5) + ',' + (y - 3) + ' Q' + x + ',' + (y - 9) + ' ' + (x + r * 0.5) + ',' + (y - 3) + ' M' + (x - r * 0.4) + ',' + (y + 6) + ' Q' + x + ',' + (y + 1) + ' ' + (x + r * 0.4) + ',' + (y + 6), INK, 3) : ''); }
  function corn(x, k) { return path('M' + x + ',104 V' + (104 - 70 * k) + ' M' + x + ',80 L' + (x - 16) + ',64 M' + x + ',72 L' + (x + 16) + ',56', '#16a34a', 6) + dot(x, 104 - 70 * k, 8, '#facc15'); }

  var figHook = card(fl(54, 62, 26, PU) + fl(120, 62, 26, PU) + go(160, 62, 196, 62, INK) + fl(236, 62, 26, WH) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figCross = card(fl(40, 62, 20, PU) + fl(88, 62, 20, WH) + go(118, 62, 144, 62, INK) + fl(174, 62, 20, PU) + go(204, 62, 230, 62, INK) + fl(256, 62, 16, PU) + fl(292, 62, 16, PU) + fl(328, 62, 16, PU) + fl(364, 62, 16, WH), 126);
  var figAllele = card(big(48, 74, 'AA', INK, 30) + fl(100, 62, 20, PU) + sep(136) + big(176, 74, 'Aa', INK, 30) + fl(226, 62, 20, PU) + sep(262) + big(300, 74, 'a a', INK, 26) + fl(360, 62, 20, WH), 126);
  var figSplit = card(big(80, 78, 'Aa', INK, 40) + go(124, 52, 168, 36, INK) + go(124, 74, 168, 90, INK) + gam(204, 34, 'A') + gam(204, 92, 'a') + sep(250) + big(318, 74, '1 : 1', INK, 32), 126);

  /* learning part 2 */
  var figTwo = card(pea(56, 62, 26, '#facc15', false) + sep(108) + pea(164, 62, 26, '#22c55e', true) + sep(216) + path('M256,30 V96 M278,30 V96', '#2563eb', 11) + path('M326,44 V84 M348,44 V84', '#ea580c', 11), 126);
  var figAssort = card(big(60, 72, 'AaBb', INK, 26) + sep(108) + tile(118, 40, 62, 44, '#fef9c3') + tile(188, 40, 62, 44, '#fef9c3') + tile(258, 40, 62, 44, '#fef9c3') + tile(328, 40, 62, 44, '#fef9c3') + big(149, 70, 'A B', INK, 23) + big(219, 70, 'A b', INK, 23) + big(289, 70, 'a B', INK, 23) + big(359, 70, 'a b', INK, 23), 126);
  var figNine = card(pea(50, 44, 18, '#facc15', false) + pea(146, 44, 18, '#facc15', true) + pea(242, 44, 18, '#22c55e', false) + pea(338, 44, 18, '#22c55e', true) + big(50, 104, '9', INK, 30) + big(146, 104, '3', INK, 30) + big(242, 104, '3', INK, 30) + big(338, 104, '1', INK, 30), 126);

  /* where you meet it */
  var figCarrier = card(man(44, 40) + man(100, 40) + go(136, 62, 172, 62, INK) + kid(210, 36, 0.95) + kid(254, 36, 0.95) + kid(298, 36, 0.95) + tile(326, 26, 50, 78, '#fee2e2') + kid(351, 36, 0.95), 126);
  var figBreed = card(corn(48, 1) + big(94, 72, '×', INK, 32) + corn(140, 0.75) + go(174, 62, 214, 62, INK) + corn(256, 1.1) + corn(302, 1.1) + corn(348, 1.1), 126);

  /* questions */
  var figC1 = card(fl(50, 62, 24, PU) + big(94, 72, '×', INK, 30) + fl(138, 62, 24, WH) + sep(178) + fl(222, 62, 20, PU) + fl(268, 62, 20, WH) + big(342, 84, '?', RED, 54), 126);
  var figC2 = card(big(130, 76, 'AaBbDd', INK, 42) + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(man(40, 40) + man(88, 40) + sep(120) + kid(150, 36, 0.95) + kid(188, 36, 0.95) + kid(226, 36, 0.95) + kid(264, 36, 0.95) + big(342, 84, '?', RED, 54), 126);
  var figP2 = card(big(70, 78, 'Aa', INK, 40) + go(114, 62, 156, 62, INK) + dot(198, 62, 34, '#fef9c3') + big(198, 71, 'Aa', INK, 26) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(fl(56, 62, 26, PU) + big(108, 74, '?', INK, 34) + sep(142) + fl(188, 62, 26, WH) + big(250, 74, 'a a', INK, 26) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(big(64, 74, 'AaBb', INK, 30) + big(122, 72, '×', INK, 28) + big(182, 74, 'AaBb', INK, 30) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(man(44, 40) + big(86, 74, 'Aa', INK, 24) + sep(114) + man(146, 40) + big(188, 74, 'Aa', INK, 24) + sep(216) + kid(246, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(corn(46, 1.1) + corn(92, 1.1) + sep(126) + dot(162, 62, 9, '#facc15') + dot(186, 50, 9, '#facc15') + dot(186, 76, 9, '#facc15') + go(210, 62, 246, 62, INK) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(30, 30, 44, 30, '#ef4444') + tile(30, 70, 44, 30, '#3b82f6') + sep(98) + tile(122, 30, 30, 46, '#64748b') + tile(162, 30, 30, 46, '#fbbf24') + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(50, 40) + man(104, 40) + sep(140) + kid(188, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(big(56, 76, 'Aa', INK, 36) + go(92, 62, 122, 62, INK) + gam(154, 62, 'A') + gam(204, 62, 'a') + sep(242) + big(318, 74, '3 : 1', INK, 34), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-mendel',
    version: 1,
    minutes: 45,
    summary: q('Mỗi gene có hai bản, một từ bố, một từ mẹ. Khi tạo giao tử, hai bản tách nhau. Nhờ vậy ta đoán được tỉ lệ ở đời con.', 'Each gene comes in two copies, one from each parent. The copies separate when gametes form. That lets us predict the ratios in the young.'),
    terms: [q('allele', 'allele'), q('trội và lặn', 'dominant and recessive'), q('quy luật phân li', 'law of segregation'), q('phân li độc lập', 'independent assortment')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 8: Học thuyết di truyền của Mendel', 'Grade 12 biology: Mendel’s theory (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ha_RxzFNgXY' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Lai một tính trạng (tiếng Anh)', 'Monohybrids and the Punnett Square Guinea Pigs'), url: 'https://www.youtube.com/watch?v=i-0rSv6oxSY' }
    ],
    steps: {
      hook: {
        scenario: q('Trong vườn, hai cây đậu hoa tím được thụ phấn cho nhau. Hạt gieo xuống, phần lớn ra hoa tím, nhưng có vài cây hoa trắng tinh.', 'In a garden, two purple pea plants pollinate each other. Most seeds grow into purple plants, but a few have pure white flowers.'),
        prompt: q('Màu trắng ở đâu ra?', 'Where did the white come from?'),
        figure: { svg: figHook, alt: q('Hai hoa tím sinh ra hoa trắng.', 'Two purple flowers give a white one.') },
        options: [
          { text: q('Đất ở chỗ ấy thiếu chất', 'The soil there was poor') },
          { text: q('Có hạt lạ lẫn vào túi', 'A stray seed got into the bag') },
          { text: q('Hai cây tím đều giấu nó', 'Both purple plants were hiding it') }
        ],
        answer: 2,
        reveal: q('Cây tím nào cũng mang hai bản của gene màu hoa, trong đó một bản trắng bị bản tím che. Lúc tạo phấn và noãn, hai bản tách nhau. Tình cờ hai bản trắng gặp lại, hoa trắng hiện ra, không phai chút nào. Mendel đoán ra điều này chỉ nhờ đếm.', 'Each purple plant had two copies of the flower gene, one of them white and hidden by the purple. When pollen and ovules form, the copies separate. Now and then two white ones meet and pure white appears. Mendel worked this out just by counting.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-mendel/pea-lab',
        tasks: [
          { id: 'b12md-t1', auto: true, text: q('Mở Lai hoa đậu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Cross the peas. Get 4 cases right on the first guess.') },
          { id: 'b12md-t2', auto: true, text: q('Mở Mấy loại giao tử. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many gametes. Get 4 cases right on the first guess.') },
          { id: 'b12md-t3', auto: false, text: q('Tung hai đồng xu cùng lúc 40 lần. Hai mặt ngửa là “trắng”, còn lại là “tím”. Tỉ lệ của con gần 3 : 1 không? Làm xong thì đánh dấu.', 'Toss two coins together 40 times. Two heads is “white”, the rest “purple”. Is your ratio near 3 : 1? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một cặp gene', 'One pair of genes'), items: [
              { svg: figCross, alt: q('Tím lai trắng ra tím, đời sau có trắng.', 'Purple by white gives purple; white returns later.'), text: q('Lai hai giống **thuần** tím và trắng: đời con **toàn tím**. Đời sau nữa: khoảng **3 tím, 1 trắng**.', 'Cross **pure** purple and white lines: the young are **all purple**. The next generation is about **3 purple to 1 white**.') },
              { svg: figAllele, alt: q('AA tím, Aa tím, aa trắng.', 'AA purple, Aa purple, aa white.'), text: q('Mỗi gene có hai bản, gọi là **allele**. **A trội** che được **a lặn**, nên Aa vẫn tím.', 'Each gene has two copies, called **alleles**. **Dominant A** hides **recessive a**, so Aa is still purple.') },
              { svg: figSplit, alt: q('A và a tách về hai giao tử.', 'A and a go to two gametes.'), text: q('**Quy luật phân li**: khi tạo giao tử, hai allele của một cặp **tách nhau**, mỗi giao tử nhận **một**.', '**Law of segregation**: when gametes form, the two alleles **separate** and each gamete gets **one**.') }
          ] },
          { type: 'check', question: mc('b12md-c1', 'explain',
            q('Lai cây hoa tím Aa với cây hoa trắng aa. Khoảng một nửa cây con hoa trắng. Vì sao?', 'A purple Aa plant is crossed with a white aa plant. About half of the young are white. Why?'),
            [
              [q('Vì màu trắng khoẻ hơn nên lấn át được màu tím', 'White is stronger, so it pushes the purple out'), q('Cây Aa có cả hai chữ mà hoa màu gì?', 'What colour is a plant that has both letters?')],
              [q('Vì một nửa số giao tử của cây tím mang chữ a', 'Half of the gametes from the purple plant carry a'), q('Cây trắng luôn góp a. Hai chữ a gặp nhau thì trắng.', 'The white one always gives a. Two a letters make white.'), true],
              [q('Vì phấn hoa trắng nhiều gấp đôi phấn hoa tím', 'There is twice as much white pollen as purple'), q('Mỗi hạt đậu cần bao nhiêu hạt phấn?', 'How many pollen grains does one pea need?')],
              [q('Vì màu của bố và mẹ trộn đều lại như pha sơn', 'The two colours of the parents blend like paint'), q('Pha tím với trắng thì ra màu gì? Có thấy màu ấy không?', 'What would purple mixed with white give? Do we see it?')]
            ],
            q('Người ta dùng chính phép lai này để dò xem một cây hoa tím đang giấu chữ gì.', 'Breeders use this very cross to find out which letter a purple plant is hiding.'),
            { svg: figC1, alt: q('Hoa tím lai hoa trắng.', 'A purple flower crossed with a white one.') }) },
          { type: 'chain', title: q('Hai cặp gene', 'Two pairs of genes'), items: [
              { svg: figTwo, alt: q('Hai tính trạng, hai cặp nhiễm sắc thể.', 'Two traits, two chromosome pairs.'), text: q('Dạng hạt và màu hạt do hai gene nằm trên **hai cặp nhiễm sắc thể khác nhau**.', 'Seed shape and seed colour come from two genes on **two different chromosome pairs**.') },
              { svg: figAssort, alt: q('Bốn loại giao tử đều nhau.', 'Four kinds of gametes, equal shares.'), text: q('**Phân li độc lập**: cặp này chia sao không ảnh hưởng cặp kia. AaBb cho **bốn** loại giao tử bằng nhau.', '**Independent assortment**: how one pair splits does not affect the other. AaBb gives **four** equal kinds of gametes.') },
              { svg: figNine, alt: q('Bốn kiểu hạt với tỉ lệ 9, 3, 3, 1.', 'Four kinds of peas: 9, 3, 3, 1.'), text: q('Lai AaBb với AaBb ra tỉ lệ **9 : 3 : 3 : 1**. Có cả những **kiểu mới** mà ông bà không có.', 'AaBb by AaBb gives **9 : 3 : 3 : 1**, with **new combinations** that the grandparents did not have.') }
          ] },
          { type: 'check', question: mc('b12md-c2', 'predict',
            q('Một cây AaBbDd, ba cặp nằm trên ba cặp nhiễm sắc thể khác nhau. Nó cho mấy loại giao tử?', 'A plant is AaBbDd, with the three gene pairs on three different chromosome pairs. How many kinds of gametes does it make?'),
            [
              [q('3 loại, mỗi cặp một loại', '3 kinds, one per pair'), q('Riêng cặp Aa đã cho mấy loại rồi?', 'How many kinds does Aa give on its own?')],
              [q('6 loại, vì có sáu chữ', '6 kinds, as there are six letters'), q('Mỗi giao tử nhận ba chữ hay một chữ?', 'Does a gamete get three letters, or one?')],
              [q('8 loại, cứ thêm cặp là gấp đôi', '8 kinds, doubling with each pair'), q('2 × 2 × 2, vì cặp nào cũng có hai cách chọn.', '2 × 2 × 2, as each pair offers two choices.'), true],
              [q('1 loại, vì cùng một cây', '1 kind, as it is one plant'), q('Cây Aa có cho cả A lẫn a không?', 'Does an Aa plant give both A and a?')]
            ],
            q('Người có 23 cặp nhiễm sắc thể: riêng việc chia ngẫu nhiên đã cho hơn 8 triệu loại giao tử. Vì vậy anh chị em ruột không ai giống hệt ai.', 'Humans have 23 pairs of chromosomes: random sharing alone gives over 8 million kinds of gametes. That is why brothers and sisters are never quite alike.'),
            { svg: figC2, alt: q('Ba cặp chữ trên một cây.', 'Three pairs of letters on one plant.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figCarrier, alt: q('Bố mẹ khoẻ, có thể có con bị bệnh.', 'Healthy parents may have an affected child.'), text: q('Bố mẹ **khoẻ** vẫn có thể cùng **mang gene lặn** gây bệnh. Xét nghiệm trước khi có con giúp họ biết trước.', '**Healthy** parents may both **carry a recessive** disease gene. A test before having children lets them know.') },
              { svg: figBreed, alt: q('Hai giống bắp lai ra đời con cao đều.', 'Two corn lines give tall, even young.'), text: q('Nhà chọn giống lai hai dòng thuần để đời con **F1** gom được **tính tốt** của cả hai.', 'Breeders cross two pure lines so that the **F1** young combine **good traits** of both.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Tỉ lệ này đúng khi một allele che hẳn allele kia và hai gene ở hai cặp nhiễm sắc thể. Nhiều tính trạng rắc rối hơn.', 'These ratios hold when one allele fully hides the other and the two genes are on different chromosome pairs. Many traits are less simple.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai allele tách nhau, đời con 3 : 1.', 'Two alleles separate; the young are 3 : 1.') },
        keyPoints: [
          { svg: figAllele, alt: q('Trội, lặn.', 'Dominant, recessive.'), text: q('Allele lặn chỉ hiện khi có hai bản.', 'A recessive allele shows just when there are two.') },
          { svg: figSplit, alt: q('Phân li.', 'Segregation.'), text: q('Hai allele tách nhau khi tạo giao tử.', 'Two alleles separate when gametes form.') },
          { svg: figNine, alt: q('Độc lập.', 'Independent.'), text: q('Hai cặp gene độc lập thì nhân tỉ lệ.', 'For two independent pairs, multiply the shares.') }
        ],
        links: [
          { lesson: 'b12-chromosome', note: q('Hai allele tách nhau vì hai nhiễm sắc thể tương đồng tách nhau ở giảm phân.', 'Alleles separate because homologous chromosomes separate in meiosis.') },
          { lesson: 'b12-gene', note: q('Allele lặn thường là bản gene không làm ra protein chạy tốt.', 'A recessive allele is often a copy that makes no working protein.') },
          { lesson: 'b12-mutation', note: q('Các allele khác nhau có được là nhờ đột biến gene.', 'Different alleles come from gene mutations.') }
        ]
      },
      practice: {
        questions: [
          mc('b12md-p1', 'find-error',
            q('Một bạn viết: “Mỗi bé có 25% khả năng mang tính trạng lặn. Vậy nhà có bốn con thì chắc chắn đúng một bé mang.” Bạn nhầm ở đâu?', 'A classmate writes: “Each child has a 25% chance of the recessive trait. So a family of four must have exactly one child with it.” Where is the slip?'),
            [
              [q('Con số ấy chỉ đúng với cây đậu', 'That number holds just for peas'), q('Gene của người có tách đôi khi tạo giao tử không?', 'Do human genes separate when gametes form?')],
              [q('Nhà bốn con thì phải có hai bé', 'A family of four must have two'), q('Con thử tung đồng xu bốn lần, lần nào cũng hai ngửa à?', 'Toss a coin four times: always two heads?')],
              [q('Bé đầu quyết định các bé sau', 'The first child sets the rest'), q('Mỗi lần có con, bố mẹ có bốc lại từ đầu không?', 'Is each child a fresh draw?')],
              [q('Đó là xác suất, không phải lời hứa', 'It is a chance, not a promise'), q('Số ít thì lệch nhiều, số lớn mới sát tỉ lệ.', 'Small numbers stray; large ones come close.'), true]
            ],
            q('Mendel đếm hơn bảy nghìn hạt đậu cho một phép lai mới thấy tỉ lệ sát 3 : 1.', 'For one cross, Mendel counted over seven thousand peas before the ratio came so close to 3 : 1.'),
            { svg: figP1, alt: q('Bố mẹ và bốn con.', 'Parents and four children.') }),
          mc('b12md-p2', 'what-if',
            q('Giả sử ở cây Aa, hai chữ không tách nhau, giao tử nào cũng mang cả A lẫn a. Cho cây tự thụ phấn thì hoa của cây con thế nào?', 'Suppose the two letters of an Aa plant did not separate and every gamete carried both. If it pollinates itself, what flowers do the young have?'),
            [
              [q('Toàn hoa trắng', 'All white'), q('Cây con có mang chữ A không?', 'Do the young carry an A?')],
              [q('Vẫn 3 tím, 1 trắng', 'Still 3 purple to 1 white'), q('Muốn có hoa trắng thì cây con phải thiếu chữ nào?', 'Which letter must be missing for white?')],
              [q('Không cây nào trắng', 'Not one is white'), q('Cây con nào cũng có A nên trắng không hiện ra được.', 'All the young carry A, so white cannot show.'), true],
              [q('Một nửa tím, nửa trắng', 'Half purple, half white'), q('Có giao tử nào chỉ mang a không?', 'Is there any gamete with just a?')]
            ],
            q('Thực tế hoa trắng có xuất hiện. Đó là bằng chứng hai chữ đã tách nhau, dù Mendel chưa từng thấy nhiễm sắc thể.', 'In fact white flowers do appear. That is the evidence that the letters separate, though Mendel never saw a chromosome.'),
            { svg: figP2, alt: q('Giao tử mang cả hai chữ.', 'A gamete with both letters.') }),
          mc('b12md-p3', 'explain',
            q('Có một cây hoa tím chưa biết là AA hay Aa. Vì sao người ta lai nó với cây hoa trắng?', 'You have a purple plant and do not know if it is AA or Aa. Why cross it with a white one?'),
            [
              [q('Vì hoa trắng thơm hơn nên ong bướm tới nhiều hơn', 'White smells sweeter, so more bees and butterflies come'), q('Người ta có thể tự tay thụ phấn không?', 'Can people pollinate by hand?')],
              [q('Vì cây trắng chỉ góp a, để lộ chữ của cây kia ra', 'White gives just a, so the other plant’s letter shows'), q('Có cây con trắng là biết ngay cây tím giấu chữ a.', 'One white young plant and you know the purple one hides a.'), true],
              [q('Vì lai với hoa trắng thì cây tím đổi thành AA luôn', 'Crossing with white turns the purple plant into AA'), q('Cho phấn đi rồi, gene của cây mẹ có đổi không?', 'Do a plant’s genes change after it is crossed?')],
              [q('Vì hai cây hoa tím thì không bao giờ lai được với nhau', 'Two purple plants can never be crossed with each other'), q('Trong trò chơi, con đã lai Aa với cây nào?', 'What did you cross Aa with in the game?')]
            ],
            q('Phép lai này gọi là lai phân tích. Ngày nay người ta còn đọc thẳng DNA, nhanh hơn nhiều.', 'This is called a test cross. Today the DNA can also be read directly, which is much faster.'),
            { svg: figP3, alt: q('Cây tím chưa rõ và cây trắng.', 'An unknown purple plant and a white one.') }),
          {
            id: 'b12md-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đậu hạt trơn A, nhăn a; vàng B, xanh b. Hai cặp ở hai nhiễm sắc thể khác nhau. Lai AaBb với AaBb, thu 320 hạt. Chờ đợi bao nhiêu hạt vừa nhăn vừa xanh?', 'In peas, round is A, wrinkled a; yellow is B, green b, on different chromosomes. AaBb is crossed with AaBb and gives 320 peas. How many do you expect to be both wrinkled and green?'),
            figure: { svg: figP4, alt: q('Hai cây AaBb lai nhau.', 'Two AaBb plants crossed.') },
            answer: 20, tolerance: 0, unit: q('hạt', 'peas'),
            commonErrors: [
              { value: 80, feedback: q('Đó mới là số hạt nhăn. Trong đó mấy phần là xanh?', 'Those are the wrinkled ones. What share of them is green?') },
              { value: 60, feedback: q('Hạt nhăn, vàng có tính vào không?', 'Should wrinkled yellow ones count?') }
            ],
            wrongFeedback: q('Tỉ lệ nhăn là bao nhiêu? Tỉ lệ xanh là bao nhiêu?', 'What share is wrinkled? What share is green?'),
            hint: q('Hai việc độc lập thì nhân hai tỉ lệ.', 'For two independent things, multiply the shares.'),
            explain: q('Nhăn 1/4, xanh 1/4, vừa nhăn vừa xanh 1/16. 320 × 1/16 = 20.', 'Wrinkled 1/4, green 1/4, both 1/16. 320 × 1/16 = 20.')
          },
          {
            id: 'b12md-p5', type: 'order', kind: 'predict',
            prompt: q('Mendel đã làm thí nghiệm hoa đậu thế nào? Xếp các bước.', 'How did Mendel do his pea flower experiment? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chọn hai giống thuần, một tím, một trắng', 'Choose two pure lines, one purple, one white') },
              { text: q('Lai hai giống, đời con toàn tím', 'Cross them: the young are all purple') },
              { text: q('Để đời con tự thụ phấn, đếm từng cây', 'Let those pollinate themselves and count each plant') },
              { text: q('Đặt giả thuyết rồi kiểm lại bằng phép lai khác', 'Make a hypothesis and test it with a new cross') }
            ],
            wrongFeedback: q('Muốn so sánh thì phải bắt đầu từ giống thế nào?', 'What kind of plants must you start with?'),
            hint: q('Chọn, lai, đếm, kiểm.', 'Choose, cross, count, test.'),
            explain: q('Cái mới của Mendel là đếm và dùng toán. Kết quả công bố năm 1866 mà hơn ba mươi năm sau người ta mới để ý.', 'What was new was counting and using maths. He published in 1866, and people took notice over thirty years later.')
          },
          mc('b12md-p6', 'compute',
            q('Bệnh bạch tạng do gene lặn. Bố mẹ đều khoẻ và đều là Aa. Bé đầu bị bệnh. Khả năng bé thứ hai không bị là bao nhiêu?', 'Albinism comes from a recessive gene. Both parents are unaffected and Aa. Their first child has it. What is the chance that the second does not?'),
            [
              [q('75%', '75%'), q('Mỗi lần có con là một lần bốc lại: 3 trong 4 phần.', 'Each child is a new draw: 3 parts out of 4.'), true],
              [q('25%', '25%'), q('Đó là khả năng bị hay không bị?', 'Is that the chance of having it or not?')],
              [q('100%', '100%'), q('Bé đầu bị rồi thì bé sau có chắc chắn thoát không?', 'Does one affected child protect the next?')],
              [q('50%', '50%'), q('Vẽ bảng bốn ô Aa và Aa. Mấy ô là aa?', 'Draw the four boxes for Aa and Aa. How many are aa?')]
            ],
            q('Người bạch tạng học và làm việc như mọi người. Mắt và da họ thiếu sắc tố nên cần tránh nắng gắt và khám mắt đều.', 'People with albinism study and work like anyone else. Their eyes and skin lack pigment, so they need shade from strong sun and regular eye checks.'),
            { svg: figP6, alt: q('Bố mẹ đều Aa.', 'Both parents are Aa.') })
        ]
      },
      apply: {
        intro: q('Ruộng bắp của chú, tủ quần áo, và câu đùa của hàng xóm.', 'Uncle’s corn field, a wardrobe, and a neighbour’s joke.'),
        questions: [
          mc('b12md-a1', 'real-world',
            q('Chú con trồng bắp lai F1, trái to và đều. Chú định giữ hạt để vụ sau trồng cả ruộng cho đỡ tiền. Con góp ý gì?', 'Your uncle grows F1 hybrid corn with big, even cobs. To save money he plans to keep seeds and plant the whole field next season. What do you suggest?'),
            [
              [q('Trồng thử một luống nhỏ, còn ruộng chính mua hạt F1 mới', 'Try one small bed and buy new F1 seed for the main field'), q('Hạt giữ lại đem trồng sẽ chia ra nhiều kiểu, trái không đều.', 'Saved seed splits into many types, so the cobs are uneven.'), true],
              [q('Giữ hạt của trái to nhất thì cả ruộng sau này đều to hết', 'Keep seed from the biggest cob and all the field will be big'), q('Hạt trên trái to ấy có cùng bộ gene hết không?', 'Do all the seeds on that big cob have the same genes?')],
              [q('Ngâm hạt giữ lại trong nước đường thì gene sẽ đều trở lại', 'Soak saved seed in sugar water to make the genes even again'), q('Nước đường có đổi được các chữ trong DNA không?', 'Can sugar water change the letters in DNA?')],
              [q('Bỏ luôn không trồng bắp nữa, vì bắp lai làm hỏng hết đất', 'Give up corn for good, because hybrids ruin all the soil'), q('Cây lai có thải ra chất gì khác bắp thường không?', 'Does a hybrid give off anything that common corn does not?')]
            ],
            q('Muốn tự giữ giống, chú có thể chọn giống thuần, năng suất thấp hơn nhưng đời sau vẫn giống đời trước.', 'To save his own seed, he can choose a pure line: it yields less, but each season is like the last.'),
            { svg: figA1, alt: q('Bắp lai và hạt để giống.', 'Hybrid corn and saved seed.') }),
          mc('b12md-a2', 'connect',
            q('Sáng nào con cũng bốc đại một trong hai áo và một trong hai quần. Áo nào cũng có thể đi với quần nào. Giống ý nào trong bài?', 'Every morning you grab one of two shirts and one of two pairs of trousers without looking. Any shirt may go with any trousers. Which idea here is like that?'),
            [
              [q('Chữ A che được chữ a', 'The letter A hides the letter a'), q('Áo có che mất quần không?', 'Does the shirt hide the trousers?')],
              [q('Cây aa thì hoa trắng', 'An aa plant has white flowers'), q('Ví dụ nói về màu hay về cách ghép?', 'Is it about colour, or about combining?')],
              [q('Phải đếm thật nhiều cây', 'You must count many plants'), q('Trong ví dụ có ai đang đếm không?', 'Is anyone counting in the example?')],
              [q('Hai cặp gene chia nhau độc lập', 'Two gene pairs sort on their own'), q('Hai áo, hai quần, bốn cách mặc.', 'Two shirts, two trousers, four outfits.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: áo quần mặc xong còn trong tủ, còn mỗi giao tử chỉ mang đi một chữ của từng cặp.', 'The picture breaks at one point: clothes go back in the cupboard, while each gamete takes away one letter from each pair.'),
            { svg: figA2, alt: q('Hai áo và hai quần.', 'Two shirts and two pairs of trousers.') }),
          {
            id: 'b12md-a3', type: 'open', kind: 'explain',
            prompt: q('Bố mẹ tóc xoăn, em gái con tóc thẳng. Hàng xóm đùa: “Con nhặt ở đâu về đó!” Em buồn. Con nói gì với em?', 'Your parents have curly hair and your little sister’s is straight. A neighbour jokes: “Where did they pick you up?” She is sad. What do you tell her?'),
            figure: { svg: figA3, alt: q('Bố mẹ và em gái.', 'Parents and a little sister.') },
            points: [
              q('Bố mẹ có thể mang gene mà tóc không lộ ra.', 'Parents can carry a gene that does not show in their hair.'),
              q('Tóc do nhiều gene, nên con khác bố mẹ là thường.', 'Hair depends on many genes, so differing is common.'),
              q('Em là em của anh chị; câu đùa ấy không đúng.', 'You are our sister, and that joke is not true.')
            ],
            model: q('Em ơi, bác ấy đùa sai rồi. Bố mẹ có thể mang gene tóc thẳng mà không lộ ra, em nhận từ cả hai. Tóc lại do nhiều gene cùng góp nên con khác bố mẹ là chuyện thường. Em là em của nhà mình, chắc chắn luôn. Lần sau bác nói nữa, mình sẽ xin bác đừng đùa vậy.', 'That joke is wrong. Mum and Dad can carry straight-hair genes that do not show, and you got them from both. Hair depends on many genes, so differing from your parents is quite normal. You are our own sister, for sure. If the neighbour says it again, I will ask them to stop.'),
            explain: q('Rất ít tính trạng của người do một gene quyết định. Nhìn tóc, mắt hay da không thể biết ai là con của ai.', 'Very few human traits depend on one gene. Nobody can tell whose child someone is from hair, eyes or skin.')
          }
        ],
        mission: q('Lấy 20 hạt đỏ, 20 hạt trắng, chia đều vào hai túi. Nhắm mắt bốc mỗi túi một hạt, ghi lại, trả về, làm 40 lần. Mấy lần ra hai hạt trắng?', 'Split 20 red and 20 white beans evenly between two bags. Eyes shut, draw one from each, note it, put them back, 40 times. How often were both white?')
      },
      review: {
        cards: [
          { id: 'b12md-r1', front: q('Allele là gì?', 'What is an allele?'), back: q('Một dạng của cùng một gene.', 'One form of a gene.') },
          { id: 'b12md-r2', front: q('Quy luật phân li nói gì?', 'What does the law of segregation say?'), back: q('Hai allele tách nhau khi tạo giao tử.', 'The two alleles separate when gametes form.') },
          { id: 'b12md-r3', front: q('Aa lai Aa ra tỉ lệ nào?', 'What ratio does Aa by Aa give?'), back: q('3 trội : 1 lặn.', '3 dominant : 1 recessive.') },
          { id: 'b12md-r4', front: q('Khi nào hai cặp gene phân li độc lập?', 'When do two gene pairs assort independently?'), back: q('Khi nằm trên hai cặp nhiễm sắc thể khác nhau.', 'When they are on different chromosome pairs.') },
          { id: 'b12md-r5', front: q('Lai phân tích là gì?', 'What is a test cross?'), back: q('Lai cây chưa biết với cây mang hai allele lặn.', 'Crossing an unknown with a plant that has two recessive alleles.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
