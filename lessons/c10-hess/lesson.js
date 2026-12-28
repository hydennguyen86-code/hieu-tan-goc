/* Lesson: c10-hess — Định luật Hess (Hoá học 10, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-hess/route-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function lev(x, y, w) { return path('M' + x + ',' + y + ' H' + (x + (w || 40)), INK, 5); }
  function shaft(x, a, b, c, w) { var d = b > a ? -9 : 9; return path('M' + x + ',' + a + ' V' + b + ' M' + (x - 8) + ',' + (b + d) + ' L' + x + ',' + b + ' L' + (x + 8) + ',' + (b + d), c, w || 5); }
  function gem(x, y) { return '<path d="M' + (x - 26) + ',' + (y - 10) + ' L' + (x - 13) + ',' + (y - 24) + ' H' + (x + 13) + ' L' + (x + 26) + ',' + (y - 10) + ' L' + x + ',' + (y + 24) + ' Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - 26) + ',' + (y - 10) + ' H' + (x + 26) + ' M' + (x - 9) + ',' + (y - 10) + ' L' + x + ',' + (y + 24) + ' L' + (x + 9) + ',' + (y - 10), INK, 2); }
  function lump(x, y) { return '<path d="M' + (x - 26) + ',' + (y + 14) + ' L' + (x - 18) + ',' + (y - 12) + ' L' + (x + 6) + ',' + (y - 18) + ' L' + (x + 26) + ',' + (y - 2) + ' L' + (x + 20) + ',' + (y + 16) + ' Z" fill="#475569" stroke="' + INK + '" stroke-width="4"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 24) + ' Q' + (x + 20) + ',' + (y - 2) + ' ' + (x + 12) + ',' + (y + 14) + ' Q' + x + ',' + (y + 26) + ' ' + (x - 12) + ',' + (y + 14) + ' Q' + (x - 20) + ',' + (y - 2) + ' ' + x + ',' + (y - 24) + ' Z" fill="#fdba74" stroke="' + OR + '" stroke-width="4"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(gem(82, 64) + sep(128) + lump(176, 64) + sep(224) + big(306, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSame = card(lev(48, 30) + lev(140, 98) + path('M92,32 L136,94', RD, 4) + sep(200) + lev(220, 30) + lev(268, 60) + lev(316, 98) + path('M262,34 L268,54 M310,64 L318,90', RD, 4), 126);
  var figEnds = centred(lev(52, 30, 100) + lev(52, 98, 100) + shaft(102, 38, 88, RD), 98);
  var figLoop = centred(lev(52, 98, 110) + shaft(80, 90, 38, BL) + shaft(134, 38, 88, RD) + lev(52, 28, 110), 93);

  /* learning part 2 */
  var figFlip = centred(lev(50, 30, 60) + lev(50, 98, 60) + shaft(80, 38, 88, RD) + sep(134) + lev(156, 30, 60) + lev(156, 98, 60) + shaft(186, 90, 40, BL), 67);
  var figTimes = centred(flame(76, 64) + sep(116) + flame(150, 64) + flame(200, 64), 62);
  var figCancel = centred(ball(66, 42, 14, '#93c5fd') + ball(110, 42, 14, '#e2e8f0') + ball(66, 88, 14, '#e2e8f0') + ball(110, 88, 14, '#fde047') + path('M96,56 L124,28 M52,102 L80,74', RD, 5) + sep(146) + ball(178, 64, 16, '#93c5fd') + ball(218, 64, 16, '#fde047'), 58);

  /* learning part 3 */
  var figGround = centred(lev(48, 96, 150) + path('M58,104 L50,112 M82,104 L74,112 M106,104 L98,112 M130,104 L122,112 M154,104 L146,112 M178,104 L170,112', GY, 3) + lev(56, 40, 48) + lev(142, 64, 48) + shaft(80, 88, 50, BL) + shaft(166, 88, 74, BL), 77);
  var figFood = centred(rect(50, 36, 60, 56, '#fde68a', 6) + path('M62,52 H98 M62,66 H98 M62,80 H84', INK, 3) + sep(132) + rect(152, 28, 76, 72, '#bae6fd', 6) + rect(170, 46, 40, 36, '#e2e8f0', 4) + path('M184,72 Q180,62 190,52 Q200,62 196,72', OR, 5), 61);

  /* questions */
  var figC1 = card(lev(52, 98, 110) + shaft(80, 90, 38, BL) + shaft(134, 38, 88, RD) + lev(52, 28, 110) + sep(188) + big(296, 84, '?', RED, 54), 126);
  var figC2 = card(lump(82, 64) + sep(128) + ball(166, 64, 14, '#475569') + ball(188, 64, 14, '#fca5a5') + sep(222) + big(306, 84, '?', RED, 54), 126);
  var figP1 = card(path('M52,98 H76 V80 H100 V62 H124 V44 H148 V30', INK, 5) + sep(172) + big(290, 84, '?', RED, 54), 126);
  var figP2 = card(path('M48,90 H70 Q90,90 98,40 Q106,18 114,40 Q122,90 144,90 H160', INK, 5) + sep(184) + big(294, 84, '?', RED, 54), 126);
  var figP3 = card(rect(54, 42, 44, 44, '#fff', 5) + sep(120) + flame(156, 64) + sep(192) + ball(226, 36, 11, '#fed7aa') + path('M208,102 Q206,54 226,54 Q246,54 244,102', INK, 4) + sep(268) + big(328, 84, '?', RED, 54), 126);
  var figP4 = card(lump(82, 64) + sep(128) + flame(164, 64) + sep(200) + big(302, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M112,20 L84,62 H106 L90,106 L132,54 H108 L124,20 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA1 = card(rect(52, 34, 104, 60, '#fecaca', 16, INK, 4) + ball(104, 64, 10, '#cbd5e1') + sep(180) + big(292, 84, '?', RED, 54), 126);
  var figA2 = card(rect(50, 38, 88, 54, '#a16207', 8, INK, 4) + rect(108, 54, 30, 22, '#fde68a', 5) + sep(162) + big(284, 84, '?', RED, 54), 126);
  var figA3 = card('<circle cx="94" cy="80" r="24" fill="none" stroke="#ca8a04" stroke-width="7"/>' + '<path d="M80,38 L88,28 H100 L108,38 L94,54 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + sep(150) + big(276, 84, '?', RED, 54), 126);
  var figSummary = card(lev(48, 30, 60) + lev(48, 98, 60) + shaft(78, 38, 88, RD) + sep(130) + lev(150, 30, 60) + lev(150, 98, 60) + shaft(180, 90, 40, BL) + sep(232) + tick(290, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-hess',
    version: 1,
    minutes: 45,
    summary: q('Đi đường nào thì ΔH cũng bằng nhau. Nhờ vậy ta lật, nhân, cộng những phản ứng đo được để tính ra phản ứng không đo được.', 'ΔH is the same by any route. So we flip, multiply and add measured reactions to find one we cannot measure.'),
    terms: [q('định luật Hess', 'Hess’s law'), q('biến thiên enthalpy', 'enthalpy change'), q('enthalpy tạo thành', 'enthalpy of formation'), q('nhiệt lượng kế', 'calorimeter')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hóa học ABC', verified: '2026-12-27', title: q('Định luật Hess, tính biến thiên enthalpy', 'Hess’s law and enthalpy changes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=AGu0qZIWjqA' },
      { kind: 'video', lang: 'en', source: 'Professor Dave Explains', verified: '2026-12-27', title: q('Định luật Hess và nhiệt tạo thành (tiếng Anh)', 'Hess’s Law and Heats of Formation'), url: 'https://www.youtube.com/watch?v=2q2u5sj4V00' }
    ],
    steps: {
      hook: {
        scenario: q('Kim cương đang tự hoá thành than chì, nhưng chậm tới mức hàng triệu năm cũng chưa thấy gì. Vậy mà sách ghi rõ: mỗi mol toả 1,9 kJ. Không ai từng ngồi chờ để đo.', 'Diamond is turning into graphite by itself, so slowly that millions of years show nothing. Yet books state it clearly: 1.9 kJ given out per mole. Nobody ever sat and waited to measure it.'),
        prompt: q('Con số ấy từ đâu ra?', 'Where does that number come from?'),
        figure: { svg: figHook, alt: q('Viên kim cương và cục than chì.', 'A diamond and a lump of graphite.') },
        options: [
          { text: q('Đoán chừng rồi ghi vào sách', 'Someone guessed and wrote it down') },
          { text: q('Nung kim cương cho mau rồi đo', 'Heat the diamond to hurry it, then measure') },
          { text: q('Đốt cả hai rồi lấy số này trừ số kia', 'Burn both, then subtract') }
        ],
        answer: 2,
        reveal: q('Kim cương và than chì đều là carbon, đốt lên cùng thành CO₂. Đốt kim cương toả 395,4 kJ mỗi mol, đốt than chì toả 393,5 kJ. Cùng về một đích mà kim cương toả nhiều hơn 1,9 kJ, vậy lúc đầu nó đứng cao hơn đúng chừng ấy.', 'Diamond and graphite are both carbon, and both burn to CO₂. Diamond gives out 395.4 kJ per mole, graphite 393.5 kJ. Same finish, yet diamond gives 1.9 kJ more, so it must have started that much higher.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-hess/route-lab',
        tasks: [
          { id: 'c10hs-t1', auto: true, text: q('Mở Lật và nhân. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Flip and multiply. Get 4 cases right on the first guess.') },
          { id: 'c10hs-t2', auto: true, text: q('Mở Cộng hai bước. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Add two steps. Get 4 cases right on the first guess.') },
          { id: 'c10hs-t3', auto: false, text: q('Nghĩ ra hai đường đi khác nhau từ nhà tới trường. Cái gì khác, cái gì vẫn y nguyên? Kể xong thì đánh dấu.', 'Think of two different ways from home to school. What differs and what stays the same? Say it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chỉ hai đầu mới quan trọng', 'Just the two ends matter'), items: [
              { svg: figSame, alt: q('Đi một bước hay hai bước đều tới cùng mức.', 'One step or two steps, down to the same level.'), text: q('Đi **một bước** hay **nhiều bước**, chất đầu và chất cuối vẫn vậy thì **tổng nhiệt bằng nhau**.', 'In **one step** or **many**, with the same start and end, the **total heat is equal**.') },
              { svg: figEnds, alt: q('Hai mức năng lượng và khoảng cách giữa chúng.', 'Two energy levels and the gap between them.'), text: q('Mỗi chất đứng ở một **mức năng lượng**. **ΔH** là khoảng cách giữa hai mức, không phải độ dài đường đi.', 'Each substance sits at an **energy level**. **ΔH** is the gap between levels, not the length of the road.') },
              { svg: figLoop, alt: q('Đi lên rồi đi xuống, về đúng mức cũ.', 'Up, then down, back to the same level.'), text: q('Đi một **vòng kín** về chỗ cũ thì tổng bằng **0**. Đó là **định luật Hess**, một dạng của bảo toàn năng lượng.', 'A **closed loop** back to the start sums to **0**. This is **Hess’s law**, a form of energy conservation.') }
          ] },
          { type: 'check', question: mc('c10hs-c1', 'what-if',
            q('Giả sử đi lên tốn 90 kJ, mà đi xuống bằng đường khác lại được trả 100 kJ. Cứ chạy vòng mãi thì sao?', 'Suppose going up costs 90 kJ, but coming down another way pays back 100 kJ. What if you went round for ever?'),
            [
              [q('Không có gì lạ, chỉ hơi tốn thời gian', 'Nothing odd, it just takes time'), q('Mỗi vòng con lời hay lỗ bao nhiêu kJ?', 'How many kJ do you gain or lose per lap?')],
              [q('Có năng lượng từ hư không, nên không thể xảy ra', 'Energy would come from nothing, so it cannot happen'), q('Mỗi vòng dư ra 10 kJ mà không tốn chất nào.', 'Each lap leaves 10 kJ over with nothing used up.'), true],
              [q('Chất sẽ lạnh dần rồi đóng băng', 'The stuff would cool down until it froze'), q('Mỗi vòng đang dư nhiệt hay thiếu nhiệt?', 'Is there heat to spare or heat missing on each lap?')],
              [q('Bình phản ứng nặng thêm sau mỗi vòng', 'The flask would get heavier each lap'), q('Có thêm nguyên tử nào bay vào bình không?', 'Do any extra atoms enter the flask?')]
            ],
            q('Chưa ai làm được máy như vậy. Vì thế mọi con đường nối cùng hai đầu phải có cùng ΔH.', 'Nobody has ever built such a machine. So every route between the same two ends must have the same ΔH.'),
            { svg: figC1, alt: q('Mũi tên đi lên và mũi tên đi xuống.', 'One arrow up and one arrow down.') }) },
          { type: 'chain', title: q('Ba phép làm', 'Three moves'), items: [
              { svg: figFlip, alt: q('Mũi tên xuống lật thành mũi tên lên.', 'A down arrow flips to an up arrow.'), text: q('**Lật** phản ứng thì ΔH **đổi dấu**: chiều này toả bao nhiêu, chiều kia thu bấy nhiêu.', '**Flip** a reaction and ΔH **changes sign**: what one way gives out, the other takes in.') },
              { svg: figTimes, alt: q('Một ngọn lửa và hai ngọn lửa.', 'One flame and two flames.'), text: q('**Nhân** cả phản ứng với một số thì ΔH cũng **nhân** với số ấy.', '**Multiply** a whole reaction by a number and ΔH is **multiplied** too.') },
              { svg: figCancel, alt: q('Chất màu xám có ở cả hai chỗ nên bị gạch đi.', 'The grey substance is in both places, so it is crossed out.'), text: q('**Cộng** các phản ứng lại. Chất nào ở cả hai vế thì **gạch đi**, ΔH thì cộng theo.', '**Add** the reactions. **Cross out** whatever is on both sides, and add the ΔH values.') }
          ] },
          { type: 'check', question: mc('c10hs-c2', 'explain',
            q('Muốn đo thẳng nhiệt của C cháy thành CO, vì sao rất khó?', 'Why is it so hard to measure directly the heat of C burning to CO?'),
            [
              [q('Vì CO không có năng lượng nào cả', 'Because CO holds no energy at all'), q('CO còn cháy tiếp được không?', 'Can CO go on burning?')],
              [q('Vì than không bao giờ cháy', 'Because carbon never burns'), q('Bếp than nướng thịt chạy bằng gì?', 'What runs a charcoal grill?')],
              [q('Vì lúc nào cũng lẫn thêm CO₂', 'Because some CO₂ always forms as well'), q('Nhiệt đo được là của cả hai phản ứng trộn lại.', 'The heat you measure belongs to both reactions mixed.'), true],
              [q('Vì nhiệt kế chảy ra khi gặp CO', 'Because thermometers melt in CO'), q('CO có làm hỏng thuỷ tinh không?', 'Does CO damage glass?')]
            ],
            q('Nhưng đốt than hoàn toàn thì đo được, đốt CO cũng đo được. Có hai số ấy là tính ra số còn thiếu. CO rất độc: không đốt than trong phòng kín.', 'Yet complete burning of carbon can be measured, and so can burning CO. Two numbers give the missing one. CO is deadly: never burn coal in a closed room.'),
            { svg: figC2, alt: q('Cục than và một phân tử CO.', 'A lump of coal and a CO molecule.') }) },
          { type: 'chain', title: q('Dùng vào đâu', 'What it is good for'), items: [
              { svg: figGround, alt: q('Các chất đứng cao trên cùng một mặt đất.', 'Substances standing above one common ground.'), text: q('Lấy **đơn chất** làm **mặt đất**, ghi độ cao của từng chất. Có bảng ấy là tính được vô số phản ứng.', 'Take the **elements** as the **ground** and note each substance’s height. That table unlocks countless reactions.') },
              { svg: figFood, alt: q('Nhãn thức ăn và bình đốt ngâm trong nước.', 'A food label and a burning vessel in water.'), text: q('**Nhãn thức ăn**: đốt mẫu trong **nhiệt lượng kế**, xem nước ấm lên bao nhiêu là biết năng lượng.', '**Food labels**: burn a sample in a **calorimeter** and see how much the water warms to learn its energy.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây mọi số đo cùng nhiệt độ và áp suất. Đổi thể rắn, lỏng, khí thì ΔH cũng đổi, nên phải ghi rõ thể.', 'All values here share one temperature and pressure. Solid, liquid or gas changes ΔH, so the state must be written.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hai đầu là gì, và con đã biết đường nào nối chúng?', 'Ask: what are the two ends, and which known routes join them?') },
        keyPoints: [
          { svg: figSame, alt: q('Đường nào cũng cho cùng ΔH.', 'Every route has the same ΔH.'), text: q('Chỉ tính chất đầu, chất cuối.', 'Just start and end count.') },
          { svg: figFlip, alt: q('Lật thì đổi dấu.', 'Flip it, change the sign.'), text: q('Nhân thì nhân theo.', 'Multiply, and ΔH follows.') },
          { svg: figCancel, alt: q('Cộng rồi gạch chất ở hai vế.', 'Add, then cross out both sides.'), text: q('Còn lại là phản ứng cần tìm.', 'What is left is the one you want.') }
        ],
        links: [
          { lesson: 'c10-enthalpy', note: q('Con đã biết ΔH là gì và tính từ năng lượng liên kết. Bài này thêm một cách: ghép những phản ứng người ta đã đo.', 'You know what ΔH is and how to get it from bond energies. This lesson adds another way: joining reactions already measured.') },
          { lesson: 'c10-rate', note: q('Con đã biết xúc tác làm phản ứng nhanh lên. Bài này cho thấy nhanh hay chậm không đụng gì tới tổng nhiệt.', 'You know that catalysts speed reactions up. This lesson shows that fast or slow has no effect on the total heat.') }
        ]
      },
      practice: {
        questions: [
          mc('c10hs-p1', 'find-error',
            q('Một bạn viết: “Phản ứng đi qua nhiều bước thì toả nhiều nhiệt hơn đi một bước.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “A reaction with many steps gives out more heat than one with a single step.” Where is the slip?'),
            [
              [q('Phải nói ngược lại: ít bước mới toả nhiều', 'It is the other way: fewer steps give out more'), q('Số bước có đổi được chỗ đứng cuối cùng không?', 'Can the number of steps change where you end up?')],
              [q('Phản ứng nào cũng chỉ có đúng một bước', 'Every reaction has exactly one step'), q('Cơ thể con đốt đường bằng mấy bước?', 'How many steps does your body use to burn sugar?')],
              [q('Nhiều bước thì không toả nhiệt nữa', 'With many steps no heat comes out'), q('Mỗi bước nhỏ có thể toả một phần không?', 'Can each small step give out a share?')],
              [q('Tổng chỉ tuỳ chất đầu và chất cuối', 'The total depends just on start and end'), q('Bậc thang nhiều hay ít, hai tầng vẫn cách nhau bấy nhiêu.', 'Many stairs or few, the floors are just as far apart.'), true]
            ],
            q('Chia nhỏ ra có lợi ích khác: mỗi lần toả một ít nên dễ giữ lại mà dùng. Tế bào làm ATP theo cách đó.', 'Small steps help in another way: heat comes in small shares that are easier to catch. That is how cells make ATP.'),
            { svg: figP1, alt: q('Bậc thang có nhiều bậc.', 'A staircase with many steps.') }),
          mc('c10hs-p2', 'what-if',
            q('Nếu thêm chất xúc tác, phản ứng đi lối khác và xong nhanh gấp trăm lần, ΔH sẽ thế nào?', 'What if a catalyst sends the reaction another way, a hundred times faster? What happens to ΔH?'),
            [
              [q('Lớn gấp trăm lần, vì nhanh gấp trăm lần', 'A hundred times larger, as it is that much faster'), q('Chạy nhanh lên cầu thang thì nhà có cao thêm không?', 'Run up the stairs: does the house get taller?')],
              [q('Bằng 0, vì xúc tác lấy hết nhiệt', 'It drops to 0, as the catalyst takes all the heat'), q('Xong phản ứng, xúc tác có nóng mãi không?', 'Does the catalyst stay hot for ever afterwards?')],
              [q('Y như cũ, vì hai đầu không đổi', 'The same as before, as both ends are the same'), q('Xúc tác chỉ mở lối dễ hơn ở giữa.', 'A catalyst just opens an easier way in the middle.'), true],
              [q('Đổi dấu, vì đã đi lối khác', 'It changes sign, since the route is different'), q('Điểm đầu và điểm cuối có đổi chỗ cho nhau không?', 'Did start and end swap places?')]
            ],
            q('Vì vậy nhà máy dùng xúc tác để đỡ tốn thời gian và đỡ phải đun nóng, chứ không mong thêm nhiệt từ phản ứng.', 'So factories use catalysts to save time and heating, not to get more heat out of the reaction.'),
            { svg: figP2, alt: q('Đường cong có một ngọn đồi.', 'A curve with one hill.') }),
          mc('c10hs-p3', 'explain',
            q('Đốt một viên đường: lửa bùng, vài giây là xong. Cơ thể tháo viên đường ấy qua mấy chục bước, không có lửa. Vì sao tổng nhiệt toả ra vẫn bằng nhau?', 'Burn a sugar cube: a flame, over in seconds. Your body takes the same cube apart in dozens of steps with no flame. Why is the total heat equal?'),
            [
              [q('Vì trong bụng cũng có một ngọn lửa nhỏ mà ta không thấy', 'Because there is a small hidden flame in your belly'), q('Nếu có lửa thì thân nhiệt sẽ là bao nhiêu?', 'With a flame inside, how hot would you be?')],
              [q('Vì cùng đi từ đường và O₂ tới CO₂ và nước', 'Because both go from sugar and O₂ to CO₂ and water'), q('Hai đầu giống nhau thì tổng giống nhau.', 'Same two ends, same total.'), true],
              [q('Vì đường nào cũng ngọt như nhau nên cho nhiệt như nhau', 'Because all sugar is equally sweet, so it gives equal heat'), q('Vị ngọt có phải là năng lượng không?', 'Is sweetness the same as energy?')],
              [q('Vì mỗi bước trong cơ thể đều toả đúng bằng cả ngọn lửa', 'Because each body step gives as much as the whole flame'), q('Vậy mấy chục bước cộng lại sẽ ra bao nhiêu?', 'Then what would dozens of steps add up to?')]
            ],
            q('Nhờ vậy người ta đo năng lượng của thức ăn bằng cách đốt nó trong bình kín. Riêng chất xơ thì phải trừ bớt, vì cơ thể không tháo hết.', 'That is why food energy can be measured by burning food in a sealed vessel. Fibre needs a deduction, as the body does not take it all apart.'),
            { svg: figP3, alt: q('Viên đường, ngọn lửa và một người.', 'A sugar cube, a flame and a person.') }),
          {
            id: 'c10hs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đốt 1 mol C thành CO₂ toả 394 kJ. Đốt 1 mol CO thành CO₂ toả 283 kJ. Vậy 1 mol C cháy thành CO toả bao nhiêu kJ?', 'Burning 1 mol of C to CO₂ gives out 394 kJ. Burning 1 mol of CO to CO₂ gives out 283 kJ. How many kJ does 1 mol of C give out when it burns to CO?'),
            figure: { svg: figP4, alt: q('Cục than và ngọn lửa.', 'A lump of coal and a flame.') },
            answer: 111, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 677, feedback: q('Con đã cộng. Đường đi hết đã gồm cả đoạn sau, vậy đoạn đầu lớn hơn hay nhỏ hơn cả đường?', 'You added. The whole way already includes the second part, so is the first part larger or smaller than the whole?') },
              { value: 283, feedback: q('Đó là đoạn sau, từ CO tới CO₂. Đoạn đầu là bao nhiêu?', 'That is the second part, from CO to CO₂. What about the first?') }
            ],
            wrongFeedback: q('Đi từ C tới CO₂ qua CO gồm hai đoạn. Cả đường là bao nhiêu?', 'From C to CO₂ by way of CO there are two parts. How long is the whole way?'),
            hint: q('Cả đường 394, đoạn sau 283.', 'Whole way 394, second part 283.'),
            explain: q('394 − 283 = 111 kJ. Đốt thiếu khí vừa sinh ra CO độc, vừa bỏ phí gần ba phần tư số nhiệt.', '394 − 283 = 111 kJ. Burning with too little air makes poisonous CO and also wastes nearly three quarters of the heat.')
          },
          {
            id: 'c10hs-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn tính ΔH của một phản ứng không đo được. Xếp lại cho đúng thứ tự.', 'You want ΔH for a reaction you cannot measure. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Viết phản ứng cần tìm', 'Write the reaction you want') },
              { text: q('Tìm trong sổ những phản ứng đã đo có các chất ấy', 'Look up measured reactions with those substances') },
              { text: q('Lật hoặc nhân chúng cho khớp hai đầu', 'Flip or multiply them to fit both ends') },
              { text: q('Cộng lại, gạch chất có ở cả hai vế', 'Add them up and cross out what is on both sides') }
            ],
            wrongFeedback: q('Chưa biết cần gì thì có tìm được không? Khi nào mới cộng?', 'Can you look before you know what you need? When do you add?'),
            hint: q('Viết, tìm, chỉnh, cộng.', 'Write, look up, adjust, add.'),
            explain: q('Gạch xong mà còn đúng phản ứng cần tìm thì con làm đúng. Đó là cách tự kiểm tra tốt nhất.', 'If just the wanted reaction is left after crossing out, you did it right. That is the best self-check.')
          },
          mc('c10hs-p6', 'compute',
            q('Trong tia sét, N₂ + O₂ → 2NO thu 180 kJ. Sau đó 2NO + O₂ → 2NO₂ toả 114 kJ. Vậy N₂ + 2O₂ → 2NO₂ thì sao?', 'In lightning, N₂ + O₂ → 2NO takes in 180 kJ. Then 2NO + O₂ → 2NO₂ gives out 114 kJ. So what about N₂ + 2O₂ → 2NO₂?'),
            [
              [q('Thu 66 kJ', 'Takes in 66 kJ'), q('180 − 114 = 66, phần lên nhiều hơn phần xuống.', '180 − 114 = 66, the climb is larger than the drop.'), true],
              [q('Toả 66 kJ', 'Gives out 66 kJ'), q('Hiệu số thì khớp. Phần thu hay phần toả lớn hơn?', 'The difference fits. Which is larger, taken in or given out?')],
              [q('Thu 294 kJ', 'Takes in 294 kJ'), q('Con đã cộng. Bước sau là thu hay toả?', 'You added. Does the second step take in or give out?')],
              [q('Toả 294 kJ', 'Gives out 294 kJ'), q('Bước đầu có phải là toả không?', 'Does the first step give out heat?')]
            ],
            q('NO có ở cả hai vế nên gạch đi. Nhờ sét, một ít nitrogen trong không khí theo mưa xuống đất nuôi cây.', 'NO is on both sides, so it is crossed out. Thanks to lightning, some nitrogen from the air comes down with rain and feeds plants.'),
            { svg: figP6, alt: q('Một tia sét.', 'A bolt of lightning.') })
        ]
      },
      apply: {
        intro: q('Túi sưởi bấm là nóng, chiếc ví cuối ngày, và chiếc nhẫn của mẹ.', 'A click-and-warm heat pack, a wallet at the end of the day, and Mum’s ring.'),
        questions: [
          mc('c10hs-a1', 'real-world',
            q('Túi sưởi bấm miếng kim loại thì chất lỏng kết tinh và nóng lên. Người bán nói: “Toả nhiệt mãi, khỏi cần nạp.” Con nói gì?', 'Click the metal disc in a heat pack and the liquid turns to crystals and warms up. The seller says: “Heat for ever, no recharging.” What do you say?'),
            [
              [q('Muốn dùng lại phải luộc cho tan, đó là lúc nạp nhiệt', 'To reuse it you must boil it clear, and that puts heat back'), q('Tan ra thu vào đúng phần nhiệt mà lúc kết tinh sẽ toả.', 'Melting takes in exactly the heat that crystals will give out.'), true],
              [q('Người bán nói đúng, vì trong túi có chất sinh nhiệt', 'The seller is right, as the pack holds a heat-making stuff'), q('Kết tinh hết rồi thì còn gì để toả?', 'Once it is all crystals, what is left to give out?')],
              [q('Cứ bấm miếng kim loại nhiều lần là nóng lại', 'Just click the disc many times and it warms again'), q('Lúc ấy bên trong còn chất lỏng để kết tinh không?', 'Is there still liquid inside to turn into crystals?')],
              [q('Bỏ vào ngăn đá một đêm cho túi tích nhiệt', 'Leave it in the freezer overnight to store heat'), q('Để ngăn đá thì túi nhận thêm hay mất bớt nhiệt?', 'Does a freezer add heat or take it away?')]
            ],
            q('Luộc theo giấy hướng dẫn, có người lớn làm cùng. Không bỏ vào lò vi sóng vì có miếng kim loại. Bọc khăn rồi mới áp lên da.', 'Boil it as the leaflet says, with an adult. Never microwave it, as there is metal inside. Wrap it in a towel before it touches skin.'),
            { svg: figA1, alt: q('Túi sưởi có miếng kim loại ở giữa.', 'A heat pack with a metal disc.') }),
          mc('c10hs-a2', 'connect',
            q('Sáng ví có 100 nghìn, tối còn 60 nghìn. Trong ngày bạn mua, trả lại, vay, trả nợ đủ thứ. Chênh lệch vẫn là 40 nghìn. Giống ý nào?', 'A wallet has 100 thousand dong at dawn and 60 at night. All day you buy, return, borrow and repay. The difference is still 40. Which idea is that like?'),
            [
              [q('Đảo chiều thì ΔH đổi dấu', 'Flipping a reaction flips the sign of ΔH'), q('Trong chuyện này có ai làm ngược lại cả ngày không?', 'Does anyone run the whole day backwards here?')],
              [q('Gấp đôi chất thì gấp đôi nhiệt', 'Twice the stuff gives twice the heat'), q('Có cái gì tăng gấp đôi không?', 'Does anything double?')],
              [q('Than cháy thiếu khí sinh ra CO', 'Coal short of air makes CO'), q('Có khí nào trong chuyện chiếc ví không?', 'Is there any gas in the wallet story?')],
              [q('ΔH chỉ tính theo hai đầu', 'ΔH counts just the two ends'), q('Giữa ngày mua bán ra sao cũng không đổi số chênh.', 'Whatever happens at midday, the difference stays.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiền có thể rơi mất dọc đường. Năng lượng thì không mất, thiếu ở đây là đã sang chỗ khác.', 'The picture breaks at one point: money can drop out on the way. Energy is never lost; if it is missing here, it went somewhere else.'),
            { svg: figA2, alt: q('Một chiếc ví.', 'A wallet.') }),
          {
            id: 'c10hs-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Kim cương hoá than chì thì toả nhiệt, vậy nhẫn của mẹ sắp thành than rồi!” Con giải thích sao?', 'Your little sister says: “Diamond turning to graphite gives out heat, so Mum’s ring will soon be black!” How do you explain it?'),
            figure: { svg: figA3, alt: q('Chiếc nhẫn kim cương.', 'A diamond ring.') },
            points: [
              q('ΔH chỉ cho biết chênh lệch hai đầu.', 'ΔH tells just the gap between the ends.'),
              q('ΔH không cho biết nhanh hay chậm.', 'ΔH does not tell fast or slow.'),
              q('Ngọn đồi ở giữa quá cao nên gần như đứng yên.', 'The hill between is so high that it barely moves.')
            ],
            model: q('Đúng là than chì bền hơn một chút, nên ΔH âm. Nhưng ΔH chỉ nói hai đầu chênh nhau bao nhiêu, không nói đi mất bao lâu. Muốn đổi, kim cương phải bẻ các liên kết rất chắc, ngọn đồi quá cao. Ở nhiệt độ phòng nó gần như không đổi, nhẫn mẹ vẫn an toàn.', 'Graphite is slightly more stable, so ΔH is negative. But ΔH tells how far apart the ends are, not how long it takes. To change, diamond must break very strong bonds, a hill far too high. At room temperature it hardly changes, so the ring is safe.'),
            explain: q('Nhưng nung kim cương rất nóng trong không khí thì nó cháy thành CO₂, y như than. Đừng thử với nhẫn của mẹ!', 'Heat a diamond very strongly in air, though, and it burns to CO₂ just like coal. Do not try it with the ring!')
          }
        ],
        mission: q('Chọn hai tầng nhà hoặc hai bậc thềm. Đi lên bằng hai cách, một cách có lúc đi xuống rồi lên lại. Đếm số bậc lên trừ số bậc xuống của mỗi cách. Hai kết quả có bằng nhau không? Kể cho cả nhà vì sao nhiệt của phản ứng cũng vậy.', 'Pick two floors or two landings. Go up in two ways, one of them with some steps down on the way. For each, count steps up minus steps down. Are the two equal? Tell your family how the heat of a reaction works the same way.')
      },
      review: {
        cards: [
          { id: 'c10hs-r1', front: q('Định luật Hess nói gì?', 'What does Hess’s law say?'), back: q('ΔH chỉ tuỳ chất đầu và chất cuối, không tuỳ đường đi.', 'ΔH depends on start and end, not on the route.') },
          { id: 'c10hs-r2', front: q('Lật ngược phản ứng thì ΔH thế nào?', 'What happens to ΔH if you flip a reaction?'), back: q('Đổi dấu, độ lớn giữ nguyên.', 'It changes sign and keeps its size.') },
          { id: 'c10hs-r3', front: q('Vì sao biết được ΔH của kim cương hoá than chì?', 'How do we know ΔH for diamond to graphite?'), back: q('Đốt cả hai thành CO₂ rồi trừ nhau.', 'Burn both to CO₂ and subtract.') },
          { id: 'c10hs-r4', front: q('Chất xúc tác có đổi ΔH không?', 'Does a catalyst change ΔH?'), back: q('Không. Nó chỉ làm phản ứng nhanh hơn.', 'No. It just makes the reaction faster.') },
          { id: 'c10hs-r5', front: q('ΔH âm có nghĩa là phản ứng nhanh không?', 'Does a negative ΔH mean a fast reaction?'), back: q('Không. Nhanh chậm do ngọn đồi năng lượng hoạt hoá.', 'No. Speed depends on the activation energy hill.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
