/* Lesson: p12-rectifier — Diode, chỉnh lưu dòng điện xoay chiều (Chuyên đề Vật lí 12). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-rectifier/diode-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#fb923c';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function dio(x, y, k, c) { return '<path d="M' + (x - 11 * k) + ',' + (y - 13) + ' V' + (y + 13) + ' L' + (x + 11 * k) + ',' + y + ' Z" fill="' + (c || OR) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M' + (x + 11 * k) + ',' + (y - 14) + ' V' + (y + 14), INK, 5); }
  function sine(x, w) { return path('M' + x + ',64 H' + (x + w), '#94a3b8', 2) + path('M' + x + ',64 Q' + (x + w / 8) + ',4 ' + (x + w / 4) + ',64 Q' + (x + w * 3 / 8) + ',124 ' + (x + w / 2) + ',64 Q' + (x + w * 5 / 8) + ',4 ' + (x + w * 3 / 4) + ',64 Q' + (x + w * 7 / 8) + ',124 ' + (x + w) + ',64', BL, 5); }
  function humps(x, w, n, gap) { var s = path('M' + x + ',88 H' + (x + w), '#94a3b8', 2), k = w / n, i; for (i = 0; i < n; i++) if (!gap || i % 2 === 0) s += path('M' + (x + i * k) + ',88 Q' + (x + (i + 0.5) * k) + ',8 ' + (x + (i + 1) * k) + ',88', RD, 5); return s; }
  function flat(x, w) { return path('M' + x + ',88 H' + (x + w), '#94a3b8', 2) + path('M' + x + ',50 Q' + (x + w / 6) + ',42 ' + (x + w / 3) + ',50 Q' + (x + w / 2) + ',42 ' + (x + w * 2 / 3) + ',50 Q' + (x + w * 5 / 6) + ',42 ' + (x + w) + ',50', GN, 5); }
  function cap(x) { return path('M' + x + ',26 V56 M' + (x - 17) + ',56 H' + (x + 17) + ' M' + (x - 17) + ',70 H' + (x + 17) + ' M' + x + ',70 V102', INK, 5); }
  function plug(x) { return rect(x - 18, 50, 36, 44, '#334155', 5) + path('M' + (x - 8) + ',50 V32 M' + (x + 8) + ',50 V32', INK, 5); }
  function lamp(x, c) { return ball(x, 56, 18, c) + path('M' + (x - 8) + ',82 H' + (x + 8) + ' M' + (x - 6) + ',90 H' + (x + 6), INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M46,40 L66,46 M80,51 L100,59 M112,65 L128,75', ORANGE, 9) + sep(150) + path('M168,40 Q208,46 244,78', ORANGE, 9) + sep(262) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figDiode = centred(path('M46,64 H110', INK, 4) + dio(78, 64, 1) + sep(126) + arr(140, 176, 48, GN) + path('M176,82 H140 M148,75 L140,82 L148,89', '#94a3b8', 4) + cross(158, 82, 8), 89);
  var figHalf = centred(sine(46, 80) + sep(140) + dio(164, 64, 1) + sep(190) + humps(204, 96, 4, true), 28);
  var figFull = centred(sine(46, 80) + sep(140) + dio(162, 44, 1) + dio(194, 44, 1) + dio(162, 84, 1) + dio(194, 84, 1) + sep(216) + humps(230, 96, 4, false), 14);

  /* learning part 2 */
  var figBumpy = centred(humps(48, 110, 4, false) + sep(172) + lamp(202, '#fef9c3'), 67);
  var figSmooth = centred(humps(48, 84, 3, false) + sep(146) + cap(172) + sep(198) + flat(212, 96), 22);
  var figLoss = centred(dio(72, 64, 1) + sep(96) + path('M118,40 V84 M109,75 L118,86 L127,75', RD, 5) + sep(140) + path('M158,86 Q150,74 158,62 Q166,50 158,38 M176,86 Q168,74 176,62 Q184,50 176,38', RD, 5), 79);

  /* where you meet it */
  var figCharger = centred(plug(70) + sep(102) + dio(126, 64, 1) + sep(150) + cap(176) + sep(202) + rect(220, 32, 34, 66, '#e0f2fe', 5) + path('M232,90 H242', INK, 3), 47);
  var figLed = centred(lamp(72, '#f87171') + path('M50,34 L42,26 M94,34 L102,26 M72,30 V20', RD, 4) + sep(114) + dio(140, 64, 1, '#f87171') + sep(166) + dio(192, 64, -1, '#cbd5e1') + sep(218) + lamp(246, '#e2e8f0'), 47);

  /* questions */
  var figC1 = card(dio(64, 44, 1) + dio(98, 44, 1) + dio(64, 84, 1, '#cbd5e1') + dio(98, 84, 1, '#cbd5e1') + sep(124) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(cap(68) + sep(98) + [[124, 44], [150, 44], [176, 44], [202, 44], [228, 44], [124, 82], [150, 82], [176, 82], [202, 82], [228, 82]].map(function (p) { return ball(p[0], p[1], 9, '#fde047'); }).join('') + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(dio(68, 64, 1) + sep(96) + rect(116, 46, 28, 54, '#fde047', 4) + rect(124, 36, 12, 10, '#94a3b8', 2) + sep(164) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(dio(64, 44, 1) + dio(98, 44, 1) + dio(64, 84, 1) + cross(98, 84, 12) + sep(124) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(path('M46,34 V96 M46,34 H64 M46,96 H64', INK, 4) + plug(92) + sep(126) + rect(142, 44, 62, 44, '#334155', 5) + ball(186, 66, 7, '#4ade80') + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(humps(48, 110, 4, false) + sep(172) + ball(204, 64, 19, '#fff') + path('M204,52 V64 H212', INK, 4) + sep(238) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(dio(66, 64, 1) + dio(100, 64, 1) + sep(128) + path('M146,86 Q138,74 146,62 Q154,50 146,38 M164,86 Q156,74 164,62 Q172,50 164,38', RD, 5) + sep(182) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(rect(46, 42, 66, 46, '#334155', 5) + path('M46,64 H112', '#94a3b8', 3) + sep(130) + path('M152,96 V56', INK, 9) + path('M152,56 V28', '#94a3b8', 6) + sep(174) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M52,46 H104 L112,74 L98,102 H58 L44,74 Z" fill="#b45309" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="78" cy="46" rx="26" ry="7" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + path('M148,50 H180 V62', '#475569', 8) + '<path d="M180,70 Q187,82 180,88 Q173,82 180,70 Z" fill="' + BL + '"/>' + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(rect(48, 38, 50, 50, '#fff', 6) + ball(64, 62, 4, INK) + ball(82, 62, 4, INK) + sep(116) + plug(148) + path('M124,94 L172,34', RD, 5) + sep(180) + big(334, 84, '?', RED, 54), 126);
  var figSummary = centred(sine(46, 80) + sep(140) + dio(164, 64, 1) + sep(190) + cap(216) + sep(242) + flat(256, 72), 13);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-rectifier',
    version: 1,
    minutes: 45,
    summary: q('Diode chỉ cho dòng đi một chiều. Cầu bốn diode dùng được cả hai nửa chu kì, rồi tụ điện lấp chỗ trũng cho điện phẳng ra.', 'A diode passes current one way. A bridge of four uses both halves of the cycle, then a capacitor fills the dips.'),
    terms: [q('diode', 'diode'), q('chỉnh lưu nửa chu kì', 'half-wave rectification'), q('chỉnh lưu cả chu kì', 'full-wave rectification'), q('tụ lọc', 'smoothing capacitor')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CƯỜNG DT', verified: '2026-12-27', title: q('Chuyên đề Vật lí 12, Bài 4: Chỉnh lưu dòng điện xoay chiều', 'Grade 12 special topic: rectifying alternating current (Vietnamese)'), url: 'https://www.youtube.com/watch?v=B7D5tYk5czs' },
      { kind: 'video', lang: 'en', source: 'The Engineering Mindset', verified: '2026-12-27', title: q('Cầu chỉnh lưu và tụ lọc (tiếng Anh)', 'Full wave bridge rectifier and capacitor filters'), url: 'https://www.youtube.com/watch?v=RiRyzLl4Y8U' }
    ],
    steps: {
      hook: {
        scenario: q('Tối Tết, gió thổi dây đèn trang trí rẻ tiền đung đưa thật mạnh. Vệt sáng đứt ra từng khúc. Con vẫy cây đèn pin thì vệt sáng lại liền một dải.', 'On a windy holiday night a cheap string of lights swings hard. Its streaks of light are broken into dashes. Wave a torch, and its streak is unbroken.'),
        prompt: q('Vì sao vệt sáng của dây đèn bị đứt?', 'Why are the streaks broken?'),
        figure: { svg: figHook, alt: q('Vệt sáng đứt khúc và vệt sáng liền.', 'A dashed streak and an unbroken one.') },
        options: [
          { text: q('Dây đèn bị lỏng vì gió', 'The wind loosens a wire') },
          { text: q('Đèn chớp tắt quá nhanh để thấy', 'It flickers too fast to notice') },
          { text: q('Ánh sáng bị gió thổi bạt đi', 'The wind blows light away') }
        ],
        answer: 2,
        reveal: q('Dây đèn rẻ chỉ có diode, không có tụ. Diode cho dòng qua ở một nửa chu kì, nửa kia thì tắt, nên đèn chớp 50 lần mỗi giây. Đứng yên thì mắt gộp lại thành sáng đều. Khi đèn đung đưa, mỗi lần chớp in ra một chỗ khác. Đèn pin chạy pin nên không tắt lúc nào.', 'A cheap string has diodes but no capacitor. Current passes in one half of each cycle and stops in the other, so it flashes 50 times a second. Held still, your eyes blend it. When it swings, each flash lands in a new place. A torch runs on cells and never goes dark.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-rectifier/diode-lab',
        tasks: [
          { id: 'p12rc-t1', auto: true, text: q('Mở Đèn sáng sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the lamp does. Get 4 cases right on the first guess.') },
          { id: 'p12rc-t2', auto: true, text: q('Mở Điện ra hình gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What comes out. Get 4 cases right on the first guess.') },
          { id: 'p12rc-t3', auto: false, text: q('Đọc nhãn một cục sạc: tìm chữ INPUT có dấu ~ và chữ OUTPUT có dấu ⎓. Làm xong thì đánh dấu.', 'Read a charger’s label: find INPUT with the sign ~ and OUTPUT with the sign ⎓. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cánh cửa một chiều', 'A one-way door'), items: [
              { svg: figDiode, alt: q('Diode: một chiều qua, một chiều bị chặn.', 'A diode: one way open, one way shut.'), text: q('**Diode** là cửa một chiều: dòng điện đi theo **mũi tên** thì qua, đi **ngược** thì bị chặn.', 'A **diode** is a one-way door: current along the **arrow** passes, the **other way** is blocked.') },
              { svg: figHalf, alt: q('Sóng qua một diode còn các gò cách quãng.', 'A wave through one diode leaves spaced bumps.'), text: q('Một diode: **chỉnh lưu nửa chu kì**. Phần ngược chiều **mất hẳn**, để lại khoảng trống.', 'One diode: **half-wave rectification**. The reverse part is **lost**, leaving gaps.') },
              { svg: figFull, alt: q('Sóng qua bốn diode thành các gò liền nhau.', 'A wave through four diodes gives bumps in a row.'), text: q('**Cầu bốn diode**: phần ngược được **lật lên**. Dùng được **cả chu kì**.', 'A **bridge of four**: the reverse part is **flipped up**. The **whole cycle** is used.') }
          ] },
          { type: 'check', question: mc('p12rc-c1', 'explain',
            q('Trong cầu bốn diode, lúc nào cũng chỉ có hai cái cho dòng đi qua. Sao không bỏ bớt hai cái kia cho rẻ?', 'In a bridge of four diodes, just two carry current at any moment. Why not leave out the other two and save money?'),
            [
              [q('Để dành, phòng khi hai cái đầu bị cháy', 'As spares in case the first two burn out'), q('Vậy lúc mạch tốt, hai cái ấy ngồi chơi mãi sao?', 'So in a good circuit do they never work?')],
              [q('Hai cái kia lo nửa chu kì ngược lại', 'They serve the other half of the cycle'), q('Dòng đổi chiều thì hai cặp thay ca cho nhau.', 'As the supply reverses, the pairs change shifts.'), true],
              [q('Để mạch nặng hơn, đứng cho vững', 'To make it heavier and steadier'), q('Diode to bằng hạt đậu, nặng được bao nhiêu?', 'A diode is the size of a bean. How heavy is that?')],
              [q('Để đèn có thêm nhiều màu khác nhau', 'To give the lamp a few more colours'), q('Màu đèn do diode chỉnh lưu quyết định sao?', 'Do these diodes set the colour?')]
            ],
            q('Mỗi giây hai cặp thay ca 100 lần. Đèn thì chỉ thấy dòng đi qua mình theo một chiều.', 'The pairs swap 100 times a second. The lamp just sees current going one way through it.'),
            { svg: figC1, alt: q('Bốn diode, hai cái sáng màu, hai cái xám.', 'Four diodes, two bright and two grey.') }) },
          { type: 'chain', title: q('Làm cho phẳng', 'Making it flat'), items: [
              { svg: figBumpy, alt: q('Các gò và một bóng đèn mờ.', 'Bumps and a faint lamp.'), text: q('Sau cầu, điện đã **một chiều** nhưng còn **nhấp nhô**, xuống tới 0 rồi lên lại.', 'After the bridge it goes **one way** but is still **bumpy**, falling to 0 and rising again.') },
              { svg: figSmooth, alt: q('Các gò, tụ điện, đường gần phẳng.', 'Bumps, a capacitor, a nearly flat line.'), text: q('**Tụ lọc** nạp lúc điện **lên cao**, nhả lúc điện **xuống thấp**, nên đường điện áp **gần phẳng**.', 'A **smoothing capacitor** fills at the **peaks** and empties in the **dips**, so the line is **nearly flat**.') },
              { svg: figLoss, alt: q('Diode, điện áp tụt, hơi nóng.', 'A diode, a voltage drop, heat.'), text: q('Qua cửa nào cũng tốn phí: diode silicon ăn mất chừng **0,7 V** và **nóng lên**.', 'Each door charges a fee: a silicon diode takes about **0.7 V** and **warms up**.') }
          ] },
          { type: 'check', question: mc('p12rc-c2', 'predict',
            q('Mạch chỉnh lưu có tụ đang nuôi một bóng đèn, điện ra khá phẳng. Con mắc song song thêm chín bóng nữa. Điện ra thế nào?', 'A rectifier with a capacitor feeds one lamp, and the output is fairly flat. You add nine more lamps in parallel. What happens?'),
            [
              [q('Phẳng hơn, vì nhiều bóng thì ổn định', 'Flatter, since more lamps steady it'), q('Mười người cùng múc một thùng nước thì sao?', 'What if ten people scoop from one bucket?')],
              [q('Y như cũ, vì tụ vẫn là tụ ấy', 'No change, as it is the same capacitor'), q('Tụ không đổi, nhưng điện bị lấy đi nhanh hay chậm hơn?', 'Same capacitor, but is charge drawn faster or slower?')],
              [q('Nhấp nhô hơn, vì tụ cạn nhanh hơn', 'Bumpier, as the capacitor drains faster'), q('Dòng lớn gấp mười thì tụ hụt sâu hơn giữa hai gò.', 'Ten times the current means deeper dips between bumps.'), true],
              [q('Thành điện xoay chiều trở lại', 'It turns back into alternating current'), q('Các diode có mất đi đâu không?', 'Have the diodes gone anywhere?')]
            ],
            q('Vì vậy máy ăn điện nhiều cần tụ to hơn. Loa rẻ tiền mở lớn thì ù ù cũng một phần do chỗ này.', 'So hungry devices need bigger capacitors. Cheap speakers that hum when turned up partly suffer from this.'),
            { svg: figC2, alt: q('Một tụ điện và mười bóng đèn.', 'A capacitor and ten lamps.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figCharger, alt: q('Phích cắm, diode, tụ, điện thoại.', 'A plug, a diode, a capacitor, a phone.'), text: q('**Cục sạc**: pin điện thoại chỉ nhận điện **một chiều**, nên phải **chỉnh lưu** trước đã.', '**Charger**: a phone battery takes **direct current**, so the supply must be **rectified** first.') },
              { svg: figLed, alt: q('LED xuôi thì sáng, ngược thì tắt.', 'An LED forward glows, reversed stays dark.'), text: q('**LED** cũng là diode: lắp **ngược cực** thì không sáng. Vì vậy hai chân dài ngắn khác nhau.', 'An **LED** is a diode too: put in **backwards** it stays dark. That is why its legs differ in length.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi diode chặn tuyệt đối. Thật ra ngược chiều vẫn rò một chút, và điện áp ngược quá lớn thì nó hỏng.', 'Here a diode blocks perfectly. Really a little leaks back, and too great a reverse voltage destroys it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ép về một chiều trước, làm phẳng sau.', 'One way first, flat second.') },
        keyPoints: [
          { svg: figDiode, alt: q('Diode chỉ cho đi một chiều.', 'A diode passes one way.'), text: q('Đi theo mũi tên thì qua.', 'Along the arrow it passes.') },
          { svg: figFull, alt: q('Cầu dùng cả hai nửa chu kì.', 'A bridge uses both halves.'), text: q('Hai cặp diode thay ca nhau.', 'Two pairs take turns.') },
          { svg: figSmooth, alt: q('Tụ lấp chỗ trũng.', 'A capacitor fills the dips.'), text: q('Dùng điện nhiều thì cần tụ to.', 'Bigger loads need bigger ones.') }
        ],
        links: [
          { lesson: 'p12-ac', note: q('Bài ấy cho thấy dòng điện nhà đổi chiều 100 lần mỗi giây. Bài này bắt nó đi về một phía.', 'That lesson showed mains reversing 100 times a second. This one makes it go one way.') },
          { lesson: 'p12-transformer', note: q('Biến áp đổi được điện áp nhưng ra vẫn là xoay chiều. Cục sạc cần thêm diode.', 'A transformer changes the voltage, yet what comes out still alternates. A charger needs diodes as well.') }
        ]
      },
      practice: {
        questions: [
          mc('p12rc-p1', 'find-error',
            q('Một bạn viết: “Một diode đã chặn hết chiều ngược, vậy điện ra giống hệt điện của viên pin.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “One diode stops all the reverse current, so what comes out is just like a cell.” Where is the slip?'),
            [
              [q('Diode vẫn cho dòng điện đi qua cả hai chiều', 'A diode lets current pass both ways just as well'), q('Vậy cắm ngược thì đèn có sáng không?', 'Then would a lamp glow with it reversed?')],
              [q('Viên pin cũng cho điện xoay chiều', 'A cell gives alternating current as well'), q('Đầu dương của pin có đổi chỗ không?', 'Does the plus end of a cell ever move?')],
              [q('Một diode thì không chặn được gì', 'One diode cannot stop anything'), q('Điện nhà qua nó thì mất đi phần nào?', 'Which part of the mains goes missing after it?')],
              [q('Điện ra còn nhấp nhô, có lúc bằng không', 'The output is still bumpy and at times zero'), q('Cùng chiều nhưng chưa phẳng.', 'One way, but far from flat.'), true]
            ],
            q('Pin thì đường điện áp gần như nằm ngang. Sau một diode, nửa thời gian không có gì cả.', 'For a cell the voltage line is nearly level. After one diode there is nothing for half of the time.'),
            { svg: figP1, alt: q('Một diode và một viên pin.', 'A diode and a cell.') }),
          mc('p12rc-p2', 'what-if',
            q('Nếu một trong bốn diode của cầu bị đứt thì điện ra thay đổi thế nào?', 'What if one of the four diodes in a bridge breaks open?'),
            [
              [q('Không đổi, vì còn tới ba cái', 'No change, as three are left'), q('Cặp có cái đứt thì còn thông không?', 'Can the pair with the broken one still conduct?')],
              [q('Mất hẳn, đèn tắt ngấm luôn', 'Nothing at all, the lamp goes dark'), q('Cặp còn lành có làm việc nữa không?', 'Does the healthy pair stop working?')],
              [q('Mất một nửa số gò, nhấp nhô mạnh hơn', 'Half the bumps vanish and it gets rougher'), q('Chỉ còn một cặp chạy ca của nó.', 'One pair is left, working its own shift.'), true],
              [q('Điện áp tăng lên gấp đôi so với lúc đầu', 'The voltage doubles compared with a healthy bridge'), q('Bớt đường đi thì điện áp lấy đâu ra thêm?', 'With fewer paths, where would extra voltage come from?')]
            ],
            q('Thợ sửa đồ điện nhìn vào hình sóng là biết: đáng lẽ 100 gò mỗi giây mà chỉ còn 50 thì có diode hỏng.', 'A repairer can tell from the trace: 50 bumps a second instead of 100 means a dead diode.'),
            { svg: figP2, alt: q('Bốn diode, một cái bị gạch chéo.', 'Four diodes, one crossed out.') }),
          mc('p12rc-p3', 'explain',
            q('Con rút sạc máy tính khỏi ổ điện. Đèn xanh trên cục sạc còn sáng thêm vài giây rồi mới tắt. Vì sao?', 'You unplug a laptop charger from the wall. Its green light stays on for a few seconds. Why?'),
            [
              [q('Vì điện trong dây ở tường còn chảy tiếp qua không khí', 'Because current from the wall still flows to it across the air'), q('Nếu vậy thì chạm vào khoảng không cạnh ổ có bị giật không?', 'Then would the air beside a socket shock you?')],
              [q('Vì tụ bên trong còn giữ điện và nhả ra dần', 'Because a capacitor inside still holds charge and lets it out'), q('Đèn nhỏ ăn rất ít nên kéo dài được vài giây.', 'The tiny light uses little, so it lasts for seconds.'), true],
              [q('Vì mắt con còn lưu lại hình của cái đèn', 'Because your eyes keep a picture of the light'), q('Lưu ảnh trong mắt kéo dài được mấy giây?', 'How long does an after-image last?')],
              [q('Vì đèn xanh nóng nên nguội từ từ', 'Because the green light is hot and cools slowly'), q('Sờ thử đèn báo ấy có nóng không?', 'Is that little light hot to touch?')]
            ],
            q('Trong lúc cắm điện, tụ ấy lên tới khoảng 300 V. Đó là lí do không ai nên mở cục sạc ra chơi.', 'While plugged in, that capacitor reaches about 300 V. This is why no one should open a charger for fun.'),
            { svg: figP3, alt: q('Phích cắm rút ra và cục sạc còn đèn.', 'A pulled plug and a charger still lit.') }),
          {
            id: 'p12rc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Điện nhà 50 Hz đi qua cầu diode thì mỗi chu kì cho 2 gò. Trong 3 giây có bao nhiêu gò?', 'Mains at 50 Hz through a diode bridge gives 2 bumps a cycle. How many bumps in 3 seconds?'),
            figure: { svg: figP4, alt: q('Các gò và đồng hồ.', 'Bumps and a clock.') },
            answer: 300, tolerance: 0, unit: q('gò', 'bumps'),
            commonErrors: [
              { value: 150, feedback: q('Con đếm số chu kì. Mỗi chu kì có mấy gò?', 'You counted cycles. How many bumps are in each?') },
              { value: 100, feedback: q('Đó là một giây. Đề hỏi bao lâu?', 'That is one second. How long does it ask for?') }
            ],
            wrongFeedback: q('Tìm số gò trong một giây trước.', 'First find the bumps in one second.'),
            hint: q('50 × 2 × 3.', '50 × 2 × 3.'),
            explain: q('50 × 2 × 3 = 300. Nhiều loa, đèn hỏng tụ kêu ù đúng nhịp 100 lần mỗi giây ấy.', '50 × 2 × 3 = 300. Many speakers and lamps with bad capacitors hum at just that beat, 100 a second.')
          },
          {
            id: 'p12rc-p5', type: 'order', kind: 'predict',
            prompt: q('Bên trong cục sạc điện thoại, điện đi qua các bước nào?', 'What steps does the current go through inside a phone charger?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Điện xoay chiều từ ổ đi vào', 'Alternating current comes in') },
              { text: q('Cầu diode ép về một chiều', 'A diode bridge makes it one-way') },
              { text: q('Tụ lấp chỗ trũng cho phẳng', 'A capacitor fills in the dips') },
              { text: q('Mạch bật tắt nhanh hạ điện áp', 'A fast switch lowers the voltage') }
            ],
            wrongFeedback: q('Tụ chỉ nạp được khi điện đã đi một chiều.', 'A capacitor can store it up once the current goes one way.'),
            hint: q('Vào, ép một chiều, làm phẳng, hạ áp.', 'In, one way, smooth, step down.'),
            explain: q('Bật tắt càng nhanh thì biến áp càng nhỏ. Nhờ vậy cục sạc bây giờ nằm gọn trong lòng tay.', 'The faster it switches, the smaller the transformer. That is why chargers now fit in your palm.')
          },
          mc('p12rc-p6', 'compute',
            q('Diode công suất lớn nuốt mất chừng 1 V. Trong cầu, dòng phải qua 2 cái. Dòng 8 A thì cầu toả nhiệt bao nhiêu?', 'A power diode swallows about 1 V. In a bridge the current passes 2 of them. At 8 A, how much heat does the bridge give off?'),
            [
              [q('16 W', '16 W'), q('2 × 1 × 8 = 16 (W).', '2 × 1 × 8 = 16 (W).'), true],
              [q('8 W', '8 W'), q('Dòng đi qua mấy diode?', 'How many diodes does the current pass?')],
              [q('10 W', '10 W'), q('Công suất là U cộng I hay U nhân I?', 'Is power U plus I or U times I?')],
              [q('4 W', '4 W'), q('Con chia rồi. P = U × I mà?', 'You divided. Is P not U × I?')]
            ],
            q('Vì vậy cầu diode lớn phải gắn lên miếng nhôm tản nhiệt, và cục sạc nào chạy cũng ấm.', 'So a big bridge is bolted to an aluminium heat sink, and all chargers run warm.'),
            { svg: figP6, alt: q('Hai diode và hơi nóng.', 'Two diodes and heat.') })
        ]
      },
      apply: {
        intro: q('Cục sạc cũ, lu nước trong xóm, và câu hỏi của em con.', 'An old charger, a village water jar, and your brother’s question.'),
        questions: [
          mc('p12rc-a1', 'real-world',
            q('Bạn con vừa rút một cục sạc máy tính cũ khỏi ổ, cầm tua vít rủ con cạy ra xem diode thật. Con làm gì?', 'A friend has just unplugged an old laptop charger, holds a screwdriver and invites you to pry it open to see real diodes. What do you do?'),
            [
              [q('Để nguyên, tìm ảnh mổ sẵn trên mạng, rồi bỏ vào thùng rác điện tử', 'Leave it shut, look up photos of one opened, then recycle it'), q('Tụ bên trong còn giữ điện mấy trăm vôn sau khi rút.', 'The capacitor inside can hold hundreds of volts after unplugging.'), true],
              [q('Cạy ra ngay, vì đã rút khỏi ổ thì chắc chắn hết điện rồi, có gì đâu mà sợ', 'Pry it open now: it is unplugged, so there is surely no electricity'), q('Đèn báo còn sáng thêm vài giây là nhờ cái gì?', 'What keeps the light on for a few seconds?')],
              [q('Cạy ra rồi lấy kéo chạm hai chân tụ cho hết điện', 'Pry it open and short the capacitor with scissors'), q('Tia lửa bắn ra ngay chỗ tay con cầm thì sao?', 'What if a spark jumps right where your hand is?')],
              [q('Cắm lại vào ổ cho đèn sáng, dễ nhìn hơn khi cạy', 'Plug it back in so that you can see better while prying'), q('Lúc ấy vỏ mở, điện 220 V nằm ở đâu?', 'With the case open, where are the 220 V?')]
            ],
            q('Muốn thấy diode thật, con mua vài cái diode rời và pin 1,5 V về thử. Rẻ, nhìn rõ, không giật.', 'To see real diodes, buy a few loose ones and try them with a 1.5 V cell. Cheap, clear and no shocks.'),
            { svg: figA1, alt: q('Cục sạc và cây tua vít.', 'A charger and a screwdriver.') }),
          mc('p12rc-a2', 'connect',
            q('Nước máy xóm con lúc mạnh lúc cạn. Nhà con hứng vào lu, vòi dưới lu vẫn chảy đều suốt. Giống ý nào?', 'Tap water in your village comes strong, then stops. You fill a big jar, and the tap at its base runs evenly. Which idea is that like?'),
            [
              [q('Diode chỉ cho đi một chiều', 'A diode is a one-way door'), q('Cái lu có chặn chiều nào không?', 'Does the jar block any direction?')],
              [q('Cầu lật nửa ngược lên trên', 'A bridge flips the other half'), q('Có dòng nước nào bị lật chiều không?', 'Is any water turned round?')],
              [q('Diode nuốt mất một ít vôn', 'A diode swallows a little voltage'), q('Cái lu có làm mất nước không?', 'Does the jar lose water?')],
              [q('Tụ trữ lúc dư, bù lúc thiếu', 'A capacitor stores and tops up'), q('Nạp lúc cao, nhả lúc thấp.', 'It fills at the peaks, empties in the dips.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lu nước dùng được cả ngày, còn tụ trong cục sạc chỉ bù kịp cho vài phần trăm giây.', 'The picture breaks at one point: a jar can last all day, while a charger’s capacitor covers just hundredths of a second.'),
            { svg: figA2, alt: q('Cái lu nước và vòi.', 'A water jar and a tap.') }),
          {
            id: 'p12rc-a3', type: 'open', kind: 'explain',
            prompt: q('Em con hỏi: “Sao không cho điện một chiều chạy sẵn trong tường, khỏi cần cục sạc?” Con giải thích sao?', 'Your little brother asks: “Why not put direct current in the walls and skip chargers?” How do you explain?'),
            figure: { svg: figA3, alt: q('Ổ điện và cục sạc bị gạch.', 'A socket and a crossed-out charger.') },
            points: [
              q('Điện xoay chiều dễ tăng, giảm điện áp nhờ máy biến áp.', 'Alternating voltage is easy to raise and lower with a transformer.'),
              q('Truyền đi xa ở điện áp cao thì ít hao.', 'Sent far at high voltage, less is lost.'),
              q('Mỗi máy cần một điện áp riêng, kiểu gì cũng phải đổi.', 'Each device needs its own voltage, so some box is needed anyway.')
            ],
            model: q('Con nói điện từ nhà máy đi rất xa, phải nâng điện áp lên cho đỡ hao rồi hạ xuống. Máy biến áp làm việc đó dễ và rẻ, mà nó chỉ chạy với điện xoay chiều. Với lại điện thoại cần chừng 5 V, máy tính cần 20 V, nên có một chiều trong tường thì vẫn phải có cục đổi.', 'I would say power travels far, so the voltage is raised to cut losses and lowered again. Transformers do that cheaply, but they need alternating current. Besides, a phone wants about 5 V and a laptop 20 V, so even with direct current in the wall you would still need a box to change it.'),
            explain: q('Ngày nay người ta cũng tải điện một chiều cao áp trên những đường dây rất dài. Hai đầu phải có trạm chỉnh lưu khổng lồ.', 'Today some very long lines do carry direct current at high voltage. Each end needs a giant rectifier station.')
          }
        ],
        mission: q('Tối nay, vẫy nhanh cây bút trắng dưới từng ngọn đèn trong nhà. Vệt bút đứt khúc là đèn đang chớp, vệt mờ liền là đèn sáng đều.', 'Tonight wave a white pen fast under each lamp at home. A broken trail means that lamp flickers; a smooth blur means steady light.')
      },
      review: {
        cards: [
          { id: 'p12rc-r1', front: q('Diode làm việc gì?', 'What does a diode do?'), back: q('Cho dòng điện đi một chiều, chặn chiều kia.', 'It passes current one way and blocks the other.') },
          { id: 'p12rc-r2', front: q('Một diode cho loại chỉnh lưu nào?', 'What does a single diode give?'), back: q('Nửa chu kì: có gò, có khoảng trống.', 'Half-wave: bumps with gaps.') },
          { id: 'p12rc-r3', front: q('Cầu bốn diode hơn một diode ở điểm nào?', 'How is a bridge better than one diode?'), back: q('Dùng được cả hai nửa chu kì.', 'It uses both halves of the cycle.') },
          { id: 'p12rc-r4', front: q('Tụ lọc làm gì?', 'What does the smoothing capacitor do?'), back: q('Nạp lúc cao, nhả lúc thấp cho điện phẳng hơn.', 'Fills at peaks, empties in dips, so the output is flatter.') },
          { id: 'p12rc-r5', front: q('Vì sao không mở cục sạc vừa rút điện?', 'Why not open a charger just unplugged?'), back: q('Tụ bên trong còn giữ điện áp cao.', 'Its capacitor still holds a high voltage.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
