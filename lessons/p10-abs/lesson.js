/* Lesson: p10-abs — Phanh ABS: ma sát nghỉ và ma sát trượt, bánh khoá cứng, quãng đường phanh (Vật lí 10, ma sát, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-abs/lock-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tyre(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#e2e8f0" stroke="' + INK + '" stroke-width="8"/>' + ball(x, y, 5, DG); }
  function road(y) { return path('M50,' + y + ' H158', DG, 5); }
  function turn(x, y, r) { return path('M' + (x - r) + ',' + y + ' Q' + (x - r) + ',' + (y - r) + ' ' + x + ',' + (y - r) + ' Q' + (x + r) + ',' + (y - r) + ' ' + (x + r) + ',' + (y - 3) + ' M' + (x + r - 8) + ',' + (y - 10) + ' L' + (x + r) + ',' + (y - 2) + ' L' + (x + r + 7) + ',' + (y - 11), GN, 4); }
  function left(x, y, w) { return path('M' + (x + w) + ',' + y + ' H' + x + ' M' + (x + 9) + ',' + (y - 8) + ' L' + x + ',' + y + ' L' + (x + 9) + ',' + (y + 8), RD, 5); }
  function caro(x, y, c) { return '<path d="M' + x + ',' + (y + 22) + ' V' + (y + 10) + ' L' + (x + 16) + ',' + (y + 8) + ' L' + (x + 28) + ',' + (y - 6) + ' H' + (x + 54) + ' L' + (x + 66) + ',' + (y + 8) + ' L' + (x + 80) + ',' + (y + 12) + ' V' + (y + 22) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 18, y + 24, 8, GY) + ball(x + 62, y + 24, 8, GY); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(rect(82, 30, 44, 54, DG, 6) + path('M94,42 V72 M104,42 V72 M114,42 V72', GY, 4) + path('M66,40 L60,50 L68,60 L60,70 M142,40 L148,50 L140,60 L148,70', RD, 4) + path('M104,86 V108', DG, 8) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figRoll = mid(tyre(104, 66, 30) + road(103) + turn(104, 66, 17) + ball(104, 100, 5, YL));
  var figLock = mid(tyre(104, 66, 30) + road(103) + path('M94,48 L114,58 M114,48 L94,58', RD, 5) + path('M62,96 L50,90 M64,88 L54,80', GY, 4) + rect(140, 98, 18, 9, INK, 2));
  var figPeak = mid(path('M58,108 V22 M58,108 H156', INK, 4) + path('M60,106 Q72,34 86,36 Q104,40 152,58', BL, 5) + ball(86, 36, 7, GN) + ball(150, 58, 7, RD));

  /* learning part 2 */
  var figSense = mid(tyre(92, 64, 32) + path('M92,46 V40 M92,88 V82 M74,64 H68 M116,64 H110 M80,52 L76,48 M104,76 L108,80 M80,76 L76,80 M104,52 L108,48', DG, 5) + rect(134, 52, 20, 24, YL, 3));
  var figLoose1 = mid(ball(104, 62, 34, GY) + rect(56, 44, 16, 36, OR, 3) + rect(136, 44, 16, 36, OR, 3) + path('M104,40 V84 M82,62 H126', DG, 4));
  var figPulse = mid(path('M56,92 H68 V38 H80 V92 H92 V38 H104 V92 H116 V38 H128 V92 H140 V38 H152', BL, 5));

  /* learning part 3 */
  var figGravel = mid(tyre(98, 58, 28) + [[56, 104], [70, 100], [84, 104], [98, 100], [112, 104], [126, 98], [138, 90], [140, 104], [150, 98]].map(function (p) { return ball(p[0], p[1], 6, '#d6d3d1'); }).join(''));
  var figSpeed = mid(path('M56,42 H76 M56,34 V50 M76,34 V50', GN, 5) + path('M56,86 H136 M56,78 V94 M136,78 V94', RD, 5));

  /* questions */
  var figC1 = card(caro(64, 22, '#93c5fd') + caro(64, 78, '#fca5a5') + path('M54,56 H156 M54,112 H156', DG, 3) + sep(172) + ques(286, 84), 126);
  var figC2 = card(tyre(104, 60, 28) + road(94) + path('M94,50 L114,70 M114,50 L94,70', RD, 5) + left(76, 110, 56) + sep(172) + ques(286, 84), 126);
  var figP1 = card(tyre(104, 62, 32) + road(101) + sep(172) + ques(286, 84), 126);
  var figP2 = card(tyre(92, 64, 32) + rect(128, 48, 26, 32, BR, 9) + sep(172) + ques(286, 84), 126);
  var figP3 = card(tyre(104, 58, 28) + road(92) + path('M58,104 Q66,98 74,104 Q82,110 90,104 Q98,98 106,104 Q114,110 122,104 Q130,98 138,104 Q146,110 154,104', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(caro(62, 50, '#93c5fd') + path('M56,100 H152 M56,92 V108 M152,92 V108', DG, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(caro(64, 40, '#fca5a5') + road(76) + left(76, 98, 56) + sep(172) + ques(286, 84), 126);
  var figA1 = card(path('M54,60 L156,108', DG, 5) + '<circle cx="78" cy="54" r="15" fill="none" stroke="' + INK + '" stroke-width="4"/>' + '<circle cx="126" cy="76" r="15" fill="none" stroke="' + INK + '" stroke-width="4"/>' + path('M78,54 L92,36 L118,44 L104,64 L78,54 M118,44 L126,76 M118,44 L116,32 H128', BL, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(70, 48, 68, 40, GY, 6) + path('M60,56 H68 M140,56 H148 M64,44 H144', INK, 5) + path('M92,106 Q84,98 92,92 Q100,98 92,106 M116,106 Q108,98 116,92 Q124,98 116,106', OR, 4) + path('M86,34 Q80,26 86,18 M104,34 Q98,26 104,18 M122,34 Q116,26 122,18', GY, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(caro(64, 70, '#93c5fd') + path('M66,18 L60,36 M90,18 L84,36 M114,18 L108,36 M138,18 L132,36 M78,38 L72,54 M126,38 L120,54', BL, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = figPeak;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-abs',
    version: 1,
    minutes: 45,
    summary: q('Bánh khoá cứng thì lết, bám kém và không lái được. ABS canh từng bánh, sắp khoá thì nhả, lăn lại thì ép, nên lực bám luôn gần mức cao nhất.', 'A locked wheel slides, grips less and cannot steer. ABS watches each wheel, easing near lock-up and pressing again, so grip stays near its peak.'),
    terms: [q('phanh ABS', 'anti-lock brakes'), q('ma sát nghỉ', 'static friction'), q('ma sát trượt', 'sliding friction'), q('quãng đường phanh', 'braking distance')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cách sửa xe máy đơn giản', verified: '2026-12-27', title: q('Nguyên lí hoạt động của thắng ABS', 'How ABS works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=eCm2bYRpPGI' },
      { kind: 'video', lang: 'en', source: 'Rambling Adventures', verified: '2026-12-27', title: q('Phanh chống bó cứng hoạt động thế nào? (tiếng Anh)', 'How anti-lock brakes work'), url: 'https://www.youtube.com/watch?v=hwwXukJaTlM' }
    ],
    steps: {
      hook: {
        scenario: q('Ba đang lái xe thì một con chó phóng ngang đường. Ba đạp phanh hết cỡ. Bàn phanh rung bần bật dưới chân, xe kêu cộc cộc, mà ba vẫn lách qua được. Con chó chạy mất, cả nhà hú hồn.', 'Dad is driving when a dog darts across. He stamps on the brake. The pedal judders under his foot, the car goes clack-clack, yet he still steers round. The dog runs off; everyone breathes again.'),
        prompt: q('Vì sao bàn phanh rung bần bật?', 'Why did the pedal judder?'),
        figure: { svg: figHook, alt: q('Bàn phanh đang rung.', 'A juddering brake pedal.') },
        options: [
          { text: q('Phanh sắp hỏng', 'The brakes were failing') },
          { text: q('Mặt đường bị xóc', 'The road was bumpy') },
          { text: q('Có máy nhả rồi ép phanh liên tục', 'A device was easing and pressing the brakes over and over') }
        ],
        answer: 2,
        reveal: q('Có máy nhả rồi ép phanh liên tục. Khi bánh sắp khoá cứng, hệ thống ABS nhả bớt một chút cho bánh lăn lại, rồi ép tiếp, nhiều lần mỗi giây. Ba thấy rung là vì vậy. Ba cứ đạp giữ nguyên, máy lo phần nhấp nhả, còn ba lo phần lái.', 'A device was easing and pressing the brakes over and over. When a wheel is about to lock, ABS eases off so it rolls again, then presses, many times a second. That is the judder. Dad just keeps his foot down; the system does the pumping and he does the steering.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-abs/lock-lab',
        tasks: [
          { id: 'p10ab-t1', auto: true, text: q('Mở Bánh có khoá không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will the wheel lock. Get 4 cases right on the first guess.') },
          { id: 'p10ab-t2', auto: true, text: q('Mở Chạy xe an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Riding safely. Get 4 cases right on the first guess.') },
          { id: 'p10ab-t3', auto: false, text: q('Hỏi người lớn trong nhà: xe mình có ABS không? Nhờ họ chỉ đèn ABS lúc vừa bật khoá, khi xe đứng yên. Rồi đánh dấu.', 'Ask an adult: does our car or motorbike have ABS? Have them show you the ABS light when the key is turned, with the vehicle standing still. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bánh lăn và bánh lết', 'Rolling and sliding'), items: [
              { svg: figRoll, alt: q('Chấm vàng ở chỗ lốp chạm đường.', 'A yellow dot where the tyre meets the road.'), text: q('Bánh **đang lăn** thì chỗ chạm đường gần như **đứng yên** so với mặt đường. Lốp bám nhờ **ma sát nghỉ**.', 'On a **rolling** wheel the contact patch is almost **still** against the road. The tyre holds by **static friction**.') },
              { svg: figLock, alt: q('Bánh khoá, để lại vệt đen.', 'A locked wheel leaving a black mark.'), text: q('Phanh quá mạnh thì bánh **khoá cứng** và **lết**. Lúc đó chỉ còn **ma sát trượt**, thường **nhỏ hơn**.', 'Brake too hard and the wheel **locks** and **slides**. Now there is just **sliding friction**, usually **smaller**.') },
              { svg: figPeak, alt: q('Đường cong lên đỉnh rồi thấp dần.', 'A curve rising to a peak, then falling.'), text: q('Phanh mạnh dần, lực bám **tăng tới đỉnh** rồi **tụt** khi bánh khoá. Chỗ hay nhất là **ngay đỉnh**.', 'As braking grows, grip **climbs to a peak**, then **drops** when the wheel locks. The best spot is **at the peak**.') }
          ] },
          { type: 'check', question: mc('p10ab-c1', 'predict',
            q('Trên đường nhựa khô, hai xe giống hệt nhau cùng phanh gấp. Xe đỏ khoá cứng bánh. Xe xanh giữ bánh ở mức sắp khoá mà vẫn lăn. Xe nào dừng trước?', 'On dry tarmac two identical cars brake hard. The red one locks its wheels. The blue one keeps them on the edge of locking, still turning. Which stops first?'),
            [
              [q('Xe đỏ, vì bánh đứng yên hẳn', 'The red one, as its wheels stand still'), q('Bánh đứng yên, còn cả chiếc xe thì sao?', 'The wheels are still, but what about the car?')],
              [q('Chiếc không bị lết', 'The one that is not skidding'), q('Lực bám lúc sắp trượt lớn hơn lúc đang trượt.', 'Grip on the edge of sliding beats grip while sliding.'), true],
              [q('Hai xe dừng cùng lúc', 'Both at the same time'), q('Hai bánh nhận lực từ mặt đường có bằng nhau không?', 'Do both get equal force from the road?')],
              [q('Xe nào có tài xế hét to hơn thì xe đó dừng trước vì xe sợ quá', 'Whichever has the louder driver, since the car gets such a fright'), q('Xe có biết sợ không?', 'Do cars get frightened?')]
            ],
            q('Chênh lệch này có khi bằng cả một chiều dài xe, đủ để tránh một tai nạn.', 'The gap can be a whole car length, enough to avoid a crash.'),
            { svg: figC1, alt: q('Hai xe cùng kiểu, xanh và đỏ.', 'Two cars of the same type, blue and red.') }) },
          { type: 'chain', title: q('Có máy canh giùm', 'A machine keeps watch'), items: [
              { svg: figSense, alt: q('Cảm biến cạnh vòng răng của bánh.', 'A sensor beside the wheel’s toothed ring.'), text: q('Cạnh mỗi bánh có **cảm biến** đếm tốc độ quay. Bánh **chậm bất thường** là sắp khoá.', 'Beside each wheel a **sensor** counts its speed. A **sudden slow-down** means it is about to lock.') },
              { svg: figLoose1, alt: q('Hai má phanh tách khỏi đĩa.', 'Two pads clear of the disc.'), text: q('Máy tính báo **van** nhả bớt dầu. Má phanh **nới ra**, bánh **lăn lại**.', 'A computer tells a **valve** to ease the fluid. The pads **loosen** and the wheel **rolls again**.') },
              { svg: figPulse, alt: q('Lực phanh lên xuống theo nhịp.', 'Brake pressure going up and down in beats.'), text: q('Bánh vừa lăn thì van **ép tiếp**. Nhả, ép, nhả, ép, **nhiều lần mỗi giây**.', 'As soon as it rolls, the valve **presses again**. Ease, press, ease, press, **many times a second**.') }
          ] },
          { type: 'check', question: mc('p10ab-c2', 'explain',
            q('Xe không có ABS, bánh trước đã khoá cứng. Người lái bẻ tay lái hết cỡ mà xe vẫn trôi thẳng. Vì sao?', 'In a car without ABS the front wheels are locked. The driver turns the steering wheel fully, yet the car slides straight on. Why?'),
            [
              [q('Tay lái bị gãy', 'The steering snapped'), q('Bánh vẫn quay hướng theo tay lái mà.', 'The wheels still point where you steer.')],
              [q('Xe nặng quá nên không quẹo', 'The car is too heavy to turn'), q('Lúc bánh còn lăn, xe nặng vậy có quẹo được không?', 'With wheels rolling, can that heavy car turn?')],
              [q('Lốp đang lết: ma sát chỉ chống lại hướng trượt, không đẩy xe sang bên', 'The tyre is sliding: friction just opposes the slide and gives no sideways push'), q('Muốn quẹo thì phải có lực ngang từ mặt đường.', 'To turn, the road must push sideways.'), true],
              [q('Chiếc xe đang giận tài xế nên cố tình làm ngơ, bẻ hướng nào nó cũng không thèm nghe', 'The car is cross with the driver and pretends not to notice, whichever way they steer'), q('Xe có biết giận không?', 'Can a car sulk?')]
            ],
            q('Vì vậy cái lợi lớn nhất của ABS là vừa phanh vừa né được.', 'So the biggest gain from ABS is being able to brake and steer at once.'),
            { svg: figC2, alt: q('Bánh khoá cứng trên mặt đường.', 'A locked wheel on the road.') }) },
          { type: 'chain', title: q('Không phải phép màu', 'No magic'), items: [
              { svg: figGravel, alt: q('Bánh xe trên đường sỏi.', 'A wheel on gravel.'), text: q('Trên **sỏi** hay **tuyết xốp**, ABS có khi dừng **xa hơn**: bánh khoá sẽ ủi thành đống chặn lại.', 'On **gravel** or **loose snow** ABS may stop **later**: a locked wheel ploughs up a heap that blocks it.') },
              { svg: figSpeed, alt: q('Một đoạn ngắn và một đoạn dài.', 'A short length and a long one.'), text: q('Tốc độ **gấp đôi** thì quãng đường phanh dài **gấp bốn**. Máy nào cũng không xoá được điều này.', '**Twice** the speed means **four times** the braking distance. No device can undo that.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi lốp như có một hệ số ma sát cố định. Lốp thật mềm, luôn trượt nhẹ, và hệ số đổi theo tốc độ, nhiệt độ.', 'We treat grip as one fixed number. Real tyres are soft, always slip a little, and grip varies with speed and heat.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: bánh đang lăn hay lết, và mặt đường cho bám tới mức nào?', 'Ask: is the wheel rolling or sliding, and how much grip does the road allow?') },
        keyPoints: [
          { svg: figPeak, alt: q('Lực bám lớn nhất khi bánh sắp khoá.', 'Grip peaks just before lock-up.'), text: q('Lết rồi thì bám kém đi.', 'Once sliding, it drops.') },
          { svg: figPulse, alt: q('ABS nhả rồi ép nhiều lần mỗi giây.', 'ABS eases and presses many times a second.'), text: q('Bàn phanh rung là bình thường.', 'A juddering pedal is normal.') },
          { svg: figSpeed, alt: q('Nhanh gấp đôi, phanh dài gấp bốn.', 'Twice as fast, four times the distance.'), text: q('Đường ướt còn dài hơn.', 'Longer still on a wet road.') }
        ],
        links: [
          { lesson: 'p10-friction', note: q('Con đã biết ma sát nghỉ có mức cao nhất, và ma sát trượt nhỏ hơn mức đó một chút. ABS sống nhờ khoảng chênh này.', 'You know static friction has a top value and sliding friction is a little less. ABS lives off that gap.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ab-p1', 'find-error',
            q('Bạn nói: “Xe có ABS thì lốp bám đường chắc hơn hẳn xe thường.” Nhầm ở đâu?', 'A friend says, “With ABS, tyres grip the road far better than on ordinary cars.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('ABS có thay lốp hay thay mặt đường không?', 'Does ABS change the tyre or the road?')],
              [q('Phải nói là xe thường bám chắc hơn', 'It should say ordinary cars grip better'), q('Vậy gắn ABS vào để làm gì?', 'Then why fit ABS?')],
              [q('Phải nói là ABS thoa keo dán lên lốp cho dính chặt mặt đường', 'It should say ABS spreads glue on the tyres so they stick to the road'), q('Dính chặt thì xe chạy kiểu gì?', 'How would a stuck car move?')],
              [q('Sức bám tối đa vẫn vậy; ABS chỉ giúp dùng gần hết mức đó', 'The top grip is unchanged; ABS just helps use nearly all of it'), q('Lốp mòn hay đường ướt thì mức đó vẫn thấp.', 'With worn tyres or a wet road that top is still low.'), true]
            ],
            q('Muốn mức bám cao hơn thì phải có lốp tốt, bơm đúng hơi.', 'For a higher limit you need good tyres at the right pressure.'),
            { svg: figP1, alt: q('Bánh xe trên mặt đường.', 'A wheel on the road.') }),
          mc('p10ab-p2', 'what-if',
            q('Giả sử bùn bám kín cảm biến ở bánh, máy không đếm được bánh quay nhanh chậm. Chuyện gì xảy ra?', 'Suppose mud covers the wheel sensor, so the system cannot tell how fast the wheel turns. What happens?'),
            [
              [q('Xe mất phanh hoàn toàn', 'The brakes fail completely'), q('Dầu phanh và má phanh có cần cảm biến không?', 'Do brake fluid and pads need a sensor?')],
              [q('ABS chạy tốt hơn vì khỏi phải đếm', 'ABS works better with no counting to do'), q('Không biết bánh sắp khoá thì nhả lúc nào?', 'Without knowing, when would it release?')],
              [q('Đèn báo sáng, ABS tạm nghỉ, còn phanh thường vẫn ăn', 'A warning light comes on, ABS rests, and ordinary braking still works'), q('Khi đó phanh gấp thì bánh lại có thể khoá.', 'Then hard braking can lock the wheels again.'), true],
              [q('Máy nhắm mắt đoán đại, đoán trúng thì được thưởng một cây kem', 'The system shuts its eyes and guesses, and wins an ice cream if it is right'), q('Máy có ăn kem không?', 'Do machines eat ice cream?')]
            ],
            q('Thấy đèn ABS sáng hoài thì chạy chậm lại và đưa thợ xem.', 'If the ABS light stays on, slow down and have it checked.'),
            { svg: figP2, alt: q('Cảm biến cạnh bánh bị bùn phủ.', 'A wheel sensor covered in mud.') }),
          mc('p10ab-p3', 'explain',
            q('Cùng một xe có ABS, cùng tốc độ, mà đường ướt thì dừng xa hơn đường khô. Vì sao?', 'The same car with ABS, at the same speed, takes longer to stop on a wet road than a dry one. Why?'),
            [
              [q('ABS sợ nước', 'ABS is afraid of water'), q('ABS nằm ở đâu trong xe?', 'Where in the car is ABS?')],
              [q('Nước chen giữa lốp và đường, nên mức bám cao nhất cũng thấp', 'Water gets between tyre and road, so even the top grip is low'), q('ABS không vượt nổi mức mà mặt đường cho phép.', 'ABS cannot beat the limit the road allows.'), true],
              [q('Xe ướt thì nặng hơn', 'A wet car is heavier'), q('Chút nước đó nặng bao nhiêu so với cái xe?', 'How heavy is that water next to a car?')],
              [q('Mưa đẩy xe đi tới', 'Rain pushes the car along'), q('Mưa rơi theo hướng nào?', 'Which way does rain fall?')]
            ],
            q('Rãnh trên lốp là để ép nước chảy ra ngoài.', 'The grooves in a tyre are there to squeeze water out.'),
            { svg: figP3, alt: q('Bánh xe trên đường đọng nước.', 'A wheel on a wet road.') }),
          {
            id: 'p10ab-p4', type: 'numeric', kind: 'compute',
            prompt: q('Xe đang chạy 20 m/s thì phanh, giảm tốc đều 8 m/s². Xe đi thêm bao nhiêu mét mới dừng hẳn?', 'A car at 20 m/s brakes with a steady deceleration of 8 m/s². How many metres does it travel before stopping?'),
            figure: { svg: figP4, alt: q('Quãng đường phanh của xe.', 'The braking distance of a car.') },
            answer: 25, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 50, feedback: q('Con quên số 2 ở mẫu của công thức v² = 2as.', 'You forgot the 2 in v² = 2as.') },
              { value: 2.5, feedback: q('Đó là thời gian phanh, tính bằng giây. Đề hỏi gì?', 'That is the braking time in seconds. What is asked?') }
            ],
            wrongFeedback: q('Lúc dừng thì vận tốc bằng không.', 'At the end the speed is nought.'),
            hint: q('Lấy bình phương vận tốc, chia cho hai lần gia tốc.', 'Square the speed, then divide by twice the deceleration.'),
            explain: q('Dài bằng gần sáu chiếc xe hơi nối đuôi, chưa kể lúc người lái kịp phản ứng.', 'Nearly six cars nose to tail, before counting the driver’s reaction time.')
          },
          {
            id: 'p10ab-p5', type: 'order', kind: 'predict',
            prompt: q('Một nhịp làm việc của ABS. Xếp thứ tự.', 'One beat of ABS at work. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Người lái đạp phanh hết cỡ', 'The driver stamps on the brake') },
              { text: q('Bánh bỗng quay chậm hẳn lại, sắp đứng', 'A wheel suddenly slows, about to stop') },
              { text: q('Van nhả bớt dầu ép má phanh', 'A valve eases the pressure on the pads') },
              { text: q('Bánh lăn trở lại, van ép tiếp', 'The wheel rolls again and the valve presses again') }
            ],
            wrongFeedback: q('Van cần biết chuyện gì rồi mới nhả?', 'What must the valve know before it eases?'),
            hint: q('Đạp, chậm, nhả, ép.', 'Stamp, slow, ease, press.'),
            explain: q('Chuỗi này lặp lại nhiều lần trong một giây.', 'This repeats many times a second.')
          },
          mc('p10ab-p6', 'compute',
            q('Xe nặng 1200 kg khoá cứng cả bốn bánh. Hệ số ma sát trượt là 0,6, lấy g = 10 m/s². Lực ma sát trượt lên xe là bao nhiêu?', 'A 1200 kg car has all four wheels locked. The sliding friction coefficient is 0.6; take g = 10 m/s². What is the friction force on it?'),
            [
              [q('7200 N', '7200 N'), q('Hệ số nhân với trọng lượng xe.', 'The coefficient times the car’s weight.'), true],
              [q('720 N', '720 N'), q('Con quên nhân với g rồi.', 'You forgot to multiply by g.')],
              [q('2000 N', '2000 N'), q('Con lấy khối lượng chia cho hệ số. Coi lại công thức.', 'You divided the mass by the coefficient. Check the formula.')],
              [q('12 000 N', '12 000 N'), q('Đó là trọng lượng xe. Còn hệ số ma sát đâu?', 'That is the car’s weight. Where is the coefficient?')]
            ],
            q('Nếu bánh còn lăn ở mức sắp khoá thì hệ số lớn hơn, nên lực hãm cũng lớn hơn.', 'With wheels on the edge of locking the coefficient is larger, so the braking force is too.'),
            { svg: figP6, alt: q('Lực ma sát hướng ngược chiều xe chạy.', 'Friction pointing against the motion.') })
        ]
      },
      apply: {
        intro: q('Con dốc của Nam, nồi cháo của má, và chuyến xe trong mưa.', 'Nam’s downhill ride, Mum’s porridge and a drive in the rain.'),
        questions: [
          mc('p10ab-a1', 'real-world',
            q('Nam đạp xe đạp đổ dốc, thấy ổ gà liền bóp chết thắng trước. Xe đạp thường không có ABS. Con dặn Nam điều gì?', 'Nam cycles downhill, sees a pothole and clamps the front brake shut. Ordinary bicycles have no ABS. What do you tell Nam?'),
            [
              [q('Giảm tốc từ sớm, bóp đều cả hai thắng, đừng bóp chết thắng trước', 'Slow early, squeeze both brakes evenly, never clamp the front one shut'), q('Bánh trước đứng khựng thì người dễ lộn qua đầu xe.', 'If the front wheel stops dead, you can pitch over the bars.'), true],
              [q('Bóp mạnh hơn nữa', 'Squeeze even harder'), q('Bánh trước khựng lại, còn người thì bay đi đâu?', 'If the front wheel stops dead, where does the rider go?')],
              [q('Thả hai tay ra', 'Let go with both hands'), q('Vậy lấy gì để lái và thắng?', 'Then what steers and brakes?')],
              [q('Nhắm mắt lại rồi đếm tới mười, mở mắt ra là hết dốc', 'Shut your eyes and count to ten, and the hill will be over when you open them'), q('Lúc nhắm mắt thì ai nhìn đường?', 'Who watches the road meanwhile?')]
            ],
            q('Xuống dốc mà đường ướt hay có sỏi thì dắt bộ cho chắc. Nhớ kiểm tra thắng trước khi đi.', 'If the slope is wet or gravelly, get off and walk. Check your brakes before setting out.'),
            { svg: figA1, alt: q('Xe đạp đang xuống dốc.', 'A bicycle going downhill.') }),
          mc('p10ab-a2', 'connect',
            q('Má nấu cháo lửa to. Bọt vừa dâng tới miệng nồi, má vặn nhỏ; bọt xẹp, má vặn to lại. Cháo sôi mạnh mà không trào. Giống điều gì trong bài?', 'Mum cooks porridge on high heat. Foam climbs to the rim, she turns it down; it sinks, she turns it up. It boils hard without spilling. What in the lesson is this like?'),
            [
              [q('Lốp mòn trên đường ướt', 'A worn tyre on a wet road'), q('Trong bếp có ai đang canh và chỉnh không?', 'Is anyone in the kitchen watching and adjusting?')],
              [q('Xe chạy càng nhanh thì dừng càng xa', 'A faster car needing a longer stop'), q('Chuyện này nói về quãng đường à?', 'Is this about distance?')],
              [q('Bánh khoá cứng lết trên mặt đường', 'A locked wheel scraping along'), q('Nồi cháo có bị trào không?', 'Did the porridge spill?')],
              [q('Theo dõi liên tục: sắp quá mức thì nới, qua rồi thì siết', 'Constant watching: ease off near the limit, tighten once it is past'), q('Luôn ở sát mức cao nhất mà không vượt qua.', 'Always near the top without going over.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: má chỉnh vài giây một lần, còn ABS chỉnh nhiều lần trong một giây.', 'The picture breaks at one point: Mum adjusts every few seconds, ABS many times a second.'),
            { svg: figA2, alt: q('Nồi cháo trên bếp.', 'A pot of porridge on the stove.') }),
          {
            id: 'p10ab-a3', type: 'open', kind: 'explain',
            prompt: q('Chú Tư nói: “Xe chú có ABS xịn, mưa cỡ này cứ chạy nhanh như thường, có gì đạp phanh là xong.” Con nói gì?', 'Uncle Tu says, “My car has great ABS. In this rain I can go as fast as usual and just brake if needed.” What do you say?'),
            figure: { svg: figA3, alt: q('Xe chạy trong mưa.', 'A car in the rain.') },
            points: [
              q('ABS không làm đường ướt bám hơn, nên quãng dừng vẫn dài ra.', 'ABS does not make a wet road grippier, so stopping still takes longer.'),
              q('Tốc độ gấp đôi thì quãng phanh dài gấp bốn; mắt và chân còn cần thời gian phản ứng.', 'Twice the speed means four times the braking distance, plus reaction time.'),
              q('Trời mưa thì chạy chậm, giữ khoảng cách, coi lại lốp.', 'In rain, slow down, leave a gap and check the tyres.')
            ],
            model: q('Con nói: “Chú ơi, ABS giúp chú vừa phanh vừa lái, chứ không làm đường hết trơn. Đường ướt thì xe vẫn trôi xa hơn. Chú chạy chậm lại, chừa khoảng cách rộng hơn nha, cả nhà đang ngồi trên xe mà.”', 'I say, “ABS lets you brake and steer together, but it does not dry the road. On a wet road the car still slides on further. Please slow down and leave a bigger gap; the whole family is in the car.”'),
            explain: q('Máy giỏi mấy cũng phải theo luật ma sát.', 'Even a clever machine obeys the laws of friction.')
          }
        ],
        mission: q('Đặt quyển sách lên miếng ván, nâng từ từ một đầu cho tới khi sách bắt đầu trượt, rồi giữ yên ván. Sách trượt đều hay càng lúc càng nhanh? Hạ ván xuống một chút, sách có dừng ngay không? Con giải thích xem.', 'Lay a book on a board and slowly raise one end until it starts to slide, then hold still. Does it slide steadily or faster and faster? Lower the board a little: does it stop at once? Explain.')
      },
      review: {
        cards: [
          { id: 'p10ab-r1', front: q('Vì sao bánh khoá cứng lại bám kém?', 'Why does a locked wheel grip less?'), back: q('Ma sát trượt nhỏ hơn mức bám cao nhất.', 'Sliding friction is below the peak grip.') },
          { id: 'p10ab-r2', front: q('ABS làm gì khi bánh sắp khoá?', 'What does ABS do when a wheel is about to lock?'), back: q('Nhả bớt phanh cho bánh lăn lại, rồi ép tiếp.', 'Eases off so it rolls, then presses again.') },
          { id: 'p10ab-r3', front: q('Bàn phanh rung thì phải làm sao?', 'The pedal judders. What should the driver do?'), back: q('Cứ đạp giữ nguyên và lái tránh.', 'Keep pressing and steer clear.') },
          { id: 'p10ab-r4', front: q('Lợi ích lớn nhất của ABS là gì?', 'What is the biggest gain from ABS?'), back: q('Vừa phanh vừa lái được.', 'Braking and steering together.') },
          { id: 'p10ab-r5', front: q('Tốc độ gấp đôi thì quãng phanh thế nào?', 'What does doubling the speed do to braking distance?'), back: q('Dài gấp bốn.', 'Makes it four times as long.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
