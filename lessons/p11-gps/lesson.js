/* Lesson: p11-gps — Định vị bằng vệ tinh (Vật lí 11, sóng và trường hấp dẫn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-gps/find-me'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ring(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="3"/>'; }
  function sat(x, y) { return rect(x - 7, y - 7, 14, 14, '#cbd5e1', 2) + rect(x - 25, y - 5, 15, 10, BL, 1, INK, 2) + rect(x + 10, y - 5, 15, 10, BL, 1, INK, 2); }
  function phone(x, y) { return rect(x, y, 24, 42, '#fff', 5); }
  function clock(x, y, r) { return ball(x, y, r, '#fff') + path('M' + x + ',' + (y - r + 7) + ' V' + y + ' H' + (x + r - 8), INK, 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(phone(58, 44) + '<circle cx="70" cy="64" r="5" fill="' + BL + '"/>' + path('M94,92 L112,56 L130,92', GN, 4) + sep(150) + big(275, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figShout = centred(sat(84, 46) + path('M70,66 Q84,76 98,66 M62,78 Q84,94 106,78', OR, 3), 116);
  var figTime = centred(sat(84, 40) + path('M84,56 V94 M77,86 L84,95 L91,86', OR, 4) + clock(136, 66, 17), 94);
  var figCross = centred(ring(76, 54, 20, BL) + ring(102, 54, 20, GN) + ring(89, 76, 20, OR), 111);

  /* learning part 2 */
  var figCheap = centred(phone(58, 44) + clock(114, 65, 18), 105);
  var figFour = centred(sat(82, 38) + sat(148, 38) + sat(82, 88) + sat(148, 88), 85);
  var figEinstein = centred(clock(80, 42, 15) + path('M106,42 H120 M113,35 V49', GN, 4) + '<path d="M56,96 Q92,68 128,96 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>', 108);

  /* learning part 3 */
  var figFleet = centred(ball(92, 66, 13, '#93c5fd') + ring(92, 66, 29, '#94a3b8') + '<circle cx="92" cy="37" r="5" fill="' + RD + '"/><circle cx="117" cy="81" r="5" fill="' + GN + '"/><circle cx="67" cy="81" r="5" fill="' + OR + '"/>', 108);
  var figUse = centred(path('M58,94 V46 M58,54 H88 M88,54 V94 M58,74 H88', INK, 4) + clock(122, 66, 17), 102);

  /* questions */
  var figC1 = card(rect(58, 38, 62, 52, '#cbd5e1', 2) + path('M58,56 H120 M58,73 H120', INK, 3) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figC2 = card(rect(56, 34, 22, 58, '#94a3b8', 2) + rect(102, 34, 22, 58, '#94a3b8', 2) + '<circle cx="90" cy="86" r="5" fill="' + BL + '"/>' + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figP1 = card(sat(84, 62) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP2 = card(sat(82, 62) + sat(146, 62) + sep(192) + big(296, 84, '?', RED, 54), 126);
  var figP3 = card(phone(60, 42) + path('M100,80 V88 M110,68 V88 M120,54 V88', GN, 5) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP4 = card(clock(84, 64, 24) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(86, 64, 13, '#93c5fd') + ring(86, 64, 29, '#94a3b8') + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA1 = card(phone(60, 42) + path('M102,42 Q116,42 116,56 Q116,68 102,90 Q88,68 88,56 Q88,42 102,42 Z', RD, 4) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M58,56 Q56,42 72,42 Q80,30 94,40 Q112,40 108,56 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + path('M84,62 L74,78 H88 L80,94', OR, 4) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figA3 = card(path('M60,94 L74,40 M116,94 L102,40', INK, 4) + path('M88,92 V84 M88,74 V68 M88,58 V52', '#94a3b8', 4) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figSummary = centred(ring(76, 54, 20, BL) + ring(102, 54, 20, GN) + ring(89, 76, 20, OR) + '<circle cx="89" cy="62" r="4" fill="' + RD + '"/>', 111);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-gps',
    version: 1,
    minutes: 45,
    summary: q('Vệ tinh phát giờ và chỗ của nó. Điện thoại lấy thời gian sóng bay nhân tốc độ ánh sáng ra khoảng cách, rồi ghép bốn khoảng cách thành vị trí.', 'Satellites broadcast their time and place. A phone turns travel time into distance, then combines four distances into a position.'),
    terms: [q('hệ thống định vị toàn cầu', 'Global Positioning System (GPS)'), q('đồng hồ nguyên tử', 'atomic clock'), q('vệ tinh', 'satellite'), q('toạ độ', 'coordinates')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KIẾN THỨC THÚ VỊ Official', verified: '2026-12-27', title: q('Định vị toàn cầu GPS hoạt động ra sao?', 'How does GPS work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=3Ls0NjQUE0k' },
      { kind: 'video', lang: 'en', source: 'NASA Space Place', verified: '2026-12-27', title: q('GPS hoạt động thế nào? (tiếng Anh)', 'How does GPS work?'), url: 'https://www.youtube.com/watch?v=RSA3feQ9gKk' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà con leo núi. Điện thoại không có sóng, không gọi được, không có mạng. Vậy mà mở bản đồ tải sẵn, chấm xanh vẫn đứng đúng chỗ.', 'Your family is up a mountain. The phone has no signal: no calls, no internet. Yet on a map saved earlier, the blue dot sits in the right place.'),
        prompt: q('Điện thoại biết chỗ nhờ đâu?', 'How does the phone know?'),
        figure: { svg: figHook, alt: q('Điện thoại trên núi.', 'A phone on a mountain.') },
        options: [
          { text: q('Nó gửi tin lên vệ tinh, vệ tinh nhìn thấy con rồi trả lời', 'It calls a satellite, which looks for you and replies') },
          { text: q('Nó nhớ con đi bao nhiêu bước từ lúc mất sóng', 'It remembers your steps since the signal went') },
          { text: q('Nó lặng lẽ nghe nhiều vệ tinh rồi tự tính', 'It quietly listens to several satellites and works it out') }
        ],
        answer: 2,
        reveal: q('Điện thoại không gửi gì lên trời cả. Nó chỉ nghe, giống cái radio. Trên đầu con luôn có vài vệ tinh đang phát tin cho cả thế giới nghe chung. Máy nghe rồi tự tính ra chỗ mình đứng. Sóng điện thoại là chuyện khác, đi từ các cột dưới đất.', 'The phone sends nothing to the sky. It just listens, like a radio. Several satellites are always overhead, broadcasting to the whole world at once. The phone listens and works out its own place. Phone signal is another matter: it comes from masts on the ground.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-gps/find-me',
        tasks: [
          { id: 'p11gp-t1', auto: true, text: q('Mở Chấm xanh ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the blue dot does. Get 4 cases right on the first guess.') },
          { id: 'p11gp-t2', auto: true, text: q('Mở Nhờ vào đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What it relies on. Get 4 cases right on the first guess.') },
          { id: 'p11gp-t3', auto: false, text: q('Ra sân trống, bật chế độ máy bay rồi mở bản đồ hoặc la bàn trong điện thoại người lớn. Chấm còn hiện không? Vào nhà thì sao? Kể rồi đánh dấu.', 'In an open yard, put an adult’s phone in flight mode and open the map or compass. Is the dot still there? And indoors? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đo đường bằng đồng hồ', 'Measuring distance with a clock'), items: [
              { svg: figShout, alt: q('Vệ tinh phát sóng xuống.', 'A satellite sending waves down.'), text: q('Mỗi **vệ tinh** liên tục phát: **mấy giờ rồi** và **nó đang ở đâu**.', 'Each **satellite** keeps sending: **what time it is** and **where it is**.') },
              { svg: figTime, alt: q('Sóng đi xuống và đồng hồ.', 'Waves going down and a clock.'), text: q('Sóng bay với **tốc độ ánh sáng**, chừng **0,07 giây** thì tới. Lấy tốc độ **nhân thời gian** ra **khoảng cách**.', 'The waves fly at the **speed of light** and take about **0.07 seconds**. Speed **times time** gives the **distance**.') },
              { svg: figCross, alt: q('Ba vòng tròn cắt nhau.', 'Three circles crossing.'), text: q('Biết cách một vệ tinh bao xa là biết mình nằm trên **một mặt cầu**. Vài **mặt cầu cắt nhau** chỉ ra **chỗ đứng**.', 'One distance puts you on **a sphere**. Several **crossing spheres** mark **your spot**.') }
          ] },
          { type: 'check', question: mc('p11gp-c1', 'predict',
            q('Con mở bản đồ rồi đi xuống hầm để xe sâu ba tầng dưới chung cư. Chấm xanh chỉ vị trí sẽ ra sao?', 'You open a map and walk down to a car park three floors under your building. What will the blue position dot do?'),
            [
              [q('Vẫn đi theo con chính xác từng bước, vì vệ tinh nhìn xuyên được qua mọi thứ', 'It follows you exactly, step by step, since satellites see through everything'), q('Sóng ấy có đi qua ba tầng bê tông không?', 'Do those waves pass three floors of concrete?')],
              [q('Đứng lại hoặc trôi đi sai chỗ', 'It freezes or drifts to a wrong place'), q('Bê tông chặn sóng, máy hết cái để nghe.', 'Concrete stops the waves, so there is nothing to hear.'), true],
              [q('Chấm biến thành màu đỏ', 'It turns red'), q('Ai báo cho máy biết mà đổi màu?', 'What would tell the phone to do that?')],
              [q('Chìm xuống dưới bản đồ ba tầng, vì máy đo được đúng độ sâu của hầm để xe', 'It sinks three floors below the map, as the phone measures exactly how deep you are'), q('Không nghe được gì thì đo bằng cách nào?', 'How could it measure with nothing to hear?')]
            ],
            q('Trong nhà lớn, máy thường đoán chỗ đứng nhờ các bộ phát wifi gần đó. Vì vậy có lúc chấm vẫn hiện, nhưng lệch.', 'In big buildings a phone often guesses from nearby wifi boxes. So the dot may still show, but off the mark.'),
            { svg: figC1, alt: q('Hầm nhiều tầng.', 'A car park with several floors.') }) },
          { type: 'chain', title: q('Giờ phải thật chuẩn', 'The time must be right'), items: [
              { svg: figCheap, alt: q('Điện thoại và đồng hồ.', 'A phone and a clock.'), text: q('Đồng hồ **điện thoại** rẻ nên không chuẩn. Sai **một phần triệu giây** là lệch **300 mét**.', 'A **phone’s** clock is cheap and inexact. **One millionth of a second** off means **300 metres** off.') },
              { svg: figFour, alt: q('Bốn vệ tinh.', 'Four satellites.'), text: q('Vì vậy máy nghe thêm **vệ tinh thứ tư**: bốn số đo, bốn ẩn số, tìm luôn được **chỗ sai của đồng hồ**.', 'So it hears a **fourth satellite**: four measurements, four unknowns, and the **clock error** is found too.') },
              { svg: figEinstein, alt: q('Đồng hồ trên cao chạy nhanh hơn.', 'A clock up high running fast.'), text: q('Đồng hồ trên vệ tinh chạy **nhanh hơn 38 phần triệu giây** mỗi ngày. Einstein đoán trước, kỹ sư **chỉnh bù**.', 'Satellite clocks **gain 38 millionths of a second** a day. Einstein foresaw it, and engineers **correct** it.') }
          ] },
          { type: 'check', question: mc('p11gp-c2', 'explain',
            q('Đi giữa hai dãy nhà cao tầng, chấm xanh cứ nhảy sang con đường bên cạnh. Vì sao?', 'Between two rows of tall buildings, the blue dot keeps hopping to the next street. Why?'),
            [
              [q('Vì nhà cao có nhiều người', 'Because tall buildings hold many people'), q('Người ta có làm sóng đổi đường không?', 'Do people bend the waves?')],
              [q('Vì bản đồ vẽ sai', 'Because the map is wrong'), q('Ra chỗ trống thì chấm có đúng lại không?', 'Is it right again in the open?')],
              [q('Vì sóng dội vào tường, đi vòng xa hơn', 'Because the waves bounce off walls and take a longer way'), q('Đi vòng thì tới trễ, máy tưởng vệ tinh ở xa hơn.', 'A detour arrives late, so the satellite seems further.'), true],
              [q('Vì những toà nhà cao hút các vệ tinh lại gần làm chúng bay lệch khỏi quỹ đạo', 'Because the tall buildings pull the satellites closer and drag them off their orbits'), q('Toà nhà nặng so với Trái Đất thì sao?', 'How heavy is a building beside the Earth?')]
            ],
            q('Gặp vậy, con nhìn bảng tên đường. Đứng ở ngã tư rộng một lát, máy thấy nhiều trời hơn và chấm về đúng chỗ.', 'When this happens, read the street signs. Wait a moment at a wide junction: more sky is in view and the dot settles.'),
            { svg: figC2, alt: q('Người đứng giữa hai toà nhà cao.', 'Someone between two tall buildings.') }) },
          { type: 'chain', title: q('Cả thế giới dùng chung', 'Shared by the whole world'), items: [
              { svg: figFleet, alt: q('Nhiều vệ tinh quanh Trái Đất.', 'Satellites around the Earth.'), text: q('**GPS** là của Mỹ. Còn có **Galileo** của châu Âu, **BeiDou** của Trung Quốc, **GLONASS** của Nga. Máy mới nghe được **cả bốn**.', '**GPS** is American. There is also Europe’s **Galileo**, China’s **BeiDou** and Russia’s **GLONASS**. Newer phones hear **all four**.') },
              { svg: figUse, alt: q('Lưới điện và đồng hồ.', 'A power grid and a clock.'), text: q('Không chỉ để tìm đường: **lưới điện, ngân hàng, mạng điện thoại** lấy **giờ chuẩn** từ vệ tinh.', 'It is not just for finding the way: **power grids, banks and phone networks** take **exact time** from it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Máy thật còn phải trừ phần sóng bị chậm lại khi đi qua khí quyển, và thường nghe nhiều hơn bốn vệ tinh.', 'A real receiver also allows for waves slowed by the atmosphere, and usually hears more than four satellites.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ở đây máy có thấy đủ bầu trời không?', 'Ask: can the phone see enough sky here?') },
        keyPoints: [
          { svg: figTime, alt: q('Sóng và đồng hồ.', 'Waves and a clock.'), text: q('Thời gian sóng bay cho biết khoảng cách.', 'Travel time tells the distance.') },
          { svg: figCross, alt: q('Các vòng cắt nhau.', 'Circles crossing.'), text: q('Nhiều khoảng cách cắt nhau thành một chỗ.', 'Several distances cross at one spot.') },
          { svg: figFour, alt: q('Bốn vệ tinh.', 'Four satellites.'), text: q('Vệ tinh thứ tư giúp sửa đồng hồ máy.', 'The fourth satellite fixes the phone’s clock.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Con đã biết quãng đường sóng đi bằng tốc độ nhân thời gian. Bài này dùng đúng phép ấy với sóng vô tuyến.', 'You know a wave’s distance is speed times time. This lesson uses that very sum with radio waves.') },
          { lesson: 'p11-gravity-field', note: q('Con đã biết trọng lực giữ vệ tinh bay vòng. Bài này xem những vệ tinh ấy giúp mình tìm đường.', 'You know gravity keeps satellites circling. This lesson sees how those satellites help us find our way.') }
        ]
      },
      practice: {
        questions: [
          mc('p11gp-p1', 'find-error',
            q('Bạn con nói: “Vệ tinh GPS đứng yên ngay trên đầu nước mình, giống vệ tinh truyền hình.” Nhầm ở đâu?', 'Your friend says, “GPS satellites hang still right above our country, like TV satellites.” Where is the slip?'),
            [
              [q('Chúng nằm trên các ngọn núi cao, không phải ở ngoài không gian như người ta nói', 'They sit on top of tall mountains, not out in space as people say'), q('Vậy giữa đại dương thì nghe ở đâu?', 'Then what would be heard in mid-ocean?')],
              [q('Không nhầm, vệ tinh nào cũng đứng yên', 'No slip: every satellite hangs still'), q('Trạm vũ trụ có đứng yên không?', 'Does the space station hang still?')],
              [q('Chúng chỉ đứng yên vào ban đêm', 'They hang still just at night'), q('Đêm xuống thì cái gì giữ chúng lại?', 'What would stop them at night?')],
              [q('Chúng bay vòng quanh Trái Đất, con này lặn thì con khác mọc', 'They circle the Earth: as one sets, another rises'), q('Vì vậy phải có vài chục cái mới đủ.', 'That is why dozens are needed.'), true]
            ],
            q('Có vệ tinh truyền hình trông như đứng yên thật, vì bay một vòng đúng bằng một ngày. Vệ tinh GPS bay thấp hơn nên nhanh hơn.', 'Some TV satellites do seem still, as one lap takes exactly a day. GPS satellites fly lower, so faster.'),
            { svg: figP1, alt: q('Một vệ tinh.', 'A satellite.') }),
          mc('p11gp-p2', 'what-if',
            q('Nếu máy có đồng hồ thật chuẩn nhưng chỉ nghe được hai vệ tinh thì nó biết được gì?', 'What if a phone had a perfect clock but could hear just two satellites? What would it know?'),
            [
              [q('Biết đúng chỗ đứng', 'Its exact spot'), q('Hai mặt cầu cắt nhau thành hình gì?', 'What shape do two spheres share?')],
              [q('Không biết gì hết', 'Nothing at all'), q('Mỗi vệ tinh có cho một khoảng cách không?', 'Does each one give a distance?')],
              [q('Mình ở đâu đó trên một đường tròn', 'That it is somewhere on a circle'), q('Hai mặt cầu cắt nhau theo một đường tròn.', 'Two spheres cross in a circle.'), true],
              [q('Biết tên con đường đang đi nhưng không biết mình đang đi về phía đầu nào của nó', 'The name of the road, but not which end of the road it is heading towards'), q('Vệ tinh có phát ra tên đường không?', 'Do satellites send street names?')]
            ],
            q('Thêm một quả cầu nữa thì còn hai điểm, một điểm thường nằm tít ngoài không gian nên bỏ đi được.', 'One more sphere leaves two points, and one is usually far out in space, so it can be dropped.'),
            { svg: figP2, alt: q('Hai vệ tinh.', 'Two satellites.') }),
          mc('p11gp-p3', 'explain',
            q('Vừa xuống sân bay nước khác, chưa có mạng, điện thoại mất vài phút mới tìm ra chỗ. Có mạng thì chỉ vài giây. Vì sao?', 'Just landed abroad with no network, a phone takes minutes to find itself. With a network it takes seconds. Why?'),
            [
              [q('Vì mạng điện thoại đẩy các vệ tinh lại gần chỗ con đứng cho dễ nghe hơn', 'Because the phone network pushes the satellites nearer to you so they are easier to hear'), q('Mạng có đẩy được vệ tinh không?', 'Can a network push satellites?')],
              [q('Vì có mạng thì máy tải nhanh bảng vệ tinh nào đang ở đâu', 'Because a network quickly gives it a table of where each satellite is'), q('Không có bảng, máy phải nghe từng vệ tinh đọc chậm rãi.', 'Without it, it must listen as satellites slowly read it out.'), true],
              [q('Vì nước ngoài ít vệ tinh hơn', 'Because other countries have fewer satellites'), q('Vệ tinh có thuộc riêng nước nào trên trời không?', 'Do satellites stay over one country?')],
              [q('Vì máy hết pin', 'Because the battery is low'), q('Pin yếu thì có mạng cũng chậm chứ?', 'Then would a network help?')]
            ],
            q('Mẹo nhỏ: tải bản đồ trước khi đi. Vệ tinh chỉ cho toạ độ, còn hình bản đồ thì phải có sẵn trong máy.', 'A tip: download the map before you go. Satellites give just coordinates; the map picture must already be in the phone.'),
            { svg: figP3, alt: q('Điện thoại và cột sóng.', 'A phone and signal bars.') }),
          {
            id: 'p11gp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đồng hồ trong máy chạy sai 5 phần triệu giây. Sóng đi 300 000 km mỗi giây. Khoảng cách đo được sẽ lệch bao nhiêu mét?', 'A phone’s clock is wrong by 5 millionths of a second. The waves travel 300 000 km each second. By how many metres is the distance off?'),
            figure: { svg: figP4, alt: q('Mặt đồng hồ.', 'A clock face.') },
            answer: 1500, tolerance: 0, unit: q('mét', 'metres'),
            commonErrors: [
              { value: 1.5, feedback: q('Đó là kilômét. Đề hỏi đơn vị gì?', 'That is in kilometres. Which unit is asked for?') },
              { value: 15, feedback: q('Đếm lại các số 0 khi chia cho một triệu.', 'Count the zeros again when dividing by a million.') }
            ],
            wrongFeedback: q('Một phần triệu giây thì sóng đi được bao xa?', 'How far do the waves go in one millionth of a second?'),
            hint: q('300 000 : 1 000 000 = 0,3 km, tức 300 m.', '300 000 ÷ 1 000 000 = 0.3 km, that is 300 m.'),
            explain: q('300 × 5 = 1500 mét. Sai tí xíu thời gian là lạc sang phường khác. Vì vậy vệ tinh phải mang đồng hồ nguyên tử.', '300 × 5 = 1500 metres. A tiny slip in time puts you in another district. That is why the satellites carry atomic clocks.')
          },
          {
            id: 'p11gp-p5', type: 'order', kind: 'predict',
            prompt: q('Từ vệ tinh tới chấm xanh trên bản đồ, chuyện gì xảy ra? Xếp thứ tự.', 'What happens between the satellite and the blue dot on the map? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Vệ tinh phát tin: “Tôi ở đây, bây giờ là mấy giờ”', 'A satellite sends: “I am here, and the time is this”') },
              { text: q('Sóng bay xuống tới điện thoại', 'The waves travel down to the phone') },
              { text: q('Máy so giờ gửi với giờ nhận, tính ra khoảng cách', 'The phone compares sending and arrival times to get a distance') },
              { text: q('Máy ghép nhiều khoảng cách lại, ra toạ độ', 'It combines several distances into coordinates') }
            ],
            wrongFeedback: q('Muốn có khoảng cách thì tin phải tới nơi đã.', 'A message must arrive before a distance can be found.'),
            hint: q('Phát, bay, so giờ, ghép.', 'Send, fly, compare, combine.'),
            explain: q('Máy làm cả chuỗi này mỗi giây một lần, có máy còn nhanh hơn. Vì vậy mở định vị lâu thì hao pin.', 'A phone runs this whole chain every second, some even faster. That is why long use drains the battery.')
          },
          mc('p11gp-p6', 'compute',
            q('Vệ tinh GPS bay 14 000 km mỗi giờ và đi hết một vòng trong 12 giờ. Một vòng dài bao nhiêu km?', 'A GPS satellite flies 14 000 km each hour and takes 12 hours for one lap. How many km is a lap?'),
            [
              [q('168 000 km', '168 000 km'), q('Quãng đường bằng tốc độ nhân thời gian.', 'Distance is speed times time.'), true],
              [q('336 000 km', '336 000 km'), q('Con nhân với cả ngày. Một vòng mất mấy giờ?', 'You used a whole day. How long is one lap?')],
              [q('14 012 km', '14 012 km'), q('Con cộng hai số khác đơn vị rồi.', 'You added two different units.')],
              [q('28 000 km', '28 000 km'), q('Đó là quãng đường trong mấy giờ?', 'How many hours would that take?')]
            ],
            q('Dài gấp hơn bốn lần xích đạo. Vậy mà mỗi ngày nó đi đủ hai vòng.', 'That is over four times the equator. Yet it does two full laps a day.'),
            { svg: figP6, alt: q('Vệ tinh bay vòng quanh Trái Đất.', 'An orbit around the Earth.') })
        ]
      },
      apply: {
        intro: q('Một ứng dụng tò mò, tiếng sấm, và con đường ngập nước.', 'A nosy app, a clap of thunder, and a flooded road.'),
        questions: [
          mc('p11gp-a1', 'real-world',
            q('Con tải trò chơi xếp gạch. Vừa mở lên, nó đòi: “Cho phép biết vị trí của bạn, mọi lúc?” Con làm gì?', 'You download a block puzzle game. It asks at once: “Allow access to your location, always?” What do you do?'),
            [
              [q('Từ chối, rồi kể cho ba mẹ nghe', 'Refuse, then tell your parents'), q('Xếp gạch đâu cần biết con ở đâu.', 'Stacking blocks does not need your address.'), true],
              [q('Cho phép luôn, vì vệ tinh đằng nào cũng đã biết con ở đâu rồi, có giấu cũng vậy', 'Allow it, since the satellites already know where you are and hiding is pointless'), q('Vệ tinh phát hay vệ tinh nghe?', 'Do the satellites talk or listen?')],
              [q('Cho phép để chơi mượt hơn', 'Allow it so the game runs smoothly'), q('Biết vị trí thì gạch rơi mượt hơn sao?', 'Would blocks fall more smoothly?')],
              [q('Đăng câu hỏi ấy lên mạng', 'Post the request online'), q('Người lạ trên mạng có giúp con giữ kín không?', 'Would strangers help you keep it private?')]
            ],
            q('Vệ tinh không biết con là ai. Nhưng ứng dụng thì có thể lấy toạ độ máy tính ra rồi gửi đi. Bản đồ thì chọn “chỉ khi dùng”.', 'The satellites have no idea who you are. But an app can take the coordinates your phone worked out and send them off. For maps, pick “while using”.'),
            { svg: figA1, alt: q('Điện thoại và dấu vị trí.', 'A phone and a location pin.') }),
          mc('p11gp-a2', 'connect',
            q('Thấy chớp, con đếm được sáu giây mới nghe sấm. Lấy sáu nhân tốc độ âm thanh, con biết sét đánh cách bao xa. Giống điều gì trong bài?', 'You see lightning and count six seconds to the thunder. Six times the speed of sound tells how far it struck. What in the lesson is this like?'),
            [
              [q('Nhiều nước cùng phóng vệ tinh', 'Many countries launching satellites'), q('Ở đây con đang đếm vệ tinh hay đếm giây?', 'Are you counting satellites or seconds?')],
              [q('Trong hầm thì mất tín hiệu', 'Losing the signal in a tunnel'), q('Tiếng sấm có bị chặn mất không?', 'Was the thunder blocked?')],
              [q('Điện thoại hao pin', 'A phone battery draining'), q('Chuyện ấy có cho con biết xa gần không?', 'Would that tell you how far?')],
              [q('Máy lấy lúc sóng tới trừ lúc sóng đi để biết vệ tinh cách bao xa', 'A phone takes arrival minus departure to learn how far a satellite is'), q('Cùng một phép: tốc độ nhân thời gian.', 'The same sum: speed times time.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: một tia sét chỉ cho con biết xa gần, chưa biết hướng nào. Nghe sấm thì vào nhà ngay, đừng đứng đếm ngoài trời.', 'The picture breaks at one point: one flash gives distance, not direction. And if you hear thunder, go indoors; do not stand outside counting.'),
            { svg: figA2, alt: q('Mây và tia chớp.', 'A cloud and lightning.') }),
          {
            id: 'p11gp-a3', type: 'open', kind: 'explain',
            prompt: q('Trời mưa lớn, bản đồ chỉ rẽ vào con đường nước đang ngập. Người lái nói: “Máy bảo rẽ thì cứ rẽ!” Con nói gì?', 'In heavy rain the map says turn onto a flooded road. The driver says, “If it says turn, we turn!” What do you say?'),
            figure: { svg: figA3, alt: q('Con đường trước xe.', 'The road ahead.') },
            points: [
              q('Đồng ý là máy thường chỉ đúng.', 'Agree that the map is usually right.'),
              q('Nói: máy biết xe ở đâu, không thấy nước ngập.', 'Say it knows where we are, not that it floods.'),
              q('Đề nghị dừng chỗ cao, tìm đường khác.', 'Suggest stopping on high ground and another way.')
            ],
            model: q('Dạ, máy chỉ đường hay đúng lắm. Mà nó chỉ biết xe mình đang ở đâu thôi, nó đâu thấy nước ngập phía trước. Mình không biết chỗ đó sâu cỡ nào. Mình tấp vô chỗ cao, để con tìm đường vòng nha. Trễ chút cũng được, miễn cả nhà an toàn.', 'The map is usually right. But it just knows where our car is; it cannot see the water ahead. We do not know how deep it is. Let us pull over somewhere high while I look for a way round. Being a little late is fine as long as we are all safe.'),
            explain: q('Nước chảy có thể cuốn trôi cả ô tô. Đường ngập thì đừng chạy vào, dù máy hay người phía sau có giục.', 'Moving water can sweep a car away. Never drive into a flooded road, whatever the map or the driver behind says.')
          }
        ],
        mission: q('Vẽ sân nhà lên giấy, chọn ba góc làm “vệ tinh”. Người kia giấu một món đồ, chỉ nói nó cách mỗi góc mấy bước. Con lấy compa vẽ ba vòng tròn để tìm. Chỉ nghe hai góc thì còn mấy chỗ phải đào?', 'Draw your yard and pick three corners as “satellites”. Someone hides a thing and just says how many steps it is from each corner. Draw three circles with a compass to find it. With just two corners, how many spots remain?')
      },
      review: {
        cards: [
          { id: 'p11gp-r1', front: q('Vệ tinh GPS phát đi điều gì?', 'What does a GPS satellite send?'), back: q('Giờ của nó và chỗ của nó.', 'Its time and its place.') },
          { id: 'p11gp-r2', front: q('Máy tính khoảng cách bằng cách nào?', 'How does a phone get a distance?'), back: q('Tốc độ ánh sáng nhân thời gian sóng bay.', 'Speed of light times travel time.') },
          { id: 'p11gp-r3', front: q('Vì sao cần vệ tinh thứ tư?', 'Why a fourth satellite?'), back: q('Để tìm ra đồng hồ máy sai bao nhiêu.', 'To find how wrong the phone’s clock is.') },
          { id: 'p11gp-r4', front: q('Vì sao giữa nhà cao tầng chấm bị lệch?', 'Why is the dot off between tall buildings?'), back: q('Sóng dội tường, đi đường dài hơn.', 'Waves bounce and take a longer way.') },
          { id: 'p11gp-r5', front: q('Vệ tinh có biết con ở đâu không?', 'Do the satellites know where you are?'), back: q('Không. Chúng chỉ phát, máy tự tính.', 'No. They just send; the phone works it out.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
