/* Lesson: p11-thermocouple — Cặp nhiệt điện: suất điện động nhiệt điện, van an toàn bếp gas (Vật lí 11, dòng điện, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-thermocouple/flame-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', CU = '#c2410c', ST = '#64748b', YE = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 24) + ' Q' + (x + 18) + ',' + (y - 4) + ' ' + (x + 13) + ',' + (y + 8) + ' Q' + (x + 8) + ',' + (y + 18) + ' ' + x + ',' + (y + 18) + ' Q' + (x - 8) + ',' + (y + 18) + ' ' + (x - 13) + ',' + (y + 8) + ' Q' + (x - 18) + ',' + (y - 4) + ' ' + x + ',' + (y - 24) + ' Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>'; }
  function pair(x, y) { return path('M' + x + ',' + y + ' L' + (x + 56) + ',' + (y - 18), CU, 5) + path('M' + x + ',' + y + ' L' + (x + 56) + ',' + (y + 18), ST, 5) + ball(x, y, 6, RD); }
  function meter(x, y) { return ball(x, y, 15, '#fff') + path('M' + x + ',' + (y + 6) + ' L' + (x + 7) + ',' + (y - 7), RD, 3); }
  function horse(x, y) { return path('M' + (x - 16) + ',' + (y + 22) + ' V' + (y - 4) + ' Q' + (x - 16) + ',' + (y - 20) + ' ' + x + ',' + (y - 20) + ' Q' + (x + 16) + ',' + (y - 20) + ' ' + (x + 16) + ',' + (y - 4) + ' V' + (y + 22), RD, 9); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(60, 78, 82, 14, GY, 4) + flame(84, 56) + path('M108,42 Q122,34 136,42 M112,56 Q126,48 140,56', BL, 3) + sep(162) + ques(281, 84), 126);

  /* learning part 1 */
  var figBar = centred(rect(62, 56, 84, 16, '#fed7aa', 3) + ball(74, 64, 4, BL) + ball(112, 64, 4, BL) + ball(124, 64, 4, BL) + ball(136, 64, 4, BL) + path('M80,42 H122 M114,35 L122,42 L114,49', BL, 3), 96);
  var figTwo = centred(flame(70, 60) + pair(76, 60) + path('M136,42 V48 M136,72 V78', INK, 3) + meter(144, 60), 93);
  var figName = centred(path('M62,32 V92 H148', INK, 3) + path('M64,90 L142,40', RD, 4), 95);

  /* learning part 2 */
  var figFlame = centred(rect(58, 82, 60, 12, GY, 3) + flame(88, 58) + path('M116,62 H146', CU, 7) + ball(112, 62, 5, RD), 97);
  var figMagnet = centred(horse(98, 54) + rect(74, 80, 48, 12, GN, 2), 102);
  var figClose = centred(path('M66,30 L82,38 L66,46 L82,54 L66,62', ST, 4) + rect(60, 66, 30, 26, RD, 2) + path('M106,78 H136 M128,71 L136,78 L128,85', BL, 4) + path('M112,64 L132,92', RD, 5), 102);

  /* learning part 3 */
  var figFurnace = centred(rect(58, 36, 56, 56, '#fdba74', 4) + rect(70, 50, 32, 28, '#ef4444', 2) + path('M146,64 H92', CU, 6) + ball(88, 64, 5, RD), 97);
  var figPeltier = centred(rect(62, 34, 78, 16, '#93c5fd', 2) + rect(62, 78, 78, 16, '#fca5a5', 2) + rect(74, 50, 14, 28, '#e2e8f0', 1) + rect(94, 50, 14, 28, '#94a3b8', 1) + rect(114, 50, 14, 28, '#e2e8f0', 1), 99);

  /* questions */
  var figC1 = card(flame(70, 60) + path('M76,60 L132,42 M76,60 L132,78', CU, 5) + ball(76, 60, 6, RD) + meter(144, 60) + sep(178) + ques(289, 84), 126);
  var figC2 = card(ball(104, 74, 20, GY) + path('M104,74 V58', INK, 4) + path('M104,24 V46 M96,38 L104,46 L112,38', RD, 4) + sep(148) + ques(274, 84), 126);
  var figP1 = card(pair(72, 62) + path('M134,34 Q146,40 142,50 M134,90 Q146,84 142,74', GY, 3) + sep(168) + ques(284, 84), 126);
  var figP2 = card(flame(80, 60) + path('M116,62 H146', CU, 7) + '<path d="M106,62 Q104,48 118,50 Q130,48 130,62 Q130,76 118,74 Q104,76 106,62 Z" fill="#78350f" stroke="' + INK + '" stroke-width="2.5"/>' + sep(166) + ques(283, 84), 126);
  var figP3 = card(rect(84, 50, 26, 26, GY, 3) + '<path d="M84,44 Q97,28 110,44 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M110,64 H146 M84,64 H64', INK, 4) + ball(64, 36, 2, YE) + ball(142, 40, 2, YE) + ball(130, 88, 2, YE) + sep(166) + ques(283, 84), 126);
  var figP4 = card(pair(66, 62) + meter(138, 62) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M58,82 L70,44 M82,82 L94,44 M106,82 L118,44', CU, 5) + path('M70,44 L82,82 M94,44 L106,82 M118,44 L130,82', ST, 5) + sep(152) + ques(276, 84), 126);
  var figA1 = card(rect(66, 46, 34, 48, '#f59e0b', 8) + rect(76, 34, 14, 12, GY, 2) + path('M108,44 Q118,36 126,44 Q136,52 146,44 M108,60 Q118,52 126,60 Q136,68 146,60', GN, 4) + sep(168) + ques(284, 84), 126);
  var figA2 = card('<path d="M74,80 Q80,74 80,58 Q80,38 98,38 Q116,38 116,58 Q116,74 122,80 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>' + ball(98, 88, 5, INK) + sep(146) + ques(273, 84), 126);
  var figA3 = card(rect(60, 78, 76, 14, GY, 4) + flame(86, 56) + path('M112,40 L138,66 M138,40 L112,66', RD, 5) + sep(160) + ques(280, 84), 126);
  var figSummary = centred(flame(70, 60) + pair(76, 60) + path('M136,42 V48 M136,72 V78', INK, 3) + meter(144, 60), 93);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-thermocouple',
    version: 1,
    minutes: 45,
    summary: q('Hai kim loại khác nhau, một đầu nóng một đầu lạnh thì sinh ra suất điện động nhỏ. Bếp gas dùng nó để giữ van; lửa tắt là van đóng.', 'Two unlike metals with one end hot and one cold give a small e.m.f. A gas stove uses it to hold a valve; no flame, and it shuts.'),
    terms: [q('cặp nhiệt điện', 'thermocouple'), q('suất điện động', 'electromotive force'), q('nam châm điện', 'electromagnet'), q('van gas', 'gas valve')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cường TO THE MOON', verified: '2026-12-27', title: q('Cảm biến ngắt gas tự động của bếp là gì?', 'What is a stove’s automatic gas cut-off? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fMemQNFCWgA' },
      { kind: 'video', lang: 'en', source: 'LiveZero', verified: '2026-12-27', title: q('Cặp nhiệt điện hoạt động ra sao? (tiếng Anh)', 'How a thermocouple works'), url: 'https://www.youtube.com/watch?v=yA9lITMB09s' }
    ],
    steps: {
      hook: {
        scenario: q('Bếp gas đang cháy, gió lùa tắt lửa. Một lúc sau nghe “tách”: van gas tự đóng. Cái van ấy không cần pin, cũng không cắm điện.', 'A gas stove is burning when a gust blows it out. A little later, “click”: the gas valve shuts itself. That valve has no battery and no plug.'),
        prompt: q('Cái gì cho nó biết lửa đã tắt?', 'What tells it the flame is gone?'),
        figure: { svg: figHook, alt: q('Lửa bếp gặp gió.', 'A stove flame in the wind.') },
        options: [
          { text: q('Một mũi ngửi mùi gas', 'A nose that smells gas') },
          { text: q('Tiếng gió thổi vào bếp', 'The sound of the wind') },
          { text: q('Mẩu kim loại nóng thì sinh điện', 'Metal that makes voltage when hot') }
        ],
        answer: 2,
        reveal: q('Trong lửa có đầu dò ghép từ hai kim loại khác nhau. Còn nóng thì nó sinh chút điện, nuôi nam châm giữ van mở. Lửa tắt, nó nguội, hết điện, lò xo đóng van.', 'In the flame sits a probe made of two unlike metals. While hot it makes a little voltage, feeding a magnet that holds the valve open. No flame, it cools, the voltage goes and a spring shuts the valve.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-thermocouple/flame-lab',
        tasks: [
          { id: 'p11th-t1', auto: true, text: q('Mở Vôn kế chỉ gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the meter shows. Get 4 cases right on the first guess.') },
          { id: 'p11th-t2', auto: true, text: q('Mở Van gas thế nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How is the gas valve. Get 4 cases right on the first guess.') },
          { id: 'p11th-t3', auto: false, text: q('Khi bếp nguội hẳn, cùng người lớn nhìn quanh họng lửa. Có cây kim loại nhỏ nào chĩa vào chỗ lửa không? Đó có thể là đầu dò. Vẽ lại rồi đánh dấu.', 'With the stove fully cold, look round the burner with an adult. Is there a small metal rod pointing at the flame? It may be the probe. Draw it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nóng một đầu, có điện', 'Heat one end, get voltage'), items: [
              { svg: figBar, alt: q('Electron dồn về đầu lạnh.', 'Electrons drift to the cold end.'), text: q('Nung một đầu thanh kim loại: electron ở **đầu nóng** chạy mạnh hơn và **dồn về đầu lạnh**.', 'Heat one end of a metal bar: electrons at the **hot end** move faster and **drift to the cold end**.') },
              { svg: figTwo, alt: q('Hai dây hàn chung một đầu.', 'Two wires joined at one end.'), text: q('**Hai kim loại khác nhau** dồn electron **không bằng nhau**. Hàn chung đầu nóng, giữa hai đầu lạnh có **điện áp**.', '**Unlike metals** do this **unequally**. Join their hot ends and a **voltage** appears between the cold ends.') },
              { svg: figName, alt: q('Chênh càng nhiều, điện áp càng cao.', 'A bigger gap, a higher voltage.'), text: q('Cặp dây ấy là **cặp nhiệt điện**. **Chênh lệch nhiệt độ** càng lớn, **suất điện động** càng lớn.', 'Such a pair is a **thermocouple**. A larger **temperature difference** gives a larger **e.m.f.**') }
          ] },
          { type: 'check', question: mc('p11th-c1', 'predict',
            q('Làm một cặp dây mà cả hai sợi đều là đồng giống hệt nhau. Hơ nóng mối hàn. Vôn kế ở hai đầu lạnh chỉ gì?', 'Make a pair in which both wires are identical copper. Heat the joint. What does a voltmeter across the cold ends show?'),
            [
              [q('Số lớn nhất, vì đồng dẫn điện tốt', 'The highest reading, as copper conducts well'), q('Dẫn điện tốt có tạo ra khác biệt giữa hai sợi không?', 'Does good conduction make the two wires differ?')],
              [q('Số 0: hai sợi đẩy electron như nhau nên huề', '0: both wires push electrons alike, so it cancels'), q('Phải có hai chất khác nhau mới lệch.', 'You need two unlike metals to get a gap.'), true],
              [q('Vôn kế cháy', 'The meter burns out'), q('Đầu nào đang nóng, vôn kế ở đầu nào?', 'Which end is hot, and where is the meter?')],
              [q('Số chạy lên mãi không ngừng, vì electron của hai sợi cứ thi nhau chạy vòng quanh mà không bao giờ biết mệt', 'It climbs without end, because electrons in the two wires race each other round and round and never tire out'), q('Nếu vậy có phải là lấy được điện từ hư không?', 'Would that not be energy from nothing?')]
            ],
            q('Vì vậy hai sợi của cặp nhiệt điện luôn khác chất. Thợ còn sơn màu vỏ dây để khỏi lộn.', 'So a thermocouple always joins unlike metals. Makers colour the sheaths to stop mix-ups.'),
            { svg: figC1, alt: q('Hai sợi cùng loại trên lửa.', 'Two wires of one kind over a flame.') }) },
          { type: 'chain', title: q('Người gác ngọn lửa', 'Guard of the flame'), items: [
              { svg: figFlame, alt: q('Đầu dò nằm trong lửa.', 'A probe in the flame.'), text: q('Đầu dò của bếp nằm **trong ngọn lửa**. Nó sinh chừng **vài chục mV**.', 'The stove’s probe sits **in the flame**. It makes **some tens of mV**.') },
              { svg: figMagnet, alt: q('Nam châm hút miếng sắt.', 'A magnet holding an iron plate.'), text: q('Dòng điện nhỏ ấy nuôi một **nam châm điện**. Nam châm **giữ van gas mở**.', 'That small current feeds an **electromagnet**, which **holds the gas valve open**.') },
              { svg: figClose, alt: q('Lò xo đẩy van đóng.', 'A spring shutting the valve.'), text: q('Lửa tắt, đầu dò **nguội**, dòng điện mất. **Lò xo** đẩy van **đóng lại**, gas ngưng.', 'The flame dies, the probe **cools** and the current goes. A **spring** pushes the valve **shut**.') }
          ] },
          { type: 'check', question: mc('p11th-c2', 'explain',
            q('Bếp loại này, bén lửa rồi vẫn phải nhấn giữ núm thêm vài giây. Thả sớm quá thì lửa tắt. Vì sao?', 'On this kind of stove you keep the knob pressed for a few seconds after it lights. Let go too soon and it goes out. Why?'),
            [
              [q('Để gas chảy đầy phòng', 'So gas fills the room'), q('Có ai muốn gas đầy phòng không?', 'Would anyone want that?')],
              [q('Để núm bớt cứng', 'So the knob loosens'), q('Cái gì cần thời gian ở đây?', 'What needs time here?')],
              [q('Đầu dò chưa đủ nóng, nam châm chưa giữ nổi van', 'The probe is not hot enough yet, so the magnet cannot hold'), q('Tay mình giữ hộ trong mấy giây ấy.', 'Your hand does its job for those seconds.'), true],
              [q('Vì hãng muốn người nấu đứng gần bếp lâu hơn cho quen, chứ bên trong thì không có bộ phận nào chờ cả', 'Because the maker wants cooks to stand near and get used to it, though nothing inside is waiting for anything'), q('Vậy sao thả sớm thì lửa tắt thật?', 'Then why does it really go out?')]
            ],
            q('Giữ đủ rồi mà thả ra vẫn tắt thì đầu dò dơ, lệch hoặc đã hỏng.', 'If it still dies after a proper hold, the probe is dirty, bent or broken.'),
            { svg: figC2, alt: q('Ngón tay nhấn núm bếp.', 'A finger pressing a stove knob.') }) },
          { type: 'chain', title: q('Đo chỗ nóng, làm chỗ lạnh', 'Measuring heat, making cold'), items: [
              { svg: figFurnace, alt: q('Đầu dò trong lò nung.', 'A probe in a furnace.'), text: q('Cặp nhiệt điện chịu được trên **1000 °C**. Người ta dùng nó đo **lò nung** và **động cơ**.', 'Thermocouples can stand over **1000 °C**. They measure **furnaces** and **engines**.') },
              { svg: figPeltier, alt: q('Một mặt lạnh, một mặt nóng.', 'One cold face, one hot face.'), text: q('Làm ngược lại cũng được: cho **dòng điện** chạy qua, một mặt **lạnh đi**, mặt kia **nóng lên**. Tủ mát mini chạy kiểu này.', 'It works backwards too: pass a **current** through and one face **cools** while the other **warms**. Mini coolers use this.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể theo electron. Thật ra ở một số kim loại, dấu của hiệu ứng lại ngược, nhưng cách dùng vẫn vậy.', 'We tell it with electrons drifting. In some metals the effect has the opposite sign, though it is used in the same way.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hai đầu chênh nhau bao nhiêu độ, và hai dây có khác chất không?', 'Ask: how far apart in temperature are the ends, and are the wires unlike?') },
        keyPoints: [
          { svg: figTwo, alt: q('Hai chất khác nhau.', 'Two unlike metals.'), text: q('Hai kim loại khác nhau, chênh nhiệt độ thì có điện áp.', 'Unlike metals plus a temperature gap give a voltage.') },
          { svg: figMagnet, alt: q('Giữ van.', 'Holding the valve.'), text: q('Chút điện ấy đủ cho nam châm giữ van.', 'That small voltage lets a magnet hold the valve.') },
          { svg: figClose, alt: q('Tự về chỗ an toàn.', 'Falls to safe.'), text: q('Lửa tắt thì mất điện, van tự đóng.', 'No flame, no current, and the valve shuts.') }
        ],
        links: [
          { lesson: 'p11-emf', note: q('Con đã biết suất điện động của nguồn điện. Cặp nhiệt điện cũng là một nguồn, chạy bằng nhiệt.', 'You know the e.m.f. of a source. A thermocouple is a source too, driven by heat.') },
          { lesson: 'p11-current', note: q('Con đã biết dòng điện là electron chạy có hướng. Ở đây chênh lệch nhiệt độ xô chúng đi.', 'You know current is electrons drifting one way. Here a temperature gap pushes them.') }
        ]
      },
      practice: {
        questions: [
          mc('p11th-p1', 'find-error',
            q('Bạn nói: “Cặp nhiệt điện cho biết ngay nhiệt độ của đầu nóng. Đầu kia để đâu cũng được.” Nhầm ở đâu?', 'A friend says, “A thermocouple tells you the hot end’s temperature directly. The other end can be anywhere.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Để cả hai đầu vào lò thì vôn kế chỉ gì?', 'What would it read with both ends in the furnace?')],
              [q('Phải nói là đầu lạnh', 'It should say the cold end'), q('Một đầu thôi thì có đủ không?', 'Is one end alone enough?')],
              [q('Nó đo cân nặng của ngọn lửa, rồi máy tự đổi từ gam sang độ C nhờ một bảng số in sẵn trên dây', 'It weighs the flame, and the machine then turns grams into °C using a table printed along the wire'), q('Vôn kế có cân được lửa không?', 'Can a voltmeter weigh a flame?')],
              [q('Nó chỉ cho độ chênh, nên phải biết đầu kia bao nhiêu độ', 'It gives just the difference, so you must know the other end'), q('Máy đo luôn có thêm một nhiệt kế nhỏ ở đầu lạnh.', 'Real meters carry a small thermometer at the cold end.'), true]
            ],
            q('Ngày trước, thợ cắm đầu lạnh vào nước đá đang tan để chắc chắn nó ở 0 °C.', 'People used to keep the cold end in melting ice, to be sure it sat at 0 °C.'),
            { svg: figP1, alt: q('Hai đầu dây để hở.', 'Two loose wire ends.') }),
          mc('p11th-p2', 'what-if',
            q('Dầu mỡ bám dày quanh đầu dò, che lửa khỏi nó. Khi bật bếp, chuyện gì dễ xảy ra?', 'Grease cakes thickly on the probe and shields it from the flame. What is likely when you light the stove?'),
            [
              [q('Lửa to hơn hẳn', 'A much bigger flame'), q('Đầu dò có điều chỉnh lửa to nhỏ không?', 'Does the probe control flame size?')],
              [q('Bếp nổ', 'The stove explodes'), q('Thiếu tín hiệu thì van này về phía nào?', 'With no signal, which way does the valve go?')],
              [q('Thả tay là tắt, vì điện sinh ra không đủ', 'It dies when you let go, for want of voltage'), q('Lớp mỡ giữ cho đầu dò nguội.', 'The grease keeps the probe cool.'), true],
              [q('Bếp vẫn chạy như mới, vì dầu mỡ là chất đốt nên sẽ cháy thay cho ngọn lửa và nuôi nam châm suốt đời', 'It runs like new, since grease is fuel and will burn in place of the flame and feed the magnet for ever'), q('Mỡ khô có dẫn nhiệt tốt như kim loại không?', 'Does caked grease pass heat as metal does?')]
            ],
            q('Lau đầu dò bằng khăn ẩm khi bếp đã nguội và khoá gas. Đừng bẻ cong nó.', 'Wipe the probe with a damp cloth once the stove is cold and the gas is off. Do not bend it.'),
            { svg: figP2, alt: q('Đầu dò bám mỡ.', 'A greasy probe.') }),
          mc('p11th-p3', 'explain',
            q('Tàu thăm dò bay ra xa hơn Sao Diêm Vương dùng khối chất phóng xạ toả nhiệt và nhiều cặp nhiệt điện. Sao không dùng pin mặt trời?', 'Probes that fly beyond Pluto carry a warm radioactive block and many thermocouples. Why not solar panels?'),
            [
              [q('Pin mặt trời xấu', 'Solar panels are ugly'), q('Kĩ sư chọn theo vẻ đẹp à?', 'Do engineers choose by looks?')],
              [q('Ở xa vậy nắng quá yếu, còn khối ấy nóng hàng chục năm', 'Sunlight is too weak out there, while the block stays warm for decades'), q('Bên ngoài lạnh cóng nên độ chênh rất lớn.', 'Space is bitterly cold, so the gap is huge.'), true],
              [q('Vì ngoài đó không có gió', 'There is no wind out there'), q('Pin mặt trời cần gió hay cần sáng?', 'Do solar panels need wind or light?')],
              [q('Vì ở xa Trái Đất thì electron trong pin mặt trời bị rơi hết ra ngoài do không còn trọng lực giữ chúng lại', 'Because far from Earth the electrons drop out of solar panels, as there is no gravity left to hold them in'), q('Trọng lực có phải thứ giữ electron trong dây không?', 'Is gravity what keeps electrons in a wire?')]
            ],
            q('Tàu Voyager phóng năm 1977 vẫn còn gửi tin về nhờ nguồn điện kiểu này.', 'The Voyager craft, launched in 1977, have kept calling home on this kind of power.'),
            { svg: figP3, alt: q('Tàu thăm dò trong không gian.', 'A probe in space.') }),
          {
            id: 'p11th-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cặp nhiệt điện cho 0,04 mV với mỗi độ chênh. Đầu nóng ở 775 °C, đầu lạnh ở 25 °C. Vôn kế chỉ bao nhiêu mV?', 'A thermocouple gives 0.04 mV for each degree of difference. The hot end is at 775 °C, the cold end at 25 °C. What does the meter read in mV?'),
            figure: { svg: figP4, alt: q('Cặp nhiệt điện và vôn kế.', 'A thermocouple and a voltmeter.') },
            answer: 30, tolerance: 0, unit: q('mV', 'mV'),
            commonErrors: [
              { value: 31, feedback: q('Con quên trừ nhiệt độ đầu lạnh.', 'You forgot to take off the cold end.') },
              { value: 32, feedback: q('Con cộng hai nhiệt độ. Ở đây cần độ chênh.', 'You added the temperatures. You need the difference.') }
            ],
            wrongFeedback: q('Hai đầu chênh nhau bao nhiêu độ?', 'How many degrees apart are the ends?'),
            hint: q('Chênh 750 độ. Lấy 750 nhân 0,04.', '750 degrees. Multiply 750 by 0.04.'),
            explain: q('Nhỏ hơn viên pin đồng hồ khoảng 50 lần. Vậy mà cuộn dây trong van đủ nhạy để dùng.', 'About 50 times less than a watch battery. Yet the coil in the valve is sensitive enough to use it.')
          },
          {
            id: 'p11th-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc bật tới lúc bếp tự cháy: xếp thứ tự.', 'From lighting to burning by itself: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhấn vặn núm, lửa bén', 'Press and turn the knob; it lights') },
              { text: q('Đầu dò nóng lên trong lửa', 'The probe heats up in the flame') },
              { text: q('Dòng điện nhỏ chạy qua cuộn dây nam châm', 'A small current runs through the magnet coil') },
              { text: q('Thả tay, van vẫn mở', 'Let go, and the valve stays open') }
            ],
            wrongFeedback: q('Có lửa trước rồi mới có điện.', 'Flame first, then electricity.'),
            hint: q('Bật, nóng, điện, thả.', 'Light, heat, current, release.'),
            explain: q('Khi lửa tắt, chuỗi này chạy ngược và van đóng lại.', 'When the flame dies, the chain runs backwards and the valve shuts.')
          },
          mc('p11th-p6', 'compute',
            q('Một cặp nhiệt điện của tàu thăm dò cho 0,05 V. Người ta ghép nối tiếp 120 cặp như vậy. Được điện áp bao nhiêu?', 'One thermocouple on a probe gives 0.05 V. Engineers join 120 of them in series. What voltage do they get?'),
            [
              [q('6 V', '6 V'), q('120 nhân 0,05.', '120 times 0.05.'), true],
              [q('2400 V', '2400 V'), q('Con chia. Mỗi cặp bé xíu mà ra cả nghìn vôn sao?', 'You divided. Thousands of volts from such tiny pairs?')],
              [q('0,6 V', '0.6 V'), q('Lệch một hàng. Đếm lại chữ số sau dấu phẩy.', 'One place out. Count the digits after the point.')],
              [q('0,05 V', '0.05 V'), q('Đó là khi ghép song song.', 'That is what a parallel link would give.')]
            ],
            q('Ghép nhiều cặp như vậy gọi là pin nhiệt điện. Nó không có bộ phận nào chuyển động nên rất bền.', 'Many pairs joined like this form a thermopile. With no moving parts, it lasts a very long time.'),
            { svg: figP6, alt: q('Nhiều cặp dây nối nhau.', 'Many pairs joined up.') })
        ]
      },
      apply: {
        intro: q('Mùi gas trong bếp, chuông gác đập, và lời đề nghị “nối tắt”.', 'A smell of gas, a dam keeper’s bell, and an offer to “bypass it”.'),
        questions: [
          mc('p11th-a1', 'real-world',
            q('Về nhà, con ngửi thấy mùi gas nồng trong bếp. Anh con nói: “Bếp có van tự ngắt, khỏi lo.” Con làm gì?', 'You come home to a strong smell of gas in the kitchen. Your older brother says, “The stove has a safety valve. No worries.” What do you do?'),
            [
              [q('Không bật tắt điện, mở cửa, kéo cả nhà ra ngoài rồi gọi người lớn', 'Touch no switches, open the door, get everyone out, then call an adult'), q('Van chỉ canh ngọn lửa, không canh ống hở.', 'The valve guards the flame, not a leaking pipe.'), true],
              [q('Bật quạt máy hết cỡ để thổi cho bay mùi, vì gió càng mạnh thì gas càng loãng và càng không cháy được', 'Turn an electric fan on full to blow the smell out, since a stronger wind thins the gas until it cannot burn'), q('Công tắc quạt có thể xẹt tia lửa không?', 'Could the fan switch make a spark?')],
              [q('Tin anh, đi nấu mì', 'Believe him and cook noodles'), q('Mùi gas từ đâu ra nếu van đã khoá?', 'If the valve is shut, where is the smell from?')],
              [q('Quẹt lửa tìm chỗ xì', 'Strike a match to find the leak'), q('Lửa gặp gas thì sao?', 'What happens when flame meets gas?')]
            ],
            q('Khoá van bình nếu với tới ngay và an toàn. Ra xa rồi mới gọi điện. Cháy thì gọi 114.', 'Shut the cylinder valve if it is safe and within reach. Phone from well outside. If there is a fire, call 114.'),
            { svg: figA1, alt: q('Bình gas và mùi gas.', 'A gas cylinder and a smell of gas.') }),
          mc('p11th-a2', 'connect',
            q('Người gác đập cứ mỗi giờ phải bấm chuông báo “ổn”. Một giờ không nghe chuông là cửa đập tự hạ xuống. Giống điều gì trong bài?', 'A dam keeper must ring a bell each hour to say “all well”. An hour with no bell, and the gate lowers itself. What in the lesson is this like?'),
            [
              [q('Hai kim loại phải khác nhau', 'The two metals must differ'), q('Ở đây có hai chất nào không?', 'Are there two materials here?')],
              [q('Một bên lạnh, một bên nóng khi có dòng điện', 'One side cools, one warms when current flows'), q('Chuông có làm nóng ai không?', 'Does the bell warm anyone?')],
              [q('Càng chênh nhiệt độ càng nhiều điện', 'A bigger gap gives more voltage'), q('Chuông kêu to nhỏ có quan trọng không?', 'Does it matter how loud the bell is?')],
              [q('Mất tin báo thì hệ thống tự về phía an toàn', 'When the signal stops, the system falls to the safe side'), q('Im lặng cũng là một lời báo động.', 'Silence is an alarm too.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người gác có thể ngủ quên. Đầu dò thì báo từng giây, không cần ai nhớ.', 'The picture breaks at one point: a keeper may doze off. The probe reports every second, with no one to remember.'),
            { svg: figA2, alt: q('Chiếc chuông.', 'A bell.') }),
          {
            id: 'p11th-a3', type: 'open', kind: 'explain',
            prompt: q('Bếp nhà con cứ thả tay là tắt lửa. Có người quen nói: “Để chú nối tắt bỏ cái van đó đi, nấu cho lẹ.” Con nói gì với ba mẹ?', 'Your stove goes out each time you let go of the knob. A family friend says, “I will bypass that valve so you can cook faster.” What do you tell your parents?'),
            figure: { svg: figA3, alt: q('Bếp gas hay tắt.', 'A stove that keeps going out.') },
            points: [
              q('Nói van ấy để làm gì: lửa tắt thì nó khoá gas.', 'Say what the valve is for: it shuts off gas when the flame dies.'),
              q('Nêu nguy hiểm khi bỏ nó: canh trào tắt lửa là gas tràn, dễ cháy nổ.', 'Name the danger of removing it: a boil-over lets gas pour out and may explode.'),
              q('Đưa cách sửa: khoá gas, lau đầu dò lúc nguội, vẫn vậy thì gọi thợ của hãng.', 'Offer a fix: gas off, wipe the cold probe, and if no better call the maker’s repairer.')
            ],
            model: q('Ba mẹ đừng cho nối tắt nha. Cái van đó canh lửa: lửa tắt, đầu dò nguội là nó khoá gas. Bỏ đi rồi lỡ canh trào hay gió thổi tắt, gas cứ xì ra mà không ai hay, bật đèn lên là nổ. Chắc đầu dò bám mỡ thôi. Khoá gas, chờ nguội, lau thử. Vẫn tắt thì kêu thợ hãng thay cái mới.', 'Please do not let them bypass it. That valve guards the flame: when it dies and the probe cools, the gas is shut off. Without it, a boil-over or a gust lets gas leak unnoticed, and a light switch could set it off. The probe is probably just greasy. Turn the gas off, let it cool and wipe it. If it still fails, get the maker’s repairer to fit a new one.'),
            explain: q('Đầu dò là món thay được, rẻ hơn cái bếp rất nhiều. Không bao giờ đáng để bỏ một thứ bảo vệ mình.', 'A probe can be replaced for far less than a stove. Removing something that protects you is never worth it.')
          }
        ],
        mission: q('Làm mô hình “mất tín hiệu là đóng”: dán một kẹp giấy vào nắp hộp giấy, dùng nam châm tủ lạnh giữ nắp mở. Kéo nam châm ra xa dần. Đoán trước: nắp sập ở khoảng cách nào? Không thử gì trên bếp thật.', 'Build a “no signal, it shuts” model: tape a paper clip to the lid of a paper box and hold the lid open with a fridge magnet. Move the magnet away slowly. Guess first: at what distance does the lid drop? Try nothing on the real stove.')
      },
      review: {
        cards: [
          { id: 'p11th-r1', front: q('Cặp nhiệt điện gồm gì?', 'What is a thermocouple?'), back: q('Hai kim loại khác nhau hàn một đầu.', 'Two unlike metals joined at one end.') },
          { id: 'p11th-r2', front: q('Nó cho biết điều gì?', 'What does it tell you?'), back: q('Độ chênh nhiệt độ giữa hai đầu.', 'The temperature gap between its ends.') },
          { id: 'p11th-r3', front: q('Trong bếp, chút điện ấy nuôi cái gì?', 'What does it feed in a stove?'), back: q('Nam châm giữ van gas.', 'A magnet that holds the gas valve.') },
          { id: 'p11th-r4', front: q('Lửa tắt thì sao?', 'What if the flame dies?'), back: q('Đầu dò nguội, lò xo đóng van.', 'The probe cools and a spring shuts it.') },
          { id: 'p11th-r5', front: q('Có mùi gas thì làm gì?', 'What if you smell gas?'), back: q('Không đụng công tắc, mở cửa, ra ngoài.', 'Touch no switch, open the door, get out.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
