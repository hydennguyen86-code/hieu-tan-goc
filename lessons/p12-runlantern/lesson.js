/* Lesson: p12-runlantern — Đèn kéo quân: khí nóng nở ra bốc lên, đẩy cánh nghiêng, động cơ nhiệt (Vật lí 12, khí lí tưởng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-runlantern/lantern-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', PA = '#fef3c7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x - 13) + ',' + (y - 12) + ' ' + x + ',' + (y - 28) + ' Q' + (x + 13) + ',' + (y - 12) + ' ' + x + ',' + y + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function candle(x, y) { return rect(x - 7, y, 14, 20, WH, 2) + flame(x, y); }
  function up(x, y, l, c) { return path('M' + x + ',' + y + ' V' + (y - l) + ' M' + (x - 7) + ',' + (y - l + 8) + ' L' + x + ',' + (y - l) + ' L' + (x + 7) + ',' + (y - l + 8), c, 4); }
  function vanes(x, y) { return path('M' + (x - 36) + ',' + (y + 7) + ' L' + (x - 20) + ',' + (y - 7) + ' M' + (x - 14) + ',' + (y + 7) + ' L' + (x + 2) + ',' + (y - 7) + ' M' + (x + 8) + ',' + (y + 7) + ' L' + (x + 24) + ',' + (y - 7), BL, 6); }
  function lamp() { return rect(66, 24, 76, 88, PA, 4) + path('M62,24 H146 M62,112 H146', BR, 6); }
  function horse(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="7" fill="' + c + '"/>' + path('M' + (x + 10) + ',' + (y - 4) + ' L' + (x + 18) + ',' + (y - 14) + ' M' + (x - 8) + ',' + (y + 5) + ' L' + (x - 12) + ',' + (y + 16) + ' M' + (x + 8) + ',' + (y + 5) + ' L' + (x + 13) + ',' + (y + 16), c, 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(lamp() + horse(100, 54, DG) + flame(104, 106) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWarm = centred(candle(104, 92) + ball(74, 26, 5, YL) + ball(104, 18, 5, YL) + ball(134, 28, 5, YL) + ball(86, 48, 5, YL) + ball(124, 48, 5, YL), 96);
  var figRise = centred(candle(104, 90) + up(84, 54, 32, RD) + up(104, 48, 32, RD) + up(124, 54, 32, RD), 96);
  var figFeed = centred(lamp() + flame(104, 106) + up(104, 70, 34, RD) + path('M50,102 H60 M148,102 H158', BL, 5), 96);

  /* learning part 2 */
  var figVane = centred(vanes(110, 42) + up(84, 100, 38, RD) + up(108, 100, 38, RD) + up(132, 100, 38, RD) + path('M130,20 H80 M89,13 L79,20 L89,27', GN, 5), 94);
  var figPivot = centred(path('M104,24 V84', DG, 5) + '<path d="M98,82 H110 L104,100 Z" fill="' + DG + '" stroke="' + INK + '" stroke-width="2"/>' + path('M80,102 H128', INK, 6) + path('M74,30 H134', BL, 7), 96);
  var figShadow = centred(flame(66, 80) + horse(98, 66, BR) + path('M144,22 V108', DG, 6) + path('M72,62 L138,30 M72,70 L138,102', YL, 3), 98);

  /* learning part 3 */
  var figPlant = centred(ball(104, 62, 34, WH) + path('M104,32 V92 M74,62 H134 M83,41 L125,83 M125,41 L83,83', DG, 5) + ball(104, 62, 8, GY) + path('M58,30 Q66,18 80,16', RD, 5), 103);
  var figLoss = centred(candle(74, 90) + path('M96,78 H142 M133,71 L143,78 L133,85', DG, 3) + path('M96,52 L140,28 M129,28 L141,27 L136,38', RD, 9), 95);

  /* questions */
  var figC1 = card(lamp() + flame(104, 106) + path('M60,122 H148', RD, 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(flame(76, 80) + ball(132, 56, 17, YL) + rect(124, 73, 16, 14, GY, 2) + sep(172) + ques(286, 84), 126);
  var figP1 = card(candle(74, 90) + vanes(118, 34) + sep(172) + ques(286, 84), 126);
  var figP2 = card(path('M68,37 L84,51 M94,37 L110,51 M120,37 L136,51', BL, 6) + up(78, 104, 34, RD) + up(104, 104, 34, RD) + up(130, 104, 34, RD) + sep(172) + ques(286, 84), 126);
  var figP3 = card(flame(66, 80) + horse(92, 66, BR) + horse(128, 66, BR) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(74, 50, 60, 56, '#fee2e2', 3) + path('M70,48 H138', DG, 7) + ball(90, 70, 5, YL) + ball(116, 66, 5, YL) + ball(104, 90, 5, YL) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(lamp() + horse(88, 58, DG) + horse(120, 86, DG) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M56,106 L104,20 L152,106 Z" fill="#86efac" stroke="' + INK + '" stroke-width="4"/>' + flame(104, 98) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M104,18 V108 M66,40 L142,86 M142,40 L66,86', DG, 6) + ball(104, 63, 8, GY) + sep(172) + ques(286, 84), 126);
  var figA3 = card(lamp() + horse(100, 60, DG) + path('M84,86 Q74,96 84,98 Q96,98 104,90 Q112,82 122,84 Q134,90 124,98 Q112,100 104,90 Q96,80 84,86', RD, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = figVane;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-runlantern',
    version: 1,
    minutes: 45,
    summary: q('Nến làm không khí nở ra, nhẹ hơn và bốc lên. Dòng khí đập vào cánh nghiêng làm trục quay. Ánh nến in bóng hình lên giấy.', 'A candle makes air swell, grow lighter and rise. The stream hits tilted vanes and turns a shaft. The light casts shadows on paper.'),
    terms: [q('đèn kéo quân', 'trotting-horse lamp'), q('dãn nở vì nhiệt', 'thermal expansion'), q('đối lưu', 'convection'), q('động cơ nhiệt', 'heat engine')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lồng Đèn Việt', verified: '2026-12-27', title: q('Vì sao đèn kéo quân tự quay?', 'Why does the lantern turn by itself? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HmZaEpKZsQc' },
      { kind: 'video', lang: 'en', source: 'How Asia Built It', verified: '2026-12-27', title: q('Điều gì làm ngựa giấy trong đèn chạy? (tiếng Anh)', 'What makes the paper horses run?'), url: 'https://www.youtube.com/watch?v=kZS5T8VDE_M' }
    ],
    steps: {
      hook: {
        scenario: q('Đêm Trung thu, ông nội thắp nến trong một cái lồng đèn cổ. Lát sau, bóng những người lính cưỡi ngựa bắt đầu chạy vòng quanh giấy, hết đoàn này tới đoàn khác. Không pin, không dây điện.', 'At the Mid-Autumn Festival, Grandpa lights a candle inside an old lantern. Soon the shadows of soldiers on horseback start running round the paper, troop after troop. No battery, no wires.'),
        prompt: q('Cái gì làm đoàn quân chạy?', 'What makes the troops run?'),
        figure: { svg: figHook, alt: q('Đèn có bóng ngựa và ngọn nến.', 'A lantern with a horse shadow and a flame.') },
        options: [
          { text: q('Lò xo giấu dưới đáy', 'A spring hidden in the base') },
          { text: q('Nam châm trong giấy', 'Magnets in the paper') },
          { text: q('Hơi nóng từ ngọn nến', 'Heat from the candle') }
        ],
        answer: 2,
        reveal: q('Hơi nóng từ ngọn nến. Nó làm không khí nở ra, nhẹ đi và bốc lên thành một luồng gió nhỏ. Trên đỉnh trục có chong chóng giấy, cánh nghiêng. Gió đập vào, chong chóng quay, kéo theo hình ngựa. Ánh nến in bóng chúng lên giấy.', 'Heat from the candle. It makes air swell, lighten and rise as a small wind. On top of the shaft sits a paper pinwheel with tilted vanes. The wind hits it, it turns, and the horses go with it. Candlelight throws their shadows on the paper.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-runlantern/lantern-lab',
        tasks: [
          { id: 'p12cu-t1', auto: true, text: q('Mở Đèn quay sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it turns. Get 4 cases right on the first guess.') },
          { id: 'p12cu-t2', auto: true, text: q('Mở Chơi đèn an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Lantern safety. Get 4 cases right on the first guess.') },
          { id: 'p12cu-t3', auto: false, text: q('Soi đèn pin qua bàn tay lên tường. Đưa tay lại gần rồi ra xa đèn. Bóng đổi ra sao? Thử xong thì đánh dấu.', 'Shine a torch past your hand onto a wall. Move the hand nearer to the torch, then away. How does the shadow change? Try it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ngọn nến làm ra gió', 'A candle makes wind'), items: [
              { svg: figWarm, alt: q('Các hạt khí toả ra quanh nến.', 'Air particles spreading around a candle.'), text: q('Khí nóng thì các hạt chạy nhanh hơn, đẩy nhau ra xa: không khí **nở ra**.', 'In hot air the particles move faster and push further apart: the air **swells**.') },
              { svg: figRise, alt: q('Khí nóng đi lên từ ngọn nến.', 'Hot air going up from a candle.'), text: q('Cùng một thể tích, **khí nóng nhẹ hơn** khí lạnh. Khí lạnh nặng hơn đẩy nó **đi lên**.', 'For the same volume, **hot air is lighter**. Heavier cold air pushes it **up**.') },
              { svg: figFeed, alt: q('Khí đi lên trong lồng đèn.', 'Air rising inside the lantern.'), text: q('Khí mới len vào từ khe đáy để thế chỗ. Dòng chảy vòng đó gọi là **đối lưu**.', 'Fresh air slips in through gaps below to replace it. That flow is **convection**.') }
          ] },
          { type: 'check', question: mc('p12cu-c1', 'predict',
            q('Lan đặt đèn lên tấm nệm, nệm bịt kín hết khe hở dưới đáy. Miệng trên vẫn mở. Lát sau thấy gì?', 'Lan sets the lantern on a cushion that blocks every gap at the bottom. The top stays open. What does she soon see?'),
            [
              [q('Đèn quay vù vù nhanh gấp đôi', 'It whirls round twice as fast'), q('Khí bay ra rồi thì lấy gì bù vào?', 'Air has left. What replaces it?')],
              [q('Nến leo lét, hình đứng dần', 'The candle gutters and the figures halt'), q('Không có khí mới đi vào thì hết cả lửa lẫn gió.', 'No fresh air means no flame and no wind.'), true],
              [q('Không có gì khác', 'No difference at all'), q('Ngọn nến cần gì để cháy?', 'What does a flame need?')],
              [q('Mấy con ngựa giấy nhảy ra ngoài, đi tìm chỗ khác thoáng hơn để chạy', 'The paper horses hop out and look for an airier place to gallop'), q('Ngựa giấy có biết nóng không?', 'Do paper horses feel stuffy?')]
            ],
            q('Gió trong đèn là một dòng chảy: có chỗ ra thì phải có chỗ vào. (Để lửa trên nệm rất dễ cháy, đừng thử.)', 'The wind inside is a stream: a way out needs a way in. (A flame on a cushion easily starts a fire, so do not try it.)'),
            { svg: figC1, alt: q('Đèn bị bịt đáy.', 'A lantern blocked at the bottom.') }) },
          { type: 'chain', title: q('Gió làm đoàn quân chạy', 'Wind makes the troops run'), items: [
              { svg: figVane, alt: q('Gió từ dưới lên, cánh nghiêng bị đẩy sang trái.', 'Wind from below pushes the tilted vanes to the left.'), text: q('Cánh giấy **nghiêng** hất gió qua một bên, nên gió **đẩy cánh** về bên kia.', '**Tilted** paper vanes throw the wind to one side, so the wind **pushes the vanes** to the other.') },
              { svg: figPivot, alt: q('Trục đứng trên mũi nhọn.', 'A shaft standing on a sharp tip.'), text: q('Trục đứng trên **mũi kim** nên ma sát rất nhỏ. Luồng gió yếu cũng đủ làm quay.', 'The shaft stands on a **needle tip**, so friction is tiny. Even a faint wind turns it.') },
              { svg: figShadow, alt: q('Ngựa giấy chắn ánh nến.', 'A paper horse blocking candlelight.'), text: q('Hình giấy chắn ánh nến, in **bóng** lên thành đèn. Trục quay thì **bóng chạy**.', 'Paper figures block the light and cast **shadows** on the wall. The shaft turns, the **shadows run**.') }
          ] },
          { type: 'check', question: mc('p12cu-c2', 'explain',
            q('Thay nến bằng bóng đèn LED sáng y như vậy. Bóng hình vẫn hiện trên giấy, mà đứng im re. Vì sao?', 'The candle is swapped for an equally bright LED. Shadows still show on the paper, but they stand still. Why?'),
            [
              [q('LED sáng màu khác', 'LED light has another colour'), q('Màu ánh sáng có đẩy được cánh giấy không?', 'Can colour push a paper vane?')],
              [q('LED nặng hơn nến', 'An LED weighs more'), q('Bóng đèn có nằm trên trục quay không?', 'Is the bulb on the spinning shaft?')],
              [q('LED toả ít nhiệt nên hầu như không có gió', 'An LED gives little heat, so there is hardly any wind'), q('Có sáng mà thiếu nóng thì không khí nằm yên.', 'Light without heat leaves the air still.'), true],
              [q('Mấy con ngựa mê ánh đèn quá nên đứng lại chụp hình kỉ niệm', 'The horses love the light so much that they stop to take souvenir photos'), q('Ngựa giấy có máy chụp hình không?', 'Do paper horses own cameras?')]
            ],
            q('Vì vậy lồng đèn dùng LED thường phải gắn thêm một mô-tơ nhỏ.', 'So LED lanterns usually need a little motor.'),
            { svg: figC2, alt: q('Ngọn nến và bóng đèn.', 'A flame and a bulb.') }) },
          { type: 'chain', title: q('Họ hàng khổng lồ', 'Its giant relatives'), items: [
              { svg: figPlant, alt: q('Bánh cánh quạt của tua-bin.', 'The bladed wheel of a turbine.'), text: q('Nhà máy nhiệt điện dùng **hơi nước nóng** thổi **tua-bin**. Cũng là khí nóng đẩy cánh nghiêng.', 'Thermal power plants blow **hot steam** at a **turbine**. It is hot gas pushing tilted blades again.') },
              { svg: figLoss, alt: q('Mũi tên nhiệt to, mũi tên chuyển động nhỏ.', 'A big heat arrow, a small motion arrow.'), text: q('Đó là **động cơ nhiệt**: chỉ **một phần** nhiệt thành chuyển động, phần còn lại bay đi.', 'These are **heat engines**: just **part** of the heat becomes motion, and the rest escapes.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ dòng khí đi thẳng đều. Trong đèn thật nó xoáy và chập chờn, nên đèn lúc nhanh lúc chậm.', 'We draw a steady, straight stream. In a real lantern it swirls and flickers, so the speed wavers.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái gì nóng, dòng nào sinh ra, và nó đẩy vào đâu?', 'Ask: what is hot, what flow starts, and what does it push?') },
        keyPoints: [
          { svg: figRise, alt: q('Khí nóng nở ra, nhẹ hơn, bốc lên.', 'Hot air swells, lightens, rises.'), text: q('Khí lạnh len vào thế chỗ.', 'Cold air slips in to replace it.') },
          { svg: figVane, alt: q('Dòng khí đẩy cánh nghiêng làm trục quay.', 'The stream pushes tilted vanes round.'), text: q('Đổi chiều nghiêng thì đổi chiều quay.', 'Flip the tilt, flip the turn.') },
          { svg: figLoss, alt: q('Động cơ nhiệt đổi một phần nhiệt thành chuyển động.', 'A heat engine turns some heat to motion.'), text: q('Tua-bin hơi nước cũng vậy.', 'Steam turbines do too.') }
        ],
        links: [
          { lesson: 'p12-charles', note: q('Con đã biết khí nóng lên thì thể tích tăng theo nhiệt độ kelvin. Đèn kéo quân sống nhờ đúng điều đó.', 'You know gas volume grows with kelvin temperature. This lantern lives off exactly that.') }
        ]
      },
      practice: {
        questions: [
          mc('p12cu-p1', 'find-error',
            q('Bạn nói: “Ánh sáng nến đập vào cánh giấy nên trục mới quay.” Nhầm ở đâu?', 'A friend says, “Candlelight hits the paper vanes, and that turns the shaft.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đèn pin sáng hơn nến, rọi vào cánh có quay không?', 'A torch is brighter. Would it spin the vanes?')],
              [q('Phải nói là tiếng nến cháy lách tách', 'It should say the crackle of the candle'), q('Âm thanh nhỏ vậy có đẩy nổi không?', 'Could so faint a sound push?')],
              [q('Phải nói là ngựa giấy tự kéo trục vì muốn về đích trước', 'It should say paper horses pull the shaft, wanting to win the race'), q('Hình giấy có cơ bắp không?', 'Have paper cut-outs got muscles?')],
              [q('Luồng khí nóng bốc lên mới đẩy cánh; ánh sáng chỉ làm ra bóng', 'Rising hot air pushes the vanes; light just makes shadows'), q('Một ngọn nến, hai việc khác nhau.', 'One candle, two separate jobs.'), true]
            ],
            q('Ánh sáng có đẩy, nhưng yếu tới mức cánh giấy chẳng nhúc nhích.', 'Light does push, but far too weakly to move paper.'),
            { svg: figP1, alt: q('Ngọn nến và cánh giấy.', 'A candle and paper vanes.') }),
          mc('p12cu-p2', 'what-if',
            q('Giả sử con bẻ tất cả cánh giấy nghiêng về phía ngược lại. Đèn sẽ ra sao?', 'Suppose you bend every vane to tilt the opposite way. What will the lantern do?'),
            [
              [q('Đứng yên', 'Stand still'), q('Khí nóng còn đập vào cánh không?', 'Does hot air still hit the vanes?')],
              [q('Quay như cũ', 'Turn as before'), q('Khí bị bẻ sang bên nào?', 'Which side is the air sent to?')],
              [q('Quay ngược chiều', 'Turn the other way round'), q('Khí bị hất qua một bên, cánh bị đẩy về bên kia.', 'Air is thrown to one side, the vane is pushed to the other.'), true],
              [q('Quay lộn đầu xuống đất, ngựa chạy trên trần nhà', 'Flip upside down, with horses running along the ceiling'), q('Cánh giấy có nhấc nổi cả cái đèn không?', 'Can paper vanes lift a whole lantern?')]
            ],
            q('Quạt máy cũng vậy: cánh nghiêng bên nào là thổi hay hút.', 'Electric fans are alike: the tilt decides whether they blow or suck.'),
            { svg: figP2, alt: q('Cánh giấy nghiêng bên khác.', 'Vanes tilted the other way.') }),
          mc('p12cu-p3', 'explain',
            q('Hai con ngựa giấy bằng nhau. Con ở gần ngọn nến lại có bóng to hơn hẳn trên giấy. Vì sao?', 'Two paper horses are the same size. The one nearer the flame has a far bigger shadow. Why?'),
            [
              [q('Con đó nóng nên nở ra', 'It is hot and has swollen'), q('Giấy nở được gấp đôi không?', 'Can paper swell to double?')],
              [q('Nó chắn một chùm tia toả ra rộng hơn', 'It blocks a wider spread of rays'), q('Tia sáng đi thẳng và càng xa càng xoè.', 'Rays run straight and fan out with distance.'), true],
              [q('Nến thích nó hơn', 'The candle likes it more'), q('Lửa có thương ai không?', 'Has a flame got favourites?')],
              [q('Gió thổi bóng phồng lên', 'Wind puffs up the shadow'), q('Gió có thổi được cái bóng không?', 'Can wind blow a shadow?')]
            ],
            q('Con thử đưa bàn tay lại gần đèn bàn là thấy liền.', 'Hold a hand near a desk lamp and you will see it.'),
            { svg: figP3, alt: q('Hai con ngựa giấy cách nến khác nhau.', 'Two paper horses at different distances.') }),
          {
            id: 'p12cu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Có 600 mL không khí ở 27 °C. Nến hâm nó lên 127 °C, áp suất không đổi. Thể tích mới là bao nhiêu?', 'A candle warms 600 mL of air from 27 °C to 127 °C at constant pressure. What is the new volume?'),
            figure: { svg: figP4, alt: q('Khí bị hâm nóng dưới một cái nắp trượt.', 'Warmed gas under a sliding lid.') },
            answer: 800, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 700, feedback: q('Con cộng số độ vào số mL. Hai thứ đó cộng nhau được không?', 'You added degrees to millilitres. Can those two be added?') },
              { value: 450, feedback: q('Con chia ngược rồi. Khí nóng thì nở hay co?', 'You divided the wrong way. Does hot gas swell or shrink?') }
            ],
            wrongFeedback: q('Đổi nhiệt độ ra kelvin trước.', 'Change the temperatures to kelvin first.'),
            hint: q('Thể tích tăng theo cùng tỉ lệ với nhiệt độ kelvin.', 'Volume grows in the same ratio as kelvin temperature.'),
            explain: q('Cùng lượng khí mà chiếm chỗ nhiều hơn, nên mỗi mL nhẹ hơn.', 'The same air fills more space, so each mL is lighter.')
          },
          {
            id: 'p12cu-p5', type: 'order', kind: 'predict',
            prompt: q('Từ ngọn nến tới con ngựa chạy. Xếp thứ tự.', 'From flame to galloping horse. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nến truyền nhiệt cho không khí', 'The candle gives heat to the air') },
              { text: q('Không khí nở ra, nhẹ hơn xung quanh', 'The air swells and is lighter than its neighbours') },
              { text: q('Dòng khí bốc lên, đập vào cánh nghiêng', 'The stream rises and strikes the tilted vanes') },
              { text: q('Trục quay, bóng ngựa chạy vòng quanh', 'The shaft turns and horse shadows run round') }
            ],
            wrongFeedback: q('Chuyện gì phải có trước thì khí mới bốc lên?', 'What must happen before air rises?'),
            hint: q('Nóng, nở, bốc, quay.', 'Heat, swell, rise, turn.'),
            explain: q('Chỉ có một ngọn lửa, không pin, không lò xo.', 'One flame: no battery and no spring.')
          },
          mc('p12cu-p6', 'compute',
            q('Đèn có 8 con ngựa cách đều nhau, quay 15 vòng mỗi phút. Mỗi giây có mấy con chạy qua trước mặt con?', 'A lantern has 8 evenly spaced horses and turns 15 times a minute. How many horses pass you each second?'),
            [
              [q('2 con', '2 horses'), q('Đếm số ngựa trong một phút rồi chia cho 60.', 'Count horses in a minute, then divide by 60.'), true],
              [q('120 con', '120 horses'), q('Đó là trong một phút.', 'That is for a whole minute.')],
              [q('23 con', '23 horses'), q('Cộng ngựa với vòng thì ra cái gì?', 'What do horses plus turns make?')],
              [q('7 con', '7 horses'), q('Vì sao con lại trừ?', 'Why did you subtract?')]
            ],
            q('Nhanh hơn nữa thì mắt thấy ngựa nhoè thành một dải.', 'Much faster, and the horses blur into a band.'),
            { svg: figP6, alt: q('Đèn có nhiều con ngựa.', 'A lantern with several horses.') })
        ]
      },
      apply: {
        intro: q('Đêm cắm trại lạnh, cánh cửa xoay, và chiếc máy chạy mãi của Nam.', 'A cold camping night, a revolving door and an endless machine.'),
        questions: [
          mc('p12cu-a1', 'real-world',
            q('Đi cắm trại trời lạnh, Nam tính thắp nến trong đèn rồi đem vô lều, kéo kín khoá, ngủ cho ấm. Con nói gì?', 'Camping on a cold night, Nam plans to light the lantern, take it into the tent and zip it shut to sleep warm. What do you say?'),
            [
              [q('Không được: lều dễ cháy, lại dễ ngộ độc khí CO; dùng đèn pin', 'No: tents burn easily and CO can poison us; use a torch'), q('Lạnh thì mặc thêm áo, đắp thêm mền.', 'If cold, add clothes and blankets.'), true],
              [q('Được, miễn ngủ xa đèn', 'Fine, if you sleep far from it'), q('Khí CO có mùi để mình thức dậy không?', 'Has CO got a smell to wake you?')],
              [q('Được, thắp hai cây cho đều', 'Fine, light two for balance'), q('Thêm lửa thì thêm hay bớt nguy hiểm?', 'Does more flame mean more or less danger?')],
              [q('Được, nhưng phải kể chuyện ma cho cây nến nghe trước khi tất cả cùng đi ngủ', 'Fine, but tell the candle a ghost story before everybody goes to sleep'), q('Nến nghe xong có tự tắt không?', 'Will it put itself out afterwards?')]
            ],
            q('Khí CO không màu, không mùi. Ai nhức đầu, buồn nôn trong chỗ kín có lửa thì ra ngoài ngay, gọi người lớn.', 'CO has no colour or smell. Headache or nausea near a flame in a closed space: get out at once and call an adult.'),
            { svg: figA1, alt: q('Ngọn lửa trong cái lều.', 'A flame inside a tent.') }),
          mc('p12cu-a2', 'connect',
            q('Khách sạn có cửa xoay. Khách nào cũng đi thẳng, tì vào cánh cửa mà bước, thế là cửa cứ quay hoài. Giống điều gì trong bài?', 'A hotel has a revolving door. Each guest walks straight on, leaning on a panel, and the door keeps turning. What in the lesson is this like?'),
            [
              [q('Bóng ngựa to nhỏ trên giấy', 'Big and small horse shadows'), q('Ở đây có ai chắn ánh sáng không?', 'Is anyone blocking light here?')],
              [q('Nến làm không khí nở ra', 'A candle making air swell'), q('Khách có nở ra khi vào cửa không?', 'Do guests swell at the door?')],
              [q('Đầu trục nhọn làm bớt ma sát', 'A sharp pivot lowering friction'), q('Chuyện kể về chỗ tựa hay về lực đẩy?', 'Is the story about the pivot or the push?')],
              [q('Khí đi lên, tì vào cánh nghiêng làm trục quay', 'Air going up leans on tilted vanes and turns the shaft'), q('Dòng đi thẳng, cánh thì đi vòng.', 'The stream goes straight, the vanes go round.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: khách tự bước đi, còn không khí bị khí lạnh nặng hơn đẩy lên.', 'The picture breaks at one point: guests walk by themselves, while hot air is pushed up by heavier cold air.'),
            { svg: figA2, alt: q('Cửa xoay nhìn từ trên.', 'A revolving door from above.') }),
          {
            id: 'p12cu-a3', type: 'open', kind: 'explain',
            prompt: q('Nam reo lên: “Đèn này quay hoài không cần điện. Đúng là động cơ vĩnh cửu!” Con nói gì với Nam?', 'Nam cheers, “It keeps turning with no electricity. A perpetual motion machine!” What do you say?'),
            figure: { svg: figA3, alt: q('Đèn quay với dấu vô tận.', 'A turning lantern with an endless loop.') },
            points: [
              q('Năng lượng có nguồn: sáp nến cháy, vơi dần.', 'The energy has a source: burning wax that runs down.'),
              q('Nến tắt là đèn dừng, vì ma sát ăn hết phần còn lại.', 'Candle out, lantern stops: friction eats the rest.'),
              q('Chỉ một phần rất nhỏ nhiệt thành chuyển động.', 'Just a tiny part of the heat becomes motion.')
            ],
            model: q('Con nói: “Không có điện, nhưng nó đang ăn sáp nến đó. Bạn coi cây nến có ngắn lại không? Tắt nến là vài giây sau ngựa hết chạy. Mà phần lớn nhiệt bay lên trời, chỉ chút xíu làm quay trục thôi.”', 'I say, “No electricity, but it is eating candle wax. Is the candle getting shorter? Blow it out and the horses stop within seconds. Most of the heat just flies off; a tiny bit turns the shaft.”'),
            explain: q('Thấy cái gì chạy hoài, cứ hỏi: năng lượng lấy từ đâu?', 'When something keeps going, ask: where does the energy come from?')
          }
        ],
        mission: q('Cắt giấy thành hình xoắn ốc, xỏ chỉ vào giữa. Nhờ người lớn cầm chỉ, treo xoắn cao hơn một cái đèn bàn đang bật, cách hai gang tay. KHÔNG dùng nến. Giấy có quay không? Đèn LED ít nóng thì sao?', 'Cut a paper spiral and thread a string through the middle. Ask an adult to hang it two hand-spans above a lit desk lamp. NO candles. Does it turn? What about a cool LED lamp?')
      },
      review: {
        cards: [
          { id: 'p12cu-r1', front: q('Vì sao khí nóng bốc lên?', 'Why does hot air rise?'), back: q('Nó nở ra nên nhẹ hơn khí lạnh.', 'It swells, so it is lighter than cold air.') },
          { id: 'p12cu-r2', front: q('Cái gì đẩy cánh giấy?', 'What pushes the paper vanes?'), back: q('Dòng khí nóng đi lên.', 'The rising stream of hot air.') },
          { id: 'p12cu-r3', front: q('Vì sao trục phải đứng trên mũi nhọn?', 'Why does the shaft stand on a sharp tip?'), back: q('Để ma sát thật nhỏ.', 'To keep friction tiny.') },
          { id: 'p12cu-r4', front: q('Đèn kéo quân giống máy nào?', 'Which machine is like this lantern?'), back: q('Tua-bin hơi nước.', 'A steam turbine.') },
          { id: 'p12cu-r5', front: q('Vì sao không đốt nến trong lều?', 'Why no candles in a tent?'), back: q('Dễ cháy và ngộ độc khí CO.', 'Fire and CO poisoning.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
