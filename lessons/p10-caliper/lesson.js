/* Lesson: p10-caliper — Thước kẹp: du xích, vạch trùng, sai số hệ thống (Vật lí 10, phép đo, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-caliper/read-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', OR = '#f97316', PB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function marks(x, y, n, step, len, c) { var s = ''; for (var i = 0; i < n; i++) s += path('M' + (x + i * step) + ',' + y + ' V' + (y + len), c || INK, 2.5); return s; }
  function tool(x, y) { return '<path d="M' + x + ',' + y + ' H' + (x + 92) + ' V' + (y + 16) + ' H' + (x + 16) + ' V' + (y + 62) + ' L' + (x + 6) + ',' + (y + 52) + ' H' + x + ' Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x + 44) + ',' + (y + 18) + ' H' + (x + 78) + ' V' + (y + 32) + ' H' + (x + 56) + ' V' + (y + 52) + ' L' + (x + 44) + ',' + (y + 62) + ' Z" fill="' + PB + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(tool(58, 28) + ball(88, 68, 12, OR) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figRuler = centred(rect(58, 70, 92, 24, '#fde68a') + marks(66, 72, 9, 9.5, 10) + ball(98, 48, 19, OR), 96);
  var figJaws = centred(tool(58, 28) + ball(88, 68, 12, OR), 96);
  var figTwo = centred(rect(58, 28, 92, 30, GY) + marks(66, 42, 9, 9.5, 14) + rect(66, 62, 72, 30, PB) + marks(73, 64, 8, 8.5, 14, BL), 96);

  /* learning part 2: ten small spaces cover nine large ones */
  var figNine = centred(path('M58,46 H152', INK, 3) + marks(60, 22, 11, 9, 24) + path('M58,62 H143', BL, 3) + marks(60, 62, 11, 8.1, 24, BL), 95);
  var figStep = centred(marks(70, 24, 2, 58, 34) + marks(70, 72, 2, 50, 34, BL) + path('M120,66 H128', OR, 6), 100);
  var figMatch = centred(marks(60, 24, 10, 10, 34) + marks(63, 68, 10, 9, 34, BL) + path('M90,14 V112', GN, 5), 95);

  /* learning part 3 */
  var figZero = centred(rect(62, 26, 14, 76, GY) + rect(78, 26, 14, 76, PB) + big(126, 76, '0', GN, 40), 100);
  var figThree = centred(ball(74, 64, 15, OR) + ball(108, 64, 15, OR) + ball(142, 64, 15, OR), 92);

  /* questions */
  var figC1 = card(rect(58, 58, 92, 26, '#fde68a') + marks(66, 60, 9, 9.5, 12) + sep(172) + ques(286, 84), 126);
  var figC2 = card(marks(60, 30, 11, 9, 24) + marks(60, 68, 11, 8.1, 24, BL) + sep(172) + ques(286, 84), 126);
  var figP1 = card(tool(58, 28) + sep(172) + ques(286, 84), 126);
  var figP2 = card(marks(60, 30, 2, 88, 24) + marks(60, 68, 21, 4.4, 24, BL) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(62, 26, 14, 76, GY) + rect(84, 26, 14, 76, PB) + big(130, 76, '0', RD, 40) + sep(172) + ques(286, 84), 126);
  var figP4 = card(tool(58, 28) + ball(88, 68, 12, '#ca8a04') + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(76, 28, 14, 74, '#f8fafc') + rect(92, 28, 14, 74, '#f8fafc') + rect(108, 28, 14, 74, '#f8fafc') + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(60, 34, 88, 60, '#d6a26a') + ball(104, 64, 15, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figA2 = card('<circle cx="104" cy="64" r="40" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + path('M104,64 L122,70', INK, 6) + path('M104,64 L88,91', INK, 3.5) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(64, 26, 80, 78, '#ffffff', 4) + path('M76,48 H132 M76,66 H132 M76,84 H112', BL, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(marks(60, 24, 10, 10, 34) + marks(63, 68, 10, 9, 34, BL) + path('M90,14 V112', GN, 5), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-caliper',
    version: 1,
    minutes: 45,
    summary: q('Thước kẹp có hai hàm ôm sát vật và một thước nhỏ chia vạch hơi hẹp hơn. Tìm vạch trùng thì đọc được phần mười milimét.', 'A caliper has jaws that hug the object and a small scale with slightly narrower spaces. The matching mark gives tenths of a millimetre.'),
    terms: [q('thước kẹp', 'caliper'), q('du xích', 'vernier scale'), q('độ chia nhỏ nhất', 'smallest division'), q('sai số hệ thống', 'systematic error')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THB Việt Nam', verified: '2026-12-27', title: q('Cách đọc thước kẹp đơn giản chỉ trong 1 phút!', 'Reading a caliper in one minute (Vietnamese)'), url: 'https://www.youtube.com/watch?v=yKWtYjQdzKA' },
      { kind: 'video', lang: 'en', source: 'WeldNotes', verified: '2026-12-27', title: q('Cách đọc thước kẹp hệ mét (tiếng Anh)', 'How to Read a Metric Vernier Caliper'), url: 'https://www.youtube.com/watch?v=vkPlzmalvN4' }
    ],
    steps: {
      hook: {
        scenario: q('Nam và Lan cùng đo một viên bi bằng thước kẻ. Nam đọc 15, Lan đọc 16. Chú thợ máy kẹp viên bi vào một cây thước lạ rồi đọc: “15,3”. Trên thước ấy vạch nhỏ nhất vẫn là 1 mm.', 'Nam and Lan measure one marble with a ruler. Nam says 15, Lan says 16. A mechanic grips it in an odd-looking tool and reads “15.3”. Yet the finest marks on its body are still 1 mm apart.'),
        prompt: q('Vạch chỉ tới 1 mm, sao chú đọc được số 3?', 'With 1 mm marks, where did the 3 come from?'),
        figure: { svg: figHook, alt: q('Viên bi trong thước kẹp.', 'A marble in a caliper.') },
        options: [
          { text: q('Chú đoán giỏi', 'The mechanic guesses well') },
          { text: q('Trong thước có pin và máy tính', 'It hides a battery and a computer') },
          { text: q('Thước có thêm một hàng vạch phụ', 'It has a second row of marks') }
        ],
        answer: 2,
        reveal: q('Thước kẹp có thêm một thước nhỏ trượt được, vạch chia hơi hẹp hơn thước lớn. Vì hẹp hơn nên chỉ một vạch của nó trùng với vạch lớn. Ở đây là vạch thứ 3, nghĩa là dư 3 phần mười milimét. Hai cái hàm lại ôm sát viên bi nên không phải ngắm chừng.', 'A caliper has a small sliding scale with slightly narrower spaces. So just one of its marks lines up with a large one. Here it is mark 3, meaning 3 tenths of a millimetre extra. And the jaws hug the marble, so nobody has to judge its edges by eye.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-caliper/read-lab',
        tasks: [
          { id: 'p10tk-t1', auto: true, text: q('Mở Dùng thước nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which tool. Get 4 cases right on the first guess.') },
          { id: 'p10tk-t2', auto: true, text: q('Mở Đang làm bước nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which step is this. Get 4 cases right on the first guess.') },
          { id: 'p10tk-t3', auto: false, text: q('Lấy thước kẻ đo bề dày cả quyển sách, trừ bìa, rồi chia cho số tờ. Một tờ dày bao nhiêu? Kể rồi đánh dấu.', 'Use a ruler to measure a whole book without its cover, then divide by the number of sheets. How thick is one sheet? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ôm sát rồi mới đọc', 'Hug first, then read'), items: [
              { svg: figRuler, alt: q('Viên bi đặt trên thước kẻ.', 'A marble on a ruler.'), text: q('Viên bi **tròn**. Đặt lên thước kẻ, con phải **ngắm chừng** hai mép.', 'A marble is **round**. On a ruler you must **judge** both edges by eye.') },
              { svg: figJaws, alt: q('Hai hàm kẹp viên bi.', 'Jaws gripping a marble.'), text: q('Thước kẹp có **hai hàm** song song, **chạm sát** hai bên. Hết phải ngắm.', 'A caliper’s two parallel **jaws touch** both sides. No more judging.') },
              { svg: figTwo, alt: q('Thước lớn và thước nhỏ.', 'A large and a small scale.'), text: q('Trên thân có **thước lớn** chia milimét, và **thước nhỏ** trượt theo hàm, gọi là **du xích**.', 'The body has a **large scale** in millimetres and a **small one** that slides with the jaw, called the **vernier**.') }
          ] },
          { type: 'check', question: mc('p10tk-c1', 'predict',
            q('Lấy thước kẻ học sinh đo viên bi. Mép viên bi nằm giữa hai vạch milimét. Con đọc phần lẻ bằng cách nào?', 'You measure a marble with a school ruler. Its edge falls between two millimetre marks. How do you get the extra bit?'),
            [
              [q('Vẽ thêm vạch lên viên bi', 'Draw more marks on the marble'), q('Vạch vẽ tay có đều nhau không?', 'Would hand-drawn marks be even?')],
              [q('Chỉ còn cách ước lượng bằng mắt', 'You can just estimate it by eye'), q('Mỗi người nhìn ra một số khác nhau.', 'Each person sees a different number.'), true],
              [q('Hỏi viên bi thật lễ phép, nó sẽ tự khai số đo rồi kí tên vào vở bài tập cho con', 'Ask the marble politely, and it will declare its size and sign your exercise book'), q('Viên bi có biết viết không?', 'Can a marble write?')],
              [q('Bỏ luôn phần lẻ', 'Drop it altogether'), q('Bỏ đi thì con mất thông tin gì?', 'What would you lose by dropping it?')]
            ],
            q('Mắt khó chia một milimét ra mười phần. Cần một cách nhìn dễ hơn.', 'Eyes struggle to split a millimetre into ten. We need something easier to see.'),
            { svg: figC1, alt: q('Thước kẻ có vạch.', 'A ruler with marks.') }) },
          { type: 'chain', title: q('Bí mật của du xích', 'The vernier’s secret'), items: [
              { svg: figNine, alt: q('Mười khoảng nhỏ dài bằng chín khoảng lớn.', 'Ten small spaces as long as nine large.'), text: q('**10 khoảng** của thước nhỏ chỉ dài bằng **9 khoảng** của thước lớn.', '**10 spaces** on the small scale are as long as **9** on the large one.') },
              { svg: figStep, alt: q('Khoảng nhỏ ngắn hơn một chút.', 'A small space a little shorter.'), text: q('Vậy mỗi khoảng nhỏ **ngắn hơn 0,1 mm**. Càng đi xa, độ lệch càng **dồn lại**.', 'So each small space is **0.1 mm shorter**. Farther along, the shifts **add up**.') },
              { svg: figMatch, alt: q('Hai vạch trùng nhau.', 'Two marks lining up.'), text: q('**Vạch trùng** cho biết phần lẻ: vạch thứ mấy là **bấy nhiêu phần mười** milimét.', 'The **matching mark** gives the fraction: its number counts the **tenths** of a millimetre.') }
          ] },
          { type: 'check', question: mc('p10tk-c2', 'explain',
            q('Vì sao thước nhỏ lại chia vạch hơi hẹp hơn thước lớn?', 'Why are the small scale’s spaces slightly narrower than the large scale’s?'),
            [
              [q('Vì thợ khắc bị lệch tay', 'The engraver’s hand slipped'), q('Lệch tay thì các vạch có đều không?', 'Would a slip give even marks?')],
              [q('Cho thước nhẹ hơn', 'To make the tool lighter'), q('Vạch khắc nặng bao nhiêu?', 'How much does a mark weigh?')],
              [q('Để mỗi vạch lệch thêm một chút, dồn lại tới khi có vạch trùng', 'So each mark shifts a bit more until one lines up'), q('Chỗ trùng báo cho ta biết phần lẻ.', 'The match tells us the extra bit.'), true],
              [q('Vì thước nhỏ ăn kiêng từ đầu năm, giảm được mấy vòng eo nên các vạch cũng thon lại theo', 'The small scale has been on a diet since New Year and its marks slimmed down along with its waist'), q('Thép có ăn kiêng không?', 'Does steel go on a diet?')]
            ],
            q('Mắt người nhận ra hai vạch có thẳng hàng hay không rất giỏi, giỏi hơn chia nhỏ một khoảng.', 'Our eyes are very good at seeing if two marks line up, far better than at splitting a gap.'),
            { svg: figC2, alt: q('Hai hàng vạch thưa và khít.', 'Two rows of marks, wide and narrow.') }) },
          { type: 'chain', title: q('Đo cho đáng tin', 'Readings you can trust'), items: [
              { svg: figZero, alt: q('Hai hàm khép lại, số không.', 'Closed jaws and a zero.'), text: q('Trước khi đo, **khép hàm** lại. Nếu không về **số 0** thì phải **trừ bù**.', 'Before measuring, **shut the jaws**. If they do not read **0**, you must **correct** for it.') },
              { svg: figThree, alt: q('Ba viên bi.', 'Three marbles.'), text: q('**Đo nhiều lần**, ở nhiều chỗ, rồi lấy **trung bình**. Ghi kèm **sai số**.', '**Measure several times**, in several places, and take the **mean**. State the **uncertainty**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài dùng du xích 10 khoảng cho dễ đọc. Thước thật hay chia 20 hoặc 50 khoảng.', 'We use a 10-space vernier as it is easy to read. Real ones often have 20 or 50 spaces.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phần nguyên bao nhiêu, vạch nào trùng, và thước có về số 0 không?', 'Ask: how many whole millimetres, which mark matches, and does it read 0 when shut?') },
        keyPoints: [
          { svg: figJaws, alt: q('Hai hàm ôm sát, khỏi ngắm chừng.', 'Jaws hug the object, so no guessing edges.'), text: q('Rất hợp với vật tròn.', 'Ideal for round things.') },
          { svg: figMatch, alt: q('Vạch trùng cho phần mười milimét.', 'The matching mark gives tenths.'), text: q('Cộng với phần nguyên.', 'Add it to the whole part.') },
          { svg: figZero, alt: q('Kiểm tra số 0 trước khi đo.', 'Check for 0 before measuring.'), text: q('Lệch thì trừ bù.', 'Correct any shift.') }
        ],
        links: [
          { lesson: 'p10-uncertainty', note: q('Con đã biết mọi phép đo đều có sai số. Thước kẹp làm sai số dụng cụ nhỏ lại, nhưng không làm nó mất.', 'You know every measurement has an uncertainty. A caliper shrinks the instrument’s share but never removes it.') }
        ]
      },
      practice: {
        questions: [
          mc('p10tk-p1', 'find-error',
            q('Bạn nói: “Thước kẹp cho số chính xác tuyệt đối.” Nhầm ở đâu?', 'A friend says, “A caliper gives a perfectly exact number.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hai lần đo có luôn ra y hệt nhau không?', 'Do two readings always agree exactly?')],
              [q('Phải nói là thước kẹp luôn sai', 'It should say calipers are always wrong'), q('Luôn sai thì thợ máy dùng nó làm gì?', 'Then why would mechanics use one?')],
              [q('Phải nói là nó đoán số theo ngày sinh của người cầm, ai sinh cuối năm thì được số to hơn', 'It should say it guesses from the holder’s birthday, and people born late in the year get bigger numbers'), q('Thước có biết ngày sinh của con không?', 'Does it know your birthday?')],
              [q('Phép đo nào cũng có sai số, thước này chỉ làm nó nhỏ lại', 'Every measurement has an uncertainty; this one makes it smaller'), q('Thước tốt hơn thì khoảng ngờ hẹp hơn.', 'A better tool narrows the doubt.'), true]
            ],
            q('Vì vậy kết quả phải ghi kèm sai số, để người đọc biết tin tới đâu.', 'So a result comes with its uncertainty, telling readers how far to trust it.'),
            { svg: figP1, alt: q('Thước kẹp.', 'A caliper.') }),
          mc('p10tk-p2', 'what-if',
            q('Giả sử thước nhỏ chia thành hai mươi vạch thay vì mười. Thước sẽ thế nào?', 'Suppose the small scale had twenty divisions in place of ten. What would the caliper be like?'),
            [
              [q('Đo được vật to hơn', 'It measures bigger things'), q('Chiều dài thân thước có thay đổi không?', 'Did the body get longer?')],
              [q('Y như cũ', 'No different'), q('Độ lệch giữa hai vạch còn như cũ không?', 'Is the shift between marks still the same?')],
              [q('Đọc mịn hơn, nhưng khó nhìn vạch trùng hơn', 'Finer readings, but the match is harder to spot'), q('Các vạch sát nhau hơn nên mỏi mắt hơn.', 'The marks sit closer, so it is harder on the eyes.'), true],
              [q('Thước dài ra mỗi đêm một chút, tới cuối tháng thì vươn ra khỏi cửa sổ và đo luôn nhà hàng xóm', 'It would grow a little each night and by month’s end reach out of the window to measure next door'), q('Thêm vạch có làm thép dài ra không?', 'Do extra marks make steel grow?')]
            ],
            q('Thước điện tử hiện số luôn, khỏi dò vạch. Nhưng nó cần pin, và vẫn có sai số.', 'A digital caliper shows the number, so no hunting for marks. Yet it needs a battery and still has an uncertainty.'),
            { svg: figP2, alt: q('Thước chia nhiều vạch.', 'A scale with many marks.') }),
          mc('p10tk-p3', 'explain',
            q('Khép hai hàm sát vào nhau mà thước vẫn chỉ 0,2 mm. Con đo viên bi được 9,7 mm. Đường kính thật là bao nhiêu?', 'With the jaws shut, the caliper still reads 0.2 mm. You measure a marble as 9.7 mm. What is its true width?'),
            [
              [q('9,9 mm', '9.9 mm'), q('Số đọc bị thừa hay bị thiếu?', 'Is the reading too big or too small?')],
              [q('9,5 mm', '9.5 mm'), q('Lấy số đọc trừ đi phần thước báo thừa.', 'Take away the extra that the tool adds.'), true],
              [q('9,7 mm', '9.7 mm'), q('Khép hàm lại mà khác không, có cần sửa không?', 'Shut jaws not at zero: does that need fixing?')],
              [q('1,94 mm', '1.94 mm'), q('Vì sao lại nhân hai số ấy?', 'Why multiply the two?')]
            ],
            q('Đây là sai số hệ thống: lần nào cũng lệch như nhau. Đo nhiều lần không làm nó mất đi.', 'This is a systematic error: off by the same amount each time. Repeating does not remove it.'),
            { svg: figP3, alt: q('Hai hàm thước khép lại.', 'The jaws closed.') }),
          {
            id: 'p10tk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thước nhỏ có 10 khoảng, dài 9 mm. Vạch 0 của nó vừa qua vạch 23 mm. Vạch thứ 7 của nó trùng với một vạch trên thước lớn. Đồng xu rộng bao nhiêu milimét?', 'The small scale has 10 spaces over 9 mm. Its 0 mark has just passed the 23 mm mark. Its mark number 7 lines up with a mark on the large scale. How many millimetres wide is the coin?'),
            figure: { svg: figP4, alt: q('Thước kẹp và đồng xu.', 'A caliper and a coin.') },
            answer: 23.7, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 30, feedback: q('Mỗi vạch của thước nhỏ đáng giá bao nhiêu milimét?', 'How many millimetres is each small mark worth?') },
              { value: 23.07, feedback: q('Lấy 1 mm chia cho số khoảng xem được bao nhiêu.', 'Divide 1 mm by the number of spaces.') }
            ],
            wrongFeedback: q('Tìm độ lệch giữa một khoảng lớn và một khoảng nhỏ.', 'Find the difference between a large space and a small one.'),
            hint: q('Lấy phần nguyên cộng với số vạch trùng nhân độ lệch ấy.', 'Add the whole part to the matching mark’s number times that difference.'),
            explain: q('Viết kèm sai số, thường lấy bằng độ chia nhỏ nhất của thước.', 'Add the uncertainty, often taken as the smallest division.')
          },
          {
            id: 'p10tk-p5', type: 'order', kind: 'predict',
            prompt: q('Đo viên bi bằng thước kẹp: xếp thứ tự.', 'Measuring a marble with a caliper: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Khép hàm, kiểm tra số không', 'Shut the jaws and check for zero') },
              { text: q('Kẹp vừa sát viên bi', 'Close the jaws gently on the marble') },
              { text: q('Đọc phần nguyên trên thước lớn', 'Read the whole part on the large scale') },
              { text: q('Cộng thêm phần lẻ', 'Add the fraction') }
            ],
            wrongFeedback: q('Kiểm tra dụng cụ trước.', 'Check the tool first.'),
            hint: q('Kiểm, kẹp, đọc, cộng.', 'Check, grip, read, add.'),
            explain: q('Nhớ khoá ốc hãm trước khi lấy thước ra, để hàm khỏi xê dịch.', 'Lock the screw before taking it off, so the jaws do not shift.')
          },
          mc('p10tk-p6', 'compute',
            q('Một tờ giấy quá mỏng. Bạn kẹp cả xấp 80 tờ, đọc được 8,8 mm. Mỗi tờ dày bao nhiêu?', 'One sheet is too thin. You grip a stack of 80 sheets and read 8.8 mm. How thick is each sheet?'),
            [
              [q('0,11 mm', '0.11 mm'), q('Đo nhiều tờ rồi chia thì sai số cũng được chia.', 'Measure many and divide, and the error is divided too.'), true],
              [q('9,09 mm', '9.09 mm'), q('Con lấy số tờ chia cho độ dày rồi.', 'You divided sheets by thickness.')],
              [q('0,88 mm', '0.88 mm'), q('Mười tờ hay một tờ?', 'Is that ten sheets or one?')],
              [q('704 mm', '704 mm'), q('Một tờ giấy dày hơn nửa mét sao?', 'Is a sheet more than half a metre thick?')]
            ],
            q('Mẹo này dùng được với sợi dây, đồng xu, hạt gạo: gom nhiều cái giống nhau rồi chia.', 'The trick works for wire, coins and rice: gather many alike and divide.'),
            { svg: figP6, alt: q('Xấp giấy.', 'A stack of paper.') })
        ]
      },
      apply: {
        intro: q('Con ốc mất nhãn, mặt đồng hồ, và một con số lạ.', 'A bolt with no label, a clock face, and an odd number.'),
        questions: [
          mc('p10tk-a1', 'real-world',
            q('Ba cần mua mũi khoan khớp với một con ốc cũ đã mất nhãn. Con giúp ba thế nào?', 'Your father needs a drill bit to fit an old bolt with no label. How do you help?'),
            [
              [q('Kẹp thân ốc đo vài chỗ, ghi số rồi mang con ốc theo', 'Measure the shaft in a few spots, note it and take the bolt along'), q('Đo vài chỗ để biết thân ốc có mòn không.', 'Several spots show if the shaft is worn.'), true],
              [q('Nhìn bằng mắt là đủ', 'Just judge it by eye'), q('Mắt có phân biệt được 5 mm với 5,5 mm không?', 'Can eyes tell 5 mm from 5.5 mm?')],
              [q('Mua cái to nhất', 'Buy the biggest'), q('Lỗ rộng quá thì ốc có giữ được không?', 'Would the bolt hold in a wide hole?')],
              [q('Tả con ốc cho người bán bằng một bài thơ tám câu, có vần điệu, đọc thật diễn cảm trước quầy', 'Describe it to the seller in an eight-line rhyming poem, read with feeling at the counter'), q('Bài thơ có cho biết đường kính không?', 'Would the poem give the width?')]
            ],
            q('Khoan là việc của người lớn. Con đo và ghi số là đã giúp nhiều rồi.', 'Drilling is for adults. Measuring and noting is already a great help.'),
            { svg: figA1, alt: q('Lỗ trên tấm gỗ.', 'A hole in a board.') }),
          mc('p10tk-a2', 'connect',
            q('Đồng hồ có kim giờ chỉ 3 giờ hơn. Muốn biết hơn bao nhiêu, con nhìn sang kim phút. Giống điều gì trong bài?', 'A clock’s hour hand is a bit past 3. To know how much past, you look at the minute hand. What in the lesson is this like?'),
            [
              [q('Đo cả xấp rồi chia', 'Measuring a stack and dividing'), q('Trên đồng hồ có gì xếp chồng không?', 'Is anything stacked on a clock?')],
              [q('Kẹp nhẹ cho khỏi lún', 'Gripping gently to avoid squashing'), q('Kim có kẹp vào gì không?', 'Do the hands grip anything?')],
              [q('Sửa số khi hàm lệch', 'Correcting for shifted jaws'), q('Đồng hồ này có chạy sai không?', 'Is this clock wrong?')],
              [q('Một thang cho phần thô, một thang cho phần tinh', 'One scale for the coarse part, one for the fine'), q('Ghép hai số lại mới ra kết quả đủ.', 'Join the two for the full result.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kim phút chỉ thẳng vào số, còn thước kẹp phải tìm vạch trùng.', 'The picture breaks at one point: a minute hand points at its number; a caliper needs a matching mark.'),
            { svg: figA2, alt: q('Mặt đồng hồ.', 'A clock face.') }),
          {
            id: 'p10tk-a3', type: 'open', kind: 'explain',
            prompt: q('Nhóm con đo đường kính viên bi ba lần: 15,1; 15,2; 16,9 mm. Một bạn muốn lén sửa số thứ ba cho đẹp. Con nói gì?', 'Your group measures a marble three times: 15.1, 15.2, 16.9 mm. Someone wants to quietly change the third to look nice. What do you say?'),
            figure: { svg: figA3, alt: q('Tờ ghi số đo.', 'A sheet of readings.') },
            points: [
              q('Không sửa số, giữ nguyên trong vở.', 'Do not alter it; keep it in the notebook.'),
              q('Tìm lí do: kẹp lệch, đọc nhầm vạch, rồi đo lại.', 'Look for the cause, such as a crooked grip or misreading, and measure again.'),
              q('Ghi rõ lần nào bỏ và vì sao bỏ.', 'Write down which reading was dropped and why.')
            ],
            model: q('Con nói: “Đừng sửa, số đó đang mách mình điều gì đấy.” Nó lệch nhiều, chắc do kẹp lệch hoặc đọc nhầm vạch. Mình đo thêm vài lần nữa. Nếu bỏ số ấy thì ghi rõ lí do trong báo cáo. Sửa lén là gian dối, thầy cô cũng không giúp mình được.', 'I say, “Leave it; that number is telling us something.” It is far off, perhaps from a crooked grip or a misread mark. Let us measure a few more times. If we drop it, we say why in the report. Changing it in secret is cheating, and then the teacher cannot help us.'),
            explain: q('Nhiều phát hiện lớn bắt đầu từ một con số không khớp mà ai đó chịu ghi lại.', 'Many discoveries began with an odd number that someone bothered to write down.')
          }
        ],
        mission: q('Làm du xích giấy. Vẽ thước lớn, mỗi khoảng 10 mm. Trên băng giấy khác, chia 90 mm thành 10 khoảng, mỗi khoảng 9 mm. Trượt băng giấy đi vài milimét rồi tìm vạch trùng. Đoán trước vạch thứ mấy, rồi kiểm lại bằng thước kẻ.', 'Make a paper vernier. Draw a large scale with 10 mm spaces. On another strip divide 90 mm into 10 spaces of 9 mm. Slide the strip a few millimetres and find the matching mark. Guess which it will be, then check with a ruler.')
      },
      review: {
        cards: [
          { id: 'p10tk-r1', front: q('Hai hàm thước kẹp để làm gì?', 'What are the jaws for?'), back: q('Chạm sát hai bên vật.', 'To touch both sides of the object.') },
          { id: 'p10tk-r2', front: q('Du xích là gì?', 'What is a vernier?'), back: q('Thước nhỏ trượt được, vạch hơi hẹp hơn.', 'A small sliding scale with slightly narrower spaces.') },
          { id: 'p10tk-r3', front: q('Phần lẻ đọc ở đâu?', 'Where is the fraction read?'), back: q('Ở vạch trùng.', 'At the matching mark.') },
          { id: 'p10tk-r4', front: q('Khép hàm mà không về 0 thì sao?', 'What if shut jaws do not read 0?'), back: q('Trừ bù vào kết quả.', 'Correct the result for it.') },
          { id: 'p10tk-r5', front: q('Đo một tờ giấy bằng cách nào?', 'How do you measure one sheet?'), back: q('Đo cả xấp rồi chia.', 'Measure a stack and divide.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
