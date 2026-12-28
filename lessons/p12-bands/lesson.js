/* Lesson: p12-bands — Vùng năng lượng của tinh thể chất rắn (Chuyên đề Vật lí 12). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-bands/gap-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', FULL = '#93c5fd', FREE = '#fef3c7';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function shape(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function bands(x, w, gap) { return rect(x, 82, w, 18, FULL, 2) + rect(x, 64 - gap, w, 18, FREE, 2); }
  function e(x, y) { return ball(x, y, 5, BL); }
  function led(x, y, c) { return shape('M' + (x - 15) + ',' + (y + 18) + ' V' + (y - 4) + ' Q' + (x - 15) + ',' + (y - 22) + ' ' + x + ',' + (y - 22) + ' Q' + (x + 15) + ',' + (y - 22) + ' ' + (x + 15) + ',' + (y - 4) + ' V' + (y + 18) + ' Z', c) + path('M' + (x - 7) + ',' + (y + 20) + ' V' + (y + 38) + ' M' + (x + 7) + ',' + (y + 20) + ' V' + (y + 34), '#64748b', 4); }
  function up(x, y1, y2, c) { return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 6) + ',' + (y2 + 8) + ' L' + x + ',' + y2 + ' L' + (x + 6) + ',' + (y2 + 8), c, 4); }
  function down(x, y1, y2, c) { return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 6) + ',' + (y2 - 8) + ' L' + x + ',' + y2 + ' L' + (x + 6) + ',' + (y2 - 8), c, 4); }
  function wig(x, y, c, k) { return path('M' + x + ',' + y + ' Q' + (x + 5) + ',' + (y - 10) + ' ' + (x + 10) + ',' + y + ' Q' + (x + 15) + ',' + (y + 10) + ' ' + (x + 20) + ',' + y + ' Q' + (x + 25) + ',' + (y - 10) + ' ' + (x + 30) + ',' + y + ' H' + (x + 38) + (k > 0 ? ' M' + (x + 32) + ',' + (y - 6) + ' L' + (x + 40) + ',' + y + ' L' + (x + 32) + ',' + (y + 6) : ''), c, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(led(66, 60, '#f87171') + led(106, 60, '#4ade80') + sep(134) + led(166, 60, '#e2e8f0') + sep(196) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLevels = centred(path('M50,90 H90 M50,48 H90', INK, 4) + e(60, 90) + sep(106) + path('M122,96 H178 M122,91 H178 M122,86 H178 M122,81 H178 M122,54 H178 M122,49 H178 M122,44 H178 M122,39 H178', INK, 2), 87);
  var figGap = centred(rect(50, 78, 70, 22, FULL, 2) + rect(50, 28, 70, 22, FREE, 2) + e(64, 89) + e(85, 89) + e(106, 89) + path('M134,52 V76 M128,58 L134,51 L140,58 M128,70 L134,77 L140,70', RD, 4), 105);
  var figThree = centred(rect(50, 72, 46, 28, FULL, 2) + '<rect x="50" y="56" width="46" height="28" rx="2" fill="#bfdbfe" fill-opacity="0.8" stroke="' + INK + '" stroke-width="3"/>' + sep(112) + rect(128, 82, 46, 18, FULL, 2) + rect(128, 52, 46, 18, FREE, 2) + sep(190) + rect(206, 82, 46, 18, FULL, 2) + rect(206, 24, 46, 18, FREE, 2), 49);

  /* learning part 2 */
  var figUp = centred(wig(48, 64, ORANGE, 1) + rect(98, 82, 60, 18, FULL, 2) + rect(98, 28, 60, 18, FREE, 2) + up(128, 80, 50, BL) + e(128, 37), 97);
  var figDown = centred(rect(50, 82, 60, 18, FULL, 2) + rect(50, 28, 60, 18, FREE, 2) + down(80, 48, 79, BL) + e(80, 37) + wig(118, 64, ORANGE, 1), 96);
  var figColour = centred(rect(50, 82, 40, 18, FULL, 2) + rect(50, 46, 40, 18, FREE, 2) + led(116, 60, '#f87171') + sep(146) + rect(162, 82, 40, 18, FULL, 2) + rect(162, 24, 40, 18, FREE, 2) + led(228, 60, '#60a5fa'), 54);

  /* in real life */
  function grid(x, c) { var s = '', i, j; for (i = 0; i < 3; i += 1) for (j = 0; j < 3; j += 1) s += ball(x + i * 26, 38 + j * 26, 8, i === 1 && j === 1 ? c : '#cbd5e1'); return s; }
  var figDope = centred(grid(60, '#f97316') + sep(138) + big(166, 76, 'n', BL, 36) + sep(194) + big(222, 76, 'p', RD, 36), 58);
  var figWhite = centred(led(68, 60, '#60a5fa') + sep(96) + shape('M112,44 Q136,26 160,44 V84 Q136,102 112,84 Z', '#fde047') + sep(176) + ball(222, 64, 18, '#fff') + path('M222,38 V30 M222,90 V98 M196,64 H190 M248,64 H254', ORANGE, 4), 46);

  /* questions */
  var figC1 = card(rect(50, 40, 48, 48, '#94a3b8', 4) + path('M58,30 V38 M74,30 V38 M90,30 V38 M58,90 V98 M74,90 V98 M90,90 V98', INK, 4) + sep(114) + path('M134,98 Q122,78 138,58 Q142,74 150,66 Q152,48 146,32 Q172,54 166,82 Q162,98 150,98 Z', ORANGE, 5) + sep(184) + big(334, 84, '?', RED, 54), 126);
  var gem = shape('M150,44 H198 L210,60 L174,100 L138,60 Z', '#e0f2fe') + path('M138,60 H210 M160,60 L174,98 L188,60', INK, 3);
  var figC2 = card(wig(50, 64, RD, 1) + sep(112) + gem + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(led(74, 60, '#60a5fa') + sep(106) + led(142, 60, '#f1f5f9') + sep(174) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rect(50, 40, 48, 48, '#94a3b8', 4) + path('M58,30 V38 M74,30 V38 M90,30 V38 M58,90 V98 M74,90 V98 M90,90 V98', INK, 4) + sep(114) + rect(134, 82, 46, 18, FULL, 2) + rect(134, 24, 46, 18, FREE, 2) + sep(196) + big(334, 84, '?', RED, 54), 126);
  function bulb(x) { return ball(x, 56, 22, '#fef9c3') + rect(x - 10, 78, 20, 18, '#94a3b8', 2) + path('M' + (x - 9) + ',60 L' + (x - 4) + ',50 L' + (x + 1) + ',60 L' + (x + 7) + ',50', ORANGE, 4); }
  var figP3 = card(bulb(74) + sep(112) + led(146, 60, '#fef9c3') + sep(178) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rect(50, 82, 60, 18, FULL, 2) + rect(50, 34, 60, 18, FREE, 2) + sep(126) + big(166, 76, 'λ', BL, 40) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bulb(74) + sep(112) + led(146, 60, '#fef9c3') + sep(178) + ball(210, 64, 18, '#fff') + path('M210,52 V64 H219', INK, 4) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(rect(52, 28, 42, 72, '#dbeafe', 6) + sep(112) + '<circle cx="146" cy="64" r="15" fill="#fef9c3" stroke="' + INK + '" stroke-width="4"/><circle cx="186" cy="64" r="15" fill="#fef9c3" stroke="' + INK + '" stroke-width="4"/>' + path('M161,64 H171', INK, 4) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M48,98 H84 V72 H120 V46 H156', INK, 5) + sep(172) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(led(68, 60, '#f87171') + led(108, 60, '#4ade80') + sep(138) + rect(156, 38, 62, 44, '#fff', 4) + path('M187,84 V96 M170,97 H204', INK, 4) + sep(236) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(rect(50, 82, 60, 18, FULL, 2) + rect(50, 28, 60, 18, FREE, 2) + down(80, 48, 79, BL) + e(80, 37) + wig(118, 64, ORANGE, 1) + sep(174) + tick(206, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-bands',
    version: 1,
    minutes: 45,
    summary: q('Trong tinh thể, electron ở trong các vùng, giữa hai vùng là khe cấm. Khe quyết định chất dẫn điện hay không và LED màu gì.', 'In a crystal, electrons live in bands with a gap between them. The gap decides whether it conducts and what colour an LED glows.'),
    terms: [q('vùng năng lượng', 'energy band'), q('vùng cấm', 'band gap'), q('bán dẫn', 'semiconductor'), q('đèn LED', 'light-emitting diode')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học nhanh 6 phút', verified: '2026-12-27', title: q('Chuyên đề Vật lí 12: Vùng năng lượng của tinh thể chất rắn', 'Grade 12 special topic: energy bands in solids (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WmOIxBzBTKA' },
      { kind: 'video', lang: 'en', source: 'Veritasium', verified: '2026-12-27', title: q('Vì sao LED xanh dương suýt không làm được (tiếng Anh)', 'Why the blue LED was almost impossible to make'), url: 'https://www.youtube.com/watch?v=AF8d72mA41M' }
    ],
    steps: {
      hook: {
        scenario: q('Đèn LED đỏ và xanh lá có từ lâu. Nhưng gần ba mươi năm liền, không ai làm nổi một cái LED xanh dương cho thật sáng. Ba người làm được thì nhận giải Nobel năm 2014.', 'Red and green LEDs had been around for ages. Yet for some thirty years, no one could make a truly bright blue LED. The three who did won a Nobel Prize in 2014.'),
        prompt: q('Vì sao màu xanh dương khó vậy?', 'Why was blue so hard?'),
        figure: { svg: figHook, alt: q('LED đỏ, LED xanh lá, và một LED chưa sáng.', 'A red LED, a green LED and one still dark.') },
        options: [
          { text: q('Mắt người khó thấy màu ấy', 'Our eyes barely see it') },
          { text: q('Phải có tinh thể với khe thật rộng', 'It needs a crystal with a wide gap') },
          { text: q('Nhựa màu xanh rất đắt', 'Blue plastic costs too much') }
        ],
        answer: 2,
        reveal: q('Màu của LED không do vỏ. Electron rơi qua một cái khe trong tinh thể và nhả ra photon. Photon xanh dương mạnh hơn photon đỏ, nên cần khe rộng hơn. Tinh thể có khe ấy, gallium nitride, rất khó nuôi cho sạch và đều. Phải mất nhiều năm mới nuôi được.', 'The case does not set the colour. An electron falls across a gap in the crystal and lets go a photon. Blue photons are stronger than red, so the gap must be wider. The crystal with that gap, gallium nitride, is very hard to grow pure and even. It took years.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-bands/gap-lab',
        tasks: [
          { id: 'p12bd-t1', auto: true, text: q('Mở Dẫn hay không dẫn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it conduct. Get 4 cases right on the first guess.') },
          { id: 'p12bd-t2', auto: true, text: q('Mở LED sáng màu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What colour is the LED. Get 4 cases right on the first guess.') },
          { id: 'p12bd-t3', auto: false, text: q('Đếm xem trong nhà có bao nhiêu đèn LED nhỏ báo hiệu, mỗi cái màu gì. Làm xong thì đánh dấu.', 'Count the small LED signal lights at home. What colours are they? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ bậc thành vùng', 'From steps to bands'), items: [
              { svg: figLevels, alt: q('Vài mức rời, rồi rất nhiều mức sát nhau.', 'A few levels, then a crowd of them.'), text: q('Một nguyên tử có vài **mức** rời nhau. Hàng tỉ nguyên tử xếp thành tinh thể thì các mức sát lại thành **vùng**.', 'One atom has a few separate **levels**. With billions in a crystal, levels crowd into **bands**.') },
              { svg: figGap, alt: q('Vùng dưới đầy, vùng trên trống, giữa là khe.', 'A full band, an empty band, a gap between.'), text: q('Dưới là **vùng hoá trị**, đầy electron. Trên là **vùng dẫn**. Ở giữa là **vùng cấm**, gọi nôm na là **khe**.', 'Below: the **valence band**, full. Above: the **conduction band**. Between them: the **band gap**.') },
              { svg: figThree, alt: q('Chồng nhau, khe hẹp, khe rộng.', 'Overlapping, narrow gap, wide gap.'), text: q('**Kim loại**: hai vùng chồng nhau. **Bán dẫn**: khe **hẹp**. **Cách điện**: khe **rộng**.', '**Metals**: the bands overlap. **Semiconductors**: a **narrow** gap. **Insulators**: a **wide** one.') }
          ] },
          { type: 'check', question: mc('p12bd-c1', 'explain',
            q('Dây đồng nóng lên thì dẫn điện kém đi. Silicon nóng lên lại dẫn tốt hơn hẳn. Vì sao silicon ngược đời vậy?', 'Hot copper conducts worse. Hot silicon conducts far better. Why is silicon the odd one?'),
            [
              [q('Silicon nóng thì chảy ra thành kim loại lỏng', 'Hot silicon melts and turns into liquid metal'), q('Nó chảy ở hơn 1400 °C. Chip điện thoại nóng cỡ đó chưa?', 'It melts above 1400 °C. Is a phone chip that hot?')],
              [q('Nhiệt đẩy thêm nhiều electron qua khe', 'Heat lifts many more electrons over the gap'), q('Đồng thì electron tự do vốn đã đủ, nóng chỉ thêm va chạm.', 'Copper already has all it needs; heat just adds collisions.'), true],
              [q('Silicon nóng thì các nguyên tử đứng yên', 'In hot silicon the atoms stand still'), q('Nóng lên thì nguyên tử rung mạnh hay yếu?', 'Do atoms shake more or less when hot?')],
              [q('Đồng nóng lên bị mất hết electron', 'Hot copper loses all of its electrons'), q('Electron của dây đồng đi đâu được?', 'Where would they go?')]
            ],
            q('Chip nóng thì dẫn nhiều, dẫn nhiều lại càng nóng. Vì vậy máy tính phải có quạt, và điện thoại quá nóng thì tự tắt.', 'A hot chip conducts more, which heats it further. So computers need fans, and an overheated phone shuts itself down.'),
            { svg: figC1, alt: q('Con chip và ngọn lửa.', 'A chip and a flame.') }) },
          { type: 'chain', title: q('Nhảy lên, rơi xuống', 'Up and down'), items: [
              { svg: figUp, alt: q('Photon tới, electron nhảy lên.', 'A photon comes, an electron jumps up.'), text: q('Electron nhận **đủ** năng lượng một lần thì **nhảy lên** vùng dẫn. **Pin mặt trời** và **quang trở** chạy nhờ vậy.', 'Given **enough** energy at once, an electron **jumps up**. **Solar cells** and **light sensors** rely on this.') },
              { svg: figDown, alt: q('Electron rơi xuống, photon bay ra.', 'An electron falls, a photon flies out.'), text: q('Electron **rơi xuống** thì nhả ra **một photon**, mang năng lượng cỡ **bề rộng khe**. Đó là **LED**.', 'When it **falls back** it gives out **one photon** with about the **energy of the gap**. That is an **LED**.') },
              { svg: figColour, alt: q('Khe hẹp ra đỏ, khe rộng ra xanh.', 'A narrow gap gives red, a wide one blue.'), text: q('Khe **hẹp** ra ánh **đỏ**, khe **rộng hơn** ra **xanh dương**. Chọn tinh thể là chọn màu.', 'A **narrow** gap gives **red**, a **wider** one **blue**. Choosing the crystal is choosing the colour.') }
          ] },
          { type: 'check', question: mc('p12bd-c2', 'predict',
            q('Kim cương có khe rộng 5,5 eV. Photon ánh sáng đỏ chỉ mang 1,9 eV. Rọi đèn đỏ vào viên kim cương sạch thì sao?', 'Diamond has a wide gap of 5.5 eV. A red photon carries just 1.9 eV. What if you shine red light at a clean diamond?'),
            [
              [q('Electron bật lên, kim cương dẫn điện', 'Electrons leap up and the diamond conducts'), q('1,9 có đủ để qua khe 5,5 không?', 'Is 1.9 enough to cross 5.5?')],
              [q('Kim cương nuốt hết ánh sáng đỏ ấy nên trông đen thui', 'It swallows up all the red light and so looks black'), q('Muốn nuốt photon thì electron phải có chỗ để nhảy tới.', 'To swallow a photon, an electron needs somewhere to jump to.')],
              [q('Ánh sáng đi xuyên qua, viên kim cương trong suốt', 'The light passes through; the diamond is clear'), q('Photon quá yếu, không electron nào nhận được.', 'The photon is too weak for any electron to take.'), true],
              [q('Kim cương vỡ ra thành than chì', 'The diamond breaks up into graphite'), q('Một photon đỏ có phá nổi liên kết ấy không?', 'Could a red photon break those bonds?')]
            ],
            q('Thuỷ tinh cửa sổ cũng trong vì lẽ đó. Còn silicon khe hẹp, nuốt hết ánh sáng thấy được, nên trông xám đen.', 'Window glass is clear for the same reason. Silicon, with its narrow gap, takes in all visible light and looks dark grey.'),
            { svg: figC2, alt: q('Tia đỏ và viên kim cương.', 'A red ray and a diamond.') }) },
          { type: 'chain', title: q('Tinh thể quanh ta', 'Crystals around us'), items: [
              { svg: figDope, alt: q('Một nguyên tử lạ trong tinh thể, loại n và p.', 'One odd atom in a crystal; n-type, p-type.'), text: q('**Pha tạp**: thêm **chút xíu** nguyên tử lạ, dẫn điện tốt hơn hàng nghìn lần. **Loại n** ghép **loại p** thành **diode**.', '**Doping**: a **pinch** of foreign atoms makes it conduct thousands of times better. **n** joined to **p** is a **diode**.') },
              { svg: figWhite, alt: q('LED xanh, bột vàng, ra ánh trắng.', 'A blue LED, yellow powder, white light.'), text: q('**LED trắng**: lõi **xanh dương** rọi vào **bột phát quang** màu vàng. Hai màu trộn lại, mắt thấy **trắng**.', '**White LED**: a **blue** core shines on a yellow **phosphor**. The two mix and the eye sees **white**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ mỗi vùng là một ô phẳng. Thật ra vùng cong queo, và silicon vì vậy phát sáng rất kém.', 'Here each band is a flat box. Real bands are curved, which is why silicon itself glows so poorly.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: khe rộng cỡ nào, và photon mạnh cỡ nào?', 'Ask: how wide is the gap, and how strong the photon?') },
        keyPoints: [
          { svg: figThree, alt: q('Khe hẹp là bán dẫn.', 'A narrow gap: semiconductor.'), text: q('Không khe là kim loại, khe rộng là cách điện.', 'No gap: metal. Wide gap: insulator.') },
          { svg: figDown, alt: q('Rơi qua khe thì ra photon.', 'Falling over the gap gives a photon.'), text: q('Đó là đèn LED.', 'That is an LED.') },
          { svg: figColour, alt: q('Khe rộng hơn, màu ngả xanh.', 'Wider gap, bluer light.'), text: q('Vì photon xanh mạnh hơn.', 'Because blue photons are stronger.') }
        ],
        links: [
          { lesson: 'p12-quantum', note: q('Bài ấy cho biết electron ở các mức và nhận trọn từng photon. Bài này xếp hàng tỉ nguyên tử lại, mức thành vùng.', 'That lesson gave levels and one photon at a time. Here billions of atoms line up and levels become bands.') },
          { lesson: 'p12-rectifier', note: q('Diode trong mạch chỉnh lưu chính là loại n ghép loại p. LED cũng là diode, chỉ khác là khi dẫn thì phát sáng.', 'The rectifier’s diode is n-type joined to p-type. An LED is a diode too, one that glows as it conducts.') }
        ]
      },
      practice: {
        questions: [
          mc('p12bd-p1', 'find-error',
            q('Một bạn viết: “LED xanh dương chỉ là LED trắng bọc nhựa màu xanh.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “A blue LED is just a white LED in blue plastic.” Where is the slip?'),
            [
              [q('Nhựa màu xanh không cho tia nào đi qua', 'Blue plastic lets no light through at all'), q('Kính màu xanh có nhìn xuyên được không?', 'Can you see through blue glass?')],
              [q('LED trắng thì không có vỏ nhựa nào cả', 'White LEDs have no plastic case at all'), q('Con thử nhìn một bóng LED nhỏ xem.', 'Have a look at a small LED.')],
              [q('Trên đời không có LED xanh dương', 'There is no such thing as a blue LED'), q('Đèn báo trên ổ cắm Wi-Fi màu gì?', 'What colour are the lights on a router?')],
              [q('Màu do tinh thể bên trong, vỏ trong vẫn xanh', 'The crystal sets the colour; a clear case still glows blue'), q('Đổi vỏ không đổi được độ rộng của khe.', 'A new case cannot change the width of the gap.'), true]
            ],
            q('Sự thật còn ngược lại: phần lớn bóng LED trắng có lõi là LED xanh dương.', 'The truth is the other way round: most white LED bulbs have a blue LED at their core.'),
            { svg: figP1, alt: q('LED xanh và LED vỏ trong.', 'A blue LED and a clear one.') }),
          mc('p12bd-p2', 'what-if',
            q('Nếu khe của silicon rộng như khe của thuỷ tinh thì thế giới khác đi thế nào?', 'What if silicon had a gap as wide as that of glass?'),
            [
              [q('Máy tính chạy nhanh hơn nhiều lần', 'Computers would be many times faster'), q('Electron có qua khe dễ hơn không?', 'Would electrons cross more easily?')],
              [q('Không có gì khác, silicon vẫn là silicon', 'No change; silicon is silicon'), q('Vì sao người ta chọn silicon làm chip?', 'Why was silicon chosen for chips?')],
              [q('Không có chip, pin mặt trời silicon cũng không ra điện', 'No silicon chips, and silicon solar panels would give no power'), q('Ánh nắng không đủ sức đẩy electron qua khe rộng như vậy.', 'Sunlight could not lift electrons over such a gap.'), true],
              [q('Bãi biển sẽ dẫn điện', 'Beaches would conduct electricity'), q('Cát là hợp chất của silicon, khe của cát rộng hay hẹp?', 'Sand is a silicon compound. Is its gap wide or narrow?')]
            ],
            q('Khe vừa phải mới quý: đủ hẹp để bật lên được, đủ rộng để tắt đi được.', 'A middling gap is the treasure: narrow enough to switch on, wide enough to switch off.'),
            { svg: figP2, alt: q('Con chip và khe rộng.', 'A chip and a wide gap.') }),
          mc('p12bd-p3', 'explain',
            q('Bóng dây tóc bật một lúc là nóng bỏng tay. Bóng LED sáng bằng nó mà chỉ ấm. Vì sao?', 'A filament bulb soon gets hot enough to burn you. An LED bulb just as bright is merely warm. Why?'),
            [
              [q('Vì LED được bọc nhựa cách nhiệt nên nhiệt bị nhốt hết ở trong', 'Because LEDs are wrapped in plastic that traps all the heat inside'), q('Nhiệt bị nhốt thì sau một giờ bên trong thế nào?', 'What would it be like inside after an hour?')],
              [q('Vì trong LED electron qua khe là phát thẳng ra ánh sáng', 'Because in an LED, electrons crossing the gap give light directly'), q('Dây tóc phải nung rất nóng mới sáng, phần lớn thành nhiệt.', 'A filament must be white-hot to glow, and most becomes heat.'), true],
              [q('Vì LED dùng ánh sáng lạnh lấy từ không khí', 'Because LEDs use cold light from the air'), q('Rút phích ra thì LED còn sáng không?', 'Does it glow when unplugged?')],
              [q('Vì LED chớp tắt chậm nên nó có đủ thời gian để nguội lại', 'Because LEDs blink slowly and so have time to cool down again'), q('Con có thấy bóng LED chớp từng nhịp không?', 'Do you see an LED bulb pulsing?')]
            ],
            q('LED vẫn có phần nóng ở đế, nên bóng tốt có cánh tản nhiệt. Bóng bị bít kín thì mau hỏng.', 'LEDs still warm up at the base, so good ones have cooling fins. Sealed in, they die early.'),
            { svg: figP3, alt: q('Bóng dây tóc và LED.', 'A filament bulb and an LED.') }),
          {
            id: 'p12bd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lấy 1240 chia cho khe (eV) thì ra bước sóng (nm). Tinh thể có khe 2 eV phát sáng ở bước sóng bao nhiêu nm?', 'Divide 1240 by the gap in eV to get the wavelength in nm. A crystal has a 2 eV gap. What wavelength does it emit, in nm?'),
            figure: { svg: figP4, alt: q('Khe năng lượng và chữ lambda.', 'An energy gap and the letter lambda.') },
            answer: 620, tolerance: 0, unit: q('nm', 'nm'),
            commonErrors: [
              { value: 2480, feedback: q('Con nhân rồi. Khe rộng hơn thì bước sóng dài hay ngắn?', 'You multiplied. Does a wider gap mean longer or shorter waves?') },
              { value: 1238, feedback: q('Con trừ. Đề bảo làm phép gì?', 'You subtracted. Which operation does it say?') }
            ],
            wrongFeedback: q('Lấy 1240 chia cho 2.', 'Divide 1240 by 2.'),
            hint: q('1240 : 2.', '1240 : 2.'),
            explain: q('1240 : 2 = 620 nm, màu đỏ cam. Khe rộng gấp đôi thì bước sóng còn một nửa, lọt sang tử ngoại.', '1240 : 2 = 620 nm, an orange-red. Double the gap and the wave halves, into the ultraviolet.')
          },
          {
            id: 'p12bd-p5', type: 'order', kind: 'predict',
            prompt: q('Từ nắng tới bóng đèn trong nhà dùng pin mặt trời. Xếp theo thứ tự nào?', 'From sunshine to a lamp in a solar-powered house. What is the order?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Photon chiếu vào tinh thể silicon', 'A photon hits the silicon crystal') },
              { text: q('Electron nhảy qua khe', 'An electron jumps the gap') },
              { text: q('Electron chạy ra dây dẫn', 'The electron flows out along a wire') },
              { text: q('Bóng đèn LED phát ra photon', 'The LED lamp gives out photons') }
            ],
            wrongFeedback: q('Cái gì đánh thức electron?', 'What wakes the electron?'),
            hint: q('Photon, nhảy, chạy, sáng.', 'Photon, jump, flow, glow.'),
            explain: q('Đầu và cuối đều là photon. Pin mặt trời và LED là cùng một ý, chạy hai chiều ngược nhau.', 'It begins and ends with photons. Solar cells and LEDs are one idea run in opposite directions.')
          },
          mc('p12bd-p6', 'compute',
            q('Bóng LED 9 W sáng bằng bóng dây tóc 60 W. Mỗi ngày bật 10 giờ thì tiết kiệm được bao nhiêu?', 'A 9 W LED is as bright as a 60 W filament bulb. Used 10 hours a day, how much is saved?'),
            [
              [q('510 Wh', '510 Wh'), q('(60 − 9) × 10 = 510 (Wh).', '(60 − 9) × 10 = 510 (Wh).'), true],
              [q('600 Wh', '600 Wh'), q('LED có tốn điện không?', 'Does the LED use no power?')],
              [q('690 Wh', '690 Wh'), q('Tiết kiệm là lấy hai bên cộng hay trừ?', 'To find a saving, do you add or subtract?')],
              [q('51 Wh', '51 Wh'), q('Đó mới là một giờ.', 'That is just one hour.')]
            ],
            q('Chừng nửa số điện mỗi ngày cho một bóng. Cả nhà mười bóng thì hai ngày được hơn 10 số.', 'About half a unit a day for one bulb. With ten bulbs that is over 10 units in two days.'),
            { svg: figP6, alt: q('Hai loại bóng và đồng hồ.', 'Two kinds of bulb and a clock.') })
        ]
      },
      apply: {
        intro: q('Quảng cáo kính lọc, cầu thang trong nhà, và một giải Nobel.', 'An advert for glasses, the stairs at home, and a Nobel Prize.'),
        questions: [
          mc('p12bd-a1', 'real-world',
            q('Quảng cáo: “Màn hình LED phát ánh sáng xanh làm mù mắt! Mua kính lọc ngay!” Mẹ định mua cho cả nhà. Con nói gì?', 'An advert: “Blue light from LED screens will blind you! Buy our glasses now!” Mum is about to order for all of you. What do you say?'),
            [
              [q('Khoan mua, bớt giờ nhìn màn hình và cho mắt nghỉ thì có ích hơn', 'Hold on: less screen time and rests for our eyes will do more good'), q('Mỏi mắt phần lớn do nhìn gần lâu và ít chớp.', 'Tired eyes mostly come from long close work and too little blinking.'), true],
              [q('Mua liền loại đắt nhất, đeo vào rồi thì muốn xem bao lâu cũng được', 'Buy the dearest pair at once; with those on we can watch as long as we like'), q('Đeo kính vào thì mắt có hết nhìn gần không?', 'Do glasses stop it being close work?')],
              [q('Đập hết màn hình LED trong nhà', 'Smash every LED screen in the house'), q('Còn cách nào nhẹ hơn không?', 'Is there no gentler way?')],
              [q('Nhìn thẳng vào đèn UV cho mắt quen dần với ánh sáng mạnh', 'Stare at a UV lamp to get your eyes used to strong light'), q('Tử ngoại làm gì với mắt?', 'What does ultraviolet do to eyes?')]
            ],
            q('Cứ 20 phút nhìn gần thì nhìn ra xa một lúc, ra ngoài trời mỗi ngày, tối bớt màn hình cho dễ ngủ. Nhìn mờ, đau mắt thì đi khám.', 'After each 20 minutes of close work look far away for a while, go outdoors daily, and cut screens at night to sleep well. Blurred sight or eye pain needs a doctor.'),
            { svg: figA1, alt: q('Điện thoại và cặp kính.', 'A phone and a pair of glasses.') }),
          mc('p12bd-a2', 'connect',
            q('Lên cầu thang, con nhấc chân đủ cao thì đứng được lên bậc trên. Nhấc nửa bậc, chân lại rơi về chỗ cũ. Giống ý nào?', 'On the stairs, lift your foot high enough and you stand on the next step. Lift it halfway and it drops back. Which idea is that like?'),
            [
              [q('Pha tạp cho dẫn tốt hơn', 'Doping to conduct better'), q('Có ai thêm gì vào cầu thang không?', 'Is anything added to the stairs?')],
              [q('Bột vàng làm ra ánh trắng', 'Yellow powder making white'), q('Ở đây có trộn màu không?', 'Is any colour mixed here?')],
              [q('Kim loại có vùng chồng nhau', 'Metals with overlapping bands'), q('Hai bậc thang có dính vào nhau không?', 'Do the two steps overlap?')],
              [q('Photon yếu không đưa electron qua khe', 'A weak photon cannot lift an electron'), q('Không có chỗ đứng ở lưng chừng.', 'There is nowhere to stand halfway.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con nhấc chân hai lần thì cộng sức được. Electron thường chỉ nhận một photon một lần, không để dành.', 'The picture breaks at one point: you can add up two pushes. An electron normally takes one photon at a time and cannot save up.'),
            { svg: figA2, alt: q('Bậc cầu thang.', 'A flight of steps.') }),
          {
            id: 'p12bd-a3', type: 'open', kind: 'explain',
            prompt: q('Anh họ nói: “Có LED đỏ với LED xanh lá là đủ làm ti vi màu rồi. Trao giải Nobel cho LED xanh dương làm gì?” Con nói sao?', 'Your cousin says: “Red and green LEDs are enough for a colour TV. Why give a Nobel Prize for blue?” What do you say?'),
            figure: { svg: figA3, alt: q('LED đỏ, LED xanh lá, màn hình.', 'A red LED, a green LED, a screen.') },
            points: [
              q('Đỏ cộng xanh lá chỉ ra vàng, không ra trắng.', 'Red plus green gives yellow, not white.'),
              q('Cần đủ ba màu mới ghép ra mọi màu.', 'All three are needed to build every colour.'),
              q('Có xanh dương mới có đèn LED trắng tiết kiệm điện.', 'Blue made white, power-saving LED lamps possible.')
            ],
            model: q('Con nói anh ơi, đỏ với xanh lá trộn lại chỉ ra vàng. Muốn có màu trắng, màu tím, màu trời thì phải thêm xanh dương. Nhờ có LED xanh dương người ta mới làm được bóng LED trắng, ít tốn điện, thắp được cả ở nơi chỉ có tấm pin mặt trời nhỏ.', 'I would say red and green light mix to yellow at best. For white, purple or sky blue you need blue as well. Blue LEDs made white LED bulbs possible. They use little power and can light homes that have just a small solar panel.'),
            explain: q('Nhìn thật gần màn hình qua một giọt nước nhỏ, con sẽ thấy ba chấm đỏ, xanh lá, xanh dương. Lau khô ngay sau đó.', 'Look at a screen through a tiny drop of water and you can see red, green and blue dots. Wipe it dry straight after.')
          }
        ],
        mission: q('Trong phòng tối, bấm điều khiển ti vi trước camera điện thoại: có thấy đốm sáng không? Thử cả camera trước và sau. Đừng làm vậy với đèn laser hay đèn UV.', 'In a dark room, press a TV remote in front of a phone camera. Can you see a spot of light? Try the front and the back camera. Never do this with a laser or a UV lamp.')
      },
      review: {
        cards: [
          { id: 'p12bd-r1', front: q('Vùng cấm là gì?', 'What is the band gap?'), back: q('Khoảng năng lượng giữa vùng hoá trị và vùng dẫn, electron không ở được.', 'The energy range between valence and conduction bands, where no electron can be.') },
          { id: 'p12bd-r2', front: q('Bán dẫn khác cách điện ở đâu?', 'How do semiconductors differ from insulators?'), back: q('Vùng cấm của bán dẫn hẹp hơn nhiều.', 'Their band gap is much narrower.') },
          { id: 'p12bd-r3', front: q('LED phát sáng nhờ đâu?', 'What makes an LED glow?'), back: q('Electron rơi qua vùng cấm và nhả photon.', 'Electrons fall across the gap and give out photons.') },
          { id: 'p12bd-r4', front: q('Vì sao LED xanh dương cần khe rộng?', 'Why does a blue LED need a wide gap?'), back: q('Photon xanh dương mang nhiều năng lượng hơn photon đỏ.', 'Blue photons carry more energy than red ones.') },
          { id: 'p12bd-r5', front: q('Bóng LED trắng làm từ gì?', 'What is a white LED made of?'), back: q('LED xanh dương phủ bột phát quang màu vàng.', 'A blue LED under a yellow phosphor.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
