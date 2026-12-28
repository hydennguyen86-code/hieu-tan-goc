/* Lesson: b10-organelles — Bào quan, khung xương tế bào và protein động cơ (Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-organelles/porter-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', PU = '#a855f7', OR = '#ea580c', GY = '#94a3b8';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { var d = x2 > x1 ? 8 : -8; return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - d) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - d) + ',' + (y + 7), c, 4); }
  function sac(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fef3c7" stroke="' + OR + '" stroke-width="4"/>'; }
  function bits(x, y) { return ball(x - 7, y - 5, 2, RD) + ball(x + 7, y - 3, 2, RD) + ball(x, y + 8, 2, RD); }
  function bean(x, y) { return rect(x - 18, y - 10, 36, 20, '#fecaca', 10) + path('M' + (x - 10) + ',' + (y - 4) + ' V' + (y + 4) + ' M' + x + ',' + (y - 4) + ' V' + (y + 4) + ' M' + (x + 10) + ',' + (y - 4) + ' V' + (y + 4), INK, 2); }
  function motor(x, y, c) { return path('M' + (x - 9) + ',' + y + ' L' + x + ',' + (y - 20) + ' L' + (x + 9) + ',' + y, c, 4) + ball(x, y - 34, 12, '#fde68a'); }
  function person(x, c) { return ball(x, 34, 11, '#fed7aa') + path('M' + x + ',46 V76 M' + (x - 15) + ',58 H' + (x + 15) + ' M' + (x - 12) + ',104 L' + x + ',76 L' + (x + 12) + ',104', c, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(person(80, INK) + sep(124) + ball(158, 64, 13, '#ede9fe') + path('M174,64 H262 M262,64 L274,54 M262,64 L274,74', PU, 5) + ball(218, 42, 9, '#fde68a') + sep(296) + big(344, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSac = centred(sac(100, 64, 34) + bits(92, 60) + bits(112, 72), 100);
  var figMerge = centred(sac(76, 64, 20) + bits(76, 64) + rect(106, 44, 52, 40, '#fff', 20, GY, 4) + bean(132, 64) + sep(180) + sac(224, 64, 28) + ball(214, 56, 4, '#fecaca') + ball(232, 60, 4, '#fecaca') + ball(222, 76, 4, '#fecaca'), 46);
  var figER = centred(path('M60,40 Q80,24 100,40 Q120,56 140,40 M60,66 Q80,50 100,66 Q120,82 140,66 M60,92 Q80,76 100,92 Q120,108 140,92', OR, 8), 100);

  /* learning part 2 */
  var figRails = centred(rect(48, 22, 132, 84, '#fff', 40, INK, 4) + ball(114, 64, 14, '#ede9fe') + path('M94,64 H62 M134,64 H166 M102,48 L82,34 M126,48 L146,34 M102,80 L82,94 M126,80 L146,94', BL, 4), 86);
  var figWalk = centred(path('M50,96 H176', BL, 7) + motor(82, 90, OR) + motor(140, 90, OR) + arr(102, 122, 56, GN), 87);
  var figTwo = centred(ball(66, 92, 12, '#ede9fe') + path('M84,96 H232', BL, 7) + motor(128, 90, RD) + arr(108, 88, 56, GN) + motor(184, 90, OR) + arr(204, 226, 56, GN), 56);

  /* learning part 3 */
  var figVac = centred(rect(50, 24, 116, 80, '#dcfce7', 8, GN, 5) + rect(68, 38, 80, 52, '#c4b5fd', 16, INK, 3), 92);
  var figKinds = centred(rect(48, 28, 92, 72, '#fff', 24, INK, 4) + path('M62,50 Q76,40 90,50 Q106,60 124,50 M62,66 Q76,56 90,66 Q106,76 124,66 M62,82 Q76,72 90,82 Q106,92 124,82', OR, 4) + sep(162) + rect(182, 28, 92, 72, '#fff', 24, INK, 4) + sac(206, 50, 8) + sac(236, 46, 8) + sac(256, 66, 8) + sac(222, 76, 8), 39);

  /* questions */
  var figC1 = card(path('M92,34 Q56,42 58,68 Q64,98 94,98 Q126,96 128,64 Q127,52 118,44', OR, 4) + bits(94, 70) + ball(136, 34, 2, RD) + ball(148, 44, 2, RD) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figC2 = card(path('M56,96 V60 Q56,52 63,52 Q70,52 70,60 V34 Q70,26 77,26 Q84,26 84,34 V30 Q84,22 91,22 Q98,22 98,30 V36 Q98,28 105,28 Q112,28 112,36 V80 Q112,100 94,104 H72 Q60,104 56,96', INK, 4) + sep(136) + path('M156,64 H222', BL, 7) + sep(242) + big(318, 84, '?', RED, 54), 126);
  var figP1 = card(rect(50, 26, 110, 78, '#dbeafe', 36, INK, 4) + ball(80, 54, 10, '#ede9fe') + ball(122, 52, 7, '#fde68a') + ball(98, 82, 7, '#fecaca') + ball(132, 80, 6, '#bbf7d0') + sep(184) + big(292, 84, '?', RED, 54), 126);
  var figP2 = card(sac(92, 64, 30) + bits(92, 62) + path('M58,98 L126,30', RD, 5) + sep(150) + big(276, 84, '?', RED, 54), 126);
  function fish(x, c) { return '<path d="M' + x + ',64 Q' + (x + 30) + ',34 ' + (x + 60) + ',64 L' + (x + 80) + ',46 V82 L' + (x + 60) + ',64 Q' + (x + 30) + ',94 ' + x + ',64 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 16, 60, 3, INK); }
  var figP3 = card(fish(50, '#64748b') + sep(152) + fish(172, '#e2e8f0') + sep(274) + big(330, 84, '?', RED, 54), 126);
  var figP4 = card(path('M50,96 H176', BL, 7) + motor(82, 90, OR) + sep(200) + big(300, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M52,44 Q92,20 158,38 Q168,60 136,78 Q96,100 70,92 Q48,74 52,44 Z" fill="#b45309" stroke="' + INK + '" stroke-width="4"/>' + sep(188) + rect(212, 54, 22, 20, '#fca5a5', 4) + rect(234, 54, 22, 20, '#fff', 4) + sep(278) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M72,24 H92 V44 Q104,52 104,66 V104 H60 V66 Q60,52 72,44 Z', INK, 4) + sep(126) + rect(146, 42, 22, 18, '#fca5a5', 4) + rect(168, 42, 22, 18, '#fff', 4) + rect(146, 72, 22, 18, '#fca5a5', 4) + rect(168, 72, 22, 18, '#fff', 4) + sep(212) + big(306, 84, '?', RED, 54), 126);
  var figA2 = card(rect(74, 30, 44, 54, '#e2e8f0', 6, INK, 4) + ball(88, 46, 3, INK) + ball(104, 46, 3, INK) + path('M62,60 H130', INK, 5) + ball(84, 90, 6, INK) + ball(108, 90, 6, INK) + path('M50,104 H142', RD, 4) + sep(166) + big(284, 84, '?', RED, 54), 126);
  var figA3 = card(rect(50, 30, 104, 70, '#fff', 34, INK, 4) + ball(102, 64, 13, '#ede9fe') + sep(178) + big(290, 84, '?', RED, 54), 126);
  var figSummary = card(path('M50,96 H140', BL, 7) + motor(94, 90, OR) + sep(162) + sac(204, 64, 24) + bits(204, 64) + sep(248) + tick(294, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-organelles',
    version: 1,
    minutes: 45,
    summary: q('Tế bào có đường ray vi ống, protein động cơ đi bộ chở hàng, lysosome dọn rác và lưới nội chất trơn khử độc.', 'Cells have microtubule rails, motor proteins that walk with loads, lysosomes that clear waste and smooth ER that detoxifies.'),
    terms: [q('khung xương tế bào', 'cytoskeleton'), q('vi ống', 'microtubule'), q('lysosome', 'lysosome'), q('không bào', 'vacuole')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh học 10: Tế bào nhân thực', 'Grade 10 biology: eukaryotic cells (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zu4QbJmW1-k' },
      { kind: 'video', lang: 'en', source: 'Hoogenraad Lab', verified: '2026-12-27', title: q('Một ngày của protein động cơ (tiếng Anh)', 'A Day in the Life of a Motor Protein'), url: 'https://www.youtube.com/watch?v=tMKlPDBRJ1E' }
    ],
    steps: {
      hook: {
        scenario: q('Có tế bào thần kinh chạy từ lưng xuống tận ngón chân, dài chừng 1 mét. Nó làm hàng ở phía lưng rồi gửi xuống. Nếu để hàng tự trôi thì mất nhiều năm. Vậy mà hàng tới nơi sau vài ngày tới vài tuần.', 'Some nerve cells run from your back to your toes, about 1 metre long. They make goods at the back end and send them down. Drifting would take years. Yet goods arrive in days or weeks.'),
        prompt: q('Hàng đi bằng cách nào?', 'How do the goods travel?'),
        figure: { svg: figHook, alt: q('Người đứng, sợi thần kinh dài và một gói hàng.', 'A person, a long nerve fibre and a parcel.') },
        options: [
          { text: q('Máu cuốn hàng đi', 'Blood sweeps them along') },
          { text: q('Điện trong dây thần kinh đẩy hàng', 'Electricity in the nerve pushes them') },
          { text: q('Có protein đi bộ, vác hàng trên ray', 'Proteins walk along rails, carrying them') }
        ],
        answer: 2,
        reveal: q('Bên trong sợi thần kinh có những đường ray gọi là vi ống. Trên ray, một loại protein có hai chân bước từng bước, trên lưng vác túi hàng. Mỗi bước chỉ dài 8 phần tỉ mét, nhưng mỗi giây nó bước cả trăm bước, ngày đêm không nghỉ.', 'Inside the nerve fibre run rails called microtubules. On them a two-legged protein goes step by step with a sac on its back. Each step is just 8 billionths of a metre, but it takes about a hundred a second, day and night.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-organelles/porter-lab',
        tasks: [
          { id: 'b10ck-t1', auto: true, text: q('Mở Việc của ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Whose job. Get 4 cases right on the first guess.') },
          { id: 'b10ck-t2', auto: true, text: q('Mở Hàng đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where it goes. Get 4 cases right on the first guess.') },
          { id: 'b10ck-t3', auto: false, text: q('Con đi từ đầu tới cuối phòng như kinesin: lúc nào cũng còn một chân chạm sàn. Đếm số bước rồi đánh dấu.', 'Cross the room the way kinesin does: one foot always on the floor. Count your steps, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Phòng dọn dẹp', 'The clean-up rooms'), items: [
              { svg: figSac, alt: q('Túi lysosome chứa nhiều enzyme.', 'A lysosome full of enzymes.'), text: q('**Lysosome** là túi chứa chừng 50 loại **enzyme cắt**. Bên trong túi **chua**, enzyme chạy khoẻ nhất.', 'A **lysosome** is a sac of about 50 kinds of **cutting enzyme**. It is **acid** inside, where they work best.') },
              { svg: figMerge, alt: q('Lysosome gặp túi bọc ti thể cũ, rồi thành một túi có mảnh vụn.', 'A lysosome meets a wrapped old mitochondrion, then one sac with bits.'), text: q('Nó **nhập** với túi đựng vi khuẩn hay bào quan cũ. Các mảnh cắt ra được **dùng lại**.', 'It **joins** with a sac holding germs or old organelles. The pieces are **used again**.') },
              { svg: figER, alt: q('Lưới nội chất trơn: những ống màng.', 'Smooth ER: membrane tubes.'), text: q('**Lưới nội chất trơn** không có ribosome. Nó làm **lipid**; ở gan nó còn **khử độc** rượu và thuốc.', '**Smooth ER** has no ribosomes. It makes **lipids**, and in the liver it also **detoxifies** alcohol and drugs.') }
          ] },
          { type: 'check', question: mc('b10ck-c1', 'predict',
            q('Một túi lysosome lỡ bị rách. Enzyme tràn ra tế bào chất, nơi gần như trung tính. Tế bào sẽ thế nào?', 'One lysosome tears. Its enzymes spill into the cytoplasm, which is close to neutral. What happens to the cell?'),
            [
              [q('Tan hết trong vài giây, vì enzyme cắt mọi thứ', 'It dissolves within seconds, as enzymes cut up everything'), q('Ra khỏi túi chua, enzyme còn khoẻ như trước không?', 'Out of the acid sac, are the enzymes still as strong?')],
              [q('Thường không sao, vì ở đó enzyme rất yếu', 'It is usually fine, as the enzymes are feeble there'), q('Enzyme này chỉ khoẻ ở nơi chua.', 'These enzymes are strong only in acid.'), true],
              [q('Khoẻ hơn, vì có thêm enzyme để dùng', 'It grows stronger, with extra enzymes to use'), q('Enzyme cắt rác có làm thêm việc khác được không?', 'Can waste-cutting enzymes do other jobs?')],
              [q('Cả tế bào chua lên như giấm', 'The whole cell turns as sour as vinegar'), q('Một túi tí hon so với cả tế bào thì nhiều hay ít?', 'Is one tiny sac a lot compared with the whole cell?')]
            ],
            q('Đó là hai lớp an toàn: màng bọc kín, và enzyme chỉ chạy tốt ở chỗ chua. Nhưng nếu rất nhiều túi cùng vỡ thì tế bào vẫn chết.', 'So there are two safety layers: a sealed membrane, and enzymes that work well only in acid. Yet if very many sacs burst together, the cell still dies.'),
            { svg: figC1, alt: q('Túi lysosome bị rách, enzyme rơi ra ngoài.', 'A torn lysosome with enzymes leaking out.') }) },
          { type: 'chain', title: q('Đường ray và người khuân vác', 'Rails and porters'), items: [
              { svg: figRails, alt: q('Các sợi toả ra từ gần nhân.', 'Fibres spreading from near the nucleus.'), text: q('**Khung xương tế bào** là mạng sợi protein: **vi ống** làm ray, **vi sợi** giữ dáng và kéo tế bào bò đi.', 'The **cytoskeleton** is a web of protein fibres: **microtubules** are rails; **microfilaments** keep shape and help cells crawl.') },
              { svg: figWalk, alt: q('Protein động cơ bước trên ray, lưng vác túi hàng.', 'A motor protein steps along a rail with a sac.'), text: q('**Protein động cơ** có hai chân, thay nhau **bước** trên vi ống. Mỗi bước tốn một **ATP**.', '**Motor proteins** have two feet that take turns to **step** along a microtubule. Each step costs one **ATP**.') },
              { svg: figTwo, alt: q('Một động cơ đi về thân, một động cơ đi ra xa.', 'One motor heads to the body, the other away.'), text: q('**Kinesin** chở hàng ra **đầu xa**. **Dynein** chở đồ cũ và tin tức **về thân**.', '**Kinesin** hauls goods to the **far tip**. **Dynein** brings old parts and news **back to the body**.') }
          ] },
          { type: 'check', question: mc('b10ck-c2', 'explain',
            q('Có thuốc trị ung thư làm ray vi ống đông cứng. Vì sao người bệnh hay bị tê ở đầu ngón tay, ngón chân trước tiên?', 'One cancer drug freezes the microtubule rails. Why do patients often go numb in the fingertips and toes first?'),
            [
              [q('Vì ngón tay, ngón chân là chỗ lạnh nhất', 'Because fingers and toes are the coldest parts'), q('Thuốc này đụng vào nhiệt độ hay đụng vào ray?', 'Does this drug affect warmth or rails?')],
              [q('Vì thuốc chỉ chảy tới ngón tay, ngón chân', 'Because the drug flows just to fingers and toes'), q('Máu mang thuốc đi khắp nơi hay chỉ vài chỗ?', 'Does blood carry a drug everywhere or to a few spots?')],
              [q('Vì đầu dây thần kinh ở đó xa thân tế bào nhất', 'Because nerve tips there lie farthest from the cell body'), q('Đường càng dài, hàng càng dễ không tới nơi.', 'The longer the road, the easier it is for loads to fail.'), true],
              [q('Vì tế bào ở đó không có nhân', 'Because the cells there have no nucleus'), q('Nhân của tế bào thần kinh này nằm ở đâu?', 'Where does this nerve cell keep its nucleus?')]
            ],
            q('Thuốc này chặn tế bào ung thư chia đôi, vì lúc chia cũng cần vi ống. Người bệnh thấy tê thì báo bác sĩ để chỉnh liều, không tự bỏ thuốc.', 'The drug stops cancer cells dividing, since that needs microtubules too. Patients who feel numb should tell the doctor, who can adjust the dose, and not quit on their own.'),
            { svg: figC2, alt: q('Bàn tay và một đoạn ray.', 'A hand and a length of rail.') }) },
          { type: 'chain', title: q('Mỗi tế bào mỗi kiểu', 'Every cell its own way'), items: [
              { svg: figVac, alt: q('Tế bào cây có không bào lớn màu tím.', 'A plant cell with a large purple vacuole.'), text: q('Tế bào cây có **không bào** rất lớn: chứa **nước** ép căng lá, chứa màu của hoa và chất đắng.', 'Plant cells have a huge **vacuole**: it holds **water** that keeps leaves firm, flower colours and bitter substances.') },
              { svg: figKinds, alt: q('Tế bào gan nhiều lưới nội chất trơn; bạch cầu nhiều lysosome.', 'A liver cell with much smooth ER; a white cell with many lysosomes.'), text: q('Tế bào **gan** nhiều lưới nội chất trơn. **Bạch cầu** đầy lysosome. Việc nào nhiều thì **phòng ấy to**.', '**Liver** cells have plenty of smooth ER. **White cells** are full of lysosomes. The busiest job gets the **biggest room**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ kinesin đi đều. Thật ra nó bị nước xô liên tục, hay rơi khỏi ray, và nhiều con thay nhau vác một túi.', 'We draw kinesin striding evenly. Really, water jostles it, it often falls off, and several share one load.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phòng nào làm việc này, và hàng tới đó bằng đường nào?', 'Ask: which room does this job, and how do goods get there?') },
        keyPoints: [
          { svg: figWalk, alt: q('Hàng đi trên ray, tốn ATP.', 'Goods ride on rails and cost ATP.'), text: q('Kinesin ra xa, dynein về thân.', 'Kinesin outward, dynein back.') },
          { svg: figSac, alt: q('Lysosome cắt rác để dùng lại.', 'Lysosomes cut waste for reuse.'), text: q('Enzyme của nó cần chỗ chua.', 'Their enzymes need acid.') },
          { svg: figER, alt: q('Lưới nội chất trơn: lipid và khử độc.', 'Smooth ER: lipids and detox.'), text: q('Gan có rất nhiều.', 'The liver has plenty.') }
        ],
        links: [
          { lesson: 'b10-cell', note: q('Bài ấy theo một protein từ nhân ra tới màng. Bài này cho biết ai chở các túi hàng ấy và chở trên đường nào.', 'That lesson followed a protein from nucleus to membrane. This one shows who carries those sacs, and on what road.') },
          { lesson: 'b10-biomolecules', note: q('Con đã biết hình dạng quyết định việc của protein. Kinesin là ví dụ rõ: đổi dáng một chút là bước được một bước.', 'You know that shape decides a protein’s job. Kinesin shows it well: a small change of shape makes one step.') }
        ]
      },
      practice: {
        questions: [
          mc('b10ck-p1', 'find-error',
            q('Một bạn viết: “Tế bào là túi nước, bào quan trôi lềnh bềnh tuỳ ý trong đó.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “A cell is a bag of water, and organelles drift about in it at random.” Where is the slip?'),
            [
              [q('Tế bào không có giọt nước nào bên trong', 'A cell has no water in it at all'), q('Phần lớn khối lượng tế bào là gì?', 'What makes up most of a cell’s mass?')],
              [q('Bào quan nằm bên ngoài tế bào', 'Organelles lie outside the cell'), q('Màng tế bào bọc quanh cái gì?', 'What does the cell membrane surround?')],
              [q('Mọi bào quan dính chết vào màng', 'Every organelle is glued to the membrane'), q('Nếu dính chết thì ti thể có đi xa được không?', 'If glued, could mitochondria travel far?')],
              [q('Có mạng sợi neo giữ và dời chúng đi', 'A web of fibres anchors and shifts them'), q('Vị trí của bào quan có trật tự.', 'Organelles have an orderly layout.'), true]
            ],
            q('Trong nhiều tế bào, lưới nội chất trải ra dọc theo vi ống, còn Golgi tụ gần nhân. Tháo hết vi ống thì cả hai bị rối chỗ.', 'In many cells the ER spreads out along microtubules, while the Golgi gathers near the nucleus. Take the microtubules away and both lose their places.'),
            { svg: figP1, alt: q('Tế bào có vài bào quan bên trong.', 'A cell with some organelles inside.') }),
          mc('b10ck-p2', 'what-if',
            q('Một em bé sinh ra đã thiếu một loại enzyme trong lysosome. Chất mà enzyme ấy phải cắt sẽ ra sao?', 'A baby is born without one lysosome enzyme. What happens to the substance that enzyme should cut?'),
            [
              [q('Tự tan đi, vì tế bào có nhiều nước', 'It melts away, as cells hold plenty of water'), q('Nếu tự tan được thì cần enzyme làm gì?', 'If it could melt by itself, why have the enzyme?')],
              [q('Bay ra ngoài theo hơi thở', 'It leaves in the breath'), q('Phân tử to có hoá thành khí được không?', 'Can a large molecule turn into gas?')],
              [q('Ứ lại, tế bào phình to và hỏng dần', 'It piles up, and cells swell and slowly fail'), q('Rác không ai cắt thì mỗi ngày một nhiều.', 'Waste that nobody cuts grows day by day.'), true],
              [q('Biến thành enzyme còn thiếu', 'It becomes the missing enzyme'), q('Bản hướng dẫn làm enzyme nằm ở đâu?', 'Where are the instructions for an enzyme kept?')]
            ],
            q('Đó là nhóm bệnh dự trữ lysosome, hiếm gặp. Vài bệnh trong nhóm đã có cách chữa: truyền enzyme vào máu đều đặn để tế bào nhận lấy.', 'These are lysosomal storage diseases, and they are rare. Some can be treated by regular drips of the enzyme into the blood, which cells then take in.'),
            { svg: figP2, alt: q('Túi lysosome bị gạch chéo.', 'A lysosome crossed out.') }),
          mc('b10ck-p3', 'explain',
            q('Con cá đang sẫm, thả vào chậu trắng thì lát sau nhạt hẳn. Da nó không mất hạt màu nào. Chuyện gì đã xảy ra?', 'A dark fish is put in a white tank and soon turns pale. Its skin has lost no pigment grains. What happened?'),
            [
              [q('Nước trong chậu trắng đã tẩy hết màu của da nó', 'The water in the white tank bleached its skin'), q('Vậy lúc về chậu tối, vì sao nó sẫm lại được?', 'Then how can it darken again in a dark tank?')],
              [q('Các hạt màu được kéo gom về giữa tế bào', 'The grains were hauled to the middle of each cell'), q('Gom vào một chấm nhỏ thì phần da còn lại trông nhạt.', 'Bunched in a small dot, they leave the rest looking pale.'), true],
              [q('Con cá sợ nên máu chảy hết về phía đuôi', 'It was scared, so all of its blood rushed to the tail'), q('Đề nói màu đến từ hạt màu hay từ máu?', 'Does the colour here come from grains or blood?')],
              [q('Cá thay cả lớp da cũ bằng một lớp da mới màu trắng', 'It swapped its old skin for a new white one'), q('Thay cả lớp da có kịp trong chốc lát không?', 'Could a whole new skin grow so quickly?')]
            ],
            q('Dynein kéo hạt màu vào giữa, kinesin rải chúng ra. Nhờ vậy cá sẫm hay nhạt theo nền mà không phải làm thêm hạt màu mới.', 'Dynein pulls the grains in and kinesin spreads them out. So a fish can match its background without making new pigment.'),
            { svg: figP3, alt: q('Con cá sẫm và con cá nhạt.', 'A dark fish and a pale fish.') }),
          {
            id: 'b10ck-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một kinesin bước mỗi bước 8 nm, mỗi giây 100 bước. Nó phải đi 9600 nm dọc theo ray. Mất bao nhiêu giây?', 'A kinesin takes 8 nm steps, 100 of them each second. It must go 9600 nm along the rail. How many seconds does it take?'),
            figure: { svg: figP4, alt: q('Một kinesin đứng trên ray.', 'A kinesin standing on a rail.') },
            answer: 12, tolerance: 0, unit: q('giây', 'seconds'),
            commonErrors: [
              { value: 96, feedback: q('Con coi mỗi bước dài 1 nm. Mỗi bước thật dài bao nhiêu?', 'You took each step as 1 nm. How long is a real step?') },
              { value: 1200, feedback: q('Đó là số bước. Mỗi giây nó đi được mấy bước?', 'That is the number of steps. How many does it take each second?') }
            ],
            wrongFeedback: q('Tìm quãng đường đi được trong một giây trước.', 'First find how far it goes in one second.'),
            hint: q('8 × 100 = 800 nm mỗi giây.', '8 × 100 = 800 nm each second.'),
            explain: q('Mỗi giây đi 8 × 100 = 800 nm, nên cần 9600 : 800 = 12 giây. Với tốc độ này, đi hết sợi thần kinh dài 1 m mất khoảng hai tuần.', 'Each second it goes 8 × 100 = 800 nm, so it needs 9600 : 800 = 12 seconds. At that speed a nerve fibre 1 m long takes about two weeks.')
          },
          {
            id: 'b10ck-p5', type: 'order', kind: 'predict',
            prompt: q('Tế bào dọn một ti thể hỏng. Xếp lại cho đúng thứ tự.', 'A cell clears away a broken mitochondrion. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Một lớp màng bọc kín ti thể hỏng', 'A membrane wraps up the broken mitochondrion') },
              { text: q('Bọc ấy được kéo tới gặp lysosome', 'That package is pulled to a lysosome') },
              { text: q('Hai túi nhập lại thành một', 'The two sacs join into one') },
              { text: q('Enzyme cắt nhỏ, mảnh được trả ra dùng lại', 'Enzymes cut it up and the pieces go back into use') }
            ],
            wrongFeedback: q('Phải gói lại trước khi chở đi. Enzyme chỉ gặp ti thể sau bước nào?', 'It must be wrapped before it travels. After which step can enzymes reach it?'),
            hint: q('Bọc, kéo tới, nhập, cắt.', 'Wrap, haul, join, cut.'),
            explain: q('Việc này gọi là tự thực bào. Khi đói, tế bào làm nhiều hơn để lấy nguyên liệu. Nhưng trẻ đang lớn không nên nhịn ăn vì chuyện ấy.', 'This is called autophagy. A hungry cell does more of it to get materials. But growing children should not skip meals for its sake.')
          },
          mc('b10ck-p6', 'compute',
            q('Gan dọn được 40 mg một loại thuốc mỗi giờ. Dùng lâu ngày, lưới nội chất trơn nở ra, mỗi giờ dọn 60 mg. Sau 8 giờ, gan dọn nhiều hơn trước bao nhiêu mg?', 'A liver clears 40 mg of a drug each hour. After long use its smooth ER expands and it clears 60 mg each hour. Over 8 hours, how many more mg does it clear than before?'),
            [
              [q('160 mg', '160'), q('60 − 40 = 20, rồi 20 × 8 = 160.', '60 − 40 = 20, then 20 × 8 = 160.'), true],
              [q('480 mg', '480'), q('Đó là tất cả phần dọn được bây giờ. Trước kia dọn bao nhiêu?', 'That is all it clears now. How much was it before?')],
              [q('320 mg', '320'), q('Đó là phần dọn được trước kia. Đề hỏi phần thêm.', 'That is what it cleared before. The question asks for the extra.')],
              [q('20 mg', '20'), q('Đó là phần thêm trong một giờ. Đề hỏi mấy giờ?', 'That is the extra in one hour. How many hours are asked?')]
            ],
            q('Vì vậy có thuốc dùng lâu thì tác dụng ngắn lại, và nó còn làm yếu cả thuốc khác. Muốn đổi liều phải hỏi bác sĩ.', 'That is why some drugs act for a shorter time after long use, and can weaken other drugs too. Any change of dose is for the doctor.'),
            { svg: figP6, alt: q('Lá gan và viên thuốc.', 'A liver and a pill.') })
        ]
      },
      apply: {
        intro: q('Chú đang sốt, con robot ở quán ăn, và một câu hỏi của em.', 'An uncle with a fever, a restaurant robot, and a little brother’s question.'),
        questions: [
          mc('b10ck-a1', 'real-world',
            q('Chú uống rượu hằng ngày, nay bị sốt. Chú định uống gấp đôi liều paracetamol: “Gan chú quen rồi, phải uống nhiều mới thấm.” Con nói gì?', 'Your uncle drinks every day and now has a fever. He plans a double dose of paracetamol: “My liver is used to it, I need more.” What do you say?'),
            [
              [q('Đừng vượt liều, chú hỏi dược sĩ trước khi uống', 'Never go over the dose; ask a pharmacist before taking it'), q('Quá liều paracetamol làm hỏng gan, uống rượu nhiều càng phải dè chừng.', 'Too much paracetamol wrecks the liver, and heavy drinkers need extra care.'), true],
              [q('Chú nói đúng, gan quen rồi thì uống bao nhiêu cũng được', 'He is right: a trained liver can take any amount'), q('Quen dọn rượu có giống không thể hỏng không?', 'Is being used to alcohol the same as being unbreakable?')],
              [q('Uống thuốc chung với rượu cho mau hạ sốt', 'Take it together with alcohol to cool down faster'), q('Lá gan phải làm thêm việc hay bớt việc?', 'Does the liver get more work or less?')],
              [q('Chia thuốc của chú cho cả nhà cùng uống', 'Share his tablets out among the family'), q('Người không sốt có cần thuốc hạ sốt không?', 'Does a person without a fever need it?')]
            ],
            q('Lỡ uống quá liều thì gọi 115 hoặc đi bệnh viện ngay, dù thấy vẫn khoẻ: gan có thể hỏng sau một hai ngày mới lộ ra.', 'After an overdose, call 115 or go to hospital at once, even if feeling well: liver damage may take a day or two to show.'),
            { svg: figA1, alt: q('Chai rượu và hai viên thuốc.', 'A bottle and two pills.') }),
          mc('b10ck-a2', 'connect',
            q('Ở quán ăn, robot bưng món chạy theo vạch dán trên sàn tới từng bàn. Hết pin hay mất vạch thì nó đứng lại. Giống ý nào?', 'In a restaurant a robot carries dishes along a line taped to the floor. With a flat battery or no line, it stops. Which idea is that like?'),
            [
              [q('Lysosome cắt rác', 'A lysosome cutting waste'), q('Robot có xé nhỏ món ăn không?', 'Does the robot shred the food?')],
              [q('Không bào ép cho lá căng', 'A vacuole pressing a leaf stiff with water'), q('Có thứ gì đang phồng lên không?', 'Is anything swelling here?')],
              [q('Lưới nội chất trơn khử độc', 'Smooth ER removing poison'), q('Trong chuyện này có chất độc không?', 'Is there any poison in this story?')],
              [q('Kinesin đi dọc vi ống', 'Kinesin going along a microtubule'), q('Pin là ATP, vạch là vi ống.', 'The battery is ATP, the line is the microtubule.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vạch dán nằm yên mãi, còn vi ống luôn được nối dài rồi tháo bớt, nên đường đi đổi từng phút.', 'The picture breaks at one point: tape stays put, while microtubules are always being built and taken down, so the roads change by the minute.'),
            { svg: figA2, alt: q('Robot chạy theo vạch trên sàn.', 'A robot following a line on the floor.') }),
          {
            id: 'b10ck-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Tế bào bé xíu, thả hàng ra là tự tới nơi, cần gì đường ray.” Con giải thích sao?', 'Your little brother says: “Cells are tiny. Let the load go and it gets there by itself, so why have rails?” How do you explain it?'),
            figure: { svg: figA3, alt: q('Một tế bào có nhân ở giữa.', 'A cell with a nucleus in the middle.') },
            points: [
              q('Phân tử nhỏ, quãng ngắn thì tự trôi được.', 'Small molecules can drift over short gaps.'),
              q('Túi hàng to trôi rất chậm và không đúng chỗ.', 'Big sacs drift slowly and miss the address.'),
              q('Tế bào thần kinh có thể dài tới 1 m.', 'A nerve cell can be up to 1 m long.')
            ],
            model: q('Em đúng với phân tử nhỏ đi quãng ngắn, như oxygen. Nhưng túi hàng thì to, tự trôi rất chậm và không biết đường. Có tế bào thần kinh dài tới 1 m, để trôi thì mất nhiều năm. Có ray và protein động cơ, hàng tới đúng chỗ sau vài ngày tới vài tuần.', 'You are right for small molecules over short gaps, such as oxygen. But sacs are big; they drift slowly and at random. Some nerve cells are up to 1 m long, and drifting would take years. With rails and motor proteins, loads arrive in days or weeks.'),
            explain: q('Vi khuẩn thì nhỏ tới mức gần như chỉ cần để mọi thứ tự trôi. Tế bào lớn mới phải làm đường.', 'Bacteria are so small that they can leave nearly everything to drifting. Large cells had to build roads.')
          }
        ],
        mission: q('Rót nước vào li cao, để thật yên. Nhỏ một giọt màu thực phẩm vào đáy bằng ống hút, rồi cứ một giờ xem màu lên tới đâu. Kể cho cả nhà vì sao tế bào dài không thể chờ hàng tự trôi.', 'Fill a tall glass with water and leave it still. Put a drop of food colouring at the bottom with a straw, then check each hour how far it has climbed. Tell your family why a long cell cannot wait for drifting.')
      },
      review: {
        cards: [
          { id: 'b10ck-r1', front: q('Vì sao lysosome vỡ một túi thì ít hại?', 'Why does one burst lysosome do little harm?'), back: q('Enzyme của nó chỉ khoẻ ở chỗ chua, ra ngoài thì yếu.', 'Its enzymes are strong only in acid and feeble outside.') },
          { id: 'b10ck-r2', front: q('Lưới nội chất trơn làm việc gì?', 'What does smooth ER do?'), back: q('Làm lipid, và khử độc ở gan.', 'It makes lipids, and detoxifies in the liver.') },
          { id: 'b10ck-r3', front: q('Kinesin và dynein khác nhau thế nào?', 'How do kinesin and dynein differ?'), back: q('Kinesin đi ra đầu xa, dynein đi về thân tế bào.', 'Kinesin walks to the far tip, dynein back to the cell body.') },
          { id: 'b10ck-r4', front: q('Muốn hàng đi được cần những gì?', 'What does a load need in order to move?'), back: q('Ray vi ống, protein động cơ và ATP.', 'A microtubule rail, a motor protein and ATP.') },
          { id: 'b10ck-r5', front: q('Không bào lớn của tế bào cây để làm gì?', 'What is a plant cell’s large vacuole for?'), back: q('Giữ nước cho lá căng, chứa màu và chất đắng.', 'It holds water to keep leaves firm, and stores colours and bitter stuff.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
