/* Lesson: c12-boba — Trân châu: hồ hoá và thoái hoá tinh bột (Hoá học 12, carbohydrate, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-boba/pearl-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', AQ = '#7dd3fc', BR = '#78350f';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function cup(x) { return '<path d="M' + x + ',44 H' + (x + 46) + ' L' + (x + 40) + ',92 H' + (x + 6) + ' Z" fill="#e7c9a0" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 28) + ',42 L' + (x + 34) + ',34', RD, 5) + ball(x + 15, 84, 5, BR) + ball(x + 27, 85, 5, BR) + ball(x + 21, 75, 5, BR); }
  function net(x, y) { return path('M' + x + ',' + (y - 16) + ' Q' + (x + 18) + ',' + (y - 32) + ' ' + (x + 34) + ',' + (y - 14) + ' Q' + (x + 48) + ',' + y + ' ' + (x + 68) + ',' + (y - 18) + ' M' + x + ',' + (y + 14) + ' Q' + (x + 20) + ',' + (y - 6) + ' ' + (x + 36) + ',' + (y + 14) + ' Q' + (x + 50) + ',' + (y + 28) + ' ' + (x + 68) + ',' + (y + 10), BL, 4) + ball(x + 14, y - 8, 5, AQ) + ball(x + 50, y - 22, 5, AQ) + ball(x + 54, y + 7, 5, AQ) + ball(x + 18, y + 19, 5, AQ); }
  function stack(x, y) { return path('M' + x + ',' + (y - 16) + ' H' + (x + 50) + ' M' + x + ',' + (y - 5) + ' H' + (x + 50) + ' M' + x + ',' + (y + 6) + ' H' + (x + 50) + ' M' + x + ',' + (y + 17) + ' H' + (x + 50), BL, 4); }
  function grain(x, y, r) { return ball(x, y, r, '#fff') + path('M' + (x - r + 7) + ',' + (y - 5) + ' H' + (x + r - 7) + ' M' + (x - r + 7) + ',' + (y + 5) + ' H' + (x + r - 7), BL, 3); }
  function fridge(x) { return rect(x, 34, 42, 60, '#e0f2fe', 4) + path('M' + x + ',54 H' + (x + 42) + ' M' + (x + 34) + ',62 V74 M' + (x + 34) + ',42 V48', INK, 3); }
  function loaf(x) { return '<path d="M' + x + ',78 Q' + (x + 2) + ',52 ' + (x + 32) + ',50 Q' + (x + 62) + ',52 ' + (x + 64) + ',78 Z" fill="#d6a56b" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 18) + ',60 L' + (x + 24) + ',68 M' + (x + 32) + ',58 L' + (x + 38) + ',66 M' + (x + 46) + ',60 L' + (x + 50) + ',67', BR, 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cup(62) + arr(116, 132, 66) + fridge(140) + sep(200) + big(300, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRaw = centred(grain(86, 64, 24) + ball(124, 48, 5, AQ) + ball(130, 66, 5, AQ) + ball(122, 84, 5, AQ), 102);
  var figSwell = centred(grain(74, 64, 15) + arr(96, 112, 64, OR) + ball(146, 64, 28, '#dbeafe') + path('M128,58 Q138,46 146,58 Q154,70 164,60 M130,74 Q140,64 148,76 Q156,84 162,74', BL, 3), 84);
  var figNet = centred(net(62, 64), 104);

  /* learning part 2 */
  var figCool = centred(net(60, 64) + arr(136, 152, 64) + stack(162, 64), 64);
  var figSqueeze = centred(stack(64, 64) + ball(130, 48, 5, AQ) + ball(138, 66, 5, AQ) + ball(128, 84, 5, AQ), 97);
  var figFridge = centred(fridge(64) + ball(84, 76, 6, BR) + path('M136,44 V84 M118,54 L154,74 M154,54 L118,74', BL, 3.5), 91);

  /* learning part 3 */
  var figHeat = centred('<path d="M62,72 H122 Q120,92 92,92 Q64,92 62,72 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M80,64 Q74,56 80,48 Q86,42 80,36 M104,64 Q98,56 104,48 Q110,42 104,36', OR, 3.5), 108);
  var figSugar = centred(path('M62,46 H128 M62,82 H128', BL, 5) + rect(70, 57, 14, 14, '#fff', 2) + rect(106, 57, 14, 14, '#fff', 2) + ball(95, 64, 5, AQ), 105);

  /* questions */
  var figC1 = card('<path d="M64,38 H112 L106,92 H70 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + path('M98,34 L88,72', GY, 5) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M60,56 H122 Q120,88 91,88 Q62,88 60,56 Z" fill="#334155" stroke="' + INK + '" stroke-width="3"/>' + path('M122,60 H146', INK, 6) + ball(78, 50, 4, '#fff') + ball(90, 46, 4, YE) + ball(102, 50, 4, '#fff') + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP1 = card(loaf(62) + path('M56,84 H132 V42 H56 Z', AQ, 3) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP2 = card(rect(60, 62, 34, 28, '#fff', 6) + rect(106, 62, 34, 28, '#fef08a', 6) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP3 = card(fridge(60) + path('M118,38 V56 M110,42 L126,52 M126,42 L110,52', BL, 3) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP4 = card(ball(72, 66, 7, BR) + arr(86, 102, 66) + ball(126, 66, 15, BR) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M62,64 H118 Q116,92 90,92 Q64,92 62,64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M66,60 Q90,34 114,60 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA1 = card(cup(62) + ball(140, 48, 10, '#fcd9b6') + path('M140,59 V76 M140,76 L130,91 M140,76 L152,88 M128,68 L152,62', INK, 4) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figA2 = card(ball(70, 46, 6, OR) + ball(70, 64, 6, OR) + ball(70, 82, 6, OR) + ball(86, 46, 6, OR) + ball(86, 64, 6, OR) + ball(86, 82, 6, OR) + ball(122, 64, 10, '#fff') + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figA3 = card(rect(60, 56, 60, 34, GY, 5) + path('M54,56 H126 M90,56 V48', INK, 4) + ball(148, 62, 14, '#fff') + path('M148,54 V62 L154,66', INK, 3) + sep(178) + big(289, 84, '?', RED, 54), 126);
  var figSummary = centred(net(60, 64) + arr(136, 152, 64) + stack(162, 64), 64);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-boba',
    version: 1,
    minutes: 45,
    summary: q('Nấu nóng thì hạt tinh bột trương ra, ngậm nước, dẻo và trong. Để nguội, các chuỗi xếp khít lại, đẩy nước ra nên cứng. Hâm nóng thì mềm lại.', 'Heat makes starch grains swell with water, chewy and clear. On cooling the chains stack, squeeze out water and harden. Reheating softens them.'),
    terms: [q('hồ hoá', 'gelatinisation'), q('thoái hoá tinh bột', 'retrogradation'), q('amylose', 'amylose'), q('amylopectin', 'amylopectin')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Lab', verified: '2026-12-27', title: q('Vì sao trân châu trà sữa lại dai?', 'Why are bubble-tea pearls chewy? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=rtVciKylS9I' },
      { kind: 'video', lang: 'en', source: 'Bytescience', verified: '2026-12-27', title: q('Trân châu là polymer (tiếng Anh)', 'Boba pearls are polymers like plastic: here’s why'), url: 'https://www.youtube.com/watch?v=1Ef37EalZXE' }
    ],
    steps: {
      hook: {
        scenario: q('Tối qua con uống dở ly trà sữa, cất vào tủ lạnh. Sáng nay hút một viên trân châu: cứng như cục tẩy.', 'Last night you left half a bubble tea in the fridge. This morning you suck up a pearl: it is as hard as a rubber.'),
        prompt: q('Chuyện gì đã xảy ra bên trong viên trân châu?', 'What happened inside the pearl?'),
        figure: { svg: figHook, alt: q('Ly trà sữa cất vào tủ lạnh.', 'Bubble tea going into a fridge.') },
        options: [
          { text: q('Nó đã đông đá', 'It froze') },
          { text: q('Nó hút hết sữa', 'It soaked up the milk') },
          { text: q('Các chuỗi tinh bột xếp sát lại', 'Its starch chains lined up close') }
        ],
        answer: 2,
        reveal: q('Trong viên trân châu dẻo, các chuỗi tinh bột nằm rối, ngậm đầy nước. Qua một đêm lạnh, chúng trườn lại gần, xếp thành hàng khít và đẩy bớt nước ra. Hàng khít thì cứng. Ngăn mát không đủ lạnh để đông đá.', 'In a chewy pearl the starch chains lie tangled and full of water. Over a cold night they creep together, form tight rows and push some water out. Tight rows are hard. The fridge is not cold enough to freeze it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-boba/pearl-lab',
        tasks: [
          { id: 'c12bt-t1', auto: true, text: q('Mở Đang ở bước nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which stage is it. Get 4 cases right on the first guess.') },
          { id: 'c12bt-t2', auto: true, text: q('Mở Làm vậy thì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this do. Get 4 cases right on the first guess.') },
          { id: 'c12bt-t3', auto: false, text: q('Để một muỗng cơm mới nấu vào ngăn mát, hôm sau so với cơm nóng: màu, độ cứng, độ dính. Hâm lại rồi so lần nữa. Kể rồi đánh dấu.', 'Chill a spoonful of fresh rice and compare it next day with hot rice: colour, firmness, stickiness. Reheat and compare again. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nấu nóng: bung ra', 'Heating: spreading out'), items: [
              { svg: figRaw, alt: q('Hạt tinh bột, nước ở ngoài.', 'A starch grain with water outside.'), text: q('Tinh bột nằm trong **hạt nhỏ li ti**, các chuỗi gói **rất chặt**. **Nước nguội** không chen vào được.', 'Starch sits in **tiny grains** with chains packed **very tight**. **Cool water** cannot get in.') },
              { svg: figSwell, alt: q('Hạt trương to khi nóng.', 'The grain swells when hot.'), text: q('**Đun nóng**, các chuỗi rung mạnh và **nới ra**. Nước ùa vào, hạt **trương to**: đó là **hồ hoá**.', '**Heated**, the chains shake and **loosen**. Water pours in and the grain **swells**: **gelatinisation**.') },
              { svg: figNet, alt: q('Lưới chuỗi ngậm nước.', 'A net of chains holding water.'), text: q('Chuỗi thẳng **amylose** và chuỗi nhánh **amylopectin** đan thành **lưới giữ nước**. Món ăn **dẻo và trong**.', 'Straight **amylose** and branched **amylopectin** weave a **net that holds water**. The food is **chewy and clear**.') }
          ] },
          { type: 'check', question: mc('c12bt-c1', 'predict',
            q('Con khuấy bột năng vào ly nước nguội rồi để yên nửa tiếng. Chuyện gì xảy ra?', 'You stir tapioca flour into a glass of cool water and leave it for half an hour. What happens?'),
            [
              [q('Bột tan hết như đường', 'It dissolves like sugar'), q('Nước có chui được vào hạt đang gói chặt không?', 'Can water get into tightly packed grains?')],
              [q('Bột lắng xuống đáy, phía trên vẫn là nước lỏng', 'The flour settles and the water above stays runny'), q('Chưa có sức nóng nào gỡ các chuỗi ra cả.', 'No heat has pulled the chains apart yet.'), true],
              [q('Ly nước dẻo quánh', 'The glass turns chewy'), q('Muốn dẻo thì hạt phải làm gì trước?', 'What must the grains do before it gets chewy?')],
              [q('Bột nổi lên thành từng viên tròn đều như trân châu bán ngoài tiệm, chỉ thiếu có màu nâu và vị ngọt thôi', 'The flour floats up into neat round balls just like the pearls in shops, lacking just the brown colour and sweet taste'), q('Ai vo tròn chúng lại?', 'Who would roll them round?')]
            ],
            q('Vì vậy khi nấu chè phải khuấy bột với nước nguội trước, rồi mới đổ vào nồi nóng. Đổ bột khô vào nồi sẽ vón cục.', 'That is why cooks mix flour with cool water first, then pour it into the hot pot. Dry flour in a hot pot goes lumpy.'),
            { svg: figC1, alt: q('Ly nước bột đang khuấy.', 'A glass of flour and water being stirred.') }) },
          { type: 'chain', title: q('Để nguội: xếp lại', 'Cooling: lining up'), items: [
              { svg: figCool, alt: q('Lưới rối thành hàng khít.', 'A tangled net becomes tight rows.'), text: q('Nguội đi, các chuỗi **xích lại**, nối nhau bằng **liên kết hydrogen**. Đó là **thoái hoá tinh bột**.', 'As it cools the chains **draw close**, joined by **hydrogen bonds**. This is **retrogradation**.') },
              { svg: figSqueeze, alt: q('Hàng khít, nước ở ngoài.', 'Tight rows with water outside.'), text: q('Hàng càng **khít**, chỗ cho **nước** càng ít. Món ăn **đục, cứng**, có khi **rịn nước**.', 'The **tighter** the rows, the less room for **water**. The food turns **cloudy and firm**, and may **weep**.') },
              { svg: figFridge, alt: q('Trân châu trong ngăn mát.', 'A pearl in the fridge.'), text: q('Việc này nhanh nhất khi **lạnh gần 0 °C** mà chưa đông. **Ngăn mát** đúng là chỗ đó.', 'This is fastest when **near 0 °C** but not frozen. The **fridge** is just that place.') }
          ] },
          { type: 'check', question: mc('c12bt-c2', 'explain',
            q('Đầu bếp hay chiên cơm bằng cơm nguội hôm qua, chứ không dùng cơm mới nấu. Vì sao?', 'Cooks like to fry yesterday’s cold rice, not rice fresh from the pot. Why?'),
            [
              [q('Vì cơm cũ ngọt hơn', 'Old rice is sweeter'), q('Để lạnh thì tinh bột có tự thành đường không?', 'Does starch turn to sugar in the cold?')],
              [q('Vì cơm mới dễ cháy', 'Fresh rice burns easily'), q('Cơm mới chứa nhiều nước hay ít nước hơn?', 'Has fresh rice more water, or less?')],
              [q('Hột cơm đã săn lại, bớt dính, nên đảo lên thì tơi', 'The grains have firmed up and stick less, so they toss apart'), q('Cứng một chút, mà ở đây lại thành có ích.', 'Going a bit hard is useful here.'), true],
              [q('Vì cơm mới nấu còn hơi nóng, bỏ vào chảo dầu thì hai cái nóng gặp nhau sẽ triệt tiêu làm chảo nguội đi', 'Because fresh rice is still hot, and when it meets hot oil the two heats cancel out and cool the pan down'), q('Hai vật cùng nóng đặt chung có nguội đi không?', 'Do two hot things cool each other?')]
            ],
            q('Nhớ là cơm nguội phải cất tủ lạnh sớm. Cơm để ngoài cả ngày không dùng để chiên được.', 'Remember to chill leftover rice early. Rice left out all day is not fit for frying.'),
            { svg: figC2, alt: q('Chảo cơm.', 'A pan of rice.') }) },
          { type: 'chain', title: q('Dùng cho khéo', 'Putting it to use'), items: [
              { svg: figHeat, alt: q('Chén đồ ăn bốc hơi.', 'A steaming bowl.'), text: q('**Hâm nóng** thì phần lớn các hàng **rời ra**, nước chen lại vào: món ăn **mềm lại**.', '**Reheat** and most rows **come apart**, water slips back and the food **softens**.') },
              { svg: figSugar, alt: q('Đường và nước nằm giữa hai chuỗi.', 'Sugar and water between two chains.'), text: q('**Đường** giữ nước, chen giữa các chuỗi nên chúng **khó xếp khít**. Tiệm trà sữa hay **ngâm siro** là vậy.', '**Sugar** holds water between chains, so they **stack badly**. Hence bubble-tea shops use **syrup**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ hàng thẳng tắp như xếp gạch. Thật ra chỉ từng đoạn chuỗi xếp khít, những đoạn khác vẫn rối.', 'We draw neat rows like bricks. Really just some stretches of chain line up while others stay tangled.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: các chuỗi đang rối ngậm nước, hay đã xếp khít?', 'Ask: are the chains tangled and wet, or stacked tight?') },
        keyPoints: [
          { svg: figNet, alt: q('Lưới ngậm nước.', 'A net with water.'), text: q('Nấu nóng: tinh bột ngậm nước, dẻo và trong.', 'Heated starch holds water, chewy and clear.') },
          { svg: figCool, alt: q('Chuỗi xếp lại.', 'Chains lining up.'), text: q('Để nguội: chuỗi xếp khít nên món ăn cứng.', 'Cooled chains stack, so food hardens.') },
          { svg: figHeat, alt: q('Chén nóng.', 'A hot bowl.'), text: q('Hâm nóng thì mềm trở lại.', 'Reheating softens it again.') }
        ],
        links: [
          { lesson: 'c12-starch', note: q('Con đã biết tinh bột gồm amylose thẳng và amylopectin phân nhánh. Giờ xem hai loại ấy làm gì khi nóng, khi nguội.', 'You know starch is straight amylose and branched amylopectin. Now see what they do hot and cold.') },
          { lesson: 'c12-sucrose', note: q('Con đã biết sucrose có nhiều nhóm OH nên bám nước rất giỏi. Vì vậy đường giữ cho món tinh bột lâu cứng.', 'You know sucrose has many OH groups and clings to water. That is how sugar keeps starchy food soft.') }
        ]
      },
      practice: {
        questions: [
          mc('c12bt-p1', 'find-error',
            q('Bạn nói: “Bánh mì cứng chỉ vì khô nước. Bọc thật kín thì mềm hoài.” Nhầm ở đâu?', 'A friend says, “Bread goes hard just by drying. Wrap it tight and it stays soft for good.” Where is the slip?'),
            [
              [q('Bọc kín thì hơi thở của con men vẫn còn sống trong ổ bánh sẽ thổi khô cái ruột nhanh hơn nữa', 'When it is wrapped, the breath of the yeast still living in the loaf dries out the crumb even faster'), q('Men có sống nổi qua lò nướng không?', 'Does yeast live through the oven?')],
              [q('Không nhầm', 'There is no slip'), q('Thử bọc kín một ổ rồi để hai ngày xem sao?', 'Try wrapping one for two days. What then?')],
              [q('Bánh không có nước', 'Bread has no water'), q('Ruột bánh mới ra lò có ẩm không?', 'Is fresh crumb moist?')],
              [q('Bọc kín giữ được nước, mà các chuỗi vẫn từ từ xếp lại nên bánh vẫn cứng', 'Wrapping keeps the water, but the chains still line up slowly and the loaf stiffens'), q('Khô nước và xếp chuỗi là hai chuyện khác nhau.', 'Drying and lining up are two separate things.'), true]
            ],
            q('Vì vậy bánh cứng mà chưa mốc thì nướng lại vài phút là mềm. Bánh khô kiệt nước thì nướng lại càng giòn.', 'So a firm loaf without mould softens after a few minutes in the oven, while a truly dry one just gets crisper.'),
            { svg: figP1, alt: q('Ổ bánh mì bọc kín.', 'A wrapped loaf.') }),
          mc('c12bt-p2', 'what-if',
            q('Tinh bột nếp gần như toàn chuỗi phân nhánh, khó xếp khít. Để xôi và cơm tẻ nguội cùng một buổi thì sao?', 'Sticky-rice starch is nearly all branched chains, which are hard to stack. Leave sticky and ordinary rice to cool for a morning: what happens?'),
            [
              [q('Xôi cứng trước', 'The sticky rice hardens first'), q('Chuỗi nào dễ nằm sát nhau hơn: thẳng hay nhánh?', 'Which lies closer together: straight or branched?')],
              [q('Hai thứ cứng như nhau', 'Both the same'), q('Hai loại chuỗi có giống nhau không?', 'Are the two kinds of chain alike?')],
              [q('Cơm tẻ cứng trước, xôi còn dẻo lâu hơn', 'The ordinary rice hardens first; the sticky rice stays chewy longer'), q('Chuỗi thẳng xếp nhanh, chuỗi nhánh vướng nhau.', 'Straight chains stack fast; branches get in the way.'), true],
              [q('Xôi tan thành nước vì những nhánh nhỏ trên chuỗi tự gãy ra và trôi đi khi không còn hơi nóng giữ chúng lại', 'The sticky rice melts into water, as small branches snap off and float away once no heat holds them on'), q('Nguội đi thì liên kết có tự đứt không?', 'Do bonds break by themselves on cooling?')]
            ],
            q('Người ta chọn bột nếp làm bánh đông lạnh cũng vì lẽ đó. Rã đông xong bánh vẫn dẻo.', 'That is why sticky-rice flour is chosen for frozen cakes. They are still chewy once thawed.'),
            { svg: figP2, alt: q('Chén cơm và chén xôi.', 'A bowl of rice and one of sticky rice.') }),
          mc('c12bt-p3', 'explain',
            q('Bánh mì còn mới, cất vào ngăn đá. Tuần sau nướng lại, bánh vẫn ngon hơn ổ để ngăn mát. Vì sao?', 'Fresh bread goes in the freezer. Reheated a week later, it beats a loaf kept in the fridge. Why?'),
            [
              [q('Ngăn đá làm bánh ngọt hơn', 'Freezing sweetens it'), q('Lạnh có tạo ra đường không?', 'Does cold make sugar?')],
              [q('Nước đã đông cứng, các chuỗi bị giữ yên, không trượt tới gần nhau được', 'The water is frozen solid and holds the chains still, so they cannot slide together'), q('Lạnh vừa thì xếp nhanh, lạnh hẳn thì đứng im.', 'Mild cold speeds stacking; deep cold stops it.'), true],
              [q('Vì ngăn đá tối hơn', 'The freezer is darker'), q('Ánh sáng có làm bánh cứng không?', 'Does light harden bread?')],
              [q('Vì đá lạnh hút hết những mùi cũ ở trong bánh ra ngoài, nên khi nướng lại ta có cảm giác như bánh mới ra lò', 'Because ice sucks all the old smells out of the loaf, so when reheated it gives the feeling of being newly baked'), q('Ta đang nói về mùi hay về độ mềm?', 'Are we speaking of smell or of softness?')]
            ],
            q('Muốn vậy phải bọc kín và cất sớm, lúc bánh chưa kịp cứng. Cắt lát trước thì lấy ra dễ hơn.', 'For this to work, wrap it well and freeze it early, before it hardens. Slice it first for easy use.'),
            { svg: figP3, alt: q('Tủ có ngăn đá và ngăn mát.', 'A fridge with a freezer.') }),
          {
            id: 'c12bt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nấu 40 g trân châu khô được 100 g trân châu chín. Mỗi gam trân châu khô đã hút mấy gam nước?', 'Cooking 40 g of dry pearls gives 100 g of cooked ones. How many grams of water did each gram of dry pearl take in?'),
            figure: { svg: figP4, alt: q('Hạt nhỏ thành hạt to.', 'A small pearl becomes a big one.') },
            answer: 1.5, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 2.5, feedback: q('Đó là chín gấp mấy lần khô. Con chưa trừ phần hạt ra.', 'That is cooked over dry. You did not take away the pearls.') },
              { value: 60, feedback: q('Đó là nước của cả mẻ.', 'That is the water for the whole batch.') }
            ],
            wrongFeedback: q('Tìm lượng nước cả mẻ đã hút trước.', 'First find the water taken in by the whole batch.'),
            hint: q('Lấy phần nước chia cho 40.', 'Divide the water by 40.'),
            explain: q('Hơn nửa hạt trân châu chín là nước. Nước ấy nằm trong lưới nên không chảy ra khi con cắn.', 'Over half of a cooked pearl is water. It sits in the net, so it does not run out when you bite.')
          },
          {
            id: 'c12bt-p5', type: 'order', kind: 'predict',
            prompt: q('Từ hạt bột tới viên trân châu cứng: xếp thứ tự.', 'From grain of flour to hard pearl: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước nóng len vào hạt bột', 'Hot water creeps into the grain') },
              { text: q('Hạt trương to, chuỗi bung ra', 'The grain swells, chains spread out') },
              { text: q('Lưới ngậm nước: dẻo và trong', 'A net full of water: chewy and clear') },
              { text: q('Nguội lâu, chuỗi xếp lại: cứng', 'Long cooling, chains stack: hard') }
            ],
            wrongFeedback: q('Hạt phải trương ra rồi mới thành lưới.', 'The grain must swell before there is a net.'),
            hint: q('Len vào, trương, thành lưới, xếp lại.', 'Creep in, swell, net, stack.'),
            explain: q('Hai bước giữa gọi là hồ hoá, bước cuối gọi là thoái hoá. Nấu bánh, nấu chè, nấu cơm đều đi qua đó.', 'The middle steps are gelatinisation, the last is retrogradation. Cakes, puddings and rice all pass through them.')
          },
          mc('c12bt-p6', 'compute',
            q('Tinh bột của một loại gạo có 25% là amylose, còn lại là amylopectin. Trong 80 g tinh bột ấy có bao nhiêu gam amylose?', 'The starch of one rice is 25% amylose, the rest amylopectin. How many grams of amylose are in 80 g of that starch?'),
            [
              [q('20 g', '20 g'), q('25% là một phần tư, lấy 80 chia 4.', '25% is a quarter, so 80 ÷ 4.'), true],
              [q('55 g', '55 g'), q('Con lấy 80 trừ 25. Phần trăm không phải gam.', 'You did 80 − 25. A percentage is not grams.')],
              [q('75 g', '75 g'), q('Con lấy 100 trừ 25. Đó là phần trăm của chất kia.', 'You did 100 − 25. That is the other one’s percentage.')],
              [q('320 g', '320 g'), q('Con chia cho 25%. Phần thì phải nhỏ hơn cả khối.', 'You divided by 25%. A part must be smaller than the whole.')]
            ],
            q('Gạo càng nhiều amylose thì cơm càng khô và rời, để nguội càng mau cứng. Gạo dẻo thì ngược lại.', 'The more amylose, the drier and looser the rice, and the faster it hardens when cold. Sticky kinds are the opposite.'),
            { svg: figP6, alt: q('Chén cơm.', 'A bowl of rice.') })
        ]
      },
      apply: {
        intro: q('Em nhỏ với ly trà sữa, tiếng trống xếp hàng, và nồi cơm để ngoài.', 'A toddler with bubble tea, a line-up drum, and rice left out.'),
        questions: [
          mc('c12bt-a1', 'real-world',
            q('Em ba tuổi giành ly trà sữa, vừa chạy vừa hút trân châu bằng ống to. Con làm gì?', 'Your three-year-old sibling grabs the bubble tea and runs about sucking pearls through the wide straw. What do you do?'),
            [
              [q('Đổi cho em ly không có hạt, và cho em ngồi yên mà uống', 'Swap it for a drink without pearls, and have them sit still to drink'), q('Hạt tròn, trơn, dễ bị hút thẳng vào đường thở.', 'Round slippery pearls can shoot straight into the airway.'), true],
              [q('Để em uống, vì trân châu làm bằng tinh bột nên lỡ có vào phổi thì nước bọt cũng sẽ tiêu hoá hết trong vài phút', 'Let them drink: pearls are starch, so even in the lungs saliva would digest them within a few minutes'), q('Phổi có nước bọt không?', 'Is there saliva in the lungs?')],
              [q('Dặn em chạy chậm lại', 'Tell them to run slower'), q('Đi chậm thì hạt có hết trơn không?', 'Are pearls less slippery at a walk?')],
              [q('Đưa ống nhỏ hơn', 'Give a thinner straw'), q('Hạt mắc trong ống, em sẽ hút mạnh hơn hay nhẹ hơn?', 'With a pearl stuck, will they suck harder or softer?')]
            ],
            q('Nếu em bị hóc, ho không ra tiếng, mặt tím: gọi người lớn ngay để vỗ lưng, ép ngực hoặc bụng, và gọi 115.', 'If a child chokes, coughs without sound or turns blue, get an adult at once for back blows and thrusts, and call 115.'),
            { svg: figA1, alt: q('Ly trà sữa và em nhỏ đang chạy.', 'Bubble tea and a running child.') }),
          mc('c12bt-a2', 'connect',
            q('Giờ chơi, học sinh chạy khắp sân, mấy trái banh lăn lẫn trong đám đông. Trống đánh, các lớp xếp hàng khít, banh bị dồn ra ngoài. Giống điều gì trong bài?', 'At break pupils run all over the yard with balls rolling among them. The drum sounds, classes line up tight, and the balls are pushed out. What in the lesson is this like?'),
            [
              [q('Bột lắng xuống đáy ly', 'Flour settling in a glass'), q('Lúc đầu các bạn đang tản ra hay đang nằm yên?', 'Were the pupils spread out or lying still at first?')],
              [q('Hơi nóng làm mềm bánh bao', 'Steam softening a bun'), q('Trống đánh xong, hàng khít hơn hay lỏng ra?', 'After the drum, are the lines tighter or looser?')],
              [q('Đường chen vào giữa chuỗi', 'Sugar slipping between chains'), q('Banh đang chen vào hay bị đẩy ra?', 'Are the balls slipping in or pushed out?')],
              [q('Món nguội dần, cứng lại và rịn nước', 'Food cooling, stiffening and weeping water'), q('Học sinh là chuỗi, trái banh là nước.', 'Pupils are chains; the balls are water.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: học sinh nghe trống mới xếp hàng. Chuỗi tinh bột không nghe ai, chúng chỉ hút nhau khi đã bớt rung.', 'The picture breaks at one point: pupils obey a drum. Starch chains obey nobody; they just attract each other once they jiggle less.'),
            { svg: figA2, alt: q('Các bạn xếp hàng và trái banh.', 'Pupils in lines and a ball.') }),
          {
            id: 'c12bt-a3', type: 'open', kind: 'explain',
            prompt: q('Nồi cơm để trên bàn từ sáng tới tối. Má nói: “Hâm thật nóng là ăn được, bỏ uổng.” Con nói gì với má?', 'A pot of rice has sat on the table from morning to night. Mum says, “Heat it well and it is fine; no waste.” What do you say?'),
            figure: { svg: figA3, alt: q('Nồi cơm và đồng hồ.', 'A rice pot and a clock.') },
            points: [
              q('Nói lễ phép, hiểu là má không muốn phí.', 'Speak politely and show you know Mum hates waste.'),
              q('Nói lí do: vi khuẩn trong cơm để ngoài lâu có thể nhả độc tố, hâm nóng không phá hết.', 'Give the reason: bacteria in rice left out can release toxins that heating does not destroy.'),
              q('Bày cách: nấu vừa đủ, cơm dư cất tủ lạnh sớm, hôm sau hâm lại là mềm.', 'Offer a way: cook enough, chill leftovers early, and reheat to soften next day.')
            ],
            model: q('Má ơi, con biết bỏ thì uổng. Mà cơm để ngoài cả ngày, có loại vi khuẩn nhả độc tố, hâm nóng cũng không hết, ăn vô dễ ói với tiêu chảy. Bữa nay mình bỏ nha má. Mai con đong gạo vừa đủ, cơm dư con cất tủ lạnh liền, cứng thì hâm lại là mềm.', 'Mum, I know it feels like waste. But rice left out all day can hold bacteria that make a toxin heating will not remove, and it can bring vomiting and diarrhoea. Let us throw this away. Tomorrow I will measure the rice and chill leftovers right away; reheating makes them soft again.'),
            explain: q('Cứng lại và ôi thiu là hai chuyện khác nhau. Cứng thì hâm được, ôi thiu thì không cứu được.', 'Going hard and going bad are different. Hard food can be reheated; spoiled food cannot be saved.')
          }
        ],
        mission: q('Khuấy một muỗng bột năng vào nửa chén nước nguội, xem nó lắng. Nhờ người lớn đun nhỏ lửa, khuấy đều: lúc nào nó đổi từ trắng đục sang trong? Cất một ít vào tủ lạnh, mai xem lại.', 'Stir a spoon of tapioca flour into half a cup of cool water and watch it settle. With an adult, heat it gently while stirring: when does it turn from white to clear? Chill some and look tomorrow.')
      },
      review: {
        cards: [
          { id: 'c12bt-r1', front: q('Hồ hoá là gì?', 'What is gelatinisation?'), back: q('Hạt tinh bột nóng lên, hút nước, trương ra.', 'Hot starch grains take in water and swell.') },
          { id: 'c12bt-r2', front: q('Vì sao trân châu cứng khi để tủ lạnh?', 'Why do pearls harden in the fridge?'), back: q('Các chuỗi tinh bột xếp khít lại.', 'The starch chains stack tightly.') },
          { id: 'c12bt-r3', front: q('Làm sao cho mềm lại?', 'How do you soften them?'), back: q('Hâm nóng.', 'Reheat them.') },
          { id: 'c12bt-r4', front: q('Vì sao trân châu được ngâm siro?', 'Why are pearls kept in syrup?'), back: q('Đường làm các chuỗi khó xếp khít.', 'Sugar keeps the chains from stacking.') },
          { id: 'c12bt-r5', front: q('Chuỗi nào xếp nhanh hơn?', 'Which chain stacks faster?'), back: q('Amylose, vì nó thẳng.', 'Amylose, because it is straight.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
