/* Lesson: p12-em-waves — Điện từ trường, sóng điện từ, thang sóng (Vật lí 12, Chương III, Bài 19). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-em-waves/wave-lab'].model, D = M.draw;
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
  function sine(x, y, w, h, n, c) { var s = 'M' + x + ',' + y, i, k = w / (n * 2); for (i = 0; i < n * 2; i += 1) s += ' Q' + (x + (i + 0.5) * k) + ',' + (y + (i % 2 ? 2 : -2) * h) + ' ' + (x + (i + 1) * k) + ',' + y; return path(s, c || '#7c3aed', 5); }
  function phone(x, y) { return tile(x - 18, y - 34, 36, 68, '#1e293b') + tile(x - 12, y - 26, 24, 46, '#93c5fd'); }
  function mast(x, y) { return path('M' + x + ',' + (y - 24) + ' L' + (x - 18) + ',' + (y + 44) + ' M' + x + ',' + (y - 24) + ' L' + (x + 18) + ',' + (y + 44) + ' M' + (x - 11) + ',' + (y + 16) + ' H' + (x + 11), INK, 5) + path('M' + (x + 14) + ',' + (y - 38) + ' Q' + (x + 24) + ',' + (y - 24) + ' ' + (x + 14) + ',' + (y - 10) + ' M' + (x - 14) + ',' + (y - 38) + ' Q' + (x - 24) + ',' + (y - 24) + ' ' + (x - 14) + ',' + (y - 10), RED, 5); }
  function sunny(x, y) { return dot(x, y, 22, '#facc15') + path('M' + x + ',' + (y - 40) + ' V' + (y - 30) + ' M' + x + ',' + (y + 30) + ' V' + (y + 40) + ' M' + (x - 40) + ',' + y + ' H' + (x - 30) + ' M' + (x + 30) + ',' + y + ' H' + (x + 40), '#f59e0b', 5); }
  function oven(x, y) { return tile(x - 52, y - 34, 104, 68, '#e2e8f0') + tile(x - 42, y - 24, 64, 48, '#334155') + dot(x + 37, y - 12, 6, INK) + dot(x + 37, y + 10, 6, INK); }
  function mesh(x, y) { return [-20, -8, 4, 16].map(function (d) { return path('M' + (x + d) + ',' + (y - 22) + ' V' + (y + 22), '#cbd5e1', 2); }).join('') + [-14, 0, 14].map(function (d) { return path('M' + (x - 38) + ',' + (y + d) + ' H' + (x + 20), '#cbd5e1', 2); }).join(''); }
  function sat(x, y) { return tile(x - 11, y - 11, 22, 22, '#cbd5e1') + tile(x - 42, y - 8, 28, 16, '#2563eb') + tile(x + 14, y - 8, 28, 16, '#2563eb'); }

  var figHook = card(phone(52, 62) + go(82, 62, 112, 62, INK) + tile(126, 22, 60, 80, '#cbd5e1') + path('M136,34 L150,52 L140,70 L154,92 M168,32 L160,58 L176,78', '#94a3b8', 3) + mast(228, 62) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1: with E up and the wave going right, B points towards the viewer (drawn down-left) */
  var figPair = card(big(58, 74, 'B', '#2563eb', 40) + go(92, 46, 152, 46, INK) + go(152, 82, 92, 82, INK) + big(186, 74, 'E', RED, 40) + sep(226) + sine(250, 62, 126, 24, 3), 124);
  var figVacuum = card(sunny(56, 62) + sine(110, 62, 170, 14, 5, '#f59e0b') + dot(330, 62, 26, '#38bdf8') + '<path d="M314,52 L330,46 L340,58 L326,70 Z" fill="#22c55e"/>', 124);
  var figAxes = card(go(60, 78, 176, 78, INK) + go(60, 78, 60, 18, RED) + go(60, 78, 28, 108, BLUE) + big(92, 36, 'E', RED, 28) + big(76, 112, 'B', BLUE, 28) + big(196, 88, 'c', INK, 28) + sep(228) + sine(250, 62, 126, 28, 2, RED), 126);

  /* learning part 2 */
  var figLambda = card(sine(20, 74, 160, 22, 2) + go(60, 22, 100, 22, INK) + go(60, 22, 20, 22, INK) + big(130, 32, 'λ', INK, 30) + sep(200) + big(300, 76, 'λ = c/f', INK, 40), 126);
  var figSpectrum = card(sine(18, 52, 96, 24, 1) + sine(120, 52, 96, 24, 3) + sine(222, 52, 96, 24, 8) + sine(322, 52, 60, 24, 10) + go(24, 104, 376, 104, INK), 126);
  var figMetal = card(tile(176, 14, 12, 96, '#94a3b8') + go(60, 22, 164, 56, RED) + go(164, 66, 60, 100, RED) + sep(222) + tile(300, 14, 12, 96, '#bae6fd') + go(240, 62, 292, 62, RED) + go(322, 62, 376, 62, RED), 124);

  /* learning part 3 */
  var figRadio = card(mast(50, 62) + sine(92, 62, 90, 14, 3) + phone(216, 62) + sep(254) + sat(328, 38) + path('M328,62 V104', RED, 5), 124);
  var figOven = card(oven(74, 62) + sep(150) + sunny(204, 62) + sep(262) + tile(296, 20, 72, 84, '#0f172a') + path('M332,30 V94 M310,42 H354 M308,58 H356 M308,74 H356', '#e2e8f0', 5), 124);

  /* questions */
  var figC1 = card(dot(56, 62, 24, '#475569') + sine(100, 62, 100, 12, 4, '#f59e0b') + kid(238, 40, 1) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(kid(52, 40, 1) + kid(212, 40, 1) + path('M20,102 H246', '#94a3b8', 6) + sine(82, 46, 100, 12, 4) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(path('M30,58 Q62,26 94,58 M44,74 Q62,56 80,74', BLUE, 7) + dot(62, 90, 7, BLUE) + sep(118) + tile(142, 20, 72, 84, '#0f172a') + path('M178,30 V94 M156,42 H200 M154,58 H202 M154,74 H202', '#e2e8f0', 5) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(oven(84, 62) + mesh(84, 62) + sep(158) + tile(182, 36, 72, 52, '#cbd5e1') + path('M194,48 H242 M194,62 H242 M194,76 H242 M206,42 V82 M218,42 V82 M230,42 V82', '#475569', 2) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(24, 50, 60, 24, '#1e293b') + go(92, 54, 196, 30, RED) + tile(206, 12, 12, 98, '#d6d3d1') + go(196, 40, 150, 84, RED) + tile(100, 92, 74, 14, '#334155') + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(sat(130, 28) + go(36, 98, 108, 48, RED) + go(152, 48, 224, 98, RED) + path('M14,112 H246', '#22c55e', 6) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(mast(56, 62) + sine(110, 62, 140, 26, 1) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(sunny(54, 50) + dot(108, 58, 18, '#cbd5e1') + dot(132, 48, 22, '#cbd5e1') + dot(158, 60, 18, '#cbd5e1') + kid(220, 40, 1) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(kid(52, 40, 1) + kid(212, 40, 1) + go(82, 46, 180, 46, RED) + go(180, 78, 82, 78, BLUE) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(phone(60, 62) + go(140, 62, 90, 62, INK) + dot(176, 62, 24, '#facc15') + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(sine(20, 62, 170, 26, 2) + sep(210) + big(306, 76, 'λ = c/f', INK, 40), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-em-waves',
    version: 1,
    minutes: 45,
    summary: q('Điện trường và từ trường đổi qua đổi lại thì rủ nhau bay đi, thành sóng. Đài, wifi, màu đỏ, tia X đều là một họ sóng ấy.', 'When electric and magnetic fields keep changing, they set off together as a wave. Radio, wifi, the colour red and X-rays all belong to that one family.'),
    terms: [q('sóng điện từ', 'electromagnetic wave'), q('bước sóng', 'wavelength'), q('thang sóng điện từ', 'electromagnetic spectrum')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 19: Điện từ trường, sóng điện từ', 'Grade 12 physics: electromagnetic waves (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4t0Xg-URzus' },
      { kind: 'video', lang: 'en', source: 'Physics Made Easy', verified: '2026-12-27', title: q('Sóng điện từ (tiếng Anh)', 'Electromagnetic Waves'), url: 'https://www.youtube.com/watch?v=hk63uUhkZH4' }
    ],
    steps: {
      hook: {
        scenario: q('Con bọc kín điện thoại của mẹ trong mấy lớp giấy bạc rồi lấy máy khác gọi vào. Tổng đài báo “thuê bao không liên lạc được”, dù máy vẫn mở và đầy pin.', 'You wrap Mum’s phone tightly in a few layers of foil and call it from another phone. You hear “the number cannot be reached”, though it is on and fully charged.'),
        prompt: q('Giấy bạc đã làm gì?', 'What did the foil do?'),
        figure: { svg: figHook, alt: q('Điện thoại, giấy bạc và cột phát sóng.', 'A phone, foil and a mast.') },
        options: [
          { text: q('Hút hết pin của máy', 'It drained the battery') },
          { text: q('Chặn sóng tới máy', 'It stopped the waves') },
          { text: q('Làm máy bị ngạt khí', 'It cut off the phone’s air') }
        ],
        answer: 2,
        reveal: q('Điện thoại nói chuyện với cột phát bằng sóng điện từ. Sóng tới lớp kim loại thì làm electron trong đó chạy, và sóng bị hắt ngược ra. Bọc hở một khe, máy có thể đổ chuông lại. Vì vậy trong thang máy bằng thép con hay bị rớt cuộc gọi.', 'A phone talks to its mast with electromagnetic waves. At the metal they set electrons moving and get thrown back. Leave a gap and it may ring again. That is why calls often drop in a steel lift.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-em-waves/wave-lab',
        tasks: [
          { id: 'p12ew-t1', auto: true, text: q('Mở Sóng loại nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind of wave. Get 4 cases right on the first guess.') },
          { id: 'p12ew-t2', auto: true, text: q('Mở Sóng dài bao nhiêu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How long is the wave. Get 4 cases right on the first guess.') },
          { id: 'p12ew-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong phòng con đang có mấy thứ thu hoặc phát sóng điện từ? Nhớ tính cả bóng đèn.', 'Answer for yourself, then tick: how many things in your room send or receive electromagnetic waves? Count the lamp too.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sóng từ đâu ra', 'Where the wave comes from'), items: [
              { svg: figPair, alt: q('B và E sinh ra nhau, rồi một đoạn sóng.', 'B and E make each other, then a stretch of wave.'), text: q('Từ trường đổi thì sinh ra **điện trường**; điện trường đổi thì sinh ra **từ trường**. Hai trường hợp thành **điện từ trường**.', 'A changing magnetic field makes an **electric field**; a changing electric field makes a **magnetic** one. Together: the **electromagnetic field**.') },
              { svg: figVacuum, alt: q('Ánh sáng từ Mặt Trời tới Trái Đất.', 'Light from the Sun to the Earth.'), text: q('Nó lan đi thành **sóng điện từ**, qua được cả **chân không**, với tốc độ **c = 300 000 km/s**.', 'It spreads as an **electromagnetic wave**, even through a **vacuum**, at **c = 300 000 km/s**.') },
              { svg: figAxes, alt: q('Ba mũi tên E, B và hướng truyền vuông góc nhau.', 'Three arrows E, B and direction, all square.'), text: q('Đây là **sóng ngang**: E và B **vuông góc** với nhau, cùng vuông góc với hướng truyền.', 'It is a **transverse wave**: E and B are **square** to each other and to the direction of travel.') }
          ] },
          { type: 'check', question: mc('p12ew-c1', 'predict',
            q('Thử tưởng tượng Mặt Trời bỗng tắt phụt đúng lúc này. Đang giữa trưa, con sẽ thấy gì?', 'Imagine the Sun suddenly went out right now. It is noon. What would you see?'),
            [
              [q('Trời tối sầm ngay lập tức', 'The sky goes black that instant'), q('Ánh sáng đã rời Mặt Trời rồi thì đang ở đâu?', 'Where is the light that has already left the Sun?')],
              [q('Trời vẫn nắng thêm vài phút nữa', 'A few more minutes of sunshine'), q('Ánh sáng cuối cùng mất hơn 8 phút mới tới nơi.', 'The last light takes over 8 minutes to get here.'), true],
              [q('Trời sáng thêm mấy ngày rồi tối', 'Days of light, and then darkness'), q('Ánh sáng đi 300 000 km mỗi giây, có cần tới mấy ngày không?', 'Light covers 300 000 km a second. Does it need days?')],
              [q('Trời tối dần từ chân trời đi lên', 'Dusk rising up from the horizon'), q('Cả bầu trời nhận ánh sáng từ một hay nhiều nguồn?', 'Is the whole sky lit from one source or many?')]
            ],
            q('Nhìn lên trời là nhìn về quá khứ. Có ngôi sao con thấy tối nay mà ánh sáng đã rời nó từ thời vua Hùng.', 'Looking up is looking into the past. Some starlight you see tonight set off thousands of years ago.'),
            { svg: figC1, alt: q('Mặt Trời tắt, tia sáng cuối và bạn nhỏ.', 'A dark Sun, its last light and a child.') }) },
          { type: 'chain', title: q('Một họ, nhiều tên', 'One family, many names'), items: [
              { svg: figLambda, alt: q('Một bước sóng và công thức.', 'One wavelength and the formula.'), text: q('**Bước sóng** bằng tốc độ chia tần số: **λ = c/f**. Tần số càng cao thì sóng càng **ngắn**.', '**Wavelength** is speed over frequency: **λ = c/f**. The higher the frequency, the **shorter** the wave.') },
              { svg: figSpectrum, alt: q('Bốn đoạn sóng ngắn dần.', 'Four stretches of ever shorter wave.'), text: q('**Thang sóng**, dài tới ngắn: vô tuyến, vi sóng, hồng ngoại, ánh sáng, tử ngoại, tia X, tia gamma.', 'The **spectrum**, long to short: radio, microwave, infrared, light, ultraviolet, X-ray, gamma.') },
              { svg: figMetal, alt: q('Sóng dội khỏi kim loại, xuyên qua kính.', 'Waves bounce off metal and cross glass.'), text: q('Sóng điện từ **phản xạ, khúc xạ, giao thoa** như ánh sáng. **Kim loại** hắt sóng vô tuyến trở lại.', 'They **reflect, refract and interfere** as light does. **Metal** throws radio waves back.') }
          ] },
          { type: 'check', question: mc('p12ew-c2', 'explain',
            q('Trên Mặt Trăng không có không khí. Hai phi hành gia hét vào nhau thì không nghe gì, mà nói qua bộ đàm lại nghe rõ. Vì sao?', 'The Moon has no air. Two astronauts shouting hear nothing, yet by radio they hear each other well. Why?'),
            [
              [q('Vì bộ đàm nói to hơn miệng người', 'A radio is much louder than a mouth'), q('Nói to tới mấy thì âm có đi qua chỗ trống được không?', 'However loud, can sound cross empty space?')],
              [q('Vì trọng lực ở đó yếu hơn nhiều', 'Gravity there is very much weaker'), q('Trọng lực có liên quan tới việc nghe không?', 'Has gravity anything to do with hearing?')],
              [q('Vì sóng vô tuyến không cần chất nào', 'Radio needs no material to travel'), q('Điện trường và từ trường tự nối nhau mà đi.', 'The two fields carry each other along.'), true],
              [q('Vì tai người bị đông cứng lại', 'Their ears have frozen quite solid'), q('Bộ áo có giữ ấm cho họ không?', 'Does the suit keep them warm?')]
            ],
            q('Trong mũ, micro đổi âm thành sóng vô tuyến, loa ở mũ bên kia đổi lại thành âm.', 'In the helmet a microphone turns sound into radio, and a speaker in the other helmet turns it back.'),
            { svg: figC2, alt: q('Hai người trên Mặt Trăng và sóng vô tuyến.', 'Two people on the Moon and radio waves.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figRadio, alt: q('Cột phát, điện thoại, vệ tinh.', 'A mast, a phone, a satellite.'), text: q('**Liên lạc**: điện thoại, wifi, truyền hình vệ tinh và GPS đều gửi tin bằng **sóng vô tuyến và vi sóng**.', '**Links**: phones, wifi, satellite TV and GPS all send messages by **radio and microwave**.') },
              { svg: figOven, alt: q('Lò vi sóng, Mặt Trời, phim X-quang.', 'A microwave oven, the Sun, an X-ray film.'), text: q('**Tử ngoại, tia X, gamma** đủ năng lượng làm hại tế bào, nên phải **che chắn** và dùng đúng liều.', '**Ultraviolet, X-rays and gamma** can harm cells, so we **shield** and keep to the right dose.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ranh giới giữa các loại sóng chỉ là quy ước. Trong nước, kính, sóng đi chậm hơn 300 000 km/s.', 'The borders between kinds are just agreed. In water or glass the waves go slower than 300 000 km/s.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Một đoạn sóng và công thức bước sóng.', 'A stretch of wave and its formula.') },
        keyPoints: [
          { svg: figPair, alt: q('B và E nối nhau.', 'B and E in turn.'), text: q('Hai trường biến đổi, sinh ra nhau và lan đi thành sóng.', 'Two changing fields make each other and spread as a wave.') },
          { svg: figVacuum, alt: q('Đi qua chân không.', 'Through a vacuum.'), text: q('Sóng điện từ không cần môi trường, đi 300 000 km/s.', 'They need no material and travel at 300 000 km/s.') },
          { svg: figSpectrum, alt: q('Thang sóng.', 'The spectrum.'), text: q('Cùng một họ, khác nhau ở bước sóng và tần số.', 'One family, told apart by wavelength and frequency.') }
        ],
        links: [
          { lesson: 'p12-induction', note: q('Từ trường đổi thì sinh ra điện.', 'A changing magnetic field makes electricity.') }
        ]
      },
      practice: {
        questions: [
          mc('p12ew-p1', 'find-error',
            q('Trang nói: “Wifi với tia X đều là sóng điện từ, nên ngồi cạnh cục phát wifi cũng hại như bị chụp X-quang.” Trang bỏ qua điều gì?', 'Trang says: “Wifi and X-rays are both electromagnetic waves, so sitting by a router harms you like an X-ray scan.” What is being missed?'),
            [
              [q('Wifi không phải là sóng điện từ', 'Wifi is no electromagnetic wave'), q('Vậy wifi truyền qua phòng bằng gì?', 'Then what carries wifi across a room?')],
              [q('Tia X không có hại chút nào cả', 'X-rays are not harmful at all'), q('Sao người chụp phải đứng sau vách chì?', 'Why does the operator stand behind lead?')],
              [q('Wifi chỉ chạy trong dây điện', 'Wifi just runs inside the wires'), q('Điện thoại con có cắm dây khi dùng wifi không?', 'Is your phone wired up when on wifi?')],
              [q('Tần số hai loại cách nhau cả trăm triệu lần', 'Their frequencies are worlds apart'), q('Tia X mang đủ năng lượng để phá phân tử, wifi thì không.', 'X-rays carry enough energy to break molecules; wifi does not.'), true]
            ],
            q('Cùng họ mà khác tính, giống mèo nhà với hổ. Phải hỏi thêm: tần số bao nhiêu, mạnh cỡ nào?', 'Same family, different natures, like a house cat and a tiger. Also ask: what frequency, and how strong?'),
            { svg: figP1, alt: q('Biểu tượng wifi và tấm phim X-quang.', 'A wifi sign and an X-ray film.') }),
          mc('p12ew-p2', 'what-if',
            q('Cửa lò vi sóng có tấm lưới kim loại lỗ nhỏ li ti. Nếu ai đó gỡ tấm lưới ra, chỉ để lại kính, thì sao?', 'A microwave oven’s door has a metal mesh with tiny holes. What if someone took the mesh out and left just the glass?'),
            [
              [q('Đồ ăn chín nhanh hơn trước nhiều', 'Food would cook very much faster'), q('Lưới đang hắt sóng trở lại hay hút mất sóng?', 'Is the mesh throwing waves back or eating them?')],
              [q('Không có gì khác, lưới để trang trí', 'No change, it is just decoration'), q('Hãng nào lại thêm một thứ vô ích vào mọi cái lò?', 'Would every maker add something useless?')],
              [q('Sóng lọt ra, có thể gây bỏng', 'Waves leak out and could burn you'), q('Sóng dài 12 cm không chui lọt lỗ 1 mm, nhưng xuyên qua kính.', 'A 12 cm wave cannot pass 1 mm holes, but it goes through glass.'), true],
              [q('Đèn trong lò sẽ không sáng nữa', 'The oven’s lamp would not light'), q('Đèn lấy điện từ lưới hay từ ổ cắm?', 'Is the lamp powered by the mesh or the socket?')]
            ],
            q('Ánh sáng có bước sóng nhỏ hơn lỗ rất nhiều nên vẫn lọt qua, con vẫn nhìn thấy đồ ăn. Lò bị méo cửa, thủng lưới thì đừng dùng.', 'Light is far shorter than the holes, so it gets through and you still see the food. Do not use an oven with a bent door or torn mesh.'),
            { svg: figP2, alt: q('Lò vi sóng và tấm lưới ở cửa.', 'A microwave oven and its door mesh.') }),
          mc('p12ew-p3', 'explain',
            q('Con chĩa điều khiển vào bức tường đối diện chứ không chĩa vào tivi. Bấm nút, tivi vẫn đổi kênh. Vì sao?', 'You point the remote at the opposite wall, not at the TV. You press, and the channel still changes. Why?'),
            [
              [q('Vì tia đi xuyên tường rồi vòng lại', 'The beam goes through and loops back'), q('Có gì bẻ cong đường đi của tia thành vòng không?', 'Would anything bend a beam into a loop?')],
              [q('Vì tia hồng ngoại dội từ tường ra', 'Infrared bounces back off the wall'), q('Nó phản xạ như ánh sáng, vì cùng một họ.', 'It reflects as light does, being of the same family.'), true],
              [q('Vì tivi nghe được tiếng bấm nút', 'The TV can hear the button’s click'), q('Bịt đầu điều khiển lại rồi bấm, tivi còn đổi không?', 'Cover the remote’s tip and press: does it still work?')],
              [q('Vì tivi luôn tự đoán ý của con', 'The TV can always guess your wish'), q('Không cầm điều khiển, tivi có đổi kênh không?', 'Without a remote, does the channel change?')]
            ],
            q('Camera điện thoại thường thấy được tia này: chĩa điều khiển vào camera trước rồi bấm, con sẽ thấy đốm sáng.', 'Phone cameras can often see it: point the remote at the front camera and press, and a dot lights up.'),
            { svg: figP3, alt: q('Điều khiển, bức tường và tivi.', 'A remote, a wall and a TV.') }),
          {
            id: 'p12ew-p4', type: 'numeric', kind: 'compute',
            prompt: q('Vệ tinh truyền hình ở độ cao 36 000 km. Tín hiệu bay lên rồi xuống với tốc độ 300 000 km/s. Mất tất cả bao nhiêu mili giây?', 'A TV satellite is 36 000 km up. A signal goes up and back down at 300 000 km/s. How many milliseconds does it take in all?'),
            figure: { svg: figP4, alt: q('Tín hiệu lên vệ tinh rồi xuống.', 'A signal up to a satellite and down.') },
            answer: 240, tolerance: 0, unit: q('ms', 'ms'),
            commonErrors: [
              { value: 120, feedback: q('Con mới tính chiều đi lên. Còn chiều xuống?', 'That is the way up. And the way down?') },
              { value: 24, feedback: q('Con kiểm lại khi đổi giây ra mili giây nhé.', 'Check your change from seconds to milliseconds.') }
            ],
            wrongFeedback: q('Tín hiệu đi quãng đường dài bao nhiêu cả thảy?', 'How far does the signal go altogether?'),
            hint: q('72 000 : 300 000 giây, rồi đổi ra mili giây.', '72 000 : 300 000 seconds, then into milliseconds.'),
            explain: q('72 000 : 300 000 = 0,24 s = 240 ms. Vì vậy phóng viên nối qua vệ tinh thường trả lời chậm một nhịp.', '72 000 : 300 000 = 0.24 s = 240 ms. That is why a reporter on a satellite link answers a beat late.')
          },
          {
            id: 'p12ew-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp bốn sóng này theo bước sóng, từ dài nhất tới ngắn nhất.', 'Put these four waves in order of wavelength, longest first.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Sóng của đài phát thanh', 'A radio station’s waves') },
              { text: q('Sóng hâm đồ ăn trong lò', 'The waves that warm food in an oven') },
              { text: q('Ánh sáng đèn bàn', 'Light from a desk lamp') },
              { text: q('Tia chụp phổi ở bệnh viện', 'Rays for a chest scan in hospital') }
            ],
            wrongFeedback: q('Lỗ lưới 1 mm chặn được sóng nào mà cho sóng nào qua?', 'Which wave do 1 mm holes stop, and which pass?'),
            hint: q('Mét, xentimét, phần triệu mét, cỡ nguyên tử.', 'Metres, centimetres, millionths of a metre, atom size.'),
            explain: q('Bước sóng càng ngắn thì tần số càng cao, và mỗi “gói” sóng càng nhiều năng lượng.', 'The shorter the wave, the higher its frequency and the more energy in each “packet”.')
          },
          mc('p12ew-p6', 'compute',
            q('Đài AM phát ở 750 kHz, tức 750 nghìn dao động mỗi giây. Trong một giây sóng đi được 300 nghìn kilômét. Bước sóng dài bao nhiêu?', 'An AM station sends at 750 kHz, that is 750 thousand cycles a second. In one second the wave covers 300 thousand kilometres. How long is one wave?'),
            [
              [q('400 m', '400 m'), q('300 nghìn : 750 nghìn = 0,4 km.', '300 thousand : 750 thousand = 0.4 km.'), true],
              [q('2500 m', '2500 m'), q('Con chia ngược. Quãng đường chia cho số sóng hay số sóng chia cho quãng đường?', 'You divided the wrong way. Distance by waves, or waves by distance?')],
              [q('450 m', '450 m'), q('Con lấy hiệu. Hai số có cùng đơn vị không?', 'You subtracted. Do the two share a unit?')],
              [q('1050 m', '1050 m'), q('Con cộng hai số. Cộng kilômét với dao động được không?', 'You added. Can kilometres and cycles be added?')]
            ],
            q('Sóng dài hàng trăm mét vòng qua đồi núi được, nên đài AM nghe rất xa. Bù lại tiếng không trong bằng FM.', 'Waves hundreds of metres long bend round hills, so AM is heard far away. In return it sounds less clear than FM.'),
            { svg: figP6, alt: q('Cột phát của đài và một đoạn sóng.', 'A radio mast and a stretch of wave.') })
        ]
      },
      apply: {
        intro: q('Đá bóng dưới trời mây, kể chuyện nối tiếp, và miếng dán chặn sóng.', 'Football under clouds, a story in turns, and a wave-blocking sticker.'),
        questions: [
          mc('p12ew-a1', 'real-world',
            q('Trưa nay trời nhiều mây, mát mẻ. Ứng dụng thời tiết báo chỉ số UV là 8. Con sắp đi đá bóng hai tiếng. Con làm gì?', 'Noon is cloudy and cool. The weather app gives a UV index of 8. You are off to play football for two hours. What do you do?'),
            [
              [q('Vẫn bôi kem chống nắng, đội mũ, che vai', 'Still use sunscreen, a cap and covered shoulders'), q('Mây mỏng chặn ánh sáng nhiều hơn chặn tia tử ngoại.', 'Thin cloud blocks light more than it blocks ultraviolet.'), true],
              [q('Khỏi che, vì có mây thì không cháy da', 'Skip it, since nobody burns under clouds'), q('Chỉ số 8 đo trên mây hay ở dưới mặt đất?', 'Is that 8 for above the clouds or on the ground?')],
              [q('Khỏi che, vì trời mát thì tia UV cũng yếu', 'Skip it, since cool air means weak UV rays'), q('Da con có cảm thấy được tia tử ngoại không?', 'Can your skin feel ultraviolet?')],
              [q('Chờ thấy da đỏ lên rồi mới bôi kem sau', 'Wait until your skin turns red, then put cream on'), q('Da đỏ là sắp bị hại hay đã bị hại rồi?', 'Is red skin a warning or damage already done?')]
            ],
            q('Từ mức 8 là rất cao. Tốt nhất dời giờ chơi sang sau 4 giờ chiều, và bôi lại kem mỗi hai tiếng.', 'From 8 up is very high. Better to play after 4 in the afternoon, and put sunscreen on again every two hours.'),
            { svg: figA1, alt: q('Mặt Trời sau mây và bạn nhỏ.', 'The Sun behind cloud and a child.') }),
          mc('p12ew-a2', 'connect',
            q('Hai bạn kể chuyện nối tiếp. Bạn này kể một câu làm bạn kia nảy ra câu sau, câu đó lại gợi cho bạn này câu mới. Truyện cứ thế đi mãi. Giống ý nào trong bài?', 'Two friends tell a story in turns. One’s sentence sparks the other’s next, which sparks a new one from the first. The story runs on and on. Which idea here is like that?'),
            [
              [q('Kim loại chặn được sóng', 'Metal can block waves'), q('Trong ví dụ có gì bị chặn lại không?', 'Is anything being blocked here?')],
              [q('Sóng ngắn thì tần số cao', 'Short waves, high rates'), q('Ví dụ có so sánh nhanh với chậm không?', 'Does it compare fast with slow?')],
              [q('Mắt chỉ thấy một khoảng nhỏ', 'Eyes see a small part'), q('Ví dụ có nói tới phần bị che khuất không?', 'Is some part hidden in the example?')],
              [q('Hai trường thay nhau sinh ra', 'Each field makes the other'), q('Cái này đổi thì cái kia xuất hiện, cứ thế lan đi.', 'One changes, the other appears, and on it goes.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai bạn sẽ mệt và hết ý, còn sóng trong chân không đi hàng tỉ năm vẫn chưa tắt.', 'The picture breaks at one point: friends tire and run dry, while a wave in a vacuum travels billions of years without dying.'),
            { svg: figA2, alt: q('Hai bạn nói qua nói lại.', 'Two friends talking in turn.') }),
          {
            id: 'p12ew-a3', type: 'open', kind: 'explain',
            prompt: q('Cô hàng xóm định mua miếng dán “chặn hết sóng độc”, giá 300 nghìn, để dán sau điện thoại. Con nói gì với cô, và vì sao?', 'A neighbour wants to buy a 300-thousand-dong sticker that “blocks all toxic waves” for the back of a phone. What do you say, and why?'),
            figure: { svg: figA3, alt: q('Điện thoại và một miếng dán tròn.', 'A phone and a round sticker.') },
            points: [
              q('Chặn hết sóng thì điện thoại không gọi được.', 'Block all waves and the phone cannot call.'),
              q('Bị che bớt, máy còn phát mạnh hơn để bắt sóng.', 'Partly covered, it transmits harder to keep its link.'),
              q('Muốn bớt sóng: bật loa ngoài hoặc dùng tai nghe.', 'To cut exposure: use the speaker or earphones.')
            ],
            model: q('Cô đừng mua. Điện thoại gọi được là nhờ sóng: miếng dán chặn hết thì máy mất liên lạc, còn vẫn gọi được tức là nó không chặn. Che bớt thì máy lại phát mạnh hơn. Sóng này không đủ năng lượng phá tế bào như tia X. Cô muốn yên tâm thì bật loa ngoài, để máy xa đầu.', 'Please do not buy it. A phone works by its waves: block them all and it loses contact; if it still calls, nothing was blocked. Partly covered, it transmits harder. These waves lack the energy to break cells as X-rays do. For peace of mind, use the speaker and keep it away from your head.'),
            explain: q('Gặp quảng cáo kiểu này, hỏi hai câu: nó đo bằng máy gì, và ai đã kiểm lại?', 'With ads like this ask two things: what measured it, and who checked?')
          }
        ],
        mission: q('Hỏi người lớn rồi thử: bọc điện thoại trong giấy bạc, gọi vào. Sau đó thử với hộp nhựa, hộp bánh bằng thiếc, tủ quần áo. Cái nào chặn được sóng?', 'Ask an adult, then try: wrap a phone in foil and call it. Next try a plastic box, a biscuit tin, a wardrobe. Which ones stop the waves?')
      },
      review: {
        cards: [
          { id: 'p12ew-r1', front: q('Sóng điện từ gồm những gì?', 'What makes up an electromagnetic wave?'), back: q('Điện trường và từ trường biến đổi, vuông góc nhau.', 'Changing electric and magnetic fields, square to each other.') },
          { id: 'p12ew-r2', front: q('Sóng điện từ đi trong chân không nhanh cỡ nào?', 'How fast are they in a vacuum?'), back: q('Khoảng 300 000 km mỗi giây.', 'About 300 000 km a second.') },
          { id: 'p12ew-r3', front: q('Tính bước sóng thế nào?', 'How is wavelength found?'), back: q('λ = c/f.', 'λ = c/f.') },
          { id: 'p12ew-r4', front: q('Kể thang sóng từ dài tới ngắn.', 'Name the spectrum from long to short.'), back: q('Vô tuyến, vi sóng, hồng ngoại, ánh sáng, tử ngoại, tia X, gamma.', 'Radio, microwave, infrared, light, ultraviolet, X-ray, gamma.') },
          { id: 'p12ew-r5', front: q('Vì sao bọc giấy bạc thì điện thoại mất sóng?', 'Why does foil cut a phone off?'), back: q('Kim loại hắt sóng vô tuyến trở lại.', 'Metal throws radio waves back.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
