/* Lesson: p12-neodymium — Nam châm đất hiếm: miền từ, trục dễ từ hoá, nhiệt độ Curie (Vật lí 12, từ trường, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-neodymium/domain-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SV = '#e2e8f0';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function rt(x, y, c) { return path('M' + (x - 9) + ',' + y + ' H' + (x + 9) + ' M' + (x + 3) + ',' + (y - 6) + ' L' + (x + 9) + ',' + y + ' L' + (x + 3) + ',' + (y + 6), c, 3); }
  function lt(x, y, c) { return path('M' + (x + 9) + ',' + y + ' H' + (x - 9) + ' M' + (x - 3) + ',' + (y - 6) + ' L' + (x - 9) + ',' + y + ' L' + (x - 3) + ',' + (y + 6), c, 3); }
  function up(x, y, c) { return path('M' + x + ',' + (y + 9) + ' V' + (y - 9) + ' M' + (x - 6) + ',' + (y - 3) + ' L' + x + ',' + (y - 9) + ' L' + (x + 6) + ',' + (y - 3), c, 3); }
  function dn(x, y, c) { return path('M' + x + ',' + (y - 9) + ' V' + (y + 9) + ' M' + (x - 6) + ',' + (y + 3) + ' L' + x + ',' + (y + 9) + ' L' + (x + 6) + ',' + (y + 3), c, 3); }
  function disk(x, y, w) { return '<path d="M' + (x - w) + ',' + y + ' V' + (y + 12) + ' Q' + x + ',' + (y + 28) + ' ' + (x + w) + ',' + (y + 12) + ' V' + y + ' Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="8" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }
  function hammer(x, y) { return rect(x - 20, y, 40, 16, GY, 3) + rect(x - 4, y + 16, 8, 34, '#b45309', 2); }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 16) + ' Q' + (x + 4) + ',' + (y - 6) + ' ' + (x + 12) + ',' + (y - 8) + ' Q' + (x + 20) + ',' + (y + 4) + ' ' + (x + 13) + ',' + (y + 14) + ' H' + (x - 13) + ' Q' + (x - 20) + ',' + (y + 4) + ' ' + (x - 12) + ',' + (y - 8) + ' Q' + (x - 6) + ',' + (y - 6) + ' ' + x + ',' + (y - 16) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(disk(104, 26, 20) + hammer(104, 48) + sep(158) + ques(279, 84), 126);

  /* learning part 1 */
  var figAtom = centred(ball(100, 62, 24, SV) + path('M100,78 V42 M91,53 L100,42 L109,53', RD, 5) + path('M68,70 Q100,96 132,70', BL, 3.5), 100);
  var figDomain = centred(rect(60, 30, 88, 64, '#fff', 4) + path('M104,30 V94', INK, 2.5) + rt(74, 48, GN) + rt(92, 48, GN) + rt(74, 76, GN) + rt(92, 76, GN) + up(118, 48, OR) + up(136, 48, OR) + up(118, 76, OR) + up(136, 76, OR), 96);
  var figMess = centred(rect(60, 30, 88, 64, '#fff', 4) + path('M104,30 V94 M60,62 H148', INK, 2.5) + rt(82, 46, RD) + lt(126, 78, RD) + up(126, 46, RD) + dn(82, 78, RD), 96);

  /* learning part 2 */
  var figLine = centred(rect(60, 30, 88, 64, '#fff', 4) + rt(76, 46, GN) + rt(104, 46, GN) + rt(132, 46, GN) + rt(76, 78, GN) + rt(104, 78, GN) + rt(132, 78, GN), 96);
  var figAxis = centred('<path d="M84,30 L124,30 L138,46 V88 L98,88 L84,72 Z" fill="' + SV + '" stroke="' + INK + '" stroke-width="3"/>' + path('M111,96 V24 M103,33 L111,23 L119,33 M103,87 L111,97 L119,87', RD, 4.5), 89);
  var figHeat = centred(rect(72, 26, 64, 34, '#fecaca', 4) + rt(90, 43, RD) + up(116, 43, RD) + flame(104, 84), 96);

  /* learning part 3 */
  var figUse = centred(ball(78, 50, 17, '#334155') + ball(78, 50, 7, GY) + path('M78,68 Q78,96 104,92', INK, 4) + ball(134, 62, 22, SV) + path('M134,62 V42 M134,62 L151,72 M134,62 L117,72', INK, 4), 92);
  var figCycle = centred(path('M104,32 Q136,34 138,62 M128,54 L138,64 L148,54 M132,82 Q104,104 78,84 M80,96 L77,83 L90,84 M70,62 Q70,38 90,33', GN, 5), 91);

  /* questions */
  var figC1 = card(rect(64, 80, 80, 14, RD, 2) + rect(104, 80, 40, 14, BL, 2) + hammer(104, 22) + sep(164) + ques(282, 84), 126);
  var figC2 = card(disk(80, 54, 22) + path('M134,30 V88 M122,42 L146,76 M146,42 L122,76 M118,59 H150', '#38bdf8', 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M58,96 Q72,58 102,54 Q134,56 150,96 Z" fill="#d6a55c" stroke="' + INK + '" stroke-width="3"/>' + ball(94, 78, 5, SV) + ball(116, 84, 4, SV) + sep(170) + ques(285, 84), 126);
  var figP2 = card(rect(64, 40, 80, 44, SV, 4) + path('M92,62 Q92,50 104,50 Q116,50 116,62 Q116,74 104,74 M112,70 L102,74 L110,82', BL, 4) + sep(164) + ques(282, 84), 126);
  var figP3 = card(disk(100, 52, 32) + path('M84,34 L78,24 M100,32 V20 M116,34 L122,24', OR, 4) + sep(156) + ques(278, 84), 126);
  var figP4 = card(disk(100, 24, 16) + rect(76, 46, 48, 48, GY, 4) + sep(154) + ques(277, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M104,100 V56', INK, 6) + path('M104,54 V18 M104,54 L135,72 M104,54 L73,72', GY, 7) + ball(104, 54, 6, '#fff') + sep(158) + ques(279, 84), 126);
  var figA1 = card(ball(102, 58, 26, '#fcd9b6') + path('M92,52 H94 M110,52 H112', INK, 5) + path('M94,68 Q102,74 110,68', INK, 3) + ball(66, 92, 6, GY) + ball(80, 94, 6, GY) + sep(156) + ques(278, 84), 126);
  var figA2 = card(path('M56,68 H152', '#b45309', 5) + ball(68, 48, 8, '#fcd9b6') + ball(92, 48, 8, '#fcd9b6') + ball(116, 48, 8, '#fcd9b6') + ball(140, 48, 8, '#fcd9b6') + path('M68,57 V94 M92,57 V94 M116,57 V94 M140,57 V94', INK, 4) + sep(174) + ques(287, 84), 126);
  var figA3 = card(rect(58, 44, 28, 38, GY, 3) + rect(122, 44, 28, 38, GY, 3) + path('M92,63 H100 M108,63 H116', RD, 5) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(rect(60, 30, 88, 64, '#fff', 4) + rt(76, 46, GN) + rt(104, 46, GN) + rt(132, 46, GN) + rt(76, 78, GN) + rt(104, 78, GN) + rt(132, 78, GN), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-neodymium',
    version: 1,
    minutes: 45,
    summary: q('Trong nam châm có rất nhiều miền từ. Chúng cùng hướng thì lực cộng lại. Tinh thể Nd₂Fe₁₄B giữ chặt hướng ấy nên hút rất mạnh.', 'A magnet holds a great many domains. In line, their forces add up. Crystals of Nd₂Fe₁₄B grip that direction firmly, so they pull very hard.'),
    terms: [q('miền từ', 'magnetic domain'), q('từ hoá', 'magnetisation'), q('đất hiếm', 'rare earth'), q('nhiệt độ Curie', 'Curie temperature')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'B8 Chả Ai Cần Biết', verified: '2026-12-27', title: q('Vì sao nam châm neodymium lại mạnh tới vậy?', 'Why are neodymium magnets so strong? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=BTb6hOWMBnA' },
      { kind: 'video', lang: 'en', source: 'Worldnite Journey', verified: '2026-12-27', title: q('Nam châm mạnh nhất thế giới được làm ra sao? (tiếng Anh)', 'How are the world’s strongest magnets made?'), url: 'https://www.youtube.com/watch?v=Egmi22VONS0' }
    ],
    steps: {
      hook: {
        scenario: q('Một viên nam châm bạc, bé như đồng xu, nhấc bổng cả cây búa. Miếng nam châm đen cùng cỡ trên tủ lạnh chỉ giữ nổi tờ giấy.', 'A silvery magnet the size of a coin lifts a whole hammer. The black fridge magnet of the same size can just hold a sheet of paper.'),
        prompt: q('Viên bạc hơn ở chỗ nào?', 'What does the silvery one have?'),
        figure: { svg: figHook, alt: q('Viên nam châm nhỏ giữ cây búa.', 'A small magnet holding a hammer.') },
        options: [
          { text: q('Có pin giấu bên trong', 'A battery hidden inside') },
          { text: q('Nó nặng hơn hẳn', 'It is far heavier') },
          { text: q('Bên trong xếp thẳng hàng và giữ rất chặt', 'Its insides line up and hold tight') }
        ],
        answer: 2,
        reveal: q('Trong nam châm nào cũng có vô số vùng nhỏ, mỗi vùng như một nam châm tí hon. Ở viên bạc, các vùng ấy cùng chỉ một hướng nên lực cộng lại. Tinh thể của nó còn khoá chặt hướng đó, khó mà làm rối. Miếng tủ lạnh thì vùng yếu hơn, và nhà máy cũng không cần nó khoẻ.', 'Every magnet has countless small regions, each like a tiny magnet. In the silvery one they all point the same way, so their forces add up. Its crystals also lock that direction, so it is hard to upset. The fridge magnet has weaker regions, and its makers did not need it strong.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-neodymium/domain-lab',
        tasks: [
          { id: 'p12nd-t1', auto: true, text: q('Mở Mạnh hay yếu đi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker. Get 4 cases right on the first guess.') },
          { id: 'p12nd-t2', auto: true, text: q('Mở Chọn đúng vật liệu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pick the material. Get 4 cases right on the first guess.') },
          { id: 'p12nd-t3', auto: false, text: q('Tìm trong nhà ba thứ có nam châm bên trong mà nhìn ngoài không thấy. Gợi ý: cánh tủ, loa, nắp hộp. Kể rồi đánh dấu.', 'Find three things at home with a hidden magnet. Hints: cupboard doors, speakers, box lids. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nam châm trong nam châm', 'Magnets inside a magnet'), items: [
              { svg: figAtom, alt: q('Nguyên tử có mũi tên.', 'An atom with an arrow.'), text: q('Trong mỗi nguyên tử sắt, **electron** làm nên một **nam châm tí hon**.', 'In each iron atom the **electrons** make a **tiny magnet**.') },
              { svg: figDomain, alt: q('Hai vùng, mỗi vùng một hướng.', 'Two regions, each with one direction.'), text: q('Các nguyên tử cạnh nhau tự xếp **cùng hướng**, thành từng vùng gọi là **miền từ**.', 'Neighbouring atoms line up **the same way** by themselves, in regions called **magnetic domains**.') },
              { svg: figMess, alt: q('Bốn vùng chỉ bốn hướng.', 'Four regions, four directions.'), text: q('Trong cây đinh thường, mỗi miền chỉ **một hướng khác**. Chúng **triệt nhau**, nên đinh không hút.', 'In a plain nail each domain points **a different way**. They **cancel**, so the nail does not pull.') }
          ] },
          { type: 'check', question: mc('p12nd-c1', 'predict',
            q('Một thanh nam châm thép cũ bị búa gõ rất nhiều cái. Sau đó lực hút của nó ra sao?', 'An old steel bar magnet is hit with a hammer many times. What happens to its pull?'),
            [
              [q('Mạnh lên vì bị nén chặt', 'Stronger, being packed tighter'), q('Gõ có làm các miền cùng hướng hơn không?', 'Does hammering line the domains up?')],
              [q('Yếu đi, vì các miền từ bị xô lệch hướng', 'Weaker, as the domains are jolted out of line'), q('Mỗi cú gõ làm vài miền quay đi.', 'Each blow turns a few domains away.'), true],
              [q('Không đổi', 'No change'), q('Các miền có bị rung lắc không?', 'Are the domains shaken?')],
              [q('Nó giận quá nên từ nay chỉ đẩy chứ không chịu hút bất cứ thứ gì nữa, kể cả khi mình đã xin lỗi rất lâu', 'It is so angry that from now on it will push everything away and never pull again, however long we say sorry'), q('Nam châm có biết giận không?', 'Can a magnet be angry?')]
            ],
            q('Đừng thử với nam châm đất hiếm: nó giòn, vỡ ra và mảnh văng rất nhanh.', 'Do not try this with a rare earth magnet: it is brittle, and the splinters fly fast.'),
            { svg: figC1, alt: q('Cái búa trên thanh nam châm.', 'A hammer above a bar magnet.') }) },
          { type: 'chain', title: q('Giữ cho thẳng hàng', 'Keeping them in line'), items: [
              { svg: figLine, alt: q('Mọi mũi tên cùng hướng.', 'All arrows one way.'), text: q('Từ trường mạnh kéo các miền **về một hướng**. Lực của chúng **cộng lại**. Đó là **từ hoá**.', 'A strong field swings the domains **one way**. Their forces **add up**. That is **magnetisation**.') },
              { svg: figAxis, alt: q('Tinh thể có một trục.', 'A crystal with one axis.'), text: q('Tinh thể **Nd₂Fe₁₄B** chỉ ưa **một trục**. Miền từ đã nằm theo trục ấy thì **rất khó xoay**.', 'Crystals of **Nd₂Fe₁₄B** favour **one axis**. Domains lying along it are **very hard to turn**.') },
              { svg: figHeat, alt: q('Ngọn lửa dưới khối nam châm.', 'A flame under a magnet.'), text: q('Điểm yếu là **nóng**. Quá chừng **310 °C**, nguyên tử rung tới mức **hết thẳng hàng**. Đó là **nhiệt độ Curie**.', 'The weak point is **heat**. Above about **310 °C** atoms shake so much that they **lose their order**. That is the **Curie temperature**.') }
          ] },
          { type: 'check', question: mc('p12nd-c2', 'explain',
            q('Nung viên nam châm tới 400 °C rồi để nguội. Bên trong lại có các miền từ, mà nó vẫn không hút. Vì sao?', 'A magnet is heated to 400 °C and left to cool. It has domains inside again, yet it does not pull. Why?'),
            [
              [q('Sắt đã bay hơi hết', 'The iron has boiled away'), q('Sắt sôi ở gần 2 900 °C. Ở đây nóng cỡ nào?', 'Iron boils near 2,900 °C. How hot was it here?')],
              [q('Nó còn đang lạnh', 'It is still too cold'), q('Nam châm để tủ lạnh có mất lực hút không?', 'Does a magnet stop working in the fridge?')],
              [q('Lúc nguội, mỗi miền tự chọn một hướng nên chúng triệt nhau', 'On cooling, each domain picked its own direction, so they cancel'), q('Phải có từ trường mạnh bên ngoài sắp chúng lại.', 'A strong outside field has to line them up again.'), true],
              [q('Vì nó bị bỏng, đau quá nên cần nằm nghỉ vài tháng, khi nào hết đau thì sẽ tự hút lại bình thường', 'It got burnt and needs some months in bed, and once the pain has gone it will pull again just as before'), q('Nam châm có tự khoẻ lại theo thời gian không?', 'Do magnets heal with time?')]
            ],
            q('Vì vậy dùng loại này thì tránh xa bếp, bàn ủi, và máy hàn.', 'So keep this kind away from stoves, irons and soldering tools.'),
            { svg: figC2, alt: q('Viên nam châm đã nguội.', 'A magnet that has cooled.') }) },
          { type: 'chain', title: q('Nhỏ mà làm việc lớn', 'Small, with big jobs'), items: [
              { svg: figUse, alt: q('Loa nhỏ và cánh quạt.', 'A small speaker and a rotor.'), text: q('Nhờ nó, **tai nghe** bé lại, **động cơ xe điện** nhẹ đi, **tua-bin gió** bớt cồng kềnh.', 'Thanks to it **earphones** shrank, **electric car motors** got lighter and **wind turbines** less bulky.') },
              { svg: figCycle, alt: q('Ba mũi tên vòng tròn.', 'Three arrows in a ring.'), text: q('Khai thác đất hiếm **để lại nhiều bã**. **Tái chế** nam châm cũ giúp bớt phải đào.', 'Mining rare earths **leaves much waste**. **Recycling** old magnets means less digging.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ miền từ như ô vuông có mũi tên. Miền thật có hình rất phức tạp, và ranh giới giữa chúng dịch chuyển được.', 'We draw domains as squares with arrows. Real ones have complicated shapes, and the walls between them can move.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: các miền từ có cùng hướng không, và cái gì giữ chúng?', 'Ask: do the domains point one way, and what holds them there?') },
        keyPoints: [
          { svg: figMess, alt: q('Lộn xộn.', 'Jumbled.'), text: q('Miền từ triệt nhau: không hút.', 'Domains cancel: no pull.') },
          { svg: figLine, alt: q('Thẳng hàng.', 'In line.'), text: q('Miền từ cùng hướng: lực cộng lại.', 'Domains agree: forces add up.') },
          { svg: figAxis, alt: q('Giữ chặt.', 'Held tight.'), text: q('Tinh thể ưa một trục nên khó rối.', 'The crystal favours one axis.') }
        ],
        links: [
          { lesson: 'p12-magnetic-field', note: q('Con đã biết quanh nam châm có từ trường. Bài này cho thấy từ trường ấy từ đâu mà có.', 'You know there is a field round a magnet. This lesson shows where that field comes from.') },
          { lesson: 'p12-magnetic-force', note: q('Động cơ chạy nhờ lực từ lên dây dẫn. Nam châm càng mạnh thì động cơ càng nhỏ gọn.', 'Motors run on the force on a wire. The stronger the magnet, the smaller the motor.') }
        ]
      },
      practice: {
        questions: [
          mc('p12nd-p1', 'find-error',
            q('Bạn nói: “Đất hiếm là một loại đất, sắp hết sạch trên Trái Đất.” Nhầm ở đâu?', 'A friend says, “Rare earth is a kind of soil that is almost used up.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Neodymium là đất hay là kim loại?', 'Is neodymium soil, or a metal?')],
              [q('Phải nói là đất trồng cây', 'It should say garden soil'), q('Trong tai nghe của con có đất vườn không?', 'Is there garden soil in your earphones?')],
              [q('Phải nói là đất từ sao Hoả gửi về, nên mỗi năm chỉ có một chuyến và ai muốn mua phải xếp hàng từ đêm', 'It should say soil sent from Mars, which comes once a year, so buyers have to queue from the night before'), q('Người ta đã mang đất sao Hoả về bán chưa?', 'Has anyone brought back Martian soil to sell?')],
              [q('Đó là nhóm kim loại; chúng không quá hiếm, nhưng nằm rải rác và khó tách', 'They are a group of metals; not so scarce, but thinly spread and hard to separate'), q('Cái khó là tách chúng ra khỏi quặng.', 'The hard part is getting them out of the ore.'), true]
            ],
            q('Tách chúng tốn nhiều acid và nước, để lại nhiều bã. Vì thế nơi khai thác phải xử lí rất kĩ.', 'Separating them takes a lot of acid and water and leaves much waste, so mines must treat it with great care.'),
            { svg: figP1, alt: q('Đống đất có vài hạt sáng.', 'A heap of soil with a few bright grains.') }),
          mc('p12nd-p2', 'what-if',
            q('Giả sử miền từ trong nam châm đất hiếm xoay hướng nào cũng dễ, như sắt non. Điều gì xảy ra khi rời khỏi máy từ hoá?', 'Suppose the domains in a rare earth magnet turned any way with ease, as in soft iron. What happens once it leaves the magnetising machine?'),
            [
              [q('Hút mạnh gấp đôi', 'It pulls twice as hard'), q('Dễ xoay thì có giữ được hàng lối không?', 'If they turn easily, do they stay in line?')],
              [q('Nặng hơn', 'It gets heavier'), q('Hướng của miền có đổi khối lượng không?', 'Does direction change mass?')],
              [q('Hàng lối rối lại, gần như chẳng hút gì', 'The lines break up and it hardly pulls at all'), q('Giữ được hướng mới là nam châm vĩnh cửu.', 'Holding the direction is what makes it permanent.'), true],
              [q('Nó sẽ xoay tròn mãi như con quay rồi bay lên trần nhà, làm cả lớp phải lấy vợt ra để bắt xuống', 'It would spin for ever like a top and fly up to the ceiling, and the whole class would need nets to catch it'), q('Miền từ xoay thì cả viên có xoay theo không?', 'If the domains turn, does the whole piece turn?')]
            ],
            q('Người ta gọi loại dễ xoay là vật liệu từ mềm, loại khó xoay là từ cứng. Cả hai đều có việc để làm.', 'Easy-turning materials are called magnetically soft, stubborn ones hard. Both have work to do.'),
            { svg: figP2, alt: q('Khối kim loại và mũi tên xoay.', 'A block with a turning arrow.') }),
          mc('p12nd-p3', 'explain',
            q('Nam châm đất hiếm bán ngoài tiệm hầu như viên nào cũng mạ một lớp bóng. Vì sao?', 'Nearly every rare earth magnet in the shops has a shiny plated coat. Why?'),
            [
              [q('Để hút mạnh hơn', 'To pull harder'), q('Lớp mạ có thêm miền từ nào đáng kể không?', 'Does the coat add many domains?')],
              [q('Nó chứa nhiều sắt nên rất dễ gỉ, và giòn dễ mẻ', 'It holds a lot of iron, so it rusts easily, and it chips easily'), q('Lớp mạ chặn nước và oxygen.', 'The coat keeps water and oxygen out.'), true],
              [q('Để soi gương', 'To use as a mirror'), q('Ai soi gương bằng viên bé tí?', 'Who would use such a tiny mirror?')],
              [q('Để bớt nặng', 'To make it lighter'), q('Thêm một lớp thì nặng hơn hay nhẹ đi?', 'Does an extra coat make it lighter?')]
            ],
            q('Lớp mạ bong thì viên nam châm phồng lên rồi vụn ra. Thấy vậy thì gói lại, đừng để trẻ nhỏ cầm.', 'Once the coat peels the magnet swells and crumbles. Wrap it up then, and keep it from small children.'),
            { svg: figP3, alt: q('Viên nam châm sáng bóng.', 'A shiny magnet.') }),
          {
            id: 'p12nd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một viên nam châm nặng 8 g giữ được khối thép nặng 4 kg. Khối thép nặng gấp bao nhiêu lần viên nam châm?', 'A magnet with a mass of 8 g holds up a 4 kg block of steel. How many times heavier than the magnet is the block?'),
            figure: { svg: figP4, alt: q('Viên nam châm nhỏ giữ khối thép to.', 'A small magnet holding a big block.') },
            answer: 500, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 0.5, feedback: q('Con chưa đổi về cùng đơn vị. 4 kg là bao nhiêu gam?', 'The units differ. How many grams is 4 kg?') },
              { value: 32000, feedback: q('Con nhân rồi. So gấp mấy lần thì làm phép gì?', 'You multiplied. Which operation tells how many times?') }
            ],
            wrongFeedback: q('Đổi 4 kg ra gam trước.', 'Turn 4 kg into grams first.'),
            hint: q('4 000 chia 8.', '4 000 divided by 8.'),
            explain: q('Đó là khi áp sát miếng thép dày, phẳng. Chỉ cách một lớp bìa là lực đã giảm nhiều.', 'That is flat against thick steel. A mere layer of card between them cuts the force a lot.')
          },
          {
            id: 'p12nd-p5', type: 'order', kind: 'predict',
            prompt: q('Làm một viên nam châm đất hiếm: xếp thứ tự.', 'Making a rare earth magnet: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nghiền hợp kim thành bột mịn', 'Grind the alloy to fine powder') },
              { text: q('Đặt bột trong từ trường cho các hạt xoay cùng hướng', 'Hold the powder in a field so that the grains all turn one way') },
              { text: q('Ép chặt rồi nung thành khối', 'Press it and bake it into a block') },
              { text: q('Cho một xung từ thật mạnh để từ hoá', 'Magnetise it with a very strong pulse') }
            ],
            wrongFeedback: q('Hạt phải còn rời mới xoay được.', 'Grains can turn while they are loose.'),
            hint: q('Nghiền, xoay, nung, từ hoá.', 'Grind, turn, bake, magnetise.'),
            explain: q('Lúc nung, khối chưa hút gì. Nhờ vậy thợ cắt mài nó an toàn, rồi mới từ hoá ở bước cuối.', 'While baking, the block does not pull at all. It can be cut and ground safely, and is magnetised last.')
          },
          mc('p12nd-p6', 'compute',
            q('Một tua-bin gió ngoài biển dùng 1 800 kg nam châm. Đất hiếm chiếm 30% số đó. Có bao nhiêu kg đất hiếm?', 'A sea wind turbine uses 1 800 kg of magnets. Rare earths make up 30% of that. How many kilograms of rare earths is it?'),
            [
              [q('540 kg', '540 kg'), q('1 800 nhân 0,3.', '1 800 times 0.3.'), true],
              [q('1 260 kg', '1 260 kg'), q('Đó là phần còn lại, chủ yếu là sắt.', 'That is the rest, mostly iron.')],
              [q('60 kg', '60 kg'), q('Con chia cho 30. Phần trăm thì tính thế nào?', 'You divided by 30. How do percentages work?')],
              [q('54 kg', '54 kg'), q('Con lệch một chữ số. Thử lấy một phần mười rồi nhân ba.', 'One digit out. Try a tenth, then times three.')]
            ],
            q('Vì vậy nhiều nơi đang tìm cách lấy lại đất hiếm từ tua-bin và ổ cứng cũ.', 'That is why many places are working on getting rare earths back from old turbines and hard drives.'),
            { svg: figP6, alt: q('Tua-bin gió.', 'A wind turbine.') })
        ]
      },
      apply: {
        intro: q('Hai viên bi đồ chơi, một sợi dây kéo, và hai khối nam châm mua trên mạng.', 'Two toy balls, a rope, and two magnets bought online.'),
        questions: [
          mc('p12nd-a1', 'real-world',
            q('Em con hai tuổi vừa nuốt hai viên bi nam châm đồ chơi. Em vẫn chạy nhảy, không kêu đau. Nhà mình nên làm gì?', 'Your two-year-old sibling has just swallowed two magnetic toy balls. The child runs about and has no pain. What should the family do?'),
            [
              [q('Đưa đi cấp cứu ngay, dù bé chưa thấy đau', 'Go to the emergency department at once, pain or no pain'), q('Hai viên có thể kẹp ruột ở giữa và làm thủng ruột.', 'They can pinch the bowel between them and pierce it.'), true],
              [q('Lấy một viên nam châm thật to áp lên bụng bé rồi kéo từ từ lên tới miệng, y như kéo xe đồ chơi dưới gầm bàn', 'Hold a very big magnet on the belly and drag slowly up to the mouth, as if pulling a toy car from under a table'), q('Kéo như vậy thì thành ruột bị gì?', 'What would that do to the wall of the bowel?')],
              [q('Đợi vài hôm xem có ra không', 'Wait some days to see if they pass'), q('Chỗ bị kẹp có đợi được vài hôm không?', 'Can the pinched part wait for days?')],
              [q('Cho uống thật nhiều sữa', 'Give lots of milk'), q('Sữa có tách được hai viên ra không?', 'Can milk pull them apart?')]
            ],
            q('Mang theo hộp đồ chơi cho bác sĩ xem. Đừng tự gây nôn. Nhà có em nhỏ thì không nên có loại bi này.', 'Take the box to show the doctor. Do not make the child vomit. A home with small children should not have such balls.'),
            { svg: figA1, alt: q('Em bé và hai viên bi.', 'A small child and two balls.') }),
          mc('p12nd-a2', 'connect',
            q('Mười bạn cùng nắm một sợi dây. Ai cũng kéo hết sức, nhưng mỗi bạn kéo một phía nên dây đứng yên. Khi cả mười kéo về một phía, dây đi ào ào. Giống điều gì trong bài?', 'Ten friends hold one rope. All pull hard, but each a different way, so it stays put. When all ten pull one way, off it goes. What in the lesson is this like?'),
            [
              [q('Neodymium khó tách khỏi quặng', 'Neodymium being hard to separate'), q('Chuyện kéo dây có nói về quặng không?', 'Is the rope about ore?')],
              [q('Nam châm bị nóng quá', 'A magnet that got too hot'), q('Nóng lên thì hàng lối thẳng hay rối?', 'Does heat straighten the lines, or break them up?')],
              [q('Lớp mạ chống gỉ', 'The coat against rust'), q('Ở đây có thứ gì che chở không?', 'Is anything being covered here?')],
              [q('Cùng những miền từ ấy, hướng lộn xộn thì mất tác dụng, thẳng hàng thì cộng lại', 'The same domains: jumbled they cancel, in line they add up'), q('Lực có sẵn, chỉ cần cùng hướng.', 'The force was there; it needed one direction.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người kéo thì mệt. Miền từ giữ hướng mà không tốn năng lượng.', 'The picture breaks at one point: people get tired. Domains hold their direction and use no energy.'),
            { svg: figA2, alt: q('Bốn người nắm một sợi dây.', 'Four people on one rope.') }),
          {
            id: 'p12nd-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con mua trên mạng hai khối nam châm to bằng bao diêm, rất mạnh. Bạn rủ con để tay ở giữa xem hai khối hút nhau qua bàn tay. Con nói gì?', 'A friend has bought two very strong magnets online, each the size of a matchbox. “Put your hand between them and feel them pull!” says your friend. What do you say?'),
            figure: { svg: figA3, alt: q('Hai khối nam châm sắp lao vào nhau.', 'Two magnets about to rush together.') },
            points: [
              q('Nói nguy hiểm: càng gần càng hút mạnh, kẹp dập hoặc gãy ngón tay.', 'The danger: the closer, the harder they pull; they can crush or break fingers.'),
              q('Nói thêm: chúng giòn, đập vào nhau thì vỡ, mảnh văng vào mắt.', 'Also: they are brittle, and splinters can fly into eyes.'),
              q('Đề nghị: cất riêng từng khối, xa trẻ nhỏ; muốn chơi thì có người lớn.', 'Suggest: store them apart, away from small children; use with an adult.')
            ],
            model: q('Thôi, đừng để tay vô giữa. Hai khối này càng gần càng hút mạnh, tới lúc rút tay thì không kịp, dập ngón như chơi. Tụi nó còn giòn nữa, đập vô nhau là vỡ, mảnh bắn vô mắt. Mình cất mỗi khối một hộp, chèn miếng gỗ dày. Muốn thử thì rủ người lớn, đeo kính và găng tay.', 'No, keep your hand out of there. The closer these two get, the harder they pull, and by the time you want your hand back it is too late: crushed fingers. They are brittle too, and when they hit, bits can fly into your eyes. Put each in its own box with thick wood round it. If you want to try them, ask an adult and wear goggles and gloves.'),
            explain: q('Lỡ bị kẹp: đừng giật mạnh. Trượt ngang hai khối cho rời ra, rồi đi khám nếu ngón tay sưng, tím hay cong.', 'If you are pinched, do not yank. Slide the blocks sideways to part them, and see a doctor if a finger is swollen, blue or bent.')
          }
        ],
        mission: q('Duỗi thẳng một cái kẹp giấy. Dùng nam châm tủ lạnh vuốt nó 30 lần, theo một chiều. Nó hút được kẹp khác không? Đoán trước: thả nó rơi xuống sàn mười lần thì sao? Thử lại xem.', 'Straighten a paper clip. Stroke it 30 times with a fridge magnet, always one way. Will it pick up another clip? Guess first: what if you drop it on the floor ten times? Try again and see.')
      },
      review: {
        cards: [
          { id: 'p12nd-r1', front: q('Miền từ là gì?', 'What is a magnetic domain?'), back: q('Vùng nhỏ có các nguyên tử cùng hướng từ.', 'A small region whose atoms point one way.') },
          { id: 'p12nd-r2', front: q('Vì sao cây đinh thường không hút?', 'Why does a plain nail not pull?'), back: q('Các miền chỉ lung tung, triệt nhau.', 'Its domains point all ways and cancel.') },
          { id: 'p12nd-r3', front: q('Nd₂Fe₁₄B mạnh nhờ đâu?', 'What makes Nd₂Fe₁₄B strong?'), back: q('Miền thẳng hàng và rất khó xoay.', 'Domains in line and very hard to turn.') },
          { id: 'p12nd-r4', front: q('Nhiệt độ Curie là gì?', 'What is the Curie temperature?'), back: q('Nóng hơn mức ấy thì hết từ tính mạnh.', 'Above it the strong magnetism is gone.') },
          { id: 'p12nd-r5', front: q('Bé nuốt hai viên nam châm thì sao?', 'A child swallows two magnets?'), back: q('Đi cấp cứu ngay, dù chưa đau.', 'Emergency at once, pain or not.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
