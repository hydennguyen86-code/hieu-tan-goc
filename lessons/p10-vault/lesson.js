/* Lesson: p10-vault — Chuyển hoá năng lượng, nhảy sào (Vật lí 10). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-vault/energy-lab'].model, D = M.draw;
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
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function up(x, y1, y2, c) { return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 7) + ',' + (y2 + 8) + ' L' + x + ',' + y2 + ' L' + (x + 7) + ',' + (y2 + 8), c, 4); }
  function runner(x) { return ball(x + 4, 40, 9, '#fed7aa') + path('M' + (x + 2) + ',50 L' + (x - 4) + ',74 L' + (x + 12) + ',84 L' + (x + 8) + ',98 M' + (x - 4) + ',74 L' + (x - 18) + ',94 M' + (x - 14) + ',64 L' + x + ',58 L' + (x + 14) + ',66', INK, 4); }
  function bar(x) { return path('M' + x + ',98 V36 M' + (x + 56) + ',98 V36 M' + x + ',40 H' + (x + 56), INK, 4); }
  function bend(x) { return path('M' + x + ',98 Q' + (x + 44) + ',66 ' + (x + 6) + ',30', OR, 6); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(runner(84) + sep(116) + bar(138) + sep(214) + big(302, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSwap = centred(runner(80) + arr(106, 130, 64, INK) + ball(152, 40, 10, '#fed7aa') + up(152, 96, 60, BL), 88);
  var figLimit = centred(rect(62, 82, 16, 14, '#60a5fa', 1) + rect(96, 40, 16, 56, '#60a5fa', 1) + path('M52,98 H124', INK, 4) + sep(142) + path('M160,98 Q176,96 188,76 Q198,58 204,34', BL, 5), 72);
  var figStore = centred(bend(66) + sep(120) + path('M146,98 L136,88 L156,80 L136,72 L156,64 L146,56', INK, 4) + ball(146, 44, 9, '#fbbf24') + sep(178) + path('M204,34 Q250,64 204,98', '#a16207', 5) + path('M204,34 L190,64 L204,98', INK, 3), 54);

  /* learning part 2 */
  var figLeak = centred(rect(56, 50, 60, 30, '#4ade80', 3) + arr(124, 150, 64, INK) + rect(158, 50, 42, 30, '#4ade80', 3) + sep(218) + path('M242,92 Q230,78 242,64 Q254,50 242,36 M264,92 Q252,78 264,64 Q276,50 264,36', RD, 4), 37);
  var figSteps = centred(rect(54, 34, 26, 62, '#4ade80', 3) + arr(88, 106, 64, INK) + rect(114, 48, 26, 48, '#4ade80', 3) + arr(148, 166, 64, INK) + rect(174, 62, 26, 34, '#4ade80', 3), 73);
  var figAdd = centred(path('M94,98 V30', OR, 5) + ball(74, 42, 9, '#fed7aa') + path('M80,50 L94,58 M76,52 L72,76 M72,76 L58,90 M72,76 L82,92', INK, 4) + up(118, 90, 44, GN), 109);

  /* learning part 3 */
  var figPump = centred(path('M52,96 H86 V44 H128', INK, 5) + rect(90, 32, 36, 10, '#60a5fa', 1) + rect(54, 82, 28, 12, '#60a5fa', 1) + up(144, 92, 42, BL), 99);
  var figRegen = centred(rect(56, 46, 66, 34, '#60a5fa', 8) + ball(72, 84, 9, INK) + ball(106, 84, 9, INK) + arr(134, 160, 64, GN) + rect(170, 48, 48, 32, '#fff', 4) + rect(219, 58, 6, 12, INK, 1) + rect(175, 53, 24, 22, '#4ade80', 2, GN, 1), 60);

  /* questions */
  var figC1 = card(path('M80,98 L104,30', '#a16207', 8) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figC2 = card(path('M52,72 Q90,92 128,72 M56,72 V98 M124,72 V98', INK, 4) + ball(90, 36, 9, '#fed7aa') + path('M90,46 V62 L82,74 M90,62 L98,74', INK, 4) + sep(148) + big(276, 84, '?', RED, 54), 126);
  var figP1 = card(path('M56,30 H124 M90,30 L62,78', INK, 4) + ball(60, 86, 11, GY) + sep(142) + big(272, 84, '?', RED, 54), 126);
  var figP2 = card(ball(82, 64, 28, '#e2e8f0') + ball(74, 54, 5, '#cbd5e1') + ball(92, 72, 7, '#cbd5e1') + sep(126) + bar(146) + sep(222) + big(306, 84, '?', RED, 54), 126);
  var figP3 = card(path('M50,94 Q62,94 72,54 Q82,18 94,58 Q104,98 118,82 Q130,56 142,68 Q152,82 164,94', INK, 5) + sep(184) + big(288, 84, '?', RED, 54), 126);
  var figP4 = card(path('M52,96 H86 L142,46', INK, 5) + ball(64, 84, 9, '#fbbf24') + sep(162) + big(280, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M52,96 H86 V44 H128', INK, 5) + rect(90, 32, 36, 10, '#60a5fa', 1) + sep(150) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card(path('M50,42 L136,96 H50 Z', INK, 4) + rect(78, 34, 32, 18, '#f87171', 4) + sep(156) + big(276, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 46, 50, 32, '#bbf7d0', 3) + ball(81, 62, 8, '#fff') + arr(116, 140, 62, INK) + rect(150, 46, 50, 32, '#fde68a', 3) + ball(175, 62, 8, '#fff') + sep(220) + big(306, 84, '?', RED, 54), 126);
  var figA3 = card(ball(84, 52, 18, '#fde047') + rect(76, 72, 16, 14, GY, 2) + sep(124) + rect(150, 36, 30, 60, '#fff', 4) + ball(165, 66, 6, RD) + sep(206) + big(302, 84, '?', RED, 54), 126);
  var figSummary = centred(runner(80) + arr(106, 126, 64, INK) + bend(142) + arr(176, 196, 64, INK) + bar(214), 34);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-vault',
    version: 1,
    minutes: 45,
    summary: q('Động năng, thế năng, năng lượng đàn hồi đổi qua lại. Đà cho bao nhiêu thì lên cao bấy nhiêu, trừ phần hao và cộng công thêm vào.', 'Kinetic, potential and elastic energy trade places. Your run sets your height, minus losses, plus any work added.'),
    terms: [q('động năng', 'kinetic energy'), q('thế năng đàn hồi', 'elastic potential energy'), q('cơ năng', 'mechanical energy'), q('hao phí', 'energy loss')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật Lý Thể Thao', verified: '2026-12-27', title: q('Nhảy sào: cây sào cong cất năng lượng', 'Pole vault: the bent pole stores energy (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dWlwLmUePNk' },
      { kind: 'video', lang: 'en', source: 'Joseph Isosaki', verified: '2026-12-27', title: q('Vật lí của nhảy sào (tiếng Anh)', 'How does pole vaulting actually work?'), url: 'https://www.youtube.com/watch?v=jttqFh_xKms' }
    ],
    steps: {
      hook: {
        scenario: q('Kỉ lục nhảy sào của nam đã qua mốc 6 m. Sào ngày càng dài, càng dẻo, càng xịn. Vậy mà chưa ai tới được 7 m.', 'The men’s pole vault record is past 6 m. Poles keep getting longer, springier and better. Yet nobody has reached 7 m.'),
        prompt: q('Cái gì chặn họ lại?', 'What is holding them back?'),
        figure: { svg: figHook, alt: q('Người chạy đà và xà ngang.', 'A runner and a crossbar.') },
        options: [
          { text: q('Chưa ai làm được cây sào đủ dài', 'Nobody can make a pole long enough') },
          { text: q('Gió trên cao thổi họ tạt xuống', 'The wind up there blows them down') },
          { text: q('Con người chỉ chạy nhanh được tới đó', 'People can run just so fast') }
        ],
        answer: 2,
        reveal: q('Sào không tự có năng lượng, nó chỉ cất rồi trả lại cái đà. Chạy chừng 10 m/s mà đổi hết ra độ cao thì được khoảng 5 m. Bụng người vốn đã cao sẵn 1 m, tay kéo thêm chút nữa, cộng lại là hơn 6 m. Muốn hơn nhiều thì phải chạy nhanh hơn.', 'A pole has no energy of its own; it stores the run and gives it back. Running at about 10 m/s, all turned into height, gives about 5 m. The belly is already 1 m up and the arms add a little, so the sum is just over 6 m. To go much higher, run faster.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-vault/energy-lab',
        tasks: [
          { id: 'p10ec-t1', auto: true, text: q('Mở Còn đủ hay hụt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open All there or not. Get 4 cases right on the first guess.') },
          { id: 'p10ec-t2', auto: true, text: q('Mở Lên cao tới đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How high does it go. Get 4 cases right on the first guess.') },
          { id: 'p10ec-t3', auto: false, text: q('Tìm trong nhà một món cất năng lượng bằng cách uốn, kéo hay nén. Kể tên rồi đánh dấu.', 'Find something at home that stores energy by bending, stretching or squeezing. Name it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đổi đi đổi lại', 'Trading back and forth'), items: [
              { svg: figSwap, alt: q('Người đang chạy; người ở trên cao.', 'A person running; a person up high.'), text: q('Không ai thêm bớt thì **½·m·v² = m·g·h**. Hai vế đều có **m**, nên nặng hay nhẹ cũng thế.', 'With nothing added or lost, **½·m·v² = m·g·h**. Both sides hold **m**, so heavy or light is the same.') },
              { svg: figLimit, alt: q('Cột thấp, cột cao gấp bốn; đường cong dốc lên.', 'A low bar and a bar four times as tall; a rising curve.'), text: q('Rút ra **h = v² : (2·g)**. Tốc độ quyết định độ cao, và nó được tính **bình phương**.', 'This gives **h = v² : (2·g)**. Speed decides the height, and it counts **squared**.') },
              { svg: figStore, alt: q('Sào cong, lò xo bị nén, cây cung.', 'A bent pole, a squeezed spring, a bow.'), text: q('Vật bị uốn, kéo hay nén cất **thế năng đàn hồi**. Sào cong là cái **kho**: giữ một chút rồi trả.', 'Things bent, stretched or squeezed store **elastic energy**. The bent pole is a **store**: it holds, then returns.') }
          ] },
          { type: 'check', question: mc('p10ec-c1', 'predict',
            q('Ngày trước sào làm bằng gỗ cứng, gần như không uốn. Cùng tốc độ chạy, người nhảy sào gỗ sẽ thế nào?', 'Poles were once stiff wood that hardly bent. At the same running speed, how would the jump go?'),
            [
              [q('Cao hơn, vì gỗ nặng đẩy mạnh hơn', 'Higher, since heavy wood pushes harder'), q('Cây sào có tự sinh ra năng lượng không?', 'Can the pole make energy of its own?')],
              [q('Thấp hơn, vì đà mất bớt khi sào khựng', 'Lower, as speed is lost when the pole jars'), q('Sào cứng cắm xuống thì giật mạnh, một phần đà hoá thành rung và nóng.', 'A stiff pole jars as it lands, and part of the run turns to shaking and heat.'), true],
              [q('Y hệt, vì sào nào cũng chỉ là cái gậy', 'Just the same, any pole is just a stick'), q('Sào uốn cong thì năng lượng nằm ở đâu lúc ấy?', 'When a pole bends, where is the energy just then?')],
              [q('Không nhảy nổi, sào gỗ gãy ngay', 'Impossible, the wood snaps at once'), q('Ngày trước người ta đã thi bằng gì?', 'What did people compete with back then?')]
            ],
            q('Kỉ lục leo từng chút khi sào đổi từ gỗ sang tre, sang kim loại. Tới sào sợi thuỷ tinh thì nó nhảy vọt.', 'Records crept up as poles went from wood to bamboo to metal. With fibreglass they leapt.'),
            { svg: figC1, alt: q('Một cây sào gỗ thẳng.', 'A straight wooden pole.') }) },
          { type: 'chain', title: q('Hụt đi và thêm vào', 'Lost and added'), items: [
              { svg: figLeak, alt: q('Thanh dài thành thanh ngắn và hơi nóng.', 'A long bar becomes a shorter bar plus heat.'), text: q('Ma sát và không khí biến một phần thành **nhiệt**. Nó **không biến mất**, chỉ khó gom lại.', 'Friction and air turn part of it into **heat**. It has **not vanished**; it is just hard to gather.') },
              { svg: figSteps, alt: q('Ba cột thấp dần sau mỗi lần đổi.', 'Three bars, shorter after each change.'), text: q('Mỗi lần đổi dạng là một lần **hụt**. Vì vậy đường đi **càng ít bước đổi** thì càng tiết kiệm.', 'Each change of form **loses** some. So the path with **fewer changes** wastes less.') },
              { svg: figAdd, alt: q('Người bám sào, mũi tên đi lên.', 'A person on the pole, an arrow up.'), text: q('Lực khác có thể **thêm công**: lên gần đỉnh, người nhảy còn **chống tay** đẩy mình lên nữa.', 'Other forces can **add work**: near the top the vaulter still **pushes off** with the arms.') }
          ] },
          { type: 'check', question: mc('p10ec-c2', 'explain',
            q('Nhún trên bạt lò xo, lần nào cũng có hao hụt. Vậy sao con vẫn nhún được cao dần lên?', 'Every bounce on a trampoline loses some energy. So how can you bounce higher and higher?'),
            [
              [q('Vì bạt nóng lên nên đẩy khoẻ hơn', 'Because the mat warms and pushes harder'), q('Nóng lên là được thêm hay đang hao đi?', 'Is warming a gain or a loss here?')],
              [q('Vì con nhẹ dần đi sau mỗi lần nhún', 'Because you get lighter with each bounce'), q('Lên cân sau khi nhún, số có đổi không?', 'Would the scales change after bouncing?')],
              [q('Vì mỗi lần chân con lại đạp thêm công', 'Because your legs add work at each push'), q('Đứng cứng đờ trên bạt thì sẽ thấp dần.', 'Stand stiff on the mat and you sink lower each time.'), true],
              [q('Vì trọng lực yếu đi khi con ở trên cao', 'Because gravity weakens when you are up there'), q('Lên cao vài mét thì g đổi được bao nhiêu?', 'How much does g change over a few metres?')]
            ],
            q('Mỗi lúc chỉ một người nhún, có lưới quanh, không lộn nhào. Nhiều ca gãy tay chân xảy ra lúc mấy bạn nhún chung.', 'A single bouncer at a time, a net around, no flips. Many broken bones happen when several children bounce together.'),
            { svg: figC2, alt: q('Một bạn nhún trên bạt.', 'A child bouncing on a mat.') }) },
          { type: 'chain', title: q('Cất để dành', 'Saving it for later'), items: [
              { svg: figPump, alt: q('Nước được đưa từ hồ thấp lên hồ cao.', 'Water moved from a low lake to a high lake.'), text: q('Thuỷ điện **tích năng**: lúc dư điện thì bơm nước lên cao, lúc thiếu thì **xả xuống** quay tua-bin.', '**Pumped storage**: when power is spare, water goes up; when it is short, water **runs down** through turbines.') },
              { svg: figRegen, alt: q('Xe chậm lại, pin đầy thêm.', 'A car slows and its battery fills.'), text: q('Phanh thường đốt động năng thành nhiệt. Xe điện **phanh tái sinh** đưa một phần **về pin**.', 'Ordinary brakes burn motion into heat. Electric cars use **regenerative braking** to send part **back to the battery**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi người như một chấm ở ngang bụng. Thật ra người nhảy sào uốn mình, bụng có thể đi thấp hơn xà.', 'Here a person is a dot at belly height. Real vaulters curl over, so the belly may even pass below the bar.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lúc đầu có bao nhiêu, hao ở đâu, ai thêm vào?', 'Ask: how much was there at first, where did some leak, who added more?') },
        keyPoints: [
          { svg: figSwap, alt: q('Đà đổi thành độ cao.', 'A run turned into height.'), text: q('½·m·v² = m·g·h, không cần m.', '½·m·v² = m·g·h, no need for m.') },
          { svg: figStore, alt: q('Sào cong là cái kho.', 'A bent pole is a store.'), text: q('Sào chỉ cất rồi trả lại.', 'A pole just stores and returns.') },
          { svg: figSteps, alt: q('Mỗi lần đổi hụt một ít.', 'A little lost at each change.'), text: q('Đổi nhiều lần thì hụt nhiều.', 'More changes, more loss.') }
        ],
        links: [
          { lesson: 'p10-energy', note: q('Con đã có công thức động năng, thế năng và mốc độ cao. Nay con dùng chúng để đoán một cú nhảy thật.', 'You have the formulas for kinetic and potential energy. Now use them to predict a real jump.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ec-p1', 'find-error',
            q('Thầy kéo quả nặng treo dây tới sát mũi mình rồi thả. Một bạn la: “Nó quay về sẽ đập vỡ mũi thầy!” Bạn ấy nhầm ở đâu?', 'A teacher pulls a hanging weight to his nose and lets go. A pupil cries: “It will smash your nose on the way back!” Where is the slip?'),
            [
              [q('Quả nặng đứng luôn ở đáy, không quay về', 'The weight stops at the bottom for good'), q('Ở đáy nó đang nhanh nhất hay chậm nhất?', 'At the bottom, is it fastest or slowest?')],
              [q('Dây treo sẽ dài ra nên quả nặng né sang', 'The string stretches, so the weight swerves'), q('Dây có đổi được đường đi nhiều vậy không?', 'Can the string change the path that much?')],
              [q('Mũi thầy rất cứng nên không sao hết', 'The teacher’s nose is tough, so no harm'), q('Vì sao thầy lại không cần thử độ cứng ấy?', 'Why does he never have to test that?')],
              [q('Nó không thể lên cao hơn chỗ được thả', 'It cannot rise above where it was released'), q('Không ai thêm năng lượng thì chỉ tới đó, thường còn thấp hơn chút.', 'With nothing added, that is the most, and usually a little less.'), true]
            ],
            q('Điều kiện là buông nhẹ, không đẩy, và thầy đứng im. Đẩy một chút thôi là đã thêm năng lượng. Trò này để thầy cô làm, con đừng tự thử.', 'It works if he lets go gently and stands still. Even a small push adds energy. Leave this trick to teachers; do not try it yourself.'),
            { svg: figP1, alt: q('Quả nặng treo dây được kéo lệch.', 'A hanging weight pulled aside.') }),
          mc('p10ec-p2', 'what-if',
            q('Trên Mặt Trăng, g chỉ bằng một phần sáu. Nếu vẫn lấy đà nhanh được như ở nhà thì nhảy sào ra sao?', 'On the Moon g is just a sixth. What if a vaulter could still run up as fast as at home?'),
            [
              [q('Thấp hơn, vì không có không khí nâng đỡ', 'Lower, with no air to hold them up'), q('Trên Trái Đất, không khí nâng hay cản?', 'On Earth, does air lift or drag here?')],
              [q('Cao như nhà, vì vẫn chừng ấy động năng', 'The same, as the kinetic energy is the same'), q('Cùng số tiền, mua món rẻ hơn thì được bao nhiêu?', 'With the same money, how much of a cheaper thing can you buy?')],
              [q('Cao hơn nhiều, vì nâng lên ít tốn hơn', 'Far higher, since rising costs less'), q('Mỗi mét lên cao chỉ tốn một phần sáu.', 'Each metre up costs a sixth as much.'), true],
              [q('Bay luôn ra vũ trụ, không rơi về nữa', 'Off into space, never to come down'), q('Phi hành gia nhảy trên đó có rơi xuống không?', 'Did astronauts who jumped there come down?')]
            ],
            q('Nói “nếu” là có lí do: ở đó chân bám đất kém và áo rất nặng, nên phi hành gia nhảy lò cò chứ không chạy nước rút.', 'The “if” matters: feet grip poorly there and the suit is heavy, so astronauts hopped along and never sprinted.'),
            { svg: figP2, alt: q('Mặt Trăng và xà ngang.', 'The Moon and a crossbar.') }),
          mc('p10ec-p3', 'explain',
            q('Tàu lượn được kéo lên đỉnh đầu tiên rồi thả trôi, không có động cơ. Vì sao các đỉnh sau luôn thấp hơn đỉnh đầu?', 'A coaster is hauled up the first hill and then rolls with no engine. Why are later hills always lower than the first?'),
            [
              [q('Vì xây thấp dần thì đỡ tốn sắt và chụp ảnh đẹp hơn', 'Because shrinking hills save steel and look better in photos'), q('Nếu xây đỉnh sau cao hơn hẳn thì tàu có qua nổi không?', 'If a later hill were much higher, could the train get over?')],
              [q('Vì dọc đường đã hao bớt, không đủ lên lại chỗ cũ', 'Because some is lost on the way, too much to climb back'), q('Ma sát ở bánh và gió lấy đi một phần.', 'Friction in the wheels and the wind take a share.'), true],
              [q('Vì tàu nhẹ dần đi sau mỗi vòng do khách sợ quá mà sụt cân', 'Because the train gets lighter as frightened riders lose weight'), q('Khối lượng có nằm lại trong phép đổi này không?', 'Does mass even stay in this trade?')],
              [q('Vì ở đỉnh sau trọng lực kéo mạnh hơn hẳn so với đỉnh đầu', 'Because gravity pulls much harder at the later hills than the first'), q('Đi vài trăm mét thì g có đổi không?', 'Does g change over a few hundred metres?')]
            ],
            q('Có loại tàu dùng nam châm phóng thêm giữa đường, khi đó đỉnh sau cao hơn được. Lại là chuyện thêm công từ ngoài vào.', 'Some coasters get a magnetic launch halfway, and then a later hill can be higher. Once more, work is added from outside.'),
            { svg: figP3, alt: q('Đường tàu lượn có đỉnh thấp dần.', 'A coaster track with shrinking hills.') }),
          {
            id: 'p10ec-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bạn trượt ván tới chân dốc trơn với vận tốc 14 m/s rồi thôi đạp. Lấy g = 9,8 m/s². Bỏ qua ma sát, bạn lên cao được bao nhiêu mét?', 'A skater reaches a smooth slope at 14 m/s and stops pushing. Take g = 9.8 m/s². With no friction, how many metres up does the skater get?'),
            figure: { svg: figP4, alt: q('Con dốc và quả bóng ở chân dốc.', 'A slope with a ball at the bottom.') },
            answer: 10, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 20, feedback: q('Con chia v² cho g. Trong công thức động năng còn số nào nữa?', 'You divided v² by g. Which other number sits in the kinetic energy formula?') },
              { value: 196, feedback: q('Đó mới là v². Phần nâng lên mỗi mét tốn bao nhiêu?', 'That is just v². What does each metre of rise cost?') }
            ],
            wrongFeedback: q('Động năng đổi hết thành thế năng. Khối lượng có cần biết không?', 'All the kinetic energy becomes potential. Do you need the mass?'),
            hint: q('14² = 196 và 2 × 9,8 = 19,6.', '14² = 196 and 2 × 9.8 = 19.6.'),
            explain: q('h = 14² : (2 × 9,8) = 196 : 19,6 = 10 m. Dốc thoải hay dốc đứng cũng chừng ấy, chỉ khác quãng đường. Trượt thật thì thấp hơn, và luôn đội mũ.', 'h = 14² : (2 × 9.8) = 196 : 19.6 = 10 m. A gentle or a steep slope gives the same height, just a different distance. Real skating gets less, and always wear a helmet.')
          },
          {
            id: 'p10ec-p5', type: 'order', kind: 'predict',
            prompt: q('Theo dòng năng lượng của một cú nhảy sào. Xếp cho đúng thứ tự.', 'Follow the energy through a pole vault. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cơ chân đổi đồ ăn thành tốc độ chạy', 'Legs turn food into running speed') },
              { text: q('Sào cắm xuống, uốn cong, cất năng lượng', 'The pole plants, bends and stores energy') },
              { text: q('Sào duỗi ra, nâng người lên cao', 'The pole straightens and lifts the body') },
              { text: q('Người rơi xuống, nệm lún và nóng lên', 'The body falls; the mat sinks and warms') }
            ],
            wrongFeedback: q('Lúc sào cong nhất, người đã lên cao chưa?', 'When the pole is bent most, is the body high yet?'),
            hint: q('Chạy, uốn, duỗi, rơi xuống nệm.', 'Run, bend, straighten, land on the mat.'),
            explain: q('Tấm nệm dày làm quãng dừng dài ra, nên lực nhỏ đi. Cuối cùng gần hết năng lượng nằm trong hơi ấm của nệm và không khí.', 'The thick mat makes the stopping distance longer, so the force is smaller. In the end almost all the energy sits in the warmth of mat and air.')
          },
          mc('p10ec-p6', 'compute',
            q('Ban đêm dư điện, nhà máy dùng 80 MWh bơm nước lên hồ. Ban ngày xả xuống, lấy lại 75% phần ấy. Được bao nhiêu?', 'At night a plant uses 80 MWh of spare power to pump water uphill. By day it runs down and returns 75% of that. How much comes back?'),
            [
              [q('60 MWh', '60 MWh'), q('80 × 0,75.', '80 × 0.75.'), true],
              [q('20 MWh', '20 MWh'), q('Đó là phần hao dọc đường. Đề hỏi phần nào?', 'That is what was lost. Which part is asked for?')],
              [q('5 MWh', '5 MWh'), q('Con lấy 80 trừ 75. Phần trăm có trừ thẳng như vậy được không?', 'You took 75 from 80. Can a percentage be subtracted like that?')],
              [q('155 MWh', '155 MWh'), q('Xả ra mà nhiều hơn bơm vào thì ai cho thêm?', 'More out than in? Who added it?')]
            ],
            q('Lỗ một phần tư mà vẫn đáng làm, vì điện nửa đêm thừa còn buổi tối thì thiếu. Cái hồ giống một cục pin khổng lồ.', 'A quarter is lost, yet it pays, as power is spare at midnight and short in the evening. The lake works like a giant battery.'),
            { svg: figP6, alt: q('Hồ nước ở trên cao.', 'A lake high up.') })
        ]
      },
      apply: {
        intro: q('Con đèo dài, tờ tiền đổi đi đổi lại, và cái công tắc đèn.', 'A long mountain pass, money changed twice, and a light switch.'),
        questions: [
          mc('p10ec-a1', 'real-world',
            q('Xe đang xuống đèo dài. Bác tài định tắt máy cho xe tự trôi, “đỡ tốn xăng”. Con nói gì?', 'The car is going down a long pass. The driver wants to switch off the engine and coast “to save petrol”. What do you say?'),
            [
              [q('Bác để máy nổ, về số thấp cho máy hãm bớt', 'Keep it running in a low gear so the engine holds it back'), q('Cả độ cao con đèo phải trút đi đâu đó; đừng dồn hết vào phanh.', 'All that height must go somewhere; do not dump it all on the brakes.'), true],
              [q('Bác cứ tắt máy, rồi bóp phanh suốt cho chắc ăn', 'Switch off, and keep the brakes on all the way'), q('Phanh nóng quá thì còn ăn không?', 'Do brakes still grip when far too hot?')],
              [q('Bác về số mo, xe trôi càng nhanh càng sớm tới', 'Use neutral, the faster it rolls the sooner we arrive'), q('Tới khúc cua thì sao?', 'And at the next bend?')],
              [q('Bác tắt máy đi, xuống dốc thì xe đâu cần máy', 'Switch off, a car needs no engine downhill'), q('Tay lái và phanh nhờ cái gì trợ lực?', 'What helps the steering and brakes?')]
            ],
            q('Tắt máy thì phanh và tay lái mất trợ lực, nặng trịch. Xe đời mới để số mà nhả ga xuống dốc thì gần như không phun xăng, nên cũng chẳng tốn hơn.', 'With the engine off, brakes and steering lose their assistance and turn very heavy. Modern cars rolling downhill in gear inject almost no fuel anyway, so little is saved.'),
            { svg: figA1, alt: q('Xe đi xuống con dốc dài.', 'A car going down a long slope.') }),
          mc('p10ec-a2', 'connect',
            q('Đi du lịch, An đổi tiền Việt sang tiền nước bạn, về lại đổi ngược. Chẳng mua gì mà mỗi lần đổi vẫn hụt một ít. Giống chuyện nào?', 'On a trip An changes money, then changes it back at home. Nothing was bought, yet a little went missing each time. Which story is that like?'),
            [
              [q('Chân đạp thêm vào bạt nhún', 'Legs pushing on a trampoline'), q('Tiền của An có ai cho thêm không?', 'Did anyone give An extra money?')],
              [q('Quả nặng sơn màu khác', 'Painting a weight another colour'), q('Trong chuyện đổi tiền có gì bị hụt không?', 'Did something go missing with the money?')],
              [q('Thang máy kéo người lên', 'A lift pulling people up'), q('Ai trả phần kéo ấy, còn An thì ai trả?', 'Who pays for the lift, and who pays An?')],
              [q('Bơm nước lên hồ rồi xả xuống', 'Pumping water up, then letting it down'), q('Đổi đi đổi lại, lượt nào cũng mất phí.', 'Back and forth, each change costs a fee.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiền phí vào túi người khác và vẫn là tiền, còn năng lượng hao thì tản thành hơi ấm, khó gom lại.', 'The picture breaks at one point: the fee lands in someone’s pocket and is still money, while lost energy spreads out as warmth and is hard to gather.'),
            { svg: figA2, alt: q('Hai tờ tiền khác màu.', 'Two banknotes of different colours.') }),
          {
            id: 'p10ec-a3', type: 'open', kind: 'explain',
            prompt: q('Em hỏi: “Cô dạy năng lượng luôn được bảo toàn. Vậy sao mẹ cứ bắt tắt đèn?” Con giải thích sao?', 'Your little sister asks: “Teacher says energy is always conserved. So why must we switch off the lights?” How do you explain it?'),
            figure: { svg: figA3, alt: q('Bóng đèn và công tắc.', 'A bulb and a switch.') },
            points: [
              q('Bảo toàn là tổng không đổi.', 'Conserved means the total never changes.'),
              q('Dùng xong nó tản thành hơi ấm, khó dùng lại.', 'After use it spreads as warmth, hard to reuse.'),
              q('Làm ra điện tốn than, nước và tiền.', 'Making electricity costs coal, water and money.')
            ],
            model: q('Đúng là tổng năng lượng không mất. Nhưng điện qua bóng đèn rồi thì thành hơi ấm tản khắp phòng, không gom lại để thắp đèn được nữa. Muốn có điện mới phải đốt thêm than, xả thêm nước, trả thêm tiền. Mình tiết kiệm cái dễ dùng, chứ không phải tổng.', 'True, the total is never lost. But once electricity has passed through the bulb it is warmth spread around the room, and cannot be gathered to light the bulb again. New power means burning more coal, using more water and paying more. We save the useful kind, not the total.'),
            explain: q('Thứ ngốn điện nhất trong nhà thường là máy lạnh, máy nước nóng, bếp điện. Tắt đúng mấy món ấy lợi hơn nhiều.', 'The hungriest things at home are usually the air conditioner, water heater and electric hob. Switching those off counts for far more.')
          }
        ],
        mission: q('Đặt quả bóng nhỏ lên trên quả bóng to, thả cả hai rơi cùng lúc từ ngang gối ở ngoài sân. Quả nhỏ vọt cao hơn chỗ thả! Nó lấy thêm năng lượng từ ai? Đứng lùi lại, đừng cúi mặt trên bóng.', 'Set a small ball on a big ball and drop both together from knee height outdoors. The small ball shoots higher than where it began! Who gave it more energy? Stand back and keep your face away from above it.')
      },
      review: {
        cards: [
          { id: 'p10ec-r1', front: q('Vì sao sào không tự đẩy người lên cao vô hạn?', 'Why can a pole not throw a person ever higher?'), back: q('Nó chỉ cất đà rồi trả lại.', 'It just stores the run and gives it back.') },
          { id: 'p10ec-r2', front: q('Độ cao lên được tính từ vận tốc ra sao?', 'How does height follow from speed?'), back: q('h = v² : (2·g).', 'h = v² : (2·g).') },
          { id: 'p10ec-r3', front: q('Phần cơ năng bị hao đi đâu?', 'Where does lost mechanical energy go?'), back: q('Thành nhiệt, không biến mất.', 'Into heat; it does not vanish.') },
          { id: 'p10ec-r4', front: q('Khi nào vật lên được cao hơn chỗ thả?', 'When can a thing rise above its release point?'), back: q('Khi có lực khác thêm công vào.', 'When another force adds work.') },
          { id: 'p10ec-r5', front: q('Thuỷ điện tích năng cất điện bằng gì?', 'How does pumped storage save power?'), back: q('Bằng nước được bơm lên hồ cao.', 'With water pumped to a high lake.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
