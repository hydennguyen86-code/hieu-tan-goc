/* Lesson: p10-position-graph — Đồ thị độ dịch chuyển – thời gian (Vật lí 10, Bài 7). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-position-graph/graph-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#f97316', GN = '#16a34a', RD = '#dc2626';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  /* small axes: corner at (x, 98), w wide, 72 high */
  function ax(x, w) { return path('M' + x + ',26 V98 H' + (x + w), INK, 4); }
  function ln(p, c, w) { return path('M' + p.map(function (a) { return a.join(','); }).join(' L'), c, w || 6); }
  function home(x, y) { return '<path d="M' + (x - 14) + ',' + (y + 14) + ' V' + (y - 4) + ' L' + x + ',' + (y - 18) + ' L' + (x + 14) + ',' + (y - 4) + ' V' + (y + 14) + ' Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function man(x, c) { return '<circle cx="' + x + '" cy="36" r="10" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',48 V72 M' + (x - 13) + ',56 H' + (x + 13) + ' M' + x + ',72 L' + (x - 10) + ',96 M' + x + ',72 L' + (x + 10) + ',96', c || INK, 4); }
  function watch(x) { return '<rect x="' + (x - 12) + '" y="24" width="24" height="78" rx="6" fill="#94a3b8"/>' + '<rect x="' + (x - 21) + '" y="42" width="42" height="42" rx="9" fill="#1e293b" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 13) + ',74 L' + (x - 3) + ',56 H' + (x + 13), '#4ade80', 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ax(50, 130) + ln([[50, 98], [92, 40], [130, 40], [174, 92]], BL) + sep(206) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPoint = card(home(58, 72) + path('M76,86 H134', '#94a3b8', 4) + dot(140, 80, 8, OR) + sep(160) + ax(182, 84) + path('M186,56 H232 M232,94 V56', '#94a3b8', 3) + dot(232, 56, 8, OR) + sep(284) + tick(318, 62), 126);
  var figThree = centred(ax(42, 70) + ln([[46, 94], [106, 36]], GN) + sep(126) + ax(142, 70) + ln([[146, 58], [206, 58]], OR) + sep(226) + ax(242, 70) + ln([[246, 36], [306, 94]], BL), 23);
  var figNotHill = card(ax(44, 90) + ln([[46, 96], [84, 42], [126, 92]], BL) + sep(152) + home(182, 82) + path('M202,96 H288', '#94a3b8', 4) + go(208, 70, 280, 70, GN) + go(280, 46, 208, 46, BL) + sep(304) + tick(336, 62), 126);

  /* learning part 2 */
  var figSlope = card(ax(44, 100) + ln([[50, 88], [134, 38]], BL) + path('M50,88 H134 V38', OR, 3) + sep(160) + big(206, 56, 'd', INK, 32) + path('M186,66 H226', INK, 4) + big(206, 98, 't', INK, 32) + sep(248) + tick(282, 62), 126);
  var figSteep = centred(ax(44, 100) + ln([[46, 96], [80, 30]], RD) + ln([[46, 96], [138, 66]], BL) + sep(162) + go(182, 46, 262, 46, RD) + go(182, 80, 214, 80, BL), 47);
  var figNeg = card(ax(44, 90) + ln([[48, 34], [128, 92]], BL) + sep(152) + home(182, 74) + go(270, 74, 210, 74, BL) + sep(286) + path('M306,62 H338', RD, 8), 126);

  /* where you meet it */
  var figWatch = card(watch(66) + sep(100) + ax(120, 100) + ln([[122, 96], [156, 60], [186, 60], [212, 32]], GN) + sep(240) + tick(274, 62), 126);
  var figTrain = card(ax(44, 124) + ln([[48, 94], [160, 34]], RD) + ln([[48, 34], [160, 94]], BL) + dot(104, 64, 8, OR) + sep(188) + path('M208,56 H288 M208,78 H288 M224,50 V84 M248,50 V84 M272,50 V84', INK, 4) + sep(306) + tick(338, 62), 126);

  /* questions */
  var figC1 = card(ax(46, 124) + ln([[48, 96], [152, 34]], RD) + ln([[48, 72], [160, 48]], BL) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(ax(46, 124) + path('M48,96 Q124,92 154,32', BL, 6) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ax(46, 124) + ln([[48, 44], [160, 34]], BL) + ln([[48, 96], [160, 56]], RD) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(home(58, 82) + path('M78,96 H172', '#94a3b8', 4) + '<rect x="176" y="46" width="44" height="50" rx="3" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>' + path('M198,46 V24 H214', RD, 4) + sep(242) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(ax(46, 124) + ln([[106, 92], [106, 32]], RD) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(ax(46, 124) + ln([[82, 84], [150, 38]], BL) + dot(82, 84, 7, OR) + dot(150, 38, 7, OR) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(home(58, 82) + go(80, 86, 206, 86, GN) + go(206, 58, 148, 58, BL) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(watch(66) + sep(100) + ax(120, 100) + ln([[122, 96], [150, 54], [214, 54]], RD) + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card('<ellipse cx="82" cy="66" rx="30" ry="22" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + path('M66,86 V98 M98,86 V98 M74,48 H92', INK, 5) + dot(104, 62, 4, INK) + sep(130) + ax(150, 74) + ln([[152, 94], [174, 56], [196, 56], [218, 34]], OR) + sep(242) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(66) + sep(94) + ax(114, 104) + ln([[116, 96], [158, 40], [212, 96]], BL) + sep(238) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ax(46, 124) + ln([[48, 96], [84, 40], [116, 40], [160, 92]], BL) + sep(192) + tick(226, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-position-graph',
    version: 1,
    minutes: 45,
    summary: q('Đồ thị độ dịch chuyển – thời gian cho biết mỗi lúc vật ở đâu. Độ dốc của đường là vận tốc: dốc lên là ra xa, nằm ngang là đứng yên, dốc xuống là quay về.', 'A displacement–time graph shows where an object is at each moment. Its slope is velocity: up is away, flat is still, down is back.'),
    terms: [q('đồ thị độ dịch chuyển – thời gian', 'displacement–time graph'), q('độ dốc', 'slope'), q('gốc toạ độ', 'origin'), q('chiều dương', 'positive direction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 10, Bài 7: Đồ thị độ dịch chuyển – thời gian', 'Grade 10 physics: displacement–time graphs (Vietnamese)'), url: 'https://www.youtube.com/watch?v=V_IB72S91fs' },
      { kind: 'video', lang: 'en', source: 'Khan Academy Physics', verified: '2026-12-27', title: q('Đồ thị vị trí theo thời gian (tiếng Anh)', 'Position vs. time graphs'), url: 'https://www.youtube.com/watch?v=GtoamALPOP0' }
    ],
    steps: {
      hook: {
        scenario: q('Đồng hồ của anh Nam vẽ lại một buổi sáng: đường đi lên, nằm ngang một lúc, rồi đi xuống. Trục đứng ghi chữ d, trục ngang ghi chữ t.', 'Nam’s watch drew his morning: the line goes up, runs flat for a while, then comes down. The upright axis says d, the other says t.'),
        prompt: q('Sáng ấy anh Nam đã làm gì?', 'What did Nam do?'),
        figure: { svg: figHook, alt: q('Đường đi lên, nằm ngang rồi đi xuống.', 'A line up, flat, then down.') },
        options: [
          { text: q('Leo đồi, nghỉ trên đỉnh, xuống đồi', 'Climbed a hill, rested on top, came down') },
          { text: q('Đi ra xa nhà, dừng lại, rồi quay về', 'Went away from home, stopped, came back') },
          { text: q('Rẽ trái, đi thẳng, rồi rẽ phải', 'Turned left, went straight, turned right') }
        ],
        answer: 2,
        reveal: q('Chữ d là khoảng cách tính từ nhà, không phải độ cao. Đường đi lên nghĩa là xa nhà dần. Nằm ngang nghĩa là anh dừng ở một chỗ. Đi xuống nghĩa là về gần nhà. Con đường ngoài kia có thể phẳng lì. Đồ thị không vẽ con đường, nó kể mỗi lúc anh ở đâu.', 'The letter d is how far he is from home, not height. Up means farther from home, flat means he stopped, down means coming back. The real road may be quite level. The graph does not draw the road; it tells where he was at each moment.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-position-graph/graph-lab',
        tasks: [
          { id: 'p10xt-t1', auto: true, text: q('Mở Ai nhanh hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who is faster. Get 4 cases right on the first guess.') },
          { id: 'p10xt-t2', auto: true, text: q('Mở Đang làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is happening. Get 4 cases right on the first guess.') },
          { id: 'p10xt-t3', auto: false, text: q('Vẽ đồ thị một lượt con đi từ bàn học ra cửa, đứng lại, rồi quay vào. Nhờ người nhà nhìn hình đoán chuyện. Làm xong thì đánh dấu.', 'Graph a walk from your desk to the door, a stop, and back. Ask someone at home to guess the story from it. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đọc một đường vẽ', 'Reading a line'), items: [
              { svg: figPoint, alt: q('Chỗ đứng trên đường ứng với một điểm.', 'A place on the road matches one point.'), text: q('Mỗi điểm trả lời một câu: **lúc t, vật ở đâu**. Trục đứng là **độ dịch chuyển d**, trục ngang là **thời gian t**.', 'Each point answers one question: **where at time t**. Upright is **displacement d**, across is **time t**.') },
              { svg: figThree, alt: q('Ba đồ thị: lên, ngang, xuống.', 'Three graphs: up, flat, down.'), text: q('**Lên**: ra xa mốc. **Ngang**: đứng yên. **Xuống**: về gần mốc.', '**Up**: away from the start. **Flat**: not moving. **Down**: back towards it.') },
              { svg: figNotHill, alt: q('Đồ thị nhọn và con đường phẳng.', 'A peaked graph and a flat road.'), text: q('Đồ thị **không vẽ con đường**. Đường ngoài kia **phẳng**, đồ thị vẫn có **đỉnh**.', 'The graph **does not draw the road**. The road may be **flat** while the graph has a **peak**.') }
          ] },
          { type: 'check', question: mc('p10xt-c1', 'explain',
            q('Đường đỏ và đường xanh trên đồ thị cắt nhau tại một điểm. Điểm ấy cho biết điều gì về hai bạn?', 'The red and blue lines on the graph cross at one point. What does that point say about the two friends?'),
            [
              [q('Hai bạn đang chạy nhanh bằng nhau', 'The two are running at exactly the same speed'), q('Hai đường có dốc như nhau ở đó không?', 'Are the lines equally steep there?')],
              [q('Lúc ấy hai bạn ở cùng một chỗ', 'At that moment they are at the same place'), q('Cùng t và cùng d, tức là gặp nhau.', 'The same t and the same d: they meet.'), true],
              [q('Hai bạn đã đi hai quãng đường bằng nhau', 'The two have covered equal distances'), q('Hai bạn có xuất phát từ cùng một chỗ không?', 'Did both start from the same place?')],
              [q('Hai bạn cùng dừng lại nghỉ một lúc', 'The two both stop for a short rest'), q('Dừng lại thì đường vẽ phải ra sao?', 'What would a stop look like?')]
            ],
            q('Muốn biết khi nào hai xe gặp nhau, chỉ cần tìm chỗ hai đường cắt nhau rồi gióng xuống trục thời gian.', 'To find when two vehicles meet, find where the lines cross and read down to the time axis.'),
            { svg: figC1, alt: q('Hai đường cắt nhau trên đồ thị.', 'Two lines crossing on a graph.') }) },
          { type: 'chain', title: q('Độ dốc nói gì', 'What the slope tells'), items: [
              { svg: figSlope, alt: q('Tam giác dưới đường và phép chia d cho t.', 'A triangle under the line, and d over t.'), text: q('Lấy hai điểm. **Vận tốc = phần d thay đổi : phần t thay đổi**. Đó là **độ dốc**.', 'Take two points. **Velocity = change in d : change in t**. That is the **slope**.') },
              { svg: figSteep, alt: q('Đường dốc và đường thoải, mũi tên dài ngắn.', 'A steep and a gentle line, long and short arrows.'), text: q('Cùng một hệ trục, đường **dốc hơn** thuộc về vật **nhanh hơn**. Đường **thẳng** là vận tốc **không đổi**.', 'On the same axes the **steeper** line belongs to the **faster** one. A **straight** line means **constant** velocity.') },
              { svg: figNeg, alt: q('Đường đi xuống, mũi tên về nhà, dấu trừ.', 'A falling line, an arrow home, a minus sign.'), text: q('Đường dốc xuống cho vận tốc **âm**: vật chạy **ngược chiều dương**.', 'A falling line gives a **negative** velocity: the object moves **against the positive direction**.') }
          ] },
          { type: 'check', question: mc('p10xt-c2', 'predict',
            q('Đồ thị của một chiếc xe là đường cong, càng về sau càng dựng đứng lên. Xe ấy đang chạy thế nào?', 'A car’s graph is a curve that gets steeper and steeper. How is the car moving?'),
            [
              [q('Đang chạy đều đều', 'At one steady speed'), q('Chạy đều thì đường vẽ thẳng hay cong?', 'Is a steady speed a straight line or a curve?')],
              [q('Đang rẽ sang một bên', 'Turning off to one side of the road'), q('Hình này có vẽ con đường không?', 'Does this graph draw the road?')],
              [q('Đang nhanh dần lên', 'Getting faster and faster'), q('Mỗi giây sau lại đi được xa hơn giây trước.', 'Each second it goes farther than the one before.'), true],
              [q('Đang leo lên con dốc', 'Climbing up a hill'), q('Trục đứng là độ cao hay là khoảng cách tới mốc?', 'Is the upright axis height, or distance from the start?')]
            ],
            q('Vận tốc đổi thì đường cong. Độ dốc tại từng điểm cho biết vận tốc ngay lúc ấy.', 'When velocity changes the line curves. The slope at each point is the velocity at that instant.'),
            { svg: figC2, alt: q('Đường cong ngày càng dựng đứng.', 'A curve getting steeper.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figWatch, alt: q('Đồng hồ và đường vẽ chuyến chạy.', 'A watch and the line of a run.'), text: q('Đồng hồ chạy bộ ghi **vị trí từng giây**, nhờ đó biết con **nhanh ở đâu, nghỉ lúc nào**.', 'A running watch logs **your place each second**, so it knows **where you sped up and when you stopped**.') },
              { svg: figTrain, alt: q('Hai đường tàu cắt nhau và đường ray.', 'Two train lines crossing, and a track.'), text: q('Ngành đường sắt **vẽ mọi chuyến tàu** lên một đồ thị, để biết hai tàu **tránh nhau ở ga nào**.', 'Railways **draw every train** on one graph to see **at which station** two trains pass.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài này chỉ xét vật chạy trên một đường thẳng. Đi vòng vèo thì phải vẽ mỗi phương một đồ thị.', 'Here things move along one straight line. A winding trip needs a separate graph for each direction.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đường lên, ngang rồi xuống.', 'A line up, flat, then down.') },
        keyPoints: [
          { svg: figPoint, alt: q('Mỗi điểm một lúc.', 'One point, one moment.'), text: q('Lúc ấy vật ở đâu.', 'Where it is just then.') },
          { svg: figSlope, alt: q('Độ dốc là vận tốc.', 'Slope is velocity.'), text: q('Chia phần d đổi cho phần t đổi.', 'Change in d over change in t.') },
          { svg: figNotHill, alt: q('Không phải bản đồ.', 'Not a map.'), text: q('Đỉnh nhọn là lúc quay đầu.', 'A peak is where you turn back.') }
        ],
        links: [
          { lesson: 'p10-displacement-velocity', note: q('Đồ thị vẽ lại chính độ dịch chuyển và vận tốc con đã học.', 'The graph draws the displacement and velocity you already know.') }
        ]
      },
      practice: {
        questions: [
          mc('p10xt-p1', 'find-error',
            q('Một bạn viết: “Đường xanh nằm trên đường đỏ, vậy bạn xanh chạy nhanh hơn.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “The blue line lies above the red one, so blue runs faster.” Where is the slip?'),
            [
              [q('Đường nằm dưới mới luôn là nhanh', 'The lower line is always the faster one'), q('Cao hay thấp có nói lên nhanh chậm không?', 'Does high or low tell fast or slow?')],
              [q('Màu đỏ lúc nào cũng nhanh hơn xanh', 'Red is always quicker than blue'), q('Màu có phải do người vẽ chọn không?', 'Is colour not just the drawer’s choice?')],
              [q('Đồ thị này không cho biết nhanh chậm', 'This graph cannot show fast or slow'), q('Có cách nào tìm vận tốc từ d và t không?', 'Can velocity be found from d and t?')],
              [q('Bạn xem ai ở xa, chứ chưa xem độ dốc', 'That is who is farther, not who is steeper'), q('Xanh ở xa hơn nhưng gần như không nhích.', 'Blue is farther away but hardly moves.'), true]
            ],
            q('Bạn xanh như người đứng sẵn gần đích. Bạn đỏ mới là người đang chạy đuổi theo.', 'Blue is like someone already standing near the finish. Red is the one running to catch up.'),
            { svg: figP1, alt: q('Đường xanh ở trên, đường đỏ ở dưới.', 'A blue line above a red line.') }),
          mc('p10xt-p2', 'what-if',
            q('Con vẽ đồ thị đi từ nhà tới trường, lấy nhà làm mốc. Nếu lấy trường làm mốc, vẫn giữ chiều dương ấy, thì đường vẽ ra sao?', 'You graph a trip from home to school, measuring from home. What if you measure from school, with the same positive direction?'),
            [
              [q('Đường vẽ dốc hơn lúc đầu', 'The line gets steeper than before'), q('Đổi mốc thì con đi có nhanh lên không?', 'Does a new zero point make you go faster?')],
              [q('Đường vẽ nằm ngang hẳn ra', 'The line turns completely flat'), q('Con có đứng yên không?', 'Were you standing still?')],
              [q('Cả đường dời xuống, dốc như cũ', 'The whole line drops, just as steep'), q('Mọi số d cùng bớt đi một lượng.', 'Every d is less by the same amount.'), true],
              [q('Đường vẽ không đổi chút nào', 'The line does not change at all'), q('Ở nhà thì số d lúc này là bao nhiêu?', 'At home, what is d now?')]
            ],
            q('Mốc là do mình chọn, nên d có thể âm. Vận tốc thì không phụ thuộc vào chỗ đặt mốc.', 'You choose the zero point, so d can be negative. Velocity does not depend on where you put it.'),
            { svg: figP2, alt: q('Ngôi nhà, con đường và trường học.', 'A house, a road and a school.') }),
          mc('p10xt-p3', 'explain',
            q('Trên đồ thị độ dịch chuyển – thời gian không bao giờ có đoạn thẳng đứng. Vì sao?', 'A displacement–time graph never has an upright part. Why?'),
            [
              [q('Vì người ta quy ước là phải vẽ nghiêng cho dễ nhìn', 'People agreed to draw it slanted so it is easier to see'), q('Quy ước đổi được, còn chuyện này có đổi được không?', 'Agreements can change. Could this?')],
              [q('Vì một vật không thể có mặt ở nhiều nơi cùng lúc', 'One thing cannot be in many places at the same moment'), q('Thẳng đứng nghĩa là d đổi mà t không trôi.', 'Upright means d changes while no time passes.'), true],
              [q('Vì tờ giấy kẻ ô không đủ cao để vẽ đoạn như vậy', 'Squared paper is not tall enough to draw a part like that'), q('Giấy cao hơn thì vẽ được chứ?', 'Would taller paper make it possible?')],
              [q('Vì đi thẳng đứng lên trời thì phải dùng máy bay', 'Going straight up into the sky would need an aeroplane'), q('Trục đứng ở đây có phải độ cao không?', 'Is the upright axis height here?')]
            ],
            q('Đoạn thẳng đứng đòi vận tốc lớn vô hạn. Trong tự nhiên không gì nhanh hơn ánh sáng.', 'An upright part would need an endless speed. In nature nothing goes faster than light.'),
            { svg: figP3, alt: q('Đồ thị có một đoạn thẳng đứng.', 'A graph with an upright part.') }),
          {
            id: 'p10xt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trên đồ thị của người đi xe đạp: lúc 4 giây d là 12 m, lúc 12 giây d là 84 m, đường nối thẳng. Vận tốc là bao nhiêu?', 'On a cyclist’s graph d is 12 m at 4 seconds and 84 m at 12 seconds, joined by a straight line. What is the velocity?'),
            figure: { svg: figP4, alt: q('Đoạn thẳng nối hai điểm trên đồ thị.', 'A straight line between two points on a graph.') },
            answer: 9, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 7, feedback: q('Con lấy điểm cuối chia thẳng. Lúc 4 giây xe đã ở đâu rồi?', 'You divided the last point alone. Where was the bike at 4 seconds?') },
              { value: 72, feedback: q('Đó là phần d tăng thêm. Nó tăng trong mấy giây?', 'That is how much d grew. Over how many seconds?') }
            ],
            wrongFeedback: q('d tăng bao nhiêu, trong bao nhiêu giây?', 'How much does d grow, and in how many seconds?'),
            hint: q('(84 − 12) chia cho (12 − 4).', '(84 − 12) divided by (12 − 4).'),
            explain: q('72 : 8 = 9 (m/s). Lấy hai điểm nào trên đoạn thẳng ấy cũng ra cùng một số.', '72 : 8 = 9 (m/s). Any two points on that straight line give the same number.')
          },
          {
            id: 'p10xt-p5', type: 'order', kind: 'predict',
            prompt: q('Con muốn vẽ đồ thị chuyến đi bộ của mình. Làm theo thứ tự nào?', 'You want to graph your own walk. In what order do you work?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chọn mốc và chiều dương', 'Choose the zero point and direction') },
              { text: q('Vừa đi vừa ghi t và d vào bảng', 'Walk, noting t and d in a table') },
              { text: q('Kẻ hai trục vừa với bảng số', 'Draw two axes to fit the table') },
              { text: q('Chấm các điểm rồi nối lại', 'Plot the points and join them') }
            ],
            wrongFeedback: q('Chưa có số liệu thì chia vạch trên trục bằng gì?', 'With no figures, how would you mark the axes?'),
            hint: q('Mốc, bảng, trục, điểm.', 'Zero, table, axes, points.'),
            explain: q('Phải chọn mốc trước khi đo. Đổi mốc giữa chừng thì các số trong bảng không so với nhau được.', 'Choose the zero point before measuring. If it changes midway, the figures cannot be compared.')
          },
          mc('p10xt-p6', 'compute',
            q('Bạn chạy thẳng ra cách nhà 80 m rồi quay lại, dừng ở chỗ cách nhà 44 m. Cả thảy 20 giây. Vận tốc trung bình là bao nhiêu m/s?', 'You run straight out to 80 m from home, turn back and stop 44 m from home, all in 20 seconds. What is the average velocity in m/s?'),
            [
              [q('2,2', '2.2'), q('Độ dịch chuyển là 44 m, chia cho 20 giây.', 'The displacement is 44 m, over 20 seconds.'), true],
              [q('5,8', '5.8'), q('Đó là tốc độ, tính cả lượt đi lẫn lượt về. Đề hỏi gì?', 'That is speed, counting both ways. What was asked?')],
              [q('4', '4'), q('Lúc hết giờ bạn đang đứng cách nhà bao xa?', 'How far from home are you when time is up?')],
              [q('1,8', '1.8'), q('Đoạn quay lại có phải là độ dịch chuyển cả chuyến không?', 'Is the way back the displacement of the whole trip?')]
            ],
            q('Trên đồ thị, nối điểm đầu với điểm cuối: độ dốc của đường nối ấy chính là vận tốc trung bình.', 'On the graph, join the first point to the last: the slope of that line is the average velocity.'),
            { svg: figP6, alt: q('Mũi tên đi xa rồi mũi tên ngắn quay lại.', 'A long arrow out and a short arrow back.') })
        ]
      },
      apply: {
        intro: q('Đồng hồ của ông, heo đất, và đường vẽ kết thúc ở trục ngang.', 'Grandpa’s watch, a piggy bank, and a line that ends on the axis.'),
        questions: [
          mc('p10xt-a1', 'real-world',
            q('Ông đi bộ đeo đồng hồ định vị. Trên máy, đường vẽ nằm ngang suốt 40 phút ở quãng đường vắng, gọi không nghe. Con làm gì?', 'Grandpa walks with a tracking watch. For 40 minutes the line has been flat on a lonely road, and he does not answer. What do you do?'),
            [
              [q('Báo ngay người lớn tới đúng chỗ ấy xem ông có sao không', 'Tell an adult at once to go to that spot and check on him'), q('Đường ngang là ông không hề nhúc nhích.', 'A flat line means he has not moved.'), true],
              [q('Yên tâm chơi tiếp, đường nằm ngang là ông vẫn đi rất đều', 'Play on, as a flat line means he is walking very steadily'), q('Đi đều thì số d có đứng im không?', 'If he walks steadily, does d stay the same?')],
              [q('Đợi tới tối, bao giờ đường vẽ dốc xuống là ông đã về tới', 'Wait till night: when the line slopes down, he will be back'), q('Nếu ông bị ngã thì chờ như thế có sao không?', 'If he has fallen, is waiting safe?')],
              [q('Xoá ứng dụng đi rồi cài lại, vì chắc chắn máy đã vẽ sai rồi', 'Delete the app and install it again, as it is surely wrong'), q('Máy có thể sai, nhưng việc nào gấp hơn?', 'It may be wrong, but which matters first?')]
            ],
            q('Có thể ông chỉ ngồi uống trà hay đồng hồ hết pin. Nhưng tới xem vẫn hơn. Nếu ông ngã, lơ mơ hay đau ngực, gọi 115.', 'He may be having tea, or the battery may be flat. Still, go and see. If he has fallen, is confused or has chest pain, call 115.'),
            { svg: figA1, alt: q('Đồng hồ và đường vẽ nằm ngang rất dài.', 'A watch and a long flat line.') }),
          mc('p10xt-a2', 'connect',
            q('Con ghi số tiền trong heo đất mỗi tuần rồi nối thành đường. Nhìn đường ấy là biết tháng nào để dành được nhiều. Giống ý nào trong bài?', 'You note the money in your piggy bank each week and join the points. The line shows which month you saved most. Which idea is that like?'),
            [
              [q('Cắt nhau là gặp nhau', 'Lines that cross mean a meeting'), q('Ở đây có mấy đường?', 'How many lines are there here?')],
              [q('Đổi mốc thì đường dời đi', 'A new zero shifts the line'), q('Con có đổi cách đếm tiền không?', 'Did you change how you count?')],
              [q('Không có đoạn thẳng đứng', 'There is never an upright part'), q('Câu hỏi là về tháng nào nhiều hơn.', 'The question is about which month had more.')],
              [q('Càng dốc thì càng nhanh', 'The steeper, the faster'), q('Dốc hơn nghĩa là mỗi tuần thêm nhiều hơn.', 'Steeper means more is added each week.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiền vào heo từng lần một, còn người đi thì qua hết mọi chỗ ở giữa.', 'The picture breaks at one point: money goes in all at once, while a walker passes every place between.'),
            { svg: figA2, alt: q('Heo đất và một đường gấp khúc.', 'A piggy bank and a bent line.') }),
          {
            id: 'p10xt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn nói: “Đường vẽ của tớ kết thúc ngay trên trục ngang, vậy là sáng nay tớ chẳng đi được mét nào.” Con giải thích sao?', 'A friend says: “My line ends right on the bottom axis, so I did not walk a single metre this morning.” How do you explain?'),
            figure: { svg: figA3, alt: q('Một người và đường vẽ lên rồi xuống trục ngang.', 'A person and a line going up, then down to the axis.') },
            points: [
              q('Kết thúc ở trục ngang là đã về lại mốc.', 'Ending on the axis means back at the start.'),
              q('Độ dịch chuyển bằng 0.', 'The displacement is 0.'),
              q('Quãng đường thì cộng cả đi lẫn về.', 'Distance adds the way out and the way back.')
            ],
            model: q('Con nói d bằng 0 chỉ có nghĩa là bạn đã về đúng chỗ xuất phát. Độ dịch chuyển cả buổi là 0, nhưng quãng đường thì không: phải cộng lượt đi với lượt về. Đường vẽ lên tới đâu là bạn đã đi xa tới đó, nên chân mỏi là phải.', 'I would say d = 0 just means you are back where you began. The displacement is 0, but the distance is not: add the way out to the way back. The line shows how far you got, so no wonder your legs are tired.'),
            explain: q('Đồng hồ đếm bước đo quãng đường, nên đi một vòng công viên về chỗ cũ vẫn được tính đủ.', 'A step counter measures distance, so one lap of the park back to the start still counts in full.')
          }
        ],
        mission: q('Mở một ứng dụng bản đồ hay chạy bộ cùng người lớn, xem đồ thị của một chuyến đi. Chỗ nào đi nhanh nhất?', 'With an adult, open a map or running app and look at the graph of a trip. Where was it fastest?')
      },
      review: {
        cards: [
          { id: 'p10xt-r1', front: q('Độ dốc của đồ thị d – t là gì?', 'What is the slope of a d–t graph?'), back: q('Vận tốc.', 'Velocity.') },
          { id: 'p10xt-r2', front: q('Đường nằm ngang nghĩa là gì?', 'What does a flat line mean?'), back: q('Vật đứng yên.', 'The object is still.') },
          { id: 'p10xt-r3', front: q('Hai đường cắt nhau?', 'Two lines cross?'), back: q('Hai vật gặp nhau.', 'The two objects meet.') },
          { id: 'p10xt-r4', front: q('Đường dốc xuống?', 'A line going down?'), back: q('Vận tốc âm, đang về gần mốc.', 'Negative velocity, coming back.') },
          { id: 'p10xt-r5', front: q('Đường cong ngày càng dốc?', 'A curve getting steeper?'), back: q('Đang nhanh dần.', 'Speeding up.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
