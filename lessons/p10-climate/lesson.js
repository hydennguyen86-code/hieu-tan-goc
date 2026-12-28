/* Lesson: p10-climate — Vật lí với giáo dục về bảo vệ môi trường (Chuyên đề Vật lí 10). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-climate/balance-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', YL = '#fde047', OR = '#f59e0b', LAND = '#86efac';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, y1, x2, y2, c, w) { var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), u = (x2 - x1) / L, v = (y2 - y1) / L, r = function (n) { return Math.round(n * 10) / 10; }; return path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + r(x2 - 8 * u + 6 * v) + ',' + r(y2 - 8 * v - 6 * u) + ' L' + x2 + ',' + y2 + ' L' + r(x2 - 8 * u - 6 * v) + ',' + r(y2 - 8 * v + 6 * u), c, w || 4); }
  function ground(x, w) { return rect(x, 90, w, 14, LAND, 3); }
  function cloud(x, y, c) { return '<path d="M' + (x - 26) + ',' + (y + 12) + ' Q' + (x - 40) + ',' + (y - 6) + ' ' + (x - 18) + ',' + (y - 8) + ' Q' + (x - 6) + ',' + (y - 26) + ' ' + (x + 10) + ',' + (y - 10) + ' Q' + (x + 38) + ',' + (y - 10) + ' ' + (x + 26) + ',' + (y + 12) + ' Z" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function panel(x) { return '<path d="M' + (x - 26) + ',88 L' + (x - 12) + ',48 H' + (x + 28) + ' L' + (x + 14) + ',88 Z" fill="#1d4ed8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M' + (x - 18) + ',68 H' + (x + 20) + ' M' + (x + 8) + ',49 L' + (x - 6) + ',87', '#e0f2fe', 2); }
  function mill(x) { return path('M' + x + ',104 V56', '#64748b', 6) + path('M' + x + ',56 V26 M' + x + ',56 L' + (x - 25) + ',70 M' + x + ',56 L' + (x + 25) + ',70', INK, 5) + ball(x, 56, 4, '#fff'); }
  function stack(x, c) { return '<path d="M' + (x - 12) + ',102 L' + (x - 7) + ',58 H' + (x + 7) + ' L' + (x + 12) + ',102 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + dot(x + 4, 46, 6, c) + dot(x + 14, 34, 8, c); }
  function gas(x, y) { return dot(x - 12, y, 6, '#ef4444') + dot(x + 12, y, 6, '#ef4444') + dot(x, y, 7, '#334155'); }
  function house(x) { return '<path d="M' + (x - 28) + ',62 L' + x + ',34 L' + (x + 28) + ',62 V98 H' + (x - 28) + ' Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(60, 64, 20, YL) + ball(106, 64, 7, '#a8a29e') + ball(154, 64, 14, '#fdba74') + sep(190) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figIn = card(ball(66, 40, 16, YL) + arr(84, 54, 116, 80, OR) + ground(94, 66) + sep(178) + ground(198, 62) + arr(218, 80, 218, 40, RD) + arr(240, 80, 240, 40, RD) + sep(278) + tick(312, 62), 126);
  var figTrap = card(ground(46, 104) + gas(98, 42) + arr(66, 82, 80, 54, RD) + arr(114, 54, 130, 80, RD) + arr(104, 30, 116, 20, RD) + sep(168) + tick(202, 62), 126);
  var figBalance = centred(ground(44, 74) + arr(64, 40, 64, 82, OR, 7) + arr(98, 82, 98, 40, RD, 7) + sep(136) + path('M156,54 H184 M156,72 H184', INK, 7) + sep(204) + ground(222, 74) + arr(242, 40, 242, 82, OR, 7) + arr(276, 82, 276, 52, RD, 4), 30);

  /* learning part 2 */
  var figRise = centred(big(82, 76, '280', BL, 34) + arr(122, 64, 148, 64, INK) + big(192, 76, '425', RD, 34) + sep(236) + gas(270, 64), 32);
  var figRenew = card(panel(74) + sep(118) + mill(158) + sep(198) + '<path d="M218,40 H246 V100 H218 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/><path d="M248,30 H258 L272,100 H248 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + sep(292) + tick(326, 62), 126);
  var figDust = centred(stack(68, '#475569') + sep(104) + cloud(148, 48, '#cbd5e1') + path('M132,72 L126,88 M150,72 L144,88 M168,72 L162,88', BL, 4) + sep(196) + rect(216, 48, 46, 30, '#bae6fd', 8) + path('M216,54 L206,48 M262,54 L272,48', INK, 3), 36);

  /* where you meet it */
  var figBill = card(rect(48, 28, 52, 72, '#fff', 4) + path('M58,44 H90 M58,58 H80', '#94a3b8', 4) + path('M78,66 L66,82 H78 L70,94', OR, 4) + sep(120) + panel(162) + sep(208) + tick(242, 62), 126);
  var figSaving = card(rect(46, 46, 66, 24, '#fff', 5) + path('M56,80 V92 M78,80 V92 M100,80 V92', '#38bdf8', 4) + sep(130) + big(172, 78, '26', GN, 38) + sep(216) + tick(250, 62), 126);

  /* questions */
  var figC1 = card(ground(44, 62) + cloud(76, 48) + sep(124) + ground(142, 62) + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(house(76) + sep(122) + panel(164) + sep(210) + '<path d="M250,42 Q228,64 250,86 Q222,88 222,64 Q222,40 250,42 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(268) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ball(80, 66, 24, '#38bdf8') + '<circle cx="80" cy="66" r="36" fill="none" stroke="#a855f7" stroke-width="5" stroke-dasharray="60 20"/>' + sep(136) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(ball(78, 64, 24, '#38bdf8') + sep(122) + gas(158, 64) + path('M136,42 L180,86 M180,42 L136,86', RD, 6) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M46,82 V64 Q60,44 84,44 Q104,44 112,64 H124 V82 Z" fill="#a5f3fc" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + ball(66, 84, 9, '#475569') + ball(104, 84, 9, '#475569') + sep(144) + path('M176,34 L162,66 H178 L166,96', OR, 5) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(ball(62, 40, 14, YL) + panel(116) + sep(162) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(mill(80) + sep(122) + path('M142,46 H182 M142,64 H194 M142,82 H176', '#38bdf8', 6) + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(ball(58, 34, 13, YL) + house(112) + path('M80,58 L112,28 L144,58', RD, 7) + sep(162) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(rect(46, 72, 84, 20, '#c4b5fd', 8) + ball(58, 58, 10, '#fcd9b6') + path('M50,96 V104 M126,96 V104', INK, 4) + sep(148) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(rect(60, 24, 18, 80, '#fff', 9) + rect(60, 76, 18, 27, BL, 8) + sep(96) + ball(140, 64, 24, '#38bdf8') + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ground(46, 104) + gas(98, 42) + arr(66, 82, 80, 54, RD) + arr(114, 54, 130, 80, RD) + sep(168) + mill(208) + sep(250) + tick(284, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-climate',
    version: 1,
    minutes: 45,
    summary: q('Khí nhà kính cho ánh sáng vào nhưng giữ bớt hồng ngoại. Đốt nhiên liệu hoá thạch làm khí ấy tăng. Nguồn tái tạo giúp giảm, nhưng cần cách trữ điện.', 'Greenhouse gases let light in but hold back infrared. Burning fossil fuels adds more. Renewables help, but need storage.'),
    terms: [q('hiệu ứng nhà kính', 'greenhouse effect'), q('tia hồng ngoại', 'infrared radiation'), q('năng lượng tái tạo', 'renewable energy'), q('nhiên liệu hoá thạch', 'fossil fuel')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học nhanh 6 phút', verified: '2026-12-27', title: q('Chuyên đề Vật lí 10: Năng lượng tái tạo', 'Grade 10 special topic: renewable energy (Vietnamese)'), url: 'https://www.youtube.com/watch?v=TDpbCLbukds' },
      { kind: 'video', lang: 'en', source: 'NASA Space Place', verified: '2026-12-27', title: q('Hiệu ứng nhà kính là gì? (tiếng Anh)', 'What Is the Greenhouse Effect?'), url: 'https://www.youtube.com/watch?v=SN5-DnOHQmE' }
    ],
    steps: {
      hook: {
        scenario: q('Sao Thuỷ ở gần Mặt Trời nhất. Vậy mà hành tinh nóng nhất lại là Sao Kim, xa gần gấp đôi: mặt đất ở đó chừng 465 °C, đủ chảy chì.', 'Mercury is closest to the Sun. Yet the hottest planet is Venus, nearly twice as far out: its ground is at about 465 °C, enough to melt lead.'),
        prompt: q('Vì sao Sao Kim nóng hơn?', 'Why is Venus hotter?'),
        figure: { svg: figHook, alt: q('Mặt Trời, một hành tinh nhỏ, một hành tinh to hơn.', 'The Sun, a small planet and a larger one.') },
        options: [
          { text: q('Nó to hơn nên hứng nhiều nắng', 'It is bigger and catches more sunlight') },
          { text: q('Không khí dày của nó giữ nhiệt lại', 'Its thick air keeps the heat in') },
          { text: q('Nó có nhiều núi lửa đang phun', 'It has many erupting volcanoes') }
        ],
        answer: 2,
        reveal: q('Không khí Sao Kim dày gấp chừng 90 lần ở đây và gần như toàn CO₂. Nắng lọt vào làm mặt đất ấm, nhưng nhiệt đi ra thì bị khí ấy bắt lại hết lần này tới lần khác. Sao Thuỷ gần như không có không khí, đêm xuống là lạnh tới âm 180 °C.', 'The air on Venus presses about 90 times as hard as ours and is nearly all CO₂. Sunlight gets in and warms the ground, but heat going out is caught by the gas again and again. Mercury has almost no air, and its nights drop to minus 180 °C.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-climate/balance-lab',
        tasks: [
          { id: 'p10cl2-t1', auto: true, text: q('Mở Cân năng lượng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Energy balance. Get 4 cases right on the first guess.') },
          { id: 'p10cl2-t2', auto: true, text: q('Mở Nguồn nào đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind of source. Get 4 cases right on the first guess.') },
          { id: 'p10cl2-t3', auto: false, text: q('Đặt hai cốc nước giống nhau ngoài nắng, một cốc úp hộp nhựa trong lên trên. Sau một giờ, cốc nào ấm hơn? Làm xong thì đánh dấu.', 'Put two equal glasses of water in the sun, one under a clear plastic box. After an hour, which is warmer? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vào dễ, ra khó', 'Easy in, hard out'), items: [
              { svg: figIn, alt: q('Ánh sáng xuống đất, tia nhiệt đi lên.', 'Light goes down, heat rays go up.'), text: q('**Ánh sáng** làm mặt đất ấm lên. Mặt đất ấm toả nhiệt bằng **tia hồng ngoại**, mắt ta không thấy.', '**Light** warms the ground. Warm ground gives off heat as **infrared**, which our eyes cannot see.') },
              { svg: figTrap, alt: q('Tia nhiệt gặp phân tử khí, một phần quay xuống.', 'Heat rays meet a gas molecule; some turn back down.'), text: q('**CO₂, hơi nước, methane** bắt tia hồng ngoại rồi phát ra **mọi phía**, trong đó có phía **quay xuống**.', '**CO₂, water vapour and methane** catch infrared and send it out **every way**, including **back down**.') },
              { svg: figBalance, alt: q('Mũi tên vào và ra bằng nhau, rồi lệch.', 'Arrows in and out equal, then unequal.'), text: q('Vào **bằng** ra thì nhiệt độ **đứng yên**. Ra **ít hơn** vào thì mặt đất **nóng dần** tới khi cân lại.', 'In **equals** out: temperature **holds**. **Less** out than in: the ground **warms** until they match again.') }
          ] },
          { type: 'check', question: mc('p10cl2-c1', 'explain',
            q('Hai đêm mùa đông gần như nhau. Đêm trời quang thì lạnh buốt, đêm nhiều mây lại đỡ lạnh hơn. Vì sao?', 'Two winter nights are nearly alike. The clear one is bitterly cold, the cloudy one milder. Why?'),
            [
              [q('Mây ở gần Mặt Trời nên nóng sẵn', 'Clouds are near the Sun, so they are hot'), q('Trên cao, chỗ có mây, nóng hay lạnh?', 'Up where the clouds are, is it hot or cold?')],
              [q('Mây trả lại bớt nhiệt mặt đất vừa toả', 'Clouds send back some heat the ground gave off'), q('Hơi nước và giọt nước hấp thụ tia hồng ngoại rất giỏi.', 'Water vapour and droplets are very good at absorbing infrared.'), true],
              [q('Mây toả ra ánh sáng nên làm ấm đất', 'Clouds give off light, which warms the ground'), q('Ban đêm mây có phát sáng không?', 'Do clouds shine at night?')],
              [q('Mây nặng nên ép không khí nóng lên', 'Clouds are heavy and squeeze the air until it heats'), q('Mây đang lơ lửng, nó ép được bao nhiêu?', 'A cloud floats. How hard could it press?')]
            ],
            q('Sương muối hay về vào đêm quang mây, lặng gió. Nhà nông nghe dự báo như thế là lo che rau.', 'Frost often comes on clear, still nights. Farmers who hear that forecast hurry to cover their vegetables.'),
            { svg: figC1, alt: q('Một đêm có mây, một đêm quang.', 'A cloudy night and a clear one.') }) },
          { type: 'chain', title: q('Ta đang thêm gì vào', 'What we are adding'), items: [
              { svg: figRise, alt: q('Từ 280 lên 425, phân tử CO₂.', 'From 280 up to 425, a CO₂ molecule.'), text: q('Trước thời máy hơi nước, một triệu phần không khí có chừng **280** phần CO₂. Nay hơn **425**, chủ yếu do **đốt hoá thạch**.', 'Before steam engines, a million parts of air held about **280** of CO₂. Now over **425**, mostly from **burning fossil fuels**.') },
              { svg: figRenew, alt: q('Tấm pin, tua-bin gió, đập nước.', 'A panel, a wind turbine, a dam.'), text: q('**Nắng, gió, nước, sinh khối** là nguồn **tái tạo**: dùng rồi thiên nhiên **làm đầy lại** trong thời gian ngắn.', '**Sun, wind, water and biomass** are **renewable**: nature **refills** them within a short time.') },
              { svg: figDust, alt: q('Ống khói, mây mưa, khẩu trang.', 'A chimney, a rain cloud, a mask.'), text: q('Đốt than còn thải **bụi mịn** vào sâu trong phổi, và **SO₂** gây **mưa acid**.', 'Burning coal also gives **fine dust** that goes deep into lungs, and **SO₂**, which makes **acid rain**.') }
          ] },
          { type: 'check', question: mc('p10cl2-c2', 'predict',
            q('Một bản nhỏ chỉ có pin mặt trời, không có bình trữ, không nối lưới điện. Bảy giờ tối sẽ thế nào?', 'A small village has just solar panels: no battery and no grid. What happens at seven in the evening?'),
            [
              [q('Đèn sáng hơn, vì trời đã mát', 'Lamps shine brighter, as it is cool'), q('Lúc ấy ánh nắng còn chiếu vào pin không?', 'Is sunlight still on the panels then?')],
              [q('Đèn sáng y như giữa trưa nắng', 'Lamps shine just as at sunny noon'), q('Pin mặt trời có tự cất điện để dành không?', 'Do panels store power by themselves?')],
              [q('Mất điện đúng lúc ai cũng cần', 'No power just when all need it'), q('Hết nắng thì pin ngừng phát.', 'When sunlight ends, panels stop.'), true],
              [q('Pin hút nhiệt trong đêm để chạy', 'The panels run on the night’s warmth'), q('Pin mặt trời chạy bằng ánh sáng hay nhiệt?', 'Do panels run on light, or on heat?')]
            ],
            q('Vì vậy người ta ghép nhiều nguồn: nắng ban ngày, thuỷ điện buổi tối, thêm bình trữ và đường dây nối các vùng.', 'So sources are combined: sun by day, hydropower in the evening, plus batteries and lines joining regions.'),
            { svg: figC2, alt: q('Ngôi nhà, tấm pin và mặt trăng.', 'A house, a panel and the moon.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBill, alt: q('Hoá đơn điện và tấm pin.', 'An electricity bill and a panel.'), text: q('**Pin mặt trời áp mái**: ban ngày tự dùng, **giảm tiền điện**. Phải có thợ lắp, vì điện áp cao.', '**Rooftop solar**: use it by day and **cut the bill**. Trained people must fit it, as the voltage is high.') },
              { svg: figSaving, alt: q('Máy lạnh, số 26.', 'An air conditioner, the number 26.'), text: q('Đặt máy lạnh **26 °C** kèm quạt, tắt đèn khi ra khỏi phòng. **Không dùng** là nguồn điện **sạch nhất**.', 'Set the cooler to **26 °C** with a fan; lights off when you leave. Power **not used** is the **cleanest** of all.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ khí quyển như một lớp. Thật ra nhiệt bị bắt và phát lại qua rất nhiều lớp không khí.', 'Here the air is drawn as one layer. Really heat is caught and re-sent through very many layers.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Khí giữ nhiệt và tua-bin gió.', 'A heat-trapping gas and a wind turbine.') },
        keyPoints: [
          { svg: figTrap, alt: q('Sáng vào, nhiệt bị giữ.', 'Light in, heat held.'), text: q('Khí nhà kính bắt tia hồng ngoại.', 'Greenhouse gases catch infrared.') },
          { svg: figBalance, alt: q('So vào với ra.', 'Compare in with out.'), text: q('Ra ít hơn vào thì nóng lên.', 'Less out than in means warming.') },
          { svg: figRenew, alt: q('Tái tạo.', 'Renewable.'), text: q('Tự đầy lại, nhưng có nguồn thất thường.', 'It refills, but some come and go.') }
        ],
        links: [
          { lesson: 'p10-power', note: q('Công suất cho biết mỗi giây tấm pin hay tua-bin đưa ra bao nhiêu năng lượng.', 'Power tells how much energy a panel or turbine gives each second.') },
          { lesson: 'p10-energy', note: q('Năng lượng không tự sinh ra: nắng, gió, nước đều chuyển thành điện.', 'Energy is never made from nothing: sun, wind and water are turned into electricity.') }
        ]
      },
      practice: {
        questions: [
          mc('p10cl2-p1', 'find-error',
            q('Một bạn viết: “Tầng ozone bị thủng, nắng lọt vào nhiều hơn, vì thế Trái Đất nóng lên.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “The ozone layer has a hole, more sunlight gets in, so the Earth is warming.” Where is the slip?'),
            [
              [q('Tầng ozone chưa bao giờ bị mỏng đi cả', 'The ozone layer has never become thinner'), q('Vì sao thế giới cấm khí CFC trong tủ lạnh cũ?', 'Why did the world ban CFC gas from old fridges?')],
              [q('Trái Đất đang lạnh dần đi chứ không hề nóng lên', 'The Earth is really cooling down, not warming up at all'), q('Nhiệt độ trung bình trăm năm qua đi hướng nào?', 'Which way has the average gone in a century?')],
              [q('Lỗ thủng ấy nằm ở dưới đáy đại dương', 'That hole is down at the bottom of the sea'), q('Ozone là chất khí, nó ở đâu?', 'Ozone is a gas. Where is it found?')],
              [q('Nóng lên là do khí giữ nhiệt, không phải lỗ ấy', 'It is heat-trapping gas that warms us, not the hole'), q('Lỗ ấy cho thêm tia cực tím hại da, là chuyện khác.', 'The hole lets in more skin-harming UV: another problem.'), true]
            ],
            q('Tin vui: nhờ cả thế giới cùng bỏ khí CFC, tầng ozone đang dần lành lại. Chuyện chung tay là làm được.', 'Good news: since the whole world gave up CFCs, the ozone layer is slowly healing. Acting together works.'),
            { svg: figP1, alt: q('Trái Đất và vòng ozone có chỗ hở.', 'The Earth with a gap in its ozone ring.') }),
          mc('p10cl2-p2', 'what-if',
            q('Nếu khí quyển không còn chút khí nhà kính nào thì mặt đất sẽ thế nào?', 'What if the air had no greenhouse gases at all?'),
            [
              [q('Mát mẻ hơn một chút, dễ chịu hơn', 'A little cooler and more pleasant'), q('Khoảng cách từ 15 độ xuống tới đâu?', 'From 15 degrees, down to where?')],
              [q('Nóng hơn, vì nắng vào nhiều hơn', 'Hotter, as more sunlight gets in'), q('Khí nhà kính chặn nắng vào, hay chặn nhiệt ra?', 'Do these gases block light coming in, or heat going out?')],
              [q('Đóng băng, trung bình chừng âm 18 độ', 'Frozen, at about minus 18 degrees'), q('Nhiệt mặt đất bay thẳng ra ngoài vũ trụ.', 'The ground’s heat would fly straight to space.'), true],
              [q('Không đổi, vì nhiệt đến từ lòng đất', 'No change, as heat comes from below'), q('Nhiệt lòng đất so với nắng thì nhiều hay ít?', 'Is heat from below large, next to sunlight?')]
            ],
            q('Vậy hiệu ứng nhà kính vốn là bạn: nhờ nó Trái Đất ở được. Rắc rối là ta đang làm nó mạnh lên quá nhanh.', 'So the greenhouse effect is a friend: it makes the Earth liveable. The trouble is that we strengthen it too fast.'),
            { svg: figP2, alt: q('Trái Đất và khí nhà kính bị gạch.', 'The Earth, and a greenhouse gas crossed out.') }),
          mc('p10cl2-p3', 'explain',
            q('Xe máy điện không có ống xả. Vậy mà người ta vẫn nói nó sạch tới đâu còn tuỳ. Tuỳ vào cái gì?', 'An electric scooter has no exhaust pipe. Yet people say how clean it is depends. On what?'),
            [
              [q('Vào màu sơn, vì xe màu trắng toả ít nhiệt hơn xe màu đen', 'On its paint, as white scooters give off less heat than black'), q('Màu sơn có làm xe tốn ít điện hơn nhiều không?', 'Would paint change the electricity used by much?')],
              [q('Vào nơi làm ra điện: có khi đó là nhà máy đốt than nơi xa', 'On where power is made: it may be a coal plant far away'), q('Khói không mất, chỉ đổi chỗ và thường ít đi.', 'The smoke has not vanished; it moved, and is often less.'), true],
              [q('Vào tiếng máy, vì xe càng êm thì càng thải ra nhiều khói', 'On its noise, as a quieter scooter gives off more smoke'), q('Tiếng ồn và khói có đi đôi với nhau không?', 'Do noise and smoke go together?')],
              [q('Vào tuổi người lái, vì người trẻ chạy xe tốn pin hơn nhiều', 'On the rider’s age, as young riders use far more battery'), q('Ai lái thì điện cũng đến từ đâu?', 'Whoever rides, where does the power come from?')]
            ],
            q('Dù sạc bằng điện than, xe điện vẫn thường thải ít hơn xe xăng, vì động cơ điện ít phí năng lượng. Điện càng sạch, xe càng sạch.', 'Even on coal power, electric scooters usually cause less CO₂ than petrol ones, since electric motors waste little. Cleaner power, cleaner scooter.'),
            { svg: figP3, alt: q('Chiếc xe và tia điện.', 'A vehicle and an electric bolt.') }),
          {
            id: 'p10cl2-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trưa nắng, mỗi mét vuông mái nhận 800 W. Tấm pin rộng 10 m² đổi được 20% thành điện. Nó phát bao nhiêu oát?', 'At sunny noon each square metre of roof gets 800 W. Panels of 10 m² turn 20% of it into electricity. How many watts do they give?'),
            figure: { svg: figP4, alt: q('Mặt Trời và tấm pin.', 'The Sun and a panel.') },
            answer: 1600, tolerance: 0, unit: q('W', 'W'),
            commonErrors: [
              { value: 8000, feedback: q('Đó là nắng chiếu vào cả tấm. Bao nhiêu phần thành điện?', 'That is all the sunlight on it. What part becomes electricity?') },
              { value: 160, feedback: q('Đó là cho một mét vuông. Tấm pin rộng bao nhiêu?', 'That is for one square metre. How big is the panel?') }
            ],
            wrongFeedback: q('Tính nắng rơi lên cả tấm trước.', 'First find the sunlight on the whole panel.'),
            hint: q('800 × 10, rồi lấy 20%.', '800 × 10, then take 20%.'),
            explain: q('800 × 10 × 20% = 1600 (W), đủ chạy một ấm đun nước loại vừa. Trời mây thì chỉ còn một phần nhỏ.', '800 × 10 × 20% = 1600 (W), enough for a medium kettle. Under cloud just a small part is left.')
          },
          {
            id: 'p10cl2-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp đường đi của năng lượng trong hiệu ứng nhà kính.', 'Put the path of energy in the greenhouse effect in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ánh sáng xuyên qua khí quyển', 'Light passes through the air') },
              { text: q('Mặt đất hấp thụ rồi ấm lên', 'The ground takes it in and warms') },
              { text: q('Mặt đất phát tia hồng ngoại', 'The ground gives off infrared') },
              { text: q('Khí nhà kính bắt lấy tia ấy', 'Greenhouse gases catch that infrared') }
            ],
            wrongFeedback: q('Mặt đất phải làm gì trước khi toả nhiệt?', 'What must the ground do before giving off heat?'),
            hint: q('Sáng, ấm, hồng ngoại, bắt.', 'Light, warm, infrared, catch.'),
            explain: q('Khí nhà kính gần như trong suốt với ánh sáng nhưng lại chắn hồng ngoại. Vào dễ, ra khó là vì thế.', 'These gases are nearly clear to light but block infrared. That is why getting in is easy and out is hard.')
          },
          mc('p10cl2-p6', 'compute',
            q('Công suất tua-bin tỉ lệ với lập phương tốc độ gió. Gió từ 5 m/s mạnh lên 10 m/s thì công suất gấp mấy lần?', 'A turbine’s power goes with the cube of wind speed. When wind rises from 5 m/s to 10 m/s, how many times the power?'),
            [
              [q('8 lần', '8 times'), q('2 × 2 × 2 = 8.', '2 × 2 × 2 = 8.'), true],
              [q('2 lần', '2 times'), q('Đó là tốc độ. Còn lập phương thì sao?', 'That is the speed. What about its cube?')],
              [q('6 lần', '6 times'), q('Lập phương là nhân ba lần hay nhân với 3?', 'Does a cube mean three factors, or times 3?')],
              [q('4 lần', '4 times'), q('Con mới bình phương. Còn thiếu mấy lần nhân?', 'You squared it. How many more factors are needed?')]
            ],
            q('Vì vậy người ta đo gió cả năm rồi mới dựng tua-bin. Gió quá mạnh thì phải hãm cánh lại cho khỏi gãy.', 'So winds are measured for a whole year before building. In very strong wind the blades are braked so they do not break.'),
            { svg: figP6, alt: q('Tua-bin gió và luồng gió.', 'A wind turbine and wind.') })
        ]
      },
      apply: {
        intro: q('Mái tôn nóng như lò, cái chăn không pin, và buổi sáng rét đậm.', 'A roof like an oven, a blanket with no battery, and a freezing morning.'),
        questions: [
          mc('p10cl2-a1', 'real-world',
            q('Nhà con lợp tôn, trưa hè nóng như lò. Muốn mát mà ít tốn điện, nên làm việc gì trước tiên?', 'Your home has a metal roof and is an oven at noon. To keep cool with little electricity, what comes first?'),
            [
              [q('Che nắng và sơn mái màu sáng, cho nhiệt vào ít ngay từ đầu', 'Shade the roof and paint it pale, so less heat gets in at all'), q('Chặn ở lối vào luôn rẻ hơn bơm nhiệt ra.', 'Stopping heat at the door is cheaper than pumping it out.'), true],
              [q('Mua máy lạnh thật lớn, chỉnh xuống 16 độ rồi mở cửa cho thoáng', 'Buy a huge cooler, set it to 16 degrees and open the windows'), q('Mở cửa thì hơi lạnh đi đâu?', 'With windows open, where does the cool air go?')],
              [q('Mở tủ lạnh ra giữa nhà, để hơi lạnh trong tủ làm mát cả phòng', 'Leave the fridge open in the room so its cold air cools us all'), q('Sau lưng tủ lạnh toả ra cái gì?', 'What comes off the back of a fridge?')],
              [q('Sơn mái màu đen, vì màu đen hút hết nắng nên nhà ở dưới mát hơn', 'Paint the roof black, as black soaks up sun and the house stays cool'), q('Nắng hút vào rồi thì biến thành gì?', 'Once soaked up, what does sunlight become?')]
            ],
            q('Làm trên mái phải để thợ, có dây an toàn. Trời quá nóng mà ai đó lú lẫn, nóng ran, ngất: đưa vào bóng mát, làm mát người và gọi 115.', 'Leave roof work to trained people with ropes. In extreme heat, if someone is confused, burning hot or faints: shade, cool them down and call 115.'),
            { svg: figA1, alt: q('Mái nhà dưới nắng.', 'A roof under the Sun.') }),
          mc('p10cl2-a2', 'connect',
            q('Cái chăn không có pin, không tự nóng. Vậy mà đắp vào một lúc là ấm. Giống ý nào trong bài?', 'A blanket has no battery and makes no heat. Yet you are soon warm under it. Which idea here is that like?'),
            [
              [q('Nắng, gió, nước tự đầy lại', 'Sun, wind and water refill'), q('Chăn có tự làm ra năng lượng mới không?', 'Does a blanket bring new energy?')],
              [q('Khói than sinh ra mưa acid', 'Coal smoke makes acid rain'), q('Ở đây có khói hay mưa không?', 'Is there any smoke or rain here?')],
              [q('Gió mạnh gấp đôi, điện gấp tám', 'Double wind, eight times power'), q('Chuyện cái chăn có nói tới tốc độ không?', 'Is a blanket about speed?')],
              [q('Nhiệt đi ra bị giữ bớt', 'Heat leaving is partly held'), q('Nguồn nhiệt là cơ thể; chăn làm nó thoát chậm.', 'The heat is your own; the blanket slows its escape.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chăn giữ ấm nhờ không khí đứng yên trong sợi, còn khí nhà kính thì hấp thụ tia hồng ngoại.', 'The picture breaks at one point: a blanket works by still air in its fibres, while greenhouse gases absorb infrared.'),
            { svg: figA2, alt: q('Một người nằm đắp chăn.', 'A person under a blanket.') }),
          {
            id: 'p10cl2-a3', type: 'open', kind: 'explain',
            prompt: q('Sáng nay rét đậm. Chú con cười: “Lạnh thế này mà cứ kêu Trái Đất nóng lên!” Con trả lời chú thế nào?', 'It is freezing this morning. Your uncle laughs: “So cold, and they still say the Earth is warming!” What do you answer?'),
            figure: { svg: figA3, alt: q('Nhiệt kế chỉ thấp và Trái Đất.', 'A low thermometer and the Earth.') },
            points: [
              q('Một ngày lạnh là thời tiết, không phải khí hậu.', 'One cold day is weather, not climate.'),
              q('Khí hậu là trung bình nhiều năm, khắp nơi.', 'Climate is an average over many years and places.'),
              q('Trung bình tăng thì vẫn có ngày lạnh, chỉ ít hơn.', 'With a rising average cold days still come, just fewer.')
            ],
            model: q('Con nói chú nhìn một buổi sáng ở một chỗ, còn khí hậu là trung bình mấy chục năm của cả Trái Đất. Giống điểm học kì: bị một điểm kém thì trung bình vẫn có thể đang lên. Vẫn có ngày rét, nhưng ngày nóng kỉ lục thì đến nhiều hơn trước.', 'I would say you are looking at one morning in one place, while climate is the average of decades over the whole Earth. It is like school marks: one poor mark, yet the average may be rising. Cold days still come, but record hot ones come more often than before.'),
            explain: q('Các trạm đo khắp nơi cho thấy Trái Đất đã ấm hơn thời trước công nghiệp trên 1 °C.', 'Stations all over the world show that the Earth is more than 1 °C warmer than before industry.')
          }
        ],
        mission: q('Xem hoá đơn điện tháng này của nhà mình: bao nhiêu kWh? Cả nhà cùng chọn một việc để tháng sau bớt đi.', 'Look at this month’s electricity bill: how many kWh? Pick one thing together to use less next month.')
      },
      review: {
        cards: [
          { id: 'p10cl2-r1', front: q('Khí nhà kính bắt tia nào?', 'Which rays do greenhouse gases catch?'), back: q('Tia hồng ngoại từ mặt đất.', 'Infrared from the ground.') },
          { id: 'p10cl2-r2', front: q('Không có khí nhà kính thì sao?', 'With no greenhouse gases?'), back: q('Trái Đất chừng âm 18 °C.', 'The Earth would be near minus 18 °C.') },
          { id: 'p10cl2-r3', front: q('Khi nào mặt đất nóng dần?', 'When does the ground warm up?'), back: q('Khi năng lượng ra ít hơn vào.', 'When less energy leaves than arrives.') },
          { id: 'p10cl2-r4', front: q('Kể ba nguồn tái tạo?', 'Name three renewable sources?'), back: q('Nắng, gió, nước.', 'Sun, wind, water.') },
          { id: 'p10cl2-r5', front: q('Thời tiết khác khí hậu thế nào?', 'How do weather and climate differ?'), back: q('Một ngày so với trung bình nhiều năm.', 'One day against an average of many years.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
