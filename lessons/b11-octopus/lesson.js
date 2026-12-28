/* Lesson: b11-octopus — Bạch tuộc đổi màu: túi sắc tố, nơron vận động, cơ (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-octopus/skin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', BR = '#92400e', SK = '#fef3c7', OC = '#c2410c';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function octo(x, y, c) { return path('M' + (x - 12) + ',' + (y + 8) + ' Q' + (x - 30) + ',' + (y + 14) + ' ' + (x - 26) + ',' + (y + 28) + ' M' + (x - 5) + ',' + (y + 10) + ' Q' + (x - 14) + ',' + (y + 24) + ' ' + (x - 8) + ',' + (y + 32) + ' M' + (x + 5) + ',' + (y + 10) + ' Q' + (x + 14) + ',' + (y + 24) + ' ' + (x + 8) + ',' + (y + 32) + ' M' + (x + 12) + ',' + (y + 8) + ' Q' + (x + 30) + ',' + (y + 14) + ' ' + (x + 26) + ',' + (y + 28), c || OC, 7) + '<path d="M' + (x - 18) + ',' + (y + 6) + ' Q' + (x - 26) + ',' + (y - 32) + ' ' + x + ',' + (y - 32) + ' Q' + (x + 26) + ',' + (y - 32) + ' ' + (x + 18) + ',' + (y + 6) + ' Q' + x + ',' + (y + 16) + ' ' + (x - 18) + ',' + (y + 6) + ' Z" fill="' + (c || OC) + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x - 8, y - 2, 4, '#fff') + ball(x + 8, y - 2, 4, '#fff'); }
  function rays(x, y, a, b) { return path('M' + x + ',' + (y - a) + ' V' + (y - b) + ' M' + x + ',' + (y + a) + ' V' + (y + b) + ' M' + (x - a) + ',' + y + ' H' + (x - b) + ' M' + (x + a) + ',' + y + ' H' + (x + b), RD, 5); }
  function rock(x, y) { return '<path d="M' + (x - 40) + ',' + (y + 30) + ' Q' + (x - 34) + ',' + (y - 16) + ' ' + (x - 6) + ',' + (y - 18) + ' Q' + (x + 30) + ',' + (y - 26) + ' ' + (x + 42) + ',' + (y + 30) + ' Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rock(102, 62) + ball(92, 64, 5, '#fff') + ball(112, 64, 5, '#fff') + sep(166) + ques(283, 84), 126);

  /* learning part 1 */
  var figSac = centred(rect(58, 36, 86, 56, SK, 6) + ball(76, 52, 5, '#facc15') + ball(98, 50, 5, RD) + ball(124, 54, 5, BR) + ball(84, 76, 5, BR) + ball(108, 76, 5, '#facc15') + ball(130, 76, 5, RD), 99);
  var figPull = centred(ball(100, 64, 17, BR) + rays(100, 64, 20, 34), 100);
  var figRelax = centred(ball(100, 64, 5, BR) + rays(100, 64, 9, 34), 100);

  /* learning part 2 */
  var figNerve = centred(ball(72, 62, 15, '#fbcfe8') + path('M88,62 H122', '#ca8a04', 5) + ball(138, 62, 10, BR), 98);
  var figEye = centred('<path d="M58,62 Q82,38 106,62 Q82,86 58,62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(82, 62, 8, INK) + rect(120, 46, 32, 32, '#d6d3d1', 3) + ball(130, 56, 3, INK) + ball(142, 68, 3, INK), 95);
  var figMirror = centred(path('M62,72 H142 M62,82 H142 M62,92 H142', '#0ea5e9', 4) + path('M74,30 L98,64 L122,30 M113,34 L122,30 L124,40', BL, 4), 98);

  /* learning part 3 */
  var figHide = centred('<path d="M58,92 L68,66 L78,84 L90,54 L102,82 L114,58 L126,84 L136,66 L146,92 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + ball(94, 78, 3.5, '#fff') + ball(110, 78, 3.5, '#fff'), 98);
  var figWarn = centred(octo(98, 60, '#fde68a') + path('M94,38 Q98,32 102,38 Q98,44 94,38 Z', BL, 3), 102);

  /* questions */
  var figC1 = card(octo(94, 60, '#d6d3d1') + sep(150) + ques(275, 84), 126);
  var figC2 = card('<path d="M58,86 Q58,56 80,56 Q102,56 102,86 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + ball(70, 54, 6, '#fff') + ball(90, 54, 6, '#fff') + octo(140, 60) + sep(184) + ques(292, 84), 126);
  var figP1 = card(rock(102, 62).replace('#a8a29e', '#ef4444') + sep(166) + ques(283, 84), 126);
  var figP2 = card(octo(94, 60) + path('M118,30 L142,54 M142,30 L118,54', RD, 5) + sep(160) + ques(280, 84), 126);
  var figP3 = card(octo(88, 60) + path('M126,62 H150 M142,54 L150,62 L142,70', GY, 5) + sep(170) + ques(285, 84), 126);
  var figP4 = card(ball(68, 64, 4, BR) + path('M82,64 H104 M96,56 L104,64 L96,72', INK, 4) + ball(134, 64, 22, BR) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(68, 64, 12, '#fbcfe8') + path('M82,64 H142 M133,55 L142,64 L133,73', '#ca8a04', 5) + sep(164) + ques(282, 84), 126);
  var figA1 = card('<path d="M56,76 Q100,100 146,76 Q142,94 100,95 Q60,94 56,76 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + ball(100, 52, 12, '#fde68a') + path('M97,49 Q100,45 103,49 Q100,54 97,49 Z', BL, 3) + sep(166) + ques(283, 84), 126);
  var figA2 = card(rect(58, 36, 84, 56, INK, 4) + ball(74, 52, 5, RD) + ball(92, 52, 5, '#facc15') + ball(110, 52, 5, RD) + ball(128, 52, 5, '#facc15') + ball(74, 76, 5, '#facc15') + ball(92, 76, 5, RD) + ball(110, 76, 5, '#facc15') + ball(128, 76, 5, RD) + sep(164) + ques(282, 84), 126);
  var figA3 = card('<ellipse cx="100" cy="82" rx="44" ry="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M78,78 Q84,54 98,64 Q112,74 120,50', OC, 8) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(ball(100, 64, 17, BR) + rays(100, 64, 20, 34), 100);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-octopus',
    version: 1,
    minutes: 45,
    summary: q('Da bạch tuộc có vô số túi màu. Não gửi xung thần kinh tới cơ quanh túi; cơ kéo túi thành đĩa rộng, nên da đổi màu chưa tới một giây.', 'Octopus skin has countless colour sacs. The brain sends impulses to muscles round them; they pull the sacs into discs, so colour changes in under a second.'),
    terms: [q('túi sắc tố', 'chromatophore'), q('nơron vận động', 'motor neuron'), q('nguỵ trang', 'camouflage'), q('tế bào phản quang', 'iridophore')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chạy & Kể', verified: '2026-12-27', title: q('Vì sao bạch tuộc có thể đổi màu?', 'Why can an octopus change colour? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=V-HwlR5HHhk' },
      { kind: 'video', lang: 'en', source: 'One World', verified: '2026-12-27', title: q('Bạch tuộc đổi màu bằng cách nào? (tiếng Anh)', 'How do octopuses change colour?'), url: 'https://www.youtube.com/watch?v=5bPY0MLayOQ' }
    ],
    steps: {
      hook: {
        scenario: q('Người thợ lặn bơi ngang một tảng đá. Bỗng tảng đá trắng bệch, mở hai con mắt rồi phóng đi. Tất cả chưa tới một giây.', 'A diver swims past a rock. Suddenly the rock turns white, opens two eyes and shoots away. It all takes less than a second.'),
        prompt: q('Con bạch tuộc đổi màu bằng gì?', 'What does the octopus change colour with?'),
        figure: { svg: figHook, alt: q('Tảng đá có mắt.', 'A rock with eyes.') },
        options: [
          { text: q('Lột lớp da cũ ra', 'It sheds its old skin') },
          { text: q('Phun mực nhuộm lên mình', 'It dyes itself with ink') },
          { text: q('Cơ kéo giãn các túi màu', 'Muscles stretch sacs of colour') }
        ],
        answer: 2,
        reveal: q('Trong da có vô số túi màu nhỏ xíu. Não ra lệnh qua dây thần kinh, cơ quanh túi kéo nó thành đĩa rộng, màu hiện ra. Cơ dãn thì túi thu lại, da nhợt đi.', 'Its skin holds countless tiny sacs of colour. The brain sends orders by nerve; muscles pull each sac into a wide disc and the colour shows. When they relax, the sacs shrink and the skin fades.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-octopus/skin-lab',
        tasks: [
          { id: 'b11oc-t1', auto: true, text: q('Mở Túi màu ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the sacs do. Get 4 cases right on the first guess.') },
          { id: 'b11oc-t2', auto: true, text: q('Mở Mang màu để làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the colour is for. Get 4 cases right on the first guess.') },
          { id: 'b11oc-t3', auto: false, text: q('Ra sân, tìm ba con vật có màu giống chỗ nó đậu: sâu, bướm, châu chấu, thằn lằn. Mất bao lâu con mới thấy? Kể rồi đánh dấu.', 'Go outside and find three creatures that match where they sit: a caterpillar, moth, grasshopper, lizard. How long did each take to spot? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Túi màu có dây kéo', 'Sacs with pull strings'), items: [
              { svg: figSac, alt: q('Các chấm màu trong da.', 'Coloured dots in skin.'), text: q('Trong da có vô số **túi sắc tố**: vàng, đỏ, nâu. Mỗi túi bé hơn **đầu kim**.', 'The skin holds countless **pigment sacs**: yellow, red, brown. Each is smaller than a **pinhead**.') },
              { svg: figPull, alt: q('Cơ kéo túi rộng ra.', 'Muscles pulling a sac wide.'), text: q('Quanh túi có các **sợi cơ** xoè như nan hoa. Cơ **co**, túi bị kéo thành **đĩa rộng**, màu hiện rõ.', '**Muscle fibres** spread round it like spokes. They **contract**, pull the sac into a **wide disc**, and the colour shows.') },
              { svg: figRelax, alt: q('Túi thu về chấm nhỏ.', 'The sac back to a small dot.'), text: q('Cơ **dãn**, vỏ túi **đàn hồi** nên thu về **chấm nhỏ**. Mắt gần như không thấy màu nữa.', 'The muscles **relax**, the **elastic** sac shrinks to a **tiny dot**, and the colour almost vanishes.') }
          ] },
          { type: 'check', question: mc('b11oc-c1', 'predict',
            q('Con bạch tuộc vừa chết. Không còn lệnh nào từ não, các cơ dãn hết. Da nó thường ra màu gì?', 'An octopus has just died. No more orders come from its brain, and its muscles go slack. What usually happens to its colour?'),
            [
              [q('Đen kịt', 'It turns pitch black'), q('Muốn sậm thì cơ phải co hay dãn?', 'To go dark, must the muscles pull or relax?')],
              [q('Nhợt đi, vì các túi thu về chấm nhỏ', 'It fades, as the sacs draw back to small dots'), q('Không ai kéo thì túi tự thu lại.', 'With nothing pulling, they spring back.'), true],
              [q('Loé đủ màu mãi mãi', 'It flashes every colour for ever'), q('Lệnh từ đâu tới nữa?', 'Where would the orders come from?')],
              [q('Trong suốt như thuỷ tinh, vì khi chết thì mọi hạt màu trong da liền tan vào nước biển và trôi đi mất', 'Clear as glass, because at death all the pigment in the skin dissolves into the sea at once and drifts away'), q('Bạch tuộc ngoài chợ có trong suốt không?', 'Is the octopus at the market see-through?')]
            ],
            q('Có lúc da còn nhấp nháy một hồi, vì vài dây thần kinh trong da chưa ngưng hẳn.', 'The skin may flicker for a while, as some nerves in it have not quite stopped.'),
            { svg: figC1, alt: q('Con bạch tuộc nhợt nhạt.', 'A pale octopus.') }) },
          { type: 'chain', title: q('Não vẽ lên da', 'The brain draws on skin'), items: [
              { svg: figNerve, alt: q('Dây thần kinh tới túi màu.', 'A nerve reaching a sac.'), text: q('**Nơron vận động** từ **não** chạy tới tận các cơ này. Lệnh tới bằng **xung thần kinh**.', '**Motor neurons** run from the **brain** to these very muscles. Orders come as **nerve impulses**.') },
              { svg: figEye, alt: q('Mắt nhìn nền đá.', 'An eye looking at a stone.'), text: q('**Mắt** nhìn nền chung quanh, **não** chọn mẫu: trơn, lốm đốm hay vằn. Da đổi **chưa tới một giây**.', 'The **eyes** scan the background and the **brain** picks a pattern: plain, spotted or striped. Skin changes in **under a second**.') },
              { svg: figMirror, alt: q('Ánh sáng dội lên từ lớp mỏng.', 'Light bouncing off thin layers.'), text: q('Dưới các túi có **tế bào phản quang**. Lớp mỏng trong đó cho **giao thoa** ánh sáng, tạo màu **xanh ánh kim**.', 'Beneath lie **reflecting cells**. Thin layers in them make light **interfere**, giving **shiny blue**.') }
          ] },
          { type: 'check', question: mc('b11oc-c2', 'explain',
            q('Ếch cây đổi từ xanh sang nâu mất nhiều phút tới cả giờ. Bạch tuộc chưa tới một giây. Vì sao chênh nhau vậy?', 'A tree frog takes many minutes, even an hour, to go from green to brown. An octopus takes under a second. Why the gap?'),
            [
              [q('Bạch tuộc sống dưới nước', 'The octopus lives in water'), q('Cá bơn cũng ở dưới nước, có nhanh vậy không?', 'Flatfish live in water too. Are they that fast?')],
              [q('Ếch lười hơn', 'The frog is lazier'), q('Con ếch có tự quyết định tốc độ không?', 'Does a frog choose its speed?')],
              [q('Ếch chờ hormone theo máu, bạch tuộc dùng xung thần kinh', 'The frog waits for hormones in blood; the octopus uses nerve impulses'), q('Dây thần kinh tới thẳng nơi cần.', 'Nerves go straight to the spot.'), true],
              [q('Vì da ếch dày hơn da bạch tuộc cả trăm lần nên màu phải thấm từ từ ra ngoài giống như trà ngấm nước', 'Because frog skin is a hundred times thicker, so its colour has to seep out slowly just as tea seeps into water'), q('Da ếch dày hay rất mỏng?', 'Is frog skin thick or very thin?')]
            ],
            q('Cơ thể con cũng có hai kiểu tin này: rụt tay khỏi ly nóng là thần kinh, cao lớn lên là hormone.', 'You use both kinds: pulling your hand off a hot cup is nerves, growing tall is hormones.'),
            { svg: figC2, alt: q('Con ếch và con bạch tuộc.', 'A frog and an octopus.') }) },
          { type: 'chain', title: q('Màu để làm gì', 'What colour is for'), items: [
              { svg: figHide, alt: q('Bạch tuộc nổi gai như đá.', 'An octopus spiky as rock.'), text: q('Để **nguỵ trang**: vừa trốn kẻ thù vừa rình mồi. Da còn **dựng gai** cho giống san hô, đá.', 'For **camouflage**: to dodge enemies and stalk prey. Skin even **raises spikes** to look like coral or rock.') },
              { svg: figWarn, alt: q('Bạch tuộc có vòng xanh.', 'An octopus with a blue ring.'), text: q('Để **nói chuyện**: bạch tuộc đốm xanh loé vòng xanh để **cảnh báo**. Nó có **nọc độc** chết người.', 'For **signals**: the blue-ringed octopus flashes its rings as a **warning**. Its **venom** can kill.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gọi là “túi”. Thật ra mỗi túi là một cơ quan nhỏ, gồm tế bào sắc tố, sợi cơ và đầu dây thần kinh.', 'We call it a “sac”. Each is really a tiny organ with a pigment cell, muscle fibres and nerve endings.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lệnh đi bằng thần kinh hay bằng máu, và cơ nào nhận lệnh?', 'Ask: does the order go by nerve or by blood, and which muscle gets it?') },
        keyPoints: [
          { svg: figPull, alt: q('Cơ kéo túi.', 'Muscles pull sacs.'), text: q('Cơ co kéo túi màu rộng ra, da sẫm lại.', 'Muscles contract, sacs widen, skin darkens.') },
          { svg: figNerve, alt: q('Lệnh từ não.', 'Orders from the brain.'), text: q('Não ra lệnh bằng xung thần kinh nên rất nhanh.', 'The brain uses nerve impulses, so it is fast.') },
          { svg: figHide, alt: q('Trốn và báo.', 'Hide and signal.'), text: q('Đổi màu để trốn, để rình và để cảnh báo.', 'Colour is for hiding, stalking and warning.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết xung thần kinh chạy dọc sợi trục. Bạch tuộc dùng xung ấy để vẽ lên da.', 'You know impulses run along axons. The octopus uses them to draw on its skin.') },
          { lesson: 'b11-muscle', note: q('Con đã biết cơ co thì ngắn lại. Ở đây cơ ngắn lại nên túi màu bị kéo rộng ra.', 'You know muscles shorten as they contract. Here that shortening pulls the sac wide.') }
        ]
      },
      practice: {
        questions: [
          mc('b11oc-p1', 'find-error',
            q('Bạn nói: “Bạch tuộc thấy đá màu đỏ nên tô mình màu đỏ, y như hoạ sĩ nhìn rồi pha màu.” Nhầm ở đâu?', 'A friend says, “An octopus sees a red rock and paints itself red, like an artist matching colours.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Muốn pha đúng màu thì mắt phải phân biệt được gì?', 'To match a colour, what must an eye tell apart?')],
              [q('Nó tô màu bằng mực phun', 'It paints with its ink'), q('Mực phun ra để tô hay để trốn?', 'Is ink for painting or for escaping?')],
              [q('Bạch tuộc không có mắt, nó phải dùng tám cái tua sờ khắp tảng đá rồi đoán màu theo độ nóng lạnh', 'An octopus has no eyes and must feel the whole rock with its arms, guessing colours by how warm it is'), q('Con có thấy mắt bạch tuộc bao giờ chưa?', 'Have you ever seen an octopus’s eyes?')],
              [q('Mắt nó có lẽ chỉ có một loại tế bào cảm sáng, khó phân biệt màu', 'Its eyes seem to have just one kind of light sensor, so hues are hard to tell apart'), q('Nó dựa nhiều vào độ sáng và hoa văn.', 'It relies a lot on brightness and pattern.'), true]
            ],
            q('Vậy sao nó vẫn khớp màu giỏi thế? Các nhà khoa học còn đang tìm. Có người nghĩ da nó cũng cảm được ánh sáng.', 'Then how does it match so well? Scientists are still working on it. Some think its skin can sense light too.'),
            { svg: figP1, alt: q('Tảng đá đỏ.', 'A red rock.') }),
          mc('b11oc-p2', 'what-if',
            q('Ở một con mực, dây thần kinh tới da nửa thân bên trái bị đứt. Khi nó hoảng sợ và sẫm màu, nửa bên trái ra sao?', 'In one squid the nerve to the left half of its skin is cut. When it is startled and darkens, what does the left half do?'),
            [
              [q('Sẫm hơn bên phải', 'Goes darker than the right'), q('Lệnh có tới được bên trái không?', 'Can the order reach the left?')],
              [q('Sẫm y như bên phải', 'Darkens just like the right'), q('Nếu vậy dây thần kinh để làm gì?', 'Then what is the nerve for?')],
              [q('Vẫn nhợt, vì cơ ở đó không nhận được lệnh', 'Stays pale, as muscles there get no order'), q('Cơ không co thì túi không mở.', 'No pull, no spread.'), true],
              [q('Biến thành nửa con bạch tuộc, vì mất dây thần kinh thì tế bào quên mình là mực và đổi sang loài khác', 'Turns into half an octopus, as cells without a nerve forget they are squid and switch to another species'), q('Loài do gene hay do dây thần kinh quyết định?', 'Is a species set by genes or by nerves?')]
            ],
            q('Nhờ quan sát như vậy, người ta biết màu da do thần kinh điều khiển trực tiếp.', 'Observations like this showed that nerves control skin colour directly.'),
            { svg: figP2, alt: q('Đường thần kinh bị đứt.', 'A cut nerve.') }),
          mc('b11oc-p3', 'explain',
            q('Giữ cả bộ da đổi màu tốn khá nhiều năng lượng. Sao bạch tuộc vẫn “chịu chi” như vậy?', 'Running a colour-changing skin costs a lot of energy. Why does the octopus pay for it?'),
            [
              [q('Để cho đẹp khi chụp hình', 'To look good in photos'), q('Dưới biển ai chụp hình nó từ xưa?', 'Who took its photo in ancient seas?')],
              [q('Thân nó mềm, không vỏ, lộ ra là dễ bị ăn', 'Its body is soft with no shell; once seen, it is eaten'), q('Con nào trốn giỏi thì sống và sinh con.', 'Good hiders live to breed.'), true],
              [q('Để giữ ấm', 'To keep warm'), q('Đổi màu có làm nước ấm lên không?', 'Does a colour change warm the sea?')],
              [q('Vì màu sắc là thức ăn của nó, mỗi lần đổi một màu mới thì nó no thêm một bữa mà không cần đi săn', 'Because colours are its food, and each time it puts on a new one it gains a full meal without any hunting'), q('Bạch tuộc ăn cua hay ăn màu?', 'Does an octopus eat crabs or colours?')]
            ],
            q('Tổ tiên nó từng có vỏ. Bỏ vỏ thì nhanh nhẹn, chui được khe hẹp, nhưng phải trốn cho giỏi.', 'Its ancestors had shells. Without one it is quick and fits narrow cracks, but it has to hide well.'),
            { svg: figP3, alt: q('Bạch tuộc bơi đi.', 'An octopus moving off.') }),
          {
            id: 'b11oc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một túi màu đang thu lại có đường kính 0,1 mm. Bị kéo ra, nó thành đĩa tròn đường kính 0,7 mm. Diện tích màu tăng gấp mấy lần?', 'A shrunken colour sac is 0.1 mm across. Pulled out, it is a round disc 0.7 mm across. How many times bigger is its coloured area?'),
            figure: { svg: figP4, alt: q('Chấm nhỏ thành đĩa lớn.', 'A small dot becomes a big disc.') },
            answer: 49, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 7, feedback: q('Đó là số lần đường kính tăng. Diện tích thì sao?', 'That is how much the diameter grew. What about area?') },
              { value: 14, feedback: q('Con nhân đôi. Diện tích đi theo bình phương.', 'You doubled it. Area goes with the square.') }
            ],
            wrongFeedback: q('Đường kính tăng gấp mấy lần?', 'How many times did the diameter grow?'),
            hint: q('Gấp 7 lần. Diện tích tăng 7 × 7.', '7 times. Area grows by 7 × 7.'),
            explain: q('Vì vậy chỉ cần kéo một chút là cả mảng da đổi màu.', 'So a small pull is enough to recolour a whole patch of skin.')
          },
          {
            id: 'b11oc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc thấy tảng đá tới lúc biến mất: xếp thứ tự.', 'From seeing a rock to vanishing: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mắt thu hình tảng đá', 'The eyes take in the rock') },
              { text: q('Não chọn một mẫu hoa văn', 'The brain picks a pattern') },
              { text: q('Xung thần kinh chạy tới da', 'Impulses run to the skin') },
              { text: q('Cơ co, túi màu mở ra', 'Muscles pull and the sacs open') }
            ],
            wrongFeedback: q('Phải nhìn trước rồi mới chọn mẫu.', 'It must look before it chooses.'),
            hint: q('Mắt, não, thần kinh, cơ.', 'Eyes, brain, nerves, muscles.'),
            explain: q('Đúng con đường kích thích và trả lời mà con đã học, chỉ khác là câu trả lời hiện lên da.', 'It is the stimulus-and-response path you know; the answer just shows on skin.')
          },
          mc('b11oc-p6', 'compute',
            q('Xung thần kinh chạy 4 m mỗi giây. Từ não tới đầu tua dài 0,6 m. Lệnh đi mất bao lâu?', 'An impulse runs 4 m each second. From brain to arm tip is 0.6 m. How long does the order take?'),
            [
              [q('0,15 giây', '0.15 seconds'), q('0,6 chia 4.', '0.6 divided by 4.'), true],
              [q('2,4 giây', '2.4 seconds'), q('Con nhân. Muốn tìm thời gian thì chia cho tốc độ.', 'You multiplied. For time, divide by speed.')],
              [q('3,4 giây', '3.4 seconds'), q('Con trừ mét cho mét mỗi giây. Hai thứ ấy khác nhau.', 'You took metres from metres per second. They are different things.')],
              [q('4,6 giây', '4.6 seconds'), q('Con cộng hai thứ khác đơn vị.', 'You added two different units.')]
            ],
            q('Nhanh hơn một cái chớp mắt của con. Phần còn lại là thời gian não chọn mẫu và cơ co.', 'Quicker than a blink of your eye. The rest is time for the brain to choose and the muscles to pull.'),
            { svg: figP6, alt: q('Lệnh từ não đi ra.', 'An order leaving the brain.') })
        ]
      },
      apply: {
        intro: q('Vòng xanh trong vũng nước, bảng đèn ngoài phố, và khúc tua ngọ nguậy.', 'Blue rings in a pool, a sign of lamps, and a wriggling arm.'),
        questions: [
          mc('b11oc-a1', 'real-world',
            q('Ở vũng nước trên bãi đá, em con thấy con bạch tuộc nhỏ xíu có vòng xanh rất đẹp, đòi bắt bỏ vào chai. Con làm gì?', 'In a rock pool your sibling finds a tiny octopus with lovely blue rings and wants to scoop it into a bottle. What do you do?'),
            [
              [q('Kéo em ra, không ai chạm vào, báo người lớn quanh đó', 'Pull them back, let no one touch it, and warn adults nearby'), q('Nọc của nó làm liệt cả cơ thở.', 'Its venom can stop the breathing muscles.'), true],
              [q('Cho bắt nhưng dặn cầm nhẹ bằng hai ngón, vì con vật bé cỡ đó thì có cắn cũng chỉ như kiến cắn thôi', 'Let them, but say to hold it lightly with two fingers, since a bite from so small a thing is like an ant’s'), q('Con nhỏ thì nọc có yếu không?', 'Does small mean weak venom?')],
              [q('Lấy que chọc cho nó loé màu', 'Poke it with a stick to see it flash'), q('Nó loé vòng xanh để nói gì?', 'What do flashing rings say?')],
              [q('Bắt đem về nướng', 'Take it home to grill'), q('Nấu chín có làm nọc này mất hết không?', 'Does cooking destroy this venom?')]
            ],
            q('Vết cắn có khi không đau. Bị cắn thì gọi 115 ngay, theo dõi hơi thở; ngưng thở thì người biết sơ cứu thổi ngạt tới khi xe tới.', 'The bite may not hurt. Call 115 at once and watch the breathing; if it stops, someone trained gives rescue breaths until help comes.'),
            { svg: figA1, alt: q('Bạch tuộc nhỏ trong vũng nước.', 'A small octopus by a pool.') }),
          mc('b11oc-a2', 'connect',
            q('Bảng quảng cáo ngoài phố có hàng nghìn bóng đèn nhỏ. Một hộp điều khiển bật tắt từng bóng thành con cá đang bơi. Giống điều gì trong bài?', 'A street sign has thousands of tiny lamps. One control box switches each to draw a swimming fish. What in the lesson is this like?'),
            [
              [q('Lớp mỏng ánh xanh bên dưới da', 'Thin shiny blue layers under the skin'), q('Lớp ấy có được bật tắt từng điểm không?', 'Is each point of that layer switched?')],
              [q('Da nổi gai như san hô', 'Skin rising into spikes'), q('Bảng đèn có đổi độ sần không?', 'Does the sign change its texture?')],
              [q('Hormone theo máu tới da', 'Hormones reaching skin by blood'), q('Tin đi chung cho cả da hay riêng từng bóng?', 'Is the message for all, or for each lamp?')],
              [q('Vô số chấm nghe theo một nơi chỉ huy nên ghép được thành hình', 'Countless dots obey one command post, and so they add up to a picture'), q('Mỗi chấm chỉ biết to hay nhỏ.', 'Each dot can just be big or small.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bóng đèn tự phát sáng. Túi màu chỉ nhuộm ánh sáng chiếu vào da.', 'The picture breaks at one point: lamps make light. Colour sacs just tint the light that falls on them.'),
            { svg: figA2, alt: q('Bảng đèn nhỏ.', 'A board of small lamps.') }),
          {
            id: 'b11oc-a3', type: 'open', kind: 'explain',
            prompt: q('Ở quán hải sản có món tua bạch tuộc vừa cắt, còn ngọ nguậy. Em con đòi ăn sống “cho biết”. Con nói gì với em?', 'A seafood place serves freshly cut octopus arms, still wriggling. Your sibling wants to eat one raw “to see what it is like”. What do you say?'),
            figure: { svg: figA3, alt: q('Khúc tua còn cử động.', 'An arm that still moves.') },
            points: [
              q('Giải thích vì sao còn động: trong tua có rất nhiều nơron, vẫn chạy một lúc.', 'Why it moves: an arm holds many neurons that keep working for a while.'),
              q('Nêu nguy hiểm: giác hút bám vào họng làm nghẹt thở; đồ sống dễ có vi khuẩn.', 'Name the danger: suckers can grip the throat and choke; raw food carries germs.'),
              q('Đề nghị cách khác: gọi món nấu chín, cắt nhỏ, nhai kĩ.', 'Offer another way: order it cooked, cut small, and chew well.')
            ],
            model: q('Đừng em. Nó chết rồi nhưng trong tua còn nhiều tế bào thần kinh chạy nên mới ngọ nguậy. Mấy cái giác hút còn bám được, dính vô họng là nghẹt thở, có người chết vì vậy rồi. Đồ sống cũng dễ đau bụng. Mình gọi món luộc, cắt nhỏ, nhai kĩ, ngon hơn nhiều.', 'Please do not. It is dead, but nerve cells in the arm still work, and that is why it wriggles. The suckers can still grip, and in your throat they could choke you; people have died that way. Raw food can upset your tummy too. Let us order it boiled, cut small, and chew it well. It tastes far better.'),
            explain: q('Lỡ có người nghẹn, không nói, không ho được: vỗ lưng, ấn bụng nếu biết cách, và gọi 115.', 'If someone chokes and cannot speak or cough: back blows, belly thrusts if you know how, and call 115.')
          }
        ],
        mission: q('Lấy một bong bóng chưa thổi, chấm một chấm bút lông thật nhỏ. Nhờ một người cùng kéo căng ra bốn phía. Đoán trước: chấm rộng gấp mấy, màu đậm hay nhạt đi? Buông từ từ. Đừng để em nhỏ ngậm bong bóng.', 'Take a balloon with no air in it and make one tiny marker dot. With a helper, stretch it four ways. Guess first: how much wider is the dot, and is it darker or paler? Let go slowly. Keep balloons away from little ones’ mouths.')
      },
      review: {
        cards: [
          { id: 'b11oc-r1', front: q('Màu nằm ở đâu trong da?', 'Where is the colour in the skin?'), back: q('Trong các túi sắc tố.', 'In pigment sacs.') },
          { id: 'b11oc-r2', front: q('Cơ co thì túi ra sao?', 'What if the muscles contract?'), back: q('Bị kéo rộng, màu hiện ra.', 'The sac is pulled wide and shows.') },
          { id: 'b11oc-r3', front: q('Ai ra lệnh đổi màu?', 'What orders the change?'), back: q('Não, qua dây thần kinh.', 'The brain, through nerves.') },
          { id: 'b11oc-r4', front: q('Màu xanh ánh kim từ đâu?', 'Where does shiny blue come from?'), back: q('Lớp mỏng phản chiếu ánh sáng.', 'Thin layers reflecting light.') },
          { id: 'b11oc-r5', front: q('Gặp bạch tuộc đốm xanh thì sao?', 'What if you meet a blue-ringed octopus?'), back: q('Không chạm, tránh ra, báo người lớn.', 'Do not touch, back off, tell an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
