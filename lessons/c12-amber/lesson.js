/* Lesson: c12-amber — Hổ phách: nhựa cây, nối đôi, trùng hợp, mạng lưới (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-amber/resin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', AM = '#f59e0b', BK = '#a16207';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function gem(x, y, k, c) { return '<path d="M' + (x - 30 * k) + ',' + (y + 4 * k) + ' Q' + (x - 28 * k) + ',' + (y - 28 * k) + ' ' + (x + 2 * k) + ',' + (y - 30 * k) + ' Q' + (x + 32 * k) + ',' + (y - 26 * k) + ' ' + (x + 30 * k) + ',' + (y + 4 * k) + ' Q' + (x + 26 * k) + ',' + (y + 30 * k) + ' ' + x + ',' + (y + 30 * k) + ' Q' + (x - 28 * k) + ',' + (y + 28 * k) + ' ' + (x - 30 * k) + ',' + (y + 4 * k) + ' Z" fill="' + (c || AM) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ant(x, y) { return path('M' + (x - 4) + ',' + y + ' L' + (x - 10) + ',' + (y + 9) + ' M' + x + ',' + y + ' V' + (y + 10) + ' M' + (x + 4) + ',' + y + ' L' + (x + 9) + ',' + (y + 9) + ' M' + (x + 11) + ',' + (y - 4) + ' L' + (x + 17) + ',' + (y - 10), INK, 2) + '<ellipse cx="' + (x - 10) + '" cy="' + y + '" rx="7" ry="5" fill="' + INK + '"/><circle cx="' + x + '" cy="' + y + '" r="3.5" fill="' + INK + '"/><circle cx="' + (x + 9) + '" cy="' + (y - 1) + '" r="4.5" fill="' + INK + '"/>'; }
  function drop(x, y, k) { return '<path d="M' + x + ',' + (y - 14 * k) + ' Q' + (x + 11 * k) + ',' + y + ' ' + (x + 8 * k) + ',' + (y + 7 * k) + ' Q' + x + ',' + (y + 14 * k) + ' ' + (x - 8 * k) + ',' + (y + 7 * k) + ' Q' + (x - 11 * k) + ',' + y + ' ' + x + ',' + (y - 14 * k) + ' Z" fill="' + AM + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(gem(98, 62, 1.15) + ant(98, 64) + sep(156) + ques(278, 84), 126);

  /* learning part 1 */
  var figWound = centred(rect(72, 22, 40, 78, '#b08968', 4) + path('M80,42 L100,50', INK, 5) + drop(94, 68, 0.9) + drop(100, 88, 0.6), 108);
  var figDouble = centred(ball(86, 62, 9, '#475569') + path('M97,57 H111 M97,67 H111', INK, 4) + ball(122, 62, 9, '#475569') + path('M131,56 L146,44 M131,68 L146,80 M77,56 L62,44 M77,68 L62,80', INK, 4), 96);
  var figScent = centred(drop(92, 78, 1.3) + path('M74,48 Q66,38 74,28 M92,46 Q84,36 92,26 M110,48 Q102,38 110,28', GN, 4), 110);

  /* learning part 2 */
  var figChain = centred(path('M66,62 H146', INK, 4) + ball(66, 62, 9, AM) + ball(93, 62, 9, AM) + ball(120, 62, 9, AM) + ball(147, 62, 9, AM), 94);
  var figNet = centred(path('M66,36 H144 M66,62 H144 M66,88 H144 M66,36 V88 M92,36 V88 M118,36 V88 M144,36 V88', INK, 3) + [66, 92, 118, 144].map(function (x) { return [36, 62, 88].map(function (y) { return ball(x, y, 6, AM); }).join(''); }).join(''), 95);
  var figYoung = centred(gem(82, 62, 0.75, '#fde68a') + path('M112,62 H132 M124,54 L132,62 L124,70', INK, 4) + gem(162, 62, 0.75), 78);

  /* learning part 3 */
  var figSeal = centred(gem(98, 62, 1.15) + ant(98, 64), 102);
  var figCharge = centred(gem(96, 46, 0.7) + rect(66, 86, 12, 7, '#fff', 1) + rect(90, 84, 12, 7, '#fff', 1) + rect(114, 87, 12, 7, '#fff', 1) + path('M72,82 V74 M96,80 V74 M120,83 V74', BL, 3), 104);

  /* questions */
  var figC1 = card(gem(100, 40, 0.6) + '<path d="M100,64 Q104,74 114,72 Q124,86 116,98 H84 Q76,86 86,74 Q92,76 100,64 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/>' + sep(150) + ques(275, 84), 126);
  var figC2 = card(path('M84,26 Q112,44 84,62 Q56,80 84,98 M84,26 Q56,44 84,62 Q112,80 84,98', BL, 4) + path('M70,44 H98 M70,80 H98', INK, 3) + sep(132) + ques(266, 84), 126);
  var figP1 = card(rect(76, 22, 40, 78, '#b08968', 4) + path('M88,92 V34 M81,42 L88,33 L95,42', BL, 4) + drop(106, 66, 0.7) + sep(142) + ques(271, 84), 126);
  var figP2 = card(ball(76, 62, 9, '#475569') + path('M87,62 H107', INK, 4) + ball(118, 62, 9, '#475569') + sep(152) + ques(276, 84), 126);
  var figP3 = card(gem(98, 62, 1.15) + path('M82,56 Q90,48 98,56 Q106,48 114,56 M98,56 V70', INK, 4) + sep(156) + ques(278, 84), 126);
  var figP4 = card(path('M60,62 H150', INK, 4) + ball(62, 62, 7, AM) + ball(82, 62, 7, AM) + ball(102, 62, 7, AM) + ball(122, 62, 7, AM) + ball(142, 62, 7, AM) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(gem(98, 44, 0.7) + rect(62, 76, 72, 20, '#e2e8f0', 4) + path('M98,66 V76', INK, 4) + sep(156) + ques(278, 84), 126);
  var figA1 = card(path('M64,38 Q100,110 136,38', INK, 3) + ball(72, 54, 7, AM) + ball(84, 68, 7, AM) + ball(100, 74, 7, AM) + ball(116, 68, 7, AM) + ball(128, 54, 7, AM) + sep(158) + ques(279, 84), 126);
  var figA2 = card(rect(60, 28, 84, 68, '#fef3c7', 3, BK, 6) + path('M72,84 L94,54 L108,72 L120,60 L134,84', GN, 5) + ball(120, 46, 6, '#fde047') + sep(166) + ques(283, 84), 126);
  var figA3 = card(gem(98, 62, 1.15) + path('M80,66 Q90,56 104,62 Q114,66 116,54 Q116,44 108,46 M84,70 L78,78 M94,68 L92,78 M104,68 L108,78 M80,62 L74,54', INK, 4) + sep(156) + ques(278, 84), 126);
  var figSummary = centred(drop(76, 62, 1.1) + path('M96,62 H116 M108,54 L116,62 L108,70', INK, 4) + gem(150, 62, 0.8), 80);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-amber',
    version: 1,
    minutes: 45,
    summary: q('Nhựa cây gồm nhiều phân tử nhỏ có nối đôi C=C. Bị chôn vùi rất lâu, chúng nối nhau thành mạng polymer cứng: hổ phách.', 'Tree resin is made of small molecules with C=C double bonds. Buried for ages, they link into a hard polymer network: amber.'),
    terms: [q('nhựa cây', 'resin'), q('trùng hợp', 'polymerisation'), q('mạng không gian', 'cross-linked network'), q('copal', 'copal')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HuyK Chế Tác Kim Hoàn', verified: '2026-12-27', title: q('Hổ phách được hình thành như thế nào?', 'How is amber formed? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=un-S7QVKrYI' },
      { kind: 'video', lang: 'en', source: 'Knowitt', verified: '2026-12-27', title: q('Nhựa cây hoá thành hổ phách ra sao? (tiếng Anh)', 'How does tree resin fossilise into amber?'), url: 'https://www.youtube.com/watch?v=eHWWX3Jmf6c' }
    ],
    steps: {
      hook: {
        scenario: q('Trong viên đá màu vàng này có một con kiến. Nó sống cách đây hơn 40 triệu năm, mà còn nguyên cả râu.', 'Inside this golden stone is an ant. It lived over 40 million years ago, and even its feelers are still there.'),
        prompt: q('Viên đá ấy vốn là gì?', 'What was this stone once?'),
        figure: { svg: figHook, alt: q('Viên màu vàng có con kiến.', 'A golden piece with an ant.') },
        options: [
          { text: q('Đá nóng chảy từ núi lửa', 'Molten rock from a volcano') },
          { text: q('Mật ong khô lại', 'Dried honey') },
          { text: q('Nhựa dính của một cái cây', 'The sticky resin of a tree') }
        ],
        answer: 2,
        reveal: q('Nó vốn là nhựa dính của một cái cây. Con kiến đậu vào rồi mắc kẹt. Bùn cát vùi kín giọt nhựa. Các phân tử nhỏ trong nhựa từ từ móc vào nhau thành mạng lưới, nên nó cứng lại. Đá nóng chảy thì đã thiêu con kiến ngay.', 'It was sticky resin from a tree. The ant landed on it and got stuck. Mud and sand sealed the drop. The small molecules in the resin slowly hooked together into a network, so it went hard. Molten rock would have burnt the ant at once.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-amber/resin-lab',
        tasks: [
          { id: 'c12hp-t1', auto: true, text: q('Mở Số phận giọt nhựa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fate of a drop. Get 4 cases right on the first guess.') },
          { id: 'c12hp-t2', auto: true, text: q('Mở Thật hay giả. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Real or fake. Get 4 cases right on the first guess.') },
          { id: 'c12hp-t3', auto: false, text: q('Tìm trong nhà ba thứ gọi là “nhựa”. Thứ nào từ cây, thứ nào từ dầu mỏ? Kể rồi đánh dấu.', 'Find three things at home made of rubber, resin or plastic. Which came from a tree and which from oil? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Giọt nhựa của cái cây', 'A tree’s drop of resin'), items: [
              { svg: figWound, alt: q('Thân cây có vết cắt, nhựa rỉ ra.', 'A cut trunk oozing resin.'), text: q('Cây bị thương thì **ứa nhựa dính**. Nhựa **bịt vết thương** và chặn **sâu, nấm**.', 'A hurt tree **oozes sticky resin**. It **seals the wound** and keeps out **insects and fungi**.') },
              { svg: figDouble, alt: q('Hai carbon nối đôi.', 'Two carbons with a double bond.'), text: q('Nhựa gồm nhiều phân tử nhỏ họ **terpene**. Nhiều phân tử còn **nối đôi C=C**.', 'Resin holds many small molecules of the **terpene** family. Many of them have **C=C double bonds**.') },
              { svg: figScent, alt: q('Hơi thơm bay lên từ giọt nhựa.', 'Scent rising from the drop.'), text: q('Phần nhẹ **bay hơi**, đó là **mùi thông**. Phần còn lại **đặc dần**.', 'The light part **evaporates**: that is the **smell of pine**. The rest slowly **thickens**.') }
          ] },
          { type: 'check', question: mc('c12hp-c1', 'predict',
            q('Hơ nóng một viên hổ phách, nó có chảy thành giọt như sáp nến không?', 'If you heat a piece of amber, does it melt into drops like candle wax?'),
            [
              [q('Có, chảy còn nhanh hơn sáp', 'Yes, and faster than wax'), q('Phân tử sáp rời nhau. Còn trong viên này?', 'Wax molecules are separate. And in this piece?')],
              [q('Không: nó mềm ra rồi phân huỷ, bốc khói thơm', 'No: it softens, then breaks down in scented smoke'), q('Muốn chảy thành giọt thì các mạch phải rời nhau được.', 'To drip, the chains would have to come apart.'), true],
              [q('Nó hoá thành nước', 'It turns into water'), q('Trong nó có phân tử nước không?', 'Is it made of water molecules?')],
              [q('Con kiến bên trong sẽ thức dậy và tự mở cửa đi ra, vì nó đã ngủ một giấc dài quá rồi nên rất dễ tỉnh', 'The ant inside will wake up and let itself out, for after such a very long sleep it is easily roused'), q('Con kiến còn sống không?', 'Is the ant still alive?')]
            ],
            q('Người thợ có thể hơ ấm vừa phải để uốn nhẹ, nhưng quá tay là viên đá cháy đen.', 'Craftsmen can warm it gently to bend it a little, but too much heat chars it.'),
            { svg: figC1, alt: q('Viên màu vàng trên lửa.', 'A golden piece over a flame.') }) },
          { type: 'chain', title: q('Từ dính thành cứng', 'From sticky to hard'), items: [
              { svg: figChain, alt: q('Bốn hạt nối thành chuỗi.', 'Four beads in a chain.'), text: q('Dưới đất, nối đôi **mở ra**, phân tử này **móc** vào phân tử kia. Đó là **trùng hợp**.', 'Underground the double bonds **open** and one molecule **hooks** on to the next. This is **polymerisation**.') },
              { svg: figNet, alt: q('Các chuỗi nối chéo thành lưới.', 'Chains joined across into a net.'), text: q('Các mạch còn **nối chéo** thành **mạng lưới**. Khối nhựa **cứng lại**, dung môi khó làm tan.', 'The chains also link **across** into a **network**. The lump turns **hard** and solvents can hardly dissolve it.') },
              { svg: figYoung, alt: q('Viên nhạt màu, rồi viên sẫm màu.', 'A pale piece, then a deep golden one.'), text: q('Mới nối dở thì gọi là **copal**. Nối gần xong mới là **hổ phách**. Không có **mốc tuổi** nào ai cũng theo.', 'Half-linked resin is **copal**. Nearly finished, it is **amber**. There is no **age limit** that everyone agrees on.') }
          ] },
          { type: 'check', question: mc('c12hp-c2', 'explain',
            q('Trong phim, người ta lấy DNA từ côn trùng trong hổ phách để làm sống lại khủng long. Vì sao ngoài đời không làm được?', 'In a film, DNA from insects in amber brings dinosaurs back. Why can this not be done in real life?'),
            [
              [q('Vì hổ phách quá đắt', 'Amber costs too much'), q('Có tiền mua thì làm được không?', 'Would money make it work?')],
              [q('Vì khủng long không có DNA', 'Dinosaurs had no DNA'), q('Sinh vật nào có tế bào mà thiếu DNA?', 'Which living thing with cells lacks DNA?')],
              [q('Qua hàng chục triệu năm, DNA đã đứt vụn hết', 'Over tens of millions of years the DNA has broken into nothing readable'), q('Hình dáng còn, nhưng phân tử dài thì không.', 'The shape lasts, the long molecule does not.'), true],
              [q('Vì khủng long rất hay hờn, thấy mình bị quên lâu như thế thì có gọi mấy chúng cũng nhất quyết không về', 'Dinosaurs sulk, and having been forgotten for so long they would refuse to come back however much they were called'), q('Chuyện này do phân tử hay do tính nết?', 'Is this about molecules, or about moods?')]
            ],
            q('DNA cổ nhất đọc được tới nay khoảng 2 triệu năm, nhờ nằm trong đất đóng băng.', 'The oldest DNA read so far is about 2 million years old, and it lay in frozen ground.'),
            { svg: figC2, alt: q('Chuỗi xoắn DNA.', 'A DNA helix.') }) },
          { type: 'chain', title: q('Chiếc hộp thời gian', 'A box of time'), items: [
              { svg: figSeal, alt: q('Con kiến trong viên vàng.', 'An ant in a golden piece.'), text: q('Con vật bị bọc **kín và khô**. **Vi khuẩn** khó làm việc, nên **hình dáng** còn tới từng sợi lông.', 'The animal is sealed **tight and dry**. **Bacteria** can hardly work, so its **shape** lasts, down to single hairs.') },
              { svg: figCharge, alt: q('Viên vàng hút giấy vụn.', 'A golden piece picking up paper.'), text: q('Chà hổ phách vào len thì nó **hút giấy vụn**. Người Hy Lạp gọi nó là **elektron**, từ đó có chữ **electron**.', 'Rub amber on wool and it **picks up bits of paper**. The Greeks called it **elektron**, which gave us the word **electron**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói như thể mọi nhựa cây giống nhau. Mỗi loài cây cho nhựa khác, và chỉ vài loại nhựa trở thành hổ phách.', 'We speak as if all resin were the same. Each kind of tree differs, and just a few resins ever become amber.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: các phân tử còn rời nhau hay đã móc thành mạng?', 'Ask: are the molecules still separate, or hooked into a network?') },
        keyPoints: [
          { svg: figDouble, alt: q('Nối đôi.', 'A double bond.'), text: q('Chỗ để phân tử móc vào nhau.', 'The place where molecules can hook up.') },
          { svg: figNet, alt: q('Mạng lưới.', 'A network.'), text: q('Cứng, khó tan, không chảy thành giọt.', 'Hard, slow to dissolve, never drips.') },
          { svg: figYoung, alt: q('Non và già.', 'Young and old.'), text: q('Copal nối dở, hổ phách nối gần xong.', 'Copal is half linked, amber nearly done.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết trùng hợp cần nối đôi. Ở đây thiên nhiên làm việc ấy, không cần nhà máy.', 'You know this reaction needs double bonds. Here nature does it, with no factory.') },
          { lesson: 'c12-epoxy', note: q('Keo epoxy thành mạng lưới trong vài giờ. Hổ phách cũng thành mạng lưới, nhưng rất chậm.', 'Epoxy becomes a network in hours. Amber does too, but very slowly.') }
        ]
      },
      practice: {
        questions: [
          mc('c12hp-p1', 'find-error',
            q('Bạn nói: “Hổ phách là nước nuôi cây, thứ chảy từ rễ lên lá, đông cứng lại.” Nhầm ở đâu?', 'A friend says, “Amber is the sap that feeds the tree, running from root to leaf, gone hard.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nước nuôi cây chủ yếu là gì?', 'What is that liquid mostly made of?')],
              [q('Phải nói là chảy từ lá xuống rễ', 'It should run from leaf to root'), q('Đổi chiều thì chất trong đó có đổi không?', 'Does the direction change the substance?')],
              [q('Phải nói là nước mắt của cây, vì cây buồn thì khóc ra những giọt vàng rồi để dành cho con cháu làm quà', 'It should say the tree’s tears, since a sad tree weeps golden drops and saves them as gifts for its descendants'), q('Cây có tuyến nước mắt không?', 'Do trees have tear glands?')],
              [q('Đó là nhựa dính cây ứa ra để bịt vết thương; nước nuôi cây là dòng khác', 'It is the sticky resin a tree sheds to seal a wound; the feeding sap is another stream'), q('Nước nuôi cây bay hơi hết, không để lại viên cứng.', 'Sap dries up and leaves no hard lump.'), true]
            ],
            q('Nhựa thông người ta lấy ở rừng thông cũng là loại nhựa này.', 'The resin tapped from pine forests is the same kind of thing.'),
            { svg: figP1, alt: q('Thân cây có hai dòng khác nhau.', 'A trunk with two different streams.') }),
          mc('c12hp-p2', 'what-if',
            q('Giả sử các phân tử trong nhựa cây chỉ toàn liên kết đơn, không có C=C. Hàng triệu năm sau thì sao?', 'Suppose the molecules in resin had single bonds alone, with no C=C. What would we find millions of years later?'),
            [
              [q('Hổ phách cứng hơn', 'Harder amber'), q('Lấy gì để nối các phân tử lại?', 'What would join the molecules?')],
              [q('Kim cương', 'Diamonds'), q('Nhựa cây có đủ sức ép và sức nóng để thành kim cương không?', 'Would there be enough heat and pressure?')],
              [q('Khó thành viên cứng, vì các phân tử không móc vào nhau được', 'Hardly any hard lumps, as the molecules could not link up'), q('Thiếu chỗ nối thì chúng tan đi hoặc bị rửa trôi.', 'With nowhere to join, they dissolve or wash away.'), true],
              [q('Mật ong, vì phân tử nào không chịu nắm tay nhau thì lâu ngày sẽ tự chuyển sang vị ngọt cho đỡ buồn chán', 'Honey, for molecules that will not hold hands turn sweet by themselves in time, just to be less bored'), q('Vị ngọt của mật ong là do chất nào?', 'Which substance makes honey sweet?')]
            ],
            q('Cũng vì lí do ấy, polyethylene phải làm từ ethylene có nối đôi, chứ không làm từ ethane.', 'For the same reason polyethylene is made from ethylene, with its double bond, and not from ethane.'),
            { svg: figP2, alt: q('Hai carbon với một nối đơn.', 'Two carbons with a single bond.') }),
          mc('c12hp-p3', 'explain',
            q('Trong hổ phách hay gặp kiến, ruồi, nhện bé xíu, mà rất hiếm gặp chim hay chuột. Vì sao?', 'Amber often holds tiny ants, flies and spiders, but very seldom a bird or a mouse. Why?'),
            [
              [q('Thời đó chưa có chim', 'There were no birds then'), q('Hoá thạch chim xuất hiện từ khi nào?', 'How old are the oldest bird fossils?')],
              [q('Con lớn đủ sức giật ra khỏi nhựa dính, con bé thì không', 'Big animals can pull free of the sticky resin; small ones cannot'), q('Giọt nhựa lại nhỏ, chỉ phủ kín được con bé.', 'A drop is small too, and covers just small bodies.'), true],
              [q('Chim không thích màu vàng', 'Birds dislike yellow'), q('Màu sắc có quyết định con nào mắc kẹt không?', 'Does colour decide who gets stuck?')],
              [q('Chuột ăn hết nhựa', 'Mice ate the resin'), q('Có con chuột nào ăn nhựa cây dính không?', 'Would a mouse eat sticky resin?')]
            ],
            q('Thỉnh thoảng vẫn có chuyện lạ: năm 2016 người ta tìm thấy một mẩu đuôi khủng long còn lông trong hổ phách Myanmar.', 'There are rare surprises: in 2016 a piece of feathered dinosaur tail was found in amber from Myanmar.'),
            { svg: figP3, alt: q('Hình con chim trong viên vàng.', 'A bird shape in a golden piece.') }),
          {
            id: 'c12hp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một mạch trong nhựa cây hoá cứng có khối lượng phân tử 7 500. Mỗi mắt xích nặng 300. Mạch ấy có bao nhiêu mắt xích?', 'A chain in hardened resin has a molecular mass of 7 500. Each unit weighs 300. How many units are in the chain?'),
            figure: { svg: figP4, alt: q('Chuỗi các mắt xích.', 'A chain of units.') },
            answer: 25, tolerance: 0, unit: q('mắt xích', 'units'),
            commonErrors: [
              { value: 7200, feedback: q('Con trừ một mắt. Muốn đếm số mắt thì làm phép gì?', 'You took away one unit. Which operation counts them all?') },
              { value: 0.04, feedback: q('Con chia ngược. Một mạch dài có thể ít hơn một mắt không?', 'Upside down. Can a long chain have less than one unit?') }
            ],
            wrongFeedback: q('Cả mạch nặng gấp mấy lần một mắt?', 'How many times heavier is the chain than one unit?'),
            hint: q('Lấy 7 500 chia 300.', 'Divide 7 500 by 300.'),
            explain: q('Nhựa túi ni lông có mạch dài hơn nhiều: hàng nghìn tới hàng chục nghìn mắt xích.', 'Plastic bags have far longer chains: thousands to tens of thousands of units.')
          },
          {
            id: 'c12hp-p5', type: 'order', kind: 'predict',
            prompt: q('Chuyện đời một viên hổ phách: xếp thứ tự.', 'The life of a piece of amber: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cây bị thương, nhựa ứa ra', 'A tree is hurt and resin oozes out') },
              { text: q('Con kiến đậu vào và mắc kẹt', 'An ant lands on it and gets stuck') },
              { text: q('Cây đổ, bùn cát vùi giọt nhựa', 'The tree falls; mud and sand bury the drop') },
              { text: q('Phân tử nối lại, thành khối cứng', 'Molecules join into a hard lump') }
            ],
            wrongFeedback: q('Nhựa còn mềm mới dính được con kiến.', 'Resin has to be soft to catch an ant.'),
            hint: q('Ứa, kẹt, vùi, nối.', 'Ooze, stick, bury, join.'),
            explain: q('Bước cuối dài nhất: ba bước đầu mất vài năm, bước cuối mất hàng triệu năm.', 'The last step is by far the longest: the first three take a few years, the last takes millions.')
          },
          mc('c12hp-p6', 'compute',
            q('Một viên nặng 54 g. Hổ phách có khối lượng riêng 1,08 g/cm³. Nếu là hổ phách thật thì viên ấy có thể tích bao nhiêu?', 'A piece weighs 54 g. Amber has a density of 1.08 g/cm³. If it is real amber, what is its volume?'),
            [
              [q('50 cm³', '50 cm³'), q('54 chia 1,08.', '54 divided by 1.08.'), true],
              [q('58,32 cm³', '58.32 cm³'), q('Con nhân hai số. Đặc hơn nước thì thể tích lớn hay nhỏ hơn 54?', 'You multiplied. Denser than water: is the volume above or below 54?')],
              [q('0,02 cm³', '0.02 cm³'), q('Con chia ngược. Nhỏ hơn hạt gạo sao?', 'Upside down. Smaller than a grain of rice?')],
              [q('52,92 cm³', '52.92 cm³'), q('Con trừ hai đại lượng khác loại.', 'You subtracted two different kinds of quantity.')]
            ],
            q('Thuỷ tinh đặc gấp hơn hai lần. Cùng cỡ mà nặng tay hơn hẳn thì nên nghi.', 'Glass is more than twice as dense. Same size but far heavier: be suspicious.'),
            { svg: figP6, alt: q('Viên đá trên bàn cân.', 'A piece on a scale.') })
        ]
      },
      apply: {
        intro: q('Vòng cho em bé, bức tranh sơn dầu, và viên đá bán trên mạng.', 'A baby’s necklace, an oil painting, and a stone sold online.'),
        questions: [
          mc('c12hp-a1', 'real-world',
            q('Cô bán hàng mời ba mẹ con mua vòng hổ phách cho em bé đeo cổ: “Tiết ra chất giảm đau, bé mọc răng hết quấy.” Con nói gì?', 'A seller offers your parents an amber necklace for the baby: “It gives off a painkiller, so teething will not hurt.” What do you say?'),
            [
              [q('Đừng đeo: vòng có thể siết cổ, hạt rơi làm bé hóc; cho bé cắn vòng mát', 'No: it can strangle, and loose beads can choke; give a cool teething ring'), q('Chưa có bằng chứng nó giảm đau, còn nguy hiểm thì có thật.', 'No proof that it eases pain, but the danger is real.'), true],
              [q('Đeo hai vòng cho chắc, một vòng ở cổ để hết đau và một vòng ở chân để cơn đau không chạy xuống dưới', 'Wear two to be safe, one round the neck to stop the pain and one round the ankle to stop it running down'), q('Đau răng có chạy xuống chân không?', 'Does toothache run down to the feet?')],
              [q('Chỉ đeo lúc bé ngủ', 'Wear it just during sleep'), q('Lúc ngủ có ai trông không?', 'Is anyone watching during sleep?')],
              [q('Mua loại đắt hơn', 'Buy a dearer one'), q('Đắt thì có hết siết cổ không?', 'Does the price stop it strangling?')]
            ],
            q('Đã có em bé tử vong vì loại vòng này. Bé hóc mà tím tái, không khóc được: vỗ lưng ấn ngực và gọi 115.', 'A child has died because of such a necklace. If a baby chokes, turns blue and cannot cry: back blows, chest thrusts, and call 115.'),
            { svg: figA1, alt: q('Chuỗi hạt màu vàng.', 'A string of golden beads.') }),
          mc('c12hp-a2', 'connect',
            q('Hoạ sĩ vẽ tranh bằng dầu hạt lanh. Dầu có nhiều nối đôi. Vài ngày sau lớp dầu lỏng thành màng cứng, dính chặt vào vải. Giống điều gì trong bài?', 'An artist paints with linseed oil, which has many double bonds. Days later the liquid oil is a hard skin, fast on the canvas. What in the lesson is this like?'),
            [
              [q('Mùi thơm bay khỏi giọt nhựa', 'Scent leaving the drop'), q('Dầu lanh khô có phải do bay hơi không?', 'Does linseed oil harden by drying up?')],
              [q('Con kiến còn nguyên hình', 'The ant keeping its shape'), q('Trong lớp dầu có con gì không?', 'Is there a creature in the paint?')],
              [q('Hổ phách hút giấy vụn', 'Amber picking up bits of paper'), q('Ở đây có cọ xát không?', 'Is anything being rubbed?')],
              [q('Các phân tử nhỏ nối với nhau qua chỗ nối đôi, thành khối bền', 'Small molecules linking through their double bonds into something lasting'), q('Từ lỏng thành rắn mà không cần nguội đi.', 'Liquid to solid with no cooling needed.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: dầu lanh nối nhau nhờ oxygen trong vài ngày. Hổ phách thì nối dưới đất, kín khí, rất lâu.', 'The picture breaks at one point: linseed oil links with the help of oxygen in days. Amber links underground, away from air, very slowly.'),
            { svg: figA2, alt: q('Bức tranh sơn dầu.', 'An oil painting.') }),
          {
            id: 'c12hp-a3', type: 'open', kind: 'explain',
            prompt: q('Chú con định mua trên mạng viên “hổ phách” có con bọ cạp to nằm ngay chính giữa, giá rất rẻ. Người bán xúi: “Cứ lấy bật lửa đốt, hoặc đổ acetone vào mà thử.” Con nói gì?', 'Your uncle is about to buy “amber” online with a big scorpion right in the middle, very cheap. “Test it with a lighter, or pour acetone on it,” says the seller. What do you tell your uncle?'),
            figure: { svg: figA3, alt: q('Viên màu vàng có bọ cạp.', 'A golden piece with a scorpion.') },
            points: [
              q('Nêu chỗ nghi: con vật to, nằm ngay ngắn, giá rẻ thường là đồ đúc.', 'Why to doubt: a big animal, neatly placed, very cheap: often moulded.'),
              q('Nói nguy hiểm: acetone rất dễ cháy, hơi gây nhức đầu; đốt thì bỏng.', 'The danger: acetone catches fire easily and its fumes hurt; flames burn.'),
              q('Đề nghị: khoan trả tiền, đem tới phòng kiểm định đá quý.', 'Suggest: do not pay yet; take it to a gem laboratory.')
            ],
            model: q('Chú khoan mua. Con to như bọ cạp ít khi mắc kẹt, mà lại nằm ngay giữa, giá rẻ, con nghĩ là nhựa đúc. Chú cũng đừng thử bằng bật lửa hay acetone. Acetone bắt lửa rất nhanh, hai thứ gần nhau là cháy. Chú hỏi người bán có giấy kiểm định không, rồi đem ra phòng kiểm định.', 'Please wait. Something as big as a scorpion seldom gets stuck, and this one sits right in the middle and is cheap, so I think it is moulded plastic. Do not test it with a lighter or acetone either. Acetone catches fire in a flash, and the two together mean a blaze. Ask the seller for a certificate, and have a gem laboratory look at it.'),
            explain: q('Acetone có trong nước chùi móng tay. Dùng nơi thoáng, xa bếp, xa nhang đèn, và đậy nắp ngay.', 'Acetone is in nail polish remover. Use it in fresh air, away from stoves and candles, and close the lid at once.')
          }
        ],
        mission: q('Thả một lát khoai tây vào ly nước: nó chìm. Đoán trước: khuấy thêm mấy muỗng muối thì nó nổi? Thêm từng muỗng và đếm. Người ta cũng thử hổ phách bằng nước muối như vậy.', 'Drop a slice of potato in a glass of water: it sinks. Guess first: how many spoons of salt will make it float? Add them one by one and count. People test amber with salt water in the same way.')
      },
      review: {
        cards: [
          { id: 'c12hp-r1', front: q('Hổ phách vốn là gì?', 'What was amber once?'), back: q('Nhựa dính ứa ra từ cây.', 'Sticky resin oozing from a tree.') },
          { id: 'c12hp-r2', front: q('Vì sao nó cứng lại?', 'Why did it harden?'), back: q('Phân tử móc nhau qua nối đôi, thành mạng.', 'Molecules hooked up by double bonds into a net.') },
          { id: 'c12hp-r3', front: q('Copal khác gì hổ phách?', 'How does copal differ from amber?'), back: q('Copal còn non, mới nối dở.', 'Copal is young and half linked.') },
          { id: 'c12hp-r4', front: q('Vì sao con kiến còn nguyên hình?', 'Why did the ant keep its shape?'), back: q('Bị bọc kín, khô, vi khuẩn khó làm việc.', 'Sealed and dry, with bacteria held off.') },
          { id: 'c12hp-r5', front: q('Vì sao không cho em bé đeo vòng hổ phách?', 'Why no amber necklace for babies?'), back: q('Có thể siết cổ hoặc làm bé hóc.', 'It can strangle or choke.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
