/* Lesson: c12-battery — Thế điện cực và nguồn điện hoá học (Hoá học 12, Chương 5, Bài 15). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-battery/potential-lab'].model, D = M.draw;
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
  function bead(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function rod(x, y, c, h) { return tile(x - 8, y, 16, h || 62, c); }
  function cell(x, a, b, bridge) { return tile(x, 62, 56, 44, '#e0f2fe') + tile(x + 84, 62, 56, 44, '#bfdbfe') + rod(x + 20, 38, a, 56) + rod(x + 120, 38, b, 56) + path('M' + (x + 20) + ',36 V20 H' + (x + 120) + ' V36', INK, 3) + (bridge ? path('M' + (x + 42) + ',84 V48 H' + (x + 98) + ' V84', '#a855f7', 8) : ''); }
  function lemon(x, y) { return dot(x, y, 24, '#a3e635') + dot(x + 27, y, 6, '#65a30d'); }
  function bulb(x, on) { return dot(x, 52, 20, on ? '#fde047' : '#e2e8f0') + tile(x - 9, 72, 18, 18, '#94a3b8'); }
  function batt(x, w, c) { return tile(x, 44, w, 38, c) + tile(x + w, 54, 8, 18, '#cbd5e1'); }

  var figHook = card(lemon(60, 70) + rod(48, 28, '#94a3b8', 34) + rod(74, 28, '#c2410c', 34) + go(110, 62, 158, 62, INK) + bulb(196, 1) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPair = card(big(68, 74, 'Zn²⁺', '#2563eb', 32) + go(118, 50, 170, 50, INK) + go(170, 78, 118, 78, INK) + rod(200, 34, '#94a3b8', 62) + sep(238) + big(312, 74, 'Zn²⁺/Zn', INK, 30), 126);
  var figStd = card(tile(36, 44, 60, 58, '#e0f2fe') + rod(66, 24, '#cbd5e1', 58) + dot(48, 84, 5, '#fff') + dot(84, 72, 5, '#fff') + dot(84, 90, 5, '#fff') + sep(130) + big(210, 74, '2H⁺/H₂', INK, 32) + sep(290) + big(344, 76, '0 V', '#16a34a', 34), 126);
  var figLadder = card(path('M30,112 V16 M22,26 L30,14 L38,26', '#64748b', 4) + [['Mg', 98, '#fbbf24'], ['Zn', 78, '#fbbf24'], ['Cu', 48, '#93c5fd'], ['Ag', 32, '#93c5fd']].map(function (p, i) { return tile(60 + i * 84, p[1], 44, 10, p[2]) + big(82 + i * 84, p[1] - 9, p[0], INK, 24); }).join(''), 126);

  /* learning part 2 */
  var figCell = card(cell(30, '#94a3b8', '#c2410c', 1) + sep(196) + rod(236, 34, '#94a3b8') + path('M264,50 H310 M300,42 L310,50 L300,58', RED, 5) + rod(344, 34, '#c2410c') + big(287, 92, 'e⁻', RED, 30), 126);
  var figVolt = card(tile(40, 86, 60, 12, '#fbbf24') + tile(120, 30, 60, 12, '#93c5fd') + path('M110,86 V44 M103,54 L110,42 L117,54', RED, 4) + sep(210) + big(300, 74, 'E⁺ − E⁻', INK, 34), 126);
  var figBack = card(batt(40, 90, '#16a34a') + sep(170) + go(200, 46, 270, 46, INK) + go(270, 80, 200, 80, '#2563eb') + bulb(334, 1), 126);

  /* where you meet it */
  var figKinds = card(batt(24, 62, '#f59e0b') + sep(116) + tile(140, 40, 84, 56, '#334155') + tile(154, 28, 14, 12, '#dc2626') + tile(196, 28, 14, 12, '#2563eb') + sep(248) + tile(280, 24, 46, 80, '#1e293b') + tile(286, 34, 34, 54, '#bae6fd'), 126);
  var figFuel = card(big(50, 54, 'H₂', '#2563eb', 30) + big(50, 100, 'O₂', RED, 30) + go(84, 62, 124, 62, INK) + tile(142, 34, 72, 60, '#94a3b8') + go(228, 62, 268, 62, INK) + drop(298, 62) + bulb(352, 1), 126);

  /* questions */
  var figC1 = card(tile(36, 40, 70, 62, '#3b82f6') + rod(70, 20, '#94a3b8', 66) + go(126, 62, 170, 62, INK) + tile(192, 40, 70, 62, '#bfdbfe') + rod(226, 20, '#94a3b8', 30) + rod(226, 50, '#c2410c', 38) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(cell(36, '#94a3b8', '#c2410c', 0) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(batt(44, 90, '#94a3b8') + sep(176) + bulb(224, 0) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rod(56, 34, '#c2410c') + go(84, 62, 128, 62, INK) + rod(156, 34, '#e2e8f0') + big(214, 74, 'Ag', INK, 34) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(40, 22, 48, 84, '#1e293b') + tile(46, 32, 36, 58, '#bae6fd') + sep(116) + path('M170,28 V96 M140,45 L200,79 M200,45 L140,79', '#0284c7', 6) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rod(46, 34, '#a3a3a3') + big(98, 74, 'Ni', INK, 34) + sep(134) + rod(166, 34, '#e2e8f0') + big(222, 74, 'Ag', INK, 34) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(batt(40, 90, '#16a34a') + sep(166) + dot(222, 62, 34, '#fff') + path('M222,62 V40 M222,62 L238,72', INK, 5) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card('<ellipse cx="66" cy="62" rx="30" ry="12" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/><path d="M36,62 V74 Q66,94 96,74 V62" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + kid(182, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(26, 26, 60, 78, '#fff') + tile(26, 40, 60, 64, '#7dd3fc') + tile(106, 26, 60, 78, '#fff') + tile(106, 40, 60, 64, '#7dd3fc') + path('M86,96 H106', '#0284c7', 8) + sep(190) + tile(212, 20, 56, 40, '#7dd3fc') + path('M268,54 L290,92', '#0284c7', 7) + big(346, 84, '?', RED, 54), 126);
  var figA3 = card(batt(34, 66, '#f59e0b') + sep(134) + tile(160, 42, 60, 62, '#64748b') + path('M152,38 H228', INK, 5) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(cell(24, '#94a3b8', '#c2410c', 1) + sep(188) + big(292, 74, 'E⁺ − E⁻', INK, 34), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-battery',
    version: 1,
    minutes: 45,
    summary: q('Kim loại này nhường electron dễ hơn kim loại kia. Bắt electron đi vòng qua sợi dây, ta có pin.', 'One metal gives up electrons more easily than another. Make those electrons go round through a wire and you have a battery.'),
    terms: [q('cặp oxi hoá – khử', 'redox couple'), q('thế điện cực chuẩn', 'standard electrode potential'), q('pin Galvani', 'galvanic cell'), q('sức điện động', 'cell voltage')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 15: Thế điện cực và nguồn điện hoá học', 'Grade 12 chemistry: electrode potential and chemical power sources (Vietnamese)'), url: 'https://www.youtube.com/watch?v=oKKg9Hs0xL0' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Pin Galvani là gì (tiếng Anh)', 'Introduction to Galvanic Cells & Voltaic Cells'), url: 'https://www.youtube.com/watch?v=9blB-uMTIAM' }
    ],
    steps: {
      hook: {
        scenario: q('Bốn quả chanh, bốn cái đinh mạ kẽm, bốn khúc dây đồng. Nối lại, bóng đèn LED nhỏ sáng lên. Không có ổ điện, không có pin nào cả.', 'Four lemons, four zinc-coated nails, four bits of copper wire. Link them up and a small LED glows. No socket, no battery anywhere.'),
        prompt: q('Điện từ đâu ra?', 'Where does the electricity come from?'),
        figure: { svg: figHook, alt: q('Quả chanh cắm hai thanh kim loại và bóng đèn.', 'A lemon with two metal rods and a lamp.') },
        options: [
          { text: q('Điện nằm sẵn trong quả chanh', 'It was stored in the lemon') },
          { text: q('Kẽm nhường electron cho phía đồng', 'Zinc gives electrons to the copper side') },
          { text: q('Bàn tay truyền điện sang chanh', 'Your hand passed it to the lemon') }
        ],
        answer: 2,
        reveal: q('Kẽm dễ mất electron hơn. Electron rời kẽm, chạy qua dây tới đồng, đi ngang đèn thì đèn sáng. Nước chanh chỉ làm đường cho ion đi. Năng lượng đến từ kẽm đang mòn dần. Thay chanh bằng nước muối hay giấm vẫn được, bỏ kẽm thì không.', 'Zinc loses electrons more easily. They leave it, run through the wire to the copper and light the lamp on the way. The juice is just a path for ions. The energy comes from zinc wearing away. Salt water or vinegar would also do; without zinc it would not.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-battery/potential-lab',
        tasks: [
          { id: 'c12vo-t1', auto: true, text: q('Mở Ai đẩy được ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who pushes whom. Get 4 cases right on the first guess.') },
          { id: 'c12vo-t2', auto: true, text: q('Mở Cực nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which pole. Get 4 cases right on the first guess.') },
          { id: 'c12vo-t3', auto: false, text: q('Tìm ba loại pin trong nhà, đọc số vôn ghi trên vỏ. Vì sao đồ chơi cần hai viên 1,5 V mới chạy? Làm xong thì đánh dấu.', 'Find three kinds of battery at home and read the volts on them. Why does a toy need two 1.5 V cells? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Thang nhường electron', 'The ladder of giving electrons'), items: [
              { svg: figPair, alt: q('Ion kẽm và kẽm kim loại đổi qua lại.', 'Zinc ions and zinc metal change to and fro.'), text: q('Kim loại và ion của nó làm thành một **cặp oxi hoá – khử**, viết là **Zn²⁺/Zn**.', 'A metal and its ion form a **redox couple**, written **Zn²⁺/Zn**.') },
              { svg: figStd, alt: q('Điện cực hydrogen, mốc 0 V.', 'The hydrogen electrode, the 0 V mark.'), text: q('Mỗi cặp có một **thế điện cực chuẩn**. Người ta chọn cặp **2H⁺/H₂** làm mốc **0 V**.', 'Each couple has a **standard electrode potential**. The couple **2H⁺/H₂** is chosen as the **0 V** mark.') },
              { svg: figLadder, alt: q('Mg, Zn ở thấp; Cu, Ag ở cao.', 'Mg and Zn low; Cu and Ag high.'), text: q('Thế càng **thấp**, kim loại càng dễ **nhường** electron. Thế càng **cao**, ion càng dễ **nhận**.', 'The **lower** the potential, the more easily a metal **gives** electrons. The **higher**, the more easily its ion **takes** them.') }
          ] },
          { type: 'check', question: mc('c12vo-c1', 'explain',
            q('Ngâm đinh sắt sạch vào dung dịch CuSO₄ xanh lam. Lớp đỏ bám lên đinh, còn màu xanh nhạt dần. Vì sao màu xanh nhạt đi?', 'Leave a clean iron nail in blue CuSO₄ solution. A red layer grows on the nail and the blue fades. Why does the blue fade?'),
            [
              [q('Vì sắt hút hết nước, dung dịch cạn bớt', 'Iron drinks the water, so there is less of it'), q('Nước cạn đi thì màu đậm lên hay nhạt đi?', 'With less water, would the colour be deeper or paler?')],
              [q('Vì ion đồng lấy electron và rời dung dịch', 'Copper ions take electrons and leave the liquid'), q('Chúng thành đồng kim loại màu đỏ bám trên đinh.', 'They become red copper metal on the nail.'), true],
              [q('Vì ánh sáng làm phai màu như phai áo', 'Light bleaches it, as it fades a shirt'), q('Để ống trong tủ tối thì màu có nhạt không?', 'In a dark cupboard, would it still fade?')],
              [q('Vì gỉ sắt che mất màu xanh của dung dịch', 'Rust hides the blue colour of the liquid'), q('Lớp đỏ này là gỉ hay là một kim loại?', 'Is this red layer rust or a metal?')]
            ],
            q('Sắt nhường electron, tan ra thành Fe²⁺. Electron chuyển thẳng từ đinh sang ion, nên chưa dùng được để thắp đèn.', 'Iron gives electrons and dissolves as Fe²⁺. They pass straight from nail to ion, so they cannot light a lamp yet.'),
            { svg: figC1, alt: q('Đinh sắt trước và sau trong dung dịch đồng.', 'An iron nail before and after in copper solution.') }) },
          { type: 'chain', title: q('Bắt electron đi đường vòng', 'Sending electrons the long way round'), items: [
              { svg: figCell, alt: q('Hai cốc, cầu muối, electron chạy trong dây.', 'Two beakers, a salt bridge, electrons in the wire.'), text: q('**Pin Galvani**: **cực âm** bị oxi hoá, **cực dương** có ion bị khử. **Cầu muối** cho ion đi qua.', 'A **galvanic cell**: the **minus pole** is oxidised; at the **plus pole** ions are reduced. A **salt bridge** lets ions pass.') },
              { svg: figVolt, alt: q('Khoảng cách giữa hai bậc thang.', 'The gap between two rungs.'), text: q('**Sức điện động chuẩn** bằng thế cực dương **trừ** thế cực âm. Pin Zn–Cu: 0,34 − (−0,76) = 1,10 V.', '**Standard cell voltage** is the plus pole’s potential **minus** the minus pole’s. For Zn–Cu: 0.34 − (−0.76) = 1.10 V.') },
              { svg: figBack, alt: q('Pin xả đi, sạc ngược lại.', 'A battery discharging and recharging.'), text: q('**Pin sạc** và **acquy** có phản ứng chạy ngược được khi cắm điện. Pin dùng một lần thì không.', '**Rechargeable cells** have a reaction that runs backwards when plugged in. Single-use cells do not.') }
          ] },
          { type: 'check', question: mc('c12vo-c2', 'predict',
            q('Pin kẽm – đồng đang thắp sáng một bóng đèn nhỏ. Con nhấc cầu muối ra, dây nối vẫn còn nguyên. Đèn sẽ thế nào?', 'A zinc–copper cell is lighting a small lamp. You lift out the salt bridge but leave the wire. What does the lamp do?'),
            [
              [q('Sáng hơn, vì bớt được một vật cản đường', 'Brighter, with one obstacle gone'), q('Cầu muối cản đường hay mở đường cho ion?', 'Does the bridge block ions or let them through?')],
              [q('Sáng y như cũ, vì electron đi bằng dây', 'The same, as electrons use the wire'), q('Mỗi cốc dồn thêm điện tích một loại thì electron có đi tiếp được không?', 'As each beaker gathers one kind of charge, can electrons keep going?')],
              [q('Tắt, vì mạch không còn khép kín', 'It goes out, as the circuit is broken'), q('Ion không qua lại được, điện tích dồn lại chặn electron.', 'Ions cannot cross, and the pile-up stops the electrons.'), true],
              [q('Chớp tắt liên tục như đèn trang trí', 'It blinks on and off like fairy lights'), q('Có gì đóng rồi mở mạch lặp lại không?', 'Is anything closing and opening the circuit?')]
            ],
            q('Dòng điện là một vòng khép kín: electron đi trong dây, ion đi trong dung dịch và cầu muối.', 'A current is a closed loop: electrons in the wire, ions in the solutions and the bridge.'),
            { svg: figC2, alt: q('Pin không có cầu muối.', 'A cell with no salt bridge.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figKinds, alt: q('Pin tiểu, acquy xe, điện thoại.', 'A small battery, a vehicle battery, a phone.'), text: q('**Pin tiểu** trong đồ chơi, **acquy chì** trong xe máy, **pin lithium-ion** trong điện thoại và xe điện.', '**AA cells** in toys, **lead–acid** batteries in motorbikes, **lithium-ion** in phones and electric cars.') },
              { svg: figFuel, alt: q('Hydrogen và oxygen vào, nước và điện ra.', 'Hydrogen and oxygen in, water and power out.'), text: q('**Pin nhiên liệu** ghép hydrogen với oxygen, cho ra **điện** và chỉ thải **nước**. Tàu vũ trụ đã dùng nó.', 'A **fuel cell** joins hydrogen with oxygen, giving **power** and just **water** as waste. Spacecraft have used it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Số thế chuẩn chỉ đúng ở 25 °C, dung dịch 1M. Pin thật nồng độ khác nên điện áp lệch đi một chút.', 'Standard values hold at 25 °C with 1M solutions. Real cells differ in concentration, so the voltage shifts a bit.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Pin Galvani và công thức điện áp.', 'A galvanic cell and the voltage formula.') },
        keyPoints: [
          { svg: figLadder, alt: q('Thang thế điện cực.', 'The potential ladder.'), text: q('Thế càng thấp thì kim loại càng dễ nhường electron.', 'The lower the potential, the more easily a metal gives electrons.') },
          { svg: figCell, alt: q('Pin.', 'A cell.'), text: q('Cực âm bị oxi hoá, electron qua dây tới cực dương.', 'The minus pole is oxidised; electrons run to the plus pole.') },
          { svg: figVolt, alt: q('Hiệu hai thế.', 'The gap.'), text: q('Điện áp pin: thế cực dương trừ thế cực âm.', 'Cell voltage: plus pole’s potential minus the minus pole’s.') }
        ],
        links: [
          { lesson: 'c12-materials', note: q('Trong pin lithium có màng polymer mỏng ngăn hai cực.', 'A thin polymer film keeps the two poles of a lithium cell apart.') },
          { lesson: 'c10-redox', note: q('Nhường electron là bị oxi hoá, nhận là bị khử.', 'Losing electrons is oxidation; gaining is reduction.') }
        ]
      },
      practice: {
        questions: [
          mc('c12vo-p1', 'find-error',
            q('Một bạn viết: “Pin hết điện vì electron cất bên trong đã chạy ra ngoài hết.” Bạn nhầm ở đâu?', 'A classmate writes: “A battery goes flat when all the electrons stored in it have run out.” Where is the slip?'),
            [
              [q('Pin không bao giờ hết điện được', 'A battery can never go flat'), q('Đồ chơi để lâu có còn chạy không?', 'Does an old toy still run?')],
              [q('Trong pin chỉ có proton chạy thôi', 'Just protons move in a battery'), q('Hạt nào chạy trong dây đồng?', 'Which particle moves in a copper wire?')],
              [q('Pin hết là do vỏ pin bị nguội đi', 'It goes flat as the case cools'), q('Hơ ấm cục pin cũ thì có đầy lại không?', 'Does warming an old battery refill it?')],
              [q('Electron đi vòng, chất phản ứng mới cạn', 'Electrons go round; it is the reactants that run low'), q('Ra ở cực âm bao nhiêu thì về ở cực dương bấy nhiêu.', 'As many come back at the plus pole as leave the minus pole.'), true]
            ],
            q('Pin dùng một lần thì cạn là bỏ. Pin sạc thì dòng điện ngoài đẩy phản ứng đi ngược, tạo lại chất ban đầu.', 'A single-use battery is thrown away when spent. In a rechargeable one, outside current drives the reaction back.'),
            { svg: figP1, alt: q('Cục pin cũ và bóng đèn tắt.', 'An old battery and an unlit lamp.') }),
          mc('c12vo-p2', 'what-if',
            q('Pin kẽm – đồng cho khoảng 1,1 V. Thay thanh đồng và dung dịch đồng bằng bạc và dung dịch bạc thì điện áp thế nào?', 'A zinc–copper cell gives about 1.1 V. Swap the copper and its solution for silver and silver solution. What happens to the voltage?'),
            [
              [q('Bằng 0', 'It drops to 0'), q('Kẽm và bạc có cùng thế không?', 'Do zinc and silver have the same potential?')],
              [q('Giảm đi', 'It goes down'), q('Bạc cao hơn hay thấp hơn đồng trên thang?', 'Is silver above or below copper on the ladder?')],
              [q('Tăng lên', 'It goes up'), q('Bạc ở cao hơn đồng nên cách kẽm xa hơn.', 'Silver sits above copper, so it is further from zinc.'), true],
              [q('Giữ nguyên', 'It stays'), q('Điện áp phụ thuộc một cực hay cả hai cực?', 'Does the voltage depend on one pole or on both?')]
            ],
            q('Pin cúc áo kẽm – bạc dùng trong đồng hồ cho khoảng 1,55 V, giữ rất đều cho tới lúc cạn.', 'Zinc–silver button cells in watches give about 1.55 V and hold it steady until they are spent.'),
            { svg: figP2, alt: q('Thay thanh đồng bằng thanh bạc.', 'Swapping a copper rod for silver.') }),
          mc('c12vo-p3', 'explain',
            q('Đi Sa Pa mùa đông, điện thoại đang 40% bỗng tắt máy. Vào phòng ấm một lúc, bật lại thì chạy được. Pin đã bị gì?', 'In a cold mountain town, a phone at 40% suddenly dies. After a while in a warm room, it runs again. What happened to the battery?'),
            [
              [q('Pin bị mất hết electron ra ngoài không khí lạnh', 'It lost its electrons to the cold air'), q('Nếu mất hết thì sao vào phòng ấm lại chạy được?', 'If they were lost, how could it run again when warm?')],
              [q('Lạnh làm phản ứng và ion trong pin chậm lại', 'Cold slowed the reaction and ions inside'), q('Pin không đẩy ra đủ dòng điện nên máy tự tắt.', 'It could not push enough current, so the phone shut down.'), true],
              [q('Lạnh làm pin tự sạc đầy nên máy bị quá tải', 'Cold charged it full and overloaded the phone'), q('Lạnh có đưa thêm năng lượng vào pin không?', 'Does cold add energy to a battery?')],
              [q('Hơi lạnh đông thành đá làm đứt dây trong máy', 'Cold air froze and snapped a wire inside'), q('Dây đứt rồi thì có tự nối lại khi ấm không?', 'Would a snapped wire join up again when warm?')]
            ],
            q('Trời lạnh thì cất điện thoại trong túi áo sát người. Đừng hơ pin lên lửa hay máy sấy nóng.', 'In the cold, keep your phone in an inner pocket. Never warm a battery over a fire or a hot dryer.'),
            { svg: figP3, alt: q('Điện thoại và trời lạnh.', 'A phone and cold weather.') }),
          {
            id: 'c12vo-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thế điện cực chuẩn của Ni²⁺/Ni là −0,26 V, của Ag⁺/Ag là +0,80 V. Pin ghép từ hai điện cực này có sức điện động chuẩn bao nhiêu vôn?', 'The standard potential of Ni²⁺/Ni is −0.26 V and of Ag⁺/Ag is +0.80 V. What is the standard voltage of a cell made from these two?'),
            figure: { svg: figP4, alt: q('Thanh nickel và thanh bạc.', 'A nickel rod and a silver rod.') },
            answer: 1.06, tolerance: 0, unit: q('V', 'V'),
            commonErrors: [
              { value: 0.54, feedback: q('Con cộng hai số lại. Khoảng cách giữa hai bậc thang tính sao khi một bậc ở dưới 0?', 'You added the two. How far apart are two rungs when one is below 0?') },
              { value: 1.34, feedback: q('Con nhân đôi 0,80. Thế điện cực có đổi theo hệ số phản ứng không?', 'You doubled 0.80. Does a potential change with the balancing numbers?') }
            ],
            wrongFeedback: q('Bậc nào cao hơn thì làm cực dương.', 'The higher rung is the plus pole.'),
            hint: q('Lấy thế cực dương trừ thế cực âm.', 'Plus pole minus minus pole.'),
            explain: q('0,80 − (−0,26) = 0,80 + 0,26 = 1,06 V.', '0.80 − (−0.26) = 0.80 + 0.26 = 1.06 V.')
          },
          {
            id: 'c12vo-p5', type: 'order', kind: 'predict',
            prompt: q('Làm pin chanh thắp một đèn LED nhỏ. Xếp các bước.', 'Making a lemon battery to light a small LED. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lăn và bóp nhẹ quả chanh cho mềm', 'Roll and press the lemons until soft') },
              { text: q('Cắm đinh kẽm và dây đồng, không chạm nhau', 'Push in a zinc nail and copper wire, not touching') },
              { text: q('Nối bốn quả thành hàng, kẽm quả này với đồng quả kia', 'Link four in a row, zinc of one to copper of the next') },
              { text: q('Gắn hai đầu vào chân đèn LED, che tối mà nhìn', 'Join the ends to the LED and look in the dark') }
            ],
            wrongFeedback: q('Phải có từng quả pin trước rồi mới nối thành hàng.', 'You need each cell first, then the row.'),
            hint: q('Làm mềm, cắm, nối, thử đèn.', 'Soften, push in, link, test.'),
            explain: q('Một quả chỉ cho gần 1 V, đèn LED đỏ cần gần 2 V. Làm xong thì bỏ chanh, đừng ăn, vì kẽm đã tan vào.', 'One lemon gives nearly 1 V; a red LED needs nearly 2 V. Bin the lemons after; zinc has dissolved in them.')
          },
          mc('c12vo-p6', 'compute',
            q('Pin điện thoại ghi 4 000 mAh. Khi xem phim, máy dùng dòng điện trung bình 250 mA. Pin đầy xem được khoảng bao nhiêu giờ?', 'A phone battery says 4 000 mAh. Playing films, it draws 250 mA on average. About how many hours does a full battery last?'),
            [
              [q('16 giờ', '16 hours'), q('4 000 : 250. Mỗi giờ dùng hết 250 mAh.', '4 000 : 250. Each hour uses up 250 mAh.'), true],
              [q('160 giờ', '160 hours'), q('Con đếm lại số chữ số 0 nhé.', 'Count the zeros again.')],
              [q('15 giờ', '15 hours'), q('Nhân ngược lại: 15 × 250 có ra 4 000 không?', 'Multiply back: is 15 × 250 equal to 4 000?')],
              [q('10 giờ', '10 hours'), q('Sau 10 giờ đã dùng bao nhiêu mAh?', 'How many mAh are used after 10 hours?')]
            ],
            q('Chữ mAh là dòng điện nhân thời gian, tức là lượng điện tích pin đẩy ra được. Pin cũ thì con số thật nhỏ hơn số ghi.', 'mAh is current times time: the charge a battery can push out. In an old battery the true figure is below the label.'),
            { svg: figP6, alt: q('Cục pin và đồng hồ.', 'A battery and a clock.') })
        ]
      },
      apply: {
        intro: q('Viên pin cúc áo, hai bể nước, và nắm pin cũ.', 'A button battery, two water tanks, and a handful of old batteries.'),
        questions: [
          mc('c12vo-a1', 'real-world',
            q('Em bé hai tuổi vừa nuốt một viên pin cúc áo trong đồ chơi. Em vẫn cười đùa như thường. Cả nhà nên làm gì?', 'A two-year-old has just swallowed a button battery from a toy. The child is still laughing and playing. What should the family do?'),
            [
              [q('Đưa đi cấp cứu ngay, nói rõ là bé nuốt pin', 'Go to emergency at once and say it was a battery'), q('Pin kẹt ở thực quản có thể gây bỏng sâu trong vài giờ.', 'Stuck in the gullet, it can burn deep within hours.'), true],
              [q('Đợi một hai ngày xem pin có tự ra ngoài không', 'Wait a day or two to see if it comes out itself'), q('Trong lúc đợi, dòng điện của pin làm gì với mô ẩm?', 'While you wait, what does its current do to moist tissue?')],
              [q('Móc họng cho bé nôn ra thật nhanh tại nhà', 'Make the child throw up quickly at home'), q('Pin đi ngược lên thì có thể kẹt ở đâu?', 'On its way back up, where could it get stuck?')],
              [q('Cho bé ăn nhiều cơm để đẩy viên pin xuống', 'Feed the child lots of rice to push it down'), q('Chưa biết pin nằm ở đâu, cho ăn thêm có nguy hiểm không?', 'Not knowing where it is, is more food risky?')]
            ],
            q('Bé cười đùa không có nghĩa là an toàn. Gọi 115 hoặc tới bệnh viện gần nhất, đừng cho ăn uống gì thêm. Đồ chơi dùng pin cúc áo phải có nắp vặn ốc.', 'Laughing does not mean safe. Call 115 or go to the nearest hospital, with no more food or drink. Toys with button cells need a screwed lid.'),
            { svg: figA1, alt: q('Viên pin cúc áo và em bé.', 'A button battery and a small child.') }),
          mc('c12vo-a2', 'connect',
            q('Hai bể nước nối nhau bằng ống. Mực nước bằng nhau thì nước đứng yên. Một bể cao, một bể thấp thì nước chảy. Giống ý nào trong bài?', 'Two tanks are joined by a pipe. With equal water levels, nothing moves. With one high and one low, water flows. Which idea here is like that?'),
            [
              [q('Cầu muối cho các ion đi qua', 'A salt bridge lets ions through'), q('Đề nói về cái ống hay về mực nước hai bể?', 'Is it about the pipe or about the two levels?')],
              [q('Pin lạnh thì yếu đi nhiều', 'A cold battery gets much weaker'), q('Ví dụ có gì nóng lạnh khác nhau không?', 'Is anything hot or cold here?')],
              [q('Pin sạc thì chạy ngược được', 'A rechargeable cell can run backwards'), q('Nước trong ví dụ có bị bơm ngược lên không?', 'Is the water pumped back up?')],
              [q('Hai thế điện cực phải chênh nhau', 'The two potentials must differ'), q('Chênh càng nhiều thì điện áp càng lớn.', 'The bigger the gap, the higher the voltage.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước chảy một hồi thì hai bể bằng nhau rất nhanh, còn pin giữ điện áp gần như đều cho tới lúc gần cạn.', 'The picture breaks at one point: tanks soon level out, while a battery holds nearly the same voltage until almost spent.'),
            { svg: figA2, alt: q('Hai bể nước bằng nhau và chênh nhau.', 'Tanks at equal and unequal levels.') }),
          {
            id: 'c12vo-a3', type: 'open', kind: 'explain',
            prompt: q('Dọn nhà, em con gom một nắm pin cũ, định bỏ chung vào thùng rác bếp. Con nói gì và làm gì?', 'Tidying up, your sibling gathers a handful of old batteries to drop in the kitchen bin. What do you say and do?'),
            figure: { svg: figA3, alt: q('Cục pin và thùng rác.', 'A battery and a rubbish bin.') },
            points: [
              q('Pin chứa kim loại nặng và chất ăn mòn, rò ra đất, ra nước.', 'Batteries hold heavy metals and corrosives that leak into soil and water.'),
              q('Pin lithium bị ép, thủng có thể bốc cháy trong xe rác.', 'A crushed or pierced lithium battery can catch fire in the rubbish truck.'),
              q('Gom vào hộp khô, dán băng keo hai cực, đem tới điểm thu gom.', 'Keep them in a dry box, tape the ends, take them to a collection point.')
            ],
            model: q('Khoan bỏ vào thùng rác em. Pin có kim loại nặng, rò ra thì ngấm vào đất và nước. Loại pin lithium mà bị ép thủng còn cháy cả xe rác. Mình để riêng trong hộp nhựa khô, dán băng keo hai đầu cho khỏi chạm nhau. Khi nào đầy thì đem tới điểm thu pin cũ.', 'Not in the bin. Batteries hold heavy metals that leak into soil and water. A crushed lithium one can set a rubbish truck on fire. Let us keep them in a dry plastic box with tape on the ends so they do not touch. When it is full, we take it to a battery collection point.'),
            explain: q('Một số siêu thị, cửa hàng điện máy, trường học có thùng thu pin cũ. Hỏi người lớn chỗ gần nhà nhất.', 'Some supermarkets, electronics shops and schools have a battery box. Ask an adult for the nearest one.')
          }
        ],
        mission: q('Lấy một đồng xu, một miếng giấy bạc, khăn giấy thấm nước muối kẹp ở giữa. Chạm hai dây tai nghe cũ vào hai mặt: con nghe tiếng rột rẹt. Đó là một viên pin.', 'Take a coin, a bit of foil, and tissue soaked in salt water between them. Touch the two wires of old earphones to each side: you hear a crackle. That is a battery.')
      },
      review: {
        cards: [
          { id: 'c12vo-r1', front: q('Thế điện cực càng thấp thì kim loại thế nào?', 'What does a low electrode potential mean for a metal?'), back: q('Càng dễ nhường electron.', 'It gives electrons more easily.') },
          { id: 'c12vo-r2', front: q('Mốc 0 V là cặp nào?', 'Which couple is the 0 V mark?'), back: q('2H⁺/H₂.', '2H⁺/H₂.') },
          { id: 'c12vo-r3', front: q('Cực âm của pin Galvani xảy ra gì?', 'What happens at the minus pole of a galvanic cell?'), back: q('Sự oxi hoá: kim loại nhường electron.', 'Oxidation: the metal gives electrons.') },
          { id: 'c12vo-r4', front: q('Tính sức điện động chuẩn thế nào?', 'How do you find standard cell voltage?'), back: q('Thế cực dương trừ thế cực âm.', 'Plus pole’s potential minus the minus pole’s.') },
          { id: 'c12vo-r5', front: q('Cầu muối để làm gì?', 'What is a salt bridge for?'), back: q('Cho ion đi qua, giữ hai cốc trung hoà điện.', 'To let ions pass and keep both beakers neutral.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
