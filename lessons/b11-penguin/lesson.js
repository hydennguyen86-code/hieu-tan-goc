/* Lesson: b11-penguin — Chân chim cánh cụt: trao đổi nhiệt ngược dòng, điều hoà thân nhiệt, tê cóng ở người (Sinh học 11, tuần hoàn, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-penguin/ice-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#f59e0b', IC = '#bae6fd', SK = '#fcd9b6', NV = '#1e293b';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bird(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="21" ry="36" fill="' + NV + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + x + '" cy="' + (y + 9) + '" rx="13" ry="24" fill="' + WH + '"/>' + ball(x - 6, y - 20, 3, WH) + ball(x + 6, y - 20, 3, WH) + path('M' + (x - 4) + ',' + (y - 12) + ' H' + (x + 4), OR, 5) + path('M' + (x - 15) + ',' + (y + 38) + ' H' + (x - 4) + ' M' + (x + 4) + ',' + (y + 38) + ' H' + (x + 15), OR, 6); }
  function ice(y) { return rect(54, y, 100, 14, IC, 2); }
  function down(x, a, b, c, k) { return path('M' + x + ',' + a + ' V' + b + ' M' + (x - 8) + ',' + (b - 9) + ' L' + x + ',' + (b + 1) + ' L' + (x + 8) + ',' + (b - 9), c, k || 6); }
  function rise(x, a, b, c, k) { return path('M' + x + ',' + b + ' V' + a + ' M' + (x - 8) + ',' + (a + 9) + ' L' + x + ',' + (a - 1) + ' L' + (x + 8) + ',' + (a + 9), c, k || 6); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(bird(104, 52) + ice(96) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figLoss = mid(rect(92, 18, 24, 58, OR, 6) + ice(80) + down(66, 34, 62, RD, 5) + down(142, 34, 62, RD, 5));
  var figPair = mid(rect(66, 14, 76, 98, '#fde68a', 10) + down(90, 26, 96, RD, 8) + rise(118, 30, 100, BL, 8));
  var figSwap = mid(path('M72,18 V108', RD, 12) + path('M136,18 V108', BL, 12) + path('M86,36 H118 M110,28 L119,36 L110,44 M86,64 H118 M110,56 L119,64 L110,72 M86,92 H118 M110,84 L119,92 L110,100', OR, 5));

  /* learning part 2 */
  var figCool = mid(rect(92, 14, 24, 28, RD, 2) + rect(92, 42, 24, 28, '#fb923c', 2) + rect(92, 70, 24, 24, IC, 2) + path('M76,102 H132', OR, 10));
  var figBack = mid('<path d="M104,46 Q92,20 76,34 Q62,52 104,86 Q146,52 132,34 Q116,20 104,46 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + rise(104, 96, 112, RD, 5));
  var figValve = mid(path('M74,20 V106 M86,20 V106', RD, 4) + path('M122,20 V106 M150,20 V106', RD, 4) + path('M96,62 H112 M105,54 L113,62 L105,70', DG, 4));

  /* learning part 3 */
  var figTough = mid(path('M104,18 V74 M104,74 L74,98 M104,74 V102 M104,74 L134,98', '#e7e5e4', 13) + path('M104,18 V74 M104,74 L74,98 M104,74 V102 M104,74 L134,98', DG, 3));
  var figHand = mid(rect(78, 58, 52, 44, SK, 10) + [82, 95, 108, 121].map(function (x) { return rect(x - 5, 24, 11, 40, SK, 5) + rect(x - 5, 24, 11, 13, '#e0f2fe', 5); }).join(''));

  /* questions */
  var figC1 = card(down(86, 24, 98, RD, 8) + down(120, 24, 98, BL, 8) + sep(172) + ques(286, 84), 126);
  var figC2 = card(bird(84, 62) + ball(138, 36, 13, YL) + path('M138,14 V18 M138,54 V60 M116,36 H120 M156,36 H160', OR, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M84,30 V88 M124,30 V88', OR, 10) + path('M66,92 H96 M112,92 H142', OR, 11) + ice(98) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(58, 14, 92, 98, '#fde68a', 10) + down(70, 26, 96, RD, 7) + rise(138, 30, 100, BL, 7) + sep(172) + ques(286, 84), 126);
  var figP3 = card(bird(76, 60) + '<path d="M106,70 Q118,48 142,60 L156,48 V80 L142,72 Q120,88 106,70 Z" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(92, 18, 24, 68, '#fee2e2', 8) + ball(104, 92, 14, RD) + path('M104,84 V48 M124,34 H134 M124,50 H134 M124,66 H134', RD, 5) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bird(84, 52) + '<ellipse cx="136" cy="80" rx="13" ry="17" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + ice(100) + sep(172) + ques(286, 84), 126);
  var figA1 = card(path('M76,20 V72 Q76,92 96,92 H140', SK, 24) + rect(98, 50, 18, 18, IC, 3) + rect(120, 54, 18, 18, IC, 3) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M62,104 V88 H84 V70 H106 V52 H128 V34 H150', INK, 5) + ball(90, 50, 9, '#f87171') + ball(126, 88, 9, '#93c5fd') + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(60, 80, 92, 18, SK, 8) + rect(92, 54, 26, 26, IC, 3) + ball(74, 62, 3, WH) + ball(82, 70, 3, WH) + ball(130, 66, 3, WH) + ball(140, 72, 3, WH) + sep(172) + ques(286, 84), 126);
  var figSummary = figSwap;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-penguin',
    version: 1,
    minutes: 45,
    summary: q('Trong chân cánh cụt, động mạch và tĩnh mạch nằm sát, chảy ngược chiều. Máu ấm nhường nhiệt cho máu lạnh, nên chân mát mà thân vẫn ấm.', 'In a penguin’s leg, arteries and veins lie close and flow opposite ways. Warm blood hands heat to cold blood: cool feet, warm body.'),
    terms: [q('trao đổi ngược dòng', 'countercurrent exchange'), q('động mạch', 'artery'), q('tĩnh mạch', 'vein'), q('điều hoà thân nhiệt', 'thermoregulation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'All We Know', verified: '2026-12-27', title: q('Vì sao chân chim cánh cụt không đóng băng?', 'Why penguin feet do not freeze (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VNTh4XYyBXs' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-27', title: q('Sao chân cánh cụt không đông cứng? (tiếng Anh)', 'Why don’t penguins’ feet freeze?'), url: 'https://www.youtube.com/watch?v=Nztud0JFStM' }
    ],
    steps: {
      hook: {
        scenario: q('Nam coi phim Nam Cực. Gió rít, trời âm mấy chục độ. Đoàn quay phim mang ủng dày cộp mà còn nhảy lò cò vì buốt. Con chim cánh cụt thì đứng im trên băng, hai bàn chân trần, đứng từ ngày này qua ngày khác.', 'Nam is watching a film about Antarctica. The wind howls and it is tens of degrees below zero. The film crew hop about in thick boots, feet aching. The penguin just stands on the ice, barefoot, day after day.'),
        prompt: q('Sao hai bàn chân trần đó không đông cứng?', 'Why do those bare feet not freeze?'),
        figure: { svg: figHook, alt: q('Chim cánh cụt đứng trên băng.', 'A penguin standing on ice.') },
        options: [
          { text: q('Bàn chân có lông ngầm bên trong', 'Its feet have hidden feathers inside') },
          { text: q('Trong bàn chân không có máu', 'There is no blood in its feet') },
          { text: q('Máu đi xuống sưởi cho máu đi lên', 'Blood going down warms blood coming up') }
        ],
        answer: 2,
        reveal: q('Máu đi xuống sưởi cho máu đi lên. Trong chân chim, hai loại mạch nằm sát rạt, chảy ngược nhau. Máu ấm từ thân nhường nhiệt cho máu lạnh đang quay về. Tới bàn chân, máu chỉ còn đủ ấm để khỏi đông, nên băng chẳng lấy được bao nhiêu nhiệt.', 'Blood going down warms blood coming up. In the leg, two kinds of vessel lie side by side, flowing opposite ways. Warm blood from the body gives its heat to cold blood heading home. At the foot it is just warm enough not to freeze, so the ice can steal very little.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-penguin/ice-lab',
        tasks: [
          { id: 'b11pe-t1', auto: true, text: q('Mở Chim cánh cụt có ấm không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the penguin warm. Get 4 cases right on the first guess.') },
          { id: 'b11pe-t2', auto: true, text: q('Mở Da mình gặp lạnh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Our skin in the cold. Get 4 cases right on the first guess.') },
          { id: 'b11pe-t3', auto: false, text: q('Sờ thử bàn tay, rồi sờ bụng mình. Chỗ nào mát hơn? Thử lại sau khi nhảy dây hai phút: bàn tay đổi ra sao? Rồi đánh dấu.', 'Feel your hands, then your tummy. Which is cooler? Try again after two minutes of skipping: how have your hands changed? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai dòng máu đi ngược', 'Two streams, opposite ways'), items: [
              { svg: figLoss, alt: q('Chân chim trên băng, hai mũi tên đỏ đi xuống.', 'A leg on ice with two red arrows going down.'), text: q('Nhiệt luôn đi từ **nóng sang lạnh**. Bàn chân ấm đứng trên băng thì **mất nhiệt không ngừng**.', 'Heat always goes from **hot to cold**. A warm foot on ice would **lose heat without end**.') },
              { svg: figPair, alt: q('Mũi tên đỏ đi xuống cạnh mũi tên xanh đi lên.', 'A red arrow down beside a blue arrow up.'), text: q('Trong chân chim, **động mạch** đem máu xuống. Nằm **sát bên** là **tĩnh mạch** đem máu lên.', 'In the leg, **arteries** carry blood down. **Right beside** them, **veins** carry it up.') },
              { svg: figSwap, alt: q('Mũi tên cam đi ngang từ mạch đỏ sang mạch xanh.', 'Orange arrows crossing from red vessel to blue.'), text: q('Nhiệt **truyền ngang** từ máu ấm sang máu lạnh. Đó là **trao đổi ngược dòng**.', 'Heat **crosses over** from warm blood to cold blood. This is **countercurrent exchange**.') }
          ] },
          { type: 'check', question: mc('b11pe-c1', 'predict',
            q('Giả sử hai dòng máu trong chân chim chảy cùng một hướng, thay vì ngược nhau. Nhiệt giữ lại được sẽ thế nào?', 'Suppose both blood streams in the leg ran the same way instead of opposite ways. How much heat would be saved?'),
            [
              [q('Nhiều hơn', 'More'), q('Hai dòng đi cùng nhau thì chênh lệch nhiệt giữ được lâu không?', 'If they travel together, how long does the difference last?')],
              [q('Ít hơn hẳn', 'Much less'), q('Đi một đoạn là hai dòng ấm bằng nhau, hết truyền nhiệt.', 'Soon both are equally warm and the swap stops.'), true],
              [q('Y như cũ', 'Just the same'), q('Hướng chảy có đổi chỗ gặp nhau của máu nóng và máu lạnh không?', 'Does direction change where hot meets cold?')],
              [q('Máu chảy một hướng riết rồi con chim bị đẩy lùi, trượt băng về tới tận nhà', 'The blood would push the bird backwards and it would skate all the way home'), q('Máu chạy trong mạch có đẩy được cả con chim không?', 'Can blood inside vessels push the whole bird?')]
            ],
            q('Mang cá cũng dùng cách chảy ngược để lấy oxygen, như con đã học ở bài Hô hấp.', 'Fish gills use opposite flows too, to collect oxygen, as in the Breathing lesson.'),
            { svg: figC1, alt: q('Hai mũi tên cùng hướng.', 'Two arrows pointing the same way.') }) },
          { type: 'chain', title: q('Chân mát, thân ấm', 'Cool feet, warm body'), items: [
              { svg: figCool, alt: q('Chân đổi màu từ đỏ sang xanh nhạt.', 'A leg fading from red to pale blue.'), text: q('Càng xuống, máu **càng mát**. Tới bàn chân, máu chỉ **hơn 0 °C vài độ**.', 'The lower it goes, the **cooler** the blood. At the foot it is just **a few degrees above 0 °C**.') },
              { svg: figBack, alt: q('Trái tim và mũi tên đi lên.', 'A heart with an arrow going up.'), text: q('Máu quay về đã **được sưởi lại**, nên tim **không bị lạnh**. Con chim đỡ tốn mỡ.', 'Returning blood is **already rewarmed**, so the heart is **not chilled**. The bird saves fat.') },
              { svg: figValve, alt: q('Mạch hẹp bên trái, mạch rộng bên phải.', 'A narrow vessel on the left, a wide one on the right.'), text: q('Khi lạnh quá, mạch máu xuống chân **mở rộng một chút**, thêm máu ấm cho bàn chân **khỏi đông**.', 'In extreme cold, vessels to the feet **open a little**, adding warm blood so they **do not freeze**.') }
          ] },
          { type: 'check', question: mc('b11pe-c2', 'explain',
            q('Trong sở thú, một trưa nóng, cánh cụt dang hai cánh. Sờ bàn chân nó thấy ấm rực. Vì sao?', 'At a zoo on a hot noon, a penguin holds its flippers out. Its feet feel really warm. Why?'),
            [
              [q('Bàn chân bị nắng làm phỏng', 'The sun burned its feet'), q('Chân nằm dưới bụng, nắng chiếu tới nhiều không?', 'Do its feet, under the belly, get much sun?')],
              [q('Nó sắp bệnh', 'It is falling ill'), q('Con cũng đỏ mặt khi nóng. Con có bệnh không?', 'You go red when hot. Are you ill?')],
              [q('Mạch máu mở rộng cho máu ấm ra da, thải bớt nhiệt', 'Its vessels widen and send warm blood to the skin to shed heat'), q('Cùng một bộ mạch, khi nóng thì dùng để xả nhiệt.', 'The same vessels are used to dump heat when it is hot.'), true],
              [q('Nó mới chạy bộ ba vòng quanh hồ để kịp giờ nhận cá miễn phí của sở thú', 'It has just jogged three laps round the pool to be on time for the zoo’s free fish'), q('Chạy thì cả người nóng. Sao nó phải dang cánh?', 'Running heats the whole body. Why spread the flippers?')]
            ],
            q('Mặt con đỏ lên sau khi chạy cũng vì mạch dưới da giãn ra.', 'Your face turns red after a run because vessels under the skin widen too.'),
            { svg: figC2, alt: q('Chim cánh cụt dưới nắng.', 'A penguin under the sun.') }) },
          { type: 'chain', title: q('Chân chim, tay người', 'Bird feet, human hands'), items: [
              { svg: figTough, alt: q('Xương và gân của bàn chân chim.', 'Bones and tendons of a bird’s foot.'), text: q('Bàn chân chim chủ yếu là **gân và xương**, ít cơ. **Cơ kéo ngón** nằm cao trên thân ấm.', 'A bird’s foot is mostly **tendon and bone** with little muscle. The **muscles that work it** sit higher, in the warm body.') },
              { svg: figHand, alt: q('Bàn tay có đầu ngón nhợt.', 'A hand with pale fingertips.'), text: q('Người thì khác. Gặp lạnh, mạch ở ngón tay **co lại**. Lạnh lâu, da có thể bị **tê cóng**.', 'We are different. In the cold, vessels in our fingers **narrow**. Too long, and skin can get **frostbite**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ một động mạch cạnh một tĩnh mạch. Chân chim thật có cả chùm mạch nhỏ xen vào nhau.', 'We draw one artery beside one vein. A real leg has whole bundles of tiny vessels mixed together.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: dòng nóng và dòng lạnh có đi sát nhau, ngược chiều nhau không?', 'Ask: do the hot and cold streams run close together and opposite ways?') },
        keyPoints: [
          { svg: figSwap, alt: q('Máu ấm nhường nhiệt cho máu lạnh.', 'Warm blood hands heat to cold blood.'), text: q('Nhờ nằm sát và chảy ngược.', 'They lie close and flow opposite ways.') },
          { svg: figCool, alt: q('Bàn chân chỉ hơn 0 °C một chút.', 'Feet stay just above 0 °C.'), text: q('Mát thì ít mất nhiệt vào băng.', 'Cool feet lose little heat to ice.') },
          { svg: figHand, alt: q('Da người dễ bị bỏng lạnh, tê cóng.', 'Our skin gets cold burns and frostbite.'), text: q('Đừng áp đá thẳng lên da.', 'Never press ice on bare skin.') }
        ],
        links: [
          { lesson: 'b11-circulation', note: q('Con đã biết động mạch đưa máu từ tim đi, tĩnh mạch đưa máu về. Ở chân cánh cụt, hai đường đó còn chuyền nhiệt cho nhau.', 'You know arteries take blood from the heart and veins bring it back. In a penguin’s leg the two also trade heat.') }
        ]
      },
      practice: {
        questions: [
          mc('b11pe-p1', 'find-error',
            q('Bạn nói: “Bàn chân cánh cụt chắc ấm y như bụng nó, nên băng không làm gì được.” Nhầm ở đâu?', 'A friend says, “A penguin’s feet must be as warm as its belly, so ice cannot hurt them.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đặt đồ ấm lên băng thì chuyện gì xảy ra?', 'What happens when you put something warm on ice?')],
              [q('Phải nói là ấm hơn cả bụng', 'It should say warmer than its belly'), q('Vậy băng dưới chân còn không?', 'Would there be any ice left underfoot?')],
              [q('Phải nói là nó mang vớ trong suốt', 'It should say it wears see-through socks'), q('Có ai thấy tiệm vớ ở Nam Cực chưa?', 'Has anyone seen a sock shop in Antarctica?')],
              [q('Bàn chân chỉ hơn mức đông một chút; ấm quá thì nhiệt chảy hết vào băng', 'The feet are just above freezing; any warmer and heat would pour into the ice'), q('Lạnh vừa đủ là cách tiết kiệm năng lượng.', 'Being cold on purpose saves energy.'), true]
            ],
            q('Nếu chân ấm, tuyết sẽ tan rồi đông lại, dính chặt con chim xuống.', 'Warm feet would melt the snow, which would freeze again and stick the bird down.'),
            { svg: figP1, alt: q('Hai bàn chân cam trên băng.', 'Two orange feet on ice.') }),
          mc('b11pe-p2', 'what-if',
            q('Giả sử trong chân chim, mạch máu đi xuống và mạch máu đi lên nằm cách xa nhau. Con chim phải trả giá gì?', 'Suppose the vessels going down and up a penguin’s leg lay far apart. What price would the bird pay?'),
            [
              [q('Không mất gì', 'None at all'), q('Máu đi lên lấy nhiệt ở đâu bây giờ?', 'Where would the rising blood get heat now?')],
              [q('Chân dài ra', 'Its legs grow longer'), q('Vị trí mạch máu có làm xương dài thêm không?', 'Do vessel positions lengthen bones?')],
              [q('Máu về thân lạnh ngắt, nó phải đốt nhiều mỡ hơn để giữ ấm', 'Blood returns icy, so it must burn more fat to stay warm'), q('Nhiệt không được trả lại dọc đường thì mất ra băng.', 'With no heat handed back on the way, it is lost to the ice.'), true],
              [q('Hai mạch nhớ nhau quá nên viết thư qua lại, chim phải nuôi thêm bồ câu', 'The vessels miss each other and write letters, so the bird has to keep a carrier pigeon'), q('Mạch máu có biết viết không?', 'Can blood vessels write?')]
            ],
            q('Mùa đông Nam Cực có con nhịn ăn hàng tháng trời, nên mỗi gam mỡ đều quý.', 'Some fast for months in the Antarctic winter, so every gram of fat counts.'),
            { svg: figP2, alt: q('Hai mạch máu nằm xa nhau.', 'Two vessels far apart.') }),
          mc('b11pe-p3', 'explain',
            q('Cá heo có kiểu mạch máu tương tự ở vây, dù cá heo là thú, cánh cụt là chim. Vì sao hai loài xa nhau lại giống nhau chỗ này?', 'Dolphins have similar vessels in their flippers, though they are mammals and penguins are birds. Why are such distant animals alike in this?'),
            [
              [q('Chúng bắt chước nhau', 'They copied each other'), q('Bắt chước được cách mạch máu mọc không?', 'Can one copy how vessels grow?')],
              [q('Cả hai đều dễ mất nhiệt trong nước lạnh, chọn lọc tự nhiên giữ lại cùng một cách giải', 'Both lose heat easily in cold water, and natural selection kept the same solution'), q('Gọi là tiến hoá hội tụ.', 'This is called convergent evolution.'), true],
              [q('Cá heo từng là chim', 'Dolphins used to be birds'), q('Tổ tiên cá heo là thú trên cạn hay là chim?', 'Were dolphin ancestors land mammals or birds?')],
              [q('Vì cùng ăn cá', 'They both eat fish'), q('Mèo cũng ăn cá. Chân mèo có vậy không?', 'Cats eat fish too. Are their paws like that?')]
            ],
            q('Cánh dơi và cánh chim cũng giống nhau theo kiểu đó.', 'Bat wings and bird wings resemble each other in this way.'),
            { svg: figP3, alt: q('Chim cánh cụt và cá heo.', 'A penguin and a dolphin.') }),
          {
            id: 'b11pe-p4', type: 'numeric', kind: 'compute',
            prompt: q('Máu rời thân ở 38 °C, tới bàn chân còn 2 °C. Trên đường về, nó được sưởi lên 29 °C. Bao nhiêu phần trăm số độ đã mất được lấy lại?', 'Blood leaves the body at 38 °C and is 2 °C at the foot. On the way back it warms to 29 °C. What per cent of the lost degrees is regained?'),
            figure: { svg: figP4, alt: q('Một cái nhiệt kế.', 'A thermometer.') },
            answer: 75, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 27, feedback: q('Đó là số độ lấy lại được. So với số độ đã mất thì sao?', 'Those are the degrees regained. How does that compare with those lost?') },
              { value: 25, feedback: q('Đó là phần không lấy lại được.', 'That is the part not regained.') }
            ],
            wrongFeedback: q('Máu đã mất bao nhiêu độ khi đi xuống?', 'How many degrees did it lose going down?'),
            hint: q('Lấy số độ được sưởi lại chia cho số độ đã mất.', 'Divide the degrees regained by the degrees lost.'),
            explain: q('Đây là số ví dụ. Con số thật đổi theo loài và theo thời tiết.', 'These are example numbers. Real ones vary with species and weather.')
          },
          {
            id: 'b11pe-p5', type: 'order', kind: 'predict',
            prompt: q('Một vòng máu xuống chân chim. Xếp thứ tự.', 'One trip of blood to the foot and back. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Máu ấm rời tim', 'Warm blood leaves the heart') },
              { text: q('Xuống chân, nhường nhiệt cho mạch bên cạnh', 'Going down, it hands heat to the vessel beside it') },
              { text: q('Tới bàn chân, máu đã mát', 'It reaches the foot already cool') },
              { text: q('Đi lên, được sưởi lại rồi về tim', 'Going up, it is warmed again and returns to the heart') }
            ],
            wrongFeedback: q('Máu nhường nhiệt trước hay sau khi tới bàn chân?', 'Does it hand over heat before or after the foot?'),
            hint: q('Rời tim, nhường nhiệt, bàn chân, đi lên.', 'Leave, hand over, foot, back up.'),
            explain: q('Nhiệt đi đường tắt: qua ngang, khỏi xuống tới băng.', 'Heat takes a short cut: straight across, never reaching the ice.')
          },
          mc('b11pe-p6', 'compute',
            q('Một con cánh cụt đực nặng 40 kg nhịn ăn 120 ngày để ấp trứng, cuối kì còn 22 kg. Trung bình mỗi ngày nó sụt bao nhiêu gam?', 'A male penguin of 40 kg fasts for 120 days while incubating an egg and ends at 22 kg. How many grams does he lose per day on average?'),
            [
              [q('150 g', '150 g'), q('Tính số kilôgam đã sụt, đổi ra gam, rồi chia số ngày.', 'Find the kilograms lost, change to grams, divide by the days.'), true],
              [q('15 g', '15 g'), q('Đếm lại số chữ số không khi đổi ra gam.', 'Count the zeros again when changing to grams.')],
              [q('183 g', '183 g'), q('Con lấy cân nặng lúc cuối chia cho số ngày.', 'You divided the final weight by the days.')],
              [q('333 g', '333 g'), q('Con lấy cân nặng lúc đầu chia cho số ngày.', 'You divided the starting weight by the days.')]
            ],
            q('Cánh cụt hoàng đế đặt trứng lên mu bàn chân, phủ nếp da bụng lên để trứng khỏi chạm băng.', 'Emperor penguins rest the egg on their feet under a fold of belly skin, off the ice.'),
            { svg: figP6, alt: q('Chim cánh cụt và quả trứng.', 'A penguin and an egg.') })
        ]
      },
      apply: {
        intro: q('Cổ chân bị trẹo, chiếc áo trên cầu thang chùa, và trò thách đố trên mạng.', 'A twisted ankle, a coat on temple steps and an online dare.'),
        questions: [
          mc('b11pe-a1', 'real-world',
            q('Bạn con bị trẹo cổ chân. Anh lớn áp thẳng nước đá lên da, nói: “Để cả tiếng, càng lạnh càng mau khỏi!” Con nói gì?', 'Your friend twists an ankle. An older boy presses ice on the bare skin: “Leave it for an hour; the colder, the quicker it heals!” What do you say?'),
            [
              [q('Bọc đá trong khăn, chườm tối đa 20 phút rồi nghỉ; da mình dễ bỏng lạnh', 'Wrap the ice in a towel, 20 minutes at most, then rest; our skin gets ice burns easily'), q('Da mình không chịu được lâu như chân cánh cụt.', 'Our skin cannot take it as a penguin’s feet do.'), true],
              [q('Đúng rồi, để càng lâu càng tốt', 'Right, the longer the better'), q('Da trắng bệch, mất cảm giác là dấu hiệu gì?', 'What does white, numb skin mean?')],
              [q('Rắc thêm muối cho đá lạnh hơn', 'Add salt to make it colder'), q('Lạnh sâu hơn thì da an toàn hơn không?', 'Is skin safer when it gets colder still?')],
              [q('Cho bạn đứng luôn trong tủ đông, mở nhạc cho đỡ chán, chừng nào hết phim thì ra', 'Stand them in the freezer with some music on, and let them out when the whole film is finally over'), q('Vô tủ đông có thở được không?', 'Could anyone breathe in there?')]
            ],
            q('Không đứng nổi, chân méo lệch hoặc sưng to thì đi bệnh viện chụp hình.', 'If they cannot stand, or the ankle looks bent or badly swollen, go to hospital for an X-ray.'),
            { svg: figA1, alt: q('Cổ chân có mấy viên đá áp lên.', 'An ankle with ice cubes on it.') }),
          mc('b11pe-a2', 'connect',
            q('Cầu thang chùa trên núi: người đi xuống cởi áo ấm trao cho người đang leo lên. Áo cứ ở trên núi, không mất xuống chân núi. Giống điều gì trong bài?', 'On temple steps up a cold mountain, those going down hand their coats to those climbing up. The coats stay up there. What in the lesson is this like?'),
            [
              [q('Bàn chân toàn gân với xương', 'Feet being mostly tendon and bone'), q('Trên cầu thang có gì cứng cáp không?', 'Is anything tough on the steps?')],
              [q('Mạch máu mở rộng khi trời nóng', 'Vessels widening in the heat'), q('Cầu thang có rộng ra không?', 'Do the steps get wider?')],
              [q('Lông dày giữ không khí', 'Thick feathers trapping air'), q('Ở đây ai giữ áo cho riêng mình?', 'Does anyone keep a coat to themselves?')],
              [q('Nhiệt được sang tay cho dòng đi ngược lại, nên không bị mang ra ngoài', 'Heat is passed to the stream coming the other way, so it is not carried outside'), q('Hai dòng gặp nhau thì mới trao được.', 'The two streams must meet to trade.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người ta tự ý trao áo, còn nhiệt tự truyền từ chỗ nóng sang chỗ lạnh.', 'The picture breaks at one point: people choose to give coats, while heat flows from hot to cold by itself.'),
            { svg: figA2, alt: q('Bậc thang có hai người đi.', 'Steps with two people.') }),
          {
            id: 'b11pe-a3', type: 'open', kind: 'explain',
            prompt: q('Có trò thách nhau trên mạng: rắc muối lên tay rồi ép cục đá, coi ai chịu lâu nhất. Bạn rủ con chơi. Con nói gì?', 'There is an online dare: sprinkle salt on your arm, press an ice cube on it and see who lasts longest. A friend invites you. What do you say?'),
            figure: { svg: figA3, alt: q('Cánh tay có cục đá và muối.', 'An arm with an ice cube and salt.') },
            points: [
              q('Từ chối: muối làm đá lạnh sâu dưới 0 °C, da bị bỏng lạnh.', 'Refuse: salt takes ice well below 0 °C and burns the skin.'),
              q('Da tê nên không biết đau; tới lúc hay thì đã phồng rộp.', 'Numb skin feels no pain, and by the time you notice it has blistered.'),
              q('Lỡ bị thì xả nước ấm vừa, không chà, báo người lớn và đi khám.', 'If it happens, use warm water, do not rub, tell an adult and see a doctor.')
            ],
            model: q('Con nói: “Thôi, trò này phỏng thiệt đó! Muối làm đá lạnh thêm cả chục độ, da mình đâu có mạch máu kiểu cánh cụt. Lúc hết đau là lúc da đang hư. Ai lỡ chơi rồi thì xả nước ấm vừa, đừng chà, nói ba mẹ liền. Mình lấy đá với muối làm kem trong bịch đi, nhớ quấn khăn.”', 'I say, “No thanks, this really burns! Salt makes ice some ten degrees colder, and we have no penguin vessels. When it stops hurting, the skin is being ruined. If someone has done it, use warm water, do not rub and tell a parent. Let us make ice cream in a bag instead, wrapped in a towel.”'),
            explain: q('Trò nào thưởng cho người chịu đau lâu nhất thì nên bỏ qua.', 'Skip any game that rewards whoever bears pain the longest.')
          }
        ],
        mission: q('Rót nước ấm vào một túi nhựa, nước lạnh vào túi khác, buộc chặt. Áp hai túi sát nhau mười phút rồi sờ. Túi nào đổi? Nhiệt đã đi theo hướng nào?', 'Pour warm water in one plastic bag and cold in another, and tie them tight. Press them together for ten minutes, then feel. What changed? Which way did the heat go?')
      },
      review: {
        cards: [
          { id: 'b11pe-r1', front: q('Trao đổi ngược dòng là gì?', 'What is countercurrent exchange?'), back: q('Hai dòng sát nhau, ngược chiều, chuyền nhiệt cho nhau.', 'Two close, opposite streams trading heat.') },
          { id: 'b11pe-r2', front: q('Bàn chân cánh cụt ấm cỡ nào?', 'How warm are a penguin’s feet?'), back: q('Chỉ hơn 0 °C một chút.', 'Just above 0 °C.') },
          { id: 'b11pe-r3', front: q('Vì sao chân mát lại có lợi?', 'Why is it good to have cool feet?'), back: q('Ít mất nhiệt xuống băng.', 'Little heat is lost to the ice.') },
          { id: 'b11pe-r4', front: q('Khi nóng, cánh cụt thải nhiệt thế nào?', 'How does a hot penguin shed heat?'), back: q('Mạch giãn ra, máu ấm tới chân và cánh.', 'Vessels widen and warm blood reaches feet and flippers.') },
          { id: 'b11pe-r5', front: q('Chườm đá cho đúng là sao?', 'What is the right way to use an ice pack?'), back: q('Bọc khăn, tối đa 20 phút.', 'Wrapped in a towel, 20 minutes at most.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
