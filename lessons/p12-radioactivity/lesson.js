/* Lesson: p12-radioactivity — Hiện tượng phóng xạ, tia alpha beta gamma, chu kì bán rã (Vật lí 12, Chương IV, Bài 23). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-radioactivity/decay-lab'].model, D = M.draw;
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
  function banana(x, y) { return '<path d="M' + (x - 46) + ',' + (y - 22) + ' Q' + (x - 26) + ',' + (y + 48) + ' ' + (x + 46) + ',' + (y + 14) + ' Q' + (x + 6) + ',' + (y + 16) + ' ' + (x - 32) + ',' + (y - 28) + ' Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>'; }
  function trefoil(x, y, k) { var s = dot(x, y, 34 * k, '#fde047'); [-90, 30, 150].forEach(function (d) { var a = (d - 28) * Math.PI / 180, b = (d + 28) * Math.PI / 180, m = d * Math.PI / 180, r = 27 * k, u = 9 * k; function p(t, l) { return Math.round(10 * (x + l * Math.cos(t))) / 10 + ',' + Math.round(10 * (y + l * Math.sin(t))) / 10; } s += '<path d="M' + p(a, u) + ' L' + p(a, r) + ' Q' + p(m, r * 1.13) + ' ' + p(b, r) + ' L' + p(b, u) + ' Z" fill="#111827"/>'; }); return s + dot(x, y, 5 * k, '#111827'); }
  function decay(x, y, w, h) { return path('M' + x + ',' + (y + h) + ' H' + (x + w) + ' M' + x + ',' + (y + h) + ' V' + y, INK, 4) + path('M' + x + ',' + (y + 6) + ' Q' + (x + w * 0.16) + ',' + (y + h * 0.42) + ' ' + (x + w * 0.33) + ',' + (y + 3 + h * 0.5) + ' Q' + (x + w * 0.52) + ',' + (y + h * 0.72) + ' ' + (x + w * 0.67) + ',' + (y + h * 0.76) + ' Q' + (x + w * 0.85) + ',' + (y + h * 0.86) + ' ' + (x + w) + ',' + (y + h * 0.89), RED, 5); }
  function grid(x, y, left) { var s = '', i; for (i = 0; i < 16; i += 1) s += dot(x + (i % 4) * 20, y + Math.floor(i / 4) * 20, 7, (i * 7) % 16 < left ? '#16a34a' : '#e2e8f0'); return s; }
  function bone(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26), '#e7e5e4', 14) + dot(x - 30, y - 8, 9, '#e7e5e4') + dot(x - 30, y + 8, 9, '#e7e5e4') + dot(x + 30, y - 8, 9, '#e7e5e4') + dot(x + 30, y + 8, 9, '#e7e5e4'); }
  function berry(x, y) { return '<path d="M' + (x - 26) + ',' + (y - 16) + ' Q' + x + ',' + (y - 30) + ' ' + (x + 26) + ',' + (y - 16) + ' Q' + (x + 20) + ',' + (y + 24) + ' ' + x + ',' + (y + 36) + ' Q' + (x - 20) + ',' + (y + 24) + ' ' + (x - 26) + ',' + (y - 16) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 14) + ',' + (y - 26) + ' L' + x + ',' + (y - 18) + ' L' + (x + 14) + ',' + (y - 26), '#16a34a', 7); }

  var figHook = card(banana(74, 60) + sep(150) + trefoil(204, 62, 1.1) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRandom = card(grid(28, 32, 16) + go(110, 62, 146, 62, INK) + grid(168, 32, 11) + sep(252) + fire(294, 80, 1) + path('M336,44 L364,80 M364,44 L336,80', RED, 7), 124);
  var figRays = card(big(40, 40, 'α', RED, 32) + dot(86, 24, 9, '#ef4444') + dot(104, 24, 9, '#94a3b8') + dot(86, 42, 9, '#94a3b8') + dot(104, 42, 9, '#ef4444') + sep(134) + big(172, 40, 'β', BLUE, 32) + dot(216, 32, 7, '#2563eb') + sep(262) + big(298, 40, 'γ', '#7c3aed', 32) + path('M324,32 Q331,14 338,32 Q345,50 352,32 Q359,14 366,32 Q373,50 380,32', '#7c3aed', 5) + go(28, 92, 104, 92, RED) + go(152, 92, 238, 92, BLUE) + go(284, 92, 378, 92, '#7c3aed'), 124);
  var figShield = card(tile(116, 10, 6, 104, '#f8fafc') + tile(206, 10, 14, 104, '#cbd5e1') + tile(312, 10, 44, 104, '#475569') + go(24, 28, 110, 28, RED) + go(24, 62, 200, 62, BLUE) + go(24, 96, 306, 96, '#7c3aed'), 124);

  /* learning part 2 */
  var figHalf = card(grid(28, 32, 16) + go(106, 62, 134, 62, INK) + grid(154, 32, 8) + go(232, 62, 260, 62, INK) + grid(280, 32, 4), 124);
  var figLaw = card(decay(24, 18, 160, 86) + sep(206) + big(302, 76, 'N = N₀/2ⁿ', INK, 30), 126);
  var figDose = card(trefoil(60, 62, 1) + sep(118) + kid(152, 40, 1) + go(182, 62, 240, 62, INK) + sep(262) + big(328, 74, '1/r²', INK, 38), 126);

  /* learning part 3 */
  var figMed = card(man(50) + dot(50, 58, 8, '#16a34a') + go(80, 62, 118, 62, INK) + tile(132, 24, 92, 74, '#1e293b') + dot(178, 60, 14, '#4ade80') + sep(250) + trefoil(322, 62, 0.9), 124);
  var figUse = card(tile(26, 38, 92, 30, '#f8fafc') + dot(72, 53, 6, RED) + path('M50,84 Q58,94 50,104 M72,84 Q80,94 72,104 M94,84 Q102,94 94,104', '#94a3b8', 5) + sep(150) + bone(212, 62) + sep(272) + berry(334, 60), 124);

  /* questions */
  var figC1 = card(trefoil(56, 62, 0.9) + go(98, 62, 130, 62, INK) + tile(144, 14, 74, 96, '#e0f2fe') + path('M181,36 V88 M157,62 H205 M164,45 L198,79 M198,45 L164,79', '#0284c7', 5) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(grid(34, 32, 16) + go(116, 62, 152, 62, INK) + tile(166, 22, 80, 80, '#f8fafc') + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(berry(60, 60) + go(152, 62, 100, 62, '#7c3aed') + trefoil(202, 62, 0.9) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(big(54, 78, 'α', RED, 60) + go(88, 62, 126, 62, INK) + man(170) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(man(56) + sep(104) + big(172, 58, '6 h', '#16a34a', 34) + dot(140, 92, 9, '#16a34a') + dot(172, 92, 9, '#e2e8f0') + dot(204, 92, 9, '#e2e8f0') + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(big(76, 74, '640', INK, 48) + go(140, 60, 186, 60, INK) + tile(200, 30, 60, 60, '#f8fafc') + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(tile(24, 42, 110, 40, '#b45309') + dot(134, 62, 20, '#fcd34d') + dot(134, 62, 9, '#b45309') + sep(174) + big(222, 74, '¹⁴C', INK, 34) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(24, 66, 70, 34, '#94a3b8') + trefoil(59, 42, 0.8) + kid(190, 40, 1) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(pot(70, 74) + [[44, 30], [70, 18], [98, 32]].map(function (p) { return dot(p[0], p[1], 10, '#fef9c3'); }).join('') + sep(158) + [[190, 50], [212, 74], [234, 48]].map(function (p) { return dot(p[0], p[1], 9, '#eab308'); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figA3 = card([0, 45, 90, 135, 180, 225, 270, 315].map(function (d) { return dot(Math.round(74 + 34 * Math.cos(d * Math.PI / 180)), Math.round(62 + 34 * Math.sin(d * Math.PI / 180)), 11, '#7c3aed'); }).join('') + sep(140) + trefoil(196, 62, 0.95) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(decay(24, 18, 160, 86) + sep(206) + big(302, 76, 'N = N₀/2ⁿ', INK, 30), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-radioactivity',
    version: 1,
    minutes: 45,
    summary: q('Có những hạt nhân tự vỡ, không cần ai đụng vào. Không ai đoán được hạt nào vỡ trước, nhưng cả đám thì chính xác như đồng hồ.', 'Some nuclei break up on their own, with nobody touching them. No one can tell which goes first, yet as a crowd they keep time like a clock.'),
    terms: [q('phóng xạ', 'radioactivity'), q('chu kì bán rã', 'half-life'), q('độ phóng xạ', 'activity')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 23: Hiện tượng phóng xạ', 'Grade 12 physics: radioactivity (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9J8D775y3TY' },
      { kind: 'video', lang: 'en', source: 'Science ABC', verified: '2026-12-27', title: q('Alpha, beta, gamma: tính chất các tia (tiếng Anh)', 'Alpha, Beta, Gamma: Radioactive Particles and Their Properties'), url: 'https://www.youtube.com/watch?v=ukNdhrNy-_I' }
    ],
    steps: {
      hook: {
        scenario: q('Chuối có nhiều kali, mà trong kali luôn lẫn một chút kali-40 phóng xạ. Mỗi giây trong một quả chuối có chừng mười mấy hạt nhân tự vỡ.', 'Bananas are rich in potassium, and potassium always holds a trace of radioactive potassium-40. In one banana a dozen or so nuclei break up every second.'),
        prompt: q('Vậy có nên bỏ ăn chuối không?', 'So should you give up bananas?'),
        figure: { svg: figHook, alt: q('Quả chuối và kí hiệu phóng xạ.', 'A banana and the radiation sign.') },
        options: [
          { text: q('Nên bỏ, phóng xạ là nguy hiểm', 'Yes, radioactivity is dangerous') },
          { text: q('Cứ ăn, lượng ấy quá nhỏ', 'No, the amount is far too small') },
          { text: q('Cứ ăn, nấu chín là hết', 'No, cooking gets rid of it') }
        ],
        answer: 2,
        reveal: q('Trong người con lúc nào cũng có vài nghìn hạt nhân tự vỡ mỗi giây, từ kali và carbon-14. Ăn thêm một quả chuối gần như không đổi gì, vì cơ thể thải bớt kali thừa. Hại hay không là do liều. Nấu chín thì vô ích, vì lửa không đụng tới hạt nhân.', 'Inside you a few thousand nuclei break up every second, from potassium and carbon-14. One more banana changes almost nothing, as the body sheds extra potassium. Harm depends on the dose. Cooking is no use, since fire cannot touch a nucleus.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-radioactivity/decay-lab',
        tasks: [
          { id: 'p12ra-t1', auto: true, text: q('Mở Còn lại bao nhiêu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much is left. Get 4 cases right on the first guess.') },
          { id: 'p12ra-t2', auto: true, text: q('Mở Chặn bằng gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What stops it. Get 4 cases right on the first guess.') },
          { id: 'p12ra-t3', auto: false, text: q('Lấy 20 đồng xu, tung một lượt, bỏ đi những đồng sấp. Tung tiếp số còn lại. Mấy lượt thì hết? Làm xong thì đánh dấu.', 'Toss 20 coins and remove the tails. Toss the rest again. How many rounds until none are left? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hạt nhân tự vỡ', 'Nuclei that break up'), items: [
              { svg: figRandom, alt: q('Một số hạt nhân vỡ đi; lửa không ảnh hưởng.', 'Some nuclei are gone; fire has no effect.'), text: q('**Phóng xạ**: hạt nhân không bền **tự** biến đổi, phát ra tia. Nó **ngẫu nhiên**, lửa hay hoá chất không can thiệp được.', '**Radioactivity**: an unstable nucleus changes **by itself**, giving off rays. It is **random**; fire and chemicals cannot interfere.') },
              { svg: figRays, alt: q('Alpha, beta, gamma.', 'Alpha, beta, gamma.'), text: q('**Alpha (α)** là hạt nhân helium. **Beta (β)** là electron hoặc positron. **Gamma (γ)** là sóng điện từ năng lượng cao.', '**Alpha (α)** is a helium nucleus. **Beta (β)** is an electron or positron. **Gamma (γ)** is a high-energy electromagnetic wave.') },
              { svg: figShield, alt: q('Ba tia và ba lớp chắn.', 'Three rays and three shields.'), text: q('**Giấy** chặn alpha, **nhôm** mỏng chặn beta, còn gamma phải dùng **chì** hoặc bê tông dày.', '**Paper** stops alpha, thin **aluminium** stops beta, and gamma needs **lead** or thick concrete.') }
          ] },
          { type: 'check', question: mc('p12ra-c1', 'predict',
            q('Người ta bỏ một mẫu phóng xạ vào tủ đông −80 °C, mong nó phân rã chậm lại như thịt đông lạnh lâu hỏng. Kết quả thế nào?', 'A radioactive sample is put in a −80 °C freezer in the hope that it decays more slowly, as frozen meat keeps longer. What happens?'),
            [
              [q('Nó ngừng hẳn cho tới khi rã đông', 'It stops altogether until it is thawed'), q('Cái lạnh có chạm tới được bên trong hạt nhân không?', 'Does cold reach inside a nucleus?')],
              [q('Tốc độ phân rã vẫn y như trước', 'The rate of decay is no different'), q('Nóng, lạnh, ép, nghiền chỉ tác động tới electron.', 'Heat, cold, pressure and grinding touch just electrons.'), true],
              [q('Nó chậm đi, càng lạnh thì càng chậm', 'It slows, and more so when it is colder'), q('Thịt hỏng do vi khuẩn. Hạt nhân có vi khuẩn không?', 'Meat spoils because of bacteria. Has a nucleus any?')],
              [q('Nó phân rã nhanh hơn vì co lại', 'It speeds up because it shrinks'), q('Vật co lại vài phần nghìn, hạt nhân có thay đổi gì không?', 'The sample shrinks a little. Does any nucleus change?')]
            ],
            q('Nhờ vậy phóng xạ thành chiếc đồng hồ đáng tin: nằm trong băng hay trong núi lửa nó vẫn chạy đều.', 'That makes radioactivity a trusty clock: in ice or in a volcano it keeps the same time.'),
            { svg: figC1, alt: q('Mẫu phóng xạ và tủ đông.', 'A radioactive sample and a freezer.') }) },
          { type: 'chain', title: q('Đồng hồ hạt nhân', 'The nuclear clock'), items: [
              { svg: figHalf, alt: q('Mười sáu, còn tám, còn bốn.', 'Sixteen, then eight, then four.'), text: q('**Chu kì bán rã T** là thời gian để **một nửa** số hạt nhân phân rã. Mỗi chất có T riêng, không đổi.', 'The **half-life T** is the time for **half** the nuclei to decay. Each substance has its own fixed T.') },
              { svg: figLaw, alt: q('Đường cong giảm dần và công thức.', 'A falling curve and the formula.'), text: q('Sau **n** chu kì, số hạt còn lại là **N = N₀/2ⁿ**, với **n = t/T**.', 'After **n** half-lives the number left is **N = N₀/2ⁿ**, where **n = t/T**.') },
              { svg: figDose, alt: q('Nguồn, người đứng xa, quy tắc khoảng cách.', 'A source, a person far off, the distance rule.'), text: q('Muốn ít bị chiếu: đứng **xa** (xa gấp đôi, liều còn một phần tư), ở gần **ít lâu**, có **che chắn**.', 'To cut your dose: keep **far** (twice as far, a quarter of the dose), stay **briefly**, use a **shield**.') }
          ] },
          { type: 'check', question: mc('p12ra-c2', 'explain',
            q('Bé Na nghĩ: “Một chu kì mất một nửa, vậy hai chu kì là mất hết.” Vì sao không phải vậy?', 'Little Na thinks: “One half-life loses half, so two lose everything.” Why is that not so?'),
            [
              [q('Vì hạt nhân tự sinh ra thêm mỗi ngày', 'Because new nuclei grow every day'), q('Trong mẫu kín, hạt cũ có tự đẻ ra không?', 'In a sealed sample, do old nuclei breed?')],
              [q('Vì chu kì sau luôn dài hơn chu kì trước', 'Because each period is longer than the last'), q('Chu kì bán rã của một chất có thay đổi không?', 'Does a substance’s half-life change?')],
              [q('Vì lần sau chỉ mất nửa phần còn lại', 'The next loss is half of the remainder'), q('Nửa của một nửa là một phần tư.', 'Half of a half is a quarter.'), true],
              [q('Vì phân rã dừng lại khi còn một nửa', 'Because decay stops at the halfway mark'), q('Hạt còn lại có “biết” là đã tới một nửa chưa?', 'Do the ones left “know” that half are gone?')]
            ],
            q('Sau 10 chu kì còn khoảng một phần nghìn. Người ta hay lấy mốc đó để coi như chất thải bệnh viện đã nguội.', 'After 10 half-lives about a thousandth is left. Hospitals often use that mark to treat waste as spent.'),
            { svg: figC2, alt: q('Số hạt ban đầu và một ô trống.', 'The starting nuclei and an empty box.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figMed, alt: q('Người bệnh, ảnh chụp, kí hiệu phóng xạ.', 'A patient, a scan, the radiation sign.'), text: q('**Bệnh viện** dùng tia để chụp cơ quan bên trong và diệt khối u, với liều được tính kĩ.', '**Hospitals** use rays to picture organs and kill tumours, at carefully worked-out doses.') },
              { svg: figUse, alt: q('Đầu báo khói, xương cổ, quả dâu.', 'A smoke detector, an old bone, a strawberry.'), text: q('**Đầu báo khói**, đo tuổi **xương cổ**, diệt vi khuẩn trên **trái cây xuất khẩu**: đều nhờ phóng xạ.', '**Smoke detectors**, dating **old bones**, killing germs on **exported fruit**: all use radioactivity.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Quy luật chia đôi chỉ đúng khi số hạt rất nhiều. Còn vài hạt thì kết quả lên xuống thất thường.', 'The halving rule holds for huge numbers. With just a few nuclei the result jumps about.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đường cong phân rã và công thức.', 'The decay curve and the formula.') },
        keyPoints: [
          { svg: figRandom, alt: q('Tự vỡ, ngẫu nhiên.', 'By itself, at random.'), text: q('Hạt nhân không bền tự phân rã, nhiệt độ không ảnh hưởng.', 'Unstable nuclei decay by themselves; temperature does not matter.') },
          { svg: figRays, alt: q('Ba loại tia.', 'Three kinds of ray.'), text: q('Alpha dễ chặn nhất, gamma xuyên sâu nhất.', 'Alpha is easiest to stop; gamma goes deepest.') },
          { svg: figHalf, alt: q('Chia đôi mỗi chu kì.', 'Halved each half-life.'), text: q('Mỗi chu kì bán rã, số hạt còn lại giảm một nửa.', 'Each half-life cuts the remaining nuclei in half.') }
        ],
        links: [
          { lesson: 'p12-nucleus', note: q('Hạt nhân gồm proton và neutron.', 'A nucleus is made of protons and neutrons.') }
        ]
      },
      practice: {
        questions: [
          mc('p12ra-p1', 'find-error',
            q('Dì bảo: “Trái cây xuất khẩu có chiếu xạ, ăn vào là nhiễm phóng xạ.” Dì nhầm ở đâu?', 'Auntie says: “Exported fruit is irradiated, so eating it makes you radioactive.” Where is the slip?'),
            [
              [q('Không ai chiếu xạ trái cây cả', 'Nobody irradiates fruit'), q('Thanh long, vải đi Mỹ, Úc phải qua khâu nào?', 'What must dragon fruit pass through on its way abroad?')],
              [q('Chất phóng xạ bị gọt theo vỏ', 'It is peeled off with the skin'), q('Có chất phóng xạ nào được bôi lên vỏ không?', 'Is any radioactive stuff put on the skin?')],
              [q('Dạ dày tiêu hoá được phóng xạ', 'The stomach digests radioactivity'), q('Axit dạ dày có đụng được tới hạt nhân không?', 'Can stomach acid touch a nucleus?')],
              [q('Tia đi qua rồi thôi, không nằm lại', 'The rays pass through and do not stay'), q('Giống bật đèn soi trái cây: tắt đèn là hết sáng.', 'Like shining a lamp on fruit: switch it off and no light remains.'), true]
            ],
            q('Phân biệt hai chuyện: bị chiếu tia là đứng dưới nắng, bị nhiễm bẩn là dính bụi phóng xạ lên người.', 'Two different things: being irradiated is like standing in the sun; being contaminated is having radioactive dust on you.'),
            { svg: figP1, alt: q('Quả dâu và nguồn tia gamma.', 'A strawberry and a gamma source.') }),
          mc('p12ra-p2', 'what-if',
            q('Tia alpha bị một tờ giấy chặn lại, da người cũng chặn được. Vậy nếu lỡ nuốt hay hít phải chất phát alpha thì sao?', 'Alpha rays are stopped by paper, and by skin too. So what if someone swallows or breathes in an alpha source?'),
            [
              [q('Vẫn an toàn, vì alpha yếu nhất', 'Still safe, as alpha is the weakest'), q('Nó yếu, hay nó dồn hết năng lượng vào chỗ rất gần?', 'Is it weak, or does it spend all its energy very close by?')],
              [q('An toàn, vì dạ dày cũng có da', 'Safe, as the stomach has skin too'), q('Bên trong phổi có lớp da chết dày che chở không?', 'Do lungs have a thick dead layer to protect them?')],
              [q('Rất nguy hiểm, tế bào sống ở sát bên', 'Harmful, as live cells lie beside'), q('Không còn lớp da chết che, tế bào hứng trọn.', 'With no dead skin in between, cells take it all.'), true],
              [q('Chỉ hơi nóng trong người một chút', 'It just warms the body a little'), q('Hại của tia là do nhiệt, hay do làm hỏng phân tử?', 'Is the harm from heat or from broken molecules?')]
            ],
            q('Khói thuốc lá có polonium-210 phát alpha, bám vào phổi. Khí radon trong nhà bít bùng cũng vậy, nên cần thoáng gió.', 'Tobacco smoke carries polonium-210, an alpha source that lodges in lungs. So does radon gas in closed rooms, so let air in.'),
            { svg: figP2, alt: q('Hạt alpha và cơ thể người.', 'An alpha particle and a human body.') }),
          mc('p12ra-p3', 'explain',
            q('Để chụp xương, bác sĩ tiêm technetium-99m có chu kì bán rã 6 giờ, không dùng chất có chu kì 30 năm. Vì sao?', 'To scan bones, doctors inject technetium-99m with a 6-hour half-life, not something with a 30-year one. Why?'),
            [
              [q('Vì chất 30 năm không phát ra tia nào', 'The 30-year kind gives no rays'), q('Có chu kì bán rã nghĩa là nó có phân rã không?', 'If it has a half-life, does it decay?')],
              [q('Vì đủ thời gian chụp, rồi mau hết', 'Time for a scan, and then it fades'), q('Sau một ngày chỉ còn khoảng một phần mười sáu.', 'After a day about one sixteenth remains.'), true],
              [q('Vì nó rẻ và để dành được rất lâu', 'It is cheap and stores for ages'), q('Chu kì 6 giờ thì để dành được bao lâu?', 'With a 6-hour half-life, how long would it keep?')],
              [q('Vì nó làm xương chắc khoẻ hơn', 'It makes the bones much stronger'), q('Người ta tiêm để chữa xương hay để nhìn thấy xương?', 'Is it given to heal bones or to see them?')]
            ],
            q('Người vừa tiêm nên uống nhiều nước và hạn chế bế em bé trong ngày đó, theo lời dặn của bệnh viện.', 'Afterwards patients should drink plenty and avoid holding babies that day, as the hospital advises.'),
            { svg: figP3, alt: q('Người bệnh và chu kì 6 giờ.', 'A patient and a 6-hour half-life.') }),
          {
            id: 'p12ra-p4', type: 'numeric', kind: 'compute',
            prompt: q('Kho bệnh viện có iodine-131 với hoạt độ 640 MBq. Chu kì bán rã là 8 ngày. Sau 32 ngày hoạt độ còn bao nhiêu MBq?', 'A hospital store holds iodine-131 with an activity of 640 MBq. Its half-life is 8 days. What is the activity, in MBq, after 32 days?'),
            figure: { svg: figP4, alt: q('Con số 640 và một ô trống.', 'The number 640 and an empty box.') },
            answer: 40, tolerance: 0, unit: q('MBq', 'MBq'),
            commonErrors: [
              { value: 160, feedback: q('Con chia 640 cho 4. Mỗi chu kì chia cho mấy, và chia mấy lần?', 'You divided 640 by 4. Each half-life divides by what, and how often?') },
              { value: 20, feedback: q('Con chia thêm một lần rồi. Đếm lại số chu kì nhé.', 'You halved once too often. Count the half-lives again.') }
            ],
            wrongFeedback: q('32 ngày là mấy chu kì?', 'How many half-lives are in 32 days?'),
            hint: q('640, rồi 320, rồi tiếp tục cho đủ 4 lần.', '640, then 320, and on until you have halved 4 times.'),
            explain: q('32 : 8 = 4 chu kì. 640 → 320 → 160 → 80 → 40 MBq. 1 Bq là một phân rã mỗi giây.', '32 : 8 = 4 half-lives. 640 → 320 → 160 → 80 → 40 MBq. 1 Bq is one decay a second.')
          },
          {
            id: 'p12ra-p5', type: 'order', kind: 'predict',
            prompt: q('Nhà khảo cổ tìm được một mái chèo gỗ và muốn biết tuổi. Xếp thứ tự câu chuyện của carbon-14 trong đó.', 'An archaeologist finds a wooden paddle and wants its age. Put the story of its carbon-14 in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cây sống, hút khí trời có carbon-14', 'The living tree takes in carbon-14 from the air') },
              { text: q('Cây bị đốn, không hút thêm nữa', 'The tree is cut and takes in no more') },
              { text: q('Carbon-14 trong gỗ vơi dần suốt nhiều đời người', 'Carbon-14 in the wood dwindles over many lifetimes') },
              { text: q('Người ta đo phần còn lại rồi tính tuổi', 'People measure what is left and work out the age') }
            ],
            wrongFeedback: q('Chiếc đồng hồ bắt đầu chạy từ lúc nào?', 'When does the clock start?'),
            hint: q('Sống, chết, vơi, đo.', 'Living, cut, dwindling, measured.'),
            explain: q('Đồng hồ này đo tới khoảng 50 000 năm. Khủng long xưa hơn nhiều nên phải dùng uranium trong đá.', 'This clock reaches about 50 000 years. Dinosaurs are far older, so uranium in rocks is used.')
          },
          mc('p12ra-p6', 'compute',
            q('Một khúc gỗ cổ chỉ còn 12,5% lượng carbon-14 so với gỗ mới. Chu kì bán rã là 5730 năm. Khúc gỗ bao nhiêu tuổi?', 'An ancient log holds just 12.5% of the carbon-14 in new wood. The half-life is 5730 years. How old is the log?'),
            [
              [q('17 190 năm', '17 190 years'), q('100, 50, 25, 12,5: ba lần, 3 × 5730.', '100, 50, 25, 12.5: three times, 3 × 5730.'), true],
              [q('45 840 năm', '45 840 years'), q('Con nhân với 8. Giảm còn một phần tám cần mấy lần chia đôi?', 'You multiplied by 8. How many halvings make an eighth?')],
              [q('22 920 năm', '22 920 years'), q('Đếm lại số lần chia đôi từ 100% nhé.', 'Count the halvings from 100% again.')],
              [q('71 625 năm', '71 625 years'), q('Con nhân 5730 với 12,5. Phần trăm có phải là số chu kì không?', 'You multiplied 5730 by 12.5. Is a percentage a count of half-lives?')]
            ],
            q('Người thời đó còn sống bằng săn bắt. Mực nước biển thấp hơn bây giờ cả trăm mét.', 'People then still lived by hunting. The sea stood about a hundred metres lower than now.'),
            { svg: figP6, alt: q('Khúc gỗ cổ và carbon-14.', 'An ancient log and carbon-14.') })
        ]
      },
      apply: {
        intro: q('Chiếc hộp ở bãi phế liệu, bắp rang, và vòng tay ion âm.', 'A box in a scrap yard, popcorn, and an ion bracelet.'),
        questions: [
          mc('p12ra-a1', 'real-world',
            q('Ở bãi phế liệu, con thấy một hộp kim loại nặng có hình ba cánh đen trên nền vàng, nắp đã bung. Con làm gì?', 'At a scrap yard you find a heavy metal box with three black blades on yellow, its lid sprung open. What do you do?'),
            [
              [q('Không chạm, lùi thật xa, báo người lớn gọi công an', 'Do not touch, get well away, have an adult call the police'), q('Càng xa, càng ít thời gian ở gần thì càng ít bị chiếu.', 'The farther away and the less time near it, the smaller the dose.'), true],
              [q('Mở hẳn ra xem bên trong có gì phát sáng không, rồi đậy lại', 'Open it fully to see if anything glows, then close it again'), q('Có thấy hay ngửi được tia phóng xạ không?', 'Can you see or smell radiation?')],
              [q('Đem về nhà cất kĩ, chờ người mất tới tìm thì trả', 'Take it home and keep it safe until its owner comes'), q('Để gần chỗ ngủ thì cả nhà bị chiếu bao lâu?', 'Kept near the beds, how long would the family be exposed?')],
              [q('Bán ve chai luôn, vì chì với thép rất được giá', 'Sell it for scrap at once, as lead and steel pay well'), q('Lò nấu thép mà lẫn nguồn này thì chuyện gì xảy ra?', 'What if this source is melted into steel?')]
            ],
            q('Nhớ ba chữ: xa, nhanh, chắn. Nếu lỡ chạm vào, rửa tay, thay áo, nói ngay với bác sĩ.', 'Remember three words: distance, time, shielding. If you did touch it, wash, change clothes and tell a doctor at once.'),
            { svg: figA1, alt: q('Hộp kim loại có kí hiệu phóng xạ.', 'A metal box with the radiation sign.') }),
          mc('p12ra-a2', 'connect',
            q('Rang bắp nổ, con không đoán được hạt nào nổ kế tiếp. Vậy mà mẻ nào cũng nổ rộ rồi thưa dần, gần như giống nhau. Giống ý nào trong bài?', 'Popping corn, you can never tell which kernel goes next. Yet every batch bursts wildly and then thins out in much the same way. Which idea here is like that?'),
            [
              [q('Alpha bị giấy chặn lại', 'Paper stops alpha rays'), q('Trong ví dụ có gì bị chặn không?', 'Is anything being stopped here?')],
              [q('Tia gamma xuyên rất sâu', 'Gamma rays go deep'), q('Ví dụ có gì đi xuyên qua vật khác không?', 'Does anything pass through another thing?')],
              [q('Tia đi qua không nằm lại', 'Rays pass and do not stay'), q('Ví dụ có nói về thứ còn sót lại không?', 'Is it about something left behind?')],
              [q('Từng hạt thì hên xui, cả đám thì đều', 'One is chance, a crowd is regular'), q('Số đông làm cho sự ngẫu nhiên thành quy luật.', 'Great numbers turn chance into a law.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tắt bếp thì bắp ngừng nổ, còn hạt nhân thì không có bếp nào để tắt.', 'The picture breaks at one point: turn off the stove and corn stops, but nuclei have no stove to turn off.'),
            { svg: figA2, alt: q('Nồi bắp rang, hạt nổ và chưa nổ.', 'A pot of corn, popped and unpopped.') }),
          {
            id: 'p12ra-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ được mời mua vòng tay “đá núi lửa phát ion âm”, đeo cả ngày cho khoẻ. Con đọc thấy một số loại có chứa thorium phóng xạ. Con nói gì với mẹ?', 'Mum is offered a “volcanic negative-ion” bracelet to wear all day for health. You read that some contain radioactive thorium. What do you tell her?'),
            figure: { svg: figA3, alt: q('Chiếc vòng tay và kí hiệu phóng xạ.', 'A bracelet and the radiation sign.') },
            points: [
              q('Ion ấy có khi do chất phóng xạ tạo ra.', 'Those ions may come from radioactive material.'),
              q('Đeo sát da cả ngày thì da bị chiếu liên tục.', 'Worn all day, it keeps irradiating the skin.'),
              q('Chưa có bằng chứng tốt là nó làm người khoẻ hơn.', 'There is no good evidence that it improves health.')
            ],
            model: q('Mẹ khoan mua. Có loại “phát ion” được là nhờ trộn bột đá chứa thorium, tức chất phóng xạ. Lượng nhỏ, nhưng đeo sát da cả ngày, nhiều tháng thì chịu liều không cần thiết. Trong khi đó chưa có bằng chứng tốt là nó giúp khoẻ. Muốn khoẻ, mẹ con mình đi bộ buổi sáng.', 'Hold on, Mum. Some give off ions because they hold rock powder with thorium, which is radioactive. The amount is small, but worn on the skin all day for months it is a dose you do not need. And there is no good evidence that it helps. For health, let us walk in the mornings.'),
            explain: q('Liều nào có lợi rõ ràng, như chụp chiếu đúng chỉ định, thì đáng. Liều không đem lại gì thì nên tránh.', 'A dose with a clear benefit, such as a scan a doctor orders, is worth it. A dose that gives nothing is best avoided.')
          }
        ],
        mission: q('Rót nửa ly nước, uống một nửa, rồi lại uống một nửa phần còn lại. Lặp lại mãi. Sau 5 lần còn mấy phần? Có bao giờ hết hẳn không?', 'Pour half a glass of water, drink half, then half of what is left, and so on. What part is left after 5 goes? Is it ever quite gone?')
      },
      review: {
        cards: [
          { id: 'p12ra-r1', front: q('Phóng xạ có chậm lại khi làm lạnh không?', 'Does cooling slow radioactivity?'), back: q('Không, nhiệt độ không ảnh hưởng tới hạt nhân.', 'No, temperature does not affect nuclei.') },
          { id: 'p12ra-r2', front: q('Kể ba loại tia phóng xạ.', 'Name three kinds of radioactive ray.'), back: q('Alpha, beta, gamma.', 'Alpha, beta, gamma.') },
          { id: 'p12ra-r3', front: q('Chu kì bán rã là gì?', 'What is a half-life?'), back: q('Thời gian để một nửa số hạt nhân phân rã.', 'The time for half the nuclei to decay.') },
          { id: 'p12ra-r4', front: q('Sau 3 chu kì còn lại bao nhiêu phần?', 'How much is left after 3 half-lives?'), back: q('Một phần tám.', 'One eighth.') },
          { id: 'p12ra-r5', front: q('Ba cách để ít bị chiếu xạ?', 'Three ways to cut your dose?'), back: q('Đứng xa, ở gần ít lâu, che chắn.', 'Distance, less time, shielding.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
