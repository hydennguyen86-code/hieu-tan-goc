/* Lesson: c12-electrolysis — Điện phân (Hoá học 12, Chương 5, Bài 16). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-electrolysis/pole-lab'].model, D = M.draw;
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
  function batt(x, w, c) { return tile(x, 44, w, 38, c) + tile(x + w, 54, 8, 18, '#cbd5e1'); }
  function minus(x, y) { return path('M' + (x - 8) + ',' + y + ' H' + (x + 8), '#2563eb', 5); }
  function plus(x, y) { return path('M' + (x - 8) + ',' + y + ' H' + (x + 8) + ' M' + x + ',' + (y - 8) + ' V' + (y + 8), '#dc2626', 5); }
  function tank(x, a, b, c) { return tile(x, 50, 130, 56, c || '#dbeafe') + rod(x + 34, 28, a, 66) + rod(x + 96, 28, b, 66) + minus(x + 12, 34) + plus(x + 118, 34); }
  function bub(x) { return dot(x, 84, 4, '#fff') + dot(x + 4, 72, 5, '#fff') + dot(x - 2, 60, 5, '#fff'); }
  function spoon(x, c) { return '<ellipse cx="' + x + '" cy="40" rx="14" ry="20" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + tile(x - 4, 58, 8, 46, c); }

  var figHook = card(spoon(60, '#e2e8f0') + sep(110) + tile(138, 58, 74, 30, '#facc15') + tile(152, 34, 46, 24, '#facc15') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWhat = card(batt(30, 64, '#fbbf24') + go(118, 62, 162, 62, INK) + tank(190, '#64748b', '#64748b') , 126);
  var figPoles = card(tank(24, '#64748b', '#64748b') + sep(178) + minus(204, 40) + big(300, 50, 'Mⁿ⁺ + e⁻', INK, 30) + plus(204, 88) + big(300, 98, 'X⁻ − e⁻', INK, 30), 126);
  var figMelt = card(tile(28, 46, 60, 56, '#fdba74') + fire(58, 40, 1) + sep(112) + big(163, 73, 'NaCl', INK, 27) + go(214, 62, 256, 62, INK) + big(290, 74, 'Na', '#2563eb', 32) + big(352, 74, 'Cl₂', '#65a30d', 32), 126);

  /* learning part 2 */
  var figOrder = card(big(48, 74, 'Ag⁺', '#16a34a', 26) + big(118, 74, 'Cu²⁺', '#16a34a', 26) + big(188, 74, 'H₂O', '#2563eb', 26) + sep(228) + big(270, 74, 'Mg²⁺', '#94a3b8', 28) + big(348, 74, 'Na⁺', '#94a3b8', 28), 126);
  var figBrine = card(tank(24, '#64748b', '#64748b') + path('M89,52 V104', '#a855f7', 5) + bub(76) + bub(104) + sep(178) + big(216, 74, 'H₂', '#2563eb', 30) + big(280, 74, 'NaOH', INK, 26) + big(354, 74, 'Cl₂', '#65a30d', 30), 126);
  var figRefine = card(tank(24, '#fb923c', '#b45309', '#93c5fd') + go(208, 62, 164, 62, INK) + sep(230) + tile(254, 34, 116, 12, '#fb923c') + tile(254, 54, 116, 12, '#fb923c') + tile(254, 74, 116, 12, '#fb923c'), 126);

  /* where you meet it */
  var figPlate = card(tank(24, '#cbd5e1', '#facc15') + sep(178) + dot(228, 62, 26, '#facc15') + dot(228, 62, 14, '#f8fafc') + sep(280) + spoon(330, '#e2e8f0'), 126);
  var figAl = card(tile(26, 44, 60, 54, '#b91c1c') + go(100, 62, 144, 62, INK) + big(194, 73, 'Al₂O₃', INK, 24) + sep(242) + tile(262, 30, 36, 70, '#cbd5e1') + path('M320,72 L390,48 V60 L320,84 Z', INK, 3) + dot(340, 66, 7, '#94a3b8'), 126);

  /* questions */
  var figC1 = card(tile(34, 50, 70, 50, '#fff') + sep(130) + tile(156, 50, 70, 50, '#fdba74') + fire(190, 42, 1) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(tank(30, '#1e293b', '#1e293b', '#3b82f6') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(tank(30, '#64748b', '#64748b') + sep(184) + big(230, 74, 'Na⁺', INK, 32) + big(344, 84, '?', RED, 54), 126);
  var figP2 = card(spoon(56, '#94a3b8') + go(84, 62, 128, 62, INK) + plus(156, 62) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(drop(56, 62) + sep(98) + tile(126, 50, 60, 48, '#fff') + dot(144, 72, 5, '#94a3b8') + dot(166, 80, 5, '#94a3b8') + dot(160, 62, 5, '#94a3b8') + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(tank(30, '#fb923c', '#fb923c', '#3b82f6') + sep(184) + dot(230, 62, 30, '#fff') + path('M230,62 V42 M230,62 L244,70', INK, 5) + big(344, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tile(40, 26, 42, 76, '#cbd5e1') + tile(94, 26, 42, 76, '#cbd5e1') + go(150, 62, 194, 62, INK) + tile(212, 48, 74, 34, '#e2e8f0') + big(344, 84, '?', RED, 54), 126);
  var figA1 = card(tile(30, 50, 80, 52, '#dbeafe') + bub(54) + bub(84) + sep(134) + tile(158, 22, 60, 84, '#a16207') + dot(206, 64, 4, '#facc15') + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M24,104 L120,30 V104 Z', INK, 4) + dot(62, 54, 13, '#f97316') + go(80, 38, 104, 20, RED) + sep(150) + path('M176,30 V104 H272 Z', INK, 4) + dot(232, 52, 13, '#f97316') + big(344, 84, '?', RED, 54), 126);
  var figA3 = card(tile(40, 26, 42, 76, '#dc2626') + sep(110) + tile(140, 42, 66, 62, '#64748b') + path('M132,38 H214', INK, 5) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(tank(24, '#fb923c', '#64748b') + sep(178) + batt(206, 64, '#fbbf24') + sep(302) + spoon(346, '#facc15'), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-electrolysis',
    version: 1,
    minutes: 45,
    summary: q('Pin biến phản ứng thành điện. Điện phân làm ngược lại: dùng điện ép một phản ứng không tự chạy phải chạy.', 'A battery turns a reaction into electricity. Electrolysis does the reverse: electricity forces a reaction that would not run by itself.'),
    terms: [q('điện phân', 'electrolysis'), q('cathode (cực âm)', 'cathode (minus pole)'), q('anode (cực dương)', 'anode (plus pole)'), q('mạ điện', 'electroplating')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 16: Điện phân', 'Grade 12 chemistry: electrolysis (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xKDOaVmsxaY' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Điện phân nước (tiếng Anh)', 'Electrolysis of Water - Electrochemistry'), url: 'https://www.youtube.com/watch?v=zMLNHm4nUCQ' }
    ],
    steps: {
      hook: {
        scenario: q('Người ta kể: khoảng năm 1860, hoàng đế Pháp đãi khách quý bằng muỗng nhôm. Khách thường thì chỉ được dùng muỗng vàng. Ngày nay lon nhôm uống xong là bỏ.', 'Around 1860, the French emperor is said to have given his best guests aluminium spoons. Ordinary guests made do with gold. Today we drink from aluminium cans and throw them away.'),
        prompt: q('Vì sao nhôm rẻ đi nhiều vậy?', 'Why did aluminium become so cheap?'),
        figure: { svg: figHook, alt: q('Cái muỗng nhôm và vàng.', 'An aluminium spoon and gold.') },
        options: [
          { text: q('Người ta tìm ra mỏ nhôm nguyên chất', 'Mines of pure aluminium were found') },
          { text: q('Dùng điện tách được nhôm khỏi quặng', 'Electricity could pull it from its ore') },
          { text: q('Nhôm mới là loại nhôm giả', 'Modern aluminium is a fake') }
        ],
        answer: 2,
        reveal: q('Nhôm có rất nhiều trong đất đá, nhưng giữ chặt oxygen, khó tách vô cùng. Năm 1886, hai người trẻ ở Mỹ và Pháp cùng tìm ra cách: hoà aluminium oxide vào cryolite nóng chảy rồi cho dòng điện chạy qua. Giá nhôm rơi xuống. Quý hay không là do khó tách, không phải do hiếm.', 'Aluminium is common in rock but clings to oxygen and is very hard to free. In 1886 two young men, in America and France, found the way: dissolve aluminium oxide in molten cryolite and run a current through. The price crashed. It was precious for being hard to free, not for being rare.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-electrolysis/pole-lab',
        tasks: [
          { id: 'c12el-t1', auto: true, text: q('Mở Ở cực âm có gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open At the minus pole. Get 4 cases right on the first guess.') },
          { id: 'c12el-t2', auto: true, text: q('Mở Đặt ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where it goes. Get 4 cases right on the first guess.') },
          { id: 'c12el-t3', auto: false, text: q('Tìm ba món đồ mạ trong nhà: vòi nước, muỗng, nút áo, tay nắm cửa. Chỗ mòn lộ ra màu gì bên dưới? Làm xong thì đánh dấu.', 'Find three plated things at home: a tap, a spoon, a button, a handle. What colour shows where it is worn? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Dùng điện ép phản ứng', 'Forcing a reaction with electricity'), items: [
              { svg: figWhat, alt: q('Nguồn điện nối vào bình có hai điện cực.', 'A power source joined to a cell with two electrodes.'), text: q('**Điện phân** dùng **dòng điện một chiều** để làm xảy ra phản ứng oxi hoá – khử ở hai điện cực.', '**Electrolysis** uses a **direct current** to make redox reactions happen at two electrodes.') },
              { svg: figPoles, alt: q('Cực âm: ion dương nhận electron. Cực dương: ion âm nhường electron.', 'Minus pole: plus ions take electrons. Plus pole: minus ions give them.'), text: q('**Cathode** nối cực âm: ion dương tới **nhận** electron. **Anode** nối cực dương: ở đó electron bị **lấy đi**.', 'The **cathode** is the minus pole: plus ions **take** electrons. The **anode** is the plus pole: electrons are **removed** there.') },
              { svg: figMelt, alt: q('NaCl nóng chảy cho Na và Cl₂.', 'Molten NaCl gives Na and Cl₂.'), text: q('Điện phân **NaCl nóng chảy** được **sodium** ở cathode và khí **chlorine** ở anode.', 'Electrolysing **molten NaCl** gives **sodium** at the cathode and **chlorine** gas at the anode.') }
          ] },
          { type: 'check', question: mc('c12el-c1', 'explain',
            q('Cắm hai điện cực vào đống muối ăn khô: không có gì xảy ra. Nung cho muối chảy lỏng rồi cắm lại thì ra sodium và khí chlorine. Vì sao?', 'Push two electrodes into dry table salt: nothing happens. Melt the salt and try again: you get sodium and chlorine gas. Why?'),
            [
              [q('Vì nóng làm sinh thêm electron trong muối', 'Heat makes new electrons in the salt'), q('Nhiệt có tạo ra electron từ không khí được không?', 'Can heat create electrons from nothing?')],
              [q('Vì khi chảy lỏng, ion mới đi lại được', 'Once molten, ions are free to go'), q('Trong tinh thể, ion bị giữ chặt tại chỗ.', 'In the crystal, ions are held tight in place.'), true],
              [q('Vì muối khô không chứa ion sodium nào', 'Dry salt has no sodium ions in it'), q('Tinh thể NaCl được xếp từ những hạt nào?', 'Which particles make up an NaCl crystal?')],
              [q('Vì muối nóng tự cháy trong không khí', 'Hot salt burns by itself in air'), q('Rắc muối vào bếp lửa thì muối có cháy không?', 'Does salt burn when it falls into a flame?')]
            ],
            q('Muối ăn chảy ở khoảng 800 °C. Nhà máy trộn thêm muối khác để hạ xuống còn khoảng 600 °C cho đỡ tốn điện.', 'Table salt melts at about 800 °C. Factories mix in another salt to bring it to about 600 °C and save power.'),
            { svg: figC1, alt: q('Muối khô và muối nóng chảy.', 'Dry salt and molten salt.') }) },
          { type: 'chain', title: q('Trong nước thì ai được trước', 'In water, who goes first'), items: [
              { svg: figOrder, alt: q('Ag⁺, Cu²⁺, rồi nước; Mg²⁺, Na⁺ ở lại.', 'Ag⁺, Cu²⁺, then water; Mg²⁺ and Na⁺ stay.'), text: q('Ở cathode, chất có thế **cao hơn** nhận electron trước. **Na⁺, K⁺, Mg²⁺, Al³⁺** nhường chỗ cho nước.', 'At the cathode, the **higher** potential goes first. **Na⁺, K⁺, Mg²⁺ and Al³⁺** give way to water.') },
              { svg: figBrine, alt: q('Bình nước muối có màng ngăn.', 'A salt water cell with a membrane.'), text: q('Điện phân **nước muối** có màng ngăn cho **NaOH**, **chlorine** và **hydrogen**: ba thứ nhà máy đều cần.', 'Electrolysing **salt water** with a membrane gives **NaOH**, **chlorine** and **hydrogen**, all three useful.') },
              { svg: figRefine, alt: q('Đồng thô tan, đồng sạch bám vào.', 'Crude copper dissolves, pure copper settles.'), text: q('**Tinh luyện đồng**: anode là đồng thô, tan dần. Cathode được phủ đồng gần như nguyên chất.', '**Refining copper**: the anode is crude copper and dissolves. Nearly pure copper builds up on the cathode.') }
          ] },
          { type: 'check', question: mc('c12el-c2', 'predict',
            q('Điện phân dung dịch CuSO₄ xanh lam bằng hai thanh than chì, chạy thật lâu. Dung dịch sẽ ra sao?', 'Electrolyse blue CuSO₄ solution with two graphite rods for a long time. What becomes of the solution?'),
            [
              [q('Xanh đậm hơn, vì than chì tan ra', 'Deeper blue, as graphite dissolves'), q('Than chì tan ra thì có cho màu xanh không?', 'Would dissolved graphite be blue?')],
              [q('Giữ màu xanh, vì đồng không mất đi', 'It stays blue, as no copper is lost'), q('Đồng bám vào cực âm được lấy từ đâu ra?', 'Where does the copper on the minus pole come from?')],
              [q('Nhạt màu dần, và trở nên chua', 'It fades and turns acidic'), q('Cu²⁺ rời đi, còn H⁺ sinh ra ở cực dương.', 'Cu²⁺ leaves, while H⁺ forms at the plus pole.'), true],
              [q('Hoá thành màu đỏ của đồng', 'It turns the red of copper'), q('Đồng kim loại tan trong nước hay bám vào thanh?', 'Does copper metal dissolve or stick to the rod?')]
            ],
            q('Ở cực dương, nước bị oxi hoá thành khí oxygen và H⁺. Nếu thay than chì bằng đồng thì màu xanh giữ nguyên.', 'At the plus pole, water is oxidised to oxygen gas and H⁺. With copper instead of graphite, the blue would stay.'),
            { svg: figC2, alt: q('Bình điện phân màu xanh với hai thanh than.', 'A blue cell with two graphite rods.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPlate, alt: q('Bình mạ, chiếc nhẫn, cái muỗng.', 'A plating cell, a ring, a spoon.'), text: q('**Mạ điện** phủ lớp kim loại mỏng lên **vòi nước, trang sức, huy chương** cho đẹp và đỡ gỉ.', '**Electroplating** puts a thin metal coat on **taps, jewellery and medals** for looks and to resist rust.') },
              { svg: figAl, alt: q('Quặng đỏ, Al₂O₃, lon và máy bay.', 'Red ore, Al₂O₃, a can and a plane.'), text: q('**Nhôm** làm lon, cửa sổ, máy bay đều ra đời từ điện phân **Al₂O₃** nóng chảy trong cryolite.', '**Aluminium** for cans, windows and planes all starts with electrolysing **Al₂O₃** in molten cryolite.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ xét chất nào nhận electron trước theo thế chuẩn. Thật ra nồng độ và loại điện cực cũng làm kết quả đổi.', 'This lesson ranks who goes first by standard potential. In truth concentration and electrode type also matter.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bình điện phân, nguồn điện và đồ mạ.', 'An electrolysis cell, a power source and a plated item.') },
        keyPoints: [
          { svg: figPoles, alt: q('Hai cực.', 'Two poles.'), text: q('Cathode: nhận electron. Anode: nhường electron.', 'Cathode: electrons are taken. Anode: electrons are given.') },
          { svg: figOrder, alt: q('Thứ tự.', 'The order.'), text: q('Trong nước, ion kim loại rất hoạt động không bị khử.', 'In water, ions of very active metals are not reduced.') },
          { svg: figPlate, alt: q('Mạ.', 'Plating.'), text: q('Vật cần mạ nối cực âm, kim loại mạ nối cực dương.', 'Object on the minus pole, coating metal on the plus pole.') }
        ],
        links: [
          { lesson: 'c12-battery', note: q('Thế càng cao thì ion càng dễ nhận electron.', 'The higher the potential, the more easily an ion takes electrons.') }
        ]
      },
      practice: {
        questions: [
          mc('c12el-p1', 'find-error',
            q('Một bạn viết: “Điện phân dung dịch muối ăn thì được kim loại sodium bám ở cực âm.” Bạn nhầm ở đâu?', 'A classmate writes: “Electrolysing salt solution puts sodium metal on the minus pole.” Where is the slip?'),
            [
              [q('Dung dịch muối ăn không dẫn điện', 'Salt solution does not conduct'), q('Trong nước muối có ion chạy tự do không?', 'Are there free ions in salt water?')],
              [q('Sodium phải bám ở cực dương mới đúng', 'Sodium should be on the plus pole'), q('Na⁺ mang điện gì? Nó chạy về phía nào?', 'What charge does Na⁺ carry, and which way does it go?')],
              [q('Muối ăn không chứa nguyên tố sodium', 'Salt does not contain sodium'), q('Đọc lại công thức của muối ăn.', 'Look at the formula of salt again.')],
              [q('Nước nhận electron trước cả Na⁺', 'Water takes electrons before Na⁺'), q('Nên ở cực âm sủi khí hydrogen.', 'So hydrogen bubbles at the minus pole.'), true]
            ],
            q('Mà nếu có sodium thì nó cũng phản ứng với nước ngay. Muốn có sodium phải điện phân muối nóng chảy, không có nước.', 'And any sodium would react with water at once. To get sodium, electrolyse molten salt, with no water.'),
            { svg: figP1, alt: q('Bình nước muối và ion sodium.', 'A salt water cell and a sodium ion.') }),
          mc('c12el-p2', 'what-if',
            q('Mạ đồng một cái muỗng sắt, em con nối nhầm: muỗng vào cực dương, thanh đồng vào cực âm. Bật điện thì cái muỗng sẽ thế nào?', 'Copper-plating an iron spoon, your sibling mixes up the wires: spoon on the plus pole, copper on the minus. Switch on: what happens to the spoon?'),
            [
              [q('Được phủ đồng dày hơn', 'It gets a thicker copper coat'), q('Ion đồng mang điện dương thì chạy về cực nào?', 'Copper ions are plus. Which pole do they run to?')],
              [q('Không thay đổi gì cả', 'Nothing changes at all'), q('Ở cực dương, kim loại bị lấy mất gì?', 'What is taken from a metal at the plus pole?')],
              [q('Mòn dần vì sắt tan ra', 'It wears away as iron dissolves'), q('Sắt mất electron, thành ion đi vào nước.', 'Iron loses electrons and enters the water as ions.'), true],
              [q('Hoá thành thanh đồng', 'It becomes a copper bar'), q('Sắt có đổi thành nguyên tố khác được không?', 'Can iron change into another element?')]
            ],
            q('Thợ cơ khí dùng đúng cách nối ngược này để bóc lớp mạ cũ hoặc đánh bóng kim loại.', 'Metal workers use this reversed wiring on purpose to strip old plating or polish metal.'),
            { svg: figP2, alt: q('Cái muỗng nối vào cực dương.', 'A spoon on the plus pole.') }),
          mc('c12el-p3', 'explain',
            q('Muốn tách nước thành hydrogen và oxygen, thầy cho thêm chút sodium sulfate vào nước cất rồi mới bật điện. Vì sao phải thêm?', 'To split water into hydrogen and oxygen, the teacher adds a little sodium sulfate to distilled water first. Why add it?'),
            [
              [q('Để muối biến thành khí hydrogen và oxygen', 'So that the salt turns into hydrogen and oxygen'), q('Sau thí nghiệm, muối còn hay mất?', 'After the experiment, is the salt still there?')],
              [q('Để có thêm ion chở dòng điện qua nước', 'To provide ions that carry current through water'), q('Nước cất có quá ít ion nên gần như không dẫn điện.', 'Distilled water has too few ions and hardly conducts.'), true],
              [q('Để nước sôi ở nhiệt độ thấp hơn, đỡ tốn điện', 'To make water boil at a lower temperature'), q('Điện phân có cần nước sôi không?', 'Does electrolysis need boiling water?')],
              [q('Để diệt vi khuẩn trong nước cho khí được sạch', 'To kill germs in the water so the gas is clean'), q('Vi khuẩn có cản dòng điện không?', 'Do germs block a current?')]
            ],
            q('Muối ấy còn nguyên khi xong, chỉ có nước vơi đi. Hydrogen sinh ra nhiều gấp đôi oxygen về thể tích.', 'The salt is all still there at the end; just the water goes down. There is twice as much hydrogen as oxygen by volume.'),
            { svg: figP3, alt: q('Nước cất và muối.', 'Distilled water and a salt.') }),
          {
            id: 'c12el-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mạ đồng bằng dòng 5 A trong 1 930 giây. Mỗi Cu²⁺ nhận 2 electron, M = 64, F = 96 500 C/mol. Có bao nhiêu gam đồng bám ra?', 'Copper is plated with 5 A for 1 930 seconds. Each Cu²⁺ takes 2 electrons, M = 64, F = 96 500 C/mol. How many grams of copper form?'),
            figure: { svg: figP4, alt: q('Bình mạ đồng và đồng hồ.', 'A copper plating cell and a clock.') },
            answer: 3.2, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 6.4, feedback: q('Mỗi ion đồng cần mấy electron?', 'How many electrons does each copper ion need?') },
              { value: 1.6, feedback: q('Con chia cho 2 mấy lần rồi?', 'How many times did you divide by 2?') }
            ],
            wrongFeedback: q('Điện lượng bằng dòng điện nhân thời gian.', 'Charge is current times time.'),
            hint: q('Chia cho F ra số mol electron, rồi chia đôi.', 'Divide by F for moles of electrons, then halve.'),
            explain: q('5 × 1 930 = 9 650 C, là 0,1 mol electron. Được 0,05 mol Cu, nặng 0,05 × 64 = 3,2 g.', '5 × 1 930 = 9 650 C, or 0.1 mol of electrons. That gives 0.05 mol of Cu, 0.05 × 64 = 3.2 g.')
          },
          {
            id: 'c12el-p5', type: 'order', kind: 'predict',
            prompt: q('Mạ đồng một chiếc chìa khoá cũ trong phòng thí nghiệm. Xếp các bước.', 'Copper-plating an old key in the lab. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chà sạch gỉ và dầu trên chìa', 'Scrub rust and grease off the key') },
              { text: q('Nối chìa vào cực âm, thanh đồng vào cực dương', 'Wire the key to minus and a copper bar to plus') },
              { text: q('Nhúng cả hai vào dung dịch CuSO₄, bật dòng nhỏ', 'Dip both in CuSO₄ and switch on a small current') },
              { text: q('Tắt điện, lấy ra, rửa và lau khô', 'Switch off, take out, rinse and dry') }
            ],
            wrongFeedback: q('Còn dầu mỡ thì đồng có bám chắc không?', 'Will copper stick well over grease?'),
            hint: q('Làm sạch, nối dây, bật điện, rửa.', 'Clean, wire up, switch on, rinse.'),
            explain: q('Dòng nhỏ và chậm thì lớp mạ mịn, bám chắc. Dòng lớn quá thì lớp mạ xốp, dễ bong.', 'A small, slow current gives a fine, firm coat. Too large a current makes it spongy and flaky.')
          },
          mc('c12el-p6', 'compute',
            q('Làm ra 1 kg nhôm mới từ quặng tốn khoảng 14 kWh điện. Nấu lại nhôm cũ chỉ tốn 5% chừng ấy. Tái chế 100 kg lon thì đỡ được bao nhiêu kWh?', 'Making 1 kg of new aluminium from ore takes about 14 kWh. Melting old aluminium takes just 5% of that. How many kWh does recycling 100 kg of cans save?'),
            [
              [q('1 330 kWh', '1 330 kWh'), q('Đỡ được 95% của 1 400 kWh.', 'It saves 95% of 1 400 kWh.'), true],
              [q('70 kWh', '70 kWh'), q('Đó là phần vẫn phải tốn. Đề hỏi phần đỡ được.', 'That is what is still spent. The question asks what is saved.')],
              [q('1 400 kWh', '1 400 kWh'), q('Đó là khi làm mới. Tái chế có tốn điện không?', 'That is for new metal. Does recycling use any power?')],
              [q('1 470 kWh', '1 470 kWh'), q('Con cộng thêm 5%. Phải cộng hay trừ?', 'You added the 5%. Should it be added or taken away?')]
            ],
            q('Chừng ấy điện đủ cho một gia đình dùng vài tháng. Lon nhôm tái chế được mãi mà không kém đi.', 'That is enough power for a household for some months. Aluminium cans can be recycled over and over with no loss.'),
            { svg: figP6, alt: q('Lon nhôm nấu thành thỏi.', 'Aluminium cans melted into a bar.') })
        ]
      },
      apply: {
        intro: q('Mùi hắc trong phòng tắm, trái bóng trên dốc, và cái lon nhôm.', 'A harsh smell in the bathroom, a ball on a slope, and an aluminium can.'),
        questions: [
          mc('c12el-a1', 'real-world',
            q('Xem video trên mạng, anh con pha nước muối trong phòng tắm đóng kín rồi cắm dây sạc vào “cho ra khí”. Có mùi hắc như thuốc tẩy. Con làm gì?', 'After an online video, your brother runs a charger lead into salt water in a closed bathroom “to make gas”. There is a harsh smell like bleach. What do you do?'),
            [
              [q('Gọi anh ra ngay, mở cửa, ngắt điện từ bên ngoài', 'Get him out, open up, cut the power from outside'), q('Mùi hắc là khí chlorine độc, còn hydrogen thì dễ nổ.', 'The smell is toxic chlorine, and hydrogen can explode.'), true],
              [q('Vào xem gần cho rõ rồi quay thêm một video nữa', 'Go in close for a better look and film it too'), q('Khí ấy vào phổi thì sao?', 'What does that gas do in your lungs?')],
              [q('Bật quẹt thử xem khí sủi lên có cháy được không', 'Strike a lighter to see if the bubbles will burn'), q('Phòng kín có hydrogen mà gặp lửa thì sao?', 'What if hydrogen in a closed room meets a flame?')],
              [q('Thò tay vào thau rút dây sạc ra cho thật nhanh', 'Reach into the basin and pull out the lead fast'), q('Nước muối dẫn điện tốt hay kém? Tay con thì ướt.', 'Does salt water conduct well? And your hand is wet.')]
            ],
            q('Ai ho nhiều, khó thở, cay mắt thì ra chỗ thoáng và gọi 115. Thí nghiệm điện phân chỉ làm với thầy cô, ở chỗ thoáng.', 'Anyone coughing, short of breath or with stinging eyes should get fresh air, and call 115. Do electrolysis just with a teacher, in the open.'),
            { svg: figA1, alt: q('Thau nước muối sủi khí và cánh cửa đóng.', 'A bubbling basin of salt water and a closed door.') }),
          mc('c12el-a2', 'connect',
            q('Trái bóng tự lăn xuống dốc. Muốn nó lên dốc thì phải có người đẩy, và đẩy hoài. Giống ý nào trong bài?', 'A ball rolls downhill by itself. To go uphill someone must push, and keep pushing. Which idea here is like that?'),
            [
              [q('Đồng thô tan ra ở cực dương', 'Crude copper dissolves at the plus pole'), q('Đề nói về chất tan hay về việc phải tốn sức?', 'Is it about dissolving or about spending effort?')],
              [q('Ion chỉ chạy được khi muối lỏng', 'Ions move just when salt is liquid'), q('Ví dụ có gì nóng chảy không?', 'Is anything melting here?')],
              [q('Lớp mạ bám đều lên cái muỗng', 'Plating settles evenly on a spoon'), q('Trái bóng có được phủ thêm gì không?', 'Is the ball being coated?')],
              [q('Dòng điện ép phản ứng chạy ngược chiều tự nhiên', 'Current forces a reaction against its natural way'), q('Pin là xuống dốc, điện phân là lên dốc.', 'A battery goes downhill; electrolysis goes uphill.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: buông tay là bóng lăn xuống ngay, còn sodium tách ra rồi vẫn cất được trong dầu.', 'The picture breaks at one point: let go and the ball rolls back at once, but sodium once made can be stored in oil.'),
            { svg: figA2, alt: q('Đẩy bóng lên dốc và bóng lăn xuống.', 'A ball pushed uphill and one rolling down.') }),
          {
            id: 'c12el-a3', type: 'open', kind: 'explain',
            prompt: q('Em con vứt lon nước ngọt vào chung với rác bếp: “Có một cái lon thôi mà.” Con nói gì với em?', 'Your sibling drops a soda can in with the kitchen waste: “It is just one can.” What do you say?'),
            figure: { svg: figA3, alt: q('Lon nước ngọt và thùng rác.', 'A soda can and a rubbish bin.') },
            points: [
              q('Tách nhôm khỏi quặng tốn rất nhiều điện.', 'Pulling aluminium out of ore takes a lot of power.'),
              q('Nấu lại lon cũ chỉ tốn khoảng một phần hai mươi.', 'Melting an old can takes about a twentieth of that.'),
              q('Tráng lon, đạp dẹp, để riêng cho ve chai.', 'Rinse it, flatten it, keep it aside for recycling.')
            ],
            model: q('Cái lon này tốn điện nhiều nhất là lúc tách nhôm ra khỏi quặng. Nấu lại lon cũ chỉ tốn chừng một phần hai mươi. Một cái lon đỡ được phần điện đủ cho ti vi chạy cả tiếng đồng hồ hoặc hơn. Em tráng nước, đạp dẹp, bỏ vào bao riêng, cuối tháng đem cho cô ve chai.', 'This can cost most of its power when the aluminium was pulled out of ore. Melting old cans takes about a twentieth. One can saves enough power to run a TV for an hour or more. Rinse it, flatten it, put it in a separate bag, and give it to the scrap collector each month.'),
            explain: q('Biết một món đồ tốn công ở khâu nào thì biết nên tiết kiệm ở khâu nào.', 'Know which step costs the most and you know where to save.')
          }
        ],
        mission: q('Cân mười lon nước ngọt rỗng. Mỗi lon nặng bao nhiêu gam? Muốn đủ 1 kg nhôm thì cần bao nhiêu lon? Nhà mình uống bao lâu thì đủ?', 'Weigh ten empty soda cans. How many grams is each? How many make 1 kg of aluminium? How long would your family take to collect them?')
      },
      review: {
        cards: [
          { id: 'c12el-r1', front: q('Điện phân là gì?', 'What is electrolysis?'), back: q('Dùng dòng điện một chiều để ép phản ứng xảy ra.', 'Using direct current to force a reaction.') },
          { id: 'c12el-r2', front: q('Cathode xảy ra gì?', 'What happens at the cathode?'), back: q('Sự khử: nhận electron.', 'Reduction: electrons are taken.') },
          { id: 'c12el-r3', front: q('Vì sao không có Na khi điện phân nước muối?', 'Why is there no Na when salt water is electrolysed?'), back: q('Nước nhận electron dễ hơn Na⁺.', 'Water takes electrons more easily than Na⁺.') },
          { id: 'c12el-r4', front: q('Vật cần mạ nối vào cực nào?', 'Which pole does the object to be plated go on?'), back: q('Cực âm.', 'The minus pole.') },
          { id: 'c12el-r5', front: q('Nhôm được sản xuất thế nào?', 'How is aluminium made?'), back: q('Điện phân Al₂O₃ trong cryolite nóng chảy.', 'By electrolysing Al₂O₃ in molten cryolite.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
