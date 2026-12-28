/* Lesson: p12-metal-detector — Máy dò kim loại: từ trường biến thiên, dòng điện xoáy, cuộn thu (Vật lí 12, từ trường, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-metal-detector/coil-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', BR = '#fbbf24';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function oval(x, y, a, b, c, k, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (f || 'none') + '" stroke="' + c + '" stroke-width="' + (k || 4) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function keyy(x, y) { return oval(x, y, 9, 9, INK, 9) + oval(x, y, 9, 9, BR, 4) + path('M' + (x + 12) + ',' + y + ' H' + (x + 42) + ' M' + (x + 32) + ',' + y + ' V' + (y + 10) + ' M' + (x + 40) + ',' + y + ' V' + (y + 10), INK, 8) + path('M' + (x + 12) + ',' + y + ' H' + (x + 41) + ' M' + (x + 32) + ',' + y + ' V' + (y + 9) + ' M' + (x + 40) + ',' + y + ' V' + (y + 9), BR, 3.5); }
  function coil(x, y) { return oval(x, y, 34, 9, INK, 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(coil(100, 34) + keyy(84, 82) + path('M54,24 L44,16 M146,24 L156,16', OR, 4) + sep(178) + ques(289, 84), 126);

  /* learning part 1 */
  var figSend = centred(coil(100, 34) + path('M80,50 V100 M100,50 V106 M120,50 V100', BL, 3.5), 100);
  var figSwirl = centred(oval(100, 70, 42, 22, INK, 4, BR) + oval(100, 70, 28, 13, RD, 4) + oval(100, 70, 13, 5, RD, 3.5), 100);
  var figReply = centred(coil(100, 28) + path('M82,64 V46 M100,64 V46 M118,64 V46', RD, 3.5) + oval(100, 84, 36, 15, INK, 4, BR), 100);

  /* learning part 2 */
  var figKinds = centred(path('M60,96 V24 M60,60 H146', GY, 2.5) + path('M60,60 Q74,24 88,60 Q102,96 116,60 Q130,24 144,60', BL, 4) + path('M72,60 Q86,30 100,60 Q114,90 128,60 Q136,42 146,42', RD, 4), 97);
  var figFar = centred(coil(96, 24) + ball(72, 56, 9, BR) + ball(120, 100, 9, BR) + path('M72,38 V42 M120,38 V86', GY, 3), 104);
  var figFreq = centred(path('M56,36 Q78,12 100,36 Q122,60 144,36', BL, 4) + path('M56,88 Q61,66 67,88 Q72,110 78,88 Q83,66 89,88 Q94,110 100,88 Q105,66 111,88 Q116,110 122,88 Q127,66 133,88 Q138,110 144,88', OR, 3.5), 100);

  /* learning part 3 */
  var figGate = centred(path('M72,106 V20 H128 V106', INK, 7) + path('M72,40 H84 M72,64 H84 M72,88 H84', OR, 5) + ball(106, 48, 8, '#fcd9b6') + path('M106,57 V82 L98,102 M106,82 L114,102', INK, 4), 100);
  var figBelt = centred(path('M70,76 V26 H132 V76', INK, 6) + path('M56,92 H150', GY, 8) + rect(88, 62, 26, 22, '#fde68a', 4), 97);

  /* questions */
  var figC1 = card(coil(92, 34) + path('M66,72 H118', BL, 4) + keyy(72, 96) + sep(160) + ques(280, 84), 126);
  var figC2 = card(coil(100, 22) + path('M56,52 H146', '#a16207', 4) + ball(76, 66, 7, BR) + ball(126, 104, 7, BR) + sep(166) + ques(283, 84), 126);
  var figP1 = card(path('M72,36 V72 Q72,92 92,92 Q112,92 112,72 V36', INK, 18) + path('M72,38 V72 Q72,92 92,92 Q112,92 112,72 V38', RD, 11) + sep(150) + ques(275, 84), 126);
  var figP2 = card(coil(100, 28) + path('M56,68 Q67,56 78,68 Q89,80 100,68 Q111,56 122,68 Q133,80 144,68 M56,92 Q67,80 78,92 Q89,104 100,92 Q111,80 122,92 Q133,104 144,92', BL, 4) + sep(166) + ques(283, 84), 126);
  var figP3 = card(oval(78, 60, 18, 22, OR, 5) + path('M136,40 Q122,34 114,48 Q108,62 114,74 Q122,88 136,80', OR, 5) + sep(164) + ques(282, 84), 126);
  var figP4 = card(path('M62,62 Q66,26 74,62 Q78,98 84,62 Q88,26 96,62 Q100,98 106,62 Q110,26 118,62 Q122,98 128,62 Q132,26 140,62', INK, 4) + sep(164) + ques(282, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M56,62 Q67,28 78,62 Q89,96 100,62 Q111,28 122,62 Q133,96 144,62', BL, 5) + sep(166) + ques(283, 84), 126);
  var figA1 = card(path('M64,106 V22 H112 V106', INK, 7) + '<path d="M138,84 Q112,62 124,48 Q134,40 138,54 Q142,40 152,48 Q164,62 138,84 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + sep(178) + ques(289, 84), 126);
  var figA2 = card(ball(68, 60, 10, '#fcd9b6') + path('M88,46 Q96,60 88,74 M100,38 Q112,60 100,82', BL, 4) + '<path d="M128,18 H152 V106 H122 L132,84 L122,62 L134,40 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(path('M56,62 H146', '#a16207', 5) + coil(100, 34) + oval(100, 90, 26, 12, INK, 4, GY) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(coil(100, 28) + path('M82,64 V46 M100,64 V46 M118,64 V46', RD, 3.5) + oval(100, 84, 36, 15, INK, 4, BR), 100);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-metal-detector',
    version: 1,
    minutes: 45,
    summary: q('Cuộn dây có dòng đổi chiều tạo từ trường biến thiên. Kim loại ở gần sinh dòng xoáy; dòng xoáy tạo từ trường riêng, cuộn thu nhận được.', 'A coil with alternating current makes a changing field. Metal nearby gets eddy currents, whose own field reaches a receiving coil.'),
    terms: [q('cảm ứng điện từ', 'electromagnetic induction'), q('dòng điện xoáy', 'eddy current'), q('cuộn phát', 'sending coil'), q('cuộn thu', 'receiving coil')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoahoc_khampha_Officiall', verified: '2026-12-27', title: q('Nguyên lý hoạt động của máy dò kim loại', 'How a metal detector works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nKuiDkEoMIg' },
      { kind: 'video', lang: 'en', source: 'History of Simple Things', verified: '2026-12-27', title: q('Máy dò kim loại hoạt động thế nào? (tiếng Anh)', 'How do metal detectors work?'), url: 'https://www.youtube.com/watch?v=vnF3fYVxS_w' }
    ],
    steps: {
      hook: {
        scenario: q('Nhân viên an ninh đưa cây gậy qua túi áo con. Gậy không chạm vào, vậy mà bíp đúng chỗ chìa khoá bằng đồng thau.', 'A guard passes a wand over your pocket. It never touches you, yet it beeps right at your brass key.'),
        prompt: q('Gậy biết nhờ đâu?', 'How does the wand know?'),
        figure: { svg: figHook, alt: q('Cây gậy trên chìa khoá.', 'A wand above a key.') },
        options: [
          { text: q('Gậy có nam châm hút chìa khoá', 'A magnet in it pulls the key') },
          { text: q('Gậy có camera nhìn xuyên vải', 'A camera sees through cloth') },
          { text: q('Chìa khoá tự tạo từ trường đáp lại', 'The key answers with a field of its own') }
        ],
        answer: 2,
        reveal: q('Chìa khoá đáp lại. Gậy làm từ trường đổi liên tục. Từ trường ấy khuấy lên dòng điện xoáy trong đồng thau. Dòng xoáy lại tạo ra từ trường riêng, và gậy nghe được. Nam châm thì không hút nổi đồng thau.', 'The key answers. The wand makes a field that keeps changing. That stirs swirling currents in the brass. They make a field of their own, and the wand hears it. A magnet would not grab brass at all.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-metal-detector/coil-lab',
        tasks: [
          { id: 'p12md-t1', auto: true, text: q('Mở Kêu hay im. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Beep or silence. Get 4 cases right on the first guess.') },
          { id: 'p12md-t2', auto: true, text: q('Mở Nhìn bằng gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does it see with. Get 4 cases right on the first guess.') },
          { id: 'p12md-t3', auto: false, text: q('Cầm nam châm tủ lạnh thử chìa khoá, lon nước, muỗng, nồi. Món nào là kim loại mà nam châm không hút? Máy dò vẫn thấy món ấy. Kể rồi đánh dấu.', 'Try a fridge magnet on keys, a drink can, spoons and pots. Which metal things does it ignore? A detector would still see them. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Gọi và đáp', 'Call and reply'), items: [
              { svg: figSend, alt: q('Cuộn dây phát từ trường xuống dưới.', 'A coil sends a field downwards.'), text: q('**Cuộn phát** có dòng điện **đổi chiều** hàng nghìn lần mỗi giây. Quanh nó là **từ trường biến thiên**.', 'The **sending coil** carries a current that **reverses** thousands of times a second. Around it is a **changing field**.') },
              { svg: figSwirl, alt: q('Dòng điện quẩn vòng trong miếng kim loại.', 'Currents circling inside metal.'), text: q('Từ trường ấy xuyên qua kim loại, làm sinh ra **dòng điện xoáy** chạy vòng tròn bên trong.', 'That field passes through metal and stirs up **eddy currents** that run in circles inside.') },
              { svg: figReply, alt: q('Kim loại gửi từ trường ngược lên cuộn dây.', 'Metal sends a field back up to a coil.'), text: q('Dòng xoáy tạo **từ trường riêng**. **Cuộn thu** nhận được một điện áp rất nhỏ, máy liền **bíp**.', 'Eddy currents make **their own field**. The **receiving coil** picks up a tiny voltage, and it **beeps**.') }
          ] },
          { type: 'check', question: mc('p12md-c1', 'predict',
            q('Người ta thay nguồn của cuộn phát bằng cục pin, dòng điện chạy đều một chiều. Giữ yên cả gậy lẫn chìa khoá. Gậy ra sao?', 'Someone feeds the sending coil from a battery, a steady one-way current. Wand and key both stay still. What does the wand do?'),
            [
              [q('Kêu to hơn', 'It beeps louder'), q('Pin có làm từ trường đổi qua lại không?', 'Does a battery make the field swing back and forth?')],
              [q('Im, vì từ trường đứng yên thì chìa khoá không có dòng xoáy', 'Nothing: a field that stands still stirs no eddy current'), q('Cảm ứng cần sự thay đổi.', 'Induction needs change.'), true],
              [q('Vẫn kêu như cũ', 'It beeps as before'), q('Cái gì sinh ra dòng xoáy, từ trường hay từ trường thay đổi?', 'What makes eddy currents: a field, or a changing field?')],
              [q('Nổ tung, vì dòng một chiều dồn hết điện vào chìa khoá mà không có đường nào quay về lại cục pin được', 'It blows up, since a one-way current piles all its charge into the key with no path back to the battery'), q('Chìa khoá có nối dây với pin không?', 'Is the key wired to the battery?')]
            ],
            q('Muốn dùng pin, máy thật có mạch đổi dòng của pin thành dòng đổi chiều hoặc từng xung ngắn.', 'Real battery detectors have a circuit that turns the current into an alternating one, or into short pulses.'),
            { svg: figC1, alt: q('Dòng thẳng đều vào cuộn dây trên chìa khoá.', 'A steady current into a coil above a key.') }) },
          { type: 'chain', title: q('Kim loại nào, sâu bao nhiêu', 'Which metal, how deep'), items: [
              { svg: figKinds, alt: q('Hai sóng lệch nhau một chút.', 'Two waves slightly out of step.'), text: q('Tiếng đáp về **trễ** một chút. Độ trễ khác nhau giữa **sắt**, **nhôm** và **bạc**, nên máy đoán được loại.', 'The reply comes back slightly **late**. The lag differs for **iron**, **aluminium** and **silver**, so the machine can guess the kind.') },
              { svg: figFar, alt: q('Một vật gần, một vật xa cuộn dây.', 'One object near the coil, one far.'), text: q('Với vật nhỏ, xa **gấp đôi** thì tín hiệu yếu đi chừng **64 lần**. Vì thế gậy phải đưa sát người.', 'For a small object, **twice** as far means a signal about **64 times** weaker. So the wand is held close.') },
              { svg: figFreq, alt: q('Sóng chậm và sóng nhanh.', 'A slow wave and a fast one.'), text: q('**Tần số thấp** xuống đất sâu hơn. **Tần số cao** dễ bắt được vật nhỏ xíu.', '**Low frequency** reaches deeper into the ground. **High frequency** is better at catching tiny things.') }
          ] },
          { type: 'check', question: mc('p12md-c2', 'explain',
            q('Máy dò thấy vật ở nông, nhưng vật chôn sâu gấp ba thì chịu. Tăng công suất phát gấp đôi cũng không ăn thua. Vì sao?', 'A detector finds a shallow object but misses one three times as deep. Doubling its power hardly helps. Why?'),
            [
              [q('Vì đất chặn hết từ trường', 'Soil blocks all magnetic fields'), q('Vật ở nông cũng nằm dưới đất, sao máy vẫn thấy?', 'The shallow one is under soil too. Why was it found?')],
              [q('Vì vật sâu hết kim loại', 'The deep one has run out of metal'), q('Kim loại có mất đi khi chôn sâu không?', 'Does metal vanish with depth?')],
              [q('Từ trường yếu dần cả lượt đi lẫn lượt về, nên xa ra là tụt rất nhiều', 'The field fades both on the way out and on the way back, so distance costs a lot'), q('Hai lượt yếu nhân với nhau.', 'Two losses multiply.'), true],
              [q('Vì máy chỉ kêu khi người cầm máy mỏi tay, mà vật sâu thì phải đứng lâu hơn mới đủ mỏi', 'Since the machine beeps when its holder gets tired, and a deep object needs a much longer wait before that'), q('Máy có đo được độ mỏi tay không?', 'Can the machine measure tired arms?')]
            ],
            q('Với vật nhỏ, xa gấp ba thì tín hiệu còn chừng một phần 729. Gấp đôi công suất chẳng bù nổi.', 'For a small object, three times as far leaves about 1 part in 729 of the signal. Doubling the power cannot make up for that.'),
            { svg: figC2, alt: q('Một vật nông, một vật sâu.', 'One shallow object, one deep.') }) },
          { type: 'chain', title: q('Máy dò quanh ta', 'Detectors around us'), items: [
              { svg: figGate, alt: q('Người đi qua cổng có nhiều cuộn dây.', 'A person in a gate with several coils.'), text: q('**Cổng an ninh** có nhiều cuộn dây xếp từ thấp lên cao, nên biết kim loại ở **ngang chân** hay **ngang ngực**.', 'A **security gate** has coils stacked from low to high, so it knows if the metal is at **foot** or **chest** height.') },
              { svg: figBelt, alt: q('Ổ bánh đi qua khung dò.', 'A loaf passing through a frame.'), text: q('Nhà máy bánh cho từng gói chạy qua **khung dò**, để loại gói lỡ lẫn **mảnh kim loại**.', 'A bakery runs each pack through a **detector frame** and throws out any with **bits of metal**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể một cuộn phát, một cuộn thu. Có máy dùng chung một cuộn: phát một xung, tắt, rồi nghe.', 'We describe one coil that sends and one that listens. Some machines use a single coil: pulse, stop, then listen.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ở đây cái gì đang thay đổi, và dòng điện có chạy vòng được không?', 'Ask: what is changing here, and can a current run in a circle?') },
        keyPoints: [
          { svg: figSend, alt: q('Gọi.', 'The call.'), text: q('Từ trường phải đổi thì mới gọi được kim loại.', 'The field must change to call the metal.') },
          { svg: figSwirl, alt: q('Đáp.', 'The reply.'), text: q('Vật dẫn điện đáp lại bằng dòng xoáy.', 'Conductors reply with eddy currents.') },
          { svg: figFar, alt: q('Khoảng cách.', 'Distance.'), text: q('Xa thêm chút, tiếng đáp yếu hẳn.', 'A bit farther, a far weaker reply.') }
        ],
        links: [
          { lesson: 'p12-induction', note: q('Con đã biết từ thông đổi thì có suất điện động. Ở đây hiện tượng ấy xảy ra hai lần: trong vật, rồi trong cuộn thu.', 'You know a changing flux gives an emf. Here it happens twice: in the object, then in the receiving coil.') },
          { lesson: 'p12-wireless', note: q('Con đã biết sạc không dây chuyền năng lượng giữa hai cuộn. Máy dò dùng cùng cách, nhưng chỉ để nghe ngóng.', 'You know wireless charging passes energy between coils. A detector uses the same idea just to listen.') }
        ]
      },
      practice: {
        questions: [
          mc('p12md-p1', 'find-error',
            q('Bạn nói: “Máy dò là một nam châm mạnh. Thứ gì nam châm không hút thì nó không thấy.” Nhầm ở đâu?', 'A friend says, “A detector is a strong magnet. If a magnet will not grab it, the detector cannot see it.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thử nghĩ tới lon nhôm đi qua cổng.', 'Picture an aluminium can going through the gate.')],
              [q('Phải nói là nam châm yếu', 'It should say a weak magnet'), q('Mạnh hay yếu có phải chuyện chính ở đây không?', 'Is strength the point here?')],
              [q('Máy dò chỉ thấy vàng, vì vàng là thứ quý nhất nên hãng nào cũng chế máy cho nó kêu với vàng trước tiên', 'Detectors see gold alone, since it is the most precious thing and every maker builds machines to beep at it first'), q('Máy có biết giá vàng không?', 'Does the machine know the price of gold?')],
              [q('Nó thấy mọi vật dẫn điện đủ lớn, kể cả đồng và nhôm', 'It sees any conductor that is big enough, copper and aluminium too'), q('Dòng xoáy đâu cần vật có từ tính.', 'Eddy currents do not need a magnetic material.'), true]
            ],
            q('Vì vậy gói đồ ăn bọc giấy nhôm cũng có thể làm cổng kêu.', 'So a snack wrapped in foil can set off the gate as well.'),
            { svg: figP1, alt: q('Một nam châm chữ U.', 'A horseshoe magnet.') }),
          mc('p12md-p2', 'what-if',
            q('Đem máy đang chạy tốt trên đồi cát khô xuống mép biển, cát ướt nước mặn. Chưa có kim loại nào. Máy có thể ra sao?', 'A detector works well on dry dunes. Now it goes to wet, salty sand at the waterline, with no metal about. What may it do?'),
            [
              [q('Hết pin ngay', 'Its battery dies at once'), q('Nước ở dưới cát có đụng tới pin không?', 'Does the water under the sand touch the battery?')],
              [q('Chạy êm hơn trước', 'It runs more quietly'), q('Nước mặn khác nước tinh khiết ở chỗ nào?', 'How does salt water differ from pure water?')],
              [q('Kêu lung tung, vì nước mặn cũng dẫn điện', 'It chatters, because salt water conducts too'), q('Ion trong nước mặn cũng chạy thành vòng.', 'Ions in salt water can swirl as well.'), true],
              [q('Hút hết cát lên thành cột, vì muối là một thứ nam châm tự nhiên có sẵn rất nhiều ở dưới biển', 'It lifts the sand into a column, as salt is a natural magnet found in huge amounts under the sea'), q('Nam châm có hút muối ăn không?', 'Does a magnet pick up table salt?')]
            ],
            q('Người dùng phải chỉnh máy cho nó bỏ qua phần đáp đều đều của nền cát.', 'The user has to tune the machine to ignore the steady reply of the ground.'),
            { svg: figP2, alt: q('Cuộn dây trên sóng nước.', 'A coil above waves.') }),
          mc('p12md-p3', 'explain',
            q('Hai vòng dây đồng to như nhau. Một vòng khép kín, một vòng bị cắt hở một khe. Vòng kín làm máy kêu to hơn nhiều. Vì sao?', 'Two copper loops are the same size. One is closed, the other cut with a gap. The closed one sets off a much louder beep. Why?'),
            [
              [q('Vòng hở nhẹ hơn', 'The cut one is lighter'), q('Khe cắt lấy đi bao nhiêu đồng?', 'How much copper does a gap remove?')],
              [q('Dòng điện chạy trọn được một vòng lớn khi vòng dây kín', 'Current can run right round the big loop when it is closed'), q('Vòng hở chỉ còn dòng quẩn nhỏ trong thân dây.', 'A cut loop has just tiny swirls inside the wire.'), true],
              [q('Vòng kín là nam châm', 'The closed one is a magnet'), q('Đồng có thành nam châm nhờ uốn tròn không?', 'Does bending copper make it a magnet?')],
              [q('Vòng hở bị nguội', 'The cut one is cold'), q('Nhiệt độ hai vòng có khác nhau không?', 'Is there any difference in temperature?')]
            ],
            q('Cũng vì vậy, một cục kim loại làm máy kêu to hơn cùng khối lượng ấy khi đã giũa thành bụi.', 'That is also why one lump beeps louder than the same mass filed into dust.'),
            { svg: figP3, alt: q('Một vòng kín, một vòng hở.', 'A closed loop and a cut loop.') }),
          {
            id: 'p12md-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cuộn thu có 120 vòng. Trong 0,5 ms, từ thông qua mỗi vòng đổi đều 3 µWb. Suất điện động trong cuộn là bao nhiêu milivôn? (1 µWb/ms = 1 mV)', 'A receiving coil has 120 turns. In 0.5 ms the flux through each turn changes steadily by 3 µWb. What is the emf in millivolts? (1 µWb/ms = 1 mV)'),
            figure: { svg: figP4, alt: q('Cuộn dây nhiều vòng.', 'A coil of many turns.') },
            answer: 720, tolerance: 0, unit: q('mV', 'mV'),
            commonErrors: [
              { value: 6, feedback: q('Đó mới là một vòng. Cả cuộn có bao nhiêu vòng nối tiếp?', 'That is one turn. How many turns are in series?') },
              { value: 180, feedback: q('Con nhân với thời gian. Đổi càng nhanh thì suất điện động lớn hay nhỏ?', 'You multiplied by time. Does a faster change give more or less emf?') }
            ],
            wrongFeedback: q('Tính cho một vòng trước, rồi mới nhân số vòng.', 'Work out one turn first, then multiply by the turns.'),
            hint: q('Mỗi vòng: từ thông đổi chia cho thời gian.', 'Per turn: change in flux divided by time.'),
            explain: q('Quấn nhiều vòng là cách rẻ nhất để nghe được tiếng đáp yếu.', 'More turns are the cheapest way to hear a faint reply.')
          },
          {
            id: 'p12md-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc bật gậy tới tiếng bíp: xếp thứ tự.', 'From switching on to the beep: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dòng đổi chiều chạy trong cuộn phát', 'Alternating current runs in the sending coil') },
              { text: q('Từ trường qua chìa khoá đổi liên tục', 'The field through the key keeps changing') },
              { text: q('Dòng xoáy chạy trong chìa khoá', 'Eddy currents swirl in the key') },
              { text: q('Cuộn thu nhận từ trường của dòng xoáy, máy bíp', 'The receiving coil picks up their field and it beeps') }
            ],
            wrongFeedback: q('Kim loại chỉ đáp sau khi có thứ gì gọi nó.', 'Metal replies after something calls it.'),
            hint: q('Gọi, tới nơi, đáp, nghe.', 'Call, arrive, reply, listen.'),
            explain: q('Cả chuỗi này lặp lại hàng nghìn lần mỗi giây.', 'The whole chain repeats thousands of times a second.')
          },
          mc('p12md-p6', 'compute',
            q('Dòng điện trong cuộn phát có tần số 8 kHz. Một chu kì dài bao nhiêu micrô giây?', 'The current in the sending coil has a frequency of 8 kHz. How many microseconds is one cycle?'),
            [
              [q('125 µs', '125 µs'), q('1 chia 8000, đổi ra micrô giây.', '1 over 8000, turned into microseconds.'), true],
              [q('8000 µs', '8000 µs'), q('Đó là số chu kì trong một giây, chưa phải độ dài một chu kì.', 'That is the count of cycles in a second, not the length of one.')],
              [q('1250 µs', '1250 µs'), q('Lệch một hàng. Một giây có bao nhiêu micrô giây?', 'One place out. How many microseconds are in a second?')],
              [q('8 µs', '8 µs'), q('Con chép số của tần số. Tần số lớn hơn thì chu kì dài hay ngắn hơn?', 'You copied the frequency. Does a higher one mean a longer or shorter cycle?')]
            ],
            q('Tai người nghe được 8 kHz, nhưng đây là từ trường nên tai không nghe thấy gì.', 'Ears can hear 8 kHz, but this is a magnetic field, so there is nothing to hear.'),
            { svg: figP6, alt: q('Sóng của dòng điện.', 'The wave of a current.') })
        ]
      },
      apply: {
        intro: q('Cổng sân bay với máy tim, tiếng vọng trong hang, và tiếng bíp ở bãi đất hoang.', 'An airport gate and a pacemaker, an echo in a cave, and a beep on waste ground.'),
        questions: [
          mc('p12md-a1', 'real-world',
            q('Ông con mang máy tạo nhịp tim. Tới sân bay, cả nhà xếp hàng qua cổng dò. Con nhắc ông điều gì?', 'Your grandfather has a pacemaker. At the airport the family queues for the metal gate. What do you remind him to do?'),
            [
              [q('Báo nhân viên trước, đưa thẻ thiết bị và xin kiểm tra cách khác', 'Tell the staff first, show his device card and ask for another kind of check'), q('Máy có vỏ kim loại và mạch điện nhạy.', 'It has a metal case and a sensitive circuit.'), true],
              [q('Đứng thật lâu trong cổng, để máy có đủ thời gian làm quen rồi sau này đi đâu cũng không bị kêu nữa', 'Stand in the gate for a long while, so that it gets used to him and will never beep at him anywhere again'), q('Đứng lâu trong từ trường có tốt cho máy tim không?', 'Is a long stay in the field good for a pacemaker?')],
              [q('Tháo máy ra', 'Take it out'), q('Máy tạo nhịp nằm ở đâu trong người?', 'Where in the body does it sit?')],
              [q('Giấu đi cho nhanh', 'Hide it to save time'), q('Cổng kêu rồi thì ai phải giải thích?', 'Once it beeps, who has to explain?')]
            ],
            q('Đi qua nhanh thường không sao, nhưng đừng đứng nán hay dựa vào cổng. Hỏi thêm bác sĩ trước chuyến đi.', 'A quick pass is usually harmless, but do not linger or lean on the gate. Ask the doctor before the trip.'),
            { svg: figA1, alt: q('Cổng dò và trái tim.', 'A gate and a heart.') }),
          mc('p12md-a2', 'connect',
            q('Trong hang tối, con hô một tiếng rồi lắng nghe. Có tiếng vọng thì biết phía trước có vách đá. Giống điều gì trong bài?', 'In a dark cave you shout, then listen. An echo tells you there is a rock wall ahead. What in the lesson is this like?'),
            [
              [q('Nước mặn dẫn điện', 'Salt water conducts'), q('Trong hang có ai cần dẫn điện không?', 'Does anything in the cave need to conduct?')],
              [q('Bạc dẫn điện tốt hơn sắt', 'Silver conducts better than iron'), q('Ví dụ có so hai vật liệu không?', 'Does the story compare two materials?')],
              [q('Cuộn nhiều vòng nghe rõ hơn', 'More turns hear better'), q('Có thêm cái tai nào không?', 'Are there extra ears?')],
              [q('Cuộn dây phát đi rồi chờ xem có gì đáp lại', 'A coil sends something out, then waits to see if anything answers'), q('Không cần nhìn, không cần chạm.', 'No need to see or touch.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vách đá dội lại chính tiếng con. Kim loại thì tự tạo ra từ trường mới của nó.', 'The picture breaks at one point: the wall returns your own voice. The metal makes a new field of its own.'),
            { svg: figA2, alt: q('Tiếng hô và vách đá.', 'A shout and a rock wall.') }),
          {
            id: 'p12md-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn rủ con mang máy dò ra bãi đất hoang tìm sắt vụn bán. Máy kêu, bạn định đào lên. Con nói gì?', 'A friend takes you and a detector to waste ground to find scrap to sell. It beeps, and your friend starts to dig. What do you say?'),
            figure: { svg: figA3, alt: q('Máy dò kêu trên mặt đất.', 'A detector beeping above the ground.') },
            points: [
              q('Nói máy không biết gì: đồng xu hay bom mìn cũ đều kêu.', 'What a beep hides: a coin and an old bomb both set it off.'),
              q('Dừng lại: không đào, không gõ, không nhặt, không ném.', 'Stop: do not dig, knock, pick up or throw anything.'),
              q('Theo lối cũ đi ra, nhớ chỗ, báo người lớn và công an 113.', 'Leave the way you came, note the place, tell adults and call 113.')
            ],
            model: q('Dừng lại, đừng đào! Máy kêu chỉ cho biết dưới đó có kim loại, nó không phân biệt được miếng sắt với bom mìn cũ. Đừng gõ hay nhặt gì hết. Mình đi ra đúng lối lúc vào, nhớ chỗ này rồi báo ba mẹ và công an 113. Người có nghề sẽ tới xử lí.', 'Stop, do not dig! A beep just says there is metal below. It cannot tell scrap from an old bomb. Do not knock or pick up anything. Let us walk out the way we came, remember the spot, then tell our parents and call 113. Trained people will deal with it.'),
            explain: q('Bom mìn nằm dưới đất mấy chục năm vẫn có thể nổ. Nhiều người đi tìm sắt vụn đã chết hoặc bị thương vì chúng.', 'Old bombs can still explode after decades in the ground. Many scrap collectors have been killed or hurt by them.')
          }
        ],
        mission: q('Đoán trước: từ đầu tới chân con đang mang mấy món kim loại? Rồi lục thử: khoá kéo, cúc áo, kẹp tóc, gọng kính, khoá giày. Món nào to và khép kín nhất, dễ làm cổng kêu nhất?', 'Guess first: how many metal things are on you from head to toe? Then check: zips, buttons, hair clips, glasses, shoe buckles. Which is the biggest closed piece, most likely to set off a gate?')
      },
      review: {
        cards: [
          { id: 'p12md-r1', front: q('Máy dò cần từ trường kiểu gì?', 'What kind of field does a detector need?'), back: q('Từ trường thay đổi liên tục.', 'One that keeps changing.') },
          { id: 'p12md-r2', front: q('Trong kim loại sinh ra gì?', 'What appears in the metal?'), back: q('Dòng điện xoáy.', 'Eddy currents.') },
          { id: 'p12md-r3', front: q('Cuộn thu nhận gì?', 'What does the receiving coil pick up?'), back: q('Từ trường của dòng xoáy.', 'The field of the eddy currents.') },
          { id: 'p12md-r4', front: q('Máy có thấy nhôm không?', 'Can it see aluminium?'), back: q('Có, vì nhôm dẫn điện.', 'Yes, because aluminium conducts.') },
          { id: 'p12md-r5', front: q('Nghi có bom mìn thì làm gì?', 'What if it may be an old bomb?'), back: q('Không đụng vào, đi ra lối cũ, báo 113.', 'Do not touch, leave the way you came, call 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
