/* Lesson: c11-nailpolish — Sơn móng tay: dung môi bay hơi, màng polymer, acetone hoà tan (Hoá học 11, hợp chất carbonyl, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-nailpolish/film-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', PK = '#f472b6', DP = '#be185d', SK = '#fed7aa', VL = '#c4b5fd', OR = '#f97316';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bottle(x, y, c) { return rect(x + 11, y, 20, 32, '#334155', 3) + rect(x, y + 34, 42, 40, c, 7); }
  function nail(x, y, c) { return rect(x, y, 40, 76, SK, 18) + '<path d="M' + (x + 8) + ',' + (y + 34) + ' V' + (y + 16) + ' Q' + (x + 20) + ',' + (y + 2) + ' ' + (x + 32) + ',' + (y + 16) + ' V' + (y + 34) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function wave(y, c) { return path('M60,' + y + ' Q71,' + (y - 14) + ' 82,' + y + ' Q93,' + (y + 14) + ' 104,' + y + ' Q115,' + (y - 14) + ' 126,' + y + ' Q137,' + (y + 14) + ' 148,' + y, c || DP, 5); }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 28) + ' Q' + (x + 21) + ',' + (y - 2) + ' ' + (x + 12) + ',' + (y + 14) + ' Q' + x + ',' + (y + 23) + ' ' + (x - 12) + ',' + (y + 14) + ' Q' + (x - 21) + ',' + (y - 2) + ' ' + x + ',' + (y - 28) + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(nail(60, 26, PK) + bottle(110, 26, VL) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figChain = centred(wave(44) + wave(82), 96);
  var figSolvent = centred(wave(64) + ball(74, 32, 6, '#93c5fd') + ball(104, 28, 6, '#93c5fd') + ball(136, 34, 6, '#93c5fd') + ball(74, 98, 6, '#93c5fd') + ball(104, 94, 6, '#93c5fd') + ball(136, 98, 6, '#93c5fd'), 96);
  var figFilm = centred(wave(88) + wave(104) + path('M74,62 V28 M66,37 L74,26 L82,37 M104,62 V28 M96,37 L104,26 L112,37 M134,62 V28 M126,37 L134,26 L142,37', BL, 4), 96);

  /* learning part 2 */
  var figSlip = centred(wave(36) + wave(94) + ball(72, 66, 7, VL) + ball(94, 64, 7, VL) + ball(116, 66, 7, VL) + ball(138, 64, 7, VL), 96);
  var figWater = centred(nail(62, 26, PK) + '<path d="M132,38 Q150,62 143,74 Q132,84 121,74 Q114,62 132,38 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + path('M118,44 L146,82', RD, 5), 96);
  var figFire = centred(bottle(60, 28, VL) + flame(134, 66), 96);

  /* learning part 3 */
  var figNet = centred(path('M62,34 H146 M62,64 H146 M62,94 H146 M78,22 V106 M104,22 V106 M130,22 V106', DP, 5), 96);
  var figItch = centred(nail(84, 26, PK) + '<circle cx="66" cy="50" r="5" fill="' + RD + '"/><circle cx="72" cy="72" r="5" fill="' + RD + '"/><circle cx="66" cy="92" r="5" fill="' + RD + '"/><circle cx="140" cy="50" r="5" fill="' + RD + '"/><circle cx="135" cy="72" r="5" fill="' + RD + '"/><circle cx="142" cy="92" r="5" fill="' + RD + '"/>', 96);

  /* questions */
  var figC1 = card(rect(82, 50, 44, 48, PK, 7) + path('M82,38 V44 M126,38 V44', INK, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(nail(84, 26, '#f8fafc') + sep(172) + ques(286, 84), 126);
  var figP1 = card(nail(84, 26, PK) + sep(172) + ques(286, 84), 126);
  var figP2 = card(bottle(83, 26, '#fde047') + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M76,26 H132 L124,104 H84 Z" fill="#f8fafc" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(62, 76, 84, 18, '#94a3b8', 3) + rect(74, 60, 60, 13, PK, 3) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bottle(83, 26, VL) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(66, 24, 76, 80, '#e2e8f0', 2) + path('M104,26 V102', INK, 3) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<ellipse cx="104" cy="70" rx="42" ry="22" fill="#fcd34d" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(62, 34, 84, 42, '#a78bfa', 14) + rect(76, 78, 56, 20, '#f8fafc', 2) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(wave(88) + wave(104) + path('M74,62 V28 M66,37 L74,26 L82,37 M104,62 V28 M96,37 L104,26 L112,37 M134,62 V28 M126,37 L134,26 L142,37', BL, 4), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-nailpolish',
    version: 1,
    minutes: 45,
    summary: q('Sơn móng là các mạch dài hoà trong dung môi hữu cơ. Dung môi bay đi thì còn lại màng cứng. Acetone len vào, tách các mạch ra nên chùi được.', 'Nail polish is long chains in an organic solvent. The solvent leaves a hard film; acetone slips in and parts the chains again.'),
    terms: [q('dung môi hữu cơ', 'organic solvent'), q('màng polymer', 'polymer film'), q('acetone', 'acetone'), q('dễ cháy', 'flammable')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'MiHi STUDY - Học nhanh Nhớ lâu', verified: '2026-12-27', title: q('Tẩy sơn móng bằng acetone: hoá học ngày Tết', 'Removing polish with acetone (Vietnamese)'), url: 'https://www.youtube.com/watch?v=u_A7SiZuwAs' },
      { kind: 'video', lang: 'en', source: 'National Geographic', verified: '2026-12-27', title: q('Sơn móng tay có những gì? (tiếng Anh)', 'Nail Polish | Ingredients With George Zaidan'), url: 'https://www.youtube.com/watch?v=cyVWm8LH1ns' }
    ],
    steps: {
      hook: {
        scenario: q('Chị Lan sơn móng xong, mười phút sau đã cứng bóng. Chị rửa chén, giặt đồ cả tuần, sơn vẫn còn. Vậy mà thấm chút nước tẩy sơn, quẹt một cái là sạch trơn.', 'Lan’s sister paints her nails and in ten minutes they are hard and shiny. A week of washing dishes and clothes does nothing to them. Yet one wipe with remover and they are bare.'),
        prompt: q('Nước rửa cả tuần không trôi, sao nước tẩy sơn quẹt là hết?', 'A week of water fails, so why does one wipe of remover work?'),
        figure: { svg: figHook, alt: q('Móng tay và lọ nước tẩy sơn.', 'A nail and a bottle of remover.') },
        options: [
          { text: q('Nước tẩy sơn ăn mòn móng', 'Remover eats the nail away') },
          { text: q('Nó cọ mạnh hơn nước', 'It scrubs harder than water') },
          { text: q('Nó hoà tan được màng sơn, nước thì không', 'It can dissolve the film and water cannot') }
        ],
        answer: 2,
        reveal: q('Sơn móng gồm những mạch rất dài, không ưa nước, nên rửa chén cả tuần vẫn còn. Trong nước tẩy sơn thường có acetone. Phân tử acetone len vào giữa các mạch, tách chúng ra khỏi nhau. Màng sơn tan ra và theo miếng bông đi mất.', 'Polish is made of very long chains that dislike water, so a week of dishes leaves them alone. Remover often contains acetone. Its molecules slip between the chains and part them. The film dissolves and leaves with the cotton wool.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-nailpolish/film-lab',
        tasks: [
          { id: 'c11sm-t1', auto: true, text: q('Mở Chùi bằng gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What cleans it. Get 4 cases right on the first guess.') },
          { id: 'c11sm-t2', auto: true, text: q('Mở Có nên không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Should you. Get 4 cases right on the first guess.') },
          { id: 'c11sm-t3', auto: false, text: q('Nhờ người lớn đưa con xem nhãn một lọ nước tẩy sơn. Có chữ “acetone” không? Có hình ngọn lửa không? Kể rồi đánh dấu. Đừng mở nắp.', 'Ask an adult to show you the label of a nail polish remover. Does it say “acetone”? Is there a flame sign? Tell someone, then tick. Do not open it.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sơn khô nhờ cái gì bay đi', 'What leaves as polish dries'), items: [
              { svg: figChain, alt: q('Hai mạch dài.', 'Two long chains.'), text: q('Chất làm màng là **nitrocellulose**: những **mạch rất dài**, làm từ cellulose của cây.', 'The film former is **nitrocellulose**: **very long chains** made from plant cellulose.') },
              { svg: figSolvent, alt: q('Mạch dài giữa các hạt dung môi.', 'A chain among solvent particles.'), text: q('Các mạch được **hoà tan** trong **dung môi hữu cơ** như **ethyl acetate**, một ester mùi hắc.', 'The chains are **dissolved** in an **organic solvent** such as **ethyl acetate**, a sharp-smelling ester.') },
              { svg: figFilm, alt: q('Dung môi bay lên, mạch nằm lại.', 'Solvent rising, chains staying.'), text: q('Quét ra ngoài, dung môi **bay hơi**. Các mạch **ở lại**, đan nhau thành **màng cứng**.', 'Once brushed on, the solvent **evaporates**. The chains **stay** and tangle into a **hard film**.') }
          ] },
          { type: 'check', question: mc('c11sm-c1', 'predict',
            q('Lan quên đậy nắp lọ sơn móng suốt hai tuần. Mở ra, sơn trong lọ sẽ ra sao?', 'Lan leaves a bottle of nail polish open for two weeks. What will the polish be like?'),
            [
              [q('Loãng như nước', 'Thin as water'), q('Thứ bay đi là phần lỏng hay phần đặc?', 'Is it the liquid or the solid part that leaves?')],
              [q('Đặc quánh, khó quét', 'Thick and hard to brush'), q('Phần lỏng bay mất, các mạch dài ở lại.', 'The liquid part left and the long chains stayed.'), true],
              [q('Y như mới mua', 'Just like new'), q('Vậy mùi hắc trong phòng từ đâu ra?', 'Then where did the sharp smell come from?')],
              [q('Sơn chán cảnh trong lọ nên leo ra ngoài, tự tô móng cho cả nhà rồi quay về đậy nắp đi ngủ', 'Bored of the bottle, it climbs out, paints everyone’s nails, then goes back and shuts the lid to sleep'), q('Sơn có chân không?', 'Has polish got legs?')]
            ],
            q('Vì vậy cổ lọ phải lau sạch và vặn nắp thật chặt sau mỗi lần dùng.', 'So wipe the neck and screw the lid on tightly after each use.'),
            { svg: figC1, alt: q('Lọ sơn mở nắp.', 'An open bottle of polish.') }) },
          { type: 'chain', title: q('Chùi trôi bằng cách nào', 'How it comes off'), items: [
              { svg: figSlip, alt: q('Hạt acetone nằm giữa hai mạch.', 'Acetone between two chains.'), text: q('**Acetone** len vào **giữa các mạch**, kéo chúng **rời nhau**. Màng lại thành chất lỏng.', '**Acetone** slips **between the chains** and pulls them **apart**. The film turns liquid again.') },
              { svg: figWater, alt: q('Giọt nước không làm gì được.', 'A water drop having no effect.'), text: q('**Nước** hút nhau rất mạnh, **khó len vào** màng này. Vì vậy rửa tay **không trôi**.', '**Water** molecules hold each other tightly and **can hardly enter** this film. So washing **does nothing**.') },
              { svg: figFire, alt: q('Lọ acetone và ngọn lửa.', 'A bottle of acetone and a flame.'), text: q('Acetone **bay rất nhanh** và **dễ cháy**. Mở cửa sổ, **tránh xa lửa**.', 'Acetone **evaporates fast** and is **flammable**. Open a window and **stay away from flames**.') }
          ] },
          { type: 'check', question: mc('c11sm-c2', 'explain',
            q('Chùi sơn bằng acetone xong, móng và da quanh móng trắng bệch, khô ráp. Vì sao?', 'After acetone, the nail and the skin round it look white and feel rough. Why?'),
            [
              [q('Acetone nhuộm trắng móng', 'Acetone dyes nails white'), q('Acetone có màu không?', 'Does acetone have a colour?')],
              [q('Móng vừa mọc ra lớp mới', 'A new nail layer just grew'), q('Một phút thì móng dài được bao nhiêu?', 'How much does a nail grow in a minute?')],
              [q('Acetone cuốn theo dầu và nước của da', 'It carried off the skin’s oil and water'), q('Rửa tay rồi thoa kem dưỡng thì đỡ dần.', 'Wash, then use hand cream and it improves.'), true],
              [q('Móng tay nhìn thấy mình hết màu nên hoảng quá, tái mặt đi, phải kể chuyện vui mới hồng lại', 'The nail sees it has lost its colour, turns pale with fright, and needs a funny story to go pink'), q('Móng có biết sợ không?', 'Do nails feel fear?')]
            ],
            q('Da nứt, đỏ rát hoặc móng bong ra thì ngưng dùng và đi khám.', 'If skin cracks and burns or a nail lifts, stop using it and see a doctor.'),
            { svg: figC2, alt: q('Móng tay bị trắng.', 'A whitened nail.') }) },
          { type: 'chain', title: q('Còn sơn gel?', 'What about gel?'), items: [
              { svg: figNet, alt: q('Một mạng lưới.', 'A network.'), text: q('Sơn gel có các **acrylate** nhỏ. Dưới **đèn UV**, chúng **nối nhau thành mạng**, nên khó chùi hơn nhiều.', 'Gel holds small **acrylates**. Under a **UV lamp** they **join into a network**, so it is far harder to remove.') },
              { svg: figItch, alt: q('Da quanh móng nổi chấm đỏ.', 'Red spots round a nail.'), text: q('Gel **chưa cứng** dính vào da có thể gây **dị ứng lâu dài**. Đừng tự làm ở nhà.', '**Uncured** gel on skin can cause a **lasting allergy**. Do not do it yourself at home.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ sơn chỉ có mạch dài và dung môi. Sơn thật còn có nhựa phụ, chất làm dẻo và bột màu.', 'We draw polish as chains and solvent. Real polish also has extra resins, plasticisers and pigments.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất gì tạo màng, chất gì bay đi, và dung môi nào hoà tan lại được?', 'Ask: what makes the film, what leaves, and which solvent brings it back into solution?') },
        keyPoints: [
          { svg: figFilm, alt: q('Dung môi bay đi, màng ở lại.', 'The solvent leaves; the film stays.'), text: q('Không có chất mới.', 'No new substance.') },
          { svg: figSlip, alt: q('Acetone tách các mạch ra.', 'Acetone parts the chains.'), text: q('Nước thì không làm được.', 'Water cannot.') },
          { svg: figFire, alt: q('Acetone dễ cháy, cần chỗ thoáng.', 'Acetone is flammable; keep it airy.'), text: q('Tránh xa bếp lửa.', 'Keep away from stoves.') }
        ],
        links: [
          { lesson: 'c11-carbonyl', note: q('Con đã biết acetone là một ketone, tan được cả trong nước lẫn trong nhiều chất hữu cơ. Vì vậy nó là dung môi rất đa năng.', 'You know acetone is a ketone that mixes with water and with many organic substances. That makes it a very handy solvent.') }
        ]
      },
      practice: {
        questions: [
          mc('c11sm-p1', 'find-error',
            q('Bạn nói: “Sơn móng khô vì nước bay đi, như áo phơi ngoài nắng.” Nhầm ở đâu?', 'A friend says, “Polish dries as its water leaves, like washing in the sun.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mùi hắc ấy có phải mùi của nước không?', 'Is that sharp smell water?')],
              [q('Phải nói là cần có nắng mới khô', 'It should say it needs sunshine to dry'), q('Sơn móng ban đêm có khô không?', 'Does polish dry at night?')],
              [q('Phải nói là móng tay uống hết phần nước, uống no rồi thì sơn mới chịu nằm yên cho khô', 'It should say the nail drinks the water, and when it is full the polish settles down to dry'), q('Móng tay có miệng để uống không?', 'Has a nail got a mouth?')],
              [q('Thứ bay đi là dung môi hữu cơ, sơn thường hầu như không có nước', 'What leaves is an organic solvent; ordinary polish has almost no water'), q('Phần “bay hơi” thì bạn nói trúng rồi.', 'They were right about evaporation, though.'), true]
            ],
            q('Cũng có loại sơn gốc nước cho trẻ em. Loại ấy khô chậm hơn và mau tróc.', 'Water-based polish for children does exist. It dries slowly and peels sooner.'),
            { svg: figP1, alt: q('Móng tay đã sơn.', 'A painted nail.') }),
          mc('c11sm-p2', 'what-if',
            q('Giả sử nhà máy đổi dung môi thành một chất gần như không bay hơi, như dầu ăn. Sơn sẽ thế nào?', 'Suppose the factory used a solvent that hardly evaporates, like cooking oil. How would the polish behave?'),
            [
              [q('Khô nhanh gấp đôi', 'It dries twice as fast'), q('Muốn khô thì phần lỏng phải đi đâu?', 'Where must the liquid go for it to dry?')],
              [q('Bền màu suốt đời', 'Its colour lasts for life'), q('Móng tay có dài ra và bị cắt không?', 'Do nails grow and get cut?')],
              [q('Ướt hoài, chạm vào là lem', 'It stays wet and smears at a touch'), q('Phần lỏng còn đó thì các mạch cứ trôi.', 'With the liquid still there, chains keep drifting.'), true],
              [q('Móng tay thơm mùi khoai chiên, đi tới đâu cũng có một đàn gà lạch bạch chạy theo xin ăn', 'Your nails would smell of chips, and a flock of hens would waddle after you begging for food'), q('Mùi dầu có quyết định sơn khô hay không?', 'Does the smell decide if it dries?')]
            ],
            q('Ngược lại, bay nhanh quá thì sơn khô trước khi kịp dàn đều. Nhà máy phải pha vài loại.', 'Too fast is bad as well: it sets before levelling out. Makers blend several solvents.'),
            { svg: figP2, alt: q('Lọ sơn màu vàng.', 'A yellow bottle.') }),
          mc('c11sm-p3', 'explain',
            q('Trong video, người ta rót acetone vào ly xốp và cái ly sụp xuống ngay. Vì sao?', 'In a video, acetone is poured into a foam cup and the cup collapses at once. Why?'),
            [
              [q('Acetone nóng như lửa', 'Acetone is as hot as fire'), q('Acetone trong lọ có nóng không?', 'Is acetone in a bottle hot?')],
              [q('Acetone làm mềm nhựa xốp, khí bên trong thoát ra', 'Acetone softens the foam plastic and the gas inside escapes'), q('Ly xốp phần lớn là khí, nhựa rất ít.', 'A foam cup is mostly gas with little plastic.'), true],
              [q('Ly bị ướt nên nặng', 'The cup got wet and heavy'), q('Rót nước vào thì ly có sụp không?', 'Does water make it collapse?')],
              [q('Acetone đè mạnh hơn nước', 'Acetone presses harder than water'), q('Chất nào nặng hơn, nước hay acetone?', 'Which is heavier, water or acetone?')]
            ],
            q('Vì vậy đừng đựng nước tẩy sơn trong ly nhựa. Thí nghiệm này chỉ xem qua video.', 'So never keep remover in a plastic cup. Watch this experiment on video, do not try it.'),
            { svg: figP3, alt: q('Cái ly xốp.', 'A foam cup.') }),
          {
            id: 'c11sm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lan quét 250 mg sơn ướt lên miếng kính. Dung môi chiếm 72% khối lượng và bay hết. Màng khô còn bao nhiêu miligam?', 'Lan brushes 250 mg of wet polish onto glass. Solvent is 72% of the mass and all of it leaves. How many milligrams of dry film remain?'),
            figure: { svg: figP4, alt: q('Miếng kính có lớp sơn.', 'A glass slide with polish.') },
            answer: 70, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 180, feedback: q('Đó là phần đã bay đi.', 'That is the part that left.') },
              { value: 28, feedback: q('Con vừa tìm phần trăm còn lại. Khối lượng ấy là bao nhiêu?', 'You found the percentage left. What mass is that?') }
            ],
            wrongFeedback: q('Tìm phần trăm không bay hơi.', 'Find the percentage that does not evaporate.'),
            hint: q('Lấy phần trăm ấy nhân với khối lượng sơn ướt.', 'Multiply it by the mass of wet polish.'),
            explain: q('Vì vậy sơn hai lớp mỏng đẹp và mau khô hơn một lớp dày.', 'So two thin coats look better and dry sooner than one thick coat.')
          },
          {
            id: 'c11sm-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lọ tới móng: xếp thứ tự.', 'From bottle to nail: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Quét lớp sơn ướt lên móng', 'Brush wet polish on the nail') },
              { text: q('Phần lỏng bay vào không khí', 'The liquid part goes into the air') },
              { text: q('Các mạch dài xích lại, đan nhau', 'The long chains close up and tangle') },
              { text: q('Có một màng cứng, bóng', 'A hard, shiny film is left') }
            ],
            wrongFeedback: q('Bắt đầu từ cây cọ.', 'Start with the brush.'),
            hint: q('Quét, bay, đan, cứng.', 'Brush, leave, tangle, harden.'),
            explain: q('Không có chất mới sinh ra, nên chùi được: các mạch chỉ cần tách rời nhau.', 'No new substance forms, so it comes off: the chains just need separating.')
          },
          mc('c11sm-p6', 'compute',
            q('Một lọ chứa 87 g acetone C₃H₆O. Lấy C = 12, H = 1, O = 16. Trong lọ có bao nhiêu mol?', 'A bottle holds 87 g of acetone, C₃H₆O. Take C = 12, H = 1, O = 16. How many moles is that?'),
            [
              [q('1,5 mol', '1.5 mol'), q('Tính khối lượng mol trước, rồi chia.', 'Find the molar mass, then divide.'), true],
              [q('3 mol', '3 mol'), q('Cộng đủ các nguyên tử trong công thức chưa?', 'Did you add every atom in the formula?')],
              [q('0,67 mol', '0.67 mol'), q('Con chia ngược rồi.', 'You divided the wrong way round.')],
              [q('5 046 mol', '5,046 mol'), q('Nhân hay chia để ra số mol?', 'Do you multiply or divide for moles?')]
            ],
            q('Khi bay hơi hết trong phòng kín, chừng ấy chất thành mấy chục lít hơi dễ cháy.', 'If it all evaporated in a closed room, that would be tens of litres of flammable vapour.'),
            { svg: figP6, alt: q('Lọ nước tẩy sơn.', 'A bottle of remover.') })
        ]
      },
      apply: {
        intro: q('Căn phòng đóng kín, vũng nước đường, và bộ sơn gel trên mạng.', 'A closed room, a puddle of syrup, and an online gel kit.'),
        questions: [
          mc('c11sm-a1', 'real-world',
            q('Phòng đóng kín, chị đang sơn móng, em nhỏ ngồi cạnh kêu nhức đầu, chóng mặt. Con làm gì?', 'In a closed room your sister paints her nails; a small child beside her has a headache and feels dizzy. What do you do?'),
            [
              [q('Đưa em ra chỗ thoáng, mở cửa, báo người lớn', 'Take the child to fresh air, open up and tell an adult'), q('Em lơ mơ hoặc khó thở thì gọi 115.', 'If they are drowsy or struggle to breathe, call 115.'), true],
              [q('Xịt nước hoa cho át mùi', 'Spray perfume to cover the smell'), q('Che mùi thì hơi có mất đi không?', 'Does hiding a smell remove the vapour?')],
              [q('Cho em ngủ một giấc tại chỗ', 'Let them nap right there'), q('Ngủ ở đó thì vẫn hít gì?', 'What would they go on breathing?')],
              [q('Sơn luôn móng cho em, để em bận ngắm mười ngón tay lấp lánh mà quên hẳn cái đầu đang nhức', 'Paint their nails too, so ten sparkling fingers make them forget the aching head'), q('Thêm sơn thì trong phòng nhiều hay ít hơi hơn?', 'Does more polish mean more or less vapour?')]
            ],
            q('Ai uống nhầm nước tẩy sơn: đừng móc họng cho nôn, gọi 115 ngay.', 'If someone swallows remover: do not make them vomit; call 115 at once.'),
            { svg: figA1, alt: q('Cửa sổ đang đóng.', 'A closed window.') }),
          mc('c11sm-a2', 'connect',
            q('Nước đường đổ ra bàn, khô lại thành lớp cứng dính. Lau bằng khăn ướt thì sạch. Giống điều gì trong bài?', 'Syrup spills, dries to a hard sticky layer, and wipes off with a wet cloth. What in the lesson is this like?'),
            [
              [q('Gel cứng lại dưới đèn', 'Gel hardening under a lamp'), q('Đường có cần đèn để khô không?', 'Does sugar need a lamp to dry?')],
              [q('Hơi dễ bắt lửa', 'Vapour catching fire'), q('Hơi nước có cháy không?', 'Does water vapour burn?')],
              [q('Da bị khô ráp', 'Skin turning rough'), q('Cái bàn có da không?', 'Has the table got skin?')],
              [q('Dung môi đi thì đóng màng, gặp lại thì tan', 'Solvent leaves, a film sets; meet it again and it dissolves'), q('Mỗi chất cần đúng dung môi của nó.', 'Each needs its own right solvent.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đường là phân tử nhỏ, còn sơn gồm những mạch rất dài.', 'The picture breaks at one point: sugar is small molecules, while polish has very long chains.'),
            { svg: figA2, alt: q('Vũng nước đường.', 'A puddle of syrup.') }),
          {
            id: 'c11sm-a3', type: 'open', kind: 'explain',
            prompt: q('Nhóm bạn góp tiền mua bộ sơn gel kèm đèn UV trên mạng về tự làm. Con nói gì?', 'Friends are pooling money for an online gel kit with a UV lamp to do it themselves. What do you say?'),
            figure: { svg: figA3, alt: q('Đèn UV và cái khay.', 'A UV lamp and a tray.') },
            points: [
              q('Nói rõ: gel chưa cứng dính da có thể gây dị ứng, và dị ứng ấy kéo dài.', 'Explain: uncured gel on skin can cause an allergy that lasts.'),
              q('Hỏi người lớn trước khi mua.', 'Ask an adult before buying.'),
              q('Rủ làm kiểu khác: miếng dán móng không keo gel, vẽ, thắt vòng tay.', 'Suggest something else: stickers without gel glue, drawing or bracelets.')
            ],
            model: q('Con nói: “Khoan mua, coi chừng dị ứng đó.” Gel chưa cứng hẳn mà dính vào da có thể làm da ngứa đỏ, và lần sau gặp chất ấy sẽ bị lại. Đèn rẻ tiền có khi không làm gel cứng hết. Mình hỏi ba mẹ trước đi, còn hôm nay thắt vòng tay chơi.', 'I say, “Wait, it can cause an allergy.” Gel that is not fully set can make skin red and itchy, and it returns whenever you meet the stuff again. A cheap lamp may not set it all. Let us ask our parents first and make bracelets today.'),
            explain: q('Người bị dị ứng chất này có thể gặp rắc rối về sau, vì vật liệu trám răng cũng có chất cùng họ.', 'People with this allergy may have trouble later, as dental fillings use related substances.')
          }
        ],
        mission: q('Pha nước đường thật đặc, phết mỏng lên hai cái đĩa. Một đĩa để thoáng, một đĩa bọc kín. Ngày mai, đĩa nào cứng lại? Lau thử bằng khăn thấm dầu ăn, rồi khăn thấm nước. Đoán trước khăn nào sạch hơn.', 'Make very thick syrup and spread it thinly on two plates. Leave one open and wrap the other. Which has hardened by tomorrow? Wipe with a cloth dipped in cooking oil, then one dipped in water. Guess first which cleans better.')
      },
      review: {
        cards: [
          { id: 'c11sm-r1', front: q('Sơn móng khô nhờ cái gì bay đi?', 'What leaves as polish dries?'), back: q('Dung môi hữu cơ.', 'The organic solvent.') },
          { id: 'c11sm-r2', front: q('Cái gì ở lại thành màng?', 'What stays as the film?'), back: q('Các mạch nitrocellulose dài.', 'Long nitrocellulose chains.') },
          { id: 'c11sm-r3', front: q('Acetone làm gì với màng sơn?', 'What does acetone do to the film?'), back: q('Len vào và tách các mạch ra.', 'Slips in and parts the chains.') },
          { id: 'c11sm-r4', front: q('Vì sao phải tránh lửa?', 'Why stay away from flames?'), back: q('Hơi acetone dễ cháy.', 'Acetone vapour is flammable.') },
          { id: 'c11sm-r5', front: q('Gel chưa cứng có hại gì?', 'What harm can uncured gel do?'), back: q('Có thể gây dị ứng lâu dài.', 'It can cause a lasting allergy.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
