/* Lesson: p12-laser — Laser: phát xạ cưỡng bức, bơm, gương (Vật lí 12, mở rộng của Vật lí lượng tử). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-laser/beam-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function wv(x, y, c) { return path('M' + x + ',' + y + ' Q' + (x + 5) + ',' + (y - 11) + ' ' + (x + 10) + ',' + y + ' Q' + (x + 15) + ',' + (y + 11) + ' ' + (x + 20) + ',' + y + ' Q' + (x + 25) + ',' + (y - 11) + ' ' + (x + 30) + ',' + y, c || RD, 4); }
  function lev(x, hi) { return path('M' + x + ',42 H' + (x + 34) + ' M' + x + ',86 H' + (x + 34), GY, 4) + ball(x + 17, hi ? 42 : 86, 6, BL); }
  function down(x) { return path('M' + x + ',52 V74 M' + (x - 6) + ',67 L' + x + ',75 L' + (x + 6) + ',67', INK, 3); }
  function pen(x) { return rect(x, 56, 40, 15, '#334155', 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(58, 50, 26, 26, '#475569', 4) + '<path d="M86,52 L142,34 V92 L86,74 Z" fill="#fef08a" stroke="' + INK + '" stroke-width="2"/>' + sep(160) + big(280, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSelf = centred(lev(56, 0) + down(73) + path('M108,64 L126,46 M108,64 L132,64 M108,64 L126,82', OR, 4), 106);
  var figPull = centred(wv(56, 64) + lev(98, 0) + down(115) + wv(146, 50) + wv(146, 78), 84);
  var figEat = centred(wv(56, 64) + lev(98, 1), 106);

  /* learning part 2 */
  var figPump = centred(path('M58,42 H134 M58,86 H134', GY, 4) + [68, 84, 100, 116, 128].map(function (x) { return ball(x, 42, 5, BL); }).join('') + ball(94, 86, 5, BL), 104);
  var figMirror = centred(path('M62,40 V88 M150,40 V88', INK, 6) + path('M72,64 H140 M79,57 L71,64 L79,71 M133,57 L141,64 L133,71', RD, 4) + path('M158,64 H196', RD, 3), 72);
  var figStraight = centred(path('M62,40 V88 M150,40 V88', INK, 6) + path('M70,64 H142', RD, 5) + path('M88,72 L112,96 M100,56 L120,36', YE, 4), 94);

  /* learning part 3 */
  var figUse = centred(rect(58, 42, 54, 44, '#fff', 3) + path('M68,50 V78 M76,50 V78 M88,50 V78 M94,50 V78 M102,50 V78', INK, 4) + path('M50,64 H120', RD, 3), 115);
  var figEye = centred(pen(58) + path('M100,64 H122', RD, 4) + '<path d="M128,64 Q154,38 180,64 Q154,90 128,64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(154, 64, 8, INK) + path('M136,40 L172,90', RD, 5), 81);

  /* questions */
  var figC1 = card('<path d="M78,38 H98 V52 L116,88 H60 L78,52 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figC2 = card(ball(76, 58, 18, YE) + rect(68, 76, 16, 14, GY, 2) + pen(108) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figP1 = card(rect(58, 46, 60, 40, '#fff', 3) + path('M68,54 V78 M76,54 V78 M88,54 V78 M94,54 V78 M106,54 V78', INK, 4) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP2 = card(path('M66,40 V88 M136,40 V88', INK, 6) + path('M76,64 H126', RD, 4) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figP3 = card(ball(86, 64, 24, '#e2e8f0') + ball(78, 56, 4, GY) + ball(94, 72, 5, GY) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP4 = card(rect(58, 54, 34, 20, YE, 3) + path('M96,64 H136', RD, 4) + path('M144,38 V92', INK, 7) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(wv(58, 64) + path('M98,64 H114', INK, 3) + wv(122, 46) + wv(122, 82) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figA1 = card(pen(60) + path('M102,64 H142', GN, 5) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA2 = card(ball(68, 46, 8, '#fde68a') + ball(94, 46, 8, '#fde68a') + ball(120, 46, 8, '#fde68a') + path('M62,72 L68,62 L74,72 M88,72 L94,62 L100,72 M114,72 L120,62 L126,72', INK, 4) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figA3 = card(ball(86, 64, 25, '#fde68a') + '<circle cx="96" cy="74" r="4" fill="#78350f"/>' + ball(78, 58, 2, INK) + ball(94, 58, 2, INK) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figSummary = centred(wv(56, 64) + lev(98, 0) + down(115) + wv(146, 50) + wv(146, 78), 84);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-laser',
    version: 1,
    minutes: 45,
    summary: q('Photon vừa khít đi ngang nguyên tử ở bậc cao thì kéo ra thêm một photon y hệt. Bơm và gương làm điều đó lặp lại, thành tia laser.', 'A fitting photon passing an atom on the high step draws out an identical photon. A pump and mirrors repeat this until it is a laser beam.'),
    terms: [q('phát xạ cưỡng bức', 'stimulated emission'), q('đảo mật độ', 'population inversion'), q('buồng cộng hưởng', 'optical cavity'), q('laser', 'laser')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cùng Học Vật Lý', verified: '2026-12-27', title: q('Nguyên lý hoạt động của laser', 'How a laser works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=S2T3Cr5mg10' },
      { kind: 'video', lang: 'en', source: 'minutephysics', verified: '2026-12-27', title: q('Laser hoạt động thế nào (tiếng Anh)', 'How lasers work (in theory)'), url: 'https://www.youtube.com/watch?v=y3SBSbsdiYg' }
    ],
    steps: {
      hook: {
        scenario: q('Rọi đèn pin lên bức tường cuối sân: một vệt mờ to bằng cái nia. Rọi bút laser: một chấm nhỏ, sáng gắt.', 'Shine a torch at a wall across the yard: a dim patch as wide as a tray. Shine a laser pointer: one small, fierce dot.'),
        prompt: q('Vì sao tia laser không loe ra?', 'Why does the laser not spread out?'),
        figure: { svg: figHook, alt: q('Đèn pin chiếu loe ra.', 'A torch beam spreading.') },
        options: [
          { text: q('Bút laser tốn nhiều điện hơn', 'The pointer uses more power') },
          { text: q('Bút laser có thấu kính tốt hơn', 'The pointer has a better lens') },
          { text: q('Các photon của nó đi cùng một hướng', 'Its photons all travel the same way') }
        ],
        answer: 2,
        reveal: q('Bút laser tốn điện ít hơn đèn pin, và có thấu kính tốt mấy thì đèn pin vẫn loe. Khác nhau nằm ở chỗ ánh sáng được sinh ra: trong đèn pin, mỗi photon bay một hướng. Trong laser, photon sau là bản sao của photon trước. Bài này xem cái máy sao chép ấy.', 'A pointer uses less power than a torch, and even with a perfect lens a torch would spread. The difference is in how light is born: in a torch each photon flies its own way. In a laser every new photon is a copy of the last. This lesson looks at that copying machine.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-laser/beam-lab',
        tasks: [
          { id: 'p12ls-t1', auto: true, text: q('Mở Photon gặp nguyên tử. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Photon meets atom. Get 4 cases right on the first guess.') },
          { id: 'p12ls-t2', auto: true, text: q('Mở Lắp máy laser. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Build a laser. Get 4 cases right on the first guess.') },
          { id: 'p12ls-t3', auto: false, text: q('Tìm trong nhà và ngoài phố ba thứ có laser: máy quét, máy in, thước đo, đầu đĩa. Đọc nhãn cảnh báo. Kể rồi đánh dấu.', 'Find three things with a laser at home or in town: a scanner, printer, measure, disc player. Read the warning label. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một thành hai', 'One becomes two'), items: [
              { svg: figSelf, alt: q('Nguyên tử rơi, ánh sáng bay ra nhiều hướng.', 'An atom falls and light may fly any way.'), text: q('Nguyên tử ở **bậc cao** tự rơi xuống, nhả photon theo **hướng bất kỳ**. Đèn thường sáng kiểu này.', 'An atom on the **high step** falls by itself and sends a photon in **any direction**. Ordinary lamps work so.') },
              { svg: figPull, alt: q('Một sóng vào, hai sóng ra.', 'One wave in, two waves out.'), text: q('Nhưng nếu một photon **vừa khít** đi ngang, nguyên tử rơi **theo nó**, nhả thêm photon **y hệt**: cùng màu, cùng hướng.', 'But if a **fitting** photon passes, the atom falls **along with it**, adding an **identical** one: same colour, same direction.') },
              { svg: figEat, alt: q('Một sóng vào, nguyên tử lên bậc cao.', 'A wave in, and the atom goes up.'), text: q('Gặp nguyên tử ở **bậc thấp** thì ngược lại: photon bị **nuốt mất**.', 'Meeting an atom on the **low step** does the reverse: the photon is **swallowed**.') }
          ] },
          { type: 'check', question: mc('p12ls-c1', 'predict',
            q('Một bình khí để yên trên bàn. Rọi vào đó một photon vừa khít. Sao nó không tự nhân lên thành laser?', 'A flask of gas sits on a table. Send in one perfectly fitting photon. Why does it not multiply into a laser?'),
            [
              [q('Vì photon chỉ sống được một lúc rất ngắn rồi tự biến mất, chưa kịp đi tới nguyên tử đầu tiên', 'Because a photon lives just a very short time and vanishes by itself before reaching an atom'), q('Ánh sáng sao đi nghìn năm có tự mất không?', 'Does starlight vanish after a thousand years?')],
              [q('Vì hầu hết nguyên tử đang ở bậc thấp, gặp là nuốt', 'Because most atoms are on the low step and just swallow it'), q('Để yên thì nguyên tử nào cũng thích ở bậc thấp.', 'Left alone, atoms prefer the low step.'), true],
              [q('Vì khí trong suốt', 'Gas is transparent'), q('Photon vừa khít có đi xuyên qua luôn không?', 'Does a fitting photon pass straight through?')],
              [q('Vì bình thuỷ tinh quá nhỏ', 'The flask is too small'), q('Bình to gấp mười thì nguyên tử nằm ở bậc nào?', 'In a flask ten times bigger, which step are they on?')]
            ],
            q('Muốn nhân lên thì phải làm điều trái tự nhiên: ép số nguyên tử ở bậc cao đông hơn bậc thấp.', 'To multiply light you must force something unnatural: more atoms on the high step than on the low one.'),
            { svg: figC1, alt: q('Bình khí.', 'A flask of gas.') }) },
          { type: 'chain', title: q('Bơm và gương', 'Pump and mirrors'), items: [
              { svg: figPump, alt: q('Năm nguyên tử ở bậc cao, một ở bậc thấp.', 'Five atoms high, one low.'), text: q('**Bơm** bằng điện hoặc đèn chớp, đẩy cho nguyên tử ở **bậc cao đông hơn** bậc thấp: **đảo mật độ**.', '**Pumping** with current or a flash puts **more atoms high** than low: a **population inversion**.') },
              { svg: figMirror, alt: q('Ánh sáng chạy giữa hai gương, một ít lọt ra.', 'Light running between two mirrors, a little escaping.'), text: q('**Hai gương** cho ánh sáng chạy **qua lại**, mỗi lượt một đông thêm. Một gương để **lọt ra vài phần trăm**.', '**Two mirrors** send light **back and forth**, growing each trip. One mirror **lets a few per cent out**.') },
              { svg: figStraight, alt: q('Tia thẳng ở lại, tia xiên thoát ra.', 'The straight ray stays, slanted ones leave.'), text: q('Photon đi **xiên** thì thoát ra hai bên. Còn lại những photon đi **thẳng**: vì vậy tia **rất hẹp**.', '**Slanted** photons escape at the sides. Those going **straight** stay, so the beam is **very narrow**.') }
          ] },
          { type: 'check', question: mc('p12ls-c2', 'explain',
            q('Bóng đèn trong phòng tốn điện gấp cả nghìn lần bút laser. Vậy sao laser vào mắt lại nguy hiểm hơn nhiều?', 'A room lamp uses thousands of times more power than a laser pointer. So why is the laser far more dangerous to the eye?'),
            [
              [q('Vì laser lạnh hơn', 'Laser light is colder'), q('Lạnh thì có làm bỏng võng mạc được không?', 'Could cold burn a retina?')],
              [q('Vì laser có chất độc', 'Lasers carry poison'), q('Trong ánh sáng có chất gì không?', 'Is there any substance in light?')],
              [q('Vì cả chùm lọt vào con ngươi rồi dồn vào một chấm bé xíu', 'Because the whole beam enters the pupil and gathers on a tiny spot'), q('Đèn thì toả khắp phòng, mắt nhận được rất ít.', 'A lamp spreads round the room; the eye gets very little.'), true],
              [q('Vì bóng đèn ở trên trần nhà, còn bút laser thì được cầm trên tay nên ở gần với mắt hơn', 'Because the lamp is on the ceiling while the pointer is hand-held and therefore closer to the eye'), q('Chiếu laser từ cuối sân trường thì có hết nguy không?', 'Is it safe from the far end of the playground?')]
            ],
            q('Vì vậy đứng xa cũng không an toàn. Người bị chiếu có thể không thấy đau, vì võng mạc không có cảm giác đau.', 'So distance does not make it safe. The person may feel nothing, since the retina has no sense of pain.'),
            { svg: figC2, alt: q('Bóng đèn và bút laser.', 'A lamp and a laser pointer.') }) },
          { type: 'chain', title: q('Dùng cho đúng', 'Using it well'), items: [
              { svg: figUse, alt: q('Tia đỏ quét mã vạch.', 'A red line scanning a barcode.'), text: q('Laser **quét mã**, chở tin trong **cáp quang**, cắt thép, mổ mắt, đo khoảng cách.', 'Lasers **scan codes**, carry messages in **optical fibre**, cut steel, operate on eyes and measure distances.') },
              { svg: figEye, alt: q('Bút laser, con mắt và gạch chéo.', 'A laser pointer, an eye, and a cross.'), text: q('**Không bao giờ** rọi vào mắt, kể cả tia **dội từ gương**. Bút laser **không phải đồ chơi**.', '**Never** point one at eyes, not even **off a mirror**. A laser pointer is **not a toy**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ nguyên tử hai bậc cho dễ. Laser thật cần ba, bốn bậc, và bút chỉ bảng dùng bán dẫn, không dùng nguyên tử rời.', 'Two steps are drawn for ease. Real lasers need three or four, and pointers use a semiconductor, not single atoms.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: photon này sẽ gặp nguyên tử ở bậc cao hay bậc thấp?', 'Ask: will this photon meet an atom on the high step or the low one?') },
        keyPoints: [
          { svg: figPull, alt: q('Một photon thành hai.', 'One photon becoming two.'), text: q('Photon kéo ra một photon y hệt.', 'A photon draws out an identical one.') },
          { svg: figPump, alt: q('Bơm lên bậc cao.', 'Pumped to the high step.'), text: q('Phải bơm cho bậc cao đông hơn.', 'Pump until the high step is fuller.') },
          { svg: figMirror, alt: q('Hai gương.', 'Two mirrors.'), text: q('Gương cho ánh sáng nhân lên nhiều lượt.', 'Mirrors let light multiply over many trips.') }
        ],
        links: [
          { lesson: 'p12-spectra', note: q('Con đã biết nguyên tử nhả và nuốt photon khi electron đổi bậc. Laser thêm một cách nhả thứ hai.', 'You know atoms give out and take in photons as electrons change step. A laser adds a second way to give one out.') },
          { lesson: 'p12-quantum', note: q('Con đã biết photon mạnh hay yếu tuỳ màu. Mọi photon của một tia laser gần như cùng một màu.', 'You know a photon’s strength goes with colour. All photons in a laser beam have nearly the same colour.') }
        ]
      },
      practice: {
        questions: [
          mc('p12ls-p1', 'find-error',
            q('Bạn nói: “Máy quét mã vạch là laser, rọi vào đồ ăn thì đồ ăn nhiễm xạ.” Nhầm ở đâu?', 'A friend says, “Barcode scanners use lasers, so the food becomes radioactive.” Where is the slip?'),
            [
              [q('Đồ ăn nhiễm xạ thật, nhưng chỉ cần rửa qua nước thật kỹ rồi để ráo thì sẽ sạch hết ngay', 'The food does become radioactive, but a good rinse and a little drying makes it clean at once'), q('Ánh sáng đỏ có đụng được tới hạt nhân không?', 'Can red light touch a nucleus?')],
              [q('Không nhầm', 'There is no slip'), q('Đèn đỏ ở ngã tư có làm xe nhiễm xạ không?', 'Do red traffic lights make cars radioactive?')],
              [q('Bao bì chặn hết rồi', 'The packet stops it'), q('Bóc bao ra quét thì đồ ăn có sao không?', 'Would unwrapped food be harmed?')],
              [q('Tia ấy là ánh sáng đỏ yếu, không đổi được hạt nhân', 'It is weak red light and cannot change any nucleus'), q('Quét xong là hết, không để lại gì.', 'Once scanned it is over; nothing stays.'), true]
            ],
            q('Chữ “tia” dùng cho nhiều thứ khác nhau: tia laser, tia X, tia nắng. Muốn biết hại hay không phải hỏi photon mạnh cỡ nào.', '“Ray” is used for many things: laser rays, X-rays, sun rays. To judge harm, ask how strong each photon is.'),
            { svg: figP1, alt: q('Mã vạch.', 'A barcode.') }),
          mc('p12ls-p2', 'what-if',
            q('Thợ lắp máy thay cả hai gương bằng loại phản xạ trọn vẹn, không lọt chút nào. Bật lên thì sao?', 'A technician fits two perfect mirrors that let nothing through. The laser is switched on. What happens?'),
            [
              [q('Tia ra mạnh gấp đôi', 'The beam is twice as strong'), q('Tia đi ra bằng lối nào?', 'By which way would it leave?')],
              [q('Không phát sáng gì cả', 'It gives no light at all'), q('Bên trong có còn bơm và gương không?', 'Are pump and mirrors still there?')],
              [q('Bên trong sáng, nhưng chẳng có tia nào ra để dùng', 'Bright inside, but no beam comes out to use'), q('Phải chừa một lối nhỏ cho ánh sáng ra.', 'A small way out must be left.'), true],
              [q('Tia đi ra cả hai phía, vì hai chiếc gương giống nhau nên ánh sáng không biết chọn phía nào', 'Beams leave at both ends, since with two equal mirrors the light cannot choose between them'), q('Gương phản xạ trọn vẹn thì có cho gì đi qua không?', 'Does a perfect mirror let anything through?')]
            ],
            q('Nhiều loại laser chừa ở một đầu chỉ vài phần trăm cho lọt ra. Chừng đó đã là cả tia con thấy.', 'Many lasers let just a few per cent through at one end. That little is the whole beam you see.'),
            { svg: figP2, alt: q('Hai tấm gương.', 'Two mirrors.') }),
          mc('p12ls-p3', 'explain',
            q('Để đo khoảng cách tới Mặt Trăng, người ta bắn laser lên tấm phản xạ do phi hành gia đặt. Sao không dùng đèn pha thật mạnh?', 'To measure the distance to the Moon, people fire a laser at a reflector left by astronauts. Why not a really powerful searchlight?'),
            [
              [q('Vì đèn pha đi chậm hơn', 'Its light is slower'), q('Các loại ánh sáng đi trong chân không nhanh chậm khác nhau không?', 'Do kinds of light differ in speed in a vacuum?')],
              [q('Vì đèn pha loe quá rộng, tới nơi thì loãng hết', 'Because a searchlight spreads so wide that it is hopelessly thin by then'), q('Laser cũng loe, nhưng ít hơn nhiều.', 'A laser spreads too, but far less.'), true],
              [q('Vì ngoài không gian không có không khí nên ánh sáng của đèn pha không thể nào truyền đi được', 'Because there is no air in space, so the light from a searchlight has no way to travel there'), q('Vậy nắng tới Trái Đất bằng cách nào?', 'Then how does sunlight reach Earth?')],
              [q('Vì đèn pha quá nặng', 'It is too heavy'), q('Đèn đặt trên mặt đất thì nặng có sao không?', 'Does weight matter on the ground?')]
            ],
            q('Lên tới Mặt Trăng, vệt laser cũng rộng vài kilômét. Mỗi lần bắn chỉ nhận về được vài photon, vậy mà vẫn đo được tới từng xăng-ti-mét.', 'By the Moon even the laser spot is some kilometres wide. Each shot brings back a few photons, yet the distance is known to within centimetres.'),
            { svg: figP3, alt: q('Mặt Trăng.', 'The Moon.') }),
          {
            id: 'p12ls-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thước laser bấm một cái, ánh sáng tới tường rồi dội về mất 40 phần tỉ giây. Mỗi phần tỉ giây ánh sáng đi 30 cm. Tường cách bao nhiêu mét?', 'A laser measure clicks: light goes to the wall and back in 40 billionths of a second. In each billionth light covers 30 cm. How many metres away is the wall?'),
            figure: { svg: figP4, alt: q('Thước laser và bức tường.', 'A laser measure and a wall.') },
            answer: 6, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 12, feedback: q('Đó là cả đi lẫn về.', 'That is there and back.') },
              { value: 600, feedback: q('Đó là xăng-ti-mét. Đề hỏi mét.', 'That is in centimetres. The question wants metres.') }
            ],
            wrongFeedback: q('Ánh sáng đi hai lần quãng đường.', 'The light covers the distance twice.'),
            hint: q('40 × 30 = 1200 cm, rồi chia hai.', '40 × 30 = 1200 cm, then halve it.'),
            explain: q('Muốn đo chính xác tới 1 mm thì máy phải phân biệt được vài phần nghìn tỉ giây. Vì khó vậy nên máy thật hay so nhịp sóng.', 'To be right to 1 mm it must tell apart a few trillionths of a second. That is hard, so real devices often compare wave phases.')
          },
          {
            id: 'p12ls-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc bật nguồn tới lúc có tia. Xếp thứ tự.', 'From switch-on to beam. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nguồn đẩy đa số nguyên tử lên bậc cao', 'Power lifts most atoms to the high step') },
              { text: q('Một nguyên tử tự rơi, nhả photon đầu tiên', 'One atom falls by itself: the first photon') },
              { text: q('Photon ấy kéo các nguyên tử khác rơi theo', 'That photon makes other atoms fall too') },
              { text: q('Ánh sáng chạy giữa hai gương, mạnh dần rồi lọt ra', 'Light runs between mirrors, grows, and slips out') }
            ],
            wrongFeedback: q('Phải có photon đầu tiên thì mới nhân lên được.', 'There must be a first photon before any can multiply.'),
            hint: q('Bơm, rơi, kéo theo, thoát ra.', 'Pump, fall, pull along, escape.'),
            explain: q('Cả chuỗi xong trong chưa tới một phần triệu giây, nên con thấy bấm là có.', 'It all takes under a millionth of a second, so it seems instant to you.')
          },
          mc('p12ls-p6', 'compute',
            q('Giả sử cứ mỗi lượt đi, số photon tăng gấp đôi. Bắt đầu với 1 photon. Sau 10 lượt có bao nhiêu?', 'Suppose each trip doubles the number of photons. Start with 1 photon. How many after 10 trips?'),
            [
              [q('1 024 photon', '1 024'), q('Nhân 2 với chính nó mười lần.', 'Ten twos multiplied together.'), true],
              [q('20 photon', '20'), q('Con nhân 10 với 2. Mỗi lượt tăng gấp đôi hay thêm 2?', 'You did 10 times 2. Does each trip double, or add 2?')],
              [q('100 photon', '100'), q('Con tính 10 nhân 10.', 'You did 10 times 10.')],
              [q('11 photon', '11'), q('Con thêm một mỗi lượt.', 'You added one each trip.')]
            ],
            q('Không tăng mãi được: khi photon quá đông, nguyên tử ở bậc cao bị dùng hết. Tia dừng ở mức mà nguồn bơm kịp bù.', 'It cannot grow for ever: with so many photons the high-step atoms run out. The beam settles where the pump just keeps up.'),
            { svg: figP6, alt: q('Một photon thành hai.', 'One photon becoming two.') })
        ]
      },
      apply: {
        intro: q('Bút laser trong sân trường, một tràng vỗ tay, và nốt ruồi của mẹ.', 'A pointer in the playground, a round of clapping, and Mum’s mole.'),
        questions: [
          mc('p12ls-a1', 'real-world',
            q('Giờ ra chơi, một bạn cầm bút laser xanh lá rọi vào mặt mấy đứa khác cho vui. Con làm gì?', 'At break a classmate shines a green laser pointer at other children’s faces for fun. What do you do?'),
            [
              [q('Bảo bạn dừng ngay và báo thầy cô', 'Tell them to stop at once and tell a teacher'), q('Bút bán trên mạng nhiều cây mạnh hơn nhãn ghi.', 'Many sold online are stronger than the label says.'), true],
              [q('Nhìn thẳng vào tia để chứng minh cho cả lớp thấy là nó chẳng có gì đáng sợ như người ta đồn', 'Look straight into the beam to prove to the whole class that it is not as scary as people say'), q('Con lấy gì để đổi nếu nó mạnh thật?', 'What would you pay if it really is strong?')],
              [q('Lấy gương soi dội lại', 'Reflect it with a mirror'), q('Tia dội từ gương có yếu đi nhiều không?', 'Is a mirrored beam much weaker?')],
              [q('Kệ, đứng xa là được', 'Ignore it from afar'), q('Tia laser có loe ra nhiều khi đi xa không?', 'Does a laser spread much with distance?')]
            ],
            q('Bạn nào thấy đốm mờ, hình bị méo hay chói mãi không hết thì đi khám mắt ngay. Không rọi laser vào xe đang chạy hay máy bay.', 'Anyone with a blurred spot, bent lines or a glare that stays needs an eye check at once. Never aim a laser at vehicles or aircraft.'),
            { svg: figA1, alt: q('Bút laser xanh.', 'A green laser pointer.') }),
          mc('p12ls-a2', 'connect',
            q('Trên khán đài, một người vỗ tay theo nhịp. Người ngồi cạnh bắt đúng nhịp ấy, rồi lan khắp sân, thành một tiếng vỗ thật lớn. Giống điều gì trong bài?', 'In the stands one person claps a rhythm. The neighbour picks up that very beat, and it spreads until the stadium claps as one. What in the lesson is this like?'),
            [
              [q('Nguyên tử nuốt photon', 'An atom swallowing a photon'), q('Tiếng vỗ mất đi hay lớn thêm?', 'Does the clapping fade or grow?')],
              [q('Đèn thường toả ra mọi hướng', 'A lamp shining all ways'), q('Mọi người vỗ lung tung hay cùng nhịp?', 'Is everyone clapping at random?')],
              [q('Gương cho lọt vài phần trăm', 'A mirror leaking a little'), q('Ở đây có gì lọt ra ngoài không?', 'Does anything leak out here?')],
              [q('Photon đi ngang khiến nguyên tử bên cạnh nhả ra một photon cùng nhịp', 'A passing photon makes the next atom give out one in step with it'), q('Mỗi người thêm vào đúng nhịp đang có.', 'Each adds to the beat already there.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người vỗ mỏi tay thì nghỉ. Nguyên tử nhả xong lại được nguồn đẩy lên để nhả tiếp.', 'The picture breaks at one point: people tire and stop. Atoms are lifted again by the pump and go on.'),
            { svg: figA2, alt: q('Ba người vỗ tay.', 'Three people clapping.') }),
          {
            id: 'p12ls-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ định ghé tiệm làm đẹp đầu ngõ bắn laser xoá nốt ruồi, giá rẻ, làm mười phút. Con nói gì với mẹ?', 'Mum plans to have a mole removed by laser at the cheap beauty shop on the corner, ten minutes and done. What do you say to her?'),
            figure: { svg: figA3, alt: q('Khuôn mặt có một nốt ruồi.', 'A face with a mole.') },
            points: [
              q('Không chê mẹ, nói là con lo.', 'Do not criticise her; say you are worried.'),
              q('Nốt ruồi phải cho bác sĩ da liễu xem trước, vì có loại là ung thư da.', 'A skin doctor should see a mole first, as some are skin cancer.'),
              q('Làm ở nơi có phép, người làm có bằng, có kính che mắt.', 'Go where there is a licence, trained staff and eye shields.')
            ],
            model: q('Mẹ ơi, con thấy mẹ thích thì cứ làm, mà cho bác sĩ da liễu xem trước được không? Có nốt ruồi là bệnh, đốt đi thì mất dấu, hết biết đường chữa. Laser trúng mắt cũng nguy lắm. Mình tìm chỗ có phép, có kính che mắt nha mẹ. Con đi với mẹ.', 'Mum, if you want it, go ahead, but could a skin doctor look first? Some moles are a disease, and burning one off destroys the evidence. A laser in the eye is dangerous too. Let us find a licensed place with eye shields. I will come with you.'),
            explain: q('Nốt ruồi lớn nhanh, méo, nhiều màu, chảy máu thì đi khám sớm. Bác sĩ sẽ cắt ra soi, không đốt.', 'A mole that grows fast, is lopsided, many-coloured or bleeds needs an early visit. Doctors cut it out to examine it rather than burn it.')
          }
        ],
        mission: q('Không cần laser: rọi đèn pin lên tường ở 1 m, 2 m, 3 m, đo bề rộng vệt sáng. Vẽ đồ thị. Kéo dài đường ấy, ở 100 m vệt sáng rộng bao nhiêu?', 'No laser needed: shine a torch at a wall from 1 m, 2 m and 3 m and measure the width of the patch. Plot it. Extend the line: how wide would it be at 100 m?')
      },
      review: {
        cards: [
          { id: 'p12ls-r1', front: q('Photon vừa khít gặp nguyên tử ở bậc cao thì sao?', 'A fitting photon meets an atom on the high step. What then?'), back: q('Có thêm một photon y hệt.', 'A second, identical photon appears.') },
          { id: 'p12ls-r2', front: q('Đảo mật độ là gì?', 'What is a population inversion?'), back: q('Bậc cao đông nguyên tử hơn bậc thấp.', 'More atoms on the high step than on the low one.') },
          { id: 'p12ls-r3', front: q('Hai gương để làm gì?', 'What are the two mirrors for?'), back: q('Cho ánh sáng chạy qua lại và nhân lên.', 'To send light back and forth so it multiplies.') },
          { id: 'p12ls-r4', front: q('Vì sao laser hại mắt?', 'Why does a laser harm eyes?'), back: q('Cả chùm dồn vào một chấm trên võng mạc.', 'The whole beam gathers on one spot of the retina.') },
          { id: 'p12ls-r5', front: q('Đèn thường khác laser ở đâu?', 'How does a lamp differ from a laser?'), back: q('Photon bay mỗi hạt một hướng.', 'Its photons each fly their own way.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
