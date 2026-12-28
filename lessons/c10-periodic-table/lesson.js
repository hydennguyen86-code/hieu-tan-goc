/* Lesson: c10-periodic-table — Cấu tạo của bảng tuần hoàn (Hoá học 10, Bài 5). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-periodic-table/place-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', SL = '#cbd5e1', YE = '#fde68a', PU = '#c4b5fd', LG = '#bbf7d0';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function no(x, y) { return path('M' + (x - 11) + ',' + (y - 11) + ' L' + (x + 11) + ',' + (y + 11) + ' M' + (x + 11) + ',' + (y - 11) + ' L' + (x - 11) + ',' + (y + 11), RD, 7); }
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function cells(x, y, cols, rows, c) { var s = '', i, j; for (i = 0; i < cols; i++) for (j = 0; j < rows; j++) s += box(x + i * 22, y + j * 22, 22, 22, typeof c === 'function' ? c(i, j) : c); return s; }
  function el(x, w, t, c) { return '<rect x="' + x + '" y="34" width="' + w + '" height="62" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + big(x + w / 2, 76, t, INK, 30); }
  function atom(x, y, n, o) { var s = dot(x, y, 6, '#f59e0b'), i, r; for (i = 0; i < n; i++) s += '<circle cx="' + x + '" cy="' + y + '" r="' + (14 + i * 10) + '" fill="none" stroke="#64748b" stroke-width="2.5"/>'; r = 14 + (n - 1) * 10; for (i = 0; i < o; i++) { var g = Math.PI * 2 * i / o - Math.PI / 2; s += dot(Math.round(x + r * Math.cos(g)), Math.round(y + r * Math.sin(g)), 4, '#ef4444'); } return s; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cells(44, 30, 5, 3, function (i, j) { return j === 1 && (i === 2 || i === 3) ? '#fff' : YE; }) + sep(174) + path('M186,96 L218,46', OR, 11) + path('M186,96 L190,90', INK, 11) + sep(238) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figOrder = card(dot(58, 62, 13, '#fca5a5') + go(80, 62, 100, 62, INK) + dot(122, 54, 13, '#fca5a5') + dot(134, 74, 13, '#fca5a5') + go(158, 62, 178, 62, INK) + dot(202, 50, 13, '#fca5a5') + dot(192, 74, 13, '#fca5a5') + dot(216, 74, 13, '#fca5a5') + sep(246) + tick(282, 62), 126);
  var figRow = centred(cells(42, 40, 4, 2, function (i, j) { return j === 0 ? LG : '#fff'; }) + sep(148) + atom(186, 62, 2, 0) + go(222, 62, 244, 62, INK) + atom(280, 62, 2, 0), 27);
  var figCol = card(cells(42, 30, 3, 3, function (i) { return i === 1 ? LG : '#fff'; }) + sep(126) + atom(164, 62, 2, 1) + sep(204) + atom(248, 62, 3, 1) + sep(294) + tick(326, 62), 126);

  /* learning part 2 */
  var figFind = card(atom(86, 62, 4, 2) + sep(144) + big(170, 78, '4', BL, 40) + sep(196) + big(232, 78, 'II', RD, 34) + sep(268) + tick(302, 62), 126);
  var figBlocks = card(cells(42, 38, 2, 2, '#fca5a5') + cells(88, 38, 5, 2, '#93c5fd') + cells(200, 38, 3, 2, YE) + sep(280) + cells(294, 38, 3, 2, LG), 126);
  var figStairs = card(cells(42, 30, 7, 3, function (i, j) { return i === 6 ? PU : i - j >= 3 ? YE : SL; }) + sep(210) + big(240, 78, '8', '#7c3aed', 40) + sep(268) + tick(302, 62), 126);

  /* where you meet it */
  var figSwap = card(cells(48, 30, 1, 3, function (i, j) { return j < 2 ? LG : '#fff'; }) + sep(88) + '<rect x="112" y="40" width="50" height="46" rx="4" fill="#334155"/>' + path('M104,50 H112 M104,64 H112 M104,78 H112 M162,50 H170 M162,64 H170 M162,78 H170', INK, 4) + sep(188) + tick(222, 62), 126);
  var figNew = card(balls([[56, 54], [70, 72], [54, 80]], '#fca5a5', 11) + go(88, 64, 112, 64, INK) + balls([[134, 48], [154, 48], [128, 66], [146, 66], [164, 66], [136, 84], [156, 84]], '#fca5a5', 11) + sep(188) + watch(220, 66, 22) + sep(254) + no(288, 62), 126);
  function watch(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',' + (y - r * 0.6) + ' V' + y + ' H' + (x + r * 0.4), INK, 4); }

  /* questions */
  var figC1 = card(el(42, 60, 'Ar', PU) + el(106, 60, 'K', '#fca5a5') + sep(190) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(atom(84, 62, 4, 6) + sep(148) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(el(42, 60, 'Ne', PU) + go(112, 65, 138, 65, INK) + el(148, 60, 'Na', '#fca5a5') + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(el(42, 66, 'Au', '#fde047') + sep(126) + dot(158, 64, 14, '#fca5a5') + go(180, 64, 206, 64, RED) + sep(224) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(el(42, 60, 'Ca', LG) + el(106, 60, 'Sr', LG) + sep(184) + path('M206,48 L236,80', '#e2e8f0', 13) + dot(202, 50, 8, '#e2e8f0') + dot(208, 42, 8, '#e2e8f0') + dot(234, 86, 8, '#e2e8f0') + dot(242, 78, 8, '#e2e8f0') + sep(260) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(atom(90, 62, 4, 7) + sep(148) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(cells(42, 52, 9, 1, YE) + sep(254) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card('<rect x="58" y="46" width="44" height="58" rx="8" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/><rect x="68" y="28" width="24" height="18" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + sep(124) + cells(140, 40, 3, 2, YE) + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(cells(42, 40, 7, 3, function (i) { return i === 6 ? '#fca5a5' : '#fff'; }) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(62) + sep(92) + cells(108, 30, 6, 3, '#fff') + sep(258) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(cells(42, 30, 5, 3, function (i, j) { return i === 1 || j === 1 ? LG : '#fff'; }) + sep(170) + atom(222, 62, 3, 2) + sep(272) + tick(306, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-periodic-table',
    version: 1,
    minutes: 45,
    summary: q('Bảng tuần hoàn xếp theo số proton. Cùng hàng thì cùng số lớp electron, cùng nhóm A thì cùng số electron hoá trị nên tính chất giống nhau.', 'The table is ordered by protons. A row shares its number of shells; a main group shares its valence electrons and so its behaviour.'),
    terms: [q('chu kì', 'period'), q('nhóm', 'group'), q('electron hoá trị', 'valence electron'), q('khối nguyên tố', 'block')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 10, Bài 5: Cấu tạo của bảng tuần hoàn', 'Grade 10 chemistry: how the periodic table is built (Vietnamese)'), url: 'https://www.youtube.com/watch?v=t-CMW4VVqbk' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Tài tiên đoán của Mendeleev (tiếng Anh)', 'The genius of Mendeleev’s periodic table'), url: 'https://www.youtube.com/watch?v=fPnwBITSmgU' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1869, Mendeleev xếp hơn sáu mươi nguyên tố thành bảng. Kì lạ là ông để trống mấy ô ở giữa, còn ghi sẵn chất nằm ở đó nặng bao nhiêu.', 'In 1869 Mendeleev arranged over sixty elements in a table. Oddly, he left some boxes empty in the middle and even wrote how heavy the missing ones would be.'),
        prompt: q('Vì sao ông để trống?', 'Why leave gaps?'),
        figure: { svg: figHook, alt: q('Bảng có hai ô trống và cây bút.', 'A table with two empty boxes and a pencil.') },
        options: [
          { text: q('Ông quên tên mấy nguyên tố đó', 'He forgot their names') },
          { text: q('Chưa ai tìm ra các nguyên tố ấy', 'Nobody had found them yet') },
          { text: q('Hết chỗ viết trên tờ giấy', 'He ran out of paper') }
        ],
        answer: 2,
        reveal: q('Xếp theo tính chất lặp lại, ông thấy thiếu mấy nguyên tố và đoán luôn tính chất của chúng. Sáu năm sau, một người Pháp tìm ra gallium, báo khối lượng riêng 4,7. Mendeleev viết thư bảo đo lại, phải gần 5,9. Đo lại thì đúng thế. Bảng không chỉ để tra, nó còn đoán được thứ chưa ai thấy.', 'Ordering by repeating behaviour, he saw some were missing and predicted what they would be like. Six years later a Frenchman found gallium and gave its density as 4.7. Mendeleev wrote: measure again, it should be near 5.9. It was. The table does more than store facts: it predicts the unseen.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-periodic-table/place-lab',
        tasks: [
          { id: 'c10pt-t1', auto: true, text: q('Mở Đứng ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where it stands. Get 4 cases right on the first guess.') },
          { id: 'c10pt-t2', auto: true, text: q('Mở Loại nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind. Get 4 cases right on the first guess.') },
          { id: 'c10pt-t3', auto: false, text: q('Tìm trong bếp ba nhãn hàng có tên nguyên tố: natri, canxi, sắt, kẽm, i-ốt. Tìm ô của chúng trên bảng. Làm xong thì đánh dấu.', 'Find three labels in the kitchen that name an element: sodium, calcium, iron, zinc, iodine. Find their boxes on the table. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba luật xếp chỗ', 'Three rules for the seats'), items: [
              { svg: figOrder, alt: q('Một, hai, rồi ba proton.', 'One, two, then three protons.'), text: q('Xếp theo **số proton tăng dần**, tức điện tích hạt nhân, không theo khối lượng.', 'Ordered by **rising proton number**, the charge of the nucleus, not by mass.') },
              { svg: figRow, alt: q('Hàng tô xanh, hai nguyên tử cùng hai lớp.', 'A green row; two atoms with two shells.'), text: q('**Chu kì** là hàng ngang: cùng **số lớp electron**. Mở lớp mới thì xuống hàng.', 'A **period** is a row: the same **number of shells**. A new shell starts a new row.') },
              { svg: figCol, alt: q('Cột tô xanh, hai nguyên tử cùng một electron ngoài.', 'A green column; each atom has one outer electron.'), text: q('**Nhóm A** là cột dọc: cùng số **electron hoá trị**, nên **tính chất giống nhau**.', 'A **main group** is a column: the same **valence electrons**, so **similar behaviour**.') }
          ] },
          { type: 'check', question: mc('c10pt-c1', 'explain',
            q('Nguyên tử argon nặng hơn nguyên tử potassium, vậy mà trong bảng argon lại đứng trước. Vì sao?', 'An argon atom is heavier than a potassium atom, yet argon comes first in the table. Why?'),
            [
              [q('Vì người vẽ bảng in nhầm mà chưa có ai chịu sửa', 'The table was misprinted and no one has fixed it yet'), q('Cả thế giới dùng bảng này mà không ai thấy sao?', 'Would the whole world miss that?')],
              [q('Vì bảng xếp theo số proton, mà argon ít hơn một', 'The table goes by protons, and argon has one fewer'), q('Argon nặng hơn là do nhiều neutron.', 'Argon is heavier because of extra neutrons.'), true],
              [q('Vì argon là chất khí nên được ưu tiên đứng trước', 'Argon is a gas, and gases are always placed first'), q('Vậy hydrogen, oxygen, helium có đứng liền nhau không?', 'Then do hydrogen, oxygen and helium stand together?')],
              [q('Vì tên argon bắt đầu bằng chữ cái đầu bảng', 'Its name starts with the first letter of the alphabet'), q('Thế sao ô đầu tiên lại là hydrogen?', 'Then why is hydrogen in the first box?')]
            ],
            q('Mendeleev xếp theo khối lượng nên gặp vài chỗ kẹt như thế. Năm 1913, Moseley đo được điện tích hạt nhân, và mọi chỗ kẹt được gỡ.', 'Mendeleev went by mass and got stuck in a few such places. In 1913 Moseley measured the charge of the nucleus, and it all fell into place.'),
            { svg: figC1, alt: q('Hai ô argon và potassium.', 'The argon and potassium boxes.') }) },
          { type: 'chain', title: q('Đọc địa chỉ của nguyên tố', 'Read an address'), items: [
              { svg: figFind, alt: q('Nguyên tử bốn lớp, lớp ngoài hai electron.', 'An atom with four shells and two outer electrons.'), text: q('Calcium có lớp 2, 8, 8, **2**: bốn lớp là **chu kì 4**, hai electron ngoài là **nhóm IIA**.', 'Calcium has shells 2, 8, 8, **2**: four shells, **period 4**; two outer electrons, **group IIA**.') },
              { svg: figBlocks, alt: q('Bốn khối màu cạnh nhau.', 'Four coloured blocks side by side.'), text: q('Electron cuối vào phân lớp nào thì thuộc **khối** ấy. Nhóm A: khối **s, p**. Nhóm B: khối **d, f**.', 'The subshell of the last electron gives the **block**. Main groups: **s, p**. B groups: **d, f**.') },
              { svg: figStairs, alt: q('Bảng chia ba màu theo bậc thang.', 'A table in three colours, split by a staircase.'), text: q('**Kim loại** bên trái, **phi kim** góc phải phía trên, **khí hiếm** cột cuối với lớp ngoài đủ tám.', '**Metals** on the left, **non-metals** at the upper right, **noble gases** last with a full outer shell.') }
          ] },
          { type: 'check', question: mc('c10pt-c2', 'predict',
            q('Một nguyên tử có các lớp electron 2, 8, 18, 6. Tính chất hoá học của nó giống nguyên tố nào nhất?', 'An atom has electron shells 2, 8, 18, 6. Which element is it most like in its chemistry?'),
            [
              [q('Krypton, bốn lớp, lớp ngoài tám electron', 'Krypton, four shells, eight electrons outside'), q('Krypton đã đủ ở lớp ngoài. Lớp ngoài ở đây đủ chưa?', 'Krypton is full outside. Is this one?')],
              [q('Bromine, bốn lớp, lớp ngoài bảy electron', 'Bromine, four shells, seven electrons outside'), q('Cùng số lớp là cùng hàng hay cùng cột?', 'Does the same number of shells mean a row or a column?')],
              [q('Oxygen, hai lớp, lớp ngoài sáu electron', 'Oxygen, two shells, six electrons outside'), q('Lớp ngoài giống nhau thì phản ứng giống nhau.', 'The same outside, the same behaviour.'), true],
              [q('Calcium, bốn lớp, lớp ngoài hai electron', 'Calcium, four shells, two electrons outside'), q('Hai electron ngoài thì hay nhường, hay nhận?', 'With two outside, does it give or take?')]
            ],
            q('Đó là selenium. Nó cùng nhóm với oxygen và sulfur: đều thiếu hai electron là đủ tám, nên hay nhận hai.', 'This is selenium. It shares a group with oxygen and sulfur: each is two short of eight, so each tends to take two.'),
            { svg: figC2, alt: q('Bốn lớp electron, lớp ngoài có sáu.', 'Four shells, six electrons outside.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figSwap, alt: q('Hai ô chồng nhau và con chip.', 'Two stacked boxes and a chip.'), text: q('Cùng nhóm thì hay **thay được nhau**: chip đầu tiên làm bằng **germanium**, nay dùng **silicon** ngay ô trên.', 'Group mates often **stand in** for each other: the first chips used **germanium**, now **silicon**, the box above.') },
              { svg: figNew, alt: q('Hai hạt nhân ghép thành hạt to, đồng hồ.', 'Small nuclei join into a big one; a clock.'), text: q('Nay bảng có **118 ô**. Các ô cuối do người ta **ghép hạt nhân** mà có, tan rã rất nhanh.', 'The table now has **118 boxes**. The last were made by **fusing nuclei** and decay very fast.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Quy tắc lớp ngoài dùng tốt cho nhóm A. Helium là ngoại lệ: chỉ có hai electron mà vẫn là khí hiếm.', 'The outer-shell rule works for main groups. Helium is an exception: just two electrons, yet a noble gas.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bảng có một hàng và một cột tô xanh.', 'A table with one row and one column in green.') },
        keyPoints: [
          { svg: figOrder, alt: q('Đếm proton.', 'Count protons.'), text: q('Số ô chính là số proton.', 'The box number is the proton number.') },
          { svg: figRow, alt: q('Hàng.', 'Rows.'), text: q('Cùng hàng, cùng số lớp.', 'Same row, same shells.') },
          { svg: figCol, alt: q('Cột.', 'Columns.'), text: q('Cùng cột, tính chất gần nhau.', 'Same column, similar behaviour.') }
        ],
        links: [
          { lesson: 'c10-orbitals', note: q('Biết cấu hình electron là tìm được hàng và cột.', 'Know the electron configuration and you find the row and column.') }
        ]
      },
      practice: {
        questions: [
          mc('c10pt-p1', 'find-error',
            q('Một bạn viết: “Neon ở ô 10, sodium ở ô 11, sát nhau nên tính chất gần như nhau.” Bạn nhầm ở đâu?', 'A classmate writes: “Neon is box 10 and sodium box 11, next door, so they behave nearly the same.” Where is the slip?'),
            [
              [q('Neon không có mặt trong bảng tuần hoàn', 'Neon is not in the periodic table'), q('Đề nói neon ở ô mấy?', 'Which box does it give for neon?')],
              [q('Hai ô liền số thì phải giống hệt nhau', 'Boxes with neighbouring numbers must be identical'), q('Một chất khí và một kim loại có giống hệt không?', 'Are a gas and a metal identical?')],
              [q('Sodium phải nằm ở ô trước neon mới đúng', 'Sodium ought to sit before neon'), q('Sodium có nhiều proton hơn hay ít hơn neon?', 'Has sodium more protons than neon, or fewer?')],
              [q('Sodium mở lớp mới, nên sang hàng khác', 'Sodium opens a new shell, so it starts a row'), q('Neon đủ tám, còn sodium có một electron lẻ.', 'Neon has a full eight; sodium has a lone electron.'), true]
            ],
            q('Neon hầu như không phản ứng với gì, còn sodium gặp nước là phản ứng dữ dội. Chỉ cách nhau một proton.', 'Neon reacts with almost nothing, while sodium reacts violently with water. They are one proton apart.'),
            { svg: figP1, alt: q('Ô neon rồi tới ô sodium.', 'Neon, then sodium.') }),
          mc('c10pt-p2', 'what-if',
            q('Hạt nhân vàng có 79 proton. Nếu lấy được một proton ra khỏi hạt nhân ấy thì sao?', 'A gold nucleus has 79 protons. What if you could take one proton out of it?'),
            [
              [q('Vẫn là vàng, chỉ nhẹ đi một chút', 'Still gold, just a little lighter'), q('Cái gì quyết định tên nguyên tố?', 'What decides the name of an element?')],
              [q('Thành nguyên tố ở ô 80 là thuỷ ngân', 'It becomes element 80, mercury'), q('Bớt đi thì số ô tăng hay giảm?', 'Taking away: does the number rise or fall?')],
              [q('Thành nguyên tố ở ô 78 là platinum', 'It becomes element 78, platinum'), q('Đổi số proton là đổi luôn nguyên tố.', 'Change the protons and you change the element.'), true],
              [q('Thành ion vàng mang điện tích âm', 'It becomes a negative gold ion'), q('Ion sinh ra khi thêm bớt hạt nào?', 'Which particle is gained or lost to make an ion?')]
            ],
            q('Phản ứng hoá học không làm được việc này, chỉ có phản ứng hạt nhân. Vì vậy các nhà giả kim xưa đun mãi vẫn không ra vàng.', 'No chemical reaction can do this, just nuclear ones. That is why the old alchemists boiled and boiled and never got gold.'),
            { svg: figP2, alt: q('Ô vàng và một proton bay ra.', 'The gold box and one proton leaving.') }),
          mc('c10pt-p3', 'explain',
            q('Strontium phóng xạ lọt vào cơ thể thì nằm lại trong xương nhiều năm. Vì sao lại là xương?', 'Radioactive strontium that gets into the body stays in the bones for years. Why the bones?'),
            [
              [q('Vì xương là chỗ lạnh nhất trong cơ thể nên giữ được lâu', 'Bones are the coldest place in the body, so it keeps well'), q('Nhiệt độ trong người có chênh nhau nhiều không?', 'Does the temperature inside you vary much?')],
              [q('Vì nó ngay dưới calcium, cơ thể tưởng là calcium', 'It sits just below calcium, and the body mistakes it'), q('Cùng nhóm, cùng có hai electron ngoài.', 'Same group, two outer electrons each.'), true],
              [q('Vì strontium nặng nên cứ chìm dần xuống tận bàn chân', 'Strontium is heavy, so it slowly sinks down to the feet'), q('Chất tan trong máu có tự chìm xuống chân không?', 'Do things dissolved in blood sink to the feet?')],
              [q('Vì xương hút mọi kim loại y như nam châm hút đinh sắt', 'Bones attract all metals the way a magnet attracts nails'), q('Lại gần nam châm, xương con có bị hút không?', 'Is your arm pulled by a magnet?')]
            ],
            q('Vì thế sau tai nạn hạt nhân người ta kiểm tra sữa rất kĩ. Strontium thường trong thức ăn thì không phóng xạ và rất ít.', 'So after a nuclear accident milk is checked with great care. Ordinary strontium in food is not radioactive, and there is little of it.'),
            { svg: figP3, alt: q('Hai ô Ca, Sr và khúc xương.', 'The Ca and Sr boxes and a bone.') }),
          {
            id: 'c10pt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một nguyên tử trung hoà có bốn lớp electron: 2, 8, 18, 7. Nó nằm ở ô số mấy?', 'A neutral atom has four electron shells: 2, 8, 18, 7. Which box number is it in?'),
            figure: { svg: figP4, alt: q('Bốn lớp electron.', 'Four electron shells.') },
            answer: 35, tolerance: 0, unit: q('(số ô)', '(box)'),
            commonErrors: [
              { value: 28, feedback: q('Con cộng ba lớp trong. Còn lớp ngoài cùng?', 'You added the inner three. What about the outer shell?') },
              { value: 7, feedback: q('Đó là số electron lớp ngoài, cho biết nhóm. Số ô là gì?', 'That is the outer count, giving the group. What is the box number?') }
            ],
            wrongFeedback: q('Số electron bằng số hạt nào trong hạt nhân?', 'The electrons equal which particles in the nucleus?'),
            hint: q('Cộng cả bốn lớp.', 'Add all four shells.'),
            explain: q('2 + 8 + 18 + 7 = 35. Đó là bromine: chu kì bốn, nhóm VIIA, họ hàng của chlorine.', '2 + 8 + 18 + 7 = 35. It is bromine: row four, group VIIA, a cousin of chlorine.')
          },
          {
            id: 'c10pt-p5', type: 'order', kind: 'predict',
            prompt: q('Biết số ô của bốn nguyên tố. Xếp theo số lớp electron tăng dần.', 'You know the box numbers of four elements. Put them in order of electron shells, fewest first.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Helium, ô số hai', 'Helium, box two') },
              { text: q('Nitrogen, ô số bảy', 'Nitrogen, box seven') },
              { text: q('Silicon, ô số mười bốn', 'Silicon, box fourteen') },
              { text: q('Calcium, ô số hai mươi', 'Calcium, box twenty') }
            ],
            wrongFeedback: q('Lớp đầu chứa tối đa mấy electron, lớp sau mấy?', 'How many fit in the first shell? The next?'),
            hint: q('Một, hai, ba, bốn lớp.', 'One, two, three, four shells.'),
            explain: q('Số lớp chính là số chu kì, nên bốn nguyên tố này nằm ở bốn hàng khác nhau, từ trên xuống.', 'The number of shells is the period, so these four sit in four different rows, top to bottom.')
          },
          mc('c10pt-p6', 'compute',
            q('Hàng thứ sáu của bảng bắt đầu ở ô 55 và kết thúc ở ô 86. Hàng ấy có bao nhiêu nguyên tố?', 'The sixth row of the table starts at box 55 and ends at box 86. How many elements are in it?'),
            [
              [q('32', '32'), q('86 − 55 = 31, cộng thêm chính ô đầu.', '86 − 55 = 31, plus the first box itself.'), true],
              [q('31', '31'), q('Từ ô 1 tới ô 3 có mấy ô? Con trừ ra được mấy?', 'From box 1 to box 3, how many boxes? What do you get by subtracting?')],
              [q('141', '141'), q('Hai số ấy cần cộng hay trừ?', 'Should those be added or subtracted?')],
              [q('33', '33'), q('Con cộng dư rồi. Thử lại với hàng ba ô xem.', 'You added too many. Try it with a row of three.')]
            ],
            q('Hàng này dài vì có thêm khối f. Người ta thường cắt mười mấy ô ấy đặt xuống dưới cho bảng vừa trang giấy.', 'This row is long since it includes the f block. Those boxes are usually cut out and placed below so the table fits the page.'),
            { svg: figP6, alt: q('Một hàng ô dài.', 'A long row of boxes.') })
        ]
      },
      apply: {
        intro: q('Chai nước “nguyên tố mới”, tờ lịch tháng, và lời than của em họ.', 'Water with a “new element”, a calendar, and a cousin’s sigh.'),
        questions: [
          mc('c10pt-a1', 'real-world',
            q('Trên mạng rao nước uống chứa “nguyên tố mới, chưa có trong bảng tuần hoàn, chữa bách bệnh”. Bác con định mua. Con nói gì?', 'Online someone sells water with “a new element, not yet in the periodic table, that cures all”. Your uncle wants to buy it. What do you say?'),
            [
              [q('Không mua: ô 1 tới 118 đã kín, nguyên tố mới tan rã tức thì', 'Do not buy: boxes 1 to 118 are full, and new ones decay at once'), q('Không thể có chai nào chứa nổi thứ ấy.', 'No bottle could ever hold such a thing.'), true],
              [q('Mua thử một chai nhỏ thôi, vì thứ mới thì chắc phải tốt hơn', 'Buy just one small bottle, as new things must surely be better'), q('Con có uống thứ mà chẳng ai biết là gì không?', 'Would you drink something nobody can name?')],
              [q('Mua về để dành, chờ các nhà khoa học tìm ra công dụng của nó', 'Buy it and keep it until scientists find out what it is good for'), q('Người bán lấy nguyên tố ấy từ đâu ra?', 'Where would the seller get that element?')],
              [q('Chỉ mua khi có nhiều người nổi tiếng khen, vì họ đều đã uống', 'Buy it once many famous people praise it, as they all drink it'), q('Người nổi tiếng được trả tiền để khen thì sao?', 'What if they are paid to praise it?')]
            ],
            q('Câu “chữa bách bệnh” tự nó đã là dấu hiệu lừa. Có bệnh thì đi khám, đừng bỏ thuốc bác sĩ cho.', '“Cures all” is itself the sign of a scam. If ill, see a doctor, and never drop prescribed medicine.'),
            { svg: figA1, alt: q('Chai nước và mấy ô nguyên tố.', 'A bottle of water and some element boxes.') }),
          mc('c10pt-a2', 'connect',
            q('Trên tờ lịch tháng, các ngày cùng một cột đều là Chủ nhật, ngày nào cũng được nghỉ học. Giống ý nào trong bài?', 'On a month calendar, the days in one column are all Sundays, each with no school. Which idea here is that like?'),
            [
              [q('Cùng hàng thì cùng số lớp', 'Same row, same shells'), q('Các ngày trong một tuần có giống nhau không?', 'Are the days in a week all alike?')],
              [q('Bớt proton thì đổi ô', 'Lose a proton, change box'), q('Ở đây có gì bị bớt đi không?', 'Is anything being removed here?')],
              [q('Argon nặng mà đứng trước', 'Argon is heavier yet first'), q('Chuyện này có nói tới nặng nhẹ không?', 'Is weight part of this story?')],
              [q('Cùng nhóm thì tính chất giống', 'Same group, same behaviour'), q('Cứ sau một vòng, tính chất lại lặp lại.', 'After each round the behaviour returns.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tuần nào cũng bảy ngày, còn các hàng của bảng dài ngắn khác nhau.', 'The picture breaks at one point: every week has seven days, while the rows of the table differ in length.'),
            { svg: figA2, alt: q('Tờ lịch có một cột tô đỏ.', 'A calendar with one red column.') }),
          {
            id: 'c10pt-a3', type: 'open', kind: 'explain',
            prompt: q('Em họ than: “Phải học thuộc cả bảng tuần hoàn mới giỏi Hoá, em chịu thôi.” Con khuyên em sao?', 'Your cousin sighs: “To be good at chemistry I must learn the whole table by heart. I give up.” What do you advise?'),
            figure: { svg: figA3, alt: q('Một người và tấm bảng nhiều ô.', 'A person and a table of boxes.') },
            points: [
              q('Bảng làm ra để tra, không phải để thuộc hết.', 'The table is there to look things up.'),
              q('Hiểu cách xếp thì đoán được tính chất.', 'Know how it is arranged and you can predict.'),
              q('Hay gặp vài chục nguyên tố thì tự nhớ dần.', 'You soon remember the few dozen you meet often.')
            ],
            model: q('Con nói bảng giống tấm bản đồ: biết đọc thì tìm được đường, không cần thuộc mọi con phố. Nhìn hàng là biết mấy lớp electron, nhìn cột là biết lớp ngoài có mấy electron, từ đó đoán nó phản ứng ra sao. Vài chục nguyên tố hay gặp thì làm bài nhiều sẽ tự nhớ.', 'I would say the table is like a map: if you can read it you find your way, without knowing every street. The row tells the shells, the column tells the outer electrons, and from that you guess how it reacts. The few dozen common ones stick by themselves as you practise.'),
            explain: q('Nhiều kì thi cho dùng bảng tuần hoàn. Con hỏi thầy cô xem kì thi của mình có cho không.', 'Many exams let you use a periodic table. Ask your teacher whether yours does.')
          }
        ],
        mission: q('Chọn một nguyên tố con thích. Tìm ô của nó, rồi kể cho cả nhà: nó có mấy lớp electron, ở đâu trong nhà mình?', 'Pick an element you like. Find its box, then tell the family how many shells it has and where it is in your home.')
      },
      review: {
        cards: [
          { id: 'c10pt-r1', front: q('Bảng tuần hoàn xếp theo gì?', 'What orders the periodic table?'), back: q('Theo số proton tăng dần.', 'Rising number of protons.') },
          { id: 'c10pt-r2', front: q('Chu kì cho biết gì?', 'What does the period tell?'), back: q('Số lớp electron.', 'The number of electron shells.') },
          { id: 'c10pt-r3', front: q('Vì sao cùng nhóm A thì giống nhau?', 'Why are group mates alike?'), back: q('Cùng số electron hoá trị.', 'They have the same valence electrons.') },
          { id: 'c10pt-r4', front: q('Khối d nằm ở đâu?', 'Where is the d block?'), back: q('Ở giữa bảng, thuộc các nhóm B.', 'In the middle, among the B groups.') },
          { id: 'c10pt-r5', front: q('Vì sao Mendeleev để ô trống?', 'Why did Mendeleev leave gaps?'), back: q('Cho nguyên tố chưa tìm ra, và ông đoán đúng.', 'For undiscovered elements, and he was right.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
