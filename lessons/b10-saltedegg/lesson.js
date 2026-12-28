/* Lesson: b10-saltedegg — Trứng muối: thẩm thấu, khuếch tán, lòng đỏ đông lại (Sinh học 10, trao đổi chất qua màng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-saltedegg/jar-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YL = '#fde047', WA = '#bae6fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function egg(x, y, rx, ry, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function grain(x, y) { return '<rect x="' + (x - 3.5) + '" y="' + (y - 3.5) + '" width="7" height="7" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>'; }
  function jar(x) { return rect(x, 26, 76, 82, WA, 10) + rect(x + 8, 14, 60, 12, GY, 3); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(egg(104, 64, 46, 34, '#ffffff') + ball(104, 64, 18, OR) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figBrine = centred(jar(66) + egg(104, 70, 20, 26, '#ffffff') + grain(76, 48) + grain(133, 46) + grain(76, 90) + grain(133, 92), 96);
  var figOut = centred(egg(90, 64, 34, 42, '#ffffff') + ball(90, 64, 15, YL) + path('M112,64 H156 M147,56 L157,64 L147,72', BL, 5), 93);
  var figIn = centred(egg(120, 64, 34, 42, '#ffffff') + ball(120, 64, 15, YL) + grain(60, 64) + path('M70,64 H98 M90,57 L99,64 L90,71', GY, 4), 95);

  /* learning part 2 */
  var figRing = centred(ball(104, 64, 42, OR) + ball(104, 64, 22, YL), 96);
  var figGel = centred(ball(88, 50, 12, OR) + ball(108, 44, 12, OR) + ball(124, 60, 12, OR) + ball(114, 80, 12, OR) + ball(92, 74, 12, OR) + ball(105, 62, 12, OR), 94);
  var figOil = centred(ball(94, 64, 32, OR) + path('M142,46 Q130,64 142,68 Q154,64 142,46 Z', '#ca8a04', 5) + path('M140,82 Q132,94 140,98 Q148,94 140,82 Z', '#ca8a04', 5), 94);

  /* learning part 3 */
  var figGerm = centred(rect(62, 48, 38, 18, '#86efac', 9) + path('M108,57 H128 M121,50 L129,57 L121,64', BL, 4) + rect(66, 82, 30, 12, '#86efac', 6) + grain(142, 40) + grain(142, 76) + grain(122, 90), 97);
  var figCook = centred(rect(62, 50, 84, 40, GY, 6) + egg(88, 58, 12, 16, '#ffffff') + egg(120, 58, 12, 16, '#ffffff') + path('M76,108 Q84,92 92,108 M96,108 Q104,92 112,108 M116,108 Q124,92 132,108', OR, 4) + path('M92,32 Q86,24 92,16 M116,32 Q110,24 116,16', GY, 3), 96);

  /* questions */
  var figC1 = card(jar(66) + egg(104, 70, 20, 26, '#ffffff') + grain(76, 48) + sep(166) + ques(283, 84), 126);
  var figC2 = card(egg(92, 64, 32, 42, '#fef3c7') + grain(140, 44) + grain(150, 64) + grain(140, 86) + sep(172) + ques(286, 84), 126);
  var figP1 = card(egg(84, 64, 28, 38, '#ffffff') + ball(84, 64, 14, OR) + path('M138,96 Q118,76 138,40 Q158,76 138,96 Z', OR, 5) + sep(174) + ques(287, 84), 126);
  var figP2 = card(rect(56, 66, 100, 38, '#ffffff', 6) + ball(106, 60, 18, YL) + sep(172) + ques(286, 84), 126);
  var figP3 = card(egg(104, 64, 48, 38, '#ffffff') + ball(104, 64, 18, OR) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(60, 40, 40, 60, WA, 4) + path('M116,98 Q134,56 152,98 Z', GY, 5) + sep(170) + ques(285, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(80, 64, 24, YL) + path('M112,64 H126 M120,58 L127,64 L120,70', INK, 3) + ball(146, 64, 14, OR) + sep(174) + ques(287, 84), 126);
  var figA1 = card(jar(66) + egg(104, 48, 18, 14, '#d6d3d1') + path('M100,38 L106,46 L101,54', INK, 3) + egg(92, 88, 15, 12, '#ffffff') + egg(120, 90, 15, 12, '#ffffff') + sep(166) + ques(283, 84), 126);
  var figA2 = card(rect(58, 28, 74, 72, '#e2e8f0', 3) + rect(124, 52, 14, 24, '#ffffff', 1) + ball(74, 48, 6, OR) + ball(74, 66, 6, OR) + ball(74, 84, 6, OR) + ball(94, 56, 6, OR) + ball(94, 76, 6, OR) + path('M144,64 H160 M154,58 L161,64 L154,70', GN, 4) + sep(174) + ques(287, 84), 126);
  var figA3 = card(ball(82, 40, 14, '#fcd9b6') + path('M60,100 V82 Q60,64 82,64 Q104,64 104,82 V100', INK, 5) + egg(138, 80, 18, 14, '#ffffff') + ball(138, 80, 7, OR) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(egg(90, 64, 34, 42, '#ffffff') + ball(90, 64, 15, OR) + path('M112,64 H156 M147,56 L157,64 L147,72', BL, 5), 93);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-saltedegg',
    version: 1,
    minutes: 45,
    summary: q('Nước muối đậm kéo nước ra khỏi trứng, muối cũng ngấm dần vào. Lòng đỏ mất nước, đông lại từ ngoài vào trong, rịn dầu, nhưng vẫn là trứng sống.', 'Strong brine draws water out of an egg while salt slowly soaks in. The yolk dries, sets from the outside in and weeps oil, yet it is still raw.'),
    terms: [q('thẩm thấu', 'osmosis'), q('khuếch tán', 'diffusion'), q('ưu trương', 'hypertonic'), q('lòng đỏ', 'yolk')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Gấu Khoa Học', verified: '2026-12-27', title: q('Vì sao trứng ngâm muối lại đổi khác?', 'Why does an egg change in salt? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VdbcLSDf5_k' },
      { kind: 'video', lang: 'en', source: 'Nick’s Kitchen', verified: '2026-12-27', title: q('Làm trứng muối (tiếng Anh)', 'Making salted eggs'), url: 'https://www.youtube.com/watch?v=Qosto1-3UtY' }
    ],
    steps: {
      hook: {
        scenario: q('Bà thả trứng vịt sống vào hũ nước muối. Không bếp, không lửa. Một tháng sau đập ra, lòng đỏ đã thành viên bi cam, cầm lên được.', 'Grandma puts raw duck eggs in a jar of brine. No stove, no fire. A month later she cracks one, and the yolk is an orange ball you can pick up.'),
        prompt: q('Cái gì làm lòng đỏ cứng lại?', 'What made the yolk firm?'),
        figure: { svg: figHook, alt: q('Quả trứng có viên lòng đỏ màu cam.', 'An egg with an orange ball of a yolk.') },
        options: [
          { text: q('Muối nóng lên, nấu chín nó', 'Salt heated up and cooked it') },
          { text: q('Muối đóng thành cục bên trong', 'Salt formed a lump inside') },
          { text: q('Nước bị kéo ra khỏi lòng đỏ', 'Water was drawn out of the yolk') }
        ],
        answer: 2,
        reveal: q('Nước muối đậm hơn bên trong quả trứng nên nước đi ra nhiều hơn đi vào. Lòng đỏ vốn chỉ một nửa là nước, mất bớt thì các hạt đạm và chất béo ép sát nhau, đông thành khối. Muối ngấm vào giúp chúng dính lại. Không có nhiệt, nên phải luộc rồi mới ăn.', 'The brine is more concentrated than the egg, so more water leaves than enters. A yolk is just half water; as it dries, bits of protein and fat press together and set. Salt soaking in helps them stick. There was no heat, so boil it before eating.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-saltedegg/jar-lab',
        tasks: [
          { id: 'b10se-t1', auto: true, text: q('Mở Nước đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does water go. Get 4 cases right on the first guess.') },
          { id: 'b10se-t2', auto: true, text: q('Mở Lòng đỏ ra sao rồi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How is the yolk now. Get 4 cases right on the first guess.') },
          { id: 'b10se-t3', auto: false, text: q('Rắc chút muối lên vài lát dưa leo. Mười phút sau nhìn cái đĩa. Kể điều con thấy rồi đánh dấu.', 'Sprinkle a little salt on cucumber slices. Look at the plate ten minutes later. Say what you see, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nước ra, muối vào', 'Water out, salt in'), items: [
              { svg: figBrine, alt: q('Trứng trong hũ, muối ở bên ngoài.', 'An egg in a jar with salt outside.'), text: q('Nước muối **đậm hơn** bên trong quả trứng. Môi trường như vậy gọi là **ưu trương**.', 'The brine is **more concentrated** than the egg. Such surroundings are called **hypertonic**.') },
              { svg: figOut, alt: q('Mũi tên nước đi ra khỏi trứng.', 'An arrow of water leaving the egg.'), text: q('Nước **đi ra nhiều hơn đi vào**: đó là **thẩm thấu**. Quả trứng nhẹ bớt nước.', 'More water **leaves than enters**: this is **osmosis**. The egg loses water.') },
              { svg: figIn, alt: q('Hạt muối đi vào trứng.', 'A salt grain entering the egg.'), text: q('Muối cũng **khuếch tán** vào, nhưng **rất chậm**, nên phải đợi **vài tuần**.', 'Salt also **diffuses** in, but **very slowly**, so it takes **some weeks**.') }
          ] },
          { type: 'check', question: mc('b10se-c1', 'predict',
            q('Lan sợ mặn nên pha nước muối thật nhạt, rồi để hũ trứng ngoài bếp cả tháng. Chuyện gì dễ xảy ra?', 'Lan dislikes salt, so she makes a very weak brine and leaves the jar of eggs in the kitchen for a month. What is likely?'),
            [
              [q('Trứng muối ngon, chỉ bớt mặn', 'Fine salted eggs, just milder'), q('Nước nhạt có kéo được nước ra không?', 'Can weak brine draw water out?')],
              [q('Lòng đỏ không cứng, trứng dễ thối', 'The yolk stays runny and the eggs may rot'), q('Thiếu muối thì vi khuẩn sống khoẻ.', 'With little salt, germs do well.'), true],
              [q('Trứng nở ra vịt con', 'Ducklings hatch'), q('Trứng ngâm nước có thở được không?', 'Can an egg breathe under water?')],
              [q('Mấy quả trứng thấy nước nhạt quá bèn rủ nhau tự đi mua thêm muối về bỏ vào hũ cho đúng công thức của bà', 'The eggs find the water too plain and go out together to buy more salt, so as to follow grandma’s recipe properly'), q('Trứng có chân không?', 'Do eggs have legs?')]
            ],
            q('Muối ở đây làm hai việc: đổi lòng đỏ và kìm vi khuẩn. Pha nhạt là hỏng cả hai.', 'Salt does two jobs here: it changes the yolk and holds germs back. Weak brine fails at both.'),
            { svg: figC1, alt: q('Hũ trứng có rất ít muối.', 'A jar of eggs with very little salt.') }) },
          { type: 'chain', title: q('Trong lòng đỏ có gì xảy ra', 'What happens in the yolk'), items: [
              { svg: figRing, alt: q('Vòng ngoài cam, giữa vàng.', 'An orange ring with a yellow middle.'), text: q('Lòng đỏ đông **từ ngoài vào trong**. Cắt giữa chừng sẽ thấy **một vòng cứng**.', 'The yolk sets **from the outside in**. Cut one halfway and you see **a firm ring**.') },
              { svg: figGel, alt: q('Nhiều hạt ép sát nhau.', 'Many grains pressed together.'), text: q('Mất nước, các **hạt đạm và chất béo** ép sát, dính nhau thành **khối đặc**.', 'As water leaves, **grains of protein and fat** press and stick into a **solid mass**.') },
              { svg: figOil, alt: q('Lòng đỏ rịn dầu.', 'A yolk weeping oil.'), text: q('Một phần **chất béo** bị đẩy ra khỏi hạt. Nấu lên, nó thành **dầu** thơm bùi.', 'Some **fat** is pushed out of the grains. Cooked, it becomes rich, fragrant **oil**.') }
          ] },
          { type: 'check', question: mc('b10se-c2', 'explain',
            q('Vỏ trứng cứng và không nứt. Vậy muối vào trong bằng đường nào?', 'The shell is hard and has no cracks. So how does salt get inside?'),
            [
              [q('Muối ăn thủng vỏ', 'Salt eats a hole in it'), q('Vỏ trứng muối có bị thủng không?', 'Is a salted egg’s shell full of holes to the eye?')],
              [q('Nó vào từ lúc vịt chưa đẻ', 'It got in before the egg was laid'), q('Vậy trứng tươi có mặn không?', 'Then would fresh eggs taste salty?')],
              [q('Qua hàng nghìn lỗ li ti trên vỏ', 'Through thousands of tiny pores in the shell'), q('Phôi trong trứng cũng thở nhờ chúng.', 'A chick inside breathes through them too.'), true],
              [q('Mỗi đêm vỏ trứng hé ra một cánh cửa nhỏ cho muối vào chơi, tới sáng thì đóng lại nên không ai thấy', 'Each night the shell opens a little door to let salt in to play, then shuts it by morning so that nobody sees'), q('Con có thấy bản lề nào không?', 'Have you seen any hinges?')]
            ],
            q('Vì có những lỗ này nên trứng để lâu cũng tự mất bớt nước và nhẹ đi.', 'Because of them, a stored egg slowly loses water and gets lighter.'),
            { svg: figC2, alt: q('Vỏ trứng và hạt muối bên ngoài.', 'An eggshell with salt grains outside.') }) },
          { type: 'chain', title: q('Để được lâu, nhưng chưa chín', 'It keeps, but is not cooked'), items: [
              { svg: figGerm, alt: q('Vi khuẩn mất nước, teo lại.', 'A germ losing water and shrinking.'), text: q('Muối đậm cũng **rút nước** của vi khuẩn. Chúng **khó sinh sôi**, nhưng **chưa chắc chết hết**.', 'Strong salt **draws water** from germs too. They **hardly multiply**, but **may not all die**.') },
              { svg: figCook, alt: q('Trứng luộc trong nồi nóng.', 'Eggs boiling in a hot pan.'), text: q('Phải **luộc chín** mới ăn. Trứng muối **rất mặn**, mỗi lần chỉ nên ăn **một ít**.', '**Cook it** before eating. Salted egg is **very salty**, so have **a little** at a time.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi màng trứng như một lớp cho nước qua. Thật ra muối cũng qua được, và lòng trắng còn nằm giữa làm mọi thứ chậm lại.', 'We treat egg membranes as letting water through. In fact salt passes too, and the white in between slows everything down.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: bên nào đậm đặc hơn? Nước đi về phía đó.', 'Ask: which side is more concentrated? Water goes that way.') },
        keyPoints: [
          { svg: figOut, alt: q('Nước đi ra.', 'Water goes out.'), text: q('Nước đi về phía đậm đặc hơn.', 'Water moves to the more concentrated side.') },
          { svg: figRing, alt: q('Cứng từ ngoài.', 'Set from outside.'), text: q('Lòng đỏ mất nước, đông dần vào giữa.', 'The yolk dries and sets inwards.') },
          { svg: figCook, alt: q('Vẫn phải luộc.', 'Still boil it.'), text: q('Cứng không có nghĩa là chín.', 'Firm does not mean cooked.') }
        ],
        links: [
          { lesson: 'b10-membrane', note: q('Con đã học nước đi qua màng về phía đậm đặc hơn. Hũ trứng muối là cả một tháng thẩm thấu.', 'You learned that water crosses a membrane to the more concentrated side. A jar of salted eggs is a month of osmosis.') },
          { lesson: 'b10-microbes', note: q('Vi khuẩn cần nước để lớn. Muối đậm lấy mất nước của chúng nên đồ ăn để được lâu.', 'Microbes need water to grow. Strong salt takes theirs, so food keeps longer.') }
        ]
      },
      practice: {
        questions: [
          mc('b10se-p1', 'find-error',
            q('Bạn nói: “Lòng đỏ trứng muối cứng rồi, nghĩa là muối đã nấu chín nó, ăn luôn được.” Nhầm ở đâu?', 'A friend says, “The salted yolk is firm, so the salt has cooked it and we can eat it now.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hũ trứng có nóng lên không?', 'Did the jar get hot?')],
              [q('Phải nói là nước đã nấu chín nó', 'It should say water cooked it'), q('Nước trong hũ bao nhiêu độ?', 'How warm is the water in the jar?')],
              [q('Phải nói là nắng chiếu qua hũ thuỷ tinh đã hấp chín quả trứng từ từ suốt cả tháng trời nên rất an toàn', 'It should say sunshine through the glass jar has gently steamed the egg all month long, so it is very safe'), q('Hũ để trong tủ tối thì sao?', 'What if the jar is in a dark cupboard?')],
              [q('Cứng do mất nước, không do nhiệt; trứng vẫn còn sống', 'It is firm from losing water, not from heat; it is still raw'), q('Vi khuẩn có thể còn, phải luộc kĩ.', 'Germs may remain, so boil it well.'), true]
            ],
            q('Cứng và chín là hai chuyện. Gỏi cá ngâm chanh cũng đổi màu như chín mà vẫn chưa an toàn.', 'Firm and cooked are two things. Fish in lime juice looks cooked too, yet is not made safe.'),
            { svg: figP1, alt: q('Quả trứng và ngọn lửa.', 'An egg and a flame.') }),
          mc('b10se-p2', 'what-if',
            q('Đầu bếp tách riêng lòng đỏ tươi, vùi vào muối khô trong tủ lạnh thay vì ngâm cả quả. Sẽ thế nào?', 'A chef takes out a fresh yolk and buries it in dry salt in the fridge, instead of soaking the whole egg. What happens?'),
            [
              [q('Không cứng vì thiếu nước', 'It will not set without water'), q('Để cứng thì cần thêm hay bớt nước?', 'To set, does it need more or less water?')],
              [q('Lâu hơn nhiều', 'It takes much longer'), q('Giờ còn lớp nào chắn giữa muối và lòng đỏ?', 'What still stands between salt and yolk?')],
              [q('Vài ngày là cứng, vì không còn vỏ và lòng trắng chắn giữa', 'Set in days, as no shell or white stands between'), q('Muối chạm thẳng vào lòng đỏ.', 'Salt touches the yolk directly.'), true],
              [q('Lòng đỏ giận vì bị chôn nên đen mặt lại, nằm im không nói chuyện với ai và nhất định không chịu cứng', 'The yolk is cross at being buried, goes black in the face, talks to nobody and flatly refuses to set'), q('Lòng đỏ có biết giận không?', 'Can a yolk be cross?')]
            ],
            q('Đường đi ngắn và chênh lệch lớn thì chất thấm nhanh. Lòng đỏ này vẫn sống, cần nấu trước khi ăn.', 'A short path and a big difference make things soak fast. This yolk is still raw and needs cooking.'),
            { svg: figP2, alt: q('Lòng đỏ nằm trên lớp muối.', 'A yolk on a bed of salt.') }),
          mc('b10se-p3', 'explain',
            q('Luộc quả trứng muối rồi nếm: lòng trắng mặn chát, lòng đỏ dịu hơn. Vì sao?', 'Boil a salted egg and taste it: the white is very salty, the yolk milder. Why?'),
            [
              [q('Lòng đỏ ngọt sẵn', 'The yolk is sweet by nature'), q('Trứng tươi có lòng đỏ ngọt như đường không?', 'Is a fresh yolk as sweet as sugar?')],
              [q('Muối tan trong nước; lòng đỏ nằm sâu, ít nước, nhiều chất béo', 'Salt dissolves in water; the yolk lies deep, with little water and much fat'), q('Muối không tan trong chất béo.', 'Salt does not dissolve in fat.'), true],
              [q('Luộc làm muối bay hơi', 'Boiling makes salt evaporate'), q('Nấu cạn nồi canh thì muối đi đâu?', 'Boil soup dry: where does the salt go?')],
              [q('Lòng trắng tự làm ra muối', 'The white makes salt'), q('Trứng tươi có lòng trắng mặn không?', 'Is a fresh egg’s white salty?')]
            ],
            q('Vì vậy thợ làm bánh thường chỉ lấy lòng đỏ, còn lòng trắng thì dùng rất ít.', 'That is why bakers mostly take the yolk and use very little of the white.'),
            { svg: figP3, alt: q('Quả trứng cắt đôi.', 'An egg cut in half.') }),
          {
            id: 'b10se-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bà dặn pha nước muối 20%, nghĩa là cứ 100 g nước muối có 20 g muối. Con có sẵn 1 200 g nước. Cần bao nhiêu gam muối?', 'Grandma wants a 20% brine: 20 g of salt in every 100 g of brine. You have 1 200 g of water. How many grams of salt are needed?'),
            figure: { svg: figP4, alt: q('Bình nước và đống muối.', 'A container of water and a heap of salt.') },
            answer: 300, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 240, feedback: q('Con lấy 20% của nước. Số phần trăm này tính trên cái gì?', 'You took 20% of the water. What is this percentage of?') },
              { value: 1500, feedback: q('Đó là cả hũ nước muối. Riêng muối thì sao?', 'That is the whole brine. What of the salt alone?') }
            ],
            wrongFeedback: q('Trong mỗi 100 g nước muối, nước chiếm bao nhiêu?', 'In each 100 g of brine, how much is water?'),
            hint: q('80 g nước đi với 20 g muối.', '80 g of water goes with 20 g of salt.'),
            explain: q('Nhầm chỗ này thì nước muối nhạt hơn ý bà. Muối gần hết tan thì dừng là cách canh của nhiều nhà.', 'Slip here and the brine is weaker than she wants. Many homes just add salt until it nearly stops dissolving.')
          },
          {
            id: 'b10se-p5', type: 'order', kind: 'predict',
            prompt: q('Từ hũ nước muối tới viên lòng đỏ rịn dầu: xếp thứ tự.', 'From jar of brine to oily yolk: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Thả trứng tươi vào nước muối đậm', 'Put fresh eggs into strong brine') },
              { text: q('Lớp ngoài của lòng đỏ mất nước, đông lại', 'The outer layer of the yolk loses water and sets') },
              { text: q('Phần giữa lòng đỏ cũng đông nốt', 'The middle of the yolk sets as well') },
              { text: q('Đem luộc chín, lòng đỏ rịn dầu', 'Boil it, and the yolk weeps oil') }
            ],
            wrongFeedback: q('Muối đi từ ngoài vào.', 'Salt works from the outside.'),
            hint: q('Ngâm, ngoài, giữa, luộc.', 'Soak, outside, middle, boil.'),
            explain: q('Muốn biết đã tới bước nào mà không đập trứng, nhiều người soi đèn: lòng đỏ sẫm, nằm yên một chỗ.', 'To check without cracking, many people shine a lamp through: the yolk looks dark and stays put.')
          },
          mc('b10se-p6', 'compute',
            q('Viên lòng đỏ tươi nặng 18 g, một nửa là nước. Sau khi muối, nước chỉ còn chiếm 25% khối lượng. Coi phần khô không đổi. Viên lòng đỏ giờ nặng bao nhiêu?', 'A fresh yolk weighs 18 g and half of it is water. After salting, water makes up just 25% of the mass. Take the dry part as unchanged. How heavy is it now?'),
            [
              [q('12 g', '12 g'), q('Phần khô 9 g giờ chiếm 75%.', 'The dry 9 g is now 75%.'), true],
              [q('9 g', '9 g'), q('Đó là phần khô. Nước hết sạch chưa?', 'That is the dry part. Is all the water gone?')],
              [q('6 g', '6 g'), q('Đó là phần nước đã đi ra. Còn lại bao nhiêu?', 'That is the water that left. What remains?')],
              [q('13,5 g', '13.5 g'), q('Con bớt 25% của 18. Đề có nói mất 25% không?', 'You took 25% off 18. Does it say 25% was lost?')]
            ],
            q('Từ một nửa xuống một phần tư nghe có vẻ ít, vậy mà hai phần ba lượng nước đã đi mất.', 'From a half to a quarter sounds small, yet two thirds of the water has gone.'),
            { svg: figP6, alt: q('Lòng đỏ to thành nhỏ hơn.', 'A yolk getting smaller.') })
        ]
      },
      apply: {
        intro: q('Một hũ có mùi lạ, một khán phòng tan buổi diễn, và bữa cơm của ông.', 'A jar with an odd smell, a hall after a show, and Grandpa’s meals.'),
        questions: [
          mc('b10se-a1', 'real-world',
            q('Mở hũ trứng muối nhà làm, một quả bị nứt và bốc mùi thối. Dì định rửa sạch rồi luộc thật kĩ để khỏi phí. Con nói gì?', 'A home-made jar is opened: one egg is cracked and smells rotten. Your aunt plans to wash it and boil it hard so as not to waste it. What do you say?'),
            [
              [q('Bỏ quả đó, soi kĩ các quả còn lại; mùi lạ là bỏ', 'Throw it out and check the others; any odd smell, throw it out'), q('Vài chất độc vi khuẩn chịu được nước sôi.', 'Some germ poisons survive boiling.'), true],
              [q('Luộc thật kĩ là yên tâm', 'Boil it hard and it is fine'), q('Luộc có phá hết chất độc vi khuẩn đã thải ra không?', 'Does boiling destroy every poison germs have made?')],
              [q('Thêm muối vào hũ', 'Add salt to the jar'), q('Quả đã thối có tươi lại không?', 'Does a rotten egg turn fresh?')],
              [q('Trộn thêm thật nhiều tỏi ớt với chanh để át mùi, vì hết mùi hôi thì đồ ăn cũng tự nhiên hết hỏng', 'Mix in plenty of garlic, chilli and lime to cover the smell, for once the smell is gone the food is no longer spoiled'), q('Che mùi thì vi khuẩn có đi không?', 'Do germs leave when a smell is covered?')]
            ],
            q('Lỡ ăn rồi mà ói, tiêu chảy, sốt thì báo người lớn, uống nước từng ngụm. Nặng hay có máu thì đi viện.', 'If someone has eaten it and vomits, has diarrhoea or fever, tell an adult and sip water. If severe or bloody, go to hospital.'),
            { svg: figA1, alt: q('Hũ trứng có một quả nứt.', 'A jar with one cracked egg.') }),
          mc('b10se-a2', 'connect',
            q('Tan buổi diễn, mọi người ra bằng một cửa. Hàng ghế gần cửa trống trước, hàng trong cùng trống sau. Giống điều gì trong bài?', 'After a show, everyone leaves by one door. The rows near the door empty first, the far ones last. What in the lesson is this like?'),
            [
              [q('Vỏ trứng rất cứng', 'The shell being hard'), q('Con đang nhìn cái gì thay đổi theo thời gian?', 'What changes with time here?')],
              [q('Muối không tan trong dầu', 'Salt not dissolving in oil'), q('Trong chuyện này có thứ gì không tan không?', 'Is anything failing to dissolve here?')],
              [q('Luộc trứng cho chín', 'Cooking the egg'), q('Có ai bị nóng lên không?', 'Does anybody get hot?')],
              [q('Rìa lòng đỏ khô và đông trước, tâm còn lỏng', 'The rim of the yolk dries and sets while the centre is still runny'), q('Chỗ gần lối ra thì xong trước.', 'What is near the way out finishes first.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: khán giả cố ý đi về phía cửa, còn phân tử nước thì chạy lung tung, chỉ là ra nhiều hơn vào.', 'The picture breaks at one point: people walk to the door on purpose, while water molecules wander, with more going out than in.'),
            { svg: figA2, alt: q('Khán phòng có một cửa ra.', 'A hall with one exit.') }),
          {
            id: 'b10se-a3', type: 'open', kind: 'explain',
            prompt: q('Ông bị cao huyết áp, bác sĩ dặn ăn nhạt. Bữa nào ông cũng thích một quả trứng muối. Con nói với ông sao?', 'Grandpa has high blood pressure and his doctor told him to eat less salt. He likes a salted egg at every meal. What do you tell him?'),
            figure: { svg: figA3, alt: q('Người ông và quả trứng muối.', 'A grandfather and a salted egg.') },
            points: [
              q('Lí do: trứng muối rất mặn; ăn mặn làm huyết áp dễ tăng.', 'Reason: salted egg is very salty; salt tends to raise blood pressure.'),
              q('Cách làm: lâu lâu mới ăn, chia nhỏ, bỏ bớt lòng trắng, thôi chấm mắm.', 'How: just now and then, share it, leave some white, skip the fish sauce.'),
              q('Hỏi bác sĩ mức ăn phù hợp; đừng tự bỏ thuốc.', 'Ask the doctor how much is right; never stop the medicine alone.')
            ],
            model: q('Con nói ông là trứng muối mặn lắm, ăn mỗi bữa thì huyết áp dễ lên. Lâu lâu ông thèm thì cả nhà chia nhau một quả, ông ăn phần lòng đỏ, bữa đó khỏi chấm nước mắm. Con cùng ông hỏi bác sĩ ăn bao nhiêu là vừa, và ông vẫn uống thuốc đều.', 'I tell Grandpa that salted egg is very salty, and one at each meal can push his blood pressure up. When he craves it now and then, we share one, he has some yolk, and we skip the fish sauce. We ask the doctor how much is right, and he keeps taking his medicine.'),
            explain: q('Muối trốn cả trong mì gói, chả lụa, dưa muối. Bớt từ từ thì lưỡi quen dần với vị nhạt.', 'Salt also hides in instant noodles, pork roll and pickles. Cut down slowly and the tongue gets used to it.')
          }
        ],
        mission: q('Cắt hai khúc khoai tây bằng nhau. Thả một khúc vào ly nước lã, một khúc vào ly nước pha ba muỗng muối. Đoán trước: khúc nào mềm, khúc nào cứng? Hai giờ sau bóp thử rồi so chiều dài. Đừng ăn khoai này.', 'Cut two equal sticks of potato. Put one in plain water, one in water with three spoons of salt. Guess first: which goes soft, which goes stiff? After two hours, squeeze them and compare lengths. Do not eat them.')
      },
      review: {
        cards: [
          { id: 'b10se-r1', front: q('Vì sao nước đi ra khỏi trứng?', 'Why does water leave the egg?'), back: q('Nước muối bên ngoài đậm đặc hơn.', 'The brine outside is more concentrated.') },
          { id: 'b10se-r2', front: q('Lòng đỏ đông từ đâu trước?', 'Where does the yolk set first?'), back: q('Từ ngoài vào trong.', 'From the outside in.') },
          { id: 'b10se-r3', front: q('Dầu ở lòng đỏ từ đâu ra?', 'Where does the yolk’s oil come from?'), back: q('Chất béo bị đẩy ra khỏi các hạt.', 'Fat pushed out of the grains.') },
          { id: 'b10se-r4', front: q('Vì sao trứng muối để được lâu?', 'Why does salted egg keep?'), back: q('Muối làm vi khuẩn khó sinh sôi.', 'Salt keeps germs from multiplying.') },
          { id: 'b10se-r5', front: q('Ăn sống được không?', 'Can you eat it raw?'), back: q('Không, phải luộc chín.', 'No, cook it first.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
