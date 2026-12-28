/* Lesson: p10-yoyo — Yo-yo: thế năng, động năng quay, ma sát (Vật lí 10, năng lượng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-yoyo/spin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', PK = '#fca5a5', YE = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function yo(x, y, r) { return ball(x, y, r || 18, PK) + ball(x, y, 4, INK); }
  function spin(x, y, c) { return path('M' + (x - 24) + ',' + (y + 12) + ' Q' + (x - 32) + ',' + (y - 8) + ' ' + (x - 18) + ',' + (y - 22) + ' M' + (x - 28) + ',' + (y - 20) + ' L' + (x - 18) + ',' + (y - 22) + ' L' + (x - 18) + ',' + (y - 12), c || GN, 4); }
  function up(x, a, b, c) { return path('M' + x + ',' + a + ' V' + b + ' M' + (x - 7) + ',' + (b + 9) + ' L' + x + ',' + b + ' L' + (x + 7) + ',' + (b + 9), c || BL, 4); }
  function down(x, a, b, c) { return path('M' + x + ',' + a + ' V' + b + ' M' + (x - 7) + ',' + (b - 9) + ' L' + x + ',' + b + ' L' + (x + 7) + ',' + (b - 9), c || RD, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M100,18 V56', INK, 3) + yo(100, 74) + up(140, 90, 40) + sep(166) + ques(283, 84), 126);

  /* learning part 1 */
  var figHigh = centred(yo(84, 46) + path('M58,98 H140', INK, 4) + up(128, 92, 38), 101);
  var figTwo = centred(path('M100,18 V48', INK, 3) + yo(100, 66) + spin(100, 66) + down(142, 44, 90), 90);
  var figShare = centred(rect(60, 52, 86, 22, GN, 3) + rect(60, 52, 12, 22, RD, 3), 97);

  /* learning part 2 */
  var figSleep = centred(path('M100,18 V60', INK, 3) + yo(100, 76) + spin(100, 76), 105);
  var figLoop = centred(ball(100, 72, 10, GY) + path('M96,20 V56 M104,20 V56 M96,56 Q80,66 84,80 Q90,94 100,94 Q110,94 116,80 Q120,66 104,56', BL, 3.5), 100);
  var figTug = centred(path('M84,18 V56', INK, 3) + yo(84, 74) + up(128, 90, 40, GN), 99);

  /* learning part 3 */
  var figLoss = centred(path('M58,98 H146', INK, 3) + rect(64, 34, 14, 62, BL, 1) + rect(92, 50, 14, 46, BL, 1) + rect(120, 66, 14, 30, BL, 1), 98);
  var figRim = centred(ball(100, 62, 32, INK) + ball(100, 62, 22, PK) + ball(100, 62, 4, INK), 100);

  /* questions */
  var figC1 = card(ball(76, 62, 20, INK) + ball(76, 62, 13, PK) + ball(128, 62, 20, PK) + ball(128, 62, 9, INK) + sep(170) + ques(285, 84), 126);
  var figC2 = card(ball(100, 70, 10, GY) + path('M100,20 V54', BL, 4) + path('M92,58 L108,82 M108,58 L92,82', RD, 3.5) + sep(154) + ques(277, 84), 126);
  var figP1 = card(yo(80, 62) + up(120, 92, 34) + down(142, 34, 92) + sep(168) + ques(284, 84), 126);
  var figP2 = card(yo(98, 62) + ball(62, 34, 2, YE) + ball(138, 42, 2, YE) + ball(70, 94, 2, YE) + ball(136, 90, 2, YE) + sep(160) + ques(280, 84), 126);
  var figP3 = card(yo(80, 74) + path('M112,34 L124,54 L136,34 M112,58 L124,78 L136,58', RD, 5) + sep(160) + ques(280, 84), 126);
  var figP4 = card(rect(66, 50, 50, 30, '#fde68a', 3) + path('M74,48 V82 M84,48 V82 M94,48 V82 M104,48 V82 M118,66 H146', BL, 3) + sep(168) + ques(284, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(yo(76, 40, 14) + down(112, 32, 92) + path('M58,98 H140', INK, 3) + sep(160) + ques(280, 84), 126);
  var figA1 = card(ball(100, 60, 9, '#fcd9b6') + path('M100,70 V96 M100,76 L122,62', INK, 4) + path('M122,62 L142,40', INK, 2.5) + ball(142, 40, 8, PK) + sep(166) + ques(283, 84), 126);
  var figA2 = card('<path d="M58,72 V58 H76 L86,42 H116 L128,58 H144 V72 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>' + ball(78, 76, 9, GY) + ball(124, 76, 9, GY) + sep(162) + ques(281, 84), 126);
  var figA3 = card(rect(64, 34, 72, 58, '#fff', 4) + yo(100, 60, 14) + path('M74,84 H126', GY, 4) + sep(156) + ques(278, 84), 126);
  var figSummary = centred(path('M100,18 V48', INK, 3) + yo(100, 66) + spin(100, 66) + down(142, 44, 90), 90);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-yoyo',
    version: 1,
    minutes: 45,
    summary: q('Yo-yo đổi độ cao lấy chuyển động quay, rồi dùng chuyển động quay ấy cuốn dây leo lên. Ma sát lấy bớt mỗi lượt, tay người chơi bù lại.', 'A yo-yo trades height for spin, then uses the spin to wind up its string and climb. Friction takes a cut each trip and your hand pays it back.'),
    terms: [q('thế năng', 'potential energy'), q('động năng quay', 'rotational kinetic energy'), q('ma sát', 'friction'), q('moment quán tính', 'moment of inertia')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa học Thường Thức', verified: '2026-12-27', title: q('Bí ẩn yo-yo: tại sao nó quay mãi?', 'The yo-yo mystery: why does it keep spinning? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=UGOAPfCuCqo' },
      { kind: 'video', lang: 'en', source: 'InsideOut Lab', verified: '2026-12-27', title: q('Vì sao yo-yo vẫn quay ở cuối dây? (tiếng Anh)', 'Why a yo-yo keeps spinning at the end of the string'), url: 'https://www.youtube.com/watch?v=xEZeeCyomQs' }
    ],
    steps: {
      hook: {
        scenario: q('Con thả yo-yo. Nó chạy xuống hết dây rồi tự leo ngược lên tay. Dây không co giãn, bên trong cũng không có pin.', 'You let go of a yo-yo. It runs to the end of its string, then climbs back to your hand. The string does not stretch, and there is no battery inside.'),
        prompt: q('Cái gì đưa nó lên lại?', 'What takes it back up?'),
        figure: { svg: figHook, alt: q('Yo-yo leo lên.', 'A climbing yo-yo.') },
        options: [
          { text: q('Dây rút lại như thun', 'The string pulls back like elastic') },
          { text: q('Không khí đẩy từ dưới lên', 'Air pushes from below') },
          { text: q('Đà quay cuốn dây trở lại', 'Its spin winds the string on') }
        ],
        answer: 2,
        reveal: q('Đà quay. Lúc xuống, dây nhả làm yo-yo quay ngày càng nhanh. Hết dây nó vẫn quay, nên trục cuốn dây trở lại và cả yo-yo leo lên.', 'Its spin. On the way down, the unwinding string makes it spin faster and faster. At the end it is still spinning, so the axle winds the string on again and the yo-yo climbs.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-yoyo/spin-lab',
        tasks: [
          { id: 'p10yy-t1', auto: true, text: q('Mở Năng lượng ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the energy. Get 4 cases right on the first guess.') },
          { id: 'p10yy-t2', auto: true, text: q('Mở Sửa yo-yo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Tune the yo-yo. Get 4 cases right on the first guess.') },
          { id: 'p10yy-t3', auto: false, text: q('Cuốn sợi dây quanh giữa một cây bút rồi cầm hai đầu dây cho bút lăn xuống. Bút rơi nhanh hay chậm hơn lúc thả tay không? Kể rồi đánh dấu.', 'Wind a string round the middle of a pen, hold the ends and let the pen roll down. Is it faster or slower than a free drop? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đổi độ cao lấy vòng quay', 'Trading height for spin'), items: [
              { svg: figHigh, alt: q('Yo-yo ở trên cao.', 'A yo-yo up high.'), text: q('Yo-yo trong tay có **thế năng**, nhờ nó ở **trên cao**.', 'A yo-yo in your hand has **potential energy** because it is **high up**.') },
              { svg: figTwo, alt: q('Vừa xuống vừa quay.', 'Going down and spinning.'), text: q('Khi xuống, dây **nhả khỏi trục** nên yo-yo phải **quay**. Thế năng đổi thành hai phần: **đi xuống** và **quay**.', 'Going down, the string **unwinds**, so it must **spin**. Potential energy splits in two: **moving down** and **spinning**.') },
              { svg: figShare, alt: q('Phần quay lớn hơn hẳn.', 'The spin share is far larger.'), text: q('Trục nhỏ, bánh to: **phần lớn** năng lượng vào chuyện **quay**. Vì vậy nó xuống **chậm** hơn vật rơi tự do.', 'Thin axle, wide wheel: **most** energy goes into **spin**. So it descends **more slowly** than a free fall.') }
          ] },
          { type: 'check', question: mc('p10yy-c1', 'predict',
            q('Hai yo-yo nặng bằng nhau, to bằng nhau. Một cái dồn chất nặng ra vành, một cái dồn vào giữa. Thả cùng lúc, cái nào xuống chậm hơn?', 'Two yo-yos have equal weight and size. One has its heavy part at the rim, one at the centre. Dropped together, which goes down more slowly?'),
            [
              [q('Bằng nhau', 'Neither'), q('Cái nào khó làm cho quay hơn?', 'Which is harder to set spinning?')],
              [q('Cái nặng ở vành: phần quay lấy nhiều hơn', 'The rim-heavy one: spinning takes a bigger share'), q('Chất nặng ở xa trục phải chạy nhanh hơn.', 'Mass far from the axle has to move faster.'), true],
              [q('Cái nặng ở giữa', 'The centre-heavy one'), q('Chất nặng sát trục phải chạy vòng rộng hay hẹp?', 'Does mass near the axle travel a wide or a narrow circle?')],
              [q('Không cái nào xuống, vì dây quấn quanh trục đã giữ chặt nên thả tay ra thì cả hai vẫn lơ lửng tại chỗ', 'Neither moves, because the string wound on the axle holds them tight, so both just hover when you let go'), q('Con thả yo-yo ra thì nó có lơ lửng không?', 'Does a yo-yo hover when you let go?')]
            ],
            q('Người ta gọi đó là moment quán tính: cùng khối lượng, càng xa trục càng khó đổi tốc độ quay.', 'This is called moment of inertia: the same mass is harder to spin up when it sits farther from the axle.'),
            { svg: figC1, alt: q('Hai yo-yo khác chỗ nặng.', 'Two yo-yos with weight in different places.') }) },
          { type: 'chain', title: q('Ngủ và thức', 'Sleeping and waking'), items: [
              { svg: figSleep, alt: q('Quay tại chỗ ở cuối dây.', 'Spinning at the end of the string.'), text: q('Hết dây, yo-yo ngưng xuống nhưng **vẫn quay**. Quay tại chỗ như vậy gọi là **ngủ**.', 'At the end of the string it stops going down but **still spins**. Spinning there is called **sleeping**.') },
              { svg: figLoop, alt: q('Dây chỉ vòng quanh trục.', 'A string just looped on the axle.'), text: q('Yo-yo ngủ được vì dây chỉ là một **vòng lỏng** quanh trục. Trục **trượt** trong vòng dây.', 'It can sleep because the string is a **loose loop** round the axle. The axle **slips** inside it.') },
              { svg: figTug, alt: q('Giật nhẹ, yo-yo leo.', 'A tug, and it climbs.'), text: q('**Giật nhẹ**, vòng dây siết lại, **ma sát** tăng. Trục bám dây, **cuốn** dây lên, yo-yo **leo**.', '**Tug** gently: the loop tightens and **friction** grows. The axle grips, **winds** the string and the yo-yo **climbs**.') }
          ] },
          { type: 'check', question: mc('p10yy-c2', 'explain',
            q('Yo-yo rẻ tiền cột chết dây vào trục. Nó không “ngủ” được, vừa tới đáy là leo lên liền. Vì sao?', 'A cheap yo-yo has its string knotted hard to the axle. It cannot “sleep”; it climbs as soon as it hits the bottom. Why?'),
            [
              [q('Vì nó nhẹ hơn', 'Because it is lighter'), q('Nhẹ hay nặng có đổi được cách cột dây không?', 'Does weight change how the string is fixed?')],
              [q('Vì nhựa rẻ có tính đàn hồi', 'Because cheap plastic is bouncy'), q('Nó có nảy vào vật gì ở đáy không?', 'Does it bounce off anything down there?')],
              [q('Trục đang quay, dây không trượt được nên bị cuốn vào', 'The axle is spinning and the string cannot slip, so it winds on'), q('Đà quay cuốn dây theo chiều ngược lại.', 'The spin winds it the other way round.'), true],
              [q('Vì người bán đã giấu một viên pin nhỏ và động cơ trong đó để tự kéo dây lên mỗi khi thấy hết dây', 'Because the seller hid a small battery and motor inside that hauls the string in whenever it runs out'), q('Tháo yo-yo rẻ ra có thấy pin không?', 'Would you find a battery if you opened one?')]
            ],
            q('Người mới chơi nên dùng loại này. Muốn làm trò “dắt chó đi dạo” thì cần loại dây vòng.', 'It suits beginners. For the “walk the dog” trick you need the looped kind.'),
            { svg: figC2, alt: q('Dây cột chết vào trục.', 'A string knotted to an axle.') }) },
          { type: 'chain', title: q('Không có gì miễn phí', 'Nothing is free'), items: [
              { svg: figLoss, alt: q('Mỗi lượt thấp dần.', 'Lower each trip.'), text: q('**Ma sát** ở trục và **không khí** lấy bớt năng lượng. Để yên thì mỗi lượt lên **thấp hơn** một chút.', '**Friction** at the axle and **air** take some energy. Left alone, it climbs a little **lower** each time.') },
              { svg: figRim, alt: q('Vành nặng.', 'A heavy rim.'), text: q('Yo-yo thi đấu có **vành nặng** và **ổ bi** trơn. Nó cất được nhiều và mất chậm.', 'Contest yo-yos have **heavy rims** and smooth **bearings**. They store more and lose it slowly.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi trục luôn dày như nhau. Thật ra lớp dây quấn làm trục dày lên, nên lúc gần hết dây, mỗi vòng nhả ít dây hơn.', 'We treat the axle as one thickness. Really the wound string makes it thicker, so each turn lets out less as the string runs out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: năng lượng đang nằm ở độ cao, ở vòng quay, hay đã thành hơi ấm?', 'Ask: is the energy in height, in spin, or already warmth?') },
        keyPoints: [
          { svg: figTwo, alt: q('Hai phần.', 'Two shares.'), text: q('Thế năng đổi thành phần xuống và phần quay.', 'Potential energy becomes moving down and spinning.') },
          { svg: figTug, alt: q('Bám rồi leo.', 'Grip, then climb.'), text: q('Dây bám trục, đà quay cuốn yo-yo lên.', 'The string grips and spin winds it up.') },
          { svg: figLoss, alt: q('Mất dần.', 'Slowly lost.'), text: q('Ma sát lấy bớt, tay phải bù.', 'Friction takes some; the hand repays.') }
        ],
        links: [
          { lesson: 'p10-energy', note: q('Con đã biết thế năng đổi thành động năng. Yo-yo có thêm một loại động năng: động năng quay.', 'You know potential energy turns into kinetic energy. A yo-yo adds one more kind: kinetic energy of spin.') },
          { lesson: 'p10-moment', note: q('Con đã biết lực đặt xa trục thì dễ làm quay hơn. Dây kéo sát trục nên yo-yo tăng tốc quay từ từ.', 'You know a force far from the axle turns things more easily. The string pulls close to the axle, so spin builds gradually.') }
        ]
      },
      practice: {
        questions: [
          mc('p10yy-p1', 'find-error',
            q('Bạn khoe: “Yo-yo của mình xịn lắm. Thả nhẹ một lần là nó lên xuống hoài, khỏi cần tay.” Nhầm ở đâu?', 'A friend boasts, “Mine is top quality. One gentle drop and it goes up and down for ever, no hand needed.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Có thứ gì cọ vào nhau trong lúc nó chạy không?', 'Does anything rub while it runs?')],
              [q('Phải thả hai lần', 'It takes two drops'), q('Thả thêm lần nữa có hết ma sát không?', 'Does a second drop remove friction?')],
              [q('Yo-yo xịn thì nặng, mà đồ nặng rơi xuống rồi sẽ không bao giờ có cách nào đi lên lại được', 'A good yo-yo is heavy, and once a heavy thing has fallen there is no way at all for it to go back up'), q('Yo-yo nặng có leo lên được không?', 'Can a heavy yo-yo climb?')],
              [q('Mỗi vòng đều mất chút năng lượng vào ma sát, nên lên thấp dần', 'Each trip loses a little energy to friction, so it climbs less and less'), q('Bàn tay người chơi bù phần mất ấy.', 'The player’s hand makes up the loss.'), true]
            ],
            q('Để ý cổ tay người chơi: lúc yo-yo sắp lên, họ nhấc nhẹ một cái. Cái nhấc ấy là phần bù.', 'Watch a player’s wrist: as the yo-yo starts up, they lift a little. That lift pays the bill.'),
            { svg: figP1, alt: q('Yo-yo lên và xuống.', 'A yo-yo going up and down.') }),
          mc('p10yy-p2', 'what-if',
            q('Trong trạm vũ trụ, mọi thứ lơ lửng. Phi hành gia mở tay ra thật nhẹ, không ném. Yo-yo sẽ thế nào?', 'On a space station everything floats. An astronaut gently opens a hand without throwing. What does the yo-yo do?'),
            [
              [q('Xuống chậm hơn', 'Goes down slowly'), q('“Xuống” là hướng nào khi mọi thứ lơ lửng?', 'Which way is “down” when all floats?')],
              [q('Rơi nhanh hơn', 'Falls faster'), q('Có gì kéo nó ra xa tay không?', 'Does anything pull it from the hand?')],
              [q('Nằm yên cạnh bàn tay, dây không nhả', 'Stays by the hand, string still wound'), q('Không ai kéo thì không ai làm nó quay.', 'With no pull there is nothing to spin it.'), true],
              [q('Tự quay tít rồi bay vòng quanh trạm, vì trong vũ trụ thì mọi đồ chơi đều chạy mạnh hơn dưới đất', 'Whirls by itself and flies round the station, because in space every toy runs more strongly than on the ground'), q('Năng lượng ấy từ đâu ra?', 'Where would that energy come from?')]
            ],
            q('Phi hành gia vẫn chơi được: họ ném nó đi. Yo-yo chạy tới hết dây theo bất kì hướng nào.', 'Astronauts can still play: they throw it. It runs out to the end of its string in any direction.'),
            { svg: figP2, alt: q('Yo-yo giữa không gian.', 'A yo-yo in space.') }),
          mc('p10yy-p3', 'explain',
            q('Cùng một yo-yo, người giỏi ném mạnh thì nó ngủ cả phút. Con thả nhẹ thì nó ngủ vài giây. Vì sao?', 'With the same yo-yo, a skilled player throws hard and it sleeps for a minute. You just let go and it sleeps a few seconds. Why?'),
            [
              [q('Yo-yo quen chủ', 'It knows its owner'), q('Đồ vật có nhận ra ai không?', 'Do objects recognise people?')],
              [q('Cú ném thêm công, nên lúc xuống đáy nó quay nhanh hơn nhiều', 'The throw does extra work, so it reaches the bottom spinning far faster'), q('Không còn chỉ trông vào độ cao.', 'Height is no longer its sole source.'), true],
              [q('Dây của người giỏi dài hơn', 'Their string is longer'), q('Đề nói cùng một yo-yo. Dây có đổi không?', 'It is the same yo-yo. Did the string change?')],
              [q('Vì ném mạnh làm cho không khí tránh hết ra xa, nên yo-yo ngủ trong một khoảng trống không có gì cản', 'Because a hard throw drives all the air away, leaving the yo-yo asleep in an empty space with nothing to slow it'), q('Không khí có chừa chỗ trống suốt một phút không?', 'Would air leave a gap for a whole minute?')]
            ],
            q('Kỉ lục thế giới dài hơn thế rất nhiều, nhờ ổ bi và vành nặng.', 'World records run far longer still, thanks to ball bearings and heavy rims.'),
            { svg: figP3, alt: q('Yo-yo bị ném mạnh.', 'A yo-yo thrown hard.') }),
          {
            id: 'p10yy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Dây yo-yo dài 90 cm quấn quanh trục. Tính trung bình, mỗi vòng quay nhả ra 3 cm dây. Khi hết dây, yo-yo đã quay bao nhiêu vòng?', 'A yo-yo has 90 cm of string wound on its axle. On average each turn lets out 3 cm. How many turns has it made when the string runs out?'),
            figure: { svg: figP4, alt: q('Cuộn dây trên trục.', 'String wound on an axle.') },
            answer: 30, tolerance: 0, unit: q('vòng', 'turns'),
            commonErrors: [
              { value: 270, feedback: q('Con nhân. Mỗi vòng dài hơn thì số vòng phải ít đi.', 'You multiplied. Longer turns should mean fewer of them.') },
              { value: 87, feedback: q('Con trừ. Hỏi xem trong 90 cm có mấy lần 3 cm.', 'You subtracted. Ask how many lots of 3 cm fit in 90 cm.') }
            ],
            wrongFeedback: q('Một vòng nhả 3 cm. Hai vòng nhả mấy?', 'One turn lets out 3 cm. What about two?'),
            hint: q('Lấy chiều dài dây chia cho phần nhả mỗi vòng.', 'Divide the string by what each turn lets out.'),
            explain: q('Trục nhỏ nên phải quay nhiều vòng mới nhả hết. Trục càng mảnh, yo-yo quay càng nhanh.', 'A thin axle needs many turns to let it all out. The thinner the axle, the faster the spin.')
          },
          {
            id: 'p10yy-p5', type: 'order', kind: 'predict',
            prompt: q('Một lượt ném có ngủ rồi về tay: xếp thứ tự.', 'One throw with a sleep and a return: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tay ném, dây bắt đầu nhả', 'The hand throws and string starts to unwind') },
              { text: q('Xuống tới đáy, quay tít tại chỗ', 'It reaches the bottom and whirs on the spot') },
              { text: q('Giật nhẹ, vòng dây siết vào trục', 'A small tug tightens the loop on the axle') },
              { text: q('Dây cuốn lại, yo-yo leo lên', 'The string winds on and the yo-yo climbs') }
            ],
            wrongFeedback: q('Phải có dây nhả ra thì mới quay.', 'String must unwind before it spins.'),
            hint: q('Ném, ngủ, giật, leo.', 'Throw, sleep, tug, climb.'),
            explain: q('Lúc ngủ, vòng dây trượt quanh trục. Lúc leo, nó bám chặt.', 'Asleep, the loop slips on the axle. Climbing, it grips.')
          },
          mc('p10yy-p6', 'compute',
            q('Yo-yo nặng 0,06 kg được thả từ độ cao 0,8 m so với đáy. Lấy g = 10 m/s². Nó có bao nhiêu jun thế năng để đổi?', 'A 0.06 kg yo-yo is let go 0.8 m above its lowest point. Take g = 10 m/s². How many joules of potential energy can it trade?'),
            [
              [q('0,48 J', '0.48 J'), q('0,06 × 10 × 0,8.', '0.06 × 10 × 0.8.'), true],
              [q('8 J', '8 J'), q('Con quên khối lượng.', 'You left out the mass.')],
              [q('0,6 J', '0.6 J'), q('Con quên độ cao.', 'You left out the height.')],
              [q('4,8 J', '4.8 J'), q('Lệch một hàng. Nhân 0,06 với 10 trước.', 'One place out. Do 0.06 × 10 first.')]
            ],
            q('Chừng ấy chỉ đủ nhấc một trái táo lên vài chục xăng-ti-mét. Vậy mà yo-yo quay rất nhanh vì nó nhẹ.', 'That would lift an apple just a few tens of centimetres. Yet the yo-yo spins fast, as it is so light.'),
            { svg: figP6, alt: q('Yo-yo ở trên cao.', 'A yo-yo up high.') })
        ]
      },
      apply: {
        intro: q('Yo-yo giữa sân trường, xe chạy đà, và món đồ chơi “vĩnh cửu”.', 'A yo-yo in the playground, a friction car, and an “eternal” toy.'),
        questions: [
          mc('p10yy-a1', 'real-world',
            q('Giờ ra chơi, bạn con xoay yo-yo vù vù quanh đầu giữa đám đông, khoe sợi dây rất bền. Con làm gì?', 'At break, a classmate whirls a yo-yo round their head in a crowd and boasts that the string is strong. What do you do?'),
            [
              [q('Bảo mọi người lùi ra, nói bạn dừng và ra chỗ trống tập', 'Get people to step back, ask them to stop and practise in an open spot'), q('Dây đứt hay tuột là nó bay thẳng vào mặt ai đó.', 'If the string goes, it flies straight at someone.'), true],
              [q('Đứng sát vào bạn, vì vật quay vòng tròn thì ở chính giữa luôn an toàn cho nhiều người cùng đứng một lúc', 'Stand close, since the middle of a circle is always a safe spot for many people to gather in at once'), q('Đám đông có đứng hết vào giữa được không?', 'Can the whole crowd fit in the middle?')],
              [q('Thi xem ai xoay nhanh hơn', 'See who can whirl faster'), q('Nhanh hơn thì lúc tuột ra sao?', 'What if a faster one slips?')],
              [q('Thò tay chụp lấy', 'Grab it with your hand'), q('Vật cứng đang bay nhanh đập vào tay thì sao?', 'What does a fast, hard object do to a hand?')]
            ],
            q('Yo-yo cứng và nhanh, trúng mắt hay răng là hỏng. Trước khi chơi, giang tay xoay một vòng xem có đụng ai không.', 'A yo-yo is hard and fast and can ruin an eye or a tooth. Before you play, turn round with arms out to see that no one is in reach.'),
            { svg: figA1, alt: q('Xoay yo-yo quanh đầu.', 'Whirling a yo-yo overhead.') }),
          mc('p10yy-a2', 'connect',
            q('Xe đồ chơi chạy đà: con đẩy tới vài cái, bên trong có bánh nặng quay vù vù. Thả tay ra, xe tự chạy một đoạn. Giống điều gì trong bài?', 'A friction toy car: you push it a few times and a heavy wheel inside whirs. Let go and the car runs on by itself. What in the lesson is this like?'),
            [
              [q('Dây phải trượt được quanh trục', 'A string that must slip on its axle'), q('Trong xe có vòng dây nào không?', 'Is there a loop in the car?')],
              [q('Càng lên càng thấp dần', 'Climbing less each time'), q('Xe có đi lên đi xuống không?', 'Does the car go up and down?')],
              [q('Trục nhỏ thì nhiều vòng', 'A thin axle means many turns'), q('Ví dụ có nói tới bề dày của trục không?', 'Is the axle’s thickness part of the story?')],
              [q('Sức đẩy được cất vào một vật quay, lát sau lấy ra dùng', 'A push is saved in something that turns, and drawn on later'), q('Bánh nặng giữ hộ năng lượng.', 'The heavy wheel keeps the energy for you.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xe trả năng lượng để chạy ngang. Yo-yo trả nó để đi lên.', 'The picture breaks at one point: the car spends it on rolling along. The yo-yo spends it on going up.'),
            { svg: figA2, alt: q('Xe đồ chơi chạy đà.', 'A friction toy car.') }),
          {
            id: 'p10yy-a3', type: 'open', kind: 'explain',
            prompt: q('Một trang mạng rao: “Yo-yo vĩnh cửu, không pin, không cần tay, thả một lần chạy cả năm. Giá hai triệu.” Em con đòi mua. Con giải thích sao?', 'A website says, “Eternal yo-yo: no battery, no hands, one drop runs all year. Two million dong.” Your sibling wants it. How do you explain?'),
            figure: { svg: figA3, alt: q('Tờ rao yo-yo.', 'An advert for a yo-yo.') },
            points: [
              q('Nói năng lượng từ đâu: chỉ có độ cao lúc thả và sức ném của tay.', 'Where its energy comes from: the height at the drop and your throw.'),
              q('Nói vì sao cạn: dây cọ trục và không khí cản, mỗi lượt mất một ít.', 'Why it runs out: string rubs axle, air drags, each trip loses some.'),
              q('Khuyên: không mua, đừng đưa tiền trước; thích thì mua loại thường.', 'Advice: do not buy or pay up front; get an ordinary one instead.')
            ],
            model: q('Không có đâu em. Yo-yo chỉ có phần năng lượng lúc mình giơ lên và ném xuống. Dây cọ vô trục, không khí cản, mỗi lượt mất một chút nên nó phải ngưng. Muốn chạy cả năm thì phải có ai thêm vô hoài. Người ta nói quá để lấy tiền thôi. Mua cái thường, mình tập chung nha.', 'There is no such thing. A yo-yo has just the energy you give by lifting and throwing it. The string rubs the axle and air drags, so each trip loses a bit and it has to stop. To run all year, someone must keep adding more. They exaggerate to get your money. Let us buy an ordinary one and practise together.'),
            explain: q('Mọi “máy chạy mãi” đều vướng đúng chỗ này. Hỏi một câu là lộ: năng lượng mới ở đâu tới?', 'Every “machine that runs for ever” trips here. One question exposes it: where does the new energy come from?')
          }
        ],
        mission: q('Làm yo-yo từ hai nắp chai nhựa giống nhau, một khúc bút chì ngắn và sợi chỉ. Một cái dán bốn đồng xu nhỏ ở giữa, một cái dán bốn đồng xu quanh vành. Đoán trước: cái nào xuống chậm hơn? Đừng để em nhỏ cầm đồng xu.', 'Make yo-yos from two matching bottle caps, a short bit of pencil and thread. Tape four small coins at the centre of one and four round the rim of the other. Guess first: which goes down more slowly? Keep coins away from little ones.')
      },
      review: {
        cards: [
          { id: 'p10yy-r1', front: q('Ở trên cao, yo-yo có năng lượng gì?', 'What energy does a raised yo-yo have?'), back: q('Thế năng.', 'Potential energy.') },
          { id: 'p10yy-r2', front: q('Khi xuống, nó đổi thành gì?', 'What does it become on the way down?'), back: q('Chuyển động xuống và chuyển động quay.', 'Motion down and spin.') },
          { id: 'p10yy-r3', front: q('“Ngủ” là gì?', 'What is “sleeping”?'), back: q('Quay tại chỗ ở cuối dây.', 'Spinning at the end of the string.') },
          { id: 'p10yy-r4', front: q('Giật nhẹ để làm gì?', 'What does a tug do?'), back: q('Cho vòng dây siết vào trục.', 'It tightens the loop on the axle.') },
          { id: 'p10yy-r5', front: q('Vì sao phải nhấc tay?', 'Why must the hand lift?'), back: q('Để bù phần ma sát lấy mất.', 'To repay what friction takes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
