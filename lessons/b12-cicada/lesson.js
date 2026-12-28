/* Lesson: b12-cicada — Ve sầu 17 năm: bão hoà kẻ săn mồi, chu kì nguyên tố (Sinh học 12, quần thể, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-cicada/two-clocks'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bug(x, y, c) { return path('M' + (x - 3) + ',' + (y - 2) + ' Q' + (x - 17) + ',' + (y + 8) + ' ' + (x - 9) + ',' + (y + 22) + ' M' + (x + 3) + ',' + (y - 2) + ' Q' + (x + 17) + ',' + (y + 8) + ' ' + (x + 9) + ',' + (y + 22), OR, 3) + '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="13" fill="' + (c || '#1e293b') + '" stroke="' + INK + '" stroke-width="2"/><circle cx="' + (x - 6) + '" cy="' + (y - 11) + '" r="3" fill="' + RD + '"/><circle cx="' + (x + 6) + '" cy="' + (y - 11) + '" r="3" fill="' + RD + '"/>'; }
  function grub(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="7" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ground(y) { return path('M56,' + y + ' H150', BR, 6); }
  function bird(x, y) { return '<path d="M' + (x - 16) + ',' + y + ' Q' + (x - 6) + ',' + (y - 16) + ' ' + (x + 8) + ',' + (y - 6) + ' L' + (x + 20) + ',' + (y - 4) + ' L' + (x + 9) + ',' + (y + 2) + ' Q' + (x - 2) + ',' + (y + 12) + ' ' + (x - 16) + ',' + y + ' L' + (x - 27) + ',' + (y - 5) + ' L' + (x - 25) + ',' + (y + 5) + ' Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function row(y, n, step, c) { var s = '', i; for (i = 0; i < n; i++) s += ball(64 + i * step, y, 6, c); return s; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bug(68, 34) + bug(104, 34) + bug(140, 34) + bug(86, 80) + bug(122, 80) + sep(174) + ques(287, 84), 126);

  /* learning part 1 */
  var figRoot = centred(ground(34) + path('M100,34 V58 M100,44 L76,66 M100,48 L126,70', BR, 4) + grub(74, 82) + grub(128, 86), 97);
  var figUp = centred(ground(72) + grub(80, 96) + path('M116,98 V46 M106,58 L116,45 L126,58', RD, 5) + bug(80, 38), 97);
  var figFull = centred(bird(84, 40) + bug(68, 82) + bug(102, 82) + bug(136, 82) + bug(136, 34), 98);

  /* learning part 2 */
  var figPrime = centred(big(78, 76, '13', BL, 36) + big(142, 76, '17', RD, 36), 91);
  var figClock = centred(row(40, 3, 40, RD) + row(84, 5, 20, BL), 96);
  var figMixed = centred(bug(72, 56, '#1e293b') + bug(134, 56, '#7c3aed') + path('M92,56 H114', INK, 4), 97);

  /* learning part 3 */
  var figMap = centred(rect(58, 34, 28, 28, '#bbf7d0', 2) + rect(90, 34, 28, 28, '#fde68a', 2) + rect(122, 34, 28, 28, '#bfdbfe', 2) + rect(58, 66, 28, 28, '#fecaca', 2) + rect(90, 66, 28, 28, '#ddd6fe', 2) + rect(122, 66, 28, 28, '#bbf7d0', 2), 96);
  var figFeed = centred(ground(84) + path('M104,84 V56', BR, 6) + ball(104, 42, 18, '#4ade80') + bug(66, 56, GY) + path('M128,98 H144 M136,90 V106', GN, 4), 97);

  /* questions */
  var figC1 = card(bug(72, 58) + bird(130, 58) + sep(174) + ques(287, 84), 126);
  var figC2 = card(big(100, 80, '16', INK, 50) + sep(156) + ques(278, 84), 126);
  var figP1 = card(rect(60, 32, 84, 62, '#fff', 4) + path('M60,48 H144', RD, 6) + ball(78, 66, 4, INK) + ball(96, 66, 4, INK) + ball(114, 66, 4, INK) + sep(162) + ques(281, 84), 126);
  var figP2 = card(rect(56, 36, 94, 30, '#64748b', 2) + path('M66,51 H78 M90,51 H102 M114,51 H126', '#fff', 4) + grub(78, 90) + grub(124, 92) + sep(168) + ques(284, 84), 126);
  var figP3 = card(bug(68, 56) + bug(104, 56) + bug(140, 56) + sep(174) + ques(287, 84), 126);
  var figP4 = card(bird(88, 38) + row(82, 4, 22, '#1e293b') + sep(158) + ques(279, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(78, 62, 20, '#fff') + path('M78,62 V48 M78,62 L88,68', INK, 3.5) + ball(130, 62, 20, '#fff') + path('M130,62 V48 M130,62 L118,62', INK, 3.5) + sep(168) + ques(284, 84), 126);
  var figA1 = card(rect(60, 30, 44, 60, '#bae6fd', 3) + path('M82,30 V90 M60,60 H104', INK, 3) + bug(134, 58) + sep(168) + ques(284, 84), 126);
  var figA2 = card(rect(58, 44, 40, 50, '#fde68a', 3) + ball(78, 34, 9, '#fcd9b6') + ball(118, 42, 8, '#fcd9b6') + ball(140, 42, 8, '#fcd9b6') + ball(118, 64, 8, '#fcd9b6') + ball(140, 64, 8, '#fcd9b6') + ball(118, 86, 8, '#fcd9b6') + ball(140, 86, 8, '#fcd9b6') + sep(166) + ques(283, 84), 126);
  var figA3 = card(ground(92) + '<ellipse cx="98" cy="76" rx="22" ry="11" fill="#d6a55c" stroke="' + INK + '" stroke-width="3"/>' + path('M88,64 V38 M100,62 V32 M112,66 V42', '#fb7185', 6) + sep(168) + ques(284, 84), 126);
  var figSummary = centred(bird(84, 40) + bug(68, 82) + bug(102, 82) + bug(136, 82) + bug(136, 34), 98);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-cicada',
    version: 1,
    minutes: 45,
    summary: q('Ve 17 năm cùng chui lên một lúc, đông tới mức chim ăn không xuể. Chu kì là số nguyên tố có thể giúp chúng ít gặp lúc kẻ thù đông.', '17-year cicadas all come up at once, too many for birds to eat. A prime-number cycle may help them miss the years when enemies peak.'),
    terms: [q('bão hoà kẻ săn mồi', 'predator satiation'), q('chu kì sống', 'life cycle'), q('số nguyên tố', 'prime number'), q('giả thuyết', 'hypothesis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Animal 365', verified: '2026-12-27', title: q('Ve sầu trốn dưới đất 17 năm để làm gì?', 'What do cicadas do underground for 17 years? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=s1-zl2xEcNI' },
      { kind: 'video', lang: 'en', source: 'Wonders by Numbers', verified: '2026-12-27', title: q('Vì sao loài côn trùng này chờ 17 năm? (tiếng Anh)', 'Why do these insects wait 17 years?'), url: 'https://www.youtube.com/watch?v=h4ND0SGcjDE' }
    ],
    steps: {
      hook: {
        scenario: q('Một đêm tháng Năm ở miền đông nước Mỹ, đất trong vườn thủng lỗ chỗ. Hàng triệu con ve chui lên, sau 17 năm im lặng dưới đất.', 'One May night in the eastern United States, garden soil is full of holes. Millions of cicadas climb out after 17 silent years below.'),
        prompt: q('Lên cùng lúc thì được lợi gì?', 'What is gained by coming up together?'),
        figure: { svg: figHook, alt: q('Rất nhiều con ve.', 'A great many cicadas.') },
        options: [
          { text: q('Để giữ ấm cho nhau', 'They keep each other warm') },
          { text: q('Để kêu át tiếng chim', 'They drown out the birds') },
          { text: q('Đông quá, chim ăn không xuể', 'Too many for birds to eat') }
        ],
        answer: 2,
        reveal: q('Đông quá, chim ăn không xuể. Con ve này bay chậm, không cắn, không độc, ai cũng bắt được. Nhưng chim và sóc chỉ no được chừng ấy. Hàng triệu con lên cùng lúc thì phần lớn vẫn còn sống để đẻ trứng.', 'There are too many for birds to eat. These cicadas are slow, do not bite and are not poisonous; anyone can catch them. But birds and squirrels can hold just so much. When millions rise at once, most live to lay eggs.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-cicada/two-clocks',
        tasks: [
          { id: 'b12cd-t1', auto: true, text: q('Mở Sống sót kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Ways to survive. Get 4 cases right on the first guess.') },
          { id: 'b12cd-t2', auto: true, text: q('Mở Hai chiếc đồng hồ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Two clocks. Get 4 cases right on the first guess.') },
          { id: 'b12cd-t3', auto: false, text: q('Vỗ tay cứ 3 nhịp một lần, nhờ một người vỗ cứ 5 nhịp một lần, cùng đếm to. Hai người vỗ trùng nhau ở nhịp mấy? Kể rồi đánh dấu.', 'Clap on every 3rd beat while someone else claps on every 5th, counting aloud together. On which beat do you clap at the same time? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chờ, rồi lên cùng lúc', 'Wait, then rise together'), items: [
              { svg: figRoot, alt: q('Ấu trùng bên rễ cây dưới đất.', 'Grubs by tree roots underground.'), text: q('**Ấu trùng** ve sống dưới đất, hút **nhựa rễ cây**. Nhựa rất loãng nên chúng lớn **rất chậm**.', 'Cicada **grubs** live underground and suck **sap from roots**. The sap is so thin that they grow **very slowly**.') },
              { svg: figUp, alt: q('Mũi tên từ đất đi lên.', 'An arrow rising from the soil.'), text: q('Tới năm cuối, khi đất **ấm khoảng 18 °C**, cả nhóm chui lên trong **vài tuần**.', 'In the last year, when the soil **warms to about 18 °C**, the whole group climbs out within **a few weeks**.') },
              { svg: figFull, alt: q('Một con chim giữa nhiều ve.', 'One bird among many cicadas.'), text: q('Chim ăn tới **no** thì ngưng. Số ve còn lại vẫn rất đông. Đó là **bão hoà kẻ săn mồi**.', 'Birds eat until **full**, then stop. Plenty of cicadas remain. This is **predator satiation**.') }
          ] },
          { type: 'check', question: mc('b12cd-c1', 'predict',
            q('Một con ve đếm nhầm, chui lên sớm bốn năm, quanh nó chẳng có con nào khác. Chuyện gì dễ xảy ra?', 'One cicada miscounts and comes up four years early, with no others around. What is likely?'),
            [
              [q('Nó sống lâu hơn vì đỡ chen chúc', 'It lives longer with more room'), q('Đang đói, chim gặp đúng một con ve thì làm gì?', 'What does a hungry bird do with the one cicada around?')],
              [q('Bị ăn mất, hoặc không tìm được bạn tình', 'It is eaten, or finds no mate'), q('Lợi thế nằm ở đám đông, đi một mình là mất.', 'The advantage is in the crowd; alone it is gone.'), true],
              [q('Nó chui xuống ngủ tiếp', 'It digs in again and sleeps'), q('Đã mọc cánh rồi thì có sống dưới đất được không?', 'With wings grown, can it live underground?')],
              [q('Nó sẽ gọi điện cho cả nhóm dưới đất để hẹn dời lịch lên sớm bốn năm cho kịp lúc nó đang ở trên này một mình', 'It phones the whole group under the ground and has them move the date up by four years to join it while it is here'), q('Dưới đất có nghe được tiếng nó kêu không?', 'Can they hear it singing down there?')]
            ],
            q('Con nào lệch nhịp thì ít để lại con. Qua nhiều đời, cả nhóm càng đúng giờ hơn. Đó là chọn lọc tự nhiên.', 'Those out of step leave few young. Over many generations the group keeps better time. That is natural selection.'),
            { svg: figC1, alt: q('Một con ve và một con chim.', 'One cicada and one bird.') }) },
          { type: 'chain', title: q('Bí ẩn của con số', 'The riddle of the number'), items: [
              { svg: figPrime, alt: q('Hai số 13 và 17.', 'The numbers 13 and 17.'), text: q('Có loài lên mỗi **13 năm**, có loài mỗi **17 năm**. Cả hai đều là **số nguyên tố**.', 'Some kinds rise every **13 years**, others every **17**. Both are **prime numbers**.') },
              { svg: figClock, alt: q('Hai hàng chấm với nhịp khác nhau.', 'Two rows of dots at different beats.'), text: q('**Giả thuyết 1**: chu kì nguyên tố ít **trùng** với những năm kẻ thù sinh sôi đông nhất.', '**Hypothesis 1**: a prime cycle seldom **coincides** with the years when enemies are most numerous.') },
              { svg: figMixed, alt: q('Hai con ve khác màu gặp nhau.', 'Two cicadas of different colours.'), text: q('**Giả thuyết 2**: hai nhóm khác chu kì ít gặp nhau, nên ít **lai** và ít bị **lệch nhịp**.', '**Hypothesis 2**: groups with different cycles seldom meet, so they seldom **interbreed** and **lose step**.') }
          ] },
          { type: 'check', question: mc('b12cd-c2', 'explain',
            q('Theo giả thuyết trên, vì sao chu kì 16 năm lại kém hơn 17 năm, dù chỉ lệch một năm?', 'By that hypothesis, why would a 16-year cycle be worse than 17, just one year apart?'),
            [
              [q('Vì 16 nhỏ hơn', 'Because 16 is smaller'), q('Vậy 13 còn nhỏ hơn nữa thì sao?', 'Then what about 13, which is smaller still?')],
              [q('Vì 16 là số xui', '16 is unlucky'), q('Kẻ thù có biết số nào xui không?', 'Do hunters know about unlucky numbers?')],
              [q('16 chia hết cho 2, 4, 8 nên dễ trùng với lúc kẻ thù đông', '16 can be divided by 2, 4 and 8, so it often meets peaks of enemies'), q('Càng ít ước số thì càng ít lần trùng.', 'Fewer divisors, fewer meetings.'), true],
              [q('Vì tới năm thứ mười sáu thì đất bao giờ cũng bị khoá cửa, phải chờ người giữ chìa khoá quay lại thì mới mở ra', 'Because in the sixteenth year the ground is always locked, and they must wait for the keeper of the key to come back'), q('Ai giữ chìa khoá của mặt đất?', 'Who keeps the key to the ground?')]
            ],
            q('Các nhà khoa học còn tranh luận: 11 và 19 cũng là số nguyên tố mà không có loài ve nào dùng.', 'Scientists still argue about this: 11 and 19 are prime too, and no cicada uses them.'),
            { svg: figC2, alt: q('Số 16 và dấu hỏi.', 'The number 16 and a question mark.') }) },
          { type: 'chain', title: q('Rộng hơn một khu vườn', 'Beyond one garden'), items: [
              { svg: figMap, alt: q('Các ô màu khác nhau.', 'Squares of different colours.'), text: q('Mỗi vùng có **nhóm riêng**, lên vào **năm riêng**. Vì vậy gần như năm nào cũng có nơi nghe ve.', 'Each region has **its own group** and **its own year**. So nearly every year, somewhere hears them.') },
              { svg: figFeed, alt: q('Xác ve dưới gốc cây.', 'A dead cicada under a tree.'), text: q('Ve chết hàng loạt, xác **phân huỷ** ngay dưới gốc cây. Đất nhận thêm **nitrogen**, cây được bón phân.', 'They die in masses and **decay** under the trees. The soil gains **nitrogen**, and the trees are fed.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi kẻ thù cũng có chu kì đều đặn. Thật ra ít loài như vậy, nên giả thuyết này còn đang bàn cãi.', 'We treat enemies as having regular cycles too. Few really do, so this hypothesis is still debated.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: kẻ săn có no không, và hai chu kì này bao lâu mới trùng nhau?', 'Ask: can the hunter be filled up, and how long until these two cycles coincide?') },
        keyPoints: [
          { svg: figFull, alt: q('Ăn không xuể.', 'Too many.'), text: q('Lên cùng lúc thì phần lớn sống sót.', 'Rising together, most survive.') },
          { svg: figPrime, alt: q('Số nguyên tố.', 'Primes.'), text: q('Ít ước số thì ít lần trùng.', 'Fewer divisors, fewer meetings.') },
          { svg: figRoot, alt: q('Rễ cây.', 'Roots.'), text: q('Mất cây là mất cả một thế hệ ve.', 'Lose the trees and you lose a generation.') }
        ],
        links: [
          { lesson: 'b12-popecology', note: q('Con đã biết quần thể có lúc tăng vọt, lúc giảm. Ở ve, cả vùng tăng vọt đúng một mùa rồi im.', 'You know populations boom and shrink. With these cicadas a whole region booms for one season, then falls silent.') },
          { lesson: 'b12-darwin', note: q('Con đã biết chọn lọc tự nhiên giữ lại con sống sót và đẻ được. Con ve lệch nhịp thường bị loại.', 'You know natural selection keeps those that survive and breed. A cicada out of step is usually lost.') }
        ]
      },
      practice: {
        questions: [
          mc('b12cd-p1', 'find-error',
            q('Bạn nói: “Ve là loài chết sớm nhất, cả đời chỉ sống có vài tuần.” Nhầm ở đâu?', 'A friend says, “Cicadas die youngest of all. Their whole life is a few weeks.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Trước khi có cánh, nó ở đâu?', 'Where was it before it had wings?')],
              [q('Phải nói là vài giờ', 'It should say hours'), q('Tiếng ve nhà con kéo dài mấy ngày mỗi hè?', 'How many days a summer do you hear them?')],
              [q('Ve sống mãi mãi, vì mỗi lần lột xác là nó lại bắt đầu một cuộc đời mới tinh và quên hết chuyện cũ', 'Cicadas live for ever, since each time they shed their skin they start a brand-new life and forget all that went before'), q('Vậy xác ve chết dưới gốc cây là của ai?', 'Then whose dead bodies lie under the trees?')],
              [q('Vài tuần chỉ là lúc có cánh; nó đã sống nhiều năm dưới đất', 'Those weeks are just its winged stage; it lived underground for years'), q('Phần lớn đời nó ở chỗ mình không thấy.', 'Most of its life is out of our sight.'), true]
            ],
            q('Tính cả thời gian dưới đất, đây là một trong những côn trùng sống lâu nhất.', 'Counting its years underground, it is among the longest-lived insects.'),
            { svg: figP1, alt: q('Tờ lịch với vài ngày.', 'A calendar with a few days.') }),
          mc('b12cd-p2', 'what-if',
            q('Ve đang ở dưới đất năm thứ chín. Người ta chặt hết cây, đổ bê tông làm bãi đậu xe. Tám năm nữa thì sao?', 'The cicadas are in their ninth year underground. People fell all the trees and pave the land for parking. What happens eight years on?'),
            [
              [q('Chúng vẫn lên như thường', 'They come up as usual'), q('Tám năm ấy chúng ăn gì?', 'What do they eat for those eight years?')],
              [q('Lên đông hơn', 'Even more come up'), q('Mất nguồn ăn thì số con tăng hay giảm?', 'With their food gone, do numbers grow?')],
              [q('Gần như không con nào lên', 'Hardly any come up'), q('Hết rễ cây là hết nhựa để hút.', 'No roots, no sap to drink.'), true],
              [q('Chúng học lái xe, vì sống lâu dưới bãi đậu xe thì con nào rồi cũng quen với tiếng máy và biết cách vào số', 'They learn to drive, for after years under a car park every one of them knows the sound of engines and how to change gear'), q('Ấu trùng có chân đạp ga không?', 'Can a grub reach the pedals?')]
            ],
            q('Một số nhóm ve đã biến mất theo cách này. Cả một thế hệ nằm chung một chỗ nên rất dễ mất hết.', 'Some groups have vanished this way. A whole generation in one place is easily lost.'),
            { svg: figP2, alt: q('Mặt đường trên các ấu trùng.', 'A road above the grubs.') }),
          mc('b12cd-p3', 'explain',
            q('Ở Việt Nam, hè nào con cũng nghe ve kêu. Mỗi con ve cũng nằm dưới đất vài năm. Sao không có năm nào im tiếng?', 'In Vietnam you hear cicadas every summer, though each one also spends a few years underground. Why is there no silent year?'),
            [
              [q('Ve già kêu lại', 'Old ones sing again'), q('Ve có cánh sống qua được năm sau không?', 'Do winged cicadas live to the next year?')],
              [q('Các lứa lệch năm nhau, nên hè nào cũng có một lứa tới lượt', 'The broods are out of step, so each summer one of them is due'), q('Mỗi lứa một lịch, gộp lại thì năm nào cũng có.', 'Each has its own calendar; together they fill every year.'), true],
              [q('Do loa phóng thanh', 'It is loudspeakers'), q('Nghe kĩ xem tiếng ấy từ cây nào?', 'Listen: from which tree does it come?')],
              [q('Vì mùa hè dài hơn', 'Summers are longer'), q('Hè dài có làm ấu trùng lớn xong trong một năm không?', 'Does a long summer make a grub grow up in one year?')]
            ],
            q('Loại ve này gọi là ve hằng năm. Các loài trong bài, hẹn cả vùng lên cùng một năm, sống ở Bắc Mỹ.', 'These are called annual cicadas. The kinds in this lesson, with a whole region rising in one year, live in North America.'),
            { svg: figP3, alt: q('Ba con ve.', 'Three cicadas.') }),
          {
            id: 'b12cd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một khu vườn có 9000 con ve chui lên. Chim và sóc ở đó chỉ ăn nổi 150 con mỗi ngày. Mùa ve kéo dài 20 ngày. Bao nhiêu con không bị ăn?', 'In one garden 9000 cicadas come up. The birds and squirrels there can eat just 150 a day. The season lasts 20 days. How many are not eaten?'),
            figure: { svg: figP4, alt: q('Một con chim và hàng ve.', 'A bird and a row of cicadas.') },
            answer: 6000, tolerance: 0, unit: q('con', 'cicadas'),
            commonErrors: [
              { value: 3000, feedback: q('Đó là số bị ăn. Đề hỏi số còn lại.', 'That is how many were eaten. The question asks for the rest.') },
              { value: 8850, feedback: q('Con mới trừ một ngày. Mùa ve dài bao lâu?', 'You took away one day. How long is the season?') }
            ],
            wrongFeedback: q('Cả mùa chim ăn được bao nhiêu con?', 'How many are eaten over the season?'),
            hint: q('150 × 20, rồi lấy 9000 trừ đi.', '150 × 20, then take that from 9000.'),
            explain: q('Nếu 9000 con ấy lên rải đều trong nhiều năm thì chim ăn được gần hết.', 'If those 9000 came up a few at a time over many years, birds could eat nearly all of them.')
          },
          {
            id: 'b12cd-p5', type: 'order', kind: 'predict',
            prompt: q('Đời một con ve 17 năm: xếp thứ tự.', 'The life of a 17-year cicada: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trứng nở trên cành cây', 'The egg hatches on a twig') },
              { text: q('Ấu trùng rơi xuống, chui vào đất', 'The grub drops and digs into the soil') },
              { text: q('Hút nhựa rễ cây nhiều năm', 'It sucks sap from roots for years') },
              { text: q('Chui lên, lột xác, mọc cánh, tìm bạn', 'It climbs out, sheds its skin, gets wings and finds a mate') }
            ],
            wrongFeedback: q('Ve cái đẻ trứng ở đâu?', 'Where does the female lay her eggs?'),
            hint: q('Cành, đất, rễ, rồi trời.', 'Twig, soil, roots, then sky.'),
            explain: q('Vỏ khô con thấy bám trên thân cây là bộ áo cuối cùng của ấu trùng.', 'The dry shell you find on a trunk is the grub’s last coat.')
          },
          mc('b12cd-p6', 'compute',
            q('Một loài ve lên mỗi 13 năm. Một loài kẻ thù đông lên mỗi 9 năm. Năm nay cả hai cùng đông. Bao nhiêu năm nữa mới lại trùng nhau?', 'One cicada comes up every 13 years. One enemy peaks every 9 years. This year they coincide. In how many years will they do so again?'),
            [
              [q('117 năm', '117 years'), q('13 × 9, vì hai số không có ước chung.', '13 × 9, as they share no divisor.'), true],
              [q('22 năm', '22 years'), q('Con cộng hai chu kì. Tới năm ấy, loài nào đông?', 'You added the cycles. In that year, which one peaks?')],
              [q('4 năm', '4 years'), q('Con trừ hai chu kì. Tới lúc ấy ve đã lên chưa?', 'You subtracted. Are the cicadas up by then?')],
              [q('39 năm', '39 years'), q('39 chia hết cho 13. Có chia hết cho chu kì kia không?', '13 goes into 39. Does the other cycle?')]
            ],
            q('Đó là bội chung nhỏ nhất con học ở lớp 6. Với ve 12 năm, câu trả lời chỉ còn 36.', 'This is the least common multiple from grade 6. For a 12-year cicada the answer would be just 36.'),
            { svg: figP6, alt: q('Hai chiếc đồng hồ.', 'Two clocks.') })
        ]
      },
      apply: {
        intro: q('Tiếng ve mùa thi, căn-tin giờ ra chơi, và cây nấm lạ trên xác ve.', 'Cicadas at exam time, a canteen at break, and a strange fungus on a dead cicada.'),
        questions: [
          mc('b12cd-a1', 'real-world',
            q('Mùa thi, ve kêu inh ỏi ngoài cửa sổ. Em con đòi xịt thuốc trừ sâu lên cả hàng cây cho im. Con chọn cách nào?', 'It is exam time and cicadas are deafening outside. Your brother or sister wants to spray insecticide on all the trees. What do you choose?'),
            [
              [q('Đóng cửa sổ, đeo nút tai, đợi hết mùa ve', 'Shut the window, wear earplugs and wait for the season to pass'), q('Ve không cắn, không phá cây lớn, vài tuần là hết.', 'They do not bite or ruin big trees, and are gone in weeks.'), true],
              [q('Xịt thật đậm cả hàng cây, vì ve chết hết thì chim với ong quanh đó sẽ vui hơn do khỏi phải nghe ồn', 'Spray the whole row heavily, since with all the cicadas dead the birds and bees nearby will be happy with the peace'), q('Thuốc ấy chỉ giết ve thôi sao?', 'Does that spray kill cicadas and nothing else?')],
              [q('Chặt cây', 'Cut down the trees'), q('Mất cây thì trưa hè lấy bóng ở đâu?', 'Without trees, where is the summer shade?')],
              [q('Kêu to hơn ve', 'Shout louder than they do'), q('Ve có nhường không?', 'Will they give way?')]
            ],
            q('Thuốc trừ sâu bay vào nhà còn hại người hít phải. Ong và chim ăn côn trùng dính thuốc cũng chết theo.', 'Spray drifting indoors harms people too. Bees, and birds that eat poisoned insects, die as well.'),
            { svg: figA1, alt: q('Cửa sổ và con ve.', 'A window and a cicada.') }),
          mc('b12cd-a2', 'connect',
            q('Căn-tin chỉ có một cô bán hàng. Chuông reo, cả trường ùa xuống một lượt. Cô bán không ngơi tay mà vào lớp vẫn còn rất nhiều bạn cầm nguyên tiền. Giống điều gì trong bài?', 'The canteen has one seller. The bell rings and the whole school rushes down at once. The seller never stops, yet when class starts many still have their money. What in the lesson is this like?'),
            [
              [q('Chu kì là số nguyên tố', 'A cycle that is a prime number'), q('Có ai đếm năm trong chuyện này không?', 'Is anyone counting years here?')],
              [q('Ấu trùng hút nhựa rễ', 'Grubs sucking root sap'), q('Ở đây thứ gì đang bị quá tải?', 'What is being overloaded here?')],
              [q('Xác ve nuôi đất', 'Dead cicadas feeding the soil'), q('Có gì rơi xuống đất không?', 'Does anything fall to the ground?')],
              [q('Ve lên quá đông cùng lúc, chim ăn không kịp', 'So many cicadas at once that birds cannot keep up'), q('Kẻ phục vụ hay kẻ săn đều có sức chứa.', 'A seller and a hunter both have a limit.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn muốn được cô bán phục vụ. Con ve thì mong chim đừng tới lượt mình.', 'The picture breaks at one point: pupils want to be served. A cicada hopes its turn never comes.'),
            { svg: figA2, alt: q('Một quầy hàng và nhiều người.', 'One counter and many people.') }),
          {
            id: 'b12cd-a3', type: 'open', kind: 'explain',
            prompt: q('Chú hàng xóm đào được mấy xác ve dưới đất, trên đầu mọc nấm như nhánh san hô. Chú nói: “Đông trùng hạ thảo đó, quý lắm, nấu cháo cho cả nhà bồi bổ.” Con nói gì?', 'A neighbour digs up dead cicadas with fungus growing from their heads like coral. “This is precious caterpillar fungus,” says the neighbour. “Let us cook it in porridge for everybody.” What do you say?'),
            figure: { svg: figA3, alt: q('Xác ve mọc nấm.', 'A dead cicada with fungus growing on it.') },
            points: [
              q('Nói đây là nấm lạ: nấm trên xác ve không phải đông trùng hạ thảo.', 'Say it is unknown: fungus on cicadas is not caterpillar fungus.'),
              q('Nói chuyện đã xảy ra: nhiều người ăn vào đã ngộ độc nặng.', 'Say what has happened: many who ate it were badly poisoned.'),
              q('Đề nghị: đừng nấu; ai lỡ ăn thì gọi 115, mang theo mẫu nấm.', 'Suggest: do not cook it; if anyone has eaten it, call 115 and bring a sample.')
            ],
            model: q('Chú ơi, đừng nấu. Nấm mọc trên xác ve không phải đông trùng hạ thảo đâu. Nhiều người ở mình ăn thứ này rồi nôn, co giật, phải cấp cứu. Nấu chín cũng không chắc hết độc. Chú bỏ đi rồi rửa tay kĩ nha. Ai lỡ ăn thì đi bệnh viện liền, đừng đợi thấy mệt, nhớ mang theo ít nấm.', 'Please do not cook it. Fungus on dead cicadas is not caterpillar fungus. People in our country have eaten it and ended up vomiting, having fits and in emergency care. Cooking may not destroy the poison. Please throw it away and wash your hands well. If anyone has eaten some, go to hospital now without waiting to feel ill, and bring a piece along.'),
            explain: q('Đừng móc họng cho nôn: dễ sặc. Người đã lơ mơ hay co giật thì cho nằm nghiêng và gọi 115.', 'Do not make anyone vomit: they may choke. If they are drowsy or having a fit, lay them on their side and call 115.')
          }
        ],
        mission: q('Rải 5 hạt đậu ra sân, tối kiểm lại. Hôm khác rải 200 hạt. Đoán trước: lần nào còn lại nhiều phần hơn sau một ngày có chim, kiến và gà ghé ăn? Đếm rồi tính phần còn lại.', 'Scatter 5 beans in the yard and check in the evening. Another day scatter 200. Guess first: after a day of birds, ants and hens, which time is a larger share left? Count, then work out the share.')
      },
      review: {
        cards: [
          { id: 'b12cd-r1', front: q('Vì sao ve 17 năm lên cùng lúc?', 'Why do 17-year cicadas rise together?'), back: q('Để kẻ thù ăn không xuể.', 'So enemies cannot eat them all.') },
          { id: 'b12cd-r2', front: q('Hiện tượng ấy tên gì?', 'What is that called?'), back: q('Bão hoà kẻ săn mồi.', 'Predator satiation.') },
          { id: 'b12cd-r3', front: q('13 và 17 có gì đặc biệt?', 'What is special about 13 and 17?'), back: q('Đều là số nguyên tố.', 'Both are prime.') },
          { id: 'b12cd-r4', front: q('Dưới đất ve ăn gì?', 'What do they eat underground?'), back: q('Nhựa rễ cây.', 'Sap from roots.') },
          { id: 'b12cd-r5', front: q('Nấm mọc trên xác ve có ăn được không?', 'Can you eat fungus from a dead cicada?'), back: q('Không, đã có nhiều người ngộ độc.', 'No, many people have been poisoned.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
