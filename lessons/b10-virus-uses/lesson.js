/* Lesson: b10-virus-uses — Ứng dụng của virus: phage, trừ sâu, vector (Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-virus-uses/hire-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', PU = '#c4b5fd', OR = '#ea580c', GY = '#94a3b8';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c, b) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function phage(x, y) { return path('M' + x + ',' + (y + 10) + ' V' + (y + 28) + ' M' + x + ',' + (y + 28) + ' L' + (x - 10) + ',' + (y + 21) + ' L' + (x - 15) + ',' + (y + 35) + ' M' + x + ',' + (y + 28) + ' L' + (x + 10) + ',' + (y + 21) + ' L' + (x + 15) + ',' + (y + 35), INK, 3) + '<path d="M' + x + ',' + (y - 12) + ' L' + (x + 11) + ',' + (y - 6) + ' V' + (y + 6) + ' L' + x + ',' + (y + 12) + ' L' + (x - 11) + ',' + (y + 6) + ' V' + (y - 6) + ' Z" fill="' + PU + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function germ(x, y, w, c) { return rect(x, y, w, 30, c || '#dbeafe', 15, INK, 4); }
  function worm(x, y, c) { return ball(x, y + 4, 10, c) + ball(x + 15, y - 2, 10, c) + ball(x + 30, y + 4, 10, c) + ball(x + 45, y - 2, 11, c) + ball(x + 48, y - 5, 1, INK); }
  function leaf(x, y, c) { return '<path d="M' + x + ',' + y + ' Q' + (x + 28) + ',' + (y - 34) + ' ' + (x + 66) + ',' + y + ' Q' + (x + 28) + ',' + (y + 34) + ' ' + x + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wave(x, y, c) { return path('M' + x + ',' + y + ' Q' + (x + 8) + ',' + (y - 13) + ' ' + (x + 16) + ',' + y + ' Q' + (x + 24) + ',' + (y + 13) + ' ' + (x + 32) + ',' + y, c, 5); }
  function pill(x, y) { return rect(x, y, 20, 18, '#fca5a5', 4) + rect(x + 20, y, 20, 18, '#fff', 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(50, 60, 110, 18, '#e2e8f0', 4) + ball(68, 48, 10, '#fed7aa') + rect(80, 44, 74, 16, '#bfdbfe', 6) + path('M54,80 V100 M156,80 V100', INK, 4) + sep(182) + pill(202, 36) + pill(202, 72) + path('M198,98 L248,28', RD, 5) + sep(270) + big(332, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPhage = centred(phage(80, 40) + germ(50, 78, 62) + sep(140) + phage(182, 40) + ball(182, 92, 14, '#fed7aa') + path('M206,40 L226,60 M226,40 L206,60', RD, 5), 62);
  var figBurst = centred(phage(80, 38) + germ(50, 76, 62) + arr(126, 150, 64, GN) + path('M166,92 Q164,76 180,76 M196,74 L204,66 M212,76 Q230,76 228,92 M222,104 H176', INK, 4) + phage(180, 34) + phage(220, 34), 58);
  var figFit = centred(phage(78, 40) + rect(54, 78, 48, 24, '#bbf7d0', 12, GN, 4) + sep(124) + rect(142, 28, 48, 24, '#dbeafe', 12, INK, 4) + rect(142, 74, 48, 24, '#fef9c3', 12, INK, 4), 78);

  /* learning part 2 */
  var figSpray = centred(leaf(52, 66, '#bbf7d0') + ball(74, 62, 3, RD) + ball(92, 72, 3, RD) + ball(98, 56, 3, RD) + sep(136) + worm(162, 66, '#86efac'), 65);
  var figSick = centred(worm(62, 66, '#a3a3a3') + arr(134, 160, 64, GN) + ball(178, 44, 3, RD) + ball(190, 58, 3, RD) + ball(176, 72, 3, RD) + ball(192, 84, 3, RD) + sep(210) + worm(234, 66, '#86efac'), 29);
  var figSpare = centred(rect(56, 50, 44, 28, '#fde047', 14, INK, 3) + path('M70,50 V78 M84,50 V78', INK, 4) + ball(72, 36, 9, '#e0f2fe') + ball(90, 36, 9, '#e0f2fe') + tick(124, 92) + sep(160) + ball(196, 44, 12, '#fed7aa') + path('M178,98 Q178,64 196,64 Q214,64 214,98', INK, 4) + tick(238, 92), 45);

  /* learning part 3 */
  var figCarry = centred(ball(82, 64, 28, '#fef3c7') + wave(66, 64, RD) + sep(128) + ball(176, 64, 28, '#fef3c7') + wave(160, 64, GN) + arr(214, 238, 64, GN) + rect(250, 34, 70, 60, '#fff', 28, INK, 4) + wave(269, 64, GN), 13);
  var figVac = centred(rect(56, 52, 56, 22, '#e0f2fe', 4) + path('M112,63 H138 M56,63 H44 M44,52 V74', INK, 4) + sep(158) + ball(208, 64, 24, '#fff') + path('M208,40 V30 M225,47 L232,40 M232,64 H242 M191,47 L184,40 M184,64 H174', GN, 5), 57);

  /* questions */
  var figC1 = card(path('M56,30 V98 H168', INK, 4) + path('M62,40 Q84,46 96,80 Q112,98 126,80 Q138,52 162,44', BL, 5) + sep(192) + big(300, 84, '?', RED, 54), 126);
  var figC2 = card(ball(88, 64, 16, '#fde047', OR) + path('M88,28 V38 M88,90 V100 M52,64 H62 M114,64 H124 M63,39 L70,46 M113,39 L106,46 M63,89 L70,82 M113,89 L106,82', OR, 4) + sep(146) + leaf(164, 64, '#bbf7d0') + ball(188, 60, 3, RD) + ball(206, 70, 3, RD) + sep(250) + big(318, 84, '?', RED, 54), 126);
  var figP1 = card(phage(76, 48) + sep(114) + ball(154, 64, 20, '#fecaca') + path('M154,44 V36 M154,84 V92 M134,64 H126 M174,64 H182 M140,50 L134,44 M168,50 L174,44 M140,78 L134,84 M168,78 L174,84', INK, 4) + sep(202) + big(306, 84, '?', RED, 54), 126);
  var figP2 = card(phage(76, 48) + sep(114) + germ(134, 49, 56, '#e2e8f0') + sep(212) + big(306, 84, '?', RED, 54), 126);
  var figP3 = card(phage(76, 48) + sep(114) + pill(134, 55) + sep(196) + big(300, 84, '?', RED, 54), 126);
  var figP4 = card(phage(66, 48) + phage(106, 48) + phage(146, 48) + sep(182) + big(292, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(worm(62, 42, '#86efac') + worm(62, 88, '#86efac') + sep(144) + leaf(162, 64, '#bbf7d0') + sep(248) + big(318, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 20, 62, 88, '#1e293b', 8) + rect(68, 30, 46, 64, '#fff', 3) + rect(82, 52, 18, 30, PU, 3) + rect(85, 42, 12, 10, GY, 2) + sep(146) + big(286, 84, '?', RED, 54), 126);
  var figA2 = card(rect(52, 44, 66, 40, '#93c5fd', 4) + rect(118, 56, 28, 28, '#e2e8f0', 4) + ball(72, 90, 9, '#334155') + ball(128, 90, 9, '#334155') + sep(170) + rect(190, 42, 34, 14, '#fca5a5', 2) + rect(188, 58, 38, 14, '#86efac', 2) + rect(192, 74, 34, 14, '#fde68a', 2) + sep(248) + big(318, 84, '?', RED, 54), 126);
  var figA3 = card(rect(56, 54, 66, 24, '#e0f2fe', 4) + path('M122,66 H152 M56,66 H42 M42,54 V78', INK, 4) + sep(178) + big(290, 84, '?', RED, 54), 126);
  var figSummary = card(phage(72, 48) + sep(106) + worm(128, 66, '#86efac') + sep(202) + ball(242, 64, 22, '#fef3c7') + wave(226, 64, GN) + sep(284) + tick(326, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-virus-uses',
    version: 1,
    minutes: 45,
    summary: q('Mỗi virus chỉ khớp vài loại tế bào. Nhờ vậy ta dùng nó diệt vi khuẩn, trừ sâu và chở gene.', 'Each virus fits just a few kinds of cell. So people use viruses to kill bacteria, control pests and carry genes.'),
    terms: [q('phage', 'bacteriophage'), q('liệu pháp phage', 'phage therapy'), q('thuốc trừ sâu sinh học', 'biological insecticide'), q('vector', 'vector')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-27', title: q('Ứng dụng của virus, Sinh học 10', 'Uses of viruses, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=tdG_wu5uxug' },
      { kind: 'video', lang: 'en', source: 'Kurzgesagt – In a Nutshell', verified: '2026-12-27', title: q('Phage: sát thủ của vi khuẩn (tiếng Anh)', 'The Deadliest Being on Planet Earth – The Bacteriophage'), url: 'https://www.youtube.com/watch?v=YI3tsmFsrOg' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 2016 ở Mỹ, một người đàn ông hôn mê vì nhiễm khuẩn. Mọi kháng sinh đem thử đều vô dụng. Bác sĩ truyền vào máu ông một thứ lấy từ nước thải và đất. Ông tỉnh lại và khỏi bệnh.', 'In 2016 in the USA, a man lay in a coma from an infection. Every antibiotic tested had failed. Doctors put into his blood something first collected from sewage and soil. He woke up and recovered.'),
        prompt: q('Thứ ấy là gì?', 'What was it?'),
        figure: { svg: figHook, alt: q('Người nằm trên giường bệnh, thuốc bị gạch chéo.', 'A person in a hospital bed, pills crossed out.') },
        options: [
          { text: q('Một loại kháng sinh cực mạnh', 'An extremely strong antibiotic') },
          { text: q('Vi khuẩn hiền để đuổi con dữ', 'Gentle bacteria to push out the bad') },
          { text: q('Những virus chuyên giết vi khuẩn', 'Viruses that kill bacteria') }
        ],
        answer: 2,
        reveal: q('Vi khuẩn cũng bị virus tấn công. Loại virus ấy tên là phage, có rất nhiều ở nơi đông vi khuẩn như đất và nước thải. Người ta tìm được vài loại khớp đúng với vi khuẩn trong người ông, lọc sạch rồi truyền vào. Phage làm vi khuẩn vỡ ra, còn tế bào của ông thì không sao.', 'Bacteria catch viruses too. These viruses are called phages, and they abound wherever bacteria crowd, such as soil and sewage. Several were found that matched the germ in his body, then purified and given to him. They burst the bacteria and left his own cells alone.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-virus-uses/hire-lab',
        tasks: [
          { id: 'b10vc-t1', auto: true, text: q('Mở Phage gặp ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Phage meets cell. Get 4 cases right on the first guess.') },
          { id: 'b10vc-t2', auto: true, text: q('Mở Thuê ai đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Whom to hire. Get 4 cases right on the first guess.') },
          { id: 'b10vc-t3', auto: false, text: q('Kể cho một người trong nhà nghe về một virus có ích. Người ấy có tin không? Kể xong thì đánh dấu.', 'Tell someone at home about a useful virus. Do they believe you? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Virus của vi khuẩn', 'Viruses of bacteria'), items: [
              { svg: figPhage, alt: q('Phage bám được vi khuẩn, không bám được tế bào người.', 'A phage lands on a bacterium but not on a human cell.'), text: q('**Phage** là virus chỉ sống nhờ **vi khuẩn**. Đuôi nó phải **khớp** với mặt ngoài của vi khuẩn.', 'A **phage** is a virus that lives off **bacteria** alone. Its tail must **fit** the outside of the bacterium.') },
              { svg: figBurst, alt: q('Phage bơm DNA, vi khuẩn vỡ và nhiều phage ra.', 'A phage injects DNA; the bacterium bursts and phages come out.'), text: q('Nó bơm **DNA** vào. Vi khuẩn phải làm ra hàng chục phage mới, rồi **vỡ**.', 'It injects its **DNA**. The bacterium has to make dozens of new phages, then **bursts**.') },
              { svg: figFit, alt: q('Một loài bị phage nhắm; hai loài khác thì không.', 'One species is the target; two others are left alone.'), text: q('Mỗi phage chỉ nhắm **một loài**, có khi vài dòng. Nhờ vậy vi khuẩn **có ích** được chừa ra.', 'Each phage aims at **one species**, or a few strains of it. So **helpful** bacteria are spared.') }
          ] },
          { type: 'check', question: mc('b10vc-c1', 'explain',
            q('Bác sĩ dùng mãi một loại phage. Vi khuẩn giảm hẳn, rồi mấy ngày sau đông trở lại. Vì sao?', 'A doctor keeps using one kind of phage. The bacteria crash, then crowd back days later. Why?'),
            [
              [q('Phage đổi ý, quay sang giúp vi khuẩn', 'The phages changed their minds and help the bacteria'), q('Phage có ý định hay chỉ là vỏ protein và DNA?', 'Does a phage have wishes, or is it protein and DNA?')],
              [q('Vài con đột biến, phage hết chỗ bám', 'A few mutated, and the phage lost its foothold'), q('Con nào thoát được thì sinh sôi thay chỗ đồng loại.', 'Those that escaped multiplied and took the others’ place.'), true],
              [q('Vi khuẩn ăn phage nên lớn nhanh hơn', 'Bacteria ate the phages and grew faster'), q('Vi khuẩn nhận phage làm thức ăn hay làm bản lệnh?', 'Do bacteria take phages as food or as orders?')],
              [q('Cơ thể người bệnh biến phage thành vi khuẩn', 'The patient’s body turned the phages into bacteria'), q('Virus có hoá thành tế bào được không?', 'Can a virus become a cell?')]
            ],
            q('Vì vậy người ta trộn vài loại phage, bám vào những chỗ khác nhau. Vi khuẩn khó mà đổi hết mọi chỗ cùng lúc.', 'So doctors mix several phages that hold on to different spots. It is hard for bacteria to change every spot at once.'),
            { svg: figC1, alt: q('Đường số vi khuẩn tụt xuống rồi lên lại.', 'A curve of bacteria that dips and rises again.') }) },
          { type: 'chain', title: q('Virus canh ruộng', 'Viruses that guard fields'), items: [
              { svg: figSpray, alt: q('Lá có hạt virus và một con sâu.', 'A leaf dotted with virus, and a caterpillar.'), text: q('Vài virus chỉ làm **sâu** ốm. Người ta phun chúng lên lá, sâu **ăn lá** thì nuốt luôn virus.', 'Some viruses sicken just **caterpillars**. People spray them on leaves, and caterpillars **eat** them with the leaf.') },
              { svg: figSick, alt: q('Sâu chết, virus rải ra, con khác nhiễm.', 'A dead caterpillar scatters virus to another.'), text: q('Vài ngày sau sâu **chết**. Xác nó rải virus ra cho con khác, nên bệnh **lan** trong đàn sâu.', 'Days later the caterpillar **dies**. Its body scatters virus to others, so the disease **spreads** among them.') },
              { svg: figSpare, alt: q('Ong và người đều không sao.', 'A bee and a person are unharmed.'), text: q('**Ong**, cá và người không mắc. Điểm yếu: chậm hơn thuốc hoá học, và mỗi loại chỉ trị **vài loài sâu**.', '**Bees**, fish and people do not catch it. Weak points: slower than chemicals, and each treats just **a few pests**.') }
          ] },
          { type: 'check', question: mc('b10vc-c2', 'what-if',
            q('Bác nông dân phun chế phẩm virus trừ sâu giữa trưa nắng gắt, thay vì lúc chiều tối. Kết quả dễ ra sao?', 'A farmer sprays the caterpillar virus at blazing noon, not at dusk. What is the likely result?'),
            [
              [q('Tốt hơn, vì nắng làm virus sinh sôi', 'Better, as sunshine makes the virus multiply'), q('Ở ngoài tế bào, virus có tự sinh sôi không?', 'Outside a cell, can a virus multiply?')],
              [q('Sâu đổi sang ăn thịt vì trời nóng', 'Caterpillars turn to meat because it is hot'), q('Nắng có đổi được món ăn của sâu không?', 'Can sunshine change what caterpillars eat?')],
              [q('Kém hơn, vì tia UV làm hỏng virus', 'Worse, as UV light ruins the virus'), q('Gene của virus nằm trần trên lá thì dễ bị nắng phá.', 'Lying bare on a leaf, viral genes are easily damaged.'), true],
              [q('Như nhau, vì virus không sợ gì cả', 'The same, as nothing can harm a virus'), q('Phơi quần áo ngoài nắng để làm gì?', 'Why do people dry clothes in the sun?')]
            ],
            q('Người ta hay phun lúc chiều mát, phun cả mặt dưới lá, hoặc trộn thêm chất che nắng cho virus.', 'People often spray in the cool of the evening, cover the undersides of leaves too, or mix in something that shades the virus.'),
            { svg: figC2, alt: q('Mặt trời và chiếc lá có hạt virus.', 'The Sun and a leaf dotted with virus.') }) },
          { type: 'chain', title: q('Virus chở hàng', 'Viruses that deliver'), items: [
              { svg: figCarry, alt: q('Gene đỏ bị thay bằng gene xanh rồi vào tế bào.', 'A red gene is swapped for a green one, which enters a cell.'), text: q('Nhà khoa học **bỏ gene gây bệnh**, xếp **gene cần dùng** vào. Virus thành xe chở, gọi là **vector**.', 'Scientists **take out the harmful genes** and pack in the **gene needed**. The virus becomes a carrier, a **vector**.') },
              { svg: figVac, alt: q('Mũi tiêm và tế bào bày những chiếc gai.', 'A syringe and a cell showing spikes.'), text: q('Vài **vaccine** cũng dùng cách này: vector chở **bản vẽ chiếc gai**, tế bào làm ra cho hệ miễn dịch tập.', 'Some **vaccines** use it too: a vector brings the **plan of a spike**, and cells make it for the immune system to practise on.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Vẽ phage diệt sạch vi khuẩn. Thật ra có loại phage nằm im trong DNA vi khuẩn; loại ấy không được dùng chữa bệnh.', 'We draw phages killing every time. Some instead lie quiet in bacterial DNA; those are not used for treatment.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: virus này khớp với tế bào nào, và ta muốn chuyện gì xảy ra với tế bào ấy?', 'Ask: which cell does this virus fit, and what do we want to happen to that cell?') },
        keyPoints: [
          { svg: figFit, alt: q('Mỗi virus chỉ khớp vài loại tế bào.', 'Each virus fits few kinds of cell.'), text: q('Vừa an toàn, vừa kén chọn.', 'Safe, yet picky.') },
          { svg: figBurst, alt: q('Phage làm vi khuẩn vỡ.', 'Phages burst bacteria.'), text: q('Vi khuẩn là xưởng của phage.', 'Bacteria are their workshop.') },
          { svg: figCarry, alt: q('Bỏ gene xấu, virus thành xe chở.', 'Without bad genes, a virus is a carrier.'), text: q('Dùng cho liệu pháp gene, vaccine.', 'For gene therapy and vaccines.') }
        ],
        links: [
          { lesson: 'b10-virus', note: q('Con đã học năm bước virus chiếm tế bào. Phage cũng đi đúng năm bước ấy, chỉ khác là nạn nhân là vi khuẩn.', 'You learned the five steps by which a virus takes over a cell. Phages follow the same five, except that the victim is a bacterium.') },
          { lesson: 'b10-microbes', note: q('Con đã biết vì sao vi khuẩn kháng thuốc ngày càng đông. Đó là lí do người ta tìm lại cách chữa bằng phage.', 'You know why drug-resistant bacteria are growing in number. That is why people are looking at phages again.') }
        ]
      },
      practice: {
        questions: [
          mc('b10vc-p1', 'find-error',
            q('Một bạn viết: “Virus nào cũng gây bệnh cho người, phải diệt sạch hết.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Every virus makes people ill, so wipe them all out.” Where is the slip?'),
            [
              [q('Virus không gây bệnh cho ai cả', 'Viruses never make anyone ill'), q('Cúm và sởi do cái gì gây ra?', 'What causes flu and measles?')],
              [q('Virus thật ra là một loại vi khuẩn', 'A virus is really a kind of bacterium'), q('Virus có tế bào không?', 'Does a virus have a cell?')],
              [q('Chỉ nên diệt những con to nhất thôi', 'Just the biggest ones need to be killed'), q('To hay nhỏ có quyết định việc gây bệnh không?', 'Does size decide whether it causes illness?')],
              [q('Phần lớn virus không đụng tới người', 'Most viruses never touch people at all'), q('Mỗi loại chỉ khớp với vài kiểu tế bào.', 'Each kind fits just a few types of cell.'), true]
            ],
            q('Trong nước biển, phage diệt vô số vi khuẩn mỗi ngày. Nhờ đó chất dinh dưỡng được trả lại cho sinh vật khác.', 'In seawater, phages kill huge numbers of bacteria every day. That hands nutrients back to other living things.'),
            { svg: figP1, alt: q('Một phage và một virus có gai.', 'A phage and a spiky virus.') }),
          mc('b10vc-p2', 'what-if',
            q('Nếu chưa biết người bệnh nhiễm vi khuẩn gì mà đã truyền đại một loại phage thì sao?', 'What if doctors gave one phage at random, before knowing which bacterium the patient has?'),
            [
              [q('Chắc chắn khỏi, vì phage diệt mọi vi khuẩn', 'A sure cure, as phages kill every bacterium'), q('Phage của E. coli có đụng tới vi khuẩn sữa chua không?', 'Does an E. coli phage touch yoghurt bacteria?')],
              [q('Người bệnh sẽ bị phage ăn mất tế bào', 'The phage would eat the patient’s cells'), q('Đuôi phage có khớp với tế bào người không?', 'Does a phage’s tail fit human cells?')],
              [q('Dễ mất công, vì có thể không khớp', 'Likely wasted, as it may not match'), q('Kén chọn là điểm mạnh, cũng là điểm yếu.', 'Being picky is a strength and a weakness.'), true],
              [q('Vi khuẩn sẽ biến thành phage', 'The bacteria would become phages'), q('Vi khuẩn chỉ bị mượn để làm gì?', 'What are bacteria merely used for?')]
            ],
            q('Kháng sinh phổ rộng thì diệt được nhiều loại nên dùng ngay được. Phage phải thử trước ở phòng xét nghiệm, mất thời gian.', 'A broad-spectrum antibiotic hits many kinds, so it can be used at once. Phages have to be tested in the lab first, which takes time.'),
            { svg: figP2, alt: q('Một phage và một vi khuẩn chưa rõ loại.', 'A phage and an unknown bacterium.') }),
          mc('b10vc-p3', 'explain',
            q('Uống kháng sinh thì lượng thuốc vơi dần. Phage thì đông lên khi còn nhiều vi khuẩn, hết vi khuẩn thì vơi đi. Vì sao?', 'A dose of antibiotic dwindles. Phages grow in number while bacteria are plentiful, then fade when they are gone. Why?'),
            [
              [q('Vì phage hút nước trong cơ thể nên phồng to mãi lên', 'Because phages soak up body water and keep swelling'), q('To lên có giống với đông lên không?', 'Is getting bigger the same as becoming more?')],
              [q('Vì mỗi vi khuẩn bị nhiễm lại làm ra phage mới', 'Because each infected bacterium makes new phages'), q('Vi khuẩn chính là xưởng của nó. Hết xưởng thì hết hàng.', 'Bacteria are its workshop. No workshop, no goods.'), true],
              [q('Vì bác sĩ lén tiêm thêm phage vào mỗi buổi tối', 'Because the doctor secretly injects more each evening'), q('Đề có nói tới mũi tiêm nào thêm không?', 'Does the question mention any extra injection?')],
              [q('Vì phage sinh con ngay trong máu, không cần gì hết', 'Because phages breed in the blood without needing anything'), q('Virus có tự nhân lên ngoài tế bào không?', 'Can viruses multiply outside a cell?')]
            ],
            q('Phần lớn phage thừa bị gan, lách và hệ miễn dịch dọn đi. Vì vậy bác sĩ vẫn phải tính liều và theo dõi.', 'Most leftover phages are cleared by the liver, spleen and immune system. So doctors still have to plan doses and keep watch.'),
            { svg: figP3, alt: q('Một phage và một viên thuốc.', 'A phage and a pill.') }),
          {
            id: 'b10vc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thả 3 phage vào bình đầy vi khuẩn. Mỗi phage làm vỡ một vi khuẩn và cho ra 40 phage mới. Sau hai lượt như vậy có bao nhiêu phage?', 'Drop 3 phages into a flask full of bacteria. Each bursts one bacterium and yields 40 new phages. How many phages after two such rounds?'),
            figure: { svg: figP4, alt: q('Ba con phage.', 'Three phages.') },
            answer: 4800, tolerance: 0, unit: q('phage', 'phages'),
            commonErrors: [
              { value: 240, feedback: q('Lượt sau, mọi phage mới đều đi làm, không chỉ ba con đầu. Con nhân hay cộng?', 'In the next round all the new ones work, not just the first three. Multiply or add?') },
              { value: 120, feedback: q('Đó mới là một lượt. Những con này làm tiếp gì?', 'That is one round. What do these go on to do?') }
            ],
            wrongFeedback: q('Tính số phage sau lượt đầu, rồi cho tất cả làm thêm lượt nữa.', 'Find the number after the first round, then let them all work once more.'),
            hint: q('3 × 40 = 120 sau lượt đầu.', '3 × 40 = 120 after the first round.'),
            explain: q('Lượt đầu: 3 × 40 = 120. Lượt sau: 120 × 40 = 4800. Trong bình thật, phage tăng chậm lại khi vi khuẩn sắp hết.', 'First round: 3 × 40 = 120. Next: 120 × 40 = 4800. In a real flask, growth slows as the bacteria run out.')
          },
          {
            id: 'b10vc-p5', type: 'order', kind: 'predict',
            prompt: q('Bệnh viện tìm phage cho một người bệnh. Xếp lại cho đúng thứ tự.', 'A hospital looks for a phage for one patient. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lấy vi khuẩn từ vết thương, nuôi trên đĩa', 'Take bacteria from the wound and grow them') },
              { text: q('Nhỏ nhiều loại phage lên đĩa, xem loại nào làm trống một mảng', 'Drop many phages on the dish and see which clear a patch') },
              { text: q('Nuôi thêm loại đã chọn rồi lọc thật sạch', 'Grow more of the chosen kind and purify it') },
              { text: q('Truyền cho người bệnh và theo dõi', 'Give it to the patient and keep watch') }
            ],
            wrongFeedback: q('Muốn chọn đúng loại thì trước hết phải có gì trong tay?', 'To pick the right kind, what must you have in hand first?'),
            hint: q('Lấy mẫu, thử, lọc, truyền.', 'Sample, test, purify, give.'),
            explain: q('Phải lọc sạch vì trong nước nuôi còn xác vi khuẩn vỡ, có thể làm người bệnh sốt nặng.', 'Purifying matters because the broth holds broken bacteria, which could give the patient a dangerous fever.')
          },
          mc('b10vc-p6', 'compute',
            q('Vườn cải có 350 con sâu. Phun virus trừ sâu xong, cứ 10 con thì 8 con nhiễm bệnh. Còn bao nhiêu con không nhiễm?', 'A cabbage patch has 350 caterpillars. After the virus spray, 8 in every 10 fall ill. How many do not?'),
            [
              [q('70 con', '70'), q('10 − 8 = 2, rồi 350 : 10 × 2 = 70.', '10 − 8 = 2, then 350 : 10 × 2 = 70.'), true],
              [q('280 con', '280'), q('Đó là số con nhiễm. Đề hỏi số còn lại.', 'Those are the sick ones. The question asks for the rest.')],
              [q('35 con', '35'), q('Đó là số nhóm 10 con. Mỗi nhóm có mấy con không nhiễm?', 'That is the number of groups of 10. How many stay well in each?')],
              [q('342 con', '342'), q('Con chỉ bớt đi một nhóm. Cả vườn có bao nhiêu nhóm?', 'You took away one group. How many groups are there?')]
            ],
            q('Sâu ốm chết sau vài ngày, xác vỡ ra rải thêm virus lên lá. Vì vậy những con còn lại vẫn có thể nhiễm ở đợt sau.', 'Sick caterpillars die within days, and their bodies scatter more virus on the leaves. So the rest may still catch it later.'),
            { svg: figP6, alt: q('Hai con sâu và một chiếc lá.', 'Two caterpillars and a leaf.') })
        ]
      },
      apply: {
        intro: q('Lọ thuốc lạ của bà, chiếc xe tải bị tịch thu, và một câu hỏi của em.', 'Grandma’s strange bottle, a seized truck, and a little sister’s question.'),
        questions: [
          mc('b10vc-a1', 'real-world',
            q('Trên mạng rao lọ “phage uống trị mọi nhiễm trùng, khỏi gặp bác sĩ”. Bà định mua vì bị tiểu buốt. Con khuyên sao?', 'An online advert offers a bottle of “phage to drink, cures any infection, no doctor needed”. Grandma wants it for a painful bladder. Your advice?'),
            [
              [q('Đừng mua, bà đi khám để biết là vi khuẩn gì', 'Do not buy it; see a doctor to learn which germ it is'), q('Không có phage nào trị được mọi loại vi khuẩn.', 'No phage can treat every kind of bacterium.'), true],
              [q('Mua luôn, vì phage chỉ diệt vi khuẩn nên vô hại', 'Buy it, since phages only kill bacteria and are harmless'), q('Ai kiểm tra trong lọ ấy thật sự có gì?', 'Who checked what is really in that bottle?')],
              [q('Mua hai lọ, uống gấp đôi cho mau khỏi', 'Buy two bottles and take double to heal faster'), q('Không khớp thì uống gấp đôi có khớp hơn không?', 'If it does not match, does double match better?')],
              [q('Lấy kháng sinh cũ trong tủ uống chung với nó', 'Take it with old antibiotics from the cupboard'), q('Thuốc cũ ấy được kê cho bệnh nào?', 'What illness was that old medicine for?')]
            ],
            q('Phage trị bệnh ở nhiều nước mới dùng trong nghiên cứu hoặc cho ca đặc biệt. Tiểu buốt kèm sốt, đau lưng hay lơ mơ thì phải đi khám ngay.', 'In many countries phage treatment is still for research or special cases. A painful bladder with fever, back pain or confusion needs a doctor at once.'),
            { svg: figA1, alt: q('Điện thoại có quảng cáo một chiếc lọ.', 'A phone showing an advert for a bottle.') }),
          mc('b10vc-a2', 'connect',
            q('Công an tịch thu xe tải của băng trộm, tháo hết đồ nghề, rồi dùng xe ấy chở sách tới trường. Giống ý nào?', 'Police seize a gang’s truck, strip out the burglary tools, then use it to carry books to a school. Which idea is that like?'),
            [
              [q('Phage làm vỡ vi khuẩn', 'A phage bursting a bacterium'), q('Trong chuyện có ai bị phá vỡ không?', 'Is anything burst in this story?')],
              [q('Virus làm sâu ốm rồi chết', 'A virus making caterpillars ill'), q('Chiếc xe đi hại ai hay đi giúp ai?', 'Is the truck harming someone or helping?')],
              [q('Vi khuẩn đột biến né phage', 'Bacteria mutating to dodge phages'), q('Có ai đang trốn không?', 'Is anyone hiding?')],
              [q('Virus bỏ gene xấu, chở gene lành', 'A virus stripped of bad genes, bringing a good one'), q('Giữ lại tài đi vào tế bào, bỏ phần gây bệnh.', 'Keep its skill at entering cells, drop the harmful part.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xe chở được nhiều chuyến, còn virus chở gene chỉ đi một chiều, vào tế bào rồi không ra nữa.', 'The picture breaks at one point: a truck makes many trips, while a gene-carrying virus goes one way, into a cell and never out.'),
            { svg: figA2, alt: q('Xe tải và một chồng sách.', 'A truck and a pile of books.') }),
          {
            id: 'b10vc-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Tiêm virus vào người thì bệnh nặng thêm, sao mà khỏi được!” Con giải thích sao?', 'Your little sister says: “Injecting a virus would make you sicker. How could it cure you?” How do you explain it?'),
            figure: { svg: figA3, alt: q('Một ống tiêm.', 'A syringe.') },
            points: [
              q('Phage chỉ bám được vào vi khuẩn.', 'Phages can attach just to bacteria.'),
              q('Tế bào người không có chỗ khớp với nó.', 'Human cells have nothing that fits it.'),
              q('Bác sĩ phải chọn, lọc sạch và theo dõi.', 'Doctors must choose, purify and keep watch.')
            ],
            model: q('Có virus làm người bệnh, nhưng phage thì khác: nó chỉ bám được vào vi khuẩn, còn tế bào người không có chỗ khớp. Vào máu, nó tìm đúng loại vi khuẩn rồi làm vỡ. Dù vậy bác sĩ vẫn phải chọn đúng loại, lọc sạch và theo dõi.', 'Some viruses make us ill, but a phage is different: it can hold on just to bacteria, and human cells have nothing that fits. In the blood it finds the right bacterium and bursts it. Even so, doctors must choose the right one, purify it and keep watch.'),
            explain: q('Ngay lúc này trong ruột con đã có rất nhiều phage sống cùng vi khuẩn ở đó rồi.', 'Right now your own gut already holds a great many phages, living among its bacteria.')
          }
        ],
        mission: q('Gom ba chìa khoá và ba ổ khoá trong nhà. Thử từng chìa với từng ổ, ghi vào bảng ba hàng ba cột. Có mấy ô khớp? Kể cho cả nhà vì sao phage kén vi khuẩn cũng giống vậy.', 'Collect three keys and three locks at home. Try each key in each lock and fill in a three-by-three table. How many boxes match? Tell your family how phages are picky in the same way.')
      },
      review: {
        cards: [
          { id: 'b10vc-r1', front: q('Phage là gì?', 'What is a phage?'), back: q('Virus chỉ nhân lên được trong vi khuẩn.', 'A virus that can multiply just in bacteria.') },
          { id: 'b10vc-r2', front: q('Vì sao phage không hại tế bào người?', 'Why do phages not harm human cells?'), back: q('Đuôi nó không khớp với mặt ngoài của tế bào người.', 'Their tail does not fit the surface of our cells.') },
          { id: 'b10vc-r3', front: q('Vì sao người ta trộn vài loại phage?', 'Why mix several phages?'), back: q('Để vi khuẩn khó né hết cùng một lúc.', 'So bacteria can hardly dodge them all at once.') },
          { id: 'b10vc-r4', front: q('Thuốc trừ sâu từ virus có điểm yếu gì?', 'What are the weak points of a virus insecticide?'), back: q('Chậm, sợ nắng gắt, mỗi loại chỉ trị vài loài sâu.', 'Slow, harmed by strong sun, and good for just a few pests.') },
          { id: 'b10vc-r5', front: q('Vector virus là gì?', 'What is a viral vector?'), back: q('Virus đã bỏ gene gây bệnh, dùng để chở gene vào tế bào.', 'A virus without its harmful genes, used to carry a gene into cells.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
