/* Lesson: p10-boomerang — Boomerang: lực nâng lệch, momen, tiến động (Vật lí 10, chuyển động tròn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-boomerang/throw-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', WD = '#d97706';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function vee(x, y) { return path('M' + (x + 26) + ',' + (y - 32) + ' Q' + (x - 22) + ',' + y + ' ' + (x + 26) + ',' + (y + 32), INK, 15) + path('M' + (x + 25) + ',' + (y - 31) + ' Q' + (x - 22) + ',' + y + ' ' + (x + 25) + ',' + (y + 31), '#fbbf24', 9); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(66, 78, 9, SK) + path('M66,88 V106', INK, 5) + path('M80,70 Q104,10 142,34 Q164,66 118,82 Q100,86 86,84 M94,76 L85,84 L95,91', GN, 4) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWing = centred('<path d="M58,70 Q74,40 104,46 Q136,54 152,70 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + path('M104,38 V16 M97,23 L104,15 L111,23', GN, 4.5) + path('M56,92 H150', '#38bdf8', 4), 96);
  var figAdd = centred(vee(74, 64) + path('M108,32 H156 M148,25 L157,32 L148,39', GN, 5) + path('M108,96 H124 M118,90 L125,96 L118,102', RD, 5), 86);
  var figTilt = centred(path('M80,20 V106', '#fbbf24', 10) + path('M136,34 H94 M102,26 L93,34 L102,42', GN, 6) + path('M112,92 H94 M100,86 L93,92 L100,98', GN, 3), 93);

  /* learning part 2 */
  var figTurn = centred(ball(104, 64, 30, '#fde68a') + path('M90,64 Q104,46 118,64 M112,56 L119,65 L108,67', INK, 4) + path('M140,30 Q160,64 140,98 M152,92 L139,99 L140,84', OR, 4), 87);
  var figLoop = centred(path('M66,96 Q60,24 108,22 Q152,28 146,70 Q136,102 84,98 M94,90 L82,98 L94,106', GN, 4.5), 94);
  var figFlat = centred(path('M62,24 L74,56', '#fbbf24', 9) + path('M96,52 L118,72', '#fbbf24', 9) + path('M124,92 H156', '#fbbf24', 9), 91);

  /* learning part 3 */
  var figHunt = centred(path('M58,88 Q104,42 152,60', INK, 15) + path('M59,87 Q104,42 151,60', WD, 9), 95);
  var figHeli = centred(path('M56,30 H152', INK, 5) + path('M104,30 V48', INK, 4) + '<path d="M70,70 Q76,46 108,48 Q132,50 134,68 L156,64 V72 L132,82 Q100,96 70,70 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>', 95);

  /* questions */
  var figC1 = card(ball(96, 64, 32, '#fde68a') + path('M150,38 H122 M130,30 L121,38 L130,46', GN, 5) + sep(168) + ques(284, 84), 126);
  var figC2 = card(vee(76, 64) + path('M140,50 V78 M126,64 H154', GY, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(vee(70, 64) + path('M156,46 H122 M130,39 L121,46 L130,53 M156,80 H122 M130,73 L121,80 L130,87', '#38bdf8', 4) + sep(174) + ques(287, 84), 126);
  var figP2 = card(ball(104, 64, 40, '#cbd5e1') + ball(90, 52, 7, GY) + ball(118, 76, 9, GY) + ball(114, 44, 4, GY) + sep(166) + ques(283, 84), 126);
  var figP3 = card('<path d="M56,78 Q66,50 96,54 Q134,62 154,78 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(vee(82, 64) + sep(158) + ques(279, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<circle cx="104" cy="64" r="40" fill="none" stroke="' + GN + '" stroke-width="4"/>' + path('M104,64 H142', INK, 3) + ball(104, 64, 3, INK) + sep(166) + ques(283, 84), 126);
  var figA1 = card(rect(56, 30, 60, 60, '#fef3c7') + rect(66, 42, 12, 12, '#93c5fd') + rect(92, 42, 12, 12, '#93c5fd') + rect(80, 68, 14, 22, '#92400e') + ball(132, 74, 7, SK) + ball(150, 74, 7, SK) + path('M132,82 V98 M150,82 V98', INK, 4) + sep(174) + ques(287, 84), 126);
  var figA2 = card(path('M56,104 H152', INK, 4) + '<path d="M84,34 Q108,28 116,64 Q118,96 100,102 Q78,100 74,68 Q72,40 84,34 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + sep(168) + ques(284, 84), 126);
  var figA3 = card(vee(72, 60) + path('M118,96 V80 M128,96 V72 M138,96 V80 M148,96 V74', '#65a30d', 4) + sep(170) + ques(285, 84), 126);
  var figSummary = centred(vee(74, 64) + path('M108,32 H156 M148,25 L157,32 L148,39', GN, 5) + path('M108,96 H124 M118,90 L125,96 L118,102', RD, 5), 86);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-boomerang',
    version: 1,
    minutes: 45,
    summary: q('Boomerang vừa bay vừa xoay nên cánh trên gặp gió nhanh hơn cánh dưới và bị đẩy mạnh hơn. Vì đang xoay, nó không lật mà bẻ hướng dần thành vòng.', 'A boomerang flies and spins, so its upper arm meets faster air and is pushed harder. Spinning, it does not flip but slowly turns into a loop.'),
    terms: [q('boomerang', 'boomerang'), q('lực nâng', 'lift'), q('momen lực', 'torque'), q('tiến động', 'precession')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TẠI SAO ZẬY', verified: '2026-12-27', title: q('Vì sao boomerang ném đi quay về được?', 'Why does a thrown boomerang come back? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Rv2BVU-x6ig' },
      { kind: 'video', lang: 'en', source: 'Veritasium', verified: '2026-12-27', title: q('Boomerang hoạt động thế nào? (tiếng Anh)', 'How Does A Boomerang Work?'), url: 'https://www.youtube.com/watch?v=ADJKsLEAOHo' }
    ],
    steps: {
      hook: {
        scenario: q('Con ném một thanh gỗ cong ra xa. Nó lượn một vòng lớn trên bãi cỏ rồi nhẹ nhàng trở lại ngay chỗ con đứng.', 'You throw a bent piece of wood far out. It sweeps a big loop over the grass and comes gently back to where you stand.'),
        prompt: q('Điều gì kéo nó trở lại?', 'What brings it back?'),
        figure: { svg: figHook, alt: q('Đường bay vòng về chỗ người ném.', 'A path looping back to the thrower.') },
        options: [
          { text: q('Gió thổi nó ngược về', 'Wind blows it back') },
          { text: q('Hình cong nên bay cong', 'It is bent, so it flies bent') },
          { text: q('Hai cánh bị không khí đẩy không đều', 'Air pushes the two arms unequally') }
        ],
        answer: 2,
        reveal: q('Boomerang được ném gần như đứng, vừa bay vừa xoay. Cánh ở trên quay cùng chiều bay nên gặp gió nhanh, bị đẩy mạnh. Cánh ở dưới quay ngược lại nên bị đẩy yếu. Vật đang xoay mà bị đẩy lệch thì không lật, nó bẻ hướng. Hướng bẻ đều từng chút tạo thành một vòng.', 'A boomerang is thrown almost upright, flying and spinning. The upper arm swings with the flight, meets fast air and is pushed hard. The lower arm swings against it and is pushed weakly. A spinning thing pushed unevenly does not flip; it turns. Turning bit by bit makes a loop.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-boomerang/throw-lab',
        tasks: [
          { id: 'p10bo-t1', auto: true, text: q('Mở Chỗ này nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is this part fast or slow. Get 4 cases right on the first guess.') },
          { id: 'p10bo-t2', auto: true, text: q('Mở Ném vậy thì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this throw do. Get 4 cases right on the first guess.') },
          { id: 'p10bo-t3', auto: false, text: q('Quay một đồng xu đứng trên bàn, nhìn lúc nó sắp ngã. Trục của nó đảo ra sao? Kể rồi đánh dấu.', 'Spin a coin upright on a table and watch as it is about to fall. How does it wobble round? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai cánh, hai tốc độ', 'Two arms, two speeds'), items: [
              { svg: figWing, alt: q('Mặt cắt cánh cong, mũi tên đẩy.', 'A curved wing slice with a push arrow.'), text: q('Mỗi cánh có **mặt cong** như cánh máy bay, nên không khí **đẩy nó về một phía**.', 'Each arm has a **curved face** like a plane wing, so air **pushes it to one side**.') },
              { svg: figAdd, alt: q('Cánh trên có mũi tên dài, cánh dưới mũi tên ngắn.', 'A long arrow on the upper arm, a short one below.'), text: q('Cánh **trên** đi cùng chiều bay: hai tốc độ **cộng lại**. Cánh **dưới** thì **trừ bớt**.', 'The **upper** arm moves with the flight: the speeds **add**. For the **lower** arm they **subtract**.') },
              { svg: figTilt, alt: q('Lực đẩy trên mạnh, dưới yếu.', 'A strong push above, a weak one below.'), text: q('Gió nhanh thì **đẩy mạnh**. Trên mạnh, dưới yếu, thành một **momen** muốn lật nó.', 'Fast air **pushes harder**. Strong above and weak below make a **torque** that tries to flip it.') }
          ] },
          { type: 'check', question: mc('p10bo-c1', 'predict',
            q('Một tấm bìa đứng yên bị đẩy ở mép trên thì lật ngang. Boomerang đang xoay tít cũng bị đẩy mạnh ở phía trên. Nó sẽ ra sao?', 'A still piece of card pushed near its top edge flips over. A boomerang, spinning fast, is also pushed hard near its top. What does it do?'),
            [
              [q('Lật ngang y như tấm bìa', 'It flips just like the card'), q('Con quay đang xoay bị đẩy có ngã ngay không?', 'Does a spinning top fall at once when pushed?')],
              [q('Bẻ hướng bay dần sang một bên', 'It gradually turns its heading to one side'), q('Vật xoay nhanh phản ứng lệch đi so với chỗ bị đẩy.', 'A fast spinner answers at right angles to the push.'), true],
              [q('Dừng xoay ngay lập tức', 'It stops spinning at once'), q('Lực đẩy ngang có cản vòng xoay không?', 'Does a sideways push brake the spin?')],
              [q('Nó quay lại nhìn xem ai vừa đẩy mình, rồi bay về mách với người ném là có kẻ chơi xấu trên không trung', 'It turns to see who pushed it, then flies back to tell the thrower that somebody up there is not playing fair'), q('Boomerang có mắt không?', 'Does a boomerang have eyes?')]
            ],
            q('Hiện tượng này gọi là tiến động. Con quay sắp đổ cũng đảo vòng vòng vì lí do đó.', 'This is called precession. A leaning top circles round for the same reason.'),
            { svg: figC1, alt: q('Đĩa đang xoay bị đẩy ở phía trên.', 'A spinning disc pushed near the top.') }) },
          { type: 'chain', title: q('Từ đẩy lệch thành một vòng', 'From uneven push to a loop'), items: [
              { svg: figTurn, alt: q('Đĩa xoay, mũi tên bẻ hướng.', 'A spinning disc with a turning arrow.'), text: q('Vì đang **xoay nhanh**, nó không lật mà **trục xoay đổi hướng**: đó là **tiến động**.', 'As it **spins fast**, it does not flip; its **axis turns** instead: this is **precession**.') },
              { svg: figLoop, alt: q('Đường bay khép thành vòng.', 'A flight path closing into a loop.'), text: q('Hướng bay **bẻ theo** từng chút. Bẻ đủ một vòng thì về **gần chỗ ném**.', 'The heading **turns with it** bit by bit. After a full circle it is **near the thrower**.') },
              { svg: figFlat, alt: q('Boomerang từ đứng chuyển sang nằm ngang.', 'It goes from upright to flat.'), text: q('Dọc đường nó **ngả dần thành nằm ngang**, nên lúc về **lơ lửng**, rơi chậm.', 'On the way it **slowly lies flat**, so near the end it **hovers** and sinks slowly.') }
          ] },
          { type: 'check', question: mc('p10bo-c2', 'explain',
            q('Người thuận tay trái ném boomerang của người thuận tay phải thì nó hiếm khi về. Vì sao?', 'A left-hander throws a right-hander’s boomerang and it seldom returns. Why?'),
            [
              [q('Tay trái yếu hơn', 'The left hand is weaker'), q('Người thuận tay trái thì tay nào khoẻ?', 'Which hand is stronger in a left-hander?')],
              [q('Gió luôn thổi từ bên phải', 'Wind always blows from the right'), q('Gió có biết con cầm tay nào không?', 'Does wind know which hand you use?')],
              [q('Tay trái làm nó xoay ngược, cạnh mỏng lại đi trước cạnh dày', 'The left hand spins it the other way, so the thin edge leads the thick one'), q('Cánh được làm cho đúng một chiều xoay.', 'The wings are made for one direction of spin.'), true],
              [q('Boomerang chỉ nhận chủ cũ, gặp người lạ cầm thì nó giận dỗi bay thẳng một mạch rồi trốn trong bụi cây', 'A boomerang knows its owner, so when a stranger holds it, it sulks, flies straight off and hides in a bush'), q('Khúc gỗ có biết ai là chủ không?', 'Does wood know its owner?')]
            ],
            q('Vì vậy có loại riêng cho tay trái, giống như ảnh trong gương của loại kia.', 'So there are left-handed ones, like a mirror image of the others.'),
            { svg: figC2, alt: q('Boomerang và dấu cộng.', 'A boomerang and a cross mark.') }) },
          { type: 'chain', title: q('Họ hàng của boomerang', 'Relatives of the boomerang'), items: [
              { svg: figHunt, alt: q('Gậy săn gần thẳng.', 'A nearly straight hunting stick.'), text: q('Người bản địa Úc còn có **gậy săn** nặng, gần thẳng, **bay xa** và **không quay về**.', 'Aboriginal Australians also have heavy, nearly straight **hunting sticks** that **fly far** and **do not return**.') },
              { svg: figHeli, alt: q('Chiếc trực thăng.', 'A helicopter.'), text: q('**Trực thăng** bay tới cũng có cánh **nhanh**, cánh **chậm**, nên cánh phải **đổi góc** liên tục.', 'A **helicopter** flying forward also has a **fast** and a **slow** side, so its blades keep **changing angle**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ nhìn hai đầu cánh và coi vòng bay là tròn. Thật ra lực đổi dọc theo cánh, trọng lực và gió cũng làm đường bay méo đi.', 'We look at the two tips and call the path a circle. In fact force varies along each arm, and gravity and wind bend the path.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phần nào gặp gió nhanh hơn? Vật có đang xoay không?', 'Ask: which part meets faster air? Is the thing spinning?') },
        keyPoints: [
          { svg: figAdd, alt: q('Cánh nhanh, cánh chậm.', 'Fast arm, slow arm.'), text: q('Tốc độ bay cộng hoặc trừ tốc độ xoay.', 'Flight speed plus or minus spin speed.') },
          { svg: figTilt, alt: q('Đẩy lệch.', 'Uneven push.'), text: q('Cánh nhanh bị đẩy mạnh hơn.', 'The fast arm is pushed harder.') },
          { svg: figTurn, alt: q('Rẽ chứ không lật.', 'Turn, not flip.'), text: q('Vật xoay đổi hướng trục: tiến động.', 'A spinner turns its axis: precession.') }
        ],
        links: [
          { lesson: 'p10-gyro', note: q('Con đã thấy bánh xe đang quay khó lật và hay đảo trục. Boomerang dùng đúng tính ấy để rẽ.', 'You saw that a spinning wheel resists tipping and swings its axis. A boomerang uses this to turn.') },
          { lesson: 'p10-lift', note: q('Lực nâng ở cánh máy bay hướng lên. Ném boomerang đứng thì cũng lực ấy, nhưng hướng sang ngang.', 'On a plane wing, lift points up. With an upright boomerang it is the same force, pointing sideways.') }
        ]
      },
      practice: {
        questions: [
          mc('p10bo-p1', 'find-error',
            q('Bạn nói: “Boomerang quay về được là nhờ gió thổi ngược đẩy nó lại.” Nhầm ở đâu?', 'A friend says, “A boomerang returns because a headwind pushes it back.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Trong nhà thi đấu đóng kín có gió không?', 'Is there wind in a closed sports hall?')],
              [q('Phải nói là gió thổi từ dưới lên', 'It should say wind blowing upwards'), q('Gió từ dưới lên thì nó về hay chỉ bay cao?', 'Would upward wind bring it back or just lift it?')],
              [q('Phải nói là nhờ sợi dây vô hình cột ở cổ tay người ném, càng ném xa thì dây càng kéo về mạnh hơn', 'It should say an invisible string tied to the thrower’s wrist, which pulls harder the farther it is thrown'), q('Có ai thấy sợi dây đó chưa?', 'Has anyone seen that string?')],
              [q('Trong nhà lặng gió nó vẫn về; nhờ cánh và vòng xoay', 'It returns indoors with no wind too; wings and spin do it'), q('Gió mạnh còn làm nó lạc đường.', 'Strong wind even spoils the path.'), true]
            ],
            q('Người chơi giỏi canh góc ném lệch gió một chút, nhưng gió chỉ là thứ phải bù trừ.', 'Good throwers aim a little off the wind, but wind is just something to allow for.'),
            { svg: figP1, alt: q('Boomerang và mũi tên gió.', 'A boomerang and arrows of wind.') }),
          mc('p10bo-p2', 'what-if',
            q('Phi hành gia ném boomerang trên Mặt Trăng, nơi không có không khí. Chuyện gì xảy ra?', 'An astronaut throws a boomerang on the Moon, where there is no air. What happens?'),
            [
              [q('Nó về nhanh hơn', 'It returns faster'), q('Cái gì đẩy cánh ở nơi không có không khí?', 'What pushes the wings with no air?')],
              [q('Nó bay vòng quanh Mặt Trăng', 'It orbits the Moon'), q('Tay người ném được nhanh cỡ đó không?', 'Can an arm throw that fast?')],
              [q('Nó vẫn xoay nhưng bay theo đường cong rồi rơi, như hòn đá', 'It keeps spinning but arcs and falls like a stone'), q('Không có không khí thì cánh vô dụng.', 'With no air the wings are useless.'), true],
              [q('Nó lơ lửng giữa trời đợi phi hành gia bấm nút gọi, rồi mới chịu lấy hành lí và lên đường về nhà', 'It hangs in the sky waiting for the astronaut to press a call button, then packs its bags and sets off for home'), q('Có lực nào giữ nó lơ lửng không?', 'Is there a force to hold it up?')]
            ],
            q('Trong trạm vũ trụ có không khí nên khác hẳn: ở đó người ta ném boomerang giấy và nó vẫn vòng về.', 'Inside a space station there is air, so it differs: paper boomerangs thrown there do circle back.'),
            { svg: figP2, alt: q('Mặt Trăng.', 'The Moon.') }),
          mc('p10bo-p3', 'explain',
            q('Cầm boomerang gỗ thật, con thấy mỗi cánh một mặt cong phồng, một mặt gần phẳng. Làm vậy để làm gì?', 'On a real wooden boomerang each arm has one bulging face and one nearly flat face. What is that for?'),
            [
              [q('Để cầm cho êm tay', 'To feel nice in the hand'), q('Tay con cầm có một đầu, sao cả hai cánh đều vậy?', 'You hold one end; why are both arms shaped so?')],
              [q('Để không khí đẩy nó về phía mặt cong, như cánh máy bay', 'So air pushes it towards the bulging face, like a plane wing'), q('Không khí bị hắt sang bên kia thì cánh bị đẩy sang bên này.', 'Air is thrown one way, the wing the other.'), true],
              [q('Để tiết kiệm gỗ', 'To save wood'), q('Gỗ bớt đi có đáng bao nhiêu?', 'How much wood would that save?')],
              [q('Để dễ sơn', 'To paint it easily'), q('Hai mặt phẳng có dễ sơn hơn không?', 'Would two flat faces be easier?')]
            ],
            q('Ném đứng nên cú đẩy này hướng sang ngang, không phải lên trên.', 'As it is thrown upright, this push goes sideways, not up.'),
            { svg: figP3, alt: q('Mặt cắt một cánh.', 'A slice through one arm.') }),
          {
            id: 'p10bo-p4', type: 'numeric', kind: 'compute',
            prompt: q('Boomerang bay 25 m/s. Vòng xoay làm đầu cánh trên nhanh thêm 15 m/s, đầu cánh dưới chậm đi 15 m/s. Lực không khí tỉ lệ với bình phương tốc độ. Lực ở đầu trên gấp mấy lần đầu dưới?', 'A boomerang flies at 25 m/s. Spin makes the upper tip 15 m/s faster and the lower tip 15 m/s slower. Air force goes as the square of speed. How many times greater is it at the upper tip than at the lower?'),
            figure: { svg: figP4, alt: q('Boomerang đứng, có hai đầu cánh.', 'An upright boomerang with two tips.') },
            answer: 16, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 4, feedback: q('Đó là tỉ số tốc độ. Lực theo bình phương thì sao?', 'That is the ratio of speeds. What of the square?') },
              { value: 1.6, feedback: q('Con so đầu trên với thân. Đề hỏi so với đầu nào?', 'You compared the tip with the body. Which part is asked for?') }
            ],
            wrongFeedback: q('Tính tốc độ từng đầu cánh trước.', 'Find the speed of each tip first.'),
            hint: q('40 và 10. Chia rồi bình phương.', '40 and 10. Divide, then square.'),
            explain: q('Chênh lệch lớn vậy nên cú bẻ hướng rất rõ. Trên cả cánh thì trung bình nhỏ hơn, vì gần tâm xoay chậm.', 'Such a gap gives a clear turning effect. Averaged over the arm it is smaller, as parts near the centre spin slowly.')
          },
          {
            id: 'p10bo-p5', type: 'order', kind: 'predict',
            prompt: q('Vì sao boomerang vòng về: xếp thứ tự.', 'Why a boomerang curves back: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tay ném cho nó vừa bay vừa xoay', 'The hand sends it flying and spinning') },
              { text: q('Cánh trên gặp gió nhanh hơn cánh dưới', 'The upper arm meets faster air than the lower') },
              { text: q('Cánh trên bị đẩy ngang mạnh hơn', 'The upper arm is pushed sideways harder') },
              { text: q('Hướng bay bẻ dần thành một vòng', 'The heading bends little by little into a loop') }
            ],
            wrongFeedback: q('Phải xoay thì mới có cánh nhanh, cánh chậm.', 'There is no fast and slow arm without spin.'),
            hint: q('Ném, chênh tốc độ, chênh lực, bẻ hướng.', 'Throw, speed gap, force gap, turn.'),
            explain: q('Thiếu một mắt xích là hỏng: không xoay, không cánh cong hay không có không khí đều không về.', 'Break one link and it fails: no spin, no curved wings or no air, and it will not return.')
          },
          mc('p10bo-p6', 'compute',
            q('Boomerang bay một vòng tròn bán kính 12 m, tốc độ trung bình 9 m/s. Lấy π ≈ 3. Bao lâu thì về tới tay?', 'A boomerang flies one circle of radius 12 m at an average of 9 m/s. Take π ≈ 3. How long until it is back in the hand?'),
            [
              [q('8 giây', '8 seconds'), q('Chu vi 72 m chia cho 9.', 'A circumference of 72 m, divided by 9.'), true],
              [q('4 giây', '4 seconds'), q('Đó mới là nửa vòng.', 'That is just half the circle.')],
              [q('48 giây', '48 seconds'), q('Con tính diện tích. Nó đi theo đường nào?', 'You used area. Which line does it follow?')],
              [q('72 giây', '72 seconds'), q('Đó là số mét. Còn tốc độ thì sao?', 'That is the metres. What of the speed?')]
            ],
            q('Đường bay thật không tròn hẳn và chậm dần, nên người chơi có cảm giác nó lơ lửng lúc gần về.', 'The real path is not quite round and slows down, so it seems to hover near the end.'),
            { svg: figP6, alt: q('Vòng tròn có bán kính.', 'A circle with its radius.') })
        ]
      },
      apply: {
        intro: q('Sân trường đông, đồng xu trên bàn, và người bạn thuận tay trái.', 'A busy school yard, a coin on a table, and a left-handed friend.'),
        questions: [
          mc('p10bo-a1', 'real-world',
            q('Giờ ra chơi, bạn định ném boomerang gỗ giữa sân trường đông người. Con nói gì?', 'At break a friend is about to throw a wooden boomerang in the crowded school yard. What do you say?'),
            [
              [q('Đừng ném ở đây; ra bãi trống rộng, không có ai trong tầm bay', 'Not here; go to a wide empty field with nobody in range'), q('Nó bay vòng, trúng cả người đứng sau lưng.', 'It curves, and can hit people behind you.'), true],
              [q('Cứ ném, nhưng hô to “tránh ra” trước khi ném ba giây để ai cũng kịp nhìn lên và né sang một bên', 'Go ahead, but shout “look out” three seconds before so that everyone has time to look up and step aside'), q('Mấy em nhỏ có né kịp không?', 'Can small children dodge in time?')],
              [q('Ném nhẹ thôi', 'Just throw softly'), q('Ném nhẹ thì con có chắc nó rơi ở đâu không?', 'Do you know where a soft throw lands?')],
              [q('Ném lên cao cho an toàn', 'Throw it high to be safe'), q('Lên cao rồi nó rơi xuống chỗ nào?', 'And where does it come down?')]
            ],
            q('Lúc nó về, đừng đưa một tay ra chụp: kẹp giữa hai lòng bàn tay ngang bụng. Bay quá nhanh hay trên đầu thì né.', 'When it returns, do not grab with one hand: clap it between two palms at belly height. Too fast or overhead, step away.'),
            { svg: figA1, alt: q('Trường học và học sinh.', 'A school and pupils.') }),
          mc('p10bo-a2', 'connect',
            q('Lăn đồng xu trên bàn. Khi hơi nghiêng sang trái, nó không đổ ngay mà chạy vòng về bên trái. Giống điều gì trong bài?', 'Roll a coin on a table. When it leans a little left, it does not drop at once but curves left. What in the lesson is this like?'),
            [
              [q('Gậy săn bay thẳng', 'A hunting stick flying straight'), q('Đồng xu có chạy thẳng không?', 'Does the coin run straight?')],
              [q('Cánh dưới bay chậm hơn', 'The lower arm being slower'), q('Con đang nhìn tốc độ hay nhìn hướng đi?', 'Are you looking at speed or at direction?')],
              [q('Mặt cánh cong phồng', 'The bulging face of an arm'), q('Đồng xu có cánh không?', 'Does a coin have wings?')],
              [q('Vật đang xoay bị một lực làm nghiêng thì rẽ hướng thay vì lật', 'A spinning thing that a force would tip over changes heading instead'), q('Hết xoay là cả hai cùng đổ.', 'Once the spin is gone, both fall.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lực làm đồng xu nghiêng là trọng lực và mặt bàn, còn boomerang thì bị không khí đẩy.', 'The picture breaks at one point: a coin is tipped by gravity and the table, a boomerang by the air.'),
            { svg: figA2, alt: q('Đồng xu nghiêng đang lăn.', 'A leaning coin rolling.') }),
          {
            id: 'p10bo-a3', type: 'open', kind: 'explain',
            prompt: q('Người bạn thuận tay trái nhờ con chọn boomerang đầu tiên và chỉ cách tập ở công viên. Con dặn gì?', 'A left-handed friend asks you to pick a first boomerang and explain how to practise in the park. What do you say?'),
            figure: { svg: figA3, alt: q('Boomerang và bãi cỏ.', 'A boomerang and grass.') },
            points: [
              q('Chọn: loại dành cho tay trái, nhẹ, mềm như xốp hay nhựa dẻo.', 'Choose: a left-handed one, light and soft, foam or bendy plastic.'),
              q('Ném: cầm gần đứng, giật cổ tay cho xoay, đừng ném nằm như đĩa.', 'Throw: hold it nearly upright, flick for spin, not flat like a disc.'),
              q('Chỗ: bãi trống, gió nhẹ, xa người, xe, cửa kính; có người lớn.', 'Place: empty field, light wind, far from people, cars, glass; an adult near.')
            ],
            model: q('Con chọn loại dành cho tay trái, nhẹ, bằng xốp, lỡ trúng ai cũng đỡ đau. Con chỉ bạn cầm gần như đứng, ném ngang tầm mắt và giật cổ tay cho xoay. Ném nằm như đĩa thì nó vọt lên cao rồi rơi xuống rất mạnh. Tụi con ra bãi cỏ trống lúc gió nhẹ, có người lớn đi cùng.', 'I pick a light foam one made for left hands, so that it hurts less if it hits someone. I show my friend how to hold it almost upright, throw at eye level and flick the wrist. Thrown flat like a disc, it shoots up and comes down hard. We go to an empty field in light wind, with an adult.'),
            explain: q('Vài chục lần đầu hụt là chuyện thường. Mỗi lần chỉ đổi một thứ, như độ nghiêng hay độ xoay, để biết cái nào có tác dụng.', 'Missing the first few dozen is normal. Change one thing at a time, tilt or spin, to learn what matters.')
          }
        ],
        mission: q('Cắt bìa cứng thành ba dải dài bằng nhau, ghép thành hình ba cánh, bấm ở giữa. Uốn nhẹ các đầu cánh lên. Ném đứng trong phòng rộng, giật cho xoay. Đoán trước: nó vòng về bên nào? Đừng nhắm vào mặt ai.', 'Cut three equal strips of stiff card, join them as a three-armed star and staple the middle. Bend the tips up slightly. Throw it upright in a large room with a flick. Guess first: which way will it curve? Never aim at a face.')
      },
      review: {
        cards: [
          { id: 'p10bo-r1', front: q('Vì sao cánh trên bị đẩy mạnh hơn?', 'Why is the upper arm pushed harder?'), back: q('Tốc độ bay và xoay cộng lại.', 'Flight and spin speeds add.') },
          { id: 'p10bo-r2', front: q('Vì sao boomerang không lật?', 'Why does it not flip?'), back: q('Nó đang xoay nhanh, nên bẻ hướng.', 'It is spinning fast, so it turns.') },
          { id: 'p10bo-r3', front: q('Tiến động là gì?', 'What is precession?'), back: q('Trục của vật xoay đổi hướng khi bị đẩy.', 'A spinner’s axis turning when pushed.') },
          { id: 'p10bo-r4', front: q('Trên Mặt Trăng nó có về không?', 'Does it return on the Moon?'), back: q('Không, vì không có không khí.', 'No, there is no air.') },
          { id: 'p10bo-r5', front: q('Ném ở đâu?', 'Where should you throw it?'), back: q('Bãi trống rộng, không có người.', 'A wide empty field with nobody near.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
