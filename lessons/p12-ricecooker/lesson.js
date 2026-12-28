/* Lesson: p12-ricecooker — Nồi cơm điện: nước sôi giữ nhiệt độ, ferrite, nhiệt độ Curie, rơ-le (Vật lí 12, từ trường, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-ricecooker/click-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bae6fd', GY = '#cbd5e1', DG = '#475569', OR = '#f97316', WH = '#ffffff', YL = '#fde68a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function pot(full) { return rect(62, 26, 84, 52, WH, 6) + (full ? rect(65, 42, 78, 33, LB, 3, LB, 1) : rect(65, 62, 78, 13, WH, 3, GY, 2)); }
  function plate() { return rect(62, 84, 30, 9, OR, 2) + rect(116, 84, 30, 9, OR, 2); }
  function cooker() { return '<path d="M62,40 H146 V88 Q146,104 130,104 H78 Q62,104 62,88 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M56,38 H152 M96,26 H112', INK, 6) + rect(94, 78, 20, 12, WH, 3); }
  function therm(h) { return path('M104,20 V84', GY, 16) + path('M104,' + (84 - h) + ' V84', RD, 10) + ball(104, 94, 13, RD); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cooker() + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figBoil = centred(pot(true) + plate() + path('M84,18 V10 M104,18 V8 M124,18 V10', BL, 4) + ball(84, 60, 4, WH) + ball(104, 54, 4, WH) + ball(124, 62, 4, WH), 96);
  var figRise = centred(path('M58,20 V104 H152', INK, 4) + path('M62,96 L84,58 H122 L142,26', RD, 5), 95);
  var figTouch = centred(pot(false) + plate() + rect(96, 82, 16, 12, BL, 2) + path('M96,98 L112,102 M112,102 L96,106', DG, 3), 96);

  /* learning part 2 */
  var figHold = centred(path('M58,20 H150', DG, 8) + rect(80, 28, 48, 20, GY, 3) + rect(80, 52, 48, 22, RD, 3) + path('M92,84 L116,90 L92,96 L116,102', DG, 4), 96);
  var figLose = centred(path('M62,36 H84 M77,29 L85,36 L77,43 M96,36 H118 M111,29 L119,36 L111,43 M130,36 H150 M143,29 L151,36 L143,43', BL, 4) + path('M64,96 L80,80 M108,78 V98 M132,82 L150,94', RD, 5) + path('M104,50 V64 M97,58 L104,66 L111,58', DG, 4), 94);
  var figDrop = centred(path('M58,20 H150', DG, 8) + rect(80, 28, 48, 20, GY, 3) + rect(80, 76, 48, 22, RD, 3) + path('M104,52 V68 M97,62 L104,70 L111,62', GN, 4), 96);

  /* learning part 3 */
  var figBack = centred(path('M80,40 Q104,14 130,40 M130,26 V41 H116', RD, 5) + path('M130,84 Q104,110 80,84 M80,98 V83 H94', BL, 5), 95);
  var figMix = centred(rect(62, 34, 24, 66, GY, 2) + rect(92, 50, 24, 50, '#94a3b8', 2) + rect(122, 66, 24, 34, DG, 2) + path('M56,104 H152', INK, 4), 96);

  /* questions */
  var figC1 = card(pot(true) + ball(80, 64, 3, WH) + ball(108, 66, 3, WH) + ball(130, 62, 3, WH) + plate() + sep(172) + ques(286, 84), 126);
  var figC2 = card(cooker() + path('M130,84 V66 M123,73 L130,64 L137,73', RD, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(ball(104, 62, 38, WH) + path('M104,62 V36 M104,62 L122,72', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(66, 46, 32, 32, GY, 3) + path('M104,62 H114', DG, 4) + rect(120, 46, 30, 32, DG, 3) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M56,104 L92,28 L114,66 L124,50 L152,104 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(pot(true) + plate() + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(64, 26, 80, 78, WH, 6) + rect(76, 40, 56, 22, GY, 3) + ball(104, 82, 11, WH) + path('M104,82 L111,75', RD, 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card(cooker() + path('M118,96 L150,112', RD, 6) + sep(172) + ques(286, 84), 130);
  var figA2 = card(ball(66, 46, 8, YL) + ball(92, 46, 8, YL) + ball(118, 46, 8, YL) + ball(144, 46, 8, YL) + path('M66,58 V90 M92,58 V90 M118,58 V90 M144,58 V90 M66,70 H144', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(cooker() + sep(172) + ques(286, 84), 126);
  var figSummary = figDrop;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-ricecooker',
    version: 1,
    minutes: 45,
    summary: q('Còn nước thì đáy nồi khoảng 100 °C. Cạn nước, nó nóng thêm; ferrite vượt nhiệt độ Curie, hết bị nam châm hút, lò xo bật nút lên.', 'While water is left the pot stays near 100 °C. Dry, it gets hotter; the ferrite passes its Curie point, the magnet lets go and a spring lifts the switch.'),
    terms: [q('nhiệt độ Curie', 'Curie temperature'), q('ferrite', 'ferrite'), q('hoá hơi', 'vaporisation'), q('rơ-le nhiệt', 'thermal switch')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cơ Chế', verified: '2026-12-27', title: q('Điểm Curie trong nồi cơm điện: vì sao nút tự bật?', 'The Curie point in a rice cooker: why does the switch pop? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=iapQjn_-ruI' },
      { kind: 'video', lang: 'en', source: 'Hidden Mechanics', verified: '2026-12-27', title: q('Nồi cơm điện: nam châm buông ra ở điểm Curie (tiếng Anh)', 'How a rice cooker works: a magnet lets go'), url: 'https://www.youtube.com/watch?v=KMyC5hiaqxg' }
    ],
    steps: {
      hook: {
        scenario: q('Nồi cơm của bà cũ lắm rồi: không màn hình, không nút hẹn giờ, không con chip nào. Vậy mà bữa nào cũng vậy, cơm vừa chín tới là nghe “cạch”.', 'Gran’s rice cooker is very old: no screen, no timer, no chip. Yet at every meal, the moment the rice is done, there it is: “click”.'),
        prompt: q('Làm sao cái nồi biết cơm đã chín?', 'How does the cooker know the rice is done?'),
        figure: { svg: figHook, alt: q('Nồi cơm nút gạt.', 'A rice cooker with a lever.') },
        options: [
          { text: q('Nó đếm đủ số phút', 'It counts the minutes') },
          { text: q('Nó ngửi thấy mùi cơm', 'It smells the rice') },
          { text: q('Trong nồi có nam châm biết buông', 'A magnet inside knows when to let go') }
        ],
        answer: 2,
        reveal: q('Dưới đáy nồi có một nam châm và một miếng ferrite dính vào nhau. Hết nước, đáy nồi nóng hơn mức sôi. Vừa quá mức đó, ferrite hết bị hút, lò xo đẩy ra, nút bật “cạch”. Nồi không biết cơm chín. Nó chỉ biết nước đã hết.', 'Under the pot a magnet holds on to a piece of ferrite. When the water is gone, the bottom gets hotter than boiling. Just past that point the ferrite is no longer pulled, a spring pushes and “click”. The cooker does not know the rice is done. It knows the water is gone.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-ricecooker/click-lab',
        tasks: [
          { id: 'p12rk-t1', auto: true, text: q('Mở Nút nhảy sớm hay muộn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sooner or later. Get 4 cases right on the first guess.') },
          { id: 'p12rk-t2', auto: true, text: q('Mở Dùng nồi cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Using it safely. Get 4 cases right on the first guess.') },
          { id: 'p12rk-t3', auto: false, text: q('Lúc nồi đã rút điện và nguội hẳn, nhờ người lớn nhấc ruột nồi ra. Tìm miếng tròn nhô lên giữa đáy rồi đánh dấu.', 'With the cooker unplugged and cold, ask an adult to lift out the inner pot. Find the round piece in the middle, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nước giữ nhiệt độ', 'Water holds the temperature'), items: [
              { svg: figBoil, alt: q('Nồi nước đang sôi.', 'A pot of boiling water.'), text: q('Còn nước thì đáy nồi đứng ở khoảng **100 °C**. Nhiệt thêm vào chỉ làm nước **hoá hơi**.', 'While water is left, the bottom stays near **100 °C**. Extra heat just turns water into **steam**.') },
              { svg: figRise, alt: q('Đường nhiệt độ có đoạn nằm ngang.', 'A temperature line with a flat part.'), text: q('Gạo **hút hết nước**, phần dư bay hơi. Không còn gì giữ, nhiệt độ đáy nồi **leo lên**.', 'The rice **soaks up the water** and the rest boils off. With nothing to hold it, the temperature **climbs**.') },
              { svg: figTouch, alt: q('Miếng tròn chạm đáy nồi.', 'A round piece touching the pot.'), text: q('Giữa mâm nhiệt có **miếng tròn đội lò xo**, luôn **chạm đáy nồi** để đo độ nóng.', 'In the middle of the hot plate a **sprung round piece** always **touches the pot** to feel its heat.') }
          ] },
          { type: 'check', question: mc('p12rk-c1', 'predict',
            q('Nấu một nồi cháo thật loãng, cũng gạt nút nấu cơm như mọi khi. Nút sẽ thế nào?', 'You cook a very watery porridge with the same rice switch. What will the switch do?'),
            [
              [q('Bật lên ngay lập tức', 'Pop up at once'), q('Lúc mới gạt, đáy nồi đã nóng chưa?', 'Is the bottom hot when you have just started?')],
              [q('Cứ nằm im, sôi hoài, chừng nào gần cạn mới bật', 'Stay down and boil on until the pot is nearly dry'), q('Còn nước thì đáy nồi chưa nóng hơn được.', 'While water is left, the bottom cannot get hotter.'), true],
              [q('Bật đúng giờ như nấu cơm', 'Pop up at the usual rice time'), q('Trong nồi có đồng hồ không?', 'Is there a clock in there?')],
              [q('Nó đổi nghề, xin qua làm máy giặt cho đỡ nóng nực', 'It changes jobs and applies to be a washing machine to cool off'), q('Nồi có biết xin việc không?', 'Can a cooker apply for a job?')]
            ],
            q('Vì vậy nấu cháo bằng nồi đời cũ phải có người lớn canh, dễ trào lắm.', 'So porridge in an old cooker needs an adult nearby; it boils over easily.'),
            { svg: figC1, alt: q('Nồi nhiều nước, ít gạo.', 'A pot with much water and little rice.') }) },
          { type: 'chain', title: q('Nam châm biết buông', 'A magnet that lets go'), items: [
              { svg: figHold, alt: q('Nam châm dính miếng ferrite.', 'A magnet holding ferrite.'), text: q('Gạt nút là đưa **nam châm** lên dính vào miếng **ferrite**. Mạch điện **đóng**, nồi nấu.', 'Pressing the switch lifts a **magnet** to grip a piece of **ferrite**. The circuit **closes** and cooking starts.') },
              { svg: figLose, alt: q('Mũi tên đang thẳng hàng thành lộn xộn.', 'Tidy arrows becoming messy.'), text: q('Nóng quá **nhiệt độ Curie**, các nam châm nguyên tử trong ferrite **hết thẳng hàng**. Loại này chọn mức **hơn 100 °C một chút**.', 'Above its **Curie temperature** the ferrite’s atomic magnets **fall out of line**. This kind is made for **a bit over 100 °C**.') },
              { svg: figDrop, alt: q('Nam châm rời ra.', 'The magnet coming away.'), text: q('Nam châm **không giữ được nữa**, lò xo đẩy ra: “**cạch**”. Mạch nấu **ngắt**, nồi chuyển sang ủ ấm.', 'The magnet **can hold no longer** and a spring pushes it off: “**click**”. The cooking circuit **opens** and it keeps warm.') }
          ] },
          { type: 'check', question: mc('p12rk-c2', 'explain',
            q('Nút vừa bật lên, Nam gạt xuống lại liền mà nó không chịu dính. Đợi một lát thì dính. Vì sao?', 'The switch has just popped. Nam pushes it back at once and it will not stay. A little later it does. Why?'),
            [
              [q('Nút bị gỉ', 'The switch is rusty'), q('Gỉ thì đợi một lát có hết không?', 'Would rust go away in a moment?')],
              [q('Điện bị yếu', 'The power is weak'), q('Nam châm này có chạy bằng điện không?', 'Does this magnet run on electricity?')],
              [q('Miếng ferrite còn quá nóng nên nam châm chưa bắt được', 'The ferrite is still too hot for the magnet to grip'), q('Nguội bớt thì lực hút trở lại.', 'Once it cools, the pull comes back.'), true],
              [q('Cái nút đang dỗi vì làm việc nhiều quá, phải năn nỉ một hồi mới chịu', 'The switch is sulking from overwork and needs coaxing for a while'), q('Nút có biết dỗi không?', 'Can a switch sulk?')]
            ],
            q('Vậy đừng đè nút cho dính. Nồi đang báo là đáy còn nóng.', 'So do not force it. The cooker is telling you the bottom is still hot.'),
            { svg: figC2, alt: q('Nút nồi cơm bật lên.', 'A cooker switch popping up.') }) },
          { type: 'chain', title: q('Vì sao dùng hoài được', 'Why it lasts'), items: [
              { svg: figBack, alt: q('Hai mũi tên vòng qua lại.', 'Two arrows going round.'), text: q('Nguội xuống, ferrite **lại bị hút** như mới. Không có gì mòn hay cháy, nên dùng được **nhiều năm**.', 'As it cools, the ferrite is **pulled again**, good as new. Nothing burns out, so it works for **years**.') },
              { svg: figMix, alt: q('Ba thanh khác nhau.', 'Three different bars.'), text: q('Đổi **tỉ lệ trộn** oxide trong ferrite thì đổi được **nhiệt độ buông**. Người ta “đặt” sẵn mức mình cần.', 'Change the **mix** of oxides in the ferrite and you change the **letting-go point**. Makers set just what they need.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi ferrite buông đúng ở một nhiệt độ. Thật ra lực hút yếu dần rồi mới hết hẳn.', 'We treat the ferrite as letting go at one exact heat. In fact the pull fades, then vanishes.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: trong nồi còn nước không, đáy nồi nóng tới đâu?', 'Ask: is there water left, and how hot is the bottom?') },
        keyPoints: [
          { svg: figBoil, alt: q('Còn nước thì đáy nồi khoảng 100 °C.', 'With water left, it stays near 100 °C.'), text: q('Nhiệt đi vào việc hoá hơi.', 'The heat goes into making steam.') },
          { svg: figLose, alt: q('Quá nhiệt độ Curie, ferrite hết bị hút.', 'Past the Curie point, no more pull.'), text: q('Nguội thì lại như cũ.', 'It returns on cooling.') },
          { svg: figDrop, alt: q('Lò xo thắng, nút bật, điện ngắt.', 'The spring wins and the power cuts.'), text: q('Đừng bao giờ chèn nút.', 'Never wedge the switch.') }
        ],
        links: [
          { lesson: 'p12-neodymium', note: q('Con đã biết nam châm nóng quá nhiệt độ Curie thì mất từ tính. Nồi cơm lấy đúng điểm yếu đó làm công tắc.', 'You know a magnet loses its pull above the Curie temperature. A rice cooker turns that weakness into a switch.') }
        ]
      },
      practice: {
        questions: [
          mc('p12rk-p1', 'find-error',
            q('Bạn nói: “Nồi cơm nút gạt có đồng hồ bên trong, đúng hai mươi phút thì nhảy.” Nhầm ở đâu?', 'A friend says, “A rice cooker with a lever has a clock inside; it clicks at exactly twenty minutes.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nấu một lon và nấu năm lon có xong cùng lúc không?', 'Do one cup and five cups finish together?')],
              [q('Phải nói là ba mươi phút', 'It should say thirty minutes'), q('Đổi số phút thì có hết sai không?', 'Does another number fix it?')],
              [q('Phải nói là có con gà trống tí hon ở trong canh giờ rồi gáy', 'It should say a tiny rooster inside keeps time and crows'), q('Gà ở trong nồi nóng nổi không?', 'Could a rooster live in there?')],
              [q('Nó canh độ nóng của đáy nồi, nên lâu mau tuỳ lượng gạo nước', 'It watches how hot the bottom is, so the time depends on the rice and water'), q('Không đếm phút nào hết.', 'It counts no minutes at all.'), true]
            ],
            q('Nồi điện tử đời mới thì có hẹn giờ thật, nhưng vẫn phải có cảm biến nhiệt.', 'Newer electronic cookers do have timers, yet they still need a heat sensor.'),
            { svg: figP1, alt: q('Cái đồng hồ.', 'A clock.') }),
          mc('p12rk-p2', 'what-if',
            q('Sắt mất từ tính ở khoảng 770 °C. Giả sử thợ lắp nhầm miếng sắt vào chỗ miếng ferrite. Chuyện gì xảy ra?', 'Iron loses its magnetism at about 770 °C. Suppose iron is fitted by mistake where the ferrite goes. What happens?'),
            [
              [q('Nút bật sớm hơn', 'The switch pops sooner'), q('Sắt cần nóng hơn hay ít nóng hơn mới buông?', 'Does iron need more heat or less to let go?')],
              [q('Cơm chín ngon như cũ', 'The rice is as good as ever'), q('Cái gì sẽ ngắt điện lúc cạn nước?', 'What will cut the power once it is dry?')],
              [q('Cơm khét mà nút vẫn dính', 'The rice burns and the switch stays down'), q('Đáy nồi còn lâu mới nóng tới mức của sắt.', 'The bottom is nowhere near iron’s limit.'), true],
              [q('Nồi biến thành nam châm khổng lồ, hút hết muỗng nĩa cả xóm về nhà mình', 'The cooker turns into a giant magnet and steals every spoon in the street'), q('Một miếng sắt nhỏ có hút được cả xóm không?', 'Could a scrap of iron pull a whole street?')]
            ],
            q('Nồi thật còn có cầu chì nhiệt: nóng quá mức thì tự đứt để phòng cháy.', 'Real cookers also have a thermal fuse that breaks if things get far too hot, to prevent fire.'),
            { svg: figP2, alt: q('Hai miếng kim loại khác nhau.', 'Two different metal pieces.') }),
          mc('p12rk-p3', 'explain',
            q('Trên núi cao nước sôi khi chưa tới 100 °C, vậy mà nồi cơm vẫn tự bật nút được. Vì sao?', 'High on a mountain water boils below 100 °C, yet the cooker still clicks off by itself. Why?'),
            [
              [q('Vì trên núi điện mạnh hơn', 'Mountain electricity is stronger'), q('Ổ cắm trên núi có khác ổ cắm dưới này không?', 'Is a mountain socket any different?')],
              [q('Cạn nước rồi thì đáy nồi vẫn nóng lên tới mức của ferrite', 'Once dry, the bottom still climbs to the ferrite’s limit'), q('Nước sôi ở đâu không quan trọng bằng lúc nào nước hết.', 'Where water boils matters less than when it runs out.'), true],
              [q('Vì gió núi thổi nút lên', 'Mountain wind lifts the switch'), q('Trong bếp có gió mạnh vậy không?', 'Is it that windy in a kitchen?')],
              [q('Vì gạo trên núi khác', 'Mountain rice is different'), q('Đem gạo ở nhà lên thì sao?', 'What if you bring rice from home?')]
            ],
            q('Có điều nước sôi nguội hơn nên hột cơm dễ sống. Người ta phải dùng nồi áp suất.', 'The cooler boil may leave the rice hard, though. That is why people use pressure cookers.'),
            { svg: figP3, alt: q('Ngọn núi.', 'A mountain.') }),
          {
            id: 'p12rk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nước đang sôi, mỗi gam cần 2 300 J để hoá hơi. Nồi cấp 575 W, coi như vào hết trong nước. Bao nhiêu giây thì 90 g nước bay hơi hết?', 'Boiling water needs 2 300 J per gram to turn to steam. The cooker gives 575 W, all into the water. How many seconds to boil away 90 g?'),
            figure: { svg: figP4, alt: q('Nồi nước đang sôi.', 'A pot of boiling water.') },
            answer: 360, tolerance: 0, unit: q('giây', 'seconds'),
            commonErrors: [
              { value: 4, feedback: q('Đó là thời gian cho một gam. Có mấy gam?', 'That is the time for one gram. How many grams?') },
              { value: 207000, feedback: q('Đó là năng lượng, tính bằng jun. Chia cho gì thì ra giây?', 'That is energy in joules. Divide by what to get seconds?') }
            ],
            wrongFeedback: q('Tính tổng năng lượng trước: khối lượng nhân với năng lượng cho mỗi gam.', 'Find the total energy first: mass times energy per gram.'),
            hint: q('Watt là jun mỗi giây.', 'A watt is a joule each second.'),
            explain: q('Suốt mấy phút đó nhiệt độ đứng yên. Nhiệt đi hết vào việc biến nước thành hơi.', 'All those minutes the temperature stays put. The heat goes into turning water to steam.')
          },
          {
            id: 'p12rk-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc gạt nút tới tiếng “cạch”. Xếp thứ tự.', 'From pressing the switch to the click. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gạt nút, nam châm dính vào ferrite', 'Press: the magnet grips the ferrite') },
              { text: q('Nước sôi, nhiệt độ đứng yên', 'Water boils and the temperature holds') },
              { text: q('Cạn nước, đáy nồi nóng thêm', 'The water is gone and the bottom gets hotter') },
              { text: q('Ferrite hết bị hút, lò xo đẩy nút lên', 'The ferrite lets go and a spring lifts the switch') }
            ],
            wrongFeedback: q('Muốn nước sôi thì trước đó phải làm gì?', 'What must be done before water can boil?'),
            hint: q('Gạt, sôi, cạn, bật.', 'Press, boil, dry, click.'),
            explain: q('Chính nước là thứ giữ cho nồi đừng nóng quá trong lúc nấu.', 'Water itself keeps the pot from getting too hot as it cooks.')
          },
          mc('p12rk-p6', 'compute',
            q('Cơm chín lúc 11:00, nồi để chế độ ủ 40 W tới 19:00 mới rút điện. Riêng việc ủ tốn bao nhiêu điện?', 'Rice is done at 11:00 and the cooker keeps warm at 40 W until it is unplugged at 19:00. How much energy goes into keeping warm?'),
            [
              [q('0,32 kWh', '0.32 kWh'), q('Watt nhân số giờ ủ, rồi đổi ra kilôwatt.', 'Watts times the hours, then into kilowatts.'), true],
              [q('320 kWh', '320 kWh'), q('Con đổi watt sang kilôwatt chưa?', 'Did you turn watts into kilowatts?')],
              [q('0,76 kWh', '0.76 kWh'), q('Nồi ủ từ nửa đêm hay từ trưa?', 'Was it warming from midnight, or from late morning?')],
              [q('1,2 kWh', '1.2 kWh'), q('Con cộng hai mốc giờ lại. Cần cộng hay trừ?', 'You added the clock times. Add or subtract?')]
            ],
            q('Một bữa thì ít, nhưng ngày nào cũng ủ là cộng dồn. Ăn xong rút điện, cất cơm vào tủ lạnh.', 'Small for one meal, but it adds up daily. After eating, unplug it and put the rice in the fridge.'),
            { svg: figP6, alt: q('Đồng hồ điện.', 'An electricity meter.') })
        ]
      },
      apply: {
        intro: q('Cái muỗng chèn nút, hàng người nắm tay, và cái nồi cũ của bà.', 'A wedged spoon, a line of friends, and Gran’s old cooker.'),
        questions: [
          mc('p12rk-a1', 'real-world',
            q('Nút nồi cứ bật lên sớm, cơm chưa chín. Nam lấy cái muỗng chèn cho nút khỏi bật. Con nói gì?', 'The switch keeps popping early and the rice is raw. Nam wedges it down with a spoon. What do you say?'),
            [
              [q('Bỏ muỗng ra, rút điện, rồi nhờ người lớn coi đáy nồi có dính gì', 'Take the spoon out, unplug it, and ask an adult to check under the pot'), q('Hột cơm, vết nước hay đáy nồi móp đều làm nồi đo sai.', 'A stuck grain, water or a dented base can fool the sensor.'), true],
              [q('Chèn chặt hơn nữa', 'Wedge it tighter'), q('Lúc cạn nước thì cái gì sẽ ngắt điện?', 'What will cut the power when it runs dry?')],
              [q('Chèn rồi ngồi canh', 'Wedge it and keep watch'), q('Lỡ con ngủ quên thì sao?', 'What if you doze off?')],
              [q('Lấy băng keo dán luôn, rồi kêu cả nhà ra công viên thả diều cho vui', 'Tape it down and take the whole family out to fly kites'), q('Nhà không có ai mà nồi vẫn nóng thì sao?', 'A hot cooker and nobody home: then what?')]
            ],
            q('Cái nút đó cũng là đồ chống cháy. Chèn nó lại là tắt luôn bộ phận canh lửa.', 'That switch is also a fire guard. Wedge it and you switch the guard off.'),
            { svg: figA1, alt: q('Nồi cơm bị chèn muỗng.', 'A cooker with a spoon wedged in.') }),
          mc('p12rk-a2', 'connect',
            q('Cả nhóm nắm tay đứng thẳng hàng. Nhạc giật lên, ai nấy nhảy loạn, hàng rã. Nhạc êm lại, hàng liền như cũ. Giống điều gì trong bài?', 'A group stands in a line holding hands. Wild music comes on, all jump about and the line breaks. The music calms and the line re-forms. What in the lesson is this like?'),
            [
              [q('Nước cạn dần trong nồi', 'Water running low'), q('Nước cạn rồi có tự quay lại không?', 'Does boiled-off water come back by itself?')],
              [q('Lò xo đẩy nút lên', 'A spring lifting the switch'), q('Lò xo có hàng ngũ nào bị rã không?', 'Does a spring have ranks to break?')],
              [q('Điện chạy qua mâm nhiệt', 'Current in the hot plate'), q('Chuyện này nói về dòng điện hay về trật tự?', 'Is this about current, or about order?')],
              [q('Trật tự trong ferrite tan ra khi nóng và trở lại khi nguội', 'Order in the ferrite melts away with heat and returns with cold'), q('Nguyên tử rung mạnh quá thì không giữ hàng được.', 'Atoms that shake too hard cannot keep in line.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn cố ý xếp hàng, còn nguyên tử tự kéo nhau thẳng hàng.', 'The picture breaks at one point: people line up on purpose, while atoms pull each other into line.'),
            { svg: figA2, alt: q('Hàng người nắm tay.', 'A line of people holding hands.') }),
          {
            id: 'p12rk-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn chê: “Nồi cơm nút gạt của bà cổ lỗ quá, không có con chip nào thì làm sao mà chính xác.” Con nói gì?', 'A friend scoffs: “Your gran’s lever rice cooker is ancient. With no chip, how can it be accurate?” What do you say?'),
            figure: { svg: figA3, alt: q('Nồi cơm nút gạt.', 'A rice cooker with a lever.') },
            points: [
              q('Vật liệu làm việc canh nhiệt: tới đúng độ nóng là nam châm buông.', 'The material does the sensing: at a set heat, the magnet lets go.'),
              q('Ít bộ phận thì rẻ, bền, ít hư, dễ sửa.', 'Fewer parts mean cheap, lasting and easy to mend.'),
              q('Nồi có chip làm được việc khác: hẹn giờ, nấu cháo, giữ ấm nhiều mức.', 'A cooker with a chip can do more: timers, porridge, several warm settings.')
            ],
            model: q('Con nói: “Nồi của bà không cần chip, vì miếng ferrite trong đó biết đúng lúc mà buông nam châm.” Mười mấy năm nay bữa nào nó cũng kêu cạch đúng lúc. Nồi mới thì tiện hơn, hẹn giờ được, nấu cháo được. Mỗi cái hay một kiểu, miễn cơm ngon và an toàn.', 'I say, “Gran’s cooker needs no chip; the ferrite inside knows just when to let the magnet go.” It has clicked on time for years. A new one is handier, with a timer and a porridge setting. Each is clever in its own way, as long as the rice is good and safe.'),
            explain: q('Có khi thứ thông minh nhất trong máy là vật liệu, không phải chương trình.', 'Sometimes the cleverest thing in a machine is a material, not a program.')
          }
        ],
        mission: q('Cùng người lớn nấu hai bữa cơm: một bữa một lon gạo, một bữa hai lon, nước đong theo tỉ lệ. Ghi giờ gạt nút và giờ nghe tiếng “cạch”. Đoán trước: gạo gấp đôi thì thời gian có gấp đôi không?', 'With an adult, cook two meals: one cup of rice, then two, with water to match. Note when you press the switch and when it clicks. Guess first: does twice the rice take twice the time?')
      },
      review: {
        cards: [
          { id: 'p12rk-r1', front: q('Còn nước thì đáy nồi nóng chừng nào?', 'How hot is the pot while water is left?'), back: q('Khoảng 100 °C.', 'About 100 °C.') },
          { id: 'p12rk-r2', front: q('Miếng nào biết buông khi quá nóng?', 'Which piece lets go when too hot?'), back: q('Miếng ferrite.', 'The ferrite.') },
          { id: 'p12rk-r3', front: q('Cái gì đẩy nút lên?', 'What lifts the switch?'), back: q('Lò xo.', 'A spring.') },
          { id: 'p12rk-r4', front: q('Nồi biết điều gì: cơm chín hay hết nước?', 'What does it sense: cooked rice or no water?'), back: q('Hết nước.', 'No water left.') },
          { id: 'p12rk-r5', front: q('Vì sao đừng chèn nút?', 'Why never wedge the switch?'), back: q('Nồi không tự ngắt được, dễ cháy.', 'It cannot switch off and may start a fire.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
