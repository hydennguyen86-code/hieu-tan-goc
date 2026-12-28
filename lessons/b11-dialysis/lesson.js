/* Lesson: b11-dialysis — Chạy thận và sỏi thận (Sinh học 11, bài tiết). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-dialysis/membrane'].model, D = M.draw;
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
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function kidney(x, c) { return '<path d="M' + x + ',38 Q' + (x + 28) + ',38 ' + (x + 28) + ',64 Q' + (x + 28) + ',90 ' + x + ',90 Q' + (x - 10) + ',82 ' + (x - 2) + ',64 Q' + (x - 10) + ',46 ' + x + ',38 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function filter(x) { return rect(x - 13, 36, 26, 56, '#fecaca', 5) + path('M' + (x - 5) + ',42 V86 M' + (x + 5) + ',42 V86', RD, 3); }
  function glass(x, c) { return '<path d="M' + (x - 17) + ',38 H' + (x + 17) + ' L' + (x + 13) + ',94 H' + (x - 13) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 13) + ',54 H' + (x + 13) + ' L' + (x + 10) + ',90 H' + (x - 10) + ' Z" fill="' + c + '"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(person(72) + sep(98) + filter(126) + sep(154) + big(276, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPores = centred(path('M100,34 V48 M100,58 V72 M100,82 V96', INK, 5) + ball(72, 64, 13, '#ef4444') + ball(116, 53, 4, '#facc15') + ball(118, 77, 4, '#facc15'), 110);
  var figSpread = centred(rect(56, 36, 36, 56, '#fecaca', 2) + rect(98, 36, 36, 56, '#e0f2fe', 2) + ball(66, 48, 4, '#facc15') + ball(80, 56, 4, '#facc15') + ball(68, 66, 4, '#facc15') + ball(80, 80, 4, '#facc15') + ball(114, 64, 4, '#facc15'), 105);
  var figCounter = centred(path('M56,52 H126 M116,43 L127,52 L116,61', RD, 5) + path('M130,80 H60 M70,71 L59,80 L70,89', BL, 5), 107);

  /* learning part 2 */
  var figWeek = centred(rect(54, 50, 16, 28, '#f87171', 2) + rect(74, 50, 16, 28, '#fff', 2) + rect(94, 50, 16, 28, '#f87171', 2) + rect(114, 50, 16, 28, '#fff', 2) + rect(134, 50, 16, 28, '#f87171', 2) + rect(154, 50, 16, 28, '#fff', 2) + rect(174, 50, 16, 28, '#fff', 2), 78);
  var figBetween = centred(glass(76, '#7dd3fc') + sep(106) + path('M124,94 H140 V76 H156 V58 H172 V40', RD, 5), 84);
  var figHormone = centred(kidney(66, '#fb923c') + sep(108) + ball(134, 52, 10, '#ef4444') + ball(156, 68, 10, '#ef4444') + ball(132, 80, 10, '#ef4444'), 87);

  /* learning part 3 */
  var figStone = centred(kidney(66, '#fb923c') + '<path d="M72,60 L80,56 L86,64 L80,72 L72,70 Z" fill="#fef08a" stroke="' + INK + '" stroke-width="3"/>' + sep(108) + glass(136, '#7dd3fc'), 93);
  var figCare = centred(kidney(66, '#4ade80') + sep(108) + path('M126,66 L138,80 L162,50', GN, 6), 88);

  /* questions */
  var figC1 = card(filter(74) + sep(102) + path('M120,64 Q120,40 144,40 Q168,40 168,64 Q168,88 144,88 M154,78 L143,88 L154,98', BL, 5) + sep(188) + big(294, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M56,46 Q62,88 108,84 L112,74 Q78,74 68,44 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + big(264, 84, '?', RED, 54), 126);
  var figP1 = card(kidney(66, '#94a3b8') + sep(108) + big(254, 84, '?', RED, 54), 126);
  var figP2 = card(path('M80,34 V42 M80,86 V94', INK, 6) + ball(62, 64, 9, '#a78bfa') + ball(98, 64, 9, '#a78bfa') + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP3 = card(ball(82, 64, 26, '#fff') + path('M82,64 V46 M82,64 L95,71', INK, 4) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP4 = card(filter(74) + sep(102) + big(252, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(kidney(66, '#fb923c') + sep(108) + filter(134) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA1 = card(person(72, '#86efac') + path('M88,72 L98,66 M90,80 H102 M88,88 L98,93', RD, 4) + sep(118) + big(258, 84, '?', RED, 54), 126);
  var figA2 = card(glass(78, '#d97706') + path('M80,32 L96,32', INK, 3) + rect(98, 27, 14, 12, '#4ade80', 2) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figA3 = card(rect(62, 40, 32, 56, '#7dd3fc', 7) + rect(70, 31, 16, 9, '#475569', 2) + path('M54,92 L102,40', RD, 5) + sep(118) + big(258, 84, '?', RED, 54), 126);
  var figSummary = centred(kidney(66, '#fb923c') + sep(108) + filter(136), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-dialysis',
    version: 1,
    minutes: 45,
    summary: q('Thận hỏng thì máy làm thay: máu chảy qua một lớp màng, rác tự đi sang bên ít hơn, còn thứ cần thì được giữ lại.', 'When kidneys fail a machine steps in: blood passes a membrane, waste moves to the emptier side and what we need is kept.'),
    terms: [q('chạy thận', 'dialysis'), q('màng lọc', 'membrane'), q('khuếch tán', 'diffusion'), q('sỏi thận', 'kidney stone')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TT Tiết niệu - Thận học - Nam khoa BVĐK Tâm Anh', verified: '2026-12-27', title: q('Chạy thận nhân tạo là gì?', 'What is dialysis? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=i0ZwEiGPJH0' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Thận làm việc ra sao? (tiếng Anh)', 'How do your kidneys work?'), url: 'https://www.youtube.com/watch?v=FN3MFhYPWWo' }
    ],
    steps: {
      hook: {
        scenario: q('Bác hàng xóm hỏng cả hai thận. Mỗi tuần ba buổi, máu bác chảy ra ống, qua máy rồi về lại. Bên kia màng lọc là nước pha sẵn muối và đường.', 'A neighbour’s kidneys have both failed. Three times a week the blood runs out through a tube, past a machine and back. Beyond the membrane is water with salt and sugar already in it.'),
        prompt: q('Sao không dùng nước tinh khiết cho sạch?', 'Why not use pure water, the cleanest?'),
        figure: { svg: figHook, alt: q('Người bệnh và quả lọc.', 'A patient and a filter.') },
        options: [
          { text: q('Để máu có vị dễ chịu hơn', 'To make the blood taste better') },
          { text: q('Vì pha sẵn thì rẻ hơn nước tinh khiết', 'Because it is cheaper than pure water') },
          { text: q('Để rác đi ra mà muối và đường vẫn ở lại', 'So waste leaves while salt and sugar stay') }
        ],
        answer: 2,
        reveal: q('Chất nhỏ luôn dồn từ chỗ nhiều sang chỗ ít. Nếu bên kia là nước tinh khiết thì muối và đường của bác cũng tràn ra hết, rất nguy. Pha sẵn muối, đường ngang với máu khoẻ thì hai thứ ấy không mất. Chỉ rác, thứ mà bên kia không có, mới đi sang.', 'Small things always drift from more to less. With pure water beyond, the patient’s salt and sugar would pour out too, which is very dangerous. With salt and sugar set at the level of healthy blood, neither is lost. Just the waste, which the other side lacks, crosses over.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-dialysis/membrane',
        tasks: [
          { id: 'b11dl-t1', auto: true, text: q('Mở Chất này đi về bên nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does it go. Get 4 cases right on the first guess.') },
          { id: 'b11dl-t2', auto: true, text: q('Mở Buổi lọc máu thay đổi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A change to the session. Get 4 cases right on the first guess.') },
          { id: 'b11dl-t3', auto: false, text: q('Nhúng túi trà vào ly nước ấm, đừng khuấy. Nhìn màu lan ra, đếm xem bao lâu thì cả ly đều màu. Kể rồi đánh dấu.', 'Dip a tea bag in warm water without stirring. Watch the colour spread and time how long until the cup is even. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Máy lọc bằng cách nào?', 'How does the machine clean?'), items: [
              { svg: figPores, alt: q('Màng có lỗ, hồng cầu bị chặn, chấm vàng qua được.', 'A membrane with holes: the red cell is stopped, yellow dots pass.'), text: q('Màng có **lỗ rất nhỏ**. Nước, muối, **urea** lọt qua. **Hồng cầu và protein** to hơn nên ở lại.', 'The membrane has **tiny holes**. Water, salt and **urea** pass. **Red cells and proteins** are larger and stay.') },
              { svg: figSpread, alt: q('Bên đỏ nhiều chấm vàng, bên xanh ít.', 'Many yellow dots on the red side, few on the blue.'), text: q('Chất nhỏ tự đi từ chỗ **nhiều** sang chỗ **ít**: **khuếch tán**. Dịch lọc không có urea nên urea đi ra.', 'Small things drift from **more** to **less**: **diffusion**. The fluid has no urea, so urea moves out.') },
              { svg: figCounter, alt: q('Mũi tên đỏ và mũi tên xanh ngược chiều.', 'A red arrow and a blue arrow, opposite ways.'), text: q('Máu và dịch chảy **ngược chiều**. Nhờ vậy ở chỗ nào hai bên cũng **còn chênh nhau**.', 'Blood and fluid flow **opposite ways**. So at each point the two sides **still differ**.') }
          ] },
          { type: 'check', question: mc('b11dl-c1', 'predict',
            q('Để tiết kiệm, có người đề nghị cho dịch lọc đã dùng chạy lại vòng nữa. Lọc được gì không?', 'To save money, someone suggests running the used fluid through again. Would it still clean?'),
            [
              [q('Càng tốt, vì dịch đã quen với máu ấy', 'Better still, as the fluid knows that blood by now'), q('Dịch dùng rồi đang chứa gì trong đó?', 'What is in the fluid after use?')],
              [q('Rác ra ít dần rồi ngừng, vì hai bên gần bằng nhau', 'Less and less comes out, then it stops, as both sides are nearly equal'), q('Không còn chênh lệch thì không còn gì kéo rác đi.', 'With no difference left, nothing draws the waste over.'), true],
              [q('Vẫn như cũ, vì chính lớp màng mới là thứ lọc sạch máu', 'Just the same, because it is the membrane that does the cleaning, not the fluid'), q('Màng có đẩy rác đi hay chỉ mở lỗ cho nó qua?', 'Does the membrane push, or just leave holes open?')],
              [q('Máu sẽ đông lại hết', 'All the blood would clot'), q('Máu đông là do urea hay do chuyện khác?', 'Is clotting caused by urea or something else?')]
            ],
            q('Vì vậy mỗi buổi tốn hơn một trăm lít nước đã lọc rất kĩ. Mất điện, mất nước là chuyện lớn ở khoa thận.', 'So each session uses over a hundred litres of very pure water. A power or water cut is serious in a kidney ward.'),
            { svg: figC1, alt: q('Quả lọc và mũi tên vòng.', 'A filter and a circling arrow.') }) },
          { type: 'chain', title: q('Máy có thay hẳn được thận không?', 'Can a machine fully replace a kidney?'), items: [
              { svg: figWeek, alt: q('Bảy ô ngày, ba ô tô đỏ.', 'Seven day boxes, three in red.'), text: q('Thường **ba buổi mỗi tuần, mỗi buổi khoảng bốn giờ**, đều đặn suốt đời nếu không được ghép thận.', 'Mostly **three sessions a week, about four hours each**, for life unless there is a transplant.') },
              { svg: figBetween, alt: q('Ly nước và bậc thang đi lên.', 'A glass of water and rising steps.'), text: q('Giữa hai buổi, **nước và rác dồn lại**. Người bệnh phải **đếm từng ly nước**, kể cả lúc rất khát.', 'Between sessions, **water and waste pile up**. Patients have to **count each glass**, even when very thirsty.') },
              { svg: figHormone, alt: q('Quả thận và ba hồng cầu.', 'A kidney and three red cells.'), text: q('Thận còn làm ra **hormone gọi tuỷ xương tạo hồng cầu**. Máy không làm được, nên phải **tiêm bù**.', 'Kidneys also make a **hormone that calls for new red cells**. The machine cannot, so it is **injected**.') }
          ] },
          { type: 'check', question: mc('b11dl-c2', 'explain',
            q('Bác suy thận nặng được dặn ăn ít chuối, ít nước dừa, dù đó là món lành. Vì sao?', 'Someone with failing kidneys is told to limit bananas and coconut water, healthy as they are. Why?'),
            [
              [q('Vì chuối làm nghẹt màng của máy lọc', 'Because bananas clog the membrane of the machine'), q('Chuối vào dạ dày hay vào thẳng máu?', 'Does banana go to the stomach or straight into blood?')],
              [q('Vì đồ ngọt làm thận to ra', 'Because sweet things make kidneys swell'), q('Bác sĩ dặn vì đường hay vì thứ khác trong chuối?', 'Is it the sugar, or something else in bananas?')],
              [q('Vì chúng nhiều kali; kali không thải kịp có thể làm tim loạn nhịp', 'Because they are rich in potassium, which can build up and upset the heartbeat'), q('Với người khoẻ thì thận thải chỗ thừa trong vài giờ.', 'Healthy kidneys clear the extra within hours.'), true],
              [q('Vì chúng làm máu loãng ra rất nhiều', 'Because they make blood far too thin'), q('Một trái chuối có bao nhiêu nước so với năm lít máu?', 'How much water is in one banana, next to five litres of blood?')]
            ],
            q('Người khoẻ cứ ăn chuối bình thường. Mỗi người bệnh thận có danh sách riêng do bác sĩ đưa, đừng tự suy ra.', 'Healthy people can eat bananas as usual. Each kidney patient gets a personal list from the doctor; do not work it out yourself.'),
            { svg: figC2, alt: q('Trái chuối.', 'A banana.') }) },
          { type: 'chain', title: q('Giữ hai quả thận mình đang có', 'Keeping the two you have'), items: [
              { svg: figStone, alt: q('Viên sỏi trong thận và ly nước.', 'A stone in a kidney and a glass of water.'), text: q('Nước tiểu **quá đặc** thì khoáng chất kết lại thành **sỏi**. Cách phòng chính: **uống đủ nước, bớt mặn**.', 'When urine is **too concentrated**, minerals clump into **stones**. The main guard: **enough water, less salt**.') },
              { svg: figCare, alt: q('Quả thận xanh và dấu đúng.', 'A green kidney and a tick.'), text: q('Hai thứ làm hỏng thận nhiều nhất là **tiểu đường** và **cao huyết áp**. Chữa hai bệnh ấy là giữ thận.', 'The two great kidney wreckers are **diabetes** and **high blood pressure**. Treating them protects kidneys.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta mới nói khuếch tán. Máy thật còn hút bớt nước thừa bằng chênh lệch áp lực ở hai bên màng.', 'We spoke of diffusion. A real machine also draws off extra water with a pressure difference across the membrane.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: bên nào nhiều hơn, và nó có lọt lỗ không?', 'Ask: which side has more, and does it fit?') },
        keyPoints: [
          { svg: figSpread, alt: q('Chấm vàng lan sang.', 'Yellow dots spreading over.'), text: q('Rác đi từ chỗ nhiều sang chỗ ít.', 'Waste drifts from more to less.') },
          { svg: figPores, alt: q('Màng có lỗ nhỏ.', 'A membrane with tiny holes.'), text: q('Lỗ nhỏ giữ lại hồng cầu và protein.', 'Tiny holes keep red cells and proteins.') },
          { svg: figStone, alt: q('Sỏi và ly nước.', 'A stone and a glass of water.'), text: q('Uống đủ nước, bớt mặn để tránh sỏi.', 'Enough water and less salt prevent stones.') }
        ],
        links: [
          { lesson: 'b11-excretion', note: q('Con đã biết thận lọc rồi lấy lại thứ cần. Máy không biết lấy lại, nên phải pha dịch lọc sao cho thứ cần không đi mất.', 'You know a kidney filters and then takes back what is needed. A machine cannot take back, so the fluid is mixed to stop good things leaving.') }
        ]
      },
      practice: {
        questions: [
          mc('b11dl-p1', 'find-error',
            q('Một chú nói: “Chú đi tiểu vẫn nhiều, vậy là thận chú tốt.” Nhầm ở đâu?', 'A man says: “I still pass plenty of urine, so my kidneys are fine.” Where is the slip?'),
            [
              [q('Đi tiểu nhiều luôn luôn là dấu hiệu của bệnh thận nặng', 'Passing a lot of urine always means severe kidney disease'), q('Uống hai lít nước rồi đi tiểu nhiều thì có bệnh không?', 'Drink two litres and pass a lot: is that illness?')],
              [q('Nước tiểu không phải do thận làm ra mà do ruột', 'It is the gut, not the kidneys, that makes urine'), q('Ruột thải ra thứ gì?', 'What does the gut get rid of?')],
              [q('Thận chỉ làm việc vào ban đêm', 'Kidneys work just at night'), q('Ban ngày con có đi tiểu không?', 'Do you pass urine in the daytime?')],
              [q('Nước ra được, nhưng rác có thể vẫn kẹt lại trong máu', 'Water gets out, yet waste may still be stuck in the blood'), q('Phải thử máu và nước tiểu mới biết.', 'It takes a blood and urine test to know.'), true]
            ],
            q('Bệnh thận thường im lặng tới khi mất phần lớn sức lọc. Ai bị tiểu đường hay cao huyết áp nên thử máu, thử nước tiểu mỗi năm.', 'Kidney disease is often silent until most of the filtering is lost. Anyone with diabetes or high blood pressure should have blood and urine tested each year.'),
            { svg: figP1, alt: q('Quả thận xám.', 'A grey kidney.') }),
          mc('b11dl-p2', 'what-if',
            q('Nếu lỗ trên màng lọc to gấp nhiều lần, protein lọt qua được thì sao?', 'What if the holes in the membrane were so large that proteins got through?'),
            [
              [q('Máu sạch hơn vì bỏ được nhiều thứ', 'Cleaner blood, with more thrown out'), q('Protein trong máu là rác hay là thứ cần dùng?', 'Are blood proteins waste, or needed?')],
              [q('Không đổi, vì máu không có protein', 'No change, as blood has no protein'), q('Kháng thể làm bằng gì?', 'What are antibodies made of?')],
              [q('Mất protein giữ nước trong mạch, nên người phù lên', 'The proteins that hold water in the vessels are lost, and the body swells'), q('Kháng thể và các chất đông máu cũng trôi theo.', 'Antibodies and clotting factors would drain away too.'), true],
              [q('Buổi lọc xong nhanh mà chẳng mất gì', 'Sessions end sooner, at no cost'), q('Có phải chỉ mỗi rác mới nhỏ hơn cái lỗ to ấy không?', 'Is it just waste that fits through a big hole?')]
            ],
            q('Thận bị viêm cũng rò như vậy. Dấu hiệu là nước tiểu nổi bọt lâu tan, mí mắt sưng buổi sáng. Thấy thế thì đi khám.', 'Inflamed kidneys leak in this way. Signs are urine with lasting foam and puffy eyelids in the morning. If you see them, see a doctor.'),
            { svg: figP2, alt: q('Màng có lỗ rất to.', 'A membrane with a very large hole.') }),
          mc('b11dl-p3', 'explain',
            q('Vì sao mỗi buổi lọc mất tới mấy tiếng, mà không bơm thật nhanh cho xong trong nửa giờ?', 'Why does each session take hours? Why not pump fast and finish in half an hour?'),
            [
              [q('Vì máy móc ở bệnh viện đều là loại cũ, chạy rất chậm và hay phải dừng lại nghỉ', 'Because the machines in hospitals are all old, run very slowly and often have to stop for a rest'), q('Máy mới thì có làm trong nửa giờ được không?', 'Would a new machine do it in half an hour?')],
              [q('Vì rác trong tế bào cần thời gian mới ra máu, rút nhanh dễ tụt huyết áp', 'Because waste in cells needs time to reach the blood, and fast removal drops blood pressure'), q('Phần lớn nước và urea nằm ngoài mạch máu.', 'Most water and urea lie outside the vessels.'), true],
              [q('Vì máu phải nguội hẳn rồi mới lọc được', 'Because blood must cool right down before it can be filtered'), q('Đưa máu lạnh về người thì có ổn không?', 'Would it be fine to send cold blood back?')],
              [q('Vì phải đợi cho cơ thể làm ra máu mới thay cho máu cũ', 'Because the body has to make new blood in place of the old'), q('Máu lọc xong có được trả về không?', 'Does the cleaned blood go back?')]
            ],
            q('Có nơi cho lọc tại nhà qua màng bụng, làm chậm suốt đêm. Nhẹ nhàng hơn cho tim, nhưng phải giữ sạch thật kĩ.', 'Some people do it at home through the lining of the belly, slowly overnight. It is gentler on the heart, but demands great cleanliness.'),
            { svg: figP3, alt: q('Đồng hồ.', 'A clock.') }),
          {
            id: 'b11dl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Máy đưa 300 mL máu qua quả lọc mỗi phút. Sau bốn giờ, bao nhiêu lít máu đã đi qua?', 'A machine sends 300 mL of blood through the filter each minute. After four hours, how many litres have passed?'),
            figure: { svg: figP4, alt: q('Quả lọc.', 'A filter.') },
            answer: 72, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 1.2, feedback: q('Con nhân với số giờ. Đề cho mỗi phút.', 'You multiplied by hours. The rate is per minute.') },
              { value: 72000, feedback: q('Đó là mi-li-lít. Đề hỏi lít.', 'That is in millilitres. Litres are asked for.') }
            ],
            wrongFeedback: q('Bốn giờ có mấy phút?', 'How many minutes are in four hours?'),
            hint: q('300 × 240 = 72000 mL.', '300 × 240 = 72000 mL.'),
            explain: q('300 × 240 = 72000 mL, tức 72 lít. Người chỉ có chừng 5 lít máu, nên mỗi giọt đã đi qua máy hơn mười lần.', '300 × 240 = 72000 mL, or 72 litres. A person has about 5 litres, so each drop went round more than ten times.')
          },
          {
            id: 'b11dl-p5', type: 'order', kind: 'predict',
            prompt: q('Đi theo một giọt máu trong buổi lọc. Xếp thứ tự.', 'Follow a drop of blood through a session. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Theo ống ra khỏi cánh tay', 'Leaves the arm by a tube') },
              { text: q('Qua quả lọc, rác sang dịch', 'Passes the filter, waste crossing to the fluid') },
              { text: q('Qua bầu giữ lại bọt khí', 'Passes a chamber that traps air bubbles') },
              { text: q('Theo ống kia trở về cánh tay', 'Returns to the arm by the other tube') }
            ],
            wrongFeedback: q('Bọt khí phải bị giữ lại trước khi máu đi đâu?', 'Bubbles must be caught before the blood goes where?'),
            hint: q('Ra, lọc, giữ bọt, về.', 'Out, filter, trap, back.'),
            explain: q('Bọt khí lọt vào mạch thì có thể chặn dòng máu, nên máy có mắt điện tử canh bọt và tự dừng.', 'Air in a vessel can block the flow, so the machine has an electronic eye for bubbles and stops by itself.')
          },
          mc('b11dl-p6', 'compute',
            q('Thận thật làm việc 168 giờ mỗi tuần. Máy lọc 3 buổi, mỗi buổi 4 giờ. Thận thật làm lâu gấp mấy lần máy?', 'Real kidneys work 168 hours a week. The machine does 3 sessions of 4 hours. How many times longer do real kidneys work?'),
            [
              [q('14 lần', '14 times'), q('3 × 4 = 12 giờ, 168 : 12 = 14.', '3 × 4 = 12 hours, 168 : 12 = 14.'), true],
              [q('156 lần', '156 times'), q('Con lấy trừ. Gấp mấy lần thì làm phép gì?', 'You subtracted. What gives “how many times”?')],
              [q('42 lần', '42 times'), q('Con mới tính một buổi thôi.', 'You counted one session.')],
              [q('56 lần', '56 times'), q('Con chia cho số buổi, chưa kể mỗi buổi mấy giờ.', 'You divided by sessions and left out the hours in each.')]
            ],
            q('Vì vậy máy chỉ làm thay được một phần nhỏ. Ghép thận, nếu có thận hợp, thường cho sức khoẻ tốt hơn.', 'So the machine takes over just a small part. A transplant, when a matching kidney is found, often gives better health.'),
            { svg: figP6, alt: q('Quả thận và quả lọc.', 'A kidney and a filter.') })
        ]
      },
      apply: {
        intro: q('Cơn đau hông ở kí túc xá, túi trà, và nhà vệ sinh trường.', 'A cramp in the dormitory, a tea bag, and the school toilets.'),
        questions: [
          mc('b11dl-a1', 'real-world',
            q('Bạn cùng phòng nội trú đau quặn một bên hông lưng, tiểu buốt, nước tiểu đỏ hồng và đang sốt. Con làm gì?', 'Your roommate has cramping pain in one side of the back, burning urine that looks pink, and a fever. What do you do?'),
            [
              [q('Báo thầy cô đưa bạn đi khám ngay hôm nay', 'Tell a teacher, so they see a doctor today'), q('Sỏi kèm sốt có thể là thận đang nhiễm trùng, phải chữa gấp.', 'A stone with a fever may mean an infected kidney, which is urgent.'), true],
              [q('Cho bạn uống thật nhiều bia để sỏi trôi ra', 'Give them lots of beer to flush the stone out'), q('Rượu bia làm cơ thể giữ nước hay mất nước?', 'Does alcohol keep water in or drive it out?')],
              [q('Mua kháng sinh còn dư của người khác', 'Use somebody’s leftover antibiotics'), q('Có biết đúng thuốc, đúng liều không?', 'Is it the right drug at the right dose?')],
              [q('Chờ vài hôm cho tự hết', 'Wait a few days for it to pass'), q('Đang sốt mà chờ thì vi khuẩn làm gì?', 'With a fever, what do the bacteria do meanwhile?')]
            ],
            q('Đau dữ, ói liên tục hoặc không tiểu được thì vào cấp cứu luôn. Củ dền, thanh long đỏ cũng làm nước tiểu đỏ. Không ăn mấy món đó mà vẫn đỏ thì đi khám, dù không đau.', 'For severe pain, nonstop vomiting or no urine at all, go straight to emergency. Beetroot and red dragon fruit redden urine too. If you ate neither and it is red, see a doctor even without pain.'),
            { svg: figA1, alt: q('Một bạn đau bên hông.', 'A friend with pain in the side.') }),
          mc('b11dl-a2', 'connect',
            q('Nhúng túi trà vào ly nước nóng: màu và vị thấm ra, còn bã trà nằm lại trong túi. Giống điều gì trong bài?', 'Dip a tea bag in hot water: colour and taste seep out, the leaves stay in the bag. What in the lesson is this like?'),
            [
              [q('Sỏi lớn dần trong thận', 'A stone growing in a kidney'), q('Ở đó có thứ gì đang thấm qua màng không?', 'Is anything seeping through a membrane there?')],
              [q('Bọt khí bị giữ lại trong bầu', 'Bubbles trapped in the chamber'), q('Bầu ấy giữ khí. Còn túi trà để thứ gì đi ra?', 'That traps air. What does a tea bag let out?')],
              [q('Thận tiết hormone vào máu', 'Kidneys sending a hormone into blood'), q('Hormone được làm ra tại chỗ. Trà thì có làm ra màu mới không?', 'A hormone is made there. Does tea make new colour?')],
              [q('Urea sang dịch lọc, hồng cầu ở lại', 'Urea crossing over while red cells stay'), q('Lỗ nhỏ chọn theo kích cỡ, chênh lệch thì kéo đi.', 'Small holes choose by size, and the difference does the pulling.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ly trà đứng yên nên đậm dần rồi thôi. Máy thì thay dịch mới liên tục.', 'The picture breaks at one point: the cup stands still, so it darkens and then stops. The machine keeps bringing fresh fluid.'),
            { svg: figA2, alt: q('Ly trà và túi trà.', 'A cup of tea and a tea bag.') }),
          {
            id: 'b11dl-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con cả buổi học không uống giọt nước nào: “Nhà vệ sinh trường dơ lắm, uống vô là phải đi.” Con nói gì với bạn?', 'Your friend drinks nothing all school day: “The school toilets are filthy, and if I drink I have to go.” What do you say?'),
            figure: { svg: figA3, alt: q('Chai nước bị gạch.', 'A crossed-out water bottle.') },
            points: [
              q('Nhịn uống thì nước tiểu đặc, dễ có sỏi.', 'No water makes thick urine and stones.'),
              q('Nhịn tiểu lâu thì dễ nhiễm trùng.', 'Holding on too long invites infection.'),
              q('Cùng nhau báo thầy cô để sửa nhà vệ sinh.', 'Tell teachers together to fix the toilets.')
            ],
            model: q('Tớ cũng ngại nhà vệ sinh đó. Nhưng nhịn uống thì nước tiểu đặc, dễ thành sỏi, còn nhịn tiểu thì dễ nhiễm trùng, đau lắm. Mình uống từng ngụm nhỏ, đi lúc vắng, mang theo giấy và xà phòng. Rồi cả lớp cùng viết thư nhờ cô nói với trường dọn. Lỗi không phải ở mình.', 'I hate those toilets too. But without water urine gets thick and stones can form, and holding on brings infections that really hurt. Let us sip little by little, go when it is quiet, and carry tissue and soap. Then the class can write to ask our teacher to get them cleaned. It is not our fault.'),
            explain: q('Nước tiểu vàng nhạt là đủ nước. Trời nóng hay vừa chơi thể thao thì cần nhiều hơn.', 'Pale yellow means enough water. In the heat or after sport you need more.')
          }
        ],
        mission: q('Trong một ngày học, ghi lại mỗi lần uống nước và màu nước tiểu sau đó. Cuối ngày xem quãng nào dài nhất mà con không uống gì. Ngày mai đặt chai nước ngay trên bàn vào quãng ấy.', 'On one school day, note each drink and the colour of your urine after it. At the end, find the longest stretch without a drink. Tomorrow, put a bottle on your desk for that stretch.')
      },
      review: {
        cards: [
          { id: 'b11dl-r1', front: q('Rác qua màng nhờ đâu?', 'What carries waste across?'), back: q('Khuếch tán: từ chỗ nhiều sang chỗ ít.', 'Diffusion: from more to less.') },
          { id: 'b11dl-r2', front: q('Vì sao pha muối, đường vào dịch lọc?', 'Why put salt and sugar in the fluid?'), back: q('Để muối và đường trong máu không bị mất.', 'So the blood does not lose its own.') },
          { id: 'b11dl-r3', front: q('Vì sao hồng cầu không lọt ra?', 'Why do red cells stay?'), back: q('Chúng to hơn lỗ màng nhiều.', 'They are far larger than the holes.') },
          { id: 'b11dl-r4', front: q('Máy còn thiếu việc gì của thận?', 'Which kidney job does the machine miss?'), back: q('Làm hormone gọi tuỷ xương tạo hồng cầu.', 'Making the hormone that calls for red cells.') },
          { id: 'b11dl-r5', front: q('Phòng sỏi thận thế nào?', 'How do you prevent kidney stones?'), back: q('Uống đủ nước và ăn bớt mặn.', 'Drink enough water and eat less salt.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
