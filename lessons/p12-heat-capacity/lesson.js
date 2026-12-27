/* Lesson: p12-heat-capacity — Nhiệt dung riêng (Vật lí 12, Chương I, Bài 4). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-heat-capacity/heat-lab'].model, D = M.draw;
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
  function bun(x, y) { return '<path d="M' + (x - 44) + ',' + (y + 24) + ' Q' + (x - 48) + ',' + (y - 34) + ' ' + x + ',' + (y - 36) + ' Q' + (x + 48) + ',' + (y - 34) + ' ' + (x + 44) + ',' + (y + 24) + ' Z" fill="#fff7ed" stroke="' + INK + '" stroke-width="3"/>' + dot(x, y, 16, '#b45309'); }
  function sea(x, y, w) { return tile(x, y, w, 100 - y, '#38bdf8'); }
  function weight(x, y, s, c) { return tile(x - s / 2, y - s, s, s, c); }
  function kettle(x, y) { return tile(x - 28, y - 26, 56, 52, '#cbd5e1') + path('M' + (x + 30) + ',' + (y - 14) + ' H' + (x + 44) + ' V' + (y + 14) + ' H' + (x + 30), INK, 5); }

  var figHook = card(bun(80, 66) + go(140, 62, 176, 62, INK) + thermo(214, 76) + sep(240) + thermo(268, 36) + big(342, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMass = card(glass(44, 62, '#38bdf8') + fire(92, 96, 1.1) + sep(126) + glass(168, 62, '#38bdf8') + glass(218, 62, '#38bdf8') + fire(272, 96, 1.1) + fire(304, 96, 1.1), 124);
  var figRise = card(thermo(50, 74) + fire(100, 96, 1.1) + sep(140) + thermo(186, 40) + fire(240, 96, 1.1) + fire(272, 96, 1.1) + fire(304, 96, 1.1), 124);
  var figStuff = card(weight(50, 92, 56, '#94a3b8') + thermo(108, 34) + sep(146) + glass(196, 62, '#38bdf8') + thermo(248, 76) + fire(306, 94, 1.3) + path('M334,54 H352 M334,70 H352', INK, 5) + fire(374, 94, 0.8), 124);

  /* learning part 2 */
  var figDef = card(weight(66, 96, 66, '#38bdf8') + big(66, 74, '1', INK, 34) + go(112, 62, 146, 62, RED) + thermo(182, 58) + path('M206,52 H232 M219,39 V65', RED, 6) + big(250, 62, '1', RED, 34) + go(272, 62, 306, 62, INK) + big(346, 74, 'c', INK, 46), 126);
  var figForm = card(big(200, 78, 'Q = m·c·ΔT', INK, 44), 126);
  var figMix = card(tile(24, 38, 56, 50, '#ef4444') + go(88, 62, 122, 62, RED) + glass(156, 62, '#60a5fa') + sep(200) + tile(222, 38, 56, 50, '#fdba74') + path('M290,54 H310 M290,70 H310', INK, 6) + glass(350, 62, '#fdba74'), 124);

  /* learning part 3 */
  var figSea = card(sun(40, 40) + tile(20, 84, 86, 22, '#fcd34d') + thermo(130, 34) + sep(164) + sun(200, 40) + sea(180, 78, 100).replace('height="22"', 'height="28"') + thermo(312, 74), 124);
  var figCool = card(tile(30, 34, 76, 60, '#ef4444') + path('M112,46 H226', '#38bdf8', 9) + path('M112,82 H226', '#f97316', 9) + go(196, 46, 150, 46, INK) + go(140, 82, 190, 82, INK) + path('M240,28 V100 M258,28 V100 M276,28 V100 M294,28 V100', '#64748b', 7) + go(310, 62, 356, 62, RED), 124);

  /* questions */
  var figC1 = card(moon(40, 44) + tile(76, 78, 80, 24, '#fcd34d') + sep(178) + sea(194, 74, 70) + big(330, 84, '?', RED, 54), 126);
  var figC2 = card(tile(24, 36, 70, 54, '#ef4444') + path('M100,62 H128', '#38bdf8', 9) + path('M140,28 V98 M158,28 V98 M176,28 V98', '#64748b', 7) + drop(222, 62) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(weight(56, 92, 58, '#38bdf8') + weight(136, 92, 58, '#94a3b8') + big(196, 74, 'c', INK, 46) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(kettle(56, 62) + path('M118,46 L142,62 L118,78', INK, 6) + glass(178, 62, '#38bdf8') + glass(224, 62, '#38bdf8') + big(330, 84, '?', RED, 54), 126);
  var figP3 = card(sun(44, 62) + man(110) + drop(154, 46) + drop(184, 78) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(pot(66, 40) + fire(66, 112, 1.1) + big(158, 73, '30', BLUE, 30) + go(184, 62, 212, 62, RED) + big(248, 73, '180', RED, 30) + big(342, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(kettle(54, 62) + big(134, 73, '25', BLUE, 30) + go(160, 62, 188, 62, RED) + big(226, 73, '100', RED, 30) + big(330, 84, '?', RED, 54), 126);
  var figA1 = card(path('M24,58 H124 L108,100 H40 Z', INK, 5).replace('fill="none"', 'fill="#fef3c7"') + path('M134,30 L104,60', '#94a3b8', 7) + kid(190, 44, 0.95) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(path('M30,20 V104 H70 V20', INK, 5) + '<path d="M33,50 H67 V101 H33 Z" fill="#38bdf8"/>' + path('M110,20 V104 H222 V20', INK, 5) + '<path d="M113,84 H219 V101 H113 Z" fill="#38bdf8"/>' + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(tile(34, 14, 78, 96, '#e0f2fe') + path('M34,46 H112', INK, 4) + path('M160,22 L140,66 H164 L148,104', '#f59e0b', 7) + path('M130,30 L186,96', RED, 7) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(fire(40, 94, 1.3) + go(70, 62, 98, 62, RED) + weight(138, 92, 56, '#94a3b8') + thermo(190, 34) + sep(218) + fire(248, 94, 1.3) + glass(306, 62, '#38bdf8') + thermo(358, 76), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-heat-capacity',
    version: 1,
    minutes: 45,
    summary: q('Cùng nhận một lượng nhiệt mà vật này nóng rẫy, vật kia chỉ ấm. Con học một con số giải thích điều đó và cách tính nhiệt cần dùng.', 'Given equal heat, one thing gets scorching and another just warm. Learn the number behind it and how to work out the heat needed.'),
    terms: [q('nhiệt dung riêng', 'specific heat capacity'), q('nhiệt lượng', 'heat'), q('độ tăng nhiệt độ', 'temperature rise')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 4: Nhiệt dung riêng', 'Grade 12 physics: specific heat capacity (Vietnamese)'), url: 'https://www.youtube.com/watch?v=yy5aB3uyrvU' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Nhiệt dung riêng (tiếng Anh)', 'Specific Heat Capacity'), url: 'https://www.youtube.com/watch?v=TqJFIBODrjM' }
    ],
    steps: {
      hook: {
        scenario: q('Con lấy bánh bao trong nồi hấp ra, chờ mấy phút. Vỏ cầm vừa tay rồi. Cắn một miếng tới nhân thịt trứng: bỏng lưỡi!', 'You take a steamed bun out and wait a few minutes. The shell is comfortable to hold. You bite into the meat and egg filling: it burns your tongue!'),
        prompt: q('Vì sao nhân còn nóng dữ vậy?', 'Why is the filling still so hot?'),
        figure: { svg: figHook, alt: q('Bánh bao và hai nhiệt kế.', 'A steamed bun and two thermometers.') },
        options: [
          { text: q('Nhân được hấp nóng hơn vỏ', 'It was steamed hotter than the shell') },
          { text: q('Thịt trứng tự sinh ra nhiệt', 'Meat and egg make their own heat') },
          { text: q('Nhân nhiều nước nên giữ nhiều nhiệt', 'It holds much water, so much heat') }
        ],
        answer: 2,
        reveal: q('Trong nồi hấp, cả bánh cùng gần 100 °C. Vỏ xốp đầy khí, nhẹ, giữ ít nhiệt nên nguội nhanh. Nhân nặng và nhiều nước, mỗi độ nguội đi phải nhả ra rất nhiều nhiệt, lại được vỏ xốp bọc kín. Bẻ đôi bánh, chờ thêm chút rồi ăn.', 'In the steamer the whole bun is near 100 °C. The shell is airy and light, holds little heat and cools fast. The filling is heavy and watery, must give out much heat per degree, and is wrapped by the shell. Break the bun open and wait.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-heat-capacity/heat-lab',
        tasks: [
          { id: 'p12hc-t1', auto: true, text: q('Mở Vật nào nóng hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which warms more. Get 4 cases right on the first guess.') },
          { id: 'p12hc-t2', auto: true, text: q('Mở Tốn bao nhiêu nhiệt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much heat. Get 4 cases right on the first guess.') },
          { id: 'p12hc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao muỗng inox trong tô phở nóng nhanh mà phở nguội chậm?', 'Answer for yourself, then tick: why does a spoon in pho heat fast while the pho cools slowly?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhiệt cần dùng phụ thuộc gì', 'What the heat needed depends on'), items: [
              { svg: figMass, alt: q('Một ly cần một lửa, hai ly cần hai lửa.', 'One glass takes one flame, two take two.'), text: q('**Khối lượng**: gấp đôi nước thì cần gấp đôi nhiệt để nóng thêm cùng số độ.', '**Mass**: twice the water needs twice the heat for the same rise.') },
              { svg: figRise, alt: q('Tăng ít cần một lửa, tăng nhiều cần ba lửa.', 'A small rise takes one flame, a big one three.'), text: q('**Độ tăng nhiệt độ**: muốn nóng thêm gấp ba lần số độ thì cần gấp ba lần nhiệt.', '**Temperature rise**: to rise three times as many degrees takes three times the heat.') },
              { svg: figStuff, alt: q('Sắt nóng nhiều, nước nóng ít, cùng lượng nhiệt.', 'Iron rises much, water little, for equal heat.'), text: q('**Chất gì**: cùng khối lượng, cùng nhiệt, sắt nóng lên nhiều hơn nước khoảng chín lần.', '**Which substance**: for equal mass and heat, iron rises about nine times as much as water.') }
          ] },
          { type: 'check', question: mc('p12hc-c1', 'predict',
            q('Mặt trời vừa lặn. Một nơi là giữa sa mạc, một nơi là bãi đảo giữa biển. Trời quang, không gió. Nơi nào lạnh đi nhanh hơn?', 'The sun has just set. One place is mid-desert, the other a small island at sea. The sky is clear and still. Which cools faster?'),
            [
              [q('Đảo, vì nước biển vốn luôn lạnh', 'The island, as the sea is always cold'), q('Nước biển ban đêm lạnh đi mấy độ so với ban ngày?', 'How many degrees does the sea drop at night?')],
              [q('Sa mạc, vì cát khô giữ được ít nhiệt', 'The desert, as dry sand holds little heat'), q('Mất cùng một lượng nhiệt thì cát tụt nhiều độ hơn nước.', 'For the same heat lost, sand drops more degrees.'), true],
              [q('Như nhau, vì cùng một mặt trời lặn', 'The same, as the same sun has set'), q('Nắng tắt như nhau. Còn thứ nằm dưới đất thì sao?', 'The sunset is the same. What about the ground?')],
              [q('Không nơi nào lạnh đi khi không có gió', 'Neither, as there is no wind'), q('Đêm lặng gió con có thấy mát hơn ban ngày không?', 'On a still night, is it cooler than by day?')]
            ],
            q('Sa mạc ngày 40 °C, đêm có khi dưới 10 °C. Đảo thì ngày đêm chênh nhau vài độ.', 'A desert may be 40 °C by day and under 10 °C at night. An island differs by just a few degrees.'),
            { svg: figC1, alt: q('Trăng trên cát và trên biển.', 'The moon over sand and over sea.') }) },
          { type: 'chain', title: q('Nhiệt dung riêng', 'Specific heat capacity'), items: [
              { svg: figDef, alt: q('Khối 1 kg, tăng 1 độ, chữ c.', 'A 1 kg block, 1 degree up, the letter c.'), text: q('**Nhiệt dung riêng c** là nhiệt cần để **1 kg** một chất nóng thêm **1 K**. Đơn vị: J/(kg·K).', '**Specific heat capacity c** is the heat that warms **1 kg** of a substance by **1 K**. Unit: J/(kg·K).') },
              { svg: figForm, alt: q('Công thức Q bằng m nhân c nhân delta T.', 'The formula Q equals m times c times delta T.'), text: q('**Q = m·c·ΔT**. Nước có c khoảng 4200, sắt khoảng 450. Lúc đang đổi thể thì không dùng công thức này.', '**Q = m·c·ΔT**. For water c is about 4200, for iron about 450. Do not use it during a change of state.') },
              { svg: figMix, alt: q('Khối nóng và ly nước lạnh cùng về một nhiệt độ.', 'A hot block and cold water reach one temperature.'), text: q('Thả vật nóng vào nước: nhiệt vật nóng **toả ra** bằng nhiệt nước **thu vào**, nếu không thất thoát.', 'Drop a hot object into water: heat **given out** equals heat **taken in**, if none escapes.') }
          ] },
          { type: 'check', question: mc('p12hc-c2', 'explain',
            q('Máy xe hơi rất nóng. Người ta cho nước chảy quanh máy để làm mát, chứ không dùng dầu ăn. Vì sao chọn nước?', 'A car engine gets very hot. Water flows round it for cooling, not cooking oil. Why choose water?'),
            [
              [q('Vì nước lúc nào cũng lạnh hơn dầu', 'Water is always colder than oil'), q('Hai chai để cùng phòng thì nhiệt độ thế nào?', 'Two bottles in one room: what temperatures?')],
              [q('Vì nước không bao giờ sôi trong máy', 'Water never boils in an engine'), q('Xe hết nước mát thì bốc khói trắng. Đó là gì?', 'A car low on water gives white clouds. Of what?')],
              [q('Vì mỗi kg nước mang đi nhiều nhiệt', 'Each kg carries off much heat'), q('Nước nhận nhiều nhiệt mà chỉ nóng lên ít.', 'It takes in a lot of heat yet warms little.'), true],
              [q('Vì nước nhẹ nên bơm đỡ tốn xăng', 'Water is lighter, so pumping is cheap'), q('Dầu nổi trên nước, vậy bên nào nhẹ hơn?', 'Oil floats on water: which is lighter?')]
            ],
            q('Xe thật dùng nước pha chất chống sôi, chống gỉ. Máy đang nóng thì tuyệt đối không mở nắp két: nước sôi phun ra gây bỏng nặng.', 'Real cars use water with additives against boiling and rust. Never open the cap on a hot engine: scalding water sprays out.'),
            { svg: figC2, alt: q('Máy nóng, két nước.', 'A hot engine and a radiator.') }) },
          { type: 'chain', title: q('Nước là quán quân giữ nhiệt', 'Water, the heat-holding champion'), items: [
              { svg: figSea, alt: q('Cát nóng nhiều, biển nóng ít dưới cùng mặt trời.', 'Sand heats a lot, sea a little, under one sun.'), text: q('Biển nóng chậm, nguội chậm, nên vùng ven biển **mát hơn vào hè** và **ấm hơn vào đông**.', 'The sea warms and cools slowly, so coasts are **cooler in summer** and **milder in winter**.') },
              { svg: figCool, alt: q('Nước mang nhiệt từ máy ra két rồi ra không khí.', 'Water carries heat from engine to radiator to air.'), text: q('Nước **chở nhiệt** rất giỏi: két xe hơi, túi chườm, ống nước nóng, và cả máu trong người con.', 'Water **carries heat** very well: car radiators, hot packs, heating pipes, and the blood in your body.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi c không đổi. Thật ra c thay đổi chút ít theo nhiệt độ, và nước đá có c chỉ bằng khoảng một nửa nước lỏng.', 'We treat c as constant. In fact it changes slightly with temperature, and ice has about half the c of liquid water.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Cùng nhiệt: sắt nóng nhiều, nước nóng ít.', 'Equal heat: iron warms much, water little.') },
        keyPoints: [
          { svg: figDef, alt: q('1 kg, 1 K.', '1 kg, 1 K.'), text: q('c: nhiệt để 1 kg chất đó nóng thêm 1 K.', 'c: heat to warm 1 kg of it by 1 K.') },
          { svg: figForm, alt: q('Công thức.', 'The formula.'), text: q('Q = m·c·ΔT; ΔT là phần tăng thêm.', 'Q = m·c·ΔT, where ΔT is the rise.') },
          { svg: figSea, alt: q('Cát và biển.', 'Sand and sea.'), text: q('c lớn: nóng chậm, nguội chậm, giữ nhiều nhiệt.', 'Large c: slow to warm and cool, stores much heat.') }
        ],
        links: [
          { lesson: 'p12-temperature', note: q('Hai vật dừng truyền nhiệt khi bằng nhiệt độ.', 'Heat stops passing once temperatures match.') },
          { lesson: 'p12-states', note: q('Đang đổi thể thì nhiệt độ đứng yên.', 'In a change of state the temperature holds.') }
        ]
      },
      practice: {
        questions: [
          mc('p12hc-p1', 'find-error',
            q('Hà ghi vở: “Nhiệt dung riêng của nước lớn, nên nước nóng lên rất nhanh.” Câu này sai ở đâu?', 'Ha writes: “Water has a large specific heat capacity, so it warms up very fast.” What is wrong?'),
            [
              [q('Nước không có nhiệt dung riêng', 'Water has no specific heat capacity'), q('Chất nào nhận nhiệt mà không nóng lên chút nào không?', 'Is there a stuff that takes heat with no rise?')],
              [q('Chỉ kim loại mới nóng lên được', 'Only metals can warm up'), q('Ly trà nóng của con làm bằng gì?', 'What is your hot tea made of?')],
              [q('Nhiệt dung riêng chỉ nói về khối lượng', 'Specific heat is just about mass'), q('1 kg sắt và 1 kg nước có cùng c không?', 'Do 1 kg of iron and of water share one c?')],
              [q('Lớn thì phải tốn nhiều nhiệt mới tăng một độ', 'Large means more heat for each degree'), q('Vậy nước nóng lên chậm, mà nguội đi cũng chậm.', 'So water warms slowly, and cools slowly too.'), true]
            ],
            q('Nhớ bằng hình ảnh: c lớn như cái bụng to, ăn nhiều mới thấy no.', 'Picture it: a large c is like a big belly that takes a lot to feel full.'),
            { svg: figP1, alt: q('Hai khối bằng nhau, chữ c.', 'Two equal blocks and the letter c.') }),
          mc('p12hc-p2', 'what-if',
            q('Nhà có hai người uống trà, nhưng con đổ đầy ấm điện, gấp đôi lượng nước cần. Chuyện gì xảy ra với thời gian đun?', 'Two people want tea, but you fill the electric kettle with twice the water needed. What happens to the boiling time?'),
            [
              [q('Không đổi, vì vẫn là ấm đó', 'No change, as it is the same kettle'), q('Mỗi giây ấm đưa ra bao nhiêu nhiệt, có tăng không?', 'Does the kettle give more heat each second?')],
              [q('Gấp bốn, vì nước dày lên hai lần', 'Four times, as the water is twice as deep'), q('Nhiệt cần tỉ lệ với khối lượng hay bình phương?', 'Does heat go with mass or its square?')],
              [q('Gấp đôi, tiền điện cũng gấp đôi', 'Double, and so is the power cost'), q('Khối lượng gấp đôi thì nhiệt cần cũng gấp đôi.', 'Twice the mass needs twice the heat.'), true],
              [q('Ngắn hơn, vì nước nhiều giữ ấm nhau', 'Shorter, as more water keeps itself warm'), q('Nồi canh to có mau sôi hơn nồi nhỏ không?', 'Does a big pot boil before a small one?')]
            ],
            q('Đun vừa đủ dùng là cách tiết kiệm điện dễ nhất trong bếp.', 'Boiling just what you need is the easiest way to save power in the kitchen.'),
            { svg: figP2, alt: q('Ấm điện và hai phần nước.', 'A kettle and two portions of water.') }),
          mc('p12hc-p3', 'explain',
            q('Khoảng 60% cơ thể người là nước. Điều này giúp gì khi con chạy chơi giữa trưa nắng?', 'About 60% of the human body is water. How does this help when you play in the noon sun?'),
            [
              [q('Nước trong người dập tắt được nắng', 'Body water puts the sunshine out'), q('Nắng có phải là lửa để dập không?', 'Is sunshine a fire to put out?')],
              [q('Nhiệt độ cơ thể tăng chậm hơn', 'Your body temperature rises more slowly'), q('Có thêm thời gian để mồ hôi kịp làm mát.', 'That buys time for sweat to cool you.'), true],
              [q('Nước làm người nhẹ nên đỡ mệt', 'Water makes you light, so less tired'), q('Uống đầy một bụng nước, con thấy nhẹ hay nặng?', 'With a belly full of water, are you lighter?')],
              [q('Nhờ vậy con không cần phải uống nước nữa', 'So you no longer need to drink any water'), q('Mồ hôi chảy ra lấy từ đâu?', 'Where does sweat come from?')]
            ],
            q('Chậm chứ không phải không tăng. Trời nắng gắt nên nghỉ trong bóng râm, uống nước đều dù chưa khát.', 'Slowly, but it still rises. On fierce days rest in the shade and drink regularly, even before you feel thirsty.'),
            { svg: figP3, alt: q('Người dưới nắng và giọt nước.', 'A person in the sun and drops of water.') }),
          {
            id: 'p12hc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nồi gang nặng 3 kg, mỗi kg cần 500 J để nóng thêm 1 °C. Nung nồi từ 30 °C lên 180 °C cần bao nhiêu kJ?', 'A 3 kg iron pot needs 500 J per kg for each 1 °C. How many kJ heat it from 30 °C to 180 °C?'),
            figure: { svg: figP4, alt: q('Nồi trên lửa, từ 30 lên 180.', 'A pot on a flame, from 30 to 180.') },
            answer: 225, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 270, feedback: q('Nồi có bắt đầu từ 0 °C không? Độ tăng là bao nhiêu?', 'Did it start at 0 °C? What is the rise?') },
              { value: 75, feedback: q('Đó là phần của một kg. Nồi nặng mấy kg?', 'That is for one kg. How heavy is the pot?') }
            ],
            wrongFeedback: q('Tìm độ tăng nhiệt độ trước, rồi mới nhân.', 'Find the rise first, then multiply.'),
            hint: q('Khối lượng × c × độ tăng.', 'Mass × c × rise.'),
            explain: q('3 × 500 × (180 − 30) = 225 000 J = 225 kJ. Nồi gang giữ nhiều nhiệt nên thả thịt lạnh vào vẫn cháy cạnh thơm.', '3 × 500 × (180 − 30) = 225,000 J = 225 kJ. Iron holds so much heat that cold meat still sears well.')
          },
          {
            id: 'p12hc-p5', type: 'order', kind: 'predict',
            prompt: q('Con muốn đo nhiệt dung riêng của nước bằng một ấm điện ghi rõ công suất. Xếp thứ tự các bước.', 'You want to measure water’s specific heat with a kettle of known power. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cân nước, đo nhiệt độ lúc đầu', 'Weigh the water, take its first temperature') },
              { text: q('Bật ấm và bấm giờ', 'Switch on and start the timer') },
              { text: q('Tắt ấm, khuấy, đọc nhiệt độ mới', 'Switch off, stir, read the new temperature') },
              { text: q('Lấy nhiệt chia khối lượng và độ tăng', 'Divide heat by mass and rise') }
            ],
            wrongFeedback: q('Thiếu số đo nào thì không tính được độ tăng?', 'Which reading do you need to know the rise?'),
            hint: q('Cân đo, đun, đọc lại, tính.', 'Weigh, heat, read again, work out.'),
            explain: q('Kết quả thường lớn hơn 4200 một chút, vì vỏ ấm và không khí cũng lấy bớt nhiệt.', 'The result is often a little above 4200, since the kettle and the air take some heat too.')
          },
          mc('p12hc-p6', 'compute',
            q('Ấm điện 2100 W đun 1 kg nước từ 25 °C tới 100 °C. Lấy c = 4200 J/(kg·K), bỏ qua hao phí. Mất bao lâu?', 'A 2100 W kettle heats 1 kg of water from 25 °C to 100 °C. Take c = 4200 J/(kg·K) and ignore losses. How long?'),
            [
              [q('150 giây', '150 seconds'), q('Mỗi giây ấm đưa cho nước 2100 J.', 'Each second it gives the water 2100 J.'), true],
              [q('200 giây', '200 seconds'), q('Nước có bắt đầu từ 0 °C không?', 'Did the water start at 0 °C?')],
              [q('50 giây', '50 seconds'), q('25 là nhiệt độ đầu hay là độ tăng?', 'Is 25 the starting value or the rise?')],
              [q('300 giây', '300 seconds'), q('Con lấy 4200 chia 2100 ra mấy?', 'What is 4200 divided by 2100?')]
            ],
            q('4200 × 75 : 2100 = 150 giây, tức 2 phút rưỡi. Ấm thật lâu hơn chút vì vỏ ấm và hơi nước lấy bớt nhiệt.', '4200 × 75 : 2100 = 150 seconds, or 2 and a half minutes. A real one takes longer, as its body and steam take some heat.'),
            { svg: figP6, alt: q('Ấm điện, từ 25 lên 100.', 'A kettle, from 25 to 100.') })
        ]
      },
      apply: {
        intro: q('Tô cháo em bé, hai cái bình, và buổi chiều cúp điện.', 'A baby’s porridge, two vessels, and an afternoon power cut.'),
        questions: [
          mc('p12hc-a1', 'real-world',
            q('Tô cháo của em bé một tuổi đã hết bốc khói, mặt cháo se lại. Mẹ nhờ con đút. Con làm gì trước?', 'The baby’s porridge has stopped steaming and a skin has formed. Mum asks you to feed the baby. What comes first?'),
            [
              [q('Khuấy từ đáy lên, thử lên cổ tay', 'Stir from the bottom, test on your wrist'), q('Cháo nhiều nước nên bên dưới còn nóng rất lâu.', 'Porridge is mostly water, so below it stays hot for long.'), true],
              [q('Đút luôn, vì hết khói là đã nguội', 'Feed at once; no steam means it is cool'), q('Khói bay từ mặt tô hay từ đáy tô?', 'Does steam come from the top or the bottom?')],
              [q('Múc ngay phần dưới đáy cho sạch hơn', 'Scoop from the bottom since it is cleaner'), q('Phần nào của tô nguội sau cùng?', 'Which part cools last?')],
              [q('Đậy nắp lại cho cháo mau nguội', 'Put a lid on so it cools sooner'), q('Đậy nắp thì nhiệt thoát nhanh hay chậm hơn?', 'Does a lid speed up or slow the heat loss?')]
            ],
            q('Trẻ nhỏ bỏng miệng rất nhanh. Đồ hâm lò vi sóng càng phải khuấy kĩ, vì có chỗ nóng chỗ nguội.', 'Small children burn their mouths fast. Stir microwaved food extra well, as it has hot and cool spots.'),
            { svg: figA1, alt: q('Tô cháo, cái muỗng, em bé.', 'A bowl of porridge, a spoon and a baby.') }),
          mc('p12hc-a2', 'connect',
            q('Con rót hai ca nước bằng nhau vào một ống hẹp và một chậu rộng. Trong ống, nước dâng cao; trong chậu, chỉ dâng một chút. Giống điều gì?', 'You pour equal jugs of water into a narrow tube and a wide basin. The tube fills high; the basin rises a little. What is this like?'),
            [
              [q('Nước đá đang tan ra', 'Ice melting away'), q('Lúc đá tan, nhiệt độ có dâng lên không?', 'While ice melts, does temperature climb?')],
              [q('Dầu nổi lên trên nước', 'Oil floating on water'), q('Ở đây có thứ gì nổi không?', 'Is anything floating here?')],
              [q('Nhiệt đi từ nóng sang lạnh', 'Heat going from hot to cold'), q('Hai bên có truyền gì cho nhau không?', 'Do the two pass anything across?')],
              [q('Sắt và nước nhận cùng nhiệt', 'Iron and water given equal heat'), q('Mực nước như nhiệt độ; bề rộng như m nhân c.', 'Water level is temperature; width is m times c.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chậu rộng nhìn là biết, còn c thì phải đo mới biết.', 'The picture breaks at one point: you can see a wide basin, but c must be measured.'),
            { svg: figA2, alt: q('Ống hẹp và chậu rộng có nước.', 'A narrow tube and a wide basin with water.') }),
          {
            id: 'p12hc-a3', type: 'open', kind: 'explain',
            prompt: q('Chiều nay khu phố cúp điện bốn tiếng. Tủ lạnh nhà con còn trống một nửa. Con làm gì từ sáng để đồ ăn giữ lạnh lâu, và vì sao?', 'Power will be off for four hours this afternoon. Your fridge is half empty. What do you do in the morning to keep food cold, and why?'),
            figure: { svg: figA3, alt: q('Tủ lạnh và điện bị cắt.', 'A fridge and a power cut.') },
            points: [
              q('Đổ nước vào chai, cho vào tủ làm lạnh trước.', 'Fill bottles with water and chill them in advance.'),
              q('Nước có nhiệt dung riêng lớn nên ấm lên rất chậm.', 'Water has a large specific heat, so it warms very slowly.'),
              q('Lúc cúp điện, hạn chế mở cửa tủ.', 'While the power is off, open the door as little as possible.')
            ],
            model: q('Sáng con đổ đầy mấy chai nước, xếp vào chỗ trống, vài chai để ngăn đá. Nước cần nhiều nhiệt mới ấm lên một độ, đá còn tốn thêm nhiệt để tan, nên trong tủ lạnh lâu. Lúc cúp điện, cả nhà không mở tủ. Thịt cá mà ấm quá hai tiếng thì con không ăn nữa.', 'In the morning I fill bottles with water and pack the empty space, some in the freezer. Water needs much heat per degree, and ice needs more to melt, so the fridge stays cold. While power is off we keep it shut. Meat or fish left warm for over two hours, I will not eat.'),
            explain: q('Tủ đầy giữ lạnh tốt hơn tủ trống, vì không khí nhẹ nên chứa rất ít nhiệt.', 'A full fridge holds its cold better than an empty one, as air is so light that it stores very little heat.')
          }
        ],
        mission: q('Lấy hai ly giống nhau, một ly đựng nước, một ly đựng gạo khô nặng bằng nước. Phơi nắng cùng chỗ 30 phút, khuấy rồi đo. Bên nào nóng hơn? Đem vào nhà, bên nào nguội trước?', 'Take two matching glasses: one with water, one with dry rice of equal weight. Leave both in the sun 30 minutes, stir and measure. Which is hotter? Bring them in: which cools first?')
      },
      review: {
        cards: [
          { id: 'p12hc-r1', front: q('Nhiệt dung riêng là gì?', 'What is specific heat capacity?'), back: q('Nhiệt cần để 1 kg chất đó nóng thêm 1 K.', 'The heat that warms 1 kg of it by 1 K.') },
          { id: 'p12hc-r2', front: q('Công thức tính nhiệt làm nóng một vật?', 'What is the formula for heat to warm an object?'), back: q('Q = m·c·ΔT.', 'Q = m·c·ΔT.') },
          { id: 'p12hc-r3', front: q('Cùng khối lượng, cùng nhiệt: c nhỏ thì sao?', 'Equal mass and heat: what does a small c do?'), back: q('Nóng lên nhiều hơn.', 'It warms up more.') },
          { id: 'p12hc-r4', front: q('Vì sao vùng ven biển mùa hè mát hơn?', 'Why are coasts cooler in summer?'), back: q('Nước biển nhận nhiều nhiệt mà nóng lên ít.', 'The sea takes in much heat but warms little.') },
          { id: 'p12hc-r5', front: q('Khi nào không được dùng Q = m·c·ΔT?', 'When can you not use Q = m·c·ΔT?'), back: q('Khi chất đang nóng chảy hay đang sôi.', 'While it is melting or boiling.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
