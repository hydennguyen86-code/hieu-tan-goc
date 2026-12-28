/* Lesson: p11-gravity-field — Trường hấp dẫn và vệ tinh (Chuyên đề Vật lí 11). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-gravity-field/orbit-lab'].model, D = M.draw;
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
  var EA = '#22c55e', MO = '#cbd5e1', GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#fb923c';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, y1, x2, y2, c) { var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), u = (x2 - x1) / L, v = (y2 - y1) / L, r = function (n) { return Math.round(n * 10) / 10; }; return path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + r(x2 - 8 * u + 6 * v) + ',' + r(y2 - 8 * v - 6 * u) + ' L' + x2 + ',' + y2 + ' L' + r(x2 - 8 * u - 6 * v) + ',' + r(y2 - 8 * v + 6 * u), c, 4); }
  function sat(x, y) { return '<rect x="' + (x - 9) + '" y="' + (y - 7) + '" width="18" height="14" rx="3" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="' + (x - 27) + '" y="' + (y - 5) + '" width="15" height="10" fill="#3b82f6" stroke="' + INK + '" stroke-width="2"/>' + '<rect x="' + (x + 12) + '" y="' + (y - 5) + '" width="15" height="10" fill="#3b82f6" stroke="' + INK + '" stroke-width="2"/>'; }
  function ring(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + (c || '#94a3b8') + '" stroke-width="3" stroke-dasharray="6 6"/>'; }
  function floater(x, y) { return ball(x, y - 18, 9, '#fcd9b6') + path('M' + x + ',' + (y - 8) + ' L' + (x + 6) + ',' + (y + 10) + ' M' + (x - 14) + ',' + (y - 8) + ' L' + (x + 3) + ',' + (y - 2) + ' L' + (x + 18) + ',' + (y - 12) + ' M' + (x + 6) + ',' + (y + 10) + ' L' + (x - 8) + ',' + (y + 20) + ' M' + (x + 6) + ',' + (y + 10) + ' L' + (x + 20) + ',' + (y + 20), INK, 4); }
  function dish(x, y) { return '<path d="M' + (x - 22) + ',' + (y - 24) + ' Q' + (x - 20) + ',' + (y + 10) + ' ' + (x + 16) + ',' + (y + 10) + ' Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M' + (x - 8) + ',' + (y + 4) + ' V' + (y + 34) + ' M' + (x - 20) + ',' + (y + 34) + ' H' + (x + 6) + ' M' + (x - 4) + ',' + (y - 6) + ' L' + (x + 10) + ',' + (y - 20), INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card('<rect x="44" y="24" width="124" height="78" rx="16" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>' + floater(100, 62) + ball(146, 44, 6, OR) + sep(196) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figField = card(ball(104, 64, 16, EA) + arr(104, 24, 104, 42, BL) + arr(104, 104, 104, 86, BL) + arr(60, 64, 82, 64, BL) + arr(148, 64, 126, 64, BL) + sep(172) + ball(204, 64, 13, EA) + ball(272, 64, 7, MO) + arr(222, 64, 240, 64, RD) + arr(262, 64, 244, 64, RD) + sep(296) + tick(330, 62), 126);
  var figLaw = card(big(62, 80, 'F', RD, 44) + big(100, 80, '=', INK, 36) + big(168, 54, 'G·m·M', INK, 30) + path('M122,66 H214', INK, 4) + big(168, 98, 'r×r', INK, 30) + sep(240) + tick(276, 62), 126);
  var figInverse = card(ball(62, 64, 15, EA) + ball(98, 64, 5, INK) + arr(98, 40, 98, 24, RD) + sep(118) + ball(146, 64, 15, EA) + ball(212, 64, 5, INK) + sep(236) + big(294, 82, '1/4', RD, 40), 126);

  /* learning part 2 */
  var figFall = centred(ball(104, 78, 20, EA) + path('M104,44 Q128,46 127,68', OR, 4) + '<circle cx="104" cy="78" r="36" fill="none" stroke="' + BL + '" stroke-width="4"/>' + dot(104, 42, 6, OR) + sep(166) + floater(200, 60) + arr(240, 46, 240, 82, RD), 43);
  var figHigh = centred(ball(110, 64, 10, EA) + ring(110, 64, 20, RD) + ring(110, 64, 40, BL) + dot(130, 64, 6, RD) + dot(150, 64, 6, BL) + sep(172) + arr(194, 46, 266, 46, RD) + arr(194, 82, 226, 82, BL), 32);
  var figGeo = card(ball(84, 64, 12, EA) + ring(84, 64, 38, BL) + dot(122, 64, 7, OR) + sep(148) + big(184, 80, '24', BL, 40) + sep(224) + tick(260, 62), 126);

  /* where you meet it */
  var figDish = card(dish(76, 60) + arr(96, 40, 124, 28, OR) + sat(164, 30) + sep(212) + tick(248, 62), 126);
  var figGps = centred(sat(72, 32) + sat(148, 32) + path('M76,44 L104,86 M144,44 L114,86', '#94a3b8', 3) + '<rect x="98" y="72" width="22" height="32" rx="4" fill="#1e293b" stroke="' + INK + '" stroke-width="2"/>' + sep(196) + ball(224, 64, 12, '#fff') + path('M224,57 V64 H230', INK, 3), 59);

  /* questions */
  var figC1 = card(ball(66, 64, 20, EA) + path('M90,64 H168', '#94a3b8', 3) + ball(176, 64, 7, OR) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(sat(84, 62) + path('M136,50 V80 M126,50 H146', INK, 7) + sep(172) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ball(80, 64, 32, EA) + ball(154, 64, 10, '#ef4444') + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(ball(78, 78, 18, EA) + ball(160, 52, 10, MO) + arr(160, 36, 134, 26, BL) + path('M136,22 L156,42', RD, 5) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(dish(80, 60) + sep(122) + sat(166, 62) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(ball(62, 64, 15, EA) + box(92, 56) + sep(124) + ball(148, 64, 8, EA) + box(206, 56) + sep(236) + big(334, 84, '?', RED, 54), 126);
  function box(x, y) { return '<rect x="' + (x - 8) + '" y="' + y + '" width="16" height="16" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>'; }
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(96, 64, 18, EA) + ring(96, 64, 34, BL) + sat(96, 30) + sep(152) + ball(188, 74, 16, '#fbbf24') + path('M164,96 H212', INK, 4) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card('<ellipse cx="86" cy="64" rx="34" ry="24" fill="none" stroke="#a855f7" stroke-width="10"/>' + sep(140) + arr(172, 40, 172, 92, RD) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card('<rect x="50" y="36" width="34" height="58" rx="5" fill="#334155" stroke="' + INK + '" stroke-width="3"/>' + ball(67, 74, 11, MO) + path('M98,50 Q108,64 98,78 M114,40 Q130,64 114,88', BL, 5) + dot(172, 64, 9, '#fcd9b6') + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(ball(104, 70, 18, EA) + ring(104, 70, 36, BL) + sat(104, 34) + sep(168) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ball(96, 64, 18, EA) + '<circle cx="96" cy="64" r="36" fill="none" stroke="' + BL + '" stroke-width="4"/>' + dot(96, 28, 7, OR) + arr(96, 32, 96, 44, RD) + sep(158) + tick(194, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-gravity-field',
    version: 1,
    minutes: 45,
    summary: q('Vật có khối lượng tạo ra trường hấp dẫn. Lực hút giảm theo bình phương khoảng cách tới tâm. Vật bay ngang đủ nhanh thì rơi mãi mà không chạm đất.', 'Mass creates a gravitational field. The pull drops with the square of the distance to the centre. Fast enough sideways, a body falls for ever and never lands.'),
    terms: [q('trường hấp dẫn', 'gravitational field'), q('cường độ trường hấp dẫn', 'gravitational field strength'), q('vệ tinh địa tĩnh', 'geostationary satellite'), q('quỹ đạo', 'orbit')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học nhanh 6 phút', verified: '2026-12-27', title: q('Chuyên đề Vật lí 11, Bài 1: Trường hấp dẫn', 'Grade 11 special topic: gravitational fields (Vietnamese)'), url: 'https://www.youtube.com/watch?v=eUP-u6m601M' },
      { kind: 'video', lang: 'en', source: 'Veritasium', verified: '2026-12-27', title: q('Vì sao phi hành gia không trọng lượng? (tiếng Anh)', 'Why Are Astronauts Weightless?'), url: 'https://www.youtube.com/watch?v=iQOHRKKNNLQ' }
    ],
    steps: {
      hook: {
        scenario: q('Trong trạm vũ trụ, người và cây bút trôi lơ lửng. Trạm chỉ bay cao chừng 400 km, bằng quãng đường nửa ngày đi xe.', 'Inside the space station people and pens float about. Yet it flies just some 400 km up, half a day’s drive away.'),
        prompt: q('Vì sao họ trôi?', 'Why do they float?'),
        figure: { svg: figHook, alt: q('Một người và cây bút trôi trong khoang.', 'A person and a pen floating in a cabin.') },
        options: [
          { text: q('Lên tới đó thì hết trọng lực', 'Gravity has run out up there') },
          { text: q('Người và trạm đang cùng rơi', 'They and the station fall together') },
          { text: q('Áo của họ nhẹ hơn không khí', 'Their suits are lighter than air') }
        ],
        answer: 2,
        reveal: q('Ở độ cao ấy, trọng lực vẫn còn gần chín phần mười so với mặt đất. Nhưng trạm, người và cây bút cùng rơi như nhau, nên không ai ép vào sàn cả. Trạm không đâm xuống đất vì nó bay ngang rất nhanh: rơi tới đâu, mặt đất cong đi tới đó.', 'At that height gravity is still nearly nine tenths of what it is on the ground. But station, people and pen all fall alike, so nobody presses on the floor. The station does not hit the ground because it races sideways: as it falls, the ground curves away.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-gravity-field/orbit-lab',
        tasks: [
          { id: 'p11gf-t1', auto: true, text: q('Mở Hút mạnh cỡ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How strong a pull. Get 4 cases right on the first guess.') },
          { id: 'p11gf-t2', auto: true, text: q('Mở Ném đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where will it go. Get 4 cases right on the first guess.') },
          { id: 'p11gf-t3', auto: false, text: q('Đục hai lỗ nhỏ ở đáy chai nhựa đầy nước, nước phun ra. Thả chai rơi xuống chậu ngoài sân: lúc rơi nước còn phun không? Làm xong thì đánh dấu.', 'Make two small holes low in a plastic bottle of water; water squirts out. Drop it into a tub outdoors: does it squirt while falling? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trường hấp dẫn là gì', 'What the field is'), items: [
              { svg: figField, alt: q('Mũi tên chỉ vào tâm; hai vật hút nhau.', 'Arrows to the centre; two bodies pulling each other.'), text: q('Vật nào có **khối lượng** cũng tạo quanh mình một **trường hấp dẫn**, hút vật khác **về phía tâm** nó.', 'Anything with **mass** makes a **gravitational field** round it, pulling others **towards its centre**.') },
              { svg: figLaw, alt: q('F bằng G nhân m nhân M chia r bình.', 'F equals G m M over r squared.'), text: q('**Khối lượng** càng lớn, lực càng mạnh. **r** là khoảng cách **tới tâm**, được **bình phương**.', 'More **mass**, more force. **r** is the distance **to the centre**, and it is **squared**.') },
              { svg: figInverse, alt: q('Xa gấp đôi thì còn một phần tư.', 'Twice as far, a quarter left.'), text: q('Cách tâm xa **gấp đôi** thì lực còn **một phần tư**. Yếu nhanh, nhưng **không bao giờ hết hẳn**.', '**Twice** as far from the centre leaves **a quarter** of the pull. It fades fast but **never quite ends**.') }
          ] },
          { type: 'check', question: mc('p11gf-c1', 'explain',
            q('Từ mặt đất, bay thẳng lên cao một đoạn bằng hai lần bán kính Trái Đất. Ở đó con bị hút mạnh cỡ nào so với dưới đất?', 'From the ground you fly straight up by twice the Earth’s radius. How strong is the pull there compared with the ground?'),
            [
              [q('Còn một phần tư, vì lên cao gấp đôi', 'A quarter, as you went up twice'), q('Phải tính từ mặt đất hay từ tâm?', 'Do you measure from the ground, or from the centre?')],
              [q('Còn một phần chín, vì cách tâm gấp ba', 'A ninth, being three times as far'), q('Dưới đất con đã cách tâm một bán kính rồi.', 'On the ground you are already one radius away.'), true],
              [q('Hết hẳn, vì đã ra ngoài khí quyển', 'None at all, being above the air'), q('Mặt Trăng còn ở xa hơn, có bị hút không?', 'The Moon is farther still. Is it pulled?')],
              [q('Y như cũ, vì vẫn là Trái Đất ấy', 'Unchanged, as it is the same Earth'), q('Khoảng cách tới tâm có đổi không?', 'Has the distance to the centre changed?')]
            ],
            q('Lỗi hay gặp là lấy độ cao thay cho khoảng cách tới tâm. Luôn cộng thêm một bán kính Trái Đất.', 'A common slip is using height instead of the distance to the centre. Always add one Earth radius.'),
            { svg: figC1, alt: q('Trái Đất và một chấm ở xa.', 'The Earth and a dot far away.') }) },
          { type: 'chain', title: q('Bay quanh là rơi mãi', 'To orbit is to keep falling'), items: [
              { svg: figFall, alt: q('Đường rơi và đường bay vòng, người bị kéo xuống.', 'A falling path and an orbit; a person pulled down.'), text: q('Gần mặt đất, bay ngang **7,9 km/s** thì rơi mãi **không chạm đất**. Vượt **11,2 km/s** thì **đi luôn**.', 'Near the ground, **7.9 km/s** sideways means falling and **never landing**. Beyond **11.2 km/s** it **leaves**.') },
              { svg: figHigh, alt: q('Vòng trong mũi tên dài, vòng ngoài mũi tên ngắn.', 'Inner circle, long arrow; outer circle, short arrow.'), text: q('Quỹ đạo **thấp** bị hút mạnh nên phải bay **nhanh**. Quỹ đạo **cao** thì bay **chậm** và vòng dài hơn.', 'A **low** orbit is pulled hard and must be **fast**. A **high** one is **slow**, with a longer way round.') },
              { svg: figGeo, alt: q('Vệ tinh vòng ngoài, số hai mươi bốn.', 'An outer satellite and the number 24.'), text: q('Cao chừng **36 000 km**, một vòng hết đúng **24 giờ**: đó là quỹ đạo **địa tĩnh**.', 'About **36 000 km** up, one round takes just **24 hours**: the **geostationary** orbit.') }
          ] },
          { type: 'check', question: mc('p11gf-c2', 'predict',
            q('Đang ở ngoài trạm vũ trụ, một người lỡ buông nhẹ cái búa. Cái búa sẽ thế nào?', 'Outside the space station someone gently lets go of a hammer. What will the hammer do?'),
            [
              [q('Rơi thẳng xuống mặt đất', 'Drop straight to the ground'), q('Trước lúc buông, nó đang bay ngang nhanh cỡ nào?', 'How fast was it going sideways before release?')],
              [q('Dừng lại, tụt về phía sau', 'Stop and fall behind the station'), q('Ở đó có gì cản nó lại không?', 'Is anything there to slow it?')],
              [q('Trôi bên cạnh trạm, đi cùng nhau', 'Drift beside the station'), q('Nó có sẵn vận tốc của trạm và bị kéo như trạm.', 'It already has the station’s speed and is pulled alike.'), true],
              [q('Vọt ra xa khỏi Trái Đất', 'Shoot off away from the Earth'), q('Có ai đẩy nó ra xa không?', 'Did anyone push it outwards?')]
            ],
            q('Vì vậy đồ nghề ngoài trạm phải buộc dây. Tuột tay là nó thành một “vệ tinh” nhỏ, bay với tốc độ rất lớn.', 'So tools outside the station are tied on. Slip, and one becomes a tiny “satellite” moving at great speed.'),
            { svg: figC2, alt: q('Trạm vũ trụ và cái búa.', 'A space station and a hammer.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figDish, alt: q('Chảo thu ngắm vào một vệ tinh.', 'A dish aimed at one satellite.'), text: q('**Truyền hình vệ tinh** và **ảnh mây** dự báo bão đều đến từ vệ tinh **địa tĩnh**.', '**Satellite TV** and the **cloud pictures** used to forecast storms come from **geostationary** satellites.') },
              { svg: figGps, alt: q('Hai vệ tinh gửi tín hiệu tới điện thoại.', 'Two satellites signalling to a phone.'), text: q('**Định vị** dùng vệ tinh cao chừng **20 000 km**. Điện thoại nghe **ít nhất bốn vệ tinh** một lúc.', '**Positioning** uses satellites about **20 000 km** up. A phone listens to **at least four** at once.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi Trái Đất là quả cầu đều và bỏ qua sức cản của khí loãng ở trên cao.', 'Here the Earth is an even ball, and the drag of the thin air high up is left out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vật bay vòng quanh Trái Đất, mũi tên kéo vào tâm.', 'A body circling the Earth with an arrow to the centre.') },
        keyPoints: [
          { svg: figInverse, alt: q('Xa thì yếu nhanh.', 'Far means weak.'), text: q('Chia cho bình phương khoảng cách tới tâm.', 'Divide by the distance squared.') },
          { svg: figFall, alt: q('Rơi mà không chạm.', 'Falling, not landing.'), text: q('Bay ngang đủ nhanh thì thành quỹ đạo.', 'Fast enough sideways gives an orbit.') },
          { svg: figGeo, alt: q('Địa tĩnh.', 'Geostationary.'), text: q('Một vòng đúng một ngày.', 'One round in exactly one day.') }
        ],
        links: [
          { lesson: 'p11-efield', note: q('Điện trường cũng yếu đi theo bình phương khoảng cách, nhưng có cả hút lẫn đẩy.', 'An electric field also weakens with distance squared, but it can attract or repel.') },
          { lesson: 'p10-circular', note: q('Lực hấp dẫn đóng vai lực hướng tâm giữ vệ tinh trên vòng tròn.', 'Gravity acts as the centripetal force that keeps a satellite on its circle.') }
        ]
      },
      practice: {
        questions: [
          mc('p11gf-p1', 'find-error',
            q('Một bạn viết: “Trái Đất hút quả táo. Quả táo bé quá nên không hút lại Trái Đất.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “The Earth pulls the apple. The apple is too small to pull back.” Where is the slip?'),
            [
              [q('Trái Đất không hút, táo tự rơi xuống', 'The Earth does not pull; apples just drop'), q('Rơi nhanh dần mà không có lực nào sao?', 'Speeding up with no force at all?')],
              [q('Quả táo hút mạnh hơn cả Trái Đất', 'The apple pulls harder than the Earth'), q('Hai lực ấy có khi nào lệch nhau không?', 'Are those two forces ever unequal?')],
              [q('Không khí đẩy táo xuống chứ không phải lực hút', 'Air pushes the apple down, not gravity'), q('Trong ống hút hết khí, táo có rơi không?', 'In a tube with no air, does it fall?')],
              [q('Hai bên hút nhau bằng nhau, Trái Đất chỉ quá nặng', 'Both pull equally; the Earth is just too heavy'), q('Cùng một lực, vật nặng gần như không nhúc nhích.', 'With the same force, a heavy thing hardly moves.'), true]
            ],
            q('Đó là định luật 3 Newton. Mặt Trăng cũng hút Trái Đất, và ta thấy điều đó mỗi ngày ở thuỷ triều.', 'That is Newton’s third law. The Moon pulls the Earth too, and we see it every day in the tides.'),
            { svg: figP1, alt: q('Trái Đất to và quả táo nhỏ.', 'A large Earth and a small apple.') }),
          mc('p11gf-p2', 'what-if',
            q('Mặt Trăng đang bay ngang quanh Trái Đất. Nếu đột nhiên nó đứng khựng lại thì chuyện gì xảy ra?', 'The Moon is moving sideways around the Earth. What if it suddenly stopped dead?'),
            [
              [q('Nó đứng yên ở đó mãi mãi', 'It stays there for ever'), q('Lúc ấy còn lực nào kéo nó không?', 'Is any force still pulling it?')],
              [q('Nó trôi dần ra xa Trái Đất', 'It slowly drifts away from us'), q('Lực hút hướng ra ngoài hay vào trong?', 'Does the pull point out, or in?')],
              [q('Nó rơi thẳng về Trái Đất', 'It falls straight at the Earth'), q('Mất vận tốc ngang thì chỉ còn rơi.', 'Without sideways speed, just the fall is left.'), true],
              [q('Nó quay ngược lại vòng cũ', 'It goes back round the other way'), q('Có lực nào đẩy nó đi ngược không?', 'Does any force push it backwards?')]
            ],
            q('May là ngoài vũ trụ gần như không có gì cản, nên Trăng cứ bay ngang như thế đã hơn bốn tỉ năm.', 'Luckily almost nothing slows it out there, so the Moon has kept going sideways for over four billion years.'),
            { svg: figP2, alt: q('Mặt Trăng mất mũi tên bay ngang.', 'The Moon losing its sideways arrow.') }),
          mc('p11gf-p3', 'explain',
            q('Chảo thu truyền hình vệ tinh bắt vít chặt trên mái nhà, chẳng bao giờ xoay. Vệ tinh thì bay suốt ngày đêm. Sao vẫn bắt được?', 'A satellite TV dish is bolted to the roof and never turns. The satellite flies day and night. How can the dish keep it?'),
            [
              [q('Vì có rất nhiều vệ tinh nối đuôi nhau, cái này đi thì cái khác tới', 'Many satellites follow each other: as one goes, another comes'), q('Nếu thế thì chảo phải ngắm vào mấy chỗ?', 'Then how many spots must the dish aim at?')],
              [q('Vì vệ tinh ấy quay cùng nhịp với mặt đất, nên trông như đứng yên', 'That one turns in step with the ground, so it seems to stand still'), q('Mỗi ngày cả hai cùng quay đúng một vòng.', 'Each makes exactly one turn a day.'), true],
              [q('Vì chảo rất to nên hướng nào trên trời nó cũng thu được cả', 'The dish is so large that it catches every part of the sky'), q('Xoay lệch chảo một chút thì còn hình không?', 'Turn the dish a little: is there still a picture?')],
              [q('Vì vệ tinh bị buộc vào mặt đất bằng một sợi dây vô hình', 'The satellite is tied to the ground by an invisible string'), q('Cái gì giữ vệ tinh trên quỹ đạo?', 'What holds a satellite in orbit?')]
            ],
            q('Vệ tinh VINASAT của Việt Nam cũng thuộc loại này, đứng phía trên đường xích đạo.', 'Viet Nam’s VINASAT satellites are of this kind too, standing above the equator.'),
            { svg: figP3, alt: q('Chảo thu và vệ tinh.', 'A dish and a satellite.') }),
          {
            id: 'p11gf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Dưới đất, thùng hàng nặng 900 N. Đưa nó tới nơi cách tâm Trái Đất xa gấp 5 lần so với mặt đất. Nó bị hút bao nhiêu niutơn?', 'On the ground a crate weighs 900 N. It is taken 5 times as far from the Earth’s centre as the ground is. How many newtons pull on it?'),
            figure: { svg: figP4, alt: q('Thùng hàng ở gần và ở xa Trái Đất.', 'A crate near the Earth and far from it.') },
            answer: 36, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 180, feedback: q('Con mới chia một lần. Khoảng cách trong công thức có mũ mấy?', 'You divided once. What power does the distance have?') },
              { value: 4500, feedback: q('Con đang nhân. Ra xa thì lực tăng hay giảm?', 'You multiplied. Does the pull grow or shrink with distance?') }
            ],
            wrongFeedback: q('Xa gấp 5 thì chia cho 5 mấy lần?', 'At 5 times the distance, how often do you divide by 5?'),
            hint: q('900 chia cho (5 × 5).', '900 divided by (5 × 5).'),
            explain: q('900 : 25 = 36 (N). Khối lượng thùng vẫn nguyên, chỉ có lực hút yếu đi.', '900 : 25 = 36 (N). The crate’s mass is unchanged; just the pull is weaker.')
          },
          {
            id: 'p11gf-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp từ gần mặt đất nhất tới xa nhất.', 'Put these in order, nearest the ground first.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Máy bay chở khách', 'A passenger plane') },
              { text: q('Trạm vũ trụ quốc tế', 'The International Space Station') },
              { text: q('Vệ tinh truyền hình', 'A TV satellite') },
              { text: q('Mặt Trăng', 'The Moon') }
            ],
            wrongFeedback: q('Vệ tinh truyền hình đi một vòng hết một ngày, trạm vũ trụ chỉ hơn một giờ. Cái nào ở cao hơn?', 'A TV satellite takes a day to go round, the station little over an hour. Which is higher?'),
            hint: q('Máy bay, trạm, vệ tinh, Trăng.', 'Plane, station, satellite, Moon.'),
            explain: q('Khoảng 10 km, 400 km, 36 000 km và 384 000 km. Trạm vũ trụ gần hơn ta tưởng nhiều.', 'About 10 km, 400 km, 36 000 km and 384 000 km. The station is far nearer than we imagine.')
          },
          mc('p11gf-p6', 'compute',
            q('Trạm vũ trụ bay hết một vòng quanh Trái Đất trong 1,5 giờ. Trong 24 giờ, người trên trạm thấy Mặt Trời mọc bao nhiêu lần?', 'The space station circles the Earth in 1.5 hours. In 24 hours, how many sunrises do people on board see?'),
            [
              [q('16', '16'), q('24 : 1,5 = 16, mỗi vòng một lần mọc.', '24 : 1.5 = 16, one sunrise each round.'), true],
              [q('32', '32'), q('Con có đếm luôn cả lúc lặn không?', 'Did you count the sunsets too?')],
              [q('22,5', '22.5'), q('Lấy hai số trừ nhau thì ra số gì?', 'What does taking one from the other tell you?')],
              [q('1', '1'), q('Mặt Trời mọc theo vòng bay của ai?', 'Whose turning brings the sunrise?')]
            ],
            q('Vì vậy người trên trạm ngủ theo đồng hồ, che kín cửa sổ, chứ không theo Mặt Trời.', 'So people on board sleep by the clock with the windows covered, not by the Sun.'),
            { svg: figP6, alt: q('Trạm bay quanh Trái Đất, Mặt Trời mọc.', 'A station going round the Earth, and a sunrise.') })
        ]
      },
      apply: {
        intro: q('Chiếc vòng chắn trọng lực, cái loa giữa sân, và câu hỏi của em.', 'A ring that blocks gravity, a speaker in a yard, and a little one’s question.'),
        questions: [
          mc('p11gf-a1', 'real-world',
            q('Trên mạng bán chiếc vòng “chắn trọng lực, đeo vào nhẹ người, tự giảm cân”. Dì con định mua. Con nói gì?', 'A ring sold online “blocks gravity, makes you light and slims you”. Your aunt wants one. What do you say?'),
            [
              [q('Dì đừng mua, chưa có vật liệu nào chắn được lực hấp dẫn cả', 'Do not buy it: no material is known that can block gravity'), q('Đứng lên cân là biết ngay vòng có tác dụng không.', 'Step on the scales and you will know at once.'), true],
              [q('Dì mua loại đắt nhất, vì loại rẻ thì chắn được ít trọng lực', 'Buy the dearest one, as cheap ones block less of the gravity'), q('Có loại nào từng được cân thử trước mặt mình chưa?', 'Has any been tested on scales in front of you?')],
              [q('Dì mua thử một chiếc, đeo ở chân vì chân ở gần Trái Đất hơn', 'Buy one and wear it on the foot, which is nearer the Earth'), q('Khoảng cách ấy so với bán kính Trái Đất thì sao?', 'How does that distance compare with the Earth’s radius?')],
              [q('Dì đeo hai chiếc một lúc cho nhẹ hẳn, nhớ đi cầu thang từ từ', 'Wear two at once to be really light, and take stairs slowly'), q('Nếu nhẹ hẳn thật thì cái cân phải chỉ thế nào?', 'If that were so, what would the scales show?')]
            ],
            q('Vả lại nhẹ cân nhờ giảm lực hút thì mỡ vẫn còn nguyên. Muốn giảm cân an toàn, dì nên hỏi bác sĩ hay chuyên gia dinh dưỡng.', 'Besides, a weaker pull would leave all the fat in place. To lose weight safely, ask a doctor or dietitian.'),
            { svg: figA1, alt: q('Chiếc vòng và mũi tên trọng lực.', 'A ring and an arrow for gravity.') }),
          mc('p11gf-a2', 'connect',
            q('Cái loa đặt giữa sân. Đứng cạnh thì chói tai, lùi ra xa vài lần là nghe nhỏ hẳn, vì âm phải trải ra khắp nơi. Giống ý nào?', 'A speaker stands in a yard. Close by it hurts your ears; a few times farther it is much quieter, as the sound spreads out. Which idea is that like?'),
            [
              [q('Rơi mãi mà không chạm đất', 'Always falling, never landing'), q('Cái loa có đang rơi không?', 'Is the speaker falling?')],
              [q('Hai vật hút lẫn nhau', 'Two things pull each other'), q('Con có gửi âm lại cho loa không?', 'Do you send sound back to it?')],
              [q('Quay cùng nhịp mặt đất', 'Turning in step with the ground'), q('Ở đây có gì quay không?', 'Is anything turning here?')],
              [q('Lực giảm theo bình phương', 'The pull drops as the square'), q('Càng xa, cùng một lượng phải trải ra mặt cầu rộng hơn.', 'Farther out, the same amount covers a wider sphere.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tường chặn được bớt âm, còn không gì chặn được lực hấp dẫn.', 'The picture breaks at one point: a wall stops some sound, but nothing stops gravity.'),
            { svg: figA2, alt: q('Loa phát âm và người đứng xa.', 'A speaker and a listener far off.') }),
          {
            id: 'p11gf-a3', type: 'open', kind: 'explain',
            prompt: q('Em con hỏi: “Vệ tinh đâu có động cơ chạy suốt ngày, sao nó không rơi xuống đầu mình?” Con giải thích sao?', 'Your little sibling asks: “A satellite has no engine running all day. Why does it not fall on our heads?” How do you explain?'),
            figure: { svg: figA3, alt: q('Vệ tinh bay quanh Trái Đất.', 'A satellite going round the Earth.') },
            points: [
              q('Nó đang rơi thật, lúc nào cũng rơi.', 'It really is falling, all the time.'),
              q('Nó bay ngang rất nhanh.', 'It moves sideways very fast.'),
              q('Trái Đất tròn nên mặt đất cong đi mất.', 'The Earth is round, so the ground curves away.')
            ],
            model: q('Con nói vệ tinh đang rơi suốt đấy chứ. Nhưng nó bay ngang nhanh khủng khiếp. Nó rơi xuống bao nhiêu thì mặt đất cong xuống bấy nhiêu, nên rơi mãi vẫn không chạm. Trên ấy gần như không có gió cản, vì thế chẳng cần động cơ.', 'I would say it is falling all the time. But it also goes sideways terribly fast. As much as it falls, the ground curves away, so it falls for ever and never lands. Up there almost no air slows it, so no engine is needed.'),
            explain: q('Vệ tinh bay thấp vẫn bị chút khí loãng cản, lâu ngày sẽ rơi. Phần lớn cháy hết trên trời trước khi tới đất.', 'Low satellites still meet a little thin air and come down in time. Most burn up in the sky before reaching the ground.')
          }
        ],
        mission: q('Tra giờ trạm vũ trụ bay qua nơi con ở. Buổi tối trời quang, nó là chấm sáng lướt đều, không nhấp nháy. Con có thấy không?', 'Look up when the space station passes over you. On a clear evening it is a bright dot gliding steadily, not blinking. Did you see it?')
      },
      review: {
        cards: [
          { id: 'p11gf-r1', front: q('Vì sao phi hành gia trôi lơ lửng?', 'Why do astronauts float?'), back: q('Họ và trạm cùng rơi như nhau.', 'They and the station fall alike.') },
          { id: 'p11gf-r2', front: q('Cách tâm xa gấp ba, lực còn mấy?', 'Three times as far from the centre?'), back: q('Một phần chín.', 'A ninth.') },
          { id: 'p11gf-r3', front: q('Trong công thức, r tính từ đâu?', 'Where is r measured from?'), back: q('Từ tâm, không phải mặt đất.', 'The centre, not the ground.') },
          { id: 'p11gf-r4', front: q('Vệ tinh thấp bay nhanh hay chậm?', 'Is a low satellite fast or slow?'), back: q('Nhanh hơn vệ tinh cao.', 'Faster than a high one.') },
          { id: 'p11gf-r5', front: q('Vệ tinh địa tĩnh là gì?', 'What is a geostationary satellite?'), back: q('Quay một vòng đúng một ngày, trông như đứng yên.', 'One turn a day, so it seems still.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
