/* Lesson: c12-mechanism — Cơ chế phản ứng hữu cơ (Chuyên đề Hoá học 12). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-mechanism/bond-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OILC = '#fcd34d';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function el(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + BL + '"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function plus(x, y, r) { return ball(x, y, r, '#fecaca') + path('M' + (x - r / 2) + ',' + y + ' H' + (x + r / 2) + ' M' + x + ',' + (y - r / 2) + ' V' + (y + r / 2), RD, 4); }
  function minus(x, y, r) { return ball(x, y, r, '#bfdbfe') + path('M' + (x - r / 2) + ',' + y + ' H' + (x + r / 2), BL, 4); }
  function oil(x, lid) { return '<path d="M' + (x - 8) + ',28 H' + (x + 8) + ' V42 Q' + (x + 20) + ',48 ' + (x + 20) + ',60 V102 H' + (x - 20) + ' V60 Q' + (x - 20) + ',48 ' + (x - 8) + ',42 Z" fill="' + OILC + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + (lid === false ? '' : rect(x - 11, 20, 22, 11, '#475569', 2)); }
  function sun(x, y) { return ball(x, y, 13, '#fde047') + path('M' + x + ',' + (y - 18) + ' V' + (y - 25) + ' M' + (x + 18) + ',' + y + ' H' + (x + 25) + ' M' + (x - 18) + ',' + y + ' H' + (x - 25) + ' M' + x + ',' + (y + 18) + ' V' + (y + 25), '#eab308', 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(oil(72) + sep(108) + '<path d="M140,38 Q160,72 152,86 Q140,98 128,86 Q120,72 140,38 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + '<circle cx="208" cy="64" r="22" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M208,52 V64 H217', INK, 4) + sep(244) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figStory = centred(ball(60, 64, 14, '#e2e8f0') + path('M75,64 H89', INK, 5) + ball(104, 64, 14, '#fde68a') + sep(134) + ball(162, 64, 14, '#e2e8f0') + ball(214, 64, 14, '#fde68a') + sep(244) + ball(272, 64, 14, '#e2e8f0') + path('M287,64 H301', GN, 6) + ball(316, 64, 14, '#c4b5fd'), 12);
  var figEven = centred(ball(62, 64, 15, '#fde68a') + el(82, 58) + el(92, 70) + ball(112, 64, 15, '#fde68a') + sep(142) + ball(172, 64, 15, '#fde68a') + el(196, 64) + path('M212,40 V88', RD, 5) + el(228, 64) + ball(252, 64, 15, '#fde68a'), 43);
  var figUneven = centred(ball(62, 64, 15, '#e2e8f0') + el(82, 58) + el(92, 70) + ball(112, 64, 15, '#fde68a') + sep(142) + plus(174, 64, 15) + path('M206,40 V88', RD, 5) + el(222, 56) + el(222, 72) + minus(248, 64, 15), 45);

  /* learning part 2 */
  var figNu = card(minus(66, 64, 17) + el(90, 56) + el(90, 72) + arr(102, 134, 64, INK) + plus(162, 64, 17) + sep(196) + tick(230, 62), 126);
  var figEl = card(plus(66, 64, 17) + arr(94, 126, 64, INK) + el(142, 56) + el(142, 72) + minus(166, 64, 17) + sep(200) + tick(234, 62), 126);
  var figSwap = centred(minus(60, 64, 14) + arr(80, 100, 64, INK) + ball(122, 64, 14, '#e2e8f0') + path('M137,64 H149', INK, 5) + ball(164, 64, 14, '#fb923c') + sep(194) + minus(220, 64, 14) + path('M235,64 H247', GN, 6) + ball(262, 64, 14, '#e2e8f0') + arr(286, 306, 64, INK) + ball(328, 64, 14, '#fb923c'), 6);

  /* where you meet it */
  var figPlastic = centred([52, 74, 96, 118, 140, 162].map(function (x, i) { return ball(x, i % 2 ? 72 : 56, 11, '#86efac'); }).join('') + sep(186) + '<path d="M206,44 H250 L244,102 H212 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + path('M216,44 Q216,26 228,26 Q240,26 240,44', INK, 4), 55);
  var figDrug = centred('<ellipse cx="74" cy="64" rx="26" ry="16" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M74,49 V79', INK, 3) + sep(118) + arr(132, 160, 64, INK) + sep(174) + '<path d="M194,34 H250 V94 H194 V76 H214 V52 H194 Z" fill="#c4b5fd" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + ball(204, 64, 10, '#fff'), 51);

  /* questions */
  var figC1 = card(rect(48, 40, 52, 60, '#334155', 4) + sep(118) + rect(186, 40, 48, 60, '#e0f2fe', 4) + sun(150, 52) + sep(252) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(minus(74, 64, 18) + sep(110) + '<path d="M144,36 Q164,68 156,84 Q144,96 132,84 Q124,68 144,36 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>' + sep(178) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(minus(74, 64, 18) + sep(110) + plus(140, 42, 13) + minus(140, 86, 13) + sep(170) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(sun(78, 64) + sep(118) + ball(148, 64, 15, '#fde68a') + el(172, 64) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(minus(62, 64, 13) + sep(90) + ball(150, 64, 11, '#e2e8f0') + ball(128, 42, 17, '#94a3b8') + ball(128, 86, 17, '#94a3b8') + ball(172, 40, 17, '#94a3b8') + ball(180, 78, 12, '#fb923c') + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(oil(74) + sep(112) + rect(130, 74, 60, 26, '#cbd5e1', 4) + path('M124,70 H196', INK, 6) + ball(160, 87, 8, '#fff') + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(70, 64, 15, '#fde68a') + el(94, 64) + sep(114) + path('M150,40 Q176,40 176,64 Q176,90 150,90 Q126,90 126,66 M118,74 L126,64 L136,72', INK, 5) + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(oil(74, false) + sep(110) + sun(148, 64) + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card([54, 90, 126, 162].map(function (x) { return ball(x, 48, 10, '#fcd9b6') + path('M' + x + ',60 V94', INK, 5); }).join('') + path('M66,40 H78 M102,40 H114 M138,40 H150', BL, 4) + sep(188) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(rect(52, 44, 44, 58, '#fdba74', 5) + rect(48, 28, 52, 15, '#fff', 3) + sep(118) + ball(146, 52, 9, '#fb923c') + ball(168, 66, 9, '#fb923c') + ball(146, 84, 9, '#fb923c') + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ball(60, 64, 14, '#fde68a') + el(82, 64) + path('M96,42 V86', RD, 5) + el(110, 64) + ball(132, 64, 14, '#fde68a') + sep(162) + minus(188, 64, 14) + arr(210, 236, 64, INK) + plus(260, 64, 14) + sep(290) + tick(322, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-mechanism',
    version: 1,
    minutes: 45,
    summary: q('Cơ chế kể phản ứng từng bước: liên kết đứt đều ra gốc tự do, đứt lệch ra ion. Chỗ dư electron tìm chỗ thiếu electron.', 'A mechanism tells a reaction step by step: even splits give radicals, uneven ones give ions. Electron-rich spots seek electron-poor ones.'),
    terms: [q('cơ chế phản ứng', 'reaction mechanism'), q('gốc tự do', 'free radical'), q('tác nhân nucleophile', 'nucleophile'), q('tác nhân electrophile', 'electrophile')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguyễn Phúc Hậu', verified: '2026-12-27', title: q('Chuyên đề Hoá học 12: Cơ chế phản ứng hữu cơ', 'Grade 12 special topic: organic mechanisms (Vietnamese)'), url: 'https://www.youtube.com/watch?v=8Lqndz3OwSM' },
      { kind: 'video', lang: 'en', source: 'Chemistorian', verified: '2026-12-27', title: q('Phim hoạt hình: phản ứng thế gốc tự do (tiếng Anh)', 'An animated explanation of free radical substitution'), url: 'https://www.youtube.com/watch?v=-BwJtqXO98E' }
    ],
    steps: {
      hook: {
        scenario: q('Dầu ăn để lâu sẽ hôi vì gặp oxygen. Vậy mà cả chai chỉ cần pha chút xíu vitamin E, chừng một phần năm nghìn, là lâu hôi hơn hẳn.', 'Cooking oil slowly goes bad as it meets oxygen. Yet a trace of vitamin E, about one part in five thousand, keeps a whole bottle good for much longer.'),
        prompt: q('Ít vậy sao giữ được cả chai?', 'How can so little guard so much?'),
        figure: { svg: figHook, alt: q('Chai dầu, giọt vitamin, đồng hồ.', 'A bottle of oil, a drop of vitamin, a clock.') },
        options: [
          { text: q('Nó nổi lên thành lớp che kín mặt', 'It floats up as a tight lid') },
          { text: q('Nó chặn dây chuyền ngay từ đầu', 'It stops the chain at the start') },
          { text: q('Nó hút hết oxygen trong chai', 'It soaks up all the oxygen') }
        ],
        answer: 2,
        reveal: q('Dầu hỏng theo kiểu dây chuyền. Một mảnh phân tử rất háu, gọi là gốc tự do, giật nguyên tử H của phân tử bên cạnh. Phân tử ấy thành gốc mới, lại đi giật tiếp. Vitamin E nhường H cho gốc, rồi ngồi yên. Dây đứt ở đó, bao nhiêu phân tử dầu phía sau được yên.', 'Oil spoils by a chain. A greedy fragment called a radical snatches an H atom from a neighbour, which becomes a new radical and snatches in turn. Vitamin E gives a radical its H and then sits quiet. The chain ends there, and the oil down the line is spared.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-mechanism/bond-lab',
        tasks: [
          { id: 'c12me-t1', auto: true, text: q('Mở Đứt kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it splits. Get 4 cases right on the first guess.') },
          { id: 'c12me-t2', auto: true, text: q('Mở Nó đi tìm ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Whom it seeks. Get 4 cases right on the first guess.') },
          { id: 'c12me-t3', auto: false, text: q('Cắt đôi quả táo. Chà nước chanh lên một nửa. Một giờ sau nửa nào nâu hơn? Làm xong thì đánh dấu.', 'Halve an apple. Rub lemon juice on one half. Which is browner an hour later? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Liên kết đứt thế nào', 'How bonds break'), items: [
              { svg: figStory, alt: q('Hai nguyên tử nối, tách, rồi nối với nguyên tử khác.', 'Two atoms joined, parted, then joined to another.'), text: q('Phản ứng là **liên kết cũ đứt**, **liên kết mới nối**. **Cơ chế** kể chuyện đó **từng bước**.', 'A reaction means **old bonds break** and **new ones form**. A **mechanism** tells it **step by step**.') },
              { svg: figEven, alt: q('Đứt ở giữa, mỗi bên giữ một electron.', 'Split in the middle, one electron each.'), text: q('**Đứt đều**: mỗi bên giữ **một electron**, thành **gốc tự do**. Gốc rất háu, gặp ai giật nấy.', '**Even split**: each side keeps **one electron** and becomes a **radical**, greedy for whatever it meets.') },
              { svg: figUneven, alt: q('Một bên thành ion dương, bên kia giữ đôi electron.', 'One side turns plus, the other keeps the pair.'), text: q('**Đứt lệch**: một bên **ôm cả đôi** electron, thành **ion âm**. Bên kia thành **ion dương**.', '**Uneven split**: one side **takes the pair** and turns into a **minus ion**. The other is left **plus**.') }
          ] },
          { type: 'check', question: mc('c12me-c1', 'explain',
            q('Trộn methane với chlorine: để trong tối thì im lìm, mang ra nắng thì phản ứng ngay. Nắng làm gì?', 'Mix methane and chlorine: in the dark nothing happens, in sunlight they react at once. What did the light do?'),
            [
              [q('Nó làm cho nước ở trong bình bay hơi hết sạch', 'It boiled away the water in the jar'), q('Trong bình có nước không?', 'Was there any water in the jar?')],
              [q('Nó bẻ phân tử Cl₂ thành hai gốc tự do', 'It snapped Cl₂ molecules into two radicals'), q('Liên kết Cl–Cl yếu, một photon là đủ.', 'Cl–Cl is weak: one photon will do.'), true],
              [q('Nó biến methane thành ion dương', 'It turned methane into plus ions'), q('Methane có liên kết lệch điện không?', 'Does methane have lopsided bonds?')],
              [q('Nó hút hai khí lại gần nhau hơn', 'It pulled the two gases much closer together'), q('Hai khí đã trộn đều chưa?', 'Were the gases not already mixed?')]
            ],
            q('Vì vậy thuốc tẩy, oxy già được đựng trong chai đục hoặc sẫm màu, và phải để chỗ tối.', 'That is why bleach and hydrogen peroxide come in cloudy or dark bottles and belong in the dark.'),
            { svg: figC1, alt: q('Bình trong tối và bình dưới nắng.', 'A jar in the dark and one in sunlight.') }) },
          { type: 'chain', title: q('Ai đi tìm ai', 'Who seeks whom'), items: [
              { svg: figNu, alt: q('Hạt âm có đôi electron đi tới hạt dương.', 'A minus particle with a pair heads for plus.'), text: q('**Nucleophile** có đôi electron để cho, như **OH⁻, NH₃**. Nó tìm chỗ **thiếu electron**.', 'A **nucleophile** has a pair to give, like **OH⁻ or NH₃**. It seeks a spot **short of electrons**.') },
              { svg: figEl, alt: q('Hạt dương đi tới chỗ giàu electron.', 'A plus particle heads for electrons.'), text: q('**Electrophile** thiếu electron, như **H⁺, NO₂⁺**. Nó tìm chỗ **giàu electron**, như nối đôi.', 'An **electrophile** lacks electrons, like **H⁺ or NO₂⁺**. It seeks **electron-rich** spots such as double bonds.') },
              { svg: figSwap, alt: q('Hạt âm vào, nguyên tử cam rời đi.', 'A minus particle enters, the orange atom leaves.'), text: q('**Phản ứng thế**: OH⁻ nhào vào C, **Br⁻ rời đi**. Một vào, một ra.', '**Substitution**: OH⁻ goes for the C and **Br⁻ leaves**. One in, one out.') }
          ] },
          { type: 'check', question: mc('c12me-c2', 'predict',
            q('CH₃Br phản ứng với OH⁻ khá nhanh. Nếu thay OH⁻ bằng nước tinh khiết thì phản ứng thế sẽ thế nào?', 'CH₃Br reacts quite fast with OH⁻. If pure water replaces OH⁻, how does the substitution go?'),
            [
              [q('Nhanh hơn, vì nước nhiều hơn hẳn', 'Faster, since there is much more water'), q('Phân tử nước có tích điện âm không?', 'Does a water molecule carry a minus charge?')],
              [q('Không ra gì, vì nước không có electron', 'Not at all, as water has no electrons'), q('O trong nước có đôi electron rảnh không?', 'Has the O in water any free pairs?')],
              [q('Vẫn ra, nhưng chậm hơn rất nhiều', 'Still happens, but far more slowly'), q('Nước có đôi rảnh nhưng không dư điện âm.', 'Water has free pairs but no extra charge.'), true],
              [q('Ra sản phẩm hoàn toàn khác, là muối', 'It gives something else entirely, a salt'), q('Kim loại ở đâu để thành muối?', 'Where is a metal to make a salt?')]
            ],
            q('Cùng một nguyên tử O, nhưng O⁻ “đói” chỗ dương hơn O trung hoà. Chọn chất phản ứng mạnh hay nhẹ là nghề của người tổng hợp thuốc.', 'The same O atom, but O⁻ is hungrier for plus than neutral O. Choosing a strong or mild partner is the craft of making medicines.'),
            { svg: figC2, alt: q('Ion âm và giọt nước.', 'A minus ion and a drop of water.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPlastic, alt: q('Chuỗi hạt dài, túi nhựa.', 'A long chain of beads, a plastic bag.'), text: q('**Túi PE**: một gốc tự do kéo **hàng nghìn ethylene** nối đuôi nhau thành sợi dài.', '**PE bags**: one radical strings **thousands of ethylenes** into a long chain.') },
              { svg: figDrug, alt: q('Viên thuốc, enzyme có mảnh gắn vào.', 'A tablet, an enzyme with a piece attached.'), text: q('**Aspirin** gắn một mảnh nhỏ lên enzyme gây đau, khoá nó lại. Trẻ em **không tự uống** aspirin.', '**Aspirin** sticks a small piece on a pain enzyme and locks it. Children must **never take aspirin on their own**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ electron như viên bi nhảy qua nhảy lại. Thật ra đó là đám mây dịch chuyển dần.', 'Electrons are drawn as beads that hop. Really they are clouds that shift smoothly.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đứt đều, rồi hạt âm đi tìm hạt dương.', 'An even split, then minus seeking plus.') },
        keyPoints: [
          { svg: figEven, alt: q('Đứt đều ra gốc tự do.', 'Even split: radicals.'), text: q('Mỗi bên giữ một electron.', 'Each side keeps one electron.') },
          { svg: figUneven, alt: q('Đứt lệch ra ion.', 'Uneven split: ions.'), text: q('Một bên ôm cả đôi electron.', 'One side takes the pair.') },
          { svg: figNu, alt: q('Dư electron tìm chỗ thiếu.', 'Rich seeks poor.'), text: q('Mũi tên vẽ từ chỗ dư sang chỗ thiếu.', 'The arrow runs from rich to poor.') }
        ],
        links: [
          { lesson: 'c12-ester', note: q('Xà phòng hoá cũng là chuyện OH⁻ nhào vào nguyên tử C đang thiếu electron.', 'Making soap is also OH⁻ going for a carbon short of electrons.') },
          { lesson: 'c12-polymer', note: q('Trùng hợp là phản ứng dây chuyền: gốc này nối vào monomer lại sinh ra gốc dài hơn.', 'Polymerisation is a chain: a radical joins a monomer and becomes a longer radical.') }
        ]
      },
      practice: {
        questions: [
          mc('c12me-p1', 'find-error',
            q('Một bạn viết: “OH⁻ mang điện âm nên nó thích lao vào chỗ âm của phân tử.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “OH⁻ is negative, so it likes to rush at the negative part of a molecule.” Where is the slip?'),
            [
              [q('OH⁻ thật ra mang điện dương', 'OH⁻ is really positive'), q('Dấu trừ trên đầu nó nghĩa là gì?', 'What does its minus sign mean?')],
              [q('Phân tử không bao giờ có chỗ âm', 'Molecules never have a negative part'), q('Trong C–Br, bên nào kéo electron mạnh hơn?', 'In C–Br, which side pulls harder?')],
              [q('OH⁻ chỉ phản ứng với kim loại, không gì khác', 'OH⁻ just reacts with metals, nothing else'), q('Xà phòng được nấu từ dầu với chất gì?', 'What is oil cooked with to make soap?')],
              [q('Cùng dấu thì đẩy nhau, nó tìm chỗ dương', 'Like charges repel; it heads for plus'), q('Trong C–Br, chỗ dương là C.', 'In C–Br the plus side is C.'), true]
            ],
            q('Muốn đoán phản ứng hữu cơ, trước hết hỏi: chỗ nào dư electron, chỗ nào thiếu? Mũi tên luôn vẽ từ chỗ dư sang chỗ thiếu.', 'To predict an organic reaction, first ask where electrons are rich and where they are short. The arrow always runs from rich to short.'),
            { svg: figP1, alt: q('Ion âm, một chỗ dương và một chỗ âm.', 'A minus ion, a plus spot and a minus spot.') }),
          mc('c12me-p2', 'what-if',
            q('Nếu mỗi gốc tự do chỉ phản ứng đúng một lần rồi hết, thì chớp sáng một cái vào methane và chlorine sẽ ra sao?', 'What if each radical reacted just once and was then spent? You flash light once on methane and chlorine.'),
            [
              [q('Bình nổ mạnh hơn bình thường', 'The jar explodes harder than usual'), q('Phản ứng ít lần đi thì mạnh lên hay yếu đi?', 'Fewer reactions: stronger, or weaker?')],
              [q('Mọi thứ y hệt như bây giờ', 'All goes just as it does now'), q('Bây giờ một gốc chạy được mấy vòng?', 'How many rounds does a radical run now?')],
              [q('Chỉ ra vài phân tử rồi dừng hẳn', 'A few molecules form, then it stops'), q('Không có dây chuyền thì mỗi photon chỉ làm được chút xíu.', 'With no chain each photon does very little.'), true],
              [q('Methane tự tách thành than và khí', 'Methane falls apart into soot and gas'), q('Có gì đủ nóng để tách methane không?', 'Is anything hot enough to split methane?')]
            ],
            q('Thật ra mỗi vòng lại sinh ra một gốc mới, nên một photon kéo theo hàng nghìn phản ứng. Đó là phản ứng dây chuyền.', 'Really each round makes a fresh radical, so one photon sets off thousands of reactions. That is a chain reaction.'),
            { svg: figP2, alt: q('Mặt trời và một gốc tự do.', 'The Sun and a radical.') }),
          mc('c12me-p3', 'explain',
            q('Nguyên tử C gắn Br, xung quanh là ba nhánh to. OH⁻ rất khó nhào vào C. Vì sao?', 'A carbon holding Br is ringed by three bulky branches. OH⁻ finds it very hard to reach the carbon. Why?'),
            [
              [q('Ba nhánh to hút sạch electron của OH⁻', 'The big branches suck the electrons off the OH⁻'), q('Nhánh carbon có thích giành electron của O không?', 'Do carbon branches win electrons from O?')],
              [q('Ba nhánh to che kín, OH⁻ không có lối vào', 'The big branches crowd it and leave OH⁻ no way in'), q('Giống cửa bị ba cái tủ chắn.', 'Like a door blocked by three wardrobes.'), true],
              [q('Ba nhánh to làm cho C không còn gắn với Br', 'The big branches make the carbon let go of Br first'), q('Đề nói C đang gắn với gì?', 'What does the question say the carbon holds?')],
              [q('Ba nhánh to nặng nên kéo phân tử chìm xuống', 'The big branches are heavy and sink the molecule'), q('Chìm trong dung dịch thì có hết phản ứng không?', 'Does sinking stop a reaction?')]
            ],
            q('Những phân tử này đi đường khác: Br tự rời đi trước, để lại C dương, rồi OH⁻ mới vào. Cùng sản phẩm mà hai câu chuyện.', 'Such molecules take another road: Br leaves first, a positive carbon remains, then OH⁻ comes in. Same product, two stories.'),
            { svg: figP3, alt: q('OH⁻ và nguyên tử C bị các nhánh to vây quanh.', 'OH⁻ and a carbon ringed by big branches.') }),
          {
            id: 'c12me-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi kg dầu ăn cần 200 mg vitamin E để lâu hôi. Chai dầu nặng 900 g. Cần bao nhiêu mg?', 'Each kg of cooking oil needs 200 mg of vitamin E to keep well. A bottle holds 900 g. How many mg?'),
            figure: { svg: figP4, alt: q('Chai dầu và cái cân.', 'A bottle of oil and scales.') },
            answer: 180, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 180000, feedback: q('Con quên đổi g ra kg. Chừng ấy là 180 g rồi đó?', 'You forgot to turn g into kg. Is that not 180 g?') },
              { value: 4.5, feedback: q('Con chia rồi. Dầu ít hơn 1 kg thì cần ít hơn 200 mg một chút thôi chứ?', 'You divided. For a bit under 1 kg, should it not be a bit under 200 mg?') }
            ],
            wrongFeedback: q('900 g là mấy kg?', 'How many kg is 900 g?'),
            hint: q('0,9 × 200.', '0.9 × 200.'),
            explain: q('0,9 × 200 = 180 (mg), chỉ nặng chừng vài hạt đậu xanh. Ít vậy mà đủ, vì nó làm đứt dây chuyền.', '0.9 × 200 = 180 (mg), about the weight of a few mung beans. So little is enough because it ends chains.')
          },
          {
            id: 'c12me-p5', type: 'order', kind: 'predict',
            prompt: q('Clo hoá methane: xếp chuyện của các gốc tự do.', 'Chlorine reacts with methane. Put the radicals’ story in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nắng bẻ Cl₂ thành hai gốc Cl', 'Light snaps Cl₂ into two Cl radicals') },
              { text: q('Gốc Cl giật một H của CH₄', 'A Cl radical takes an H from CH₄') },
              { text: q('Gốc CH₃ giật một Cl của Cl₂', 'The CH₃ radical takes a Cl from Cl₂') },
              { text: q('Hai gốc gặp nhau, dây dừng', 'Two radicals meet and the chain ends') }
            ],
            wrongFeedback: q('Gốc CH₃ từ đâu ra?', 'Where does the CH₃ radical come from?'),
            hint: q('Nắng, giật H, giật Cl, gặp nhau.', 'Light, take H, take Cl, meet.'),
            explain: q('Bước hai và bước ba lặp đi lặp lại hàng nghìn lần, rồi mới tới bước cuối.', 'Steps two and three repeat thousands of times before the last one.')
          },
          mc('c12me-p6', 'compute',
            q('Một gốc tự do chạy trung bình 2000 vòng, mỗi vòng ra 1 phân tử sản phẩm. 30 gốc thì ra bao nhiêu phân tử?', 'A radical runs 2000 rounds on average, making 1 product molecule each round. How many molecules from 30 radicals?'),
            [
              [q('60 nghìn', '60 thousand'), q('2000 × 30 = 60 nghìn.', '2000 × 30 = 60 thousand.'), true],
              [q('6 nghìn', '6 thousand'), q('Con thử đếm lại số 0 xem?', 'Will you count the zeros again?')],
              [q('2030', '2030'), q('Mỗi gốc chạy riêng 2000 vòng hay cả nhóm?', 'Does each run 2000 rounds, or all together?')],
              [q('2 nghìn', '2 thousand'), q('Đó mới là của một gốc.', 'That is from just one radical.')]
            ],
            q('Bởi vậy bắt được một gốc là chặn được hàng nghìn phản ứng chưa kịp xảy ra.', 'So catching one radical prevents thousands of reactions that have yet to happen.'),
            { svg: figP6, alt: q('Một gốc tự do và vòng lặp.', 'A radical and a loop.') })
        ]
      },
      apply: {
        intro: q('Can dầu cạnh bếp, tin đồn trong lớp, và lọ thuốc của dì.', 'The oil can by the stove, a class rumour, and Auntie’s pill jar.'),
        questions: [
          mc('c12me-a1', 'real-world',
            q('Nhà con mua can dầu 5 lít, dùng cả tháng, để mở nắp cạnh bếp chỗ nắng chiếu. Dầu mau hôi. Nên sửa gì?', 'Your family buys oil in a 5 litre can that lasts a month, left open by the stove in the sun. It soon smells. What should change?'),
            [
              [q('Rót ra chai nhỏ, đậy kín, để chỗ tối và mát, còn can thì cất đi', 'Pour some into a small bottle, close it, keep it dark and cool'), q('Bớt nắng, bớt oxygen, bớt nóng thì ít gốc tự do.', 'Less light, oxygen and heat mean fewer radicals.'), true],
              [q('Cứ để như cũ, khi nào thấy hôi thì đun sôi lên là lại thơm', 'Leave it as it is, and boil it once it smells to make it fresh'), q('Chất hôi đã sinh ra có quay về thành dầu không?', 'Do the smelly products turn back into oil?')],
              [q('Cho thêm nước vào can để dầu loãng ra thì sẽ lâu bị hôi hơn', 'Add water to the can so that thinner oil keeps for longer'), q('Dầu với nước có tan vào nhau không?', 'Do oil and water mix?')],
              [q('Để ngay sát bếp hơn nữa cho hơi nóng đuổi hết mùi hôi đi', 'Move it nearer the stove so the heat drives the smell off'), q('Nóng làm phản ứng nhanh lên hay chậm lại?', 'Does heat speed reactions up, or slow them?')]
            ],
            q('Dầu đã có mùi hắc thì bỏ, đừng tiếc. Để dầu nguội rồi cho vào chai cũ bỏ rác, đừng đổ xuống bồn rửa vì sẽ tắc ống.', 'If oil smells sharp, throw it out. Let it cool, put it in an old bottle and bin it. Never pour it down the sink, as it clogs pipes.'),
            { svg: figA1, alt: q('Chai dầu mở nắp và mặt trời.', 'An open oil bottle and the Sun.') }),
          mc('c12me-a2', 'connect',
            q('Tin đồn chạy từ bạn này sang bạn kia, mãi không dứt. Cô gặp đúng bạn đang kể, dặn một câu, thế là tin tắt. Giống ý nào?', 'A rumour runs from child to child without end. The teacher finds whoever is telling it now, says a word, and it dies. Which idea is that like?'),
            [
              [q('Cực âm tìm cực dương', 'Minus looks for plus'), q('Có ai tìm người trái dấu với mình không?', 'Is anyone looking for an opposite?')],
              [q('Đứt lệch thì ra ion', 'Uneven splits make ions'), q('Có ai ôm hết phần của người kia không?', 'Does someone take the other’s share?')],
              [q('Nhánh to che mất lối', 'Big branches block the way'), q('Có ai đứng chắn cửa không?', 'Is anyone blocking a door?')],
              [q('Bắt một gốc, dứt dây', 'Catch one, end the chain'), q('Vitamin E trong dầu làm đúng việc của cô.', 'Vitamin E in oil does the teacher’s job.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tin đồn có thể tách ra nhiều nhánh, còn ở đây mỗi gốc thường chỉ đẻ ra một gốc mới.', 'The picture breaks at one point: a rumour can branch many ways, while here each radical usually makes just one new radical.'),
            { svg: figA2, alt: q('Bốn bạn chuyền tin cho nhau.', 'Four children passing a message.') }),
          {
            id: 'c12me-a3', type: 'open', kind: 'explain',
            prompt: q('Quảng cáo: “Viên chống oxy hoá diệt sạch gốc tự do.” Dì định uống gấp năm liều cho trẻ lâu. Con nói gì?', 'An advert: “Antioxidant pills wipe out free radicals.” Your aunt plans five times the dose to stay young. What do you say?'),
            figure: { svg: figA3, alt: q('Lọ thuốc và các viên.', 'A pill jar and pills.') },
            points: [
              q('Cơ thể tự có cách bắt gốc tự do.', 'The body has its own radical catchers.'),
              q('Uống liều cao chưa thấy ngừa bệnh.', 'High doses have not been shown to prevent illness.'),
              q('Có loại uống nhiều còn hại.', 'Some do harm in large amounts.')
            ],
            model: q('Con nói dì ơi, cơ thể mình có sẵn chất bắt gốc tự do, mà bạch cầu còn dùng gốc tự do để giết vi khuẩn nữa. Người ta thử trên rất nhiều người, uống liều cao không ngừa được bệnh, có loại còn hại. Dì ăn rau quả, còn muốn uống viên thì hỏi bác sĩ trước.', 'I would say our bodies already catch radicals, and white blood cells even use them to kill germs. Large trials found high doses did not prevent disease, and some did harm. Eat fruit and vegetables, Auntie, and ask a doctor before taking pills.'),
            explain: q('Người hút thuốc uống beta-carotene liều cao lại dễ bị ung thư phổi hơn. Chất tốt trong rau không có nghĩa là viên liều cao cũng tốt.', 'Smokers taking high-dose beta-carotene had more lung cancer. Good in vegetables does not mean good as a strong pill.')
          }
        ],
        mission: q('Đọc nhãn chai dầu ăn, gói mì, bánh quy: tìm chữ “chất chống oxy hoá” hoặc các mã E300, E306, E320.', 'Read the labels on oil, noodles and biscuits: look for “antioxidant” or the codes E300, E306, E320.')
      },
      review: {
        cards: [
          { id: 'c12me-r1', front: q('Cơ chế phản ứng là gì?', 'What is a reaction mechanism?'), back: q('Câu chuyện từng bước: liên kết nào đứt, liên kết nào nối.', 'The step-by-step story of which bonds break and form.') },
          { id: 'c12me-r2', front: q('Gốc tự do sinh ra khi nào?', 'When do radicals form?'), back: q('Khi liên kết đứt đều, mỗi bên giữ một electron.', 'When a bond splits evenly, one electron each.') },
          { id: 'c12me-r3', front: q('Nucleophile đi tìm gì?', 'What does a nucleophile seek?'), back: q('Chỗ thiếu electron.', 'A spot short of electrons.') },
          { id: 'c12me-r4', front: q('Electrophile đi tìm gì?', 'What does an electrophile seek?'), back: q('Chỗ giàu electron, như nối đôi.', 'An electron-rich spot, such as a double bond.') },
          { id: 'c12me-r5', front: q('Vì sao chút vitamin E giữ được cả chai dầu?', 'Why does a trace of vitamin E guard a bottle of oil?'), back: q('Nó bắt gốc tự do, dứt phản ứng dây chuyền.', 'It catches radicals and ends the chain.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
