/* Lesson: b12-telomere — Đầu mút nhiễm sắc thể: ngắn dần, telomerase, lão hoá (Sinh học 12, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-telomere/ends-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  /* strand: gene part blue, end parts orange of width e */
  function strand(x, y, e, m) { return rect(x, y, e, 14, OR, 1) + rect(x + e, y, m, 14, BL, 1) + rect(x + e + m, y, e, 14, OR, 1); }
  function dish(x) { return '<path d="M' + x + ',52 H' + (x + 80) + ' V78 Q' + (x + 80) + ',86 ' + (x + 72) + ',86 H' + (x + 8) + ' Q' + x + ',86 ' + x + ',78 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 20, 70, 8, '#bbf7d0') + ball(x + 40, 70, 8, '#bbf7d0') + ball(x + 60, 70, 8, '#bbf7d0'); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(dish(60) + sep(164) + big(282, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figEnds = centred(strand(60, 57, 22, 50), 93);
  var figPrimer = centred(rect(60, 44, 90, 12, BL, 1) + rect(60, 70, 62, 12, GN, 1) + rect(128, 70, 22, 12, '#fff', 1, RD), 95);
  var figShrink = centred(strand(60, 38, 20, 44) + strand(66, 58, 14, 44) + strand(72, 78, 8, 44), 98);

  /* learning part 2 */
  var figStop = centred(ball(92, 64, 27, '#fecaca') + rect(81, 54, 7, 20, RD, 1, RD, 1) + rect(96, 54, 7, 20, RD, 1, RD, 1), 108);
  var figTelo = centred(rect(60, 57, 40, 14, BL, 1) + rect(100, 57, 16, 14, OR, 1) + rect(124, 57, 16, 14, OR, 1) + path('M132,36 V50 M125,43 H139', GN, 4), 100);
  var figOff = centred(ball(92, 64, 27, SK) + path('M82,54 L102,74 M102,54 L82,74', RD, 5), 108);

  /* learning part 3 */
  var figTest = centred(rect(66, 40, 44, 50, '#fff', 3) + path('M74,52 H102 M74,64 H102 M74,76 H90', GY, 3.5) + big(140, 80, '±', RD, 40), 91);
  var figPill = centred(rect(60, 54, 42, 20, OR, 10) + big(130, 80, '?', RED, 40), 99);

  /* questions */
  var figC1 = card(strand(60, 57, 14, 50) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figC2 = card(ball(80, 56, 13, '#fecaca') + ball(102, 56, 13, '#fecaca') + ball(91, 76, 13, '#fecaca') + ball(113, 76, 13, '#fecaca') + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP1 = card(rect(60, 48, 78, 34, '#bbf7d0', 16) + path('M140,60 Q146,54 150,60 M140,70 Q146,64 150,70', GN, 3) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M66,80 Q66,52 96,52 Q122,52 130,80 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + ball(112, 50, 9, '#fecaca') + ball(118, 68, 2, INK) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP3 = card(ball(80, 60, 14, '#fff') + ball(98, 54, 14, '#fff') + ball(114, 62, 14, '#fff') + ball(134, 56, 10, INK) + path('M84,78 V92 M112,78 V92', INK, 5) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figP4 = card(strand(60, 57, 12, 50) + path('M60,42 L70,50 M70,42 L60,50', RD, 3) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 57, 74, 14, OR, 1) + path('M100,42 V86', RD, 4) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figA1 = card(rect(74, 48, 36, 44, '#fff', 4) + rect(78, 36, 28, 11, GN, 2) + rect(80, 60, 24, 18, OR, 2) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA2 = card(path('M60,76 Q84,40 104,64 Q114,76 126,64', BL, 7) + rect(128, 54, 24, 12, GY, 2) + sep(174) + big(287, 84, '?', RED, 54), 126);
  var figA3 = card(rect(62, 36, 58, 56, '#fff', 3) + big(91, 74, '25', RD, 28) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figSummary = centred(strand(60, 38, 20, 44) + strand(66, 58, 14, 44) + strand(72, 78, 8, 44), 98);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-telomere',
    version: 1,
    minutes: 45,
    summary: q('Mỗi lần chép, hai đầu DNA ngắn đi một mẩu. Đầu mút là đoạn đệm chịu mòn thay gene. Cụt quá thì tế bào ngừng chia.', 'Each copying trims the ends of DNA. Telomeres are the buffer that wears instead of genes. When too short, the cell stops dividing.'),
    terms: [q('đầu mút', 'telomere'), q('đoạn mồi', 'primer'), q('telomerase', 'telomerase'), q('ngừng chia vĩnh viễn', 'senescence')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Y Học Tổng Hợp', verified: '2026-12-27', title: q('Telomere và giải Nobel 2009: điều nó nói về lão hoá', 'Telomeres and the 2009 Nobel Prize (Vietnamese)'), url: 'https://www.youtube.com/watch?v=JkyK-X0vnss' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao cơ thể ta già đi? (tiếng Anh)', 'Why do our bodies age?'), url: 'https://www.youtube.com/watch?v=GASaqPv0t0g' }
    ],
    steps: {
      hook: {
        scenario: q('Trong đĩa nuôi, tế bào da người được ăn đủ, giữ sạch và ấm. Chúng chia, chia nữa. Đến khoảng lần thứ năm mươi thì cả đĩa ngừng lại.', 'In a dish, human skin cells are fed, clean and warm. They divide again and again. Around the fiftieth time the whole dish stops.'),
        prompt: q('Cái gì đã bảo chúng dừng?', 'What told them to stop?'),
        figure: { svg: figHook, alt: q('Đĩa nuôi tế bào.', 'A dish of cells.') },
        options: [
          { text: q('Thức ăn trong đĩa hết chất', 'The food had lost its goodness') },
          { text: q('Chúng chán nhau', 'They were tired of each other') },
          { text: q('Hai đầu sợi DNA đã cụt', 'The ends of their DNA wore short') }
        ],
        answer: 2,
        reveal: q('Thay thức ăn mới, trải ra đĩa rộng hơn, chúng vẫn không chia. Mỗi lần chép DNA, hai đầu sợi mất một mẩu nhỏ. Khi đầu mút cụt quá, tế bào coi đó là DNA gãy và khoá luôn việc chia.', 'Fresh food and a wider dish did not help. Each time DNA is copied, its ends lose a little. Once the telomeres are too short, the cell treats them as broken DNA and locks division for good.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-telomere/ends-lab',
        tasks: [
          { id: 'b12tl-t1', auto: true, text: q('Mở Hai đầu ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What about the ends. Get 4 cases right on the first guess.') },
          { id: 'b12tl-t2', auto: true, text: q('Mở Chia nữa không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it divide. Get 4 cases right on the first guess.') },
          { id: 'b12tl-t3', auto: false, text: q('Tìm ba quảng cáo có chữ “trẻ hoá” hoặc “chống lão hoá”. Cái nào nêu bằng chứng thử trên người? Kể rồi đánh dấu.', 'Find three ads that say “rejuvenate” or “anti-ageing”. Which name evidence from tests on people? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chép mà hụt ở đầu', 'Copies that fall short'), items: [
              { svg: figEnds, alt: q('Sợi DNA, hai đầu khác màu.', 'DNA with coloured ends.'), text: q('**Đầu mút** là đoạn **TTAGGG** lặp lại hàng ngàn lần, nằm ở **hai đầu** nhiễm sắc thể.', 'A **telomere** is **TTAGGG** repeated thousands of times at **both ends** of a chromosome.') },
              { svg: figPrimer, alt: q('Mạch mới có chỗ trống.', 'A new strand with a gap.'), text: q('Enzyme chép DNA cần một **đoạn mồi RNA** để bắt đầu. Gỡ mồi ở tận cùng ra thì **chỗ đó để trống**.', 'The copying enzyme needs an **RNA primer** to start. Remove the last primer and **that spot stays empty**.') },
              { svg: figShrink, alt: q('Sợi ngắn dần.', 'Strands getting shorter.'), text: q('Vì vậy qua mỗi lần chia, đầu mút ngắn đi chừng **50 tới 100 cặp base**.', 'So with each division a telomere loses about **50 to 100 base pairs**.') }
          ] },
          { type: 'check', question: mc('b12tl-c1', 'predict',
            q('Mỗi lần chia đều mất một mẩu DNA. Vậy mà qua hàng chục lần chia, gene của tế bào vẫn chạy tốt. Nhờ đâu?', 'A bit of DNA goes missing at every division. Yet after dozens of divisions the cell’s genes still work well. How come?'),
            [
              [q('Gene tự mọc lại', 'Genes grow back'), q('Tế bào có bản mẫu nào để viết lại gene đã mất không?', 'Would the cell have a master copy to rewrite a lost gene?')],
              [q('Mẩu bị mất chỉ là đoạn lặp TTAGGG ở ngoài cùng', 'The lost bit is just TTAGGG repeats at the very end'), q('Đoạn lặp đứng ra chịu mòn thay cho gene.', 'The repeats take the wear in place of the genes.'), true],
              [q('Gene nào cũng thừa', 'All genes are spare'), q('Hỏng một gene hồng cầu thì có sao không?', 'Does one broken blood gene matter?')],
              [q('Tế bào mượn tạm DNA của các tế bào hàng xóm mỗi khi thiếu rồi trả lại đầy đủ sau khi đã chia xong', 'The cell borrows DNA from its neighbours whenever it runs short and pays it all back once it has divided'), q('DNA có đi từ tế bào này sang tế bào kia như vậy không?', 'Does DNA travel between body cells like that?')]
            ],
            q('Giống mép vải chừa sẵn trước khi may. Cắt lẹm vào mép vài lần, cái áo vẫn vừa.', 'It is like the seam allowance on cloth. Trim it a few times and the shirt still fits.'),
            { svg: figC1, alt: q('Sợi DNA có hai đầu.', 'A DNA strand with two ends.') }) },
          { type: 'chain', title: q('Cụt quá thì sao', 'When they get too short'), items: [
              { svg: figStop, alt: q('Tế bào có dấu tạm dừng.', 'A cell with a pause mark.'), text: q('Đầu mút quá ngắn trông như **DNA gãy**. Tế bào **ngừng chia hẳn**, hoặc tự chết.', 'Very short telomeres look like **broken DNA**. The cell **stops dividing for good**, or dies.') },
              { svg: figTelo, alt: q('Đoạn lặp được nối thêm.', 'A repeat being added.'), text: q('Enzyme **telomerase** mang sẵn khuôn RNA để **nối thêm** đoạn lặp. Tế bào **mầm** có nhiều enzyme này.', 'The enzyme **telomerase** carries its own RNA template and **adds** repeats. **Germ** cells have plenty.') },
              { svg: figOff, alt: q('Enzyme bị tắt.', 'The enzyme switched off.'), text: q('Phần lớn tế bào cơ thể **tắt** telomerase. Nhờ vậy, một tế bào hư khó mà **chia vô hạn**.', 'Most body cells keep telomerase **off**. That makes it hard for a faulty cell to **divide forever**.') }
          ] },
          { type: 'check', question: mc('b12tl-c2', 'explain',
            q('Tế bào ung thư chia hàng trăm lần vẫn không ngừng. Đa số đã làm gì với hai đầu DNA?', 'Cancer cells divide hundreds of times without stopping. What have most of them done about their DNA ends?'),
            [
              [q('Cắt bỏ luôn hai đầu', 'Cut both ends off'), q('Đầu trần thì tế bào thấy như DNA bị gì?', 'What does a bare end look like to a cell?')],
              [q('Không cần DNA nữa', 'Stopped needing DNA'), q('Không có DNA thì lấy gì chép cho tế bào con?', 'Then what would the daughters receive?')],
              [q('Bật lại enzyme telomerase để đắp thêm đoạn lặp', 'Switched telomerase back on to add repeats'), q('Đó là một lí do chúng gần như chia mãi.', 'That is one reason they are almost endless.'), true],
              [q('Chia thật nhanh, nhanh đến mức các enzyme làm mòn đầu mút chạy theo không kịp nên đành phải bỏ cuộc', 'They divide so fast that the enzymes which wear down the ends cannot keep up and simply have to give in'), q('Mòn là do cách chép, hay do ai đó gặm?', 'Is the wear due to copying, or to something nibbling?')]
            ],
            q('Vì vậy thứ làm tế bào “trẻ mãi” không hẳn là tin vui. Các nhà khoa học còn thử chặn telomerase để trị ung thư.', 'So whatever keeps cells “forever young” is not simply good news. Scientists even try blocking telomerase to treat cancer.'),
            { svg: figC2, alt: q('Đám tế bào đông.', 'A crowd of cells.') }) },
          { type: 'chain', title: q('Có phải đồng hồ tuổi thọ?', 'Is it a life clock?'), items: [
              { svg: figTest, alt: q('Tờ kết quả và dấu cộng trừ.', 'A result with plus or minus.'), text: q('Già đi có **nhiều nguyên nhân**. Bộ thử đầu mút tại nhà có thể **sai cỡ 20%**, không đoán được tuổi thọ.', 'Ageing has **many causes**. A home telomere kit may be **off by about 20%** and cannot foretell a lifespan.') },
              { svg: figPill, alt: q('Viên thuốc và dấu hỏi.', 'A pill and a question mark.'), text: q('**Chưa có** viên uống nào được chứng minh làm người ta **sống lâu hơn** nhờ nối dài đầu mút.', '**No** pill has been proven to make people **live longer** by lengthening telomeres.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói đầu mút chỉ ngắn đi do chép. Thật ra stress oxi hoá và enzyme cắt gọn cũng làm nó ngắn thêm.', 'We blame copying alone. Oxidative stress and trimming enzymes shorten telomeres too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: DNA này có đầu không, và telomerase đang bật hay tắt?', 'Ask: does this DNA have ends, and is telomerase on or off?') },
        keyPoints: [
          { svg: figShrink, alt: q('Ngắn dần.', 'Getting shorter.'), text: q('Mỗi lần chép, đầu mút mất một mẩu.', 'Every copying costs a bit of telomere.') },
          { svg: figStop, alt: q('Ngừng chia.', 'Division stops.'), text: q('Đầu mút cụt quá thì tế bào ngừng chia.', 'Telomeres too short: the cell stops dividing.') },
          { svg: figTelo, alt: q('Nối thêm.', 'Topped up.'), text: q('Telomerase nối lại đầu mút, nhất là ở tế bào mầm.', 'Telomerase rebuilds the ends, above all in germ cells.') }
        ],
        links: [
          { lesson: 'b12-dna', note: q('Con đã biết DNA polymerase chỉ nối thêm vào một đầu có sẵn. Vì vậy nó cần mồi, và chỗ mồi cuối cùng bị hụt.', 'You know DNA polymerase can just extend an existing end. So it needs a primer, and the last primer leaves a gap.') },
          { lesson: 'b12-chromosome', note: q('Con đã biết nhiễm sắc thể có tâm động và đầu mút. Giờ con biết đầu mút để làm gì.', 'You know a chromosome has a centromere and telomeres. Now you know what the telomeres are for.') }
        ]
      },
      practice: {
        questions: [
          mc('b12tl-p1', 'find-error',
            q('Bạn nói: “Vi khuẩn 20 phút chia một lần, chắc vài ngày là hết sạch đầu mút.” Nhầm ở đâu?', 'A friend says, “Bacteria divide every 20 minutes, so within days they must run out of telomeres.” Where is the slip?'),
            [
              [q('Vi khuẩn chia chậm hơn con người rất nhiều nên phải mất cả trăm năm thì hai đầu DNA của nó mới ngắn đi', 'Bacteria divide far more slowly than humans, so it takes a hundred years before the ends of their DNA get shorter'), q('Nồi canh để qua đêm thì sao?', 'What happens to soup left out overnight?')],
              [q('Không nhầm', 'There is no slip'), q('Vậy sao vi khuẩn vẫn còn sau hàng tỉ năm?', 'Then why are bacteria still here after billions of years?')],
              [q('Vi khuẩn không có DNA', 'Bacteria have no DNA'), q('Vậy chúng truyền tính kháng thuốc bằng gì?', 'Then how do they pass on drug resistance?')],
              [q('Nhiễm sắc thể của đa số vi khuẩn là vòng tròn, không có đầu để cụt', 'Most bacteria have a circular chromosome, so there is no end to wear'), q('Chép hết vòng thì gặp lại điểm đầu.', 'Copy round the ring and you meet the start.'), true]
            ],
            q('Vài loài vi khuẩn có DNA thẳng. Chúng bảo vệ hai đầu theo cách khác.', 'A few bacteria do have straight DNA. They protect the ends in other ways.'),
            { svg: figP1, alt: q('Một con vi khuẩn.', 'A bacterium.') }),
          mc('b12tl-p2', 'what-if',
            q('Người ta tạo ra giống chuột không có telomerase, rồi cho chúng sinh sản nhiều đời. Chuyện gì xảy ra?', 'Scientists bred mice with no telomerase, then let them have generation after generation. What happened?'),
            [
              [q('Chết ngay khi sinh', 'They died at birth'), q('Chuột mới sinh nhận đầu mút dài hay ngắn từ bố mẹ?', 'Do newborns get long or short ends from their parents?')],
              [q('Sống lâu gấp đôi', 'They lived twice as long'), q('Đầu mút ngắn đi thì có lợi ở đâu?', 'Where would shorter ends help?')],
              [q('Mấy đời đầu gần như bình thường, các đời sau mới yếu và khó có con', 'The first generations seemed fine; later ones were frail and had few young'), q('Vốn đầu mút hao dần qua từng đời.', 'The stock of telomere ran down from one generation to the next.'), true],
              [q('Chuột con đẻ ra không có nhiễm sắc thể nào, vì thiếu enzyme này thì mọi nhiễm sắc thể lập tức tan biến', 'The pups had no chromosomes at all, since without this enzyme every chromosome instantly melts away'), q('Phần lớn tế bào của con có bật enzyme này không?', 'Is this enzyme switched on in most of your cells?')]
            ],
            q('Chuột vốn có đầu mút dài hơn người nhiều, nên phải vài đời mới thấy hậu quả.', 'Mice start with much longer telomeres than people, so it takes a few generations to show.'),
            { svg: figP2, alt: q('Con chuột.', 'A mouse.') }),
          mc('b12tl-p3', 'explain',
            q('Cừu Dolly được nhân bản từ tế bào tuyến vú của một con cừu 6 tuổi. Lúc nhỏ, đầu mút của Dolly ngắn hơn cừu cùng tuổi. Vì sao?', 'Dolly the sheep was cloned from an udder cell of a 6-year-old ewe. When young, her telomeres were shorter than other lambs’. Why?'),
            [
              [q('Vì Dolly ăn ít cỏ', 'She ate too little grass'), q('Cỏ có chép DNA không?', 'Does grass copy DNA?')],
              [q('DNA của Dolly lấy từ một tế bào đã chia nhiều lần', 'Her DNA came from a cell that had already divided many times'), q('Nó không được nối dài đủ như ở tế bào mầm.', 'It had not been fully topped up as in germ cells.'), true],
              [q('Vì cừu không có telomerase', 'Sheep have no telomerase'), q('Vậy cừu bình thường truyền đầu mút kiểu gì?', 'Then how do ordinary sheep pass on long ends?')],
              [q('Vì nhân bản xong người ta phải cắt ngắn bớt nhiễm sắc thể cho vừa với cái trứng bé xíu của con cừu cái khác', 'Because after cloning they had to trim the chromosomes so that they would fit in another ewe’s tiny egg'), q('Trứng cừu bình thường có chứa đủ nhiễm sắc thể không?', 'Does a normal sheep egg hold full chromosomes?')]
            ],
            q('Dolly chết vì khối u phổi do virus, không phải vì “già sớm”. Bốn chị em nhân bản cùng dòng tế bào sau này già đi bình thường.', 'Dolly died of a lung tumour caused by a virus, not of “early old age”. Four later clones from the same cell line aged normally.'),
            { svg: figP3, alt: q('Con cừu.', 'A sheep.') }),
          {
            id: 'b12tl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi lần chia, đầu mút của một tế bào ngắn đi 80 cặp base. Sau 45 lần chia thì ngắn đi bao nhiêu?', 'A cell’s telomere loses 80 base pairs per division. How many has it lost after 45 divisions?'),
            figure: { svg: figP4, alt: q('Đầu mút bị mòn.', 'A worn telomere.') },
            answer: 3600, tolerance: 0, unit: q('cặp base', 'base pairs'),
            commonErrors: [
              { value: 125, feedback: q('Con cộng. Lần chia nào cũng mất chừng ấy.', 'You added. Every division costs that much.') },
              { value: 35, feedback: q('Con trừ. Thử tính sau 2 lần chia trước.', 'You subtracted. Try 2 divisions first.') }
            ],
            wrongFeedback: q('Sau 10 lần thì mất bao nhiêu?', 'How many after 10 divisions?'),
            hint: q('80 nhân 45.', '80 times 45.'),
            explain: q('Nghe nhiều, nhưng cả bộ gene người dài khoảng 3 tỉ cặp base. Chỉ có hai đầu là chịu mòn.', 'It sounds like a lot, but the human genome has about 3 billion base pairs. Just the ends take the wear.')
          },
          {
            id: 'b12tl-p5', type: 'order', kind: 'predict',
            prompt: q('Vì sao mạch mới bị thiếu một mẩu: xếp thứ tự.', 'Why the new strand comes up short: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đoạn mồi RNA bám ở gần đầu', 'An RNA primer settles near the end') },
              { text: q('Polymerase chép tiếp từ mồi', 'Polymerase copies on from the primer') },
              { text: q('Đoạn mồi bị gỡ ra', 'The primer is removed') },
              { text: q('Chỗ trống không được lấp', 'The gap is never filled') }
            ],
            wrongFeedback: q('Có mồi thì mới bắt đầu chép được.', 'Copying cannot begin without a primer.'),
            hint: q('Bám, chép, gỡ, trống.', 'Settle, copy, remove, gap.'),
            explain: q('Ở giữa sợi, chỗ trống được lấp nhờ đoạn bên cạnh. Ở tận cùng thì không có đoạn nào bên cạnh.', 'Mid-strand, a neighbour fills the gap. At the very tip there is no neighbour.')
          },
          mc('b12tl-p6', 'compute',
            q('Đầu mút đang dài 9000 cặp base. Tế bào ngừng chia khi còn 5000. Mỗi lần chia mất 100. Nó còn chia được mấy lần?', 'A telomere is 9000 base pairs long. The cell stops at 5000. Each division costs 100. How many divisions are left?'),
            [
              [q('40 lần', '40 times'), q('Được mòn 4000, chia cho 100.', '4000 may go; divide by 100.'), true],
              [q('90 lần', '90 times'), q('Con để nó mòn tới số 0.', 'You let it wear down to zero.')],
              [q('50 lần', '50 times'), q('Con tính phần còn lại, không phải phần mất đi.', 'You used what remains, not what is lost.')],
              [q('140 lần', '140 times'), q('Con cộng hai độ dài.', 'You added the two lengths.')]
            ],
            q('Trong cơ thể thật không đều đặn vậy. Viêm và hoá chất trong khói thuốc có thể làm đầu mút hao nhanh hơn.', 'A real body is less regular. Inflammation and tobacco smoke can wear telomeres faster.'),
            { svg: figP6, alt: q('Đầu mút và vạch dừng.', 'A telomere and a stop line.') })
        ]
      },
      apply: {
        intro: q('Viên uống trong quảng cáo, sợi dây giày, và tờ kết quả ghi 25.', 'Pills in an ad, a shoelace, and a sheet that says 25.'),
        questions: [
          mc('b12tl-a1', 'real-world',
            q('Ông xem quảng cáo “viên nối dài đầu mút, trẻ lại 10 tuổi”, định lấy lương hưu mua và bỏ thuốc tim. Con làm gì?', 'Grandpa sees an ad for “telomere pills, 10 years younger”. He plans to spend his pension on them and drop his heart tablets. What do you do?'),
            [
              [q('Xin ông đừng bỏ thuốc tim, rồi cùng ông đem quảng cáo hỏi bác sĩ của ông', 'Ask him to keep taking his heart tablets, and take the ad to his doctor together'), q('Nói với ông bằng sự lo lắng, không phải để thắng ông.', 'Speak from concern, not to win an argument.'), true],
              [q('Mua cho cả nhà cùng uống, vì enzyme nối dài đầu mút là của cơ thể nên thêm bao nhiêu cũng chỉ có lợi', 'Buy some for the whole family: the enzyme is the body’s own, so any extra amount can bring nothing but good'), q('Tế bào nào cũng hay bật enzyme này?', 'Which cells are known for switching it on?')],
              [q('Lén giấu tiền của ông', 'Secretly hide his money'), q('Ông có còn tin con nữa không?', 'Would he trust you after that?')],
              [q('Kệ, tiền của ông mà', 'Leave it, it is his money'), q('Bỏ thuốc tim thì nguy ở đâu?', 'What is the danger in stopping heart tablets?')]
            ],
            q('Dấu hiệu nên nghi: hứa “trẻ lại”, giảm giá gấp, chỉ có lời khen, không ghi thử nghiệm trên người.', 'Warning signs: promises of youth, a rushed discount, nothing but praise, and no human trials named.'),
            { svg: figA1, alt: q('Lọ viên uống.', 'A bottle of pills.') }),
          mc('b12tl-a2', 'connect',
            q('Đầu dây giày có ống nhựa nhỏ. Ống mòn hay bể thì sợi dây bắt đầu tưa ra. Giống điều gì trong bài?', 'A shoelace has a little plastic tip. When the tip wears out or cracks, the lace starts to fray. What in the lesson is this like?'),
            [
              [q('Đoạn mồi RNA', 'The RNA primer'), q('Ống nhựa có giúp bắt đầu dệt sợi dây không?', 'Does the tip start the weaving?')],
              [q('DNA vòng của vi khuẩn', 'A bacterium’s ring of DNA'), q('Dây giày có đầu hay không có đầu?', 'Does a lace have ends or not?')],
              [q('Hồng cầu mất nhân', 'A red cell without a nucleus'), q('Có thứ gì bị đẩy ra ngoài không?', 'Is anything pushed out?')],
              [q('Đầu mút che cho phần gene nằm phía trong', 'Telomeres guarding the genes further in'), q('Mất lớp che thì phần quan trọng bị lộ.', 'Lose the guard and what matters is exposed.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ống nhựa mòn vì cọ xát. Đầu mút ngắn đi vì cách tế bào chép DNA.', 'The picture breaks at one point: a plastic tip wears by rubbing. Telomeres shorten because of how DNA is copied.'),
            { svg: figA2, alt: q('Dây giày có ống nhựa.', 'A shoelace with its tip.') }),
          {
            id: 'b12tl-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn 17 tuổi gửi nước bọt đi thử, nhận kết quả “tuổi sinh học 25”. Bạn mất ngủ: “Chắc mình chết sớm.” Con nói gì?', 'A 17-year-old friend sends off a saliva kit and is told, “biological age 25”. They cannot sleep: “I must be going to die young.” What do you say?'),
            figure: { svg: figA3, alt: q('Tờ kết quả ghi 25.', 'A result sheet reading 25.') },
            points: [
              q('Lắng nghe trước, không cười bạn.', 'Listen first and do not laugh.'),
              q('Nói về phép đo: sai số lớn, ai cũng khác nhau, một con số không đoán được tuổi thọ.', 'Explain the test: large error, people differ from the start, one number cannot foretell a lifespan.'),
              q('Rủ bạn làm việc có ích: ngủ đủ, vận động; vẫn lo thì nói với ba mẹ hoặc bác sĩ.', 'Suggest something useful: sleep, exercise; if still worried, tell parents or a doctor.')
            ],
            model: q('Nhận tờ giấy vậy ai mà không hoảng. Mà mấy bộ thử tại nhà này sai số lớn lắm, làm lại có khi ra số khác. Mỗi người sinh ra đầu mút đã dài ngắn khác nhau rồi. Nó không biết bạn sống tới bao giờ đâu. Tối nay ngủ đi, mai còn lo thì mình đi chung tới hỏi bác sĩ.', 'Anyone would panic at that sheet. But home kits have a big error; a second try may give another number. People are born with different lengths anyway. It cannot know how long you will live. Sleep tonight, and if you still worry tomorrow I will come with you to ask a doctor.'),
            explain: q('Có bệnh hiếm làm đầu mút rất ngắn, bác sĩ chẩn đoán bằng cách đo khác, chính xác hơn, cùng với triệu chứng.', 'There are rare diseases with very short telomeres. Doctors diagnose them with a more exact method, together with symptoms.')
          }
        ],
        mission: q('Xâu 30 hạt: 10 hạt trắng mỗi đầu, 10 hạt màu ở giữa làm “gene”. Mỗi vòng bỏ một hạt ở mỗi đầu. Đoán trước: mấy vòng thì mất hạt màu đầu tiên? Làm thử, rồi thêm luật “telomerase” của riêng con.', 'String 30 beads: 10 white at each end, 10 coloured in the middle as “genes”. Each round take one off each end. Guess first: in which round does the first coloured bead go? Try it, then add your own “telomerase” rule.')
      },
      review: {
        cards: [
          { id: 'b12tl-r1', front: q('Đầu mút là gì?', 'What is a telomere?'), back: q('Đoạn lặp TTAGGG ở hai đầu nhiễm sắc thể.', 'TTAGGG repeats at the ends of a chromosome.') },
          { id: 'b12tl-r2', front: q('Vì sao nó ngắn dần?', 'Why does it shorten?'), back: q('Chỗ mồi cuối cùng không được lấp.', 'The last primer’s gap is never filled.') },
          { id: 'b12tl-r3', front: q('Cụt quá thì tế bào làm gì?', 'What does a cell do when it is too short?'), back: q('Ngừng chia hẳn hoặc tự chết.', 'Stops dividing for good, or dies.') },
          { id: 'b12tl-r4', front: q('Telomerase làm gì?', 'What does telomerase do?'), back: q('Nối thêm đoạn lặp.', 'Adds repeats.') },
          { id: 'b12tl-r5', front: q('Vì sao vi khuẩn không lo chuyện này?', 'Why do bacteria not mind?'), back: q('DNA của đa số chúng là vòng tròn.', 'Most have circular DNA.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
