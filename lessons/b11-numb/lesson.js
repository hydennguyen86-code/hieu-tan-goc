/* Lesson: b11-numb — Tê chân: dây thần kinh bị chèn ép, xung thần kinh, dấu hiệu đột quỵ (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-numb/nerve-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', YL = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function nerve(y) { return path('M56,' + y + ' H152', INK, 14) + path('M57,' + y + ' H151', YL, 8); }
  function leg() { return '<path d="M60,28 H84 L88,62 Q90,80 112,84 L134,88 Q142,98 130,100 H70 Q62,96 64,80 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(leg() + ball(116, 58, 3, INK) + ball(128, 68, 3, INK) + ball(142, 78, 3, INK) + sep(168) + ques(284, 84), 126);

  /* learning part 1 */
  var figPath = centred(leg() + path('M72,30 L76,76 Q80,92 124,94', '#ca8a04', 5) + path('M116,46 H94 M102,39 L93,46 L102,53', RD, 4), 101);
  var figBlock = centred(nerve(76) + rect(92, 26, 24, 38, GY, 3) + path('M60,98 H84 M77,92 L85,98 L77,104', BL, 4) + path('M98,92 L110,104 M110,92 L98,104', RD, 4), 96);
  var figBlood = centred(leg() + path('M70,32 L70,80 M80,32 L82,72', RD, 5) + path('M136,40 L144,50 L158,28', GN, 5), 91);

  /* learning part 2 */
  var figFree = centred(nerve(82) + rect(92, 18, 24, 32, GY, 3) + path('M130,48 V22 M123,31 L130,21 L137,31', GN, 4), 96);
  var figBuzz = centred(nerve(42) + path('M58,84 L68,70 L78,98 L88,68 L98,100 L108,70 L118,96 L128,70 L140,90 L150,76', OR, 5), 96);
  var figBack = centred(nerve(42) + path('M58,84 H82 M75,77 L83,84 L75,91 M92,84 H116 M109,77 L117,84 L109,91 M126,84 H150 M143,77 L151,84 L143,91', GN, 4), 96);

  /* learning part 3 */
  var figMove = centred(ball(88, 34, 10, SK) + path('M88,46 V72 H116 V100 M88,54 H112', INK, 5) + path('M130,84 Q150,76 142,58 M134,62 L142,56 L149,64', GN, 4), 86);
  var figStroke = centred(ball(80, 62, 24, SK) + ball(71, 56, 3, INK) + ball(89, 56, 3, INK) + path('M69,72 Q80,74 92,81', INK, 4) + big(145, 72, '115', RD, 24), 91);

  /* questions */
  var figC1 = card(leg() + path('M116,40 Q126,34 136,40 M118,56 Q128,50 138,56', GY, 3) + sep(166) + ques(283, 84), 126);
  var figC2 = card(ball(76, 48, 20, '#fbcfe8') + path('M66,42 Q76,34 86,42 M64,52 Q76,60 88,52', INK, 3) + path('M96,54 Q120,60 128,96', '#ca8a04', 5) + ball(130, 100, 4, INK) + sep(164) + ques(282, 84), 126);
  var figP1 = card(ball(96, 26, 10, SK) + path('M96,38 V66 L82,100 M96,66 L112,82 L108,102 M96,46 L78,58 M96,46 L114,58', INK, 5) + sep(160) + ques(280, 84), 126);
  var figP2 = card(rect(66, 62, 60, 12, '#a16207') + path('M72,74 V102 M120,74 V102', INK, 5) + ball(96, 26, 9, SK) + path('M96,36 V60 M96,60 H124 V84', INK, 5) + sep(166) + ques(283, 84), 126);
  var figP3 = card(path('M62,34 L104,84 L150,60', INK, 26) + path('M62,34 L104,84 L150,60', SK, 20) + path('M66,42 L103,92 L148,68', '#ca8a04', 4) + sep(174) + ques(287, 84), 126);
  var figP4 = card(leg() + path('M118,68 V24 M111,33 L118,23 L125,33', BL, 4) + sep(166) + ques(283, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M56,62 H96', INK, 14) + path('M57,62 H95', YL, 8) + path('M104,62 H152', GY, 3, ' stroke-dasharray="6 5"') + path('M100,92 H140 M132,85 L141,92 L132,99', GN, 4) + sep(168) + ques(284, 84), 126);
  var figA1 = card(ball(80, 40, 18, SK) + path('M56,100 V84 Q56,66 80,66 Q104,66 104,84 V100', INK, 4) + path('M104,78 L118,104', INK, 5) + ball(140, 48, 13, '#fff') + path('M140,48 V39 M140,48 L146,52', INK, 3) + sep(168) + ques(284, 84), 126);
  var figA2 = card(path('M56,84 H128', '#15803d', 12) + rect(78, 58, 26, 18, '#78350f', 4) + path('M138,78 L152,72 M138,84 H154 M138,90 L152,96', '#38bdf8', 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(92, 34, 11, SK) + path('M92,46 V74', INK, 6) + path('M62,92 Q92,68 122,92 M66,80 Q92,104 118,80', INK, 5) + rect(130, 62, 24, 30, '#93c5fd') + sep(172) + ques(286, 84), 126);
  var figSummary = centred(nerve(76) + rect(92, 26, 24, 38, GY, 3), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-numb',
    version: 1,
    minutes: 45,
    summary: q('Ngồi đè lâu làm dây thần kinh bị ép, tin không lên não nên chân tê. Thả ra, dây phát xung lộn xộn gây râm ran, rồi trở lại bình thường.', 'Long pressure squeezes a nerve, news fails to reach the brain, and the leg goes numb. Released, it fires in a jumble, prickles, then settles.'),
    terms: [q('dây thần kinh', 'nerve'), q('xung thần kinh', 'nerve impulse'), q('chèn ép', 'compression'), q('dị cảm', 'paraesthesia')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lạch Bạch Khám Phá', verified: '2026-12-27', title: q('Vì sao ngồi lâu bị tê chân', 'Why sitting long makes legs numb (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bEp4-L7TW0w' },
      { kind: 'video', lang: 'en', source: 'Colossal Cranium', verified: '2026-12-27', title: q('Vì sao tay chân “ngủ quên”? (tiếng Anh)', 'Why Do Body Parts “Fall Asleep”?'), url: 'https://www.youtube.com/watch?v=QY_bkRakEnM' }
    ],
    steps: {
      hook: {
        scenario: q('Con ngồi xếp bằng chơi cờ rất lâu. Lúc đứng dậy, bàn chân như của ai khác. Rồi cả đàn kiến vô hình bò lên.', 'You sit cross-legged at a board game for ages. When you get up, one foot feels like somebody else’s. Then an army of invisible ants arrives.'),
        prompt: q('Vì sao bàn chân mất cảm giác?', 'Why did the foot lose feeling?'),
        figure: { svg: figHook, alt: q('Bàn chân và mấy chấm râm ran.', 'A foot with prickly dots.') },
        options: [
          { text: q('Cơ chân buồn ngủ', 'The leg muscles got sleepy') },
          { text: q('Hết máu trong bàn chân', 'The foot ran out of blood') },
          { text: q('Dây thần kinh bị đè', 'A nerve was pressed') }
        ],
        answer: 2,
        reveal: q('Từ bàn chân có dây thần kinh dài chạy lên tuỷ sống. Con ngồi đè lâu, dây và mạch máu nhỏ nuôi nó bị ép, nên xung không đi qua được. Não không nhận tin, và con thấy chân như biến mất. Khi duỗi ra, dây hoạt động lại, lúc đầu còn lộn xộn.', 'Long nerves run from the foot to the spinal cord. Sit on one for long, and the nerve and the tiny vessels feeding it are squeezed, so impulses cannot pass. The brain gets no news and the foot seems gone. Stretch, and the nerve restarts, in a jumble at first.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-numb/nerve-lab',
        tasks: [
          { id: 'b11nb-t1', auto: true, text: q('Mở Tê vì đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What made it numb. Get 4 cases right on the first guess.') },
          { id: 'b11nb-t2', auto: true, text: q('Mở Đang tới đoạn nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which stage is it. Get 4 cases right on the first guess.') },
          { id: 'b11nb-t3', auto: false, text: q('Sờ nhẹ mặt trong cùi chỏ, tìm cái rãnh giữa hai mẩu xương. Đừng ấn mạnh. Đoán xem thứ gì chạy qua đó, kể rồi đánh dấu.', 'Gently feel the inner side of your elbow for the groove between two bony points. Do not press hard. Guess what runs through it, tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đường dây bị nghẽn', 'A blocked line'), items: [
              { svg: figPath, alt: q('Dây chạy từ bàn chân lên, có chỗ bị đè.', 'A nerve running up from the foot, pressed at one spot.'), text: q('Dây thần kinh chạy dài **từ bàn chân lên**. Quanh **đầu gối**, nó nằm **nông**, dễ bị đè.', 'Nerves run a long way **up from the foot**. Around the **knee** they lie **shallow** and are easily pressed.') },
              { svg: figBlock, alt: q('Vật nặng đè lên dây, tín hiệu dừng.', 'A weight on the nerve stops the signal.'), text: q('Đè lâu, **xung** không qua được. **Não** không nhận tin nên con thấy **tê**.', 'Pressed for long, **impulses** cannot get by. The **brain** hears nothing, so it feels **numb**.') },
              { svg: figBlood, alt: q('Máu vẫn chảy xuống bàn chân.', 'Blood still flowing down to the foot.'), text: q('Bàn chân thường **vẫn có máu**. Thứ bị thiếu là máu trong **mạch tí xíu nuôi dây**.', 'The foot mostly **still has blood**. What runs short is the supply in **tiny vessels feeding the nerve**.') }
          ] },
          { type: 'check', question: mc('b11nb-c1', 'predict',
            q('Chân đang tê hẳn. Con nhắm mắt, nhờ bạn nhẹ nhàng gập ngón chân con lên hoặc xuống. Con có đoán được hướng không?', 'Your foot is fully numb. You shut your eyes and a friend gently bends your toe up or down. Can you tell which way?'),
            [
              [q('Đoán được dễ dàng', 'Easily'), q('Tin từ ngón chân đi lên bằng đường nào?', 'Which road does news from the toe take?')],
              [q('Rất khó, vì tin về vị trí cũng đi qua dây đang nghẽn', 'Hardly, as news about position uses the same blocked nerve'), q('Không chỉ mất cảm giác chạm.', 'It is not just touch that goes.'), true],
              [q('Được, vì xương vẫn còn đó', 'Yes, the bones are still there'), q('Xương có tự báo tin cho não không?', 'Do bones report to the brain?')],
              [q('Được, vì ngón chân sẽ lén thì thầm với đầu gối, đầu gối kể lại cho hông, rồi hông mách với cái đầu', 'Yes, as the toe whispers to the knee in secret, the knee passes it to the hip, and the hip tells the head'), q('Các khớp có biết nói chuyện không?', 'Can joints talk?')]
            ],
            q('Vì vậy đứng lên lúc này rất dễ trẹo cổ chân: não không biết bàn chân đang nằm nghiêng.', 'That is why standing up now can twist an ankle: the brain does not know the foot is tilted.'),
            { svg: figC1, alt: q('Bàn chân tê.', 'A numb foot.') }) },
          { type: 'chain', title: q('Đàn kiến vô hình', 'The invisible ants'), items: [
              { svg: figFree, alt: q('Vật nặng nhấc lên khỏi dây.', 'The weight lifts off the nerve.'), text: q('Duỗi chân, dây **hết bị ép**, máu nuôi dây **chảy lại**.', 'Stretch the leg: the nerve is **free** and its own blood supply **returns**.') },
              { svg: figBuzz, alt: q('Tín hiệu gấp khúc lộn xộn.', 'A jagged, jumbled signal.'), text: q('Sợi thần kinh vừa hồi phục **rất nhạy**, tự **phát xung lộn xộn**: đó là lúc **râm ran**.', 'Recovering fibres are **touchy** and **fire in a jumble** by themselves: those are the **prickles**.') },
              { svg: figBack, alt: q('Tín hiệu đều trở lại.', 'Signals steady again.'), text: q('Vài phút sau, xung **chạy đều**. Cảm giác và sức chân **trở về đủ**.', 'A few minutes later impulses **run evenly**. Feeling and strength **come back in full**.') }
          ] },
          { type: 'check', question: mc('b11nb-c2', 'explain',
            q('Con thấy như có kiến bò trong bàn chân, mà nhìn thì chẳng có con nào. Vì sao não lại bị lừa?', 'It feels like ants crawling in your foot, yet you look and there are none. Why is the brain fooled?'),
            [
              [q('Kiến chui vào trong da', 'Ants got under the skin'), q('Kiến có chui qua da mà không để lại dấu không?', 'Could ants enter without a mark?')],
              [q('Mắt nhìn không kịp', 'Your eyes are too slow'), q('Con nhìn lâu hơn thì có thấy không?', 'If you looked longer, would you see one?')],
              [q('Dây báo về thì não cứ hiểu là da ở bàn chân vừa bị chạm', 'When that nerve reports, the brain takes it that the skin of the foot was touched'), q('Não không biết dây tự phát hay có vật chạm thật.', 'The brain cannot tell a self-made signal from a real touch.'), true],
              [q('Não đang chán nên tự bịa ra một đàn kiến nhỏ, cho chúng diễu hành qua lại để có cái mà xem cho vui', 'The brain is bored, so it makes up a small army of ants and has them march about for something to watch'), q('Não có bịa ra để giải trí không?', 'Does the brain invent it for fun?')]
            ],
            q('Người mất một chân đôi khi vẫn thấy bàn chân ấy ngứa, cũng vì phần dây còn lại vẫn báo tin.', 'People who have lost a leg may still feel that foot itch, partly as the remaining nerve still reports.'),
            { svg: figC2, alt: q('Não nối với bàn chân.', 'A brain linked to a foot.') }) },
          { type: 'chain', title: q('Nghe lời nhắc', 'Heed the reminder'), items: [
              { svg: figMove, alt: q('Người ngồi, mũi tên đổi tư thế.', 'A person sitting, an arrow to shift.'), text: q('Tê là **lời nhắc đổi tư thế**. Thỉnh thoảng bị rồi hết trong **vài phút** thì không đáng lo.', 'Numbness is a **reminder to move**. Now and then, gone in **a few minutes**, it is no worry.') },
              { svg: figStroke, alt: q('Mặt lệch một bên, số 115.', 'A face drooping on one side, and 115.'), text: q('**Bỗng dưng** tê **một bên**, méo miệng, nói khó: **gọi 115 ngay**.', '**Sudden** numbness on **one side**, a crooked mouth, slurred speech: **call 115 at once**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi dây như một đường dây duy nhất. Thật ra trong đó có hàng ngàn sợi to nhỏ, mỗi loại nghẽn và hồi phục nhanh chậm khác nhau.', 'We treat the nerve as one line. It really holds thousands of fibres, thick and thin, each blocked and recovering at its own pace.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tin đang nghẽn ở đâu? Có do tư thế không, hay tự dưng mà bị?', 'Ask: where is the news blocked? Is it from posture, or did it come from nowhere?') },
        keyPoints: [
          { svg: figBlock, alt: q('Dây bị ép.', 'A squeezed nerve.'), text: q('Xung không qua, não không nhận tin.', 'No impulses pass, no news arrives.') },
          { svg: figBuzz, alt: q('Râm ran.', 'Prickles.'), text: q('Dây đang hồi phục, phát xung lộn xộn.', 'A recovering nerve fires in a jumble.') },
          { svg: figStroke, alt: q('Khi nào gọi 115.', 'When to call 115.'), text: q('Bỗng tê một bên, méo miệng, nói khó.', 'Sudden one-sided numbness, crooked mouth, slurred speech.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết xung thần kinh truyền dọc sợi. Tê chân là khi có một chỗ xung không qua được.', 'You know how impulses travel along a fibre. A numb leg is a spot they cannot pass.') },
          { lesson: 'b11-pain', note: q('Cả hai đều là tin gửi lên não. Đau là tin có thật, râm ran là tin dây tự phát.', 'Both are news sent to the brain. Pain reports something real; prickles are made by the nerve itself.') }
        ]
      },
      practice: {
        questions: [
          mc('b11nb-p1', 'find-error',
            q('Bạn nói: “Chân tê thì bật dậy chạy ngay vài vòng là hết liền.” Nhầm ở đâu?', 'A friend says, “If your leg is numb, jump up and run a few laps and it is gone.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Con có biết chân đang đặt ở đâu không?', 'Do you know where the foot is landing?')],
              [q('Phải nói là chạy lùi', 'It should say run backwards'), q('Chạy lùi có vững hơn không?', 'Is running backwards steadier?')],
              [q('Phải nói là hát thật to cho chân tỉnh ngủ, vì nó ngủ say tới mức không nghe con gọi tên nó nữa', 'It should say sing very loudly to wake the leg, for it sleeps so soundly that it cannot hear you call its name'), q('Chân có tai không?', 'Does a leg have ears?')],
              [q('Dễ té lắm; ngồi duỗi, nhúc nhích ngón, có cảm giác lại rồi hãy đứng', 'You may well fall; stretch it, wiggle the toes, and stand once feeling returns'), q('Thường chờ vài phút là được.', 'A few minutes mostly do it.'), true]
            ],
            q('Không cần đấm mạnh hay ngâm nước nóng: lúc tê con không biết đau, dễ bầm hay bỏng.', 'No need to thump it or use hot water: a numb foot feels no pain, so bruises and burns come easily.'),
            { svg: figP1, alt: q('Người đang chạy.', 'Someone running.') }),
          mc('b11nb-p2', 'what-if',
            q('Giả sử có người ngồi đè chân bao lâu cũng không hề thấy tê hay khó chịu. Chuyện gì dễ xảy ra?', 'Suppose a person never felt numb or uneasy however long they sat on a leg. What could easily happen?'),
            [
              [q('Người đó khoẻ hơn', 'They would be healthier'), q('Không có chuông báo cháy thì nhà an toàn hơn sao?', 'Is a house safer with no fire alarm?')],
              [q('Không có gì', 'Nothing'), q('Dây và da bị đè cả ngày thì sao?', 'What of nerve and skin pressed all day?')],
              [q('Họ không đổi tư thế, da và dây bị hại mà không hay', 'They would not shift, and skin and nerves would be harmed unnoticed'), q('Khó chịu là lời nhắc có ích.', 'Discomfort is a useful reminder.'), true],
              [q('Cái ghế sẽ mỏi trước, xin nghỉ phép vài hôm rồi nhờ cái bàn bên cạnh ra đỡ giùm cho hết tuần', 'The chair would tire first, ask for a few days off and get the table to stand in until the end of the week'), q('Ghế có biết mỏi không?', 'Can a chair get tired?')]
            ],
            q('Người nằm liệt hay mất cảm giác phải có người giúp trở mình thường xuyên để khỏi loét da.', 'People who cannot move or feel need help turning over often, so that their skin does not break down.'),
            { svg: figP2, alt: q('Người ngồi trên ghế.', 'A person on a chair.') }),
          mc('b11nb-p3', 'explain',
            q('Đụng nhẹ cùi chỏ ở đúng một chỗ là tê điếng tới ngón út. Đụng chỗ khác trên tay thì không. Vì sao?', 'A light knock at one spot on the elbow sends a jolt to the little finger. Elsewhere on the arm it does not. Why?'),
            [
              [q('Cùi chỏ có xương đặc biệt', 'The elbow has a special bone'), q('Xương có gửi cảm giác tới ngón út không?', 'Do bones send feelings to a finger?')],
              [q('Ở đó có một dây thần kinh nằm sát da, ngay trên xương', 'There a nerve runs just under the skin, right on the bone'), q('Chỗ khác có cơ và mỡ che cho dây.', 'Elsewhere muscle and fat pad the nerve.'), true],
              [q('Ngón út yếu nhất', 'The little finger is the weakest'), q('Yếu thì liên quan gì tới cùi chỏ?', 'What has weakness to do with the elbow?')],
              [q('Do mình giật mình', 'You were startled'), q('Giật mình sao lại tê đúng một ngón?', 'Why would a fright pick one finger?')]
            ],
            q('Dây ấy tên là dây trụ. Nó lo cảm giác cho ngón út và nửa ngón áp út.', 'It is the ulnar nerve. It serves the little finger and half of the ring finger.'),
            { svg: figP3, alt: q('Cánh tay gập ở cùi chỏ.', 'An arm bent at the elbow.') }),
          {
            id: 'b11nb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tin chạm từ bàn chân chạy 90 cm tới tuỷ sống, tốc độ 50 m/s. Mất bao nhiêu mili giây?', 'A touch signal runs 90 cm from the foot to the spinal cord at 50 m/s. How many milliseconds does it take?'),
            figure: { svg: figP4, alt: q('Mũi tên từ bàn chân đi lên.', 'An arrow going up from the foot.') },
            answer: 18, tolerance: 0, unit: q('ms', 'ms'),
            commonErrors: [
              { value: 1800, feedback: q('Con đã đổi cm ra m chưa?', 'Did you turn cm into m?') },
              { value: 1.8, feedback: q('Con lệch một chữ số 0.', 'You are one zero out.') }
            ],
            wrongFeedback: q('Đổi quãng đường ra mét trước.', 'Turn the distance into metres first.'),
            hint: q('0,9 chia 50, rồi nhân 1 000.', '0.9 divided by 50, then times 1 000.'),
            explain: q('Sợi báo đau và nóng lạnh mảnh hơn, chạy chậm hơn nhiều, nên con biết mình đụng trước rồi mới thấy đau.', 'Fibres for pain and heat are thinner and much slower, so you know you hit something before it hurts.')
          },
          {
            id: 'b11nb-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc ngồi đè chân tới lúc hết tê: xếp thứ tự.', 'From sitting on a leg to feeling normal: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dây thần kinh bị ép lâu', 'The nerve is squeezed for a long time') },
              { text: q('Tin không lên tới não, chân mất cảm giác', 'News fails to reach the brain; the foot loses feeling') },
              { text: q('Duỗi chân, dây hết bị ép', 'You stretch, and the squeeze ends') },
              { text: q('Râm ran rồi dịu dần', 'Prickles come, then fade') }
            ],
            wrongFeedback: q('Râm ran tới sau khi thả ra.', 'The prickles come after the release.'),
            hint: q('Ép, mất, thả, râm ran.', 'Squeeze, loss, release, prickles.'),
            explain: q('Nhiều người tưởng râm ran là lúc đang bị nặng nhất. Thật ra lúc đó chân đang hồi phục.', 'Many think the prickles are the worst stage. In fact the leg is recovering by then.')
          },
          mc('b11nb-p6', 'compute',
            q('Một dây thần kinh ở tay bị đứt, bác sĩ đã nối lại. Sợi mới mọc 1,5 mm mỗi ngày, đoạn cần mọc dài 24 cm. Mất khoảng bao nhiêu ngày?', 'A nerve in an arm was cut and a surgeon joined it. New fibre grows 1.5 mm a day and has 24 cm to go. About how many days will it take?'),
            [
              [q('160 ngày', '160 days'), q('Đổi ra mm rồi chia.', 'Turn it into mm, then divide.'), true],
              [q('16 ngày', '16 days'), q('Con đã đổi cm ra mm chưa?', 'Did you turn cm into mm?')],
              [q('360 ngày', '360 days'), q('Con nhân. Mỗi ngày mọc được một đoạn, vậy phải làm gì?', 'You multiplied. It grows a bit daily, so what should you do?')],
              [q('36 ngày', '36 days'), q('Con vừa quên đổi đơn vị vừa nhân.', 'You skipped the units and multiplied.')]
            ],
            q('Lâu như vậy nên người bệnh phải tập tay mỗi ngày trong lúc chờ. Tê do ngồi thì dây không đứt, nên hết rất nhanh.', 'It takes so long that patients exercise the hand daily while waiting. When you sit on a leg nothing is cut, so it clears fast.'),
            { svg: figP6, alt: q('Dây đang mọc dài ra.', 'A nerve growing longer.') })
        ]
      },
      apply: {
        intro: q('Ông đang đọc báo, ống nước tưới cây, và người bạn ngồi xếp bằng.', 'Grandpa with a newspaper, a garden hose, and a cross-legged friend.'),
        questions: [
          mc('b11nb-a1', 'real-world',
            q('Ông đang đọc báo bỗng kêu tê một bên tay, nói líu lại, cười thì méo miệng. Con làm gì?', 'Grandpa is reading when one arm goes numb, his speech slurs and his smile is crooked. What do you do?'),
            [
              [q('Gọi 115 ngay, nhìn đồng hồ ghi giờ bắt đầu, không cho ăn uống', 'Call 115 at once, note the time it began, give no food or drink'), q('Đột quỵ thì từng phút đều quý.', 'In a stroke every minute counts.'), true],
              [q('Xoa bóp tay cho ông thật kĩ bằng dầu nóng rồi dìu ông đi vài vòng quanh nhà cho máu chạy đều trở lại', 'Rub his arm well with hot oil and then walk him round the house a few times until the blood runs evenly again'), q('Méo miệng có phải do ngồi đè tay không?', 'Does sitting on an arm twist a smile?')],
              [q('Để ông ngủ một giấc', 'Let him have a nap'), q('Ngủ dậy thì thời gian vàng còn không?', 'Will the precious time still be there?')],
              [q('Lấy kim chích ngón tay', 'Prick his fingers'), q('Chích ngón tay có tới được não không?', 'Does that reach the brain?')]
            ],
            q('Dù vài phút sau ông thấy khoẻ lại, vẫn phải đi viện ngay: đó có thể là lời báo trước.', 'Even if he feels fine minutes later, he must still go to hospital at once: it can be a warning.'),
            { svg: figA1, alt: q('Một người và chiếc đồng hồ.', 'A person and a clock.') }),
          mc('b11nb-a2', 'connect',
            q('Con dẫm lên ống nước tưới cây, nước ngừng. Nhấc chân ra, nước phụt từng đợt, văng lung tung, một lúc sau mới chảy êm. Giống điều gì trong bài?', 'You stand on a garden hose and the water stops. You step off, and it spurts and sprays about before it runs smoothly. What in the lesson is this like?'),
            [
              [q('Dây nối lại mọc dài dần', 'A joined nerve growing longer'), q('Ống nước có đang dài ra không?', 'Is the hose getting longer?')],
              [q('Tê đột ngột một bên người', 'Sudden numbness on one side'), q('Ở đây có thứ gì đang bị đè không?', 'Is something being pressed here?')],
              [q('Dây nằm sát da ở cùi chỏ', 'The nerve near the skin at the elbow'), q('Chuyện này nói về vị trí hay về lúc thả ra?', 'Is this about place, or about letting go?')],
              [q('Sau khi duỗi chân, xung chạy lộn xộn một lúc rồi mới đều', 'After you stretch, impulses run in a jumble before they settle'), q('Cái phụt nước chính là đoạn kiến bò.', 'The spurting is the prickly part.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: trong dây không có nước chảy. Tín hiệu là những xung điện nối nhau dọc theo màng sợi.', 'The picture breaks at one point: no water runs in a nerve. Signals are electrical pulses passed along the fibre’s membrane.'),
            { svg: figA2, alt: q('Bàn chân trên ống nước.', 'A shoe on a hose.') }),
          {
            id: 'b11nb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hay ngồi xếp bằng dưới sàn học hai tiếng liền, ngày nào chân cũng tê cứng. Con góp ý sao cho bạn dễ làm?', 'Your friend sits cross-legged on the floor for two hours of study, and every day the legs go numb. What easy advice would you give?'),
            figure: { svg: figA3, alt: q('Người ngồi xếp bằng học bài.', 'Someone studying cross-legged.') },
            points: [
              q('Phòng: đổi tư thế chừng 30 phút một lần, có bàn ghế vừa tầm.', 'Prevent: shift about every 30 minutes, use a desk and chair that fit.'),
              q('Lúc tê: ngồi duỗi, nhúc nhích ngón, vững rồi mới đứng.', 'When numb: stretch, wiggle toes, stand once steady.'),
              q('Đi khám: tê hoài không do tư thế, tê lâu không hết, hoặc kèm yếu chân.', 'See a doctor: numb without the posture, lasting long, or with weakness.')
            ],
            model: q('Con rủ bạn đặt chuông chừng 30 phút một lần, reo thì đứng dậy lấy nước. Có bàn ghế vừa tầm thì càng tốt. Lỡ tê thì ngồi duỗi ra, nhúc nhích ngón chân, thấy vững rồi mới đứng. Nếu đổi tư thế mà vẫn tê, tê lâu không hết hay chân yếu đi thì bạn nói với ba mẹ để đi khám.', 'I suggest a bell about every 30 minutes; when it rings, get up for some water. A desk and chair that fit are better still. If a leg goes numb, stretch it, wiggle the toes and stand once it feels steady. If it is numb in any position, lasts long, or the leg gets weak, tell a parent and see a doctor.'),
            explain: q('Đừng đợi tê mới đổi. Đổi trước khi khó chịu thì vừa đỡ tê vừa đỡ mỏi lưng.', 'Do not wait for numbness. Shift before it is uncomfortable and your back will thank you too.')
          }
        ],
        mission: q('Bẻ một cái kẹp giấy thành chữ U, hai đầu cách nhau 5 mm. Nhắm mắt, nhờ bạn chạm nhẹ lên đầu ngón tay, rồi lên bắp chân. Đoán trước: ở đâu con nhận ra hai điểm, ở đâu tưởng là một? Chỗ nào nhiều đầu dây hơn?', 'Bend a paper clip into a U with its ends 5 mm apart. Eyes shut, have a friend touch your fingertip lightly, then your calf. Guess first: where will you feel two points, and where one? Which has more nerve endings?')
      },
      review: {
        cards: [
          { id: 'b11nb-r1', front: q('Vì sao ngồi lâu bị tê chân?', 'Why does sitting long numb a leg?'), back: q('Dây thần kinh bị đè, xung không qua.', 'A pressed nerve lets no impulses by.') },
          { id: 'b11nb-r2', front: q('Râm ran nghĩa là gì?', 'What do the prickles mean?'), back: q('Dây đang hồi phục.', 'The nerve is recovering.') },
          { id: 'b11nb-r3', front: q('Tê thì nên làm gì?', 'What to do when numb?'), back: q('Ngồi duỗi, chờ vững rồi mới đứng.', 'Stretch, and stand once steady.') },
          { id: 'b11nb-r4', front: q('Vì sao cùi chỏ dễ tê điếng?', 'Why does the elbow jolt so easily?'), back: q('Dây trụ nằm sát da, ngay trên xương.', 'The ulnar nerve lies under the skin on bone.') },
          { id: 'b11nb-r5', front: q('Khi nào gọi 115?', 'When to call 115?'), back: q('Bỗng tê một bên, méo miệng, nói khó.', 'Sudden one-sided numbness, crooked mouth, slurred speech.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
