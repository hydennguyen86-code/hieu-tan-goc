/* Lesson: b11-bruise — Vết bầm đổi màu: heme, biliverdin, bilirubin, đại thực bào (Sinh học 11, tuần hoàn, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-bruise/colour-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#94a3b8', SK = '#fed7aa', PU = '#6d28d9', LG = '#86efac', YE = '#fde047', BR = '#a16207';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function cell(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="7" fill="' + RD + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /* heme drawn as a ring; open = 1 leaves a gap */
  function ring(x, y, c, open) { return open ? path('M' + (x + 18) + ',' + (y - 15) + ' Q' + (x - 2) + ',' + (y - 32) + ' ' + (x - 20) + ',' + (y - 13) + ' Q' + (x - 32) + ',' + (y + 8) + ' ' + (x - 12) + ',' + (y + 23) + ' Q' + (x + 10) + ',' + (y + 32) + ' ' + (x + 23) + ',' + (y + 12), c, 9) : '<circle cx="' + x + '" cy="' + y + '" r="24" fill="none" stroke="' + c + '" stroke-width="9"/>'; }
  function patch(x, y, a, b) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + (x - 36) + ',' + (y - 30) + ' ' + (x - 4) + ',' + (y - 32) + ' Q' + (x + 34) + ',' + (y - 34) + ' ' + (x + 36) + ',' + (y - 2) + ' Q' + (x + 34) + ',' + (y + 30) + ' ' + (x + 2) + ',' + (y + 32) + ' Q' + (x - 32) + ',' + (y + 30) + ' ' + (x - 34) + ',' + y + ' Z" fill="' + a + '" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (x + 1) + '" cy="' + y + '" r="16" fill="' + b + '"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(patch(104, 64, '#a78bfa', PU) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figLeak = centred(rect(56, 24, 96, 14, SK, 2) + path('M58,96 H92 M116,96 H150 M58,74 H92 M116,74 H150', RD, 4) + cell(74, 85) + cell(134, 85) + cell(98, 58) + cell(116, 56), 96);
  var figHeme = centred(ring(104, 64, RD, 0) + ball(104, 64, 9, GY), 96);
  var figDark = centred(patch(104, 64, '#a78bfa', PU), 95);

  /* learning part 2 */
  var figEat = centred('<path d="M62,58 Q66,26 98,30 Q120,34 116,50 L96,62 L116,76 Q118,98 92,100 Q62,98 62,58 Z" fill="#e0e7ff" stroke="' + INK + '" stroke-width="3"/>' + ball(80, 50, 6, INK) + cell(118, 63) + cell(142, 63), 93);
  var figGreen = centred(ring(104, 64, GN, 1), 97);
  var figYellow = centred(rect(60, 40, 40, 48, YE, 6) + rect(110, 40, 40, 48, BR, 6), 95);

  /* learning part 3 */
  var figDate = centred(rect(66, 30, 76, 74, '#ffffff', 4) + rect(66, 30, 76, 16, RD, 4) + path('M80,60 L128,96 M128,60 L80,96', RD, 6), 96);
  var figTell = centred(ball(80, 50, 15, SK) + path('M58,104 Q60,72 80,72 Q100,72 102,104', INK, 5) + '<path d="M106,28 H152 V58 H126 L116,70 V58 H106 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' + path('M114,38 H144 M114,48 H134', BL, 4), 96);

  /* questions */
  var figC1 = card(rect(70, 38, 68, 52, '#e0f2fe', 10, BL) + rect(82, 50, 16, 14, '#ffffff', 3, BL) + rect(108, 58, 16, 14, '#ffffff', 3, BL) + sep(172) + ques(286, 84), 126);
  var figC2 = card(patch(104, 64, YE, PU) + sep(172) + ques(286, 84), 126);
  var figP1 = card(patch(104, 64, '#93c5fd', '#1d4ed8') + sep(172) + ques(286, 84), 126);
  var figP2 = card('<path d="M62,58 Q66,26 98,30 Q120,34 116,50 L96,62 L116,76 Q118,98 92,100 Q62,98 62,58 Z" fill="#e0e7ff" stroke="' + INK + '" stroke-width="3"/>' + ball(80, 50, 6, INK) + path('M58,104 L148,24', RD, 6) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M86,20 H120 L116,84 L146,96 V106 H86 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="100" cy="54" r="9" fill="' + PU + '"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(cell(76, 44) + cell(104, 44) + cell(132, 44) + cell(76, 66) + cell(104, 66) + cell(132, 66) + cell(90, 88) + cell(118, 88) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<circle cx="90" cy="64" r="33" fill="#a78bfa" stroke="' + INK + '" stroke-width="3"/><circle cx="142" cy="64" r="11" fill="#a78bfa" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(92, 66, 30, SK) + '<circle cx="78" cy="48" r="8" fill="' + PU + '"/>' + ball(136, 40, 15, '#ffffff') + '<path d="M136,32 L143,38 L140,46 H132 L129,38 Z" fill="' + INK + '"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(62, 56, 40, 48, '#fecaca', 1) + rect(70, 66, 10, 12, '#ffffff', 1) + rect(86, 66, 10, 12, '#ffffff', 1) + path('M62,56 L72,44 L82,54 L92,42 L102,56', INK, 4) + rect(118, 88, 14, 14, '#fecaca', 1) + rect(134, 88, 14, 14, '#fecaca', 1) + rect(126, 72, 14, 14, '#fecaca', 1) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(80, 48, 15, SK) + path('M60,104 Q62,70 80,70 Q98,70 100,104', INK, 5) + ball(130, 48, 15, SK) + path('M110,104 Q112,70 130,70 Q148,70 150,104', INK, 5) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(ball(68, 64, 11, PU) + ball(96, 64, 11, LG) + ball(122, 64, 11, YE) + ball(148, 64, 11, BR), 92);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-bruise',
    version: 1,
    minutes: 45,
    summary: q('Vết bầm là máu kẹt dưới da. Đại thực bào tháo dần hemoglobin: tím, xanh lá, vàng, rồi nâu nhạt và tan.', 'A bruise is blood trapped under the skin. Macrophages take hemoglobin apart step by step: purple, green, yellow, light brown, gone.'),
    terms: [q('mao mạch', 'capillary'), q('đại thực bào', 'macrophage'), q('biliverdin', 'biliverdin'), q('bilirubin', 'bilirubin')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ra là vậy', verified: '2026-12-27', title: q('Vết bầm: sao đổi từ tím sang xanh rồi vàng?', 'Bruises: why purple, then green, then yellow? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Tvmo-HVzk5I' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-27', title: q('Vì sao vết bầm đổi màu? (tiếng Anh)', 'Why do bruises change colors?'), url: 'https://www.youtube.com/watch?v=3x1yhVEDkNw' }
    ],
    steps: {
      hook: {
        scenario: q('Thứ hai, Lan va đầu gối vào cạnh bàn, hiện một mảng tím. Thứ sáu nó ngả xanh lá. Tuần sau nó vàng như nghệ. Lan không va thêm lần nào.', 'On Monday Lan hits a knee on a table and gets a purple patch. By Friday it is greenish. The next week it is yellow as turmeric. Lan has had no other knocks.'),
        prompt: q('Vì sao vết bầm tự đổi màu?', 'Why does a bruise change colour by itself?'),
        figure: { svg: figHook, alt: q('Một vết bầm tím.', 'A purple bruise.') },
        options: [
          { text: q('Da mới có màu khác', 'New skin has other colours') },
          { text: q('Máu vẫn chảy thêm', 'More blood keeps leaking') },
          { text: q('Màu máu bị tháo dần', 'Blood’s colour is taken apart') }
        ],
        answer: 2,
        reveal: q('Cú va làm vỡ mao mạch, máu tràn ra và kẹt dưới da. Đại thực bào tới ăn hồng cầu. Chất màu đỏ heme bị mở vòng thành chất xanh lá, rồi thành chất vàng. Mỗi màu con thấy là một bước dọn dẹp. Dọn xong thì da trở lại như cũ.', 'The knock broke capillaries, and blood leaked and got trapped. Macrophages come to eat the red cells. Red heme is opened into a green substance, then a yellow one. Each colour you see is a step in the clean-up. When it is done, the skin looks normal again.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-bruise/colour-lab',
        tasks: [
          { id: 'b11vb-t1', auto: true, text: q('Mở Màu này từ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What makes this colour. Get 4 cases right on the first guess.') },
          { id: 'b11vb-t2', auto: true, text: q('Mở Nên làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What should you do. Get 4 cases right on the first guess.') },
          { id: 'b11vb-t3', auto: false, text: q('Trong phòng tối, áp đầu ngón tay lên đèn pin điện thoại. Ánh sáng lọt qua có màu gì? Kể rồi đánh dấu.', 'In a dark room, press a fingertip on a phone torch. What colour is the light that comes through? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Máu đi lạc', 'Blood out of place'), items: [
              { svg: figLeak, alt: q('Mao mạch bị vỡ dưới da.', 'A broken capillary under the skin.'), text: q('Cú va làm **vỡ mao mạch**. Da không rách, nên máu **kẹt lại** bên dưới.', 'A knock **breaks capillaries**. The skin is not torn, so blood is **trapped** below.') },
              { svg: figHeme, alt: q('Vòng heme có sắt ở giữa.', 'A heme ring with iron in the middle.'), text: q('Hồng cầu đỏ nhờ **heme**: một **cái vòng** có nguyên tử **sắt** ở giữa.', 'Red cells owe their colour to **heme**: a **ring** with an **iron** atom in the middle.') },
              { svg: figDark, alt: q('Vết bầm tím sẫm.', 'A dark purple bruise.'), text: q('Máu ấy **mất oxygen** nên **sẫm lại**. Nhìn qua da, con thấy **tím** hoặc xanh.', 'That blood **loses oxygen** and **darkens**. Through the skin it looks **purple** or blue.') }
          ] },
          { type: 'check', question: mc('b11vb-c1', 'predict',
            q('Con vừa va mạnh vào cạnh bàn. Lấy khăn bọc đá chườm ngay mười phút. Vết bầm sau đó thường sẽ ra sao?', 'You have just banged into a table edge. You hold a cloth-wrapped ice pack on it for ten minutes straight away. What will the bruise usually be like?'),
            [
              [q('Lan rộng hơn', 'It spreads wider'), q('Lạnh làm mạch máu nở ra hay co lại?', 'Does cold widen vessels or narrow them?')],
              [q('Nhỏ hơn', 'Smaller'), q('Lạnh làm mạch co lại, máu tràn ra ít hơn.', 'Cold narrows the vessels, so less blood leaks out.'), true],
              [q('Thành vết đứt', 'It turns into a cut'), q('Da có bị rách không?', 'Was the skin torn?')],
              [q('Đóng băng thành miếng đá nhỏ dưới da, đi tới đâu kêu lách cách tới đó, mùa hè mới chịu tan', 'It freezes into a small ice chip under the skin that rattles wherever you go until summer melts it'), q('Chườm mười phút có đóng băng được người không?', 'Can ten minutes of ice freeze a person?')]
            ],
            q('Luôn bọc đá trong khăn, mỗi lần mười tới mười lăm phút, đừng áp đá thẳng lên da.', 'Always wrap the ice, ten to fifteen minutes at a time, never straight on the skin.'),
            { svg: figC1, alt: q('Túi đá chườm.', 'An ice pack.') }) },
          { type: 'chain', title: q('Đội dọn dẹp tới', 'The clean-up crew arrives'), items: [
              { svg: figEat, alt: q('Đại thực bào ăn hồng cầu.', 'A macrophage eating red cells.'), text: q('**Đại thực bào** tới, **ăn** các hồng cầu đi lạc.', '**Macrophages** arrive and **eat** the stray red cells.') },
              { svg: figGreen, alt: q('Vòng heme đã mở.', 'An opened heme ring.'), text: q('Enzyme **mở vòng** heme, thành **biliverdin** màu **xanh lá**.', 'Enzymes **open the ring** of heme, making **green** **biliverdin**.') },
              { svg: figYellow, alt: q('Ô vàng và ô nâu.', 'A yellow box and a brown one.'), text: q('Rồi nó thành **bilirubin** màu **vàng**. **Sắt** được cất trong chất màu **nâu**.', 'That becomes **yellow** **bilirubin**. The **iron** is stored in a **brown** substance.') }
          ] },
          { type: 'check', question: mc('b11vb-c2', 'explain',
            q('Có vết bầm ở giữa còn tím mà quanh mép đã vàng. Vì sao hai chỗ khác nhau?', 'One bruise is still purple in the middle but already yellow round the edge. Why the difference?'),
            [
              [q('Mép bị nắng chiếu nhiều hơn', 'The edge gets more sun'), q('Vết bầm nằm dưới áo thì sao?', 'What if it lies under a shirt?')],
              [q('Có hai người va vào', 'Two people bumped into you'), q('Một cú va có tạo ra vết như vậy không?', 'Could one knock do it?')],
              [q('Mép có ít máu nên được dọn xong trước', 'The edge held less blood, so its clean-up finished first'), q('Ít việc thì xong sớm.', 'Less work, sooner done.'), true],
              [q('Vết bầm đang tập vẽ hoa hướng dương, nên tô nhuỵ tím trước rồi mới tới cánh vàng ở ngoài', 'The bruise is learning to paint sunflowers, doing the purple centre first and then the yellow petals'), q('Vết bầm có cầm cọ không?', 'Can a bruise hold a brush?')]
            ],
            q('Nhiều màu cùng lúc là chuyện thường, không có nghĩa là bị va nhiều lần.', 'Several colours at once are normal and do not mean several knocks.'),
            { svg: figC2, alt: q('Vết bầm giữa tím, mép vàng.', 'A bruise, purple inside and yellow at the edge.') }) },
          { type: 'chain', title: q('Đọc vết bầm cho đúng', 'Reading a bruise correctly'), items: [
              { svg: figDate, alt: q('Tờ lịch bị gạch chéo.', 'A calendar crossed out.'), text: q('Màu **không cho biết đúng** bị va **ngày nào**. Mỗi người, mỗi chỗ trên người đổi màu nhanh chậm khác nhau.', 'Colour **cannot tell exactly** **which day** it happened. People and body parts change at different speeds.') },
              { svg: figTell, alt: q('Một người đang nói chuyện.', 'A person talking.'), text: q('Bầm **không rõ vì sao**, **rất đau**, hay **lâu không hết**: **kể người lớn** và đi khám.', 'A bruise with **no clear cause**, **great pain** or **no end**: **tell an adult** and see a doctor.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ các màu nối đuôi nhau gọn gàng. Trên da thật, chúng chồng lên nhau và có người không thấy đủ.', 'We draw the colours in a neat row. On real skin they overlap, and some people do not see them all.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ máu này đang ở bước dọn nào? Và có lí do rõ ràng cho cú va không?', 'Ask: which clean-up step is this blood at? And is there a clear reason for the knock?') },
        keyPoints: [
          { svg: figLeak, alt: q('Vết bầm là máu kẹt dưới da.', 'A bruise is blood trapped under skin.'), text: q('Do mao mạch vỡ.', 'From broken capillaries.') },
          { svg: figGreen, alt: q('Đổi màu là đang được dọn.', 'Changing colour means cleaning up.'), text: q('Tím, xanh lá, vàng, nâu nhạt.', 'Purple, green, yellow, light brown.') },
          { svg: figTell, alt: q('Bầm lạ thì kể người lớn.', 'Tell an adult about odd bruises.'), text: q('Đập đầu mà nôn, lơ mơ: gọi 115.', 'Head blow, vomiting, drowsy: call 115.') }
        ],
        links: [
          { lesson: 'b11-clotting', note: q('Con đã biết máu đông để bít chỗ vỡ. Bít xong, phần máu đã tràn ra vẫn phải có ai dọn.', 'You know blood clots to plug a break. After that, someone still has to clear the blood that leaked.') },
          { lesson: 'b11-immunity', note: q('Con đã gặp đại thực bào khi chúng ăn vi khuẩn. Ở đây chúng ăn hồng cầu đi lạc.', 'You have met macrophages eating bacteria. Here they eat stray red cells.') }
        ]
      },
      practice: {
        questions: [
          mc('b11vb-p1', 'find-error',
            q('Thấy mảng bầm xanh, bạn nói: “Chỗ đó máu biến thành màu xanh dương rồi.” Nhầm ở đâu?', 'Seeing a bluish bruise, a friend says, “The blood there has turned blue.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Có ai lấy máu ra mà thấy xanh dương không?', 'Has a blood sample ever come out blue?')],
              [q('Phải nói là da mọc màu xanh', 'It should say the skin grew blue'), q('Da ở đó có phải da mới không?', 'Is that new skin?')],
              [q('Phải nói là trời chiếu vào, nên hôm nào trời nhiều mây thì vết bầm sẽ chuyển sang màu xám', 'It should say the sky shines on it, so on cloudy days the bruise turns grey'), q('Trong nhà tắt đèn thì sao?', 'What about indoors at night?')],
              [q('Máu vẫn đỏ sẫm; nhìn xuyên qua da mới thấy ngả xanh', 'The blood is still dark red; seen through skin it looks bluish'), q('Da làm ánh sáng tán xạ, giống lúc nhìn tĩnh mạch.', 'Skin scatters light, as when you look at a vein.'), true]
            ],
            q('Cùng một chỗ máu, nằm sâu thì trông xanh hơn, nằm nông thì trông đỏ tím hơn.', 'The same blood looks bluer when deep and more reddish purple when shallow.'),
            { svg: figP1, alt: q('Một vết bầm màu xanh.', 'A bluish bruise.') }),
          mc('b11vb-p2', 'what-if',
            q('Giả sử không có tế bào nào tới dọn chỗ máu tràn. Vết bầm sẽ thế nào?', 'Suppose no cells came to clear the leaked blood. What would the bruise do?'),
            [
              [q('Tan ngay hôm sau', 'Vanish the next day'), q('Ai mang chỗ máu ấy đi?', 'Who would carry it off?')],
              [q('Thành vết thương hở', 'Become an open wound'), q('Có gì làm rách da không?', 'Is anything tearing the skin?')],
              [q('Ở lại rất lâu, không đổi màu theo thứ tự quen thuộc', 'Stay for ages and skip the usual colours'), q('Các màu sau chính là dấu vết của việc dọn.', 'The later colours are traces of the clean-up.'), true],
              [q('Vết bầm tự gọi dịch vụ dọn nhà, trả tiền theo giờ, dọn xong còn tặng thêm một chậu cây', 'The bruise would phone a cleaning firm, pay by the hour and get a free pot plant afterwards'), q('Vết bầm có điện thoại không?', 'Has a bruise got a phone?')]
            ],
            q('Đại thực bào không chỉ dọn hồng cầu. Chúng còn ăn vi khuẩn và tế bào chết.', 'These cells clear more than red cells. They also eat bacteria and dead cells.'),
            { svg: figP2, alt: q('Tế bào dọn dẹp bị gạch chéo.', 'A clean-up cell crossed out.') }),
          mc('b11vb-p3', 'explain',
            q('Bầm ở cẳng chân thường lâu hết hơn bầm ở mặt. Vì sao?', 'A bruise on the shin often lasts longer than one on the face. Why?'),
            [
              [q('Chân không có máu', 'Legs have no blood'), q('Không có máu thì sao lại bầm?', 'Then how could it bruise?')],
              [q('Máu ở cẳng chân lưu thông chậm hơn, dọn cũng chậm hơn', 'Blood moves more slowly in the shin, and so does the clean-up'), q('Mặt có rất nhiều mạch máu nhỏ.', 'A face is rich in small vessels.'), true],
              [q('Da chân màu khác', 'Leg skin has another colour'), q('Màu da có quyết định tốc độ dọn không?', 'Does skin colour set the pace?')],
              [q('Chân hay mang vớ', 'Legs wear socks'), q('Đi chân đất thì có mau hết hơn không?', 'Would going barefoot speed it up?')]
            ],
            q('Kê chân cao lúc nghỉ giúp bớt sưng trong ngày đầu.', 'Resting with the leg raised helps limit swelling on the first day.'),
            { svg: figP3, alt: q('Vết bầm ở cẳng chân.', 'A bruise on the shin.') }),
          {
            id: 'b11vb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Có 8 mL máu tràn ra dưới da. Mỗi mL chứa 150 mg hemoglobin. Mỗi ngày cơ thể dọn được 120 mg. Mấy ngày thì dọn hết?', '8 mL of blood has leaked under the skin. Each mL holds 150 mg of hemoglobin. The body clears 120 mg a day. How many days to clear it all?'),
            figure: { svg: figP4, alt: q('Nhiều hồng cầu.', 'Many red blood cells.') },
            answer: 10, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 1.25, feedback: q('Đó là thời gian dọn cho một mL thôi.', 'That is the time for a single mL.') },
              { value: 1200, feedback: q('Con đã tìm ra tổng số. Còn tốc độ dọn thì sao?', 'You found the total. What about the clearing rate?') }
            ],
            wrongFeedback: q('Tìm tổng lượng hemoglobin trước.', 'Find the total hemoglobin first.'),
            hint: q('Chia cho lượng dọn mỗi ngày.', 'Divide by the amount cleared per day.'),
            explain: q('Số trong bài là số ví dụ. Vết bầm thường tan trong khoảng hai tuần.', 'The figures are examples. A bruise usually clears in about two weeks.')
          },
          {
            id: 'b11vb-p5', type: 'order', kind: 'predict',
            prompt: q('Chuyện của một vết bầm: xếp thứ tự.', 'The story of a bruise: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mạch nhỏ vỡ, máu tràn ra dưới da', 'Small vessels break; blood leaks under the skin') },
              { text: q('Đại thực bào ăn các hồng cầu', 'Macrophages eat the red cells') },
              { text: q('Heme bị mở vòng, da ngả xanh lá', 'Heme rings are opened; the skin looks green') },
              { text: q('Thành chất vàng, rồi phai dần', 'It becomes yellow, then fades') }
            ],
            wrongFeedback: q('Cú va gây ra điều gì đầu tiên?', 'What does the knock cause first?'),
            hint: q('Tràn, ăn, xanh, vàng.', 'Leak, eat, green, yellow.'),
            explain: q('Không phải ai cũng thấy đủ các màu. Da sẫm thì khó thấy hơn.', 'Not everyone sees all the colours. They are harder to spot on darker skin.')
          },
          mc('b11vb-p6', 'compute',
            q('Vết bầm tròn có đường kính 36 mm. Mười ngày sau, đường kính còn 12 mm. Diện tích còn lại bằng mấy phần lúc đầu?', 'A round bruise is 36 mm across. Ten days later it is 12 mm across. What fraction of the first area is left?'),
            [
              [q('1/9', '1/9'), q('Đường kính giảm ba lần thì diện tích giảm ba lần ba.', 'Three times narrower means three times three less area.'), true],
              [q('1/3', '1/3'), q('Đó là tỉ số đường kính. Còn diện tích?', 'That is the ratio of widths. What about area?')],
              [q('1/6', '1/6'), q('Bình phương khác với nhân hai.', 'Squaring is not doubling.')],
              [q('2/3', '2/3'), q('Đó là phần đường kính đã mất.', 'That is the share of width lost.')]
            ],
            q('Vì vậy nhìn đường kính, con dễ tưởng vết bầm tan chậm hơn thực tế.', 'So judging by width, a bruise seems to shrink more slowly than it really does.'),
            { svg: figP6, alt: q('Vòng tròn lớn và vòng tròn nhỏ.', 'A large circle and a small one.') })
        ]
      },
      apply: {
        intro: q('Quả bóng trúng đầu, ngôi nhà bị dỡ, và một người bạn cần giúp.', 'A ball to the head, a house coming down, and a friend who needs help.'),
        questions: [
          mc('b11vb-a1', 'real-world',
            q('Bạn bị bóng đập trúng đầu, bầm một cục. Một tiếng sau bạn nôn, nhức đầu nặng dần, buồn ngủ lạ thường. Con làm gì?', 'A ball hits your friend’s head and leaves a bump. An hour later they vomit, the headache grows and they are oddly sleepy. What do you do?'),
            [
              [q('Báo người lớn và gọi 115', 'Tell an adult and call 115'), q('Đó có thể là dấu hiệu tổn thương trong đầu.', 'These can be signs of an injury inside the head.'), true],
              [q('Cho bạn ngủ một giấc', 'Let them have a sleep'), q('Nếu bạn mê đi, con có phân biệt được không?', 'If they passed out, could you tell?')],
              [q('Chườm đá rồi chơi tiếp', 'Ice it and play on'), q('Đá có chữa được chuyện bên trong đầu không?', 'Does ice treat what is inside the head?')],
              [q('Đợi cục bầm chuyển sang vàng, vì vàng là màu may mắn, tới lúc đó bạn sẽ khoẻ và trúng thưởng', 'Wait for the bump to turn yellow, as yellow is lucky, and then they will be well and win a prize'), q('Nôn và buồn ngủ có đợi được không?', 'Can vomiting and sleepiness wait?')]
            ],
            q('Với cú đập vào đầu, nhìn cục bầm to nhỏ không đủ. Hãy nhìn cách bạn nói, đi, và tỉnh táo.', 'With a blow to the head, the size of the bump tells little. Watch how they talk, walk and stay alert.'),
            { svg: figA1, alt: q('Một cú bóng trúng đầu.', 'A ball hitting a head.') }),
          mc('b11vb-a2', 'connect',
            q('Người ta phá một ngôi nhà cũ: đập từng phần, chở gạch vụn đi, giữ lại sắt để dùng tiếp. Giống điều gì trong bài?', 'An old house is pulled down: it is broken up bit by bit, the rubble is carted off, and the iron is kept for reuse. What in the lesson is this like?'),
            [
              [q('Chườm lạnh cho mạch co lại', 'Cooling to narrow the vessels'), q('Có ai đang làm ngôi nhà nguội đi không?', 'Is anyone cooling the house?')],
              [q('Mạch máu vỡ khi va', 'Vessels breaking in a knock'), q('Ngôi nhà bị phá có trật tự hay bất ngờ?', 'Is it taken down in order or by accident?')],
              [q('Máu nhìn qua da thấy xanh', 'Blood looking blue through skin'), q('Ở đây có gì che mắt ta không?', 'Is anything veiling our view?')],
              [q('Hồng cầu bị tháo ra, sắt được cất lại', 'Red cells are taken apart and the iron is stored'), q('Phần bỏ thì thải đi, phần quý thì giữ.', 'Waste goes out, valuables stay.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thợ có bản vẽ và đốc công, còn tế bào chỉ phản ứng với các chất quanh nó.', 'The picture breaks at one point: builders have plans and a foreman; cells just respond to the chemicals around them.'),
            { svg: figA2, alt: q('Ngôi nhà đang bị dỡ.', 'A house being pulled down.') }),
          {
            id: 'b11vb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn cùng lớp hay có vết bầm ở lưng và cánh tay. Hỏi thì bạn nói nhỏ: “Tớ té thôi,” và có vẻ sợ về nhà. Con làm gì?', 'A classmate often has bruises on the back and arms. Asked about it, they whisper, “I just fell,” and seem scared to go home. What do you do?'),
            figure: { svg: figA3, alt: q('Hai bạn đứng cạnh nhau.', 'Two friends side by side.') },
            points: [
              q('Lắng nghe, tin bạn, không ép bạn kể.', 'Listen, believe them, and do not force them to talk.'),
              q('Kể với người lớn đáng tin: thầy cô, ba mẹ mình.', 'Tell a trusted adult: a teacher or your own parents.'),
              q('Gọi 111, và nói với bạn: đây không phải lỗi của bạn.', 'Call 111, and say: this is not your fault.')
            ],
            model: q('Con nói: “Tớ tin cậu, chuyện này không phải lỗi của cậu.” Con không hỏi dồn, cũng không hứa giữ kín. Ngay hôm đó con kể cho thầy cô hoặc ba mẹ con. Con và bạn có thể gọi 111, gọi giờ nào cũng được. Nếu bạn đang gặp nguy hiểm, con gọi 113.', 'I say, “I believe you, and this is not your fault.” I do not press for details or promise to keep it secret. That same day I tell a teacher or my parents. We can call 111 at any hour. If my friend is in danger right now, I call 113.'),
            explain: q('Con không cần chắc chắn mới được kể. Tìm hiểu là việc của người lớn.', 'You need not be certain before telling. Finding out is the adults’ job.')
          }
        ],
        mission: q('Nếu con đang có sẵn một vết bầm, mỗi ngày chụp một tấm cùng chỗ, cùng ánh sáng. Đoán trước ngày mai nó màu gì. Đừng bao giờ tự làm mình bầm để thử. Không có thì xem video trong bài.', 'If you already have a bruise, photograph it once a day in the same place and light. Guess tomorrow’s colour. Never bruise yourself as a test. If you have none, watch the video in this lesson.')
      },
      review: {
        cards: [
          { id: 'b11vb-r1', front: q('Vết bầm là gì?', 'What is a bruise?'), back: q('Máu kẹt dưới da do mao mạch vỡ.', 'Blood trapped under skin from broken capillaries.') },
          { id: 'b11vb-r2', front: q('Ai dọn chỗ máu ấy?', 'Who clears that blood?'), back: q('Đại thực bào.', 'Macrophages.') },
          { id: 'b11vb-r3', front: q('Màu xanh lá từ đâu?', 'Where does green come from?'), back: q('Biliverdin, lúc heme vừa bị mở vòng.', 'Biliverdin, when the heme ring is opened.') },
          { id: 'b11vb-r4', front: q('Màu vàng từ đâu?', 'Where does yellow come from?'), back: q('Bilirubin.', 'Bilirubin.') },
          { id: 'b11vb-r5', front: q('Bầm nhiều chỗ mà không rõ vì sao?', 'Many bruises with no known cause?'), back: q('Kể người lớn và đi khám.', 'Tell an adult and see a doctor.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
