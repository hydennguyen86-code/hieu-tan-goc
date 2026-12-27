/* Lesson: c12-metals — Cấu tạo và tính chất của kim loại (Hoá học 12, Chương 6, Bài 18 và 19). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-metals/metal-lab'].model, D = M.draw;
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
  function rod(x, y, c, h) { return tile(x - 8, y, 16, h || 62, c); }
  function ions(x, y, n, m, c, shift) { var s = '', i, j; for (j = 0; j < m; j += 1) for (i = 0; i < n; i += 1) s += dot(x + i * 28 + (j === 0 ? (shift || 0) : 0), y + j * 28, 10, c || '#fbbf24'); return s; }
  function es(pts) { return pts.map(function (p) { return dot(p[0], p[1], 4, '#2563eb'); }).join(''); }
  function hammer(x, y) { return tile(x, y, 44, 22, '#64748b') + tile(x + 17, y + 22, 9, 42, '#a16207'); }

  var figHook = card(hammer(34, 24) + sep(108) + path('M136,70 L160,48 L232,48 L212,74 Z', '#ca8a04', 4) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSea = card(ions(60, 34, 5, 3) + es([[74, 48], [102, 48], [130, 48], [158, 48], [74, 76], [102, 76], [130, 76], [158, 76]]) + sep(206) + dot(240, 44, 12, '#fbbf24') + big(306, 54, 'Mⁿ⁺', INK, 30) + dot(240, 90, 5, '#2563eb') + big(306, 100, 'e⁻', '#2563eb', 30), 126);
  var figCarry = card(tile(30, 40, 150, 46, '#fed7aa') + es([[52, 54], [88, 72], [120, 54], [154, 70]]) + go(40, 102, 170, 102, '#2563eb') + sep(208) + tile(240, 52, 110, 14, '#94a3b8') + fire(262, 104, 1) + go(284, 88, 348, 88, RED), 126);
  var figSlide = card(ions(40, 36, 4, 3) + go(156, 62, 200, 62, INK) + ions(226, 36, 4, 3, '#fbbf24', 28), 126);

  /* learning part 2 */
  var figGive = card(dot(56, 62, 26, '#fbbf24') + go(92, 62, 140, 62, INK) + dot(176, 62, 20, '#fde68a') + sep(214) + big(242, 74, 'M', INK, 32) + go(268, 62, 300, 62, INK) + big(344, 74, 'Mⁿ⁺', INK, 32), 126);
  var figPush = card(rod(56, 24, '#94a3b8', 78) + tile(36, 58, 40, 44, '#93c5fd') + sep(112) + big(168, 74, 'Fe', INK, 34) + go(204, 62, 250, 62, INK) + big(304, 74, 'Cu²⁺', '#c2410c', 34), 126);
  var figShell = card(tile(34, 34, 96, 58, '#e2e8f0') + tile(44, 44, 76, 38, '#94a3b8') + sep(164) + big(222, 74, 'Al₂O₃', INK, 30) + sep(280) + drop(334, 62), 126);

  /* where you meet it */
  var figBest = card(big(52, 74, 'W', INK, 34) + fire(94, 88, 1) + sep(130) + big(172, 74, 'Hg', INK, 34) + drop(216, 62) + sep(248) + big(290, 74, 'Ag', INK, 34) + path('M348,28 L334,62 H352 L338,98', '#f59e0b', 6), 126);
  var figLines = card(path('M60,106 V24 M32,40 H88', INK, 5) + path('M88,40 Q130,64 172,40', '#94a3b8', 4) + path('M172,106 V24', INK, 5) + sep(208) + big(252, 74, 'Al', INK, 34) + sep(294) + big(344, 74, 'Cu', '#c2410c', 34), 126);

  /* questions */
  var figC1 = card(rod(56, 32, '#c2410c', 62) + sep(98) + tile(128, 42, 62, 46, '#fff') + dot(146, 60, 4, '#cbd5e1') + dot(168, 72, 4, '#cbd5e1') + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(tile(40, 44, 74, 58, '#3b82f6') + dot(77, 26, 10, '#e2e8f0') + sep(146) + big(200, 74, 'Na', INK, 36) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(tile(34, 38, 60, 48, '#94a3b8') + sep(128) + tile(156, 58, 76, 44, '#bae6fd') + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(path('M30,46 Q70,20 110,46 Q150,72 190,46', '#c2410c', 6) + fire(110, 98, 1) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(34, 24, 54, 80, '#e2e8f0') + tile(44, 34, 34, 60, '#bae6fd') + sep(116) + tile(144, 24, 54, 80, '#92400e') + tile(154, 34, 34, 60, '#bae6fd') + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rod(70, 20, '#94a3b8', 82) + tile(40, 52, 60, 50, '#3b82f6') + sep(136) + big(196, 74, 'Fe', INK, 36) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tile(34, 44, 62, 40, '#facc15') + sep(128) + tile(160, 24, 44, 80, '#fff') + tile(160, 58, 44, 46, '#7dd3fc') + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M40,30 L84,66 M96,76 L116,92', '#94a3b8', 9) + sep(144) + dot(178, 80, 9, '#cbd5e1') + dot(204, 60, 7, '#cbd5e1') + dot(224, 88, 8, '#cbd5e1') + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(30, 80, 190, 14, '#facc15') + [48, 76, 104, 132, 160, 188].map(function (x) { return dot(x + 7, 66, 11, '#94a3b8'); }).join('') + go(70, 32, 180, 32, INK) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(pot(80, 74, '#cbd5e1') + sep(150) + tile(172, 44, 76, 12, '#e2e8f0') + tile(172, 58, 76, 12, '#94a3b8') + tile(172, 72, 76, 12, '#e2e8f0') + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ions(40, 34, 4, 3) + es([[54, 48], [82, 48], [110, 48], [54, 76], [82, 76], [110, 76]]) + sep(160) + big(226, 74, 'Mⁿ⁺', INK, 32) + sep(292) + tile(318, 50, 50, 28, '#94a3b8'), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-metals',
    version: 1,
    minutes: 45,
    summary: q('Trong kim loại có một biển electron chạy tự do. Nhờ nó mà kim loại sáng, dẫn điện, dát mỏng được, và dễ nhường electron khi phản ứng.', 'Inside a metal is a sea of free electrons. It makes metals shine, conduct, flatten, and give away electrons when they react.'),
    terms: [q('liên kết kim loại', 'metallic bond'), q('electron tự do', 'free electron'), q('tính dẻo', 'malleability'), q('tính khử', 'reducing nature')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 19: Tính chất vật lí và tính chất hoá học của kim loại', 'Grade 12 chemistry: physical and chemical properties of metals (Vietnamese)'), url: 'https://www.youtube.com/watch?v=D5OosK53G6E' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Liên kết kim loại là gì (tiếng Anh)', 'What Are Metallic Bonds'), url: 'https://www.youtube.com/watch?v=S08qdOTd0w0' }
    ],
    steps: {
      hook: {
        scenario: q('Ở làng Kiêu Kỵ, Hà Nội, thợ đập búa hàng giờ lên miếng vàng nhỏ, cho tới khi nó mỏng đến mức hơi thở cũng thổi bay. Đập một cục muối thì nó vỡ vụn ngay.', 'In Kieu Ky village in Ha Noi, workers hammer a small piece of gold for hours, until it is so thin that a breath blows it away. Hit a lump of salt and it shatters at once.'),
        prompt: q('Vì sao vàng không vỡ?', 'Why does gold not shatter?'),
        figure: { svg: figHook, alt: q('Cái búa và lá vàng mỏng.', 'A hammer and a thin gold leaf.') },
        options: [
          { text: q('Vàng đắt nên người ta đập nhẹ tay', 'Gold is costly, so they tap softly') },
          { text: q('Các lớp trượt đi mà vẫn dính nhau', 'Its layers slide and still hold on') },
          { text: q('Búa làm vàng nóng chảy ra', 'The hammer melts the gold') }
        ],
        answer: 2,
        reveal: q('Ion vàng xếp thành lớp, ngâm trong biển electron chung. Bị đập, các lớp trượt lên nhau, electron vẫn giữ chúng lại nên miếng vàng chỉ mỏng đi. Muối thì khác: các lớp lệch đi một chút là ion cùng dấu nằm cạnh nhau, đẩy nhau ra, và cục muối vỡ.', 'Gold ions lie in layers bathed in a shared sea of electrons. When hit, the layers slide and the electrons still hold them, so the gold just gets thinner. Salt differs: shift a layer slightly and like charges sit side by side, push apart, and the lump shatters.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-metals/metal-lab',
        tasks: [
          { id: 'c12ml-t1', auto: true, text: q('Mở Ai sủi khí. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who fizzes. Get 4 cases right on the first guess.') },
          { id: 'c12ml-t2', auto: true, text: q('Mở Nhờ tính nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which property. Get 4 cases right on the first guess.') },
          { id: 'c12ml-t3', auto: false, text: q('Sờ cái muỗng inox và cái đũa gỗ để cùng chỗ. Cái nào lạnh tay hơn? Nhiệt độ hai cái có khác nhau không? Làm xong thì đánh dấu.', 'Touch a steel spoon and a wooden chopstick left in the same place. Which feels colder? Are their temperatures different? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Biển electron', 'A sea of electrons'), items: [
              { svg: figSea, alt: q('Ion dương xếp hàng, electron chạy giữa.', 'Plus ions in rows with electrons between.'), text: q('**Liên kết kim loại**: các **ion dương** nằm ở nút mạng, được giữ lại bởi **electron tự do** chạy khắp khối.', '**Metallic bonding**: **plus ions** sit at lattice points, held by **free electrons** roaming the whole piece.') },
              { svg: figCarry, alt: q('Dòng electron và nhiệt lan đi.', 'Electrons flowing and heat spreading.'), text: q('Electron tự do mang **điện** và **nhiệt** đi nhanh, lại hắt ánh sáng trở ra nên có **ánh kim**.', 'Free electrons carry **current** and **heat** quickly, and throw light back, giving a **metallic shine**.') },
              { svg: figSlide, alt: q('Một lớp ion trượt sang bên.', 'One layer of ions slides over.'), text: q('**Tính dẻo**: bị đập hay kéo, các lớp ion **trượt** lên nhau mà không rời ra. Vàng dẻo nhất.', '**Malleability**: when hit or pulled, ion layers **slide** without coming apart. Gold is the most malleable.') }
          ] },
          { type: 'check', question: mc('c12ml-c1', 'explain',
            q('Sợi dây đồng rắn dẫn điện rất tốt. Hạt muối ăn cũng rắn, cũng có ion, mà không dẫn điện. Khác nhau ở đâu?', 'A solid copper wire conducts well. A salt grain is solid too and has ions, yet it does not conduct. What is the difference?'),
            [
              [q('Đồng có màu đỏ nên hút được dòng điện', 'Copper is red, so it attracts current'), q('Nhôm màu trắng có dẫn điện không?', 'Does white aluminium conduct?')],
              [q('Trong đồng có electron chạy tự do khắp khối', 'Copper has electrons roaming the whole piece'), q('Trong muối, ion và electron đều bị giữ tại chỗ.', 'In salt, ions and electrons are all held in place.'), true],
              [q('Ion đồng rời chỗ và chạy dọc theo sợi dây', 'Copper ions leave their places and run along'), q('Dùng dây lâu năm, đồng có dồn về một đầu không?', 'After years of use, does copper pile up at one end?')],
              [q('Hạt muối nhỏ quá nên dòng điện không vào được', 'A salt grain is too small for current to enter'), q('Một tảng muối lớn thì có dẫn điện không?', 'Would a big block of salt conduct?')]
            ],
            q('Dây điện dùng hàng chục năm vẫn còn nguyên đồng. Thứ chạy qua chỉ là electron.', 'A wire used for decades still has all its copper. Just electrons pass through.'),
            { svg: figC1, alt: q('Thanh đồng và khối muối.', 'A copper rod and a block of salt.') }) },
          { type: 'chain', title: q('Kim loại thích nhường', 'Metals like to give'), items: [
              { svg: figGive, alt: q('Nguyên tử mất electron thành ion nhỏ hơn.', 'An atom loses electrons and becomes a smaller ion.'), text: q('Kim loại có **tính khử**: dễ **nhường electron** thành ion dương. Thế điện cực càng thấp, nhường càng dễ.', 'Metals are **reducing**: they **give electrons** and become plus ions. The lower the potential, the more easily.') },
              { svg: figPush, alt: q('Sắt đẩy ion đồng.', 'Iron displacing copper ions.'), text: q('Kim loại có thế **dưới 0 V** đẩy được **H₂** khỏi acid loãng, và đẩy kim loại **đứng cao hơn** khỏi muối.', 'Metals **below 0 V** push **H₂** out of dilute acids, and push metals **higher up** out of their salts.') },
              { svg: figShell, alt: q('Lớp oxide bọc nhôm, nước không vào được.', 'An oxide skin round aluminium keeps water out.'), text: q('**Al, Cr** có lớp oxide mỏng, kín che chở. **HNO₃ đặc, nguội** cũng làm **Al, Fe, Cr** trơ ra.', '**Al and Cr** wear a thin, tight oxide skin. **Cold, concentrated HNO₃** also makes **Al, Fe and Cr** passive.') }
          ] },
          { type: 'check', question: mc('c12ml-c2', 'predict',
            q('Sắt đẩy được đồng ra khỏi dung dịch CuSO₄. Sodium còn hoạt động mạnh hơn sắt nhiều. Thả mẩu sodium vào dung dịch CuSO₄ thì thấy gì?', 'Iron pushes copper out of CuSO₄ solution. Sodium is far more active than iron. What do you see if a bit of sodium goes into CuSO₄ solution?'),
            [
              [q('Đồng đỏ bám đầy quanh mẩu sodium', 'Red copper coats the sodium'), q('Trong dung dịch, sodium gặp chất nào nhiều nhất trước?', 'In the solution, what does sodium meet most of first?')],
              [q('Không có gì, sodium nằm yên dưới đáy', 'Nothing; it lies at the bottom'), q('Thế của sodium rất thấp. Nó có chịu nằm yên không?', 'Its potential is very low. Would it sit still?')],
              [q('Sủi khí, rồi có chất rắn xanh lơ', 'Fizzing, then a blue solid'), q('Na gặp nước trước, ra NaOH và H₂; NaOH tạo Cu(OH)₂.', 'Na meets water first, giving NaOH and H₂; NaOH makes Cu(OH)₂.'), true],
              [q('Dung dịch đông lại thành một khối', 'The solution sets into a lump'), q('Có nhiệt nào bị lấy đi khỏi dung dịch không?', 'Is any heat being taken out of the solution?')]
            ],
            q('Vì vậy kim loại dùng để đẩy kim loại khác ra khỏi muối phải là loại không phản ứng với nước lạnh. Sodium gặp nước có thể nổ, không được thử.', 'So a metal used to push another out of its salt must not react with cold water. Sodium in water can explode; never try it.'),
            { svg: figC2, alt: q('Mẩu sodium trên dung dịch xanh.', 'A bit of sodium above a blue solution.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBest, alt: q('W chịu nóng, Hg lỏng, Ag dẫn điện.', 'W stands heat, Hg is liquid, Ag conducts.'), text: q('**W** nóng chảy ở khoảng 3 400 °C, **Hg** lỏng ở nhiệt độ phòng, **Ag** dẫn điện tốt nhất, **Cr** cứng nhất.', '**W** melts at about 3 400 °C, **Hg** is liquid at room temperature, **Ag** conducts best, **Cr** is the hardest.') },
              { svg: figLines, alt: q('Dây cao thế bằng nhôm, dây trong nhà bằng đồng.', 'Aluminium power lines, copper house wires.'), text: q('Dây **cao thế** làm bằng **nhôm** cho nhẹ cột. Dây **trong nhà** bằng **đồng**: dẫn tốt, bẻ không gãy.', '**Power lines** use **aluminium** to spare the pylons. **House wires** use **copper**: it conducts well and bends without snapping.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Biển electron là hình ảnh đơn giản. Nó giải thích được dẫn điện, dát mỏng, nhưng không nói vì sao đồng đỏ, vàng vàng.', 'The electron sea is a simple picture. It explains conducting and flattening, but not why copper is red and gold yellow.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mạng ion, biển electron, và sự nhường electron.', 'An ion lattice, the electron sea, and giving electrons.') },
        keyPoints: [
          { svg: figSea, alt: q('Biển electron.', 'The electron sea.'), text: q('Ion dương được giữ bởi electron tự do chạy khắp khối.', 'Plus ions are held by free electrons roaming the piece.') },
          { svg: figCarry, alt: q('Dẫn điện, nhiệt.', 'Conducting.'), text: q('Electron tự do làm kim loại dẫn điện, dẫn nhiệt, sáng.', 'Free electrons make metals conduct and shine.') },
          { svg: figGive, alt: q('Nhường electron.', 'Giving electrons.'), text: q('Kim loại có tính khử, thế càng thấp càng mạnh.', 'Metals are reducing, more so at lower potentials.') }
        ],
        links: [
          { lesson: 'c12-battery', note: q('Thang thế điện cực cho biết kim loại nào nhường trước.', 'The potential ladder shows which metal gives first.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ml-p1', 'find-error',
            q('Một bạn viết: “Kim loại nào ở nhiệt độ phòng cũng rắn, cứng và chìm trong nước.” Câu này sai vì sao?', 'A classmate writes: “At room temperature every metal is solid, hard, and sinks in water.” Why is this wrong?'),
            [
              [q('Kim loại nào cũng nổi trên nước', 'All metals float on water'), q('Thả đồng xu vào ly nước thì sao?', 'What does a coin do in a glass of water?')],
              [q('Kim loại nào cũng mềm như sáp', 'All metals are soft as wax'), q('Lưỡi dao thép cắt được sáp hay ngược lại?', 'Does a steel blade cut wax, or wax the blade?')],
              [q('Kim loại nào cũng lỏng khi trời nóng', 'All metals melt outside on a hot day'), q('Cầu sắt giữa trưa hè có chảy không?', 'Does an iron bridge melt at noon in summer?')],
              [q('Thuỷ ngân thì lỏng, sodium thì mềm và nhẹ', 'Mercury is liquid, sodium soft'), q('Một ví dụ ngược là đủ để câu “nào cũng” sai.', 'One counter-example is enough to break “every”.'), true]
            ],
            q('Lithium nhẹ đến mức nổi cả trên dầu. Osmium thì nặng gấp đôi chì cùng thể tích.', 'Lithium is so light that it floats even on oil. Osmium weighs twice as much as lead of the same volume.'),
            { svg: figP1, alt: q('Khối kim loại và ly nước.', 'A metal block and a tub of water.') }),
          mc('c12ml-p2', 'what-if',
            q('Hơ nóng một sợi dây đồng đang có dòng điện chạy qua. Dây còn rắn. Khả năng dẫn điện của nó thay đổi thế nào?', 'You heat a copper wire that is carrying a current. It stays solid. How does its ability to conduct change?'),
            [
              [q('Tốt hơn hẳn', 'Much better'), q('Ion rung mạnh thì electron dễ đi hay khó đi?', 'When ions shake hard, is it easier for electrons?')],
              [q('Mất hoàn toàn', 'Lost entirely'), q('Dây tóc bóng đèn sáng rực có còn dẫn điện không?', 'Does a glowing bulb filament still conduct?')],
              [q('Kém đi', 'A bit worse'), q('Ion rung mạnh hơn, electron va nhiều hơn.', 'Ions shake more, so electrons bump more.'), true],
              [q('Y như cũ', 'The same'), q('Ion trong dây nóng và dây nguội rung như nhau không?', 'Do ions shake equally in hot and cold wire?')]
            ],
            q('Ngược lại, làm thật lạnh thì một số kim loại dẫn điện mà không cản chút nào. Máy chụp MRI dùng cuộn dây như vậy.', 'The other way round, some metals made very cold conduct with no resistance at all. MRI scanners use such coils.'),
            { svg: figP2, alt: q('Sợi dây đồng trên lửa.', 'A copper wire over a flame.') }),
          mc('c12ml-p3', 'explain',
            q('Nhôm dễ nhường electron hơn sắt. Vậy mà cửa nhôm phơi mưa nắng nhiều năm vẫn tốt, còn cửa sắt không sơn thì gỉ thủng. Vì sao?', 'Aluminium gives electrons more easily than iron. Yet aluminium doors last years in sun and rain, while bare iron ones rust through. Why?'),
            [
              [q('Vì nhôm hoàn toàn không gặp oxygen trong không khí', 'Aluminium never meets oxygen in the air'), q('Không khí quanh cửa nhôm có oxygen không?', 'Is there oxygen around an aluminium door?')],
              [q('Vì nhôm tự có lớp oxide mỏng, kín bọc bên ngoài', 'Its own tight oxide coat shuts water out'), q('Gỉ sắt thì xốp, nước vẫn thấm qua được.', 'Rust is spongy, and water still soaks through.'), true],
              [q('Vì cửa nhôm nhẹ hơn nên mưa không bám vào được', 'Aluminium is lighter, so rain cannot stick'), q('Vật nhẹ thì có khô ráo khi trời mưa không?', 'Do light things stay dry in the rain?')],
              [q('Vì sắt luôn đứng thấp hơn nhôm trên thang thế điện cực', 'Iron sits lower than aluminium on the scale'), q('Đọc lại câu đầu của đề: ai dễ nhường hơn?', 'Read the first sentence again: which gives more easily?')]
            ],
            q('Nước tro tàu, bột thông cống có tính kiềm mạnh, hoà tan được lớp oxide này. Vì thế đừng ngâm nồi nhôm trong đó.', 'Lye water and drain cleaner are strong alkalis that dissolve this skin. So never soak aluminium pots in them.'),
            { svg: figP3, alt: q('Cửa nhôm và cửa sắt.', 'An aluminium door and an iron door.') }),
          {
            id: 'c12ml-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ngâm thanh sắt trong dung dịch CuSO₄. Có 0,2 mol sắt tan ra, đồng sinh ra bám hết vào thanh. Fe = 56, Cu = 64. Thanh nặng thêm bao nhiêu gam?', 'An iron bar sits in CuSO₄ solution. 0.2 mol of iron dissolves and all the copper made sticks to the bar. Fe = 56, Cu = 64. How many grams heavier is the bar?'),
            figure: { svg: figP4, alt: q('Thanh sắt trong dung dịch đồng.', 'An iron bar in copper solution.') },
            answer: 1.6, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 12.8, feedback: q('Đó là đồng bám vào. Sắt có mất đi phần nào không?', 'That is the copper gained. Was any iron lost?') },
              { value: 11.2, feedback: q('Đó là sắt tan ra. Còn đồng bám vào thì sao?', 'That is the iron lost. What about the copper gained?') }
            ],
            wrongFeedback: q('Mỗi mol sắt tan ra thì một mol đồng bám vào.', 'For each mole of iron lost, a mole of copper is gained.'),
            hint: q('Lấy phần bám vào trừ phần tan ra.', 'Take what is gained minus what is lost.'),
            explain: q('Bám vào 0,2 × 64 = 12,8 g, tan ra 0,2 × 56 = 11,2 g. Nặng thêm 1,6 g.', 'Gained 0.2 × 64 = 12.8 g, lost 0.2 × 56 = 11.2 g. Heavier by 1.6 g.')
          },
          {
            id: 'c12ml-p5', type: 'order', kind: 'predict',
            prompt: q('Làm lá vàng dán lên tượng gỗ. Xếp các bước.', 'Making gold leaf to cover a wooden statue. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nấu chảy vàng, đổ thành thỏi nhỏ', 'Melt the gold and cast a small bar') },
              { text: q('Cán thỏi thành dải mỏng, cắt ô vuông', 'Roll the bar into a strip and cut squares') },
              { text: q('Kẹp từng ô giữa lớp giấy, đập búa rất lâu', 'Put squares between paper and hammer for long') },
              { text: q('Gỡ lá vàng, dán lên tượng đã quét sơn', 'Lift the leaf and lay it on the lacquered statue') }
            ],
            wrongFeedback: q('Càng về sau miếng vàng càng mỏng.', 'The gold gets thinner at each stage.'),
            hint: q('Đúc, cán, đập, dán.', 'Cast, roll, hammer, lay.'),
            explain: q('Lá vàng mỏng tới mức soi lên thấy ánh sáng xanh lọt qua. Chạm tay trần là rách, nên thợ gắp bằng dụng cụ riêng.', 'The leaf is so thin that greenish light shows through. Bare fingers tear it, so workers lift it with special tools.')
          },
          mc('c12ml-p6', 'compute',
            q('Một cục kim loại màu vàng nặng 57 g. Thả vào ống đong, nước dâng thêm 5 cm³. Khối lượng riêng là bao nhiêu g/cm³, và nó có thể là gì?', 'A gold-coloured lump weighs 57 g. In a measuring tube it raises the water by 5 cm³. What is its density in g/cm³, and what might it be?'),
            [
              [q('11,4: có thể là chì mạ vàng', '11.4: maybe gold-plated lead'), q('57 : 5 = 11,4. Vàng thật phải nặng 19,3 g mỗi cm³.', '57 : 5 = 11.4. Real gold would be 19.3 g per cm³.'), true],
              [q('19,3: có thể là vàng nguyên chất', '19.3: maybe it is all pure gold'), q('Con lấy số từ bảng hay từ phép chia?', 'Did that come from a table or from dividing?')],
              [q('2,7: có thể là nhôm sơn vàng', '2.7: maybe aluminium, painted'), q('Nhân 2,7 với thể tích thì có ra khối lượng trong đề không?', 'Does 2.7 times the volume give the mass in the question?')],
              [q('52: có thể là kim loại rất lạ', '52: maybe some very odd metal'), q('Con trừ hay chia hai số ấy?', 'Did you subtract or divide?')]
            ],
            q('Tungsten nặng gần đúng bằng vàng, nên cách này vẫn có thể bị lừa. Tiệm vàng còn dùng máy chiếu tia X.', 'Tungsten has almost the same density as gold, so this test can still be fooled. Jewellers also use an X-ray tester.'),
            { svg: figP6, alt: q('Cục màu vàng và ống nước.', 'A gold-coloured lump and a tube of water.') })
        ]
      },
      apply: {
        intro: q('Giọt thuỷ ngân trên sàn, khay bi mật ong, và cái nồi đáy ba lớp.', 'Mercury beads on the floor, marbles in honey, and a three-layer pot.'),
        questions: [
          mc('c12ml-a1', 'real-world',
            q('Nhiệt kế thuỷ ngân rơi vỡ trong phòng ngủ, những giọt bạc lăn trên sàn gạch. Em con định lấy tay hốt. Con làm gì trước?', 'A mercury thermometer breaks in the bedroom and silver beads roll on the tiles. Your sibling is about to scoop them up. What do you do first?'),
            [
              [q('Đưa em ra, mở cửa sổ, đóng cửa phòng, gọi người lớn', 'Take them out, open a window, shut the door, get an adult'), q('Thuỷ ngân bay hơi ngay ở nhiệt độ phòng, hít vào rất độc.', 'Mercury evaporates at room temperature and is toxic to breathe.'), true],
              [q('Lấy máy hút bụi hút cho nhanh rồi đổ vào thùng rác', 'Vacuum it up quickly, then empty that into the bin'), q('Máy hút thổi khí ra ở đâu? Trong khí ấy có gì?', 'Where does a vacuum blow its air, and what is in it?')],
              [q('Lấy chổi quét gom lại một góc rồi để mai dọn tiếp', 'Sweep it into a corner and finish cleaning tomorrow'), q('Quét thì giọt lớn thành bao nhiêu giọt nhỏ?', 'Sweeping turns one big bead into how many small ones?')],
              [q('Dội nước cho trôi hết xuống cống là sạch sẽ ngay', 'Rinse it all down the drain so the floor is clean'), q('Thuỷ ngân theo cống thì đi tới đâu?', 'Down the drain, where does the mercury go?')]
            ],
            q('Người lớn mang găng tay, dùng miếng bìa cứng gom giọt vào lọ có nắp kín, giao cho nơi thu gom chất độc hại. Nhà nên đổi sang nhiệt kế điện tử.', 'An adult in gloves gathers the beads with stiff card into a jar with a tight lid, for hazardous waste collection. A digital thermometer is a better choice.'),
            { svg: figA1, alt: q('Nhiệt kế vỡ và các giọt thuỷ ngân.', 'A broken thermometer and mercury beads.') }),
          mc('c12ml-a2', 'connect',
            q('Đổ một lớp bi lên khay quết mật ong. Đẩy nhẹ, cả hàng bi trượt sang bên mà không viên nào rời ra. Giống ý nào trong bài?', 'Pour marbles on a tray smeared with honey. Push gently and the row slides over without one coming loose. Which idea here is like that?'),
            [
              [q('Dây đồng nóng lên thì dẫn điện kém', 'A hot copper wire conducts less well'), q('Ví dụ có nhắc tới nhiệt độ không?', 'Does the example mention temperature?')],
              [q('Nhôm có lớp oxide che bên ngoài', 'Aluminium has an oxide skin outside'), q('Mật ong ở đây che chắn hay giữ bi lại với nhau?', 'Is the honey shielding or holding marbles together?')],
              [q('Sodium gặp nước thì sủi khí', 'Sodium fizzes when it meets water'), q('Trong khay có chất mới nào sinh ra không?', 'Is any new substance made in the tray?')],
              [q('Các lớp ion trượt, electron vẫn giữ chúng lại', 'Ion layers slide while electrons still hold them'), q('Nên kim loại dát mỏng mà không vỡ vụn.', 'So metal can be beaten thin without crumbling.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mật ong nằm yên và dính, còn electron tự do thì chạy khắp khối kim loại không ngừng.', 'The picture breaks at one point: honey sits still and sticky, while free electrons keep racing through the whole metal.'),
            { svg: figA2, alt: q('Hàng bi trên lớp mật ong.', 'A row of marbles on honey.') }),
          {
            id: 'c12ml-a3', type: 'open', kind: 'explain',
            prompt: q('Đi chợ, mẹ hỏi: “Nồi inox này sao người ta quảng cáo đáy ba lớp? Inox không thôi không được à?” Con giải thích sao?', 'At the market your mum asks: “Why do they advertise a three-layer base on this stainless pot? Is steel alone not enough?” How do you explain?'),
            figure: { svg: figA3, alt: q('Nồi inox và ba lớp đáy.', 'A steel pot and three layers.') },
            points: [
              q('Inox dẫn nhiệt kém, chỗ ngay trên lửa dễ bị khét.', 'Stainless steel carries heat poorly, so food burns right above the flame.'),
              q('Lớp nhôm ở giữa dẫn nhiệt tốt, lan nóng đều cả đáy.', 'The aluminium in the middle carries heat well and spreads it evenly.'),
              q('Inox bọc ngoài thì cứng, không gỉ, dễ chùi rửa.', 'Steel on the outside is hard, does not rust and washes easily.')
            ],
            model: q('Inox bền, không gỉ, nhưng dẫn nhiệt kém mẹ ạ. Đáy toàn inox thì chỗ ngay trên lửa nóng quá, dễ khét, còn xung quanh chưa chín. Người ta kẹp một lớp nhôm ở giữa cho nhiệt lan đều. Mẹ xem đáy có dày và phẳng không, vì chữ “ba lớp” có khi chỉ là in lên thôi.', 'Stainless steel is tough and does not rust, but it carries heat poorly. A steel-only base gets too hot over the flame and burns food while the edges stay cool. A layer of aluminium in the middle spreads the heat. Check the base is thick and flat; sometimes “three-layer” is just a printed label.'),
            explain: q('Một món đồ tốt thường ghép hai kim loại, mỗi thứ lo một việc.', 'Good tools often pair two metals, each doing its own job.')
          }
        ],
        mission: q('Đặt ba cái muỗng inox, nhựa, gỗ vào ly nước ấm, phết chút bơ ở mỗi cán. Bơ trên cán nào mềm trước? Nhờ bố mẹ rót nước.', 'Stand a steel, a plastic and a wooden spoon in a cup of warm water with a dab of butter on each handle. Which butter softens first? Ask a parent to pour.')
      },
      review: {
        cards: [
          { id: 'c12ml-r1', front: q('Liên kết kim loại là gì?', 'What is metallic bonding?'), back: q('Lực hút giữa ion dương và electron tự do.', 'The pull between plus ions and free electrons.') },
          { id: 'c12ml-r2', front: q('Vì sao kim loại dẫn điện?', 'Why do metals conduct?'), back: q('Có electron tự do chạy khắp khối.', 'Free electrons roam the whole piece.') },
          { id: 'c12ml-r3', front: q('Vì sao kim loại dát mỏng được?', 'Why can metals be beaten thin?'), back: q('Các lớp ion trượt mà không rời nhau.', 'Ion layers slide without coming apart.') },
          { id: 'c12ml-r4', front: q('Kim loại nào đẩy được H₂ khỏi acid loãng?', 'Which metals push H₂ out of dilute acids?'), back: q('Loại có thế điện cực dưới 0 V.', 'Those with a potential below 0 V.') },
          { id: 'c12ml-r5', front: q('Vì sao Na không đẩy được Cu khỏi dung dịch?', 'Why does Na not push Cu out of solution?'), back: q('Na phản ứng với nước trước.', 'Na reacts with the water first.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
