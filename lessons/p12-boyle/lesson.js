/* Lesson: p12-boyle — Mô hình động học phân tử chất khí, định luật Boyle (Vật lí 12, Chương II, Bài 8–9). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-boyle/gas-lab'].model, D = M.draw;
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
  function hand(x, y) { return tile(x - 16, y - 8, 34, 34, '#fcd9b6') + path('M' + (x - 10) + ',' + (y - 8) + ' V' + (y - 28) + ' M' + (x + 1) + ',' + (y - 8) + ' V' + (y - 32) + ' M' + (x + 12) + ',' + (y - 8) + ' V' + (y - 28), INK, 8) + path('M' + (x - 10) + ',' + (y - 6) + ' V' + (y - 27) + ' M' + (x + 1) + ',' + (y - 6) + ' V' + (y - 31) + ' M' + (x + 12) + ',' + (y - 6) + ' V' + (y - 27), '#fcd9b6', 5); }
  function pack(x, y, fat) { return '<path d="M' + (x - 34) + ',' + (y - 34) + ' H' + (x + 34) + ' Q' + (x + 34 + fat) + ',' + y + ' ' + (x + 34) + ',' + (y + 34) + ' H' + (x - 34) + ' Q' + (x - 34 - fat) + ',' + y + ' ' + (x - 34) + ',' + (y - 34) + ' Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + dot(x, y, 13, '#dc2626'); }
  function hill(x, w, h) { return path('M' + (x - w) + ',108 L' + x + ',' + (108 - h) + ' L' + (x + w) + ',108 Z', '#64748b', 6); }
  /* syringe lying down: air column of length a, plunger to the right */
  function syringe(x, y, a, c) { return tile(x, y - 17, 104, 34, '#f8fafc') + tile(x + 2, y - 15, a, 30, c || '#bae6fd') + tile(x + a, y - 16, 9, 32, '#475569') + path('M' + (x + a + 9) + ',' + y + ' H' + (x + a + 60), '#475569', 6) + path('M' + (x + a + 60) + ',' + (y - 13) + ' V' + (y + 13), INK, 7) + path('M' + (x - 8) + ',' + (y - 8) + ' V' + (y + 8), RED, 9); }

  var figHook = card(pack(56, 72, 2) + go(104, 72, 138, 72, INK) + hill(196, 48, 74) + pack(270, 60, 22) + big(354, 84, '?', RED, 48), 126);

  /* learning part 1 */
  var figWild = card(tile(30, 14, 130, 96, '#fff7ed') + balls([[56, 36], [100, 30], [136, 58], [70, 74], [114, 92]], '#fb923c', 8) + go(64, 44, 80, 60, INK) + go(110, 36, 126, 46, INK) + go(106, 84, 88, 66, INK) + sep(196) + path('M224,28 L262,74 L286,34 L318,94 L340,44 L372,86', '#64748b', 4) + dot(372, 86, 9, '#7c2d12'), 124);
  var figFar = card(balls([[36, 34], [120, 28], [74, 66], [28, 98], [132, 92]], '#fb923c', 7) + sep(168) + piston(222, '#ffedd5') + go(268, 62, 298, 62, INK) + piston(344, '#fdba74', true), 124);
  var figHit = card(path('M150,14 V110', '#475569', 12) + balls([[60, 34], [84, 86]], '#fb923c', 10) + go(74, 34, 138, 50, INK) + go(138, 62, 74, 70, INK) + sep(196) + dot(292, 62, 40, '#fde68a') + go(292, 36, 292, 16, RED) + go(318, 62, 338, 62, RED) + go(266, 62, 246, 62, RED) + go(292, 88, 292, 108, RED), 124);

  /* learning part 2 */
  var figSqueeze = card(piston(70, '#ffedd5') + thermo(136, 52) + go(162, 62, 198, 62, INK) + piston(246, '#fb923c', true) + thermo(312, 52) + path('M346,54 H370 M346,70 H370', INK, 6), 124);
  var figLaw = card(big(120, 54, 'p × 2', RED, 34) + big(286, 54, 'V : 2', BLUE, 34) + big(200, 106, 'p₁V₁ = p₂V₂', INK, 34), 126);
  var figCurve = card(path('M40,106 H372 M40,106 V12', INK, 4) + path('M66,18 Q82,82 150,90 Q240,98 350,100', RED, 7) + dot(80, 52, 8, INK) + dot(150, 90, 8, INK) + big(352, 80, 'V', INK, 28) + big(22, 32, 'p', INK, 28), 126);

  /* learning part 3 */
  var figBreath = card(lungs(66, 62) + go(118, 40, 150, 40, BLUE) + go(150, 84, 118, 84, RED) + sep(180) + piston(234, '#ffedd5') + piston(326, '#fdba74', true), 124);
  var figDeep = card('<path d="M20,30 H380 V112 H20 Z" fill="#7dd3fc"/>' + path('M20,30 H380', '#0369a1', 5) + dot(90, 94, 9, '#fff') + go(116, 88, 150, 76, INK) + dot(180, 74, 15, '#fff') + go(208, 66, 242, 56, INK) + dot(284, 60, 25, '#fff'), 124);

  /* questions */
  var figC1 = card(syringe(28, 62, 44, '#7dd3fc') + go(196, 62, 164, 62, RED) + hand(238, 66) + big(338, 84, '?', RED, 54), 126);
  var figC2 = card(piston(62, '#ffedd5') + go(110, 62, 142, 62, INK) + piston(190, '#fb923c', true) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(tile(36, 14, 110, 96, '#f8fafc') + balls([[52, 98], [70, 98], [88, 98], [106, 98], [124, 98]], '#fb923c', 8) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M20,34 H240 V112 H20 Z" fill="#7dd3fc"/>' + path('M20,34 H240', '#0369a1', 5) + dot(80, 82, 11, '#fcd9b6') + path('M92,86 L136,96 M136,96 L160,88 M136,96 L158,106', INK, 6) + go(196, 100, 196, 52, INK) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(big(66, 46, '10', BLUE, 28) + big(66, 100, '120', RED, 28) + sep(108) + big(150, 46, '20', BLUE, 28) + big(150, 100, '60', RED, 28) + sep(190) + big(232, 46, '30', BLUE, 28) + big(232, 100, '40', RED, 28) + big(340, 84, '?', RED, 54), 126);
  var figP4 = card(tile(40, 26, 46, 84, '#eab308') + tile(53, 12, 20, 14, '#64748b') + go(104, 62, 138, 62, INK) + path('M166,40 H218 M166,62 H232 M166,84 H218', '#94a3b8', 6) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card('<path d="M20,34 H240 V112 H20 Z" fill="#7dd3fc"/>' + path('M20,34 H240', '#0369a1', 5) + dot(80, 40, 24, '#f87171') + go(130, 46, 130, 100, INK) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(path('M24,40 L150,70 M70,51 L56,96 M70,51 L92,18', '#2563eb', 13) + go(164, 62, 206, 92, INK) + kid(248, 42, 0.95) + big(340, 84, '?', RED, 54), 126);
  var figA2 = card(tile(20, 16, 116, 92, '#f8fafc') + balls([[44, 38], [92, 32], [66, 70], [112, 82], [38, 94]], '#fcd9b6', 9) + go(146, 62, 174, 62, INK) + tile(184, 16, 58, 92, '#f8fafc') + balls([[202, 34], [224, 46], [204, 66], [226, 80], [204, 95]], '#fcd9b6', 9) + big(330, 84, '?', RED, 54), 126);
  var figA3 = card(dot(60, 48, 32, '#f472b6') + path('M60,82 V110', INK, 3) + go(104, 62, 140, 62, INK) + hill(204, 48, 80) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(piston(66, '#ffedd5') + go(108, 62, 132, 62, INK) + piston(174, '#fb923c', true) + big(300, 71, 'p₁V₁ = p₂V₂', INK, 23), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-boyle',
    version: 1,
    minutes: 45,
    summary: q('Khí là vô số phân tử bay loạn và đập vào thành bình. Con dùng ý đó để hiểu áp suất, rồi tính xem khí nở hay co ra sao khi bị ép.', 'A gas is countless molecules flying about and striking the walls. Use this to understand pressure, then work out how gas swells or shrinks when pressed.'),
    terms: [q('mô hình động học phân tử chất khí', 'kinetic model of gases'), q('quá trình đẳng nhiệt', 'isothermal process'), q('định luật Boyle', 'Boyle’s law')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Vũ Tuấn Anh - Vật Lý', verified: '2026-12-27', title: q('Vật lí 12, Bài 9: Định luật Boyle', 'Grade 12 physics: Boyle’s law (Vietnamese)'), url: 'https://www.youtube.com/watch?v=vmjMJ7wpkEo' },
      { kind: 'video', lang: 'en', source: 'EarthPen', verified: '2026-12-27', title: q('Định luật Boyle, hoạt hình (tiếng Anh)', 'Boyle’s Law, animation'), url: 'https://www.youtube.com/watch?v=YQmv272-4yU' }
    ],
    steps: {
      hook: {
        scenario: q('Cả nhà mua gói snack ở Nha Trang rồi lái xe lên Đà Lạt. Tới đèo, gói snack trong cốp căng phồng như sắp nổ, dù không ai mở hay bơm gì vào.', 'Your family buys a packet of crisps in Nha Trang and drives up to Da Lat. On the pass, the packet in the boot is puffed up as if about to burst, though nobody opened or filled it.'),
        prompt: q('Vì sao gói snack phồng lên?', 'Why did the packet puff up?'),
        figure: { svg: figHook, alt: q('Gói snack trước và sau khi lên núi.', 'A crisp packet before and after the climb.') },
        options: [
          { text: q('Snack sinh thêm khí ở trên cao', 'The crisps made extra gas up there') },
          { text: q('Trời lạnh làm khí trong gói nở', 'The cold made the air inside swell') },
          { text: q('Không khí bên ngoài ép nhẹ hơn', 'The air outside presses less') }
        ],
        answer: 2,
        reveal: q('Gói đóng kín nên số phân tử khí bên trong không đổi. Ở dưới biển, không khí ngoài ép mạnh, cân với khí trong gói. Lên cao, bên ngoài ép nhẹ đi, khí trong gói đẩy vỏ phồng ra tới khi hai bên cân nhau trở lại.', 'The packet is sealed, so the number of gas molecules inside is fixed. At sea level the outside air presses hard and balances them. Higher up it presses less, so the gas inside pushes the packet out until both sides balance again.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-boyle/gas-lab',
        tasks: [
          { id: 'p12bo-t1', auto: true, text: q('Mở Áp suất đổi sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What pressure does. Get 4 cases right on the first guess.') },
          { id: 'p12bo-t2', auto: true, text: q('Mở Còn bao nhiêu lít. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many litres. Get 4 cases right on the first guess.') },
          { id: 'p12bo-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: lúc con hít vào, lồng ngực rộng ra hay hẹp lại, và vì sao khí đi vào?', 'Answer for yourself, then tick: as you breathe in, does your chest widen or narrow, and why does air flow in?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Khí là gì', 'What a gas is'), items: [
              { svg: figWild, alt: q('Hạt bay loạn; hạt khói đi gấp khúc.', 'Particles flying wildly; a smoke speck zigzagging.'), text: q('Phân tử khí **chuyển động hỗn loạn, không ngừng**. Hạt khói đi gấp khúc vì bị chúng va từ mọi phía.', 'Gas molecules **move wildly and never stop**. A smoke speck zigzags as they strike it from every side.') },
              { svg: figFar, alt: q('Các hạt ở xa nhau; khí bị nén gọn lại.', 'Particles far apart; a gas squeezed small.'), text: q('Chúng ở **rất xa nhau**, chỗ trống nhiều hơn hạt. Vì vậy khí **dễ nén**, còn nước thì gần như không.', 'They are **very far apart**, with more gap than particle. So gas is **easy to squeeze**, while water hardly is.') },
              { svg: figHit, alt: q('Hạt đập vào tường rồi bật ra; quả bóng căng.', 'Particles bounce off a wall; a taut ball.'), text: q('**Áp suất khí** là tổng của vô số cú đập vào thành bình. Đập càng dày, càng mạnh thì áp suất càng lớn.', '**Gas pressure** is the sum of countless hits on the walls. More hits, or harder ones, mean more pressure.') }
          ] },
          { type: 'check', question: mc('p12bo-c1', 'predict',
            q('Con bịt kín đầu ống tiêm không kim, ấn pít-tông tới khi khí còn nửa chỗ, rồi thả tay ra khỏi pít-tông. Chuyện gì xảy ra?', 'You block the tip of a needle-free syringe and push until the air has half its room, then let go of the plunger. What happens?'),
            [
              [q('Nằm yên, vì khí đã bị ép dẹp', 'It stays; the air is squashed for good'), q('Bóp quả bóng rồi buông thì bóng có dẹp luôn không?', 'Squeeze a ball and let go: does it stay flat?')],
              [q('Pít-tông bật ra gần về chỗ cũ', 'The plunger springs back out'), q('Khí bên trong đang đẩy mạnh hơn không khí ngoài.', 'The air inside pushes harder than the air outside.'), true],
              [q('Pít-tông tự đi vào sâu hơn nữa', 'It slides even farther in by itself'), q('Lúc này phía nào đang đẩy mạnh hơn?', 'Which side is pushing harder now?')],
              [q('Khí biến thành nước trong ống tiêm', 'The air turns into water in the syringe'), q('Con có thấy giọt nước nào không?', 'Do you see any drops?')]
            ],
            q('Người ta dùng tính chất này làm lốp xe và phuộc hơi: ép xuống thì có lực đẩy êm trở lại.', 'Tyres and air springs use this: press down and they push softly back.'),
            { svg: figC1, alt: q('Ống tiêm bị bịt đầu, tay đẩy pít-tông.', 'A blocked syringe and a hand on the plunger.') }) },
          { type: 'chain', title: q('Định luật Boyle', 'Boyle’s law'), items: [
              { svg: figSqueeze, alt: q('Nén khí, nhiệt kế không đổi.', 'Gas is squeezed; the thermometer holds.'), text: q('Giữ nguyên **lượng khí** và **nhiệt độ**, chỉ thay đổi thể tích: đó là quá trình **đẳng nhiệt**.', 'Keep the **amount of gas** and the **temperature** fixed and change just the volume: an **isothermal** process.') },
              { svg: figLaw, alt: q('p nhân hai thì V chia hai.', 'p doubles, V halves.'), text: q('Áp suất **tỉ lệ nghịch** với thể tích: p·V không đổi, hay **p₁V₁ = p₂V₂**.', 'Pressure is **inversely proportional** to volume: p·V is constant, or **p₁V₁ = p₂V₂**.') },
              { svg: figCurve, alt: q('Đường cong đi xuống của p theo V.', 'A falling curve of p against V.'), text: q('Vẽ p theo V được một đường **hypebol**: khí càng bị ép nhỏ, càng khó ép thêm.', 'Plotting p against V gives a **hyperbola**: the smaller the gas gets, the harder it is to squeeze further.') }
          ] },
          { type: 'check', question: mc('p12bo-c2', 'explain',
            q('Khí trong xi lanh bị ép còn nửa chỗ, nhiệt độ vẫn như cũ. Vì sao nó đẩy thành bình mạnh gấp đôi?', 'Gas in a cylinder is squeezed into half the room at the same temperature. Why does it push the walls twice as hard?'),
            [
              [q('Phân tử nặng hơn lúc trước', 'Its molecules got heavier'), q('Ép lại thì mỗi phân tử có thêm gì không?', 'Does squeezing add anything to a molecule?')],
              [q('Phân tử nở to ra gấp đôi', 'Its molecules swelled to double'), q('Thứ gì thay đổi: hạt, hay chỗ trống giữa hạt?', 'What changes: the particles or the gaps?')],
              [q('Phân tử đập vào thành dày hơn', 'Hits on the walls come thicker'), q('Cùng số hạt trong nửa chỗ thì mỗi giây va chạm gấp đôi.', 'The same molecules in half the room hit twice as often.'), true],
              [q('Phân tử chạy nhanh gấp đôi', 'Its molecules run twice as fast'), q('Nhiệt độ như cũ thì tốc độ trung bình có đổi không?', 'At the same temperature, does average speed change?')]
            ],
            q('Áp suất khí chính là vô số cú đập li ti đó cộng lại. Lốp xe đỡ được cả chiếc xe là nhờ vậy.', 'Gas pressure is just countless tiny hits added up. That is how tyres carry a whole car.'),
            { svg: figC2, alt: q('Xi lanh rộng, rồi hẹp lại.', 'A roomy cylinder, then a tight one.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBreath, alt: q('Phổi; ngực rộng ra và hẹp lại.', 'Lungs; the chest widening and narrowing.'), text: q('**Hít thở**: ngực rộng ra, áp suất trong phổi giảm, không khí tràn vào. Ngực hẹp lại thì khí bị đẩy ra.', '**Breathing**: the chest widens, lung pressure falls and air flows in. It narrows and air is pushed out.') },
              { svg: figDeep, alt: q('Bọt khí to dần khi nổi lên.', 'A bubble growing as it rises.'), text: q('**Dưới nước**: bọt khí nổi lên thì to dần, vì nước đè nhẹ dần. Người lặn phải tính tới điều này.', '**Under water**: a rising bubble grows, as water presses less and less. Divers must plan for this.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Định luật này đúng với khí loãng. Nén quá mạnh, các phân tử sát nhau, hút nhau và chiếm chỗ đáng kể, nên số thật lệch đi.', 'The law holds for thin gases. Squeezed very hard, molecules crowd, attract and take up real space, so true values drift from it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nén còn nửa chỗ; công thức Boyle.', 'Squeezed to half the room; Boyle’s formula.') },
        keyPoints: [
          { svg: figHit, alt: q('Hạt đập vào thành.', 'Particles hitting a wall.'), text: q('Áp suất khí do phân tử đập vào thành bình.', 'Gas pressure comes from molecules hitting walls.') },
          { svg: figSqueeze, alt: q('Nhiệt độ giữ nguyên.', 'Temperature held.'), text: q('Chỉ dùng khi lượng khí và nhiệt độ không đổi.', 'Use it just for fixed amount and temperature.') },
          { svg: figLaw, alt: q('Tích không đổi.', 'A constant product.'), text: q('p₁V₁ = p₂V₂: ép gấp đôi, còn một nửa.', 'p₁V₁ = p₂V₂: twice the pressure, half the volume.') }
        ],
        links: [
          { lesson: 'p12-states', note: q('Ở thể khí, các hạt cách nhau rất xa.', 'In a gas the particles are very far apart.') },
          { lesson: 'p10-pressure', note: q('Vì sao càng xuống sâu, nước đè càng mạnh.', 'Why water presses harder the deeper you go.') }
        ]
      },
      practice: {
        questions: [
          mc('p12bo-p1', 'find-error',
            q('Lộc vẽ khí trong bình kín thành các hạt nằm yên một lớp dưới đáy. Hình vẽ sai ở đâu?', 'Loc draws the gas in a sealed jar as particles lying still in a layer at the bottom. What is wrong?'),
            [
              [q('Hạt khí phải to bằng hòn bi', 'They should be as big as marbles'), q('Có ai nhìn thấy hạt khí bằng mắt thường không?', 'Can anyone see gas particles by eye?')],
              [q('Bình kín thì bên trong không có gì', 'A sealed jar has nothing in it'), q('Mở hũ gia vị ra, mùi từ đâu bay tới?', 'Open a spice jar: where does the smell come from?')],
              [q('Hạt khí phải dính thành một khối', 'They should stick in one lump'), q('Dính một khối là thể nào?', 'Which state sticks in one lump?')],
              [q('Chúng bay loạn xạ, chiếm hết bình', 'They fly about and fill the whole jar'), q('Tốc độ cỡ vài trăm mét mỗi giây, va vào nhau liên tục.', 'At a few hundred metres a second, they collide nonstop.'), true]
            ],
            q('Nếu khí nằm yên dưới đáy thì ở trên cao con không có gì để thở.', 'If gas lay still at the bottom, there would be nothing to breathe higher up.'),
            { svg: figP1, alt: q('Bình có một lớp hạt ở đáy.', 'A jar with a layer of particles at the bottom.') }),
          mc('p12bo-p2', 'what-if',
            q('Một người lặn bình hơi hít đầy phổi ở độ sâu 10 m, rồi nín thở bơi thẳng lên mặt nước. Điều gì có thể xảy ra?', 'A scuba diver fills their lungs at 10 m, then holds their breath and swims straight up. What may happen?'),
            [
              [q('Phổi xẹp lại vì khí biến đi đâu mất', 'Lungs shrink as the air vanishes'), q('Nín thở thì khí có lối nào để ra không?', 'Holding your breath, has the air a way out?')],
              [q('Không sao, nín thở là an toàn nhất', 'Nothing; holding your breath is safest'), q('Nước đè nhẹ dần thì khí trong phổi làm gì?', 'As water presses less, what does lung air do?')],
              [q('Khí nở ra, có thể làm rách phổi', 'The air expands and may tear a lung'), q('Từ 10 m lên mặt nước, áp suất giảm còn một nửa.', 'From 10 m to the surface, pressure halves.'), true],
              [q('Người chìm xuống vì khí nặng thêm', 'They sink as the air gets heavier'), q('Khí nở ra thì người nổi hơn hay chìm hơn?', 'With expanding air, do you float more or less?')]
            ],
            q('Luật số một của lặn bình hơi: thở đều, không bao giờ nín thở, và lên thật chậm. Chỉ lặn khi có người hướng dẫn.', 'Rule one of scuba: breathe steadily, never hold your breath, and rise slowly. Dive just with a trained guide.'),
            { svg: figP2, alt: q('Người lặn dưới nước bơi lên.', 'A diver swimming up.') }),
          mc('p12bo-p3', 'explain',
            q('Đo một lượng khí, giữ nguyên nhiệt độ: 10 mL thì 120 kPa, 20 mL thì 60 kPa, 30 mL thì 40 kPa. Ba lần đo có gì chung?', 'One sample of gas at fixed temperature: 10 mL at 120 kPa, 20 mL at 60 kPa, 30 mL at 40 kPa. What do the three share?'),
            [
              [q('Cộng hai số lại đều như nhau', 'The two numbers add to the same'), q('10 cộng 120 có bằng 20 cộng 60 không?', 'Does 10 plus 120 equal 20 plus 60?')],
              [q('Nhân hai số lại đều được 1200', 'The two numbers multiply to 1200'), q('Thể tích tăng mấy lần thì áp suất giảm bấy nhiêu lần.', 'Volume up by a factor, pressure down by the same.'), true],
              [q('Chia hai số cho nhau đều được 12', 'Dividing one by the other gives 12'), q('120 chia 10 là 12. Còn 60 chia 20?', '120 over 10 is 12. And 60 over 20?')],
              [q('Không có gì chung, số nào cũng khác', 'Nothing at all; every number differs'), q('Con đã thử đủ bốn phép tính chưa?', 'Have you tried all four operations?')]
            ],
            q('Robert Boyle tìm ra quy luật này từ năm 1662, chỉ với ống thuỷ tinh cong và thuỷ ngân.', 'Robert Boyle found this rule in 1662 with just a bent glass tube and mercury.'),
            { svg: figP3, alt: q('Ba cặp số đo.', 'Three pairs of readings.') }),
          {
            id: 'p12bo-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bình lặn 12 L chứa khí nén ở 200 atm. Xả hết ra ngoài ở 1 atm, cùng nhiệt độ, lượng khí này chiếm bao nhiêu lít?', 'A 12 L diving tank holds air at 200 atm. Let out at 1 atm and the same temperature, how many litres does this air fill?'),
            figure: { svg: figP4, alt: q('Bình lặn và khí bay ra.', 'A diving tank and escaping air.') },
            answer: 2400, tolerance: 0, unit: q('L', 'L'),
            commonErrors: [
              { value: 212, feedback: q('Con cộng thể tích với áp suất được không?', 'Can you add a volume to a pressure?') },
              { value: 200, feedback: q('Đó là nếu bình chỉ có 1 L. Bình này mấy lít?', 'That is for a 1 L tank. How big is this one?') }
            ],
            wrongFeedback: q('Áp suất giảm mấy lần thì thể tích tăng bấy nhiêu lần.', 'Pressure falls by some factor; volume grows by the same.'),
            hint: q('p₁V₁ = p₂V₂.', 'p₁V₁ = p₂V₂.'),
            explain: q('200 × 12 = 2400 L, nhiều bằng khoảng một tủ quần áo lớn. Ở gần mặt nước, mỗi phút một người thở chừng 20 L.', '200 × 12 = 2400 L, about a large wardrobe full. Near the surface a diver breathes some 20 L a minute.')
          },
          {
            id: 'p12bo-p5', type: 'order', kind: 'predict',
            prompt: q('Con kiểm tra định luật bằng ống tiêm nối với máy đo áp suất. Xếp thứ tự các bước.', 'You test the law with a syringe joined to a pressure meter. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nối kín ống với máy, ghi số đầu tiên', 'Seal the syringe to the meter, note the first values') },
              { text: q('Ấn thật chậm tới vạch kế tiếp', 'Push very slowly to the next mark') },
              { text: q('Chờ số đứng yên rồi ghi áp suất', 'Wait for a steady reading and note it') },
              { text: q('Đủ số đo, nhân từng cặp rồi so', 'With all readings in, multiply each pair and compare') }
            ],
            wrongFeedback: q('Phải có gì trong sổ thì mới nhân được?', 'What must be in your notes before you can multiply?'),
            hint: q('Nối, ấn, chờ, tính.', 'Seal, push, wait, work out.'),
            explain: q('Phải ấn chậm vì ép nhanh thì khí nóng lên, nhiệt độ không còn giữ nguyên và tích sẽ lệch.', 'Push slowly: a quick squeeze heats the air, temperature is no longer fixed, and the product drifts.')
          },
          mc('p12bo-p6', 'compute',
            q('Quả bóng chứa 20 L khí ở mặt nước. Kéo xuống 30 m, áp suất gấp 4 lần, nhiệt độ như cũ. Bóng còn bao nhiêu lít?', 'A balloon holds 20 L of air at the surface. Pulled down to 30 m, the pressure is 4 times as great at the same temperature. How many litres now?'),
            [
              [q('5 L', '5 L'), q('Áp suất gấp bốn thì thể tích còn một phần tư.', 'Four times the pressure, a quarter of the volume.'), true],
              [q('80 L', '80 L'), q('Bị ép mạnh hơn mà bóng lại to ra sao?', 'Pressed harder, would it grow?')],
              [q('16 L', '16 L'), q('Con trừ đi 4. Quan hệ này là trừ hay chia?', 'You took 4 away. Is this about subtracting?')],
              [q('24 L', '24 L'), q('Con cộng thêm 4 vì lí do gì?', 'Why did you add 4?')]
            ],
            q('20 : 4 = 5 L. Cứ xuống thêm khoảng 10 m nước, áp suất tăng chừng 1 atm.', '20 : 4 = 5 L. Each 10 m or so of water adds about 1 atm.'),
            { svg: figP6, alt: q('Bóng bị kéo xuống nước.', 'A balloon pulled under water.') })
        ]
      },
      apply: {
        intro: q('Đau tai trên máy bay, sân chơi có tường, và bóng bay lên Đà Lạt.', 'Sore ears on a plane, a walled yard, and balloons going to Da Lat.'),
        questions: [
          mc('p12bo-a1', 'real-world',
            q('Máy bay đang hạ cánh, em con kêu đau tai. Áp suất trong khoang đang tăng dần. Con giúp em thế nào?', 'The plane is landing and your sibling’s ears hurt. Cabin pressure is rising. How do you help?'),
            [
              [q('Bảo em nuốt nước, ngáp hoặc nhai kẹo', 'Have them swallow water, yawn or chew gum'), q('Mỗi lần nuốt, ống nối tai với họng mở ra cho khí vào.', 'Each swallow opens the tube from throat to ear, letting air in.'), true],
              [q('Bịt chặt hai tai em lại tới khi đáp xong', 'Press both ears shut until you have landed'), q('Bịt bên ngoài thì khí có vào được tai giữa không?', 'Does covering the outside let air into the middle ear?')],
              [q('Bảo em nín thở, ngồi yên không nuốt gì', 'Tell them to hold still and not swallow'), q('Lúc không nuốt, ống nối tai có mở ra không?', 'Does the ear tube open without swallowing?')],
              [q('Cho em ngủ thật say để khỏi thấy đau', 'Let them sleep deeply so it will not hurt'), q('Khi ngủ người ta nuốt nhiều hơn hay ít hơn?', 'Do people swallow more or less in sleep?')]
            ],
            q('Em bé thì cho bú lúc hạ cánh. Đang nghẹt mũi nặng hoặc viêm tai thì hỏi bác sĩ trước khi bay.', 'Feed babies during landing. With a badly blocked nose or an ear infection, ask a doctor before flying.'),
            { svg: figA1, alt: q('Máy bay đang hạ, một em nhỏ.', 'A landing plane and a child.') }),
          mc('p12bo-a2', 'connect',
            q('Bốn mươi bạn bịt mắt chạy lung tung trong sân có tường bao. Kéo tường lại còn nửa sân, tốc độ chạy như cũ, tiếng va vào tường dày gấp đôi. Giống điều gì?', 'Forty blindfolded pupils run about in a walled yard. Move the wall in to halve the yard; at the same speed, bumps on the wall come twice as often. What is this like?'),
            [
              [q('Khí lạnh đi rồi hoá lỏng', 'Gas cooling into liquid'), q('Các bạn có chạy chậm lại không?', 'Do the pupils slow down?')],
              [q('Nước đá tan thành nước', 'Ice melting into water'), q('Lúc đầu các bạn có đứng thành hàng không?', 'Were they standing in rows at first?')],
              [q('Bơm thêm khí vào lốp', 'Pumping more air into a tyre'), q('Có thêm bạn nào vào sân không?', 'Did more pupils come in?')],
              [q('Nén khí mà giữ nhiệt độ', 'Squeezing gas, no warmer'), q('Cùng số hạt, cùng tốc độ, chỉ hẹp chỗ hơn.', 'Same number, same speed, just less room.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn chạy mãi thì mệt, còn phân tử va nhau hoài vẫn không chậm lại.', 'The picture breaks at one point: pupils tire, while molecules collide forever without slowing.'),
            { svg: figA2, alt: q('Sân rộng rồi hẹp, các bạn chạy.', 'A wide then narrow yard with running pupils.') }),
          {
            id: 'p12bo-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà con ở Nha Trang. Em con bơm bóng bay thật căng để mang lên Đà Lạt trang trí sinh nhật. Con khuyên em thế nào, và vì sao?', 'You live in Nha Trang. Your sibling blows balloons up very tight to take to Da Lat for a birthday. What do you advise, and why?'),
            figure: { svg: figA3, alt: q('Bóng bay căng và ngọn núi.', 'A tight balloon and a mountain.') },
            points: [
              q('Lên cao, không khí bên ngoài ép nhẹ hơn.', 'Higher up, the outside air presses less.'),
              q('Khí trong bóng nở ra, vỏ căng thêm, dễ nổ.', 'Air in the balloon expands; the skin stretches and may burst.'),
              q('Bơm vơi thôi, hoặc tới nơi mới bơm.', 'Fill them loosely, or blow them up on arrival.')
            ],
            model: q('Em đừng bơm căng. Đà Lạt cao khoảng 1500 m, không khí ép nhẹ hơn, nên khí trong bóng nở ra chừng một phần sáu. Bóng đang căng sẵn thì dễ nổ trên xe, làm tài xế giật mình. Mình mang bóng xẹp theo, tới nơi hãy bơm, vừa gọn vừa an toàn.', 'Do not fill them tight. Da Lat is about 1500 m up, where air presses less, so the air inside grows by about a sixth. A tight balloon may burst in the car and startle the driver. Take them flat and blow them up there: neater and safer.'),
            explain: q('Trên đó trời mát hơn nên khí co lại một chút, nhưng phần nở do áp suất giảm vẫn lớn hơn.', 'It is cooler up there, so the air shrinks a little, but the growth from lower pressure is larger.')
          }
        ],
        mission: q('Xin một ống tiêm nhựa mới, không kim. Kéo pít-tông tới giữa ống, bịt đầu bằng ngón tay, rồi ấn và kéo thử. Bỏ một viên kẹo dẻo xốp vào trong, làm lại: viên kẹo thay đổi thế nào?', 'Get a new plastic syringe with no needle. Pull the plunger halfway, block the tip with a finger, then push and pull. Put a marshmallow inside and repeat: how does it change?')
      },
      review: {
        cards: [
          { id: 'p12bo-r1', front: q('Áp suất khí sinh ra từ đâu?', 'Where does gas pressure come from?'), back: q('Từ vô số phân tử đập vào thành bình.', 'From countless molecules hitting the walls.') },
          { id: 'p12bo-r2', front: q('Định luật Boyle viết thế nào?', 'How is Boyle’s law written?'), back: q('p₁V₁ = p₂V₂.', 'p₁V₁ = p₂V₂.') },
          { id: 'p12bo-r3', front: q('Khi nào được dùng định luật Boyle?', 'When may you use Boyle’s law?'), back: q('Khi lượng khí và nhiệt độ không đổi.', 'When amount and temperature are fixed.') },
          { id: 'p12bo-r4', front: q('Vì sao khí dễ nén hơn nước?', 'Why is gas easier to squeeze than water?'), back: q('Giữa các phân tử khí có rất nhiều chỗ trống.', 'There is a lot of empty space between gas molecules.') },
          { id: 'p12bo-r5', front: q('Lặn bình hơi thì điều gì cấm làm?', 'In scuba diving, what must you never do?'), back: q('Nín thở khi đang nổi lên.', 'Hold your breath while rising.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
