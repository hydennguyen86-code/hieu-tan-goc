/* Lesson: c10-fire — Phản ứng cháy, nổ và phòng chống cháy nổ (Chuyên đề Hoá học 10). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-fire/fire-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', WD = '#92400e', AIR = '#38bdf8';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function flame(x, y, k) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')"><path d="M0,-34 Q22,-8 18,12 Q14,30 0,30 Q-14,30 -18,12 Q-20,0 -10,-10 Q-8,-2 -3,-2 Q-6,-18 0,-34 Z" fill="#f97316" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M0,0 Q9,12 6,20 Q3,26 0,26 Q-5,26 -7,20 Q-8,12 0,0 Z" fill="#fde047"/></g>'; }
  function can(x, c) { return '<rect x="' + (x - 20) + '" y="48" width="40" height="52" rx="5" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="' + (x + 2) + '" y="36" width="14" height="12" fill="' + INK + '"/>'; }
  function haze(x, y) { return path('M' + (x - 14) + ',' + y + ' Q' + (x - 20) + ',' + (y - 8) + ' ' + (x - 14) + ',' + (y - 16) + ' M' + x + ',' + y + ' Q' + (x - 6) + ',' + (y - 8) + ' ' + x + ',' + (y - 16) + ' M' + (x + 14) + ',' + y + ' Q' + (x + 8) + ',' + (y - 8) + ' ' + (x + 14) + ',' + (y - 16), '#94a3b8', 4); }
  function dust(x, y) { return [[0, 0], [22, -12], [44, 2], [10, 20], [34, 22], [56, 24], [-4, 40], [20, 42], [46, 44], [62, -8]].map(function (p) { return dot(x + p[0], y + p[1], 5, '#fde68a'); }).join(''); }
  function door(x) { return '<rect x="' + x + '" y="26" width="42" height="76" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 33, 66, 4, '#fde047'); }
  function bottle(x) { return '<path d="M' + (x - 7) + ',28 H' + (x + 7) + ' V44 L' + (x + 16) + ',58 V102 H' + (x - 16) + ' V58 L' + (x - 7) + ',44 Z" fill="#fef08a" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function heap(x) { return '<path d="M' + x + ',102 Q' + (x + 32) + ',52 ' + (x + 64) + ',102 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(heap(44) + sep(126) + dust(150, 44) + sep(232) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTri = card(path('M52,100 H138', WD, 9) + path('M52,100 L95,30', AIR, 9) + path('M138,100 L95,30', RD, 9) + flame(95, 76, 0.55) + sep(162) + tick(198, 62), 126);
  var figVapour = card(can(74, '#fca5a5') + haze(74, 30) + sep(112) + flame(144, 62, 0.9) + sep(178) + tick(214, 62), 126);
  var figMarks = centred('<rect x="52" y="24" width="20" height="80" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M80,82 H112', '#f59e0b', 6) + path('M80,42 H112', RD, 6) + sep(130) + path('M150,92 L172,76', WD, 6) + flame(184, 58, 0.6) + sep(214) + flame(244, 62, 0.9), 102);

  /* learning part 2 */
  var figFast = centred(flame(66, 64, 0.8) + go(94, 64, 122, 64, INK) + '<path d="M176,22 L186,44 L212,36 L200,58 L222,72 L196,76 L198,102 L178,84 L158,102 L158,76 L134,70 L154,56 L144,34 L168,44 Z" fill="#fde047" stroke="' + RD + '" stroke-width="4" stroke-linejoin="round"/>', 98);
  var figDust = centred('<rect x="46" y="44" width="50" height="50" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + go(106, 68, 132, 68, INK) + dust(146, 48) + sep(226) + go(290, 68, 316, 68, RD) + go(244, 68, 280, 68, RD), 18);
  var figRange = centred(big(58, 78, 'O', '#cbd5e1', 40) + sep(92) + flame(130, 62, 0.9) + sep(168) + dust(188, 36) + dust(198, 48), 77);

  /* where you meet it */
  var figPan = centred('<path d="M46,70 H122 L112,96 H56 Z" fill="#334155" stroke="' + INK + '" stroke-width="3"/>' + path('M122,76 H146', INK, 7) + flame(84, 50, 0.6) + sep(162) + '<path d="M192,28 Q216,58 192,62 Q168,58 192,28 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>' + path('M174,76 L210,100 M210,76 L174,100', RD, 7), 103);
  var figSaw = card('<rect x="44" y="60" width="58" height="22" rx="3" fill="#d6a56b" stroke="' + INK + '" stroke-width="3"/>' + dust(112, 48) + sep(192) + '<rect x="212" y="36" width="44" height="62" rx="8" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + path('M222,54 H246 M222,68 H246 M222,82 H246', INK, 3) + sep(276) + tick(310, 62), 126);

  /* questions */
  var figC1 = card('<rect x="62" y="62" width="24" height="40" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' + path('M74,62 V52', INK, 3) + path('M74,46 Q64,36 74,26', '#94a3b8', 5) + sep(108) + flame(140, 56, 0.6) + path('M140,76 V100', WD, 6) + sep(176) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(can(72, '#fca5a5') + can(136, '#93c5fd') + sep(178) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card('<rect x="60" y="24" width="22" height="80" rx="11" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M90,76 H128', '#f59e0b', 6) + sep(150) + flame(184, 62, 0.8) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(flame(76, 62, 0.8) + sep(110) + dot(134, 48, 9, AIR) + dot(156, 48, 9, AIR) + dot(134, 78, 9, AIR) + dot(156, 78, 9, AIR) + dot(178, 48, 9, AIR) + dot(178, 78, 9, AIR) + sep(202) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(door(48) + haze(120, 60) + haze(120, 92) + sep(152) + door(170) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(can(70, '#fde68a') + go(100, 72, 130, 72, INK) + flame(162, 62, 0.9) + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<rect x="50" y="42" width="48" height="48" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + go(108, 66, 134, 66, INK) + dust(148, 48) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card('<rect x="50" y="42" width="40" height="60" rx="14" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="62" y="30" width="16" height="12" fill="' + INK + '"/>' + haze(118, 84) + sep(146) + door(164) + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card([54, 78, 102, 54, 78, 102].map(function (x, i) { return dot(x, i < 3 ? 48 : 80, 9, '#fcd9b6'); }).join('') + sep(124) + [146, 192, 238].map(function (x, i) { return dot(x, i % 2 ? 84 : 46, 9, '#fcd9b6'); }).join('') + sep(262) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(bottle(72) + sep(108) + '<rect x="126" y="62" width="70" height="12" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>' + path('M136,76 V102 M186,76 V102', INK, 5) + flame(161, 44, 0.45) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(path('M52,100 H138', WD, 9) + path('M52,100 L95,30', AIR, 9) + path('M138,100 L95,30', RD, 9) + sep(162) + path('M184,44 L224,84 M224,44 L184,84', RD, 8) + sep(246) + tick(280, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-fire',
    version: 1,
    minutes: 45,
    summary: q('Lửa cần chất cháy, oxygen và nhiệt. Bỏ một thứ là tắt. Hơi và bụi mịn trộn sẵn với không khí thì cháy cực nhanh, thành nổ.', 'Fire needs fuel, oxygen and heat. Remove one and it dies. Vapour or fine dust already mixed with air burns so fast that it explodes.'),
    terms: [q('điểm chớp cháy', 'flash point'), q('nhiệt độ tự bốc cháy', 'auto-ignition temperature'), q('tam giác lửa', 'fire triangle'), q('nổ bụi', 'dust explosion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CƯỜNG DT', verified: '2026-12-27', title: q('Chuyên đề Hoá học 10, Bài 6: Điểm chớp cháy, nhiệt độ tự bốc cháy', 'Grade 10 special topic: flash point and auto-ignition (Vietnamese)'), url: 'https://www.youtube.com/watch?v=95LjPzamaMs' },
      { kind: 'video', lang: 'en', source: 'Safeopedia', verified: '2026-12-27', title: q('Điểm chớp cháy là gì? (tiếng Anh)', 'What is a Flash Point?'), url: 'https://www.youtube.com/watch?v=z3739g_lXok' }
    ],
    steps: {
      hook: {
        scenario: q('Đống bột mì trên bàn rất khó cháy. Vậy mà năm 1878, bụi bột bay mù trong một nhà máy xay ở Mỹ đã nổ, làm sập cả toà nhà.', 'A heap of flour on a table hardly burns. Yet in 1878 flour dust hanging in the air of an American mill exploded and brought the building down.'),
        prompt: q('Vì sao bụi bột lại nổ?', 'Why did the dust explode?'),
        figure: { svg: figHook, alt: q('Đống bột, rồi bụi bay khắp nơi.', 'A heap of flour, then dust everywhere.') },
        options: [
          { text: q('Nhà máy có trộn thuốc nổ vào bột', 'The mill had mixed explosives in') },
          { text: q('Hạt nào cũng có không khí bao quanh', 'Every grain has air all round it') },
          { text: q('Bụi nhẹ hơn nên chứa nhiều năng lượng hơn', 'Dust is lighter, so it holds more energy') }
        ],
        answer: 2,
        reveal: q('Trong đống bột, chỉ lớp ngoài chạm không khí nên cháy chậm. Khi bay lơ lửng, hạt nào cũng có oxygen bao quanh. Một hạt bén lửa, hạt bên cạnh bén theo, cả đám cháy gần như cùng lúc. Khí nóng nở bung trong nhà kín, thế là nổ.', 'In a heap, just the outer layer touches air, so it burns slowly. Floating, every grain has oxygen round it. One grain lights the next, and the cloud burns almost all at once. Hot gas swells in a closed building, and that is an explosion.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-fire/fire-lab',
        tasks: [
          { id: 'c10fr-t1', auto: true, text: q('Mở Lửa mất gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the fire lost. Get 4 cases right on the first guess.') },
          { id: 'c10fr-t2', auto: true, text: q('Mở Bén hay chưa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it catch. Get 4 cases right on the first guess.') },
          { id: 'c10fr-t3', auto: false, text: q('Cùng người lớn đi một vòng nhà: lối thoát thứ hai ở đâu, bình chữa cháy còn hạn không? Hẹn một chỗ gặp nhau ngoài nhà. Làm xong thì đánh dấu.', 'Walk round the home with an adult: where is the second way out, is the extinguisher in date? Agree on a meeting point outside. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lửa cần gì', 'What fire needs'), items: [
              { svg: figTri, alt: q('Tam giác ba cạnh quanh ngọn lửa.', 'A three-sided triangle round a flame.'), text: q('**Tam giác lửa**: **chất cháy, oxygen, nhiệt**. Mất **một cạnh** là lửa tắt.', 'The **fire triangle**: **fuel, oxygen, heat**. Lose **one side** and the fire dies.') },
              { svg: figVapour, alt: q('Can xăng toả hơi rồi thành lửa.', 'A petrol can giving off vapour, then a flame.'), text: q('Chất lỏng không cháy, **hơi của nó** mới cháy. **Xăng** toả hơi ở mọi nhiệt độ trong nhà.', 'A liquid does not burn; **its vapour** does. **Petrol** gives off vapour at any room temperature.') },
              { svg: figMarks, alt: q('Hai mốc trên nhiệt kế.', 'Two marks on a thermometer.'), text: q('**Điểm chớp cháy**: đủ hơi để bén khi **có lửa mồi**. **Nhiệt độ tự bốc cháy**: bùng lên **không cần mồi**.', '**Flash point**: enough vapour to catch **from a spark**. **Auto-ignition point**: it bursts into flame **with no spark**.') }
          ] },
          { type: 'check', question: mc('c10fr-c1', 'explain',
            q('Nến vừa tắt còn toả làn khói trắng. Đưa que lửa vào khói, chưa chạm bấc mà nến cháy lại. Vì sao?', 'A candle just blown out gives white smoke. A lit match in the smoke relights it without touching the wick. Why?'),
            [
              [q('Que lửa nóng quá nên làm cả không khí quanh đó bốc cháy', 'The match is so hot that the air around it catches fire'), q('Không khí có tự cháy khi quẹt diêm không?', 'Does air burn whenever you strike a match?')],
              [q('Làn khói ấy là sáp đã bay hơi, lửa chạy theo nó về bấc', 'That smoke is evaporated wax, and the flame runs along it'), q('Sáp rắn không cháy ngay được, phải hoá hơi đã.', 'Solid wax cannot burn at once; it must evaporate first.'), true],
              [q('Bấc vẫn còn đang cháy, chỉ là mắt mình không thấy thôi', 'The wick was still burning, and we just could not see it'), q('Vậy sao chờ một phút thì không cháy lại được nữa?', 'Then why can it not relight after a minute?')],
              [q('Khói trắng là hơi nước, mà nước thì giúp lửa cháy mạnh', 'White smoke is steam, and water helps a flame to grow'), q('Dội nước vào lửa thì lửa ra sao?', 'What does water do to a fire?')]
            ],
            q('Củi, giấy cũng thế: nóng lên thì nhả ra khí cháy được, và ngọn lửa chính là khí ấy đang cháy.', 'Wood and paper do the same: heated, they give off gases, and the flame is those gases burning.'),
            { svg: figC1, alt: q('Nến bốc khói và que diêm đang cháy.', 'A smoking candle and a lit match.') }) },
          { type: 'chain', title: q('Khi nào thì nổ', 'When it explodes'), items: [
              { svg: figFast, alt: q('Ngọn lửa và vụ nổ.', 'A flame and an explosion.'), text: q('**Nổ** là cháy **cực nhanh**: khí nóng **nở bung** mà không kịp thoát.', 'An **explosion** is **very fast** burning: hot gas **swells** with no time to escape.') },
              { svg: figDust, alt: q('Một khối thành bụi, lửa truyền qua.', 'A block turned to dust, with fire passing on.'), text: q('Nghiền càng mịn, **mặt chạm không khí càng lớn**. Bột, đường, mùn cưa, bụi than đều có thể **nổ bụi**.', 'The finer the dust, the **greater the contact with air**. Flour, sugar, sawdust and coal can all cause **dust explosions**.') },
              { svg: figRange, alt: q('Không bụi, vừa đủ thì cháy, quá dày.', 'No dust, just enough burns, too thick.'), text: q('Hơi hay bụi phải trộn với không khí theo **tỉ lệ vừa đủ**. **Quá loãng** hay **quá đặc** đều khó cháy.', 'Vapour or dust must mix with air in the **right range**. **Too thin** or **too thick**, it hardly burns.') }
          ] },
          { type: 'check', question: mc('c10fr-c2', 'predict',
            q('Can đỏ ghi điểm chớp cháy −20 °C, can xanh ghi 60 °C. Phòng đang 30 °C. Tàn lửa bay gần miệng can nào thì nguy hơn?', 'The red can says flash point −20 °C, the blue one 60 °C. The room is at 30 °C. Near which open can is a spark more dangerous?'),
            [
              [q('Can xanh, vì số 60 lớn hơn', 'The blue one, as 60 is larger'), q('Số ấy là mức phải nóng tới, vậy lớn là khó hay dễ?', 'It must get that hot. Is a large number hard or easy?')],
              [q('Hai can nguy hiểm ngang nhau', 'Both of them are equally dangerous'), q('Phòng đã nóng quá mốc của can nào?', 'Whose mark has the room already passed?')],
              [q('Can đỏ, vì hơi của nó đủ bén rồi', 'The red one, whose vapour can catch'), q('Phòng đã ấm hơn mốc −20 °C rất nhiều.', 'The room is far warmer than −20 °C.'), true],
              [q('Không can nào, phòng chưa đủ nóng', 'Neither, as the room is not hot'), q('Cần chất lỏng sôi mới có hơi sao?', 'Must a liquid boil to give vapour?')]
            ],
            q('Điểm chớp cháy càng thấp thì càng dễ gây cháy. Vì vậy người ta in nó lên nhãn hoá chất.', 'The lower the flash point, the greater the fire risk. That is why it is printed on chemical labels.'),
            { svg: figC2, alt: q('Can đỏ và can xanh.', 'A red can and a blue can.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPan, alt: q('Chảo cháy, không đổ nước.', 'A burning pan, no water.'), text: q('Chảo dầu cháy: **tắt bếp, đậy vung**, đừng **đổ nước**. Nước sôi bùng lên, hất dầu cháy ra.', 'A burning pan: **turn off the heat, put on a lid**, never **water**. It flashes to steam and throws burning oil.') },
              { svg: figSaw, alt: q('Xưởng gỗ đầy bụi và máy hút.', 'A dusty wood shop and an extractor.'), text: q('Xưởng gỗ, xưởng bột phải **hút bụi** liên tục và **cấm lửa**, kể cả hàn điện.', 'Wood and flour mills must **extract dust** all the time and **ban flames**, welding too.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Các mốc nhiệt độ trong bài đã làm tròn. Con số thật tuỳ loại xăng, dầu và cách đo. Đừng tự thử với lửa.', 'The temperatures here are rounded. Real ones depend on the fuel and the test. Never try this with fire.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tam giác lửa bị bỏ một cạnh.', 'The fire triangle with a side removed.') },
        keyPoints: [
          { svg: figTri, alt: q('Ba cạnh.', 'Three sides.'), text: q('Chất cháy, oxygen, nhiệt.', 'Fuel, oxygen, heat.') },
          { svg: figMarks, alt: q('Hai mốc.', 'Two marks.'), text: q('Cần mồi, rồi tới không cần mồi.', 'Needs a spark, then needs none.') },
          { svg: figDust, alt: q('Bụi mịn.', 'Fine dust.'), text: q('Nhiều mặt chạm không khí, cháy rất nhanh.', 'Much contact with air, very fast burning.') }
        ],
        links: [
          { lesson: 'c10-enthalpy', note: q('Năng lượng toả ra khi cháy chính là biến thiên enthalpy con đã tính.', 'The energy from burning is the enthalpy change you worked out.') },
          { lesson: 'c10-rate', note: q('Diện tích tiếp xúc và nhiệt độ làm phản ứng nhanh lên, tới mức thành nổ.', 'Contact area and temperature speed a reaction up, even to an explosion.') }
        ]
      },
      practice: {
        questions: [
          mc('c10fr-p1', 'find-error',
            q('Một bạn viết: “Điểm chớp cháy là nhiệt độ mà chất tự bùng lên, chẳng cần lửa.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “The flash point is where a substance bursts into flame by itself, with no spark.” Where is the slip?'),
            [
              [q('Điểm chớp cháy chỉ dùng cho chất rắn', 'The flash point is just for solids'), q('Xăng, cồn là chất rắn hay lỏng?', 'Are petrol and alcohol solids or liquids?')],
              [q('Không chất nào tự bùng lên được cả', 'Nothing can ever catch fire by itself'), q('Chảo dầu bỏ quên trên bếp thì sao?', 'What about a forgotten pan of oil?')],
              [q('Điểm chớp cháy là lúc chất lỏng sôi', 'The flash point is when a liquid boils'), q('Xăng ở −43 °C có sôi không?', 'Is petrol boiling at −43 °C?')],
              [q('Đó là mốc khác, cao hơn hẳn mốc này', 'That is another mark, and much higher'), q('Ở điểm chớp cháy vẫn phải có lửa mồi.', 'At the flash point a spark is still needed.'), true]
            ],
            q('Hai mốc: điểm chớp cháy cần lửa mồi; nhiệt độ tự bốc cháy thì không cần. Mốc thứ hai luôn cao hơn.', 'Two marks: at the flash point a spark is needed, at the auto-ignition point it is not. The second is always higher.'),
            { svg: figP1, alt: q('Nhiệt kế có một mốc và ngọn lửa.', 'A thermometer with one mark, and a flame.') }),
          mc('c10fr-p2', 'what-if',
            q('Không khí có 21% oxygen. Nếu trong một căn phòng tỉ lệ ấy lên tới 40% thì chuyện cháy ở đó thế nào?', 'Air is 21% oxygen. What if in one room it rose to 40%? How would fire behave there?'),
            [
              [q('Không khác gì, vì oxygen không phải chất cháy', 'No change, as oxygen is not a fuel'), q('Lửa cần những thứ gì ngoài chất cháy?', 'What does fire need besides fuel?')],
              [q('Lửa dễ tắt hơn, vì oxygen là khí để thở', 'Fire dies more easily, as oxygen is for breathing'), q('Que đóm còn tàn đỏ gặp oxygen thì sao?', 'What does a glowing splint do in oxygen?')],
              [q('Mọi thứ dễ bén lửa hơn và cháy dữ hơn', 'Things catch more easily and burn more fiercely'), q('Va chạm với oxygen nhiều hơn, phản ứng nhanh hơn.', 'More hits with oxygen make the reaction faster.'), true],
              [q('Cả căn phòng tự nổ tung ngay lập tức', 'The whole room blows up at once'), q('Có oxygen mà không có mồi lửa thì sao?', 'What if there is oxygen but no spark?')]
            ],
            q('Vì vậy chỗ có bình oxygen trong bệnh viện luôn cấm lửa, kể cả thuốc lá điện tử.', 'That is why flames, and e-cigarettes too, are banned near oxygen in hospitals.'),
            { svg: figP2, alt: q('Ngọn lửa và nhiều chấm oxygen.', 'A flame and many oxygen dots.') }),
          mc('c10fr-p3', 'explain',
            q('Căn phòng đóng kín đang cháy âm ỉ. Có người giật mạnh cánh cửa, lửa phụt thẳng ra ngoài. Vì sao?', 'A closed room is smouldering. Someone yanks the door open and fire bursts out. Why?'),
            [
              [q('Vì cánh cửa bằng gỗ nên vừa mở ra là nó bắt lửa ngay', 'The door is wooden, so it catches as soon as it opens'), q('Cửa sắt thì có hiện tượng ấy không?', 'Would it not happen with a steel door?')],
              [q('Vì không khí mới ùa vào, gặp khí nóng đang thiếu oxygen', 'Fresh air rushes in to hot gases that were short of oxygen'), q('Trong phòng có sẵn chất cháy và nhiệt, chỉ thiếu một thứ.', 'Fuel and heat were there; just one thing was missing.'), true],
              [q('Vì lửa luôn tìm đường chạy tới chỗ có người đang đứng', 'Fire always looks for a way to where people are standing'), q('Lửa có biết ai đứng ở đâu không?', 'Does fire know where people are?')],
              [q('Vì gió làm nguội căn phòng nên lửa phải thoát ra ngoài', 'Wind cools the room, so the fire has to get out of there'), q('Nguội đi thì lửa mạnh lên hay yếu đi?', 'Does cooling feed a fire or weaken it?')]
            ],
            q('Khi thoát nạn, sờ cửa bằng mu bàn tay. Cửa nóng thì đừng mở, tìm lối khác hoặc chèn khăn ướt vào khe rồi gọi 114.', 'When escaping, touch a door with the back of your hand. If hot, do not open it: use another way, or block the gap with wet cloth and call 114.'),
            { svg: figP3, alt: q('Phòng kín có khói và cánh cửa.', 'A smoky closed room and a door.') }),
          {
            id: 'c10fr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi gam dầu ăn cháy hết toả ra 37 kJ. Một chảo có 20 g dầu cháy hết thì toả bao nhiêu kJ?', 'Each gram of cooking oil gives 37 kJ when it burns. How many kJ come from a pan with 20 g of oil burning away?'),
            figure: { svg: figP4, alt: q('Can dầu và ngọn lửa.', 'A can of oil and a flame.') },
            answer: 740, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 57, feedback: q('Con đang cộng. Có bao nhiêu gam, mỗi gam toả bao nhiêu?', 'You added. How many grams are there, and how much from each?') },
              { value: 74, feedback: q('Con nhân với 2 thôi. Trong chảo có bao nhiêu gam?', 'You multiplied by 2. How many grams are in the pan?') }
            ],
            wrongFeedback: q('Mỗi gam toả một lượng như nhau.', 'Every gram gives the same amount.'),
            hint: q('37 nhân với 20.', '37 times 20.'),
            explain: q('37 × 20 = 740 (kJ), đủ đun sôi hơn 2 lít nước. Vì thế một chảo nhỏ cũng cháy lan ra cả bếp.', '37 × 20 = 740 (kJ), enough to boil over 2 litres of water. So even a small pan can set a kitchen alight.')
          },
          {
            id: 'c10fr-p5', type: 'order', kind: 'predict',
            prompt: q('Trong nhà có cháy lớn. Con làm theo thứ tự nào?', 'There is a large fire at home. In what order do you act?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hô to cho cả nhà biết', 'Shout to warn everyone') },
              { text: q('Cúi thấp, ra ngoài, khép cửa lại', 'Stay low, get out, close the door') },
              { text: q('Ra chỗ an toàn rồi gọi 114', 'Once safe outside, call 114') },
              { text: q('Đợi ở điểm hẹn, không quay vào', 'Wait at the meeting point, stay out') }
            ],
            wrongFeedback: q('Người nhà chưa biết thì có kịp chạy không? Đứng trong khói gọi điện có an toàn không?', 'If they do not know, can they get out? Is it safe to phone from inside the smoke?'),
            hint: q('Báo, ra, gọi, đợi.', 'Warn, get out, call, wait.'),
            explain: q('Khói và khí độc hại người trước cả lửa, nên phải cúi thấp, ra ngay, đừng tìm đồ đạc hay thú nuôi.', 'Smoke and toxic gases hurt people before the flames do, so stay low and leave at once; do not look for things or pets.')
          },
          mc('c10fr-p6', 'compute',
            q('Viên đường hình lập phương cạnh 1 cm có tổng diện tích mặt 6 cm². Nghiền thành các hạt lập phương cạnh 0,02 cm thì tổng diện tích là bao nhiêu cm²?', 'A sugar cube of side 1 cm has a surface of 6 cm². Ground into little cubes of side 0.02 cm, what is the total surface in cm²?'),
            [
              [q('300', '300'), q('Cạnh nhỏ đi 50 lần thì tổng diện tích tăng 50 lần.', 'Sides 50 times smaller give 50 times the surface.'), true],
              [q('50', '50'), q('Đó là số lần cạnh nhỏ đi. Lúc đầu diện tích là bao nhiêu?', 'That is how many times smaller. What was the surface at first?')],
              [q('6', '6'), q('Cắt đôi viên đường có lộ thêm mặt mới không?', 'Does cutting a cube in two show new faces?')],
              [q('0,12', '0.12'), q('Nghiền nhỏ thì mặt chạm không khí tăng hay giảm?', 'Does grinding give more or less contact with air?')]
            ],
            q('Mặt chạm không khí tăng 50 lần thì phản ứng với oxygen cũng nhanh lên chừng ấy. Đó là lí do bụi mịn nguy hiểm.', 'With 50 times the contact with air, the reaction with oxygen speeds up about as much. That is why fine dust is dangerous.'),
            { svg: figP6, alt: q('Viên đường thành bụi mịn.', 'A sugar cube turned to fine dust.') })
        ]
      },
      apply: {
        intro: q('Mùi gas trong nhà, một tin kể nhỏ, và chai xăng gầm bếp.', 'A smell of gas, a whispered story, and petrol under the stove.'),
        questions: [
          mc('c10fr-a1', 'real-world',
            q('Con về tới nhà thì ngửi thấy mùi gas rất nồng, trong nhà không có ai. Con làm gì trước hết?', 'You get home and smell gas strongly. Nobody is in. What do you do first?'),
            [
              [q('Không đụng công tắc điện, đi ra ngoài ngay rồi mới gọi người lớn', 'Touch no electric switch, go outside at once, then call an adult'), q('Tia lửa ở công tắc đủ làm hơi gas bén.', 'A spark in a switch can light the gas.'), true],
              [q('Bật quạt hút hết cỡ cho gas bay ra, rồi vào bếp tìm chỗ bị rò', 'Turn the extractor fan on full, then look for the leak in the kitchen'), q('Bật quạt thì ở công tắc có gì loé lên?', 'What flashes in a switch when you turn it on?')],
              [q('Quẹt thử que diêm xem gas rò ở đâu, thấy lửa thì khoá lại ngay', 'Strike a match to see where it leaks, and shut it when you see fire'), q('Trong phòng đầy gas thì que diêm gây ra gì?', 'What does a match do in a room full of gas?')],
              [q('Đóng kín các cửa để gas khỏi bay sang nhà hàng xóm, rồi gọi mẹ', 'Shut every door so gas does not reach the neighbours, then ring Mum'), q('Gas nhốt trong nhà thì đặc lên hay loãng đi?', 'Shut in, does the gas get thicker or thinner?')]
            ],
            q('Nếu van ở ngay lối đi và mùi còn nhẹ, người lớn có thể khoá van, mở cửa. Gọi điện khi đã đứng xa nhà. Cần thì gọi 114.', 'If the valve is on the way and the smell is faint, an adult can shut it and open the doors. Phone when well away from the house. If needed, call 114.'),
            { svg: figA1, alt: q('Bình gas bị rò và cánh cửa.', 'A leaking gas bottle and a door.') }),
          mc('c10fr-a2', 'connect',
            q('Lớp ngồi chen sát, một tin kể nhỏ chỉ một phút là ai cũng biết. Ngồi rải rác khắp sân thì tin đi rất chậm. Giống ý nào?', 'When a class sits packed together, a whispered story reaches all in a minute. Spread over the yard, it travels slowly. Which idea is that like?'),
            [
              [q('Đậy vung thì lửa tắt', 'A lid puts the fire out'), q('Ở đây có ai ngăn không khí không?', 'Is anyone keeping out air here?')],
              [q('Dội nước để lửa nguội', 'Water cools the fire'), q('Có thứ gì được làm mát không?', 'Is anything being cooled?')],
              [q('Hơi cháy chứ sáp không', 'Vapour burns, not the wax'), q('Các bạn có biến thành thứ khác không?', 'Do the friends turn into something else?')],
              [q('Bụi dày, lửa truyền nhanh', 'Thick dust passes fire on'), q('Hạt này cháy làm nóng hạt kế bên.', 'One burning grain heats the next.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tin càng đông càng nhanh, còn bụi quá dày thì thiếu không khí, lửa lại khó lan.', 'The picture breaks at one point: a crowd always spreads news faster, but dust that is too thick lacks air and burns poorly.'),
            { svg: figA2, alt: q('Nhóm ngồi sát và nhóm ngồi thưa.', 'A packed group and a scattered one.') }),
          {
            id: 'c10fr-a3', type: 'open', kind: 'explain',
            prompt: q('Chú đổ xăng vào chai nước ngọt, cất dưới gầm bếp cho tiện, bảo: “Có châm lửa đâu mà sợ.” Con nói gì với chú?', 'Uncle pours petrol into a drinks bottle, keeps it under the stove and says: “Nobody is lighting it, so why worry?” What do you say?'),
            figure: { svg: figA3, alt: q('Chai chất lỏng vàng và cái bếp.', 'A bottle of yellow liquid and a stove.') },
            points: [
              q('Xăng toả hơi ngay cả khi trời mát.', 'Petrol gives off vapour even when cool.'),
              q('Hơi bò sát đất tới bếp là bén.', 'The vapour creeps along the floor to the stove.'),
              q('Trẻ con dễ tưởng là nước ngọt.', 'A child may think it is a drink.')
            ],
            model: q('Con nói xăng ở nhiệt độ nào trong nhà cũng toả hơi. Hơi ấy nặng hơn không khí, bò sát đất tới bếp là bén, chẳng cần ai châm. Chai nước ngọt lại dễ làm em nhỏ uống nhầm. Con xin chú đừng trữ xăng trong nhà, cần thì dùng can chuyên dụng, để xa lửa.', 'I would say petrol gives off vapour at any room temperature. It is heavier than air, creeps along the floor to the stove and catches, with nobody lighting it. A drinks bottle may also fool a small child into drinking it. Please do not keep petrol at home; if you must, use a proper can far from any flame.'),
            explain: q('Ai lỡ uống xăng thì đừng gây nôn, gọi 115 ngay. Nôn ra dễ làm xăng tràn vào phổi.', 'If anyone swallows petrol, do not make them vomit; call 115 at once. Vomiting can send petrol into the lungs.')
          }
        ],
        mission: q('Cả nhà diễn tập một lần giữa ban ngày: cúi thấp, đi ra bằng lối thoát thứ hai. Mất bao nhiêu giây?', 'Practise once together in daylight: stay low and leave by the second way out. How many seconds did it take?')
      },
      review: {
        cards: [
          { id: 'c10fr-r1', front: q('Tam giác lửa gồm gì?', 'What is in the fire triangle?'), back: q('Chất cháy, oxygen, nhiệt.', 'Fuel, oxygen, heat.') },
          { id: 'c10fr-r2', front: q('Điểm chớp cháy là gì?', 'What is the flash point?'), back: q('Mốc đủ hơi để bén khi có lửa mồi.', 'Enough vapour to catch from a spark.') },
          { id: 'c10fr-r3', front: q('Vì sao bụi mịn dễ nổ?', 'Why can fine dust explode?'), back: q('Mặt chạm không khí rất lớn.', 'Its contact with air is huge.') },
          { id: 'c10fr-r4', front: q('Chảo dầu cháy thì làm gì?', 'A pan of oil on fire?'), back: q('Tắt bếp, đậy vung, không đổ nước.', 'Heat off, lid on, no water.') },
          { id: 'c10fr-r5', front: q('Số gọi cứu hoả?', 'Fire service number?'), back: q('114, gọi khi đã ra ngoài.', '114, called from outside.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
