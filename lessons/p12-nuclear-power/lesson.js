/* Lesson: p12-nuclear-power — Phản ứng dây chuyền, nhà máy điện hạt nhân, ứng dụng và an toàn (Vật lí 12, Chương IV, Bài 24). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-nuclear-power/reactor-lab'].model, D = M.draw;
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
  function tower(x, y) { return '<path d="M' + (x - 30) + ',' + (y + 46) + ' Q' + (x - 12) + ',' + (y + 6) + ' ' + (x - 20) + ',' + (y - 16) + ' H' + (x + 20) + ' Q' + (x + 12) + ',' + (y + 6) + ' ' + (x + 30) + ',' + (y + 46) + ' Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 8, y - 26, 10, '#f8fafc') + dot(x + 10, y - 34, 12, '#f8fafc'); }
  function reactor(x, y, deep) { return tile(x - 38, y - 26, 76, 72, '#bae6fd') + [-20, 0, 20].map(function (d) { return tile(x + d - 5, y - 2, 10, 42, '#16a34a'); }).join('') + [-10, 10].map(function (d) { return tile(x + d - 3, y - 46, 7, 46 + deep * 40, '#1e293b'); }).join(''); }
  function atom(x, y, r) { return dot(x, y, r || 13, '#16a34a'); }
  function n0(x, y) { return dot(x, y, 6, '#94a3b8'); }
  function turbine(x, y) { return path('M' + (x - 24) + ',' + y + ' H' + (x + 24) + ' M' + (x - 14) + ',' + (y - 14) + ' V' + (y + 14) + ' M' + x + ',' + (y - 22) + ' V' + (y + 22) + ' M' + (x + 14) + ',' + (y - 30) + ' V' + (y + 30), '#475569', 6); }
  function chat(x, y) { return tile(x - 40, y - 34, 80, 54, '#dbeafe') + path('M' + (x - 26) + ',' + (y - 18) + ' H' + (x + 26) + ' M' + (x - 26) + ',' + (y - 2) + ' H' + (x + 10), BLUE, 5) + '<path d="M' + (x - 24) + ',' + (y + 19) + ' L' + (x - 30) + ',' + (y + 38) + ' L' + (x - 4) + ',' + (y + 19) + ' Z" fill="#dbeafe" stroke="' + INK + '" stroke-width="2.5"/>'; }

  var figHook = card(tower(66, 66) + tower(150, 66) + dot(78, 20, 10, '#f8fafc') + sep(214) + big(316, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figChain = card(n0(24, 62) + go(34, 62, 60, 62, INK) + atom(82, 62) + go(100, 54, 146, 28, INK) + go(100, 70, 146, 96, INK) + atom(166, 24) + atom(166, 100) + go(184, 20, 236, 14, INK) + go(184, 30, 236, 42, INK) + go(184, 94, 236, 82, INK) + go(184, 104, 236, 110, INK) + sep(262) + path('M284,100 Q350,96 372,22', RED, 7), 124);
  var figRods = card(reactor(66, 62, 0.9) + sep(132) + reactor(198, 62, 0.1) + sep(264) + path('M282,62 H376', '#16a34a', 8), 124);
  var figPlant = card(reactor(58, 62, 0.4) + go(104, 62, 134, 62, RED) + turbine(172, 62) + go(208, 62, 238, 62, INK) + dot(268, 62, 22, '#fde68a') + path('M272,48 L260,64 H274 L264,78', INK, 4) + go(298, 62, 326, 62, INK) + dot(356, 54, 18, '#fde047') + tile(347, 72, 18, 16, '#94a3b8'), 124);

  /* learning part 2 */
  var figWater = card(reactor(56, 62, 0.4) + sep(110) + tower(168, 62) + sep(222) + path('M242,50 Q258,34 274,50 Q290,66 306,50 Q322,34 338,50 Q354,66 370,50 M242,84 Q258,68 274,84 Q290,100 306,84 Q322,68 338,84 Q354,100 370,84', BLUE, 6), 124);
  var figWaste = card(tile(30, 24, 60, 76, '#facc15') + path('M44,62 H76 M60,46 V78', INK, 6) + go(104, 62, 140, 62, INK) + path('M150,30 H246', '#16a34a', 8) + '<path d="M150,34 H246 V112 H150 Z" fill="#a8a29e"/>' + tile(180, 78, 36, 24, '#facc15') + sep(264) + path('M290,24 H370 M290,100 H370 M298,24 Q300,50 330,62 Q360,74 362,100 M362,24 Q360,50 330,62 Q300,74 298,100', INK, 5), 124);
  var figCo2 = card(path('M40,106 V66 H64 V84 L88,66 V84 L112,66 V106 Z', INK, 4) + dot(52, 48, 9, '#64748b') + dot(66, 34, 12, '#64748b') + dot(88, 24, 13, '#64748b') + sep(142) + tower(200, 62) + sep(256) + path('M280,96 V24 M280,96 H374', INK, 4) + tile(296, 30, 24, 66, '#64748b') + tile(338, 90, 24, 6, '#16a34a'), 124);

  /* learning part 3 */
  var figFarm = card(path('M34,104 V54 M66,104 V40 M98,104 V60', '#16a34a', 6) + [[34, 46], [66, 32], [98, 52]].map(function (p) { return dot(p[0], p[1], 11, '#facc15'); }).join('') + sep(134) + tile(152, 62, 84, 20, '#94a3b8') + path('M190,60 L202,72 L192,84', RED, 5) + sep(256) + tile(276, 24, 96, 74, '#1e293b') + path('M290,62 H316 L324,42 L334,82 L342,62 H358', '#4ade80', 5), 124);
  var figSafe = card(man(48) + tile(38, 58, 20, 26, '#facc15') + sep(88) + [[136, 62, 34], [136, 62, 20]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="none" stroke="#475569" stroke-width="6"/>'; }).join('') + dot(136, 62, 8, '#16a34a') + sep(182) + big(290, 74, '20 mSv', INK, 38), 126);

  /* questions */
  var figC1 = card(reactor(64, 62, 0.1) + go(114, 62, 146, 62, INK) + reactor(198, 62, 0.9) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card([[30, 34], [52, 34], [74, 34], [96, 34], [30, 56], [52, 56], [96, 56], [30, 78], [52, 78], [74, 78], [96, 78]].map(function (p) { return dot(p[0], p[1], 9, '#cbd5e1'); }).join('') + dot(74, 56, 9, '#16a34a') + sep(126) + [[150, 34], [172, 34], [194, 34], [216, 34], [150, 56], [172, 56], [194, 56], [216, 56], [150, 78], [172, 78], [194, 78], [216, 78]].map(function (p) { return dot(p[0], p[1], 9, '#16a34a'); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(tower(56, 62) + sep(104) + dot(140, 62, 18, '#86efac') + path('M130,62 L138,70 L152,54', INK, 5) + sep(180) + tile(202, 34, 44, 60, '#facc15') + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(reactor(64, 62, 0.9) + go(178, 74, 118, 74, BLUE) + path('M136,54 L164,94 M164,54 L136,94', RED, 7) + tile(186, 54, 50, 40, '#cbd5e1') + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(tower(60, 60) + path('M112,58 Q126,44 140,58 Q154,72 168,58 Q182,44 196,58 Q210,72 224,58 M112,88 Q126,74 140,88 Q154,102 168,88 Q182,74 196,88 Q210,102 224,88', BLUE, 6) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(tower(56, 62) + sep(100) + dot(136, 62, 26, '#fff') + path('M136,62 V46 M136,62 H148', INK, 5) + big(216, 72, '24 h', INK, 26) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(atom(28, 62) + go(46, 62, 74, 62, INK) + atom(94, 40) + atom(94, 84) + go(114, 62, 142, 62, INK) + [18, 48, 78, 108].map(function (y) { return atom(166, y - 1, 11); }).join('') + go(186, 62, 246, 62, INK) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(chat(72, 62) + sep(130) + tile(172, 34, 40, 64, '#7c2d12') + tile(180, 18, 24, 16, '#f8fafc') + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(pot(76, 62) + fire(76, 112, 0.7) + sep(160) + path('M178,82 Q188,66 198,82 Q208,98 218,82 Q228,66 238,82', '#94a3b8', 6) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(man(52) + kid(116, 40, 1) + sep(150) + tower(202, 62) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(reactor(58, 62, 0.4) + go(104, 62, 140, 62, RED) + turbine(180, 62) + go(218, 62, 256, 62, INK) + dot(300, 54, 20, '#fde047') + tile(290, 74, 20, 16, '#94a3b8'), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-nuclear-power',
    version: 1,
    minutes: 45,
    summary: q('Một lò hạt nhân, nói cho gọn, là cái ấm đun nước chạy bằng uranium. Cái khó là giữ cho nó không sôi trào, và lo phần bã còn lại.', 'A nuclear reactor, in short, is a kettle that runs on uranium. The hard part is keeping it from boiling over, and caring for what is left.'),
    terms: [q('phản ứng dây chuyền', 'chain reaction'), q('thanh điều khiển', 'control rod'), q('chất thải phóng xạ', 'radioactive waste')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 24: Công nghiệp hạt nhân', 'Grade 12 physics: the nuclear industry (Vietnamese)'), url: 'https://www.youtube.com/watch?v=gKMYooV9ArY' },
      { kind: 'video', lang: 'en', source: 'Animagraffs', verified: '2026-12-27', title: q('Điện hạt nhân hoạt động thế nào (tiếng Anh)', 'How Nuclear Power Works'), url: 'https://www.youtube.com/watch?v=PRWwXeRIvoI' }
    ],
    steps: {
      hook: {
        scenario: q('Trong phim, nhà máy điện hạt nhân luôn có những tháp thắt eo, cao như toà nhà bốn mươi tầng, cuồn cuộn phun ra cột trắng suốt ngày đêm.', 'In films a nuclear power station always has waisted towers, as tall as a forty-storey block, pouring out white columns day and night.'),
        prompt: q('Cột trắng đó là gì?', 'What is that white column?'),
        figure: { svg: figHook, alt: q('Hai tháp làm mát và cột trắng.', 'Two cooling towers and white columns.') },
        options: [
          { text: q('Khói mang chất phóng xạ', 'Smoke carrying radiation') },
          { text: q('Hơi nước ngưng thành mây', 'Steam turning into cloud') },
          { text: q('Khói do đốt nhiên liệu', 'Smoke from burning fuel') }
        ],
        answer: 2,
        reveal: q('Đó là những giọt nước nhỏ li ti, giống đám mây trên miệng ấm. Nước này chỉ dùng để làm nguội, đi trong đường ống riêng, không chạm vào nhiên liệu. Nhiều nhà máy than cũng có loại tháp y như vậy. Trong lò không có gì cháy nên cũng không có khói.', 'It is tiny water drops, like the cloud at a kettle’s spout. That water is just for cooling and runs in its own pipes, never touching the fuel. Many coal plants have the very same towers. Nothing burns in the reactor, so there is no smoke.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-nuclear-power/reactor-lab',
        tasks: [
          { id: 'p12np-t1', auto: true, text: q('Mở Lượt sau bao nhiêu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many next. Get 4 cases right on the first guess.') },
          { id: 'p12np-t2', auto: true, text: q('Mở Liều cỡ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How large a dose. Get 4 cases right on the first guess.') },
          { id: 'p12np-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong một năm qua con chụp X-quang hay CT mấy lần? Lần nào bác sĩ cũng giải thích vì sao cần chứ?', 'Answer for yourself, then tick: how many X-rays or CT scans did you have this past year? Did the doctor explain why each time?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên trong nhà máy', 'Inside the plant'), items: [
              { svg: figChain, alt: q('Một neutron làm vỡ một hạt nhân, rồi lan rộng.', 'One neutron splits a nucleus, and it spreads.'), text: q('Mỗi lần vỡ, uranium bắn ra 2 tới 3 neutron, chúng lại làm vỡ hạt nhân khác: **phản ứng dây chuyền**.', 'Each split throws out 2 to 3 neutrons, which split more nuclei: a **chain reaction**.') },
              { svg: figRods, alt: q('Thanh hạ sâu, thanh kéo lên, công suất đều.', 'Rods deep, rods raised, steady power.'), text: q('**Thanh điều khiển** hút bớt neutron. Hạ xuống thì chậm lại, nâng lên thì mạnh hơn, giữ cho lò **chạy đều**.', '**Control rods** soak up neutrons. Lower them to slow down, raise them to speed up, and keep it **steady**.') },
              { svg: figPlant, alt: q('Lò, tua bin, máy phát, bóng đèn.', 'Reactor, turbine, generator, lamp.'), text: q('Nhiệt phân hạch **đun nước thành hơi**, hơi quay **tua bin**, tua bin quay **máy phát điện**.', 'Fission heat **boils water to steam**, steam spins a **turbine**, the turbine drives a **generator**.') }
          ] },
          { type: 'check', question: mc('p12np-c1', 'predict',
            q('Người vận hành thả hết các thanh điều khiển xuống lò. Phân hạch dừng trong vài giây. Nhiên liệu trong lò lúc đó thế nào?', 'Operators drop all control rods into the reactor. Fission stops within seconds. What about the fuel at that point?'),
            [
              [q('Nguội ngay như bếp ga vừa tắt', 'Cool at once, like a gas ring turned off'), q('Các mảnh vỡ trong lò có còn phóng xạ không?', 'Are the fragments in there still radioactive?')],
              [q('Vẫn toả nhiệt thêm nhiều ngày', 'It gives off heat for many days more'), q('Mảnh vỡ tiếp tục phân rã, không thanh nào tắt được.', 'Fragments keep on decaying, and no rod can stop that.'), true],
              [q('Nổ tung vì bị dừng quá đột ngột', 'It blows up from the sudden stop'), q('Hết neutron thì phản ứng lấy gì để tăng?', 'With neutrons gone, what could make it grow?')],
              [q('Đông thành đá vì nước rất lạnh', 'It freezes, as the water is so cold'), q('Nước trong lò đang ở khoảng 300 °C mà?', 'Is the water in there not at about 300 °C?')]
            ],
            q('Ngay sau khi tắt, lò còn khoảng 6 phần trăm công suất nhiệt. Vì vậy máy bơm làm mát không được phép ngừng.', 'Just after shutdown a reactor still makes about 6 percent of its heat. So cooling pumps must never stop.'),
            { svg: figC1, alt: q('Thanh điều khiển nâng lên, rồi hạ xuống.', 'Control rods up, then down.') }) },
          { type: 'chain', title: q('Được và mất', 'Gains and costs'), items: [
              { svg: figWater, alt: q('Lò, tháp làm mát, dòng nước.', 'A reactor, a cooling tower, water.'), text: q('Lò cần **làm mát liên tục**, kể cả khi đã tắt. Fukushima hỏng nặng vì **mất nước làm mát**.', 'A reactor needs **constant cooling**, even when off. Fukushima failed badly because it **lost its cooling water**.') },
              { svg: figWaste, alt: q('Thùng bã, chôn sâu, đồng hồ cát.', 'A waste cask, deep burial, an hourglass.'), text: q('**Bã nhiên liệu** phải ngâm nước nhiều năm, rồi cất trong thùng dày hoặc chôn sâu, vì phóng xạ còn **rất lâu**.', '**Spent fuel** sits in water for years, then in thick casks or deep underground, as it stays radioactive **very long**.') },
              { svg: figCo2, alt: q('Nhà máy khói đen, tháp hạt nhân, hai cột so sánh.', 'A smoky plant, a nuclear tower, two bars.'), text: q('Đổi lại, khi chạy nó gần như **không thải CO₂**, và cho điện **cả ngày lẫn đêm**, trời không gió vẫn có.', 'In return it gives off **almost no CO₂** while running, and power **day and night**, wind or no wind.') }
          ] },
          { type: 'check', question: mc('p12np-c2', 'explain',
            q('Vì sao lò phản ứng của nhà máy điện không thể nổ kiểu bom nguyên tử?', 'Why can a power station’s reactor not explode in the way an atomic bomb does?'),
            [
              [q('Vì lò được xây ở xa thành phố', 'Because reactors sit far from cities'), q('Khoảng cách có đổi được phản ứng bên trong lò không?', 'Does distance change what happens inside?')],
              [q('Vì trong lò không hề có uranium', 'There is no uranium in a reactor'), q('Vậy viên nhiên liệu làm bằng gì?', 'Then what are fuel pellets made of?')],
              [q('Vì loại dễ vỡ chỉ chiếm vài phần trăm', 'The kind that splits is too diluted'), q('Uranium-235 trong nhiên liệu khoảng 3 tới 5%, bom cần khoảng 90%.', 'Fuel has about 3 to 5% uranium-235; a bomb needs about 90%.'), true],
              [q('Vì người ta luôn trông coi ngày đêm', 'People keep watch by day and night'), q('Trông coi là cần, nhưng cái gì ngăn được về mặt vật lí?', 'Watching matters, but what prevents it physically?')]
            ],
            q('Nhưng lò vẫn có thể hỏng nặng: nổ hơi nước, nổ khí hydrogen, cháy. Chernobyl và Fukushima là những vụ như vậy.', 'Yet a reactor can still fail badly: steam blasts, hydrogen blasts, fire. Chernobyl and Fukushima were such cases.'),
            { svg: figC2, alt: q('Nhiên liệu loãng và chất đậm đặc.', 'Diluted fuel and concentrated material.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFarm, alt: q('Bông lúa, ống có vết nứt, màn hình theo dõi.', 'Crops, a cracked pipe, a monitor.'), text: q('Nhờ tia phóng xạ, người ta tạo **giống lúa mới**, soi **vết nứt đường ống**, theo dõi **tim và tuyến giáp**.', 'With radiation people breed **new rice**, find **cracks in pipes**, and check **hearts and thyroids**.') },
              { svg: figSafe, alt: q('Người làm việc, nhiều lớp che chắn, giới hạn liều.', 'A worker, layers of shielding, a dose limit.'), text: q('Người làm nghề này đeo **máy đo liều**, giới hạn trung bình **20 mSv mỗi năm**. Dân thường là **1 mSv**.', 'Workers wear a **dose meter**, with a limit averaging **20 mSv a year**. For the public it is **1 mSv**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ mô tả lò nước áp lực, loại phổ biến nhất. Có nhiều loại lò khác, làm mát bằng nước sôi, khí hay kim loại lỏng.', 'This describes the pressurised water reactor, the most common kind. Others use boiling water, gas or liquid metal.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Từ lò tới tua bin tới bóng đèn.', 'From reactor to turbine to lamp.') },
        keyPoints: [
          { svg: figRods, alt: q('Giữ đều bằng thanh điều khiển.', 'Kept steady by rods.'), text: q('Lò chạy đều khi mỗi phân hạch gây ra đúng một phân hạch nữa.', 'A reactor is steady when each fission causes exactly one more.') },
          { svg: figPlant, alt: q('Đun nước, quay tua bin.', 'Boil water, spin a turbine.'), text: q('Nhiệt hạt nhân đun nước thành hơi để phát điện.', 'Nuclear heat boils water into steam to make electricity.') },
          { svg: figWaste, alt: q('Bã phải giữ lâu.', 'Waste needs long care.'), text: q('Ít CO₂, nhưng phải làm mát liên tục và giữ bã rất lâu.', 'Little CO₂, but constant cooling and very long care of waste.') }
        ],
        links: [
          { lesson: 'p12-binding', note: q('Hạt nhân nặng vỡ ra thì toả năng lượng.', 'Heavy nuclei release energy when they split.') },
          { lesson: 'p12-radioactivity', note: q('Phóng xạ giảm dần theo chu kì bán rã.', 'Radioactivity fades by half-lives.') }
        ]
      },
      practice: {
        questions: [
          mc('p12np-p1', 'find-error',
            q('Huy viết: “Điện hạt nhân không thải khói CO₂ khi chạy, vậy là sạch hoàn toàn, chẳng để lại gì.” Huy bỏ sót điều gì?', 'Huy writes: “Nuclear power gives off no CO₂ while running, so it is perfectly clean and leaves nothing.” What is left out?'),
            [
              [q('Nhà máy vẫn đốt than bên trong', 'The plant still burns coal inside'), q('Cái gì trong lò làm nước nóng lên?', 'What heats the water in a reactor?')],
              [q('CO₂ được giấu xuống lòng đất', 'Its CO₂ is hidden underground'), q('Phân hạch có tạo ra CO₂ không?', 'Does fission make CO₂?')],
              [q('Tháp làm mát phun ra khói độc', 'Cooling towers blow poison out'), q('Trong tháp có gì ngoài nước?', 'What is in the tower besides water?')],
              [q('Bã nhiên liệu độc rất lâu', 'Spent fuel is harmful for ages'), q('Ít về khối lượng, nhưng phải canh giữ rất lâu.', 'It is small in amount but needs guarding for a very long time.'), true]
            ],
            q('Nguồn điện nào cũng để lại dấu: than thì khói và tro, thuỷ điện thì ngập rừng, pin mặt trời thì tấm pin cũ.', 'Every source leaves a mark: coal its smoke and ash, dams their flooded forests, solar its worn-out panels.'),
            { svg: figP1, alt: q('Tháp làm mát, dấu tích xanh, thùng bã.', 'A cooling tower, a green tick, a waste cask.') }),
          mc('p12np-p2', 'what-if',
            q('Sóng thần làm ngập máy phát dự phòng. Lò đã tắt phân hạch, nhưng mọi máy bơm nước đều ngừng. Chuyện gì có thể xảy ra?', 'A tsunami floods the back-up generators. Fission has been shut off, but all the water pumps are dead. What could follow?'),
            [
              [q('Không sao cả, vì lò đã tắt rồi', 'No trouble at all, as it is shut off'), q('Mảnh vỡ có ngừng phân rã khi lò tắt không?', 'Do the fragments stop decaying at shutdown?')],
              [q('Lò tự nguội nhờ nước biển ở ngoài', 'Sea water outside cools it by itself'), q('Nước ở ngoài có tới được nhiên liệu khi bơm ngừng không?', 'With pumps dead, can outside water reach the fuel?')],
              [q('Nhiên liệu có thể nóng chảy', 'The fuel overheats and may melt'), q('Nước sôi cạn dần, không còn gì mang nhiệt đi.', 'The water boils away and nothing carries heat off.'), true],
              [q('Phân hạch tự bật trở lại mạnh hơn', 'Fission restarts and runs stronger'), q('Thanh điều khiển vẫn nằm trong lò, chúng làm gì?', 'The rods are still in there. What do they do?')]
            ],
            q('Đó là Fukushima năm 2011. Lò đời mới có bể nước đặt trên cao, tự chảy xuống mà không cần điện.', 'That was Fukushima in 2011. Newer designs hold water up high so that it flows down with no power.'),
            { svg: figP2, alt: q('Máy bơm ngừng, nước không vào lò.', 'A dead pump, no water to the reactor.') }),
          mc('p12np-p3', 'explain',
            q('Nhà máy điện hạt nhân gần như luôn nằm cạnh biển hoặc sông lớn. Vì sao?', 'Nuclear power stations nearly always stand by the sea or a large river. Why?'),
            [
              [q('Để lấy uranium tan trong nước biển', 'To take uranium out of sea water'), q('Nhiên liệu tới nhà máy bằng đường nào?', 'How does fuel reach the plant?')],
              [q('Để lấy nước làm nguội hơi nóng đã dùng', 'To cool the steam after the turbine'), q('Hơi phải ngưng lại thành nước mới bơm về đun tiếp được.', 'Steam must turn back to water before it is pumped round again.'), true],
              [q('Để cá ăn bớt chất thải của nhà máy', 'So that fish can eat up its waste'), q('Cá có làm mất được phóng xạ không?', 'Can fish make radioactivity vanish?')],
              [q('Để che cho khỏi bị nhìn thấy từ xa', 'So that it is hidden from far away'), q('Ở bờ biển thì dễ thấy hay khó thấy hơn?', 'Is a seashore a place to hide?')]
            ],
            q('Nhà máy than, khí cũng cần y như vậy. Khoảng hai phần ba nhiệt sinh ra phải bỏ đi, chỉ một phần ba thành điện.', 'Coal and gas plants need the same. About two thirds of the heat is thrown away; just one third becomes electricity.'),
            { svg: figP3, alt: q('Tháp làm mát cạnh mặt nước.', 'A cooling tower beside water.') }),
          {
            id: 'p12np-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một lò có công suất điện 1000 MW, tức 1 triệu kW, chạy liên tục suốt 24 giờ. Nó làm ra bao nhiêu triệu kWh?', 'A reactor gives 1000 MW of electric power, that is 1 million kW, and runs for 24 hours. How many million kWh does it make?'),
            figure: { svg: figP4, alt: q('Nhà máy điện và đồng hồ 24 giờ.', 'A power station and a 24-hour clock.') },
            answer: 24, tolerance: 0, unit: q('triệu kWh', 'million kWh'),
            commonErrors: [
              { value: 1, feedback: q('Đó là điện làm ra trong một giờ. Còn cả ngày?', 'That is for one hour. And for the whole day?') },
              { value: 24000, feedback: q('Con nhân với MW. Đề hỏi theo triệu kWh, đổi đơn vị chưa?', 'You multiplied MW. The answer is in million kWh; did you convert?') }
            ],
            wrongFeedback: q('kWh là kW nhân với giờ.', 'kWh is kW times hours.'),
            hint: q('1 triệu kW × 24 giờ.', '1 million kW × 24 hours.'),
            explain: q('1 × 24 = 24 triệu kWh, đủ cho khoảng ba triệu gia đình dùng 8 kWh mỗi ngày.', '1 × 24 = 24 million kWh, enough for about three million homes using 8 kWh a day.')
          },
          {
            id: 'p12np-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp thứ tự đường đi của năng lượng, từ hạt nhân tới bóng đèn nhà con.', 'Put the path of the energy in order, from the nucleus to your lamp.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Uranium vỡ, làm nóng nước trong lò', 'Uranium splits and heats water in the reactor') },
              { text: q('Nước nóng đun sôi nước ở vòng thứ hai thành hơi', 'That hot water boils a second loop into steam') },
              { text: q('Hơi thổi quay tua bin', 'The steam spins a turbine') },
              { text: q('Máy phát biến chuyển động thành điện', 'A generator turns the motion into electricity') }
            ],
            wrongFeedback: q('Nước chạm nhiên liệu có nên đi thẳng tới tua bin không?', 'Should water that touched the fuel go straight to the turbine?'),
            hint: q('Nhiệt, hơi, quay, điện.', 'Heat, steam, spin, electricity.'),
            explain: q('Từ bước hơi nước trở đi, nó giống hệt nhà máy than. Khác nhau chỉ ở chỗ lấy nhiệt.', 'From the steam on it is just like a coal plant. The one difference is where the heat comes from.')
          },
          mc('p12np-p6', 'compute',
            q('Không có thanh điều khiển, mỗi lượt số hạt nhân vỡ gấp đôi lượt trước. Lượt đầu có 1 hạt nhân vỡ. Tới lượt thứ 11 có bao nhiêu?', 'With no control rods, each round splits twice as many nuclei as the last. The first round splits 1. How many split in round 11?'),
            [
              [q('1024 hạt', '1024 nuclei'), q('Từ lượt 1 tới lượt 11 là 10 lần gấp đôi: 2¹⁰.', 'Round 1 to round 11 is 10 doublings: 2¹⁰.'), true],
              [q('2048 hạt', '2048 nuclei'), q('Từ lượt 1 tới lượt 11 có mấy lần gấp đôi?', 'How many doublings from round 1 to round 11?')],
              [q('22 hạt', '22 nuclei'), q('Gấp đôi mỗi lượt là nhân 2 một lần hay nhiều lần?', 'Is doubling each round one multiplication or many?')],
              [q('121 hạt', '121 nuclei'), q('Con bình phương 11. Mỗi lượt có nhân 11 không?', 'You squared 11. Is each round times 11?')]
            ],
            q('Mỗi lượt chưa tới một phần nghìn giây. Thêm 70 lượt nữa là con số có hơn 20 chữ số.', 'Each round takes under a thousandth of a second. After 70 more rounds the number has over 20 digits.'),
            { svg: figP6, alt: q('Một, hai, bốn, rồi dấu hỏi.', 'One, two, four, then a question mark.') })
        ]
      },
      apply: {
        intro: q('Tin nhắn hoảng loạn, nồi sữa, và cuộc cãi nhau trước tivi.', 'A panicky message, a pan of milk, and a quarrel over the news.'),
        questions: [
          mc('p12np-a1', 'real-world',
            q('Nhóm chat lan truyền: “Nhà máy hạt nhân nước ngoài rò rỉ, mây phóng xạ sắp tới, uống ngay vài giọt cồn iốt!” Con làm gì?', 'A chat group spreads: “A nuclear plant abroad is leaking, the cloud is coming, drink some iodine tincture now!” What do you do?'),
            [
              [q('Không uống, xem thông báo của cơ quan nhà nước', 'Do not drink it; check what the authorities say'), q('Cồn iốt để sát trùng ngoài da, uống vào thì ngộ độc.', 'Tincture is for skin; swallowed, it is a poison.'), true],
              [q('Uống vài giọt cho chắc, vì iốt vốn có trong muối', 'Drink a few drops to be safe, as salt has iodine'), q('Iốt trong muối và cồn iốt có cùng nồng độ không?', 'Is salt’s iodine as strong as the tincture?')],
              [q('Chuyển tin cho cả lớp trước, kiểm tra lại sau', 'Send it to the whole class first and check later'), q('Nếu tin sai, ai chịu hậu quả?', 'If it is false, who gets hurt?')],
              [q('Mua thật nhiều muối ăn về để dành trong nhà', 'Buy a great deal of table salt to keep at home'), q('Phải ăn bao nhiêu ký muối mới đủ liều? Ăn vậy có sao không?', 'How many kilos of salt would it take? Is that safe?')]
            ],
            q('Khi có sự cố thật, cơ quan y tế phát viên iodide đúng liều và báo lúc nào uống. Trước hết là ở trong nhà, đóng cửa.', 'In a real accident health services hand out iodide tablets and say when to take them. First of all, stay indoors with doors shut.'),
            { svg: figA1, alt: q('Tin nhắn và lọ cồn iốt.', 'A chat message and a bottle of tincture.') }),
          mc('p12np-a2', 'connect',
            q('Đun sữa, con canh lửa: thấy sắp trào thì vặn nhỏ, thấy hết sủi thì vặn lên, giữ cho nồi sủi lăn tăn mãi. Giống điều gì trong bài?', 'Warming milk, you mind the flame: turn it down when it is about to boil over, up when bubbles stop, to keep a gentle simmer. What here is like that?'),
            [
              [q('Bã nhiên liệu chôn sâu', 'Spent fuel buried deep'), q('Trong ví dụ có thứ gì phải cất đi lâu không?', 'Is anything stored away here?')],
              [q('Tua bin quay máy phát', 'A turbine drives a generator'), q('Trong ví dụ có gì quay để làm ra điện không?', 'Does anything spin to make electricity?')],
              [q('Hơi ngưng lại thành nước', 'Steam turns back to water'), q('Con chỉnh lửa để làm gì, làm nguội hay giữ đều?', 'Do you adjust to cool it, or to keep it even?')],
              [q('Nâng hạ thanh hút neutron cho đều', 'Moving rods to keep a steady pace'), q('Chỉnh liên tục để không vọt lên, cũng không tắt.', 'Constant small changes, so it neither soars nor dies.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tắt bếp thì sữa nguội dần, còn lò tắt rồi vẫn tự sinh nhiệt.', 'The picture breaks at one point: with the stove off milk cools, while a reactor goes on making heat.'),
            { svg: figA2, alt: q('Nồi sữa trên bếp lửa.', 'A pan of milk over a flame.') }),
          {
            id: 'p12np-a3', type: 'open', kind: 'explain',
            prompt: q('Xem tin về dự án điện hạt nhân, ông nói: “Nó nổ như bom nguyên tử.” Anh con nói: “An toàn tuyệt đối.” Con nói gì với cả hai?', 'Watching news of a nuclear project, Grandpa says: “It will blow like an atomic bomb.” Your brother says: “It is perfectly safe.” What do you tell them both?'),
            figure: { svg: figA3, alt: q('Hai người và một nhà máy điện hạt nhân.', 'Two people and a nuclear power station.') },
            points: [
              q('Không nổ kiểu bom được, vì nhiên liệu quá loãng.', 'It cannot blow like a bomb; the fuel is too diluted.'),
              q('Nhưng đã có sự cố nặng: Chernobyl, Fukushima.', 'But there were grave accidents: Chernobyl, Fukushima.'),
              q('Ít CO₂, đổi lại phải lo làm mát, bã, giám sát.', 'Little CO₂, but it needs cooling, waste care, oversight.')
            ],
            model: q('Ông ơi, nhiên liệu trong lò chỉ có vài phần trăm uranium-235 nên không nổ như bom được. Nhưng anh nói tuyệt đối an toàn cũng chưa đúng: Chernobyl và Fukushima đã hỏng nặng, dân phải bỏ nhà đi. Nó ít thải CO₂, đổi lại phải làm mát liên tục, giữ bã rất lâu và giám sát nghiêm.', 'Grandpa, reactor fuel has just a few percent uranium-235, so it cannot blow like a bomb. But “perfectly safe” is not right either: Chernobyl and Fukushima failed badly and people had to leave home. It gives little CO₂, but needs constant cooling, very long care of waste and strict oversight.'),
            explain: q('Gặp chuyện lớn, đừng hỏi “tốt hay xấu”. Hãy hỏi: được gì, mất gì, so với cách nào khác?', 'With large questions do not ask “good or bad?” Ask: what is gained, what is lost, and compared with what?')
          }
        ],
        mission: q('Xếp quân domino hoặc hộp diêm rỗng: một hàng thẳng, và một hình chữ Y tách dần ra. Đẩy quân đầu. Rồi bỏ bớt vài quân ở giữa: chúng giống bộ phận nào trong lò?', 'Stand up dominoes: one straight line, and one that keeps branching like a Y. Push the first. Then take a few out of the middle: which part of a reactor are the gaps like?')
      },
      review: {
        cards: [
          { id: 'p12np-r1', front: q('Phản ứng dây chuyền là gì?', 'What is a chain reaction?'), back: q('Neutron từ lần vỡ này làm vỡ các hạt nhân khác.', 'Neutrons from one split go on to split other nuclei.') },
          { id: 'p12np-r2', front: q('Thanh điều khiển làm gì?', 'What do control rods do?'), back: q('Hút bớt neutron để giữ lò chạy đều.', 'Absorb neutrons to keep the reactor steady.') },
          { id: 'p12np-r3', front: q('Cột trắng trên tháp làm mát là gì?', 'What is the white column over a cooling tower?'), back: q('Hơi nước ngưng lại, không phải khói.', 'Condensed steam, not smoke.') },
          { id: 'p12np-r4', front: q('Vì sao lò đã tắt vẫn phải làm mát?', 'Why cool a reactor that is off?'), back: q('Mảnh vỡ còn phân rã và toả nhiệt.', 'Fragments keep decaying and giving heat.') },
          { id: 'p12np-r5', front: q('Điện hạt nhân được gì, mất gì?', 'Nuclear power: gain and cost?'), back: q('Ít CO₂; phải lo bã phóng xạ và an toàn.', 'Little CO₂; waste and safety to look after.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
