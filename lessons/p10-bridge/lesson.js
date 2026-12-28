/* Lesson: p10-bridge — Cầu dây văng: phân tích lực căng, lực nén, cân bằng (Vật lí 10, động lực học, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-bridge/load-lab'].model, D = M.draw;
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
  function down(x, y, h, c) { return path('M' + x + ',' + y + ' V' + (y + h) + ' M' + (x - 6) + ',' + (y + h - 8) + ' L' + x + ',' + (y + h) + ' L' + (x + 6) + ',' + (y + h - 8), c, 4); }
  function up(x, y, h, c) { return path('M' + x + ',' + y + ' V' + (y - h) + ' M' + (x - 6) + ',' + (y - h + 8) + ' L' + x + ',' + (y - h) + ' L' + (x + 6) + ',' + (y - h + 8), c, 4); }
  function right(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 8) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 8) + ',' + (y + 6), c, 4); }
  function left(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x - w) + ' M' + (x - w + 8) + ',' + (y - 6) + ' L' + (x - w) + ',' + y + ' L' + (x - w + 8) + ',' + (y + 6), c, 4); }
  function stayed() { return path('M100,20 L58,82 M100,38 L76,82 M100,20 L142,82 M100,38 L124,82', BL, 3) + path('M54,84 H146', INK, 5) + path('M100,16 V108', INK, 6); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(stayed() + sep(166) + ques(283, 84), 126);

  /* learning part 1 */
  var figPull = centred(path('M64,96 L136,28', BL, 5) + path('M128,26 L140,24 L139,36', RD, 4) + path('M56,100 H112', INK, 6), 103);
  var figSplit = centred(path('M72,94 L132,34', BL, 4) + up(72, 94, 56, GN) + right(72, 94, 58, OR), 101);
  var figEven = centred(path('M100,24 L60,88 M100,24 L140,88', BL, 4) + path('M100,20 V104', INK, 6) + left(90, 44, 30, OR) + right(110, 44, 30, OR), 100);

  /* learning part 2 */
  var figTower = centred(rect(90, 32, 22, 62, '#cbd5e1', 3) + down(70, 30, 34, RD) + down(132, 30, 34, RD) + path('M66,100 H136', INK, 5), 99);
  var figDeck = centred(right(56, 62, 30, OR) + rect(92, 52, 24, 20, '#cbd5e1', 2) + left(152, 62, 30, OR), 96);
  var figPile = centred(rect(84, 20, 28, 30, '#cbd5e1', 3) + rect(72, 50, 52, 10, '#cbd5e1', 2) + path('M80,64 V104 M98,64 V104 M116,64 V104', INK, 5) + path('M56,106 H140', '#a16207', 6), 102);

  /* learning part 3 */
  var figHang = centred(path('M56,66 L78,28 Q104,90 130,28 L152,66', BL, 4) + path('M92,54 V80 M104,60 V80 M116,54 V80', BL, 2.5) + path('M54,84 H154', INK, 5) + path('M78,24 V106 M130,24 V106', INK, 5), 96);
  var figSoft = centred(stayed() + path('M56,112 Q67,106 78,112 Q89,118 100,112 Q111,106 122,112 Q133,118 144,112', GY, 3), 100);

  /* questions */
  var figC1 = card(path('M62,26 V96 M62,30 L86,92', INK, 4) + path('M62,30 L86,92', BL, 5) + path('M56,96 H92', INK, 5) + path('M106,66 V96', INK, 4) + path('M106,68 L152,92', BL, 5) + path('M100,96 H156', INK, 5) + sep(176) + ques(288, 84), 126);
  var figC2 = card(path('M100,22 V106', INK, 6) + path('M100,28 L68,80 M100,28 L132,80', BL, 3.5) + rect(58, 82, 34, 10, '#cbd5e1', 1) + rect(108, 82, 34, 10, '#cbd5e1', 1) + sep(164) + ques(282, 84), 126);
  var figP1 = card(path('M56,56 H146', INK, 6) + up(80, 100, 32, RD) + up(120, 100, 32, RD) + sep(166) + ques(283, 84), 126);
  var figP2 = card(path('M70,20 V104', INK, 6) + path('M70,26 L96,84 M70,26 L146,84', BL, 3.5) + path('M106,62 L116,72 M116,62 L106,72', RD, 4) + path('M66,88 H152', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(100, 62, 32, '#f1f5f9') + ball(100, 62, 8, GY) + ball(82, 62, 8, GY) + ball(118, 62, 8, GY) + ball(91, 46, 8, GY) + ball(109, 46, 8, GY) + ball(91, 78, 8, GY) + ball(109, 78, 8, GY) + sep(154) + ques(277, 84), 126);
  var figP4 = card(path('M62,92 H146', INK, 5) + path('M62,92 L140,47', BL, 5) + path('M94,90 Q94,80 90,76', OR, 3.5) + sep(166) + ques(283, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M58,40 H142 M58,52 H142 M58,64 H142 M58,76 H142 M58,88 H142', GY, 7) + sep(164) + ques(282, 84), 126);
  var figA1 = card(path('M64,30 V104 M140,30 V104', '#78350f', 6) + path('M64,36 Q102,46 140,36', INK, 3) + '<path d="M88,48 L96,42 H110 L118,48 L113,57 L110,54 V78 H96 V54 L93,57 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/>' + sep(164) + ques(282, 84), 126);
  var figA2 = card(path('M52,64 H148', '#a16207', 5) + '<path d="M94,64 L100,88 L106,64 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="2.5"/>' + ball(62, 42, 8, '#fcd9b6') + ball(138, 42, 8, '#fcd9b6') + path('M62,51 V100 M138,51 V100', INK, 4) + sep(166) + ques(283, 84), 126);
  var figA3 = card(path('M54,40 Q100,84 146,40', BL, 4) + path('M54,66 Q100,106 146,66', INK, 5) + path('M76,56 V79 M100,62 V86 M124,56 V79', BL, 2.5) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(path('M72,94 L132,34', BL, 4) + up(72, 94, 56, GN) + right(72, 94, 58, OR), 101);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-bridge',
    version: 1,
    minutes: 45,
    summary: q('Cáp xiên kéo mặt cầu lên và ép nó về phía tháp. Phần ngang hai bên triệt nhau, phần đứng dồn vào tháp rồi xuống đất.', 'Slanting cables pull the deck up and press it towards the tower. Sideways parts cancel; vertical parts go down the tower to the ground.'),
    terms: [q('lực căng', 'tension'), q('lực nén', 'compression'), q('phân tích lực', 'resolving a force'), q('cầu dây văng', 'cable-stayed bridge')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Xưởng Vì Sao', verified: '2026-12-27', title: q('Cầu dây văng và cầu treo khác nhau thế nào?', 'Cable-stayed and suspension bridges: the difference (Vietnamese)'), url: 'https://www.youtube.com/watch?v=i--mgdrni5E' },
      { kind: 'video', lang: 'en', source: 'Practical Engineering', verified: '2026-12-27', title: q('Một kĩ sư kể về cầu dây văng (tiếng Anh)', 'A love letter to cable-stayed bridges'), url: 'https://www.youtube.com/watch?v=YSQhtlyfPtU' }
    ],
    steps: {
      hook: {
        scenario: q('Cầu Cần Thơ vượt sông Hậu. Nhịp giữa dài 550 m, bên dưới không có trụ nào, chỉ có những sợi cáp xiên từ hai tháp cao.', 'Can Tho Bridge crosses the Hau River. Its middle span is 550 m long with no pier beneath, just slanting cables from two tall towers.'),
        prompt: q('Sức nặng của nhịp giữa đi đâu?', 'Where does the weight of the middle span go?'),
        figure: { svg: figHook, alt: q('Tháp cầu với các cáp xiên.', 'A bridge tower with slanting cables.') },
        options: [
          { text: q('Nước sông đỡ nó', 'The river holds it up') },
          { text: q('Bê tông tự đỡ, khỏi cần gì', 'The concrete needs no help') },
          { text: q('Lên cáp, vào tháp, xuống đất', 'Up the cables, down the towers') }
        ],
        answer: 2,
        reveal: q('Lên cáp, vào tháp rồi xuống đất. Mỗi sợi cáp kéo một khúc cầu lên. Mọi sợi cùng ghì đỉnh tháp xuống. Tháp chuyển hết sức nặng ấy qua móng vào lòng đất.', 'Up the cables, down the towers and into the ground. Each cable pulls up a piece of deck. Together they drag down on the tower tops. The towers pass all that weight through their bases into the earth.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-bridge/load-lab',
        tasks: [
          { id: 'p10cb-t1', auto: true, text: q('Mở Kéo hay nén. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pulled or squeezed. Get 4 cases right on the first guess.') },
          { id: 'p10cb-t2', auto: true, text: q('Mở Cầu kiểu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What kind of bridge. Get 4 cases right on the first guess.') },
          { id: 'p10cb-t3', auto: false, text: q('Xách một túi gạo nhỏ bằng hai sợi dây, mỗi tay một sợi. Đứng gần tay rồi dang tay ra từ từ. Lúc nào nặng tay hơn? Kể rồi đánh dấu.', 'Hold a small bag of rice by two strings, one in each hand. Start with your hands close, then slowly spread them. When is it harder? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một sợi cáp xiên', 'One slanting cable'), items: [
              { svg: figPull, alt: q('Cáp xiên kéo lên phía tháp.', 'A slanting cable pulling towards the tower.'), text: q('Dây chỉ biết **kéo**, và kéo **dọc theo dây**. Lực ấy gọi là **lực căng**.', 'A cable can just **pull**, and it pulls **along itself**. That force is called **tension**.') },
              { svg: figSplit, alt: q('Mũi tên lên và mũi tên ngang.', 'An upward arrow and a sideways one.'), text: q('Tách lực căng làm hai: phần **thẳng đứng** nâng mặt cầu, phần **ngang** ép mặt cầu **về phía tháp**.', 'Split the tension in two: the **vertical** part lifts the deck, the **horizontal** part presses it **towards the tower**.') },
              { svg: figEven, alt: q('Hai mũi tên ngang ngược chiều.', 'Two sideways arrows, opposite ways.'), text: q('Tháp có cáp ở **cả hai bên**. Hai phần ngang **ngược chiều**, bằng nhau thì **triệt nhau**.', 'A tower has cables on **both sides**. The two sideways parts are **opposite** and, if equal, **cancel**.') }
          ] },
          { type: 'check', question: mc('p10cb-c1', 'predict',
            q('Hai sợi cáp đỡ hai khúc mặt cầu nặng như nhau. Sợi A dốc, sợi B thoải hơn. Sợi nào phải căng mạnh hơn?', 'Two cables hold up two equally heavy pieces of deck. Cable A is steep, cable B is flatter. Which one must pull harder?'),
            [
              [q('Sợi dốc', 'The steep one'), q('Sợi dốc dành bao nhiêu phần lực để nâng?', 'How much of a steep cable’s pull goes into lifting?')],
              [q('Sợi thoải', 'The flat one'), q('Phần nâng của nó nhỏ, nên cả lực phải lớn.', 'Its lifting share is small, so the whole pull must be large.'), true],
              [q('Bằng nhau', 'Both the same'), q('Vẽ hai mũi tên có cùng độ cao, một dốc một thoải, rồi đo.', 'Draw two arrows of the same height, one steep, one flat, and measure.')],
              [q('Không sợi nào căng, vì mặt cầu đã được đổ bê tông nên từ đó tự nó đứng yên trên không mà chẳng cần gì đỡ', 'Neither, since the deck is made of concrete and from then on it can stay up in the air with nothing to hold it'), q('Cắt hết cáp thì khúc cầu ấy đi đâu?', 'Cut the cables: where does the deck go?')]
            ],
            q('Vì vậy tháp cầu được xây rất cao: tháp cao thì cáp dốc, đỡ tốn lực.', 'That is why towers are built so tall: a tall tower makes steep cables, which need less pull.'),
            { svg: figC1, alt: q('Một cáp dốc, một cáp thoải.', 'One steep cable, one flat.') }) },
          { type: 'chain', title: q('Ai bị nén', 'Who gets squeezed'), items: [
              { svg: figTower, alt: q('Tháp bị ghì xuống từ hai phía.', 'A tower dragged down from both sides.'), text: q('Các phần thẳng đứng thì **cộng lại**. Chúng ghì **tháp** xuống, nên tháp **chịu nén**.', 'The vertical parts **add up**. They drag the **tower** down, so it is **in compression**.') },
              { svg: figDeck, alt: q('Khúc mặt cầu bị ép hai đầu.', 'A deck piece pressed at both ends.'), text: q('**Mặt cầu** cũng bị ép dọc. **Bê tông** chịu **nén** rất giỏi, chịu kéo thì kém.', 'The **deck** is squeezed lengthwise too. **Concrete** is very good **in compression** and poor in tension.') },
              { svg: figPile, alt: q('Tháp đứng trên cọc cắm sâu.', 'A tower on deep piles.'), text: q('Dưới chân tháp là **cọc móng** cắm sâu qua lớp bùn, tới **tầng đất cứng**.', 'Under the tower, **piles** go deep through the mud to a **firm layer**.') }
          ] },
          { type: 'check', question: mc('p10cb-c2', 'explain',
            q('Khi xây, thợ gắn từng khúc mặt cầu ra hai phía của tháp, bên này một khúc thì bên kia một khúc. Vì sao không làm xong một bên trước?', 'Builders add the deck piece by piece on both sides of a tower, one here, one there. Why not finish one side first?'),
            [
              [q('Để hai bên được đẹp như nhau', 'So both sides look equally nice'), q('Lúc xây dở, điều gì lo hơn chuyện đẹp?', 'While half built, what matters more than looks?')],
              [q('Để thợ hai bên đỡ buồn', 'So the workers have company'), q('Tháp có biết buồn không?', 'Does the tower care about company?')],
              [q('Lệch một bên thì cáp kéo tháp nghiêng về bên ấy', 'With one side heavier, its cables would drag the tower over'), q('Hai bên bằng nhau thì kéo ngang mất tác dụng.', 'Equal sides cancel the sideways pull.'), true],
              [q('Vì mỗi khúc cầu có cực bắc cực nam như nam châm, phải gắn đủ cặp hai bên thì chúng mới chịu dính vào tháp', 'Since every piece has a north and a south pole like a magnet and will stick to the tower just when paired up'), q('Bê tông có hút nhau như nam châm không?', 'Does concrete attract like a magnet?')]
            ],
            q('Cách ấy còn khỏi dựng giàn giáo dưới sông, nên tàu vẫn qua lại được.', 'It also needs no scaffolding in the river, so ships can still pass.'),
            { svg: figC2, alt: q('Tháp có hai khúc cầu hai bên.', 'A tower with a piece on each side.') }) },
          { type: 'chain', title: q('Anh em với cầu treo', 'Its cousin, the suspension bridge'), items: [
              { svg: figHang, alt: q('Cáp võng qua hai tháp, có dây đứng.', 'A sagging cable over two towers, with hangers.'), text: q('**Cầu treo** có cáp lớn **võng** qua đỉnh tháp. Hai đầu cáp phải **neo** vào khối bê tông khổng lồ ở bờ.', 'A **suspension bridge** has a big cable **sagging** over the towers. Both ends are **anchored** in huge blocks on the banks.') },
              { svg: figSoft, alt: q('Cầu dây văng trên sông.', 'A cable-stayed bridge over a river.'), text: q('**Cầu dây văng** không cần khối neo lớn. Vì thế nó hợp với vùng **đất mềm**, như miền Tây.', 'A **cable-stayed bridge** needs no giant anchors. So it suits **soft ground**, such as the Mekong Delta.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài xem mỗi cáp đỡ riêng một khúc cầu. Thật ra mặt cầu cứng, nên các cáp chia nhau sức nặng.', 'We treat each cable as holding its own piece. A real deck is stiff, so the cables share the load.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: sức nặng này đi đường nào xuống đất? Chỗ nào bị kéo, chỗ nào bị nén?', 'Ask: what path does this weight take to the ground? What is pulled and what is squeezed?') },
        keyPoints: [
          { svg: figSplit, alt: q('Tách lực.', 'Split the force.'), text: q('Phần đứng nâng, phần ngang ép.', 'The vertical part lifts; the sideways part presses.') },
          { svg: figEven, alt: q('Cân hai bên.', 'Balance.'), text: q('Hai bên bằng nhau thì tháp đứng thẳng.', 'Equal sides keep the tower upright.') },
          { svg: figTower, alt: q('Dồn vào tháp.', 'Into the tower.'), text: q('Tháp bị nén, chuyển sức nặng xuống đất.', 'The tower is squeezed and passes weight down.') }
        ],
        links: [
          { lesson: 'p10-force-sum', note: q('Con đã biết tách một lực thành hai phần vuông góc. Mỗi sợi cáp cầu là một lần làm việc ấy.', 'You know how to split a force into two parts at right angles. Every bridge cable does just that.') },
          { lesson: 'p10-weight-tension', note: q('Con đã biết lực căng dây khi vật treo thẳng đứng. Ở đây dây nằm xiên nên phải căng hơn.', 'You know tension when a load hangs straight down. Here the line slants, so it must pull harder.') }
        ]
      },
      practice: {
        questions: [
          mc('p10cb-p1', 'find-error',
            q('Bạn vẽ các sợi cáp như những cây gậy chống đẩy mặt cầu từ dưới lên. Nhầm ở đâu?', 'A friend draws the cables as sticks pushing the deck up from below. Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thử đẩy một vật bằng sợi dây xem.', 'Try to push something with a piece of string.')],
              [q('Phải vẽ cáp to hơn', 'They should be thicker'), q('To hơn thì dây có biết đẩy không?', 'Does thickness teach a rope to push?')],
              [q('Phải vẽ thêm cá, vì cá bơi ở dưới sông mới là thứ đẩy nước lên rồi nước lại đẩy vào mặt cầu suốt ngày đêm', 'Fish are missing, since the fish swimming below push the water up and the water then pushes the deck day and night'), q('Mực nước có chạm tới mặt cầu không?', 'Does the water reach the deck?')],
              [q('Cáp chỉ kéo được, và nó kéo từ phía trên tháp', 'A cable can just pull, and it pulls from up on the tower'), q('Dây mềm nên không chống được.', 'A flexible line cannot prop.'), true]
            ],
            q('Muốn chống từ dưới lên thì phải dùng trụ cứng. Đó là cầu dầm.', 'To prop from below you need stiff piers. That is a beam bridge.'),
            { svg: figP1, alt: q('Mặt cầu và mũi tên đẩy lên.', 'A deck with arrows pushing up.') }),
          mc('p10cb-p2', 'what-if',
            q('Thợ phải tháo một sợi cáp cũ để thay. Trong lúc đó xe đi ít lại. Các sợi cáp bên cạnh sẽ ra sao?', 'Workers take out one old cable to replace it, with traffic reduced. What happens to the cables next to it?'),
            [
              [q('Chùng hơn', 'They go slacker'), q('Phần việc của sợi thiếu giao cho ai?', 'Who takes over the missing cable’s work?')],
              [q('Không đổi', 'No change'), q('Khúc cầu ấy có nhẹ đi không?', 'Did that piece of deck get lighter?')],
              [q('Căng thêm một chút', 'They pull a bit harder'), q('Chúng chia nhau phần việc của sợi thiếu.', 'They share the missing one’s work.'), true],
              [q('Đứt hết ngay, vì cầu dây văng chỉ đứng được khi có đủ từng sợi một, thiếu một sợi là cả cầu rơi xuống', 'They all snap at once, for such a bridge can stand just with every single cable in place, and one gap brings it down'), q('Kĩ sư có tính trước chuyện phải thay cáp không?', 'Do engineers plan for cable changes?')]
            ],
            q('Kĩ sư thiết kế để cầu vẫn đứng khi mất một sợi. Phần dư ấy gọi là dự phòng.', 'Engineers design the bridge to stand with one cable missing. That margin is called redundancy.'),
            { svg: figP2, alt: q('Một sợi cáp bị tháo.', 'One cable taken out.') }),
          mc('p10cb-p3', 'explain',
            q('Mỗi sợi cáp cầu gồm rất nhiều tao thép nhỏ bó lại, thay vì một thanh thép to. Vì sao?', 'Each bridge cable is a bundle of many small steel strands, not one thick bar. Why?'),
            [
              [q('Cho nhẹ hơn', 'To be lighter'), q('Cùng lượng thép thì nặng khác nhau không?', 'Same amount of steel: is the weight different?')],
              [q('Một tao hỏng thì các tao kia còn giữ, và bó cáp dễ uốn, dễ thay', 'If one strand fails the rest still hold, and a bundle is easier to bend and replace'), q('Vết nứt không lan từ tao này qua tao kia.', 'A crack cannot spread from strand to strand.'), true],
              [q('Cho rẻ tiền sơn', 'To save paint'), q('Bó nhiều tao thì mặt ngoài ít hay nhiều hơn?', 'Does a bundle have less surface, or more?')],
              [q('Để gió thổi thành nhạc', 'So the wind plays music'), q('Người qua cầu cần nghe nhạc hay cần an toàn?', 'Do travellers need music or safety?')]
            ],
            q('Bó cáp còn được bọc ống nhựa để nước mưa và hơi muối khó làm gỉ.', 'The bundle is also sleeved in plastic so rain and salty air cannot easily rust it.'),
            { svg: figP3, alt: q('Mặt cắt bó cáp.', 'The cut end of a cable bundle.') }),
          {
            id: 'p10cb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một sợi cáp nghiêng 30° so với mặt cầu và phải nâng khúc cầu bằng lực thẳng đứng 900 kN. Lực căng của cáp là bao nhiêu kN? (sin 30° = 0,5)', 'A cable makes 30° with the deck and must lift a piece of it with a vertical force of 900 kN. What is the tension in kN? (sin 30° = 0.5)'),
            figure: { svg: figP4, alt: q('Cáp nghiêng trên mặt cầu.', 'A cable slanting over the deck.') },
            answer: 1800, tolerance: 0, unit: q('kN', 'kN'),
            commonErrors: [
              { value: 450, feedback: q('Con nhân với sin. Lực căng phải lớn hay nhỏ hơn phần thẳng đứng của nó?', 'You multiplied by sin. Should the tension be more or less than its vertical part?') },
              { value: 900, feedback: q('Đó mới là phần thẳng đứng. Cáp còn kéo ngang nữa.', 'That is just the vertical part. The cable pulls sideways too.') }
            ],
            wrongFeedback: q('Phần thẳng đứng của lực căng bằng T·sin 30°.', 'The vertical part of the tension is T·sin 30°.'),
            hint: q('T × 0,5 = 900.', 'T × 0.5 = 900.'),
            explain: q('Nghiêng 30° thì cáp phải căng gấp đôi sức nặng nó đỡ. Dựng dốc hơn là bớt được ngay.', 'At 30° a cable pulls twice the weight it holds. Make it steeper and the pull drops at once.')
          },
          {
            id: 'p10cb-p5', type: 'order', kind: 'predict',
            prompt: q('Sức nặng của một chiếc xe tải đi đâu? Xếp thứ tự.', 'Where does a truck’s weight go? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bánh xe ép lên mặt cầu', 'Wheels press on the deck') },
              { text: q('Mặt cầu kéo căng sợi cáp', 'The deck stretches the cable') },
              { text: q('Cáp ghì đỉnh tháp xuống', 'The cable drags down on the tower top') },
              { text: q('Tháp ép qua móng vào đất', 'The tower presses through its base into the ground') }
            ],
            wrongFeedback: q('Bắt đầu từ chỗ xe chạm vào.', 'Start where the truck touches.'),
            hint: q('Mặt cầu, cáp, tháp, đất.', 'Deck, cable, tower, ground.'),
            explain: q('Công trình nào cũng vậy: lần theo sức nặng cho tới khi gặp đất.', 'It is the same for any structure: follow the weight until you reach the ground.')
          },
          mc('p10cb-p6', 'compute',
            q('Một sợi cáp có 55 tao thép, mỗi tao được phép chịu 120 kN. Cả sợi được phép chịu bao nhiêu?', 'A cable has 55 steel strands, each allowed to carry 120 kN. How much may the whole cable carry?'),
            [
              [q('6600 kN', '6600 kN'), q('55 × 120.', '55 × 120.'), true],
              [q('660 kN', '660 kN'), q('Lệch một hàng. 50 × 120 đã là bao nhiêu?', 'One place out. What is 50 × 120 already?')],
              [q('175 kN', '175 kN'), q('Con cộng số tao với số kN. Hai thứ khác loại.', 'You added strands to kilonewtons. Those are different things.')],
              [q('65 kN', '65 kN'), q('Con trừ. Nhiều tao cùng kéo thì sức phải lớn lên.', 'You subtracted. More strands together should be stronger.')]
            ],
            q('Mức cho phép luôn thấp hơn mức đứt khá xa, để còn chỗ cho gió bão và tuổi già của thép.', 'The allowed load is kept well below the breaking load, leaving room for storms and ageing steel.'),
            { svg: figP6, alt: q('Các tao thép nằm cạnh nhau.', 'Steel strands side by side.') })
        ]
      },
      apply: {
        intro: q('Dây phơi kéo ngả trụ, trò kéo co, và cây cầu treo ghi tối đa 10 người.', 'A washing line that bends its posts, a tug of war, and a hanging bridge for 10 people at most.'),
        questions: [
          mc('p10cb-a1', 'real-world',
            q('Nhà con căng dây phơi giữa hai cây trụ. Treo đồ ướt lên là hai trụ bị kéo ngả vào nhau. Sửa sao cho đỡ?', 'Your family strings a washing line between two posts. With wet clothes on it, the posts lean in towards each other. What helps?'),
            [
              [q('Cho dây võng thêm, và néo mỗi trụ ra phía sau', 'Let the line sag more and tie each post back from behind'), q('Dây dốc hơn thì đỡ căng, dây néo kéo ngược lại.', 'A steeper line pulls less, and the tie pulls the other way.'), true],
              [q('Kéo dây thật thẳng, vì dây càng thẳng băng thì càng không phải căng, hai cây trụ nhờ vậy mà được nghỉ ngơi', 'Pull the line dead straight, since the straighter a line is the less it has to pull, and the posts can take a rest'), q('Dây gần nằm ngang thì phần nâng lên còn bao nhiêu?', 'With a nearly level line, how much of the pull lifts?')],
              [q('Giặt ít xà phòng', 'Use less soap'), q('Đồ nặng vì xà phòng hay vì nước?', 'Is it soap or water that is heavy?')],
              [q('Sơn lại trụ', 'Repaint the posts'), q('Lớp sơn có kéo được trụ không?', 'Can a coat of paint pull a post?')]
            ],
            q('Vắt bớt nước trước khi phơi cũng giúp: đồ nhẹ thì dây đỡ căng.', 'Wringing out the water helps as well: lighter clothes mean less pull.'),
            { svg: figA1, alt: q('Dây phơi giữa hai trụ.', 'A washing line between two posts.') }),
          mc('p10cb-a2', 'connect',
            q('Kéo co, hai đội mạnh ngang nhau. Ai cũng kéo hết sức mà chiếc khăn buộc giữa dây vẫn đứng yên. Giống điều gì trong bài?', 'In a tug of war both teams are equally strong. Everyone pulls hard, yet the scarf in the middle stays put. What in the lesson is this like?'),
            [
              [q('Cáp cầu treo phải neo vào bờ', 'A suspension cable tied to the bank'), q('Trong trò chơi có ai buộc dây vào bờ không?', 'Does anyone tie the rope to a bank?')],
              [q('Tháp ép xuống móng', 'A tower pressing on its base'), q('Hai đội kéo xuống hay kéo ngang?', 'Do the teams pull down or sideways?')],
              [q('Thép bó nhiều tao', 'Steel in many strands'), q('Chuyện này nói về dây làm bằng gì không?', 'Is this about what the rope is made of?')],
              [q('Cáp hai bên tháp kéo ngang ngược chiều nên triệt nhau', 'Cables on both sides of a tower pull sideways in opposite ways and cancel'), q('Lực lớn mà tổng bằng không.', 'Large forces, zero total.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chiếc khăn không bị ghì xuống. Đỉnh tháp thì vẫn phải chịu sức nặng của cả hai bên.', 'The picture breaks at one point: nothing drags the scarf down. A tower top still bears the weight of both sides.'),
            { svg: figA2, alt: q('Hai người kéo một sợi dây.', 'Two people pulling a rope.') }),
          {
            id: 'p10cb-a3', type: 'open', kind: 'explain',
            prompt: q('Đi dã ngoại, lớp con gặp cầu treo nhỏ qua suối, có bảng “Tối đa 10 người”. 35 bạn muốn lên hết chụp hình rồi cùng nhún cho vui. Con nói gì?', 'On a trip your class finds a small hanging bridge over a stream, with a sign: “10 people at most”. All 35 want to get on for a photo and bounce together. What do you say?'),
            figure: { svg: figA3, alt: q('Cầu treo nhỏ võng xuống.', 'A small hanging bridge sagging.') },
            points: [
              q('Nói về sức nặng: 35 người là gấp hơn ba lần mức cho phép.', 'The weight: 35 people is over three times the limit.'),
              q('Nói về nhún: nhún cùng nhịp làm cáp căng hơn đứng yên nhiều.', 'The bouncing: in step, it strains cables far more than standing.'),
              q('Đề nghị: đi từng nhóm dưới 10, không nhún, báo thầy cô.', 'Suggest: groups under 10, no bouncing, and tell the teacher.')
            ],
            model: q('Bảng ghi tối đa 10 người mà lớp mình có 35. Cáp phải chịu gấp hơn ba lần mức cho phép. Nhún cùng nhịp thì dây còn căng hơn nữa, có thể đứt. Mình báo cô rồi đi từng nhóm dưới 10, không nhún. Muốn chụp cả lớp thì đứng trên bờ, hình vẫn đẹp.', 'The sign says 10 at most and there are 35 of us. The cables would carry over three times the limit. Bouncing in step pulls even harder, and they could snap. Let us tell the teacher and cross in groups under 10, no bouncing. For the class photo we can stand on the bank.'),
            explain: q('Thấy ván mục, cáp gỉ hay cầu nghiêng thì quay lại, báo người lớn, dù bảng ghi được bao nhiêu người.', 'If you see rotten planks, rusty cables or a tilt, turn back and tell an adult, whatever the sign allows.')
          }
        ],
        mission: q('Cắm cây bút chì đứng vào cục đất nặn làm tháp. Buộc hai sợi dây vào đầu bút. Đoán trước: kéo xiên một sợi xuống thì bút ngả về đâu? Giờ kéo cả hai sợi về hai phía, nhẹ và đều nhau. Bút ra sao, cục đất nặn bị gì?', 'Stand a pencil in a lump of modelling clay as a tower. Tie two strings to its top. Guess first: pull one string down at a slant, and which way does the pencil lean? Now pull both, one to each side, gently and evenly. What does the pencil do, and what happens to the clay?')
      },
      review: {
        cards: [
          { id: 'p10cb-r1', front: q('Dây cáp kéo hay đẩy?', 'Does a cable pull or push?'), back: q('Chỉ kéo, dọc theo dây.', 'It just pulls, along itself.') },
          { id: 'p10cb-r2', front: q('Phần ngang của lực căng làm gì?', 'What does the sideways part of the tension do?'), back: q('Ép mặt cầu về phía tháp.', 'It presses the deck towards the tower.') },
          { id: 'p10cb-r3', front: q('Cáp thoải hay cáp dốc phải căng hơn?', 'Which pulls harder, flat or steep?'), back: q('Cáp thoải, khi đỡ cùng sức nặng.', 'The flat one, for the same load.') },
          { id: 'p10cb-r4', front: q('Tháp cầu chịu kéo hay chịu nén?', 'Is the tower pulled or squeezed?'), back: q('Chịu nén.', 'Squeezed.') },
          { id: 'p10cb-r5', front: q('Cầu treo khác cầu dây văng ở đâu?', 'How does a suspension bridge differ?'), back: q('Cáp lớn võng qua tháp và phải neo vào bờ.', 'A big sagging cable anchored at the banks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
