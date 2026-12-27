/* Lesson: p12-temperature — Nhiệt độ, thang nhiệt độ, nhiệt kế (Vật lí 12, Chương I, Bài 3). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-temperature/thermo-lab'].model, D = M.draw;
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
  function scaleBar(x, top, c) { return path('M' + x + ',16 V108', '#94a3b8', 16) + path('M' + x + ',' + top + ' V108', c, 9); }
  function hand(x, y) { return tile(x - 16, y - 8, 34, 34, '#fcd9b6') + path('M' + (x - 10) + ',' + (y - 8) + ' V' + (y - 28) + ' M' + (x + 1) + ',' + (y - 8) + ' V' + (y - 32) + ' M' + (x + 12) + ',' + (y - 8) + ' V' + (y - 28), INK, 8) + path('M' + (x - 10) + ',' + (y - 6) + ' V' + (y - 27) + ' M' + (x + 1) + ',' + (y - 6) + ' V' + (y - 31) + ' M' + (x + 12) + ',' + (y - 6) + ' V' + (y - 27), '#fcd9b6', 5); }
  function gun(x, y) { return tile(x - 30, y - 24, 60, 24, '#f8fafc') + tile(x - 24, y, 18, 36, '#64748b') + tile(x + 30, y - 18, 9, 12, INK); }

  var figHook = card(tile(24, 34, 78, 56, '#d6a56b') + path('M36,50 H90 M36,72 H80', '#92400e', 4) + tile(130, 34, 78, 56, '#94a3b8') + path('M142,78 L184,44', '#fff', 6) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figFlow = card(tile(30, 34, 84, 60, '#ef4444') + go(126, 64, 194, 64, RED) + tile(206, 34, 84, 60, '#60a5fa') + go(338, 30, 338, 60, BLUE) + go(366, 98, 366, 68, RED), 124);
  var figEqual = card(tile(30, 34, 84, 60, '#fdba74') + tile(114, 34, 84, 60, '#fdba74') + sep(230) + thermo(272, 50) + path('M302,54 H324 M302,70 H324', INK, 6) + thermo(356, 50), 124);
  var figFeel = card(hand(50, 62) + go(82, 50, 142, 50, RED) + go(82, 70, 142, 70, RED) + tile(152, 34, 54, 56, '#94a3b8') + sep(228) + hand(266, 62) + go(296, 60, 318, 60, RED) + tile(330, 34, 50, 56, '#d6a56b'), 124);

  /* learning part 2 */
  var figCelsius = card(scaleBar(50, 86, RED) + ice(106, 84) + big(162, 95, '0', INK, 30) + sep(196) + scaleBar(232, 34, RED) + steam(262, 38) + big(354, 72, '100', INK, 30), 126);
  var figKelvin = card(big(96, 50, '0', INK, 32) + big(300, 50, '273', INK, 32) + go(130, 40, 252, 40, RED) + balls([[60, 94], [82, 94], [104, 94], [126, 94]], '#93c5fd', 10) + balls([[250, 92], [292, 76], [334, 96]], '#ef4444', 10) + path('M246,72 L236,62 M296,108 H312 M350,84 L360,72', INK, 4), 126);
  var figStep = card(path('M30,46 H370 M30,86 H370', '#94a3b8', 5) + [60, 130, 200, 270, 340].map(function (x) { return path('M' + x + ',36 V56 M' + x + ',76 V96', INK, 5); }).join('') + path('M130,46 H200', RED, 9) + path('M130,86 H200', BLUE, 9), 124);

  /* learning part 3 */
  var figKinds = card(thermo(44, 50) + sep(82) + gun(134, 58) + path('M182,48 H200', RED, 5) + sep(222) + tile(244, 40, 62, 40, '#0f172a') + path('M254,60 H262 M270,60 H278 M286,60 H296', '#4ade80', 6) + path('M306,60 H372', '#94a3b8', 7), 124);
  var figRead = card(thermo(50, 74) + go(78, 60, 108, 60, INK) + thermo(134, 56) + go(162, 60, 192, 60, INK) + thermo(218, 38) + go(246, 60, 276, 60, INK) + thermo(302, 38) + path('M334,64 L346,78 L370,44', GREEN, 8), 124);

  /* questions */
  var figC1 = card(glass(50, 62, '#fca5a5') + go(84, 62, 112, 62, INK) + tile(124, 24, 80, 80, '#e0f2fe') + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(big(66, 73, '27', INK, 34) + go(104, 62, 138, 62, INK) + big(186, 73, '54', RED, 34) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(thermo(50, 60) + path('M70,40 H110 M70,62 H110 M70,84 H110', '#94a3b8', 4) + big(170, 73, '−300', BLUE, 34) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(man(48) + thermo(110, 70) + sun(178, 62) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(gun(60, 58) + go(112, 48, 146, 48, RED) + pot(208, 62) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(balls([[40, 40], [66, 78], [96, 44]], '#93c5fd', 11) + big(170, 73, '77', INK, 36) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(scaleBar(50, 74, RED) + big(140, 48, '356', INK, 34) + path('M94,64 H190', INK, 4) + big(140, 104, 'F', INK, 34) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(kid(50, 40, 1.05) + dot(80, 40, 9, '#ef4444') + gun(150, 58) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(path('M24,96 L84,96 L84,70 L144,70 L144,44 L204,44', INK, 7) + path('M24,110 H232', '#38bdf8', 7) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(tile(36, 16, 76, 92, '#e0f2fe') + path('M36,46 H112', INK, 4) + tile(48, 60, 26, 34, '#fca5a5') + thermo(160, 58) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(tile(20, 38, 54, 50, '#ef4444') + go(82, 62, 120, 62, RED) + tile(130, 38, 54, 50, '#60a5fa') + sep(208) + big(252, 73, '0', INK, 32) + go(276, 62, 308, 62, INK) + big(348, 73, '273', INK, 32), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-temperature',
    version: 1,
    minutes: 45,
    summary: q('Nhiệt độ cho biết nhiệt sẽ đi về phía nào. Con học cách các thang đo ra đời, đổi qua lại giữa °C, K, °F, và đo sao cho đúng.', 'Temperature tells which way heat will go. Learn how scales are made, how to convert °C, K and °F, and how to measure well.'),
    terms: [q('cân bằng nhiệt', 'thermal equilibrium'), q('thang Kelvin', 'Kelvin scale'), q('độ không tuyệt đối', 'absolute zero'), q('nhiệt kế', 'thermometer')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 3: Nhiệt độ. Thang nhiệt độ, nhiệt kế', 'Grade 12 physics: temperature, scales and thermometers (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xcCmvmZ14j4' },
      { kind: 'video', lang: 'en', source: 'NexiQa', verified: '2026-12-27', title: q('Nhiệt độ tuyệt đối và thang Kelvin (tiếng Anh)', 'Absolute Temperature Explained: the Kelvin Scale'), url: 'https://www.youtube.com/watch?v=wPEnH1DHpgA' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng mùa đông, con đi chân trần. Bước trên sàn gỗ thấy bình thường, bước qua sàn gạch thì buốt chân. Hai sàn cùng trong một phòng, đóng cửa suốt đêm.', 'On a winter morning you walk barefoot. The wooden floor feels fine; the tiled floor is freezing. Both are in one room that was shut all night.'),
        prompt: q('Đo bằng nhiệt kế thì sàn nào lạnh hơn?', 'By thermometer, which floor is colder?'),
        figure: { svg: figHook, alt: q('Sàn gỗ và sàn gạch.', 'A wooden floor and a tiled floor.') },
        options: [
          { text: q('Sàn gạch lạnh hơn nhiều', 'The tiles are much colder') },
          { text: q('Sàn gỗ lạnh hơn một chút', 'The wood is a bit colder') },
          { text: q('Hai sàn gần như bằng nhau', 'They are almost the same') }
        ],
        answer: 2,
        reveal: q('Để chung cả đêm thì hai sàn đã cân bằng nhiệt, nhiệt độ gần như bằng nhau. Gạch dẫn nhiệt tốt hơn nên lấy nhiệt của chân nhanh hơn. Da con cảm nhận tốc độ mất nhiệt, không phải nhiệt độ. Vì vậy mới cần nhiệt kế.', 'After a night together both floors reached thermal equilibrium at almost one temperature. Tile conducts better, so it draws heat from your feet faster. Skin senses how fast heat leaves, not temperature. That is why we need thermometers.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-temperature/thermo-lab',
        tasks: [
          { id: 'p12tp-t1', auto: true, text: q('Mở Bên nào cho nhiệt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which gives heat. Get 4 cases right on the first guess.') },
          { id: 'p12tp-t2', auto: true, text: q('Mở Bên nào nóng hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which is hotter. Get 4 cases right on the first guess.') },
          { id: 'p12tp-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao phải kẹp nhiệt kế vài phút rồi mới đọc?', 'Answer for yourself, then tick: why keep a thermometer in place for minutes before reading?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhiệt độ nói điều gì', 'What temperature tells you'), items: [
              { svg: figFlow, alt: q('Nhiệt đi từ khối đỏ sang khối xanh.', 'Heat going from a red block to a blue one.'), text: q('Nhiệt tự truyền từ vật **nhiệt độ cao** sang vật **nhiệt độ thấp**. Vật lớn hay nhỏ không quan trọng.', 'Heat flows by itself from **higher temperature** to **lower**. Being big or small does not matter.') },
              { svg: figEqual, alt: q('Hai khối cùng màu, hai nhiệt kế bằng nhau.', 'Two blocks of one colour, two equal readings.'), text: q('Khi hai vật bằng nhiệt độ, chúng **cân bằng nhiệt**: không còn nhiệt truyền từ bên này sang bên kia.', 'When two bodies share one temperature they are in **thermal equilibrium**: no net heat passes between them.') },
              { svg: figFeel, alt: q('Tay chạm sắt, mất nhiệt nhanh; chạm gỗ, chậm.', 'A hand on steel loses heat fast; on wood, slowly.'), text: q('Da cảm nhận **tốc độ mất nhiệt**, nên sắt có vẻ lạnh hơn gỗ dù cùng nhiệt độ. Phải dùng **nhiệt kế**.', 'Skin senses **how fast heat leaves**, so steel seems colder than wood at the same temperature. Use a **thermometer**.') }
          ] },
          { type: 'check', question: mc('p12tp-c1', 'predict',
            q('Con để ly trà nóng 80 °C trong phòng 25 °C và quên suốt buổi chiều. Lúc nhớ ra, trà ở nhiệt độ nào?', 'You leave tea at 80 °C in a 25 °C room and forget it all afternoon. When you remember, how warm is it?'),
            [
              [q('Khoảng 0 °C, vì mất hết nhiệt', 'About 0 °C, as it lost all its heat'), q('Trong phòng có gì lạnh tới mức đó không?', 'Is anything in the room that cold?')],
              [q('Khoảng 25 °C, bằng không khí', 'About 25 °C, the same as the air'), q('Hai bên bằng nhau thì nhiệt ngừng truyền qua lại.', 'Once the two are equal, heat stops passing.'), true],
              [q('Vẫn 80 °C, vì không ai đụng tới', 'Still 80 °C, since no one touched it'), q('Tô phở để quên thì sao?', 'What about a forgotten bowl of pho?')],
              [q('Khoảng 52 °C, ở giữa hai số', 'About 52 °C, halfway between'), q('Cả căn phòng có ấm lên nhiều vì một ly trà không?', 'Does one cup warm the whole room much?')]
            ],
            q('Người ta gọi đó là cân bằng nhiệt. Nhiệt kế hoạt động được cũng nhờ điều này.', 'This is called thermal equilibrium. It is also what makes a thermometer work.'),
            { svg: figC1, alt: q('Ly trà nóng và căn phòng.', 'A hot cup of tea and a room.') }) },
          { type: 'chain', title: q('Các thang nhiệt độ', 'Temperature scales'), items: [
              { svg: figCelsius, alt: q('Nước đá ứng với 0, nước sôi ứng với 100.', 'Ice at 0, boiling water at 100.'), text: q('**Celsius**: nước đá đang tan là 0 °C, nước sôi (ở áp suất thường) là 100 °C, chia làm 100 phần.', '**Celsius**: melting ice is 0 °C and boiling water (at normal pressure) 100 °C, split into 100 parts.') },
              { svg: figKelvin, alt: q('Ở 0 hạt đứng im; ở 273 hạt chuyển động.', 'At 0 particles are still; at 273 they move.'), text: q('**Kelvin** đếm từ **độ không tuyệt đối**, nơi hạt có động năng nhỏ nhất có thể. Không gì lạnh hơn 0 K.', '**Kelvin** counts from **absolute zero**, where particles have the least kinetic energy possible. Nothing is colder than 0 K.') },
              { svg: figStep, alt: q('Hai thước có vạch đều bằng nhau.', 'Two rulers with equal steps.'), text: q('T (K) = t (°C) + 273. Một độ của hai thang **dài bằng nhau**, nên chênh 10 °C cũng là chênh 10 K.', 'T (K) = t (°C) + 273. A degree is **the same size** on both, so 10 °C warmer is 10 K warmer.') }
          ] },
          { type: 'check', question: mc('p12tp-c2', 'explain',
            q('Buổi sáng 27 °C. Nam nói: “Nếu lên 54 °C là nóng gấp đôi.” Vì sao nói vậy không ổn?', 'The morning is 27 °C. Nam says: “At 54 °C it would be twice as hot.” Why is that not right?'),
            [
              [q('Vì không nơi nào nóng tới 54 °C', 'Nowhere ever reaches 54 °C'), q('Câu hỏi là về nơi chốn hay về phép so sánh?', 'Is this about places or about comparing?')],
              [q('Vì chỉ gió mới làm trời nóng thêm', 'Only wind can make a day hotter'), q('Gió có liên quan tới con số gấp đôi không?', 'Does wind matter to “twice”?')],
              [q('Vì mốc 0 °C chỉ do người ta chọn', 'The 0 °C mark was just chosen'), q('Tính từ mốc thật thì mới từ 300 K lên 327 K thôi.', 'From the true zero it is just 300 K to 327 K.'), true],
              [q('Vì 27 cộng 27 không bằng 54', 'Because 27 plus 27 is not 54'), q('Con thử cộng lại xem?', 'Try adding them again?')]
            ],
            q('Muốn nói “gấp mấy lần” thì phải dùng kelvin, vì 0 K là lúc hạt gần như không còn động năng để cho đi.', 'To say “how many times”, use kelvin, since at 0 K particles have almost no kinetic energy left to give.'),
            { svg: figC2, alt: q('Từ 27 lên 54.', 'From 27 to 54.') }) },
          { type: 'chain', title: q('Nhiệt kế', 'Thermometers'), items: [
              { svg: figKinds, alt: q('Nhiệt kế rượu, súng hồng ngoại, máy có đầu dò.', 'An alcohol tube, an infrared gun, a probe.'), text: q('Nhiệt kế dùng một thứ **thay đổi đều theo nhiệt độ**: độ dài cột rượu, tia hồng ngoại, điện trở.', 'A thermometer uses something that **changes steadily with temperature**: alcohol length, infrared rays, resistance.') },
              { svg: figRead, alt: q('Số tăng dần, rồi đứng yên mới đọc.', 'The reading climbs; read it once it holds.'), text: q('Muốn đo đúng: cho nó tiếp xúc đủ, tránh nắng, và **chờ số đứng yên** rồi mới đọc.', 'To measure well: good contact, out of the sun, and **wait for a steady reading**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta lấy 273 cho dễ nhẩm; số đúng hơn là 273,15. Ở 0 K hạt cũng không đứng im hẳn như trong hình.', 'We use 273 for easy sums; the better value is 273.15. Even at 0 K particles are not fully still as drawn.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nhiệt đi một chiều; 0 °C là 273 K.', 'Heat goes one way; 0 °C is 273 K.') },
        keyPoints: [
          { svg: figFlow, alt: q('Từ nóng sang lạnh.', 'From hot to cold.'), text: q('Nhiệt tự đi từ nơi nóng hơn tới nơi lạnh hơn.', 'Heat goes by itself from hotter to colder.') },
          { svg: figKelvin, alt: q('Đếm từ 0 K.', 'Counting from 0 K.'), text: q('T (K) = t (°C) + 273; 0 K là thấp nhất.', 'T (K) = t (°C) + 273; 0 K is the lowest.') },
          { svg: figRead, alt: q('Chờ số đứng yên.', 'Wait for it to hold.'), text: q('Nhiệt kế chỉ đúng khi đã cân bằng nhiệt.', 'A thermometer is right once in equilibrium.') }
        ],
        links: [
          { lesson: 'p12-internal', note: q('Nhiệt lượng là phần năng lượng truyền đi.', 'Heat is the energy that passes.') },
          { lesson: 'p8-heat-transfer', note: q('Vì sao gạch lấy nhiệt nhanh hơn gỗ.', 'Why tile takes heat faster than wood.') }
        ]
      },
      practice: {
        questions: [
          mc('p12tp-p1', 'find-error',
            q('Một trang mạng viết: “Vùng tối trên Mặt Trăng lạnh tới −300 °C.” Con phát hiện sai ở đâu?', 'A web page says: “Dark spots on the Moon reach −300 °C.” What mistake do you spot?'),
            [
              [q('Mặt Trăng lúc nào cũng nóng rực', 'The Moon is always blazing hot'), q('Phía không có nắng thì lấy nhiệt từ đâu?', 'Where would the dark side get heat?')],
              [q('Nhiệt độ không bao giờ có số âm', 'Temperature never has a minus sign'), q('Ngăn đá ở nhà con chỉ mấy độ?', 'What does your freezer read?')],
              [q('Không ai đo được nhiệt độ ở xa', 'Nobody can measure far-off places'), q('Nhiệt kế hồng ngoại có cần chạm vào không?', 'Does an infrared thermometer need to touch?')],
              [q('Không gì lạnh hơn khoảng −273 °C', 'Nothing is colder than about −273 °C'), q('Đó là 0 K, đáy của mọi nhiệt độ.', 'That is 0 K, the floor of all temperatures.'), true]
            ],
            q('Chỗ lạnh nhất đo được trên Mặt Trăng khoảng −250 °C. Biết mốc 0 K, con bắt được lỗi mà không cần tra.', 'The coldest spots measured on the Moon are near −250 °C. Knowing 0 K, you catch the error without looking it up.'),
            { svg: figP1, alt: q('Nhiệt kế và số âm ba trăm.', 'A thermometer and minus three hundred.') }),
          mc('p12tp-p2', 'what-if',
            q('Trưa nắng, con đưa nhiệt kế ra phơi thẳng dưới mặt trời để đo nhiệt độ không khí. Số đọc sẽ thế nào?', 'At a sunny noon you hold a thermometer in direct sunlight to measure the air. What happens to the reading?'),
            [
              [q('Đúng y như dự báo thời tiết', 'Exactly like the forecast'), q('Trạm khí tượng để nhiệt kế ngoài nắng hay trong hộp?', 'Do weather stations use the open sun or a box?')],
              [q('Thấp hơn thật, vì nắng làm loãng khí', 'Too low, as sunlight thins the air'), q('Vật phơi nắng thường nóng lên hay mát đi?', 'Do things in the sun warm up or cool?')],
              [q('Cao hơn thật, vì nắng hun nóng nó', 'Too high, since the sun heats it'), q('Nhiệt kế chỉ cho biết nhiệt độ của chính nó.', 'A thermometer just tells its own temperature.'), true],
              [q('Nhảy lung tung, không ra số nào', 'It jumps about with no clear value'), q('Để yên vài phút thì số có đứng lại không?', 'Left for minutes, does it settle?')]
            ],
            q('Vì vậy trạm khí tượng đặt nhiệt kế trong hộp trắng thoáng gió, cách mặt cỏ chừng 1,5 đến 2 m.', 'So weather stations keep it in an airy white box, about 1.5 to 2 m above grass.'),
            { svg: figP2, alt: q('Người, nhiệt kế và mặt trời.', 'A person, a thermometer and the sun.') }),
          mc('p12tp-p3', 'explain',
            q('Con bắn súng đo hồng ngoại vào chảo inox bóng đang nóng: máy báo rất thấp. Bắn vào chảo gang đen thì đúng. Vì sao?', 'You aim an infrared gun at a hot shiny steel pan: it reads far too low. On a black iron pan it is right. Why?'),
            [
              [q('Vì inox không bao giờ nóng lên được', 'Shiny steel can never get hot'), q('Chạm thử chảo inox trên bếp thì sao?', 'What if you touched it on the stove?')],
              [q('Mặt bóng phát ra ít tia hồng ngoại', 'Shiny faces give off little infrared'), q('Máy không chạm vào, nó chỉ đếm tia bay tới.', 'The gun does not touch; it counts rays arriving.'), true],
              [q('Vì súng đo chỉ dùng cho người bị sốt', 'The gun only works on people with fever'), q('Đầu bếp có dùng loại máy này không?', 'Do cooks use such a tool?')],
              [q('Vì inox hút hết pin của súng đo', 'The steel drains the battery of the gun'), q('Máy và chảo có dây nối với nhau không?', 'Is there a wire between them?')]
            ],
            q('Mẹo của đầu bếp: nhỏ chút dầu lên mặt chảo rồi đo ngay chỗ dầu, số sẽ sát thật hơn.', 'A cook’s trick: put a little oil on the pan and aim at the oil for a truer reading.'),
            { svg: figP3, alt: q('Súng đo và chảo.', 'An infrared gun and a pan.') }),
          {
            id: 'p12tp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nitrogen lỏng dùng để đông lạnh thực phẩm sôi ở 77 K. Tính nhiệt độ đó theo °C, lấy 0 °C là 273 K.', 'Liquid nitrogen for freezing food boils at 77 K. Find this in °C, taking 0 °C as 273 K.'),
            figure: { svg: figP4, alt: q('Các hạt và số 77.', 'Particles and the number 77.') },
            answer: -196, tolerance: 0, unit: q('°C', '°C'),
            commonErrors: [
              { value: 196, feedback: q('77 K cao hơn hay thấp hơn lúc nước đá tan?', 'Is 77 K above or below melting ice?') },
              { value: 350, feedback: q('Đổi từ K về °C thì cộng hay trừ?', 'From K back to °C, do you add or subtract?') }
            ],
            wrongFeedback: q('Lấy số kelvin trừ đi 273.', 'Take 273 away from the kelvin number.'),
            hint: q('Nhỏ hơn 273 K thì ra số âm.', 'Below 273 K gives a minus number.'),
            explain: q('77 − 273 = −196 °C. Ai đụng vào sẽ bị bỏng lạnh, nên người bán kem khói phải để khói tan hết mới đưa cho khách.', '77 − 273 = −196 °C. Touching it burns with cold, so smoky ice cream must stop smoking before it is served.')
          },
          {
            id: 'p12tp-p5', type: 'order', kind: 'predict',
            prompt: q('Con tự chế nhiệt kế từ ống nhỏ có rượu màu. Xếp thứ tự các bước chia độ.', 'You make a thermometer from a thin tube of coloured alcohol. Put the marking steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhúng vào nước đá đang tan, chờ yên', 'Dip it in melting ice and wait till still') },
              { text: q('Vạch mốc 0 ở mực rượu', 'Mark 0 at the alcohol level') },
              { text: q('Chuyển sang nước 50 °C, vạch mốc thứ hai', 'Move to 50 °C water and mark again') },
              { text: q('Chia đều khoảng giữa hai mốc', 'Divide the gap evenly') }
            ],
            wrongFeedback: q('Muốn chia đều thì phải có sẵn mấy mốc?', 'How many marks do you need before dividing?'),
            hint: q('Mốc thấp, mốc cao, chia.', 'Low mark, high mark, divide.'),
            explain: q('Celsius làm đúng kiểu này với nước đá và nước sôi. Rượu sôi ở 78 °C nên ở nhà ta dừng ở 50 °C cho an toàn.', 'Celsius did just this with ice and boiling water. Alcohol boils at 78 °C, so at home we stop at 50 °C for safety.')
          },
          mc('p12tp-p6', 'compute',
            q('Công thức bánh của Mỹ ghi nướng ở 356 °F. Đổi sang °C: trừ 32, nhân 5, chia 9. Con vặn lò bao nhiêu?', 'A US cake recipe says bake at 356 °F. To get °C: minus 32, times 5, over 9. What do you set the oven to?'),
            [
              [q('180 °C', '180 °C'), q('Mức quen thuộc để nướng bánh bông lan.', 'A usual setting for sponge cake.'), true],
              [q('324 °C', '324 °C'), q('Con mới trừ, còn hai bước nữa.', 'You have just subtracted; two steps remain.')],
              [q('198 °C', '198 °C'), q('Con có quên trừ 32 trước không?', 'Did you forget to take 32 away first?')],
              [q('388 °C', '388 °C'), q('Đề bảo trừ hay cộng 32?', 'Add or subtract 32?')]
            ],
            q('(356 − 32) × 5 : 9 = 180 °C. Quên đổi mà vặn hết cỡ thì bánh cháy đen. Mua nhiệt kế trên mạng cũng nhớ xem đang để °C hay °F.', '(356 − 32) × 5 : 9 = 180 °C. Forget to convert and turn it right up, and the cake burns. Check °C or °F on thermometers bought online too.'),
            { svg: figP6, alt: q('Nhiệt kế và số 356.', 'A thermometer and the number 356.') })
        ]
      },
      apply: {
        intro: q('Trán em bé, bậc thang, và cái tủ lạnh làm sữa mau chua.', 'A child’s forehead, a staircase, and a fridge that sours milk.'),
        questions: [
          mc('p12tp-a1', 'real-world',
            q('Em con mới chạy ngoài nắng vào, trán nóng. Mẹ bắn nhiệt kế hồng ngoại lên trán: 38,2 °C. Con khuyên mẹ thế nào?', 'Your sibling just ran in from the sun with a hot forehead. Mum’s infrared thermometer reads 38.2 °C. What do you suggest?'),
            [
              [q('Nghỉ chỗ mát 15 phút rồi đo lại', 'Rest in the cool for 15 minutes, then retest'), q('Trán vừa bị nắng hun nên số chưa phải của cơ thể.', 'The sun heated the skin, so this is not the body’s own value.'), true],
              [q('Cho uống thuốc hạ sốt liền cho chắc ăn', 'Give fever medicine right away to be safe'), q('Đã chắc là sốt chưa mà uống thuốc?', 'Are you sure it is a fever yet?')],
              [q('Trùm mền cho ra mồ hôi rồi đo tiếp', 'Wrap in blankets to sweat, then keep measuring'), q('Người đang nóng mà trùm kín thì nhiệt đi đâu?', 'Wrapped up while hot, where can heat go?')],
              [q('Bắn liên tục mười lần, lấy số thấp nhất', 'Fire ten times in a row and keep the lowest number'), q('Lấy số thấp nhất có làm nó đúng hơn không?', 'Does the lowest number make it truer?')]
            ],
            q('Nghỉ rồi mà vẫn từ 38 °C trở lên là sốt. Nếu lơ mơ, nôn, da nóng mà không ra mồ hôi thì có thể say nắng: làm mát và gọi 115 ngay.', 'If still 38 °C or more after resting, it is a fever. Drowsy, vomiting, or hot with no sweat may be heatstroke: cool the child and call 115 at once.'),
            { svg: figA1, alt: q('Em bé nóng trán và súng đo.', 'A hot child and an infrared gun.') }),
          mc('p12tp-a2', 'connect',
            q('Tính độ cao cầu thang từ sàn tầng trệt thì bậc này là 2 m. Tính từ mặt biển thì nó là 12 m. Giống điều gì trong bài?', 'Measured from the ground floor, this step is at 2 m. Measured from sea level it is at 12 m. What is this like?'),
            [
              [q('Đá đang tan', 'Melting ice'), q('Ở đây có gì đổi thể không?', 'Is anything changing state here?')],
              [q('Hai vật chạm nhau', 'Two bodies touching'), q('Có thứ gì truyền qua lại không?', 'Is anything passed across?')],
              [q('Trán bị nắng hun', 'A sun-heated forehead'), q('Có sai số vì đo vội không?', 'Is there an error from haste?')],
              [q('Hai thang °C và K', 'The °C and K scales'), q('Một bậc cao như nhau, chỉ khác chỗ bắt đầu đếm.', 'Each step is the same; just the start differs.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đào dưới mặt biển vẫn được, còn dưới 0 K thì không có gì.', 'The picture breaks at one point: you can dig below sea level, but there is nothing below 0 K.'),
            { svg: figA2, alt: q('Bậc thang trên mặt nước.', 'Steps above water.') }),
          {
            id: 'p12tp-a3', type: 'open', kind: 'explain',
            prompt: q('Tủ lạnh nhà con hay làm sữa mau chua. Con sẽ dùng nhiệt kế kiểm tra thế nào cho đáng tin, và chỉnh ra sao?', 'Your fridge keeps turning milk sour too soon. How would you check it reliably with a thermometer, and what would you adjust?'),
            figure: { svg: figA3, alt: q('Tủ lạnh và nhiệt kế.', 'A fridge and a thermometer.') },
            points: [
              q('Để nhiệt kế trong ly nước giữa tủ vài giờ cho cân bằng.', 'Leave it in a glass of water mid-fridge for hours to settle.'),
              q('Đọc nhanh, đo vài chỗ; cánh cửa thường ấm nhất.', 'Read quickly, try several places; the door is often warmest.'),
              q('Ngăn mát nên dưới 5 °C; chuyển sữa vào trong, vặn lạnh hơn.', 'The fridge should be below 5 °C; move milk inside and set it colder.')
            ],
            model: q('Con đặt nhiệt kế vào ly nước để giữa tủ qua đêm, sáng mở ra đọc liền. Sau đó làm lại ở cánh cửa và ngăn dưới. Nếu trên 5 °C thì con vặn lạnh hơn, không nhét đồ quá chật, và để sữa sâu bên trong, vì cánh cửa bị mở hoài nên ấm nhất.', 'I would leave the thermometer in a glass of water mid-fridge overnight and read it at once in the morning, then repeat in the door and bottom shelf. If above 5 °C, I would set it colder, not overfill it, and keep milk deep inside, since the door is opened often and is warmest.'),
            explain: q('Nước trong ly giữ nhiệt lâu, nên lúc mở cửa số không nhảy vội như khi đo không khí.', 'Water changes slowly, so the reading does not jump when you open the door, as it does in air.')
          }
        ],
        mission: q('Chuẩn bị ba tô: nước mát, nước thường, nước ấm vừa tay. Ngâm tay trái vào tô mát, tay phải vào tô ấm một phút, rồi cho cả hai vào tô giữa. Hai tay nói gì? Con tin tay nào?', 'Set out three bowls: cool, plain and comfortably warm water. Left hand in the cool one, right in the warm one for a minute, then both in the middle bowl. What does each hand say? Which do you trust?')
      },
      review: {
        cards: [
          { id: 'p12tp-r1', front: q('Hai vật cân bằng nhiệt khi nào?', 'When are two bodies in thermal equilibrium?'), back: q('Khi nhiệt độ của chúng bằng nhau.', 'When their temperatures are equal.') },
          { id: 'p12tp-r2', front: q('Đổi từ °C sang K thế nào?', 'How do you change °C to K?'), back: q('Cộng thêm 273.', 'Add 273.') },
          { id: 'p12tp-r3', front: q('Độ không tuyệt đối là bao nhiêu °C?', 'What is absolute zero in °C?'), back: q('Khoảng −273 °C.', 'About −273 °C.') },
          { id: 'p12tp-r4', front: q('Vì sao sắt có vẻ lạnh hơn gỗ?', 'Why does iron seem colder than wood?'), back: q('Sắt lấy nhiệt của tay nhanh hơn.', 'It draws heat from your hand faster.') },
          { id: 'p12tp-r5', front: q('Khi nào mới đọc số trên nhiệt kế?', 'When should you read a thermometer?'), back: q('Khi số đã đứng yên.', 'Once the reading holds still.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
