/* Lesson: b11-eel — Lươn điện: điện thế màng, kênh Na⁺, tế bào điện nối tiếp (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-eel/shock-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', EE = '#a3a380', CL = '#86efac', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function eel(y) { return '<path d="M58,' + y + ' Q80,' + (y - 22) + ' 102,' + (y - 6) + ' Q122,' + (y + 8) + ' 146,' + (y - 10) + ' V' + (y + 4) + ' Q122,' + (y + 22) + ' 102,' + (y + 8) + ' Q80,' + (y - 6) + ' 58,' + (y + 10) + ' Z" fill="' + EE + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bolt(x, y, c) { return path('M' + (x + 6) + ',' + y + ' L' + (x - 4) + ',' + (y + 14) + ' H' + (x + 7) + ' L' + (x - 3) + ',' + (y + 28), c, 4); }
  function cells(x, y, n, h) { for (var s = '', i = 0; i < n; i += 1) s += rect(x + i * 15, y, 10, h, CL, 2, INK, 2.5); return s; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(eel(72) + bolt(80, 24, RD) + bolt(122, 24, RD) + sep(168) + big(284, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRest = centred(ball(98, 64, 27, CL) + path('M91,64 H105', BL, 4) + path('M132,64 H146 M139,57 V71', RD, 4), 91);
  var figCell = centred(cells(64, 40, 5, 48), 101);
  var figSide = centred(rect(88, 38, 20, 54, CL, 3) + path('M62,52 H84 M78,46 L84,52 L78,58 M62,78 H84 M78,72 L84,78 L78,84', RD, 3.5), 115);

  /* learning part 2 */
  var figSeries = centred(cells(62, 48, 6, 34) + path('M58,96 H148 M140,89 L148,96 L140,103', GN, 4), 97);
  var figParallel = centred(cells(66, 28, 5, 18) + cells(66, 54, 5, 18) + cells(66, 80, 5, 18), 99);
  var figBrain = centred(ball(68, 64, 11, '#fda4af') + path('M80,64 H94 M94,64 L112,44 M94,64 H112 M94,64 L112,84', OR, 3.5) + rect(116, 34, 12, 18, CL, 2) + rect(116, 55, 12, 18, CL, 2) + rect(116, 76, 12, 18, CL, 2), 107);

  /* learning part 3 */
  var figUse = centred(eel(76) + path('M70,38 Q80,28 90,38 M106,42 Q116,32 126,42', BL, 3.5), 98);
  var figSafe = centred(eel(66) + path('M92,96 Q102,88 110,96 M58,36 Q100,24 146,36', GY, 3), 98);

  /* questions */
  var figC1 = card(rect(92, 38, 20, 54, CL, 3) + path('M64,64 H87 M81,57 L87,64 L81,71 M140,64 H117 M123,57 L117,64 L123,71', RD, 4) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figC2 = card(ball(66, 64, 9, '#fda4af') + path('M66,53 Q72,34 84,34 M66,75 Q90,92 134,92', OR, 3.5) + rect(88, 26, 12, 18, CL, 2) + rect(138, 82, 12, 18, CL, 2) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M60,62 H140 Q138,92 100,92 Q62,92 60,62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M84,50 Q78,43 84,36 M114,50 Q108,43 114,36', GY, 3) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figP2 = card(path('M58,64 H84', OR, 5) + ball(88, 64, 7, SK) + rect(116, 40, 16, 48, CL, 3) + path('M102,48 V80', RD, 5) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figP3 = card(path('M58,70 Q68,60 78,70 Q88,80 98,70 M58,84 Q68,74 78,84 Q88,94 98,84', BL, 4) + rect(116, 66, 8, 8, '#fff', 1) + rect(130, 74, 8, 8, '#fff', 1) + rect(120, 82, 8, 8, '#fff', 1) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP4 = card(cells(66, 42, 2, 44) + path('M102,64 H104 M110,64 H112 M118,64 H120', INK, 5) + rect(128, 42, 10, 44, CL, 2, INK, 2.5) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M58,86 H88 V40 H106 V86 H140', BL, 4.5) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figA1 = card(rect(62, 44, 32, 26, GY, 3) + path('M70,40 V34 M86,40 V34 M94,56 H112 V90 M58,90 Q74,80 90,90 Q106,100 122,90 Q132,84 142,90', INK, 3) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figA2 = card(ball(70, 50, 8, SK) + ball(98, 50, 8, SK) + ball(126, 50, 8, SK) + ball(84, 78, 8, SK) + ball(112, 78, 8, SK) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figA3 = card('<circle cx="92" cy="64" r="24" fill="none" stroke="#a16207" stroke-width="8"/>' + bolt(134, 48, OR) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figSummary = centred(cells(62, 48, 6, 34) + path('M58,96 H148 M140,89 L148,96 L140,103', GN, 4), 97);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-eel',
    version: 1,
    minutes: 45,
    summary: q('Lươn điện có hàng nghìn tế bào dẹt xếp nối tiếp. Não ra lệnh, chúng cùng mở kênh Na⁺ ở một mặt, điện áp nhỏ cộng lại thành lớn.', 'An electric eel stacks thousands of flat cells in series. On the brain’s order all open Na⁺ channels on one face, and small voltages add up.'),
    terms: [q('tế bào điện', 'electrocyte'), q('điện thế nghỉ', 'resting potential'), q('kênh ion', 'ion channel'), q('nối tiếp', 'in series')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Soi Sáng', verified: '2026-12-27', title: q('Lươn điện phóng điện trong nước như thế nào?', 'How do electric eels shock in water? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=rLSX6gyAdBo' },
      { kind: 'video', lang: 'en', source: 'NatureVeristy', verified: '2026-12-27', title: q('Lươn điện tạo ra điện thế nào (tiếng Anh)', 'How electric eels generate electricity'), url: 'https://www.youtube.com/watch?v=kJzYm7poTLA' }
    ],
    steps: {
      hook: {
        scenario: q('Ở sông Amazon có con cá dài hai mét, phóng được hàng trăm vôn. Mổ ra không thấy dây đồng hay cục pin nào.', 'In the Amazon lives a two-metre fish that gives shocks of hundreds of volts. Inside there is no copper wire and no battery.'),
        prompt: q('Điện ấy từ đâu ra?', 'Where does the electricity come from?'),
        figure: { svg: figHook, alt: q('Lươn điện và hai tia sét nhỏ.', 'An electric eel and two sparks.') },
        options: [
          { text: q('Cọ mình vào nước', 'Rubbing against water') },
          { text: q('Ăn cá có điện', 'Eating electric fish') },
          { text: q('Tế bào của nó góp lại', 'Its own cells add it up') }
        ],
        answer: 2,
        reveal: q('Tế bào nào cũng có một chút điện ở màng. Lươn điện có hàng nghìn tế bào dẹt xếp nối đuôi nhau, cùng quay một hướng. Não ra lệnh, tất cả bật cùng lúc, từng chút điện cộng lại thành cú giật.', 'Every cell has a little electricity across its membrane. The electric eel stacks thousands of flat cells end to end, all facing one way. The brain gives an order, all switch on together, and the small bits add up to a shock.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-eel/shock-lab',
        tasks: [
          { id: 'b11lu-t1', auto: true, text: q('Mở Xếp tế bào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stack the cells. Get 4 cases right on the first guess.') },
          { id: 'b11lu-t2', auto: true, text: q('Mở Điện để làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What it is for. Get 4 cases right on the first guess.') },
          { id: 'b11lu-t3', auto: false, text: q('Mở nắp ba món chạy pin trong nhà: đồ chơi, điều khiển, đèn pin. Mỗi món mấy viên, xếp nối đuôi hay cạnh nhau? Kể rồi đánh dấu.', 'Open the battery cover of three things at home: a toy, a remote, a torch. How many batteries, end to end or side by side? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mỗi tế bào một chút', 'A little from each cell'), items: [
              { svg: figRest, alt: q('Tế bào trong âm ngoài dương.', 'A cell, negative inside, positive outside.'), text: q('Tế bào nào cũng **bơm ion** qua màng. Bên trong thành **âm**, bên ngoài **dương**.', 'Every cell **pumps ions** across its membrane. The inside turns **negative**, the outside **positive**.') },
              { svg: figCell, alt: q('Các tế bào dẹt đứng cạnh nhau.', 'Flat cells standing in line.'), text: q('Lươn điện có **tế bào điện** dẹt như đồng xu. Chúng vốn là **tế bào cơ**, nay không còn co được.', 'Electric eels have **electrocytes**, flat like coins. They come from **muscle cells** but no longer contract.') },
              { svg: figSide, alt: q('Ion vào từ một mặt tế bào.', 'Ions entering one face of a cell.'), text: q('Khi có lệnh, **chỉ một mặt** mở kênh cho **Na⁺** ùa vào. Hai mặt lệch nhau khoảng **0,15 V**.', 'On an order, **just one face** opens channels and **Na⁺** rushes in. The faces now differ by about **0.15 V**.') }
          ] },
          { type: 'check', question: mc('b11lu-c1', 'predict',
            q('Tưởng tượng một tế bào điện mở kênh Na⁺ ở cả hai mặt cùng lúc. Điện áp giữa mặt trước và mặt sau là bao nhiêu?', 'Imagine an electric cell that opens Na⁺ channels on both faces at once. What voltage lies between front and back?'),
            [
              [q('Gấp đôi bình thường', 'Twice the usual'), q('Hai mặt đẩy cùng chiều hay ngược chiều nhau?', 'Do the faces push the same way or against each other?')],
              [q('Gần bằng không, vì hai mặt đổi như nhau nên bù nhau', 'Close to zero, as both faces change alike and cancel'), q('Phải có một mặt khác mặt kia mới có điện áp.', 'A voltage needs one face to differ from the other.'), true],
              [q('Vẫn như cũ', 'Same as ever'), q('Nếu mặt nào cũng đổi thì còn gì chênh nhau?', 'If both faces change, what is left to differ?')],
              [q('Tế bào sẽ nổ tung, vì hễ có natri và nước gặp nhau là cháy giống như thả miếng kim loại natri vào ly nước', 'The cell blows up, because whenever sodium meets water it burns, just like a lump of sodium metal dropped in a glass'), q('Nước biển đầy Na⁺, nó có cháy không?', 'The sea is full of Na⁺; does it burn?')]
            ],
            q('Tế bào thần kinh của con cũng mở kênh Na⁺, nhưng quanh thân đều như nhau nên không giật ai cả.', 'Your nerve cells open Na⁺ channels too, but evenly all round, so they shock no one.'),
            { svg: figC1, alt: q('Tế bào có mũi tên vào từ hai phía.', 'A cell with arrows entering from both sides.') }) },
          { type: 'chain', title: q('Xếp hàng cho khéo', 'Clever stacking'), items: [
              { svg: figSeries, alt: q('Hàng tế bào nối tiếp.', 'Cells in series.'), text: q('Khoảng **6000** tế bào xếp **nối tiếp**, như pin trong đèn. Điện áp **cộng lại** thành hàng trăm vôn.', 'Some **6000** cells sit **in series**, like batteries in a torch. Voltages **add up** to hundreds of volts.') },
              { svg: figParallel, alt: q('Ba hàng song song.', 'Three rows side by side.'), text: q('Nhiều hàng như vậy nằm **song song**. Dòng điện cộng lại, tới chừng **1 A**.', 'Many such rows lie **in parallel**. Their currents add up, to about **1 A**.') },
              { svg: figBrain, alt: q('Não nối tới các tế bào.', 'A brain wired to the cells.'), text: q('**Não** ra lệnh qua dây thần kinh. Mọi tế bào phải bật **gần như cùng lúc**.', 'The **brain** gives the order through nerves. All cells must fire **almost together**.') }
          ] },
          { type: 'check', question: mc('b11lu-c2', 'explain',
            q('Dây thần kinh tới tế bào gần đầu thì ngắn, tới gần đuôi thì dài. Vậy mà tất cả bật gần như cùng lúc. Nhờ đâu?', 'Nerves to cells near the head are short, to the tail long. Yet all fire almost together. How?'),
            [
              [q('Tế bào ở đuôi đoán trước', 'Tail cells guess ahead'), q('Tế bào có biết đoán không?', 'Can a cell guess?')],
              [q('Lệnh đi nhanh vô cùng', 'The order is infinitely fast'), q('Xung thần kinh có tốc độ hữu hạn, chừng vài chục mét mỗi giây.', 'Nerve impulses have a limit, tens of metres a second.')],
              [q('Đường tới chỗ gần có đoạn đi chậm lại để chờ', 'Routes to near cells are slowed, so they wait'), q('Lệnh tới nơi cùng lúc thì điện mới cộng được.', 'Orders must land together for voltages to add.'), true],
              [q('Con lươn cuộn tròn lại trước khi phóng, để đầu và đuôi chạm nhau rồi lệnh nhảy thẳng từ đầu qua đuôi luôn', 'The eel curls up before every shock so that head and tail touch and the order can hop straight across from one to the other'), q('Khi bơi thẳng nó có phóng điện được không?', 'Can it shock while swimming straight?')]
            ],
            q('Sai lệch cỡ một phần nghìn giây thôi cũng đủ làm cú giật yếu hẳn.', 'Being out by a thousandth of a second would already weaken the shock a lot.'),
            { svg: figC2, alt: q('Một dây ngắn, một dây dài.', 'One short nerve, one long.') }) },
          { type: 'chain', title: q('Phóng để làm gì?', 'What is it for?'), items: [
              { svg: figUse, alt: q('Lươn điện phát sóng yếu.', 'An eel sending faint pulses.'), text: q('Xung **yếu** để **dò đường** trong nước đục. Xung **mạnh** làm cơ con mồi **co cứng**.', '**Weak** pulses **sense the way** in muddy water. **Strong** ones make prey muscles **clench**.') },
              { svg: figSafe, alt: q('Con lươn vẫn bình yên.', 'The eel is unharmed.'), text: q('Vì sao nó không tự giật? **Chưa chắc chắn**. Có thể nhờ thân to, **lớp mỡ**, và xung rất **ngắn**.', 'Why does it not shock itself? **Not settled**. Perhaps a big body, **layers of fat** and very **short** pulses.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ một hàng pin đều tăm tắp. Thật ra lươn có ba cơ quan điện, cái mạnh cái yếu, và điện còn rò ra nước.', 'We draw one neat row. An eel really has three electric organs, strong and weak, and some current leaks away.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tế bào có quay cùng hướng, và có bật cùng lúc không?', 'Ask: do the cells face the same way, and do they fire together?') },
        keyPoints: [
          { svg: figSide, alt: q('Một mặt mở.', 'One face opens.'), text: q('Kênh Na⁺ mở một mặt, tạo chừng 0,15 V.', 'Na⁺ channels open on one face, making about 0.15 V.') },
          { svg: figSeries, alt: q('Nối tiếp.', 'In series.'), text: q('Hàng nghìn tế bào nối tiếp, điện áp cộng lại.', 'Thousands of cells in series add their voltages.') },
          { svg: figBrain, alt: q('Cùng lúc.', 'All together.'), text: q('Não ra lệnh để mọi tế bào bật cùng lúc.', 'The brain makes every cell fire together.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết điện thế nghỉ và kênh Na⁺ mở khi có xung. Tế bào điện dùng đúng cách ấy, chỉ ở một mặt.', 'You know the resting potential and Na⁺ channels opening. Electric cells do the same, on one face.') },
          { lesson: 'b11-synapse', note: q('Con đã biết acetylcholine mang lệnh qua khe synapse tới cơ. Ở đây nó tới tế bào điện.', 'You know acetylcholine carries orders over a synapse to muscle. Here it reaches electric cells.') }
        ]
      },
      practice: {
        questions: [
          mc('b11lu-p1', 'find-error',
            q('Bạn nói: “Lươn nấu cháo với lươn điện là bà con, làm lươn coi chừng bị giật.” Nhầm ở đâu?', 'A friend says, “The eel in our porridge is kin to the electric eel. Mind the shock when you clean one.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Người bán lươn ngoài chợ có đeo găng cách điện không?', 'Do market sellers wear insulating gloves?')],
              [q('Lươn đồng giật yếu hơn', 'Rice eels shock less'), q('Có ai đo được cú giật nào của lươn đồng chưa?', 'Has anyone measured a shock from one?')],
              [q('Lươn nấu cháo trước đây cũng có điện nhưng người ta nuôi trong ruộng nước ngọt lâu quá nên điện chảy hết xuống bùn', 'Rice eels once had electricity too, but after being kept so long in fresh-water paddies it all drained away into the mud'), q('Lươn điện cũng sống ở nước ngọt, điện nó có hết không?', 'Electric eels live in fresh water too; have they run out?')],
              [q('Lươn điện không phải lươn; nó gần với cá da trơn hơn', 'An electric eel is no eel; it is closer to catfish'), q('Giống nhau ở dáng dài, không phải ở họ hàng.', 'They share a long shape, not a family.'), true]
            ],
            q('Đặt tên theo hình dáng hay gây nhầm. Muốn biết họ hàng phải so xương, so gene.', 'Naming by shape misleads. To find kin, compare bones and genes.'),
            { svg: figP1, alt: q('Tô cháo nóng.', 'A hot bowl of porridge.') }),
          mc('b11lu-p2', 'what-if',
            q('Có chất bám vào thụ thể acetylcholine, chặn không cho lệnh vào tế bào. Nếu cơ quan phát điện dính chất này thì sao?', 'Some substances sit on acetylcholine receptors and keep orders out of a cell. What if they reach the electric organ?'),
            [
              [q('Giật mạnh hơn', 'A stronger shock'), q('Tế bào không nghe lệnh thì làm sao bật?', 'How can a cell fire if it hears no order?')],
              [q('Không có gì khác', 'No difference'), q('Lệnh từ não qua tế bào điện bằng cách nào?', 'How do orders pass from nerve to electric cell?')],
              [q('Hầu như không phóng được, dù từng tế bào vẫn khoẻ', 'Hardly any shock, though each cell is healthy'), q('Lệnh tới cửa mà cửa đã bị bịt.', 'The order arrives but the door is blocked.'), true],
              [q('Nó phóng điện liên tục không ngừng, vì chất ấy giữ cho cửa mở mãi giống như lấy cục gạch chèn cánh cửa lại', 'It fires without a break, since the substance holds the door open for good, like a brick wedged under a door'), q('Trong đề, chất này mở cửa hay chặn cửa?', 'In the question, does it open the door or block it?')]
            ],
            q('Các nhà khoa học từng dùng cơ quan điện của cá để tìm ra thụ thể này, vì ở đó có rất nhiều.', 'Scientists first isolated this receptor from the electric organs of fish, which are packed with it.'),
            { svg: figP2, alt: q('Đầu dây thần kinh, vạch chặn, tế bào.', 'A nerve ending, a barrier and a cell.') }),
          mc('b11lu-p3', 'explain',
            q('Lươn điện sống ở sông, phóng điện áp rất cao. Cá đuối điện ở biển phóng điện áp thấp nhưng dòng lớn. Vì sao khác nhau?', 'Electric eels live in rivers and use a very high voltage. Electric rays at sea use low voltage but a large current. Why?'),
            [
              [q('Vì cá đuối yếu hơn', 'Rays are weaker'), q('Dòng lớn thì có yếu không?', 'Is a large current weak?')],
              [q('Nước ngọt dẫn điện kém nên cần đẩy mạnh; nước mặn dẫn tốt', 'Fresh water conducts poorly and needs a strong push; salt water conducts well'), q('Điện trở của môi trường quyết định cách xếp tế bào.', 'The water’s resistance decides how cells are stacked.'), true],
              [q('Vì biển sâu hơn sông', 'The sea is deeper'), q('Độ sâu có làm đổi điện trở của nước không?', 'Does depth change the water’s resistance?')],
              [q('Vì muối biển tự có sẵn điện trong từng hạt nên cá đuối chỉ góp thêm một chút là đủ, còn sông thì không có gì', 'Because every grain of sea salt already holds electricity, so a ray adds just a little, while rivers have none to offer'), q('Thò tay xuống biển có bị giật không?', 'Does the sea shock you when you put a hand in?')]
            ],
            q('Vì vậy lươn điện có hàng tế bào rất dài, còn cá đuối có rất nhiều hàng ngắn nằm cạnh nhau.', 'So eels have very long rows of cells, and rays have a great many short rows side by side.'),
            { svg: figP3, alt: q('Sóng nước và hạt muối.', 'Water waves and salt grains.') }),
          {
            id: 'b11lu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi tế bào điện góp 0,15 V. Phải nối tiếp bao nhiêu tế bào để được 600 V?', 'Each electric cell adds 0.15 V. How many in series make 600 V?'),
            figure: { svg: figP4, alt: q('Hàng tế bào nối nhau.', 'Cells in a row.') },
            answer: 4000, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 90, feedback: q('Con nhân. Muốn biết có bao nhiêu phần thì phải chia.', 'You multiplied. To count the shares, divide.') },
              { value: 400, feedback: q('Con lệch một chữ số 0. Tính lại 600 chia 0,15.', 'You are out by one zero. Work out 600 divided by 0.15 again.') }
            ],
            wrongFeedback: q('10 tế bào cho bao nhiêu vôn?', 'How many volts from 10 cells?'),
            hint: q('600 chia 0,15.', '600 divided by 0.15.'),
            explain: q('Bốn nghìn viên pin tí hon xếp đuôi nhau, nằm gọn trong thân một con cá.', 'Four thousand tiny batteries end to end, all inside one fish.')
          },
          {
            id: 'b11lu-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc thấy mồi tới lúc phóng điện: xếp thứ tự.', 'From spotting prey to the shock: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Não phát lệnh', 'The brain sends an order') },
              { text: q('Acetylcholine gắn vào thụ thể của tế bào điện', 'Acetylcholine binds to the electric cells') },
              { text: q('Kênh Na⁺ ở một mặt mở ra', 'Na⁺ channels on one face open') },
              { text: q('Điện áp cộng lại, dòng chạy qua nước', 'Voltages add up and current flows through the water') }
            ],
            wrongFeedback: q('Lệnh, hoá chất, kênh, rồi điện.', 'Order, chemical, channel, then electricity.'),
            hint: q('Não, acetylcholine, Na⁺, dòng điện.', 'Brain, acetylcholine, Na⁺, current.'),
            explain: q('Tới bước ba thì giống hệt cơ của con. Chỉ khác bước cuối: cơ thì co, tế bào điện thì không.', 'Up to step three it is just like your muscles. Then a muscle contracts and an electric cell does not.')
          },
          mc('b11lu-p6', 'compute',
            q('Một xung của lươn điện: 400 V, dòng 1 A, kéo dài 2 ms. Xung ấy mang bao nhiêu năng lượng?', 'One pulse from an electric eel: 400 V, 1 A, lasting 2 ms. How much energy does it carry?'),
            [
              [q('0,8 J', '0.8 J'), q('W = U·I·t, với t = 0,002 s.', 'W = U·I·t, with t = 0.002 s.'), true],
              [q('800 J', '800 J'), q('Con quên đổi mili giây ra giây.', 'You forgot to turn milliseconds into seconds.')],
              [q('200 J', '200 J'), q('Con chia cho thời gian. Phải nhân.', 'You divided by the time. Multiply.')],
              [q('8 J', '8 J'), q('Lệch mười lần. 2 ms bằng mấy phần của giây?', 'Out by ten. What fraction of a second is 2 ms?')]
            ],
            q('Một xung thì ít, nhưng nó phóng được hàng trăm xung mỗi giây. Người bị giật có thể ngã và đuối nước.', 'One pulse is little, but it can send hundreds each second. A person may collapse and drown.'),
            { svg: figP6, alt: q('Một xung vuông.', 'One square pulse.') })
        ]
      },
      apply: {
        intro: q('Bình ắc quy bên mương, sân vận động, và chiếc vòng “điện sinh học”.', 'A battery by the ditch, a stadium, and a “bio-electric” bracelet.'),
        questions: [
          mc('b11lu-a1', 'real-world',
            q('Chú rủ con ra mương chích cá bằng bình ắc quy: “Lươn điện làm được thì mình làm được.” Con làm gì?', 'An uncle invites you to stun fish in a ditch with a car battery rig: “If an electric eel can, so can we.” What do you do?'),
            [
              [q('Không đi, và kể ba mẹ: dễ bị giật chết, lại là việc bị cấm', 'Refuse and tell your parents: it can kill, and it is against the law'), q('Người đứng trong nước cũng nằm trên đường đi của điện.', 'Anyone in the water is in the current’s path too.'), true],
              [q('Đi theo nhưng mang ủng cao su và đứng xa một chút, vì đã có cao su thì điện không vào được chỗ nào nữa', 'Go along in rubber boots and stand a little way off, since with rubber on there is no way left for current to get in'), q('Lỡ trượt té xuống nước thì ủng còn che được gì?', 'If you slip in, what do boots still protect?')],
              [q('Đi, chỉ lấy cá to', 'Go, but take just big fish'), q('Dòng điện có chừa cá con ra không?', 'Does the current spare the young?')],
              [q('Đứng trên bờ coi', 'Watch from the bank'), q('Chú mà bị giật thì con làm gì được?', 'If he is shocked, what could you do?')]
            ],
            q('Đã có người chết vì chích cá. Thấy người bị giật dưới nước thì đừng nhảy xuống: ngắt điện, gọi 115.', 'People die this way. If someone is shocked in water, do not jump in: cut the power and call 115.'),
            { svg: figA1, alt: q('Bình ắc quy bên mương nước.', 'A battery beside a ditch.') }),
          mc('b11lu-a2', 'connect',
            q('Trong sân vận động, một người hô nghe rất nhỏ. Hàng nghìn người hô đúng một nhịp thì cả phố nghe. Giống điều gì trong bài?', 'In a stadium one voice is faint. Thousands shouting on one beat are heard streets away. What in the lesson is this like?'),
            [
              [q('Lớp mỡ quanh cơ quan điện', 'Fat around the electric organ'), q('Lớp mỡ làm to lên hay che bớt?', 'Does fat amplify or shield?')],
              [q('Con mồi bị co cứng', 'Prey going stiff'), q('Đó là bên phát hay bên nhận?', 'Is that the sender or the receiver?')],
              [q('Bơm ion qua màng', 'Ions pumped across a membrane'), q('Bơm làm việc lúc nghỉ hay lúc phóng?', 'Does pumping happen at rest or during a shock?')],
              [q('Rất nhiều tế bào yếu, cùng bật đúng lúc', 'A great many weak cells switching on at the same instant'), q('Từng cái nhỏ, đúng nhịp thì cộng lại.', 'Each is small, but on one beat they add up.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiếng hô toả ra khắp nơi. Tế bào điện xếp cùng một hướng nên điện chạy dọc theo thân.', 'The picture breaks at one point: shouts spread everywhere. Electric cells all face one way, so current runs along the body.'),
            { svg: figA2, alt: q('Nhiều người đứng cạnh nhau.', 'Many people side by side.') }),
          {
            id: 'b11lu-a3', type: 'open', kind: 'explain',
            prompt: q('Có người bán vòng tay “điện sinh học”: “Lươn điện có điện, người cũng có điện, đeo vào là hết cao huyết áp.” Bà muốn mua. Con nói gì với bà?', 'A seller offers a “bio-electric” bracelet: “Eels have electricity, people do too, so wear it and high blood pressure goes.” Grandma wants one. What do you tell her?'),
            figure: { svg: figA3, alt: q('Vòng tay và tia điện.', 'A bracelet and a spark.') },
            points: [
              q('Nói đúng phần đúng: cơ thể có điện thật, nhưng rất nhỏ, để truyền tin.', 'Grant what is true: bodies do have electricity, but tiny, for signals.'),
              q('Chỉ chỗ sai: có điện không có nghĩa là vòng chữa được bệnh; phải có thử nghiệm.', 'Point out the leap: having electricity does not mean a bracelet cures; that needs trials.'),
              q('Khuyên bà uống thuốc đều, hỏi bác sĩ trước khi mua.', 'Ask her to keep taking her tablets and check with a doctor first.')
            ],
            model: q('Bà ơi, người mình có điện thật, tim đập cũng nhờ điện, mà nó nhỏ xíu để truyền tin thôi. Cái vòng này đâu có ai thử coi nó hạ huyết áp được không. Bà khoan mua, để con đưa bà đi hỏi bác sĩ. Mà bà nhớ uống thuốc đều nha, đừng bỏ bữa nào.', 'Grandma, we really do have electricity; it even makes the heart beat. But it is tiny and just carries signals. No one has shown this bracelet lowers blood pressure. Please wait and I will come with you to ask the doctor. And do keep taking your tablets every day.'),
            explain: q('Mẹo bán hàng hay gặp: nói một điều đúng trước, rồi nối vào một lời hứa không có bằng chứng.', 'A common sales trick: say one true thing, then tie it to a promise with no evidence.')
          }
        ],
        mission: q('Lấy một đèn pin dùng đúng hai viên pin. Đoán trước: quay ngược một viên thì đèn sáng, yếu hay tắt? Thử vài giây rồi lắp lại cho đúng. Chỉ làm với pin 1,5 V, không nối tắt hai đầu.', 'Take a torch that uses exactly two batteries. Guess first: turn one round and will it shine, dim or go out? Try for a few seconds, then put it right. Use 1.5 V batteries and never join the two ends directly.')
      },
      review: {
        cards: [
          { id: 'b11lu-r1', front: q('Tế bào điện vốn là tế bào gì?', 'What were electric cells originally?'), back: q('Tế bào cơ.', 'Muscle cells.') },
          { id: 'b11lu-r2', front: q('Vì sao chỉ một mặt mở kênh?', 'Why does just one face open?'), back: q('Để hai mặt chênh nhau, có điện áp.', 'So the faces differ and make a voltage.') },
          { id: 'b11lu-r3', front: q('Nối tiếp cho cái gì tăng?', 'What does series stacking raise?'), back: q('Điện áp.', 'Voltage.') },
          { id: 'b11lu-r4', front: q('Song song cho cái gì tăng?', 'What do parallel rows raise?'), back: q('Dòng điện.', 'Current.') },
          { id: 'b11lu-r5', front: q('Xung yếu để làm gì?', 'What are weak pulses for?'), back: q('Dò đường trong nước đục.', 'Sensing the way in muddy water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
