/* Lesson: p12-wireless — Sạc không dây: cảm ứng điện từ, ghép hai cuộn, dòng xoáy (Vật lí 12, từ trường, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-wireless/pad-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', PD = '#cbd5e1', PH = '#e0f2fe', CU = '#c2410c';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ring(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="3.5"/>'; }
  function coil(x, y) { return ring(x, y, 24, CU) + ring(x, y, 16, CU) + ring(x, y, 8, CU); }
  function up(x, y1, y2, c, k) { return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 5) + ',' + (y2 + 6) + ' L' + x + ',' + y2 + ' L' + (x + 5) + ',' + (y2 + 6), c, k || 3); }
  function pad(x) { return rect(x, 82, 78, 12, PD, 5); }
  function phone(x, y) { return rect(x, y, 62, 11, PH, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(pad(60) + phone(96, 66) + path('M62,90 H56', INK, 4) + sep(178) + big(289, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figCoils = centred(coil(90, 62), 110);
  var figField = centred(pad(60) + up(76, 76, 40, BL) + path('M99,40 V76 M94,70 L99,76 L104,70', BL, 3) + up(122, 76, 40, BL), 101);
  var figInduce = centred(pad(60) + phone(68, 34) + up(82, 76, 52, BL) + up(116, 76, 52, BL) + path('M103,49 L94,62 H104 L95,75', GN, 3), 101);

  /* learning part 2 */
  var figClose = centred(pad(60) + phone(68, 64) + path('M99,26 V56 M92,49 L99,56 L106,49', INK, 3.5), 101);
  var figFerrite = centred(phone(68, 32) + rect(68, 47, 62, 9, '#475569', 2) + path('M76,86 Q76,64 90,62 H108 Q122,64 122,86', BL, 4), 101);
  var figLoss = centred(path('M60,54 H98 Q108,54 112,46 L120,32 M60,72 H138 M130,65 L138,72 L130,79', OR, 5) + path('M128,32 Q123,27 128,22', RD, 3), 101);

  /* learning part 3 */
  var figEddy = centred(ball(94, 64, 26, '#fde68a') + path('M94,48 Q110,48 110,64 Q110,80 94,80 Q78,80 78,64 M73,70 L78,64 L84,70', RD, 4), 106);
  var figSense = centred(pad(60) + ball(99, 66, 11, '#fde68a') + path('M82,28 V48 M99,28 V48', RD, 6), 101);

  /* questions */
  var figC1 = card(path('M58,64 Q63,34 68,64 Q73,94 78,64 Q83,34 88,64 Q93,94 98,64 Q103,34 108,64 Q113,94 118,64 Q123,34 128,64', BL, 3.5) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figC2 = card(pad(60) + phone(104, 66) + path('M124,58 Q118,50 124,42 Q130,34 124,26 M144,58 Q138,50 144,42 Q150,34 144,26', RD, 3.5) + sep(186) + big(293, 84, '?', RED, 54), 126);
  var figP1 = card(rect(66, 46, 34, 40, '#fff', 5) + path('M77,58 V72 M89,58 V72', INK, 5) + ball(130, 62, 10, '#fff') + path('M112,50 Q120,42 130,42 M130,82 Q140,82 148,74', GY, 3) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figP2 = card(pad(60) + rect(93, 26, 12, 50, PH, 4) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP3 = card(path('M58,64 Q66,36 74,64 Q82,92 90,64', BL, 4) + rect(104, 50, 42, 28, '#fff', 4) + rect(148, 58, 6, 12, INK, 1) + sep(174) + big(287, 84, '?', RED, 54), 126);
  var figP4 = card(coil(90, 62) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(64, 48, 62, 34, '#fff', 5) + rect(129, 58, 7, 14, INK, 1) + rect(69, 53, 22, 24, '#86efac', 2, '#86efac', 1) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M92,90 Q58,66 64,48 Q72,32 92,50 Q112,32 120,48 Q126,66 92,90 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + rect(84, 56, 17, 14, '#fff', 4) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figA2 = card(path('M58,72 Q80,90 100,74 Q120,60 146,72 M62,76 V94 M142,76 V94', INK, 4) + ball(80, 60, 9, '#fcd9b6') + ball(124, 38, 9, '#fcd9b6') + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M58,88 Q56,56 70,54 Q100,44 130,54 Q144,56 142,88 Z" fill="#ddd6fe" stroke="' + INK + '" stroke-width="3"/>' + path('M84,40 Q78,33 84,26 M100,38 Q94,31 100,24 M116,40 Q110,33 116,26', RD, 3.5) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figSummary = centred(pad(60) + phone(68, 34) + up(82, 76, 52, BL) + up(116, 76, 52, BL) + path('M103,49 L94,62 H104 L95,75', GN, 3), 101);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-wireless',
    version: 1,
    minutes: 45,
    summary: q('Đế sạc tạo từ trường đổi chiều rất nhanh. Cuộn dây trong điện thoại đặt sát và thẳng tâm sẽ sinh ra điện áp để nạp pin.', 'A charging pad makes a fast-reversing magnetic field. A coil in the phone, close and lined up, turns it into voltage for the battery.'),
    terms: [q('cảm ứng điện từ', 'electromagnetic induction'), q('cuộn thu', 'receiving coil'), q('dòng xoáy', 'eddy current'), q('hiệu suất', 'efficiency')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Soi Sáng', verified: '2026-12-27', title: q('Bộ sạc không dây hoạt động như thế nào?', 'How does a wireless charger work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=1IJJsvjQOiM' },
      { kind: 'video', lang: 'en', source: 'The Metaview', verified: '2026-12-27', title: q('Sạc điện thoại không dây hoạt động thế nào (tiếng Anh)', 'How smartphone wireless charging works'), url: 'https://www.youtube.com/watch?v=x_tbPZnOwyM' }
    ],
    steps: {
      hook: {
        scenario: q('Đặt điện thoại lên đế, không cắm gì vào máy, pin vẫn đầy dần. Nhích máy sang bên 3 cm, nó ngừng sạc.', 'Lay a phone on a pad with nothing plugged into it and the battery still fills. Slide it 3 cm to the side and it stops.'),
        prompt: q('Điện sang máy bằng cách nào?', 'How does power reach the phone?'),
        figure: { svg: figHook, alt: q('Điện thoại đặt lệch trên đế.', 'A phone off centre on a pad.') },
        options: [
          { text: q('Tia lửa nhỏ nhảy qua', 'Tiny sparks jump across') },
          { text: q('Nam châm hút điện lên', 'A magnet pulls power up') },
          { text: q('Nhờ từ trường đổi chiều', 'By a reversing magnetic field') }
        ],
        answer: 2,
        reveal: q('Không có tia lửa, cũng không có điện nào bay qua khe. Cuộn dây trong đế làm từ trường đổi chiều rất nhanh. Cuộn trong máy nằm đúng chỗ thì sinh ra điện áp. Lệch ra ngoài, từ trường không còn xuyên qua nó nữa.', 'No sparks, and no electricity flies over the gap. A coil in the pad makes a field that reverses very fast. A coil in the right place in the phone turns it into voltage. Slide away and the field no longer passes through it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-wireless/pad-lab',
        tasks: [
          { id: 'p12wc-t1', auto: true, text: q('Mở Nhận được không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does power arrive. Get 4 cases right on the first guess.') },
          { id: 'p12wc-t2', auto: true, text: q('Mở Đặt lên đế. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Put it on the pad. Get 4 cases right on the first guess.') },
          { id: 'p12wc-t3', auto: false, text: q('Tìm trong nhà ba món sạc hoặc quẹt mà không cần cắm: thẻ, bàn chải điện, đồng hồ. Món nào có pin, món nào không? Kể rồi đánh dấu.', 'Find three things at home that charge or tap with no plug: cards, electric toothbrushes, watches. Which have a battery and which do not? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai cuộn dây', 'Two coils'), items: [
              { svg: figCoils, alt: q('Cuộn dây đồng dẹt.', 'A flat copper coil.'), text: q('Đế có một **cuộn dây đồng dẹt**. Lưng điện thoại giấu **một cuộn nữa**. Chúng không chạm nhau.', 'The pad holds a **flat copper coil**. The phone’s back hides **another**. They never touch.') },
              { svg: figField, alt: q('Từ trường lên xuống trên đế.', 'Field going up and down over the pad.'), text: q('Dòng trong đế **đổi chiều liên tục**, nên từ trường quanh nó cũng **lật qua lật lại**.', 'Current in the pad **keeps reversing**, so the field around it **flips to and fro** too.') },
              { svg: figInduce, alt: q('Từ trường xuyên qua điện thoại.', 'The field passing through the phone.'), text: q('Từ trường ấy xuyên qua cuộn thứ hai. **Từ thông thay đổi** nên sinh ra **điện áp**: đó là **cảm ứng điện từ**.', 'The field passes through the second coil. Its **changing flux** makes a **voltage**: **electromagnetic induction**.') }
          ] },
          { type: 'check', question: mc('p12wc-c1', 'predict',
            q('Điện nhà đổi chiều 100 lần mỗi giây. Dòng trong đế sạc đổi chiều hàng trăm nghìn lần mỗi giây. Đổi nhanh như vậy được lợi gì?', 'House current reverses 100 times a second. In a charging pad it reverses hundreds of thousands of times. What is gained?'),
            [
              [q('Để máy kêu to hơn', 'To make it louder'), q('Con có nghe đế sạc kêu không?', 'Can you hear a charging pad?')],
              [q('Cuộn dây nhỏ, ít vòng vẫn tạo đủ điện áp', 'A small coil with few turns still makes enough voltage'), q('Từ thông đổi càng nhanh, điện áp càng lớn.', 'Faster-changing flux means more voltage.'), true],
              [q('Để tiết kiệm đồng hồ', 'To slow the electricity meter'), q('Đồng hồ điện đếm năng lượng hay đếm lần đổi chiều?', 'Does a meter count energy or reversals?')],
              [q('Để dòng điện chạy nhanh tới mức nhảy được qua khe hở, giống như người chạy lấy đà rồi nhảy qua con mương', 'So that current runs fast enough to leap across the gap, like someone taking a run-up to jump over a ditch'), q('Có electron nào bay qua khe giữa đế và máy không?', 'Do any electrons fly across the gap?')]
            ],
            q('Nếu dùng thẳng điện nhà, cuộn dây trong máy sẽ phải nặng và dày như cục biến áp.', 'On plain house current the coil in the phone would have to be as heavy and thick as a transformer.'),
            { svg: figC1, alt: q('Một đường sóng rất dày.', 'A tightly packed wave.') }) },
          { type: 'chain', title: q('Gần và thẳng tâm', 'Close and lined up'), items: [
              { svg: figClose, alt: q('Điện thoại nằm sát đế.', 'A phone close to the pad.'), text: q('Loại đế này chỉ hợp với khoảng cách **vài mm**. Nhấc máy lên cao là **hết sạc**.', 'Such pads suit gaps of **a few mm**. Lift the phone up and it **stops charging**.') },
              { svg: figFerrite, alt: q('Tấm ferrite dẫn từ trường.', 'A ferrite sheet guiding the field.'), text: q('Sau mỗi cuộn dây có tấm **ferrite**. Nó **gom từ trường** lại, đỡ lọt vào mạch điện phía sau.', 'Behind each coil lies a **ferrite** sheet. It **gathers the field** and keeps it out of the circuits.') },
              { svg: figLoss, alt: q('Một phần năng lượng rẽ ra thành nhiệt.', 'Some energy turning off as heat.'), text: q('Cáp tốt đưa được khoảng **95%** điện vào máy. Không dây tốt chừng **80–85%**, phần hao **hoá nhiệt**.', 'A good cable delivers about **95%**. Good wireless manages some **80–85%**; the rest **becomes heat**.') }
          ] },
          { type: 'check', question: mc('p12wc-c2', 'explain',
            q('Điện thoại đặt lệch vẫn báo đang sạc, nhưng nóng ran và mãi không đầy. Vì sao?', 'A phone put down off centre still says “charging”, yet gets hot and never seems to fill. Why?'),
            [
              [q('Máy đang giận', 'The phone is upset'), q('Máy có cảm xúc không?', 'Does a phone have feelings?')],
              [q('Pin đã đầy từ lâu', 'The battery was full already'), q('Đầy rồi thì phần trăm có đứng ở mức thấp không?', 'If full, would it show a low percentage?')],
              [q('Từ thông lọt ra ngoài nhiều, đế phải phát mạnh hơn nên hao nhiều thành nhiệt', 'Much flux misses, so the pad works harder and more is lost as heat'), q('Hai cuộn chồng nhau ít thì ghép với nhau kém.', 'Coils that hardly overlap are poorly linked.'), true],
              [q('Vì khi đặt lệch thì điện nóng dồn về một bên máy, còn điện lạnh thì dồn sang bên kia nên không trộn đều', 'Off centre, the hot electricity piles up on one side of the phone and the cold on the other, so they never mix'), q('Có hai loại điện nóng và lạnh không?', 'Are there hot and cold kinds of electricity?')]
            ],
            q('Vì vậy nhiều máy gắn thêm vòng nam châm. Nam châm ấy không sạc gì cả, chỉ hút cho hai cuộn vào đúng tâm.', 'That is why many phones add a ring of magnets. It charges nothing; it just pulls the coils into line.'),
            { svg: figC2, alt: q('Điện thoại đặt lệch, đang nóng.', 'A phone off centre and hot.') }) },
          { type: 'chain', title: q('Kim loại xen giữa', 'Metal in between'), items: [
              { svg: figEddy, alt: q('Dòng xoáy trong đồng xu.', 'An eddy current in a coin.'), text: q('Kim loại nằm trên đế cũng có **dòng cảm ứng** chạy vòng bên trong, gọi là **dòng xoáy**. Nó làm kim loại **nóng**.', 'Metal on a pad also gets **induced currents** running round inside, called **eddy currents**. They make it **hot**.') },
              { svg: figSense, alt: q('Đế nhận ra đồng xu và tạm ngừng.', 'A pad noticing a coin and pausing.'), text: q('Đế tốt so **điện phát ra** với **điện máy nhận**. Hụt nhiều quá thì nó **tự ngắt**.', 'A good pad compares **power sent** with **power received**. If too much is missing, it **switches off**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi như hai cuộn dây trơn. Thật ra mỗi cuộn còn ghép tụ điện để cộng hưởng, nhờ vậy truyền được nhiều hơn.', 'We picture two plain coils. Each also has a capacitor tuned to resonate, which lets more power cross.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: từ trường có đang đổi không, và có xuyên qua cuộn thu không?', 'Ask: is the field changing, and does it pass through the receiving coil?') },
        keyPoints: [
          { svg: figField, alt: q('Từ trường phải đổi.', 'The field must change.'), text: q('Dòng một chiều đứng yên thì không truyền được.', 'Steady direct current passes nothing on.') },
          { svg: figClose, alt: q('Gần, thẳng tâm.', 'Close and centred.'), text: q('Hai cuộn chồng lên nhau thì truyền tốt nhất.', 'Coils one over the other work best.') },
          { svg: figLoss, alt: q('Hao thành nhiệt.', 'Losses become heat.'), text: q('Đặt lệch hay ốp dày thì hao nhiều hơn.', 'Off centre or in a thick case, more is lost.') }
        ],
        links: [
          { lesson: 'p12-induction', note: q('Con đã biết từ thông đổi thì sinh điện áp, e = N·ΔΦ/Δt. Đế sạc làm Δt thật ngắn.', 'You know changing flux makes a voltage, e = N·ΔΦ/Δt. A pad makes Δt very short.') },
          { lesson: 'p12-transformer', note: q('Con đã biết máy biến áp có hai cuộn chung lõi sắt. Đế và điện thoại giống máy biến áp bị tách đôi.', 'You know a transformer has two coils on one iron core. Pad and phone are like a transformer split in two.') }
        ]
      },
      practice: {
        questions: [
          mc('p12wc-p1', 'find-error',
            q('Bạn nói: “Sạc không dây lấy điện trong không khí, nên khỏi tốn tiền điện.” Nhầm ở đâu?', 'A friend says, “Wireless charging takes electricity from the air, so it costs nothing.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Rút phích của đế ra thì còn sạc không?', 'Does it still charge with the pad unplugged?')],
              [q('Chỉ miễn phí ban đêm', 'It is free at night alone'), q('Đồng hồ điện có nghỉ ban đêm không?', 'Does the meter rest at night?')],
              [q('Điện trong không khí có thật, nhưng phải là hôm trời sắp mưa giông thì đế mới gom đủ để làm đầy pin', 'There is power in the air, but the pad can gather enough to fill a battery just on days when a storm is coming'), q('Trời nắng đẹp thì đế có thôi sạc không?', 'Does the pad stop on a fine day?')],
              [q('Đế vẫn cắm vào ổ điện, chỉ đoạn vài mm cuối là không có dây', 'The pad is still plugged in; just the last few mm have no wire'), q('Không khí ở đây chẳng cho thêm năng lượng nào.', 'The air here adds no energy at all.'), true]
            ],
            q('So với cắm cáp, nó còn tốn hơn một chút. Cái được là tiện và ổ cắm trên máy đỡ mòn.', 'It even uses a little more than a cable. What you gain is ease, and less wear on the phone’s socket.'),
            { svg: figP1, alt: q('Ổ điện và làn gió.', 'A socket and moving air.') }),
          mc('p12wc-p2', 'what-if',
            q('Đế nằm phẳng, từ trường hướng thẳng lên. Nếu dựng đứng điện thoại ngay giữa đế thì sao?', 'The pad lies flat and its field points straight up. What if the phone stands on its edge in the middle?'),
            [
              [q('Sạc nhanh gấp đôi', 'It charges twice as fast'), q('Bao nhiêu đường từ trường chui lọt qua cuộn dây?', 'How many field lines pass through the coil?')],
              [q('Vẫn sạc như thường', 'It charges as usual'), q('Cầm vòng tròn dọc theo làn mưa thì hứng được mấy giọt?', 'Hold a hoop edge-on to the rain: how many drops go through?')],
              [q('Hầu như không sạc: từ trường lướt dọc cuộn dây, không xuyên qua', 'Hardly at all: the field skims along the coil, not through it'), q('Góc với pháp tuyến là 90°, từ thông gần bằng không.', 'At 90° to the normal the flux is near zero.'), true],
              [q('Điện sẽ chảy từ cạnh trên xuống cạnh dưới của máy nhờ trọng lực, nên nửa dưới của pin đầy trước nửa trên', 'Electricity runs down from the top edge to the bottom by gravity, so the lower half of the battery fills first'), q('Úp ngược điện thoại thì pin có chảy ra không?', 'Does a battery drain out if held upside down?')]
            ],
            q('Loại đế dựng vẫn sạc được, vì cuộn dây bên trong nó cũng dựng nghiêng theo máy.', 'Upright stands do work, because the coil inside them is tilted to match the phone.'),
            { svg: figP2, alt: q('Điện thoại đứng trên đế phẳng.', 'A phone standing on a flat pad.') }),
          mc('p12wc-p3', 'explain',
            q('Pin chỉ nạp được bằng dòng một chiều. Cuộn thu lại cho ra dòng đổi chiều liên tục. Máy giải quyết bằng cách nào?', 'A battery takes direct current. The phone’s coil gives current that keeps reversing. How does the phone cope?'),
            [
              [q('Lắc nhẹ cho dòng xuôi lại', 'A gentle shake sets it straight'), q('Con có phải lắc máy khi sạc không?', 'Do you have to shake it to charge?')],
              [q('Có mạch chỉnh lưu và mạch điều khiển sạc nằm sau cuộn thu', 'A rectifier and a charge controller sit behind the coil'), q('Diode cho dòng đi một chiều.', 'Diodes let current pass one way.'), true],
              [q('Pin tự chọn lấy phần xuôi', 'The battery picks the right half'), q('Pin có van nào không?', 'Has a battery any valve?')],
              [q('Nhà sản xuất gắn hai viên pin quay ngược đầu nhau, mỗi viên thay phiên nạp một nửa số lần đổi chiều ấy', 'The maker fits two batteries facing opposite ways, and they take turns to charge on half of those reversals each'), q('Mở máy ra thấy mấy viên pin?', 'How many batteries are inside a phone?')]
            ],
            q('Mạch điều khiển còn nhắn ngược về đế: “mạnh lên”, “nhẹ thôi”, “đầy rồi”. Nó nhắn qua chính hai cuộn dây.', 'The controller also messages the pad: “more”, “less”, “full”. It does so through the same two coils.'),
            { svg: figP3, alt: q('Đường sóng và viên pin.', 'A wave and a battery.') }),
          {
            id: 'p12wc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cuộn thu có 8 vòng. Từ thông qua mỗi vòng đổi 3 μWb trong 2 μs. Điện áp cảm ứng là bao nhiêu vôn?', 'A receiving coil has 8 turns. The flux through each changes by 3 μWb in 2 μs. How many volts are induced?'),
            figure: { svg: figP4, alt: q('Cuộn dây.', 'A coil.') },
            answer: 12, tolerance: 0, unit: q('V', 'V'),
            commonErrors: [
              { value: 1.5, feedback: q('Đó là điện áp của một vòng.', 'That is the voltage of one turn.') },
              { value: 48, feedback: q('Con nhân với thời gian. Phải chia.', 'You multiplied by the time. Divide instead.') }
            ],
            wrongFeedback: q('Một vòng cho mấy vôn?', 'How many volts from one turn?'),
            hint: q('3 chia 2, rồi nhân 8. Hai chữ μ triệt tiêu nhau.', '3 divided by 2, then times 8. The two μ cancel.'),
            explain: q('Chỉ vài vòng dây đồng mỏng dán sau lưng máy là đủ, nhờ thời gian đổi ngắn cỡ phần triệu giây.', 'A few flat copper turns behind the phone are enough, since each change takes just millionths of a second.')
          },
          {
            id: 'p12wc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ ổ điện tới viên pin: xếp thứ tự.', 'From wall socket to battery: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dòng đổi chiều nhanh chạy trong cuộn của đế', 'Fast alternating current runs in the pad’s coil') },
              { text: q('Từ trường quanh đế đổi chiều theo', 'The field round the pad reverses with it') },
              { text: q('Cuộn trong máy sinh ra điện áp', 'The coil in the phone makes a voltage') },
              { text: q('Mạch chỉnh lưu nạp vào pin', 'A rectifier feeds the battery') }
            ],
            wrongFeedback: q('Điện, từ, rồi lại điện.', 'Electric, magnetic, then electric again.'),
            hint: q('Dòng điện, từ trường, điện áp, pin.', 'Current, field, voltage, battery.'),
            explain: q('Năng lượng qua khe là nhờ từ trường. Không có electron nào nhảy từ đế sang máy.', 'The field carries energy over the gap. No electron jumps from pad to phone.')
          },
          mc('p12wc-p6', 'compute',
            q('Pin cần nạp 15 Wh. Đặt hơi lệch nên chỉ 75% điện lấy từ ổ vào được pin. Phải lấy bao nhiêu từ ổ?', 'A battery needs 15 Wh. Set down a bit off, just 75% of what leaves the socket gets in. How much must leave the socket?'),
            [
              [q('20 Wh', '20 Wh'), q('15 chia 0,75.', '15 divided by 0.75.'), true],
              [q('11,25 Wh', '11.25 Wh'), q('Con lấy 75% của 15. Lấy ít hơn mà pin đầy được sao?', 'You took 75% of 15. Could less than that fill it?')],
              [q('18,75 Wh', '18.75 Wh'), q('Con cộng thêm 25% của 15. Phần hao tính trên điện lấy từ ổ.', 'You added 25% of 15. The loss is a share of what leaves the socket.')],
              [q('3,75 Wh', '3.75 Wh'), q('Đó là 25% của 15, chưa phải lượng cần lấy.', 'That is 25% of 15, not what must be taken.')]
            ],
            q('Mỗi ngày hao thêm vài Wh thì rất ít tiền. Điều đáng để ý hơn là phần hao ấy làm nóng pin.', 'A few extra Wh a day costs little. What matters more is that the loss warms the battery.'),
            { svg: figP6, alt: q('Viên pin gần cạn.', 'A battery nearly empty.') })
        ]
      },
      apply: {
        intro: q('Túi áo của ông, tấm bạt nhún, và cái gối đang nóng.', 'Grandpa’s pocket, a trampoline, and a warm pillow.'),
        questions: [
          mc('p12wc-a1', 'real-world',
            q('Ông mang máy tạo nhịp tim. Ông hay bỏ điện thoại có vòng nam châm sạc vào túi áo ngực. Con làm gì?', 'Grandpa has a pacemaker. He keeps a phone with a ring of charging magnets in his breast pocket. What do you do?'),
            [
              [q('Nhờ ông để máy và đế sạc xa ngực, rồi hỏi bác sĩ tim', 'Ask him to keep phone and pad off his chest, and ask his heart doctor'), q('Nam châm gần sát có thể làm máy tạo nhịp chạy khác đi.', 'A magnet right beside a pacemaker can change how it runs.'), true],
              [q('Bảo ông tắt máy tạo nhịp mỗi khi cần nghe điện thoại, nghe xong bật lên lại là hai máy khỏi đụng nhau', 'Tell him to switch off the pacemaker for each phone call and turn it on again after, so they never clash'), q('Tim ông đang nhờ máy nào giữ nhịp?', 'Which device keeps his heart in rhythm?')],
              [q('Không sao, máy nào chẳng vậy', 'No matter, all phones do that'), q('Có phải điện thoại nào cũng có nam châm mạnh sát lưng không?', 'Do all phones have strong magnets at the back?')],
              [q('Dán băng keo lên nam châm', 'Put tape over the magnets'), q('Băng keo có cản được từ trường không?', 'Does tape stop a magnetic field?')]
            ],
            q('Ông vẫn dùng điện thoại được. Ông thấy choáng, hồi hộp hay muốn ngất thì đưa máy ra xa và gọi 115.', 'He can still use a phone. If he feels faint, dizzy or his heart races, move the phone away and call 115.'),
            { svg: figA1, alt: q('Trái tim có máy tạo nhịp.', 'A heart with a pacemaker.') }),
          mc('p12wc-a2', 'connect',
            q('Hai người đứng trên một tấm bạt nhún. Một người nhún, người kia bị nảy theo dù không ai chạm ai. Đứng xa thì nảy yếu. Giống điều gì?', 'Two people stand on a trampoline. One bounces and the other bobs too, untouched. Further apart, the effect is weaker. What is this like?'),
            [
              [q('Đồng xu nóng lên', 'A coin getting hot'), q('Người thứ hai nảy lên hay nóng lên?', 'Does the second person bob or heat up?')],
              [q('Pin giữ điện', 'A battery holding charge'), q('Tấm bạt có giữ năng lượng tới hôm sau không?', 'Does the trampoline keep energy till tomorrow?')],
              [q('Vỏ nhựa cách điện', 'A plastic case insulating'), q('Ở đây có gì bị chặn lại không?', 'Is anything being blocked here?')],
              [q('Cuộn này làm từ trường dao động, cuộn kia có dòng theo', 'One coil shakes the field and the other gets a current'), q('Cái ở giữa truyền năng lượng đi.', 'What lies between passes the energy on.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tấm bạt là vật chất, phải chạm chân. Từ trường thì xuyên được cả chân không.', 'The picture breaks at one point: a trampoline is matter you must touch. A magnetic field crosses even empty space.'),
            { svg: figA2, alt: q('Hai người trên bạt nhún.', 'Two people on a trampoline.') }),
          {
            id: 'p12wc-a3', type: 'open', kind: 'explain',
            prompt: q('Em con sạc không dây rồi nhét cả đế lẫn máy dưới gối để vừa nằm vừa xem. Con nói gì với em?', 'Your little sibling charges wirelessly with pad and phone tucked under a pillow, to watch in bed. What do you tell them?'),
            figure: { svg: figA3, alt: q('Cái gối đang nóng.', 'A pillow getting hot.') },
            points: [
              q('Nói vì sao nóng: có phần điện hao thành nhiệt, gối lại ủ kín.', 'Say why it heats: some power is lost as heat and the pillow traps it.'),
              q('Nêu nguy hiểm: pin lithium quá nóng có thể phồng, cháy.', 'Name the danger: an overheated lithium battery can swell or catch fire.'),
              q('Chỉ cách làm: để trên mặt cứng, thoáng; thấy phồng, khét thì tránh xa và gọi người lớn.', 'Say what to do: hard, airy surface; if it swells or smells burnt, move away and call an adult.')
            ],
            model: q('Đừng nhét dưới gối em. Sạc kiểu này hao điện thành nhiệt, cái gối ủ lại làm pin nóng hoài. Pin nóng quá phồng lên, có khi cháy đó. Mình để nó lên bàn, tháo ốp dày ra cho thoáng, sáng dậy lấy. Lỡ thấy máy phồng hay có mùi khét thì đừng đụng, chạy ra gọi ba mẹ liền nha.', 'Please do not put it under the pillow. This way of charging wastes some power as heat, and a pillow keeps it in. A battery that gets too hot can swell or even burn. Put it on the desk with the thick case off and pick it up in the morning. If it ever swells or smells burnt, do not touch it; get Mum or Dad.'),
            explain: q('Sạc bằng cáp dưới gối cũng nguy hiểm y như vậy.', 'Charging by cable under a pillow is just as dangerous.')
          }
        ],
        mission: q('Nhà có đế sạc không dây thì kê từng xấp 5 tờ giấy giữa đế và máy. Đoán trước: bao nhiêu tờ thì ngừng sạc? Đo bề dày xấp giấy ấy. Không có đế thì hút kẹp giấy bằng nam châm qua xấp giấy. Đừng kê vật kim loại.', 'If you have a wireless pad, slip paper between pad and phone, 5 sheets at a time. Guess first: how many until it stops? Measure that stack. No pad? Pick up a paper clip with a magnet through the paper. Never put metal in between.')
      },
      review: {
        cards: [
          { id: 'p12wc-r1', front: q('Cái gì mang năng lượng qua khe?', 'What carries energy over the gap?'), back: q('Từ trường đổi chiều.', 'A reversing magnetic field.') },
          { id: 'p12wc-r2', front: q('Vì sao dòng một chiều không sạc không dây được?', 'Why does steady direct current fail?'), back: q('Từ thông không đổi thì không có điện áp.', 'Unchanging flux gives no voltage.') },
          { id: 'p12wc-r3', front: q('Đặt lệch thì sao?', 'What if it is off centre?'), back: q('Nhận ít điện, hao nhiều nhiệt.', 'Less power arrives, more turns to heat.') },
          { id: 'p12wc-r4', front: q('Đồng xu trên đế nóng vì đâu?', 'Why does a coin on a pad heat up?'), back: q('Dòng xoáy trong kim loại.', 'Eddy currents in the metal.') },
          { id: 'p12wc-r5', front: q('Trong máy, cái gì đổi thành dòng một chiều?', 'What makes it direct current in the phone?'), back: q('Mạch chỉnh lưu.', 'A rectifier.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
