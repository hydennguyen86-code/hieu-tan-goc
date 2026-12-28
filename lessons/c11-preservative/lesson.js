/* Lesson: c11-preservative — Chất bảo quản: benzoic acid và pH, nitrite, sulfite, chống oxi hoá (Hoá học 11, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-preservative/keep-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function hexa(x, y, c) { return '<path d="M' + x + ',' + (y - 17) + ' L' + (x + 15) + ',' + (y - 8) + ' V' + (y + 9) + ' L' + x + ',' + (y + 18) + ' L' + (x - 15) + ',' + (y + 9) + ' V' + (y - 8) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="7" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bottle(x, c) { return '<path d="M' + (x + 9) + ',36 H' + (x + 23) + ' V48 L' + (x + 32) + ',58 V92 H' + x + ' V58 L' + (x + 9) + ',48 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function germ(x, y) { return '<rect x="' + (x - 13) + '" y="' + (y - 8) + '" width="26" height="16" rx="8" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 14) + ',' + y + ' Q' + (x + 20) + ',' + (y - 8) + ' ' + (x + 26) + ',' + y, INK, 2.5); }
  function wall(x) { return path('M' + x + ',36 V92 M' + (x + 10) + ',36 V92', '#f59e0b', 5); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bottle(66, RD) + '<path d="M118,62 H168 Q166,90 143,90 Q120,90 118,62 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + sep(188) + big(294, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figGerm = centred(germ(74, 50) + germ(122, 58) + germ(84, 82), 96);
  var figTwo = centred(hexa(76, 64, '#86efac') + path('M92,58 H104', INK, 3) + ball(111, 58, 6, '#fff') + sep(134) + hexa(168, 64, '#e2e8f0') + path('M184,58 H196', INK, 3) + path('M202,46 H214', RD, 4), 62);
  var figIn = centred(hexa(76, 64, '#86efac') + arr(98, 112, 64) + wall(122) + ball(152, 52, 6, RD) + ball(168, 70, 6, RD) + ball(150, 82, 6, RD), 83);

  /* learning part 2 */
  var figMeat = centred(rect(58, 48, 70, 26, '#fb7185', 13) + path('M52,61 H58 M128,61 H136', INK, 4), 106);
  var figFruit = centred(ball(80, 64, 20, OR) + ball(80, 64, 6, '#fff') + ball(126, 64, 20, OR) + ball(126, 64, 6, '#fff'), 97);
  var figOil = centred(bottle(62, YE) + ball(116, 50, 7, RD) + ball(130, 50, 7, RD) + ball(116, 78, 7, RD) + ball(130, 78, 7, RD), 101);

  /* learning part 3 */
  var figLabel = centred(rect(60, 38, 58, 52, '#fff', 3) + path('M70,50 H108 M70,64 H108 M70,78 H92', GY, 4), 111);
  var figCold = centred(rect(64, 36, 40, 56, '#e0f2fe', 5) + path('M64,56 H104 M72,44 V50 M72,64 V74', INK, 3) + bottle(120, RD), 92);

  /* questions */
  var figC1 = card(ball(76, 66, 18, '#fff') + bottle(110, '#bae6fd') + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figC2 = card(bottle(70, '#78350f') + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP1 = card(rect(62, 52, 46, 38, '#fecaca', 4) + path('M58,48 L96,34', INK, 5) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figP2 = card(ball(82, 64, 20, YE) + bottle(116, OR) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figP3 = card(rect(62, 50, 40, 42, '#a78bfa', 6) + rect(116, 50, 40, 42, '#c4b5fd', 6) + sep(176) + big(288, 84, '?', RED, 54), 126);
  var figP4 = card(rect(66, 38, 36, 54, '#bae6fd', 5) + path('M76,38 H92', INK, 5) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(66, 64, 8, GN) + arr(82, 98, 64) + ball(114, 54, 8, GN) + ball(114, 76, 8, GN) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA1 = card(rect(58, 48, 60, 18, RD, 9) + rect(58, 72, 60, 18, RD, 9) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M66,58 H112 L118,40 L132,44 L128,56 L122,56 V74 H66 Z" fill="#d6b98c" stroke="' + INK + '" stroke-width="3"/>' + ball(76, 84, 7, GY) + ball(112, 84, 7, GY) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M60,62 H128 Q126,92 94,92 Q62,92 60,62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M76,54 Q70,46 76,38 M94,54 Q88,46 94,38 M112,54 Q106,46 112,38', GY, 3) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figSummary = centred(hexa(76, 64, '#86efac') + arr(98, 112, 64) + wall(122) + ball(152, 52, 6, RD) + ball(168, 70, 6, RD) + ball(150, 82, 6, RD), 83);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-preservative',
    version: 1,
    minutes: 45,
    summary: q('Benzoic acid giữ được món chua vì ở đó nó không mang điện, lọt qua màng vi khuẩn rồi mới nhả H⁺. Món không chua thì phải giữ bằng cách khác.', 'Benzoic acid protects sour food because there it is uncharged, slips into bacteria and then releases H⁺. Food that is not sour needs another way.'),
    terms: [q('chất bảo quản', 'preservative'), q('benzoic acid', 'benzoic acid'), q('dạng chưa phân li', 'undissociated form'), q('chất chống oxi hoá', 'antioxidant')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bắp cải non', verified: '2026-12-27', title: q('Chất bảo quản thực phẩm có thực sự độc hại không?', 'Are food preservatives really harmful? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=y3CBly5F9Io' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Chất bảo quản có hại cho bạn không? (tiếng Anh)', 'Are food preservatives bad for you?'), url: 'https://www.youtube.com/watch?v=ZJU34yTJL4M' }
    ],
    steps: {
      hook: {
        scenario: q('Chai tương ớt mở nắp cả tháng trên bàn ăn vẫn ngon. Tô canh rau để qua một đêm đã thiu.', 'An opened bottle of chilli sauce sits on the table for a month and is fine. A bowl of vegetable soup is off after one night.'),
        prompt: q('Khác nhau chủ yếu ở đâu?', 'What is the main difference?'),
        figure: { svg: figHook, alt: q('Chai tương ớt và tô canh.', 'A bottle of chilli sauce and a bowl of soup.') },
        options: [
          { text: q('Ớt cay nên vi khuẩn sợ', 'Bacteria fear the hot chilli') },
          { text: q('Chai hẹp hơn tô', 'A bottle is narrower than a bowl') },
          { text: q('Tương ớt chua, lại có thêm chất bảo quản', 'The sauce is sour, with a preservative too') }
        ],
        answer: 2,
        reveal: q('Tương ớt có giấm nên khá chua, nhiều vi khuẩn đã khó sống. Nhà máy còn thêm một ít sodium benzoate. Điều lạ là chất này chỉ mạnh khi ở trong món chua: đổ cùng lượng ấy vào tô canh thì gần như phí. Bài này xem vì sao.', 'The sauce has vinegar, sour enough to trouble many bacteria. The factory adds a little sodium benzoate too. The odd thing is that it is strong just in sour food: put the same dose in the soup and it is nearly wasted. This lesson shows why.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-preservative/keep-lab',
        tasks: [
          { id: 'c11bq-t1', auto: true, text: q('Mở Benzoate gặp độ chua. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Benzoate meets sourness. Get 4 cases right on the first guess.') },
          { id: 'c11bq-t2', auto: true, text: q('Mở Giữ bằng cách nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Kept in which way. Get 4 cases right on the first guess.') },
          { id: 'c11bq-t3', auto: false, text: q('Đọc nhãn năm món trong bếp, tìm chữ “chất bảo quản” và mã số sau nó. Món nào không có, nó giữ bằng cách gì? Kể rồi đánh dấu.', 'Read the labels of five foods in the kitchen. Find “preservative” and its code. If there is none, how does it keep? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lọt vào rồi mới ra tay', 'In first, then strike'), items: [
              { svg: figGerm, alt: q('Ba con vi khuẩn.', 'Three bacteria.'), text: q('Đồ ăn hư phần lớn vì **vi khuẩn, nấm mốc**. Bảo quản là làm chúng **khó lớn**, không làm món hư **tươi lại**.', 'Food mostly spoils through **bacteria and mould**. Preserving makes it **hard for them to grow**; it cannot make bad food **fresh**.') },
              { svg: figTwo, alt: q('Hai dạng của benzoic acid.', 'Two forms of benzoic acid.'), text: q('**Benzoic acid** C₆H₅COOH có hai dạng: **nguyên vẹn**, và **ion** C₆H₅COO⁻. Càng **chua**, dạng nguyên vẹn càng nhiều.', '**Benzoic acid** C₆H₅COOH has two forms: **whole**, and the **ion** C₆H₅COO⁻. The more **sour**, the more stays whole.') },
              { svg: figIn, alt: q('Phân tử lọt qua màng, bên trong đầy H⁺.', 'A molecule through the membrane, H⁺ inside.'), text: q('Dạng nguyên vẹn **không mang điện** nên lọt qua **màng** vi khuẩn. Vào trong nó **nhả H⁺**, vi khuẩn yếu dần.', 'The whole form has **no charge**, so it slips through a bacterium’s **membrane**. Inside it **releases H⁺** and the bacterium weakens.') }
          ] },
          { type: 'check', question: mc('c11bq-c1', 'predict',
            q('Nhà máy nước ngọt đổ vào sodium benzoate, tức là dạng muối, chứ không đổ thẳng benzoic acid. Vì sao vậy?', 'A soft-drink factory adds sodium benzoate, the salt, and not benzoic acid itself. Why?'),
            [
              [q('Vì dạng muối có vị mặn, giúp cho nước ngọt bớt ngọt gắt mà lại đỡ phải tốn thêm nhiều đường', 'Because the salt tastes salty, making the drink less sickly and saving a good deal of sugar'), q('Mỗi lít chỉ có một nhúm nhỏ xíu, có đủ mặn không?', 'Is a tiny pinch per litre enough to taste salty?')],
              [q('Muối dễ tan, vào nước chua lại tự thành acid', 'The salt dissolves easily, then turns back into the acid in the sour drink'), q('Benzoic acid tan trong nước lạnh rất kém.', 'Benzoic acid dissolves poorly in cold water.'), true],
              [q('Vì acid ấy không có thật', 'That acid is not real'), q('Vậy hình lúc nãy vẽ chất gì?', 'Then what did the picture just show?')],
              [q('Vì muối thì không phải hoá chất', 'A salt is no chemical'), q('Muối ăn, nước, đường có phải chất hoá học không?', 'Are table salt, water and sugar chemicals?')]
            ],
            q('Nhiều thuốc cũng được làm ở dạng muối vì lẽ đó: dễ tan, dễ cân, dễ cất giữ.', 'Many medicines are made as salts for the same reason: easy to dissolve, weigh and store.'),
            { svg: figC1, alt: q('Bột trắng và chai nước.', 'White powder and a bottle.') }) },
          { type: 'chain', title: q('Mỗi chất một việc', 'A job for each'), items: [
              { svg: figMeat, alt: q('Cây xúc xích.', 'A sausage.'), text: q('**Nitrite** trong xúc xích, lạp xưởng **chặn vi khuẩn độc** và giữ **màu hồng**. Dùng quá liều thì **nguy hiểm**.', '**Nitrite** in sausages **holds back dangerous bacteria** and keeps the meat **pink**. Too much of it is **dangerous**.') },
              { svg: figFruit, alt: q('Hai lát trái cây sấy.', 'Two slices of dried fruit.'), text: q('**Sulfite** giữ trái cây sấy khỏi **thâm**. Một số người **hen suyễn** ăn vào có thể lên cơn, nên **phải ghi nhãn**.', '**Sulfites** keep dried fruit from **browning**. They can set off attacks in some people with **asthma**, so they **must be labelled**.') },
              { svg: figOil, alt: q('Chai dầu và các phân tử oxygen.', 'An oil bottle and oxygen molecules.'), text: q('Dầu mỡ **hôi** vì **oxygen**. **Chất chống oxi hoá**, như vitamin E, đứng ra phản ứng thay cho dầu.', 'Oils go **rancid** through **oxygen**. **Antioxidants** such as vitamin E react in place of the oil.') }
          ] },
          { type: 'check', question: mc('c11bq-c2', 'explain',
            q('Dầu mè hay đựng trong chai thuỷ tinh sẫm màu. Trong dầu đâu có nước cho vi khuẩn sống. Chai sẫm màu để làm gì?', 'Sesame oil often comes in dark glass. Oil has no water for bacteria to live in. So what is the dark glass for?'),
            [
              [q('Che cặn cho đẹp', 'To hide the dregs'), q('Dầu lọc trong rồi thì còn cần chai sẫm không?', 'Would clear, filtered oil not need it?')],
              [q('Giữ cho dầu ấm', 'To keep the oil warm'), q('Dầu ấm thì ôi nhanh hay chậm?', 'Does warm oil go off faster or slower?')],
              [q('Chặn ánh sáng, thứ giúp oxygen làm dầu hôi nhanh hơn', 'To block light, which helps oxygen turn the oil rancid faster'), q('Hôi dầu là chuyện của oxygen, không phải của vi khuẩn.', 'Rancid smells come from oxygen, not bacteria.'), true],
              [q('Để vi khuẩn ở trong chai không nhìn thấy đường, nhờ vậy mà không bơi tới được chỗ có dầu', 'So that bacteria in the bottle cannot see their way and never manage to swim over to the oil'), q('Vi khuẩn có mắt không?', 'Do bacteria have eyes?')]
            ],
            q('Ở nhà cũng vậy: đậy kín, cất chỗ mát và tối, xa bếp. Dầu đã hôi thì bỏ, đừng xào thêm hành cho át mùi.', 'Same at home: closed, cool, dark, away from the stove. Throw rancid oil out; do not hide the smell with fried onions.'),
            { svg: figC2, alt: q('Chai dầu sẫm màu.', 'A dark oil bottle.') }) },
          { type: 'chain', title: q('Đọc nhãn và cất đúng', 'Read the label, store it right'), items: [
              { svg: figLabel, alt: q('Nhãn thực phẩm.', 'A food label.'), text: q('Mỗi chất được phép có **mã số** và **mức tối đa**. Benzoate là **211**, nitrite là **250**.', 'Every permitted one has a **code** and a **maximum level**. Benzoate is **211**, nitrite is **250**.') },
              { svg: figCold, alt: q('Tủ lạnh và chai tương.', 'A fridge and a sauce bottle.'), text: q('“Không chất bảo quản” nghĩa là **mau hư hơn**, phải **giữ lạnh** kỹ hơn, chứ không phải an toàn hơn.', '“No preservatives” means it **spoils sooner** and needs **more careful chilling**, not that it is safer.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ benzoic acid như chỉ có một cách làm hại vi khuẩn. Thật ra nó còn cản trở việc tế bào lấy năng lượng.', 'We show one way benzoic acid harms bacteria. In fact it also gets in the way of how the cell takes energy.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: món này chua cỡ nào, và nó được giữ bằng cách gì?', 'Ask: how sour is this food, and in what way is it kept?') },
        keyPoints: [
          { svg: figTwo, alt: q('Hai dạng.', 'Two forms.'), text: q('Món càng chua, acid càng ở dạng nguyên vẹn.', 'The sourer the food, the more acid stays whole.') },
          { svg: figIn, alt: q('Lọt qua màng.', 'Through the membrane.'), text: q('Dạng nguyên vẹn lọt vào, rồi nhả H⁺.', 'The whole form gets in, then releases H⁺.') },
          { svg: figCold, alt: q('Giữ lạnh.', 'Keep it cold.'), text: q('Chất bảo quản làm chậm, không chặn hẳn.', 'Preservatives slow spoiling; they do not stop it.') }
        ],
        links: [
          { lesson: 'c11-carboxylic', note: q('Con đã biết nhóm –COOH là acid yếu, chỉ nhả bớt H⁺. Chính vì yếu nên nó mới có hai dạng.', 'You know –COOH is a weak acid that lets go of just some H⁺. Being weak is why it has two forms.') },
          { lesson: 'c11-ph', note: q('Con đã biết pH đo độ chua. Ở đây pH quyết định chất bảo quản mạnh hay yếu.', 'You know pH measures sourness. Here pH decides whether the preservative is strong or weak.') }
        ]
      },
      practice: {
        questions: [
          mc('c11bq-p1', 'find-error',
            q('Bạn nói: “Hộp thịt này có chất bảo quản, mở ra để ngoài cả tuần vẫn ăn được.” Nhầm ở đâu?', 'A friend says, “This tinned meat has preservatives, so once open it is fine on the shelf for a week.” Where is the slip?'),
            [
              [q('Trong hộp thịt không bao giờ có chất bảo quản, dòng chữ ở trên nhãn là in ra cho đẹp vậy thôi', 'There are never preservatives in tinned meat, and the words on the label are just for show'), q('Muốn biết trong hộp có gì thì đọc ở đâu?', 'Where do you look to learn what is in it?')],
              [q('Không nhầm', 'There is no slip'), q('Mở nắp ra thì cái gì bay vào?', 'What gets in once it is open?')],
              [q('Phải để tới một tháng', 'It lasts a month'), q('Hạn trên hộp tính cho hộp đã mở hay chưa mở?', 'Is the date for an opened tin or a sealed one?')],
              [q('Mở ra thì vi sinh vật mới tràn vào, chất bảo quản không chống nổi mãi', 'Once open, new microbes pour in, and preservatives cannot hold out for ever'), q('Chúng làm chậm lại, không chặn hẳn.', 'They slow things down; they do not stop them.'), true]
            ],
            q('Mở rồi thì trút sang hộp sạch, để tủ lạnh, ăn trong một hai ngày. Hộp phồng lên khi chưa mở thì bỏ luôn, đừng nếm thử.', 'Once open, move it to a clean box, refrigerate, and eat within a day or two. A tin that bulges unopened goes in the bin untasted.'),
            { svg: figP1, alt: q('Hộp thịt đã mở.', 'An opened tin of meat.') }),
          mc('c11bq-p2', 'what-if',
            q('Một loại nước cam có cả benzoate lẫn vitamin C. Để quên thùng nước trong cốp xe nóng suốt mấy tuần thì có thể sinh ra gì?', 'An orange drink contains both benzoate and vitamin C. A case of it is forgotten in a hot car boot for weeks. What may form?'),
            [
              [q('Rượu, uống vào say', 'Alcohol that makes you drunk'), q('Thiếu thứ gì thì đường không lên men được?', 'What must be there for sugar to ferment?')],
              [q('Thêm nhiều vitamin C', 'Plenty more vitamin C'), q('Nóng lâu thì vitamin C tăng hay giảm?', 'Does vitamin C rise or fall in heat?')],
              [q('Một lượng rất nhỏ benzene', 'A very small amount of benzene'), q('Nóng và ánh sáng làm chuyện đó nhanh hơn.', 'Heat and light speed that up.'), true],
              [q('Không có gì, vì các chất trong chai đã đóng kín thì không thể nào phản ứng với nhau được nữa', 'Nothing, since substances sealed in a bottle are no longer able to react with one another'), q('Đóng kín có ngăn được hai chất đang ở chung không?', 'Does a cap keep apart things already mixed?')]
            ],
            q('Cơ quan thực phẩm Hoa Kỳ từng đo, đa số ở mức rất thấp, chưa đáng lo, và vài hãng đã đổi công thức. Mình chỉ cần cất nước chỗ mát.', 'US food officials measured it: mostly at very low levels, not a worry, and some makers changed recipes. Just store drinks somewhere cool.'),
            { svg: figP2, alt: q('Mặt Trời và chai nước cam.', 'The Sun and an orange drink.') }),
          mc('c11bq-p3', 'explain',
            q('Hai hũ cà, cùng liều sodium benzoate. Hũ cà pháo muối chua để được lâu. Hũ cà luộc nhạt vài hôm đã nhớt. Vì sao?', 'Two jars of aubergine get the same dose of sodium benzoate. The sour pickled one keeps. The plain boiled one is slimy in days. Why?'),
            [
              [q('Cà luộc mềm hơn', 'Boiled ones are softer'), q('Dưa chua để lâu cũng mềm, có nhớt không?', 'Old pickles go soft too. Are they slimy?')],
              [q('Hũ nhạt không chua nên benzoate nằm ở dạng ion, khó vào vi khuẩn', 'The plain jar is not sour, so benzoate stays as ions that hardly enter bacteria'), q('Cùng liều, nhưng khác dạng.', 'Same dose, different form.'), true],
              [q('Vì cà pháo tròn hơn', 'Pickling ones are rounder'), q('Cắt lát trước khi muối thì có hư không?', 'Would slicing them first spoil them?')],
              [q('Vì vi khuẩn rất thích ăn cà đã luộc, còn món cà sống thì từ xưa tới nay không con nào thèm đụng', 'Because bacteria love aubergine once it is boiled, while no bacterium has ever touched a raw one'), q('Trái cà sống bỏ quên ngoài vườn có thối không?', 'Does a raw one left in the garden rot?')]
            ],
            q('Vì vậy nhà sản xuất phải đo pH rồi mới chọn chất. Bỏ bừa thêm nhiều benzoate vào món không chua vừa vô ích vừa quá liều.', 'So makers measure pH before choosing. Piling more benzoate into a food that is not sour is both useless and an overdose.'),
            { svg: figP3, alt: q('Hai hũ cà.', 'Two jars of aubergine.') }),
          {
            id: 'c11bq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nhãn ghi: mỗi lít nước ngọt có 150 mg sodium benzoate. Một lon 320 ml chứa bao nhiêu mg?', 'The label says each litre of drink holds 150 mg of sodium benzoate. How many mg are in a 320 ml can?'),
            figure: { svg: figP4, alt: q('Lon nước ngọt.', 'A can of drink.') },
            answer: 48, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 48000, feedback: q('Con quên đổi ml ra lít.', 'You forgot to turn ml into litres.') },
              { value: 470, feedback: q('Con cộng hai số khác đơn vị.', 'You added numbers with different units.') }
            ],
            wrongFeedback: q('320 ml là bao nhiêu lít?', 'How many litres is 320 ml?'),
            hint: q('0,32 × 150.', '0.32 × 150.'),
            explain: q('Lon ấy còn có hơn 30 g đường, gấp cả mấy trăm lần chất bảo quản. Lo cho sức khoẻ thì nên lo phần đường trước.', 'That can also holds over 30 g of sugar, hundreds of times more than the preservative. For your health, worry about the sugar first.')
          },
          {
            id: 'c11bq-p5', type: 'order', kind: 'predict',
            prompt: q('Benzoic acid làm vi khuẩn kiệt sức ra sao? Xếp thứ tự.', 'How does benzoic acid wear a bacterium out? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trong nước chua, acid ở dạng nguyên vẹn', 'In a sour liquid the acid stays whole') },
              { text: q('Phân tử lọt qua màng vi khuẩn', 'The molecule slips through the membrane') },
              { text: q('Bên trong bớt chua, nó nhả H⁺', 'Inside it is less sour, so it lets go of H⁺') },
              { text: q('Vi khuẩn tốn hết sức bơm H⁺ ra', 'The bacterium spends its strength pumping H⁺ out') }
            ],
            wrongFeedback: q('Phải vào được bên trong rồi mới nhả.', 'It must get inside before letting go.'),
            hint: q('Nguyên vẹn, lọt qua, nhả ra, kiệt sức.', 'Whole, through, release, worn out.'),
            explain: q('Acetic acid trong giấm và lactic acid trong dưa chua cũng làm khổ vi khuẩn bằng cách ấy.', 'Acetic acid in vinegar and lactic acid in pickles trouble bacteria in the same way.')
          },
          mc('c11bq-p6', 'compute',
            q('Ở một chai siro, chất bảo quản làm mốc mọc rất chậm: cứ 9 giờ mới tăng gấp đôi. Sau 45 giờ, lượng mốc gấp mấy lần?', 'In a bottle of syrup the preservative slows mould a lot: it takes 9 hours to double. After 45 hours, by what factor has it grown?'),
            [
              [q('32 lần', '32 times'), q('Năm lần gấp đôi: 2 × 2 × 2 × 2 × 2.', 'Doubled five times: 2 × 2 × 2 × 2 × 2.'), true],
              [q('10 lần', '10 times'), q('Con nhân 5 với 2. Mỗi lần là gấp đôi cái đang có.', 'You did 5 times 2. Each time doubles what is there.')],
              [q('5 lần', '5 times'), q('Đó là số lần gấp đôi.', 'That is how many doublings there are.')],
              [q('90 lần', '90 times'), q('Con nhân 45 với 2. Mấy giờ mới gấp đôi một lần?', 'You did 45 times 2. How often does it double?')]
            ],
            q('Chậm lại, chứ không dừng. Vì vậy có chất bảo quản mà vẫn có hạn dùng.', 'Slower, but not stopped. That is why food with preservatives still has a use-by date.'),
            { svg: figP6, alt: q('Mốc tăng gấp đôi.', 'Mould doubling.') })
        ]
      },
      apply: {
        intro: q('Xe xúc xích cổng trường, con ngựa gỗ, và cô bán bún.', 'A sausage cart, a wooden horse, and a noodle seller.'),
        questions: [
          mc('c11bq-a1', 'real-world',
            q('Tan học, xe đẩy bán xúc xích đỏ rực, bao trơn không nhãn, rẻ bằng nửa ngoài tiệm. Con quyết định sao?', 'After school a cart sells bright red sausages in a plain wrapper, no label, half the shop price. What do you decide?'),
            [
              [q('Không mua, vì không ai biết trong đó có gì và bao nhiêu', 'Do not buy: nobody can tell what is in it or how much'), q('Có nhãn thì còn có người chịu trách nhiệm.', 'A label means somebody is answerable.'), true],
              [q('Mua, vì thịt càng đỏ thì chứng tỏ là càng tươi, mà chiên lại trong dầu sôi thì chất gì cũng hết', 'Buy it, since redder meat is surely fresher, and frying in boiling oil removes any substance'), q('Thịt heo xay nấu chín thì tự nhiên có màu gì?', 'What colour is cooked minced pork naturally?')],
              [q('Mua một cây ăn thử trước', 'Buy one to try'), q('Nếm thử có biết được bao nhiêu phẩm màu không?', 'Can tasting tell you how much dye is in it?')],
              [q('Hỏi bạn khác ăn có sao chưa', 'Ask if others felt ill'), q('Có thứ phải nhiều năm mới gây hại, hỏi có ra không?', 'Some harm takes years. Would asking show it?')]
            ],
            q('Xúc xích có nhãn cũng nên ăn thưa: ăn nhiều thịt chế biến lâu năm làm tăng nguy cơ ung thư đại tràng.', 'Even labelled sausages are for now and then: lots of processed meat over the years raises the risk of bowel cancer.'),
            { svg: figA1, alt: q('Hai cây xúc xích đỏ.', 'Two red sausages.') }),
          mc('c11bq-a2', 'connect',
            q('Chuyện xưa: quân lính trốn trong con ngựa gỗ. Lính gác thấy ngựa hiền nên cho qua cổng. Vào thành rồi lính mới chui ra. Giống điều gì trong bài?', 'An old story: soldiers hid in a wooden horse. The guards saw a harmless horse and let it through. Once inside the city, out they came. What in the lesson is this like?'),
            [
              [q('Khô mực mất nước', 'Squid losing water'), q('Ở đây có gì bị hút ra không?', 'Is anything being drawn out here?')],
              [q('Dầu hôi vì oxygen', 'Oil going rancid'), q('Oxygen có phải trốn trong thứ gì không?', 'Did oxygen hide inside anything?')],
              [q('Cá hộp đậy kín', 'A sealed tin of fish'), q('Cổng thành này kín hay để lọt?', 'Was this gate tight, or did it let things in?')],
              [q('Acid không mang điện nên qua được màng, vào tới nơi mới bung H⁺ ra', 'The uncharged acid gets past the membrane and sets H⁺ loose once inside'), q('Phân tử hiền lành ấy là con ngựa gỗ.', 'The harmless-looking molecule is the horse.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lính có chủ ý. Phân tử thì không, nó chỉ trôi từ nơi đông sang nơi vắng.', 'The picture breaks at one point: soldiers have a plan. Molecules have none; they just drift from crowded to empty.'),
            { svg: figA2, alt: q('Con ngựa gỗ.', 'A wooden horse.') }),
          {
            id: 'c11bq-a3', type: 'open', kind: 'explain',
            prompt: q('Cô bán bún đầu ngõ khoe: “Có người chỉ cô bỏ chút hàn the, chả dai mà để được mấy ngày.” Cô rất thương con. Con nói gì?', 'The noodle seller on your lane, who is fond of you, says, “Someone told me a little borax makes the pork roll chewy and it keeps for days.” What do you say?'),
            figure: { svg: figA3, alt: q('Một tô bún.', 'A bowl of noodles.') },
            points: [
              q('Nói nhỏ nhẹ, riêng với cô, không làm cô mất mặt.', 'Speak gently and in private, so she does not lose face.'),
              q('Nói rõ: hàn the bị cấm trong thực phẩm, tích lại trong người, hại gan thận.', 'Be clear: borax is banned in food, builds up in the body and harms liver and kidneys.'),
              q('Gợi cách khác: làm vừa bán trong ngày, ướp lạnh, dùng phụ gia có nhãn được phép.', 'Offer another way: make a day’s worth, keep it cold, use labelled, permitted additives.')
            ],
            model: q('Cô ơi, con nói nhỏ cô nghe nha. Hàn the bị cấm bỏ vào đồ ăn đó cô, nó tích trong người, hại gan với thận, mà tụi con ăn chả cô hoài. Hay cô làm vừa đủ bán trong ngày, xay thịt lúc còn thật lạnh thì chả cũng dai. Còn dư thì cất tủ lạnh.', 'May I tell you something quietly? Borax is banned in food. It builds up in the body and harms the liver and kidneys, and we eat your pork roll all the time. You could make just enough for the day; meat ground while ice-cold turns out chewy too. Leftovers can go in the fridge.'),
            explain: q('Nếu biết chắc có nơi vẫn cố dùng, con kể ba mẹ để báo cơ quan an toàn thực phẩm. Đó là bảo vệ cả xóm, không phải mách lẻo.', 'If you know for sure somebody goes on using it, tell your parents so that food safety officers can be told. That protects the whole lane; it is not telling tales.')
          }
        ],
        mission: q('Cắt năm lát bánh mì không nhãn chất bảo quản, bỏ vào năm túi kín: để khô, nhỏ nước, nhỏ giấm, rắc muối, để tủ lạnh. Mỗi ngày chụp hình, không mở túi. Lát nào mốc trước? Xong thì bỏ cả túi.', 'Put five slices of preservative-free bread in five sealed bags: dry, with water, with vinegar, with salt, in the fridge. Take a photo each day without opening. Which goes mouldy first? Then bin the bags unopened.')
      },
      review: {
        cards: [
          { id: 'c11bq-r1', front: q('Benzoic acid mạnh nhất trong món nào?', 'In which food is benzoic acid strongest?'), back: q('Món chua.', 'Sour food.') },
          { id: 'c11bq-r2', front: q('Dạng nào lọt qua màng vi khuẩn?', 'Which form gets through the membrane?'), back: q('Dạng nguyên vẹn, không mang điện.', 'The whole, uncharged form.') },
          { id: 'c11bq-r3', front: q('Dầu mỡ bị hôi vì đâu?', 'What makes oils go rancid?'), back: q('Vì oxygen.', 'Oxygen.') },
          { id: 'c11bq-r4', front: q('Có chất bảo quản rồi, mở nắp có cần giữ lạnh không?', 'With preservatives, does an opened pack need chilling?'), back: q('Cần, vì chúng chỉ làm chậm.', 'Yes, as they just slow spoiling.') },
          { id: 'c11bq-r5', front: q('Hàn the có được bỏ vào đồ ăn không?', 'May borax be put in food?'), back: q('Không, bị cấm.', 'No, it is banned.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
