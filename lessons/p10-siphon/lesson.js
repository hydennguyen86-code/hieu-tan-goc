/* Lesson: p10-siphon — Xi phông: áp suất chất lỏng, áp suất khí quyển, độ chênh mực nước (Vật lí 10, áp suất chất lỏng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-siphon/tube-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', WA = '#7dd3fc', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function glass(x, y, w, h, l) { return '<rect x="' + x + '" y="' + l + '" width="' + w + '" height="' + (y + h - l) + '" fill="' + WA + '"/>' + path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 3); }
  function tube(d, dry) { return path(d, INK, 9) + path(d, dry ? '#fff' : '#38bdf8', 4.5); }
  function setup(b, l) { return glass(58, 36, 38, 42, 46) + glass(118, b, 32, 104 - b, l) + tube('M80,72 V26 H134 V96'); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(glass(58, 36, 38, 42, 46) + tube('M80,72 V26 H124 V92') + path('M124,98 V106', '#38bdf8', 4) + sep(158) + ques(279, 84), 126);

  /* learning part 1 */
  var figTwo = centred(glass(58, 36, 38, 42, 46) + tube('M80,72 V26 H124 V94') + path('M66,46 V28', OR, 3) + path('M140,28 V94 M134,34 L140,28 L146,34 M134,88 L140,94 L146,88', RD, 4), 98);
  var figLow = centred(tube('M70,98 V34 H130 V98') + path('M144,52 V84 M136,74 L144,85 L152,74', GN, 4.5) + ball(100, 34, 9, '#fde047'), 90);
  var figPush = centred(glass(56, 44, 66, 56, 62) + tube('M104,90 V28 H138 V94') + path('M66,20 V56 M60,48 L66,57 L72,48 M84,20 V56 M78,48 L84,57 L90,48', OR, 4), 102);

  /* learning part 2 */
  var figFill = centred(tube('M66,96 V36 H100 V96') + path('M120,44 L128,54 L146,34', GN, 5) + tube('M118,96 V70 H146 V96', true) + path('M126,56 M124,54', INK, 0.1), 94);
  var figSpeed = centred(setup(68, 90) + path('M104,46 V88 M99,52 L104,46 L109,52 M99,82 L104,88 L109,82', RD, 3), 96);
  var figStop = centred(glass(56, 40, 38, 58, 62) + glass(116, 40, 38, 58, 62) + tube('M78,90 V26 H132 V90') + path('M56,62 H154', RD, 2.5), 95);

  /* learning part 3 */
  var figToilet = centred('<path d="M58,36 H112 Q112,66 94,76 H76 Q58,66 58,36 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M62,52 H108 Q104,66 94,73 H76 Q66,66 62,52 Z" fill="' + WA + '"/>' + tube('M90,80 Q104,92 114,74 Q124,52 138,72 V100'), 101);
  var figLimit = centred(path('M66,100 V20 M60,28 L66,20 L72,28', INK, 3) + tube('M92,98 V32 H134 V98') + ball(104, 32, 5, '#fff') + ball(116, 32, 6, '#fff') + ball(126, 34, 4, '#fff'), 102);

  /* questions */
  var figC1 = card(glass(58, 52, 38, 48, 66) + tube('M80,92 V36 H128 V46') + path('M144,54 V28 M137,37 L144,27 L151,37', RD, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(tube('M70,98 V46 H130 V98') + ball(100, 45, 4, '#fff') + path('M100,16 L100,30', RD, 5) + sep(158) + ques(279, 84), 126);
  var figP1 = card(glass(58, 62, 36, 38, 74) + tube('M78,94 V22 H128 V34') + glass(112, 40, 34, 20, 50) + sep(168) + ques(284, 84), 126);
  var figP2 = card(rect(88, 46, 32, 34, '#e2e8f0', 6) + rect(58, 52, 24, 22, '#60a5fa', 1) + rect(126, 52, 24, 22, '#60a5fa', 1) + path('M104,46 V32', INK, 3) + ball(104, 28, 4, '#fff') + sep(170) + ques(285, 84), 126);
  var figP3 = card(path('M64,28 H120 M74,30 Q76,46 92,46 Q108,46 110,30', INK, 4) + tube('M92,48 V80 Q92,96 106,96 Q120,96 120,80 V72 H146') + sep(168) + ques(284, 84), 126);
  var figP4 = card(glass(58, 66, 40, 34, 74) + tube('M80,94 V24 H124 V98') + path('M142,24 V74 M136,31 L142,24 L148,31 M136,67 L142,74 L148,67', INK, 3) + sep(168) + ques(284, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(glass(58, 38, 88, 60, 52) + path('M82,78 Q92,66 106,78 Q92,90 82,78 M106,78 L116,70 V86 Z', OR, 4) + sep(166) + ques(283, 84), 126);
  var figA1 = card(rect(62, 44, 44, 54, '#dc2626', 5) + rect(76, 32, 16, 12, '#7f1d1d', 2) + path('M92,34 Q112,12 128,44', '#fbbf24', 5) + ball(136, 62, 16, SK) + path('M126,58 H128 M138,58 H140', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M56,46 H106', INK, 6) + ball(78, 38, 5, GY) + ball(90, 38, 5, GY) + ball(102, 38, 5, GY) + ball(112, 46, 5, GY) + ball(114, 58, 5, GY) + ball(114, 70, 5, GY) + ball(114, 82, 5, GY) + ball(114, 94, 5, GY) + sep(148) + ques(274, 84), 126);
  var figA3 = card(glass(58, 34, 60, 66, 44) + path('M58,70 H118', RD, 3) + ball(134, 48, 12, '#fff') + path('M134,48 V40 M134,48 L140,51', INK, 3) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(glass(58, 36, 38, 42, 46) + tube('M80,72 V26 H124 V92') + path('M124,98 V106', '#38bdf8', 4), 108);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-siphon',
    version: 1,
    minutes: 45,
    summary: q('Xi phông là ống đầy nước vắt qua chỗ cao. Nhánh ra xuống thấp hơn nên nước tụt đi, còn không khí ép nước từ bể vào ống thay chỗ.', 'A siphon is a full tube over a high point. The outlet side reaches lower, so water falls away, and air presses more from the tank into the tube.'),
    terms: [q('xi phông', 'siphon'), q('áp suất chất lỏng', 'liquid pressure'), q('áp suất khí quyển', 'atmospheric pressure'), q('cột nước', 'water column')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Rau Sạch Aqua', verified: '2026-12-27', title: q('Nguyên lí hoạt động của xi phông', 'How a siphon works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=kWADitNDFUE' },
      { kind: 'video', lang: 'en', source: 'StarTalk', verified: '2026-12-27', title: q('Khoa học bất ngờ của xi phông (tiếng Anh)', 'The surprising science of siphons'), url: 'https://www.youtube.com/watch?v=Je_peS6KdLM' }
    ],
    steps: {
      hook: {
        scenario: q('Con vắt một ống nhựa đầy nước qua thành bể cá. Nước trong bể leo lên, vượt qua thành, rồi chảy xuống xô. Không có máy bơm nào.', 'You hang a tube full of water over the side of a fish tank. Water climbs up, goes over the edge and runs down into a bucket. There is no pump.'),
        prompt: q('Vì sao nước chịu leo lên?', 'Why does the water climb?'),
        figure: { svg: figHook, alt: q('Ống vắt qua thành bể.', 'A tube over the side of a tank.') },
        options: [
          { text: q('Nước có sẵn đà', 'It has a running start') },
          { text: q('Cá quẫy đẩy nước ra', 'The fish push it out') },
          { text: q('Bên ngoài ống xuống thấp hơn', 'The outer side of the tube reaches lower') }
        ],
        answer: 2,
        reveal: q('Nước ở cả hai nhánh ống đều muốn tụt xuống. Nhánh ngoài xuống thấp hơn nên thắng. Nước ở đó tụt đi, làm áp suất ở đỉnh ống giảm. Không khí đang đè lên mặt bể liền ép thêm nước vào ống. Nhờ vậy nước leo qua được thành bể.', 'Water on both sides of the tube wants to fall. The outer side reaches lower, so it wins. As water falls there, the pressure at the top drops. Air pressing on the tank then pushes more water in. That is how it gets over the wall.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-siphon/tube-lab',
        tasks: [
          { id: 'p10si-t1', auto: true, text: q('Mở Nước chảy phía nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does it flow. Get 4 cases right on the first guess.') },
          { id: 'p10si-t2', auto: true, text: q('Mở Đây có phải xi phông. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is this a siphon. Get 4 cases right on the first guess.') },
          { id: 'p10si-t3', auto: false, text: q('Nhìn dưới bồn rửa chén, bồn rửa mặt ở nhà. Tìm khúc ống cong. Đoán xem trong đó có gì, kể rồi đánh dấu.', 'Look under the sinks at home and find the bend in the pipe. Guess what is inside it, tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao nước leo lên', 'Why water climbs'), items: [
              { svg: figTwo, alt: q('Nhánh trong ngắn, nhánh ngoài dài.', 'A short inner side, a long outer side.'), text: q('Tính từ **mặt nước bể**, nhánh trong **leo lên ít**, nhánh ngoài **tụt xuống nhiều**.', 'Counting from the **tank level**, the inner side **climbs a little** and the outer side **falls a lot**.') },
              { svg: figLow, alt: q('Đỉnh ống được khoanh, mũi tên chỉ xuống.', 'The top is marked, an arrow points down.'), text: q('Nước ở nhánh ngoài **tụt đi**, nên **áp suất ở đỉnh ống giảm** xuống.', 'As water on the outer side **falls away**, the **pressure at the top drops**.') },
              { svg: figPush, alt: q('Mũi tên không khí đè mặt bể.', 'Arrows of air pressing on the tank.'), text: q('**Không khí** đè lên mặt bể **mạnh hơn**, liền **ép nước vào ống** để thay chỗ.', '**Air** presses **harder** on the tank and **pushes water into the tube** to take its place.') }
          ] },
          { type: 'check', question: mc('p10si-c1', 'predict',
            q('Nước đang chảy ra ngoài. Con nhấc đầu ống ngoài lên cao hơn mặt nước trong bể, để nó hở giữa không khí. Chuyện gì xảy ra?', 'Water is running out. You lift the outer end above the water level of the tank and hold it in the air. What happens?'),
            [
              [q('Chảy mạnh hơn', 'It flows faster'), q('Bây giờ bên nào thấp hơn?', 'Which side is lower now?')],
              [q('Nước trong ống tụt về bể, rồi dòng đứt', 'The water in the tube falls back into the tank and the flow breaks'), q('Đầu ngoài cao hơn thì phía bể kéo thắng.', 'With the outer end higher, the tank side wins.'), true],
              [q('Vẫn chảy như cũ', 'It flows as before'), q('Độ cao hai bên có đổi không?', 'Did the heights change?')],
              [q('Nước đứng lại giữa ống, xếp hàng ngay ngắn chờ con hạ tay xuống, vì nó biết con chỉ đang đùa một chút', 'The water halts half way and queues up neatly until you lower your hand, as it knows you are just teasing'), q('Nước có biết chờ không?', 'Does water know how to wait?')]
            ],
            q('Vì vậy muốn ngừng xi phông thì khỏi cần khoá: nhấc đầu ống lên là xong.', 'So a siphon needs no tap to stop it: just lift the end.'),
            { svg: figC1, alt: q('Đầu ống ngoài được nhấc lên cao.', 'The outer end lifted up high.') }) },
          { type: 'chain', title: q('Muốn chảy thì cần gì', 'What it needs'), items: [
              { svg: figFill, alt: q('Ống đầy nước được chọn, ống rỗng thì không.', 'A full tube ticked, an empty one not.'), text: q('Ống phải **đầy nước** trước đã. Người ta gọi là **mồi nước**.', 'The tube must be **full of water** first. This is called **priming**.') },
              { svg: figSpeed, alt: q('Độ chênh giữa hai mặt nước.', 'The drop between the two levels.'), text: q('Độ chênh giữa hai mặt nước **càng lớn** thì nước chảy **càng nhanh**.', 'The **bigger** the drop between the two levels, the **faster** it flows.') },
              { svg: figStop, alt: q('Hai mặt nước ngang nhau.', 'Two levels in line.'), text: q('Hai mặt nước **ngang nhau** thì dòng **ngừng**, dù ống vẫn đầy.', 'When the two levels are **equal** the flow **stops**, though the tube is still full.') }
          ] },
          { type: 'check', question: mc('p10si-c2', 'explain',
            q('Khoan một lỗ nhỏ ở đỉnh ống đang chảy. Nước không phun ra, mà dòng nước lại đứt. Vì sao?', 'A small hole is drilled at the top of a running tube. No water squirts out; the flow breaks instead. Why?'),
            [
              [q('Lỗ nhỏ quá', 'The hole is too small'), q('Chọc lỗ nhỏ ở chai nước đầy thì sao?', 'What if you prick a full bottle?')],
              [q('Nước ở đó đã khô', 'The water there has dried up'), q('Ống đang chảy thì đỉnh ống có nước không?', 'Is there water at the top of a running tube?')],
              [q('Áp suất ở đỉnh ống thấp hơn bên ngoài, nên không khí chui vào', 'Pressure at the top is lower than outside, so air slips in'), q('Bọt khí cắt cột nước làm hai.', 'The air bubble cuts the column in two.'), true],
              [q('Vì nước ngại độ cao, thấy có cửa sổ nhỏ ở trên đỉnh thì chóng mặt nên quay đầu chạy hết xuống dưới', 'Water dislikes heights, and seeing a little window at the top it turns giddy and runs back down'), q('Nước có bị chóng mặt không?', 'Can water feel giddy?')]
            ],
            q('Người ta dùng chính mẹo này: đường ống dẫn nước lớn có van ở đỉnh, mở ra cho khí vào là ngừng.', 'Engineers use this trick: big siphon pipes have a valve at the top that lets air in to stop them.'),
            { svg: figC2, alt: q('Mũi khoan chạm đỉnh ống.', 'A drill at the top of the tube.') }) },
          { type: 'chain', title: q('Xi phông quanh ta', 'Siphons around us'), items: [
              { svg: figToilet, alt: q('Bồn cầu với ống cong phía sau.', 'A toilet with a bent pipe behind.'), text: q('Nhiều **bồn cầu** có ống cong. Xả nước làm ống **đầy**, thành xi phông **rút sạch** bồn.', 'Many **toilets** have a bent pipe. Flushing **fills** it, and it becomes a siphon that **empties** the bowl.') },
              { svg: figLimit, alt: q('Bọt khí ở đỉnh ống cao.', 'Bubbles at the top of a tall tube.'), text: q('Đỉnh cao hơn mặt nước khoảng **10 m** thì thường **đứt**: áp suất ở đó thấp tới mức nước **hoá bọt**.', 'With the top about **10 m** above the water it usually **breaks**: pressure there is so low that water **bubbles**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài giải thích bằng áp suất không khí. Nước đã đuổi hết khí tan có thể tự níu nhau và lên cao hơn; người ta còn bàn cãi.', 'We explain it by air pressure. Water freed of dissolved gas can hold together and go higher; scientists still debate this.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ống có đầy nước không, và đầu ra có thấp hơn mặt nước kia không?', 'Ask: is the tube full, and is the outlet lower than the other water level?') },
        keyPoints: [
          { svg: figTwo, alt: q('Thấp hơn thắng.', 'Lower wins.'), text: q('Đầu ra phải thấp hơn mặt nước bể.', 'The outlet must be below the tank level.') },
          { svg: figPush, alt: q('Không khí ép.', 'Air presses.'), text: q('Khí quyển đẩy nước vào ống thay chỗ.', 'The atmosphere pushes water in.') },
          { svg: figStop, alt: q('Khi nào ngừng.', 'When it stops.'), text: q('Hai bên ngang nhau, hoặc khí lọt vào.', 'Equal levels, or air gets in.') }
        ],
        links: [
          { lesson: 'p10-pressure', note: q('Con đã biết áp suất chất lỏng thay đổi theo độ cao. Xi phông chạy nhờ đúng sự chênh lệch ấy.', 'You know liquid pressure changes with height. That very difference drives a siphon.') },
          { lesson: 'p10-energy', note: q('Nước ra ở chỗ thấp hơn, thế năng giảm. Phần giảm ấy trả cho đoạn leo lên và làm nước chảy.', 'Water comes out lower, with less potential energy. That loss pays for the climb and the flow.') }
        ]
      },
      practice: {
        questions: [
          mc('p10si-p1', 'find-error',
            q('Bạn nói: “Có xi phông thì khỏi cần máy bơm, cứ thế đưa nước từ ao lên bồn trên mái.” Nhầm ở đâu?', 'A friend says, “With a siphon you need no pump: just run water from the pond up to the roof tank.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đầu ra nằm cao hơn hay thấp hơn mặt ao?', 'Is the outlet above or below the pond?')],
              [q('Phải nói là cần ống to hơn', 'It should say a wider pipe'), q('Ống to thì nước có tự lên cao không?', 'Does width make water rise?')],
              [q('Phải nói là chỉ làm được ban đêm, vì lúc đó nước buồn ngủ nên ai dắt đi đâu cũng đi theo', 'It should say just at night, for water is sleepy then and will follow anybody wherever it is led'), q('Ban đêm nước có nhẹ hơn không?', 'Is water lighter at night?')],
              [q('Nước leo qua chỗ cao được, nhưng cuối cùng phải ra ở chỗ thấp hơn', 'It can climb over a high spot, but must come out lower in the end'), q('Không có năng lượng nào cho không cả.', 'No energy comes for free.'), true]
            ],
            q('Đưa nước lên cao hơn thì phải có ai đó trả năng lượng: máy bơm, gió, hay tay người.', 'To raise water, something must pay the energy: a pump, the wind or your arms.'),
            { svg: figP1, alt: q('Bể thấp, bồn cao hơn.', 'A low tank and a higher one.') }),
          mc('p10si-p2', 'what-if',
            q('Trong trạm vũ trụ có không khí, nhưng mọi thứ trôi lơ lửng. Lắp xi phông ở đó thì sao?', 'A space station has air, but everything floats. What would a siphon do there?'),
            [
              [q('Chảy nhanh gấp đôi', 'Flow twice as fast'), q('Cái gì kéo nước xuống ở nhánh dài?', 'What pulls water down the long side?')],
              [q('Chảy như ở nhà', 'Work as at home'), q('Ở đó có bên nào gọi là thấp hơn không?', 'Is any side lower up there?')],
              [q('Nước nằm im trong ống, vì không còn phía nào nặng hơn phía nào', 'The water just sits there, as neither side weighs more'), q('Mất trọng lực thì hết chênh lệch.', 'No weight, no difference.'), true],
              [q('Nước sẽ chạy vòng quanh trạm để ngắm Trái Đất, xong mỗi vòng thì ghé lại xô nghỉ một lát rồi đi tiếp', 'It would run round the station to admire the Earth, resting in the bucket for a moment after every lap'), q('Cái gì sẽ đẩy nước chạy vòng?', 'What would push it round?')]
            ],
            q('Phi hành gia phải dùng bơm và quạt, kể cả cho nhà vệ sinh.', 'Astronauts need pumps and fans, even for the toilet.'),
            { svg: figP2, alt: q('Trạm vũ trụ.', 'A space station.') }),
          mc('p10si-p3', 'explain',
            q('Ống thoát dưới bồn rửa chén có một khúc cong, lúc nào cũng đọng ít nước. Để làm gì?', 'The drain under a sink has a bend that always holds a little water. What is it for?'),
            [
              [q('Để nuôi cá nhỏ', 'To keep small fish'), q('Nước ấy có sạch để nuôi cá không?', 'Is that water fit for fish?')],
              [q('Nước đọng bịt kín ống, chặn mùi và khí từ cống bay lên', 'The water plugs the pipe and keeps sewer smells and gas from rising'), q('Khí muốn lên phải lội qua nước.', 'Gas would have to get through the water.'), true],
              [q('Để nước chảy chậm cho đẹp', 'To make a slow, pretty flow'), q('Ai ngồi ngắm nước dưới bồn?', 'Who watches the pipe under a sink?')],
              [q('Thợ lắp lộn', 'A plumber’s mistake'), q('Nhà nào cũng bị lắp lộn sao?', 'Did every home get it wrong?')]
            ],
            q('Nhà lâu ngày không dùng, nước ở đó khô đi nên có mùi. Đổ một ca nước là hết.', 'In a house left empty that water dries up and smells rise. Pour in a jug of water and it is cured.'),
            { svg: figP3, alt: q('Bồn rửa và khúc ống cong.', 'A sink and a bent pipe.') }),
          {
            id: 'p10si-p4', type: 'numeric', kind: 'compute',
            prompt: q('Không khí tạo áp suất 100 kPa. Trong ống, cứ lên cao thêm mỗi mét thì áp suất giảm 10 kPa. Bịt đầu ống cho nước đứng yên. Đỉnh ống cao hơn mặt bể 3 m thì áp suất ở đó là bao nhiêu kPa?', 'Air presses with 100 kPa. In the tube the pressure drops by 10 kPa for each metre up. The end is plugged, so the water is still. The top is 3 m above the tank level. What is the pressure there, in kPa?'),
            figure: { svg: figP4, alt: q('Ống cao, có mũi tên đo độ cao.', 'A tall tube with a height arrow.') },
            answer: 70, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 130, feedback: q('Lên cao thì áp suất tăng hay giảm?', 'Going up, does the pressure rise or fall?') },
              { value: 30, feedback: q('Đó là phần giảm đi. Còn lại bao nhiêu?', 'That is the drop. What is left?') }
            ],
            wrongFeedback: q('Tính phần áp suất giảm trước.', 'Work out the drop first.'),
            hint: q('Giảm 30, rồi lấy 100 trừ đi.', 'A drop of 30, taken from 100.'),
            explain: q('Nếu đỉnh cao 10 m, phép tính cho số 0. Thực ra nước đã sôi thành bọt trước đó một chút.', 'At 10 m the sum gives zero. In fact the water boils into bubbles a little before that.')
          },
          {
            id: 'p10si-p5', type: 'order', kind: 'predict',
            prompt: q('Mồi một xi phông mà không dùng miệng: xếp thứ tự.', 'Starting a siphon without using your mouth: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhúng cả ống vào bể cho đầy nước', 'Sink the whole tube in the tank to fill it') },
              { text: q('Lấy ngón tay bịt chặt một đầu', 'Press a finger over one end') },
              { text: q('Đưa đầu bịt ra ngoài, xuống thấp hơn mặt nước', 'Bring that end out and below the water level') },
              { text: q('Buông ngón tay', 'Take your finger away') }
            ],
            wrongFeedback: q('Không bịt mà đưa ra thì khí lọt vào.', 'Bring it out unplugged and air gets in.'),
            hint: q('Đầy, bịt, hạ, buông.', 'Fill, plug, lower, let go.'),
            explain: q('Đầu còn lại phải luôn nằm dưới mặt nước, nếu không thì phải làm lại từ đầu.', 'The other end has to stay under water all the time, or you start again.')
          },
          mc('p10si-p6', 'compute',
            q('Bể cá dài 80 cm, rộng 30 cm. Con muốn mực nước hạ xuống 20 cm. Ống rút được 12 lít mỗi phút. Mất bao lâu?', 'A fish tank is 80 cm long and 30 cm wide. You want the level to drop by 20 cm. The tube carries 12 litres a minute. How long will it take?'),
            [
              [q('4 phút', '4 minutes'), q('48 lít chia 12.', '48 litres divided by 12.'), true],
              [q('576 phút', '576 minutes'), q('Con nhân thay vì chia. Gần mười tiếng sao?', 'You multiplied. Nearly ten hours?')],
              [q('0,25 phút', '0.25 minutes'), q('Con chia ngược hai số.', 'You divided the wrong way round.')],
              [q('40 phút', '40 minutes'), q('Con lệch một chữ số khi đổi cm³ ra lít.', 'You are one digit out in turning cm³ into litres.')]
            ],
            q('Thực tế càng về sau càng chậm, vì mặt nước hạ xuống thì độ chênh nhỏ lại.', 'In practice it slows down, since the drop shrinks as the level falls.'),
            { svg: figP6, alt: q('Bể cá.', 'A fish tank.') })
        ]
      },
      apply: {
        intro: q('Bình xăng của chú hàng xóm, sợi dây xích, và cái bể cá ở nhà.', 'A neighbour’s petrol tank, a chain, and the fish tank at home.'),
        questions: [
          mc('p10si-a1', 'real-world',
            q('Xe chú hàng xóm hết xăng. Chú định cắm ống vào bình xe khác rồi ngậm miệng hút cho xăng chảy ra. Con nói gì?', 'A neighbour’s motorbike is out of petrol. The neighbour plans to put a tube in another tank and suck on it to start the flow. What do you say?'),
            [
              [q('Đừng hút bằng miệng: xăng sặc vào phổi rất nguy hiểm; dùng bơm tay', 'Not by mouth: petrol in the lungs is very dangerous; use a hand pump'), q('Hơi xăng còn dễ bắt lửa nữa.', 'Petrol vapour also catches fire easily.'), true],
              [q('Chú ngậm thêm viên kẹo bạc hà để xăng thơm hơn, rồi hút thật mạnh một hơi cho xăng chảy nhanh ra', 'Suck a mint at the same time so that the petrol tastes nicer, and then take one really strong pull to get it going'), q('Kẹo có ngăn được xăng vào phổi không?', 'Can a mint keep petrol out of the lungs?')],
              [q('Hút nhẹ thôi', 'Just suck gently'), q('Hút nhẹ thì có biết lúc nào xăng tới miệng không?', 'Would you know when it reaches your mouth?')],
              [q('Bật lửa soi cho rõ', 'Light a flame to see'), q('Hơi xăng gặp lửa thì sao?', 'What does petrol vapour do near a flame?')]
            ],
            q('Lỡ nuốt hay sặc xăng: đừng gây nôn, súc miệng, gọi 115 và đi viện ngay, dù mới chỉ ho nhẹ.', 'If petrol is swallowed or breathed in: do not cause vomiting, rinse the mouth, call 115 and go to hospital, even for a slight cough.'),
            { svg: figA1, alt: q('Bình xăng và cái ống.', 'A petrol can and a tube.') }),
          mc('p10si-a2', 'connect',
            q('Đặt sợi dây xích trên bàn, thòng một đầu qua mép. Thòng ít thì nó nằm yên. Thòng dài thì cả sợi tuột xuống. Giống điều gì trong bài?', 'A chain lies on a table with one end over the edge. Hang a little and it stays. Hang more and the whole chain slides off. What in the lesson is this like?'),
            [
              [q('Khúc ống cong chặn mùi cống', 'The bend that blocks smells'), q('Sợi xích có chặn thứ gì không?', 'Does the chain block anything?')],
              [q('Hai mặt nước ngang nhau thì ngừng', 'Level water stops flowing'), q('Sợi xích đang nằm yên hay đang tuột?', 'Is the chain still, or sliding?')],
              [q('Lỗ thủng để khí lọt vào', 'A hole letting air in'), q('Ở đây có không khí lọt vào đâu không?', 'Does air get in anywhere here?')],
              [q('Nhánh bên ngoài xuống sâu hơn nên kéo được cả dòng đi theo', 'The outer side reaches lower and so draws the whole stream along'), q('Bên nào dài hơn thì bên đó thắng.', 'The longer side wins.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mắt xích móc vào nhau. Với nước thường thì phải có không khí ép từ phía bể.', 'The picture breaks at one point: chain links hook together. Ordinary water needs air pressing from the tank side.'),
            { svg: figA2, alt: q('Dây xích thòng qua mép bàn.', 'A chain over the edge of a table.') }),
          {
            id: 'p10si-a3', type: 'open', kind: 'explain',
            prompt: q('Con muốn rút bể cá xuống còn đúng một nửa rồi tự ngừng, dù con bận việc khác. Trong bể có máy sưởi nước cắm điện. Con sắp xếp ra sao?', 'You want to drain the fish tank to exactly half and have it stop by itself while you are busy. The tank has an electric heater. How do you set it up?'),
            figure: { svg: figA3, alt: q('Bể cá, vạch giữa và đồng hồ.', 'A tank, a line half way and a clock.') },
            points: [
              q('Đầu ống trong bể: kẹp ở đúng nửa chiều cao; nước xuống tới đó là khí lọt vào.', 'The end in the tank: clip it at half height; air gets in at that level.'),
              q('Bên ngoài: xô đủ to, đặt thấp hơn, đầu ống cột chắc vào xô.', 'Outside: a big enough bucket, lower down, with the tube tied to it.'),
              q('An toàn: rút điện máy sưởi, máy lọc trước; tay khô khi chạm phích cắm.', 'Safety: unplug heater and filter first; dry hands on the plug.')
            ],
            model: q('Con rút phích máy sưởi với máy lọc trước, tay lau khô. Rồi con kẹp đầu ống trong bể ở đúng nửa chiều cao. Nước xuống tới đó thì ống hút phải không khí, dòng tự đứt. Xô con chọn loại to hơn nửa bể, để dưới sàn, cột đầu ống vào cho khỏi tuột.', 'First I dry my hands and unplug the heater and the filter. Then I clip the inner end at half the height of the tank. When the water falls that far the tube takes in air and the flow breaks by itself. I choose a bucket that holds more than half the tank, put it on the floor, and tie the tube in so that it cannot slip.'),
            explain: q('Máy sưởi để khô mà còn cắm điện thì có thể nứt vỡ. Đổ nước mới xong, chờ vài phút rồi hãy cắm lại.', 'A heater left dry with the power on can crack. After refilling, wait a few minutes before plugging it in.')
          }
        ],
        mission: q('Lấy hai ly và một ống nhựa mềm. Kê ly đầy lên chồng sách. Nhúng ống cho đầy nước, bịt một đầu, đưa sang ly thấp rồi buông. Đoán trước: khi nào nó ngừng? Sau đó nhấc ly thấp lên cao xem sao.', 'Take two glasses and a soft tube. Stand the full glass on a pile of books. Fill the tube under water, plug one end, bring it to the lower glass and let go. Guess first: when will it stop? Then lift the lower glass and see.')
      },
      review: {
        cards: [
          { id: 'p10si-r1', front: q('Xi phông cần hai điều kiện gì?', 'What two things does a siphon need?'), back: q('Ống đầy nước, đầu ra thấp hơn mặt nước kia.', 'A full tube, and an outlet below the other level.') },
          { id: 'p10si-r2', front: q('Cái gì ép nước leo lên?', 'What presses the water up?'), back: q('Áp suất không khí trên mặt bể.', 'Air pressure on the tank.') },
          { id: 'p10si-r3', front: q('Khi nào xi phông ngừng?', 'When does it stop?'), back: q('Hai mặt nước ngang nhau hoặc khí lọt vào.', 'When levels match or air gets in.') },
          { id: 'p10si-r4', front: q('Khúc cong dưới bồn rửa để làm gì?', 'What is the bend under a sink for?'), back: q('Giữ nước, chặn mùi cống.', 'It holds water that blocks sewer smells.') },
          { id: 'p10si-r5', front: q('Vì sao không hút xăng bằng miệng?', 'Why never suck petrol by mouth?'), back: q('Xăng vào phổi rất nguy hiểm.', 'Petrol in the lungs is very dangerous.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
