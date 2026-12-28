/* Lesson: p10-dynamics — Cách giải bài toán động lực học (Vật lí 10, Bài 20). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-dynamics/train-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fdba74', GN = '#16a34a', RD = '#dc2626', SL = '#d6d3d1', DB = '#1d4ed8';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (c || OR) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function car(x, c) { return box(x, 58, 34, 28, c) + dot(x + 9, 92, 6, '#475569') + dot(x + 25, 92, 6, '#475569'); }
  function link(x, w, c) { return path('M' + x + ',74 H' + (x + w), c || INK, 5); }
  function loco(x) { return box(x, 58, 44, 28, '#f87171') + box(x + 4, 38, 18, 20, '#f87171') + box(x + 31, 44, 8, 14, '#475569') + dot(x + 11, 92, 7, '#475569') + dot(x + 33, 92, 7, '#475569'); }
  function hill(x, w, h, c) { return '<path d="M' + x + ',102 H' + (x + w) + ' L' + x + ',' + (102 - h) + ' Z" fill="' + (c || SL) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  /* a box lying on a slope that falls to the right: (x, y) is the middle of its base */
  function tilt(x, y, a, k, c) { var s = Math.sin(a), o = Math.cos(a), p = [[-14 * k, 0], [14 * k, 0], [14 * k, -20 * k], [-14 * k, -20 * k]].map(function (q) { return (Math.round((x + q[0] * o - q[1] * s) * 10) / 10) + ',' + (Math.round((y + q[0] * s + q[1] * o) * 10) / 10); }); return '<path d="M' + p.join(' L') + ' Z" fill="' + (c || OR) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function arr(x1, y1, x2, y2, c) { var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), u = (x2 - x1) / L, v = (y2 - y1) / L, r = function (n) { return Math.round(n * 10) / 10; }; return path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + r(x2 - 9 * u + 6 * v) + ',' + r(y2 - 9 * v - 6 * u) + ' L' + x2 + ',' + y2 + ' L' + r(x2 - 9 * u - 6 * v) + ',' + r(y2 - 9 * v + 6 * u), c, 5); }
  function slopeBox(x, w, h, k, c) { var a = Math.atan2(h, w), t = 0.45; return hill(x, w, h, c) + tilt(x + w * t, 102 - h * (1 - t), a, k); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(car(42, BL) + link(76, 10) + car(86, BL) + link(120, 10) + car(130, BL) + link(164, 10) + loco(174) + sep(236) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figForces = card(box(66, 50, 40, 30) + path('M42,82 H142', INK, 4) + arr(108, 65, 140, 65, GN) + arr(64, 72, 42, 72, RD) + arr(86, 66, 86, 104, DB) + arr(86, 50, 86, 22, '#7c3aed') + sep(160) + tick(196, 62), 126);
  var figAxis = card(slopeBox(44, 118, 62, 0.8) + arr(118, 58, 160, 80, GN) + sep(182) + path('M206,40 L262,70 M240,34 L222,68', INK, 5) + sep(282) + tick(314, 62), 126);
  var figLaw = card(big(58, 80, 'F', GN, 46) + big(102, 80, '=', INK, 40) + big(178, 80, 'm×a', DB, 40) + sep(232) + tick(268, 62), 126);

  /* learning part 2 */
  var figSplit = centred(slopeBox(44, 132, 66, 0.8) + sep(192) + arr(224, 26, 224, 100, DB) + arr(224, 26, 254, 41, GN) + arr(254, 41, 224, 100, '#7c3aed'), 51);
  var figSteep = card(slopeBox(42, 100, 26, 0.7) + arr(96, 72, 118, 78, GN) + sep(158) + slopeBox(174, 72, 74, 0.7) + arr(216, 52, 248, 86, GN) + sep(262) + tick(296, 62), 126);
  var figChain = card(car(42, BL) + link(76, 12) + car(88, BL) + link(122, 26, RD) + sep(136 + 26) + arr(178, 72, 206, 72, GN) + arr(178, 48, 206, 48, GN) + sep(222) + tick(256, 62), 126);

  /* where you meet it */
  var figRamp = card(slopeBox(42, 150, 26, 0.7) + sep(206) + '<circle cx="246" cy="82" r="19" fill="none" stroke="' + INK + '" stroke-width="5"/>' + path('M232,34 V66 H258 L266,88', DB, 6) + dot(234, 26, 9, '#fcd9b6') + sep(282) + tick(314, 62), 126);
  var figRoad = card('<path d="M76,24 L118,98 H34 Z" fill="#fde047" stroke="' + RD + '" stroke-width="5" stroke-linejoin="round"/>' + big(77, 90, '%', INK, 24) + sep(136) + hill(152, 100, 40) + sep(266) + tick(300, 62), 126);

  /* questions */
  var figC1 = card(slopeBox(44, 130, 66, 0.9) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(slopeBox(44, 76, 62, 0.6) + sep(134) + slopeBox(150, 76, 62, 1) + sep(242) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(slopeBox(44, 130, 66, 0.8) + arr(116, 62, 156, 82, RD) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(car(42, OR) + link(76, 10) + car(86, OR) + go(122, 72, 146, 72, GN) + sep(160) + car(176, BL) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(box(50, 60, 44, 42) + arr(134, 34, 98, 58, RD) + sep(150) + box(168, 60, 44, 42) + arr(214, 58, 248, 34, GN) + sep(262) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(car(44, OR) + link(78, 12) + car(90, OR) + go(126, 72, 160, 72, GN) + sep(180) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(box(78, 58, 48, 34) + path('M42,95 H190', '#78350f', 6) + arr(130, 74, 178, 74, GN) + arr(74, 82, 48, 82, RD) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(box(42, 50, 40, 52, '#94a3b8') + '<path d="M82,50 L128,102" fill="none" stroke="#92400e" stroke-width="8"/>' + sep(144) + box(164, 30, 30, 72, '#e0f2fe') + path('M164,56 H194', INK, 3) + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(box(44, 46, 46, 30, '#86efac') + go(98, 60, 122, 60, INK) + box(132, 32, 30, 24, '#86efac') + box(132, 68, 30, 24, '#fde047') + sep(182) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(hill(42, 150, 50) + box(70, 38, 48, 26, '#93c5fd') + dot(82, 68, 7, '#475569') + dot(106, 76, 7, '#475569') + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(box(52, 50, 36, 28) + arr(90, 64, 122, 64, GN) + arr(50, 70, 36, 70, RD) + sep(136) + big(196, 80, 'm×a', DB, 38) + sep(252) + tick(286, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-dynamics',
    version: 1,
    minutes: 45,
    summary: q('Giải bài động lực học theo bốn bước: chọn vật, vẽ mọi lực, chọn trục, viết tổng lực bằng m × a. Vật nối nhau bằng dây căng có cùng gia tốc.', 'Solve dynamics in four steps: choose the object, draw all forces, choose axes, write total force = m × a. Objects on taut ropes share one acceleration.'),
    terms: [q('hợp lực', 'net force'), q('mặt phẳng nghiêng', 'inclined plane'), q('hệ vật', 'system of objects'), q('lực căng dây', 'tension')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Vật lí 10, Bài 20: Cách giải các bài toán động lực học', 'Grade 10 physics: solving dynamics problems (Vietnamese)'), url: 'https://www.youtube.com/watch?v=I6oVyzM130k' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Vẽ lực: lực căng, ma sát, mặt phẳng nghiêng (tiếng Anh)', 'Free Body Diagrams: Tension, Friction, Inclined Planes'), url: 'https://www.youtube.com/watch?v=52R61aSWHg0' }
    ],
    steps: {
      hook: {
        scenario: q('Đầu tàu kéo ba toa hàng nặng bằng nhau rời ga, chạy nhanh dần. Giữa đầu tàu và các toa có ba cái móc nối giống hệt nhau.', 'An engine pulls three equally heavy wagons out of the station, faster and faster. Three identical couplings join them.'),
        prompt: q('Móc nào phải chịu lực lớn nhất?', 'Which coupling bears the most?'),
        figure: { svg: figHook, alt: q('Đầu tàu đỏ và ba toa xanh.', 'A red engine and three blue wagons.') },
        options: [
          { text: q('Móc sát đầu tàu', 'The one next to the engine') },
          { text: q('Móc ở toa cuối cùng', 'The one at the last wagon') },
          { text: q('Ba móc chịu như nhau', 'All three bear the same') }
        ],
        answer: 2,
        reveal: q('Cả đoàn có cùng gia tốc. Móc cuối chỉ phải kéo một toa. Móc giữa kéo hai toa. Móc sát đầu tàu kéo cả ba, nên căng nhất, gấp ba lần móc cuối. Muốn thấy điều đó, con chỉ cần chọn đúng vật: với mỗi móc, xét phần tàu ở phía sau nó.', 'The whole train shares one acceleration. The last coupling has one wagon to pull, the middle one two, and the one next to the engine all three, so it is tightest, three times the last. To see it, just choose the right object: for each coupling, take the part of the train behind it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-dynamics/train-lab',
        tasks: [
          { id: 'p10dy-t1', auto: true, text: q('Mở Đoàn nào nhanh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which train is quicker. Get 4 cases right on the first guess.') },
          { id: 'p10dy-t2', auto: true, text: q('Mở Trượt ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it slides. Get 4 cases right on the first guess.') },
          { id: 'p10dy-t3', auto: false, text: q('Kê một đầu quyển sách bìa cứng, đặt cục tẩy lên. Nâng dần tới khi tẩy trượt. Thử lại với đồng xu. Làm xong thì đánh dấu.', 'Prop up one end of a hardback book with an eraser on it. Raise it until the eraser slides. Try a coin. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba việc trước khi tính', 'Three jobs before any sums'), items: [
              { svg: figForces, alt: q('Thùng với bốn mũi tên lực.', 'A box with four force arrows.'), text: q('Chọn **một vật**, vẽ **mọi lực** lên nó: trọng lực, lực đỡ, lực kéo, ma sát. Lực nào cũng phải có **vật gây ra**.', 'Choose **one object** and draw **every force** on it: gravity, support, pull, friction. Each force needs a **cause**.') },
              { svg: figAxis, alt: q('Thùng trên dốc và hai trục nghiêng.', 'A box on a slope with two tilted axes.'), text: q('Đặt một trục **dọc theo hướng chuyển động**, trục kia **vuông góc**.', 'Lay one axis **along the motion**, the other **at right angles**.') },
              { svg: figLaw, alt: q('F bằng m nhân a.', 'F equals m times a.'), text: q('Dọc theo hướng chạy: **tổng lực = m × a**. Phương vuông góc: các lực **bù nhau**.', 'Along the motion: **total force = m × a**. Across it: the forces **cancel**.') }
          ] },
          { type: 'check', question: mc('p10dy-c1', 'explain',
            q('Thùng trượt trên dốc. Người giải chọn một trục nằm dọc theo mặt dốc, chứ không nằm ngang. Vì sao làm vậy?', 'A box slides on a slope. The solver lays one axis along the slope, not level. Why do that?'),
            [
              [q('Vì trục nằm ngang bị cấm dùng cho mọi bài về dốc', 'Level axes are forbidden in any problem with slopes'), q('Chọn trục khác thì kết quả có sai đi không?', 'Would other axes give a wrong result?')],
              [q('Vì thùng chỉ chạy theo hướng ấy, phương kia đứng yên', 'The box moves just that way and stays still across it'), q('Một phương có gia tốc, phương kia bằng không.', 'One direction has acceleration; the other has none.'), true],
              [q('Vì như thế trọng lực sẽ quay theo và song song với dốc', 'Gravity then turns and becomes parallel to the slope'), q('Trái Đất kéo thùng theo hướng nào?', 'Which way does the Earth pull the box?')],
              [q('Vì vẽ trục nghiêng trông đẹp hơn nên thầy cho điểm', 'A tilted axis looks nicer, so teachers give more marks'), q('Chọn trục là để đẹp hay để tính gọn?', 'Is an axis for looks, or to make the sums short?')]
            ],
            q('Chọn trục nào cũng ra cùng đáp số. Chọn khéo thì chỉ phải tách một lực thay vì hai, ba lực.', 'Any axes lead to the same answer. A good choice means splitting just one force instead of two or three.'),
            { svg: figC1, alt: q('Cái thùng trên dốc.', 'A box on a slope.') }) },
          { type: 'chain', title: q('Hai loại bài hay gặp', 'Two common kinds'), items: [
              { svg: figSplit, alt: q('Trọng lực tách thành hai mũi tên.', 'Gravity split in two arrows.'), text: q('Trên dốc, **trọng lực tách làm hai phần**: một phần **kéo xuống dốc**, một phần **ép vào dốc**.', 'On a slope **gravity splits in two**: one part **pulls downhill**, one **presses on the slope**.') },
              { svg: figSteep, alt: q('Dốc thoải kéo yếu, dốc đứng kéo mạnh.', 'A gentle slope pulls weakly, a steep one hard.'), text: q('Dốc càng đứng, phần kéo xuống **càng lớn**, phần ép càng nhỏ nên ma sát **càng yếu**.', 'The steeper the slope, the **larger** the downhill part and the **weaker** the friction.') },
              { svg: figChain, alt: q('Hai toa nối nhau, hai mũi tên bằng nhau.', 'Two linked wagons and two equal arrows.'), text: q('Vật nối nhau bằng dây căng có **cùng gia tốc**: xét **cả hệ** để tìm a, rồi xét **từng vật** tìm lực căng.', 'Objects on a taut rope **share one acceleration**: use **the whole** for a, then **one object** for the tension.') }
          ] },
          { type: 'check', question: mc('p10dy-c2', 'predict',
            q('Dốc trơn nhẵn. Thả cùng lúc một thùng rỗng và một thùng đầy sách từ cùng một độ cao. Thùng nào xuống tới chân dốc trước?', 'The slope is perfectly smooth. An empty box and one full of books are let go together from the same height. Which reaches the bottom first?'),
            [
              [q('Thùng sách, vì bị kéo mạnh hơn', 'The full one, as it is pulled harder'), q('Nặng gấp đôi thì có khó tăng tốc gấp đôi không?', 'Twice the mass: is it twice as hard to speed up?')],
              [q('Thùng rỗng, vì nhẹ nên chạy nhanh', 'The empty one, as light things are quick'), q('Nhẹ hơn thì trọng lực kéo nó mạnh hay yếu?', 'Does gravity pull a lighter box more, or less?')],
              [q('Hai thùng tới cùng một lúc', 'Both of them arrive together'), q('Lực kéo và khối lượng tăng cùng nhau, chia ra bằng nhau.', 'Pull and mass grow together, so the ratio is the same.'), true],
              [q('Không thùng nào chịu trượt', 'Neither of them will slide'), q('Dốc trơn thì có gì giữ chúng lại?', 'On a smooth slope, what would hold them?')]
            ],
            q('Giống như khi rơi tự do, vật nặng nhẹ rơi như nhau. Dốc chỉ làm chuyện ấy chậm lại cho dễ nhìn.', 'It is like free fall, where heavy and light drop alike. A slope just slows it down so you can see.'),
            { svg: figC2, alt: q('Hai thùng nhỏ và to trên hai dốc giống nhau.', 'A small and a large box on equal slopes.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figRamp, alt: q('Dốc thoải và chiếc xe lăn.', 'A gentle ramp and a wheelchair.'), text: q('Lối cho **xe lăn** phải thật **thoải**: cứ cao thêm 1 m thì dài chừng 12 m, để một người tự đẩy được.', 'A **wheelchair** ramp must be **gentle**: about 12 m long for each 1 m of rise, so one person can manage it.') },
              { svg: figRoad, alt: q('Biển báo dốc và con dốc.', 'A slope sign and a hill.'), text: q('Biển **dốc 10%** nghĩa là đi ngang 100 m thì **xuống 10 m**. Xe phải về **số thấp**.', 'A **10% slope** sign means **10 m down** for every 100 m across. Shift to a **low gear**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây dây rất nhẹ, không giãn, và vật không lăn. Bánh xe lăn trên dốc thì tính khác một chút.', 'Here ropes are very light and do not stretch, and nothing rolls. A wheel rolling down needs a slightly different sum.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Thùng với hai mũi tên và F bằng m nhân a.', 'A box with two arrows, and m times a.') },
        keyPoints: [
          { svg: figForces, alt: q('Vẽ đủ lực.', 'All the forces.'), text: q('Không thiếu, không thêm lực ma.', 'None missing, no ghost forces.') },
          { svg: figSplit, alt: q('Tách trọng lực.', 'Split gravity.'), text: q('Một phần kéo xuống, một phần ép vào dốc.', 'One part pulls down, one presses in.') },
          { svg: figChain, alt: q('Cùng gia tốc.', 'One acceleration.'), text: q('Dây căng thì cả đoàn như một vật.', 'On taut ropes the line acts as one.') }
        ],
        links: [
          { lesson: 'p10-newton-laws', note: q('Bài này là định luật 2 Newton đem ra dùng thật.', 'This is Newton’s second law put to work.') },
          { lesson: 'p10-friction', note: q('Ma sát đổi theo lực ép, nên phải tính phần ép trước.', 'Friction depends on the pressing force, so find that first.') },
          { lesson: 'p10-weight-tension', note: q('Lực căng của dây nối chính là lực kéo vật phía sau.', 'The tension in the rope is what pulls the object behind.') }
        ]
      },
      practice: {
        questions: [
          mc('p10dy-p1', 'find-error',
            q('Một bạn vẽ các lực lên thùng đang trượt xuống dốc, rồi thêm một “lực trượt” kéo nó xuống. Bạn nhầm ở đâu?', 'A classmate draws the forces on a box sliding down a slope, then adds a “sliding force” pulling it down. Where is the slip?'),
            [
              [q('Thùng trượt được nên không có lực nào', 'It slides, so there are no forces on it'), q('Trái Đất có thôi kéo thùng khi nó trượt không?', 'Does the Earth stop pulling when it slides?')],
              [q('Lực trượt phải vẽ hướng lên mới đúng', 'The sliding force should point upwards'), q('Vật nào gây ra lực ấy?', 'Which object would cause that force?')],
              [q('Phải vẽ thêm hai lực trượt cho đủ đôi', 'Two sliding forces are needed to make a pair'), q('Mỗi lực phải do một vật gây ra. Đó là vật nào?', 'Each force comes from some object. Which one?')],
              [q('Không vật nào gây ra lực trượt cả', 'No object causes any sliding force'), q('Đó chỉ là một phần của trọng lực, đã vẽ rồi.', 'It is just a part of gravity, already drawn.'), true]
            ],
            q('Mẹo kiểm tra: với mỗi mũi tên, hỏi “ai kéo, ai đẩy?”. Không trả lời được thì xoá mũi tên ấy.', 'A test: for every arrow ask “who pulls, who pushes?” If you cannot answer, rub it out.'),
            { svg: figP1, alt: q('Thùng trên dốc có thêm mũi tên đỏ.', 'A box on a slope with an extra red arrow.') }),
          mc('p10dy-p2', 'what-if',
            q('Con kéo hai thùng buộc nối nhau trên băng trơn. Nếu buộc thêm một thùng nữa ở cuối mà vẫn kéo mạnh như cũ thì sao?', 'You pull two boxes tied in line on smooth ice. What if a third is tied on at the end and you pull just as hard?'),
            [
              [q('Cả đoàn tăng tốc nhanh hơn trước', 'The whole line speeds up faster'), q('Thêm hàng thì xe dễ tăng tốc hơn hay khó hơn?', 'Is a loaded cart easier or harder to speed up?')],
              [q('Chỉ thùng cuối chậm, hai thùng đầu như cũ', 'Just the last is slow; the others are as before'), q('Dây nối căng, thùng cuối tụt lại được không?', 'With taut ropes, can the last one lag behind?')],
              [q('Cả đoàn tăng tốc chậm hơn trước', 'The whole line speeds up more slowly'), q('Cùng lực ấy phải chia cho nhiều khối lượng hơn.', 'The same pull is shared by more mass.'), true],
              [q('Đoàn đứng yên vì băng quá trơn', 'The line stays still on such slippery ice'), q('Không ma sát thì lực nhỏ có làm vật nhúc nhích không?', 'With no friction, can a small pull move it?')]
            ],
            q('Dây nối căng thì mọi thùng có cùng gia tốc. Vì vậy có thể coi cả đoàn là một vật duy nhất.', 'With taut ropes all the boxes share one acceleration, so the whole line can be treated as one object.'),
            { svg: figP2, alt: q('Hai thùng nối nhau, thêm thùng thứ ba.', 'Two boxes in line and a third to add.') }),
          mc('p10dy-p3', 'explain',
            q('Đẩy cái tủ chếch xuống sàn thấy nặng hơn hẳn so với buộc dây kéo chếch lên, dù dùng cùng một lực. Vì sao?', 'Pushing a cupboard at a slant downwards feels far harder than pulling it with a rope at a slant upwards, with the same force. Why?'),
            [
              [q('Vì sợi dây tự sinh thêm lực kéo giúp mình một tay', 'The rope makes extra force of its own to lend a hand'), q('Dây buông lỏng có tự kéo tủ đi không?', 'Does a loose rope pull the cupboard by itself?')],
              [q('Vì đẩy chếch xuống ép tủ vào sàn, ma sát tăng thêm', 'Pushing down presses it to the floor and adds friction'), q('Kéo chếch lên thì nhấc bớt, ma sát giảm.', 'Pulling up lifts it a little and cuts friction.'), true],
              [q('Vì khi bị đẩy, khối lượng của tủ tăng lên rất nhiều', 'When pushed, the mass of the cupboard goes up a lot'), q('Trong tủ có thêm thứ gì khi con đẩy không?', 'Does anything get added inside it as you push?')],
              [q('Vì tay người chỉ kéo được chứ không đẩy được vật nặng', 'Human arms can pull heavy things but never push them'), q('Con đã từng đẩy cánh cửa nặng chưa?', 'Have you ever pushed a heavy door?')]
            ],
            q('Khi giải bài, phải tách lực kéo thành hai phần: phần nằm ngang làm vật chạy, phần thẳng đứng làm đổi áp lực.', 'In a problem, split the pull in two: the level part moves the object, the upright part changes the pressing force.'),
            { svg: figP3, alt: q('Đẩy chếch xuống và kéo chếch lên.', 'A slanting push down and a slanting pull up.') }),
          {
            id: 'p10dy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hai thùng 4 kg và 5 kg buộc nối nhau trên sàn trơn, bị kéo bằng lực 63 N. Gia tốc của cả hai là bao nhiêu?', 'Two boxes, 4 kg and 5 kg, are tied together on a smooth floor and pulled with 63 N. What is their acceleration?'),
            figure: { svg: figP4, alt: q('Hai thùng nối nhau và mũi tên kéo.', 'Two boxes in line and a pulling arrow.') },
            answer: 7, tolerance: 0, unit: q('m/s²', 'm/s²'),
            commonErrors: [
              { value: 567, feedback: q('Con đang nhân. Muốn tìm gia tốc thì lực làm gì với khối lượng?', 'You multiplied. To find acceleration, what is done with force and mass?') },
              { value: 54, feedback: q('Con lấy lực trừ khối lượng. Hai thứ khác đơn vị có trừ được không?', 'You took mass from force. Can different units be subtracted?') }
            ],
            wrongFeedback: q('Coi hai thùng là một vật. Vật ấy nặng bao nhiêu?', 'Treat the two as one object. What is its mass?'),
            hint: q('63 chia cho (4 + 5).', '63 divided by (4 + 5).'),
            explain: q('63 : 9 = 7 (m/s²). Dây giữa hai thùng chỉ phải kéo thùng phía sau, nên căng ít hơn 63 N.', '63 : 9 = 7 (m/s²). The rope between them has just the rear box to pull, so its tension is under 63 N.')
          },
          {
            id: 'p10dy-p5', type: 'order', kind: 'predict',
            prompt: q('Gặp một bài về lực và chuyển động, con làm theo thứ tự nào?', 'You meet a problem on forces and motion. In what order do you work?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chọn vật cần xét', 'Choose the object to study') },
              { text: q('Vẽ mọi lực lên vật ấy', 'Draw every force on that object') },
              { text: q('Chọn trục, tách lực theo trục', 'Choose axes and split the forces') },
              { text: q('Viết tổng lực bằng m × a rồi giải', 'Write total force = m × a and solve') }
            ],
            wrongFeedback: q('Chưa vẽ lực thì lấy gì để tách theo trục?', 'With no forces drawn, what is there to split?'),
            hint: q('Vật, lực, trục, phương trình.', 'Object, forces, axes, equation.'),
            explain: q('Phần lớn lỗi sai nằm ở bước vẽ lực: thiếu ma sát, hoặc thêm một lực không ai gây ra.', 'Most mistakes come at the drawing step: friction is missing, or a force nobody causes is added.')
          },
          mc('p10dy-p6', 'compute',
            q('Thùng 20 kg đang đứng yên, bị kéo ngang 110 N, ma sát 30 N. Sau 7 giây nó chạy nhanh bao nhiêu m/s?', 'A 20 kg box at rest is pulled level with 110 N against 30 N of friction. How fast is it going after 7 seconds, in m/s?'),
            [
              [q('28', '28'), q('(110 − 30) : 20 = 4, rồi 4 × 7 = 28.', '(110 − 30) : 20 = 4, then 4 × 7 = 28.'), true],
              [q('38,5', '38.5'), q('Lực kéo có được dùng hết để tăng tốc không?', 'Does all of the pull go into speeding up?')],
              [q('4', '4'), q('Đó là gia tốc. Sau bảy giây thì vận tốc là bao nhiêu?', 'That is the acceleration. What is the speed after seven seconds?')],
              [q('49', '49'), q('Ma sát giúp thùng chạy hay cản nó lại?', 'Does friction help the box or hold it back?')]
            ],
            q('Bài nào cũng đi hai chặng: từ lực ra gia tốc, rồi từ gia tốc ra vận tốc hay quãng đường.', 'Every such problem has two legs: from force to acceleration, then from acceleration to speed or distance.'),
            { svg: figP6, alt: q('Thùng bị kéo, ma sát cản lại.', 'A box pulled, with friction against it.') })
        ]
      },
      apply: {
        intro: q('Tủ lạnh trên tấm ván, tiền lương của mẹ, và xe tải thả dốc.', 'A fridge on a plank, Mum’s pay, and a truck going downhill.'),
        questions: [
          mc('p10dy-a1', 'real-world',
            q('Hai người đẩy tủ lạnh lên thùng xe bằng tấm ván ngắn, dốc đứng. Tủ cứ tụt xuống. Con khuyên họ thế nào?', 'Two people push a fridge up to a truck bed on a short, steep plank. It keeps slipping back. What do you advise?'),
            [
              [q('Đổi ván dài cho thoải, buộc dây giữ, đừng ai đứng phía dưới', 'Use a longer, gentler plank, hold it by strap, nobody below it'), q('Dốc thoải thì phần trọng lực kéo xuống nhỏ đi.', 'On a gentle slope less of gravity pulls it down.'), true],
              [q('Bôi xà phòng lên ván cho trơn rồi cả hai cùng đẩy thật mạnh', 'Soap the plank to make it slippery, then both push very hard'), q('Trơn thì lúc nghỉ tay, tủ ở yên hay tụt?', 'If slippery, does it stay when you rest, or slide?')],
              [q('Một người đứng ngay dưới tủ, lấy lưng đỡ cho nó khỏi tụt', 'One stands right below and props the fridge with their back'), q('Tủ tụt thì người đứng dưới sẽ ra sao?', 'If it slips, what happens to the one below?')],
              [q('Cưa ván ngắn thêm nữa, đường càng ngắn thì càng đỡ mệt', 'Saw the plank even shorter, as a shorter way is less tiring'), q('Ván ngắn hơn thì dốc đứng hơn hay thoải hơn?', 'Is a shorter plank steeper or gentler?')]
            ],
            q('Ván dài thì đẩy nhẹ hơn nhưng phải đi xa hơn. Công việc không bớt đi, chỉ chia nhỏ ra.', 'A longer plank needs a lighter push over a longer way. The work is not less, just spread out.'),
            { svg: figA1, alt: q('Thùng xe, tấm ván dốc và tủ lạnh.', 'A truck bed, a steep plank and a fridge.') }),
          mc('p10dy-a2', 'connect',
            q('Mẹ tách tiền lương thành hai phần, tiền ăn và tiền để dành, rồi tính từng phần cho dễ. Giống ý nào trong bài?', 'Mum splits her pay in two, food money and savings, and handles each apart. Which idea here is that like?'),
            [
              [q('Coi cả đoàn là một vật', 'Treat the line as one object'), q('Ở đây là gộp lại hay tách ra?', 'Is this joining, or splitting?')],
              [q('Xoá lực không ai gây ra', 'Rub out a force nobody causes'), q('Có thứ gì bị xoá đi không?', 'Is anything being removed?')],
              [q('Nặng nhẹ trượt như nhau', 'Heavy and light slide alike'), q('Mẹ có đang so sánh hai vật không?', 'Is Mum comparing two objects?')],
              [q('Tách trọng lực theo hai trục', 'Split gravity along two axes'), q('Một thứ thay bằng hai phần, mỗi phần một việc.', 'One thing becomes two parts, each with its own job.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai phần tiền cộng thẳng lại, còn hai phần của lực phải ghép theo hình chữ nhật.', 'The picture breaks at one point: money adds straight up, while parts of a force combine as sides of a rectangle.'),
            { svg: figA2, alt: q('Một tờ tiền tách thành hai phần.', 'A banknote split in two.') }),
          {
            id: 'p10dy-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn nói: “Xe tải nặng gấp trăm lần xe đạp, nên thả dốc thì xe tải lao nhanh gấp trăm lần.” Con giải thích sao?', 'A friend says: “A truck is a hundred times heavier than a bicycle, so rolling downhill it goes a hundred times faster.” How do you explain?'),
            figure: { svg: figA3, alt: q('Chiếc xe trên con dốc.', 'A vehicle on a slope.') },
            points: [
              q('Trọng lực kéo xe tải mạnh gấp trăm lần, đúng.', 'Gravity does pull the truck a hundred times harder.'),
              q('Nhưng nó cũng khó tăng tốc gấp trăm lần.', 'But it is a hundred times harder to speed up.'),
              q('Khác nhau là do lực cản và phanh.', 'Differences come from drag and brakes.')
            ],
            model: q('Con nói xe tải bị kéo mạnh gấp trăm lần, nhưng nặng gấp trăm lần nên cũng khó tăng tốc gấp trăm lần. Chia ra, gia tốc hai xe gần như nhau. Ngoài đời xe tải thường nhanh hơn chút, vì gió cản nó ít hơn so với sức nặng. Điều nguy hiểm là hãm nó lại cần lực lớn hơn nhiều.', 'I would say the truck is pulled a hundred times harder, but with a hundred times the mass it is as much harder to speed up. Divide, and both have nearly the same acceleration. In real life the truck is often a bit quicker, as air drag is small next to its weight. The danger is that stopping it takes a far larger force.'),
            explain: q('Vì thế đường đèo có lối cứu nạn đổ đầy sỏi cho xe mất phanh. Gặp xe tải xuống dốc, con hãy tránh thật xa.', 'That is why mountain roads have gravel escape lanes for trucks with failed brakes. Keep well away from a truck coming downhill.')
          }
        ],
        mission: q('Hôm nay để ý một con dốc: lối xuống hầm xe, cầu vượt, lối xe lăn. Vì sao người ta làm nó dài như thế?', 'Watch for a slope today: a car park ramp, a flyover, a wheelchair ramp. Why was it made that long?')
      },
      review: {
        cards: [
          { id: 'p10dy-r1', front: q('Bốn bước giải bài động lực học?', 'Four steps in dynamics?'), back: q('Chọn vật, vẽ lực, chọn trục, viết F = ma.', 'Object, forces, axes, F = ma.') },
          { id: 'p10dy-r2', front: q('Trên dốc, trọng lực tách ra sao?', 'How does gravity split on a slope?'), back: q('Một phần kéo xuống dốc, một phần ép vào dốc.', 'One part pulls downhill, one presses in.') },
          { id: 'p10dy-r3', front: q('Vật nối bằng dây căng có gì chung?', 'What do objects on a taut rope share?'), back: q('Cùng gia tốc.', 'The same acceleration.') },
          { id: 'p10dy-r4', front: q('Dốc trơn: nặng hay nhẹ xuống trước?', 'Smooth slope: heavy or light first?'), back: q('Cùng lúc.', 'Together.') },
          { id: 'p10dy-r5', front: q('Làm sao biết một lực là lực ma?', 'How do you spot a ghost force?'), back: q('Không tìm được vật nào gây ra nó.', 'No object can be found that causes it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
