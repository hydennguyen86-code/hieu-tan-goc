/* Lesson: b12-dna — DNA và cơ chế tái bản DNA (Sinh học 12, Chương 1, Bài 1). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-dna/copy-lab'].model, D = M.draw;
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
  function rail(x, w, a, b) { var s = '', i; for (i = x + 14; i < x + w - 6; i += 20) s += path('M' + i + ',46 V78', '#94a3b8', 4); return s + path('M' + x + ',42 H' + (x + w), a, 7) + path('M' + x + ',82 H' + (x + w), b, 7); }
  function fork(x) { return path('M' + x + ',52 H' + (x + 60) + ' L' + (x + 110) + ',24 M' + x + ',74 H' + (x + 60) + ' L' + (x + 110) + ',102', '#2563eb', 6) + path('M' + (x + 14) + ',56 V70 M' + (x + 32) + ',56 V70 M' + (x + 50) + ',56 V70', '#94a3b8', 4); }
  function strawb(x) { return '<path d="M' + x + ',34 Q' + (x + 44) + ',30 ' + (x + 32) + ',64 Q' + (x + 18) + ',98 ' + x + ',102 Q' + (x - 18) + ',98 ' + (x - 32) + ',64 Q' + (x - 44) + ',30 ' + x + ',34 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 16) + ',26 L' + x + ',36 L' + (x + 16) + ',26', '#16a34a', 6); }
  function tubes(x) { return tile(x, 30, 22, 66, '#dbeafe') + tile(x + 34, 30, 22, 66, '#dbeafe') + tile(x + 68, 30, 22, 66, '#dbeafe'); }
  var BL = '#2563eb', GN = '#16a34a';

  var figHook = card(dot(64, 62, 36, '#fee2e2') + dot(64, 62, 13, '#a78bfa') + go(114, 62, 152, 62, INK) + dot(188, 62, 26, '#fee2e2') + dot(188, 62, 10, '#a78bfa') + dot(246, 62, 26, '#fee2e2') + dot(246, 62, 10, '#a78bfa') + big(342, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figNuc = card(dot(56, 62, 17, '#fde047') + path('M74,62 H98', INK, 5) + tile(100, 42, 44, 40, '#e2e8f0') + path('M146,62 H168', INK, 5) + tile(170, 38, 56, 48, '#fca5a5') + sep(252) + big(320, 58, 'A T', INK, 32) + big(320, 102, 'G C', INK, 32), 126);
  var figTwo = card(rail(40, 210, BL, GN) + sep(278) + go(304, 42, 376, 42, BL) + go(376, 82, 304, 82, GN), 126);
  var figOrder = card(big(122, 74, 'ATGCCA', INK, 32) + sep(230) + dot(296, 40, 13, '#fcd9b6') + path('M296,56 V84 M278,66 H314 M296,84 L284,106 M296,84 L308,106', INK, 5), 126);

  /* learning part 2 */
  var figOpen = card(fork(60) + dot(124, 63, 14, '#f59e0b') + sep(210) + go(290, 62, 236, 62, INK) + go(310, 62, 364, 62, INK), 126);
  var figLag = card(path('M30,36 H226', BL, 6) + go(30, 54, 222, 54, GN) + path('M30,104 H226', BL, 6) + go(86, 86, 34, 86, GN) + go(154, 86, 102, 86, GN) + go(222, 86, 170, 86, GN) + sep(252) + dot(318, 62, 22, '#f59e0b'), 126);
  var figHalf = card(rail(30, 96, BL, BL) + go(142, 62, 184, 62, INK) + path('M206,22 H366', BL, 7) + path('M206,42 H366', GN, 7) + path('M206,84 H366', GN, 7) + path('M206,104 H366', BL, 7), 126);

  /* where you meet it */
  var figPcr = card(tubes(34) + sep(150) + path('M176,42 H214', BL, 6) + go(222, 62, 252, 62, INK) + path('M268,28 H306 M268,50 H306 M268,72 H306 M268,94 H306 M324,28 H362 M324,50 H362 M324,72 H362 M324,94 H362', BL, 6), 126);
  var figPrint = card(path('M40,30 V96', '#e2e8f0', 20) + path('M76,30 V96', '#e2e8f0', 20) + path('M112,30 V96', '#e2e8f0', 20) + path('M32,44 H48 M32,70 H48 M68,44 H84 M68,86 H84 M104,44 H120 M104,70 H120', INK, 5) + sep(146) + man(188, 40) + kid(244, 36, 0.95), 126);

  /* questions */
  var figC1 = card(rail(36, 100, BL, GN) + fire(170, 92, 1.4) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(rail(36, 130, RED, RED) + go(184, 62, 232, 62, INK) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(big(136, 52, 'ATGC CGAA', BL, 28) + big(136, 98, 'TACG GCTT', GN, 28) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rail(36, 100, BL, GN) + sep(162) + dot(206, 62, 22, '#f59e0b') + path('M178,34 L234,90', RED, 6) + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(path('M34,62 H224', BL, 7) + dot(66, 62, 10, '#f59e0b') + dot(110, 62, 10, '#f59e0b') + dot(154, 62, 10, '#f59e0b') + dot(198, 62, 10, '#f59e0b') + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rail(36, 190, BL, GN) + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tubes(50) + sep(172) + go(196, 62, 256, 62, INK) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(36, 34, 92, 62, '#fff') + path('M36,38 L82,70 L128,38', INK, 4) + sep(156) + path('M176,92 Q196,20 232,34', '#78350f', 5) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M40,80 H92 V64 L66,56 L60,40 H40 Z', RED, 5) + path('M172,80 H120 V64 L146,56 L152,40 H172 Z', RED, 5) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(dot(76, 66, 32, '#ef4444') + path('M62,32 L76,42 L90,32', '#16a34a', 6) + sep(140) + man(190, 40) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(rail(30, 110, BL, GN) + sep(166) + fork(192) + dot(256, 63, 14, '#f59e0b'), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-dna',
    version: 1,
    minutes: 45,
    summary: q('DNA có hai sợi bổ sung nhau. Tách ra, mỗi sợi làm khuôn cho một sợi mới, nên hai DNA con giống hệt DNA mẹ.', 'DNA has two matching strands. Part them, and each serves as the template for a new one, so both daughters are just like the parent.'),
    terms: [q('tái bản DNA', 'DNA replication'), q('nguyên tắc bổ sung', 'complementary pairing'), q('bán bảo toàn', 'semi-conservative'), q('đoạn Okazaki', 'Okazaki fragment')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Bài 1: DNA và cơ chế tái bản DNA, Sinh học 12', 'Grade 12 biology: DNA and how it is copied (Vietnamese)'), url: 'https://www.youtube.com/watch?v=x84ByGpEK_g' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Tái bản DNA (tiếng Anh)', 'DNA Replication (Updated)'), url: 'https://www.youtube.com/watch?v=Qqe4thU-os8' }
    ],
    steps: {
      hook: {
        scenario: q('Trước khi một tế bào da chia đôi, nó phải chép lại hơn sáu tỉ cặp chữ DNA. Nó làm xong trong khoảng tám giờ, và gần như không sai chữ nào.', 'Before a skin cell divides, it must copy over six billion pairs of DNA letters. It is done in about eight hours, with hardly a letter wrong.'),
        prompt: q('Nó chép kiểu gì mà ít sai vậy?', 'How does it copy with so few mistakes?'),
        figure: { svg: figHook, alt: q('Một tế bào thành hai tế bào.', 'One cell becoming two.') },
        options: [
          { text: q('Đọc cả cuốn rồi viết lại theo trí nhớ', 'Read it all, then rewrite from memory') },
          { text: q('Tách đôi, mỗi nửa làm khuôn', 'Split it: each half is a mould') },
          { text: q('Cắt đôi, mỗi tế bào con giữ một nửa', 'Cut it: each new cell keeps half') }
        ],
        answer: 2,
        reveal: q('Hai sợi DNA khớp nhau từng chữ: A với T, G với C. Tách ra, sợi nào cũng cho biết sợi kia phải viết gì. Enzyme cứ theo khuôn mà gắn, gắn sai thì lùi lại sửa. Nhiều nơi cùng chép một lúc nên mới kịp trong một ngày làm việc.', 'The two DNA strands match letter by letter: A with T, G with C. Once parted, each one says what the other must be. The enzyme follows the template and steps back to fix slips. Many places copy at once, so it is done within a working day.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-dna/copy-lab',
        tasks: [
          { id: 'b12dn-t1', auto: true, text: q('Mở Ghép cặp chữ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pair the letters. Get 4 cases right on the first guess.') },
          { id: 'b12dn-t2', auto: true, text: q('Mở Enzyme nào làm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which enzyme. Get 4 cases right on the first guess.') },
          { id: 'b12dn-t3', auto: false, text: q('Viết tám chữ A, T, G, C bất kì lên giấy. Nhờ người nhà viết sợi bổ sung, rồi soát lỗi giúp. Làm xong thì đánh dấu.', 'Write any eight letters of A, T, G, C on paper. Ask someone at home for the matching strand, then check it for slips. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai sợi, bốn chữ', 'Two strands, four letters'), items: [
              { svg: figNuc, alt: q('Phosphate, đường, base.', 'Phosphate, sugar and base.'), text: q('DNA là chuỗi **nucleotide**. Mỗi cái có phosphate, đường và một **base**: **A, T, G** hoặc **C**.', 'DNA is a chain of **nucleotides**. Each has a phosphate, a sugar and a **base**: **A, T, G** or **C**.') },
              { svg: figTwo, alt: q('Hai sợi ngược chiều nhau.', 'Two strands running opposite ways.'), text: q('Hai sợi chạy **ngược chiều**, bắt cặp theo **nguyên tắc bổ sung**: A với T, G với C.', 'The two strands run in **opposite directions** and pair by the **complementary rule**: A with T, G with C.') },
              { svg: figOrder, alt: q('Dãy chữ và một cơ thể.', 'A row of letters and a body.'), text: q('**Thứ tự các chữ** là thông tin di truyền. Nó được **lưu giữ, bảo quản** và **truyền** cho đời sau.', 'The **order of the letters** is the genetic information. It is **stored, protected** and **passed on**.') }
          ] },
          { type: 'check', question: mc('b12dn-c1', 'explain',
            q('Đun nóng dần, hai sợi DNA rời nhau. Đoạn có nhiều cặp G–C phải nóng hơn mới rời. Vì sao?', 'Warm DNA slowly and its two strands part. A stretch with many G–C pairs needs more heat to part. Why?'),
            [
              [q('Vì G và C là hai chữ đứng cuối cùng trong sợi', 'G and C are the last two letters of a strand'), q('G và C chỉ nằm ở cuối sợi thôi sao?', 'Are G and C found just at the end?')],
              [q('Vì cặp G–C giữ nhau bằng ba liên kết hydrogen', 'G–C pairs hold on with three hydrogen bonds'), q('Nhiều hơn cặp A–T một liên kết, nên cần thêm nhiệt.', 'That is one more bond than A–T, so more heat is needed.'), true],
              [q('Vì đoạn ấy luôn dài hơn mọi đoạn có nhiều A–T', 'That stretch is always longer than A–T ones'), q('Hai đoạn dài bằng nhau thì sao?', 'What if the two stretches are equally long?')],
              [q('Vì G–C là chất cách nhiệt nên lửa không tới nơi', 'G–C keeps heat out, so warmth cannot reach it'), q('Một phân tử nhỏ xíu có che được nhiệt không?', 'Can such a tiny molecule keep heat out?')]
            ],
            q('Vi khuẩn sống ở suối nước nóng vẫn giữ được DNA nguyên vẹn nhờ các protein bám quanh và nhiều cách bảo vệ khác nữa.', 'Bacteria in hot springs also keep their DNA whole with proteins wrapped around it and other kinds of protection.'),
            { svg: figC1, alt: q('DNA hai sợi được đun nóng.', 'A two-stranded DNA being warmed.') }) },
          { type: 'chain', title: q('Chép lại một DNA', 'Copying a DNA'), items: [
              { svg: figOpen, alt: q('Helicase mở chạc chữ Y.', 'Helicase opens a Y-shaped fork.'), text: q('**Helicase** tách hai sợi ở **điểm khởi đầu**. Việc chép chạy ra **cả hai phía**.', '**Helicase** parts the strands at an **origin**. Copying then runs **both ways**.') },
              { svg: figLag, alt: q('Một sợi liền, một sợi từng đoạn.', 'One strand whole, one in pieces.'), text: q('**DNA polymerase** chỉ kéo dài theo chiều **5′ → 3′**. Vì thế một sợi liền mạch, sợi kia thành từng **đoạn Okazaki**.', '**DNA polymerase** extends just from **5′ to 3′**. So one strand is made whole, the other in **Okazaki fragments**.') },
              { svg: figHalf, alt: q('Mỗi DNA con có một sợi cũ.', 'Each daughter has one old strand.'), text: q('Kết quả: hai DNA con, mỗi cái có **một sợi cũ, một sợi mới**. Đó là **bán bảo toàn**.', 'The result is two daughters, each with **one old and one new strand**. This is **semi-conservative**.') }
          ] },
          { type: 'check', question: mc('b12dn-c2', 'predict',
            q('Một DNA có cả hai sợi làm từ nitrogen nặng. Cho nó tái bản một lần trong môi trường chỉ có nitrogen nhẹ. Mỗi DNA con thế nào?', 'A DNA molecule has both strands made with heavy nitrogen. It copies itself once where there is just light nitrogen. What is each daughter DNA like?'),
            [
              [q('Cả hai sợi đều nặng như ban đầu', 'Both strands are heavy, as before'), q('Nguyên liệu mới trong môi trường là loại nào?', 'Which kind of new material is there?')],
              [q('Cả hai sợi đều nhẹ', 'Both strands are light'), q('Hai sợi cũ đi đâu mất rồi?', 'Where did the two old strands go?')],
              [q('Một sợi nặng và một sợi nhẹ', 'One heavy strand and one light'), q('Sợi nặng là khuôn, sợi nhẹ vừa được chép.', 'The heavy strand is the template; the light one was just made.'), true],
              [q('Bốn sợi, hai nặng và hai nhẹ', 'Four strands, two heavy, two light'), q('Một phân tử DNA có mấy sợi?', 'How many strands are in one DNA?')]
            ],
            q('Meselson và Stahl đã làm thí nghiệm này với vi khuẩn năm 1958. DNA con nặng đúng mức giữa, nên biết DNA tái bản kiểu bán bảo toàn.', 'Meselson and Stahl did this with bacteria in 1958. The daughter DNA weighed exactly halfway, showing that DNA copying is semi-conservative.'),
            { svg: figC2, alt: q('DNA hai sợi cùng màu.', 'A DNA with two strands of one colour.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPcr, alt: q('PCR chép DNA trong ống.', 'PCR copies DNA in a tube.'), text: q('**PCR** chép DNA trong ống nghiệm. Nhờ nó mà tìm được **virus** trong một chút dịch mũi.', '**PCR** copies DNA in a tube. It lets us find a **virus** in a little nasal fluid.') },
              { svg: figPrint, alt: q('So vạch DNA của hai cha con.', 'Comparing DNA bands of parent and child.'), text: q('Mỗi người có DNA riêng, trừ **sinh đôi cùng trứng**. So DNA để tìm **người thân**, tìm thủ phạm.', 'Everyone’s DNA is their own, except for **identical twins**. Comparing it finds **relatives** and culprits.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ DNA thẳng như đường ray. Thật ra nó xoắn, và hàng chục loại protein cùng làm việc ở chạc chép.', 'The pictures show DNA straight as a railway. In fact it is twisted, and dozens of proteins work together at the fork.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('DNA hai sợi và chạc chép.', 'Double-stranded DNA and a copying fork.') },
        keyPoints: [
          { svg: figTwo, alt: q('Bổ sung.', 'Matching.'), text: q('Hai sợi DNA ngược chiều, A–T và G–C.', 'DNA strands run opposite ways, with A–T and G–C.') },
          { svg: figLag, alt: q('Chiều chép.', 'Direction.'), text: q('Sợi mới chỉ dài ra theo chiều 5′ → 3′.', 'A new strand grows just from 5′ to 3′.') },
          { svg: figHalf, alt: q('Bán bảo toàn.', 'Semi-conservative.'), text: q('Mỗi DNA con có một sợi cũ, một sợi mới.', 'Each daughter DNA has one old and one new strand.') }
        ],
        links: [
          { lesson: 'b10-biomolecules', note: q('DNA là một trong bốn loại phân tử lớn của sự sống.', 'DNA is one of the four great molecules of life.') },
          { lesson: 'b10-cell-cycle', note: q('DNA được chép ở pha S, trước khi tế bào chia.', 'DNA is copied in S phase, before the cell divides.') }
        ]
      },
      practice: {
        questions: [
          mc('b12dn-p1', 'find-error',
            q('Sợi khuôn có 8 chữ: 5′-ATGC CGAA-3′. Một bạn viết sợi bổ sung là 5′-TACG GCTT-3′. Bạn nhầm ở đâu?', 'The template has 8 letters: 5′-ATGC CGAA-3′. A classmate writes the matching strand as 5′-TACG GCTT-3′. Where is the slip?'),
            [
              [q('A phải ghép với G chứ không ghép với T', 'A must pair with G, not with T'), q('Con nhớ lại trò ghép cặp ở bước trước.', 'Think back to the pairing game.')],
              [q('Sợi bổ sung phải có nhiều chữ hơn', 'The matching strand needs more letters'), q('Mỗi chữ ghép với mấy chữ bên kia?', 'How many letters does each one pair with?')],
              [q('DNA không có chữ T, chỉ có chữ U', 'DNA has no T, just U'), q('Bốn chữ của DNA là gì?', 'What are the four letters of DNA?')],
              [q('Hai sợi phải chạy ngược chiều nhau', 'The strands must run opposite ways'), q('Chữ thì đúng, đầu thì sai: phải là 3′-TACG GCTT-5′.', 'The letters are right but the ends are wrong: it is 3′-TACG GCTT-5′.'), true]
            ],
            q('Viết theo chiều 5′ tới 3′ thì sợi ấy là 5′-TTCG GCAT-3′. Đọc sai chiều là đọc ra một thông tin khác.', 'Written from 5′ to 3′, that strand is 5′-TTCG GCAT-3′. Read it the wrong way and it says something else.'),
            { svg: figP1, alt: q('Hai sợi tám chữ.', 'Two strands of eight letters.') }),
          mc('b12dn-p2', 'what-if',
            q('Một tế bào bị thiếu ligase, các enzyme khác vẫn đủ. DNA của nó tái bản xong sẽ thế nào?', 'A cell lacks ligase but has all its other enzymes. What will its DNA be like after copying?'),
            [
              [q('Hai sợi mẹ dính chặt', 'Parent strands stay stuck'), q('Việc tách hai sợi là của enzyme nào?', 'Which enzyme opens the strands?')],
              [q('Chữ nào cũng ghép sai', 'Every letter is mispaired'), q('Enzyme nào lo việc chọn đúng chữ?', 'Which enzyme picks the right letter?')],
              [q('Sợi mới còn những chỗ đứt', 'New strand with gaps left'), q('Các đoạn Okazaki nằm cạnh nhau mà chưa được nối.', 'Okazaki fragments lie side by side, not yet joined.'), true],
              [q('DNA dài ra gấp đôi', 'DNA twice as long'), q('Khuôn có dài thêm không?', 'Does the template get longer?')]
            ],
            q('Tế bào có DNA đứt nhiều chỗ thường dừng lại để sửa. Không sửa được thì nó tự chết, nhờ vậy cơ thể tránh được nhiều rắc rối.', 'A cell with many breaks usually stops to repair them. If it cannot, it destroys itself, which spares the body much trouble.'),
            { svg: figP2, alt: q('DNA và một enzyme bị thiếu.', 'DNA and a missing enzyme.') }),
          mc('b12dn-p3', 'explain',
            q('DNA vi khuẩn bắt đầu chép ở một điểm. DNA trong một nhiễm sắc thể người bắt đầu ở rất nhiều điểm cùng lúc. Vì sao?', 'Bacterial DNA starts copying at one point. The DNA of one human chromosome starts at very many points at once. Why?'),
            [
              [q('Vì mỗi điểm chép ra một loại chữ khác nhau', 'Each point copies a different kind of letter'), q('Ở một điểm, polymerase gặp mấy loại chữ trên khuôn?', 'At one point, how many kinds of letter does the enzyme meet?')],
              [q('Vì DNA người rất dài, một điểm thì mất nhiều tuần', 'Human DNA is so long that one point would take weeks'), q('Chia ra nhiều chỗ, tất cả xong trong khoảng tám giờ.', 'Split among many places, it all takes about eight hours.'), true],
              [q('Vì DNA người có tới bốn sợi nên cần nhiều chỗ hơn', 'Human DNA has four strands, so it needs more places'), q('Con đếm lại số sợi trong một phân tử DNA người.', 'Count the strands in a human DNA molecule again.')],
              [q('Vì enzyme của người chạy nhanh hơn của vi khuẩn', 'Human enzymes run faster than those of bacteria'), q('Nếu nhanh hơn thì cần nhiều hay ít điểm hơn?', 'If they were faster, would they need more points or fewer?')]
            ],
            q('Enzyme của vi khuẩn chép khoảng 1 000 chữ mỗi giây, của người chỉ chừng 50. Bù lại, người có hàng chục nghìn điểm bắt đầu.', 'Bacterial enzymes copy about 1 000 letters a second, human ones just about 50. To make up for it, we have tens of thousands of starting points.'),
            { svg: figP3, alt: q('Sợi DNA có nhiều điểm bắt đầu.', 'A DNA strand with many starting points.') }),
          {
            id: 'b12dn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một gene có 2 400 nucleotide, trong đó 500 là loại A. Gene này có bao nhiêu liên kết hydrogen giữa hai sợi?', 'A gene has 2 400 nucleotides, of which 500 are A. How many hydrogen bonds hold its two strands together?'),
            figure: { svg: figP4, alt: q('Đoạn DNA hai sợi.', 'A stretch of double-stranded DNA.') },
            answer: 3100, tolerance: 0, unit: q('liên kết', 'bonds'),
            commonErrors: [
              { value: 2400, feedback: q('Cặp G–C cũng chỉ có 2 liên kết sao?', 'Does a G–C pair have just 2 bonds too?') },
              { value: 2900, feedback: q('Cặp nào có 3 liên kết, A–T hay G–C?', 'Which pair has 3 bonds, A–T or G–C?') }
            ],
            wrongFeedback: q('A bằng T, G bằng C. Tìm số G trước.', 'A equals T and G equals C. Find the number of G first.'),
            hint: q('A cộng G bằng một nửa tổng số nucleotide.', 'A plus G is half of all the nucleotides.'),
            explain: q('G = 1 200 − 500 = 700. Liên kết: 2 × 500 + 3 × 700 = 3 100.', 'G = 1 200 − 500 = 700. Bonds: 2 × 500 + 3 × 700 = 3 100.')
          },
          {
            id: 'b12dn-p5', type: 'order', kind: 'predict',
            prompt: q('Máy PCR chép DNA trong ống nghiệm. Xếp các việc trong một vòng.', 'A PCR machine copies DNA in a tube. Put the steps of one cycle in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nóng khoảng 95 °C, hai sợi tách ra', 'At about 95 °C the two strands part') },
              { text: q('Nguội bớt, đoạn mồi bám vào khuôn', 'It cools and primers settle on the template') },
              { text: q('Ấm 72 °C, polymerase kéo dài sợi mới', 'At 72 °C polymerase extends the new strand') },
              { text: q('Có hai DNA, máy quay lại vòng sau', 'There are two DNAs; the next cycle starts') }
            ],
            wrongFeedback: q('Khuôn phải thế nào thì mồi mới bám vào được?', 'What must the template be like before a primer can settle?'),
            hint: q('Tách, bám, kéo dài, lặp lại.', 'Part, settle, extend, repeat.'),
            explain: q('Polymerase dùng ở đây lấy từ vi khuẩn suối nước nóng, chịu được 95 °C. Trong máy không cần helicase vì nhiệt đã tách hai sợi.', 'The polymerase used here comes from hot spring bacteria and stands 95 °C. No helicase is needed, because heat parts the strands.')
          },
          mc('b12dn-p6', 'compute',
            q('Trong ống có 1 phân tử DNA của virus. Mỗi vòng PCR làm số DNA tăng gấp đôi. Sau 10 vòng có bao nhiêu phân tử?', 'A tube holds 1 molecule of virus DNA. Each PCR cycle doubles the DNA. How many molecules are there after 10 cycles?'),
            [
              [q('1 024 phân tử', '1 024 molecules'), q('Nhân đôi mười lần: 2¹⁰ = 1 024.', 'Doubled ten times: 2¹⁰ = 1 024.'), true],
              [q('20 phân tử', '20 molecules'), q('Vòng thứ hai bắt đầu với mấy phân tử?', 'How many molecules does the second cycle start with?')],
              [q('100 phân tử', '100 molecules'), q('Con thử viết ra: 1, 2, 4, 8… tới vòng thứ mười.', 'Try writing it out: 1, 2, 4, 8… up to cycle ten.')],
              [q('512 phân tử', '512 molecules'), q('Con đếm lại xem đã đủ mười lần nhân đôi chưa.', 'Count again: is that ten doublings?')]
            ],
            q('Ba mươi vòng thì được hơn một tỉ bản, chỉ mất một hai giờ. Vì vậy một chút dịch mũi cũng đủ tìm ra virus.', 'Thirty cycles give over a billion copies in an hour or two. That is why a little nasal fluid is enough to find a virus.'),
            { svg: figP6, alt: q('Ba ống nghiệm trong máy.', 'Three tubes in a machine.') })
        ]
      },
      apply: {
        intro: q('Trang mạng xin tóc, đôi dép chia hai, và trái cà chua của bà.', 'A website asking for hair, a split pair of slippers, and Grandma’s tomato.'),
        questions: [
          mc('b12dn-a1', 'real-world',
            q('Một trang mạng rủ: “Gửi vài sợi tóc của bạn thân, chúng tôi xét nghiệm DNA để biết tính cách và tài năng.” Con làm gì?', 'A website says: “Send some of your best friend’s hair. We test the DNA to reveal character and talents.” What do you do?'),
            [
              [q('Không gửi, kể bố mẹ nghe; DNA là thông tin riêng của bạn', 'Do not send it, tell my parents; DNA is my friend’s own data'), q('DNA còn cho biết cả bệnh tật và họ hàng của bạn ấy.', 'DNA also tells about your friend’s illnesses and family.'), true],
              [q('Gửi luôn, vì vài sợi tóc rụng thì đâu có giá trị gì với ai', 'Send it, since some fallen hairs are worth nothing to anyone'), q('Trong tóc có thể có thông tin gì của bạn ấy?', 'What information about your friend may the hair hold?')],
              [q('Gửi, vì DNA cho biết chắc chắn sau này bạn ấy giỏi môn gì', 'Send it, because DNA shows for sure what they will be good at'), q('Chăm học, thầy cô, sở thích thì sao?', 'What about practice, teachers and interests?')],
              [q('Gửi rồi đăng kết quả lên nhóm lớp cho cả lớp cùng xem', 'Send it and post the result in the class chat for all to see'), q('Nếu là DNA của con, con có muốn vậy không?', 'If it were your DNA, would you want that?')]
            ],
            q('Tính cách và tài năng do rất nhiều gene cùng với môi trường tạo nên, chưa ai đọc ra chắc chắn từ DNA. Xét nghiệm gene nên làm qua bác sĩ.', 'Character and talent come from very many genes plus surroundings; nobody can read them for sure from DNA. Gene tests should go through a doctor.'),
            { svg: figA1, alt: q('Phong bì và sợi tóc.', 'An envelope and a hair.') }),
          mc('b12dn-a2', 'connect',
            q('Hai chị em chia nhau một đôi dép, mỗi người một chiếc, rồi mỗi người tự làm chiếc còn thiếu cho vừa đôi. Giống ý nào trong bài?', 'Two sisters split a pair of slippers, one each. Each then makes the missing one to match. Which idea here is like that?'),
            [
              [q('Ligase nối các đoạn ngắn lại', 'Ligase joins the short pieces'), q('Có ai dán các mảnh nhỏ lại với nhau không?', 'Is anyone gluing small bits together?')],
              [q('Đoạn nhiều G–C khó tách hơn', 'G–C stretches are harder to part'), q('Ví dụ có nói đôi dép khó tách không?', 'Does the example say the pair was hard to split?')],
              [q('Thứ tự các chữ mang thông tin', 'The order of letters carries data'), q('Trong ví dụ có dãy chữ nào không?', 'Is there any row of letters in the example?')],
              [q('Mỗi DNA con giữ một sợi của mẹ', 'Each new DNA keeps a parent strand'), q('Một nửa cũ, một nửa làm mới theo nửa cũ.', 'Half is old, and half is made new to match it.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai chiếc dép gần như giống nhau, còn hai sợi DNA khác nhau, sợi này là khuôn của sợi kia.', 'The picture breaks at one point: two slippers are nearly alike, while the two DNA strands differ, each being the mould for the other.'),
            { svg: figA2, alt: q('Hai chiếc dép của một đôi.', 'Two slippers of one pair.') }),
          {
            id: 'b12dn-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nghe đài nói trong cà chua có DNA, bà lo: “Thôi bỏ đi, ăn vào nó dính vô người mình thì sao?” Con nói với bà thế nào?', 'Grandma hears on the radio that tomatoes contain DNA. She worries: “Throw them out. What if it gets into us?” What do you tell her?'),
            figure: { svg: figA3, alt: q('Trái cà chua và bà.', 'A tomato and Grandma.') },
            points: [
              q('Rau, thịt, cá, trái cây đều có DNA; xưa nay ta vẫn ăn.', 'Greens, meat, fish and fruit all have DNA; we always ate it.'),
              q('Ruột cắt DNA thành mảnh rất nhỏ, như cắt protein.', 'The gut cuts DNA into tiny bits, just as it does protein.'),
              q('Điều cần lo là rửa sạch, nấu chín, mua chỗ tin được.', 'What matters is washing, cooking and buying from a trusted shop.')
            ],
            model: q('Bà ơi, cái gì từng sống cũng có DNA: rau, cá, thịt, gạo. Từ hồi nào tới giờ mình vẫn ăn mỗi ngày đó bà. Vô bụng, ruột cắt nó thành mảnh nhỏ xíu rồi dùng làm nguyên liệu, y như cắt thịt cá, nên mình không biến thành cà chua. Bà để con rửa cho sạch là được.', 'Grandma, all that was once alive has DNA: greens, fish, meat, rice. We have eaten it every day of our lives. Inside us the gut cuts it into tiny bits to reuse, just as it does with meat, so we do not turn into tomatoes. Let me just wash them well.'),
            explain: q('Ai đã từng dị ứng một món thì vẫn phải tránh món đó. Dị ứng thường do protein trong món ăn, không phải do DNA.', 'Anyone allergic to a food must still avoid it. Allergies usually come from the food’s proteins, not from its DNA.')
          }
        ],
        mission: q('Nghiền một trái chuối với nước, chút muối, vài giọt nước rửa chén, rồi lọc. Rót nhẹ cồn 90° lạnh lên trên. Sợi trắng nổi lên có DNA. Tránh xa lửa, không uống.', 'Mash a banana with water, a little salt and some drops of dish soap, then strain. Gently pour cold 90% alcohol on top. The white threads hold DNA. Keep away from fire; do not drink.')
      },
      review: {
        cards: [
          { id: 'b12dn-r1', front: q('Bốn chữ của DNA là gì?', 'What are DNA’s four letters?'), back: q('A, T, G, C.', 'A, T, G and C.') },
          { id: 'b12dn-r2', front: q('Cặp nào có 3 liên kết hydrogen?', 'Which pair has 3 hydrogen bonds?'), back: q('Cặp G–C.', 'The G–C pair.') },
          { id: 'b12dn-r3', front: q('Ba enzyme chính làm việc gì?', 'What do the three main enzymes do?'), back: q('Helicase mở, polymerase chép, ligase nối.', 'Helicase opens, polymerase copies, ligase joins.') },
          { id: 'b12dn-r4', front: q('Vì sao có đoạn Okazaki?', 'Why are there Okazaki fragments?'), back: q('Vì sợi mới chỉ dài ra theo chiều 5′ → 3′.', 'Because a new strand grows just from 5′ to 3′.') },
          { id: 'b12dn-r5', front: q('Bán bảo toàn là gì?', 'What does semi-conservative mean?'), back: q('Mỗi DNA con giữ một sợi của DNA mẹ.', 'Each daughter keeps one strand of the parent.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
