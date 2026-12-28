/* Lesson: c12-nitinol — Hợp kim nhớ hình nitinol: hai kiểu mạng, siêu đàn hồi, stent, dây niềng răng (Hoá học 12, kim loại, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-nitinol/bend-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function grid(x, slip) { var s = '', i, j; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) s += ball(x + j * 20 + slip[i], 32 + i * 20, 7.5, (i + j) % 2 ? '#93c5fd' : '#fca5a5'); return s; }
  function go(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 8) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 8) + ',' + (y + 6), c, 4); }
  function heat(x, y) { return path('M' + x + ',' + y + ' Q' + (x - 6) + ',' + (y - 7) + ' ' + x + ',' + (y - 14) + ' Q' + (x + 6) + ',' + (y - 21) + ' ' + x + ',' + (y - 28), OR, 4); }
  function glass(x) { return path('M' + (x - 24) + ',30 L' + (x - 18) + ',104 H' + (x + 18) + ' L' + (x + 24) + ',30', INK, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M58,58 Q70,30 80,58 Q90,86 72,80 Q56,70 84,48', GY, 5) + go(98, 62, 22, INK) + glass(152) + path('M152,24 V92', GY, 5) + sep(188) + ques(294, 84), 126);

  /* learning part 1 */
  var figMix = centred(ball(70, 62, 20, '#93c5fd') + big(112, 71, '+', INK, 26) + ball(152, 62, 20, '#fca5a5'), 89);
  var figCold = centred(grid(72, [9, 3, -3, -9]), 98);
  var figHot = centred(grid(68, [0, 0, 0, 0]) + heat(150, 82), 93);

  /* learning part 2 */
  var figTeach = centred(rect(62, 40, 92, 18, GY, 3) + rect(62, 66, 92, 18, GY, 3) + path('M54,62 H162', RD, 5), 92);
  var figRecipe = centred(rect(64, 30, 14, 66, '#fff', 7) + rect(67, 66, 8, 28, RD, 4, RD, 1) + rect(116, 30, 14, 66, '#fff', 7) + rect(119, 42, 8, 52, RD, 4, RD, 1), 103);
  var figSpring = centred(path('M58,82 Q76,34 94,82', GY, 5) + go(104, 62, 18, INK) + path('M130,62 H164', BL, 5), 89);

  /* learning part 3 */
  var figStent = centred(path('M56,34 Q100,46 146,34 M56,92 Q100,80 146,92', RD, 6) + path('M78,48 L90,78 L102,48 L114,78 L126,48 M78,78 L90,48 L102,78 L114,48 L126,78', BL, 3), 99);
  var figBrace = centred(rect(58, 44, 24, 42, '#fff', 8) + rect(86, 36, 24, 42, '#fff', 8) + rect(114, 44, 24, 42, '#fff', 8) + path('M54,68 Q80,68 98,56 Q116,68 142,68', BL, 4), 102);

  /* questions */
  var figC1 = card(path('M64,88 V44 Q64,32 76,32 Q88,32 88,44 V80 Q88,88 96,88 Q104,88 104,80 V52 L132,34', GY, 5) + heat(144, 96) + sep(166) + ques(283, 84), 126);
  var figGlasses = ball(74, 58, 15, '#e0f2fe') + ball(116, 58, 15, '#e0f2fe') + path('M89,56 H101', INK, 4);
  var figC2 = card(figGlasses + path('M59,54 L50,38 M131,54 L144,82', INK, 4) + path('M80,88 H108 M94,78 V100 M85,80 L103,98 M103,80 L85,98', BL, 3) + sep(164) + ques(282, 84), 126);
  var figP1 = card(path('M58,36 H92 M58,62 Q75,42 92,62 M58,88 L75,72 L92,88', BL, 5) + go(106, 62, 26, INK) + sep(152) + ques(276, 84), 126);
  var figP2 = card(path('M60,44 Q100,90 142,44', RD, 6) + heat(80, 106) + heat(122, 106) + sep(164) + ques(282, 84), 126);
  var figP3 = card(rect(70, 38, 26, 46, '#fff', 8) + rect(106, 38, 26, 46, '#fff', 8) + path('M58,61 H144', BL, 4) + sep(164) + ques(282, 84), 126);
  var figP4 = card(rect(66, 44, 70, 34, GY, 5) + path('M56,96 H146', INK, 4) + sep(164) + ques(282, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M58,48 H132', GY, 6) + path('M58,78 H132', GY, 6) + path('M136,78 H146', RD, 6) + sep(164) + ques(282, 84), 126);
  var figA1 = card(rect(64, 36, 26, 44, '#fff', 8) + rect(94, 36, 26, 44, '#fff', 8) + path('M58,58 H128 L148,44', BL, 4) + sep(168) + ques(284, 84), 126);
  var figA2 = card(ball(66, 40, 9, '#fcd9b6') + path('M66,49 V88', INK, 4) + ball(96, 40, 9, '#fcd9b6') + path('M96,49 V88', INK, 4) + ball(126, 40, 9, '#fcd9b6') + path('M126,49 V88', INK, 4) + sep(156) + ques(278, 84), 126);
  var figA3 = card(path('M56,62 H146', '#78350f', 14) + rect(84, 44, 34, 36, '#cbd5e1', 4) + rect(94, 54, 14, 16, '#fff', 2) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(grid(68, [0, 0, 0, 0]) + heat(150, 82), 93);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-nitinol',
    version: 1,
    minutes: 45,
    summary: q('Nitinol là hợp kim nickel và titanium. Lúc nguội, bẻ nó chỉ làm các hàng nguyên tử đổi hướng nghiêng; nóng lên, chúng đứng vuông và dáng cũ trở về.', 'Nitinol is an alloy of nickel and titanium. Bent cool, its rows of atoms just lean another way; warmed, they stand square and the old shape returns.'),
    terms: [q('hợp kim nhớ hình', 'shape memory alloy'), q('nitinol', 'nitinol'), q('mạng tinh thể', 'crystal lattice'), q('siêu đàn hồi', 'superelastic')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dương biết tuốt', verified: '2026-12-27', title: q('Hợp kim nitinol có khả năng ghi nhớ hình dạng', 'Nitinol, the alloy that remembers its shape (Vietnamese)'), url: 'https://www.youtube.com/watch?v=aSd8lUdipLU' },
      { kind: 'video', lang: 'en', source: 'Voltage Brief', verified: '2026-12-27', title: q('Hợp kim nhớ hình nitinol hoạt động ra sao (tiếng Anh)', 'How nitinol shape memory alloy works'), url: 'https://www.youtube.com/watch?v=p18hdmabR2o' }
    ],
    steps: {
      hook: {
        scenario: q('Một sợi dây kim loại bị vò rối. Thả vào ly nước nóng, nó bật ra thẳng băng như chưa hề có ai đụng tới.', 'A metal wire has been crumpled into a tangle. Dropped into a glass of hot water, it snaps out dead straight, as if nobody had touched it.'),
        prompt: q('Nó về dáng cũ nhờ đâu?', 'What brings the old shape back?'),
        figure: { svg: figHook, alt: q('Sợi dây rối và sợi dây thẳng trong ly.', 'A tangled wire, and a straight one in a glass.') },
        options: [
          { text: q('Nước nóng đẩy cho nó thẳng', 'Hot water pushes it straight') },
          { text: q('Trong ruột có lò xo nhỏ xíu', 'Tiny springs are hidden inside') },
          { text: q('Các hàng nguyên tử đứng lại như cũ', 'Its rows of atoms stand as before') }
        ],
        answer: 2,
        reveal: q('Các hàng nguyên tử. Lúc nguội, chúng nằm nghiêng, bẻ dây chỉ làm chúng nghiêng kiểu khác. Không nguyên tử nào đổi hàng xóm. Nóng lên, chúng đứng vuông trở lại, và cả sợi dây về dáng cũ.', 'The rows of atoms. Cool, they lean, and bending the wire just makes them lean another way. No atom trades neighbours. Warmed, they stand square again and the whole wire goes back to its old shape.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-nitinol/bend-lab',
        tasks: [
          { id: 'c12nt-t1', auto: true, text: q('Mở Có về không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it come back. Get 4 cases right on the first guess.') },
          { id: 'c12nt-t2', auto: true, text: q('Mở Soi hàng nguyên tử. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Look at the rows. Get 4 cases right on the first guess.') },
          { id: 'c12nt-t3', auto: false, text: q('Tìm trong nhà ba món bóp nhẹ rồi buông thì về dáng cũ, và ba món giữ luôn dáng mới. Món nào làm bằng kim loại? Kể rồi đánh dấu.', 'Find three things at home that return after a gentle squeeze, and three that keep the new shape. Which are metal? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai cách đứng của nguyên tử', 'Two ways for atoms to stand'), items: [
              { svg: figMix, alt: q('Nguyên tử nickel và nguyên tử titanium.', 'A nickel atom and a titanium atom.'), text: q('**Nitinol** là hợp kim của **nickel** và **titanium**, số nguyên tử hai bên gần bằng nhau.', '**Nitinol** is an alloy of **nickel** and **titanium**, with nearly equal numbers of atoms.') },
              { svg: figCold, alt: q('Các hàng nguyên tử nằm nghiêng.', 'Rows of atoms leaning.'), text: q('Lúc **nguội**, các hàng nguyên tử nằm **nghiêng**. Bẻ dây chỉ làm chúng **đổi hướng nghiêng**.', 'When **cool**, the rows of atoms **lean**. Bending the wire just **changes which way** they lean.') },
              { svg: figHot, alt: q('Các hàng nguyên tử đứng vuông khi nóng.', 'Rows standing square in the heat.'), text: q('Khi **nóng**, chúng đứng **vuông vức**. Chỉ có một cách đứng như thế, nên **dáng cũ** trở về.', 'When **hot**, they stand **square**. There is just one way to do that, so the **old shape** returns.') }
          ] },
          { type: 'check', question: mc('c12nt-c1', 'predict',
            q('Con bẻ cong một cái kẹp giấy bằng thép, rồi thả vào nước nóng. Nó ra sao?', 'You bend a steel paper clip out of shape and drop it into hot water. What happens?'),
            [
              [q('Thẳng lại từ từ', 'It slowly straightens'), q('Hàng nguyên tử của thép có nhớ chỗ cũ không?', 'Do the atoms in steel keep a memory of their old places?')],
              [q('Vẫn cong, vì các lớp nguyên tử đã trượt sang chỗ mới', 'It stays bent; its layers of atoms have slid to new places'), q('Hàng xóm đã đổi thì không còn đường về.', 'With new neighbours there is no way back.'), true],
              [q('Cong thêm', 'It bends further'), q('Nước nóng có đẩy vào phía nào không?', 'Does hot water push it one way?')],
              [q('Tan ra', 'It melts'), q('Thép chảy ở khoảng bao nhiêu độ?', 'At what temperature does steel melt?')]
            ],
            q('Thép vẫn đàn hồi nếu chỉ uốn nhẹ. Quá một mức thì các lớp bắt đầu trượt.', 'Steel is springy if bent just a little. Past a limit, the layers begin to slide.'),
            { svg: figC1, alt: q('Kẹp giấy bị bẻ và hơi nóng.', 'A bent paper clip and heat.') }) },
          { type: 'chain', title: q('Dạy dáng, chọn nhiệt độ', 'Teach a shape, choose a temperature'), items: [
              { svg: figTeach, alt: q('Sợi dây kẹp thẳng giữa hai tấm nóng.', 'A wire clamped straight between hot plates.'), text: q('Muốn dạy: kẹp dây vào **khuôn**, nung khoảng **500 °C** rồi làm nguội. Dây sẽ nhớ **dáng của khuôn**.', 'To teach it, clamp the wire in a **mould**, heat to about **500 °C**, then cool. It will remember **that shape**.') },
              { svg: figRecipe, alt: q('Hai nhiệt kế chỉ hai mức.', 'Two thermometers at two levels.'), text: q('Pha thêm **một chút nickel** là **nhiệt độ đổi kiểu** hạ xuống nhiều. Nhà máy chỉnh nó theo việc cần làm.', 'A **touch more nickel** lowers the **switching temperature** a lot. Factories tune it to the job.') },
              { svg: figSpring, alt: q('Dây cong bật thẳng ngay.', 'A bent wire springs straight.'), text: q('Loại đổi kiểu **dưới nhiệt độ phòng** thì bẻ xong **buông ra là về**. Đó là **siêu đàn hồi**.', 'A type that switches **below room temperature** springs back **as soon as you let go**. That is **superelastic**.') }
          ] },
          { type: 'check', question: mc('c12nt-c2', 'explain',
            q('Gọng kính nitinol bẻ xong buông ra là thẳng. Thợ làm nó thật lạnh rồi bẻ: nó nằm cong luôn, để ấm lên mới thẳng. Vì sao?', 'Nitinol glasses spring straight when let go. Chilled hard and then bent, they stay bent until they warm up. Why?'),
            [
              [q('Lạnh làm titanium tan ra', 'Cold melts the titanium'), q('Lạnh đi thì kim loại chảy hay đặc?', 'Does cooling melt a metal?')],
              [q('Kính bị đóng băng', 'The glasses have ice on them'), q('Lau hết băng thì gọng có khác không?', 'Would wiping the ice off change anything?')],
              [q('Lạnh quá thì các hàng sang kiểu nghiêng, mềm và nằm yên chỗ bị bẻ', 'Cold enough, its rows switch to the leaning pattern, soft and content to stay'), q('Ấm lên, chúng lại đứng vuông.', 'Warmed, they stand square again.'), true],
              [q('Vì lúc lạnh người thợ mang găng tay dày nên bẻ mạnh hơn, còn lúc ấm thì tay trần nên bẻ nhẹ hơn nhiều', 'Because in the cold the worker wears thick gloves and bends harder, while bare hands in the warm are gentler'), q('Nếu bẻ mạnh như nhau thì sao?', 'What if both bends were equally hard?')]
            ],
            q('Vậy hai loại dây là cùng một trò, chỉ khác nhiệt độ mà hàng nguyên tử đổi kiểu.', 'So both wires play the same trick. They differ in the temperature at which the rows switch.'),
            { svg: figC2, alt: q('Gọng kính cong và bông tuyết.', 'Bent glasses and a snowflake.') }) },
          { type: 'chain', title: q('Vào cơ thể người', 'Into the body'), items: [
              { svg: figStent, alt: q('Ống lưới mở trong mạch máu.', 'A mesh tube open in a blood vessel.'), text: q('**Stent** nitinol được bóp nhỏ để luồn vào **mạch máu hẹp**. Tới nơi, nó **bung ra** và giữ cho mạch mở.', 'A nitinol **stent** is squeezed small to slip into a **narrow vessel**. There it **opens out** and holds the vessel open.') },
              { svg: figBrace, alt: q('Dây cung uốn theo răng lệch.', 'An archwire bent to follow a crooked tooth.'), text: q('**Dây niềng răng** bị uốn theo răng lệch. Nó cứ **đòi về** hình vòng cung, và răng nhích theo.', 'A **brace wire** is bent to follow crooked teeth. It keeps **trying to return** to its arch, and the teeth follow.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ các hàng nguyên tử trên mặt phẳng. Thật ra tinh thể có ba chiều, và nhiều vùng nghiêng khác nhau nằm xen kẽ.', 'We draw rows of atoms on a flat page. Real crystals are three-dimensional, with many regions leaning different ways.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nguyên tử chỉ nghiêng đi, hay đã đổi hàng xóm?', 'Ask: did the atoms just lean, or have they changed neighbours?') },
        keyPoints: [
          { svg: figCold, alt: q('Nguội.', 'Cool.'), text: q('Hàng nghiêng, mềm, dễ bẻ.', 'Leaning rows, soft, easy to bend.') },
          { svg: figHot, alt: q('Nóng.', 'Hot.'), text: q('Hàng vuông, dáng cũ trở về.', 'Square rows; the old shape returns.') },
          { svg: figTeach, alt: q('Dạy.', 'Taught.'), text: q('Nung trong khuôn thì có dáng mới.', 'Heating in a mould sets a new shape.') }
        ],
        links: [
          { lesson: 'c12-metals', note: q('Con đã biết kim loại dẻo vì các lớp trượt lên nhau. Nitinol có thêm một cách biến dạng khác: nghiêng mà không trượt.', 'You know metals are malleable because layers slide. Nitinol has another way to give: it leans without sliding.') },
          { lesson: 'c12-corrosion', note: q('Con đã biết lớp oxide mỏng che chở kim loại. Titanium cũng có lớp như thế, nhờ vậy nitinol nằm được trong cơ thể.', 'You know a thin oxide skin can guard a metal. Titanium has one too, which helps nitinol last inside the body.') }
        ]
      },
      practice: {
        questions: [
          mc('c12nt-p1', 'find-error',
            q('Bạn nói: “Dây nitinol nhớ hết mọi dáng nó từng bị bẻ.” Nhầm ở đâu?', 'A friend says, “Nitinol wire remembers every shape it was ever bent into.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bẻ mười lần, nước nóng cho ra mấy dáng?', 'Bend it ten ways: how many shapes does hot water bring out?')],
              [q('Phải nói là nhớ hai dáng cuối', 'It should say the last two'), q('Thả vào nước nóng, nó phân vân không?', 'Does it hesitate in hot water?')],
              [q('Dây nitinol nhớ bằng một con chip nhỏ, mà chip thì chỉ đủ chỗ lưu những dáng nào có chụp ảnh lại thôi', 'The wire remembers with a tiny chip, and the chip has room just for the shapes somebody has photographed'), q('Cắt đôi sợi dây, hai nửa còn nhớ không?', 'Cut the wire: do both halves still remember?')],
              [q('Nó chỉ về một dáng, dáng đã được nung trong khuôn', 'It goes back to one shape, the one it was heated in'), q('Mọi lần bẻ nguội sau đó đều bị xoá.', 'Every cold bend after that is wiped away.'), true]
            ],
            q('“Nhớ” là cách nói cho vui. Dây không có não; các hàng nguyên tử chỉ có một cách đứng vuông.', '“Remember” is a playful word. The wire has no brain; its rows have just one way to stand square.'),
            { svg: figP1, alt: q('Ba dáng dây khác nhau.', 'Three shapes of wire.') }),
          mc('c12nt-p2', 'what-if',
            q('Thợ kẹp sợi dây thẳng vào khuôn cong, rồi nung lại tới khoảng 500 °C và để nguội. Về sau, vò nó rồi thả vào nước nóng thì sao?', 'A worker clamps the straight wire in a curved mould, heats it to about 500 °C again and lets it cool. Crumpled later and put in hot water, what does it do?'),
            [
              [q('Vẫn thẳng ra như xưa', 'It goes straight as before'), q('Lần nung mới đã làm gì với các nguyên tử?', 'What did the new heating do to the atoms?')],
              [q('Không còn nhớ gì', 'It has no memory left'), q('Cách nung này giống hay khác lần dạy đầu?', 'Is this heating like the first lesson or not?')],
              [q('Về dáng cong của khuôn', 'It takes the curve of the mould'), q('Dây vừa được dạy lại.', 'The wire has been taught again.'), true],
              [q('Lúc thẳng lúc cong, cứ đổi qua đổi lại mãi trong nước vì nó phải nhớ cả hai dáng cùng một lúc', 'It flips between straight and curved for ever in the water, since it has to remember both shapes at once'), q('Có hai cách đứng vuông cùng lúc không?', 'Can there be two square patterns at once?')]
            ],
            q('Nước nóng 80 °C chỉ gọi dáng cũ về. Phải nóng hơn nhiều thì mới dạy được dáng mới.', 'Hot water at 80 °C just calls the shape back. Teaching a new one takes far more heat.'),
            { svg: figP2, alt: q('Sợi dây cong trên lửa.', 'A curved wire over heat.') }),
          mc('c12nt-p3', 'explain',
            q('Mới niềng răng, nha sĩ hay dùng dây nitinol mảnh thay vì dây thép. Dây ấy kéo răng nhẹ mà đều suốt nhiều tuần. Vì sao làm được vậy?', 'At the start of braces, dentists often use thin nitinol wire in place of steel. It pulls gently and steadily for weeks. How?'),
            [
              [q('Vì nitinol nặng hơn thép', 'Nitinol is heavier than steel'), q('Sức nặng của sợi dây mảnh có kéo nổi răng không?', 'Can the weight of a thin wire move teeth?')],
              [q('Nó dãn được nhiều mà lực gần như không đổi, nên răng nhích rồi dây vẫn còn kéo', 'It can stretch a lot at nearly the same force, so it still pulls after teeth shift'), q('Dây thép thì răng nhích chút là hết lực.', 'With steel, a small shift uses up the pull.'), true],
              [q('Vì dây nitinol có keo', 'It is coated in glue'), q('Keo thì giữ yên hay kéo đi?', 'Does glue hold still or pull?')],
              [q('Vì miệng lạnh', 'Mouths are cold'), q('Trong miệng khoảng bao nhiêu độ?', 'How warm is a mouth?')]
            ],
            q('Khi răng đã gần thẳng, nha sĩ có thể đổi sang dây thép cứng hơn để chỉnh cho chính xác.', 'Once teeth are nearly straight, the dentist may move to stiffer steel for exact shaping.'),
            { svg: figP3, alt: q('Dây cung trên hai chiếc răng.', 'A wire across two teeth.') }),
          {
            id: 'c12nt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một thỏi nitinol 535 g có số mol Ni bằng số mol Ti. Lấy Ni = 59 g/mol, Ti = 48 g/mol. Trong thỏi có bao nhiêu gam nickel?', 'A 535 g bar of nitinol has as many moles of Ni as of Ti. Take Ni = 59 g/mol and Ti = 48 g/mol. How many grams of nickel does it hold?'),
            figure: { svg: figP4, alt: q('Thỏi hợp kim.', 'A bar of alloy.') },
            answer: 295, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 267.5, feedback: q('Con chia đôi khối lượng. Số mol bằng nhau, vậy mỗi mol nặng có bằng nhau không?', 'You halved the mass. Equal moles, but do the moles weigh the same?') },
              { value: 240, feedback: q('Đó là khối lượng titanium. Đề hỏi kim loại kia.', 'That is the mass of titanium. The question asks for the other metal.') }
            ],
            wrongFeedback: q('Ghép 1 mol Ni với 1 mol Ti thì nặng bao nhiêu?', 'What do 1 mole of Ni and 1 mole of Ti weigh together?'),
            hint: q('Mỗi cặp nặng 59 + 48 gam. Có mấy cặp?', 'Each pair weighs 59 + 48 grams. How many pairs?'),
            explain: q('Hơn một nửa khối lượng nitinol là nickel. Con số này cần cho câu chuyện dị ứng ở phần sau.', 'Over half the mass of nitinol is nickel. That will matter in an allergy story later.')
          },
          {
            id: 'c12nt-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc dạy dáng tới lúc sợi dây tự thẳng: xếp thứ tự.', 'From teaching a shape to the wire straightening: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Kẹp thẳng trong khuôn và nung thật nóng', 'Clamp it straight in a mould and heat it strongly') },
              { text: q('Để nguội, các hàng chuyển sang kiểu nghiêng', 'Let it cool; the rows switch to leaning') },
              { text: q('Vò cong lúc nguội', 'Crumple it while cool') },
              { text: q('Nhúng nước nóng, các hàng đứng vuông và dây thẳng', 'Dip in hot water; rows stand square and it straightens') }
            ],
            wrongFeedback: q('Phải có dáng để nhớ trước đã.', 'First it needs a shape to remember.'),
            hint: q('Dạy, nguội, vò, nóng.', 'Teach, cool, crumple, heat.'),
            explain: q('Ba bước sau lặp lại được rất nhiều lần, không cần dạy lại.', 'The last three steps can be repeated many times without teaching again.')
          },
          mc('c12nt-p6', 'compute',
            q('Một loại dây nitinol dãn tối đa 8% mà vẫn về được dáng cũ. Đoạn dây 25 cm được kéo dãn thêm nhiều nhất bao nhiêu?', 'One nitinol wire can stretch by up to 8% and still return. By how much, at most, may a 25 cm piece be stretched?'),
            [
              [q('2 cm', '2 cm'), q('8% của 25.', '8% of 25.'), true],
              [q('27 cm', '27 cm'), q('Đó là chiều dài sau khi kéo. Đề hỏi phần dãn thêm.', 'That is the length after stretching. The question asks for the extra.')],
              [q('0,2 cm', '0.2 cm'), q('Lệch một hàng. 1% của 25 cm là bao nhiêu?', 'One place out. What is 1% of 25 cm?')],
              [q('8 cm', '8 cm'), q('Con lấy phần trăm làm xăng-ti-mét.', 'You took a percentage for centimetres.')]
            ],
            q('Dây thép thường chỉ dãn chưa tới 1% là đã không về hẳn nữa.', 'Ordinary steel wire fails to return fully after stretching by less than 1%.'),
            { svg: figP6, alt: q('Dây trước và sau khi kéo.', 'A wire before and after stretching.') })
        ]
      },
      apply: {
        intro: q('Dây niềng đâm vào má, đội diễu hành, và chiếc khoá thắt lưng gây ngứa.', 'A brace wire in the cheek, a marching band, and an itchy belt buckle.'),
        questions: [
          mc('c12nt-a1', 'real-world',
            q('Dây cung niềng răng của chị con tuột ra, đầu dây đâm vào má. Tối rồi, phòng khám đóng cửa. Nên làm gì trước?', 'Your older cousin’s brace wire has slipped and pokes the cheek. It is late and the clinic is shut. What comes first?'),
            [
              [q('Bọc đầu dây bằng sáp nha khoa, sáng mai gọi phòng khám', 'Cover the tip with dental wax and call the clinic in the morning'), q('Sáp che đầu nhọn, còn dây để người có nghề lo.', 'Wax covers the point; the wire is a job for a professional.'), true],
              [q('Lấy kềm bẻ quặp đầu dây vào, vì dây này nhớ dáng nên bẻ sao cũng được, nó tự biết đường về chỗ cũ', 'Bend the tip in with pliers, since this wire has a memory and will find its own way back however you treat it'), q('Kềm trượt trong miệng thì trúng vào đâu?', 'If pliers slip in a mouth, what do they hit?')],
              [q('Ngậm nước thật nóng', 'Hold very hot water in the mouth'), q('Nước nóng làm dây thế nào, làm miệng thế nào?', 'What does it do to the wire, and to the mouth?')],
              [q('Rút hết dây ra', 'Pull the whole wire out'), q('Rút ra rồi răng sẽ ra sao?', 'What would the teeth do then?')]
            ],
            q('Nếu nuốt phải mảnh dây mà ho sặc hay khó thở thì gọi 115 ngay.', 'If a piece is swallowed and there is choking or trouble breathing, call 115 at once.'),
            { svg: figA1, alt: q('Đầu dây chìa ra ngoài răng.', 'A wire tip sticking out past the teeth.') }),
          mc('c12nt-a2', 'connect',
            q('Đội diễu hành nghỉ giải lao, ai cũng nghiêng ngả nhưng vẫn đứng cạnh người cũ. Còi thổi, cả đội thẳng tắp lại. Giống điều gì trong bài?', 'A marching band takes a break. Everyone slouches but keeps the same neighbours. A whistle blows and the lines are perfect again. What in the lesson is this like?'),
            [
              [q('Lon nhôm bóp méo', 'A squashed can'), q('Trong lon ấy, nguyên tử có giữ hàng xóm không?', 'In that can, do atoms keep their neighbours?')],
              [q('Nickel nặng hơn titanium', 'Nickel outweighs titanium'), q('Chuyện này có ai nặng ai nhẹ không?', 'Is anyone heavier in this story?')],
              [q('Thép chảy ra khi nung', 'Steel melting'), q('Có ai rời khỏi hàng đi lung tung không?', 'Does anyone wander off?')],
              [q('Nguyên tử nitinol chỉ ngả nghiêng, không đổi chỗ, nên gặp nóng là đứng lại như cũ', 'Nitinol atoms just tilt without trading places, so heat sets them back as they were'), q('Giữ được hàng xóm là giữ được đường về.', 'Keep your neighbours and you keep the way back.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người nghe còi rồi tự đứng thẳng. Nguyên tử không nghe gì, chúng chỉ theo kiểu xếp bền nhất ở nhiệt độ ấy.', 'The picture breaks at one point: people hear and obey. Atoms hear nothing; they settle into the pattern most stable at that temperature.'),
            { svg: figA2, alt: q('Ba người đứng thẳng hàng.', 'Three people in a straight line.') }),
          {
            id: 'c12nt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hễ đeo thắt lưng có khoá nickel là ngứa đỏ da. Tuần sau bạn đi niềng răng và nói “hai chuyện đâu liên quan”. Con nói gì?', 'Whenever your friend wears a belt with a nickel buckle, the skin turns red and itchy. Braces are due next week. “Those two things are not connected,” says your friend. What do you say?'),
            figure: { svg: figA3, alt: q('Khoá thắt lưng kim loại.', 'A metal belt buckle.') },
            points: [
              q('Nối hai chuyện: nhiều loại dây niềng có nickel, nitinol thì quá nửa.', 'The link: many brace wires hold nickel; nitinol is over half nickel.'),
              q('Đề nghị: kể cho nha sĩ biết trước khi gắn dây.', 'Suggest: tell the dentist before the wire goes in.'),
              q('Cho biết còn đường khác: có loại dây ít hoặc không có nickel.', 'There is another way: some wires have little or no nickel.')
            ],
            model: q('Có liên quan đó. Da bạn ngứa có thể là do nickel, mà dây niềng nitinol có hơn nửa khối lượng là nickel. Không phải ai ngứa da cũng bị trong miệng, nhưng bạn nên kể cho nha sĩ trước khi gắn. Có loại dây ít hoặc không có nickel để thay.', 'They are connected. The itch may come from nickel, and over half the mass of a nitinol brace wire is nickel. Not everyone who itches reacts in the mouth, but tell the dentist before the wire goes in. There are wires with little or no nickel.'),
            explain: q('Gắn dây rồi mà miệng sưng, đỏ, rát thì gọi phòng khám. Sưng môi lưỡi hay khó thở thì gọi 115 ngay.', 'If the mouth turns sore, red or puffy afterwards, call the clinic. For swollen lips or tongue, or trouble breathing, call 115 at once.')
          }
        ],
        mission: q('Lấy một thanh nhựa dẻo hoặc cây thước nhựa mềm, uốn nhẹ 1 cm rồi buông, sau đó 2 cm, 3 cm. Đoán trước: buông ra nó có về hẳn không? Dừng trước khi nó kêu răng rắc. Rồi thử y vậy với một sợi dây kẽm bọc nhựa.', 'Take a soft plastic ruler, bend it 1 cm and let go, then 2 cm, then 3 cm. Guess first: does it return fully? Stop before it creaks. Then do the same with a plastic-coated garden tie.')
      },
      review: {
        cards: [
          { id: 'c12nt-r1', front: q('Nitinol gồm hai kim loại nào?', 'Which two metals make nitinol?'), back: q('Nickel và titanium.', 'Nickel and titanium.') },
          { id: 'c12nt-r2', front: q('Lúc nguội, bẻ dây thì hàng nguyên tử ra sao?', 'Bent cool, what do its rows do?'), back: q('Đổi hướng nghiêng, không đổi hàng xóm.', 'They lean another way and keep their neighbours.') },
          { id: 'c12nt-r3', front: q('Nóng lên thì sao?', 'And when heated?'), back: q('Đứng vuông lại, dáng cũ trở về.', 'They stand square and the old shape returns.') },
          { id: 'c12nt-r4', front: q('Dạy dáng mới bằng cách nào?', 'How is a new shape taught?'), back: q('Kẹp vào khuôn, nung rất nóng rồi làm nguội.', 'Clamp it in a mould, heat strongly, then cool.') },
          { id: 'c12nt-r5', front: q('Siêu đàn hồi là gì?', 'What does superelastic mean?'), back: q('Bẻ nhiều mà buông ra là về ngay.', 'Bent a lot, it springs back on release.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
