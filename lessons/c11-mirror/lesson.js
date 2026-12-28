/* Lesson: c11-mirror — Đồng phân lập thể, dạng gương (Hoá học 11, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-mirror/hands'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function mol(x, k, a, b, d) { return path('M' + x + ',60 V40 M' + x + ',60 L' + (x - 16 * k) + ',74 M' + x + ',60 L' + (x + 16 * k) + ',74', INK, 3) + '<path d="M' + x + ',60 L' + (x - 5) + ',88 H' + (x + 5) + ' Z" fill="' + INK + '"/>' + ball(x, 60, 6, '#475569') + ball(x, 38, 6, a || '#60a5fa') + ball(x - 16 * k, 76, 6, b || '#fb923c') + ball(x + 16 * k, 76, 6, d || '#4ade80') + ball(x, 91, 6, '#fde047'); }
  function hand(x, k) { var X1 = function (d) { return (x + d * k); }; return path('M' + X1(-9) + ',62 V44 M' + X1(-3) + ',60 V38 M' + X1(3) + ',60 V40 M' + X1(9) + ',62 V46 M' + X1(11) + ',78 L' + X1(20) + ',66', '#fdba74', 5) + rect(x - 12, 60, 24, 30, '#fdba74', 7, '#fdba74', 1); }
  function jar(x, c) { return rect(x - 8, 32, 16, 10, '#475569', 2) + rect(x - 14, 42, 28, 50, c, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(jar(72, '#bbf7d0') + jar(112, '#fde68a') + sep(140) + big(270, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figHands = centred(hand(74, 1) + path('M100,34 V94', GY, 3) + hand(126, -1), 100);
  var figFour = centred(mol(82, 1, '#60a5fa', '#fb923c', '#4ade80'), 118);
  var figTwin = centred(mol(78, 1) + path('M106,34 V94', GY, 3) + mol(134, -1), 94);

  /* learning part 2 */
  var figBody = centred(mol(74, 1) + mol(124, 1) + mol(174, 1), 76);
  var figGlove = centred(hand(74, 1) + sep(106) + rect(120, 50, 34, 44, '#c4b5fd', 9), 92);
  var figPill = centred(ball(70, 64, 13, '#fff') + sep(94) + path('M128,34 V74 M128,82 V92', RD, 9), 106);

  /* learning part 3 */
  var figHalf = centred(rect(56, 40, 30, 50, '#fb923c', 2) + rect(86, 40, 30, 50, '#60a5fa', 2), 114);
  var figOne = centred(rect(56, 40, 54, 50, '#fb923c', 2) + rect(110, 40, 6, 50, '#60a5fa', 1), 114);

  /* questions */
  var figC1 = card(mol(82, 1, '#60a5fa', '#fb923c', '#fb923c') + sep(118) + big(258, 84, '?', RED, 54), 126);
  var figC2 = card(ball(74, 64, 15, '#fff') + sep(108) + big(254, 84, '?', RED, 54), 126);
  var figP1 = card(mol(82, 1) + sep(118) + big(258, 84, '?', RED, 54), 126);
  var figP2 = card(rect(60, 50, 50, 30, '#f87171', 14) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M58,34 H76 V66 L98,82 Q100,92 88,92 L58,78 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + sep(118) + big(258, 84, '?', RED, 54), 126);
  var figP4 = card(ball(68, 64, 11, '#fff') + ball(96, 64, 11, '#fff') + ball(124, 64, 11, '#fff') + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,64 H124', INK, 3) + ball(62, 64, 7, '#475569') + ball(78, 64, 7, '#475569') + ball(94, 64, 7, '#475569') + ball(110, 64, 7, '#475569') + ball(126, 64, 7, '#475569') + sep(150) + big(274, 84, '?', RED, 54), 126);
  var figA1 = card(person(72, '#f9a8d4') + rect(98, 60, 24, 32, '#fff', 3) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 52, 26, 18, '#fdba74', 8) + rect(90, 52, 26, 18, '#fed7aa', 8) + sep(134) + big(266, 84, '?', RED, 54), 126);
  var figA3 = card(person(72, '#86efac') + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figSummary = centred(mol(78, 1) + path('M106,34 V94', GY, 3) + mol(134, -1), 94);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-mirror',
    version: 1,
    minutes: 45,
    summary: q('Hai phân tử có thể nối y hệt nhau mà vẫn khác, như tay trái với tay phải. Mũi, enzyme và thuốc phân biệt được.', 'Two molecules can be joined alike yet differ, like left and right hands. Noses, enzymes and medicines can tell.'),
    terms: [q('đồng phân lập thể', 'stereoisomer'), q('dạng gương', 'mirror form'), q('chất xúc tác', 'catalyst'), q('thụ thể', 'receptor')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nghiện Hóa học (Nghiêm Tiêu)', verified: '2026-12-27', title: q('Đồng phân quang học là gì?', 'What are optical isomers? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=A23uQPJt9ks' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Phân tử có tay trái tay phải (tiếng Anh)', 'What is chirality?'), url: 'https://www.youtube.com/watch?v=71GjsRnsoL8' }
    ],
    steps: {
      hook: {
        scenario: q('Hai lọ dầu, cùng một công thức, nguyên tử nối với nhau y hệt, sôi cùng nhiệt độ. Lọ này thơm bạc hà, lọ kia mùi gia vị bánh mì đen.', 'Two bottles of oil: one formula, atoms joined in just the same way, one boiling point. One smells of spearmint, the other of the caraway in rye bread.'),
        prompt: q('Giống tới vậy, sao mũi con vẫn phân biệt được?', 'So alike, yet your nose can tell. How?'),
        figure: { svg: figHook, alt: q('Hai lọ dầu thơm.', 'Two bottles of scented oil.') },
        options: [
          { text: q('Vì một lọ để lâu nên đổi mùi', 'Because one bottle has gone stale') },
          { text: q('Vì một lọ đậm đặc hơn', 'Because one is stronger') },
          { text: q('Vì hai phân tử ngược nhau như tay trái, tay phải', 'Because the molecules are reversed, like left and right hands') }
        ],
        answer: 2,
        reveal: q('Chất ấy tên là carvone. Nó có hai dạng, dạng này là hình trong gương của dạng kia, không xoay cách nào cho trùng được. Cảm biến ở mũi cũng có chiều, giống như găng tay. Mỗi dạng vừa với những cảm biến khác nhau, nên não nhận ra hai mùi.', 'It is called carvone. It comes in two forms, each the mirror image of the other, and no turning makes them match. Sensors in the nose have a hand too, like gloves. Each form suits different sensors, so the brain gets two smells.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-mirror/hands',
        tasks: [
          { id: 'c11gu-t1', auto: true, text: q('Mở Hai thứ này là sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What are these two. Get 4 cases right on the first guess.') },
          { id: 'c11gu-t2', auto: true, text: q('Mở Làm ra dạng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which form comes out. Get 4 cases right on the first guess.') },
          { id: 'c11gu-t3', auto: false, text: q('Úp tay trái lên trên tay phải, cả hai lòng bàn tay cùng ngửa. Ngón cái có trùng nhau không? Xoay kiểu nào cho trùng? Kể rồi đánh dấu.', 'Lay your left hand on your right, both palms up. Do the thumbs meet? Can any turn make them? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trái và phải trong phân tử', 'Left and right in molecules'), items: [
              { svg: figHands, alt: q('Hai bàn tay hai bên tấm gương.', 'Two hands either side of a mirror.'), text: q('Hai tay là **hình trong gương** của nhau. Đủ ngón như nhau mà **không chồng khít** được.', 'Your hands are **mirror images**. The fingers are the same, yet they **cannot be laid to match**.') },
              { svg: figFour, alt: q('Một C gắn bốn nhóm khác màu, nhóm vàng chĩa về phía con.', 'One C with four groups of different colours, the yellow one pointing at you.'), text: q('Một C gắn **bốn nhóm khác nhau** cũng vậy: có **hai cách xếp**, một trái, một phải.', 'A C with **four different groups** is the same: it has **two arrangements**, one left, one right.') },
              { svg: figTwin, alt: q('Hai phân tử soi gương.', 'Two molecules mirrored.'), text: q('Hai dạng ấy **sôi cùng nhiệt độ, tan như nhau**. Chỉ khi gặp thứ **cũng có chiều tay** mới lộ khác biệt.', 'The two **boil alike and dissolve alike**. They differ just when they meet something **that has a hand too**.') }
          ] },
          { type: 'check', question: mc('c11gu-c1', 'predict',
            q('Một C gắn với H, Cl, và hai nhóm CH₃. Hình trong gương của nó có phải là chất khác không?', 'A C atom holds H, Cl and two CH₃ groups. Is its mirror image a different substance?'),
            [
              [q('Phải, cứ soi gương là ra chất mới', 'Yes, any mirror image is a new substance'), q('Quả bóng trơn soi gương có thành bóng khác không?', 'Is a plain ball in the mirror another ball?')],
              [q('Không, vì có hai nhóm giống nhau nên xoay lại là khớp', 'No: with two groups alike, a turn makes it match'), q('Muốn có trái phải thì bốn nhóm phải khác hết nhau.', 'Left and right need four different groups.'), true],
              [q('Phải, vì chlorine nặng hơn hydrogen nên hình lệch hẳn sang bên', 'Yes, because chlorine is heavier than hydrogen and so the image leans to the side'), q('Nặng nhẹ có làm đổi cách xoay cho khớp không?', 'Does weight affect whether a turn makes it match?')],
              [q('Không, vì phân tử không có hình dạng', 'No, as molecules have no shape'), q('Bốn liên kết quanh C chỉ về đâu?', 'Where do the four bonds round C point?')]
            ],
            q('Mẹo nhanh: tìm C có bốn nhóm khác nhau hoàn toàn. Không có C nào như vậy thì thường là không có hai dạng.', 'A quick trick: look for a C with four quite different groups. If there is none, there are mostly no two forms.'),
            { svg: figC1, alt: q('Phân tử có hai nhóm cùng màu.', 'A molecule with two groups of one colour.') }) },
          { type: 'chain', title: q('Cơ thể là một chiếc găng', 'The body is a glove'), items: [
              { svg: figBody, alt: q('Ba phân tử cùng một chiều.', 'Three molecules of one hand.'), text: q('Protein trong người con ráp từ **amino acid dạng L**, gần như **chỉ một chiều**.', 'Your proteins are built from **L amino acids**, almost **all one hand**.') },
              { svg: figGlove, alt: q('Bàn tay và chiếc găng.', 'A hand and a glove.'), text: q('Vì vậy **enzyme và thụ thể** cũng có chiều. Thuốc đúng dạng thì **vừa khít**, dạng kia thì lỏng lẻo.', 'So **enzymes and receptors** have a hand too. The right form **fits snugly**; the other sits loosely.') },
              { svg: figPill, alt: q('Viên thuốc và dấu cảnh báo.', 'A tablet and a warning sign.'), text: q('Thuốc chống ói **thalidomide** ngày xưa trộn hai dạng. Hàng nghìn em bé sinh ra **bị dị tật**; người ta quy cho một dạng.', 'Decades ago the sickness drug **thalidomide** held both forms. Thousands of babies were **born with defects**; one form was blamed.') }
          ] },
          { type: 'check', question: mc('c11gu-c2', 'explain',
            q('Giả sử ngày ấy hãng thuốc tách riêng, chỉ bán dạng không gây hại. Có tránh được thảm hoạ không?', 'Suppose the firm had separated the forms and sold the harmless one alone. Would that have prevented the disaster?'),
            [
              [q('Có, vì dạng ấy không bao giờ đổi', 'Yes, as that form never changes'), q('Trong máu thì phân tử có thể biến đổi không?', 'Can a molecule change once in the blood?')],
              [q('Có, miễn là uống ít thôi', 'Yes, provided the dose was small'), q('Thứ quyết định ở đây là liều hay là dạng?', 'Is it dose or form that matters here?')],
              [q('Không, vì vào cơ thể dạng này tự đổi sang dạng kia', 'No, since inside the body one form turns into the other'), q('Sau ít giờ trong máu có cả hai.', 'Within hours the blood holds both.'), true],
              [q('Không, vì thuốc nào cũng gây dị tật', 'No, as all medicines cause birth defects'), q('Có thuốc nào bác sĩ vẫn kê cho người mang thai không?', 'Do doctors ever prescribe for pregnant people?')]
            ],
            q('Vì vậy ngày nay thuốc mới phải thử riêng từng dạng, theo dõi xem trong người nó đổi ra sao, rồi mới được bán.', 'So today each form of a new medicine is tested separately, and its changes inside the body are tracked before it is sold.'),
            { svg: figC2, alt: q('Một viên thuốc.', 'A tablet.') }) },
          { type: 'chain', title: q('Làm sao chỉ làm ra một dạng?', 'How do you make just one form?'), items: [
              { svg: figHalf, alt: q('Hai nửa bằng nhau, hai màu.', 'Two equal halves in two colours.'), text: q('Phản ứng thường cho **mỗi dạng một nửa**, vì không có gì chọn trái hay phải.', 'An ordinary reaction gives **half of each**, as nothing picks left or right.') },
              { svg: figOne, alt: q('Gần như một màu.', 'Nearly all one colour.'), text: q('Dùng **enzyme** hoặc **chất xúc tác có chiều tay** thì ra gần như một dạng. Đã có giải Nobel cho chuyện này.', 'Use an **enzyme** or a **one-handed catalyst** and nearly all is one form. Nobel Prizes were given for this.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói C có bốn nhóm khác nhau. Cũng có phân tử xoắn như lò xo, có trái phải mà không cần C như vậy.', 'We spoke of C with four different groups. Some molecules coil like springs and are handed without one.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: xoay lại có khớp với hình trong gương không?', 'Ask: can a turn make it match its mirror image?') },
        keyPoints: [
          { svg: figFour, alt: q('C có bốn nhóm khác nhau.', 'C with four different groups.'), text: q('C có bốn nhóm khác nhau: hai cách xếp.', 'C with four different groups: two arrangements.') },
          { svg: figGlove, alt: q('Bàn tay và chiếc găng.', 'A hand and a glove.'), text: q('Cơ thể có chiều nên phân biệt được.', 'The body is handed, so it can tell.') },
          { svg: figOne, alt: q('Gần như một màu.', 'Nearly one colour.'), text: q('Xúc tác có chiều cho ra một dạng.', 'A handed catalyst gives one form.') }
        ],
        links: [
          { lesson: 'c11-isomers', note: q('Con đã biết đổi cách nối thì ra chất khác. Bài này cho thấy nối y hệt mà xếp ngược trong không gian cũng ra chất khác.', 'You know a new way of joining gives a new substance. Here the joining is the same, yet reversing it in space gives another.') }
        ]
      },
      practice: {
        questions: [
          mc('c11gu-p1', 'find-error',
            q('Bạn con nói: “Cùng công thức, nối y hệt nhau, vậy hai dạng gương chỉ là một chất.” Nhầm ở đâu?', 'Your friend says: “Same formula, joined the same way, so mirror forms are one substance.” Where is the slip?'),
            [
              [q('Hai dạng gương thật ra có công thức phân tử khác nhau một chút', 'Mirror forms really do have molecular formulas that differ by an atom or so'), q('Đếm nguyên tử trong gương có thừa thiếu gì không?', 'Count atoms in the mirror: any more or fewer?')],
              [q('Hai dạng gương nối nguyên tử theo trật tự khác nhau', 'Mirror forms have atoms joined in another order'), q('Soi gương thì ai nối với ai có đổi không?', 'Does a mirror change who is joined to whom?')],
              [q('Hình trong gương không phải vật thật nên không so được', 'A mirror image is not real, so it cannot be compared'), q('Tay trái của con có thật không?', 'Is your left hand real?')],
              [q('Cách xếp trong không gian khác, không xoay cho khớp được', 'They are arranged differently in space and no turn makes them match'), q('Nối giống nhau mới chỉ là một nửa câu chuyện.', 'Being joined alike is just half the story.'), true]
            ],
            q('Loại đồng phân này gọi là đồng phân lập thể. Tên thuốc hay có chữ R, S hoặc L, D ở đầu để nói rõ là dạng nào.', 'These are stereoisomers. Medicine names often start with R, S, L or D to say which form it is.'),
            { svg: figP1, alt: q('Một phân tử có bốn nhóm.', 'A molecule with four groups.') }),
          mc('c11gu-p2', 'what-if',
            q('Nếu có hành tinh mà con vật làm từ amino acid dạng ngược với ta, con ăn thịt chúng thì sao?', 'What if on some planet animals were made of amino acids of the opposite hand, and you ate their meat?'),
            [
              [q('Khoẻ hơn, vì có thêm chất lạ', 'Healthier, with something new'), q('Enzyme của con có ôm vừa thứ lộn chiều không?', 'Would your enzymes grip something the wrong way round?')],
              [q('Như thịt bò, vì cùng công thức', 'Like beef, as the formulas match'), q('Mũi còn phân biệt được hai dạng, enzyme thì sao?', 'Your nose can tell the two apart. What about enzymes?')],
              [q('No bụng mà gần như không dùng được chỗ protein ấy', 'Full, yet hardly able to use that protein'), q('Chìa không vừa ổ thì cửa không mở.', 'The key does not fit the lock.'), true],
              [q('Con sẽ đổi chiều theo', 'You would flip over to match'), q('Ăn cá có làm con thành cá không?', 'Does eating fish turn you into a fish?')]
            ],
            q('Vì sao cả sự sống trên Trái Đất cùng chọn một chiều? Các nhà khoa học vẫn chưa có câu trả lời chắc chắn.', 'Why did all life on Earth settle on one hand? Scientists still have no certain answer.'),
            { svg: figP2, alt: q('Miếng thịt.', 'A piece of meat.') }),
          mc('c11gu-p3', 'explain',
            q('Vì sao vớ đi chân nào cũng được mà giày thì không?', 'Why does a sock fit either foot while a shoe does not?'),
            [
              [q('Vì vớ được làm bằng vải mềm nên nhẹ và mỏng hơn giày rất nhiều lần', 'Because a sock is made of cloth and so is many times lighter than a shoe'), q('Giày bằng vải thì đi lẫn chân được không?', 'Would a cloth shoe fit either foot?')],
              [q('Vì vớ có hai nửa giống nhau, soi gương vẫn khớp với chính nó', 'Because a sock has two matching halves and is its own mirror image'), q('Giày thì cong về một phía nên có trái có phải.', 'A shoe curves to one side, so there is a left and a right.'), true],
              [q('Vì vớ rẻ hơn nên không cần phân biệt', 'Because socks are cheaper, so it does not matter'), q('Giày rẻ tiền có đi lẫn chân được không?', 'Can you swap cheap shoes?')],
              [q('Vì chân trái và chân phải giống hệt nhau', 'Because left and right feet are identical'), q('Đặt bàn chân trái chồng lên bàn chân phải, ngón cái có trùng không?', 'Lay one foot over the other. Do the big toes meet?')]
            ],
            q('Phân tử cũng vậy: có mặt chia đôi thành hai nửa giống nhau thì không có dạng trái, dạng phải.', 'Molecules are the same: if a plane splits one into two matching halves, there is no left or right form.'),
            { svg: figP3, alt: q('Một chiếc vớ.', 'A sock.') }),
          {
            id: 'c11gu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Viên thuốc 350 mg chứa hai dạng gương bằng nhau, chỉ một dạng có tác dụng. Uống ba viên thì được bao nhiêu mg dạng có tác dụng?', 'A 350 mg tablet holds equal amounts of two mirror forms, and just one of them works. How many mg of the working form are in three tablets?'),
            figure: { svg: figP4, alt: q('Ba viên thuốc.', 'Three tablets.') },
            answer: 525, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 1050, feedback: q('Đó là cả hai dạng. Dạng có tác dụng chiếm mấy phần?', 'That is both forms. What share works?') },
              { value: 175, feedback: q('Đó là trong một viên. Uống mấy viên?', 'That is in one tablet. How many are taken?') }
            ],
            wrongFeedback: q('Tính cho một viên trước.', 'Work out one tablet first.'),
            hint: q('350 : 2 = 175 mỗi viên.', '350 ÷ 2 = 175 in each.'),
            explain: q('350 : 2 = 175, nhân ba viên là 525 mg. Vì vậy có thuốc đời mới chỉ chứa một dạng nên viên nhỏ hơn.', '350 ÷ 2 = 175, times three is 525 mg. That is why some newer medicines hold a single form in a smaller tablet.')
          },
          {
            id: 'c11gu-p5', type: 'order', kind: 'predict',
            prompt: q('Xét xem một phân tử có dạng trái, dạng phải không. Xếp thứ tự.', 'Checking whether a molecule has left and right forms. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chọn một C có bốn liên kết đơn', 'Pick a C with four single bonds') },
              { text: q('Ghi ra bốn nhóm gắn vào C ấy', 'List the four groups on that C') },
              { text: q('So từng đôi xem có nhóm nào trùng', 'Compare them in pairs for any match') },
              { text: q('Không trùng: kết luận C ấy có hai cách xếp', 'No match: conclude that this C has two arrangements') }
            ],
            wrongFeedback: q('Muốn so bốn nhóm thì phải có gì trước?', 'What do you need before you can compare the groups?'),
            hint: q('Chọn, ghi, so, kết luận.', 'Pick, list, compare, conclude.'),
            explain: q('Nhớ so cả nhóm, đừng chỉ nhìn nguyên tử đứng sát C. CH₃ và C₂H₅ cùng bắt đầu bằng C mà vẫn là hai nhóm khác nhau.', 'Compare whole groups, not just the atom next to C. CH₃ and C₂H₅ both start with C, yet they are different.')
          },
          mc('c11gu-p6', 'compute',
            q('Mỗi C có bốn nhóm khác nhau thì có hai cách xếp. Vòng đường glucose có 5 C như vậy. Tính ra nhiều nhất bao nhiêu dạng?', 'Each C with four different groups has two arrangements. A glucose ring has 5 of them. At most, how many forms is that?'),
            [
              [q('32 dạng', '32 forms'), q('2 × 2 × 2 × 2 × 2 = 32.', '2 × 2 × 2 × 2 × 2 = 32.'), true],
              [q('10 dạng', '10 forms'), q('Con cộng dồn. Mỗi C mới thì số dạng thêm hai hay gấp đôi?', 'You added up. Does each new C add two, or double it?')],
              [q('25 dạng', '25 forms'), q('Con nhân 5 với 5. Mỗi C có mấy cách xếp?', 'You did 5 times 5. How many arrangements has each C?')],
              [q('7 dạng', '7 forms'), q('Con cộng 5 với 2. Vẽ thử với hai C xem có mấy dạng?', 'You added 5 and 2. Try drawing it with two C atoms.')]
            ],
            q('Trong ngần ấy dạng, cơ thể con chỉ dùng được rất ít. Dạng khác vẫn có thể ngọt mà không cho năng lượng.', 'Of all those, your body can use very few. Others may still taste sweet yet give no energy.'),
            { svg: figP6, alt: q('Một dãy năm C.', 'A row of five C atoms.') })
        ]
      },
      apply: {
        intro: q('Viên chống ói cho dì, cái bắt tay, và hình vẽ 3D.', 'Tablets for an aunt, a handshake, and drawing in 3D.'),
        questions: [
          mc('c11gu-a1', 'real-world',
            q('Dì con đang có bầu, bị ốm nghén. Cô hàng xóm đưa mấy viên chống ói còn dư: “Chị uống hồi đi xe, lành lắm.” Con làm gì?', 'Your aunt is pregnant and feels sick. A neighbour offers leftover travel-sickness tablets: “I took them on the bus. Quite harmless.” What do you do?'),
            [
              [q('Bảo dì khoan uống, hỏi bác sĩ khoa sản đã', 'Tell her to wait and ask her pregnancy doctor'), q('Thứ lành với người lớn chưa chắc lành với em bé trong bụng.', 'Safe for an adult is not always safe for an unborn baby.'), true],
              [q('Bảo dì uống nửa viên cho chắc, còn nửa để mai', 'Suggest half a tablet to be safe, and half tomorrow'), q('Nửa viên thì đã biết đó là thuốc gì chưa?', 'With half, do you know what it is?')],
              [q('Tra tên thuốc, thấy nhiều người khen thì uống', 'Look it up and take it if reviews are good'), q('Người khen có đang mang thai không?', 'Were those reviewers pregnant?')],
              [q('Kệ, chuyện người lớn', 'Leave it, that is for grown-ups'), q('Nói một câu có mất gì không?', 'What does one sentence cost?')]
            ],
            q('Dì ói tới mức không giữ được nước hay tiểu rất ít thì phải đi khám ngay. Có thuốc chống ói dùng được cho người mang thai, do bác sĩ chọn.', 'If she cannot keep water down or hardly passes urine, she must see a doctor at once. There are medicines for this in pregnancy, chosen by a doctor.'),
            { svg: figA1, alt: q('Người dì và vỉ thuốc.', 'An aunt and a pack of tablets.') }),
          mc('c11gu-a2', 'connect',
            q('Con chìa tay phải ra bắt. Bạn cũng chìa tay phải thì ôm khít, bạn chìa tay trái thì lóng ngóng. Giống điều gì trong bài?', 'You hold out your right hand. A friend’s right hand fits snugly; a left hand is clumsy. What in the lesson is this like?'),
            [
              [q('Phản ứng ra mỗi dạng một nửa', 'A reaction giving half of each'), q('Ở đó có ai chọn lựa trái phải không?', 'Is anyone choosing between left and right there?')],
              [q('Hai nhóm giống nhau trên một C', 'Two groups alike on one C'), q('Chuyện này nói về một phân tử hay hai thứ gặp nhau?', 'Is this about one molecule, or two things meeting?')],
              [q('Hai dạng cùng nhiệt độ sôi', 'Both forms boiling at one temperature'), q('Lúc đó hai dạng có khác nhau không?', 'Do the two forms differ there?')],
              [q('Cảm biến ở mũi hợp một dạng hơn dạng kia', 'A sensor in the nose suiting one form more'), q('Cả hai bên đều có chiều tay thì mới phân biệt được.', 'They can tell because both sides are handed.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tay trái vẫn cố nắm được. Nhiều phân tử lệch chiều thì gần như không bám vào nổi.', 'The picture breaks at one point: a left hand can still manage a grip. Many wrong-handed molecules can hardly hold on at all.'),
            { svg: figA2, alt: q('Hai bàn tay gần nhau.', 'Two hands near each other.') }),
          {
            id: 'c11gu-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con than: “Vẽ phân tử 3D làm gì cho mệt. Biết công thức là đủ rồi.” Con nói gì?', 'Your friend groans: “Why bother drawing molecules in 3D? The formula is enough.” What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn học sinh.', 'A student.') },
            points: [
              q('Cùng công thức vẫn có thể là hai chất.', 'One formula can be two substances.'),
              q('Cơ thể phân biệt được trái và phải.', 'The body can tell left from right.'),
              q('Nêu một ví dụ: mùi, thuốc, đôi giày.', 'Give an example: smell, medicine, shoes.')
            ],
            model: q('Tớ cũng thấy vẽ mệt. Nhưng có hai chất cùng công thức, nối y hệt, chỉ ngược nhau như tay trái tay phải, mà một thứ thơm bạc hà, một thứ mùi gia vị. Với thuốc thì khác nhau còn quan trọng hơn nữa. Cậu cứ nghĩ như đôi giày: đủ chiếc mà lộn bên thì đi không được.', 'Drawing them tires me too. But two substances can share a formula and be joined alike, just reversed like your hands, and one smells of mint while the other smells of spice. With medicine it matters even more. Think of shoes: on the wrong feet you cannot walk.'),
            explain: q('Con có thể nặn bằng đất và tăm: bốn cục màu quanh một cục giữa, rồi nặn thêm hình trong gương để so.', 'You can model it with clay and toothpicks: four coloured lumps round one, then build the mirror image and compare.')
          }
        ],
        mission: q('Tìm trong nhà năm món có trái có phải và năm món soi gương vẫn y hệt. Gợi ý: kéo, găng tay, con ốc, cái ly, cái muỗng. Thử đưa từng món ra trước gương rồi xoay món thật xem có khớp với hình không.', 'Find five things at home that have a left and a right, and five that match their mirror image. Try scissors, gloves, a screw, a glass, a spoon. Hold each to a mirror, then turn the real one and see if it can match.')
      },
      review: {
        cards: [
          { id: 'c11gu-r1', front: q('Khi nào một C có hai cách xếp?', 'When does a C have two arrangements?'), back: q('Khi gắn bốn nhóm khác hết nhau.', 'When it holds four different groups.') },
          { id: 'c11gu-r2', front: q('Hai dạng gương giống nhau ở đâu?', 'How are mirror forms alike?'), back: q('Cùng công thức, cùng cách nối, sôi cùng nhiệt độ.', 'Same formula, same joining, same boiling point.') },
          { id: 'c11gu-r3', front: q('Vì sao mũi phân biệt được?', 'Why can the nose tell?'), back: q('Vì cảm biến ở mũi cũng có chiều tay.', 'Because its sensors are handed too.') },
          { id: 'c11gu-r4', front: q('Phản ứng thường cho ra gì?', 'What does an ordinary reaction give?'), back: q('Mỗi dạng một nửa.', 'Half of each form.') },
          { id: 'c11gu-r5', front: q('Làm sao ra gần như một dạng?', 'How do you get nearly one form?'), back: q('Dùng enzyme hoặc xúc tác có chiều tay.', 'Use an enzyme or a one-handed catalyst.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
