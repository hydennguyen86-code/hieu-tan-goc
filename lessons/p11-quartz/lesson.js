/* Lesson: p11-quartz — Đồng hồ thạch anh: áp điện, cộng hưởng, chia tần (Vật lí 11, dao động, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-quartz/beat-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', QZ = '#c4b5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bolt(x) { return '<path d="M' + (x + 12) + ',42 L' + x + ',68 H' + (x + 10) + ' L' + (x + 4) + ',90 L' + (x + 24) + ',60 H' + (x + 13) + ' L' + (x + 20) + ',42 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function clock(x, c) { return ball(x, 64, 27, '#fff') + path('M' + x + ',64 V46 M' + x + ',64 L' + (x + 12) + ',70', c || INK, 4); }
  function fork(x, c) { return path('M' + (x - 9) + ',36 V66 Q' + (x - 9) + ',76 ' + x + ',76 Q' + (x + 9) + ',76 ' + (x + 9) + ',66 V36 M' + x + ',76 V92', c || '#7c3aed', 7); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function chip(x) { return rect(x, 46, 36, 36, '#334155', 3) + path('M' + (x + 8) + ',40 V44 M' + (x + 18) + ',40 V44 M' + (x + 28) + ',40 V44 M' + (x + 8) + ',84 V88 M' + (x + 18) + ',84 V88 M' + (x + 28) + ',84 V88', INK, 3); }
  function gear(x) { return ball(x, 64, 17, GY) + ball(x, 64, 5, '#fff') + path('M' + x + ',40 V46 M' + x + ',82 V88 M' + (x - 24) + ',64 H' + (x - 18) + ' M' + (x + 18) + ',64 H' + (x + 24), INK, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(clock(88) + sep(134) + big(267, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPress = centred(rect(62, 54, 50, 20, QZ, 3) + path('M87,34 V48 M80,42 L87,49 L94,42 M87,94 V80 M80,86 L87,79 L94,86', INK, 3) + bolt(126), 94);
  var figBend = centred(bolt(62) + arr(94, 110, 66) + path('M122,74 Q146,46 170,74', '#7c3aed', 11), 82);
  var figFork = centred(fork(94) + path('M76,38 Q70,50 76,62 M112,38 Q118,50 112,62', BL, 3), 106);

  /* learning part 2 */
  var figHalf = centred(path('M58,64 V50 H68 V64 H78 V50 H88 V64 H98 V50 H108 V64', BL, 3) + arr(116, 132, 64) + path('M140,64 V50 H160 V64 H180 V50 H190', RD, 3), 76);
  var figFifteen = centred(chip(62) + arr(106, 122, 64) + big(142, 74, '1', RD, 32), 95);
  var figMotor = centred(chip(60) + arr(102, 116, 64) + gear(146), 85);

  /* learning part 3 */
  var figTemp = centred(clock(88) + path('M60,42 Q50,64 60,86 M116,42 Q126,64 116,86', OR, 4), 112);
  var figElse = centred(rect(62, 40, 24, 32, '#e2e8f0', 6) + path('M66,80 Q74,86 82,80 M60,88 Q74,97 88,88', BL, 3) + bolt(108), 104);

  /* questions */
  var figC1 = card(rect(62, 58, 58, 32, '#e2e8f0', 5) + ball(80, 74, 8, INK) + ball(104, 74, 8, INK) + path('M91,50 V38 M80,48 L74,40 M102,48 L108,40', OR, 4) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figC2 = card(fork(76) + fork(116, BL) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP1 = card(rect(62, 50, 46, 28, GN, 4) + rect(108, 58, 7, 12, GY, 1) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP2 = card(rect(64, 36, 46, 56, '#e0f2fe', 5) + path('M64,56 H110 M72,44 V50 M72,64 V74', INK, 3) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP3 = card(clock(100) + path('M66,46 L58,54 L66,62 M134,66 L142,74 L134,82', OR, 4) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP4 = card(chip(66) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(62, 40, 56, 50, '#fff', 4) + path('M62,54 H118 M81,54 V90 M100,54 V90 M62,72 H118', INK, 2.5) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 62, 64, 28, '#e2e8f0', 5) + path('M72,52 Q64,44 72,36 M92,52 Q84,44 92,36 M112,52 Q104,44 112,36', GN, 4) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figA2 = card(rect(62, 46, 44, 44, RD, 8) + '<path d="M58,46 H110" fill="none" stroke="' + YE + '" stroke-width="8"/>' + path('M118,38 L138,56', INK, 5) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA3 = card(clock(86) + clock(152, OR) + sep(198) + big(299, 84, '?', RED, 54), 126);
  var figSummary = centred(fork(76) + arr(94, 108, 64) + chip(118) + arr(162, 176, 64) + clock(212), 48);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-quartz',
    version: 1,
    minutes: 45,
    summary: q('Mẩu thạch anh có điện thì rung rất đều ở tần số riêng. Mạch điện tử chia nhịp ấy cho tới khi còn một nhịp mỗi giây.', 'Given a voltage, quartz shakes steadily at its natural frequency. A circuit halves the beats until one a second is left.'),
    terms: [q('áp điện', 'piezoelectric'), q('thạch anh', 'quartz'), q('tần số riêng', 'natural frequency'), q('mạch chia tần', 'frequency divider')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Le Phuoc Du', verified: '2026-12-27', title: q('Nguyên lý hoạt động của đồng hồ thạch anh', 'How a quartz watch works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=y7ao7T-gYB8' },
      { kind: 'video', lang: 'en', source: 'Steve Mould', verified: '2026-12-27', title: q('Đồng hồ thạch anh giữ nhịp thế nào? (tiếng Anh)', 'How does a quartz watch keep time?'), url: 'https://www.youtube.com/watch?v=_2By2ane2I4' }
    ],
    steps: {
      hook: {
        scenario: q('Tháo chiếc đồng hồ treo tường ra: không có con lắc nào. Chỉ có viên pin, con chip và một ống kim loại nhỏ như hạt gạo.', 'Open a wall clock and there is no pendulum. There is just a battery, a chip and a metal tube the size of a rice grain.'),
        prompt: q('Vậy ai đếm giây?', 'So who counts the seconds?'),
        figure: { svg: figHook, alt: q('Chiếc đồng hồ và dấu hỏi.', 'A clock and a question mark.') },
        options: [
          { text: q('Viên pin, vì nó có điện', 'The battery, as it has power') },
          { text: q('Kim giây, vì nó quay đều', 'The second hand, as it turns evenly') },
          { text: q('Thứ nằm trong ống nhỏ', 'Whatever is inside the tiny tube') }
        ],
        answer: 2,
        reveal: q('Trong ống là một mẩu đá thạch anh mảnh, cắt hình âm thoa. Có điện, nó rung mấy chục ngàn lần mỗi giây, đều tới mức cả tháng chỉ lệch chừng vài chục giây. Bài này xem vì sao đá biết rung, và làm sao từ nhịp nhanh như vậy ra được một giây.', 'Inside is a thin piece of quartz cut like a tuning fork. Given a voltage it shakes tens of thousands of times a second, so evenly that a month brings an error of just some tens of seconds. This lesson shows why stone shakes, and how one second comes out of such a fast beat.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-quartz/beat-lab',
        tasks: [
          { id: 'p11qz-t1', auto: true, text: q('Mở Chia đôi mấy tầng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many halvings. Get 4 cases right on the first guess.') },
          { id: 'p11qz-t2', auto: true, text: q('Mở Ép ra điện, điện ra rung. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Push to volts, volts to shake. Get 4 cases right on the first guess.') },
          { id: 'p11qz-t3', auto: false, text: q('So đồng hồ treo tường nhà con với giờ trên điện thoại, ghi lệch mấy giây. Tuần sau đo lại. Nó nhanh hay chậm thêm? Kể rồi đánh dấu.', 'Compare a wall clock with your phone and note the gap in seconds. Measure again next week. Did it gain or lose? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đá mà biết rung', 'Stone that shakes'), items: [
              { svg: figPress, alt: q('Ép thạch anh thì có điện.', 'Pressing quartz gives a voltage.'), text: q('**Ép** một mẩu **thạch anh**, hai mặt nó hiện ra **điện áp**. Đó là hiệu ứng **áp điện**, tìm ra năm **1880**.', '**Press** a piece of **quartz** and a **voltage** appears across it. This is the **piezoelectric** effect, found in **1880**.') },
              { svg: figBend, alt: q('Có điện thì đá cong.', 'With a voltage the stone bends.'), text: q('Làm ngược lại cũng được: đặt **điện áp** lên, mẩu đá **cong đi** một chút xíu. Đổi chiều điện, nó cong **chiều kia**.', 'It works in reverse: put a **voltage** on it and the stone **bends** a hair. Flip the voltage and it bends **the other way**.') },
              { svg: figFork, alt: q('Mẩu đá hình âm thoa đang rung.', 'A fork-shaped piece shaking.'), text: q('Điện đổi chiều đúng **tần số riêng** thì đá **cộng hưởng**, rung rất đều: **32 768** lần mỗi giây.', 'When the voltage flips at its **natural frequency**, the stone **resonates** and shakes steadily: **32 768** times a second.') }
          ] },
          { type: 'check', question: mc('p11qz-c1', 'predict',
            q('Vặn bếp ga nghe “tách”, tia lửa nhảy ra. Nhiều bếp như vậy không hề có pin. Điện ở đâu ra?', 'You turn a gas stove knob, hear a click, and a spark jumps. Many such stoves have no battery. Where does the electricity come from?'),
            [
              [q('Ga có sẵn điện', 'The gas is electric'), q('Mở ga mà không vặn cho kêu tách thì có tia lửa không?', 'Is there a spark with gas but no click?')],
              [q('Lò xo bật búa nhỏ đập vào tinh thể, sinh điện áp rất cao', 'A spring makes a tiny hammer hit a crystal, giving a very high voltage'), q('Tiếng “tách” chính là cú đập.', 'The click is the blow itself.'), true],
              [q('Điện từ tay người', 'It comes from your hand'), q('Đeo găng cao su vặn thì có lên lửa không?', 'Does it light if you wear rubber gloves?')],
              [q('Do nút vặn cọ vào mặt bếp sinh ra nhiệt, nhiệt ấy tích lại từ hôm trước tới giờ mới bật ra', 'The knob rubs on the stove and makes heat, which is stored from the day before until it jumps out'), q('Bếp để nguội cả tuần thì bấm có lên lửa không?', 'Does a stove left cold for a week still spark?')]
            ],
            q('Điện áp lên tới hàng ngàn volt nhưng điện lượng rất nhỏ, giật nhói một cái. Đừng táy máy, vì nó mồi được khí ga.', 'It reaches thousands of volts with very little charge: just a sharp nip. Do not play with it, as it can light gas.'),
            { svg: figC1, alt: q('Bếp ga và tia lửa.', 'A gas stove and a spark.') }) },
          { type: 'chain', title: q('Từ nhịp nhanh tới một giây', 'From fast beats to one second'), items: [
              { svg: figHalf, alt: q('Nhịp dày thành nhịp thưa.', 'Dense beats become sparse ones.'), text: q('Mạch điện tử có nhiều **tầng**. Mỗi tầng nhận **hai nhịp** thì chỉ cho qua **một nhịp**.', 'The circuit has many **stages**. For every **two beats** in, a stage lets **one beat** out.') },
              { svg: figFifteen, alt: q('Con chip cho ra một nhịp.', 'The chip gives out one beat.'), text: q('**32 768** là 2 nhân với nhau **15** lần. Qua **15 tầng**, còn đúng **một nhịp mỗi giây**.', '**32 768** is **15** twos multiplied together. After **15 stages** exactly **one beat a second** is left.') },
              { svg: figMotor, alt: q('Chip đẩy bánh răng.', 'The chip drives a gear.'), text: q('Nhịp ấy đẩy một **động cơ tí hon**, kim **nhích một nấc**. Mạch cũng **tiếp sức** cho mẩu đá để nó khỏi tắt.', 'That beat drives a **tiny motor** and the hand **steps once**. The circuit also **tops up** the crystal so it never dies away.') }
          ] },
          { type: 'check', question: mc('p11qz-c2', 'explain',
            q('Sao không làm luôn một mẩu đá rung mỗi giây đúng một lần, khỏi cần mạch chia?', 'Why not make a piece of quartz that shakes exactly once a second and skip the dividing circuit?'),
            [
              [q('Vì đá chỉ biết rung nhanh', 'Stone can just shake fast'), q('Thanh dài và thanh ngắn, thanh nào rung chậm?', 'Which shakes slower, a long bar or a short one?')],
              [q('Vì người ta chưa nghĩ ra', 'Nobody thought of it'), q('Con lắc một giây có từ mấy trăm năm trước rồi mà?', 'Has the one-second pendulum not existed for centuries?')],
              [q('Rung chậm thì mẩu đá phải rất to, tay cử động là loạn nhịp', 'To shake slowly it must be very big, and moving your arm would upset it'), q('Nhỏ và nhanh thì vừa gọn vừa khó bị lay.', 'Small and fast is both compact and hard to disturb.'), true],
              [q('Vì luật quốc tế bắt mọi đồng hồ trên đời phải dùng chung đúng một con số nhịp, ai làm khác thì bị phạt', 'Because an international law forces every clock on Earth to use the very same number, with fines for others'), q('Đồng hồ quả lắc trong nhà ông bà có dùng số ấy không?', 'Does a pendulum clock use that number?')]
            ],
            q('Rung quá nhanh cũng không ổn: mạch chạy tốn pin hơn. Con số người ta chọn là chỗ dung hoà.', 'Too fast is no good either: the circuit drains the battery. The chosen number is a compromise.'),
            { svg: figC2, alt: q('Hai mẩu đá hình âm thoa.', 'Two tuning-fork pieces.') }) },
          { type: 'chain', title: q('Sai bao nhiêu, và gặp ở đâu', 'How far off, and where else'), items: [
              { svg: figTemp, alt: q('Đồng hồ và hơi ấm.', 'A clock and warmth.'), text: q('Loại thường lệch chừng **15 giây một tháng**. Nguyên nhân chính là **nhiệt độ** làm tần số xê dịch.', 'An ordinary one drifts about **15 seconds a month**. The main cause is **temperature**, which shifts the frequency.') },
              { svg: figElse, alt: q('Đầu dò siêu âm và tia lửa.', 'An ultrasound probe and a spark.'), text: q('**Đầu dò siêu âm** dùng cả hai chiều: có điện thì **rung** phát sóng, sóng dội về **ép** nó sinh điện.', 'An **ultrasound probe** uses both ways: a voltage makes it **shake** out waves, and echoes **press** it to give a voltage.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói mẩu đá cong qua cong lại như âm thoa. Có loại thạch anh trượt qua lại giữa hai mặt và rung nhanh hơn nhiều.', 'We say the crystal bends like a tuning fork. Some quartz pieces slide between their faces instead, and shake far faster.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thứ gì đang đếm nhịp, và cái gì có thể làm nhịp ấy lệch?', 'Ask: what is keeping the beat, and what could pull it off?') },
        keyPoints: [
          { svg: figBend, alt: q('Điện làm đá cong.', 'A voltage bends stone.'), text: q('Ép thì sinh điện, có điện thì rung.', 'Pressed, it gives a voltage; given one, it shakes.') },
          { svg: figFork, alt: q('Âm thoa đá.', 'A stone fork.'), text: q('Đúng tần số riêng thì nhịp rất đều.', 'At its natural frequency the beat is very steady.') },
          { svg: figHalf, alt: q('Chia đôi nhịp.', 'Halving the beats.'), text: q('Chia đôi 15 lần thì còn một nhịp mỗi giây.', 'Halve 15 times and one beat a second is left.') }
        ],
        links: [
          { lesson: 'p11-oscillation', note: q('Con đã biết chu kì và tần số. Mẩu đá này là một vật dao động với tần số rất cao.', 'You know period and frequency. This crystal is an oscillator with a very high frequency.') },
          { lesson: 'p11-resonance', note: q('Con đã biết đẩy đúng nhịp thì biên độ lớn lên. Mạch điện đẩy mẩu đá đúng nhịp ấy.', 'You know pushing in time builds the swing. The circuit pushes the crystal just in time.') }
        ]
      },
      practice: {
        questions: [
          mc('p11qz-p1', 'find-error',
            q('Bạn nói: “Pin mới khoẻ hơn pin cũ, nên thay pin xong đồng hồ thạch anh sẽ chạy nhanh hơn.” Nhầm ở đâu?', 'A friend says, “A new battery is stronger, so after changing it a quartz clock runs faster.” Where is the slip?'),
            [
              [q('Pin mới thật ra yếu hơn pin cũ, phải để dành trong ngăn kéo vài tháng thì mới mạnh dần lên', 'A new battery is really weaker than an old one and must sit in a drawer for months to gain strength'), q('Pin để lâu không dùng thì đầy lên hay vơi đi?', 'Does an unused battery fill up or run down?')],
              [q('Không nhầm', 'There is no slip'), q('Thay pin xong con có phải vặn chậm lại không?', 'Have you ever had to slow a clock after that?')],
              [q('Pin làm kim nhẹ đi', 'Batteries lighten the hands'), q('Pin có chạm vào kim không?', 'Does the battery touch the hands?')],
              [q('Nhịp do tần số riêng của mẩu đá định, pin mạnh yếu gần như không đổi được', 'The crystal’s natural frequency sets the beat, and battery strength hardly changes it'), q('Pin chỉ bù phần năng lượng mất đi.', 'The battery just replaces energy that is lost.'), true]
            ],
            q('Pin gần cạn thì động cơ kéo kim không nổi: kim nhảy cách quãng rồi đứng. Thấy vậy thì thay pin sớm, kẻo pin chảy nước.', 'Near the end the motor cannot pull the hand, so it skips and then stops. Change the battery soon, before it leaks.'),
            { svg: figP1, alt: q('Cục pin.', 'A battery.') }),
          mc('p11qz-p2', 'what-if',
            q('Đồng hồ thạch anh chỉnh đúng ở nhiệt độ phòng. Để nó trong ngăn đá vài ngày thì giờ giấc ra sao?', 'A quartz clock is set right at room temperature. After a few days in the freezer, how is its time?'),
            [
              [q('Vẫn đúng y', 'Still exactly right'), q('Tính chất của đá có đổi chút nào khi lạnh không?', 'Does cold change the stone at all?')],
              [q('Chạy ngược lại', 'It runs backwards'), q('Lạnh có làm động cơ đổi chiều không?', 'Does cold reverse a motor?')],
              [q('Trễ đi ít giây mỗi ngày', 'It loses a few seconds a day'), q('Tần số tụt một chút xíu, cộng dồn thành giây.', 'The frequency drops a hair, and it adds up to seconds.'), true],
              [q('Sai hẳn mấy tiếng đồng hồ một ngày, vì đá thạch anh gặp lạnh là đông cứng lại rồi ngừng rung luôn', 'It is out by several hours a day, since quartz freezes solid in the cold and simply stops shaking'), q('Ở nhiệt độ phòng thạch anh đang lỏng hay rắn?', 'Is quartz liquid or solid at room temperature?')]
            ],
            q('Điều lạ: để chỗ thật nóng nó cũng trễ. Mẩu đá được cắt sao cho rung nhanh nhất ở khoảng nhiệt độ phòng.', 'Oddly, somewhere very hot makes it slow too. The crystal is cut to shake fastest near room temperature.'),
            { svg: figP2, alt: q('Tủ lạnh.', 'A fridge.') }),
          mc('p11qz-p3', 'explain',
            q('Nam chạy bộ, tay vung liên tục, đồng hồ thạch anh vẫn đúng. Đồng hồ quả lắc mà bị lắc như vậy thì loạn ngay. Vì sao?', 'Nam jogs with arms swinging, yet his quartz watch keeps time. A pendulum clock shaken like that goes wild. Why?'),
            [
              [q('Vì dây đeo ôm chặt', 'The strap is tight'), q('Buộc chặt đồng hồ quả lắc vào tay thì có đúng không?', 'Would a pendulum clock work if tied on tightly?')],
              [q('Tay vung vài lần mỗi giây, quá chậm so với nhịp riêng của mẩu đá nên không lay được nó', 'An arm swings a few times a second, far too slow against the crystal’s own beat to disturb it'), q('Hai nhịp cách xa nhau thì không có cộng hưởng.', 'Beats that far apart do not resonate.'), true],
              [q('Vì đồng hồ quả lắc cũ', 'Pendulum clocks are old'), q('Quả lắc mới tinh bị lắc thì có loạn không?', 'Would a brand-new pendulum cope?')],
              [q('Vì mẩu đá trong đồng hồ đeo tay đã được dán chết vào vỏ, không còn cử động được chút nào', 'Because the crystal in a watch is glued solid to the case and is not able to move in the slightest'), q('Không cử động thì lấy gì đếm giây?', 'If it cannot move, what counts the seconds?')]
            ],
            q('Đập mạnh xuống nền gạch thì khác: cú va có thể làm gãy mẩu đá mảnh như que tăm ấy.', 'Dropping it on tiles is different: the blow can snap that toothpick-thin crystal.'),
            { svg: figP3, alt: q('Đồng hồ đang bị lắc.', 'A watch being shaken.') }),
          {
            id: 'p11qz-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một mạch khác dùng mẩu đá rung 4096 lần mỗi giây. Cần mấy tầng chia đôi để còn đúng 1 nhịp mỗi giây?', 'Another circuit uses a crystal shaking 4096 times a second. How many halving stages bring it down to 1 beat a second?'),
            figure: { svg: figP4, alt: q('Con chip chia nhịp.', 'A dividing chip.') },
            answer: 12, tolerance: 0, unit: q('tầng', 'stages'),
            commonErrors: [
              { value: 2048, feedback: q('Đó là số nhịp sau tầng đầu.', 'That is the number of beats after the first stage.') },
              { value: 4095, feedback: q('Mỗi tầng chia đôi, không phải bớt đi một.', 'Each stage halves; it does not take away one.') }
            ],
            wrongFeedback: q('Thử chia đôi hoài và đếm số lần.', 'Keep halving and count the times.'),
            hint: q('4096, 2048, 1024, 512, 256… đếm tiếp cho tới 1.', '4096, 2048, 1024, 512, 256… keep counting down to 1.'),
            explain: q('Số nào chia đôi mãi mà ra đúng 1 thì gọi là luỹ thừa của 2. Máy tính cũng thích những số đó.', 'Numbers that halve all the way down to 1 are powers of 2. Computers love them as well.')
          },
          {
            id: 'p11qz-p5', type: 'order', kind: 'predict',
            prompt: q('Từ viên pin tới kim giây: xếp thứ tự.', 'From battery to second hand: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Pin đặt điện áp lên mẩu đá', 'The battery puts a voltage on the crystal') },
              { text: q('Mẩu đá rung rất nhanh và đều', 'The crystal shakes fast and steadily') },
              { text: q('Mạch chia nhịp cho chậm lại', 'The circuit divides the beats down') },
              { text: q('Động cơ nhỏ đẩy kim nhích một nấc', 'A tiny motor nudges the hand one step') }
            ],
            wrongFeedback: q('Phải có rung rồi mới có gì để chia.', 'There must be shaking before there is anything to divide.'),
            hint: q('Điện, rung, chia, đẩy kim.', 'Voltage, shake, divide, push.'),
            explain: q('Đồng hồ hiện số thì bỏ khâu cuối: nhịp đi thẳng vào màn hình.', 'A digital clock skips the last step: the beats go straight to the display.')
          },
          mc('p11qz-p6', 'compute',
            q('Đồng hồ treo tường chạy nhanh đều 14 giây sau mỗi 30 ngày. Sau 210 ngày không chỉnh, nó nhanh bao nhiêu giây?', 'A wall clock gains a steady 14 seconds every 30 days. After 210 days untouched, how many seconds fast is it?'),
            [
              [q('98 giây', '98 seconds'), q('210 : 30 = 7 lượt, mỗi lượt 14.', '210 ÷ 30 = 7 rounds of 14.'), true],
              [q('7 giây', '7 seconds'), q('Đó là số lượt 30 ngày.', 'That is the number of 30-day rounds.')],
              [q('420 giây', '420 seconds'), q('Con nhân 14 với 30. Có tới 30 lượt không?', 'You did 14 times 30. Are there 30 rounds?')],
              [q('15 giây', '15 seconds'), q('Con chia 210 cho 14. Chia ngày cho ngày kia.', 'You did 210 ÷ 14. Divide days by days.')]
            ],
            q('Hơn một phút rưỡi. Vì vậy điện thoại và máy tính cứ vài giờ lại lên mạng xin giờ chuẩn một lần.', 'Over a minute and a half. That is why phones and computers go online every few hours to fetch the exact time.'),
            { svg: figP6, alt: q('Tờ lịch.', 'A calendar.') })
        ]
      },
      apply: {
        intro: q('Bếp ga không lên lửa, đội trống làng, và chiếc đồng hồ của ông.', 'A stove that will not light, a village band, and Grandpa’s watch.'),
        questions: [
          mc('p11qz-a1', 'real-world',
            q('Bếp ga bấm “tách tách” mãi không lên lửa, trong bếp đã nghe mùi ga. Con làm gì?', 'The gas stove clicks again and again without lighting, and the kitchen now smells of gas. What do you do?'),
            [
              [q('Ngừng bấm, khoá van, mở cửa, ra ngoài gọi người lớn', 'Stop clicking, shut the valve, open the doors, go out and call an adult'), q('Tia lửa nhỏ xíu ấy đủ làm ga bùng cháy.', 'That tiny spark is enough to set the gas off.'), true],
              [q('Bấm nhanh hơn nữa, vì ga đã ra nhiều thì chỉ cần thêm một tia lửa là sẽ lên lửa thật đẹp ngay', 'Click even faster, since with so much gas out it needs just one more spark to light up beautifully'), q('Ga đầy phòng mà bắt lửa thì cháy ở đâu?', 'If the room is full of gas, where will it burn?')],
              [q('Bật quạt cho bay mùi', 'Turn on a fan'), q('Công tắc quạt có toé tia lửa không?', 'Can a fan switch make a spark?')],
              [q('Lấy hộp quẹt mồi thử', 'Try with a match'), q('Que diêm khác gì tia lửa kia?', 'How is a match any different from that spark?')]
            ],
            q('Khoá van chỉ khi với tới được an toàn. Đừng bật tắt đèn. Ra ngoài rồi mới gọi điện, cần thì gọi 114.', 'Shut the valve if you can reach it safely. Touch no light switch. Phone from outside; if needed call 114.'),
            { svg: figA1, alt: q('Bếp ga bốc mùi.', 'A stove leaking gas.') }),
          mc('p11qz-a2', 'connect',
            q('Đội trống làng: cứ hai tiếng trống con thì trống cái điểm một tiếng, cứ hai tiếng trống cái thì chiêng ngân một tiếng. Giống điều gì trong bài?', 'A village band: for every two taps of the small drum the big drum sounds once, and for every two of those the gong rings once. What in the lesson is this like?'),
            [
              [q('Đá bị ép sinh điện', 'Pressed stone giving volts'), q('Ở đây có ai ép cái gì không?', 'Is anybody pressing anything here?')],
              [q('Đồng hồ trễ vì lạnh', 'A clock slow from cold'), q('Các tiếng ấy có bị lệch nhịp không?', 'Do these sounds drift off the beat?')],
              [q('Pin cạn dần', 'A battery running down'), q('Nhịp thưa đi do mệt hay do sắp đặt?', 'Is it slower from tiredness or by design?')],
              [q('Mỗi tầng mạch nghe hai nhịp mới báo một nhịp cho tầng kế', 'Each stage of the circuit hears two beats before passing one to the next'), q('Chiêng là tầng sau trống cái.', 'The gong is the stage after the big drum.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người đánh có thể đếm lộn. Mạch điện tử thì đếm đúng mãi cho tới lúc hết pin.', 'The picture breaks at one point: players can miscount. The circuit counts correctly until the battery dies.'),
            { svg: figA2, alt: q('Cái trống và dùi.', 'A drum and its stick.') }),
          {
            id: 'p11qz-a3', type: 'open', kind: 'explain',
            prompt: q('Em con chê: “Đồng hồ cơ của ông nội mắc gấp trăm lần đồng hồ của em mà chạy còn sai hơn. Vứt cho rồi.” Con nói gì với em?', 'Your little brother scoffs, “Grandpa’s mechanical watch cost a hundred times more than mine and is less accurate. Throw it out.” What do you say?'),
            figure: { svg: figA3, alt: q('Hai chiếc đồng hồ.', 'Two watches.') },
            points: [
              q('Công nhận em nói đúng: đồng hồ thạch anh thường chạy đúng hơn.', 'Agree he is right: quartz usually keeps better time.'),
              q('Giải thích: mẩu đá rung nhanh và đều hơn bánh xe với dây cót.', 'Explain: a crystal beats faster and more evenly than a wheel and spring.'),
              q('Nói được giá trị khác: công thợ, kỉ niệm, hư thì sửa được.', 'Name another value: craft, memories, and that it can be repaired.')
            ],
            model: q('Em nói đúng, đồng hồ em chạy đúng hơn, vì mẩu đá trong đó rung mấy chục ngàn lần một giây, đều lắm. Còn đồng hồ ông là hàng trăm miếng nhỏ do người thợ ráp tay, hư thì sửa được, và ông đeo nó từ hồi trẻ. Mỗi tuần mình chỉnh lại giờ giúp ông là được.', 'You are right, yours is more accurate: the crystal inside shakes tens of thousands of times a second, very evenly. But Grandpa’s has a hundred or more tiny parts fitted by hand, it can be mended, and he has worn it since he was young. We can just reset it for him each week.'),
            explain: q('Đo cái gì thì phải nói rõ: đúng giờ là một chuyện, đáng quý là chuyện khác.', 'Be clear about what you measure: accurate is one thing, precious is another.')
          }
        ],
        mission: q('Cột chai nước nhỏ vào sợi dây dài 1 m, treo lên, đẩy nhẹ. Đếm 30 lần đong đưa và bấm giờ trên điện thoại. Làm ba lần. Rồi làm lại trước quạt. Lần nào đều hơn? Vậy đồng hồ quả lắc sợ gì?', 'Tie a small bottle to a 1 m string, hang it and nudge it. Time 30 swings on a phone, three times over. Repeat in front of a fan. Which is steadier? So what bothers a pendulum clock?')
      },
      review: {
        cards: [
          { id: 'p11qz-r1', front: q('Áp điện là gì?', 'What is piezoelectricity?'), back: q('Ép thì sinh điện, có điện thì biến dạng.', 'Pressing gives a voltage; a voltage bends it.') },
          { id: 'p11qz-r2', front: q('Mẩu đá trong đồng hồ rung bao nhiêu lần mỗi giây?', 'How often does the watch crystal shake each second?'), back: q('32 768 lần.', '32 768 times.') },
          { id: 'p11qz-r3', front: q('Vì sao cần 15 tầng chia đôi?', 'Why 15 halving stages?'), back: q('Để còn đúng một nhịp mỗi giây.', 'To leave exactly one beat a second.') },
          { id: 'p11qz-r4', front: q('Thứ gì làm đồng hồ thạch anh lệch nhiều nhất?', 'What throws a quartz clock off most?'), back: q('Nhiệt độ.', 'Temperature.') },
          { id: 'p11qz-r5', front: q('Bấm bếp mãi không lửa mà có mùi ga thì sao?', 'Clicking, no flame, a smell of gas: what now?'), back: q('Ngừng bấm, khoá van, mở cửa, ra ngoài.', 'Stop, shut the valve, open doors, get out.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
