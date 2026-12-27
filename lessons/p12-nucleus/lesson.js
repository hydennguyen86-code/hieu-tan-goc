/* Lesson: p12-nucleus — Cấu trúc hạt nhân, số khối, đồng vị (Vật lí 12, Chương IV, Bài 21). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-nucleus/nucleus-lab'].model, D = M.draw;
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
  function orbit(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#2563eb" stroke-width="3" stroke-dasharray="7 6"/>'; }
  function table(x, y) { return path('M' + (x - 60) + ',' + y + ' H' + (x + 60) + ' M' + (x - 46) + ',' + y + ' V' + (y + 40) + ' M' + (x + 46) + ',' + y + ' V' + (y + 40), '#92400e', 9); }
  function car(x, y, load) { return tile(x - 38, y - 6, 76, 26, '#ef4444') + tile(x - 20, y - 24, 38, 20, '#fecaca') + dot(x - 22, y + 24, 9, INK) + dot(x + 22, y + 24, 9, INK) + (load ? [-34, -16, 2].map(function (d) { return tile(x + d, y - 42, 16, 14, '#fde68a'); }).join('') : ''); }
  function bottle(x, y) { return tile(x - 8, y - 42, 16, 14, '#94a3b8') + tile(x - 17, y - 28, 34, 68, '#bae6fd'); }

  var figHook = card(go(20, 34, 150, 34, RED) + go(20, 90, 150, 90, RED) + tile(162, 12, 12, 100, '#eab308') + go(186, 34, 270, 34, RED) + go(150, 78, 92, 54, RED) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figGold = card([88, 108].map(function (y) { return go(20, y, 176, y, RED); }).join('') + path('M20,50 H76 Q94,48 104,42', RED, 6) + go(104, 42, 170, 18, RED) + dot(98, 68, 9, '#eab308') + sep(202) + go(222, 62, 292, 62, RED) + go(292, 78, 230, 104, RED) + dot(320, 66, 18, '#eab308'), 124);
  var figSize = card(orbit(70, 62, 46) + dot(70, 62, 4, RED) + sep(140) + big(266, 76, '×100 000', INK, 38), 126);
  var figParts = card(lump(66, 62, 6, 12, 11) + sep(136) + dot(172, 62, 20, '#ef4444') + path('M162,62 H182 M172,52 V72', '#fff', 5) + dot(236, 62, 20, '#94a3b8') + big(236, 71, '0', '#fff', 26) + sep(276) + lump(340, 62, 2, 4, 14), 124);

  /* learning part 2 */
  var figSymbol = card(big(48, 48, '12', RED, 28) + big(48, 100, '6', BLUE, 28) + big(94, 86, 'C', INK, 60) + sep(142) + big(270, 76, 'N = A − Z', INK, 38), 126);
  var figIso = card(lump(64, 54, 1, 1, 13) + lump(180, 54, 1, 2, 13) + lump(310, 54, 1, 3, 13) + sep(122) + sep(244) + big(64, 106, '¹H', INK, 26) + big(180, 106, '²H', INK, 26) + big(310, 106, '³H', INK, 26), 126);
  var figRadius = card(lump(50, 62, 2, 4, 8) + lump(136, 62, 13, 27, 8) + sep(200) + big(300, 78, 'R ~ ³√A', INK, 38), 126);

  /* learning part 3 */
  var figScan = card(tile(24, 18, 104, 88, '#e2e8f0') + dot(76, 62, 28, '#1e293b') + tile(56, 60, 84, 12, '#fde68a') + sep(168) + lump(210, 62, 1, 1, 14) + path('M210,14 V34 M210,14 L202,24 M210,14 L218,24 M210,90 V110', INK, 5) + sep(252) + man(326), 124);
  var figDate = card(path('M30,104 Q44,60 34,24 M54,104 Q62,70 78,44 M44,66 L78,80', '#92400e', 9) + sep(118) + lump(180, 62, 6, 14, 10) + sep(244) + tile(272, 28, 96, 68, '#fef3c7') + path('M286,46 H354 M286,62 H354 M286,78 H330', '#92400e', 5), 124);

  /* questions */
  var figC1 = card(tile(44, 14, 14, 96, '#eab308') + go(78, 62, 116, 62, INK) + tile(134, 14, 14, 96, '#cbd5e1') + go(236, 40, 164, 40, RED) + go(164, 84, 236, 84, RED) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(lump(60, 48, 6, 12, 8) + lump(180, 48, 6, 14, 8) + sep(120) + big(60, 112, '¹²C', INK, 24) + big(180, 112, '¹⁴C', INK, 24) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(table(100, 58) + go(100, 10, 100, 44, RED) + sep(178) + orbit(230, 62, 34) + dot(230, 62, 4, RED) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tile(20, 26, 210, 74, '#86efac') + orbit(125, 63, 26) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(go(70, 62, 24, 62, RED) + dot(98, 62, 20, '#ef4444') + path('M88,62 H108 M98,52 V72', '#fff', 5) + dot(150, 62, 20, '#ef4444') + path('M140,62 H160 M150,52 V72', '#fff', 5) + go(178, 62, 224, 62, RED) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(lump(74, 62, 13, 27, 8) + path('M138,62 H232', INK, 5) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(big(56, 48, '131', RED, 28) + big(62, 100, '53', BLUE, 28) + big(118, 86, 'I', INK, 60) + sep(164) + dot(212, 62, 20, '#94a3b8') + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(bottle(60, 62) + sep(104) + lump(150, 62, 1, 2, 13) + path('M196,34 L236,90 M236,34 L196,90', RED, 7) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(car(66, 66) + car(186, 66, true) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(kid(60, 40, 1) + go(92, 62, 146, 62, RED) + tile(156, 24, 76, 76, '#1e293b') + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(orbit(70, 62, 46) + dot(70, 62, 4, RED) + sep(140) + big(266, 76, 'A = Z + N', INK, 40), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-nucleus',
    version: 1,
    minutes: 45,
    summary: q('Gần hết khối lượng của con nằm trong những hạt nhỏ hơn nguyên tử trăm nghìn lần. Con xem người ta tìm ra chúng bằng cách nào.', 'Nearly all of your mass sits in specks a hundred thousand times smaller than an atom. See how people found them.'),
    terms: [q('hạt nhân nguyên tử', 'atomic nucleus'), q('số khối', 'mass number'), q('đồng vị', 'isotope')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Vũ Tuấn Anh - Vật Lý', verified: '2026-12-27', title: q('Vật lí 12, Bài 21: Cấu trúc hạt nhân', 'Grade 12 physics: the nucleus (Vietnamese)'), url: 'https://www.youtube.com/watch?v=DrHalQa0fuk' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Thí nghiệm lá vàng của Rutherford (tiếng Anh)', 'Rutherford’s Gold Foil Experiment'), url: 'https://www.youtube.com/watch?v=sNQsdrqsD_s' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1909, nhóm của Rutherford bắn hạt alpha vào một lá vàng mỏng hơn sợi tóc nhiều lần. Gần như hạt nào cũng bay thẳng qua. Nhưng cứ vài nghìn hạt lại có một hạt bật ngược trở lại.', 'In 1909 Rutherford’s team fired alpha particles at gold foil far thinner than a hair. Nearly all flew straight through. But one in several thousand bounced right back.'),
        prompt: q('Vài hạt kia đã gặp thứ gì?', 'What did those few run into?'),
        figure: { svg: figHook, alt: q('Hạt bắn vào lá vàng, có hạt dội lại.', 'Particles fired at gold foil, one bouncing back.') },
        options: [
          { text: q('Chỗ lá vàng dày hơn', 'A thicker patch of foil') },
          { text: q('Một khối tí hon rất nặng', 'Something tiny and very heavy') },
          { text: q('Những electron bay ngang', 'Electrons passing by') }
        ],
        answer: 2,
        reveal: q('Hạt alpha nặng hơn electron cả nghìn lần nên electron không cản nổi. Muốn nó quay đầu phải có một thứ nặng hơn nhiều, mang điện dương, dồn vào một chỗ cực nhỏ. Đó là hạt nhân. Vì hạt nhân quá bé nên hầu hết các hạt đi lọt, chỉ vài hạt đâm gần trúng.', 'An alpha is thousands of times heavier than an electron, so electrons cannot stop it. To turn it round takes something far heavier, positive, and packed into a tiny spot. That is the nucleus. It is so small that nearly every particle misses; just a few come close.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-nucleus/nucleus-lab',
        tasks: [
          { id: 'p12nu-t1', auto: true, text: q('Mở Họ hàng hạt nhân. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Nuclear relatives. Get 4 cases right on the first guess.') },
          { id: 'p12nu-t2', auto: true, text: q('Mở Bắn vào lá vàng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Firing at gold. Get 4 cases right on the first guess.') },
          { id: 'p12nu-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: con nặng bao nhiêu kilôgam? Phần electron chỉ chiếm khoảng 1 phần 4000 số đó, con ước lượng được mấy gam?', 'Answer for yourself, then tick: what is your mass in kilograms? Electrons make up about 1 part in 4000. Roughly how many grams is that?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên trong nguyên tử', 'Inside the atom'), items: [
              { svg: figGold, alt: q('Hạt đi thẳng, hạt lệch, hạt dội ngược.', 'Some go straight, some bend, one bounces back.'), text: q('Đa số hạt alpha **đi thẳng**, một ít **lệch**, rất ít **dội ngược**: nguyên tử có một **hạt nhân** nhỏ, nặng, mang điện dương.', 'Most alphas **go straight**, some **bend**, very few **bounce back**: the atom has a small, heavy, positive **nucleus**.') },
              { svg: figSize, alt: q('Nguyên tử với chấm nhỏ ở giữa.', 'An atom with a small dot at its centre.'), text: q('Nguyên tử to hơn hạt nhân khoảng **100 000 lần**. Vậy mà hạt nhân giữ **hơn 99,9%** khối lượng.', 'An atom is about **100 000 times** wider than its nucleus. Yet the nucleus holds **over 99.9%** of the mass.') },
              { svg: figParts, alt: q('Cụm hạt; proton dương, neutron không mang điện.', 'A cluster; positive protons, neutral neutrons.'), text: q('Hạt nhân gồm **proton** (điện dương) và **neutron** (không mang điện), gọi chung là **nucleon**.', 'A nucleus is made of **protons** (positive) and **neutrons** (no charge), together called **nucleons**.') }
          ] },
          { type: 'check', question: mc('p12nu-c1', 'predict',
            q('Rutherford đổi lá vàng (79 proton mỗi hạt nhân) lấy lá nhôm mỏng (13 proton). Số hạt alpha dội ngược thay đổi thế nào?', 'Rutherford swaps the gold foil (79 protons per nucleus) for thin aluminium (13 protons). How does the number bouncing back change?'),
            [
              [q('Nhiều hơn, vì nhôm nhẹ hơn vàng', 'More of them, as aluminium is lighter'), q('Bóng ném vào vật nhẹ hay vật nặng thì dội mạnh?', 'Does a ball bounce harder off a light thing or a heavy one?')],
              [q('Ít hẳn đi, vì lực đẩy điện yếu hơn', 'Far fewer, as the push is much weaker'), q('Ít proton hơn thì khó làm hạt alpha quay đầu.', 'Fewer protons can hardly turn an alpha round.'), true],
              [q('Như cũ, vì hạt nhân nào cũng nhỏ xíu', 'The same, as every nucleus is tiny'), q('Nhỏ như nhau, nhưng điện tích có như nhau không?', 'Both are small, but is their charge equal?')],
              [q('Tất cả dội ngược, vì nhôm sáng bóng', 'All of them, as aluminium is shiny'), q('Hạt alpha có phải là ánh sáng không?', 'Is an alpha particle light?')]
            ],
            q('Nhờ đếm số hạt lệch với từng kim loại, người ta đoán được mỗi hạt nhân mang bao nhiêu điện tích.', 'By counting deflections for each metal, people worked out how much charge each nucleus carries.'),
            { svg: figC1, alt: q('Lá vàng đổi thành lá nhôm.', 'Gold foil swapped for aluminium.') }) },
          { type: 'chain', title: q('Gọi tên hạt nhân', 'Naming a nucleus'), items: [
              { svg: figSymbol, alt: q('Kí hiệu carbon-12 và công thức N.', 'The symbol of carbon-12 and the formula for N.'), text: q('**Z** là số proton, **A** là **số khối** (tổng số nucleon). Số neutron là **N = A − Z**.', '**Z** counts protons; **A**, the **mass number**, counts all nucleons. Neutrons: **N = A − Z**.') },
              { svg: figIso, alt: q('Ba loại hydrogen.', 'Three kinds of hydrogen.'), text: q('**Đồng vị**: cùng Z, khác N. Hydrogen có ba loại: thường, deuterium, tritium.', '**Isotopes**: same Z, different N. Hydrogen has three kinds: ordinary, deuterium, tritium.') },
              { svg: figRadius, alt: q('Hạt nhân nhỏ, hạt nhân lớn, công thức bán kính.', 'A small nucleus, a larger one, the radius formula.'), text: q('Các nucleon **xếp sát nhau**, nên thể tích tỉ lệ với A, còn bán kính theo **căn bậc ba của A**.', 'Nucleons are **packed tight**, so volume goes with A, and radius with the **cube root of A**.') }
          ] },
          { type: 'check', question: mc('p12nu-c2', 'explain',
            q('Than củi có một chút xíu carbon-14 lẫn trong carbon-12. Vì sao khi nướng thịt, hai loại cháy y như nhau?', 'Charcoal holds a tiny bit of carbon-14 among its carbon-12. Why do the two burn alike on the barbecue?'),
            [
              [q('Vì lửa biến loại này thành loại kia', 'Fire turns one kind into the other'), q('Lửa có đủ sức sửa được hạt nhân không?', 'Can a flame rebuild a nucleus?')],
              [q('Vì carbon-14 bay đi trước khi cháy', 'Carbon-14 flies off before burning'), q('Nó nằm lẫn trong than, sao tự bay được?', 'It is locked in the coal. How would it leave?')],
              [q('Vì chúng có số electron như nhau', 'They hold equal numbers of electrons'), q('Cháy là chuyện của electron ở lớp ngoài.', 'Burning is a matter for outer electrons.'), true],
              [q('Vì hai loại nặng đúng bằng nhau', 'Both of them weigh exactly the same'), q('Loại nào có nhiều neutron hơn?', 'Which has more neutrons?')]
            ],
            q('Vì vậy cây cối, con người dùng cả hai mà không phân biệt được. Muốn tách phải dựa vào khối lượng.', 'So plants and people use both without telling them apart. Separating them must rely on mass.'),
            { svg: figC2, alt: q('Hai hạt nhân carbon.', 'Two carbon nuclei.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figScan, alt: q('Máy cộng hưởng từ, proton, người.', 'An MRI scanner, a proton, a person.'), text: q('**Máy MRI** làm hạt nhân hydrogen trong cơ thể “rung” theo từ trường, rồi dựng ảnh, **không dùng tia X**.', '**MRI** makes hydrogen nuclei in your body “ring” in a magnetic field and builds a picture, **with no X-rays**.') },
              { svg: figDate, alt: q('Cành khô, carbon-14, mảnh sách cổ.', 'Dry wood, carbon-14, an old page.'), text: q('**Đếm đồng vị** carbon-14 trong gỗ, xương, giấy, nhà khảo cổ biết chúng **bao nhiêu tuổi**.', 'By **counting** carbon-14 in wood, bone or paper, archaeologists learn **how old** they are.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ hạt nhân to hơn thật rất nhiều. Nucleon cũng không phải viên bi cứng có màu.', 'Nuclei here are drawn far too large. Nor are nucleons hard coloured marbles.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nguyên tử, hạt nhân và công thức số khối.', 'An atom, its nucleus and the mass-number formula.') },
        keyPoints: [
          { svg: figGold, alt: q('Hạt dội ngược.', 'A bounce back.'), text: q('Vài hạt alpha dội ngược cho biết có hạt nhân nhỏ mà nặng.', 'A few alphas bouncing back revealed a small, heavy nucleus.') },
          { svg: figSymbol, alt: q('Z, A, N.', 'Z, A, N.'), text: q('A = Z + N. Z quyết định nguyên tố.', 'A = Z + N. Z decides the element.') },
          { svg: figIso, alt: q('Đồng vị.', 'Isotopes.'), text: q('Đồng vị giống nhau về hoá học, khác nhau về khối lượng.', 'Isotopes match in chemistry and differ in mass.') }
        ],
        links: [
          { lesson: 'c10-isotopes', note: q('Đồng vị: cùng số proton, khác số neutron.', 'Isotopes: the same protons, different neutrons.') }
        ]
      },
      practice: {
        questions: [
          mc('p12nu-p1', 'find-error',
            q('An nói: “Nguyên tử gần như toàn khoảng trống, nên về lí thì tay mình phải xuyên được qua mặt bàn.” An quên điều gì?', 'An says: “Atoms are nearly all empty space, so in principle my hand should pass through the table.” What is being forgotten?'),
            [
              [q('Bàn gỗ không làm từ nguyên tử', 'Wood is not made of atoms'), q('Có vật rắn nào không làm từ nguyên tử?', 'Is any solid not made of atoms?')],
              [q('Hạt nhân của bàn to hơn của tay', 'Table nuclei are larger ones'), q('Gỗ với da thịt đều có carbon. Hạt nhân có khác nhau không?', 'Wood and flesh both hold carbon. Do the nuclei differ?')],
              [q('Tay người không có khoảng trống', 'A hand has no empty space'), q('Tay làm từ thứ gì?', 'What is a hand made of?')],
              [q('Lớp electron của tay và bàn đẩy nhau', 'Electrons of hand and table repel'), q('Cảm giác “cứng” chính là lực đẩy đó.', 'The feeling of “hard” is that very push.'), true]
            ],
            q('Nói cho kĩ, con chưa bao giờ “chạm” hạt nhân nào của mặt bàn. Con chỉ cảm thấy các lớp electron đẩy nhau.', 'Strictly, you never “touch” a single nucleus of the table. You just feel electron clouds pushing apart.'),
            { svg: figP1, alt: q('Bàn tay ấn xuống bàn và một nguyên tử.', 'Pressing on a table, and an atom.') }),
          mc('p12nu-p2', 'what-if',
            q('Giả sử phóng to một nguyên tử lên bằng cả sân vận động rộng 300 m. Hạt nhân của nó lúc ấy to cỡ nào?', 'Suppose an atom were blown up to the size of a stadium 300 m across. How large would its nucleus be then?'),
            [
              [q('Cỡ quả bóng đá đặt giữa sân', 'A football on the centre spot'), q('Quả bóng 22 cm chỉ nhỏ hơn sân khoảng 1400 lần.', 'A 22 cm ball is just about 1400 times smaller.')],
              [q('Cỡ chiếc xe buýt đậu giữa sân', 'A bus parked in the middle'), q('Xe buýt dài 10 m chỉ nhỏ hơn sân mấy chục lần.', 'A 10 m bus is just some tens of times smaller.')],
              [q('Cỡ một hạt gạo ngắn ở giữa sân', 'A grain of rice in the middle'), q('300 m chia cho khoảng 100 000 là 3 mm.', '300 m over about 100 000 is 3 mm.'), true],
              [q('Cỡ khung thành ở một đầu sân', 'A goal frame at one of the ends'), q('Hạt nhân nằm ở rìa hay ở giữa nguyên tử?', 'Is the nucleus at the edge or the centre?')]
            ],
            q('Vậy mà hạt gạo ấy chứa hơn 99,9 phần trăm khối lượng của cả “sân”.', 'And yet that grain holds over 99.9 percent of the whole “stadium’s” mass.'),
            { svg: figP2, alt: q('Sân vận động và một dấu hỏi.', 'A stadium and a question mark.') }),
          mc('p12nu-p3', 'explain',
            q('Các proton trong hạt nhân đều mang điện dương nên đẩy nhau rất mạnh. Vậy vì sao hạt nhân không bung ra?', 'The protons in a nucleus are all positive and push each other hard. So why does it not fly apart?'),
            [
              [q('Vì electron bên ngoài ép chúng lại', 'Electrons outside squeeze them in'), q('Electron ở xa gấp chục nghìn lần, ép bằng cách nào?', 'They are tens of thousands of times farther out. How?')],
              [q('Vì có lực hút khác mạnh hơn ở rất gần', 'A stronger pull acts at close range'), q('Lực hạt nhân chỉ với tới vài fm nhưng thắng lực đẩy điện.', 'The nuclear force reaches a few fm but beats the push.'), true],
              [q('Vì lực hấp dẫn giữa chúng rất lớn', 'Gravity between them is very large'), q('Hạt nhẹ như vậy thì lực hấp dẫn lớn hay nhỏ?', 'For such light particles, is gravity large or small?')],
              [q('Vì neutron mang điện âm giữ chúng lại', 'Negative neutrons hold them in place'), q('Neutron có mang điện không?', 'Does a neutron carry charge?')]
            ],
            q('Lực này gọi là lực hạt nhân. Hạt nhân quá to thì proton ở xa nhau, lực không với tới, nên dễ vỡ.', 'It is called the nuclear force. In very large nuclei protons sit too far apart for it, so they break up more easily.'),
            { svg: figP3, alt: q('Hai proton đẩy nhau.', 'Two protons pushing apart.') }),
          {
            id: 'p12nu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bán kính hạt nhân tính theo công thức R = 1,2·³√A (fm). Hạt nhân có số khối A = 125 thì bán kính là bao nhiêu fm?', 'A nucleus has radius R = 1.2·³√A (fm). What is the radius, in fm, of one with mass number A = 125?'),
            figure: { svg: figP4, alt: q('Hạt nhân và một đường kính.', 'A nucleus and a line across.') },
            answer: 6, tolerance: 0, unit: q('fm', 'fm'),
            commonErrors: [
              { value: 5, feedback: q('Đó là căn bậc ba của 125. Còn bước nào nữa?', 'That is the cube root of 125. What step is left?') },
              { value: 150, feedback: q('Con nhân thẳng với A. Dấu ³√ bảo làm gì trước?', 'You multiplied by A itself. What does ³√ tell you to do first?') }
            ],
            wrongFeedback: q('Số nào nhân với chính nó ba lần thì được 125?', 'What number, used three times as a factor, gives 125?'),
            hint: q('5 × 5 × 5 = 125, rồi nhân 1,2.', '5 × 5 × 5 = 125, then times 1.2.'),
            explain: q('³√125 = 5, R = 1,2 × 5 = 6 fm. Số hạt gấp 125 lần proton mà bán kính chỉ gấp 5.', '³√125 = 5, R = 1.2 × 5 = 6 fm. 125 times the particles of a proton, yet just 5 times the radius.')
          },
          {
            id: 'p12nu-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp những vật này từ nhỏ nhất tới lớn nhất.', 'Put these in order from smallest to largest.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hạt nhân carbon', 'A carbon nucleus') },
              { text: q('Nguyên tử carbon', 'A carbon atom') },
              { text: q('Một con vi khuẩn', 'A bacterium') },
              { text: q('Bề ngang sợi tóc', 'The width of a hair') }
            ],
            wrongFeedback: q('Vi khuẩn làm từ rất nhiều hay rất ít nguyên tử?', 'Is a bacterium made of many atoms or few?'),
            hint: q('Phần triệu tỉ mét, phần chục tỉ mét, phần triệu mét, phần chục nghìn mét.', 'Millionths of a billionth, ten-billionths, millionths, ten-thousandths of a metre.'),
            explain: q('Từ nguyên tử xuống hạt nhân là một bước nhảy rất lớn: nhỏ đi khoảng 100 000 lần.', 'From atom to nucleus is a giant leap: about 100 000 times smaller.')
          },
          mc('p12nu-p6', 'compute',
            q('Bệnh viện dùng iodine-131 chữa bệnh tuyến giáp. Iodine đứng ở ô số 53 trong bảng tuần hoàn. Hạt nhân này có bao nhiêu neutron?', 'Hospitals treat the thyroid with iodine-131. Iodine is number 53 in the periodic table. How many neutrons does this nucleus have?'),
            [
              [q('78 hạt', '78 neutrons'), q('131 − 53 = 78.', '131 − 53 = 78.'), true],
              [q('53 hạt', '53 neutrons'), q('Đó là số proton. Tổng cả hai loại hạt là bao nhiêu?', 'That is the protons. What is the total of both kinds?')],
              [q('131 hạt', '131 neutrons'), q('131 đếm những hạt nào?', 'What does 131 count?')],
              [q('184 hạt', '184 neutrons'), q('Con cộng lại. Trong 131 đã có proton chưa?', 'You added. Does 131 already include the protons?')]
            ],
            q('Iodine trong muối là iodine-127, bền và lành. Thêm 4 neutron thì thành loại phóng xạ, phải dùng theo bác sĩ.', 'The iodine in salt is iodine-127, stable and safe. Add 4 neutrons and it turns radioactive, for doctors’ use alone.'),
            { svg: figP6, alt: q('Kí hiệu hạt nhân iodine.', 'The symbol of an iodine nucleus.') })
        ]
      },
      apply: {
        intro: q('Chai nước “chữa bệnh”, hai chiếc xe giống nhau, và câu hỏi của em.', 'A bottle that “cures”, two like cars, and a sibling’s question.'),
        questions: [
          mc('p12nu-a1', 'real-world',
            q('Người quen đang chữa ung thư được mời mua “nước lọc hết hydrogen nặng”, 200 nghìn một chai, nói uống thì khỏi bệnh. Con khuyên gì?', 'A family friend being treated for cancer is offered “water with all heavy hydrogen removed” at 200 thousand dong a bottle, said to cure it. What do you advise?'),
            [
              [q('Đừng mua, cứ theo đúng bác sĩ điều trị', 'Skip it, and stay with the doctor’s treatment'), q('Trong nước thường, hydrogen nặng ít hơn một phần sáu nghìn.', 'In plain water heavy hydrogen is under one part in six thousand.'), true],
              [q('Mua thử vài chai, dù sao cũng chỉ là nước', 'Try a few bottles, since it is just water anyway'), q('Tiền mất, và người bệnh có thể bỏ lỡ điều gì?', 'Money is lost. And what might the patient miss?')],
              [q('Tự đun sôi nước ở nhà để tách hydrogen nặng', 'Boil water at home to take the heavy kind out'), q('Đun sôi có tách được hai đồng vị không?', 'Does boiling separate the two isotopes?')],
              [q('Uống nước đó thay cho thuốc một thời gian', 'Drink that in place of the medicine for a while'), q('Bỏ thuốc thì bệnh diễn biến ra sao?', 'What does the illness do without treatment?')]
            ],
            q('Từ “đồng vị”, “hạt nhân” nghe khoa học nên hay bị mượn để bán hàng. Hỏi: có thử nghiệm trên người bệnh chưa, ai công bố?', 'Words like “isotope” and “nuclear” sound scientific, so sellers borrow them. Ask: was it tested on patients, and who published it?'),
            { svg: figA1, alt: q('Chai nước và hydrogen nặng.', 'A bottle of water and heavy hydrogen.') }),
          mc('p12nu-a2', 'connect',
            q('Hai chiếc xe cùng đời, cùng máy, lái giống hệt nhau. Một chiếc chở thêm ba bao gạo nên cân nặng hơn. Giống điều gì trong bài?', 'Two cars of the same model and engine drive just alike. One carries three extra sacks of rice, so it weighs more. What here is like that?'),
            [
              [q('Hạt alpha dội ngược', 'Alphas bouncing back'), q('Trong ví dụ có gì va vào nhau không?', 'Does anything collide here?')],
              [q('Nguyên tử gần như rỗng', 'Atoms are mostly empty'), q('Ví dụ có nói về khoảng trống không?', 'Is it about empty space?')],
              [q('Electron ở rất xa tâm', 'Electrons lie far out'), q('Ví dụ có nói gì về khoảng cách không?', 'Does it speak of distance?')],
              [q('Đồng vị chỉ hơn kém neutron', 'Isotopes differ in neutrons'), q('Tính chất như nhau, chỉ khác khối lượng.', 'They behave alike and differ in mass.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chở thêm gạo thì xe vẫn yên ổn, còn thêm neutron có khi làm hạt nhân không bền.', 'The picture breaks at one point: rice does not harm a car, while extra neutrons can make a nucleus unstable.'),
            { svg: figA2, alt: q('Hai xe giống nhau, một xe chở gạo.', 'Two like cars, one loaded with rice.') }),
          {
            id: 'p12nu-a3', type: 'open', kind: 'explain',
            prompt: q('Em con hỏi: “Hạt nhân bé tới mức không ai nhìn thấy, sao người ta dám chắc là có?” Con trả lời em thế nào?', 'Your younger sibling asks: “A nucleus is too small for anyone to see, so how can they be sure it exists?” What do you answer?'),
            figure: { svg: figA3, alt: q('Bạn nhỏ ném bi vào chiếc hộp kín.', 'A child rolling marbles at a closed box.') },
            points: [
              q('Bắn hạt nhỏ vào rồi xem chúng đi đâu.', 'Fire small particles in and see where they go.'),
              q('Đa số đi thẳng: bên trong phần lớn là trống.', 'Most go straight: the inside is mostly empty.'),
              q('Vài hạt dội ngược: phải có khối nhỏ mà rất nặng.', 'A few bounce back: something small and heavy is there.')
            ],
            model: q('Giống như ném bi vào một hộp kín để đoán trong đó có gì. Người ta bắn hạt alpha vào lá vàng. Hầu hết bay thẳng qua, vậy bên trong gần như trống. Nhưng thỉnh thoảng có hạt bật ngược lại, nên phải có một khối bé xíu, rất nặng, mang điện dương. Đó là hạt nhân.', 'It is like rolling marbles into a closed box to guess what is inside. They fired alpha particles at gold foil. Nearly all flew straight through, so it is mostly empty. But now and then one bounced back, so there must be something tiny, very heavy and positive. That is the nucleus.'),
            explain: q('Khoa học thường biết điều không nhìn thấy theo cách này: tác động vào rồi xem nó đáp lại ra sao.', 'Science often learns about unseen things this way: poke them and watch how they answer.')
          }
        ],
        mission: q('Nhờ ai đó giấu một vật dưới tấm bìa lớn kê cao vài xentimét. Con lăn bi vào từ nhiều phía rồi đoán hình dạng của vật qua cách bi bật ra.', 'Have someone hide an object under a large card raised a few centimetres. Roll marbles in from many sides and guess its shape from how they bounce.')
      },
      review: {
        cards: [
          { id: 'p12nu-r1', front: q('Thí nghiệm nào cho biết có hạt nhân?', 'Which experiment revealed the nucleus?'), back: q('Bắn hạt alpha vào lá vàng, có vài hạt dội ngược.', 'Alphas fired at gold foil; a few bounced back.') },
          { id: 'p12nu-r2', front: q('Hạt nhân gồm những hạt nào?', 'What is a nucleus made of?'), back: q('Proton và neutron.', 'Protons and neutrons.') },
          { id: 'p12nu-r3', front: q('Số khối A là gì?', 'What is the mass number A?'), back: q('Tổng số proton và neutron.', 'The total of protons and neutrons.') },
          { id: 'p12nu-r4', front: q('Đồng vị là gì?', 'What are isotopes?'), back: q('Cùng số proton, khác số neutron.', 'Same protons, different neutrons.') },
          { id: 'p12nu-r5', front: q('Nguyên tử to hơn hạt nhân khoảng mấy lần?', 'How many times wider is an atom than its nucleus?'), back: q('Khoảng 100 000 lần.', 'About 100 000 times.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
