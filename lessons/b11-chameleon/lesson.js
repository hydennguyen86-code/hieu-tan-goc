/* Lesson: b11-chameleon — Tắc kè hoa: tinh thể guanine, màu cấu trúc, tín hiệu (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-chameleon/skin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', LG = '#4ade80', YL = '#facc15';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function cham(x, y, c) { var P = function (a, b) { return (x + a) + ',' + (y + b); }; return path('M' + P(-26, 8) + ' Q' + P(-43, 6) + ' ' + P(-42, 17) + ' Q' + P(-40, 27) + ' ' + P(-32, 24) + ' Q' + P(-26, 20) + ' ' + P(-31, 15) + ' Q' + P(-35, 13) + ' ' + P(-36, 17), INK, 3) + path('M' + P(-12, 11) + ' L' + P(-16, 20) + ' V' + (y + 28) + ' M' + P(12, 10) + ' L' + P(17, 19) + ' V' + (y + 28), INK, 4) + '<path d="M' + P(-28, 10) + ' Q' + P(-20, -16) + ' ' + P(8, -13) + ' L' + P(10, -30) + ' Q' + P(24, -22) + ' ' + P(42, -4) + ' Q' + P(36, 4) + ' ' + P(23, 5) + ' Q' + P(8, 20) + ' ' + P(-28, 10) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + P(40, -3) + ' H' + (x + 28), INK, 2) + ball(x + 22, y - 9, 6, '#fff') + '<circle cx="' + (x + 24) + '" cy="' + (y - 9) + '" r="2" fill="' + INK + '"/>'; }
  function grid(x, y, n, m, d, c) { var s = '', i, j; for (i = 0; i < m; i++) for (j = 0; j < n; j++) s += ball(x + j * d, y + i * d, 4, c); return s; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cham(98, 60, LG) + path('M56,90 H142', '#a16207', 5) + sep(166) + ques(283, 84), 126);

  /* learning part 1 */
  var figLayers = centred(rect(56, 28, 96, 24, '#fde047', 4) + rect(56, 52, 96, 44, '#fff', 4) + grid(68, 63, 7, 3, 12, '#cbd5e1'), 96);
  var figBounce = centred(grid(62, 74, 7, 2, 14, '#cbd5e1') + path('M70,30 L98,66 M98,66 L126,30 M116,32 L126,30 L127,41', BL, 4), 96);
  var figGreen = centred(rect(56, 44, 26, 38, '#fde047', 5) + path('M90,63 H104 M97,56 V70', INK, 4) + rect(112, 44, 26, 38, '#60a5fa', 5) + path('M148,57 H162 M148,69 H162', INK, 4) + rect(172, 44, 26, 38, LG, 5), 73);

  /* learning part 2 */
  var figStretch = centred(grid(62, 48, 4, 4, 11, '#93c5fd') + path('M108,64 H126 M119,57 L126,64 L119,71', INK, 4) + grid(140, 38, 4, 4, 17, YL), 74);
  var figTalk = centred(cham(98, 60, YL) + path('M76,30 L70,20 M98,28 V17 M146,40 L154,32', OR, 4) + path('M56,90 H142', '#a16207', 5), 95);
  var figSun = centred(cham(98, 66, '#57534e') + ball(70, 26, 8, '#fde047') + path('M82,32 L88,37', OR, 4) + path('M56,96 H142', '#a16207', 5), 101);

  /* learning part 3 */
  var figDeep = centred(rect(56, 26, 96, 28, '#dbeafe', 4) + grid(66, 35, 8, 2, 11, '#93c5fd') + rect(56, 54, 96, 42, '#fff', 4) + ball(72, 68, 7, '#cbd5e1') + ball(94, 82, 9, '#cbd5e1') + ball(114, 66, 8, '#cbd5e1') + ball(136, 80, 7, '#cbd5e1'), 96);
  var figWing = centred('<path d="M104,62 Q70,18 58,40 Q54,64 104,66 Q62,76 72,94 Q90,102 104,70 Q118,102 136,94 Q146,76 104,66 Q154,64 150,40 Q138,18 104,62 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + path('M104,52 V84', INK, 5), 96);

  /* questions */
  var figC1 = card(rect(60, 34, 80, 62, '#e0f2fe', 6) + rect(82, 56, 36, 26, YL, 5) + sep(158) + ques(279, 84), 126);
  var figC2 = card(rect(60, 30, 80, 66, '#fff', 3) + path('M74,30 V96 M100,30 V96 M126,30 V96 M60,46 H140 M60,64 H140 M60,82 H140', RD, 6) + sep(158) + ques(279, 84), 126);
  var figP1 = card('<path d="M62,62 H142 Q138,96 102,96 Q66,96 62,62 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + path('M116,56 L138,24', INK, 8) + sep(160) + ques(280, 84), 126);
  var figP2 = card(rect(60, 28, 88, 22, '#fff', 4, GY) + rect(60, 54, 88, 42, '#fff', 4) + grid(72, 65, 6, 3, 12, '#cbd5e1') + path('M92,30 L116,48 M116,30 L92,48', RD, 4) + sep(166) + ques(283, 84), 126);
  var figP3 = card(cham(98, 60, LG) + path('M56,90 H142', '#a16207', 5) + sep(166) + ques(283, 84), 126);
  var figP4 = card(ball(72, 70, 10, '#cbd5e1') + ball(136, 70, 10, '#cbd5e1') + path('M72,42 H136 M80,35 L72,42 L80,49 M128,35 L136,42 L128,49', BL, 4) + sep(164) + ques(282, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(cham(94, 60, LG) + path('M136,60 H176', '#f472b6', 5) + ball(184, 60, 5, INK) + sep(206) + ques(303, 84), 126);
  var figA1 = card(rect(60, 28, 84, 68, '#f8fafc', 5) + path('M74,28 V96 M88,28 V96 M102,28 V96 M116,28 V96 M130,28 V96', GY, 3) + sep(162) + ques(281, 84), 126);
  var figA2 = card(ball(100, 62, 34, '#e2e8f0') + path('M100,28 V44 M124,38 L114,50 M134,62 H116', RD, 5) + path('M126,86 L113,74 M100,96 V80', GN, 5) + ball(100, 62, 9, '#fff') + sep(158) + ques(279, 84), 126);
  var figA3 = card(cham(106, 72, '#57534e') + rect(56, 28, 100, 76, 'none', 4, GY) + sep(174) + ques(287, 84), 126);
  var figSummary = centred(grid(62, 48, 4, 4, 11, '#93c5fd') + path('M108,64 H126 M119,57 L126,64 L119,71', INK, 4) + grid(140, 38, 4, 4, 17, YL), 74);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-chameleon',
    version: 1,
    minutes: 45,
    summary: q('Da tắc kè hoa có các tinh thể nhỏ xếp hàng, dội lại một màu tuỳ khoảng cách. Khi kích động, chúng giãn ra và da ngả sang vàng, cam. Màu là lời nhắn.', 'A chameleon’s skin has rows of tiny crystals whose spacing picks a colour. Excited, they spread and the skin turns yellow or orange. Colour is a message.'),
    terms: [q('tinh thể guanine', 'guanine crystals'), q('màu cấu trúc', 'structural colour'), q('sắc tố', 'pigment'), q('tín hiệu', 'signal')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dưới Tán Lá', verified: '2026-12-27', title: q('Tắc kè hoa đổi màu như thế nào?', 'How does a chameleon change colour? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HN-Yi1666Og' },
      { kind: 'video', lang: 'en', source: 'UVIBE WORLD', verified: '2026-12-27', title: q('Tắc kè hoa đổi màu: bí mật của tinh thể nhỏ (tiếng Anh)', 'How chameleons change colour: the nanocrystal secret'), url: 'https://www.youtube.com/watch?v=J-N5_d034nQ' }
    ],
    steps: {
      hook: {
        scenario: q('Một con tắc kè hoa đực đang xanh như lá. Một con đực khác bò tới. Vài phút sau, con thứ nhất rực lên màu vàng cam.', 'A male chameleon is as green as a leaf. Another male creeps up. Within minutes the first is glowing yellow and orange.'),
        prompt: q('Màu mới ở đâu ra?', 'Where does the new colour come from?'),
        figure: { svg: figHook, alt: q('Tắc kè hoa xanh trên cành.', 'A green chameleon on a branch.') },
        options: [
          { text: q('Nó chép màu của con kia', 'It copies the other one') },
          { text: q('Nó bơm mực vàng vào da', 'It pumps yellow ink into its skin') },
          { text: q('Tinh thể trong da nới khoảng cách', 'Crystals in its skin space out') }
        ],
        answer: 2,
        reveal: q('Da nó có vô số tinh thể nhỏ xếp thành hàng. Chúng dội lại một màu, tuỳ khoảng cách giữa các hàng. Lúc nghỉ, các hàng sát nhau và dội màu xanh. Lúc kích động, tế bào nới các hàng ra xa, màu dội lại đổi sang vàng, cam. Không có giọt mực nào được bơm thêm.', 'Its skin holds a vast number of tiny crystals in rows. They send back one colour, set by the gap between rows. At rest the rows are close and send back blue. When it is excited, cells spread the rows and the colour shifts to yellow and orange. Not a drop of ink is added.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-chameleon/skin-lab',
        tasks: [
          { id: 'b11cl-t1', auto: true, text: q('Mở Màu từ đâu ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where colour comes from. Get 4 cases right on the first guess.') },
          { id: 'b11cl-t2', auto: true, text: q('Mở Nó đang nói gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is it saying. Get 4 cases right on the first guess.') },
          { id: 'b11cl-t3', auto: false, text: q('Tìm trong nhà một thứ đổi màu khi con nghiêng nó, và một thứ nghiêng kiểu gì cũng một màu. Kể hai thứ ấy rồi đánh dấu.', 'Find one thing at home that changes colour when you tilt it, and one that stays the same however you turn it. Tell someone both, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Màu xanh không cần mực xanh', 'Green without green ink'), items: [
              { svg: figLayers, alt: q('Lớp vàng ở trên, lớp hạt ở dưới.', 'A yellow layer above, grains below.'), text: q('Lớp trên của da có **sắc tố vàng**. Lớp dưới có những tế bào chứa **tinh thể guanine** không màu, xếp **thành hàng**.', 'The top of the skin has **yellow pigment**. Below are cells holding colourless **guanine crystals** in **neat rows**.') },
              { svg: figBounce, alt: q('Ánh sáng dội lên từ các hàng hạt.', 'Light bouncing off rows of grains.'), text: q('Ánh sáng **dội lại** từ các hàng. Chỉ màu nào **hợp với khoảng cách** mới mạnh lên. Đó là **màu cấu trúc**.', 'Light **bounces back** from the rows. Just the colour that **fits the gap** grows strong. This is **structural colour**.') },
              { svg: figGreen, alt: q('Vàng cộng xanh lam ra xanh lá.', 'Yellow plus blue gives green.'), text: q('Lúc nghỉ, các hàng **sát nhau** nên dội **xanh lam**. Nhìn qua lớp **vàng**, mình thấy **xanh lá**.', 'At rest the rows are **close** and send back **blue**. Seen through the **yellow** layer, it looks **green**.') }
          ] },
          { type: 'check', question: mc('b11cl-c1', 'predict',
            q('Nhà khoa học ngâm một mẩu da đang vàng vào nước muối đặc. Tế bào mất nước, các tinh thể xích lại gần nhau. Màu da đổi sao?', 'Scientists put a piece of yellow skin in strong salt water. Its cells lose water and the crystals move closer. What happens to the colour?'),
            [
              [q('Đỏ hơn', 'It gets redder'), q('Đỏ ứng với khoảng cách gần hay xa?', 'Does red go with close spacing, or wide?')],
              [q('Ngả dần về xanh lam', 'It shifts towards blue'), q('Khoảng cách ngắn lại thì dội màu có bước sóng ngắn hơn.', 'Closer rows send back shorter wavelengths.'), true],
              [q('Không đổi', 'No change'), q('Màu vàng ấy tới từ mực hay từ khoảng cách?', 'Does that yellow come from ink, or from spacing?')],
              [q('Da biến thành vị mặn và mất hết màu, vì mỗi hạt muối sẽ ôm lấy một hạt màu rồi dắt nó bơi ra ngoài', 'The skin turns salty and loses all colour, as every grain of salt takes hold of a grain of colour and swims away with it'), q('Thí nghiệm này thay đổi chất màu hay thay đổi khoảng cách?', 'Does this change the pigment, or the spacing?')]
            ],
            q('Thí nghiệm này được làm thật năm 2015. Nó cho thấy chính khoảng cách quyết định màu.', 'This test was really done in 2015. It showed that the spacing itself sets the colour.'),
            { svg: figC1, alt: q('Mẩu da vàng trong nước.', 'A piece of yellow skin in water.') }) },
          { type: 'chain', title: q('Đổi màu để nói', 'Changing colour to speak'), items: [
              { svg: figStretch, alt: q('Hàng hạt sát nhau rồi giãn xa.', 'Grains close together, then spread.'), text: q('Gặp đối thủ, con đực **kích động**. Các hàng **giãn xa nhau**, màu dội lại đổi sang **vàng, cam, đỏ**.', 'Meeting a rival, the male gets **excited**. The rows **spread apart** and the colour shifts to **yellow, orange, red**.') },
              { svg: figTalk, alt: q('Con tắc kè hoa vàng rực.', 'A bright yellow chameleon.'), text: q('Màu là **tín hiệu**. Con **rực rỡ** đang doạ đối thủ. Con **sẫm lại** thì muốn **thôi đánh**.', 'Colour is a **signal**. A **bright** male is making a threat. One that **darkens** wants to **stop fighting**.') },
              { svg: figSun, alt: q('Con sẫm màu dưới nắng.', 'A dark one in the sun.'), text: q('Trời lạnh, nó **sẫm da** để hút nắng cho **ấm**. Trời nóng thì **nhạt** đi.', 'In the cold it **darkens** to soak up sun and **warm up**. In the heat it turns **pale**.') }
          ] },
          { type: 'check', question: mc('b11cl-c2', 'explain',
            q('Đặt tắc kè hoa lên khăn ca-rô đỏ, nó không hiện ca-rô. Vì sao?', 'Put a chameleon on a red checked cloth and no checks appear on it. Why?'),
            [
              [q('Vì khăn không phải cây', 'A cloth is not a plant'), q('Trên cây thì nó có chép hình lá không?', 'On a tree, does it copy the shape of leaves?')],
              [q('Vì nó chưa kịp nhìn', 'It has had no time to look'), q('Để cả ngày thì có hiện ra không?', 'Would it show after a whole day?')],
              [q('Da nó đổi theo tâm trạng và nhiệt độ, chứ không chép nền', 'Its skin follows mood and warmth; it does not copy the background'), q('Màu là lời nhắn cho con khác.', 'Colour is a message to others.'), true],
              [q('Vì nó thấy ca-rô đã lỗi thời, mà tắc kè hoa thì rất kĩ tính nên chỉ chịu mặc những kiểu áo đang được ưa chuộng', 'It finds checks out of fashion, and chameleons are so fussy that they will wear nothing but what is popular just now'), q('Con vật có biết thời trang không?', 'Do animals follow fashion?')]
            ],
            q('Màu xanh lúc nghỉ vốn đã giống lá, nên nó khó bị thấy mà chẳng cần chép gì.', 'Its resting green already looks like leaves, so it is hard to spot without copying anything.'),
            { svg: figC2, alt: q('Khăn ca-rô đỏ.', 'A red checked cloth.') }) },
          { type: 'chain', title: q('Hai lớp, hai việc', 'Two layers, two jobs'), items: [
              { svg: figDeep, alt: q('Lớp trên hạt nhỏ đều, lớp dưới hạt to.', 'Small even grains above, big ones below.'), text: q('Sâu hơn còn một lớp tinh thể **to và lộn xộn**. Nó dội bớt **tia hồng ngoại**, có lẽ giúp con vật **đỡ nóng**.', 'Deeper lies a layer of **big, untidy** crystals. It reflects **infrared**, which may keep the animal **cooler**.') },
              { svg: figWing, alt: q('Con bướm xanh lam.', 'A blue butterfly.'), text: q('**Bướm Morpho, chim công** cũng có màu cấu trúc. Màu ấy **không phai** như mực, nhưng **ít con đổi được** như tắc kè hoa.', '**Morpho butterflies and peacocks** have structural colour too. It does **not fade** like ink, but **few can change it** like a chameleon.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể một loài đã được nghiên cứu kĩ. Loài khác có thể khác, và da nó còn tế bào sắc tố đen cũng góp phần đổi màu.', 'We describe one well-studied species. Others may differ, and dark pigment cells in the skin also take part in the change.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: màu này từ chất màu hay từ khoảng cách, và nó đang nói gì với ai?', 'Ask: does this colour come from a pigment or from spacing, and who is it speaking to?') },
        keyPoints: [
          { svg: figBounce, alt: q('Hàng tinh thể.', 'Rows of crystals.'), text: q('Khoảng cách quyết định màu dội lại.', 'The gap decides the colour sent back.') },
          { svg: figStretch, alt: q('Giãn ra.', 'Spreading.'), text: q('Kích động thì giãn, ngả vàng cam.', 'Excited, they spread: yellow and orange.') },
          { svg: figTalk, alt: q('Tín hiệu.', 'A signal.'), text: q('Rực lên để doạ, sẫm lại để thôi.', 'Bright to threaten, dark to give up.') }
        ],
        links: [
          { lesson: 'b11-octopus', note: q('Bạch tuộc kéo những túi màu có sẵn. Tắc kè hoa thì đổi khoảng cách giữa các tinh thể không màu.', 'An octopus stretches bags of colour. A chameleon changes the gaps between colourless crystals.') },
          { lesson: 'b11-behavior', note: q('Con đã biết động vật báo tin cho nhau. Ở đây lời nhắn được viết bằng màu da.', 'You know animals send each other signals. Here the message is written in skin colour.') }
        ]
      },
      practice: {
        questions: [
          mc('b11cl-p1', 'find-error',
            q('Bạn nói: “Da nó có mực xanh lam. Nghiền da khô ra là được bột màu để vẽ.” Nhầm ở đâu?', 'A friend says, “Its skin has blue ink. Grind dry skin and you get blue paint powder.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tinh thể guanine tự nó có màu gì?', 'What colour is guanine itself?')],
              [q('Phải nói là mực đen', 'It should say black ink'), q('Mực đen có làm da xanh được không?', 'Could black ink make skin blue?')],
              [q('Phải ngâm da trong nước đá trước, vì mực xanh chỉ chịu chảy ra khi thấy lạnh, còn nóng thì nó trốn', 'The skin must first be soaked in iced water, as blue ink will come out just when it feels cold and hides from heat'), q('Có mực nào ở đó để chảy ra không?', 'Is there any ink there to run out?')],
              [q('Màu ấy nhờ tinh thể xếp đều; nghiền ra thì hết xếp hàng, hết xanh', 'That blue comes from crystals in even rows; ground up, the rows and the blue are gone'), q('Mất cấu trúc là mất màu.', 'No structure, no colour.'), true]
            ],
            q('Lông công cũng vậy: nghiền nát thì chỉ còn bột nâu.', 'A peacock feather is the same: ground up, it leaves brown powder.'),
            { svg: figP1, alt: q('Cối và chày.', 'A mortar and pestle.') }),
          mc('b11cl-p2', 'what-if',
            q('Có con sinh ra thiếu hẳn lớp sắc tố vàng. Lúc nghỉ, da nó trông ra sao?', 'Some are born with no yellow pigment at all. What does their skin look like at rest?'),
            [
              [q('Vẫn xanh lá', 'Still green'), q('Xanh lá được ghép từ hai phần nào?', 'Which two parts make up the green?')],
              [q('Vàng hơn', 'More yellow'), q('Mất chất vàng thì vàng thêm được không?', 'Can it be yellower without the yellow?')],
              [q('Giống màu trời quang mây', 'The colour of a clear sky'), q('Còn lại phần do tinh thể dội ra.', 'What is left is the light sent back by the crystals.'), true],
              [q('Trong suốt, nhìn xuyên qua thấy cả con dế nó vừa ăn sáng nằm trong bụng', 'See-through, so that you can spot the cricket it had for breakfast lying in its belly'), q('Các lớp da khác có còn đó không?', 'Are the other skin layers still there?')]
            ],
            q('Rắn và vẹt cũng có những con xanh lam vì lí do y như vậy.', 'There are blue snakes and blue parrots for exactly this reason.'),
            { svg: figP2, alt: q('Lớp trên trống, lớp tinh thể còn.', 'The top layer empty, the crystals still there.') }),
          mc('b11cl-p3', 'explain',
            q('Ở loài tắc kè hoa báo, con non và con cái không khoe được màu rực rỡ như con đực lớn. Vì sao?', 'In panther chameleons, the young and the females cannot flash bright colours like adult males. Why?'),
            [
              [q('Chúng nhút nhát', 'They are shy'), q('Tính nết có thêm được tinh thể vào da không?', 'Can shyness add crystals to skin?')],
              [q('Lớp tinh thể phía trên của chúng chưa phát triển đầy đủ', 'Their upper crystal layer is not fully developed'), q('Thiếu bộ phận thì không diễn được.', 'Without the equipment there is no show.'), true],
              [q('Chúng ăn ít', 'They eat less'), q('Ăn nhiều thì con cái có thành con đực không?', 'Would more food turn a female into a male?')],
              [q('Mắt chúng kém', 'They see poorly'), q('Mắt kém có làm da thiếu màu không?', 'Do weak eyes take colour from skin?')]
            ],
            q('Con đực dùng màu để tranh lãnh thổ, nên chọn lọc giữ lại những con có lớp ấy dày.', 'Males use colour to fight over territory, so selection kept those with a thick layer.'),
            { svg: figP3, alt: q('Tắc kè hoa xanh trên cành.', 'A green chameleon on a branch.') }),
          {
            id: 'b11cl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc kích động, các tinh thể cách nhau 200 nm. Lúc nghỉ, khoảng cách ấy ngắn hơn 30%. Lúc nghỉ chúng cách nhau bao nhiêu nanômét?', 'Say the crystals are 200 nm apart when the animal is excited. At rest the gap is 30% shorter. How many nanometres apart are they at rest?'),
            figure: { svg: figP4, alt: q('Hai tinh thể và khoảng cách.', 'Two crystals and the gap.') },
            answer: 140, tolerance: 0, unit: q('nm', 'nm'),
            commonErrors: [
              { value: 60, feedback: q('Đó là phần bị ngắn đi. Còn lại bao nhiêu?', 'That is how much it shrinks. How much is left?') },
              { value: 170, feedback: q('Con trừ thẳng số phần trăm. Phần trăm ấy là của số nào?', 'You took the percentage off directly. It is a percentage of what?') }
            ],
            wrongFeedback: q('Tìm phần ngắn đi trước.', 'First find how much shorter.'),
            hint: q('Ngắn đi 60, lấy 200 trừ 60.', '60 shorter, so 200 minus 60.'),
            explain: q('Nhỏ hơn sợi tóc khoảng năm trăm lần, vậy mà mắt mình thấy được sự khác nhau qua màu.', 'That is some five hundred times thinner than a hair, yet your eyes read the difference as colour.')
          },
          {
            id: 'b11cl-p5', type: 'order', kind: 'predict',
            prompt: q('Hai con đực gặp nhau: xếp thứ tự.', 'Two males meet: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Con này nhìn thấy đối thủ', 'One male sees the rival') },
              { text: q('Cơ thể nó bị kích động', 'Its body gets excited') },
              { text: q('Tinh thể trong da giãn xa nhau', 'The crystals in its skin spread apart') },
              { text: q('Da ngả sang vàng, cam', 'Its skin turns yellow and orange') }
            ],
            wrongFeedback: q('Phải thấy rồi mới kích động.', 'It has to see before it gets excited.'),
            hint: q('Thấy, kích động, giãn, đổi màu.', 'See, get excited, spread, change colour.'),
            explain: q('Kích thích, phản ứng trong cơ thể, rồi trả lời: cảm ứng ở động vật nào cũng theo lối ấy.', 'Stimulus, a reaction inside, then a response: every animal’s responses go this way.')
          },
          mc('b11cl-p6', 'compute',
            q('Lưỡi một con tắc kè hoa phóng xa 28 cm trong 0,07 giây để dính con ruồi. Tốc độ trung bình của lưỡi?', 'A chameleon’s tongue shoots 28 cm in 0.07 seconds to stick to a fly. What is its average speed?'),
            [
              [q('4 m/s', '4 m/s'), q('0,28 m chia 0,07 s.', '0.28 m divided by 0.07 s.'), true],
              [q('400 m/s', '400 m/s'), q('Con chưa đổi đơn vị chiều dài. Nhanh hơn cả tiếng động sao?', 'You did not convert the length. Faster than sound?')],
              [q('1,96 m/s', '1.96 m/s'), q('Con nhân hai số. Tốc độ là quãng đường làm gì với thời gian?', 'You multiplied. What do you do with distance and time?')],
              [q('40 m/s', '40 m/s'), q('Lệch một hàng. Đổi lại xentimét ra mét xem.', 'One place out. Convert centimetres to metres again.')]
            ],
            q('Nhanh bằng người chạy, nhưng đạt được từ lúc đứng yên trong chớp mắt.', 'That is a running pace, reached from a standstill in the blink of an eye.'),
            { svg: figP6, alt: q('Lưỡi phóng tới con ruồi.', 'A tongue shooting at a fly.') })
        ]
      },
      apply: {
        intro: q('Lời rao bán thú cưng, mặt đĩa CD, và một con vật sẫm đen trong lồng.', 'A pet advert, the face of a CD, and a very dark animal in a cage.'),
        questions: [
          mc('b11cl-a1', 'real-world',
            q('Trên mạng rao: “Tắc kè hoa mini, dễ nuôi, đặt lên áo nào đổi màu áo đó.” Em con đòi mua liền. Con làm gì?', 'An online advert says, “Mini chameleons, easy pets, they match any shirt you put them on.” Your little brother or sister wants one now. What do you do?'),
            [
              [q('Chưa mua; tìm hiểu nó cần gì và có được phép nuôi không', 'Not yet: find out what it needs and whether keeping one is allowed'), q('Lời rao đã sai về màu thì chuyện dễ nuôi cũng đáng ngờ.', 'The advert is wrong about colour, so doubt the “easy” part too.'), true],
              [q('Mua hai con để chúng đứng đối diện nhau, rồi nhà mình có đèn trang trí đổi màu khỏi tốn tiền điện', 'Buy two and stand them face to face, so that the house has colour-changing lights with no electricity bill'), q('Con vật bị bắt kích động suốt ngày thì sao?', 'What of an animal kept excited all day long?')],
              [q('Mua một con, chật cũng được', 'Buy one; a small box will do'), q('Nó cần đèn sưởi, cành leo và côn trùng sống. Hộp nhỏ có đủ không?', 'It needs a heat lamp, branches and live insects. Does a small box have them?')],
              [q('Mua rồi thả ra vườn', 'Buy one and free it in the garden'), q('Loài lạ thả ra thì chuyện gì có thể xảy ra?', 'What may a foreign species do once it is loose?')]
            ],
            q('Nhiều con bị bắt từ rừng và chết sớm khi nuôi. Bò sát còn có thể mang vi khuẩn Salmonella, nên chạm vào là phải rửa tay.', 'Many are caught in the wild and soon die in homes. Reptiles can also carry Salmonella, so wash your hands after touching one.'),
            { svg: figA1, alt: q('Cái lồng.', 'A cage.') }),
          mc('b11cl-a2', 'connect',
            q('Đĩa CD làm bằng nhựa trong và lớp bạc. Vậy mà nghiêng dưới đèn, mặt đĩa hiện đủ màu. Mặt đĩa có hàng nghìn vòng rãnh cách đều nhau. Giống điều gì trong bài?', 'A CD is clear plastic and a silver layer. Yet tilt it under a lamp and it shows every colour. Its face has thousands of evenly spaced rings of track. What in the lesson is this like?'),
            [
              [q('Lớp sắc tố vàng', 'The yellow pigment'), q('Đĩa có chất màu nào không?', 'Is there any pigment in the disc?')],
              [q('Da sẫm lúc trời lạnh', 'Dark skin on a cold day'), q('Đĩa có cần sưởi ấm không?', 'Does the disc need warming?')],
              [q('Con thua đổi màu để xin thôi', 'A loser changing colour to give up'), q('Đĩa đang muốn nói gì với ai không?', 'Is the disc saying anything to anyone?')],
              [q('Các hàng tinh thể xếp đều dội lại màu mà không cần mực', 'Even rows of crystals sending back colour without ink'), q('Khoảng cách đều thì mới chọn ra được màu.', 'Even spacing is what picks out a colour.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: rãnh đĩa đứng yên mãi. Khoảng cách trong da thì con vật tự nới ra được.', 'The picture breaks at one point: the tracks never move. The animal can widen the gaps in its skin.'),
            { svg: figA2, alt: q('Đĩa CD có vệt màu.', 'A CD with streaks of colour.') }),
          {
            id: 'b11cl-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nuôi một con tắc kè hoa. Mấy hôm nay nó sẫm đen cả ngày, bỏ ăn, mắt hõm, nằm dưới đáy lồng. Bạn nói: “Nó đang nguỵ trang đó.” Con nói gì?', 'A friend keeps a chameleon. For days it has been nearly black all day, will not eat, has sunken eyes and lies on the cage floor. “It is just hiding,” says your friend. What do you say?'),
            figure: { svg: figA3, alt: q('Con tắc kè hoa sẫm đen trong lồng.', 'A very dark chameleon in a cage.') },
            points: [
              q('Nói màu là lời nhắn: sẫm suốt ngày là lạnh, căng thẳng hoặc bệnh.', 'Colour is a message: dark all day means cold, stress or illness.'),
              q('Chỉ dấu hiệu khác: bỏ ăn, mắt hõm, nằm đáy lồng là nặng rồi.', 'Point to the rest: no food, sunken eyes, lying low: it is serious.'),
              q('Đề nghị: đưa tới bác sĩ thú y sớm, xem lại nhiệt độ và nước.', 'Suggest: see a vet soon, and check its warmth and water.')
            ],
            model: q('Không phải nguỵ trang đâu. Tắc kè hoa không đổi màu theo cái lồng. Sẫm đen suốt ngày là nó đang lạnh, căng thẳng hoặc bệnh. Nó còn bỏ ăn, mắt hõm, nằm dưới đáy, vậy là nặng rồi. Mình nhờ ba mẹ chở nó đi thú y hôm nay nha. Nhớ xem đèn sưởi với nước uống nữa, rồi rửa tay kĩ.', 'This is not hiding. A chameleon does not match its cage. Dark all day long means it is cold, stressed or ill. It is not eating either, its eyes are sunken and it lies on the floor, so this is serious. Let us ask your parents to take it to a vet today. Check the heat lamp and the water too, and then wash your hands well.'),
            explain: q('Nhiều con chỉ uống giọt nước đọng trên lá, không biết uống từ chén. Đừng tự cho nó uống thuốc của người.', 'Many of them drink just from drops on leaves and ignore a bowl. Never give it medicine meant for people.')
          }
        ],
        mission: q('Lấy một đĩa CD cũ, soi dưới đèn bàn rồi nghiêng từ từ. Đoán trước: nhìn mãi một điểm thì màu ở đó có đổi không? Thử lại với một tờ giấy màu. Đừng hắt nắng từ đĩa vào mắt ai.', 'Hold an old CD under a desk lamp and tilt it slowly. Guess first: if you watch one spot, does its colour change? Try the same with coloured paper. Do not reflect sunlight into anyone’s eyes.')
      },
      review: {
        cards: [
          { id: 'b11cl-r1', front: q('Tắc kè hoa đổi màu nhờ đâu?', 'How does a chameleon change colour?'), back: q('Đổi khoảng cách giữa các tinh thể trong da.', 'It changes the gaps between skin crystals.') },
          { id: 'b11cl-r2', front: q('Lúc nghỉ vì sao xanh lá?', 'Why is it green at rest?'), back: q('Xanh lam dội lại, nhìn qua lớp vàng.', 'Blue sent back, seen through yellow.') },
          { id: 'b11cl-r3', front: q('Giãn ra thì sao?', 'What if the rows spread?'), back: q('Ngả sang vàng, cam, đỏ.', 'It shifts to yellow, orange, red.') },
          { id: 'b11cl-r4', front: q('Đổi màu để làm gì?', 'What is the change for?'), back: q('Báo tin cho con khác và chỉnh nhiệt.', 'To signal to others and manage heat.') },
          { id: 'b11cl-r5', front: q('Màu cấu trúc khác sắc tố ra sao?', 'How does structural colour differ from pigment?'), back: q('Nó do hình dạng xếp đều, nghiền ra là mất.', 'It comes from even patterns; grind them and it is gone.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
