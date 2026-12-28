/* Lesson: p11-danbau — Đàn bầu: nút, hoạ âm và lực căng dây (Vật lí 11, sóng dừng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-danbau/one-string'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', WD = '#b45309';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function loops(x, y, L, m, h, c) { var w = L / m, d = 'M' + x + ',' + y, i; for (i = 0; i < m; i++) d += ' Q' + (x + w * (i + 0.5)) + ',' + (y + (i % 2 ? h : -h)) + ' ' + (x + w * (i + 1)) + ',' + y; return path(d, c, 4); }
  function ends(x, y, L) { return path('M' + x + ',' + (y - 14) + ' V' + (y + 14) + ' M' + (x + L) + ',' + (y - 14) + ' V' + (y + 14), INK, 4); }
  function danbau() { return rect(56, 82, 104, 14, WD, 3) + path('M68,82 V52 Q68,30 58,22', INK, 4) + ball(68, 60, 7, '#fbbf24') + path('M68,52 L150,82', BL, 2.5); }
  function finger(x, y) { return path('M' + x + ',' + (y - 40) + ' V' + (y - 12), '#f59e0b', 9); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(danbau() + sep(178) + ques(289, 84), 126);

  /* learning part 1 */
  var figOpen = centred(ends(58, 64, 96) + loops(58, 64, 96, 1, 56, BL), 94);
  var figTouch = centred(ends(58, 74, 96) + path('M58,74 H154', BL, 3) + finger(106, 74), 94);
  var figTwo = centred(ends(58, 64, 96) + loops(58, 64, 96, 2, 48, BL) + ball(106, 64, 5, RD), 94);

  /* learning part 2 */
  var figTight = centred(path('M58,96 V30', INK, 5) + path('M58,40 L148,92', BL, 3) + path('M52,22 H34 M42,14 L34,22 L42,30', RD, 4), 109);
  var figGlide = centred(path('M60,94 Q96,92 104,62 Q112,32 148,30', RD, 5), 96);
  var figSteps = centred(path('M60,96 H82 V76 H104 V56 H126 V36 H148', BL, 5), 96);

  /* learning part 3 */
  var figBox = centred(rect(58, 70, 70, 22, WD, 3) + path('M138,68 Q148,80 138,92 M150,60 Q166,80 150,100', OR, 4) + path('M62,58 H124', BL, 2.5), 92);
  var figVoice = centred(path('M58,40 H88', RD, 5) + path('M100,30 L126,52', RD, 5) + path('M62,96 L86,74', RD, 5) + path('M100,78 Q110,100 116,86 Q122,70 132,92', RD, 5), 105);

  /* questions */
  var figC1 = card(ends(58, 74, 100) + path('M58,74 H158', BL, 3) + finger(78, 74) + sep(176) + ques(288, 84), 126);
  var figC2 = card(rect(56, 46, 62, 40, '#1e293b', 3) + rect(62, 66, 10, 20, '#fff', 1) + rect(74, 66, 10, 20, '#fff', 1) + rect(86, 66, 10, 20, '#fff', 1) + rect(98, 66, 10, 20, '#fff', 1) + path('M130,96 V48 Q130,34 138,26', INK, 5) + sep(158) + ques(279, 84), 126);
  var figP1 = card(path('M56,54 L100,84 L148,54', BL, 4) + path('M100,20 V68 M92,60 L100,70 L108,60', RD, 5) + path('M56,98 H148', WD, 7) + sep(166) + ques(283, 84), 126);
  var figP2 = card(ends(58, 74, 96) + path('M58,74 H154', BL, 3) + finger(112, 74) + path('M106,88 V104', GY, 4) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ends(58, 84, 96) + path('M58,84 H154', BL, 3) + finger(106, 62) + path('M128,56 V28 M120,36 L128,26 L136,36', RD, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(ends(58, 74, 96) + path('M58,74 H154', BL, 3) + finger(82, 74) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,94 L142,34', BL, 3) + path('M80,58 L60,72 M62,60 L58,74 L72,74', RD, 4) + path('M122,70 L142,56', RD, 4) + sep(160) + ques(280, 84), 126);
  var figA1 = card(ball(82, 82, 20, WD) + ball(82, 52, 14, WD) + ball(82, 80, 6, '#1e293b') + path('M82,40 V18', INK, 7) + path('M116,34 V84 M108,74 L116,86 L124,74', BL, 5) + sep(146) + ques(273, 84), 126);
  var figA2 = card(ball(82, 58, 24, '#fcd9b6') + path('M73,52 H78 M86,52 H91', INK, 3) + ball(82, 68, 5, '#7f1d1d') + path('M118,78 Q134,74 138,58 Q142,42 156,40', RD, 4) + sep(174) + ques(287, 84), 126);
  var figA3 = card(ball(100, 66, 24, '#fcd9b6') + path('M74,66 Q74,30 100,30 Q126,30 126,66', INK, 5) + rect(66, 58, 14, 22, BL, 4) + rect(120, 58, 14, 22, BL, 4) + sep(156) + ques(278, 84), 126);
  var figSummary = centred(ends(58, 64, 96) + loops(58, 64, 96, 2, 48, BL) + ball(106, 64, 5, RD), 94);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-danbau',
    version: 1,
    minutes: 45,
    summary: q('Chạm nhẹ vào một nút thì dây chỉ còn rung thành nhiều khúc, cho nốt cao. Uốn cần đổi độ căng, nên nốt trượt lên xuống như giọng người.', 'Touch a node lightly and the string can shake just in parts, giving high notes. Bend the rod to change the tension and the note slides like a voice.'),
    terms: [q('nút sóng', 'node'), q('hoạ âm (bồi âm)', 'harmonic'), q('lực căng dây', 'string tension'), q('luyến', 'sliding between notes')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Một Sàng Khôn', verified: '2026-12-27', title: q('Đàn bầu một dây sao chơi được cả bài hát?', 'How can a one-string dan bau play a whole song? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=FsTCaGaUgl0' },
      { kind: 'video', lang: 'en', source: 'Hertz Story', verified: '2026-12-27', title: q('Một dây mà đủ mọi nốt: đàn bầu hoạt động thế nào (tiếng Anh)', 'One string, every note: how the Vietnamese dan bau works'), url: 'https://www.youtube.com/watch?v=6akj4o2yLsU' }
    ],
    steps: {
      hook: {
        scenario: q('Đàn piano có hơn hai trăm sợi dây. Đàn bầu chỉ có một, lại không có phím bấm. Vậy mà nó chơi trọn được cả bài dân ca.', 'A piano has more than two hundred strings. A dan bau has one, and no keys or frets. Yet it can play a whole folk song.'),
        prompt: q('Các nốt khác nhau ở đâu ra?', 'Where do the different notes come from?'),
        figure: { svg: figHook, alt: q('Cây đàn bầu với một dây.', 'A dan bau with its one string.') },
        options: [
          { text: q('Gảy mạnh nhẹ khác nhau', 'Plucking hard or softly') },
          { text: q('Thổi vào quả bầu', 'Blowing into the gourd') },
          { text: q('Chạm nhẹ vào dây và uốn cần', 'Touching the string, bending the rod') }
        ],
        answer: 2,
        reveal: q('Chạm nhẹ vào dây và uốn cần. Tay phải vừa gảy vừa chạm nhẹ một điểm, dây phải chia khúc mà rung, ra nốt cao. Tay trái uốn cần làm dây căng hay chùng, nốt trượt lên xuống. Hai tay phối hợp thì có đủ mọi nốt.', 'Touching the string and bending the rod. The right hand plucks while lightly touching one point, so the string must shake in parts and gives a high note. The left hand bends the rod, tightening or loosening the string, and the note slides. Together they give every note.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-danbau/one-string',
        tasks: [
          { id: 'p11db-t1', auto: true, text: q('Mở Chạm rồi gảy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Touch, then pluck. Get 4 cases right on the first guess.') },
          { id: 'p11db-t2', auto: true, text: q('Mở Cao hay thấp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Up or down. Get 4 cases right on the first guess.') },
          { id: 'p11db-t3', auto: false, text: q('Nghe một đoạn đàn bầu trong video của bài. Giơ tay mỗi khi con nghe nốt trượt mà không đứt. Kể con đếm được mấy lần rồi đánh dấu.', 'Listen to some dan bau in one of the videos. Raise a hand each time a note slides without a break. Tell someone how many you counted, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một dây, nhiều kiểu rung', 'One string, many ways to shake'), items: [
              { svg: figOpen, alt: q('Dây rung thành một bụng.', 'A string shaking in one loop.'), text: q('Gảy dây buông, cả dây rung thành **một khúc**. Đó là nốt **thấp nhất**, gọi là **âm cơ bản**.', 'Pluck the open string and it shakes as **one part**. That is the **lowest** note, the **fundamental**.') },
              { svg: figTouch, alt: q('Ngón tay chạm nhẹ vào dây.', 'A finger lightly on the string.'), text: q('Chạm **thật nhẹ** vào một điểm rồi gảy. Điểm ấy buộc phải **đứng yên**: nó thành **nút**.', 'Touch one point **very lightly** and pluck. That point has to **keep still**: it becomes a **node**.') },
              { svg: figTwo, alt: q('Dây rung hai bụng quanh nút giữa.', 'Two loops around a still middle.'), text: q('Chỉ những kiểu rung **có nút ở đó** mới sống sót. Dây chia thành **nhiều khúc bằng nhau**, nốt cao lên.', 'Just the patterns **with a node there** survive. The string splits into **equal parts** and the note is higher.') }
          ] },
          { type: 'check', question: mc('p11db-c1', 'predict',
            q('Con chạm nhẹ ở một phần năm chiều dài dây rồi gảy. Dây rung thành mấy khúc?', 'You touch lightly a fifth of the way along the string, then pluck. How many parts does it shake in?'),
            [
              [q('Một khúc', 'One part'), q('Rung cả dây thì điểm con chạm có đứng yên được không?', 'If the whole string shook, could the touched point keep still?')],
              [q('Năm khúc', 'Five parts'), q('Chỉ khi chia đều như vậy, điểm ấy mới là nút.', 'That is how an even split puts a node there.'), true],
              [q('Hai khúc', 'Two parts'), q('Với hai khúc thì nút nằm ở đâu?', 'With two parts, where is the node?')],
              [q('Dây rung lộn xộn không ra khúc nào, vì con số lẻ thì sợi dây không biết đường đâu mà chia cho đều', 'It shakes in a mess with no parts at all, since a string has no idea how to share itself out by an odd number'), q('Ba khúc cũng là số lẻ. Dây có làm được không?', 'Three is odd too. Can a string do that?')]
            ],
            q('Chạm càng gần đầu dây thì khúc càng nhiều, nốt càng cao và càng khó bắt trúng.', 'The nearer the end you touch, the more parts, the higher the note, and the harder it is to hit.'),
            { svg: figC1, alt: q('Ngón tay chạm gần đầu dây.', 'A finger near the end of a string.') }) },
          { type: 'chain', title: q('Uốn cần, nốt trượt', 'Bend the rod, slide the note'), items: [
              { svg: figTight, alt: q('Cần bị kéo ra, dây căng.', 'The rod pulled away, the string tight.'), text: q('Dây buộc vào một **cần dẻo**. Kéo cần **ra xa** thân đàn, dây **căng hơn**, rung nhanh hơn.', 'The string is tied to a **springy rod**. Pull the rod **away** and the string is **tighter** and shakes faster.') },
              { svg: figGlide, alt: q('Đường cong trượt lên.', 'A curve gliding up.'), text: q('Tay uốn **từ từ** thì nốt **trượt** lên hay xuống, qua hết các độ cao ở giữa.', 'Bend **slowly** and the note **slides** up or down through every pitch between.') },
              { svg: figSteps, alt: q('Các bậc thang.', 'A flight of steps.'), text: q('Đàn có phím thì đi theo **bậc thang**: từ nốt này **nhảy** qua nốt kia.', 'Instruments with keys go in **steps**: they **jump** from one note to the next.') }
          ] },
          { type: 'check', question: mc('p11db-c2', 'explain',
            q('Đàn bầu luyến từ nốt này sang nốt kia mượt như giọng hát. Đàn piano thì không làm vậy được. Vì sao?', 'A dan bau can slide from note to note as smoothly as a voice. A piano cannot. Why?'),
            [
              [q('Vì đàn bầu nhỏ hơn', 'It is smaller'), q('Đàn piano đồ chơi có luyến được không?', 'Can a toy piano slide between notes?')],
              [q('Vì đàn bầu ra đời lâu rồi', 'It is older'), q('Tuổi của đàn có làm nốt trượt đi không?', 'Does age make a note slide?')],
              [q('Cần đàn đổi độ căng từ từ; dây piano thì căng cố định', 'The rod changes the tension little by little; piano strings are fixed'), q('Độ căng trượt thì độ cao trượt theo.', 'When tension slides, pitch slides.'), true],
              [q('Vì mỗi phím piano có một chú lính gác canh rất nghiêm, không cho nốt nhạc nào bước qua nhà của nốt bên cạnh', 'Because each piano key has a very strict little guard who lets no note step across into the house of the next note'), q('Tháo hết phím ra thì có thấy ai không?', 'Take off the keys: is anybody there?')]
            ],
            q('Đàn violin cũng luyến được, nhưng theo cách khác: ngón tay trượt làm đổi chiều dài đoạn dây rung.', 'A violin can slide too, but in another way: a moving finger changes the length that shakes.'),
            { svg: figC2, alt: q('Phím đàn piano và cần đàn bầu.', 'Piano keys and a bending rod.') }) },
          { type: 'chain', title: q('Tiếng đàn tới tai con', 'From string to ear'), items: [
              { svg: figBox, alt: q('Thùng đàn phát ra âm.', 'A body sending out sound.'), text: q('Sợi dây mảnh đẩy được rất ít không khí. **Thùng đàn** bằng gỗ rung theo, làm tiếng **to hơn**.', 'A thin string moves very little air. The wooden **body** shakes with it and makes it **louder**.') },
              { svg: figVoice, alt: q('Các đường lên, xuống, uốn.', 'Lines rising, falling and curling.'), text: q('Tiếng Việt có **sáu thanh**, lên xuống liên tục. Đàn bầu trượt nốt được nên **giống giọng nói**.', 'Vietnamese has **six tones** that rise and fall. The dan bau can slide, so it **sounds like speech**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi dây rung thành một kiểu duy nhất. Thật ra nhiều kiểu rung cùng lúc, và chính vậy mới có âm sắc.', 'We treat the string as shaking in one pattern. Really several go on at once, and that gives the tone colour.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: điểm nào đang bị giữ yên, và dây căng hơn hay chùng hơn trước?', 'Ask: which point is held still, and is the string tighter or slacker than before?') },
        keyPoints: [
          { svg: figTouch, alt: q('Chạm nhẹ.', 'Touch lightly.'), text: q('Điểm chạm thành nút, dây phải chia khúc.', 'The touched point is a node; the string splits.') },
          { svg: figTwo, alt: q('Nhiều khúc.', 'More parts.'), text: q('Bao nhiêu khúc thì tần số gấp bấy nhiêu.', 'Frequency multiplies by the number of parts.') },
          { svg: figTight, alt: q('Uốn cần.', 'Bend the rod.'), text: q('Căng hơn thì nốt cao hơn.', 'Tighter means higher.') }
        ],
        links: [
          { lesson: 'p11-standing', note: q('Con đã biết sóng dừng có nút và bụng. Người chơi đàn bầu tự tay đặt cái nút ấy.', 'You know standing waves have nodes and antinodes. A dan bau player places the node by hand.') },
          { lesson: 'p11-timbre', note: q('Con đã biết một nốt là nhiều hoạ âm cùng vang. Chạm vào dây là cách lọc bớt hoạ âm.', 'You know a note is many harmonics at once. Touching the string filters some of them out.') }
        ]
      },
      practice: {
        questions: [
          mc('p11db-p1', 'find-error',
            q('Bạn nói: “Muốn có bồi âm thì phải ấn dây thật chặt xuống mặt đàn.” Nhầm ở đâu?', 'A friend says, “To get a harmonic, press the string hard against the board.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Ấn chặt rồi, đoạn dây bên kia ngón tay còn rung không?', 'Pressed hard, does the far side of the string still shake?')],
              [q('Phải ấn bằng hai tay', 'Use both hands'), q('Vấn đề là lực mạnh hay chỗ chạm?', 'Is it about force, or about the place?')],
              [q('Phải thổi vào dây cho nguội, vì dây nóng thì các nốt cao bốc hơi hết trước khi kịp bay tới tai người nghe', 'Blow on the string to cool it, since on a hot string the high notes all evaporate before they can get to anyone’s ear'), q('Nốt nhạc có phải là chất lỏng không?', 'Is a note a liquid?')],
              [q('Ấn chặt thì dây ngắn lại; bồi âm chỉ cần chạm nhẹ cho một điểm đứng yên', 'Pressing shortens the string; a harmonic needs just a light touch to hold one point still'), q('Chạm nhẹ thì cả hai bên ngón tay cùng rung.', 'With a light touch both sides shake.'), true]
            ],
            q('Đàn guitar ấn dây vào phím là cách thứ nhất. Đàn bầu gần như chỉ dùng cách thứ hai.', 'Guitarists mostly do the first. The dan bau relies on the second.'),
            { svg: figP1, alt: q('Dây bị ấn sát mặt gỗ.', 'A string pressed to the wood.') }),
          mc('p11db-p2', 'what-if',
            q('Người mới tập chạm lệch đi vài centimét, không trúng nút nào. Gảy lên thì nghe gì?', 'A beginner touches a few centimetres off, at no node. What do they hear on plucking?'),
            [
              [q('Nốt vẫn trong như cũ', 'The same clear note'), q('Ngón tay đang nằm ở chỗ dây đứng yên hay chỗ dây muốn rung?', 'Is the finger where the string is still, or where it wants to move?')],
              [q('Nốt trong và to hơn', 'A clearer, louder note'), q('Ngón tay cản dây thì năng lượng tăng hay giảm?', 'With a finger in the way, does energy grow or shrink?')],
              [q('Một tiếng “bụp” ngắn rồi tắt', 'A short dull thud'), q('Ngón tay cản hết các kiểu rung dễ nghe.', 'The finger blocks all the easy ways to shake.'), true],
              [q('Nghe tiếng của cây đàn hàng xóm, vì chạm nhầm nút thì sợi dây sẽ nối sang cây đàn ở gần nó nhất', 'The neighbour’s instrument, since touching the wrong node connects the string to whichever instrument is nearest'), q('Hai cây đàn có dây nào nối với nhau không?', 'Is there any string between the two?')]
            ],
            q('Vì vậy trên thân đàn thường có dấu nhỏ chỉ chỗ các nút.', 'That is why many instruments have small marks showing where the nodes are.'),
            { svg: figP2, alt: q('Ngón tay chạm lệch khỏi giữa dây.', 'A finger just off the middle.') }),
          mc('p11db-p3', 'explain',
            q('Người chơi chạm, gảy, rồi nhấc tay khỏi dây ngay lập tức. Vì sao không để tay yên đó?', 'The player touches, plucks and lifts the hand at once. Why not leave it there?'),
            [
              [q('Cho đẹp mắt', 'To look graceful'), q('Nhắm mắt nghe thì hai cách có khác nhau không?', 'With your eyes shut, would the two sound different?')],
              [q('Để tay thôi hút năng lượng, dây rung được lâu', 'So the hand stops soaking up energy and the string rings on'), q('Kiểu rung đã chọn xong, tay hết việc.', 'The pattern is set; the hand’s job is done.'), true],
              [q('Cho tay đỡ lạnh', 'To keep the hand warm'), q('Dây đàn có lạnh như nước đá không?', 'Is a string as cold as ice?')],
              [q('Để đổi sang nốt trầm hơn', 'To drop to a lower note'), q('Nhấc tay rồi, kiểu rung chia khúc có tự mất ngay không?', 'Once the hand lifts, does the split pattern vanish at once?')]
            ],
            q('Da tay mềm nên tắt rung rất nhanh. Người chơi cũng dùng chính cách ấy khi muốn ngắt tiếng.', 'Skin is soft and kills a vibration fast. Players use that on purpose when they want silence.'),
            { svg: figP3, alt: q('Ngón tay nhấc lên khỏi dây.', 'A finger lifting off a string.') }),
          {
            id: 'p11db-p4', type: 'numeric', kind: 'compute',
            prompt: q('Dây buông của một cây đàn bầu rung 130 lần mỗi giây (130 Hz). Con chạm nhẹ ở 1/4 chiều dài dây rồi gảy. Tần số nghe được là bao nhiêu hertz?', 'The open string of a dan bau shakes 130 times a second (130 Hz). You touch lightly at 1/4 of its length and pluck. What frequency, in hertz, do you hear?'),
            figure: { svg: figP4, alt: q('Ngón tay chạm trên dây.', 'A finger touching a string.') },
            answer: 520, tolerance: 0, unit: q('Hz', 'Hz'),
            commonErrors: [
              { value: 32.5, feedback: q('Con chia. Chia thành nhiều khúc ngắn thì rung nhanh lên hay chậm đi?', 'You divided. Do short parts shake faster or slower?') },
              { value: 260, feedback: q('Đó là khi chạm đúng giữa dây. Ở đây con chạm chỗ khác.', 'That is for a touch halfway. Here you touched elsewhere.') }
            ],
            wrongFeedback: q('Dây chia thành mấy khúc?', 'How many parts does it split into?'),
            hint: q('Lấy tần số dây buông nhân số khúc.', 'Multiply the open frequency by the number of parts.'),
            explain: q('Gấp bốn lần tần số là cao hơn hai quãng tám.', 'Four times the frequency is two octaves up.')
          },
          {
            id: 'p11db-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp bốn cách gảy từ nốt thấp tới nốt cao.', 'Put four ways of plucking in order, from lowest note to highest.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gảy dây buông', 'Pluck the open string') },
              { text: q('Chạm ở giữa dây', 'Touch halfway') },
              { text: q('Chạm ở một phần ba dây', 'Touch a third of the way') },
              { text: q('Chạm ở một phần sáu dây', 'Touch a sixth of the way') }
            ],
            wrongFeedback: q('Đếm số khúc của mỗi cách.', 'Count the parts for each.'),
            hint: q('Một, hai, ba, rồi sáu khúc.', 'One, two, three, then six parts.'),
            explain: q('Càng nhiều khúc thì mỗi khúc càng ngắn, rung càng nhanh.', 'More parts means shorter parts, and faster shaking.')
          },
          mc('p11db-p6', 'compute',
            q('Tần số của dây tỉ lệ với căn bậc hai của lực căng. Dây đang căng 64 N và kêu 400 Hz. Con kéo cần cho lực căng lên 81 N. Nốt mới bao nhiêu?', 'A string’s frequency goes with the square root of its tension. It is at 64 N and sounds 400 Hz. You pull the rod until the tension is 81 N. What is the new note?'),
            [
              [q('450 Hz', '450 Hz'), q('400 × 9 : 8.', '400 × 9 ÷ 8.'), true],
              [q('417 Hz', '417 Hz'), q('Con cộng số newton vào số hertz. Hai thứ khác loại.', 'You added newtons to hertz. Those are different things.')],
              [q('506 Hz', '506 Hz'), q('Con nhân thẳng theo lực căng. Còn thiếu bước nào?', 'You scaled straight with tension. Which step is missing?')],
              [q('356 Hz', '356 Hz'), q('Dây căng hơn thì nốt phải lên hay xuống?', 'A tighter string: should the note rise or fall?')]
            ],
            q('Căng thêm một phần tư lực mà nốt chỉ lên một phần tám. Vì vậy tay phải kéo cần khá xa mới luyến được một quãng rộng.', 'A quarter more tension lifts the note by just an eighth. That is why a wide slide takes a long pull on the rod.'),
            { svg: figP6, alt: q('Dây bị kéo căng hai phía.', 'A string pulled at both ends.') })
        ]
      },
      apply: {
        intro: q('Cây ukulele lạc giọng, câu hát ru của mẹ, và đôi tai bị ù.', 'An out-of-tune ukulele, a lullaby, and ringing ears.'),
        questions: [
          mc('p11db-a1', 'real-world',
            q('Cây ukulele của con để mấy hôm thì mọi nốt đều nghe thấp hơn trước. Con làm gì?', 'After a few days on the shelf, every note on your ukulele sounds too low. What do you do?'),
            [
              [q('Vặn trục từng chút cho dây căng lại, vừa vặn vừa nghe', 'Turn the pegs a little at a time to tighten the strings, listening as you go'), q('Dây giãn ra nên chùng; căng lại thì nốt lên.', 'The strings had stretched; tighten and the note rises.'), true],
              [q('Vặn thật mạnh cho tới khi nghe dây kêu răng rắc, vì dây càng căng hết cỡ thì đàn càng lâu bị lạc giọng', 'Turn hard until the strings creak, since a string stretched as far as it will go takes the longest to drift again'), q('Dây đứt lúc đang căng thì bật vào đâu?', 'If a tight string snaps, where does it fly?')],
              [q('Gảy mạnh tay hơn', 'Pluck harder'), q('Gảy mạnh thì cao hơn hay to hơn?', 'Does a hard pluck make it higher, or louder?')],
              [q('Lau bụi trên thân đàn', 'Dust the body'), q('Bụi trên gỗ có làm dây chùng không?', 'Does dust on wood slacken a string?')]
            ],
            q('Khi vặn dây nên giữ mặt xa cây đàn: dây đứt có thể bật vào mắt.', 'Keep your face away while tuning: a snapping string can hit an eye.'),
            { svg: figA1, alt: q('Cây ukulele, nốt đi xuống.', 'A ukulele with notes going down.') }),
          mc('p11db-a2', 'connect',
            q('Mẹ hát ru, tới chữ “ơi” thì giọng trượt êm từ nốt thấp lên nốt cao, không đứt quãng. Trong cổ, hai dây thanh đang được kéo căng dần. Giống điều gì trong bài?', 'A mother sings a lullaby and on one word her voice slides smoothly from low to high. In her throat two vocal folds are being stretched bit by bit. What in the lesson is this like?'),
            [
              [q('Ngón tay chạm ở điểm giữa', 'A finger touching halfway'), q('Có ai chặn một điểm trên dây thanh không?', 'Is anyone holding a point on the folds?')],
              [q('Thùng đàn làm tiếng to lên', 'The box making it louder'), q('Chuyện này nói về to nhỏ hay cao thấp?', 'Is this about loudness, or pitch?')],
              [q('Nhấc tay khỏi dây', 'Lifting the hand off'), q('Cái gì đang thay đổi từ từ trong cổ?', 'What is changing slowly in her throat?')],
              [q('Tay trái uốn cần cho dây căng thêm từng chút', 'The left hand bends the rod so the string tightens bit by bit'), q('Căng dần thì cao dần.', 'Tighter by degrees, higher by degrees.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: dây thanh còn dài ra và mỏng đi khi hát cao. Dây đàn bầu gần như chỉ đổi độ căng.', 'The picture breaks at one point: vocal folds also get longer and thinner for high notes. The dan bau string changes little besides its tension.'),
            { svg: figA2, alt: q('Người hát và nốt trượt lên.', 'A singer and a rising note.') }),
          {
            id: 'p11db-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con tập đàn bầu điện bằng tai nghe, mở thật to suốt 3 tiếng. Bỏ tai nghe ra, bạn thấy tai kêu “u u” và nghe mọi người nhỏ hẳn. Bạn nói: “Kệ, mai hết.” Con nói gì?', 'Your friend practises on an electric dan bau through headphones, very loud, for 3 hours. Afterwards the ears ring and voices sound faint. “It will be gone tomorrow,” says your friend. What do you say?'),
            figure: { svg: figA3, alt: q('Người đeo tai nghe.', 'A person wearing headphones.') },
            points: [
              q('Nói dấu hiệu: ù tai, nghe nhỏ đi là tai đã bị quá sức.', 'Name the sign: ringing and faint hearing mean the ears were overloaded.'),
              q('Nói vì sao phải lo: tế bào nghe hỏng rồi thì không mọc lại.', 'Why it matters: hearing cells do not grow back once lost.'),
              q('Đề nghị: nghỉ chỗ yên tĩnh, lần sau vặn nhỏ; chưa hết thì đi khám.', 'Suggest: rest in quiet, turn it down next time; if it stays, see a doctor.')
            ],
            model: q('Ù tai với nghe nhỏ đi là tai bạn vừa bị quá sức đó. Tế bào nghe trong tai hỏng rồi thì không mọc lại đâu, nên đừng để lặp lại. Giờ bạn nghỉ chỗ yên tĩnh đi. Lần sau vặn nhỏ, tập một lúc thì tháo ra cho tai nghỉ. Mai mà còn ù hay nghe kém thì nhờ ba mẹ đưa đi khám tai liền.', 'Ringing and faint voices mean your ears were just overloaded. Hearing cells do not grow back, so do not let it happen again. Rest somewhere quiet now. Next time turn it down and take breaks. If it still rings or sounds faint tomorrow, ask your parents to take you to an ear doctor right away.'),
            explain: q('Đột nhiên nghe kém hẳn một bên tai là chuyện gấp: đi khám ngay trong ngày.', 'Sudden hearing loss in one ear is urgent: see a doctor the same day.')
          }
        ],
        mission: q('Căng một sợi thun vừa phải quanh cái hộp không nắp. Gảy nghe thử. Đoán trước: chạm thật nhẹ đúng giữa sợi thun rồi gảy một bên, nốt cao hơn hay thấp hơn? Thử, rồi thử lại với ngón tay ấn chặt. Đừng kéo thun quá căng, và giữ mặt ra xa.', 'Stretch a rubber band gently round a box with no lid. Pluck it and listen. Guess first: if you touch the exact middle very lightly and pluck one side, is the note higher or lower? Try it, then again with the finger pressed hard. Do not overstretch the band, and keep your face away.')
      },
      review: {
        cards: [
          { id: 'p11db-r1', front: q('Chạm nhẹ vào dây để làm gì?', 'Why touch the string lightly?'), back: q('Tạo một nút, dây phải chia khúc mà rung.', 'To make a node, so it shakes in parts.') },
          { id: 'p11db-r2', front: q('Chạm ở giữa dây thì tần số ra sao?', 'A touch halfway does what to the frequency?'), back: q('Gấp đôi.', 'Doubles it.') },
          { id: 'p11db-r3', front: q('Kéo cần ra xa thân đàn thì sao?', 'What if the rod is pulled away?'), back: q('Dây căng hơn, nốt cao lên.', 'The string is tighter and the note rises.') },
          { id: 'p11db-r4', front: q('Vì sao phải nhấc tay ngay?', 'Why lift the hand at once?'), back: q('Để tay không làm tắt rung.', 'So it does not kill the vibration.') },
          { id: 'p11db-r5', front: q('Thùng đàn làm gì?', 'What does the body do?'), back: q('Đẩy nhiều không khí hơn, tiếng to hơn.', 'Moves more air, so it is louder.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
