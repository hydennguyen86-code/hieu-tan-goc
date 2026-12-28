/* Lesson: b12-pug — Chó mặt ngắn: chọn lọc nhân tạo, ít con gốc, giao phối gần, đường thở nghẽn (Sinh học 12, di truyền quần thể, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-pug/breed-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bae6fd', GY = '#cbd5e1', DG = '#475569', SK = '#fed7aa', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', TN = '#fcd9a5', PK = '#f9a8d4';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function dog(x, y, m, c) { return '<ellipse cx="' + (x + 12 + m / 2) + '" cy="' + (y + 8) + '" rx="' + (8 + m / 2) + '" ry="9" fill="' + (c || TN) + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x, y, 18, c || TN) + '<path d="M' + (x - 14) + ',' + (y - 12) + ' Q' + (x - 26) + ',' + (y - 6) + ' ' + (x - 20) + ',' + (y + 12) + ' Q' + (x - 10) + ',' + (y + 6) + ' ' + (x - 14) + ',' + (y - 12) + ' Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="2"/>' + ball(x + 6, y - 5, 3, INK) + ball(x + 18 + m, y + 4, 4, INK); }
  function gen(x, y, a, b) { return rect(x - 13, y - 16, 10, 32, a, 5) + rect(x + 3, y - 16, 10, 32, b, 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(dog(92, 74, 0) + path('M124,46 H136 L124,60 H136 M140,20 H152 L140,34 H152', BL, 4) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figFew = centred(gen(74, 40, RD, BL) + gen(74, 88, BL, BL) + path('M94,64 H112 M105,57 L113,64 L105,71', DG, 4) + gen(134, 24, BL, RD) + gen(134, 64, BL, BL) + gen(134, 104, RD, BL), 96);
  var figPick = centred(dog(80, 34, 16) + dog(80, 90, 0) + path('M126,88 L134,98 L150,76', GN, 5) + path('M130,22 L146,38 M146,22 L130,38', RD, 5), 95);
  var figHomo = centred(gen(78, 34, YL, RD) + gen(130, 34, YL, RD) + path('M82,56 L100,74 M126,56 L108,74', DG, 4) + gen(104, 94, RD, RD), 96);

  /* learning part 2 */
  var figFace = centred(dog(76, 34, 20) + dog(76, 92, 0), 114);
  var figBlock = centred(path('M56,44 H152 M56,86 H86 Q104,46 122,86 H152', INK, 5) + path('M60,64 H84 M76,57 L85,64 L76,71', BL, 5) + path('M104,50 V60', RD, 6), 96);
  var figHeat = centred(dog(84, 60, 2) + '<path d="M98,76 Q108,76 108,90 Q102,98 96,88 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + ball(140, 28, 11, YL), 93);

  /* learning part 3 */
  var figTest = centred(dog(78, 48, 6) + path('M78,72 Q80,104 110,102 Q132,100 132,82', DG, 4) + ball(132, 74, 9, GY), 101);
  var figAsk = centred(ball(74, 42, 14, SK) + path('M74,58 V88 L64,108 M74,88 L84,108', INK, 5) + rect(108, 28, 42, 56, WH, 3) + path('M116,42 L121,48 L130,36 M116,62 L121,68 L130,56 M134,44 H144 M134,64 H144', GN, 4), 95);

  /* questions */
  var figC1 = card(gen(84, 40, YL, RD) + path('M84,62 V78 M77,71 L84,79 L91,71', DG, 4) + ball(66, 98, 9, TN) + ball(90, 98, 9, TN) + ball(114, 98, 9, TN) + ball(138, 98, 9, TN) + sep(172) + ques(286, 84), 126);
  var figC2 = card(dog(78, 34, 0) + dog(78, 90, 20, '#d6a77a') + path('M136,62 V82 M126,72 H146', DG, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(58, 78, 92, 28, LB, 10) + dog(88, 66, 0) + path('M124,30 H136 L124,44 H136', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(dog(78, 34, 0) + dog(78, 90, 12) + sep(172) + ques(286, 84), 126);
  var figP3 = card(path('M60,110 V60 M60,60 L48,78 M60,60 L74,78 M60,40 L50,58 M60,40 L70,58', '#15803d', 6) + dog(108, 74, 22, GY) + sep(172) + ques(286, 84), 126);
  var figP4 = card(gen(76, 60, YL, YL) + gen(104, 60, YL, RD) + gen(132, 60, RD, RD) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(80, 62, 24, LB) + ball(136, 62, 8, LB) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(58, 98, 92, 8, GN, 2) + dog(88, 76, 0) + ball(138, 28, 11, YL) + path('M112,90 Q118,94 116,98', PK, 6) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M70,108 V60 M104,108 V60 M138,108 V60', '#15803d', 8) + path('M70,60 Q58,44 56,64 M70,60 Q82,44 84,64 M104,60 Q92,44 90,64 M104,60 Q116,44 118,64 M138,60 Q126,44 124,64 M138,60 Q150,44 152,64', GN, 6) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(76, 40, 14, SK) + path('M76,56 V88 L66,108 M76,88 L86,108 M76,68 L98,62', INK, 5) + rect(102, 34, 46, 60, GY, 5) + ball(124, 60, 13, TN) + sep(172) + ques(286, 84), 126);
  var figSummary = figBlock;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-pug',
    version: 1,
    minutes: 45,
    summary: q('Chọn mặt thật ngắn qua nhiều đời, từ ít con gốc, làm gene bớt đa dạng. Xương ngắn mà mô mềm vẫn nhiều nên đường thở bị nghẽn.', 'Choosing ever flatter faces from a few founders shrinks gene variety. Bones shorten but soft tissue does not, so the airway is blocked.'),
    terms: [q('chọn lọc nhân tạo', 'artificial selection'), q('giao phối gần', 'inbreeding'), q('đồng hợp', 'homozygous'), q('đường thở', 'airway')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bonita Pet', verified: '2026-12-27', title: q('Đừng chủ quan khi bé Pug khó thở', 'Do not ignore a Pug that struggles to breathe (Vietnamese)'), url: 'https://www.youtube.com/watch?v=k-pf2cU0ks0' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao có nhiều giống chó tới vậy? (tiếng Anh)', 'Why are there so many different kinds of dogs?'), url: 'https://www.youtube.com/watch?v=ikxGwImO5sc' }
    ],
    steps: {
      hook: {
        scenario: q('Con Bún nhà Lan mặt phẳng, mắt tròn, ngủ ngáy khò khò như ông nội. Đi dạo có mười phút là nó thở hồng hộc, đòi bế. Ai thấy cũng khen: “Trời ơi, cưng quá!”', 'Lan’s dog Pudding has a flat face, round eyes, and snores like Grandpa. Ten minutes into a walk it is panting and wants to be carried. Everyone coos, “Oh, how cute!”'),
        prompt: q('Vì sao Bún ngáy to vậy?', 'Why does Pudding snore so loudly?'),
        figure: { svg: figHook, alt: q('Con chó mặt phẳng đang ngủ.', 'A flat-faced dog sleeping.') },
        options: [
          { text: q('Nó lười và ngủ say', 'It is lazy and sleeps deeply') },
          { text: q('Nó đang bị cảm', 'It has a cold') },
          { text: q('Mũi và họng của nó quá chật', 'Its nose and throat are too tight') }
        ],
        answer: 2,
        reveal: q('Mũi và họng quá chật. Qua nhiều đời, người ta cứ chọn những con mặt ngắn hơn. Xương mặt ngắn lại, mà lưỡi và vòm miệng mềm vẫn to như cũ, chèn vào lối khí đi. Tiếng ngáy nghe vui tai, nhưng con chó đang phải cố mới thở được. Bác sĩ thú y giúp được.', 'They are too tight. Generation after generation, people picked the shorter faces. The bones shrank, but the tongue and soft palate stayed as big as before and crowd the airway. The snore sounds funny, but the dog is working hard to breathe. A vet can help.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-pug/breed-lab',
        tasks: [
          { id: 'b12pg-t1', auto: true, text: q('Mở Gene nhiều hay ít. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less variety. Get 4 cases right on the first guess.') },
          { id: 'b12pg-t2', auto: true, text: q('Mở Chăm chó mặt ngắn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Caring for a flat face. Get 4 cases right on the first guess.') },
          { id: 'b12pg-t3', auto: false, text: q('Đứng xa nhìn một con chó quen đang nằm nghỉ. Đếm bụng nó phập phồng mấy lần trong nửa phút, rồi đánh dấu. Chó lạ thì đừng lại gần.', 'From a distance, watch a dog you know as it rests. Count its breaths for half a minute, then tick. Keep away from strange dogs.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chọn tới chọn lui', 'Choosing again and again'), items: [
              { svg: figFew, alt: q('Vài con gốc sinh ra cả đàn.', 'A few founders giving a whole group.'), text: q('Nhiều giống bắt đầu từ **vài con**. Allele nào có trong mấy con đó thì thành **phổ biến**.', 'Many breeds began with **a few dogs**. Whatever alleles they had became **common**.') },
              { svg: figPick, alt: q('Con mặt ngắn được giữ, con mõm dài bị loại.', 'Flat face kept, long muzzle passed over.'), text: q('Đời nào người ta cũng giữ **con mặt ngắn hơn**. Đó là **chọn lọc nhân tạo**.', 'Every generation people kept the **flatter faces**. That is **artificial selection**.') },
              { svg: figHomo, alt: q('Hai con cùng mang một allele lặn.', 'Two carriers of one recessive allele.'), text: q('**Bà con gần** hay mang allele giống nhau, nên con non dễ thành **đồng hợp**.', '**Close relatives** often share alleles, so pups easily become **homozygous**.') }
          ] },
          { type: 'check', question: mc('b12pg-c1', 'predict',
            q('Ông tổ của một giống chó mang ẩn một allele lặn gây bệnh, bản thân nó vẫn khoẻ. Cho con cháu nó sinh sản với nhau nhiều đời thì sao?', 'The founder of a breed secretly carries one recessive disease allele and is healthy itself. Its descendants are bred together for generations. What happens?'),
            [
              [q('Allele đó biến mất', 'The allele vanishes'), q('Ai loại nó ra, khi con mang nó vẫn khoẻ?', 'Who removes it, if carriers are healthy?')],
              [q('Bệnh lộ ra nhiều hơn', 'The disease shows up more'), q('Hai con cùng mang thì dễ sinh ra con có đủ hai bản lặn.', 'Two carriers can give a pup both recessive copies.'), true],
              [q('Không có gì khác', 'No difference'), q('Bà con thì có hay mang cùng một allele không?', 'Do relatives often share an allele?')],
              [q('Chó con sinh ra biết đọc, tự tra gia phả của mình', 'The pups are born able to read and look up their own family tree'), q('Chó có đi học không?', 'Do dogs go to school?')]
            ],
            q('Vì vậy người gây giống đàng hoàng phải coi gia phả và thử gene trước.', 'So careful breeders check the family tree and test genes first.'),
            { svg: figC1, alt: q('Con chó gốc và các con cháu.', 'A founder and its descendants.') }) },
          { type: 'chain', title: q('Được cái mặt, mất hơi thở', 'A cute face, a lost breath'), items: [
              { svg: figFace, alt: q('Mõm dài và mặt phẳng.', 'A long muzzle and a flat face.'), text: q('**Xương mặt ngắn lại**, còn lưỡi, da và vòm miệng mềm thì **vẫn nhiều như cũ**.', '**Face bones shorten**, but tongue, skin and soft palate **stay as big as before**.') },
              { svg: figBlock, alt: q('Mô mềm chắn lối khí đi.', 'Soft tissue blocking the air.'), text: q('Lỗ mũi hẹp, phần mềm dư ra **chắn lối khí**. Khí rung qua khe hẹp thành **tiếng ngáy**.', 'Nostrils are narrow and spare tissue **blocks the way**. Air shaking through the gap makes the **snore**.') },
              { svg: figHeat, alt: q('Con chó thè lưỡi dưới nắng.', 'A dog panting in the sun.'), text: q('Chó hạ nhiệt chủ yếu nhờ **thở hồng hộc**. Thở kém thì trời nóng dễ bị **sốc nhiệt**.', 'Dogs cool down mostly by **panting**. With poor breathing, hot days bring **heatstroke**.') }
          ] },
          { type: 'check', question: mc('b12pg-c2', 'explain',
            q('Cho một con chó mặt ngắn lai với chó mõm dài. Nhiều chó con thở dễ hơn mẹ chúng. Vì sao?', 'A flat-faced dog is crossed with a long-muzzled one. Many pups breathe more easily than their mother. Why?'),
            [
              [q('Chó con còn nhỏ nên thở ít', 'Pups are small, so they breathe little'), q('Lớn lên thì chúng có khò khè như mẹ không?', 'Do they wheeze like her once grown?')],
              [q('Đổi chỗ ở', 'They moved house'), q('Cái nhà có đổi được xương mặt không?', 'Can a house reshape a skull?')],
              [q('Chúng nhận thêm allele mõm dài, đường thở rộng ra', 'They inherit long-muzzle alleles, so the airway is roomier'), q('Có bản khác bù vào bản làm mặt ngắn.', 'Another copy balances the short-face one.'), true],
              [q('Chó mõm dài dạy con cách mượn mũi của hàng xóm', 'The long-muzzled dog teaches them to borrow a neighbour’s nose'), q('Mũi có cho mượn được không?', 'Can noses be lent?')]
            ],
            q('Nhưng lai không phải là bảo hiểm: con lai vẫn có thể thừa hưởng mặt ngắn. Phải coi từng con.', 'But crossing is no guarantee: a cross can still inherit the short face. Check each dog.'),
            { svg: figC2, alt: q('Chó mặt ngắn và chó mõm dài.', 'A flat-faced dog and a long-muzzled one.') }) },
          { type: 'chain', title: q('Sửa được không?', 'Can it be put right?'), items: [
              { svg: figTest, alt: q('Bác sĩ thú y nghe tiếng thở.', 'A vet listening to breathing.'), text: q('Có nơi **kiểm tra hơi thở và gene** trước khi cho sinh con, và chọn **mõm dài hơn**.', 'Some breeders **check breathing and genes** before mating and choose **longer muzzles**.') },
              { svg: figAsk, alt: q('Bạn nhỏ với bảng câu hỏi.', 'A child with a checklist.'), text: q('Trước khi nuôi: hỏi **sức khoẻ cha mẹ** nó, hỏi **bác sĩ thú y**, nghĩ tới **nhận nuôi**.', 'Before getting a dog: ask about its **parents’ health**, ask a **vet**, and think of **adopting**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Mặt ngắn do nhiều gene, không phải một. Trong cùng giống, có con thở khá, có con rất khổ.', 'A flat face comes from many genes, not one. Within a breed some dogs cope and others struggle badly.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: người ta chọn tính trạng gì, và cái gì đi kèm theo nó?', 'Ask: which trait was chosen, and what came along with it?') },
        keyPoints: [
          { svg: figPick, alt: q('Chọn mặt ngắn qua nhiều đời.', 'Flat faces chosen for generations.'), text: q('Đó là chọn lọc nhân tạo.', 'That is artificial selection.') },
          { svg: figHomo, alt: q('Ít con gốc, bà con gần: dễ lộ bệnh lặn.', 'Few founders and kin: hidden illness shows.'), text: q('Gene đa dạng thì an toàn hơn.', 'Gene variety is safer.') },
          { svg: figBlock, alt: q('Xương ngắn mà mô mềm nhiều: nghẽn thở.', 'Short bones, much soft tissue: blocked air.'), text: q('Ngáy to nên đi khám thú y.', 'Loud snoring needs a vet.') }
        ],
        links: [
          { lesson: 'b12-population', note: q('Con đã biết giao phối gần làm tăng tỉ lệ đồng hợp. Con Bún là ví dụ sống ngay trong nhà.', 'You know inbreeding raises the share of homozygotes. Pudding is a living example.') }
        ]
      },
      practice: {
        questions: [
          mc('b12pg-p1', 'find-error',
            q('Bạn nói: “Nó khò khò suốt đêm là ngủ ngon lắm. Giống này đứa nào cũng vậy, khỏi lo.” Nhầm ở đâu?', 'A friend says, “Rumbling all night means it sleeps well. The whole breed does it, so no worry.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nhiều con bị thì có thành bình thường không?', 'If many have it, does that make it healthy?')],
              [q('Phải nói là nó đang mơ', 'It should say the dog is dreaming'), q('Tiếng đó phát ra từ giấc mơ hay từ cổ họng?', 'Is that sound from a dream or a throat?')],
              [q('Phải nói là nó đang tập hát để đi thi tiếng hát cún cưng trên tivi', 'It should say it is practising hard for a dog singing contest on TV'), q('Có cuộc thi đó không?', 'Is there such a contest?')],
              [q('Phổ biến chưa chắc là khoẻ; đó hay là dấu hiệu nghẽn thở', 'Common is not the same as healthy; it often means blocked airways'), q('Nhiều chủ nuôi bỏ qua vì tưởng giống nó vậy.', 'Many owners miss it, thinking it is just the breed.'), true]
            ],
            q('Nên cho bác sĩ thú y nghe thử, nhất là khi nó mau mệt hay ngủ phải kê cao đầu.', 'Let a vet listen, above all if it tires fast or sleeps with its head propped up.'),
            { svg: figP1, alt: q('Con chó ngủ trên nệm.', 'A dog asleep on a bed.') }),
          mc('b12pg-p2', 'what-if',
            q('Giả sử từ nay người ta chỉ chọn những con thở êm để sinh con, mặt dài ngắn mặc kệ. Vài chục đời sau thì sao?', 'Suppose from now on just the quiet breathers are bred, whatever their faces. What about some dozens of generations later?'),
            [
              [q('Giống đó vẫn y như cũ', 'The breed is unchanged'), q('Cái gì được giữ lại qua mỗi đời?', 'What is kept each generation?')],
              [q('Mặt càng ngắn thêm', 'Faces get even shorter'), q('Mặt ngắn hay thở êm đi chung với nhau?', 'Do flat faces and quiet breathing go together?')],
              [q('Mõm dài dần ra, ít con khò khè', 'Muzzles lengthen and fewer dogs wheeze'), q('Đổi tiêu chuẩn chọn thì hướng thay đổi cũng đổi.', 'Change what you select, and the direction changes.'), true],
              [q('Cả đàn thở êm quá nên biến thành mèo hết trơn', 'They breathe so quietly that they all turn into cats'), q('Chọn lọc vài chục đời có đổi được loài không?', 'Can dozens of generations change species?')]
            ],
            q('Chọn lọc đi theo tiêu chuẩn của người chọn. Tiêu chuẩn đổi được.', 'Selection follows the chooser’s standard, and standards can change.'),
            { svg: figP2, alt: q('Hai con chó mõm khác nhau.', 'Two dogs with different muzzles.') }),
          mc('b12pg-p3', 'explain',
            q('Ngoài rừng, sói nào sinh ra với cái mặt bẹp thì gần như không để lại con. Vì sao?', 'In the wild, a wolf born with a squashed face leaves almost no young. Why?'),
            [
              [q('Sói khác chê xấu', 'Other wolves find it ugly'), q('Trước khi kiếm bạn đời, nó phải làm được gì đã?', 'What must it manage before finding a mate?')],
              [q('Thở kém, chạy không nổi, khó săn mồi', 'Poor breathing means poor running and hunting'), q('Ở nhà thì có người đem tô cơm tới.', 'At home someone brings the bowl.'), true],
              [q('Rừng cấm sói mặt bẹp', 'The forest bans flat faces'), q('Ai ra lệnh cấm đó?', 'Who gives that order?')],
              [q('Mặt bẹp thì không có gene', 'Flat faces have no genes'), q('Có tế bào nào không có gene quy định mặt không?', 'Can a body be built without genes?')]
            ],
            q('Chọn lọc tự nhiên giữ thứ giúp sống sót. Người nuôi có khi giữ thứ mình thấy dễ thương.', 'Natural selection keeps what helps survival. Owners sometimes keep what looks cute.'),
            { svg: figP3, alt: q('Con sói trong rừng.', 'A wolf in a forest.') }),
          {
            id: 'b12pg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong một giống chó, allele lặn gây bệnh có tần số 0,3. Giao phối ngẫu nhiên, 500 con thì khoảng mấy con mắc bệnh?', 'In a breed, a recessive disease allele has frequency 0.3. With random mating, about how many of 500 dogs have the disease?'),
            figure: { svg: figP4, alt: q('Ba kiểu gene của một locus.', 'Three genotypes at one locus.') },
            answer: 45, tolerance: 0, unit: q('con', 'dogs'),
            commonErrors: [
              { value: 150, feedback: q('Đó là tần số của allele. Con bệnh cần mấy bản lặn?', 'That is the allele’s frequency. How many recessive copies does a sick dog need?') },
              { value: 210, feedback: q('Đó là số con mang ẩn, khoẻ mạnh. Câu hỏi hỏi con nào?', 'Those are healthy carriers. Which dogs does the question ask for?') }
            ],
            wrongFeedback: q('Mắc bệnh thì phải nhận bản lặn từ cả cha lẫn mẹ.', 'A sick dog got a recessive copy from each parent.'),
            hint: q('Bình phương tần số rồi nhân với số chó.', 'Square the frequency, then times the number of dogs.'),
            explain: q('Nếu bà con giao phối với nhau thì số con bệnh còn cao hơn kết quả này.', 'If relatives mate, there will be even more sick dogs than this.')
          },
          {
            id: 'b12pg-p5', type: 'order', kind: 'predict',
            prompt: q('Một giống chó mặt ngắn đã hình thành ra sao? Xếp thứ tự.', 'How did a flat-faced breed come about? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Vài con mặt hơi ngắn được chọn làm gốc', 'A few dogs with shortish faces are chosen as founders') },
              { text: q('Mỗi đời chỉ giữ những con mặt ngắn nhất', 'Each generation just the flattest faces are kept') },
              { text: q('Allele mặt ngắn có ở hầu hết đàn', 'Short-face alleles are in nearly the whole group') },
              { text: q('Chó khò khè trở thành chuyện thường gặp', 'Wheezing dogs become a common sight') }
            ],
            wrongFeedback: q('Chuyện nào là nguyên nhân, chuyện nào là hậu quả tới sau?', 'Which is the cause, and which comes later?'),
            hint: q('Gốc, chọn, phổ biến, hậu quả.', 'Found, select, spread, suffer.'),
            explain: q('Không ai muốn chó bị khó thở. Nó tới kèm với cái mặt người ta thích.', 'Nobody wanted dogs to struggle. It came along with the face people liked.')
          },
          mc('b12pg-p6', 'compute',
            q('Lối khí của một con chó rộng 12 mm. Ở con mặt ngắn chỉ còn 4 mm. Diện tích lối khí nhỏ đi mấy lần?', 'One dog’s airway is 12 mm across. In a flat-faced dog it is just 4 mm. How many times smaller is the area?'),
            [
              [q('9 lần', '9 times'), q('Diện tích đi theo bình phương đường kính.', 'Area goes with the square of the diameter.'), true],
              [q('3 lần', '3 times'), q('Đó là đường kính. Còn diện tích?', 'That is the diameter. And the area?')],
              [q('8 lần', '8 times'), q('Con lấy hiệu hai số. Hỏi mấy lần thì làm phép gì?', 'You subtracted. Which operation gives “times”?')],
              [q('48 lần', '48 times'), q('Nhân hai đường kính lại có nghĩa gì?', 'What would multiplying the diameters mean?')]
            ],
            q('Hẹp đi một chút mà khó thở hơn nhiều. Vì vậy chó béo hay viêm họng là mệt ngay.', 'A bit narrower is a lot harder to breathe through. So fat or a sore throat hits these dogs at once.'),
            { svg: figP6, alt: q('Hai lối khí to và nhỏ.', 'A wide and a narrow airway.') })
        ]
      },
      apply: {
        intro: q('Một buổi trưa nóng, vườn chuối bị nấm, và con chó trên mạng.', 'A hot noon, a dying banana garden and an online puppy.'),
        questions: [
          mc('b12pg-a1', 'real-world',
            q('Trưa nóng, đá banh với Lan một lúc thì con Bún nằm vật ra, thở rít, lưỡi tím lại. Con làm gì trước?', 'On a hot noon, after chasing a ball with Lan, Pudding collapses, breath whistling, tongue turning blue. What do you do first?'),
            [
              [q('Gọi người lớn, bế vô chỗ mát, xối nước mát lên mình nó liền, rồi chở đi thú y', 'Call an adult, get it to shade, pour cool water over its body at once, then go to a vet'), q('Làm mát trước, chở đi sau. Từng phút đều quý.', 'Cool first, transport second. Every minute counts.'), true],
              [q('Để nó ngủ cho lại sức', 'Let it sleep it off'), q('Lưỡi tím là đang thiếu gì?', 'A blue tongue is short of what?')],
              [q('Đổ nước vô miệng nó', 'Pour water into its mouth'), q('Đang ngộp mà đổ nước thì nước đi đâu?', 'If it is choking for air, where will water go?')],
              [q('Quạt cho nó bằng cái bánh rồi đút nó ăn cho vui', 'Fan it with a biscuit, then feed it the biscuit to cheer it up'), q('Lúc này nó nuốt được không?', 'Can it swallow now?')]
            ],
            q('Nước nào mát hơn mình nó cũng được, quạt thêm cho mau bay hơi, đừng xối vào mũi miệng. Vòi phơi nắng thì xả bớt nước nóng trước.', 'Any water cooler than the dog will do; fan it too, and keep water off nose and mouth. Run a sun-baked hose first until it is cool.'),
            { svg: figA1, alt: q('Con chó nằm dưới nắng.', 'A dog lying in the sun.') }),
          mc('b12pg-a2', 'connect',
            q('Cả vùng chỉ trồng một giống chuối. Một loại nấm tới, vườn nào cũng chết. Giống điều gì trong bài?', 'A whole region grows a single kind of banana. A fungus arrives and every garden dies. What in the lesson is this like?'),
            [
              [q('Chó thè lưỡi để hạ nhiệt', 'A dog panting to cool down'), q('Cây chuối có thở hồng hộc không?', 'Do banana plants pant?')],
              [q('Xương mặt ngắn lại', 'A shortening face'), q('Chuyện này nói về hình dáng hay về gene?', 'Is this about shape or about genes?')],
              [q('Bác sĩ thú y nghe tiếng thở của chó trước khi cho sinh con', 'A vet listening to a dog’s breathing before it is bred'), q('Vườn chuối có được kiểm tra trước không?', 'Were the bananas checked first?')],
              [q('Giống chó ít đa dạng gene nên cả đàn dễ mắc cùng một bệnh', 'A breed with little variety, where many share one illness'), q('Ai cũng giống nhau thì cùng yếu một chỗ.', 'All alike means all weak in the same spot.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chuối trồng từ cây con nên gần như là bản sao, còn chó trong giống vẫn khác nhau chút ít.', 'The picture breaks at one point: bananas grow from shoots and are near copies, while dogs in a breed still differ a little.'),
            { svg: figA2, alt: q('Ba cây chuối giống nhau.', 'Three identical banana plants.') }),
          {
            id: 'b12pg-a3', type: 'open', kind: 'explain',
            prompt: q('Nam xem mạng rồi đòi ba mẹ mua một con chó mặt thật bẹp: “Càng bẹp càng cưng!” Con nói gì với Nam?', 'After some videos, Nam begs for the flattest-faced puppy: “The flatter, the cuter!” What do you say?'),
            figure: { svg: figA3, alt: q('Nam chỉ vào tấm hình chó.', 'Nam pointing at a dog picture.') },
            points: [
              q('Mặt càng bẹp thì đường thở càng chật, chó càng khổ.', 'The flatter the face, the tighter the airway, the more it suffers.'),
              q('Hỏi sức khoẻ cha mẹ nó và nhờ bác sĩ thú y tư vấn trước.', 'Ask about its parents’ health and see a vet first.'),
              q('Người mua thích gì, người ta gây giống nấy. Có thể nhận nuôi.', 'Breeders breed what buyers want. Adopting is an option.')
            ],
            model: q('Con nói: “Nó dễ thương thiệt, mà bạn thử tưởng tượng thở qua cái ống hút cả ngày coi.” Con rủ Nam coi thử chó mõm dài hơn, hoặc ghé trạm cứu hộ. Nếu vẫn thích giống đó thì hỏi kĩ cha mẹ nó có khoẻ không, dẫn đi thú y trước khi mua, và nhớ tiền chăm sóc sau này.', 'I say, “It is cute, but imagine breathing through a straw all day.” I suggest looking at dogs with longer muzzles or visiting a rescue centre. If Nam still wants that breed: ask whether the parents are healthy, see a vet before buying, and remember the cost of care later.'),
            explain: q('Con chó đã được nuôi rồi thì vẫn đáng được thương và chăm cho kĩ.', 'A dog that already has a home still deserves love and good care.')
          }
        ],
        mission: q('Lấy hai ống hút, một to một nhỏ, và hai ly nước bằng nhau. Bấm giờ coi uống hết mỗi ly mất bao lâu, uống từ từ thôi. Ống nhỏ có lâu hơn nhiều không? Đoán trước đã. Khí đi qua mũi chật cũng vậy.', 'Take a wide straw, a narrow one and two equal glasses of water. Time how long each glass takes, sipping gently. Is the narrow one much slower? Guess first. Air in a tight nose behaves the same way.')
      },
      review: {
        cards: [
          { id: 'b12pg-r1', front: q('Chọn lọc nhân tạo là gì?', 'What is artificial selection?'), back: q('Người chọn con nào được sinh sản.', 'People choose which animals breed.') },
          { id: 'b12pg-r2', front: q('Vì sao giao phối gần dễ lộ bệnh?', 'Why does inbreeding reveal illness?'), back: q('Dễ có hai bản lặn giống nhau.', 'Two matching recessive copies meet more often.') },
          { id: 'b12pg-r3', front: q('Vì sao chó mặt ngắn hay ngáy?', 'Why do flat-faced dogs snore?'), back: q('Mô mềm chắn lối khí.', 'Soft tissue blocks the airway.') },
          { id: 'b12pg-r4', front: q('Vì sao chúng dễ sốc nhiệt?', 'Why do they get heatstroke easily?'), back: q('Thở kém nên khó hạ nhiệt.', 'Poor panting means poor cooling.') },
          { id: 'b12pg-r5', front: q('Trước khi nuôi chó thì hỏi ai?', 'Whom do you ask before getting a dog?'), back: q('Bác sĩ thú y.', 'A vet.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
