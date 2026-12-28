/* Lesson: c12-photochromic — Kính đổi màu: silver chloride và phản ứng thuận nghịch (Hoá học 12, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-photochromic/lens-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', DK = '#57534e', LT = '#e0f2fe', YE = '#fbbf24';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function specs(x, y, c) { return rect(x, y, 34, 26, c, 9) + rect(x + 44, y, 34, 26, c, 9) + path('M' + (x + 34) + ',' + (y + 10) + ' H' + (x + 44), INK, 3); }
  function sun(x, y) { return ball(x, y, 9, YE) + path('M' + (x - 16) + ',' + y + ' H' + (x - 13) + ' M' + (x + 13) + ',' + y + ' H' + (x + 16) + ' M' + x + ',' + (y - 16) + ' V' + (y - 13) + ' M' + x + ',' + (y + 13) + ' V' + (y + 16), OR, 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(specs(60, 52, LT) + sep(158) + big(279, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figCrystal = centred(rect(60, 38, 60, 54, LT, 12) + [[74, 52], [98, 50], [84, 66], [106, 70], [74, 80], [96, 82]].map(function (d) { return rect(d[0] - 3, d[1] - 3, 6, 6, '#fff', 1, GY, 2); }).join(''), 110);
  var figUv = centred(path('M58,40 L82,58 M74,60 L84,60 L82,50', '#7c3aed', 4) + ball(96, 70, 12, '#86efac') + ball(150, 70, 12, '#cbd5e1') + path('M112,58 Q124,44 138,54 M130,46 L140,56 L128,60', BL, 3), 90);
  var figDark = centred(rect(60, 38, 60, 54, '#a8a29e', 12) + [[76, 54], [82, 58], [77, 61], [102, 60], [108, 64], [103, 67], [84, 80], [90, 78], [87, 84]].map(function (d) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="4" fill="' + INK + '"/>'; }).join(''), 110);

  /* learning part 2 */
  var figCu = centred(ball(76, 66, 13, '#fdba74') + ball(136, 66, 13, '#86efac') + path('M94,56 Q106,44 120,52 M112,44 L122,54 L110,58', BL, 3), 94);
  var figBack = centred(ball(76, 66, 13, '#cbd5e1') + ball(136, 66, 13, '#fdba74') + path('M94,56 Q106,44 120,52 M112,44 L122,54 L110,58', BL, 3), 94);
  var figLoop = centred(rect(58, 52, 30, 26, LT, 8) + rect(132, 52, 30, 26, DK, 8) + path('M94,56 H124 M117,49 L125,56 L117,63 M126,74 H96 M103,67 L95,74 L103,81', INK, 3), 90);

  /* learning part 3 */
  var figPlastic = centred(path('M60,66 L68,52 H84 L92,66 L84,80 H68 Z', '#7c3aed', 4) + path('M102,66 H118 M111,59 L119,66 L111,73', INK, 3) + path('M130,80 L138,66 L130,52 M138,66 H154 L162,52', '#7c3aed', 4), 89);
  var figTemp = centred(rect(68, 36, 12, 44, '#fff', 6) + ball(74, 84, 9, RD) + path('M74,80 V48', RD, 5) + rect(98, 52, 32, 26, '#a8a29e', 9), 102);

  /* questions */
  var figC1 = card(path('M94,40 V88 M78,90 H110 M62,50 H126', INK, 4) + rect(56, 56, 22, 16, LT, 6) + rect(112, 56, 22, 16, DK, 6) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figC2 = card(rect(60, 42, 52, 48, '#fff', 3) + rect(66, 48, 40, 28, DK, 2) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP1 = card(rect(60, 50, 34, 28, LT, 9) + rect(110, 50, 34, 28, DK, 9) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP2 = card(ball(82, 66, 14, '#fdba74') + path('M66,48 L100,84 M100,48 L66,84', RD, 5) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP3 = card(path('M58,44 L62,92 H88 L92,44', INK, 4) + rect(65, 62, 20, 16, DK, 6) + path('M110,44 L114,92 H140 L144,44', INK, 4) + rect(117, 62, 20, 16, DK, 6) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP4 = card(path('M56,54 H78 M56,66 H78 M56,78 H78', YE, 5) + rect(86, 44, 16, 44, '#a8a29e', 6) + path('M110,66 H132', YE, 5) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(84, 64, 25, '#fff') + path('M84,64 V48 M84,64 L96,70', INK, 4) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M56,80 V62 H72 L84,42 H118 L132,62 H146 V80 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(76, 82, 9, '#475569') + ball(126, 82, 9, '#475569') + sun(152, 40) + sep(180) + big(290, 84, '?', RED, 54), 126);
  var figA2 = card(ball(72, 48, 9, '#fcd9b6') + path('M72,60 V84', INK, 5) + ball(136, 48, 9, '#fcd9b6') + path('M136,60 V84', INK, 5) + path('M92,64 L116,58', BL, 6) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA3 = card(ball(86, 64, 24, YE) + ball(96, 56, 22, INK) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figSummary = centred(rect(58, 52, 30, 26, LT, 8) + rect(132, 52, 30, 26, DK, 8) + path('M94,56 H124 M117,49 L125,56 L117,63 M126,74 H96 M103,67 L95,74 L103,81', INK, 3), 90);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-photochromic',
    version: 1,
    minutes: 45,
    summary: q('Tia UV đẩy electron sang Ag⁺, bạc hiện ra và kính sẫm. Hết UV, Cu²⁺ lấy electron lại, kính trong. Không mất gì nên lặp lại được.', 'UV pushes electrons to Ag⁺; silver appears and the lens darkens. Without UV, Cu²⁺ takes them back and it clears. Nothing is lost.'),
    terms: [q('kính đổi màu', 'photochromic lens'), q('silver chloride', 'silver chloride'), q('tia UV', 'ultraviolet light'), q('phản ứng thuận nghịch', 'reversible reaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhìn Thấu', verified: '2026-12-27', title: q('Photochromic là gì? Tròng kính đổi màu hoạt động thế nào?', 'What is photochromic? How the lenses work (Vietnamese)'), url: 'https://www.youtube.com/watch?v=aJLJmov1CVY' },
      { kind: 'video', lang: 'en', source: 'PillByte', verified: '2026-12-27', title: q('Vì sao tròng kính sẫm lại dưới nắng (tiếng Anh)', 'Photochromic glasses: why lenses darken in sunlight'), url: 'https://www.youtube.com/watch?v=WPmUz98iKus' }
    ],
    steps: {
      hook: {
        scenario: q('Cô Mai có cặp kính ra nắng là tự sẫm. Trưa nay ngồi trong xe hơi, nắng chói chang mà kính vẫn trong veo.', 'Ms Mai has glasses that darken by themselves in the sun. At noon today, inside a car in blazing light, they stayed perfectly clear.'),
        prompt: q('Vì sao trong xe kính không sẫm?', 'Why did they not darken in the car?'),
        figure: { svg: figHook, alt: q('Cặp kính trong.', 'A clear pair of glasses.') },
        options: [
          { text: q('Kính bị hỏng', 'They are broken') },
          { text: q('Trong xe mát quá', 'The car is too cool') },
          { text: q('Kính chắn gió đã chặn tia UV', 'The windscreen blocked the UV') }
        ],
        answer: 2,
        reveal: q('Kính chờ tia UV, thứ ánh sáng mắt người không thấy, chứ không chờ độ sáng. Kính chắn gió có lớp nhựa ở giữa nên chặn gần hết tia UV. Cô Mai thấy chói, còn tròng kính thì coi như chưa gặp nắng. Bước xuống xe là nó sẫm ngay.', 'These lenses wait for ultraviolet, light our eyes cannot see, not for brightness. A windscreen has a plastic layer that stops nearly all UV. Ms Mai is dazzled, but to the lens the sun has not come out. Step out of the car and it darkens.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-photochromic/lens-lab',
        tasks: [
          { id: 'c12ph-t1', auto: true, text: q('Mở Kính sẫm hay trong. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Dark or clear. Get 4 cases right on the first guess.') },
          { id: 'c12ph-t2', auto: true, text: q('Mở Ai cho, ai nhận. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who gives, who takes. Get 4 cases right on the first guess.') },
          { id: 'c12ph-t3', auto: false, text: q('Hỏi trong nhà hoặc ở tiệm kính xem có ai có kính đổi màu. Nhờ che nửa tròng bằng giấy rồi đem ra nắng hai phút. Kể rồi đánh dấu.', 'Ask at home or at an optician’s for light-reactive glasses. Have half a lens covered with paper and take it into the sun for two minutes. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hạt bạc hiện ra', 'Silver appears'), items: [
              { svg: figCrystal, alt: q('Tròng kính có các tinh thể nhỏ.', 'A lens with small crystals.'), text: q('Trong tròng thuỷ tinh rải đầy tinh thể **silver chloride** cực nhỏ. Chúng quá nhỏ để cản sáng nên kính **trong**.', 'The glass is sprinkled with tiny crystals of **silver chloride**. They are too small to stop light, so the lens is **clear**.') },
              { svg: figUv, alt: q('Tia UV và electron chuyển từ hạt xanh sang hạt xám.', 'UV and an electron passing from a green to a grey particle.'), text: q('**Tia UV** đánh bật electron khỏi **Cl⁻**. Ion **Ag⁺ nhận** electron, thành nguyên tử bạc **Ag**.', '**UV light** knocks an electron off **Cl⁻**. An **Ag⁺** ion **takes** it and becomes a silver atom, **Ag**.') },
              { svg: figDark, alt: q('Các hạt bạc tụ thành đám.', 'Silver atoms in clusters.'), text: q('Các nguyên tử bạc **tụ thành đám** li ti. Đám bạc nhỏ xíu **hút ánh sáng**, tròng kính sẫm lại.', 'The silver atoms **gather in clusters**. Such tiny clusters **soak up light**, and the lens turns dark.') }
          ] },
          { type: 'check', question: mc('c12ph-c1', 'predict',
            q('Đặt cặp kính đang trong lên cân thật nhạy rồi đem ra nắng. Kính sẫm lại. Số trên cân thay đổi thế nào?', 'You put a clear pair on a very fine balance and carry it into the sun. The lenses darken. What does the reading do?'),
            [
              [q('Tăng lên: màu sẫm là do bụi và hơi nước ngoài trời bám thêm vào mặt kính một lớp mỏng', 'It goes up: the dark colour is a thin coat of dust and moisture from the open air'), q('Lau kính thì màu sẫm có đi theo khăn không?', 'Does the dark come off on a cloth?')],
              [q('Không đổi: các nguyên tử vẫn nằm hết trong tròng', 'It stays put: all the atoms are still inside the lens'), q('Electron đổi chỗ, không có gì ra vào.', 'Electrons moved over; nothing came in or out.'), true],
              [q('Giảm đi một chút', 'It falls slightly'), q('Có khí nào thoát ra từ tròng kính không?', 'Does any gas escape from the lens?')],
              [q('Tăng lên: ánh nắng ngấm vào kính rồi đọng lại ở trong đó thành những hạt màu sẫm', 'It goes up: sunlight soaks into the lens and settles there as dark grains'), q('Ánh sáng có đọng lại thành hạt chất được không?', 'Can light settle into grains of matter?')]
            ],
            q('Nhờ không mất gì ra ngoài, kính mới quay lại trong được như cũ.', 'Since nothing is lost, the lens can go back to being clear.'),
            { svg: figC1, alt: q('Hai tròng kính trên cân.', 'Two lenses on a balance.') }) },
          { type: 'chain', title: q('Đường quay về', 'The way back'), items: [
              { svg: figCu, alt: q('Hạt cam đưa electron cho hạt xanh.', 'An orange particle giving an electron to a green one.'), text: q('Kính có thêm chút **Cu⁺**. Nó đưa electron cho **chlorine** vừa sinh ra, để chlorine **không giành lại** của bạc ngay.', 'The glass also has a little **Cu⁺**. It gives an electron to the new **chlorine**, so chlorine **does not snatch** silver’s straight away.') },
              { svg: figBack, alt: q('Hạt xám đưa electron cho hạt cam.', 'A grey particle giving an electron to an orange one.'), text: q('Hết UV, **Cu²⁺ lấy electron** từ bạc. **Ag thành Ag⁺**, đám bạc tan, kính **trong lại**.', 'Without UV, **Cu²⁺ takes an electron** from silver. **Ag becomes Ag⁺**, the clusters go and the lens **clears**.') },
              { svg: figLoop, alt: q('Mũi tên hai chiều giữa kính trong và kính sẫm.', 'Arrows both ways between clear and dark.'), text: q('Không chất nào **thoát ra ngoài**. Vì vậy kính sẫm rồi trong được **hàng nghìn lần**.', 'Nothing **escapes**. So the lens can darken and clear **thousands of times**.') }
          ] },
          { type: 'check', question: mc('c12ph-c2', 'explain',
            q('Phim chụp ảnh ngày xưa cũng dùng muối bạc. Gặp sáng, bạc hiện ra rồi ở luôn đó. Vì sao phim không trong lại như kính?', 'Old camera film used silver salts too. Light brings out silver, and there it stays. Why does film not clear again as the lens does?'),
            [
              [q('Vì phim được cất trong chỗ tối', 'Because film is stored in the dark'), q('Kính vào chỗ tối thì ra sao?', 'What does the lens do in the dark?')],
              [q('Vì bạc trong phim là loại khác', 'Because it is another silver'), q('Nguyên tử bạc có nhiều loại tính chất khác nhau không?', 'Do silver atoms come with different chemistry?')],
              [q('Vì phim không có Cu²⁺ để lấy lại electron của bạc', 'Because film has no Cu²⁺ to take the electron back from silver'), q('Thiếu bước quay về nên hình ở lại.', 'With no way back, the picture stays.'), true],
              [q('Vì phim mỏng quá nên nguyên tử bạc rơi hết ra ngoài, không còn ở đó để mà trong lại', 'Because film is so thin that the silver atoms all drop out and are not there to change back'), q('Bạc rơi hết thì lấy gì tạo hình?', 'If the silver fell out, what makes the picture?')]
            ],
            q('Phim cần ở lại để giữ kỉ niệm, kính cần quay về để dùng tiếp. Cùng một muối bạc, khác nhau ở chất đi kèm.', 'Film must stay to keep a memory; a lens must go back to be used again. Same silver salt, different partner.'),
            { svg: figC2, alt: q('Tấm ảnh cũ.', 'An old photo.') }) },
          { type: 'chain', title: q('Kính nhựa và cái nóng', 'Plastic lenses and heat'), items: [
              { svg: figPlastic, alt: q('Một vòng phân tử mở ra.', 'A molecular ring opening.'), text: q('Kính đổi màu ngày nay đa số bằng **nhựa**. Trong đó là phân tử hữu cơ: gặp UV thì **vòng mở ra**, có màu.', 'Most light-reactive lenses today are **plastic**. They hold organic molecules whose **ring opens** in UV and shows colour.') },
              { svg: figTemp, alt: q('Nhiệt kế cao bên tròng kính xám nhạt.', 'A high thermometer by a pale grey lens.'), text: q('Trời **nóng**, đường quay về **nhanh hơn**. Kính vừa sẫm đã nhạt bớt, nên trưa hè **ít sẫm** hơn ngày lạnh.', 'In **heat** the way back is **faster**, so at summer noon the lens is **less dark** than on a cold day.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ từng bước cho dễ theo. Trong kính thật, hai chiều đi và về chạy cùng lúc; UV mạnh hay yếu quyết định bên nào thắng.', 'Steps are drawn one by one. In a real lens both directions run together, and the strength of UV decides which side wins.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: electron đang ở đâu, và ai sẽ lấy nó lại?', 'Ask: where is the electron now, and who will take it back?') },
        keyPoints: [
          { svg: figUv, alt: q('Electron đổi chỗ.', 'An electron moving.'), text: q('Tia UV đẩy electron sang Ag⁺, bạc hiện ra.', 'UV pushes electrons to Ag⁺ and silver appears.') },
          { svg: figBack, alt: q('Electron quay về.', 'The electron going back.'), text: q('Hết UV, Cu²⁺ lấy electron lại, kính trong.', 'Without UV, Cu²⁺ takes electrons back; the lens clears.') },
          { svg: figTemp, alt: q('Nhiệt kế và kính.', 'A thermometer and a lens.'), text: q('Càng nóng, đường quay về càng nhanh.', 'The hotter it is, the faster the way back.') }
        ],
        links: [
          { lesson: 'c12-complex', note: q('Con đã gặp AgCl tan trong ammonia. Ở đây chính muối ấy nằm trong mắt kính.', 'You met AgCl dissolving in ammonia. Here the same salt sits inside a lens.') },
          { lesson: 'c12-transition', note: q('Con đã biết đồng có hai mức Cu⁺ và Cu²⁺. Đổi qua lại giữa hai mức là việc nó làm ở đây.', 'You know copper comes as Cu⁺ and Cu²⁺. Switching between them is its job here.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ph-p1', 'find-error',
            q('Bạn nói: “Kính càng sẫm thì càng chặn được nhiều tia UV.” Nhầm ở đâu?', 'A friend says, “The darker the glasses, the more UV they block.” Where is the slip?'),
            [
              [q('Kính sẫm không cản được chút ánh sáng nào cả, nó chỉ làm cho mắt mình tưởng là tối đi', 'Dark glasses stop no light at all; they just trick your eyes into thinking it is dim'), q('Chụp hình qua kính sẫm thì ảnh có tối không?', 'Is a photo taken through them darker?')],
              [q('Không nhầm, cứ chọn cái sẫm nhất là được', 'No slip: just pick the darkest'), q('Mắt có nhìn thấy tia UV để so không?', 'Can your eye see UV to compare?')],
              [q('Tia UV không hại mắt', 'UV does not harm eyes'), q('Vì sao thợ hàn phải đeo mặt nạ?', 'Why do welders wear masks?')],
              [q('Độ sẫm và khả năng chặn UV là hai chuyện riêng', 'Darkness and blocking UV are two separate things'), q('Kính trong đạt chuẩn vẫn chặn được UV.', 'A clear lens of the right standard still blocks UV.'), true]
            ],
            q('Kính sẫm mà không chặn UV còn dở hơn: trong bóng tối con ngươi mở to, UV vào nhiều thêm. Hãy tìm chữ UV400.', 'Dark lenses that let UV in are worse: pupils open wide in the dimness and more UV enters. Look for the mark UV400.'),
            { svg: figP1, alt: q('Một tròng trong, một tròng sẫm.', 'One clear lens, one dark.') }),
          mc('c12ph-p2', 'what-if',
            q('Nhà máy quên cho đồng vào mẻ thuỷ tinh, chỉ có silver chloride. Kính ấy ra nắng rồi vào nhà sẽ thế nào?', 'The factory leaves copper out of a batch of glass; there is just silver chloride. What will those glasses do in the sun and then indoors?'),
            [
              [q('Sẫm rồi trong y như cũ', 'Darken and clear as usual'), q('Vậy người ta cho đồng vào để làm gì?', 'Then why add copper at all?')],
              [q('Kính sẽ có màu xanh', 'They turn blue'), q('Màu xanh cần có gì?', 'What would a blue colour need?')],
              [q('Hoạt động kém hẳn: khó sẫm đậm và chậm trong lại', 'They work badly: hardly go deep, and clear slowly'), q('Thiếu người giữ chlorine lại và đưa bạc về.', 'Nothing to hold chlorine off or bring silver back.'), true],
              [q('Vỡ ra ngay khi gặp nắng, vì thuỷ tinh cần có đồng làm khung thì mới cứng được', 'They shatter in the sun, because glass needs copper as a frame to be hard'), q('Kính cửa sổ có đồng trong đó không?', 'Is there copper in window glass?')]
            ],
            q('Lượng đồng chỉ một chút xíu. Rất nhiều vật liệu hay ho như vậy: chất thêm vào ít nhất lại quyết định.', 'There is just a trace of copper. Many clever materials are like this: the smallest ingredient decides.'),
            { svg: figP2, alt: q('Hạt đồng bị gạch bỏ.', 'A copper particle crossed out.') }),
          mc('c12ph-p3', 'explain',
            q('Trong phòng tối, hai tròng kính đang sẫm được thả vào hai ly: một ly nước ấm, một ly nước đá. Tròng nào trong lại trước?', 'In a dark room two darkened lenses go into two glasses: one of warm water, one of iced water. Which clears first?'),
            [
              [q('Tròng trong nước đá, vì lạnh làm màu sẫm co lại', 'The iced one, because cold shrinks the dark colour'), q('Màu có co lại được không?', 'Can a colour shrink?')],
              [q('Tròng trong nước ấm, vì phản ứng quay về chạy nhanh hơn', 'The warm one, because the return reaction runs faster'), q('Càng ấm các hạt càng dễ đổi chỗ electron.', 'Warmer particles pass electrons more easily.'), true],
              [q('Cùng lúc', 'Both together'), q('Nhiệt độ có ảnh hưởng tới tốc độ phản ứng không?', 'Does temperature affect how fast reactions go?')],
              [q('Không tròng nào, vì nước đã chặn hết ánh sáng và không khí nên phản ứng nào cũng ngừng', 'Neither, because water keeps out light and air, so every reaction comes to a stop'), q('Quay về có cần ánh sáng hay không khí không?', 'Does going back need light or air?')]
            ],
            q('Đừng làm thí nghiệm này với nước nóng: lớp phủ trên tròng kính có thể nứt.', 'Do not try this with hot water: the coating on the lens may crack.'),
            { svg: figP3, alt: q('Hai ly nước, mỗi ly một tròng kính.', 'Two glasses of water, a lens in each.') }),
          {
            id: 'c12ph-p4', type: 'numeric', kind: 'compute',
            prompt: q('Khi trong, kính cho 90% ánh sáng đi qua. Khi sẫm hẳn chỉ còn 15%. Ánh sáng tới mắt giảm mấy lần?', 'When clear, a lens lets 90% of light through. Fully dark, just 15%. By what factor does the light reaching your eye fall?'),
            figure: { svg: figP4, alt: q('Ánh sáng qua tròng kính.', 'Light through a lens.') },
            answer: 6, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 75, feedback: q('Đó là hiệu hai số. Đề hỏi giảm mấy lần.', 'That is the difference. The question asks for a factor.') },
              { value: 105, feedback: q('Con cộng lại. So hai số thì làm phép gì?', 'You added them. How do you compare two numbers?') }
            ],
            wrongFeedback: q('Lấy lượng sáng lúc trong so với lúc sẫm.', 'Compare the light when clear with the light when dark.'),
            hint: q('Chia 90 cho 15.', 'Divide 90 by 15.'),
            explain: q('90 : 15 = 6. Mắt con quen rất nhanh nên chỉ thấy “dịu đi”, không thấy tối gấp ngần ấy lần.', '90 ÷ 15 = 6. Your eyes adapt so fast that it just feels gentler, not that many times darker.')
          },
          {
            id: 'c12ph-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc bước ra nắng tới lúc kính sẫm. Xếp thứ tự.', 'From stepping into the sun to a dark lens. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tia UV chiếu tới tinh thể', 'UV light reaches the crystal') },
              { text: q('Cl⁻ mất một electron', 'Cl⁻ loses an electron') },
              { text: q('Ag⁺ nhận electron, thành Ag', 'Ag⁺ gains the electron and becomes Ag') },
              { text: q('Các nguyên tử Ag tụ lại, hút ánh sáng', 'Ag atoms gather and soak up light') }
            ],
            wrongFeedback: q('Phải có ai cho electron trước đã.', 'Somebody has to give the electron first.'),
            hint: q('Chiếu, mất, nhận, tụ.', 'Shine, lose, gain, gather.'),
            explain: q('Lúc quay về thì ngược lại: đám bạc tan ra, mỗi nguyên tử trả một electron cho Cu²⁺.', 'Going back is the reverse: the clusters break up and each atom hands an electron to Cu²⁺.')
          },
          mc('c12ph-p6', 'compute',
            q('Kính cần 45 giây để sẫm và 3 phút để trong lại. Một ngày con ra nắng rồi vào nhà 8 lượt. Tổng cộng bao nhiêu phút kính đang đổi màu dở dang?', 'Lenses need 45 seconds to darken and 3 minutes to clear. In a day you go out and come back in 8 times. For how many minutes in all are they part-way through changing?'),
            [
              [q('30 phút', '30 minutes'), q('Mỗi lượt 225 giây.', '225 seconds each time.'), true],
              [q('24 phút', '24 minutes'), q('Con mới tính lúc trong lại.', 'That counts just the clearing.')],
              [q('6 phút', '6 minutes'), q('Con mới tính lúc sẫm lại.', 'That counts just the darkening.')],
              [q('384 phút', '384 minutes'), q('Xem lại giây và phút.', 'Check seconds and minutes.')]
            ],
            q('Sẫm nhanh, trong chậm: ánh nắng đẩy mạnh một chiều, chiều về phải tự đi. Vào nhà nhớ chờ mắt nhìn rõ rồi hãy xuống cầu thang.', 'Fast to darken, slow to clear: sunlight pushes one way, while the way back is on its own. Coming indoors, wait until you see well before taking the stairs.'),
            { svg: figP6, alt: q('Cái đồng hồ.', 'A clock.') })
        ]
      },
      apply: {
        intro: q('Người lái xe bị chói, cây bút mượn rồi trả, và một ngày nhật thực.', 'A dazzled driver, a borrowed pen, and an eclipse day.'),
        questions: [
          mc('c12ph-a1', 'real-world',
            q('Người nhà con lái xe buổi trưa, đeo kính đổi màu mà vẫn chói. Con góp ý thế nào?', 'Someone in your family drives at noon in light-reactive glasses and still squints. What do you suggest?'),
            [
              [q('Để sẵn trong xe một cặp kính râm thường, có chặn UV', 'Keep an ordinary pair of UV-blocking sunglasses in the car'), q('Kính râm thường sẫm sẵn, không cần chờ gì.', 'Ordinary sunglasses are dark already.'), true],
              [q('Mở cửa kính bên cạnh rồi nghiêng đầu ra ngoài cho nắng chiếu vào mắt kính lúc đang lái', 'Open the side window and lean out so that the sun can hit the lenses while driving'), q('Lái xe mà nghiêng đầu ra ngoài thì sao?', 'What of leaning out while driving?')],
              [q('Nhắm bớt một mắt', 'Shut one eye'), q('Một mắt có ước lượng khoảng cách tốt không?', 'Does one eye judge distance well?')],
              [q('Lau kính cho sạch', 'Wipe the lenses'), q('Kính sạch có làm bớt nắng không?', 'Does a clean lens cut the sun?')]
            ],
            q('Một số loại mới phản ứng cả với ánh sáng thấy được nên trong xe cũng sẫm phần nào. Trước khi mua, hỏi kĩ người bán.', 'Some newer kinds also react to visible light, so they darken a little in cars. Ask the shop before buying.'),
            { svg: figA1, alt: q('Xe hơi dưới nắng.', 'A car in the sun.') }),
          mc('c12ph-a2', 'connect',
            q('Giờ vẽ, Nam đưa cây bút xanh cho Lan mượn. Chuông reo, bút trở về hộp của Nam. Hôm sau lại vậy. Giống điều gì trong bài?', 'In art class Nam lends Lan a blue pen. When the bell rings it goes back to Nam’s box. Next day, the same again. What in the lesson is this like?'),
            [
              [q('Ảnh cũ giữ hình mãi', 'An old photo keeping its picture'), q('Cây bút có ở lại luôn với Lan không?', 'Does the pen stay with Lan for good?')],
              [q('Kính sẫm chặn được UV', 'Dark lenses blocking UV'), q('Trong chuyện này ai chặn ai?', 'Who blocks whom in this story?')],
              [q('Trời ấm thì kính nhạt', 'Lenses paler in warm weather'), q('Ở đây có gì nóng lên không?', 'Does anything get warm here?')],
              [q('Một electron sang với bạc rồi quay về khi hết nắng', 'An electron visits silver and goes home when the sun is gone'), q('Đi rồi về, không mất, nên lặp lại được.', 'Out and back, never lost, so it can repeat.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: Nam tự ý cho mượn. Còn electron thì bị tia UV đánh bật đi.', 'The picture breaks at one point: Nam lends by choice, while the electron is knocked away by UV.'),
            { svg: figA2, alt: q('Hai bạn đưa bút.', 'Two friends passing a pen.') }),
          {
            id: 'c12ph-a3', type: 'open', kind: 'explain',
            prompt: q('Sắp có nhật thực. Bạn con khoe: “Kính tớ gặp nắng tự sẫm, tớ nhìn thẳng Mặt Trời được!” Con nói gì?', 'A solar eclipse is coming. A friend boasts, “My glasses go dark in the sun, so I can look straight at it!” What do you say?'),
            figure: { svg: figA3, alt: q('Mặt Trời bị che một phần.', 'The Sun partly covered.') },
            points: [
              q('Ngăn ngay: không được nhìn Mặt Trời qua kính ấy.', 'Stop them: never look at the Sun through those.'),
              q('Giải thích: kính đó vẫn cho lọt quá nhiều sáng, võng mạc bỏng mà không đau.', 'Explain: such lenses let far too much light in, and a retina burns without pain.'),
              q('Rủ xem bằng kính nhật thực đạt chuẩn, hoặc chiếu bóng.', 'Suggest proper eclipse glasses or a pinhole image.')
            ],
            model: q('Đừng nha, nguy hiểm lắm! Kính đó sẫm hết cỡ vẫn cho cả chục phần trăm ánh sáng lọt qua. Võng mạc bỏng mà không thấy đau, tới lúc biết thì muộn rồi. Trường mình có kính nhật thực đạt chuẩn, tụi mình mượn. Không có thì đục lỗ tấm bìa, coi bóng dưới đất, vui mà an toàn.', 'Please do not, it is dangerous! Even at their darkest those still let in ten percent or more. A retina burns without hurting, and by the time you notice it is too late. Our school has proper eclipse glasses to borrow. If not, make a hole in some card and watch the image on the ground. Fun and safe.'),
            explain: q('Kính nhật thực đạt chuẩn ISO 12312-2 cho lọt ít hơn kính râm hàng nghìn lần. Kính trầy, thủng thì bỏ. Xem bóng thì quay lưng lại Mặt Trời, đừng nhìn qua lỗ. Lỡ nhìn mà thấy đốm mờ thì đi khám mắt ngay.', 'Eclipse glasses to ISO 12312-2 pass thousands of times less light than sunglasses. Throw away scratched or pierced ones. With a pinhole, turn your back to the Sun and never look through the hole. If you have looked and see a blurry spot, get your eyes checked at once.')
          }
        ],
        mission: q('Nếu mượn được kính đổi màu: chụp hình tròng kính trên giấy trắng cứ 15 giây một lần sau khi từ nắng vào nhà, trong ba phút. Xếp ảnh thành dải. Lúc đầu hay lúc sau nó nhạt nhanh hơn?', 'If you can borrow such glasses: photograph a lens on white paper every 15 seconds for three minutes after coming in from the sun. Lay the photos in a strip. Does it fade faster early or late?')
      },
      review: {
        cards: [
          { id: 'c12ph-r1', front: q('Kính đổi màu chờ loại ánh sáng nào?', 'What light does a photochromic lens wait for?'), back: q('Tia UV.', 'Ultraviolet.') },
          { id: 'c12ph-r2', front: q('Chất gì làm kính thuỷ tinh sẫm lại?', 'What makes the glass lens dark?'), back: q('Đám nguyên tử bạc Ag.', 'Clusters of silver atoms, Ag.') },
          { id: 'c12ph-r3', front: q('Ai lấy lại electron của bạc khi hết nắng?', 'What takes the electron back when the sun is gone?'), back: q('Ion Cu²⁺.', 'The Cu²⁺ ion.') },
          { id: 'c12ph-r4', front: q('Vì sao kính đổi màu được nhiều lần?', 'Why can the lens change again and again?'), back: q('Không chất nào thoát ra khỏi tròng.', 'Nothing escapes from the lens.') },
          { id: 'c12ph-r5', front: q('Kính sẫm có chắc chặn được UV không?', 'Do dark glasses always block UV?'), back: q('Không. Phải xem nhãn chặn UV.', 'No. Check the label for UV blocking.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
