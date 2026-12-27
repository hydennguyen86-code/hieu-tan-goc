/* Lesson: c12-transition — Kim loại chuyển tiếp dãy thứ nhất (Hoá học 12, Chương 8, Bài 27). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-transition/colour-lab'].model, D = M.draw;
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
  function cup2(x, c) { return tile(x, 36, 54, 66, '#fff') + tile(x, 54, 54, 48, c); }
  function bottle(x, c) { return '<path d="M' + (x + 14) + ',18 H' + (x + 30) + ' V44 Q' + (x + 44) + ',52 ' + (x + 44) + ',66 V104 H' + x + ' V66 Q' + x + ',52 ' + (x + 14) + ',44 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function pills(x) { return tile(x, 40, 72, 50, '#e2e8f0') + dot(x + 20, 65, 10, '#b91c1c') + dot(x + 52, 65, 10, '#b91c1c'); }

  var figHook = card(bottle(50, '#15803d') + sep(136) + tile(166, 28, 74, 72, '#f0f9ff') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRow = card(big(56, 74, 'Sc', INK, 32) + go(90, 62, 130, 62, INK) + big(172, 74, 'Fe', INK, 32) + go(208, 62, 248, 62, INK) + big(290, 74, 'Cu', INK, 32) + big(358, 74, '3d', '#2563eb', 32), 126);
  var figHardM = card(path('M46,96 L92,50', '#a16207', 9) + tile(76, 26, 50, 28, '#94a3b8') + sep(156) + fire(208, 92, 1.7) + sep(260) + tile(292, 44, 74, 46, '#94a3b8'), 126);
  var figStates = card(big(54, 74, 'Fe²⁺', '#15803d', 27) + big(130, 74, 'Fe³⁺', '#b45309', 27) + sep(174) + big(222, 74, 'Mn²⁺', INK, 26) + go(262, 62, 290, 62, INK) + big(344, 74, 'MnO₄⁻', '#a21caf', 23), 126);

  /* learning part 2 */
  var figIons = card(cup2(24, '#38bdf8') + cup2(112, '#4ade80') + cup2(200, '#f59e0b') + cup2(300, '#c026d3'), 126);
  var figCat = card(big(58, 74, 'Fe', INK, 32) + go(88, 62, 122, 62, INK) + big(168, 74, 'NH₃', INK, 30) + sep(212) + big(252, 74, 'Ni', INK, 32) + go(280, 62, 310, 62, INK) + tile(322, 48, 54, 34, '#fde047'), 126);
  var figKMn = card(big(84, 74, 'KMnO₄', '#a21caf', 30) + sep(152) + big(204, 74, '+7', INK, 32) + go(240, 62, 290, 62, INK) + big(334, 74, '+2', INK, 32), 126);

  /* where you meet it */
  var figSteel = card(big(48, 74, 'Fe', INK, 30) + big(100, 74, 'Cr', INK, 30) + big(150, 74, 'Ni', INK, 30) + go(182, 62, 222, 62, INK) + pot(302, 74, '#cbd5e1'), 126);
  var figBlood = card(dot(48, 62, 20, '#ef4444') + dot(98, 62, 20, '#ef4444') + sep(136) + big(188, 74, 'Fe²⁺', INK, 30) + sep(240) + tile(272, 46, 96, 36, '#92400e'), 126);

  /* questions */
  var figC1 = card(big(66, 74, 'Na', INK, 34) + sep(126) + big(190, 74, 'Fe', INK, 34) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(dot(60, 34, 9, '#a21caf') + go(60, 54, 60, 96, INK) + sep(112) + cup2(150, '#ecfccb') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(big(66, 74, 'Cu²⁺', INK, 32) + sep(126) + big(190, 74, 'Zn²⁺', INK, 32) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(cup2(50, '#dcfce7') + sep(134) + sun(196, 62) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(36, 28, 78, 74, '#e2e8f0') + dot(58, 50, 8, '#64748b') + dot(90, 50, 8, '#64748b') + dot(58, 80, 8, '#64748b') + dot(90, 80, 8, '#64748b') + go(128, 62, 180, 62, INK) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(pills(36) + sep(136) + tile(176, 16, 16, 66, '#c026d3') + dot(184, 98, 7, '#a21caf') + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(pot(110, 74, '#cbd5e1') + sep(190) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(pills(30) + sep(130) + kid(180, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(52, 40) + man(122, 40) + man(192, 40) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(tile(34, 50, 86, 46, '#a21caf') + leaf(77, 40) + sep(156) + man(206, 40) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(cup2(30, '#38bdf8') + cup2(104, '#c026d3') + sep(182) + big(236, 74, 'Fe²⁺', '#15803d', 28) + big(326, 74, 'Fe³⁺', '#b45309', 28), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-transition',
    version: 1,
    minutes: 45,
    summary: q('Kim loại chuyển tiếp dãy thứ nhất cứng, nhiều số oxi hoá, ion có màu, hay làm chất xúc tác. Tất cả đều nhờ electron 3d.', 'First-row transition metals are hard, have several oxidation states, give coloured ions and often act as catalysts. It is all down to 3d electrons.'),
    terms: [q('kim loại chuyển tiếp', 'transition metal'), q('số oxi hoá', 'oxidation state'), q('chất xúc tác', 'catalyst'), q('chuẩn độ', 'titration')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 12, Bài 27: Đại cương về kim loại chuyển tiếp dãy thứ nhất', 'Grade 12 chemistry: first-row transition metals (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ITvyekImifI' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Kim loại chuyển tiếp và tính chất (tiếng Anh)', 'Transition metals and their properties'), url: 'https://www.youtube.com/watch?v=m0Uj7mSC6HU' }
    ],
    steps: {
      hook: {
        scenario: q('Tấm kính cửa sổ và cái chai đều nấu từ cát. Kính nhìn thẳng thì trong suốt, còn nhìn vào cạnh lại thấy xanh lục. Nhiều vỏ chai thì lục hẳn cả thân.', 'A window pane and a bottle are both made from sand. Look straight through the pane and it is clear; look at its edge and it is green. Many bottles are green all over.'),
        prompt: q('Màu lục ấy từ đâu ra?', 'Where does the green come from?'),
        figure: { svg: figHook, alt: q('Cái chai màu lục và tấm kính trong.', 'A green bottle and a clear pane.') },
        options: [
          { text: q('Không khí kẹt trong thuỷ tinh', 'Air trapped in the glass') },
          { text: q('Rêu mọc rất mỏng trên mặt kính', 'Very thin moss on the surface') },
          { text: q('Ion kim loại lẫn trong cát', 'Metal ions mixed in the sand') }
        ],
        answer: 2,
        reveal: q('Cát thường lẫn chút iron. Nấu chảy, ion Fe²⁺ nằm lại và nhuộm lục thuỷ tinh. Kính cửa sổ dùng cát sạch hơn nên phải nhìn qua bề ngang dài mới thấy. Muốn chai lục đậm, nhà máy cho thêm chromium. Vài phần nghìn là đủ.', 'Sand often holds a little iron. When it melts, Fe²⁺ ions stay and tint the glass green. Window glass uses cleaner sand, so you see it just through the long way. For deep green bottles, factories add chromium. A few parts in a thousand will do.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-transition/colour-lab',
        tasks: [
          { id: 'c12tm-t1', auto: true, text: q('Mở Ion này màu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Ion colours. Get 4 cases right on the first guess.') },
          { id: 'c12tm-t2', auto: true, text: q('Mở Chọn kim loại. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pick the metal. Get 4 cases right on the first guess.') },
          { id: 'c12tm-t3', auto: false, text: q('Tìm ba món trong nhà có kim loại chuyển tiếp: nồi inox, dây điện, chìa khoá. Mỗi món cần tính chất gì? Làm xong thì đánh dấu.', 'Find three things at home with transition metals: a steel pot, a wire, a key. Which property does each need? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Dãy kim loại của 3d', 'The 3d row'), items: [
              { svg: figRow, alt: q('Từ Sc tới Cu.', 'From Sc to Cu.'), text: q('**Kim loại chuyển tiếp dãy thứ nhất** đi từ **Sc** đến **Cu**. Electron lần lượt điền vào phân lớp **3d**.', '**First-row transition metals** run from **Sc** to **Cu**. Electrons fill the **3d** subshell one after another.') },
              { svg: figHardM, alt: q('Búa, lửa và khối kim loại.', 'A hammer, fire and a metal block.'), text: q('Phần lớn **cứng, nặng, khó nóng chảy**. **Cr** cứng nhất, rạch được thuỷ tinh.', 'Most are **hard, dense and hard to melt**. **Cr** is the hardest and can scratch glass.') },
              { svg: figStates, alt: q('Iron và manganese ở nhiều dạng.', 'Iron and manganese in several forms.'), text: q('Chúng có **nhiều số oxi hoá**: Fe có **+2, +3**; Mn có **+2, +4, +7**.', 'They have **several oxidation states**: Fe has **+2 and +3**; Mn has **+2, +4 and +7**.') }
          ] },
          { type: 'check', question: mc('c12tm-c1', 'explain',
            q('Sodium trong mọi hợp chất đều là Na⁺. Iron thì lúc là Fe²⁺, lúc là Fe³⁺. Vì sao iron đổi được số oxi hoá?', 'Sodium is Na⁺ in all its compounds. Iron is sometimes Fe²⁺ and sometimes Fe³⁺. Why can iron change its oxidation state?'),
            [
              [q('Vì nguyên tử iron nặng hơn sodium nên dễ vỡ ra', 'Iron atoms are heavier than sodium and break up'), q('Mất electron có làm hạt nhân vỡ không?', 'Does losing electrons break the nucleus?')],
              [q('Vì electron 4s và 3d có năng lượng gần nhau', 'Its 4s and 3d electrons are close in energy'), q('Mất hai electron 4s xong, mất thêm một electron 3d cũng không quá khó.', 'After two 4s electrons go, one more from 3d is not too hard to lose.'), true],
              [q('Vì iron có từ tính nên hút thêm electron vào', 'Iron is magnetic, so it pulls in more electrons'), q('Fe³⁺ có nhiều hay ít electron hơn nguyên tử Fe?', 'Does Fe³⁺ have more or fewer electrons than an Fe atom?')],
              [q('Vì iron bị rỉ còn sodium thì không phản ứng', 'Iron rusts, while sodium does not react at all'), q('Con nhớ lại sodium gặp nước xem.', 'Remember what sodium does in water.')]
            ],
            q('Na mất một electron là chạm tới lớp bên trong rất bền. Muốn lấy thêm phải tốn năng lượng gấp nhiều lần.', 'Once Na loses one electron, it is down to a very stable inner shell. Taking another costs many times more energy.'),
            { svg: figC1, alt: q('Sodium và iron.', 'Sodium and iron.') }) },
          { type: 'chain', title: q('Màu và việc làm', 'Colours and jobs'), items: [
              { svg: figIons, alt: q('Bốn ly nước màu.', 'Four coloured glasses.'), text: q('**Ion có màu** khi 3d còn dở dang: **Cu²⁺** lam, **Ni²⁺** lục, **Fe³⁺** vàng nâu.', '**Ions are coloured** when 3d is part-filled: **Cu²⁺** blue, **Ni²⁺** green, **Fe³⁺** yellow-brown.') },
              { svg: figCat, alt: q('Fe làm NH₃, Ni làm bơ thực vật.', 'Fe makes NH₃, Ni makes margarine.'), text: q('Nhiều chất là **chất xúc tác**: **Fe** khi làm NH₃, **Ni** khi biến dầu thành bơ thực vật.', 'Many are **catalysts**: **Fe** for making NH₃, **Ni** for turning oil into margarine.') },
              { svg: figKMn, alt: q('Mn từ +7 xuống +2.', 'Mn from +7 down to +2.'), text: q('Trong acid, **KMnO₄** oxi hoá rất mạnh: **Mn** từ **+7** xuống **+2**. Người ta dùng nó để **chuẩn độ** Fe²⁺.', 'In acid, **KMnO₄** is a strong oxidiser: **Mn** goes from **+7** to **+2**. It is used to **titrate** Fe²⁺.') }
          ] },
          { type: 'check', question: mc('c12tm-c2', 'predict',
            q('Trong ly có FeSO₄ pha acid, gần như không màu. Nhỏ vào một giọt KMnO₄ tím đậm rồi lắc. Con đoán sao?', 'A glass holds FeSO₄ in acid, almost colourless. Add one drop of deep purple KMnO₄ and swirl. What do you predict?'),
            [
              [q('Cả ly tím đậm ngay từ giọt đầu', 'The whole glass goes deep purple'), q('Fe²⁺ có để yên cho MnO₄⁻ không?', 'Will Fe²⁺ leave MnO₄⁻ alone?')],
              [q('Giọt tím chìm xuống đóng thành hạt', 'The drop sinks and turns into a bead'), q('Thuốc tím tan hay không tan trong nước?', 'Does KMnO₄ dissolve in water?')],
              [q('Màu tím biến mất trong chớp mắt', 'The purple is gone in a blink'), q('MnO₄⁻ đã thành Mn²⁺, gần như không màu.', 'MnO₄⁻ has become Mn²⁺, which is almost colourless.'), true],
              [q('Giọt tím bốc cháy trên mặt nước', 'The drop catches fire on the water'), q('Dung dịch loãng trong nước có cháy được không?', 'Can a weak solution in water burn?')]
            ],
            q('Cứ nhỏ tiếp, tới khi hết Fe²⁺ thì giọt sau giữ được màu hồng. Đó là lúc dừng: ta biết trong ly có bao nhiêu iron.', 'Keep adding: once Fe²⁺ runs out, the next drop stays pink. That is when to stop, and it tells us how much iron was there.'),
            { svg: figC2, alt: q('Giọt thuốc tím rơi vào ly.', 'A purple drop falling into a glass.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figSteel, alt: q('Fe, Cr, Ni làm nồi.', 'Fe, Cr and Ni make a pot.'), text: q('**Thép không gỉ** là Fe pha **Cr, Ni**. Dây điện là **Cu**, khớp nhân tạo là **Ti**.', '**Stainless steel** is Fe with **Cr and Ni**. Wires are **Cu**, artificial joints are **Ti**.') },
              { svg: figBlood, alt: q('Hồng cầu, Fe²⁺, miếng gan.', 'Red cells, Fe²⁺ and a slice of liver.'), text: q('**Fe²⁺** trong **hồng cầu** chở oxygen. Thịt đỏ, gan, đậu và rau xanh cho ta iron.', '**Fe²⁺** in **red blood cells** carries oxygen. Red meat, liver, beans and greens give us iron.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói màu là do electron 3d. Màu tím của MnO₄⁻ thì khác: ánh sáng đẩy electron từ oxygen sang manganese.', 'This lesson says colour comes from 3d electrons. The purple of MnO₄⁻ is different: light pushes electrons from oxygen to manganese.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ion có màu và iron hai số oxi hoá.', 'Coloured ions and iron in two states.') },
        keyPoints: [
          { svg: figStates, alt: q('Nhiều số oxi hoá.', 'Several states.'), text: q('Kim loại chuyển tiếp có nhiều số oxi hoá.', 'Transition metals have several oxidation states.') },
          { svg: figIons, alt: q('Ion có màu.', 'Coloured ions.'), text: q('Ion có 3d dở dang thường có màu.', 'Ions with a part-filled 3d are often coloured.') },
          { svg: figCat, alt: q('Chất xúc tác.', 'Catalysts.'), text: q('Fe, Ni và nhiều chất khác làm chất xúc tác.', 'Fe, Ni and many others act as catalysts.') }
        ],
        links: [
          { lesson: 'c12-metals', note: q('Kim loại nào cũng cho electron, nhóm này cho được nhiều mức.', 'All metals give electrons; these can give different numbers.') },
          { lesson: 'c12-corrosion', note: q('Fe rỉ, còn Cr tạo lớp oxide bảo vệ thép.', 'Fe rusts, while Cr forms an oxide film that guards steel.') }
        ]
      },
      practice: {
        questions: [
          mc('c12tm-p1', 'find-error',
            q('Một bạn viết: “Zn đứng ngay sau Cu. Cu²⁺ có màu xanh, vậy Zn²⁺ cũng phải có màu.” Bạn nhầm ở đâu?', 'A classmate writes: “Zn comes right after Cu. Cu²⁺ is blue, so Zn²⁺ must be coloured too.” Where is the slip?'),
            [
              [q('Zn thật ra đứng trước Cu trong bảng', 'Zn in fact comes before Cu in the table'), q('Số hiệu của Zn là 30, của Cu là 29. Ai đứng trước?', 'Zn is number 30 and Cu is 29. Which is first?')],
              [q('Cu²⁺ thật ra là ion không có màu', 'Cu²⁺ in fact has no colour at all'), q('Con nhớ màu nước khi hoà CuSO₄ không?', 'Remember the colour of CuSO₄ in water?')],
              [q('Zn không thể tạo thành ion Zn²⁺', 'Zn can never form the ion Zn²⁺'), q('Vỏ pin kẽm mòn đi thì zinc thành gì?', 'When a zinc battery case wears away, what does it become?')],
              [q('Zn²⁺ có 3d đầy nên không màu', 'Zn²⁺ has a full 3d, so no colour'), q('Màu cần phân lớp 3d còn chỗ trống.', 'Colour needs a 3d subshell with some space left.'), true]
            ],
            q('Cu²⁺ có chín electron 3d, còn một chỗ trống. Zn²⁺ đủ mười nên hấp thụ ánh sáng nhìn thấy theo kiểu đó không được.', 'Cu²⁺ has nine 3d electrons and one space. Zn²⁺ has all ten, so it cannot absorb visible light in that way.'),
            { svg: figP1, alt: q('Hai ion đứng cạnh nhau.', 'Two neighbouring ions.') }),
          mc('c12tm-p2', 'what-if',
            q('Pha FeSO₄ vào nước: ly nước lục rất nhạt. Để ly mở nắp ngoài không khí vài ngày. Màu nước đổi ra sao?', 'Dissolve FeSO₄ in water: it is a very pale green. Leave the glass open to the air for some days. How does the colour change?'),
            [
              [q('Ngả xanh lam', 'It turns blue'), q('Màu lam trong trò chơi là của ion kim loại nào?', 'Which metal’s ion was blue in the game?')],
              [q('Ngả màu tím', 'It turns purple'), q('Ly này có manganese không?', 'Is there any manganese in here?')],
              [q('Ngả vàng nâu', 'It turns yellow-brown'), q('O₂ lấy thêm một electron, Fe²⁺ thành Fe³⁺.', 'O₂ takes one more electron: Fe²⁺ becomes Fe³⁺.'), true],
              [q('Lục đậm dần', 'It turns deep green'), q('Có thêm Fe²⁺ vào ly không?', 'Is any more Fe²⁺ going in?')]
            ],
            q('Nước giếng nhiều iron cũng vậy: mới bơm thì trong, để một lúc hoá vàng và lắng cặn nâu.', 'Well water rich in iron does the same: clear when pumped, then yellow, with brown sediment.'),
            { svg: figP2, alt: q('Ly nước để ngoài trời.', 'A glass left in the open.') }),
          mc('c12tm-p3', 'explain',
            q('Nhà máy phân đạm cho N₂ và H₂ đi qua lớp hạt iron nóng để thành NH₃. Nhiều năm mới phải thay iron. Vì sao iron không hết?', 'A fertiliser plant passes N₂ and H₂ over hot iron grains to make NH₃. The iron lasts for years. Why is it not used up?'),
            [
              [q('Vì công nhân đổ thêm hạt iron mới vào mỗi ngày', 'Workers pour in new iron grains every day'), q('Đề nói bao lâu mới phải thay iron?', 'How long does the question say the iron lasts?')],
              [q('Vì iron giúp phản ứng nhanh hơn rồi trở lại như cũ', 'Iron speeds up the reaction, then is iron again'), q('N₂ và H₂ bám lên mặt iron, thành NH₃ rồi rời đi.', 'N₂ and H₂ settle on the iron, become NH₃ and leave.'), true],
              [q('Vì iron ở đó lạnh nên chẳng làm gì trong lò cả', 'The iron there is cold and does nothing at all'), q('Nếu nó chẳng làm gì thì người ta bỏ vào để làm chi?', 'If it did nothing, why would they put it in?')],
              [q('Vì NH₃ sinh ra lại biến ngược thành các hạt iron', 'The NH₃ that forms turns back into iron grains'), q('NH₃ có chứa nguyên tố Fe không?', 'Does NH₃ contain any Fe?')]
            ],
            q('Phân đạm nuôi cây lương thực cho hàng tỉ người. Phần lớn NH₃ trên thế giới ra đời trên mặt hạt iron như vậy.', 'Nitrogen fertiliser grows food for billions of people. Most of the world’s NH₃ is born on iron grains like these.'),
            { svg: figP3, alt: q('Lớp hạt iron trong lò.', 'Iron grains in a reactor.') }),
          {
            id: 'c12tm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hoà một viên thuốc sắt trong acid. Chuẩn độ hết 15 mL KMnO₄ 0,02 M. Mỗi MnO₄⁻ phản ứng với 5 Fe²⁺. Viên thuốc có bao nhiêu mg Fe (M = 56)?', 'Dissolve an iron tablet in acid. It takes 15 mL of 0.02 M KMnO₄. Each MnO₄⁻ reacts with 5 Fe²⁺. How many mg of Fe (M = 56) are in it?'),
            figure: { svg: figP4, alt: q('Viên thuốc và ống nhỏ giọt.', 'Tablets and a dropping tube.') },
            answer: 84, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 16.8, feedback: q('Một MnO₄⁻ phản ứng với mấy Fe²⁺?', 'How many Fe²⁺ does one MnO₄⁻ react with?') },
              { value: 1.5, feedback: q('Đó là số mmol Fe. Đề hỏi khối lượng.', 'That is mmol of Fe. The question asks for mass.') }
            ],
            wrongFeedback: q('mL nhân mol/L thì ra mmol.', 'mL times mol/L gives mmol.'),
            hint: q('Tìm mmol MnO₄⁻ trước, rồi mmol Fe²⁺.', 'Find mmol of MnO₄⁻ first, then mmol of Fe²⁺.'),
            explain: q('MnO₄⁻: 15 × 0,02 = 0,3 mmol. Fe²⁺: 0,3 × 5 = 1,5 mmol. Fe: 1,5 × 56 = 84 mg.', 'MnO₄⁻: 15 × 0.02 = 0.3 mmol. Fe²⁺: 0.3 × 5 = 1.5 mmol. Fe: 1.5 × 56 = 84 mg.')
          },
          {
            id: 'c12tm-p5', type: 'order', kind: 'predict',
            prompt: q('Trong phòng thí nghiệm, đo iron trong viên thuốc bằng KMnO₄. Xếp các bước.', 'In the lab, measure the iron in a tablet with KMnO₄. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nghiền viên thuốc, hoà trong acid loãng', 'Crush the tablet and dissolve it in weak acid') },
              { text: q('Lọc bỏ phần không tan, giữ dung dịch', 'Filter off what is left and keep the solution') },
              { text: q('Nhỏ dần KMnO₄, vừa nhỏ vừa lắc', 'Add KMnO₄ drop by drop while swirling') },
              { text: q('Thấy hồng nhạt không mất thì dừng, đọc vạch', 'Stop when a pale pink stays, and read the scale') }
            ],
            wrongFeedback: q('Còn bã thuốc trong ly thì có dễ thấy màu hồng không?', 'With bits still in the glass, is a pale pink easy to see?'),
            hint: q('Hoà, lọc, nhỏ, dừng.', 'Dissolve, filter, drip, stop.'),
            explain: q('Không cần chất chỉ thị, vì KMnO₄ tự báo bằng màu của mình. Acid dùng ở đây là H₂SO₄ loãng, chỉ làm cùng thầy cô, có kính và găng tay.', 'No indicator is needed, because KMnO₄ signals with its own colour. The acid here is dilute H₂SO₄: just with a teacher, wearing goggles and gloves.')
          },
          mc('c12tm-p6', 'compute',
            q('Một cái nồi thép không gỉ nặng 1,5 kg, trong đó 18% là chromium. Nồi có bao nhiêu chromium?', 'A stainless steel pot weighs 1.5 kg, and 18% of it is chromium. How much chromium is in it?'),
            [
              [q('270 g', '270 g'), q('1,5 kg = 1 500 g. Lấy 1 500 × 0,18.', '1.5 kg = 1 500 g. Then 1 500 × 0.18.'), true],
              [q('27 g', '27 g'), q('Con thử tính 10% của 1 500 g trước.', 'Try 10% of 1 500 g first.')],
              [q('180 g', '180 g'), q('Đó là 18% của 1 kg. Nồi nặng bao nhiêu?', 'That is 18% of 1 kg. How heavy is the pot?')],
              [q('1 230 g', '1 230 g'), q('Đó là phần còn lại, không phải chromium.', 'That is the rest, not the chromium.')]
            ],
            q('Chromium tạo lớp oxide mỏng trong suốt phủ mặt nồi. Nồi bị xước thì lớp ấy tự mọc lại.', 'Chromium forms a thin clear oxide film over the pot. If the pot is scratched, the film grows back.'),
            { svg: figP6, alt: q('Cái nồi thép không gỉ.', 'A stainless steel pot.') })
        ]
      },
      apply: {
        intro: q('Vỉ thuốc sắt, cô chủ nhiệm, và chậu rau của bà.', 'Iron tablets, a class teacher, and Grandma’s vegetables.'),
        questions: [
          mc('c12tm-a1', 'real-world',
            q('Em con bốc cả vỉ thuốc sắt của mẹ ăn vì tưởng kẹo. Em vẫn chạy chơi bình thường. Con làm gì?', 'Your little sibling ate a whole pack of Mum’s iron tablets, thinking they were sweets. They are still playing as usual. What do you do?'),
            [
              [q('Báo người lớn ngay, gọi 115, mang vỉ thuốc tới bệnh viện', 'Tell an adult at once, call 115, take the pack to hospital'), q('Lúc đầu trông khoẻ vẫn có thể đang ngộ độc.', 'A child may look well at first and still be poisoned.'), true],
              [q('Cho em uống thật nhiều sữa rồi để ý tới tối xem sao', 'Give them lots of milk and keep an eye on them till night'), q('Chờ tới tối thì thuốc đã đi tới đâu trong người?', 'By night, how far will the tablets have gone?')],
              [q('Móc họng cho em nôn ra hết rồi cho đi ngủ sớm', 'Put a finger down the throat, then an early bedtime'), q('Em bị sặc lúc nôn thì sao? Ngủ rồi ai theo dõi?', 'What if they choke? Who watches them asleep?')],
              [q('Không sao, thuốc sắt bổ máu nên ăn nhiều càng tốt', 'It is fine: iron is good for blood, so more is better'), q('Chất cơ thể cần thì bao nhiêu cũng được sao?', 'If the body needs something, is any amount fine?')]
            ],
            q('Quá nhiều iron làm hỏng ruột và gan. Có khi em đau bụng, nôn, đỡ vài tiếng rồi nặng trở lại. Thuốc phải cất trên cao, có khoá.', 'Too much iron harms the gut and liver. A child may vomit, seem better for some hours, then get worse. Keep medicines high up and locked.'),
            { svg: figA1, alt: q('Vỉ thuốc và em nhỏ.', 'A pack of tablets and a small child.') }),
          mc('c12tm-a2', 'connect',
            q('Cô chủ nhiệm giới thiệu hai bạn mới làm quen nhau. Hai bạn chơi thân, còn cô lại đi giới thiệu cặp khác. Giống ý nào trong bài?', 'A teacher introduces two new pupils. They become friends, and the teacher goes on to introduce another pair. Which idea here is like that?'),
            [
              [q('Ion có màu nhờ electron 3d', 'Ions are coloured by 3d electrons'), q('Trong ví dụ có gì liên quan tới màu không?', 'Is anything in the example about colour?')],
              [q('Chromium giữ thép khỏi rỉ', 'Chromium keeps steel from rusting'), q('Cô giáo có che chở cho hai bạn khỏi thứ gì không?', 'Does the teacher shield the two from anything?')],
              [q('Fe²⁺ để lâu thành Fe³⁺', 'Fe²⁺ becomes Fe³⁺ over time'), q('Cô giáo có biến thành người khác không?', 'Does the teacher turn into someone else?')],
              [q('Iron xúc tác cho N₂ và H₂', 'Iron is a catalyst for N₂ and H₂'), q('Giúp hai bên gặp nhau, xong lại rảnh để giúp tiếp.', 'It helps the two meet, then is free to help again.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: không có cô thì hai bạn có thể vẫn không quen. Còn N₂ và H₂ vẫn phản ứng được, chỉ là chậm vô cùng.', 'The picture breaks at one point: without the teacher the two may never meet, while N₂ and H₂ can still react, just terribly slowly.'),
            { svg: figA2, alt: q('Ba người đứng cạnh nhau.', 'Three people side by side.') }),
          {
            id: 'c12tm-a3', type: 'open', kind: 'explain',
            prompt: q('Bà ngoại ngâm rau bằng thuốc tím pha thật đậm: “Càng tím càng sạch thuốc sâu.” Con nói với bà thế nào?', 'Grandma soaks vegetables in very strong KMnO₄: “The more purple, the more pesticide it removes.” What do you tell her?'),
            figure: { svg: figA3, alt: q('Chậu nước tím và bà.', 'A purple basin and Grandma.') },
            points: [
              q('Thuốc tím oxi hoá mạnh, pha đậm có thể làm bỏng da, miệng.', 'KMnO₄ oxidises strongly; a strong mix can burn skin and mouth.'),
              q('Pha loãng có thể diệt bớt vi khuẩn, không chắc hết thuốc sâu.', 'A weak mix may kill some germs, but may not clear pesticide.'),
              q('Rửa kĩ dưới vòi nước chảy, củ quả thì gọt vỏ.', 'Wash well under running water, and peel fruit and roots.')
            ],
            model: q('Bà ơi, thuốc tím là chất oxi hoá mạnh, pha đậm thế này dễ bỏng tay, sót lại trên rau thì hại miệng, hại bụng. Pha loãng có thể diệt bớt vi khuẩn, chứ không chắc sạch hết thuốc sâu. Bà đổ đi, để con rửa từng lá dưới vòi nước chảy. Củ quả thì mình gọt vỏ nha bà.', 'Grandma, KMnO₄ is a strong oxidiser. This strong, it can burn your hands, and what stays on the leaves can hurt our mouths and tummies. A weak mix may kill some germs but may not clear all the pesticide. Let me wash each leaf under the tap, and we can peel the roots.'),
            explain: q('Hạt thuốc tím khô không được để gần giấy, cồn hay glycerol, vì có thể tự bốc cháy.', 'Keep dry KMnO₄ crystals away from paper, alcohol and glycerol: they can catch fire by themselves.')
          }
        ],
        mission: q('Nhỏ oxy già 3% lên một lát khoai tây sống và một lát đã luộc. Lát nào sủi bọt? Enzyme trong khoai có iron, làm chất xúc tác.', 'Drip 3% hydrogen peroxide on a raw potato slice and a boiled one. Which fizzes? An enzyme in potato contains iron and acts as a catalyst.')
      },
      review: {
        cards: [
          { id: 'c12tm-r1', front: q('Dãy thứ nhất gồm từ đâu tới đâu?', 'Where does the first row start and end?'), back: q('Từ Sc đến Cu.', 'From Sc to Cu.') },
          { id: 'c12tm-r2', front: q('Vì sao Fe có nhiều số oxi hoá?', 'Why does Fe have several states?'), back: q('Electron 3d và 4s có năng lượng gần nhau.', '3d and 4s electrons are close in energy.') },
          { id: 'c12tm-r3', front: q('Cu²⁺ và Fe³⁺ có màu gì?', 'What colours are Cu²⁺ and Fe³⁺?'), back: q('Xanh lam và vàng nâu.', 'Blue and yellow-brown.') },
          { id: 'c12tm-r4', front: q('Chuẩn độ Fe²⁺ bằng KMnO₄, dừng khi nào?', 'Titrating Fe²⁺ with KMnO₄: when do you stop?'), back: q('Khi màu hồng nhạt không mất nữa.', 'When a pale pink no longer fades.') },
          { id: 'c12tm-r5', front: q('Vì sao thép không gỉ ít rỉ?', 'Why does stainless steel resist rust?'), back: q('Cr tạo lớp oxide mỏng che mặt thép.', 'Cr forms a thin oxide film over the steel.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
