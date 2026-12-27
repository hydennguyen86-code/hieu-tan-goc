/* Lesson: p12-binding — Phản ứng hạt nhân, năng lượng liên kết, phân hạch, nhiệt hạch (Vật lí 12, Chương IV, Bài 22). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-binding/balance-lab'].model, D = M.draw;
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
  function lump(x, y, z, a, r) { var s = '', i, u = r || 8; for (i = a - 1; i >= 0; i -= 1) { var d = u * 0.95 * Math.sqrt(i + 0.3), t = i * 2.4, p = Math.floor((i + 1) * z / a) > Math.floor(i * z / a); s += dot(Math.round(10 * (x + d * Math.cos(t))) / 10, Math.round(10 * (y + d * Math.sin(t))) / 10, u, p ? '#ef4444' : '#94a3b8'); } return s; }
  function star(x, y, r) { return dot(x, y, r, '#facc15') + path('M' + x + ',' + (y - r - 18) + ' V' + (y - r - 8) + ' M' + x + ',' + (y + r + 8) + ' V' + (y + r + 18) + ' M' + (x - r - 18) + ',' + y + ' H' + (x - r - 8) + ' M' + (x + r + 8) + ',' + y + ' H' + (x + r + 18), '#f59e0b', 5); }
  function scale(x, y, down) { var k = down * 14; return path('M' + x + ',' + (y - 20) + ' V' + (y + 40) + ' M' + (x - 22) + ',' + (y + 40) + ' H' + (x + 22) + ' M' + (x - 62) + ',' + (y - 20 + k) + ' L' + (x + 62) + ',' + (y - 20 - k), INK, 5); }
  function coal(x, y) { return '<path d="M' + (x - 44) + ',' + (y + 34) + ' L' + (x - 20) + ',' + (y - 10) + ' L' + x + ',' + (y - 30) + ' L' + (x + 24) + ',' + (y - 8) + ' L' + (x + 44) + ',' + (y + 34) + ' Z" fill="#334155" stroke="' + INK + '" stroke-width="3"/>'; }
  function curve() { return path('M30,106 H224 M30,106 V14', INK, 4) + path('M34,100 L42,56 L54,38 Q74,24 100,24 Q160,28 218,42', '#16a34a', 6); }

  var figHook = card(tile(38, 46, 26, 36, '#475569') + path('M96,54 H122 M96,72 H122', INK, 6) + coal(190, 62) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figReact = card(dot(24, 62, 8, '#94a3b8') + go(38, 62, 66, 62, INK) + lump(104, 62, 7, 14, 8) + go(144, 62, 178, 62, INK) + lump(218, 62, 6, 14, 8) + path('M266,62 H290 M278,50 V74', INK, 6) + dot(324, 62, 12, '#ef4444'), 124);
  var figKeep = card(big(66, 50, 'A', RED, 34) + big(126, 50, '=', INK, 34) + big(186, 50, 'A', RED, 34) + big(66, 102, 'Z', BLUE, 34) + big(126, 102, '=', INK, 34) + big(186, 102, 'Z', BLUE, 34) + sep(226) + go(248, 62, 372, 62, INK), 126);
  var figEmc = card(big(112, 76, 'E = m·c²', RED, 40) + sep(226) + big(312, 58, '1 g', INK, 32) + path('M280,84 H344', '#f59e0b', 9), 126);

  /* learning part 2 */
  var figDefect = card([[34, 40, 1], [66, 40, 0], [34, 78, 0], [66, 78, 1]].map(function (p) { return dot(p[0], p[1], 12, p[2] ? '#ef4444' : '#94a3b8'); }).join('') + go(94, 60, 124, 60, INK) + lump(162, 60, 2, 4, 12) + sep(204) + big(302, 74, 'W = Δm·c²', INK, 28), 126);
  var figCurve = card(curve() + dot(100, 24, 8, RED) + sep(242) + lump(312, 62, 26, 56, 6), 124);
  var figTwo = card(lump(28, 62, 1, 2, 9) + go(46, 62, 68, 62, INK) + go(116, 62, 94, 62, INK) + lump(138, 62, 1, 3, 9) + sep(172) + lump(232, 62, 36, 90, 5) + go(290, 48, 324, 30, RED) + go(290, 76, 324, 94, RED) + lump(352, 30, 9, 22, 5) + lump(352, 94, 9, 22, 5), 124);

  /* learning part 3 */
  var figSun = card(star(66, 62, 30) + sep(130) + [[160, 34], [188, 34], [160, 62], [188, 62]].map(function (p) { return dot(p[0], p[1] + 14, 10, '#ef4444'); }).join('') + go(214, 62, 246, 62, INK) + lump(292, 62, 2, 4, 13) + big(350, 74, '+E', RED, 30), 124);
  var figStuff = card(star(60, 62, 26) + go(112, 62, 146, 62, INK) + lump(186, 62, 26, 56, 5) + go(232, 62, 266, 62, INK) + man(320), 124);

  /* questions */
  var figC1 = card(scale(116, 62, 0) + [[40, 22], [62, 22], [40, 2], [62, 2]].map(function (p) { return dot(p[0], p[1] + 10, 8, '#94a3b8'); }).join('') + lump(178, 24, 2, 4, 7) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(go(76, 62, 30, 62, RED) + dot(104, 62, 18, '#ef4444') + path('M94,62 H114 M104,52 V72', '#fff', 5) + dot(156, 62, 18, '#ef4444') + path('M146,62 H166 M156,52 V72', '#fff', 5) + go(184, 62, 230, 62, RED) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(coal(64, 62) + go(118, 62, 154, 62, INK) + path('M170,92 H234', '#94a3b8', 14) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(lump(50, 62, 26, 56, 5) + go(92, 62, 118, 62, INK) + go(168, 62, 142, 62, INK) + lump(210, 62, 26, 56, 5) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(tile(20, 14, 216, 98, '#1e293b') + star(126, 62, 24) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(lump(74, 62, 8, 16, 10) + sep(140) + big(196, 72, '16', RED, 34) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(dot(22, 62, 8, '#94a3b8') + go(36, 62, 58, 62, INK) + lump(104, 62, 36, 90, 5) + go(156, 62, 184, 62, INK) + lump(222, 30, 9, 26, 5) + lump(222, 94, 9, 22, 5) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(star(58, 62, 26) + dot(74, 54, 22, '#1e293b') + kid(190, 40, 1) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card([24, 62, 100, 138].map(function (x) { return kid(x + 6, 40, 0.8); }).join('') + tile(180, 58, 60, 40, '#fef3c7') + '<path d="M170,58 L210,26 L250,58 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M24,96 Q26,46 64,34 Q116,28 124,70 L118,96 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + go(142, 66, 178, 66, INK) + dot(220, 56, 22, '#fde047') + tile(210, 78, 20, 16, '#94a3b8') + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(curve() + dot(100, 24, 8, RED) + sep(242) + big(320, 72, 'E = m·c²', RED, 25), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-binding',
    version: 1,
    minutes: 45,
    summary: q('Ghép hạt nhân nhỏ hay chẻ hạt nhân lớn đều có thể cho năng lượng. Nghe như mâu thuẫn, nhưng một đường cong giải thích được cả hai.', 'Joining small nuclei or splitting large ones can both give energy. It sounds like a contradiction, yet one curve explains the two.'),
    terms: [q('phản ứng hạt nhân', 'nuclear reaction'), q('năng lượng liên kết', 'binding energy'), q('phân hạch và nhiệt hạch', 'fission and fusion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 22: Phản ứng hạt nhân, năng lượng liên kết', 'Grade 12 physics: nuclear reactions (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zFBpC4wdeuY' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Năng lượng liên kết và độ hụt khối (tiếng Anh)', 'Nuclear Binding Energy and Mass Defect'), url: 'https://www.youtube.com/watch?v=eLwraf_A80U' }
    ],
    steps: {
      hook: {
        scenario: q('Trong nhà máy điện hạt nhân, mỗi viên nhiên liệu chỉ to bằng đầu ngón tay, nặng chưa tới 10 gam. Vậy mà một viên cho năng lượng xấp xỉ một tấn than.', 'In a nuclear power station each fuel pellet is as small as a fingertip and weighs under 10 grams. Yet one pellet gives about as much energy as a tonne of coal.'),
        prompt: q('Năng lượng đó từ đâu ra?', 'Where does that energy come from?'),
        figure: { svg: figHook, alt: q('Viên nhiên liệu nhỏ và đống than.', 'A small fuel pellet and a heap of coal.') },
        options: [
          { text: q('Viên đó cháy nóng hơn than', 'It burns hotter than coal') },
          { text: q('Một phần khối lượng mất đi', 'A little of its mass is lost') },
          { text: q('Có điện nạp sẵn bên trong', 'It was charged up beforehand') }
        ],
        answer: 2,
        reveal: q('Trong viên ấy không có gì cháy cả. Hạt nhân uranium vỡ ra, các mảnh cộng lại nhẹ hơn lúc đầu một chút xíu. Phần khối lượng hụt đi trở thành năng lượng theo E = mc². Vì c² là con số khổng lồ, hụt chưa tới một phần nghìn gam mỗi viên đã đủ thay cả tấn than.', 'Nothing burns in that pellet. Uranium nuclei split, and the pieces add up to slightly less than before. The missing mass becomes energy by E = mc². As c² is enormous, losing under a thousandth of a gram per pellet does the work of a tonne of coal.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-binding/balance-lab',
        tasks: [
          { id: 'p12be-t1', auto: true, text: q('Mở Ai bền hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which is tighter. Get 4 cases right on the first guess.') },
          { id: 'p12be-t2', auto: true, text: q('Mở Hạt còn thiếu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The missing particle. Get 4 cases right on the first guess.') },
          { id: 'p12be-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hôm nay con ăn những món gì? Lần theo từng món, năng lượng của nó có bắt đầu từ Mặt Trời không?', 'Answer for yourself, then tick: what did you eat today? Trace each dish back. Did its energy begin in the Sun?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Phản ứng hạt nhân', 'Nuclear reactions'), items: [
              { svg: figReact, alt: q('Neutron vào nitrogen, ra carbon và proton.', 'A neutron enters nitrogen; carbon and a proton come out.'), text: q('**Phản ứng hạt nhân** biến hạt nhân này thành hạt nhân khác. Phản ứng hoá học chỉ đụng tới **electron**.', 'A **nuclear reaction** turns one nucleus into another. Chemical reactions touch just the **electrons**.') },
              { svg: figKeep, alt: q('A bằng A, Z bằng Z ở hai phía.', 'A equals A and Z equals Z on both sides.'), text: q('Hai thứ được giữ nguyên: tổng **số nucleon A** và tổng **điện tích Z**. Dùng chúng để tìm hạt còn thiếu.', 'Two totals never change: **nucleons A** and **charge Z**. Use them to find a missing particle.') },
              { svg: figEmc, alt: q('Công thức E = mc² và một gam.', 'The formula E = mc² and one gram.'), text: q('Khối lượng và năng lượng gắn với nhau: **E = mc²**. Mỗi gam ứng với khoảng **25 triệu kWh**.', 'Mass and energy are tied: **E = mc²**. Each gram stands for about **25 million kWh**.') }
          ] },
          { type: 'check', question: mc('p12be-c1', 'predict',
            q('Con cân hai proton và hai neutron để rời. Rồi ghép chúng thành một hạt nhân helium và cân lại. Lần này cân chỉ bao nhiêu?', 'You weigh two protons and two neutrons while apart. Then you join them into a helium nucleus and weigh again. What does the scale say now?'),
            [
              [q('Đúng bằng, vì vẫn chừng ấy hạt', 'Just equal, as they are the same bits'), q('Lúc ghép lại có thứ gì toả ra không?', 'Is anything given off as they join?')],
              [q('Nhẹ hơn một chút so với lúc rời', 'A little less than when they were apart'), q('Khoảng 0,8 phần trăm khối lượng đã đi ra thành năng lượng.', 'About 0.8 percent of the mass left as energy.'), true],
              [q('Nặng hơn, vì có thêm lực giữ nhau', 'More, as a force now holds them'), q('Lực có phải là một vật có thêm khối lượng không?', 'Is a force an extra thing with mass?')],
              [q('Bằng 0, vì tất cả biến thành ánh sáng', 'Just 0, as it all turned to light'), q('Vậy hạt nhân helium còn lại ở đâu ra?', 'Then where did the helium nucleus come from?')]
            ],
            q('Chuyện này chỉ thấy rõ ở hạt nhân. Khi con ghép Lego, khối lượng thay đổi quá bé, không cân nào đo được.', 'You see this clearly just in nuclei. When you join Lego bricks the change is far too small for any scale.'),
            { svg: figC1, alt: q('Bốn hạt rời và một hạt nhân helium trên cân.', 'Four loose particles and a helium nucleus on a balance.') }) },
          { type: 'chain', title: q('Hạt nhân nào bền', 'Which nuclei hold tight'), items: [
              { svg: figDefect, alt: q('Bốn hạt rời ghép thành helium; công thức.', 'Four loose particles join into helium; a formula.'), text: q('Phần khối lượng hụt đi khi ghép gọi là **độ hụt khối Δm**. **Năng lượng liên kết** là **W = Δm·c²**.', 'The mass lost on joining is the **mass defect Δm**. The **binding energy** is **W = Δm·c²**.') },
              { svg: figCurve, alt: q('Đường cong lên nhanh, đỉnh ở sắt, rồi xuống dần.', 'A curve rising fast, topping at iron, then easing down.'), text: q('Chia cho số nucleon thì biết **độ bền**. Cao nhất là quanh **sắt**, khoảng 8,8 MeV mỗi nucleon.', 'Divide by the nucleons to get **stability**. The top is around **iron**, about 8.8 MeV each.') },
              { svg: figTwo, alt: q('Hai hạt nhỏ ghép lại; hạt lớn vỡ đôi.', 'Two small ones join; a large one splits.'), text: q('Đi về phía sắt là được năng lượng: hạt nhẹ thì **ghép lại (nhiệt hạch)**, hạt nặng thì **vỡ ra (phân hạch)**.', 'Moving towards iron frees energy: light nuclei **join (fusion)**, heavy ones **split (fission)**.') }
          ] },
          { type: 'check', question: mc('p12be-c2', 'explain',
            q('Muốn ghép hai hạt nhân hydrogen, người ta phải nung tới hàng chục triệu độ. Vì sao phải nóng đến vậy?', 'To join two hydrogen nuclei, people must heat them to tens of millions of degrees. Why so hot?'),
            [
              [q('Để chúng chảy ra rồi mới dính vào nhau', 'So that they melt and stick together'), q('Hạt nhân có chảy như sáp không?', 'Do nuclei melt like wax?')],
              [q('Để đốt hết oxygen lẫn ở bên trong', 'To burn off any oxygen that is inside'), q('Phản ứng này có cần hay có dính tới oxygen không?', 'Does this reaction involve oxygen?')],
              [q('Để chúng lao nhanh, thắng lực đẩy điện', 'So their speed beats the electric push'), q('Tới đủ gần thì lực hạt nhân mới kéo được.', 'Close enough, and the nuclear force can grab them.'), true],
              [q('Để chúng to ra và dễ chạm nhau hơn', 'So that they swell and touch more easily'), q('Hạt nhân có nở ra vì nhiệt không?', 'Do nuclei expand with heat?')]
            ],
            q('Không bình nào chịu nổi nhiệt độ đó, nên người ta giữ khối khí nóng lơ lửng bằng từ trường.', 'No container survives that, so the hot gas is held hovering by magnetic fields.'),
            { svg: figC2, alt: q('Hai hạt nhân dương đẩy nhau.', 'Two positive nuclei pushing apart.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figSun, alt: q('Mặt Trời ghép hydrogen thành helium.', 'The Sun joining hydrogen into helium.'), text: q('**Mặt Trời** ghép hydrogen thành helium. Nắng, gió, mưa, lúa gạo đều nhờ năng lượng ấy.', '**The Sun** joins hydrogen into helium. Sunshine, wind, rain and rice all run on that energy.') },
              { svg: figStuff, alt: q('Ngôi sao, hạt nhân sắt, con người.', 'A star, an iron nucleus, a person.'), text: q('Carbon trong tay con, sắt trong máu con được **đúc trong các ngôi sao** từ trước khi có Trái Đất.', 'The carbon in your hand and iron in your blood were **forged in stars** before the Earth existed.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Đường cong ở đây vẽ trơn cho dễ nhìn. Đường thật có vài chỗ nhô lên, ví dụ ở helium-4.', 'The curve is drawn smooth for clarity. The real one has bumps, for example at helium-4.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đường cong độ bền và E = mc².', 'The stability curve and E = mc².') },
        keyPoints: [
          { svg: figKeep, alt: q('A và Z được giữ nguyên.', 'A and Z are kept.'), text: q('Phản ứng hạt nhân giữ nguyên tổng A và tổng Z.', 'Nuclear reactions keep total A and total Z.') },
          { svg: figDefect, alt: q('Hụt khối thành năng lượng.', 'Lost mass becomes energy.'), text: q('Khối lượng hụt đi ứng với năng lượng liên kết.', 'The missing mass corresponds to the binding energy.') },
          { svg: figTwo, alt: q('Ghép nhẹ, chẻ nặng.', 'Join light, split heavy.'), text: q('Nhiệt hạch và phân hạch đều đi về phía sắt bền hơn.', 'Fusion and fission both move towards tighter iron.') }
        ],
        links: [
          { lesson: 'p12-nucleus', note: q('A là số nucleon, Z là số proton.', 'A counts nucleons, Z counts protons.') }
        ]
      },
      practice: {
        questions: [
          mc('p12be-p1', 'find-error',
            q('Bình cân 1 kg than, đốt xong còn 50 g tro. Bình nói: “950 g đã biến thành năng lượng, đúng E = mc².” Bình nhầm chỗ nào?', 'Binh weighs 1 kg of coal and burns it to 50 g of ash. “950 g turned into energy, just as E = mc² says.” Where is the slip?'),
            [
              [q('Cân của Bình chắc bị hỏng rồi', 'The scale was surely broken'), q('Tro nhẹ hơn than có phải chuyện lạ không?', 'Is it strange for ash to weigh less than coal?')],
              [q('Than không có khối lượng khi cháy', 'Coal has no mass while it burns'), q('Đang cháy, đặt lên cân thì cân chỉ mấy?', 'What would a scale show during the burning?')],
              [q('E = mc² chỉ đúng ở trên Mặt Trời', 'E = mc² works on the Sun alone'), q('Định luật vật lí có đổi theo nơi chốn không?', 'Do laws of physics change with place?')],
              [q('Phần đó đã bay đi thành khí', 'That part flew off as a gas'), q('Gom hết khí và oxygen lại mà cân thì gần như không mất gì.', 'Weigh all the gas and oxygen and almost nothing is lost.'), true]
            ],
            q('Nếu 950 g thật sự thành năng lượng, nó đủ cho cả Việt Nam dùng điện khoảng một tháng.', 'If 950 g really became energy, it could power all of Vietnam for about a month.'),
            { svg: figP1, alt: q('Đống than và chút tro còn lại.', 'A heap of coal and the ash left over.') }),
          mc('p12be-p2', 'what-if',
            q('Ghép hydrogen thành helium thì được năng lượng. Nếu cứ ghép tiếp, tới lúc ghép hai hạt nhân sắt thành một hạt nhân lớn thì sao?', 'Joining hydrogen into helium gives energy. Keep going until you join two iron nuclei into one larger nucleus. What then?'),
            [
              [q('Được nhiều năng lượng hơn mọi lần', 'You gain more energy than ever'), q('Sắt đang đứng ở chỗ nào trên đường cong?', 'Where does iron sit on the curve?')],
              [q('Không có gì xảy ra, chúng cứ thế nhập vào', 'Nothing at all, they just merge quietly'), q('Hai hạt nhân 26 proton có đẩy nhau không?', 'Do two nuclei of 26 protons repel?')],
              [q('Phải tốn thêm năng lượng mới ghép được', 'You must put energy in to join them'), q('Sắt đã bền nhất rồi, to hơn thì kém bền đi.', 'Iron is already the tightest; larger ones are looser.'), true],
              [q('Chúng biến ngược lại thành hydrogen', 'They turn right back into hydrogen'), q('Muốn đập vụn hạt nhân bền nhất thì dễ hay khó?', 'Is it easy to smash the tightest nucleus?')]
            ],
            q('Vì vậy ngôi sao lớn khi lõi đã đầy sắt thì hết “nhiên liệu”, sụp xuống rồi nổ tung.', 'That is why a large star whose core fills with iron runs out of “fuel”, collapses and explodes.'),
            { svg: figP2, alt: q('Hai hạt nhân sắt tiến lại gần.', 'Two iron nuclei approaching.') }),
          mc('p12be-p3', 'explain',
            q('Ngoài vũ trụ không có oxygen. Vì sao Mặt Trời vẫn sáng suốt mấy tỉ năm?', 'There is no oxygen in space. Why has the Sun shone for billions of years?'),
            [
              [q('Vì nó mang sẵn oxygen ở trong', 'It carries its own oxygen inside'), q('Đốt hoá học thì Mặt Trời cháy hết sau vài nghìn năm. Có khớp không?', 'Burned chemically, the Sun would last a few thousand years. Does that fit?')],
              [q('Vì nó ghép hạt nhân, không phải cháy', 'It joins nuclei and does not burn'), q('Mỗi lần ghép cho năng lượng gấp hàng triệu lần phản ứng cháy.', 'Each joining gives millions of times what burning does.'), true],
              [q('Vì nó phản chiếu ánh sáng các sao khác', 'It reflects the light of other stars'), q('Sao khác sáng tới Trái Đất nhiều hơn Mặt Trời không?', 'Do other stars light the Earth more than the Sun?')],
              [q('Vì nó còn nóng từ lúc mới sinh ra', 'It is still warm from its birth'), q('Chỉ nguội dần thì có giữ được độ sáng mấy tỉ năm không?', 'Just cooling down, could it stay as bright so long?')]
            ],
            q('Mỗi giây Mặt Trời nhẹ đi khoảng 4 triệu tấn, vậy mà còn đủ dùng chừng 5 tỉ năm nữa.', 'The Sun gets about 4 million tonnes lighter each second, and still has some 5 billion years to go.'),
            { svg: figP3, alt: q('Mặt Trời giữa nền trời đen.', 'The Sun against black space.') }),
          {
            id: 'p12be-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hạt nhân oxygen-16 có năng lượng liên kết khoảng 128 MeV. Tính ra mỗi nucleon là bao nhiêu MeV?', 'An oxygen-16 nucleus has a binding energy of about 128 MeV. How many MeV is that per nucleon?'),
            figure: { svg: figP4, alt: q('Hạt nhân oxygen với số 16.', 'An oxygen nucleus with the number 16.') },
            answer: 8, tolerance: 0, unit: q('MeV', 'MeV'),
            commonErrors: [
              { value: 16, feedback: q('Có phải con chia cho 8 proton? Nucleon gồm những hạt nào?', 'Did you divide by the 8 protons? Which particles are nucleons?') },
              { value: 112, feedback: q('Con lấy hiệu. “Mỗi nucleon” gợi phép tính gì?', 'You subtracted. Which operation does “per nucleon” suggest?') }
            ],
            wrongFeedback: q('Số 16 trong tên đếm những hạt nào?', 'What does the 16 in the name count?'),
            hint: q('Chia đều 128 cho 16.', 'Share 128 equally among 16.'),
            explain: q('128 : 16 = 8 MeV. Khá gần đỉnh của đường cong, nên oxygen rất bền.', '128 : 16 = 8 MeV. That is quite near the top of the curve, so oxygen is very stable.')
          },
          {
            id: 'p12be-p5', type: 'order', kind: 'predict',
            prompt: q('Một neutron bay chậm tới gặp hạt nhân uranium-235. Xếp thứ tự những gì xảy ra.', 'A slow neutron meets a uranium-235 nucleus. Put what happens in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hạt nhân nuốt lấy neutron', 'The nucleus swallows the neutron') },
              { text: q('Nó rung lên, kéo dài như giọt nước', 'It wobbles and stretches like a water drop') },
              { text: q('Nó đứt thành hai mảnh', 'It snaps into two pieces') },
              { text: q('Hai mảnh lao đi, va chạm và làm nóng xung quanh', 'The pieces fly off, collide and heat what is around') }
            ],
            wrongFeedback: q('Trước khi đứt, một giọt nước trông thế nào?', 'What does a water drop look like just before it splits?'),
            hint: q('Nuốt, rung, đứt, văng.', 'Swallow, wobble, snap, fly.'),
            explain: q('Neutron không mang điện nên không bị đẩy. Vì vậy nó chui vào hạt nhân dễ hơn proton nhiều.', 'A neutron has no charge, so it is not pushed away. It slips into a nucleus far more easily than a proton.')
          },
          mc('p12be-p6', 'compute',
            q('Một neutron bắn vào uranium-235, tạo ra barium-141, krypton-92 và vài neutron. Có mấy neutron bay ra?', 'A neutron hits uranium-235, making barium-141, krypton-92 and some neutrons. How many neutrons fly out?'),
            [
              [q('3 neutron', '3 neutrons'), q('235 + 1 = 236, trừ 141 và 92 còn 3.', '235 + 1 = 236; take off 141 and 92 and 3 are left.'), true],
              [q('2 neutron', '2 neutrons'), q('Con đã tính hạt neutron bắn vào chưa?', 'Did you count the neutron that went in?')],
              [q('4 neutron', '4 neutrons'), q('Cộng lại vế sau xem được bao nhiêu nucleon?', 'Add up the right side. How many nucleons?')],
              [q('0 neutron', '0 neutrons'), q('141 + 92 có bằng 236 không?', 'Is 141 + 92 equal to 236?')]
            ],
            q('Ba neutron này có thể làm vỡ ba hạt nhân khác. Đó là khởi đầu của phản ứng dây chuyền.', 'Those three can split three more nuclei. That is how a chain reaction starts.'),
            { svg: figP6, alt: q('Uranium vỡ thành hai mảnh.', 'Uranium splitting into two pieces.') })
        ]
      },
      apply: {
        intro: q('Xem nhật thực, dọn về ở chung, và hòn đá thành điện.', 'Watching an eclipse, moving in together, and a stone for power.'),
        questions: [
          mc('p12be-a1', 'real-world',
            q('Sắp có nhật thực một phần. Con rất muốn xem. Cách nào an toàn cho mắt?', 'A partial solar eclipse is coming and you really want to see it. Which way is safe for your eyes?'),
            [
              [q('Kính nhật thực đạt chuẩn, hoặc chiếu qua lỗ nhỏ', 'Certified eclipse glasses, or a pinhole picture'), q('Võng mạc không biết đau, bỏng rồi mới hay.', 'The retina feels no pain, so you learn of a burn too late.'), true],
              [q('Đeo hai lớp kính râm rồi nhìn thẳng lên trời', 'Wear two pairs of sunglasses and look straight up'), q('Kính râm tối hơn, nhưng có chặn đủ tia hồng ngoại không?', 'Darker, yes. But do they stop enough infrared?')],
              [q('Nhìn bằng mắt thường, mỗi lần chỉ vài giây', 'Look with bare eyes, a few seconds at a time'), q('Kính lúp hội tụ nắng mất mấy giây để cháy giấy?', 'How many seconds does a magnifier need to burn paper?')],
              [q('Nhìn qua ống nhòm cho rõ, rồi nghỉ mắt sau', 'Use binoculars for a clear view, then rest your eyes'), q('Ống nhòm gom ánh sáng nhiều lên hay ít đi?', 'Do binoculars gather more light or less?')]
            ],
            q('Dễ nhất: khoét lỗ kim trên bìa, quay lưng lại Mặt Trời, xem hình lưỡi liềm hiện trên giấy trắng.', 'Easiest: prick a pinhole in card, turn your back to the Sun, and watch the crescent on white paper.'),
            { svg: figA1, alt: q('Mặt Trời bị che một phần và bạn nhỏ.', 'A partly covered Sun and a child.') }),
          mc('p12be-a2', 'connect',
            q('Bốn anh chị ở riêng, mỗi người tốn 2 triệu tiền nhà. Dọn về ở chung, mỗi người chỉ còn tốn 1,5 triệu, dư ra một khoản. Giống điều gì trong bài?', 'Four cousins live apart, each paying 2 million in rent. They move in together, each pays 1.5 million, and some money is freed. What here is like that?'),
            [
              [q('Điện tích được giữ nguyên', 'Total charge stays the same'), q('Ví dụ có thứ gì giữ nguyên hay có thứ gì dư ra?', 'Is something kept here, or something freed?')],
              [q('Neutron chui vào dễ dàng', 'Neutrons slip in easily'), q('Ví dụ có ai bị đẩy ra không?', 'Is anyone being pushed away here?')],
              [q('Uranium to nên dễ vỡ', 'Uranium is big and breakable'), q('Ví dụ là gộp lại hay tách ra?', 'Is it about joining or splitting?')],
              [q('Hạt nhân gộp lại thì toả năng lượng', 'Joining nuclei frees some energy'), q('Mỗi hạt “tốn” ít khối lượng hơn, phần dư toả ra.', 'Each particle “costs” less mass, and the rest is released.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ở chung càng đông càng rẻ, còn hạt nhân vượt quá sắt thì gộp thêm lại lỗ.', 'The picture breaks at one point: more housemates keep saving money, while past iron, joining more costs energy.'),
            { svg: figA2, alt: q('Bốn người dọn về một nhà.', 'Four people moving into one house.') }),
          {
            id: 'p12be-a3', type: 'open', kind: 'explain',
            prompt: q('Em con đọc E = mc² rồi hỏi: “Vậy sao không lấy một hòn đá đổi hết thành điện cho cả nước dùng?” Con trả lời thế nào?', 'Your sibling reads E = mc² and asks: “So why not turn a stone fully into electricity for the whole country?” What do you say?'),
            figure: { svg: figA3, alt: q('Hòn đá, mũi tên và bóng đèn.', 'A stone, an arrow and a lamp.') },
            points: [
              q('Công thức cho biết đổi được bao nhiêu, không chỉ cách đổi.', 'The formula says how much, not how to do it.'),
              q('Phản ứng hạt nhân chỉ đổi dưới 1% khối lượng.', 'Nuclear reactions convert under 1% of the mass.'),
              q('Đá gồm nguyên tố rất bền, gần như không moi được gì.', 'Stone is made of very stable elements with little to give.')
            ],
            model: q('E = mc² chỉ nói một gam ứng với bao nhiêu năng lượng, chứ không chỉ cách lấy ra. Phân hạch hay nhiệt hạch cũng chỉ đổi được chưa tới 1% khối lượng. Đá lại gồm oxygen, silicon, những hạt nhân rất bền, nên không dễ lấy gì ra. Uranium và hydrogen thì khác, chúng còn “dư” nhiều.', 'E = mc² says how much energy a gram stands for, not how to get it out. Even fission and fusion convert under 1% of the mass. Stone is oxygen and silicon, very stable nuclei with little to give. Uranium and hydrogen are different: they still have plenty to spare.'),
            explain: q('Đọc công thức nào cũng nên hỏi thêm: nó nói “bằng bao nhiêu”, hay nói “làm thế nào”?', 'With any formula, ask: does it tell “how much”, or “how to”?')
          }
        ],
        mission: q('Mở vòi nước nhỏ giọt thật chậm rồi quay chậm bằng điện thoại. Giọt nước dài ra thế nào trước khi đứt? Hạt nhân uranium cũng thắt lại như vậy.', 'Let a tap drip very slowly and film it in slow motion. How does the drop stretch before it snaps? A uranium nucleus necks down in the same way.')
      },
      review: {
        cards: [
          { id: 'p12be-r1', front: q('Phản ứng hạt nhân giữ nguyên những gì?', 'What does a nuclear reaction keep the same?'), back: q('Tổng số nucleon và tổng điện tích.', 'Total nucleons and total charge.') },
          { id: 'p12be-r2', front: q('Độ hụt khối là gì?', 'What is the mass defect?'), back: q('Phần khối lượng mất đi khi các nucleon ghép lại.', 'The mass lost when nucleons join.') },
          { id: 'p12be-r3', front: q('Hạt nhân nào bền nhất?', 'Which nuclei are the tightest?'), back: q('Những hạt nhân quanh sắt.', 'Those around iron.') },
          { id: 'p12be-r4', front: q('Nhiệt hạch và phân hạch khác nhau thế nào?', 'How do fusion and fission differ?'), back: q('Một bên ghép hạt nhẹ, một bên chẻ hạt nặng.', 'One joins light nuclei, the other splits heavy ones.') },
          { id: 'p12be-r5', front: q('Mặt Trời sáng nhờ đâu?', 'What makes the Sun shine?'), back: q('Nhờ ghép hydrogen thành helium.', 'Joining hydrogen into helium.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
