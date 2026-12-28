/* Lesson: p10-skate — Trượt băng: lớp mỏng trên mặt băng, ma sát, quán tính (Vật lí 10, ma sát, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-skate/rink-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', IC = '#bae6fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ice(y) { return rect(56, y, 96, 98 - y, IC, 3); }
  function skate(x, y) { return '<path d="M' + (x - 20) + ',' + (y - 38) + ' H' + (x + 2) + ' V' + (y - 24) + ' Q' + (x + 24) + ',' + (y - 22) + ' ' + (x + 24) + ',' + (y - 10) + ' H' + (x - 20) + ' Z" fill="#a78bfa" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 12) + ',' + (y - 9) + ' V' + (y - 3) + ' M' + (x + 14) + ',' + (y - 9) + ' V' + (y - 3) + ' M' + (x - 24) + ',' + (y - 2) + ' H' + (x + 28), INK, 3.5); }
  function right(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 8) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 8) + ',' + (y + 6), c, 4); }
  function left(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x - w) + ' M' + (x - w + 8) + ',' + (y - 6) + ' L' + (x - w) + ',' + y + ' L' + (x - w + 8) + ',' + (y + 6), c, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ice(78) + skate(98, 76) + sep(170) + ques(285, 84), 126);

  /* learning part 1 */
  var figGlide = centred(ice(78) + skate(88, 76) + right(124, 46, 34, GN), 93);
  var figLayer = centred(rect(56, 66, 96, 32, IC, 2) + ball(64, 58, 4, '#60a5fa') + ball(78, 54, 4, '#60a5fa') + ball(92, 59, 4, '#60a5fa') + ball(106, 53, 4, '#60a5fa') + ball(120, 58, 4, '#60a5fa') + ball(134, 54, 4, '#60a5fa') + ball(146, 59, 4, '#60a5fa') + path('M66,82 H142', '#0369a1', 3), 96);
  var figThick = centred(rect(58, 60, 38, 36, IC, 2) + path('M58,54 H96', '#2563eb', 3) + rect(112, 60, 38, 36, IC, 2) + path('M112,51 H150', '#2563eb', 10), 94);

  /* learning part 2 */
  var figPress = centred(ice(78) + path('M76,76 H132', INK, 5) + path('M104,22 V62 M92,50 L104,64 L116,50', RD, 6), 96);
  var figSmall = centred(rect(76, 24, 14, 60, '#fff', 7) + ball(83, 90, 11, RD) + rect(80, 62, 6, 26, RD, 1, RD, 1) + path('M112,52 V72 M104,64 L112,73 L120,64', BL, 4), 104);
  var figRub = centred(ice(78) + path('M70,74 H136', INK, 6) + path('M82,62 Q76,54 82,46 M104,62 Q98,54 104,46 M126,62 Q120,54 126,46', OR, 4), 96);

  /* learning part 3 */
  var figPush = centred(ice(80) + path('M96,40 L84,82', INK, 6) + left(74, 62, 20, OR) + right(108, 62, 36, GN), 97);
  var figStop = centred(ice(80) + path('M80,76 H128', INK, 8) + ball(140, 66, 3, '#fff') + ball(148, 58, 3, '#fff') + ball(150, 70, 3, '#fff') + left(120, 48, 44, RD), 96);

  /* questions */
  var figC1 = card(rect(76, 24, 14, 60, '#fff', 7) + ball(83, 90, 11, '#93c5fd') + path('M112,58 H146 M129,41 V75 M117,46 L141,70 M141,46 L117,70', BL, 3.5) + sep(166) + ques(283, 84), 126);
  var figC2 = card(ice(80) + rect(70, 64, 64, 12, '#475569', 3) + '<path d="M72,62 V36 H98 V46 Q132,48 132,62 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + sep(170) + ques(285, 84), 126);
  var figP1 = card(ice(78) + skate(98, 76) + path('M60,34 H82 M60,46 H72', GY, 4) + sep(170) + ques(285, 84), 126);
  var figP2 = card(rect(56, 34, 96, 62, IC, 20) + ball(104, 64, 9, '#fcd9b6') + sep(170) + ques(285, 84), 126);
  var figP3 = card(rect(64, 34, 74, 34, '#fbbf24', 5) + ball(80, 74, 9, '#475569') + ball(122, 74, 9, '#475569') + rect(56, 86, 96, 11, IC, 2) + sep(170) + ques(285, 84), 126);
  var figP4 = card(ice(78) + skate(108, 76) + left(78, 60, 22, RD) + sep(170) + ques(285, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(104, 64, 30, '#fff') + path('M104,64 V44 M104,64 L118,72', INK, 4) + sep(156) + ques(278, 84), 126);
  var figA1 = card(path('M56,92 H150 M56,76 H150 M78,60 V98 M104,60 V98 M130,60 V98', GY, 3) + '<path d="M78,48 Q104,28 132,48 Q136,56 128,56 H82 Q74,56 78,48 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + sep(168) + ques(284, 84), 126);
  var figA2 = card(ball(104, 48, 24, '#475569') + ball(104, 48, 9, '#e2e8f0') + path('M56,82 Q70,76 84,82 Q98,88 112,82 Q126,76 140,82 L152,82', BL, 5) + path('M56,96 H152', INK, 5) + sep(170) + ques(285, 84), 126);
  var figA3 = card(rect(56, 40, 96, 54, IC, 18) + path('M104,44 L96,58 L110,68 L100,90 M96,58 L74,64 M110,68 L136,60', INK, 3.5) + sep(170) + ques(285, 84), 126);
  var figSummary = centred(ice(78) + skate(88, 76) + right(124, 46, 34, GN), 93);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-skate',
    version: 1,
    minutes: 45,
    summary: q('Mặt băng có một lớp mỏng rất dễ trượt, nên ma sát nhỏ và người lướt xa. Muốn đi hay dừng thì phải cho cạnh lưỡi thép cắm vào băng.', 'Ice has a thin, easily sliding top layer, so friction is small and skaters glide far. To start or stop, the steel edge must bite the ice.'),
    terms: [q('hệ số ma sát', 'friction coefficient'), q('lớp tiền chảy', 'premelted layer'), q('nhiệt do ma sát', 'frictional heating'), q('quán tính', 'inertia')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VIE_30SEC_SCIENCE', verified: '2026-12-27', title: q('Tại sao băng lại trơn?', 'Why is ice slippery? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=QF_rnj_7hYc' },
      { kind: 'video', lang: 'en', source: 'Pixels of Curiosity', verified: '2026-12-27', title: q('Vì sao băng trơn? Vật lí của môn trượt băng (tiếng Anh)', 'Why is ice so slippery? The physics of ice skating'), url: 'https://www.youtube.com/watch?v=tHts40sFO-4' }
    ],
    steps: {
      hook: {
        scenario: q('Người trượt băng đạp một cái rồi lướt gần hết sân. Cũng đôi giày lưỡi thép ấy, đặt lên sàn xi măng thì đứng khựng.', 'A skater gives one push and glides nearly the whole rink. Put the same steel blades on a concrete floor and they stop dead.'),
        prompt: q('Vì sao băng trơn tới vậy?', 'Why is ice so slippery?'),
        figure: { svg: figHook, alt: q('Giày trượt trên mặt băng.', 'A skate on ice.') },
        options: [
          { text: q('Lưỡi thép rất sắc', 'The steel is very sharp') },
          { text: q('Mặt băng phẳng như gương', 'Ice is as flat as a mirror') },
          { text: q('Mặt băng có một lớp mỏng rất dễ trượt', 'Ice has a thin top layer that slides') }
        ],
        answer: 2,
        reveal: q('Mặt băng có một lớp mỏng rất dễ trượt. Ngay cả khi dưới 0 °C, các phân tử nước ngoài cùng không bị giữ chặt nên lung lay như nước. Lưỡi giày lướt trên đó, cọ xát sinh nhiệt, lớp ấy dày thêm. Tấm kính cũng phẳng mà đâu trơn như vậy.', 'Ice has a thin top layer that slides easily. Even below 0 °C the outermost water molecules are loosely held and move about like liquid. The blade glides on them, rubbing makes heat, and the layer thickens. Glass is flat too, yet not nearly as slippery.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-skate/rink-lab',
        tasks: [
          { id: 'p10ic-t1', auto: true, text: q('Mở Trơn hay bám. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Slip or grip. Get 4 cases right on the first guess.') },
          { id: 'p10ic-t2', auto: true, text: q('Mở Trên sân băng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open On the rink. Get 4 cases right on the first guess.') },
          { id: 'p10ic-t3', auto: false, text: q('Lấy một viên đá lạnh và một cục tẩy, búng nhẹ cho trượt trên mặt bàn. Cái nào đi xa hơn? Đợi đá ướt rồi búng lại. Kể rồi đánh dấu.', 'Flick an ice cube and a rubber across a table. Which goes further? Wait until the ice is wet and flick again. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lớp mỏng trên mặt băng', 'The thin layer on ice'), items: [
              { svg: figGlide, alt: q('Giày lướt tới.', 'A skate gliding ahead.'), text: q('Giữa thép và băng, **hệ số ma sát** chỉ khoảng **vài phần trăm**. Trên sàn nhà, số ấy lớn hơn nhiều lần.', 'Between steel and ice the **friction coefficient** is just **a few hundredths**. On a floor it is many times larger.') },
              { svg: figLayer, alt: q('Các hạt lung lay trên mặt băng.', 'Loose particles on the ice.'), text: q('Phân tử ở **mặt ngoài** không có bạn giữ phía trên. Chúng **lung lay**, thành một **lớp mỏng** gần giống nước.', 'Molecules at the **surface** have none above to hold them. They **wobble**, forming a **thin layer** much like water.') },
              { svg: figThick, alt: q('Hai mẩu băng, lớp mỏng và lớp dày.', 'Two pieces of ice, a thin layer and a thick one.'), text: q('Lớp ấy có cả khi băng **dưới 0 °C**. Càng **gần 0 °C** thì nó càng **dày**.', 'That layer exists even **below 0 °C**. The **nearer to 0 °C**, the **thicker** it is.') }
          ] },
          { type: 'check', question: mc('p10ic-c1', 'predict',
            q('Vùng cực có ngày lạnh tới −60 °C. Kéo xe trượt trên băng lúc ấy so với ngày −5 °C thì sao?', 'Near the poles a day can be as cold as −60 °C. How does pulling a sledge over the ice then compare with a day at −5 °C?'),
            [
              [q('Nhẹ hơn, băng càng lạnh càng trơn', 'Easier: colder ice is slicker'), q('Lớp mỏng trên mặt băng dày hay mỏng đi khi lạnh?', 'Does the thin top layer grow or shrink in the cold?')],
              [q('Nặng hơn, mặt băng bớt trơn', 'Harder: the ice is less slick'), q('Lạnh quá, lớp mềm trên mặt gần như mất.', 'In such cold the soft layer nearly disappears.'), true],
              [q('Như nhau', 'The same'), q('Có phải băng nào cũng trơn như băng nào?', 'Is all ice equally slippery?')],
              [q('Không kéo được nữa, vì ở nhiệt độ ấy băng đã hoá thành kim loại và hút chặt chiếc xe như một thỏi nam châm', 'It will not move at all, as at that temperature ice has turned into metal and holds the sledge like a magnet'), q('Nước đá có chất nào của kim loại không?', 'Is there any metal in ice?')]
            ],
            q('Người đi vùng cực kể rằng những ngày lạnh nhất, tuyết ghì xe trượt như cát.', 'Polar travellers say that on the coldest days snow drags at a sledge like sand.'),
            { svg: figC1, alt: q('Nhiệt kế rất thấp và bông tuyết.', 'A very low thermometer and a snowflake.') }) },
          { type: 'chain', title: q('Ép và cọ xát', 'Pressing and rubbing'), items: [
              { svg: figPress, alt: q('Mũi tên ép xuống lưỡi giày hẹp.', 'An arrow pressing on a narrow blade.'), text: q('Lưỡi giày rất **hẹp** nên **áp suất** lớn. Áp suất cao làm băng **dễ chảy hơn** một chút.', 'A blade is very **narrow**, so the **pressure** is high. High pressure makes ice **melt a little sooner**.') },
              { svg: figSmall, alt: q('Nhiệt kế chỉ xuống một chút.', 'A thermometer down a little.'), text: q('Nhưng nó chỉ hạ điểm chảy được **vài độ**. Trời **lạnh hơn nữa**, riêng áp suất **không đủ**.', 'But it lowers the melting point by just **a few degrees**. On **colder** days pressure alone is **not enough**.') },
              { svg: figRub, alt: q('Hơi nóng dưới lưỡi thép.', 'Heat under a steel blade.'), text: q('Khi lướt, lưỡi thép **cọ xát** sinh **nhiệt**. Lớp trơn **dày thêm**, càng dễ lướt.', 'While gliding, the steel **rubs** and makes **heat**. The slippery layer **thickens** and gliding gets easier.') }
          ] },
          { type: 'check', question: mc('p10ic-c2', 'explain',
            q('Sách cũ nói: băng trơn vì sức nặng ép chảy băng ra. Chuyện nào sau đây cho thấy lời giải thích ấy chưa đủ?', 'Old books say ice is slippery because weight squeezes it into melting. Which fact shows that this is not enough?'),
            [
              [q('Băng nổi trên nước', 'Ice floats on water'), q('Chuyện nổi có nói gì về độ trơn không?', 'Does floating tell you about slipperiness?')],
              [q('Lưỡi giày làm bằng thép', 'Blades are made of steel'), q('Chất làm lưỡi có trái với lời giải thích ấy không?', 'Does the metal go against that idea?')],
              [q('Giày đế phẳng, ép rất nhẹ, mà bước lên băng vẫn té', 'Flat shoes press very lightly, yet you still slip on ice'), q('Áp suất nhỏ mà vẫn trơn: phải có lí do khác.', 'Little pressure, still slippery: something else is at work.'), true],
              [q('Người trượt băng hay mặc áo lấp lánh, mà áo lấp lánh thì nhẹ nên không thể nào ép cho băng chảy ra được', 'Skaters often wear sparkly clothes, and sparkly clothes are light, so they could never press the ice hard enough to melt it'), q('Áo quần có quyết định mặt băng trơn không?', 'Do clothes decide how slick the ice is?')]
            ],
            q('Khi một lời giải thích không khớp với chuyện có thật, nhà khoa học phải tìm lời giải khác. Chuyện băng trơn tới nay vẫn còn được nghiên cứu.', 'When an explanation clashes with facts, scientists must look for another. Slippery ice is still being studied today.'),
            { svg: figC2, alt: q('Chiếc giày đế phẳng trên băng.', 'A flat shoe on ice.') }) },
          { type: 'chain', title: q('Trơn vậy sao đi được?', 'So how do you move?'), items: [
              { svg: figPush, alt: q('Chân đạp ra sau, mũi tên tới trước.', 'A foot pushing back, an arrow ahead.'), text: q('Lưỡi giày có **cạnh sắc**. Xoay chân cho cạnh **cắm vào băng**, đạp ra sau, băng **đẩy lại** người tới trước.', 'A blade has **sharp edges**. Turn the foot so an edge **bites the ice**, push back, and the ice **pushes you** forward.') },
              { svg: figStop, alt: q('Lưỡi xoay ngang, bụi băng bay.', 'A blade turned sideways, ice dust flying.'), text: q('Muốn dừng thì **xoay ngang** lưỡi. Cạnh thép **cào** mặt băng, lực cản tăng vọt.', 'To stop, turn the blade **sideways**. The edge **scrapes** the ice and the drag shoots up.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi ma sát có một hệ số cố định. Trên băng thật, nó đổi theo nhiệt độ, tốc độ và độ xước.', 'We treat friction as having one fixed coefficient. On real ice it changes with temperature, speed and scratches.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: giữa hai mặt có gì chen vào không, và cái gì cho mình chỗ để đạp?', 'Ask: is anything between the two surfaces, and what gives you something to push on?') },
        keyPoints: [
          { svg: figLayer, alt: q('Lớp mỏng.', 'A thin layer.'), text: q('Phân tử mặt ngoài lung lay như nước.', 'Surface molecules move about like liquid.') },
          { svg: figRub, alt: q('Cọ xát.', 'Rubbing.'), text: q('Nhiệt do ma sát làm lớp ấy dày thêm.', 'Frictional heat thickens the layer.') },
          { svg: figPush, alt: q('Cạnh sắc.', 'Sharp edges.'), text: q('Cắm vào băng thì mới đạp và dừng được.', 'They bite, so you can push and stop.') }
        ],
        links: [
          { lesson: 'p10-friction', note: q('Con đã biết F = μ·N. Trên băng, μ nhỏ tới mức một cú đạp đưa con đi rất xa.', 'You know F = μ·N. On ice μ is so small that one push takes you a long way.') },
          { lesson: 'p10-newton-laws', note: q('Con đã biết vật giữ nguyên vận tốc khi không có lực. Sân băng gần như cho con thấy tận mắt.', 'You know a body keeps its velocity when no force acts. A rink lets you almost see it.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ic-p1', 'find-error',
            q('Bạn nói: “Đang lướt trên băng thì phải có lực đẩy tới, không là đứng lại ngay.” Nhầm ở đâu?', 'A friend says, “While you glide on ice a force must keep pushing you, or you stop at once.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thôi đạp rồi, người trượt còn đi được bao xa?', 'After the last push, how far does a skater go?')],
              [q('Phải nói là lực đẩy lên', 'It should say an upward force'), q('Lực đẩy lên có làm người ta đi tới không?', 'Does an upward force move you along?')],
              [q('Phải có gió, vì trên sân băng lúc nào cũng có một cơn gió nhỏ đi theo sau lưng từng người để thổi cho họ chạy', 'There must be a wind, for on a rink a small breeze always follows behind each person and blows them along'), q('Hai người đi ngược chiều thì gió thổi hướng nào?', 'Two skaters go opposite ways: which way does it blow?')],
              [q('Giữ tốc độ thì không cần lực; ma sát nhỏ nên rất lâu mới dừng', 'Keeping speed needs no force; with little friction it takes long to stop'), q('Đúng ý định luật 1 Newton.', 'That is Newton’s first law.'), true]
            ],
            q('Trên sàn nhà mình thấy vật nào cũng dừng, vì ma sát lớn. Sân băng cho thấy điều Newton nói gần như nguyên vẹn.', 'On a floor everything stops because friction is large. A rink shows Newton’s idea almost pure.'),
            { svg: figP1, alt: q('Giày trượt đang lướt.', 'A skate gliding.') }),
          mc('p10ic-p2', 'what-if',
            q('Tưởng tượng một mặt băng hoàn toàn không ma sát, lưỡi giày cũng không cắm vào được. Con đứng im giữa sân. Con ra bờ bằng cách đạp chân được không?', 'Imagine ice with no friction at all, where blades cannot bite. You stand still in the middle. Can you reach the side by pushing with your feet?'),
            [
              [q('Được, nhanh hơn thường', 'Yes, faster than usual'), q('Chân đạp vào đâu để được đẩy lại?', 'What would push back on your foot?')],
              [q('Được, nhưng chậm', 'Yes, but slowly'), q('Có lực ngang nào không, dù rất nhỏ?', 'Is there any sideways force, even a small one?')],
              [q('Không, đạp mãi vẫn ở yên chỗ cũ', 'No, however hard you push you stay put'), q('Không có gì đẩy lại thì vận tốc không đổi.', 'With nothing pushing back, velocity cannot change.'), true],
              [q('Được, vì mặt băng không ma sát thì sẽ tự nghiêng về phía bờ gần nhất để đưa khách ra cho mau hết giờ', 'Yes, since ice without friction tilts itself towards the nearest side to see its guests out before closing time'), q('Mặt băng có biết giờ đóng cửa không?', 'Does ice know the closing time?')]
            ],
            q('Vẫn có cách: ném một chiếc găng tay ra xa, con sẽ trôi ngược lại. Tên lửa cũng bay như vậy.', 'There is a way: throw a glove and you drift the other way. Rockets fly like that.'),
            { svg: figP2, alt: q('Một người đứng giữa sân băng.', 'One person in the middle of a rink.') }),
          mc('p10ic-p3', 'explain',
            q('Giữa hai lượt trượt, một chiếc xe chạy quanh sân, bào mặt băng rồi trải nước ấm lên. Trải nước ấm để làm gì?', 'Between sessions a machine drives round the rink, shaves the ice and spreads warm water. What is the warm water for?'),
            [
              [q('Cho khách đỡ lạnh chân', 'To warm people’s feet'), q('Vài phút sau, nước ấy còn ấm không?', 'Is that water still warm a few minutes later?')],
              [q('Lấp đầy vết xước rồi đông lại thành mặt phẳng', 'It fills the scratches and freezes into a flat sheet'), q('Nước ấm làm mềm mép vết xước nên liền hơn.', 'Warm water softens the edges of the cuts, so they heal well.'), true],
              [q('Rửa cho sân thơm', 'To make it smell nice'), q('Mùi thơm có làm lưỡi giày lướt êm hơn không?', 'Does a smell make blades glide?')],
              [q('Làm tan hết sân', 'To melt the rink'), q('Đông lại rồi thì sân dày thêm hay mất đi?', 'Once it freezes, is the ice thicker or gone?')]
            ],
            q('Mặt băng đầy vết xước thì lưỡi giày vấp và cản nhiều hơn.', 'On scratched ice the blade catches and drags more.'),
            { svg: figP3, alt: q('Chiếc xe làm mặt băng.', 'An ice-resurfacing machine.') }),
          {
            id: 'p10ic-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một bạn nặng 45 kg lướt trên băng. Hệ số ma sát giữa lưỡi giày và băng là 0,02. Lấy g = 10 m/s². Lực ma sát là bao nhiêu niutơn?', 'A skater of 45 kg glides on ice. The friction coefficient between blade and ice is 0.02. Take g = 10 m/s². How large is the friction force, in newtons?'),
            figure: { svg: figP4, alt: q('Mũi tên lực cản trên giày trượt.', 'A drag arrow on a skate.') },
            answer: 9, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 450, feedback: q('Đó là lực ép của người lên băng. Nhân tiếp với gì nữa?', 'That is the force pressing on the ice. What else must you multiply by?') },
              { value: 0.9, feedback: q('Con lấy khối lượng nhân hệ số. Quên đổi khối lượng ra gì?', 'You used the mass itself. What should it become first?') }
            ],
            wrongFeedback: q('Tính lực ép N trước.', 'Find the pressing force N first.'),
            hint: q('N = 45 × 10, rồi nhân 0,02.', 'N = 45 × 10, then times 0.02.'),
            explain: q('Chỉ bằng sức nặng của một túi trái cây nhỏ. Vì vậy đạp một cái mà trôi rất xa.', 'That is the weight of a small bag of fruit, which is why one push takes you so far.')
          },
          {
            id: 'p10ic-p5', type: 'order', kind: 'predict',
            prompt: q('Một cú đạp chân trên băng: xếp thứ tự.', 'One stride on the ice: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Xoay bàn chân nghiêng ra ngoài', 'Turn the foot outward') },
              { text: q('Cạnh lưỡi thép cắm vào băng', 'The edge of the blade bites the ice') },
              { text: q('Chân đạp mạnh, băng đẩy người tới', 'The leg pushes; the ice pushes the skater forward') },
              { text: q('Nhấc chân ấy lên, lướt trên chân kia', 'Lift that foot and glide on the other') }
            ],
            wrongFeedback: q('Muốn được đẩy thì lưỡi giày phải bám vào đâu đó trước.', 'To be pushed, the blade must hold on to something first.'),
            hint: q('Xoay, cắm, đạp, lướt.', 'Turn, bite, push, glide.'),
            explain: q('Lưỡi để thẳng thì trượt đi, không đạp được. Xoay ngang mới có chỗ tì.', 'A blade kept straight just slides away. Turned, it has something to push on.')
          },
          mc('p10ic-p6', 'compute',
            q('Một bạn đang lướt 8 m/s rồi thôi đạp. Ma sát làm tốc độ giảm 0,2 m/s mỗi giây. Bao lâu thì bạn ấy dừng?', 'A skater glides at 8 m/s and stops pushing. Friction takes away 0.2 m/s every second. How long until the skater stops?'),
            [
              [q('40 giây', '40 seconds'), q('8 chia 0,2.', '8 divided by 0.2.'), true],
              [q('4 giây', '4 seconds'), q('Lệch một hàng. Sau bốn giây tốc độ mới giảm được bao nhiêu?', 'One place out. After that long, how much speed is gone?')],
              [q('1,6 giây', '1.6 seconds'), q('Con nhân hai số. Giảm chậm thì thời gian phải ngắn hay dài?', 'You multiplied. If speed drops slowly, is the time short or long?')],
              [q('7,8 giây', '7.8 seconds'), q('Con trừ. Đó là tốc độ sau giây đầu tiên.', 'You subtracted. That is the speed after the first second.')]
            ],
            q('Trong chừng ấy thời gian, bạn ấy trôi được khoảng 160 m, dài hơn cả một sân bóng đá.', 'In that time the skater drifts about 160 m, longer than a football pitch.'),
            { svg: figP6, alt: q('Một chiếc đồng hồ.', 'A clock.') })
        ]
      },
      apply: {
        intro: q('Sàn nhà vừa lau, xe trôi trên đường ngập, và mặt hồ đóng băng.', 'A wet floor, a car sliding on a flooded road, and a frozen lake.'),
        questions: [
          mc('p10ic-a1', 'real-world',
            q('Sàn gạch vừa lau còn ướt. Ông nội mang dép nhựa trơn, đang vội ra nghe điện thoại. Con làm gì?', 'The tiled floor has just been mopped and is still wet. Grandpa, in smooth plastic slippers, hurries to the phone. What do you do?'),
            [
              [q('Nhờ ông đứng yên, con cầm điện thoại vào, rồi lau khô sàn', 'Ask him to stay put, bring him the phone, then dry the floor'), q('Bỏ lớp nước đi thì dép bám lại gạch.', 'Take the water away and the slippers grip again.'), true],
              [q('Bảo ông chạy thật nhanh qua, vì chạy nhanh thì chân chưa kịp trượt đã sang tới bên kia rồi', 'Tell him to run across quickly, since at high speed his feet will be on the other side before they have time to slip'), q('Chạy nhanh thì chân cần ma sát nhiều hay ít hơn?', 'Does running need more friction, or less?')],
              [q('Đổ thêm nước cho đều', 'Add more water to even it out'), q('Thêm nước thì lớp trơn dày lên hay mỏng đi?', 'Does more water thin the slippery layer?')],
              [q('Mở quạt cho ông mát', 'Turn a fan on him'), q('Ông cần mát hay cần khỏi ngã?', 'Does he need cooling, or not to fall?')]
            ],
            q('Người già ngã rất dễ gãy xương hông. Nếu ông ngã mà đau không đứng được thì đừng kéo dậy, gọi 115.', 'Older people easily break a hip in a fall. If he falls and cannot stand for pain, do not pull him up; call 115.'),
            { svg: figA1, alt: q('Sàn gạch có vũng nước.', 'A tiled floor with a puddle.') }),
          mc('p10ic-a2', 'connect',
            q('Xe chạy nhanh qua chỗ đường ngập. Nước lùa vào dưới lốp, nâng bánh xe khỏi mặt đường. Bẻ lái mà xe cứ trôi thẳng. Giống điều gì trong bài?', 'A car speeds over a flooded road. Water is driven under the tyres and lifts them off the road. The driver steers, yet the car slides straight on. What in the lesson is this like?'),
            [
              [q('Cạnh lưỡi giày cắm vào băng', 'The blade edge biting the ice'), q('Bánh xe lúc này đang bám hay đang trôi?', 'Are the tyres biting now, or floating?')],
              [q('Rắc cát lên lối đi', 'Sand on the path'), q('Ở đây có thêm gì cho bám không?', 'Has anything been added for grip?')],
              [q('Người trượt xoay ngang để dừng', 'A skater turning sideways to stop'), q('Xe này có dừng được không?', 'Is this car able to stop?')],
              [q('Có một lớp nước mỏng chen giữa, nên hai mặt không bám nhau', 'A thin film of water in between, so the two surfaces cannot grip'), q('Lớp lỏng thì trượt lên nhau rất dễ.', 'Layers of liquid slide over each other with ease.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước dưới lốp là nước mưa. Lớp mỏng trên mặt băng thì do chính băng tạo ra.', 'The picture breaks at one point: under the tyre it is rainwater. The film on ice comes from the ice itself.'),
            { svg: figA2, alt: q('Bánh xe trên lớp nước.', 'A wheel on a film of water.') }),
          {
            id: 'p10ic-a3', type: 'open', kind: 'explain',
            prompt: q('Mùa đông ở nước ngoài, con đi chơi với anh họ. Hồ gần nhà đóng băng, trên mặt có vết nứt, chỗ gần bờ rỉ nước. Anh họ rủ: “Ra giữa hồ trượt đi, dày lắm.” Con nói gì?', 'You are abroad in winter with a cousin. The lake nearby has frozen; there are cracks, and water seeps up near the edge. “Let us skate out to the middle,” says your cousin. “It is really thick.” What do you say?'),
            figure: { svg: figA3, alt: q('Mặt hồ băng có vết nứt.', 'A frozen lake with cracks.') },
            points: [
              q('Nói dấu hiệu nguy hiểm: có vết nứt, rỉ nước là băng yếu.', 'Name the danger signs: cracks and seeping water mean weak ice.'),
              q('Nói hậu quả: rơi xuống nước lạnh thì tay chân cứng đờ rất nhanh.', 'The result: in icy water your arms and legs soon stop working.'),
              q('Đề nghị: ra sân băng có người trông; có ai rơi thì gọi cứu hộ.', 'Suggest: use a rink with staff; if someone falls in, call for rescue.')
            ],
            model: q('Em không ra đâu, anh cũng đừng ra. Mặt hồ nứt với rỉ nước vậy là băng yếu rồi, giữa hồ có khi còn mỏng hơn chỗ bờ. Rơi xuống nước lạnh thì tay chân cứng lại liền, bơi giỏi cũng khó lên. Mình ra sân băng có người trông đi. Lỡ thấy ai rơi thì gọi cứu hộ, đừng chạy ra.', 'I am not going out there, and please do not go either. Cracks and seeping water mean weak ice, and it may be thinner in the middle than here. In water that cold your arms and legs stop working, however well you swim. Let us go to a proper rink. If we ever see someone fall in, we call for rescue and do not run out.'),
            explain: q('Thấy người rơi xuống hồ băng: đứng trên bờ, gọi cứu hộ, ném dây hay đưa cành cây dài. Đừng bước ra, kẻo thành hai người gặp nạn.', 'If someone falls through: stay on the bank, call for rescue, throw a rope or reach out a long branch. Do not walk out, or there will be two victims.')
          }
        ],
        mission: q('Đặt hai viên đá lên hai cái đĩa, một đĩa lót khăn giấy. Nghiêng từ từ hai đĩa cùng lúc. Đoán trước: viên nào trượt trước? Thử, rồi đợi đá chảy ướt và thử lại.', 'Put an ice cube on each of two plates, one plate lined with a paper towel. Tilt both slowly together. Guess first: which cube slides first? Try it, then wait until the ice is wet and try again.')
      },
      review: {
        cards: [
          { id: 'p10ic-r1', front: q('Vì sao băng trơn?', 'Why is ice slippery?'), back: q('Mặt băng có lớp mỏng rất dễ trượt.', 'It has a thin, easily sliding top layer.') },
          { id: 'p10ic-r2', front: q('Lớp ấy dày nhất khi nào?', 'When is that layer thickest?'), back: q('Khi băng gần 0 °C.', 'When the ice is close to 0 °C.') },
          { id: 'p10ic-r3', front: q('Áp suất của lưỡi giày có đủ làm chảy băng không?', 'Does the pressure of a blade melt ice by itself?'), back: q('Không đủ, nó chỉ hạ điểm chảy vài độ.', 'Not enough; it shifts melting by a few degrees.') },
          { id: 'p10ic-r4', front: q('Người trượt đạp vào đâu để đi tới?', 'What does a skater push on?'), back: q('Cạnh lưỡi thép cắm vào băng.', 'The blade edge that bites the ice.') },
          { id: 'p10ic-r5', front: q('Vì sao thôi đạp mà vẫn đi?', 'Why keep moving after the last push?'), back: q('Quán tính, và ma sát rất nhỏ.', 'Inertia, and very little friction.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
