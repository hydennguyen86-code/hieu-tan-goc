/* Lesson: c12-paint — Sơn nước: hạt polymer phân tán, chất hoạt động bề mặt, bột màu, sự tạo màng, VOC (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-paint/paint-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#b45309', WA = '#bae6fd', TE = '#5eead4';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 11) + ' Q' + (x + 11) + ',' + (y + 4) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 11) + ',' + (y + 4) + ' ' + x + ',' + (y - 11) + ' Z" fill="' + WA + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tin(x, y, c) { return path('M' + (x - 26) + ',' + (y - 20) + ' Q' + x + ',' + (y - 50) + ' ' + (x + 26) + ',' + (y - 20), DG, 4) + rect(x - 28, y - 20, 56, 52, GY, 4) + rect(x - 28, y - 20, 56, 13, c, 3); }
  function brush(x, y, c) { return rect(x - 5, y - 40, 10, 34, BR, 4) + rect(x - 14, y - 8, 28, 12, GY, 2) + rect(x - 14, y + 4, 28, 24, c, 3); }
  function up(x, y) { return path('M' + x + ',' + (y + 12) + ' V' + (y - 10) + ' M' + (x - 7) + ',' + (y - 3) + ' L' + x + ',' + (y - 11) + ' L' + (x + 7) + ',' + (y - 3), BL, 4); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(brush(76, 58, TE) + rect(110, 26, 44, 76, TE, 2) + drop(122, 50) + drop(140, 74) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figDrops = mid(rect(54, 22, 100, 84, WA, 8) + ball(74, 46, 9, TE) + ball(104, 42, 9, TE) + ball(134, 50, 9, TE) + ball(84, 78, 9, TE) + ball(118, 84, 9, TE));
  var figShell = mid([[0, -1], [0.87, -0.5], [0.87, 0.5], [0, 1], [-0.87, 0.5], [-0.87, -0.5]].map(function (d) { return path('M' + (104 + 22 * d[0]) + ',' + (62 + 22 * d[1]) + ' L' + (104 + 34 * d[0]) + ',' + (62 + 34 * d[1]), INK, 3) + ball(104 + 38 * d[0], 62 + 38 * d[1], 6, YL); }).join('') + ball(104, 62, 21, TE));
  var figPigment = mid(rect(54, 28, 46, 70, WH, 3) + path('M60,42 L68,34 M60,62 L88,34 M64,82 L94,52 M80,90 L94,76', GY, 4) + ball(122, 44, 8, WH) + ball(142, 56, 8, WH) + ball(122, 72, 8, WH) + ball(144, 84, 8, WH));

  /* learning part 2 */
  var figDry = mid(rect(54, 84, 100, 20, '#d6a76a', 2) + rect(54, 58, 100, 26, WA, 2) + ball(72, 71, 8, TE) + ball(104, 71, 8, TE) + ball(136, 71, 8, TE) + up(74, 36) + up(104, 36) + up(134, 36));
  var figMerge = mid(rect(54, 86, 100, 18, '#d6a76a', 2) + [66, 91, 116, 141].map(function (x) { return rect(x - 12, 60, 25, 26, TE, 6); }).join('') + path('M70,72 Q79,62 88,74 M95,74 Q104,64 113,74 M120,72 Q129,82 138,72', '#0f766e', 3));
  var figFilm = mid(rect(54, 84, 100, 20, '#d6a76a', 2) + rect(54, 66, 100, 18, TE, 2) + drop(78, 48) + drop(130, 48) + path('M94,34 L106,54 L114,34', DG, 4));

  /* learning part 3 */
  var figWall = mid(rect(88, 18, 32, 90, '#d6a76a', 2) + rect(120, 18, 9, 90, TE, 1) + drop(148, 40) + path('M62,80 H78', '#93c5fd', 5) + path('M137,80 H156 M149,73 L157,80 L149,87', '#60a5fa', 4));
  var figAir = mid(rect(56, 90, 96, 14, TE, 2) + [70, 104, 138].map(function (x) { return path('M' + x + ',80 Q' + (x - 9) + ',68 ' + x + ',58 Q' + (x + 9) + ',48 ' + x + ',36', '#a855f7', 5); }).join(''));

  /* questions */
  var figC1 = card(tin(104, 66, TE) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(60, 28, 40, 74, TE, 2) + drop(120, 40) + drop(142, 52) + drop(120, 72) + drop(144, 86) + sep(172) + ques(286, 84), 126);
  var figP1 = card(brush(104, 58, WH) + sep(172) + ques(286, 84), 126);
  var figP2 = card(ball(74, 48, 12, '#a5b4fc') + ball(104, 48, 12, '#a5b4fc') + ball(134, 48, 12, '#a5b4fc') + ball(74, 80, 12, '#a5b4fc') + ball(104, 80, 12, '#a5b4fc') + ball(134, 80, 12, '#a5b4fc') + sep(172) + ques(286, 84), 126);
  var figP3 = card(tin(104, 74, WH) + path('M110,40 L124,14', BR, 7) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(56, 34, 100, 58, TE, 2) + path('M56,53 H156 M56,73 H156 M89,34 V53 M122,53 V73 M89,73 V92', WH, 3) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tin(104, 58, OR) + rect(62, 96, 84, 10, DG, 2) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(58, 24, 92, 78, '#fce7f3', 2) + rect(80, 66, 48, 24, WH, 4) + ball(94, 72, 8, '#fcd9b6') + path('M84,90 V98 M124,90 V98', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card([[70, 40], [90, 34], [82, 52], [66, 58]].map(function (p) { return ball(p[0], p[1], 7, WH); }).join('') + path('M96,66 L112,80 M112,68 V80 H100', DG, 4) + '<ellipse cx="132" cy="90" rx="24" ry="15" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(60, 22, 60, 82, '#a7f3d0', 2) + '<path d="M78,40 L98,36 L104,56 L86,64 Z" fill="#e7e5e4" stroke="' + INK + '" stroke-width="3"/><path d="M130,88 L144,82 L150,94 L136,100 Z" fill="#a7f3d0" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figSummary = figMerge;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-paint',
    version: 1,
    minutes: 45,
    summary: q('Sơn nước là các hạt polymer li ti lơ lửng trong nước cùng bột màu. Nước bay đi, hạt ép sát rồi đan vào nhau thành màng không tan trong nước.', 'Water-based paint is tiny polymer beads floating in water with pigment. Water leaves, beads press close and knit into a film water cannot dissolve.'),
    terms: [q('sơn nước', 'water-based paint'), q('hệ phân tán', 'dispersion'), q('bột màu', 'pigment'), q('sự tạo màng', 'film formation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hòa Sơn Picomax', verified: '2026-12-27', title: q('Sơn nước là gì, làm ra sao?', 'What water-based paint is and how it is made (Vietnamese)'), url: 'https://www.youtube.com/watch?v=hBO3COnRr44' },
      { kind: 'video', lang: 'en', source: 'Sci Fact', verified: '2026-12-27', title: q('Sơn khô như thế nào? (tiếng Anh)', 'How does paint dry?'), url: 'https://www.youtube.com/watch?v=4E_GUwriLYE' }
    ],
    steps: {
      hook: {
        scenario: q('Nam phụ ba sơn hàng rào. Cọ dính đầy sơn, đưa vô vòi nước xả một chút là sạch trơn. Đêm đó mưa tầm tã. Nam nằm lo: “Thôi rồi, sơn trôi hết!” Sáng ra, hàng rào vẫn xanh mướt, không trôi giọt nào.', 'Nam helps Dad paint the fence. The brush, thick with paint, rinses clean under the tap in moments. That night it pours. “Oh no, it will all wash off!” frets Nam in bed. In the morning the fence is still bright green. Not a drop has run.'),
        prompt: q('Cũng là nước, sao tối qua sơn không trôi?', 'It is water both times. Why did the paint stay on?'),
        figure: { svg: figHook, alt: q('Cây cọ và bức tường xanh có giọt mưa.', 'A brush and a green wall with raindrops.') },
        options: [
          { text: q('Nước mưa sạch hơn nước máy', 'Rain is cleaner than tap water') },
          { text: q('Sơn khô biến thành đá', 'Dry paint turns into stone') },
          { text: q('Hạt nhựa đã dính liền thành màng', 'Its plastic beads joined into a film') }
        ],
        answer: 2,
        reveal: q('Hạt nhựa đã dính liền thành màng. Trong sơn ướt có vô số hạt nhựa li ti trôi lơ lửng, nên nước vòi cuốn đi dễ dàng. Khi nước bay hết, các hạt ép sát rồi hoà vào nhau. Giờ nước mưa gặp một tấm nhựa mỏng, không còn hạt rời để cuốn.', 'Its plastic beads joined into a film. Wet paint holds countless tiny plastic beads afloat, so tap water carries them off. Once the water has gone, the beads press together and merge. Now the rain meets a thin plastic sheet, with no loose beads to carry.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-paint/paint-lab',
        tasks: [
          { id: 'c12wp-t1', auto: true, text: q('Mở Khô nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow to dry. Get 4 cases right on the first guess.') },
          { id: 'c12wp-t2', auto: true, text: q('Mở Thợ sơn cẩn thận. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The careful painter. Get 4 cases right on the first guess.') },
          { id: 'c12wp-t3', auto: false, text: q('Nhỏ một giọt keo sữa lên nắp nhựa, để tới mai. Màu và độ dai đổi thế nào? Nhỏ nước lên coi có tan ngay không. Rồi đánh dấu.', 'Put a drop of white glue on a plastic lid until tomorrow. How do its colour and toughness change? Add water: does it dissolve at once? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trong thùng sơn có gì?', 'What is in the tin?'), items: [
              { svg: figDrops, alt: q('Các hạt tròn lơ lửng trong nước.', 'Round beads floating in water.'), text: q('Sơn nước không phải dung dịch. Đó là **hạt polymer** nhỏ hơn sợi tóc cả trăm lần, **lơ lửng trong nước**.', 'Water-based paint is not a solution. It is **polymer beads**, hundreds of times finer than a hair, **afloat in water**.') },
              { svg: figShell, alt: q('Một hạt lớn có nhiều đầu vàng bao quanh.', 'A big bead ringed by little yellow heads.'), text: q('Quanh mỗi hạt có **chất hoạt động bề mặt**, đầu ưa nước quay ra ngoài. Nhờ vậy các hạt **khỏi vón cục**.', 'Each bead wears a coat of **surfactant** with water-loving heads outside. That keeps beads from **clumping**.') },
              { svg: figPigment, alt: q('Mảng tường và các hạt bột trắng.', 'A patch of wall and white grains.'), text: q('Thêm **bột màu**. Bột trắng thường gặp là **titanium dioxide, TiO₂**: nó hắt ánh sáng rất mạnh, che kín nền.', 'Then comes **pigment**. The usual white is **titanium dioxide, TiO₂**: it scatters light strongly and hides the wall.') }
          ] },
          { type: 'check', question: mc('c12wp-c1', 'predict',
            q('Chú thợ quên đậy nắp thùng sơn nước, để vậy cả tuần. Mở ra con thấy gì trên mặt sơn?', 'A painter leaves a tin of water-based paint open for a week. What will you find on top?'),
            [
              [q('Vẫn lỏng y như cũ', 'Still just as runny'), q('Để ly nước hở cả tuần thì nước còn đủ không?', 'Does an open glass of water stay full all week?')],
              [q('Một lớp da dai', 'A tough skin'), q('Mặt sơn mất nước trước nên hạt nhựa ở đó dính lại trước.', 'The surface loses water first, so its plastic beads join first.'), true],
              [q('Lớp nước đá', 'A layer of ice'), q('Muốn có nước đá thì cần lạnh cỡ nào?', 'How cold must it be for ice?')],
              [q('Một tấm bảng ghi “đi ăn cơm, chiều quay lại” do mấy giọt sơn tự viết', 'A sign saying “Gone to lunch, back this afternoon” written by the paint drops'), q('Giọt sơn có biết chữ không?', 'Can paint drops write?')]
            ],
            q('Muốn giữ sơn được lâu thì đậy thật kín, để chỗ mát.', 'To keep paint, seal the lid tightly and store it somewhere cool.'),
            { svg: figC1, alt: q('Thùng sơn mở nắp.', 'An open tin of paint.') }) },
          { type: 'chain', title: q('Từ hạt thành màng', 'From beads to film'), items: [
              { svg: figDry, alt: q('Nước bay lên từ lớp sơn trên tường.', 'Water rising from paint on a wall.'), text: q('**Nước bay hơi**. Lớp sơn mỏng dần, các hạt bị **dồn sát** vào nhau.', '**Water evaporates**. The coat thins and the beads are **crowded together**.') },
              { svg: figMerge, alt: q('Các hạt bị ép vuông, sợi nhỏ bắc qua ranh giới.', 'Beads squeezed square with strands crossing borders.'), text: q('Hạt mềm bị **ép dẹp**, hết chỗ trống. Mạch polymer ở hạt này **luồn qua** hạt kia.', 'Soft beads are **squashed flat** until no gaps remain. Polymer chains from one **slip into** the next.') },
              { svg: figFilm, alt: q('Lớp màng liền, giọt nước nằm trên.', 'A smooth film with drops on top.'), text: q('Ranh giới biến mất, còn một **màng liền**. Quá trình này **không quay lại**: thêm nước, màng cũng không rã thành hạt.', 'The borders vanish and one **smooth film** is left. There is **no going back**: added water cannot split it into beads.') }
          ] },
          { type: 'check', question: mc('c12wp-c2', 'explain',
            q('Mùa nồm, không khí ẩm ướt, nền nhà đổ mồ hôi. Chú thợ than sơn nước hoài không khô. Vì sao?', 'In the damp season the air is soggy and floors sweat. The painter grumbles that the paint will not dry. Why?'),
            [
              [q('Sơn hút nước từ nền nhà', 'Paint sucks water up from the floor'), q('Tường cao thì nước leo lên bằng cách nào?', 'How would water climb the wall?')],
              [q('Sơn bị lạnh nên đông đá', 'The paint is frozen'), q('Trời nồm có xuống dưới không độ không?', 'Is it below freezing in damp weather?')],
              [q('Không khí đã đầy hơi nước nên nước trong sơn khó bay ra', 'The air is already full of vapour, so water can hardly leave the paint'), q('Quần áo phơi trời nồm cũng vậy.', 'Washing on the line behaves the same.'), true],
              [q('Bức tường đang giận chú thợ nên nhất định không chịu khô cho bõ ghét', 'The wall is cross with the painter and flatly refuses to dry, just to be annoying'), q('Tường có biết giận không?', 'Can walls sulk?')]
            ],
            q('Thợ hay chờ ngày khô ráo, hoặc bật máy hút ẩm.', 'Painters wait for a dry day or run a dehumidifier.'),
            { svg: figC2, alt: q('Mảng tường mới sơn giữa không khí ẩm.', 'Fresh paint in damp air.') }) },
          { type: 'chain', title: q('Màng sơn làm việc', 'The film at work'), items: [
              { svg: figWall, alt: q('Giọt mưa bị chặn, hơi nước đi xuyên qua.', 'A raindrop stopped while vapour passes through.'), text: q('Màng tốt **chặn giọt mưa** nhưng vẫn cho **hơi ẩm** từ trong tường thoát ra, nên ít phồng rộp.', 'A good film **stops raindrops** yet lets **damp vapour** out of the wall, so it seldom blisters.') },
              { svg: figAir, alt: q('Làn hơi tím bay lên từ lớp sơn.', 'Purple vapour rising from the coat.'), text: q('Lúc khô, sơn thả ra **chất hữu cơ bay hơi** (VOC). Chúng có mùi, làm cay mắt, nhức đầu.', 'While drying, paint releases **volatile organic compounds** (VOCs). They smell, sting eyes and bring headaches.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ hạt tròn đều, cùng cỡ. Sơn thật có hơn chục chất, và mỗi hãng pha một kiểu.', 'We draw equal round beads. Real paint has over a dozen ingredients, and each maker mixes its own.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: các hạt còn rời hay đã dính liền thành tấm?', 'Ask: are the beads still loose, or have they joined into a sheet?') },
        keyPoints: [
          { svg: figDrops, alt: q('Sơn ướt: hạt polymer lơ lửng trong nước.', 'Wet paint: polymer beads afloat in water.'), text: q('Vì vậy cọ rửa được bằng nước.', 'So brushes rinse in water.') },
          { svg: figMerge, alt: q('Nước đi, hạt ép sát, mạch đan nhau.', 'Water leaves, beads press, chains knit.'), text: q('Hạt phải đủ mềm mới dính.', 'Beads must be soft enough to join.') },
          { svg: figAir, alt: q('Sơn mới thả ra chất bay hơi.', 'Fresh paint gives off vapours.'), text: q('Mở cửa cho thoáng.', 'Open the windows.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết polymer là mạch rất dài. Khi mạch ở hạt này luồn sang hạt kia, chúng rối vào nhau và giữ màng sơn liền tấm.', 'You know polymers are very long chains. When chains from one bead slip into the next, they tangle and hold the film together.') }
        ]
      },
      practice: {
        questions: [
          mc('c12wp-p1', 'find-error',
            q('Bạn nói: “Sơn trắng là vì hạt nhựa trong sơn có màu trắng.” Nhầm ở đâu?', 'A friend says, “White paint is white because its plastic beads are white.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Sơn đỏ, sơn xanh thì hạt nhựa màu gì?', 'Then what colour are beads in red or blue paint?')],
              [q('Phải nói là vì nước màu trắng', 'It should say the water is white'), q('Nước lọc màu gì?', 'What colour is clean water?')],
              [q('Phải nói là vì cọ màu trắng', 'It should say the brush is white'), q('Dùng cọ đen thì sơn có đen không?', 'Does a black brush make black paint?')],
              [q('Màu là nhờ bột màu; nhựa khô lại thì gần như trong, giữ cho bột dính vào tường', 'Colour comes from pigment; dried plastic is nearly clear and holds the powder on the wall'), q('Keo sữa lúc ướt trắng đục, khô thì trong, cũng vì vậy.', 'White glue is milky when wet and clear when dry for this reason.'), true]
            ],
            q('Lúc ướt, các hạt li ti làm ánh sáng tán xạ nên trông trắng đục như sữa.', 'While wet, the tiny beads scatter light, so it looks milky.'),
            { svg: figP1, alt: q('Cây cọ dính sơn trắng.', 'A brush with white paint.') }),
          mc('c12wp-p2', 'what-if',
            q('Giả sử nhà máy làm hạt nhựa cứng như bi thuỷ tinh. Sơn lên tường, nước bay hết. Ta được gì?', 'Suppose a factory makes beads as hard as glass marbles. The paint goes on and the water leaves. What do we get?'),
            [
              [q('Màng bền hơn', 'A tougher film'), q('Mấy viên bi để cạnh nhau có tự dính không?', 'Do marbles left side by side stick together?')],
              [q('Tấm gương soi', 'A mirror'), q('Gương phẳng còn mấy hạt này thì sao?', 'A mirror is flat. Are these beads?')],
              [q('Lớp bột rời, tay quẹt là rớt', 'Loose powder that rubs off'), q('Hạt không dẹp ra được thì không dính liền thành tấm.', 'Beads that cannot flatten never join into a sheet.'), true],
              [q('Cả xóm kéo tới gỡ bi xuống chơi, tới chiều thì bức tường trống trơn', 'The whole street comes to pick off marbles for a game, and by evening the wall is bare'), q('Hạt sơn to cỡ nào mà chơi được?', 'Are paint beads big enough to play with?')]
            ],
            q('Trời quá lạnh thì hạt nhựa thường cũng cứng lại. Vì vậy trên thùng sơn có ghi nhiệt độ thấp nhất.', 'Ordinary beads stiffen in the cold too. That is why tins state a lowest painting temperature.'),
            { svg: figP2, alt: q('Các hạt cứng xếp cạnh nhau.', 'Hard beads side by side.') }),
          mc('c12wp-p3', 'explain',
            q('Sơn để lâu, chú thợ luôn lấy que khuấy thật kĩ từ đáy lên rồi mới sơn. Để làm gì?', 'Before using old paint, the painter always stirs it well from the bottom up. What for?'),
            [
              [q('Cho sơn nóng lên', 'To warm it'), q('Khuấy vài phút nóng thêm được bao nhiêu?', 'How much would a few minutes warm it?')],
              [q('Bột màu nặng, đã lắng xuống đáy; khuấy cho đều màu', 'Heavy pigment has sunk to the bottom; stirring evens the colour'), q('Không khuấy thì lớp đầu nhạt, lớp cuối đậm đặc.', 'Unstirred, the first coat is thin and the last is thick.'), true],
              [q('Cho nước bay hết', 'To drive off the water'), q('Hết nước thì còn quét được không?', 'Could you spread it with no water?')],
              [q('Đánh thức mấy hạt sơn ngủ quên, kẻo tụi nó ngái ngủ rồi bò lên nhầm tường nhà bên cạnh', 'To wake the dozing paint beads, or they will stumble sleepily onto the wall of the house next door'), q('Hạt sơn có ngủ không?', 'Do paint beads sleep?')]
            ],
            q('Khuấy chậm thôi. Khuấy mạnh thì sơn đầy bọt, tường rỗ li ti.', 'Stir slowly. Whisking fills it with bubbles and leaves pits on the wall.'),
            { svg: figP3, alt: q('Thùng sơn có cây que khuấy.', 'A paint tin with a stirring stick.') }),
          {
            id: 'c12wp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bức tường dài 10 m, cao 3 m, cần sơn hai lớp. Mỗi lít sơn phủ được 8 m² cho một lớp. Cần bao nhiêu lít?', 'A wall is 10 m long and 3 m high and needs two coats. One litre covers 8 m² for one coat. How many litres are needed?'),
            figure: { svg: figP4, alt: q('Bức tường gạch cần sơn.', 'A wall to be painted.') },
            answer: 7.5, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 3.75, feedback: q('Con mới tính cho một lớp thôi.', 'That is for just one coat.') },
              { value: 60, feedback: q('Đó là tổng diện tích phải phủ. Mỗi lít phủ được bao nhiêu?', 'That is the total area to cover. How much does each litre do?') }
            ],
            wrongFeedback: q('Tính diện tích tường trước.', 'Find the area of the wall first.'),
            hint: q('Nhân với số lớp, rồi chia cho diện tích mỗi lít phủ được.', 'Multiply by the coats, then divide by what one litre covers.'),
            explain: q('Thợ thường mua dư một chút, vì tường mới hút sơn nhiều hơn.', 'Painters buy a little extra, as new walls soak up more.')
          },
          {
            id: 'c12wp-p5', type: 'order', kind: 'predict',
            prompt: q('Từ sơn ướt tới màng khô. Xếp thứ tự.', 'From wet paint to dry film. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lăn sơn lên tường', 'Roll the paint onto the wall') },
              { text: q('Nước bay hơi bớt', 'Some of the water evaporates') },
              { text: q('Các hạt nhựa chạm sát nhau', 'The plastic beads press together') },
              { text: q('Mạch polymer đan qua nhau, thành màng', 'Polymer chains weave across and a film forms') }
            ],
            wrongFeedback: q('Còn nhiều nước ở giữa thì hạt có chạm nhau được không?', 'Can beads touch with lots of water between them?'),
            hint: q('Lăn, bay nước, chạm, đan.', 'Roll, dry, touch, weave.'),
            explain: q('Sờ thấy khô rồi, bên trong vẫn còn đan tiếp nhiều ngày.', 'It feels dry, yet inside the weaving goes on for days.')
          },
          mc('c12wp-p6', 'compute',
            q('Một thùng 20 kg sơn có 45% khối lượng là nước và chất bay hơi. Khi khô hẳn, trên tường còn lại bao nhiêu kilôgam?', 'A 20 kg tin of paint is 45% water and other things that evaporate. Once fully dry, how many kilograms stay on the wall?'),
            [
              [q('11 kg', '11 kg'), q('Lấy phần không bay hơi nhân với khối lượng thùng.', 'Multiply the part that does not evaporate by the tin’s mass.'), true],
              [q('9 kg', '9 kg'), q('Đó là phần bay đi. Đề hỏi phần ở lại.', 'That is what leaves. The question asks what stays.')],
              [q('4,5 kg', '4.5 kg'), q('Con đã lấy phần bay đi rồi chia đôi.', 'You took what leaves and halved it.')],
              [q('5,5 kg', '5.5 kg'), q('Con lấy phần ở lại mà chia đôi thêm lần nữa.', 'You took what stays and halved it again.')]
            ],
            q('Phần ở lại gồm nhựa, bột màu và bột độn như bột đá.', 'What stays is plastic, pigment and fillers such as powdered chalk.'),
            { svg: figP6, alt: q('Thùng sơn trên cái cân.', 'A paint tin on a scale.') })
        ]
      },
      apply: {
        intro: q('Phòng em bé còn mùi sơn, nắm xôi của bà, và bức tường cũ tróc vảy.', 'A baby’s room that smells of paint, Grandma’s rice ball and an old flaking wall.'),
        questions: [
          mc('c12wp-a1', 'real-world',
            q('Phòng em bé vừa sơn xong chiều nay, tường sờ đã khô nhưng còn nồng mùi. Ba tính tối cho em vào ngủ. Con nói sao?', 'The baby’s room was painted this afternoon. The wall feels dry but still smells. Dad plans to put the baby in there tonight. What do you say?'),
            [
              [q('Khoan ba: mở cửa sổ cho thoáng vài ngày, em ngủ phòng khác', 'Not yet: open the windows for a few days and let the baby sleep elsewhere'), q('Sờ khô rồi mà chất bay hơi vẫn còn thoát ra.', 'Dry to the touch, it still lets off vapours.'), true],
              [q('Được, vì tường khô rồi', 'Fine, as the wall is dry'), q('Còn mùi nghĩa là cái gì đang bay vào mũi?', 'If you smell it, what is entering your nose?')],
              [q('Đóng kín cửa cho mùi khỏi ra ngoài', 'Shut the door to keep the smell in'), q('Vậy ai hít hết mùi đó?', 'Then who breathes it all in?')],
              [q('Xịt nước hoa cho thơm rồi cho em ngủ', 'Spray perfume, then let the baby sleep'), q('Nước hoa có làm chất kia biến mất không?', 'Does perfume make the vapours vanish?')]
            ],
            q('Ai nhức đầu, chóng mặt, ho khi sơn thì ra ngoài chỗ thoáng ngay; không đỡ thì đi khám.', 'Anyone with a headache, dizziness or cough while painting should go into fresh air; see a doctor if it does not ease.'),
            { svg: figA1, alt: q('Phòng em bé có cái nôi.', 'A baby’s room with a cot.') }),
          mc('c12wp-a2', 'connect',
            q('Bà vắt xôi: hạt nếp rời rạc, còn dẻo, bà bóp chặt một cái là thành nắm, cầm lên không rớt hạt nào. Giống điều gì trong bài?', 'Grandma shapes sticky rice: loose, soft grains, one firm squeeze, and they hold as a ball with no grain falling. What in the lesson is this like?'),
            [
              [q('Bột màu lắng xuống đáy thùng', 'Pigment sinking in the tin'), q('Hạt nếp có chìm xuống đâu không?', 'Are the grains sinking anywhere?')],
              [q('Chất hoạt động bề mặt giữ các hạt xa nhau', 'Surfactant keeping the beads apart'), q('Bà đang làm hạt tách ra hay dính lại?', 'Is she parting the grains or joining them?')],
              [q('Mùi sơn bay ra khắp phòng', 'The paint smell filling the room'), q('Ở đây có ai nói tới mùi không?', 'Does anyone mention a smell?')],
              [q('Nhiều hạt mềm riêng lẻ trở thành một miếng khi bị ép gần nhau', 'Many separate soft beads become one piece when pressed close'), q('Mềm và gần, thiếu một thứ là không dính.', 'Soft and close: miss either one and nothing joins.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tay bà ép xôi, còn trên tường chính nước rút đi kéo các hạt lại gần.', 'The picture breaks at one point: her hands press the rice, while on the wall the leaving water draws the beads close.'),
            { svg: figA2, alt: q('Hạt nếp rời và một nắm xôi.', 'Loose grains and a rice ball.') }),
          {
            id: 'c12wp-a3', type: 'open', kind: 'explain',
            prompt: q('Tường nhà cũ sơn từ mấy chục năm trước, giờ tróc từng mảng. Em nhỏ gỡ vảy sơn chơi, có lúc bỏ vô miệng. Con làm gì?', 'The walls of an old house were painted decades ago and are flaking. A toddler peels off chips and sometimes puts them in their mouth. What do you do?'),
            figure: { svg: figA3, alt: q('Bức tường tróc sơn.', 'A wall with flaking paint.') },
            points: [
              q('Lấy vảy sơn ra, rửa tay cho em, báo người lớn ngay.', 'Take the chips away, wash the child’s hands and tell an adult at once.'),
              q('Sơn cũ có thể chứa chì, hại não trẻ nhỏ dù chưa thấy bệnh.', 'Old paint may hold lead, which harms young brains with no visible signs.'),
              q('Đưa em đi khám; không chà nhám khô hay cạo bụi mù mịt.', 'Take the child to a doctor; do not dry-sand or scrape up clouds of dust.')
            ],
            model: q('Con nói: “Nhả ra nào, cái này không ăn được đâu!” Con lấy vảy sơn ra, dắt em đi rửa tay rồi chạy kêu mẹ. Con nói với mẹ sơn cũ có thể có chì, nên đưa em đi khám và hỏi thử máu. Mấy chỗ tróc thì che lại, đừng chà nhám, nhờ thợ biết việc tới làm.', 'I say, “Spit it out, this is not food!” I take the chips away, wash the little hands and run to Mum. I tell her old paint may hold lead, so a doctor should check and maybe test the blood. We cover the flaking parts, do no sanding and call someone trained.”'),
            explain: q('Chì không có mùi, không làm đau ngay, nên phải để ý trước.', 'Lead has no smell and does not hurt at once, so you must think ahead.')
          }
        ],
        mission: q('Lấy hai miếng đất nặn mềm và hai viên bi. Ép hai miếng đất vào nhau, rồi ép hai viên bi. Cặp nào dính? Để đất nặn trong tủ lạnh nửa giờ rồi thử lại.', 'Take two soft lumps of modelling clay and two marbles. Press the clay together, then the marbles. Which pair sticks? Chill the clay for half an hour and try again.')
      },
      review: {
        cards: [
          { id: 'c12wp-r1', front: q('Sơn nước có phải dung dịch không?', 'Is water-based paint a solution?'), back: q('Không, là hạt polymer lơ lửng trong nước.', 'No, it is polymer beads afloat in water.') },
          { id: 'c12wp-r2', front: q('Cái gì giữ cho hạt khỏi vón?', 'What stops beads clumping?'), back: q('Lớp chất hoạt động bề mặt.', 'A coat of surfactant.') },
          { id: 'c12wp-r3', front: q('Màu của sơn từ đâu ra?', 'Where does paint get its colour?'), back: q('Từ bột màu, như TiO₂ cho màu trắng.', 'From pigment, such as TiO₂ for white.') },
          { id: 'c12wp-r4', front: q('Vì sao sơn khô không tan lại?', 'Why does dry paint not dissolve again?'), back: q('Mạch polymer đã đan thành màng liền.', 'Its chains have knitted into one film.') },
          { id: 'c12wp-r5', front: q('Phòng mới sơn cần làm gì?', 'What does a freshly painted room need?'), back: q('Mở cửa cho thoáng vài ngày.', 'Windows open for a few days.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
