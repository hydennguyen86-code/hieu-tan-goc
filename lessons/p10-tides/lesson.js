/* Lesson: p10-tides — Thuỷ triều, nhật thực và nguyệt thực (Chuyên đề Vật lí 10). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-tides/sky-lab'].model, D = M.draw;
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
  var SUN = '#fbbf24', EA = '#22c55e', MO = '#cbd5e1', SEA = '#38bdf8', GN = '#16a34a', RD = '#dc2626';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function sea(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + SEA + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function wave(x, y, w) { return '<path d="M' + x + ',' + y + ' H' + (x + w) + ' V102 H' + x + ' Z" fill="#7dd3fc"/>' + path('M' + x + ',' + y + ' H' + (x + w), '#0369a1', 4); }
  function boat(x, y) { return '<path d="M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' L' + (x + 17) + ',' + (y + 14) + ' H' + (x - 17) + ' Z" fill="#92400e" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M' + x + ',' + y + ' V' + (y - 24), INK, 3) + '<path d="M' + (x + 3) + ',' + (y - 24) + ' L' + (x + 19) + ',' + (y - 6) + ' H' + (x + 3) + ' Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2"/>'; }
  function man(x, y, c) { return '<circle cx="' + x + '" cy="' + (y - 34) + '" r="8" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',' + (y - 25) + ' V' + (y - 10) + ' M' + (x - 10) + ',' + (y - 19) + ' H' + (x + 10) + ' M' + x + ',' + (y - 10) + ' L' + (x - 7) + ',' + y + ' M' + x + ',' + (y - 10) + ' L' + (x + 7) + ',' + y, c || INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(wave(44, 50, 52) + wave(100, 88, 52) + wave(156, 50, 52) + sep(232) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPull = card(ball(96, 64, 24, EA) + ball(192, 64, 11, MO) + go(44, 64, 62, 64, RD) + go(82, 64, 110, 64, '#7f1d1d') + go(126, 64, 172, 64, RD) + sep(220) + tick(256, 62), 126);
  var figBulge = card(sea(86, 64, 42, 27) + ball(86, 64, 21, EA) + ball(170, 64, 11, MO) + sep(202) + tick(238, 62), 126);
  var figSpin = card(sea(84, 64, 42, 27) + ball(84, 64, 21, EA) + dot(105, 64, 6, RD) + path('M64,28 Q84,16 106,28 M98,18 L107,28 L94,32', INK, 4) + sep(148) + '<circle cx="190" cy="64" r="26" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M190,48 V64 H202', INK, 4) + sep(236) + big(290, 80, '+50', RD, 38), 126);

  /* learning part 2 */
  var figLine = card(ball(62, 64, 20, SUN) + ball(112, 64, 8, MO) + sea(166, 64, 38, 22) + ball(166, 64, 17, EA) + sep(222) + path('M248,100 V30 M238,42 L248,28 L258,42', GN, 6) + sep(276) + tick(310, 62), 126);
  var figRight = centred(ball(62, 72, 20, SUN) + ball(158, 28, 8, MO) + sea(158, 76, 24, 24) + ball(158, 76, 17, EA) + sep(208) + path('M234,96 V66 M226,76 L234,64 L242,76', RD, 6), 57);
  var figEclipse = centred(ball(60, 62, 18, SUN) + '<path d="M102,54 L150,60 V66 L102,70 Z" fill="#64748b"/>' + ball(102, 62, 8, MO) + ball(156, 62, 15, EA) + sep(186) + ball(212, 62, 18, SUN) + '<path d="M258,47 L330,50 V74 L258,77 Z" fill="#64748b"/>' + ball(258, 62, 15, EA) + ball(306, 62, 8, '#c2410c'), 15);

  /* where you meet it */
  var figStakes = card(wave(44, 76, 100) + path('M64,102 L70,84 M94,102 L100,84 M124,102 L130,84', '#78350f', 6) + boat(92, 62) + sep(162) + wave(180, 100, 84) + path('M192,102 L198,72 M222,102 L228,72 M250,102 L256,72', '#78350f', 6) + sep(284) + tick(318, 62), 126);
  var figSalt = centred(wave(44, 76, 60) + go(110, 84, 136, 84, SEA) + '<rect x="144" y="74" width="58" height="26" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + sep(222) + '<path d="M240,100 L266,58 L292,100 Z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', 32);

  /* questions */
  var figC1 = card(ball(80, 64, 26, EA) + ball(180, 64, 11, MO) + go(74, 42, 104, 42, RD) + go(74, 86, 104, 86, RD) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card('<rect x="44" y="26" width="76" height="76" rx="8" fill="#1e293b"/>' + ball(82, 60, 21, '#fef9c3') + sep(140) + wave(158, 78, 60) + sep(236) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ball(62, 64, 20, SUN) + ball(124, 64, 16, EA) + ball(176, 64, 9, MO) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(ball(76, 64, 24, EA) + ball(186, 64, 11, MO) + go(170, 64, 126, 64, INK) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(ball(76, 64, 30, SUN) + sep(124) + ball(150, 64, 11, MO) + sep(178) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(wave(44, 56, 70) + go(122, 72, 150, 72, INK) + '<circle cx="186" cy="64" r="26" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M186,48 V64 H198', INK, 4) + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(wave(44, 78, 130) + boat(108, 66) + path('M196,100 V40 M186,54 L196,38 L206,54', GN, 6) + sep(226) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(wave(44, 88, 150) + '<path d="M84,90 Q122,62 160,90 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + man(112, 76, INK) + man(136, 77, INK) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(60, 84, INK) + man(108, 84, INK) + man(184, 84, INK) + go(56, 100, 68, 100, RD) + go(98, 100, 124, 100, RD) + go(164, 100, 206, 100, RD) + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(ball(70, 58, 24, '#fef9c3') + sep(112) + man(140, 96, INK) + sep(168) + '<path d="M184,40 H214 L210,96 H188 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + '<path d="M186,60 H212 L209,94 H189 Z" fill="#38bdf8"/>' + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ball(62, 64, 20, SUN) + ball(112, 64, 8, MO) + sea(168, 64, 38, 22) + ball(168, 64, 17, EA) + sep(226) + tick(260, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-tides',
    version: 1,
    minutes: 45,
    summary: q('Trăng kéo hai phía Trái Đất không đều nên biển phồng hai phía. Thẳng hàng: nước cường. Vuông góc: nước kém. Bóng che đúng đường: nhật, nguyệt thực.', 'The Moon pulls the Earth unevenly, so the sea bulges on two sides. In line: strong tides; at right angles: weak ones. An exact line gives eclipses.'),
    terms: [q('thuỷ triều', 'tide'), q('triều cường', 'spring tide'), q('nhật thực', 'solar eclipse'), q('nguyệt thực', 'lunar eclipse')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'phan nguyen quoc tu', verified: '2026-12-27', title: q('Chuyên đề Vật lí 10, Bài 6: Nhật thực, nguyệt thực và thuỷ triều', 'Grade 10 special topic: eclipses and tides (Vietnamese)'), url: 'https://www.youtube.com/watch?v=SyIsML2YBQU' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao mỗi ngày có hai lần triều? (tiếng Anh)', 'Why are there two tides a day?'), url: 'https://www.youtube.com/watch?v=mpRJhhbKLFc' }
    ],
    steps: {
      hook: {
        scenario: q('Mỗi ngày Trăng chỉ đi qua đỉnh đầu một lần. Vậy mà ở phần lớn bờ biển trên thế giới, nước dâng lên tới hai lần.', 'The Moon passes overhead just once a day. Yet on most coasts of the world the water rises twice.'),
        prompt: q('Lần dâng thứ hai từ đâu ra?', 'Where does the second rise come from?'),
        figure: { svg: figHook, alt: q('Nước cao, nước thấp, rồi nước cao.', 'High water, low, then high again.') },
        options: [
          { text: q('Mặt Trời kéo thêm một lần nữa', 'The Sun pulls once more') },
          { text: q('Sóng dội từ bờ bên kia về', 'A wave bounces off the far shore') },
          { text: q('Phía xa Trăng cũng phồng lên', 'The side away from the Moon bulges too') }
        ],
        answer: 2,
        reveal: q('Trăng kéo phía gần mạnh nhất, tâm Trái Đất vừa vừa, phía xa yếu nhất. Phía gần bị kéo vượt lên, còn nước phía xa thì bị bỏ lại sau. Thế là biển phồng ở cả hai phía. Trái Đất quay một vòng, bờ biển đi qua cả hai chỗ phồng, nên có hai lần nước lớn.', 'The Moon pulls the near side hardest, the centre less and the far side least. The near side is drawn ahead; the far water is left behind. So the sea bulges on two sides. In one turn of the Earth, a coast passes through both bulges and gets two high waters.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-tides/sky-lab',
        tasks: [
          { id: 'p10td-t1', auto: true, text: q('Mở Triều mạnh yếu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Strong or weak tide. Get 4 cases right on the first guess.') },
          { id: 'p10td-t2', auto: true, text: q('Mở Ai che ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who blocks whom. Get 4 cases right on the first guess.') },
          { id: 'p10td-t3', auto: false, text: q('Tối nay nhìn Trăng: tròn, khuyết nửa hay không thấy? Đoán nước đang cường hay kém, rồi tra bảng giờ nước của một bãi biển. Làm xong thì đánh dấu.', 'Look at the Moon tonight: full, half or missing? Guess if tides are strong or weak, then check a tide table for a beach. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao biển phồng hai phía', 'Why the sea bulges twice'), items: [
              { svg: figPull, alt: q('Mũi tên kéo mạnh ở gần, yếu ở xa.', 'Strong pull near, weak pull far.'), text: q('Trăng hút **phía gần mạnh**, **phía xa yếu**. Chỗ **chênh nhau** ấy kéo giãn Trái Đất.', 'The Moon pulls the **near side hard** and the **far side weakly**. That **difference** stretches the Earth.') },
              { svg: figBulge, alt: q('Biển phồng ở hai phía Trái Đất.', 'The sea bulging on two sides.'), text: q('Đất đá cứng nên giãn ít. **Nước biển** thì chảy được, dồn thành **hai chỗ phồng** đối nhau.', 'Rock is stiff and hardly stretches. **Sea water** can flow, and gathers in **two opposite bulges**.') },
              { svg: figSpin, alt: q('Trái Đất quay, đồng hồ, cộng năm mươi.', 'The Earth turning, a clock, plus fifty.'), text: q('Trái Đất quay, bờ biển **đi qua hai chỗ phồng**. Trăng cũng nhích đi, nên nước lớn **trễ chừng 50 phút** mỗi ngày.', 'As the Earth turns, a coast **passes both bulges**. The Moon moves on too, so high water is **about 50 minutes later** daily.') }
          ] },
          { type: 'check', question: mc('p10td-c1', 'explain',
            q('Giả sử Trăng kéo mọi chỗ trên Trái Đất mạnh y hệt nhau. Khi ấy biển sẽ thế nào?', 'Suppose the Moon pulled every part of the Earth equally hard. What would the sea do?'),
            [
              [q('Biển phồng lên khắp nơi, cao hơn bây giờ rất nhiều', 'The sea would swell all over, far higher than now'), q('Nước ở đâu ra để chỗ nào cũng cao lên?', 'Where would extra water come from to rise all over?')],
              [q('Không còn nước lớn nước ròng, vì cả hành tinh bị kéo như một', 'No high or low water, as the whole planet is pulled as one'), q('Không có chỗ nào bị kéo hơn chỗ khác.', 'No place is pulled more than another.'), true],
              [q('Nước chỉ dâng ở phía nhìn thấy Trăng, phía kia thì cạn đi', 'Water would rise just on the Moon’s side and drain opposite'), q('Phía ấy có bị kéo mạnh hơn phía kia không?', 'Is that side pulled harder than the other?')],
              [q('Mọi thứ vẫn y như cũ, sức kéo của Trăng chẳng liên quan gì', 'All stays the same, as the Moon’s pull has no part in it'), q('Vậy vì sao giờ nước lớn lại chạy theo Trăng?', 'Then why does high water follow the Moon?')]
            ],
            q('Thứ gây ra thuỷ triều là chỗ chênh nhau của lực hút, chứ không phải bản thân lực hút.', 'What makes tides is the difference in the pull, not the pull itself.'),
            { svg: figC1, alt: q('Hai mũi tên bằng nhau trên Trái Đất.', 'Two equal arrows on the Earth.') }) },
          { type: 'chain', title: q('Khi thêm Mặt Trời', 'When the Sun joins in'), items: [
              { svg: figLine, alt: q('Mặt Trời, Trăng, Trái Đất thẳng hàng.', 'The Sun, Moon and Earth in line.'), text: q('**Thẳng hàng**, lúc trăng non và trăng tròn: hai sức kéo **cộng nhau**, gọi là **triều cường**.', '**In line**, at new and full Moon, the two pulls **add up**: a **spring tide**.') },
              { svg: figRight, alt: q('Trăng ở hướng vuông góc với Mặt Trời.', 'The Moon at right angles to the Sun.'), text: q('**Vuông góc**, lúc trăng khuyết nửa: hai bên **bù bớt nhau**, gọi là **triều kém**.', '**At right angles**, at half Moon, they **partly cancel**: a **neap tide**.') },
              { svg: figEclipse, alt: q('Bóng Trăng trúng Trái Đất, bóng Trái Đất trùm Trăng.', 'The Moon’s shadow on the Earth, the Earth’s on the Moon.'), text: q('Thẳng **đúng một đường** thì có bóng: Trăng che Mặt Trời là **nhật thực**, Trái Đất che Trăng là **nguyệt thực**.', 'On **exactly one line** shadows fall: the Moon hides the Sun in a **solar eclipse**; the Earth shades the Moon in a **lunar eclipse**.') }
          ] },
          { type: 'check', question: mc('p10td-c2', 'predict',
            q('Đêm nay trăng tròn vành vạnh. Trong một, hai ngày tới, mực nước ở bờ biển sẽ ra sao?', 'Tonight the Moon is perfectly full. What will the sea at the coast do over the next day or two?'),
            [
              [q('Gần như đứng yên cả ngày', 'Hardly move all day long'), q('Trăng tròn thì ba thiên thể nằm thế nào?', 'At full Moon, how are the three placed?')],
              [q('Dâng lên một lần rồi thôi hẳn', 'Rise once and then stop'), q('Trái Đất có ngừng quay không?', 'Does the Earth stop turning?')],
              [q('Lên rất cao, xuống rất thấp', 'Go very high, then very low'), q('Trăng tròn là lúc cả ba nằm trên một đường.', 'A full Moon means all three are in line.'), true],
              [q('Lên xuống ít hơn mọi hôm', 'Move less than on other days'), q('Đó là vào những ngày trăng khuyết nửa.', 'That is for days with a half Moon.')]
            ],
            q('Dân biển nhớ: rằm và đầu tháng âm lịch là kì nước cường. Đỉnh thường tới trễ một, hai ngày.', 'Coastal people know it: full Moon and new Moon bring the big tides. The peak often comes a day or two late.'),
            { svg: figC2, alt: q('Trăng tròn và mặt biển.', 'A full Moon and the sea.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figStakes, alt: q('Thuyền qua bãi cọc lúc nước lớn, cọc nhô lên lúc nước ròng.', 'A boat over stakes at high water; stakes bare at low water.'), text: q('Năm **938**, Ngô Quyền đóng cọc ở sông **Bạch Đằng**, nhử thuyền giặc vào lúc **nước lớn**, đánh lúc **nước rút**.', 'In **938** Ngo Quyen set stakes in the **Bach Dang** river, lured the enemy at **high water** and struck as it **fell**.') },
              { svg: figSalt, alt: q('Nước biển vào ruộng rồi thành muối.', 'Sea water into a field, then salt.'), text: q('Dân làm muối chờ **con nước lớn** để lấy nước biển **vào ruộng**, khỏi phải bơm.', 'Salt makers wait for **high water** to let the sea **into their fields** without pumping.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bờ và đáy biển làm triều phức tạp hơn. Ở Hòn Dấu, Hải Phòng, phần lớn ngày chỉ có một lần nước lớn.', 'Coasts and sea floors complicate tides. At Hon Dau, Hai Phong, most days have just one high water.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mặt Trời, Trăng và Trái Đất với biển phồng.', 'The Sun, the Moon and the Earth with a bulging sea.') },
        keyPoints: [
          { svg: figPull, alt: q('Chênh lực kéo.', 'Uneven pull.'), text: q('Gần kéo mạnh, xa kéo yếu, nên giãn ra.', 'Hard near, weak far, so it stretches.') },
          { svg: figBulge, alt: q('Hai chỗ phồng.', 'Two bulges.'), text: q('Một phía gần Trăng, một phía xa Trăng.', 'One near the Moon, one far from it.') },
          { svg: figEclipse, alt: q('Đúng một đường.', 'One exact line.'), text: q('Bóng rơi trúng thì có nhật, nguyệt thực.', 'If a shadow lands, there is an eclipse.') }
        ],
        links: [
          { lesson: 'p10-weight-tension', note: q('Trái Đất hút quả táo ra sao thì Trăng hút Trái Đất cũng bằng loại lực ấy.', 'The force that pulls an apple down is the kind the Moon uses on the Earth.') },
          { lesson: 'p6-moon', note: q('Lớp 6 con đã biết các hình dạng của Trăng, nay dùng chúng để đoán con nước.', 'In grade 6 you met the shapes of the Moon; now use them to guess the tide.') }
        ]
      },
      practice: {
        questions: [
          mc('p10td-p1', 'find-error',
            q('Một bạn nói: “Trăng tròn nào cũng nằm sau Trái Đất, nên tháng nào cũng có nguyệt thực.” Bạn nhầm ở đâu?', 'A classmate says: “Every full Moon is behind the Earth, so there is a lunar eclipse every month.” Where is the slip?'),
            [
              [q('Trăng tròn thật ra nằm phía Mặt Trời', 'A full Moon is really on the Sun’s side'), q('Nằm phía ấy thì ta thấy được mặt sáng không?', 'From there, could we see its lit face?')],
              [q('Trái Đất trong suốt nên không có bóng', 'The Earth is clear and casts no shadow'), q('Ban đêm tối là vì đâu?', 'Why is it dark at night?')],
              [q('Tháng nào cũng có, nhưng luôn bị mây che', 'It does happen monthly, but clouds hide it'), q('Cả thế giới cùng có mây một lúc sao?', 'Clouds over the whole world at once?')],
              [q('Trăng thường đi chệch trên hay dưới bóng', 'The Moon often passes above or below it'), q('Hiếm khi cả ba nằm trên đúng một đường.', 'The three are rarely on exactly one line.'), true]
            ],
            q('Đường đi của Trăng nghiêng khoảng 5 độ. Vì vậy mỗi năm thường chỉ có vài lần nhật thực và nguyệt thực.', 'The Moon’s path is tilted by about 5 degrees. So most years have just a few eclipses of each kind.'),
            { svg: figP1, alt: q('Mặt Trời, Trái Đất, rồi Mặt Trăng.', 'The Sun, the Earth, then the Moon.') }),
          mc('p10td-p2', 'what-if',
            q('Nếu Mặt Trăng ở gần Trái Đất hơn, chỉ còn cách một nửa so với bây giờ, thì thuỷ triều thế nào?', 'What if the Moon were nearer, at half the distance it is now? What would the tides be like?'),
            [
              [q('Vẫn y như cũ, Trăng đâu có nặng thêm', 'Just the same, as the Moon is no heavier'), q('Lực hút còn phụ thuộc vào gì ngoài khối lượng?', 'What else does the pull depend on?')],
              [q('Chỉ mạnh lên đúng một chút xíu thôi', 'A tiny bit stronger, and no more than that'), q('Ở gần thì hai phía có bị kéo khác nhau nhiều hơn không?', 'Nearby, do the two sides differ more?')],
              [q('Mạnh lên nhiều lần, làng ven biển ngập', 'Many times stronger, flooding coast villages'), q('Chỗ chênh giữa hai phía tăng rất nhanh khi lại gần.', 'The difference between the sides grows fast up close.'), true],
              [q('Biến mất, vì Trăng che hết Mặt Trời', 'It would vanish, as the Moon hides the Sun'), q('Thuỷ triều có cần ánh sáng không?', 'Do tides need light?')]
            ],
            q('Gần còn một nửa thì tác dụng gây triều mạnh gấp khoảng tám lần. Thật ra Trăng đang lùi xa dần, mỗi năm gần 4 cm.', 'At half the distance the tidal effect is about eight times as strong. In fact the Moon is drifting away, nearly 4 cm a year.'),
            { svg: figP2, alt: q('Mặt Trăng tiến lại gần Trái Đất.', 'The Moon coming closer to the Earth.') }),
          mc('p10td-p3', 'explain',
            q('Mặt Trời hút Trái Đất mạnh hơn Mặt Trăng rất nhiều, vậy mà phần triều do Mặt Trời gây ra lại nhỏ hơn. Vì sao?', 'The Sun pulls the Earth far harder than the Moon does, yet its share of the tide is smaller. Why?'),
            [
              [q('Vì ánh nắng làm nước bốc hơi, mất phần dâng lên', 'Sunlight dries up the water, so its rise is lost'), q('Ban đêm không có nắng, triều có khác hẳn không?', 'With no sunlight at night, are tides quite different?')],
              [q('Vì nó quá xa, hai phía Trái Đất bị hút gần bằng nhau', 'It is so far off that both sides are pulled almost alike'), q('Triều cần chỗ chênh, mà ở xa thì ít chênh.', 'Tides need a difference, and from afar there is little.'), true],
              [q('Vì Mặt Trời là khối khí, không hút được nước biển', 'The Sun is made of gas and cannot attract sea water'), q('Khối khí nặng thì có lực hấp dẫn không?', 'Does a heavy ball of gas have gravity?')],
              [q('Vì Mặt Trời chỉ hút phần đất liền, còn Trăng hút nước', 'The Sun attracts just land, while the Moon attracts water'), q('Lực hấp dẫn có chọn đất hay nước không?', 'Does gravity choose land or water?')]
            ],
            q('Phần triều do Mặt Trời bằng gần một nửa phần do Mặt Trăng. Nhờ vậy khi cộng, khi bù, mới có nước cường và nước kém.', 'The Sun’s share is nearly half the Moon’s. Adding or cancelling, the two give us strong tides and weak ones.'),
            { svg: figP3, alt: q('Mặt Trời to và Mặt Trăng nhỏ.', 'A large Sun and a small Moon.') }),
          {
            id: 'p10td-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ở một bến, mỗi ngày nước lớn tới trễ hơn hôm trước 50 phút. Sau 9 ngày, nước lớn tới trễ tất cả bao nhiêu phút?', 'At one pier high water comes 50 minutes later each day. After 9 days, how many minutes later is it in all?'),
            figure: { svg: figP4, alt: q('Mực nước và chiếc đồng hồ.', 'The water level and a clock.') },
            answer: 450, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 59, feedback: q('Con đang cộng hai số. Ngày nào cũng trễ thêm từng ấy phút cơ mà?', 'You added the two. Is it not that many minutes more every day?') },
              { value: 500, feedback: q('Con tính dư một ngày rồi. Đề cho mấy ngày?', 'That is one day too many. How many days are given?') }
            ],
            wrongFeedback: q('Mỗi ngày trễ thêm một lần như nhau.', 'Each day adds the same delay.'),
            hint: q('50 nhân với 9.', '50 times 9.'),
            explain: q('50 × 9 = 450 (phút), tức là 7 giờ rưỡi. Vì vậy tuần này nước lớn buổi sáng, tuần sau đã sang chiều.', '50 × 9 = 450 (minutes), or seven and a half hours. So high water in the morning one week moves to the afternoon the next.')
          },
          {
            id: 'p10td-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp hình dạng Trăng theo thứ tự trong một tháng, bắt đầu từ lúc không thấy Trăng.', 'Put the shapes of the Moon in order over a month, starting when it cannot be seen.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trăng non, không thấy gì', 'New Moon, nothing to see') },
              { text: q('Nửa vầng, đang to dần', 'Half Moon, growing') },
              { text: q('Trăng tròn', 'Full Moon') },
              { text: q('Nửa vầng, đang nhỏ dần', 'Half Moon, shrinking') }
            ],
            wrongFeedback: q('Từ không thấy gì tới tròn, Trăng to dần hay nhỏ dần?', 'From nothing to full, does it grow or shrink?'),
            hint: q('Non, nửa lớn dần, tròn, nửa nhỏ dần.', 'New, growing half, full, shrinking half.'),
            explain: q('Vậy mỗi tháng có hai kì nước cường, lúc Trăng non và Trăng tròn, xen giữa là hai kì nước kém.', 'So each month has two strong tides, at new and full Moon, with two weak ones between.')
          },
          mc('p10td-p6', 'compute',
            q('Tàu cần luồng sâu 9 m. Lúc nước ròng, luồng sâu 5,4 m, rồi mỗi giờ sâu thêm 0,8 m. Sau mấy giờ thì tàu vào được?', 'A ship needs a channel 9 m deep. At low water it is 5.4 m, then gains 0.8 m each hour. After how many hours can it enter?'),
            [
              [q('4,5', '4.5'), q('Còn thiếu 3,6 m, chia cho 0,8 m mỗi giờ.', 'It is 3.6 m short, over 0.8 m each hour.'), true],
              [q('11,25', '11.25'), q('Lúc nước ròng luồng đã có sẵn nước chưa?', 'Was there already water at low tide?')],
              [q('3,6', '3.6'), q('Đó là số mét còn thiếu. Mất bao lâu để bù?', 'That is the depth still missing. How long to make it up?')],
              [q('18', '18'), q('Cần cộng hai độ sâu hay tìm phần còn thiếu?', 'Add the two depths, or find what is missing?')]
            ],
            q('Cảng nào cũng có bảng giờ nước. Tàu lớn phải chờ đúng con nước mới ra vào được.', 'Every port has a tide table. Large ships must wait for the right water to come and go.'),
            { svg: figP6, alt: q('Con tàu và mũi tên nước dâng.', 'A ship and an arrow for rising water.') })
        ]
      },
      apply: {
        intro: q('Cồn cát xa bờ, ba bạn nắm tay chạy, và đêm rằm.', 'A far sandbank, three friends running, and a full Moon night.'),
        questions: [
          mc('p10td-a1', 'real-world',
            q('Nước ròng, cả nhóm lội bộ ra cồn cát xa bờ, tính chơi tới chiều mới về. Con nói gì với các bạn?', 'At low water the group wades to a sandbank far out, planning to stay till evening. What do you tell them?'),
            [
              [q('Xem giờ nước lên, về trước giờ ấy, và phải có người lớn đi cùng', 'Check when the water rises, go back before that, with an adult along'), q('Nước lên có thể lấp lối về phía sau lưng.', 'Rising water can cut off the way back behind you.'), true],
              [q('Cứ chơi thoải mái, bao giờ nước lên thì cả nhóm cùng bơi vào bờ', 'Play freely; when the water comes up, everyone can swim to shore'), q('Lúc ấy nước chảy xiết, bạn nào cũng bơi nổi sao?', 'With strong currents then, could everyone manage?')],
              [q('Nước lên chậm lắm, đợi ướt tới đầu gối rồi hãy về vẫn còn kịp', 'Water rises slowly, so wait till it is knee-deep and then go back'), q('Chỗ trũng giữa cồn và bờ sẽ ngập trước hay sau?', 'Will the dip between bank and shore flood first or last?')],
              [q('Trời trong thế này không có bão, cho nên nước sẽ không dâng đâu', 'The sky is clear with no storm coming, so the water will not rise'), q('Nước lớn nước ròng là do trời xấu à?', 'Do tides come from bad weather?')]
            ],
            q('Nếu lỡ bị nước vây, lên chỗ cao nhất, vẫy áo sáng màu và gọi 112, số cứu nạn. Đừng cố lội qua chỗ nước chảy.', 'If water traps you, go to the highest spot, wave something bright and call 112, the rescue number. Do not wade through moving water.'),
            { svg: figA1, alt: q('Hai người trên cồn cát giữa nước.', 'Two people on a sandbank amid water.') }),
          mc('p10td-a2', 'connect',
            q('Ba bạn nắm tay chạy cùng một hướng. Bạn đầu chạy nhanh nhất, bạn cuối chậm nhất, thế là hàng giãn ra ở cả hai phía bạn giữa. Giống ý nào?', 'Three friends run one way holding hands. The first is quickest, the last slowest, so the line stretches on both sides of the middle one. Which idea is that like?'),
            [
              [q('Bóng Trăng rơi trúng mặt đất', 'The Moon’s shadow hits the ground'), q('Ở đây có ai che ai không?', 'Is anyone blocking anyone here?')],
              [q('Đường đi của Trăng bị nghiêng', 'The Moon’s path is tilted'), q('Các bạn có chạy chệch lên xuống không?', 'Are they running above or below?')],
              [q('Trái Đất tự quay mỗi ngày', 'The Earth turns every day'), q('Có ai quay tròn không?', 'Is anyone spinning?')],
              [q('Kéo lệch nhau, biển giãn ra', 'Uneven pull stretches the sea'), q('Chẳng ai đẩy về sau, hàng vẫn dài ra ở cả hai đầu.', 'Nobody pushes backwards, yet the line grows at both ends.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn chạy bằng chân mình, còn nước và đất bị một vật ở rất xa kéo.', 'The picture breaks at one point: the friends use their own legs, while sea and land are pulled by something far away.'),
            { svg: figA2, alt: q('Ba người, mũi tên dài dần.', 'Three people with longer and longer arrows.') }),
          {
            id: 'p10td-a3', type: 'open', kind: 'explain',
            prompt: q('Bác hàng xóm nói: “Trăng kéo được cả biển thì kéo được nước trong người, nên rằm ai cũng cáu.” Con giải thích sao?', 'A neighbour says: “The Moon moves the sea, so it moves the water in us, and a full Moon makes everyone cross.” How do you explain?'),
            figure: { svg: figA3, alt: q('Trăng tròn, một người và cốc nước.', 'A full Moon, a person and a glass of water.') },
            points: [
              q('Triều có là vì hai đầu bị kéo khác nhau.', 'Tides come from unequal pulls at two ends.'),
              q('Người quá nhỏ, chênh gần như bằng không.', 'A person is so small that it is almost nothing.'),
              q('Cốc nước, hồ bơi cũng không có triều.', 'A glass or a pool has no tide either.')
            ],
            model: q('Con nói thuỷ triều có là vì hai phía Trái Đất cách nhau rất xa nên bị kéo khác nhau. Từ đầu tới chân mình gần quá, chỗ chênh gần như bằng không. Cốc nước, hồ bơi đêm rằm cũng đâu có dâng. Nếu bác thấy cáu, có thể vì trăng sáng làm khó ngủ, thử kéo rèm xem.', 'I would say tides exist because the two sides of the Earth are very far apart, so they are pulled unequally. From head to toe we are so short that the difference is almost nothing. A glass or a pool does not rise at full Moon either. If you feel cross, maybe bright moonlight spoils your sleep; try drawing the curtains.'),
            explain: q('Khi nghe một lời giải thích, con hãy hỏi: nếu đúng thì còn phải thấy điều gì nữa? Ở đây là cốc nước phải dâng.', 'When you hear an explanation, ask: if it were true, what else should we see? Here, the glass of water should rise.')
          }
        ],
        mission: q('Đổ nước vào chậu, lắc nhẹ cho nước sóng sánh. Nước dâng ở hai đầu chậu có cùng nguyên nhân với thuỷ triều không? Kể cho cả nhà nghe.', 'Fill a basin and rock it gently so the water sways. Does it rise at the ends for the same reason as the tide? Tell your family.')
      },
      review: {
        cards: [
          { id: 'p10td-r1', front: q('Thuỷ triều do đâu?', 'What causes tides?'), back: q('Trăng kéo hai phía Trái Đất không đều.', 'The Moon pulls the two sides unevenly.') },
          { id: 'p10td-r2', front: q('Triều cường lúc nào?', 'When are spring tides?'), back: q('Trăng non và trăng tròn.', 'At new and full Moon.') },
          { id: 'p10td-r3', front: q('Triều kém lúc nào?', 'When are neap tides?'), back: q('Trăng khuyết nửa.', 'At half Moon.') },
          { id: 'p10td-r4', front: q('Nhật thực: ai che ai?', 'Solar eclipse: who blocks whom?'), back: q('Trăng che Mặt Trời.', 'The Moon hides the Sun.') },
          { id: 'p10td-r5', front: q('Sao tháng nào cũng có trăng tròn mà ít nguyệt thực?', 'Why so few lunar eclipses?'), back: q('Đường đi của Trăng nghiêng.', 'The Moon’s path is tilted.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
