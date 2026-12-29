/* Lesson: c12-softener — Nước xả vải: chất hoạt động bề mặt cation, đầu dương bám sợi, đuôi béo trơn và kị nước (Hoá 12, xà phòng và chất giặt rửa, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-softener/towel-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  function mol(x, y, c) { return path('M' + (x - 4) + ',' + (y - 4) + ' Q' + (x - 10) + ',' + (y - 14) + ' ' + (x - 5) + ',' + (y - 24) + ' M' + (x + 4) + ',' + (y - 4) + ' Q' + (x + 10) + ',' + (y - 14) + ' ' + (x + 5) + ',' + (y - 24), YL, 4) + ball(x, y, 7, c); }
  function plus(x, y) { return path('M' + (x - 3) + ',' + y + ' H' + (x + 3) + ' M' + x + ',' + (y - 3) + ' V' + (y + 3), WH, 2); }
  function minus(x, y) { return path('M' + (x - 4) + ',' + y + ' H' + (x + 4), INK, 3); }
  function fibre(y) { return rect(56, y, 96, 13, '#f9a8d4', 6); }
  function towel(x, y, w, h, c) { return rect(x, y, w, h, c, 3) + path('M' + (x + 4) + ',' + (y + 10) + ' H' + (x + w - 4), WH, 4); }
  function bottle(x, y) { return rect(x - 12, y, 24, 40, SB, 5) + rect(x - 6, y - 12, 12, 12, PK, 2); }
  var figHook = q2(path('M56,28 H152', INK, 4) + towel(78, 28, 52, 70, PK));

  /* learning part 1 */
  var figRough = mid(fibre(74) + path('M64,74 L60,58 M76,74 L82,54 M90,74 L86,60 M102,74 L110,56 M118,74 L114,58 M130,74 L138,56 M144,74 L142,60', PK, 4));
  var figMinus = mid(fibre(66) + minus(70, 56) + minus(92, 56) + minus(114, 56) + minus(136, 56) + path('M62,40 H66', WH, 1));
  var figMol = mid(ball(104, 88, 14, RD) + path('M98,88 H110 M104,82 V94', WH, 3) + path('M97,74 Q82,58 94,44 Q102,32 92,22 M111,74 Q126,58 114,44 Q106,32 116,22', YL, 6));

  /* learning part 2 */
  var figCoat = mid(fibre(86) + [68, 86, 104, 122, 140].map(function (x) { return mol(x, 74, RD) + plus(x, 74); }).join(''));
  var figSlide = mid(fibre(34) + fibre(76) + path('M58,60 Q68,54 78,60 Q88,66 98,60 Q108,54 118,60 Q128,66 138,60 Q144,56 150,60', YL, 5) + path('M90,22 H116 M108,16 L117,22 L108,28', BL, 4) + path('M118,102 H92 M100,96 L91,102 L100,108', BL, 4));
  var figStatic = mid('<path d="M82,30 L64,40 L70,54 L78,50 V98 H130 V50 L138,54 L144,40 L126,30 Q104,42 82,30 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>' + path('M108,54 L98,72 H110 L102,90', OR, 5));

  /* learning part 3 */
  var figNot = mid('<path d="M84,100 Q62,84 74,58 Q80,70 86,66 Q82,40 102,26 Q100,48 114,58 Q120,54 120,46 Q136,66 128,86 Q122,98 112,102 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="4"/>' + path('M60,24 L148,102', RD, 7));
  var figEster = mid(ball(64, 62, 8, RD) + path('M74,62 H96 M112,62 H150', YL, 6) + path('M104,40 V84 M98,46 L110,52 M98,72 L110,78', GN, 5));

  /* questions */
  var figC1 = q2(bottle(82, 50) + rect(112, 40, 32, 50, WH, 3) + rect(118, 50, 20, 14, GN, 2) + path('M97,24 H113 M105,16 V32', INK, 4));
  var figC2 = q2(towel(66, 28, 40, 68, PK) + '<path d="M134,38 Q120,60 122,70 Q124,84 134,84 Q144,84 146,70 Q148,60 134,38 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP1 = q2(bottle(80, 48) + '<path d="M116,46 L104,54 L108,66 L114,64 V94 H142 V64 L148,66 L152,54 L140,46 Q128,54 116,46 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(128, 76, 6, OR));
  var figP2 = q2(bottle(72, 48) + bottle(104, 48) + bottle(136, 48));
  var figP3 = q2('<path d="M84,34 L62,46 L70,62 L80,56 V100 H128 V56 L138,62 L146,46 L124,34 Q104,46 84,34 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="4"/>' + path('M80,70 H128 M80,84 H128', YL, 5));
  var figP4 = q2(bottle(84, 46) + '<path d="M118,64 H146 L142,92 H122 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP5 = ABC;
  var figP6 = q2(towel(60, 30, 36, 60, PK) + towel(112, 30, 36, 60, SB));
  var figA1 = q2(rect(88, 46, 32, 54, PK, 6) + path('M96,46 V34 H112 V46', INK, 4) + ball(104, 72, 9, YL) + path('M130,34 Q140,28 146,36 M130,50 H146', SB, 4));
  var figA2 = q2(rect(58, 26, 92, 74, OR, 3) + rect(66, 62, 76, 26, '#fdba74', 2) + ball(104, 75, 5, INK) + path('M66,44 H142', INK, 4));
  var figA3 = q2(ball(76, 48, 12, SK) + rect(63, 62, 26, 34, GN, 6) + ball(132, 48, 12, SK) + rect(119, 62, 26, 34, BL, 6) + path('M96,40 Q104,34 112,40 M96,54 Q104,48 112,54', '#c026d3', 4));
  var figSummary = figCoat;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-softener',
    version: 1,
    minutes: 45,
    summary: q('Chất trong nước xả có đầu dương bám vào sợi vải, hai đuôi béo quay ra ngoài. Sợi trượt êm nên mềm, ít tĩnh điện, nhưng thấm nước kém hơn. Nó không làm sạch.', 'Softener molecules cling to fibres by a positive head, with two fatty tails facing out. Fibres glide, so cloth is soft but absorbs less. It does not clean.'),
    terms: [q('nước xả vải', 'fabric softener'), q('chất hoạt động bề mặt', 'surfactant'), q('cation', 'cation'), q('kị nước', 'water-repelling')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ChemVerseTV', verified: '2026-12-27', title: q('Khoa học đằng sau nước xả vải', 'The science behind fabric softener (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CF6xKfXq7cA' },
      { kind: 'video', lang: 'en', source: 'Your Home Science', verified: '2026-12-27', title: q('Vì sao khăn kém thấm nước sau khi dùng nước xả? (tiếng Anh)', 'Why do towels stop absorbing water after softener?'), url: 'https://www.youtube.com/watch?v=cTaomyP2umM' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa nắng, Nam rút khăn trên dây xuống. Khăn cứng như bánh tráng, dựng đứng được. Khăn của chị Hai phơi cạnh đó thì mềm oặt, thơm phức. Hai cái mua cùng ngày, giặt cùng bột. Khác nhau có đúng một nắp nước màu hồng.', 'In the noon sun Nam takes a towel off the line. It is as stiff as a rice cracker and can stand on its own. The big sister’s towel next to it is floppy and fragrant. Same shop, same powder. The one difference is a capful of pink liquid.'),
        prompt: q('Nắp nước màu hồng đó đã làm gì cái khăn?', 'What did that capful of pink liquid do to the towel?'),
        figure: { svg: figHook, alt: q('Cái khăn hồng trên dây phơi.', 'A pink towel on a line.') },
        options: [
          { text: q('Làm sợi vải mỏng đi', 'It made the threads thinner') },
          { text: q('Giữ nước lại trong khăn', 'It kept water in the towel') },
          { text: q('Bọc sợi vải một lớp trơn', 'It coated the threads with a slippery layer') }
        ],
        answer: 2,
        reveal: q('Bọc sợi vải một lớp trơn. Trong nước hồng có những phân tử một đầu thích bám vào vải, đuôi thì trơn như mỡ. Chúng phủ kín từng sợi. Khi khăn khô, các sợi trượt qua nhau, không dính cứng lại thành tấm bánh tráng.', 'It coated the threads with a slippery layer. The pink liquid holds molecules with one end that likes cloth and a tail as slick as fat. They cover each thread. As the towel dries, the threads slide past each other and do not lock into a cracker.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-softener/towel-lab',
        tasks: [
          { id: 'c12sf-t1', auto: true, text: q('Mở Mềm hay cứng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Softer or stiffer. Get 4 cases right on the first guess.') },
          { id: 'c12sf-t2', auto: true, text: q('Mở Cất và dùng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Storing and using. Get 4 cases right on the first guess.') },
          { id: 'c12sf-t3', auto: false, text: q('Đọc nhãn chai nước xả ở nhà cùng người lớn. Tìm chữ “cationic” và dòng ghi loại vải không nên dùng. Rồi đánh dấu.', 'Read the softener label at home with an adult. Look for “cationic” and for fabrics it should not be used on. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vải và phân tử hai đầu', 'Cloth and a two-ended molecule'), items: [
              { svg: figRough, alt: q('Sợi vải hồng có nhiều sợi con dựng lên.', 'A pink fibre with many tiny hairs standing up.'), text: q('Giặt nhiều, sợi vải **xù ra** nhiều **sợi con**. Khô lại, chúng **móc và dính** nhau nên khăn cứng.', 'Washing **roughens** fibres into many **tiny hairs**. As they dry they **hook and stick** together, so the towel is stiff.') },
              { svg: figMinus, alt: q('Sợi vải hồng có các dấu trừ phía trên.', 'A pink fibre with minus signs above it.'), text: q('Khi ướt, mặt sợi bông thường mang chút **điện âm**. Nó **hút** những thứ mang **điện dương**.', 'When wet, a cotton fibre usually carries a little **negative charge**. It **attracts** things that are **positive**.') },
              { svg: figMol, alt: q('Quả cầu đỏ có dấu cộng, hai đuôi vàng.', 'A red ball with a plus and two yellow tails.'), text: q('Chất trong nước xả là **cation**: một **đầu mang điện dương**, kèm hai **đuôi béo** dài.', 'The active substance is a **cation**: a **positive head** with two long **fatty tails**.') }
          ] },
          { type: 'check', question: mc('c12sf-c1', 'predict',
            q('Lan đổ nước xả vào chung với bột giặt ngay từ đầu cho nhanh. Bột giặt có chất mang điện âm. Chuyện gì dễ xảy ra?', 'To save time Lan pours softener in together with washing powder at the start. The powder contains a negatively charged agent. What is likely to happen?'),
            [
              [q('Vải sạch gấp đôi', 'Twice as clean'), q('Nước xả có gỡ được vết bẩn không?', 'Does softener lift dirt?')],
              [q('Hai chất vướng nhau', 'They tie each other up'), q('Âm gặp dương thì dính lại, chất nào cũng yếu đi.', 'Minus meets plus and clings, so both lose their power.'), true],
              [q('Vải đổi màu', 'The cloth changes colour'), q('Có thuốc nhuộm nào ở đây không?', 'Is there any dye here?')],
              [q('Máy giặt vui quá nên mở nhạc, mời cả bọt lẫn vớ ra nhảy một bài rồi mới chịu vắt', 'The washing machine is so pleased that it plays music and asks the suds and socks to dance first'), q('Máy giặt có mở tiệc được không?', 'Can a washing machine throw a party?')]
            ],
            q('Vì vậy máy giặt có ngăn riêng, tới lần xả cuối mới nhả nước xả ra.', 'That is why machines have a separate drawer that lets softener out at the last rinse.'),
            { svg: figC1, alt: q('Chai xanh, dấu cộng và hộp bột giặt.', 'A blue bottle, a plus sign and a powder box.') }) },
          { type: 'chain', title: q('Lớp áo mỏng xíu', 'A very thin coat'), items: [
              { svg: figCoat, alt: q('Các đầu đỏ bám sợi, đuôi vàng chĩa lên.', 'Red heads on the fibre, yellow tails pointing up.'), text: q('**Đầu dương bám vào sợi**, đuôi béo **quay ra ngoài**. Cả sợi vải như được mặc áo.', 'The **positive heads grip the fibre** and the fatty tails **face outwards**. The whole fibre wears a coat.') },
              { svg: figSlide, alt: q('Hai sợi hồng, giữa có lớp vàng, mũi tên ngược chiều.', 'Two pink fibres, a yellow layer between, arrows opposite.'), text: q('Đuôi béo **trơn** như dầu. Các sợi **trượt qua nhau** nhẹ nhàng, tay sờ thấy **mềm**.', 'Fatty tails are as **slippery** as oil. Fibres **slide past each other**, and your hand feels **softness**.') },
              { svg: figStatic, alt: q('Chiếc áo xanh có tia điện cam.', 'A blue shirt with an orange spark.'), text: q('Vải sợi tổng hợp hay **tích điện** khi cọ xát, dính vào người. Lớp này giúp **bớt tĩnh điện**.', 'Synthetic cloth **builds up charge** when rubbed and clings to you. The coat **reduces static**.') }
          ] },
          { type: 'check', question: mc('c12sf-c2', 'explain',
            q('Khăn tắm được xả thơm mỗi tuần, sờ rất êm. Vậy mà lau người mãi không khô. Vì sao?', 'A bath towel gets softener every week and feels lovely. Yet it hardly dries you at all. Why?'),
            [
              [q('Khăn đã no nước', 'The towel is full'), q('Khăn đang khô thì no nước chỗ nào?', 'How can a dry towel be full?')],
              [q('Mùi thơm chặn nước', 'The scent blocks water'), q('Mùi có dựng thành tường được không?', 'Can a smell build a wall?')],
              [q('Đuôi béo kị nước', 'The fatty tails repel water'), q('Lớp đuôi hướng ra ngoài làm nước khó thấm vào sợi.', 'The layer of tails faces outwards, so water can hardly soak in.'), true],
              [q('Khăn quen được chiều chuộng nên sinh ra làm biếng, thấy nước tới là quay mặt đi chỗ khác', 'So much pampering has made the towel lazy, and it turns its face away whenever water comes near'), q('Khăn có biết làm biếng không?', 'Can a towel be lazy?')]
            ],
            q('Muốn khăn thấm lại: giặt vài lần không dùng nước xả.', 'To make it absorb again, wash it a few times with no softener.'),
            { svg: figC2, alt: q('Cái khăn hồng và giọt nước.', 'A pink towel and a water drop.') }) },
          { type: 'chain', title: q('Khi nào đừng dùng', 'When not to use it'), items: [
              { svg: figNot, alt: q('Ngọn lửa cam bị gạch đỏ.', 'An orange flame crossed out in red.'), text: q('**Đừng dùng** cho đồ **chống cháy**, khăn lau sợi nhỏ, đồ thể thao thấm mồ hôi. **Đọc nhãn** trước.', '**Do not use** it on **flame-resistant** clothes, microfibre cloths or sweat-wicking sportswear. **Read the label** first.') },
              { svg: figEster, alt: q('Phân tử bị cắt ở vạch xanh lá.', 'A molecule cut at a green line.'), text: q('Loại mới có **liên kết ester** ở giữa. Ra ngoài sông, **vi sinh vật cắt** chỗ đó, nên chất này **dễ phân huỷ** hơn.', 'Newer kinds have an **ester bond** in the middle. In rivers **microbes cut** it there, so it **breaks down** more easily.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta vẽ lớp phủ đều một hàng. Trên vải thật nó loang lổ, chỗ dày chỗ mỏng.', 'We draw one neat row of molecules. On real cloth the coat is patchy, thick here and thin there.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đầu nào của phân tử bám vào đâu, và đầu kia quay về phía nào?', 'Ask: which end of the molecule grips what, and which way does the other end face?') },
        keyPoints: [
          { svg: figMol, alt: q('Đầu mang điện dương, đuôi béo.', 'A positive head and fatty tails.'), text: q('Bột giặt thì đầu mang điện âm.', 'In washing powder the head is negative.') },
          { svg: figSlide, alt: q('Sợi trượt êm nên vải mềm.', 'Fibres slide, so cloth feels soft.'), text: q('Bớt móc vào nhau.', 'They hook together less.') },
          { svg: figNot, alt: q('Nước xả không làm sạch vải.', 'Softener does not clean cloth.'), text: q('Dùng ít, đúng loại vải.', 'Use little, on the right cloth.') }
        ],
        links: [
          { lesson: 'c12-soap', note: q('Con đã biết xà phòng có đầu ưa nước mang điện âm và một đuôi kị nước. Nước xả là họ hàng, mà đầu lại mang điện dương.', 'You know soap has a negative water-loving head and a water-hating tail. Softener is a relative whose head is positive.') }
        ]
      },
      practice: {
        questions: [
          mc('c12sf-p1', 'find-error',
            q('Bạn nói: “Áo thơm phức là áo sạch. Xả nhiều vô thì khỏi cần giặt kĩ.” Nhầm ở đâu?', 'A friend says, “If a shirt smells great, it is clean. Use lots of softener and you can skip the proper wash.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Xịt nước hoa lên đôi vớ dơ thì vớ có sạch không?', 'Does perfume clean a dirty sock?')],
              [q('Nước xả không thơm', 'Softener has no scent'), q('Vậy mùi thơm ở đâu ra?', 'Then where does the smell come from?')],
              [q('Áo thơm là áo mới', 'Scented means new'), q('Áo cũ có thơm được không?', 'Can an old shirt smell nice?')],
              [q('Nước xả không gỡ vết bẩn; nó để lại thêm một lớp trên vải, còn mùi chỉ che đi thứ chưa được giặt', 'Softener lifts no dirt; it leaves one more layer on the cloth, and scent just hides what was not washed out'), q('Mũi báo thơm, còn sạch hay không là chuyện khác.', 'Your nose reports scent; clean is another matter.'), true]
            ],
            q('Sạch là nhờ bột giặt kéo chất bẩn đi rồi nước cuốn trôi.', 'Clean comes from detergent pulling dirt off and water carrying it away.'),
            { svg: figP1, alt: q('Chai xanh và cái áo có vết cam.', 'A blue bottle and a shirt with an orange stain.') }),
          mc('c12sf-p2', 'what-if',
            q('Mẹ dặn một nắp. Nam rót luôn ba nắp vì “càng nhiều càng êm”. Phơi khô xong, cái áo thun thế nào?', 'Mum said one capful. Nam pours in three, since “more is softer”. Once dry, what is the T-shirt like?'),
            [
              [q('Êm gấp ba', 'Three times as soft'), q('Sợi vải đã kín chỗ thì phần dư đi đâu?', 'Once the fibres are covered, where does the rest go?')],
              [q('Tự hết nhăn', 'Free of creases'), q('Lớp béo có ủi được áo không?', 'Can a fatty layer iron a shirt?')],
              [q('Nhờn và bí hơn', 'Greasy and stuffy'), q('Phần dư đóng lại, vải khó thấm mồ hôi.', 'The extra builds up and sweat can hardly soak in.'), true],
              [q('Mềm quá nên tuột khỏi dây phơi, bò ra tới ngoài cổng rồi đón xe buýt đi chơi luôn', 'So soft that it slides off the line, crawls out of the gate and catches a bus for a day trip'), q('Áo có biết đón xe buýt không?', 'Can a shirt catch a bus?')]
            ],
            q('Dùng ít hơn mức ghi trên nắp thường cũng đủ, vừa đỡ tiền vừa đỡ cho sông.', 'Less than the cap mark is often enough: kinder to your purse and the river.'),
            { svg: figP2, alt: q('Ba chai giống nhau.', 'Three bottles alike.') }),
          mc('c12sf-p3', 'explain',
            q('Nhãn áo của lính cứu hoả ghi: “Không dùng nước xả vải”. Vì sao lại cấm?', 'The label in a firefighter’s jacket says: “Do not use fabric softener”. Why forbid it?'),
            [
              [q('Sợ áo quá mềm', 'It gets too soft'), q('Áo mềm có cản việc chữa cháy không?', 'Does softness stop firefighting?')],
              [q('Thứ bám lên sợi có gốc béo, cháy được, làm chiếc áo vốn khó bắt lửa trở nên dễ cháy hơn', 'What clings to the fibres is fat-based and can burn, so cloth made to resist fire catches more easily'), q('Đồ có ghi “chống cháy” nào cũng nên tránh.', 'The same goes for anything marked “flame-resistant”.'), true],
              [q('Mùi thơm gây ngủ', 'The scent makes you sleepy'), q('Nghe mùi nước xả con có ngủ gục không?', 'Does softener send you to sleep?')],
              [q('Để đỡ tốn tiền', 'To save money'), q('Vậy sao áo thường không cấm?', 'Then why is it allowed for ordinary shirts?')]
            ],
            q('Nhãn giặt là chữ nhỏ mà đáng đọc.', 'Care labels are small print worth reading.'),
            { svg: figP3, alt: q('Áo khoác cam có sọc vàng.', 'An orange jacket with yellow stripes.') }),
          {
            id: 'c12sf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Chai nước xả có 3,2 lít. Mỗi lần giặt dùng một nắp 40 mL. Chai dùng được bao nhiêu lần?', 'A bottle holds 3.2 litres of softener. Each wash takes one 40 mL capful. How many washes does it last?'),
            figure: { svg: figP4, alt: q('Chai nước xả và cái nắp.', 'A softener bottle and its cap.') },
            answer: 80, tolerance: 0, unit: q('lần', 'washes'),
            commonErrors: [
              { value: 8, feedback: q('Đổi lít sang mililít lại coi.', 'Turn litres into millilitres again.') },
              { value: 128, feedback: q('Con nhân rồi. Đây là chia phần.', 'You multiplied. This is sharing out.') }
            ],
            wrongFeedback: q('3,2 lít là bao nhiêu mililít?', 'How many millilitres is 3.2 litres?'),
            hint: q('Lấy thể tích chai chia cho thể tích một nắp.', 'Divide the bottle’s volume by one capful.'),
            explain: q('Nếu rót nửa nắp thì số lần tăng gấp đôi.', 'With half a cap it lasts twice as long.')
          },
          {
            id: 'c12sf-p5', type: 'order', kind: 'predict',
            prompt: q('Một mẻ giặt đúng cách: xếp thứ tự.', 'A proper wash: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Giặt với bột giặt', 'Wash with powder') },
              { text: q('Xả bằng nước sạch', 'Rinse with clean water') },
              { text: q('Thêm nước xả ở lần xả cuối', 'Add softener at the last rinse') },
              { text: q('Vắt, giũ mạnh rồi phơi', 'Spin, shake hard and hang out') }
            ],
            wrongFeedback: q('Phải lấy chất bẩn đi trước hay làm mềm trước?', 'Dirt out first, or softening first?'),
            hint: q('Giặt, xả, thêm, phơi.', 'Wash, rinse, add, hang.'),
            explain: q('Máy giặt tự làm đúng thứ tự này nếu con rót đúng ngăn.', 'The machine does this by itself if you fill the right drawer.')
          },
          mc('c12sf-p6', 'compute',
            q('Khăn mới hút được 300 g nước. Sau nhiều tháng dùng nước xả, nó còn hút được 240 g. Sức hút giảm bao nhiêu phần trăm?', 'A new towel takes up 300 g of water. After months of softener it takes up 240 g. By what percentage did it drop?'),
            [
              [q('20%', '20%'), q('Phần giảm chia cho lượng lúc đầu.', 'Divide the drop by the starting amount.'), true],
              [q('80%', '80%'), q('Đó là phần còn lại.', 'That is what is left.')],
              [q('25%', '25%'), q('Con chia cho lượng lúc sau rồi.', 'You divided by the later amount.')],
              [q('60%', '60%'), q('Đó là số gam giảm, chưa phải phần trăm.', 'That is the drop in grams, not yet a percentage.')]
            ],
            q('Con làm thử được: cân khăn khô, nhúng, để ráo rồi cân lại.', 'You can test it: weigh a dry towel, dip it, let it drip and weigh again.'),
            { svg: figP6, alt: q('Khăn hồng và khăn xanh.', 'A pink towel and a blue towel.') })
        ]
      },
      apply: {
        intro: q('Chai nước xả và em bé, ngăn kéo gỗ, và cái áo thơm quá.', 'A bottle and a toddler, a wooden drawer and a shirt with too much scent.'),
        questions: [
          mc('c12sf-a1', 'real-world',
            q('Em gái hai tuổi của Lan ngồi cạnh chai nước xả mở nắp. Miệng em thơm mùi nước xả và em đang ho. Nên làm gì trước?', 'Lan’s two-year-old sister sits by an open bottle of softener. Her mouth smells of it and she is coughing. What comes first?'),
            [
              [q('Dẹp chai, gọi người lớn và 115 ngay, giữ chai lại cho bác sĩ xem', 'Move the bottle away, call an adult and 115 at once, and keep the bottle for the doctor'), q('Ho sau khi nuốt có thể là đã sặc vào phổi. Đừng tự xử lí.', 'Coughing after swallowing may mean it got into the lungs. Do not treat it alone.'), true],
              [q('Móc họng cho em ói ra', 'Make her throw up'), q('Ói ra thì chất đó đi qua cổ họng mấy lần?', 'How many times would it pass her throat?')],
              [q('Cho em ăn thêm kẹo', 'Give her some sweets'), q('Kẹo có lấy chất đó ra khỏi bụng không?', 'Do sweets take it out of her tummy?')],
              [q('Khen em thơm quá, chấm em giải nhất cuộc thi mùi hương rồi rủ cả nhà tới ngửi thử', 'Say how nice she smells, award her first prize for scent and invite the whole family for a sniff'), q('Thơm có nghĩa là an toàn không?', 'Does a nice smell mean safe?')]
            ],
            q('Chai đẹp, mùi thơm: với em nhỏ nó giống nước trái cây. Cất trên cao, có khoá càng tốt.', 'Pretty and sweet-smelling, it looks like juice to a toddler. Store it high up, locked if you can.'),
            { svg: figA1, alt: q('Chai hồng đang mở nắp.', 'A pink bottle with its cap off.') }),
          mc('c12sf-a2', 'connect',
            q('Cái ngăn kéo gỗ cũ kéo ra cứ rít và kẹt. Ông lấy khúc nến chà lên hai thanh gỗ. Từ đó nó chạy êm ru. Giống điều gì trong bài?', 'An old wooden drawer squeals and sticks. Grandpa rubs a candle along both runners. Now it glides. What in the lesson is this like?'),
            [
              [q('Khăn thấm nước kém', 'Towels soaking up less'), q('Ngăn kéo có cần thấm nước không?', 'Does a drawer need to absorb water?')],
              [q('Âm dương vướng nhau', 'Plus and minus clinging'), q('Nến có mang điện không?', 'Is a candle charged?')],
              [q('Áo dễ bắt lửa hơn', 'Clothes that burn more easily'), q('Ông có đốt cây nến không?', 'Did Grandpa light the candle?')],
              [q('Chen một lớp béo mỏng vào giữa hai mặt nhám để chúng lướt qua nhau', 'Slip a thin waxy layer between two rough faces so that they glide past each other'), q('Dầu xả tóc cũng vậy, và nó còn dùng cùng loại chất.', 'Hair conditioner does it too, with the same kind of substance.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nến bám vì được chà mạnh, còn chất trong nước xả bám nhờ điện tích.', 'The picture breaks at one point: wax sticks since it is rubbed on, while softener clings by charge.'),
            { svg: figA2, alt: q('Tủ gỗ có ngăn kéo.', 'A wooden chest with a drawer.') }),
          {
            id: 'c12sf-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn ngồi cạnh con mặc áo xả rất đậm mùi. Một bạn khác trong lớp bị hen, ngửi vào là ho và nhức đầu. Con nói gì với bạn mình?', 'The friend beside you wears clothes with a very strong softener scent. Another classmate has asthma and it brings on coughing and headaches. What do you tell your friend?'),
            figure: { svg: figA3, alt: q('Hai bạn, giữa có làn mùi tím.', 'Two friends with purple scent between them.') },
            points: [
              q('Nói riêng, nhẹ nhàng, không chê bạn hôi hay điệu.', 'Speak in private and kindly; no teasing.'),
              q('Mùi mạnh có thể làm người bị hen khó thở.', 'Strong scents can make breathing hard with asthma.'),
              q('Gợi ý: bớt nước xả hoặc chọn loại không mùi.', 'Suggest less softener or an unscented one.')
            ],
            model: q('Con kéo bạn ra một góc: “Áo mày thơm, mà thơm dữ quá nên bạn bàn sau ho hoài, bạn ấy bị hen. Mày nói mẹ bớt nước xả lại được không? Nửa nắp thôi cũng êm rồi. Tao nói riêng với mày thôi đó, không có ý chê đâu.”', 'I take my friend aside: “Your shirt smells nice, just very strong, and the one behind us keeps coughing. It is asthma. Could you ask your mum to use less softener? Half a cap is plenty. I am telling you alone, and I am not making fun.”'),
            explain: q('Ai đang khó thở thì báo thầy cô ngay.', 'If anyone struggles to breathe, tell a teacher at once.')
          }
        ],
        mission: q('Lấy hai khăn giống nhau, một cái có xả, một cái không. Nhỏ lên mỗi cái một giọt nước. Giọt nào thấm nhanh hơn?', 'Take two similar towels, one with softener and one without. Put a drop of water on each. Which soaks in faster?')
      },
      review: {
        cards: [
          { id: 'c12sf-r1', front: q('Chất trong nước xả mang điện gì?', 'What charge does softener carry?'), back: q('Điện dương ở đầu phân tử.', 'Positive, at the head.') },
          { id: 'c12sf-r2', front: q('Vì sao vải xả thì mềm?', 'Why is treated cloth soft?'), back: q('Sợi có lớp béo nên trượt qua nhau.', 'A fatty layer lets fibres slide.') },
          { id: 'c12sf-r3', front: q('Vì sao khăn xả nhiều kém thấm?', 'Why do such towels absorb less?'), back: q('Đuôi béo kị nước.', 'The fatty tails repel water.') },
          { id: 'c12sf-r4', front: q('Khi nào cho nước xả vào?', 'When do you add softener?'), back: q('Ở lần xả cuối, không chung với bột giặt.', 'At the last rinse, not with the powder.') },
          { id: 'c12sf-r5', front: q('Đồ nào không nên dùng nước xả?', 'What should not get softener?'), back: q('Đồ chống cháy và khăn lau sợi nhỏ.', 'Flame-resistant clothes and microfibre cloths.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
