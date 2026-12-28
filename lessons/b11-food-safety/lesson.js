/* Lesson: b11-food-safety — Vệ sinh an toàn thực phẩm (Chuyên đề Sinh học 11). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-food-safety/kitchen-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#fb923c', GM = '#86efac', PU = '#a855f7';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function germ(x, y, c) { return rect(x - 11, y - 6, 22, 12, c || GM, 6); }
  function pot(x, c) { return rect(x - 32, 54, 64, 42, c || '#94a3b8', 8) + path('M' + (x - 38) + ',54 H' + (x + 38) + ' M' + x + ',52 V44', INK, 5); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function clock(x) { return '<circle cx="' + x + '" cy="64" r="22" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',52 V64 H' + (x + 9), INK, 4); }
  function fridge(x) { return rect(x - 22, 22, 44, 82, '#dbeafe', 5) + path('M' + (x - 22) + ',50 H' + (x + 22) + ' M' + (x + 12) + ',32 V42 M' + (x + 12) + ',58 V74', INK, 4); }
  function board(x, c) { return rect(x - 26, 58, 52, 34, c, 6) + dot(x + 17, 75, 3, INK); }
  function knife(x) { return path('M' + x + ',34 V58', '#64748b', 9) + path('M' + x + ',62 V82', INK, 8); }
  function meat(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="28" ry="17" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(pot(92) + path('M76,34 Q70,28 76,20 M108,34 Q102,28 108,20', '#94a3b8', 4) + sep(150) + clock(186) + sep(222) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figThree = centred(germ(66, 50) + germ(82, 70) + germ(62, 88) + sep(112) + rect(136, 48, 32, 50, '#fde047', 5) + rect(144, 32, 16, 16, '#64748b', 2) + sep(192) + meat(240, 72, '#d6b98c') + path('M232,56 Q226,42 234,32 M252,56 Q260,46 256,34', GN, 5), 41);
  var figZone = card(rect(58, 22, 18, 82, '#fff', 9) + rect(58, 46, 18, 34, OR, 1) + big(114, 54, '60', RD, 26) + big(114, 92, '5', BL, 26) + sep(146) + germ(172, 64) + path('M194,64 H214 M207,57 L214,64 L207,71', INK, 4) + germ(240, 50) + germ(240, 78) + sep(270) + clock(306), 126);
  var figToxin = centred(pot(88) + path('M74,34 Q68,28 74,20 M104,34 Q98,28 104,20', RD, 4) + sep(142) + germ(178, 64) + cross(178, 64, 15) + sep(212) + dot(240, 48, 7, PU) + dot(262, 66, 7, PU) + dot(238, 84, 7, PU), 41);

  /* learning part 2 */
  var figClean = card(path('M50,36 H84 V48', '#64748b', 9) + path('M84,58 V96', BL, 6) + sep(110) + board(152, '#fca5a5') + sep(194) + board(236, '#bbf7d0') + sep(278) + tick(312, 62), 126);
  var figCook = card(meat(84, 66, '#a16207') + path('M84,64 V24', '#64748b', 5) + sep(128) + big(174, 80, '70', RD, 42) + sep(220) + tick(256, 62), 126);
  var figCold = centred(clock(66) + big(114, 78, '2', INK, 38) + sep(138) + fridge(176) + sep(214) + germ(246, 50) + germ(246, 78), 50);

  /* where you meet it */
  var figLabel = centred(rect(46, 30, 56, 68, '#fff', 4) + path('M56,46 H92 M56,60 H84 M56,74 H92', '#94a3b8', 4) + sep(122) + '<path d="M144,40 Q172,24 200,40 V92 Q172,108 144,92 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + sep(222) + cross(252, 64, 16), 42);
  var figMarket = centred(path('M44,46 H112 L102,92 H54 Z M58,46 Q78,12 98,46', INK, 5) + sep(132) + meat(172, 66, '#fca5a5') + sep(212) + fridge(250), 42);

  /* questions */
  var figC1 = card(meat(80, 66, '#ef4444') + sep(124) + '<circle cx="164" cy="66" r="22" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + dot(156, 60, 3, INK) + dot(170, 72, 3, INK) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(pot(90) + sep(142) + fridge(178) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(pot(92, '#fde68a') + path('M78,34 Q72,28 78,20 M106,34 Q100,28 106,20', '#94a3b8', 4) + sep(146) + tick(180, 62) + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(meat(82, 66, '#bfdbfe') + path('M74,56 L90,76 M90,56 L74,76', '#fff', 4) + sep(124) + clock(160) + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(rect(48, 42, 30, 44, '#fed7aa', 4) + rect(88, 42, 30, 44, '#bbf7d0', 4) + sep(136) + fridge(174) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(germ(66, 64) + germ(96, 64) + sep(122) + clock(158) + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(50, 38, 34, 50, '#fdba74', 3) + sep(104) + '<path d="M128,32 H176 L170,100 H134 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M134,56 H170', BL, 5) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card('<circle cx="74" cy="54" r="22" fill="#d9f99d" stroke="' + INK + '" stroke-width="3"/>' + path('M62,50 H69 M79,50 H86 M66,66 Q74,58 82,66', INK, 4) + sep(116) + '<path d="M138,32 H178 L173,100 H143 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(dot(60, 64, 8, OR) + path('M70,58 L94,42 M70,70 L94,86', '#94a3b8', 4) + dot(104, 40, 8, OR) + dot(104, 88, 8, OR) + path('M114,36 L140,28 M114,44 L140,52 M114,84 L140,76 M114,92 L140,100', '#94a3b8', 4) + dot(150, 26, 7, OR) + dot(150, 54, 7, OR) + dot(150, 76, 7, OR) + dot(150, 102, 7, OR) + sep(180) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(rect(46, 34, 76, 60, '#e0f2fe', 6) + '<ellipse cx="84" cy="64" rx="27" ry="13" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3"/>' + sep(142) + path('M164,46 H204 V92 H164 Z M164,60 H204 M184,46 V60', INK, 4) + sep(226) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(clock(72) + sep(108) + fridge(144) + sep(180) + germ(212, 64) + cross(212, 64, 15) + sep(244) + tick(278, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-food-safety',
    version: 1,
    minutes: 45,
    summary: q('Thức ăn gây bệnh vì vi sinh vật, độc tố hoặc hoá chất. Để ấm lâu thì vi khuẩn tăng gấp đôi liên tục. Đun lại không phá được mọi độc tố.', 'Food makes us ill through germs, toxins or chemicals. Left warm, germs keep doubling. Reheating does not destroy every toxin.'),
    terms: [q('ngộ độc thực phẩm', 'food poisoning'), q('vi sinh vật', 'microorganism'), q('độc tố', 'toxin'), q('vùng nhiệt độ nguy hiểm', 'temperature danger zone')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Đa khoa Hòa Bình', verified: '2026-12-27', title: q('Ngộ độc thực phẩm: nguyên nhân và cách phòng tránh', 'Food poisoning: causes and prevention (Vietnamese)'), url: 'https://www.youtube.com/watch?v=252R4sQp0BE' },
      { kind: 'video', lang: 'en', source: 'Central District Health - CDH', verified: '2026-12-27', title: q('Giữ món ăn an toàn: thời gian và nhiệt độ (tiếng Anh)', 'Basic Food Safety - Part 2: Holding Time and Temperatures'), url: 'https://www.youtube.com/watch?v=DXmgTeu74bY' }
    ],
    steps: {
      hook: {
        scenario: q('Nồi thịt kho để quên trên bếp từ trưa. Tối, bố đun sôi sùng sục 15 phút. Vi khuẩn chết sạch, vậy mà ăn xong cả nhà vẫn nôn.', 'A pot of stewed pork was forgotten on the stove since noon. At night Dad boils it hard for 15 minutes. The germs are all dead, yet the family is sick after dinner.'),
        prompt: q('Thứ gì còn lại trong nồi?', 'What was left in the pot?'),
        figure: { svg: figHook, alt: q('Nồi thịt bốc hơi và đồng hồ.', 'A steaming pot and a clock.') },
        options: [
          { text: q('Mùi ôi làm người ta buồn nôn', 'A stale smell that turns stomachs') },
          { text: q('Chất do vi khuẩn đã nhả ra', 'Something the germs had released') },
          { text: q('Dầu mỡ bị cháy khi đun lâu', 'Fat that burned while boiling') }
        ],
        answer: 2,
        reveal: q('Suốt buổi chiều ấm, vi khuẩn sinh sôi rồi nhả độc tố vào nước thịt. Đun sôi giết được vi khuẩn, nhưng có loại độc tố chịu được cả nước sôi. Giống như bắt được kẻ rải đinh mà đinh vẫn nằm trên đường. Cách chắc nhất là đừng để quên: ăn trong 2 giờ, hoặc cất lạnh.', 'All that warm afternoon germs multiplied and let toxin into the gravy. Boiling killed the germs, but some toxins survive even boiling water. It is like catching the person who scattered nails while the nails stay on the road. The surest way is not to forget it: eat within 2 hours, or chill it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-food-safety/kitchen-lab',
        tasks: [
          { id: 'b11fs-t1', auto: true, text: q('Mở Thủ phạm là ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who did it. Get 4 cases right on the first guess.') },
          { id: 'b11fs-t2', auto: true, text: q('Mở Bên nào nhiều hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which has more. Get 4 cases right on the first guess.') },
          { id: 'b11fs-t3', auto: false, text: q('Cùng người lớn xem tủ lạnh nhà mình: đồ sống có nằm dưới đồ chín không, món nào quá hạn? Làm xong thì đánh dấu.', 'With an adult, look in your fridge: is raw food below cooked food, and is anything out of date? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao thức ăn gây bệnh', 'Why food makes us ill'), items: [
              { svg: figThree, alt: q('Vi khuẩn, chai hoá chất, củ khoai mọc mầm.', 'Germs, a chemical bottle, a sprouting potato.'), text: q('Ba nhóm thủ phạm: **vi sinh vật**, **hoá chất** lẫn vào, và **chất độc có sẵn** như trong mầm khoai tây.', 'Three culprits: **germs**, **chemicals** that got in, and **natural poisons** like those in potato sprouts.') },
              { svg: figZone, alt: q('Nhiệt kế tô khoảng 5 đến 60, một con thành hai.', 'A thermometer shaded 5 to 60; one germ becoming two.'), text: q('Từ **5 đến 60 °C** là **vùng nguy hiểm**. Chỗ ấm nhất, có loài chừng **20 phút** đã gấp đôi.', 'From **5 to 60 °C** is the **danger zone**. Where it is warmest, some double in about **20 minutes**.') },
              { svg: figToxin, alt: q('Nồi sôi, vi khuẩn bị gạch, chấm tím còn lại.', 'A boiling pot, a crossed-out germ, purple dots left.'), text: q('Đun sôi **giết vi khuẩn**, nhưng vài loại **độc tố** chúng đã nhả ra thì **không mất**.', 'Boiling **kills bacteria**, but some **toxins** they have released **stay behind**.') }
          ] },
          { type: 'check', question: mc('b11fs-c1', 'explain',
            q('Miếng bò nguyên khối chỉ cần áp chảo chín kĩ mặt ngoài đã đỡ lo nhiều. Chả bò xay mà giữa còn đỏ thì nguy hiểm hơn hẳn. Vì sao?', 'A whole piece of beef well seared outside is far less worrying. A mince patty still red inside is much riskier. Why?'),
            [
              [q('Thịt xay để lâu hơn nên hết dinh dưỡng', 'Mince is older, so its goodness is gone'), q('Hết dinh dưỡng thì có làm đau bụng không?', 'Would lost goodness give a tummy ache?')],
              [q('Xay trộn vi khuẩn mặt ngoài vào giữa', 'Mincing mixes surface germs into the middle'), q('Khối thịt nguyên thì chúng chủ yếu bám bên ngoài.', 'On a whole piece they mostly sit outside.'), true],
              [q('Máy xay làm thịt nóng lên và chín dở', 'The mincer warms the meat and half cooks it'), q('Máy xay có nóng tới mức làm chín thịt không?', 'Does a mincer get hot enough to cook?')],
              [q('Chả bò có gia vị nên vi khuẩn thích hơn', 'Patties have spices, which germs like better'), q('Miếng thịt nguyên cũng ướp gia vị được mà?', 'A whole piece can be spiced too, can it not?')]
            ],
            q('Vì vậy chả, xúc xích, nem đều phải chín tới tận giữa. Trẻ nhỏ, người già, người mang thai nên ăn chín cả miếng thịt nguyên.', 'So patties, sausages and rolls must be cooked right through. Small children, older people and anyone pregnant should have whole pieces fully cooked too.'),
            { svg: figC1, alt: q('Miếng thịt nguyên và viên thịt xay.', 'A whole piece of meat and a mince patty.') }) },
          { type: 'chain', title: q('Chặn ở từng bước', 'Stop it at each step'), items: [
              { svg: figClean, alt: q('Vòi nước, hai cái thớt khác màu.', 'A tap and two boards of different colours.'), text: q('**Rửa tay** và dụng cụ. **Đồ sống** và **đồ chín** dùng **thớt riêng**, để xa nhau.', '**Wash hands** and tools. Keep **raw** and **cooked** food apart, on **separate boards**.') },
              { svg: figCook, alt: q('Que đo cắm vào giữa miếng thịt, số 70.', 'A probe in the middle of the meat, the number 70.'), text: q('Nấu tới khi **chỗ giữa** đạt ít nhất **70 °C**. Màu sắc có thể đánh lừa, **nhiệt kế** thì không.', 'Cook until **the middle** reaches at least **70 °C**. Colour can fool you; a **thermometer** does not.') },
              { svg: figCold, alt: q('Đồng hồ số 2, tủ lạnh, vi khuẩn vẫn còn.', 'A clock and 2, a fridge, germs still there.'), text: q('Nấu xong: ăn **trong 2 giờ**, hoặc cất **dưới 5 °C**. Lạnh làm chúng **chậm lại**, **không giết** chúng.', 'Once cooked: eat **within 2 hours** or keep **below 5 °C**. Cold **slows** germs; it does **not kill** them.') }
          ] },
          { type: 'check', question: mc('b11fs-c2', 'predict',
            q('Nồi canh lớn vừa sôi, đậy nắp kín rồi cho cả nồi vào tủ lạnh. Bốn giờ sau, chỗ giữa nồi thế nào?', 'A big pot of soup has just boiled. It goes into the fridge whole, lid on. How is the middle four hours later?'),
            [
              [q('Lạnh ngắt như mọi thứ khác trong tủ', 'Ice cold like all else in there'), q('Nhiệt ở giữa nồi thoát ra bằng đường nào?', 'How does heat get out of the middle?')],
              [q('Đã đông thành đá ở chính giữa nồi', 'Frozen solid right in the centre'), q('Ngăn mát lạnh tới mức nào?', 'How cold is the fridge part?')],
              [q('Còn âm ấm, vi khuẩn mọc được', 'Still lukewarm, so germs can grow'), q('Nồi càng to, giữa nồi càng nguội chậm.', 'The bigger the pot, the slower its middle cools.'), true],
              [q('Vẫn nóng sôi vì đã đậy kín nắp', 'Still boiling hot, as the lid is on'), q('Nắp có tạo thêm nhiệt cho canh không?', 'Does a lid make any new heat?')]
            ],
            q('Nên múc ra các hộp nông, để bớt nóng rồi cất ngay. Cả nồi nóng còn làm các món khác trong tủ ấm lên.', 'Ladle it into shallow boxes, let the steam go, then put them away soon. A hot pot also warms the other food in there.'),
            { svg: figC2, alt: q('Nồi canh và tủ lạnh.', 'A pot of soup and a fridge.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figLabel, alt: q('Nhãn hàng, cái hộp phồng, dấu gạch.', 'A label, a swollen tin, a cross.'), text: q('Đọc nhãn: **hạn dùng**, nơi làm, cách cất. Hộp **phồng** hay rỉ thì **bỏ, đừng nếm thử**.', 'Read the label: **use-by date**, maker, storage. A **swollen** or rusty tin: **throw it out, do not taste**.') },
              { svg: figMarket, alt: q('Giỏ đi chợ, miếng thịt, tủ lạnh.', 'A shopping basket, meat, a fridge.'), text: q('Đi chợ mùa nóng: mua **thịt cá sau cùng**, về nhà **cất lạnh trước tiên**.', 'Shopping in hot weather: buy **meat and fish last**, and **chill them first** at home.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi vi khuẩn gấp đôi đều đặn. Thật ra tốc độ tuỳ loài, món ăn, độ ẩm và nhiệt độ.', 'Here germs double at a steady pace. Real speed depends on the kind, the food, moisture and warmth.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đồng hồ, tủ lạnh, vi khuẩn bị chặn.', 'A clock, a fridge, a germ stopped.') },
        keyPoints: [
          { svg: figZone, alt: q('Vùng 5 đến 60 °C.', 'The 5 to 60 °C zone.'), text: q('Càng ấm lâu, càng nhiều vi khuẩn.', 'More warm time, more germs.') },
          { svg: figToxin, alt: q('Đun lại chưa chắc cứu được.', 'Reheating may not save it.'), text: q('Độc tố có thể vẫn còn.', 'Toxin may still be there.') },
          { svg: figClean, alt: q('Sạch, tách, chín, lạnh.', 'Clean, separate, cook, chill.'), text: q('Bốn bước trong mọi gian bếp.', 'Four steps for any kitchen.') }
        ],
        links: [
          { lesson: 'b11-digestion', note: q('Acid dạ dày giết bớt vi khuẩn, nhưng không giết hết khi thức ăn quá bẩn.', 'Stomach acid kills some germs, but not all when food is badly contaminated.') },
          { lesson: 'b10-microbes', note: q('Vi khuẩn chia đôi rất nhanh khi đủ ấm, ẩm và có thức ăn.', 'Bacteria split very fast when warm, moist and fed.') }
        ]
      },
      practice: {
        questions: [
          mc('b11fs-p1', 'find-error',
            q('Một bạn viết: “Món này thơm, nếm một miếng thấy bình thường, vậy là an toàn.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “It smells nice and one bite tastes normal, so it is safe.” Where is the slip?'),
            [
              [q('Phải nếm ba miếng trở lên mới chắc', 'It takes at least three bites to be sure'), q('Nếm thêm thì nuốt thêm cái gì?', 'What more do you swallow with more bites?')],
              [q('Phải ngửi lúc món đã nguội hẳn', 'One should smell it once it has gone cold'), q('Mùi của cái gì mới là thứ cần tìm?', 'Whose smell are you looking for?')],
              [q('Món có mùi thơm mới là món nguy hiểm', 'It is the nice-smelling food that is risky'), q('Vậy cơm vừa chín thơm lừng thì sao?', 'What about fragrant fresh rice?')],
              [q('Nhiều vi khuẩn gây bệnh không để lại mùi lạ', 'Many harmful germs leave no odd smell'), q('Loài làm ôi thiu và loài gây bệnh thường khác nhau.', 'Spoilers and disease germs are often different kinds.'), true]
            ],
            q('Ngược lại, món đã có mùi lạ thì chắc chắn bỏ. Mũi chỉ giúp loại bớt, không giúp cấp giấy an toàn.', 'The other way round, food with an odd smell must go. Your nose can rule food out, but it cannot certify it safe.'),
            { svg: figP1, alt: q('Nồi thức ăn thơm và dấu tích.', 'A nice-smelling pot and a tick.') }),
          mc('b11fs-p2', 'what-if',
            q('Nhà con hay rã đông gà trong ngăn mát qua đêm. Nếu để con gà đông đá trên bàn bếp cả ngày hè thì khác gì?', 'You usually thaw chicken overnight in the fridge. What if a frozen chicken sat on the kitchen table all summer day?'),
            [
              [q('Chẳng khác gì, chỉ nhanh hơn một chút', 'No difference, just a little faster'), q('Da gà ấm bao lâu trước khi giữa tan đá?', 'How long is the skin warm before the middle thaws?')],
              [q('Vi khuẩn đã chết hết từ lúc đông đá', 'The germs all died when it was frozen'), q('Đông đá giết chúng, hay chỉ cho chúng ngủ?', 'Does freezing kill them, or put them to sleep?')],
              [q('Lớp ngoài ấm từ lâu khi bên trong còn đá', 'The outside is long warm while the inside is ice'), q('Vi khuẩn ở da có cả buổi để sinh sôi.', 'Germs on the skin get hours to multiply.'), true],
              [q('Thịt gà sẽ tự chín dần vì nắng nóng', 'The chicken slowly cooks in the summer heat'), q('Trời nóng nhất cỡ bao nhiêu độ?', 'How hot does the hottest day get?')]
            ],
            q('Cần gấp thì ngâm gà bọc kín trong nước lạnh, thay nước nhiều lần, hoặc dùng lò vi sóng rồi nấu ngay.', 'In a hurry, soak it well wrapped in cold water, changing the water often, or use a microwave and cook at once.'),
            { svg: figP2, alt: q('Con gà đông đá và đồng hồ.', 'A frozen chicken and a clock.') }),
          mc('b11fs-p3', 'explain',
            q('Bếp ăn của trường cất một hộp nhỏ của từng món trong tủ lạnh suốt 24 giờ sau bữa ăn, rồi mới bỏ. Để làm gì?', 'A school kitchen keeps a small box of every dish in the fridge for 24 hours after the meal, then throws it out. What for?'),
            [
              [q('Để hôm sau hâm lại cho những bạn nào nghỉ học bữa đó ăn bù', 'To warm up the next day for pupils who missed that meal'), q('Hộp bé xíu ấy đủ cho mấy người ăn?', 'How many would that tiny box feed?')],
              [q('Để lỡ có ai ốm thì xét nghiệm được món nào là thủ phạm', 'So if somebody falls ill later, each dish can be tested'), q('Không còn mẫu thì chỉ đoán mò.', 'With no sample one can just guess.'), true],
              [q('Để xem món nào để lâu ngon hơn rồi nấu nhiều hơn lần sau', 'To see which dish keeps its taste, and cook more of it'), q('Vậy cần gì giữ cả món canh, món rau?', 'Then why keep the soup and the greens too?')],
              [q('Để vi khuẩn trong hộp chết dần vì lạnh rồi mới dám đem bỏ', 'To let the cold slowly kill the germs before binning it'), q('Tủ lạnh có giết được chúng không?', 'Does a fridge kill them?')]
            ],
            q('Ở nhà cũng vậy: nếu nghi bị ngộ độc, giữ lại phần thức ăn thừa trong túi kín và ghi giờ đã ăn, đưa cho bác sĩ.', 'The same at home: if you suspect food poisoning, keep the leftovers in a closed bag, note when they were eaten, and give both to the doctor.'),
            { svg: figP3, alt: q('Hộp thức ăn mẫu và tủ lạnh.', 'Sample boxes and a fridge.') }),
          {
            id: 'b11fs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Miếng chả có 10 vi khuẩn, để ngoài trời ấm. Cứ 20 phút số vi khuẩn gấp đôi. Sau 2 giờ có bao nhiêu con?', 'A slice of meat loaf has 10 germs and sits in the warmth. Every 20 minutes the number doubles. How many are there after 2 hours?'),
            figure: { svg: figP4, alt: q('Vi khuẩn và đồng hồ.', 'Germs and a clock.') },
            answer: 640, tolerance: 0, unit: q('con', 'germs'),
            commonErrors: [
              { value: 120, feedback: q('Con nhân với số lần. Gấp đôi nhiều lần liền thì sao?', 'You multiplied by the number of times. What do repeated doublings do?') },
              { value: 80, feedback: q('Con mới tính một giờ. Đề cho mấy giờ?', 'That is one hour. How many does the question give?') }
            ],
            wrongFeedback: q('2 giờ có mấy lần 20 phút?', 'How many 20-minute spells are in 2 hours?'),
            hint: q('6 lần gấp đôi: nhân 2 sáu lần.', '6 doublings: times 2, six times over.'),
            explain: q('10 × 2 × 2 × 2 × 2 × 2 × 2 = 640. Để thêm 2 giờ nữa là hơn bốn mươi nghìn.', '10 × 2 × 2 × 2 × 2 × 2 × 2 = 640. Another 2 hours makes it over forty thousand.')
          },
          {
            id: 'b11fs-p5', type: 'order', kind: 'predict',
            prompt: q('Cả nhóm nôn sau buổi dã ngoại. Xếp lại chuyện đã xảy ra.', 'The whole group is sick after a picnic. Put what happened in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tay có vết mủ nặn nhân bánh', 'A hand with an infected cut shapes the filling') },
              { text: q('Bánh nằm trong ba lô nóng', 'The buns sit in a hot rucksack') },
              { text: q('Độc tố tích lại trong nhân', 'Toxin builds up in the filling') },
              { text: q('Vài giờ sau bữa ăn, cả nhóm nôn', 'Hours after eating, everyone vomits') }
            ],
            wrongFeedback: q('Vi khuẩn cần gì để sinh sôi trước khi có đủ chất độc?', 'What do germs need before there is enough toxin?'),
            hint: q('Tay, ba lô, độc tố, nôn.', 'Hand, rucksack, toxin, vomiting.'),
            explain: q('Cắt bước nào cũng được: đeo găng, che vết thương, hay mang túi đá. Nôn sớm chỉ sau vài giờ thường do độc tố có sẵn.', 'Any step can be cut: gloves, a covered wound, or an ice pack. Vomiting within a few hours often means ready-made toxin.')
          },
          mc('b11fs-p6', 'compute',
            q('Loại oresol nhà con mua ghi: “Pha 1 gói với 200 ml nước”. Bình chứa 800 ml thì cần mấy gói?', 'Your packet of rehydration salts says: “Mix 1 packet with 200 ml of water”. How many packets for an 800 ml bottle?'),
            [
              [q('4 gói', '4 packets'), q('800 : 200 = 4, đúng tỉ lệ trên bao bì.', '800 : 200 = 4, just as the packet says.'), true],
              [q('1 gói', '1 packet'), q('Một gói cho cả bình thì nhạt đi mấy lần?', 'With one for the whole bottle, how many times too weak?')],
              [q('8 gói', '8 packets'), q('Vậy mỗi gói được bao nhiêu ml nước?', 'Then how much water does each packet get?')],
              [q('2 gói', '2 packets'), q('Hai gói đủ cho bao nhiêu ml?', 'How many ml would two be right for?')]
            ],
            q('Pha quá đặc có thể hại trẻ nhỏ, quá loãng thì không đủ muối. Luôn đọc nhãn, vì có loại pha với cả lít. Pha rồi chỉ dùng trong 24 giờ.', 'Too strong can harm small children; too weak lacks salt. Always read the label, as some packets need a whole litre. Use the mix within 24 hours.'),
            { svg: figP6, alt: q('Gói oresol và cốc nước.', 'A packet of salts and a glass of water.') })
        ]
      },
      apply: {
        intro: q('Em bị nôn sau tiệc, tin đồn trong trường, và gói chả mua trên mạng.', 'A child sick after a party, a school rumour, and meat loaf bought online.'),
        questions: [
          mc('b11fs-a1', 'real-world',
            q('Sau tiệc, em con nôn và tiêu chảy nhiều lần. Giờ môi em khô, tiểu rất ít, người lừ đừ. Con nói với người lớn làm gì?', 'After a party your little sibling keeps vomiting with diarrhoea. Now the lips are dry, there is little pee, and they are drowsy. What should the adults do?'),
            [
              [q('Cho uống oresol từng ngụm, đưa đi khám ngay, kể rõ đã ăn gì', 'Sips of rehydration drink, a doctor at once, and say what was eaten'), q('Khô môi, tiểu ít, lừ đừ là dấu hiệu mất nước nặng.', 'Dry lips, little pee and drowsiness mean serious water loss.'), true],
              [q('Lấy thuốc cầm tiêu chảy của người lớn cho em uống nửa viên thôi', 'Give the child half of an adult pill for stopping the diarrhoea now'), q('Thuốc ấy có bù được nước đã mất không?', 'Does that pill put back lost water?')],
              [q('Không cho uống gì nữa, vì cứ uống vào là em lại nôn ra hết sạch', 'Stop all drinks, since whatever goes in just comes straight back up'), q('Nước mất đi mà không bù thì sao?', 'What if lost water is never replaced?')],
              [q('Để em ngủ một giấc thật dài tới sáng mai rồi mới tính tiếp', 'Let the child have a good long sleep and think again in the morning'), q('Lừ đừ vì mệt, hay vì thiếu nước?', 'Drowsy from tiredness, or from lack of water?')]
            ],
            q('Gọi 115 nếu khó gọi dậy, co giật, khó thở, hay nhìn đôi. Đừng móc họng ép nôn: em đang lừ đừ rất dễ sặc.', 'Call 115 for trouble waking, fits, hard breathing or double vision. Do not force vomiting with fingers: a drowsy child can choke.'),
            { svg: figA1, alt: q('Em bé mệt và cốc nước.', 'A poorly child and a glass.') }),
          mc('b11fs-a2', 'connect',
            q('Một bạn kể tin đồn cho hai bạn. Mỗi bạn ấy lại kể cho hai bạn khác. Tới giờ ra chơi, cả trường đều biết. Giống ý nào trong bài?', 'One pupil tells a rumour to two others. Each of them tells two more. By break the whole school knows. Which idea here is that like?'),
            [
              [q('Nấu chín tới tận giữa', 'Cook through to the middle'), q('Tin đồn có bị ai nấu chín không?', 'Is the rumour cooked by anyone?')],
              [q('Độc tố chịu được nước sôi', 'Some toxin survives boiling'), q('Chuyện này nói về độ bền hay về số lượng?', 'Is this about toughness, or about number?')],
              [q('Tách đồ sống khỏi đồ chín', 'Keep raw and cooked apart'), q('Ở đây có gì được tách ra không?', 'Is anything kept apart here?')],
              [q('Cứ một lúc lại gấp đôi', 'Doubling again and again'), q('Lúc đầu chậm, sau vài nhịp thì bùng lên.', 'Slow at first, then it suddenly explodes.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kể xong bạn ấy thôi, còn mỗi vi khuẩn mới sinh ra lại tiếp tục chia đôi.', 'The picture breaks at one point: a pupil may tell it once and stop, while every new germ goes on splitting.'),
            { svg: figA2, alt: q('Một chấm tách thành hai rồi bốn.', 'One dot becoming two, then four.') }),
          {
            id: 'b11fs-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con định mua chả hút chân không trên mạng, giao hai ngày không ướp lạnh: “Hết không khí thì vi khuẩn chết.” Con nói gì?', 'A friend wants vacuum-packed meat loaf online, two days in the post with no ice: “No air, so no germs.” What do you say?'),
            figure: { svg: figA3, alt: q('Gói chả hút chân không và thùng hàng.', 'A vacuum-packed loaf and a parcel.') },
            points: [
              q('Có loài sống không cần oxygen.', 'Some kinds live without oxygen.'),
              q('Chúng nhả độc tố rất mạnh, có khi không có mùi lạ.', 'They make a very strong toxin, at times with no odd smell.'),
              q('Nhãn ghi giữ lạnh thì phải giữ lạnh suốt đường.', 'If the label says chilled, it must stay chilled all the way.')
            ],
            model: q('Mình nói đừng mua. Hút chân không chỉ chặn loài cần khí thôi. Có loài lại thích chỗ không có oxygen, và chất độc của nó làm liệt cơ. Gói chả có thể trông vẫn bình thường. Hai ngày không lạnh là đủ lâu rồi. Mua chỗ có nhãn rõ, giữ lạnh, và nấu lại trước khi ăn.', 'I would say do not buy it. A vacuum just stops germs that need air. One kind likes places with no oxygen, and its poison paralyses muscles. The pack may look normal. Two days unchilled is long enough. Buy from a clearly labelled, chilled source and heat it before eating.'),
            explain: q('Bệnh này gọi là ngộ độc botulinum. Sau khi ăn mà sụp mí, nhìn đôi, khó nuốt, khó nói thì gọi 115 ngay, đừng chờ.', 'This illness is called botulism. If eyelids droop, or there is double vision or trouble swallowing or speaking after a meal, call 115 at once.')
          }
        ],
        mission: q('Hôm nay bấm giờ một món từ lúc nấu xong tới lúc ăn hay cất. Có quá 2 giờ không?', 'Today, time one dish from the end of cooking to being eaten or chilled. Did it pass 2 hours?')
      },
      review: {
        cards: [
          { id: 'b11fs-r1', front: q('Vùng nhiệt độ nguy hiểm?', 'The danger zone?'), back: q('Từ 5 đến 60 °C.', '5 to 60 °C.') },
          { id: 'b11fs-r2', front: q('Đun sôi lại có chắc an toàn không?', 'Does reboiling make food safe?'), back: q('Không, có độc tố chịu được nước sôi.', 'No, some toxins survive boiling.') },
          { id: 'b11fs-r3', front: q('Tủ lạnh có giết vi khuẩn không?', 'Does a fridge kill germs?'), back: q('Không, chỉ làm chúng chậm lại.', 'No, it just slows them.') },
          { id: 'b11fs-r4', front: q('Bốn bước giữ bếp an toàn?', 'Four steps for a safe kitchen?'), back: q('Sạch, tách riêng, nấu chín, giữ lạnh.', 'Clean, separate, cook, chill.') },
          { id: 'b11fs-r5', front: q('Hộp phồng thì làm gì?', 'What to do with a swollen tin?'), back: q('Bỏ đi, không nếm.', 'Throw it out untasted.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
