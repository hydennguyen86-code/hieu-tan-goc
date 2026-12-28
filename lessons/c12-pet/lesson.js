/* Lesson: c12-pet — Tái chế hoá học PET: liên kết ester, thuỷ phân, enzyme, so với nấu chảy (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-pet/link-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bae6fd', GY = '#cbd5e1', DG = '#475569', OR = '#f97316', WH = '#ffffff', YL = '#facc15', PU = '#7c3aed';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x, y, c) { return '<path d="M' + (x - 6) + ',' + y + ' H' + (x + 6) + ' V' + (y + 12) + ' Q' + (x + 16) + ',' + (y + 20) + ' ' + (x + 16) + ',' + (y + 32) + ' V' + (y + 78) + ' H' + (x - 16) + ' V' + (y + 32) + ' Q' + (x - 16) + ',' + (y + 20) + ' ' + (x - 6) + ',' + (y + 12) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function row(y, n) { var s = path('M66,' + y + ' H' + (66 + (n - 1) * 19), INK, 4); for (var i = 0; i < n; i++) s += ball(66 + i * 19, y, 7, i % 2 ? OR : BL); return s; }
  function flake(x, y, c) { return '<path d="M' + x + ',' + y + ' L' + (x + 13) + ',' + (y - 4) + ' L' + (x + 16) + ',' + (y + 8) + ' L' + (x + 4) + ',' + (y + 11) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(60, 34, 88, 72, LB, 6) + flake(74, 52, WH) + flake(104, 48, WH) + flake(88, 76, WH) + flake(120, 78, WH) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figChain = centred(row(40, 5) + row(76, 5), 96);
  var figEster = centred(path('M72,60 H136', RD, 10) + ball(72, 60, 18, BL) + ball(136, 60, 18, OR) + path('M104,104 V80 M96,88 L104,78 L112,88', RD, 4), 96);
  var figWater = centred(ball(68, 42, 12, BL) + ball(94, 42, 12, OR) + path('M80,42 H82', INK, 4) + path('M118,42 H146 M137,34 L147,42 L137,50', DG, 4) + '<path d="M104,66 Q122,88 104,102 Q86,88 104,66 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="3"/>', 98);

  /* learning part 2 */
  var figMelt = centred(flake(58, 34, LB) + flake(66, 58, LB) + flake(56, 80, LB) + path('M88,62 H112 M104,54 L113,62 L104,70', DG, 4) + bottle(138, 22, LB), 95);
  var figWet = centred(path('M66,36 H104 M120,36 H142', INK, 4) + ball(66, 36, 8, BL) + ball(85, 36, 8, OR) + ball(104, 36, 8, BL) + ball(123, 36, 8, OR) + ball(142, 36, 8, BL) + '<path d="M113,54 Q126,72 113,82 Q100,72 113,54 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="3"/>' + path('M80,106 Q90,96 100,106 Q110,96 120,106 Q130,96 140,106', RD, 4), 96);
  var figCut = centred(row(30, 5) + path('M104,46 V64 M96,56 L104,66 L112,56', DG, 4) + ball(62, 90, 8, BL) + ball(84, 90, 8, OR) + ball(106, 90, 8, BL) + ball(128, 90, 8, OR) + ball(150, 90, 8, BL), 94);

  /* learning part 3 */
  var figChoose = card('<g transform="translate(96 0)">' + bottle(78, 24, LB) + bottle(130, 24, PU) + path('M68,112 L76,119 L90,107', GN, 5) + '</g>', 130);
  var figEnzyme = centred(rect(60, 28, 88, 78, LB, 6) + ball(84, 54, 12, YL) + ball(124, 64, 12, YL) + ball(84, 88, 5, BL) + ball(102, 82, 5, OR) + ball(128, 92, 5, BL), 96);

  /* questions */
  var figC1 = card(path('M80,34 Q104,14 128,34 M118,26 L130,36 L116,40 M128,88 Q104,108 80,88 M90,96 L78,86 L92,82', GN, 6) + flake(94, 56, LB) + sep(172) + ques(286, 84), 126);
  var figC2 = card(bottle(74, 22, PU) + path('M100,64 H112', DG, 4) + bottle(138, 22, WH) + sep(172) + ques(286, 84), 126);
  var figP1 = card(bottle(104, 22, LB) + path('M90,68 H118', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(60, 28, 88, 78, WH, 6) + flake(72, 48, LB) + flake(104, 46, OR) + flake(84, 78, OR) + flake(116, 76, LB) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M76,46 H132 L138,104 H70 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M88,46 Q88,20 104,20 Q120,20 120,46', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(58, 40, 40, 62, LB, 4) + rect(112, 56, 38, 46, WH, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(row(62, 5) + sep(172) + ques(286, 84), 126);
  var figA1 = card(bottle(78, 24, LB) + rect(112, 40, 34, 62, YL, 4) + rect(121, 26, 16, 14, RD, 2) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(62, 34, 28, 20, RD, 2) + rect(90, 34, 28, 20, YL, 2) + rect(118, 34, 28, 20, BL, 2) + rect(62, 54, 42, 20, YL, 2) + rect(104, 54, 42, 20, RD, 2) + rect(62, 74, 28, 20, BL, 2) + rect(90, 74, 28, 20, RD, 2) + rect(118, 74, 28, 20, YL, 2) + sep(172) + ques(286, 84), 126);
  var figA3 = card(path('M56,96 Q70,84 84,96 Q98,108 112,96 Q126,84 150,96', BL, 5) + rect(76, 48, 52, 24, LB, 6) + rect(128, 54, 12, 12, WH, 2) + sep(172) + ques(286, 84), 126);
  var figSummary = figCut;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-pet',
    version: 1,
    minutes: 45,
    summary: q('PET là polyester. Nấu chảy thì nhanh gọn nhưng mạch ngắn dần. Cắt liên kết ester đưa nó về phân tử nhỏ, lọc sạch rồi nối lại thành nhựa như mới.', 'PET is a polyester. Melting is quick, but chains shorten. Cutting ester bonds gives small molecules to clean and rejoin into as-new plastic.'),
    terms: [q('liên kết ester', 'ester bond'), q('thuỷ phân', 'hydrolysis'), q('mắt xích', 'repeat unit'), q('tái chế hoá học', 'chemical recycling')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền hình Quốc Hội Việt Nam', verified: '2026-12-27', title: q('Enzyme ăn nhựa: công nghệ mới cho tái chế', 'Plastic-eating enzymes: a new way to recycle (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MNGr3ngKAzQ' },
      { kind: 'video', lang: 'en', source: 'Christopher Lofts', verified: '2026-12-27', title: q('Tái chế hoá học nhựa PET (tiếng Anh)', 'Chemical recycling of PET plastic'), url: 'https://www.youtube.com/watch?v=2_LzoWX62To' }
    ],
    steps: {
      hook: {
        scenario: q('Các nhà khoa học đổ vụn chai nhựa vào một bồn nước nóng rồi thả enzyme vào. Mười tiếng sau, chín phần mười số nhựa không còn nữa.', 'Scientists tip shredded plastic bottles into a tank of hot water and add an enzyme. Ten hours later, nine tenths of the plastic is gone.'),
        prompt: q('Nhựa đã đi đâu?', 'Where did the plastic go?'),
        figure: { svg: figHook, alt: q('Vụn nhựa trong bồn nước.', 'Plastic flakes in a tank of water.') },
        options: [
          { text: q('Tan ra như đường', 'It dissolved like sugar') },
          { text: q('Bay hơi mất', 'It evaporated') },
          { text: q('Bị cắt thành phân tử nhỏ', 'It was cut into small molecules') }
        ],
        answer: 2,
        reveal: q('PET là một chuỗi rất dài gồm những mảnh nhỏ nối nhau. Enzyme cắt đúng chỗ nối, chuỗi rã thành từng mảnh rời nằm trong nước. Vớt lên, làm sạch, nối lại thì được nhựa mới. Nhóm này đã thổi được chai từ chính những mảnh đó.', 'PET is a very long chain of small pieces. The enzyme cuts right at the joins, and the chain falls into loose pieces in the water. Collect them, clean them, join them and you have new plastic. The team even blew bottles from those very pieces.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-pet/link-lab',
        tasks: [
          { id: 'c12pt-t1', auto: true, text: q('Mở Chai này dễ hay khó. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easy or hard bottle. Get 4 cases right on the first guess.') },
          { id: 'c12pt-t2', auto: true, text: q('Mở Mạch dài hay ngắn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Longer or shorter chains. Get 4 cases right on the first guess.') },
          { id: 'c12pt-t3', auto: false, text: q('Lật đáy vài cái chai, hộp trong nhà. Tìm được một cái có số 1 trong hình tam giác thì đánh dấu.', 'Turn over some bottles and boxes at home. Tick when you find one with a 1 in the triangle.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('PET được nối ra sao', 'How PET is joined'), items: [
              { svg: figChain, alt: q('Các hạt xanh và cam nối xen kẽ.', 'Blue and orange beads joined in turn.'), text: q('PET gồm **hai loại mảnh** nối xen kẽ: **acid terephthalic** và **ethylene glycol**.', 'PET has **two kinds of piece** joined in turn: **terephthalic acid** and **ethylene glycol**.') },
              { svg: figEster, alt: q('Chỗ nối giữa hai mảnh.', 'The join between two pieces.'), text: q('Chỗ nối là **liên kết ester**. Vì có rất nhiều ester nên PET gọi là **polyester**.', 'The join is an **ester bond**. With so many esters, PET is called a **polyester**.') },
              { svg: figWater, alt: q('Hai mảnh nối nhau, nhả ra giọt nước.', 'Two pieces join and give off a drop of water.'), text: q('Khi acid nối với glycol, mỗi chỗ nối **nhả ra một phân tử nước**. Đó là **trùng ngưng**.', 'When acid joins glycol, each join **gives off a water molecule**. That is **condensation**.') }
          ] },
          { type: 'check', question: mc('c12pt-c1', 'predict',
            q('Cứ rửa, băm, nấu chảy rồi đúc lại một mẻ chai, làm nhiều vòng liền. Nhựa về sau thế nào?', 'Wash, shred, melt and mould the same batch of bottles, round after round. What becomes of the plastic?'),
            [
              [q('Biến thành kim loại', 'It turns into metal'), q('Nấu chảy có đổi được nguyên tố không?', 'Can melting change the elements?')],
              [q('Vẫn là PET mà yếu dần đi', 'Still PET, but weaker and weaker'), q('Mỗi vòng nung lại có vài mạch bị đứt.', 'Every round of heat snaps a few more chains.'), true],
              [q('Càng nấu càng bền', 'It gets tougher each time'), q('Sao nhà máy phải pha thêm nhựa mới?', 'Then why do factories blend in new plastic?')],
              [q('Nó nhớ hết các đời chai trước rồi ngồi kể chuyện xưa cho nắp chai nghe', 'It remembers every past life and tells old stories to the caps'), q('Chai có trí nhớ không?', 'Has a bottle got a memory?')]
            ],
            q('Vì vậy chai cũ hay được kéo thành sợi vải, nơi không cần dai bằng vỏ chai.', 'That is why old bottles often become fabric, which need not be as tough as a bottle.'),
            { svg: figC1, alt: q('Vòng tái chế với một mảnh nhựa.', 'A recycling loop with one flake.') }) },
          { type: 'chain', title: q('Nấu chảy hay cắt rời', 'Melt it or cut it'), items: [
              { svg: figMelt, alt: q('Vảy nhựa thành chai.', 'Flakes becoming a bottle.'), text: q('Cách quen thuộc: **rửa, băm, nấu chảy**, đúc lại. Nhanh, rẻ, nhưng cần chai **sạch, cùng loại**.', 'The usual way: **wash, shred, melt**, remould. Quick and cheap, but bottles must be **clean and alike**.') },
              { svg: figWet, alt: q('Nước và nhiệt làm đứt mạch.', 'Water and heat breaking a chain.'), text: q('Vảy còn **ẩm** mà đem nấu thì nước **cắt ester**, mạch ngắn đi. Phải **sấy khô** trước.', 'If flakes are **damp** when melted, water **cuts the esters** and shortens chains. **Dry** them first.') },
              { svg: figCut, alt: q('Mạch dài thành các hạt rời.', 'A long chain becoming loose beads.'), text: q('Còn cách khác: **cố ý cắt hết ester** bằng nước nóng, bằng glycol hay **enzyme**. Mạch rã thành **phân tử nhỏ**.', 'There is another way: **cut every ester on purpose** with hot water, glycol or an **enzyme**, down to **small molecules**.') }
          ] },
          { type: 'check', question: mc('c12pt-c2', 'explain',
            q('Chai tím lem nhem đem cắt rời hết mạch, sau đó làm lại được chai trong veo. Nhờ đâu?', 'A stained purple bottle is cut right down, then remade into a crystal-clear one. How?'),
            [
              [q('Nhờ phơi nắng cho phai màu', 'Sunshine bleached it'), q('Phơi nắng thì mạch nhựa có sao không?', 'What does sunshine do to the chains?')],
              [q('Nhờ sơn trắng phủ lên', 'White paint covered it'), q('Sơn trắng lên thì có nhìn xuyên qua được không?', 'Could you see through white paint?')],
              [q('Phân tử nhỏ thì lọc riêng khỏi màu được', 'Small molecules can be sorted from the dye'), q('Lọc sạch rồi mới nối thành mạch mới.', 'They are cleaned first, then joined into new chains.'), true],
              [q('Chai tím xấu hổ quá nên tự tắm rửa kỳ cọ suốt đêm cho trắng da', 'The purple bottle was so ashamed it scrubbed itself all night'), q('Chai có biết xấu hổ không?', 'Can a bottle feel ashamed?')]
            ],
            q('Mạch dài quấn lấy chất màu, khó gỡ ra. Mảnh nhỏ thì hoà tan, lọc và kết tinh lại được.', 'Long chains tangle with dye and hold it. Small pieces can be dissolved, filtered and crystallised.'),
            { svg: figC2, alt: q('Chai tím và chai trong.', 'A purple bottle and a clear one.') }) },
          { type: 'chain', title: q('Chọn cách nào', 'Which way to choose'), items: [
              { svg: figChoose, alt: q('Chai trong và chai màu.', 'A clear bottle and a coloured one.'), text: q('Chai **trong, sạch** cứ nấu chảy. Cắt bằng hoá học **tốn kém hơn**, để dành cho đồ **bẩn, có màu**.', '**Clean, clear** bottles are melted. Chemical cutting **costs more**, so save it for **dirty or coloured** ones.') },
              { svg: figEnzyme, alt: q('Bồn có enzyme.', 'A tank with enzymes.'), text: q('Enzyme công bố năm **2020** làm việc ở khoảng **72 °C**. Nhà máy lớn vẫn đang tìm cách làm **rẻ hơn**.', 'The enzyme published in **2020** works at about **72 °C**. Large plants are still finding ways to make it **cheaper**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ mỗi mảnh là một hạt. Mắt xích thật có nhiều nguyên tử, và mạch dài ngắn khác nhau.', 'We draw each piece as a bead. Real units have many atoms, and chains vary in length.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: mạch còn nguyên hay đã rời thành phân tử nhỏ?', 'Ask: are the chains whole, or cut into small molecules?') },
        keyPoints: [
          { svg: figEster, alt: q('PET nối bằng liên kết ester.', 'PET is joined by ester bonds.'), text: q('Nên nó là polyester.', 'So it is a polyester.') },
          { svg: figWet, alt: q('Nóng và ẩm làm mạch ngắn đi.', 'Heat and damp shorten the chains.'), text: q('Phải sấy trước khi nấu.', 'Dry before melting.') },
          { svg: figCut, alt: q('Cắt hết ester thì về phân tử nhỏ.', 'Cut all esters: small molecules.'), text: q('Làm sạch rồi nối lại được.', 'Clean them and join again.') }
        ],
        links: [
          { lesson: 'c12-materials', note: q('Con đã biết chai nước và áo thể thao cùng là PET, và chai được nấu chảy kéo thành sợi. Bài này nhìn vào từng chỗ nối của mạch.', 'You know bottles and sports shirts are both PET, and that bottles are melted into thread. This lesson looks at the joins in the chain.') }
        ]
      },
      practice: {
        questions: [
          mc('c12pt-p1', 'find-error',
            q('Bạn nói: “Nước cắt được mạch PET, vậy để nước suối trong chai qua đêm là chai tan mất.” Nhầm ở đâu?', 'A friend says, “Water cuts PET chains, so a bottle left full overnight will dissolve.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Chai nước để trong bếp cả tuần có tan không?', 'Does a bottle dissolve after a week in the kitchen?')],
              [q('Nước không đụng tới PET bao giờ', 'Water never touches PET at all'), q('Vậy sao phải sấy khô vảy nhựa trước khi nấu?', 'Then why dry the flakes before melting?')],
              [q('Phải nói là chai uống hết nước rồi ợ một tiếng thật to giữa bếp', 'It should say the bottle drinks it all and burps loudly'), q('Chai có bao tử không?', 'Has a bottle got a stomach?')],
              [q('Nước nguội cắt chậm vô cùng, phải nóng hoặc có enzyme', 'Cool water is terribly slow; it takes heat or an enzyme'), q('Ở nhiệt độ thường, chuyện này kéo dài rất nhiều năm.', 'At room temperature it would take a great many years.'), true]
            ],
            q('Cùng một phản ứng, mà nhiệt độ và chất xúc tác quyết định nó nhanh hay chậm.', 'The reaction is the same; heat and catalysts decide how fast it goes.'),
            { svg: figP1, alt: q('Chai có nước.', 'A bottle with water in it.') }),
          mc('c12pt-p2', 'what-if',
            q('Thả vào bồn một enzyme chuyên cắt chỗ nối ester. Trong bồn có vụn PET lẫn vụn nắp chai bằng PP. Chuyện gì xảy ra?', 'A tank holds an enzyme that cuts ester links. In go bits of PET mixed with bits of PP bottle caps. What happens?'),
            [
              [q('Cả hai cùng rã ra', 'Both fall apart'), q('Mạch PP có chỗ nối ester nào không?', 'Has a PP chain any ester links?')],
              [q('Không thứ nào thay đổi', 'Neither one changes'), q('Enzyme này cắt cái gì?', 'What does this enzyme cut?')],
              [q('PET rã ra, còn vụn PP nguyên vẹn', 'The PET falls apart; the PP bits stay whole'), q('Enzyme chỉ nhận ra đúng một kiểu liên kết.', 'The enzyme recognises one kind of bond.'), true],
              [q('Hai loại vụn đánh nhau giành enzyme rồi rủ nhau đi kiện cái bồn', 'The bits fight over the enzyme and then sue the tank'), q('Vụn nhựa có đi kiện được không?', 'Can plastic bits sue anyone?')]
            ],
            q('Vớt vụn PP ra là xong một bước phân loại mà không cần nhặt tay.', 'Scoop out the PP and one sorting step is done without picking by hand.'),
            { svg: figP2, alt: q('Hai loại vụn nhựa trong bồn.', 'Two kinds of plastic bits in a tank.') }),
          mc('c12pt-p3', 'explain',
            q('Túi nhựa polyethylene thì không cắt bằng nước được như PET. Vì sao?', 'A polyethylene bag cannot be cut apart by water the way PET can. Why?'),
            [
              [q('Vì túi mỏng quá', 'The bag is too thin'), q('Mỏng thì nước dễ tới hay khó tới?', 'Is thin plastic easier or harder to reach?')],
              [q('Mạch của nó toàn carbon nối carbon, nước không có chỗ chen', 'Its chain is all carbon to carbon, with nowhere for water to get in'), q('Không có ester thì không có chỗ thuỷ phân.', 'No ester means no place for hydrolysis.'), true],
              [q('Vì túi màu trắng', 'The bag is white'), q('Màu có giữ mạch lại không?', 'Does colour hold a chain together?')],
              [q('Vì túi rẻ hơn chai', 'The bag is cheaper'), q('Giá tiền có nằm trong phân tử không?', 'Is price part of a molecule?')]
            ],
            q('Bởi thế túi nylon ngoài bãi rác lì lợm như vậy. Cách tốt nhất là bớt dùng.', 'That is why bags are so stubborn in a dump. The best answer is to use fewer.'),
            { svg: figP3, alt: q('Cái túi nhựa.', 'A plastic bag.') }),
          {
            id: 'c12pt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cắt hết 192 kg PET thì được 166 kg acid terephthalic. Nhà máy cho vào 1 920 kg PET, enzyme cắt được 90%. Thu bao nhiêu kg acid?', 'Cutting 192 kg of PET completely gives 166 kg of terephthalic acid. A plant loads 1 920 kg of PET and the enzyme cuts 90%. How many kg of acid?'),
            figure: { svg: figP4, alt: q('Khối nhựa và khối acid.', 'A block of plastic and a block of acid.') },
            answer: 1494, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 1660, feedback: q('Con coi như enzyme cắt hết. Nó cắt được bao nhiêu phần?', 'You assumed it all got cut. What share was cut?') },
              { value: 1728, feedback: q('Đó là khối lượng PET bị cắt. Đề hỏi khối lượng chất nào?', 'That is the mass of PET cut. Which substance is asked for?') }
            ],
            wrongFeedback: q('Tìm trước khối lượng PET thật sự bị cắt.', 'First find the mass of PET really cut.'),
            hint: q('Lượng ấy gấp mấy lần con số mẫu ở đầu đề? Acid cũng tăng bấy nhiêu lần.', 'How many times the sample amount is that? The acid grows by the same factor.'),
            explain: q('Phần khối lượng còn lại nằm trong ethylene glycol. Nước chen vào nên tổng sản phẩm còn nặng hơn PET một chút.', 'The rest of the mass is in ethylene glycol. Water joins in, so the products weigh a little more than the PET.')
          },
          {
            id: 'c12pt-p5', type: 'order', kind: 'predict',
            prompt: q('Từ chai bẩn tới chai mới theo lối hoá học. Xếp thứ tự.', 'From dirty bottle to new bottle by the chemical route. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Rửa rồi băm chai thành vảy', 'Wash the bottles and shred them to flakes') },
              { text: q('Cắt mạch thành phân tử nhỏ', 'Cut the chains into small molecules') },
              { text: q('Lọc bỏ màu và tạp chất', 'Filter out dyes and impurities') },
              { text: q('Nối các phân tử lại thành mạch', 'Join the molecules into chains again') }
            ],
            wrongFeedback: q('Muốn cắt nhanh thì mảnh nhựa nên to hay nhỏ?', 'For quick cutting, should the bits be big or small?'),
            hint: q('Băm, cắt, lọc, nối.', 'Shred, cut, filter, join.'),
            explain: q('Lọc phải làm trước khi nối. Nối xong thì chất bẩn kẹt luôn trong nhựa.', 'Filtering comes before joining. After that, dirt is trapped in the plastic.')
          },
          mc('c12pt-p6', 'compute',
            q('Một mạch PET có 120 mắt xích, bị cắt ở 3 chỗ khác nhau. Trung bình mỗi đoạn dài mấy mắt xích?', 'A PET chain of 120 units is cut in 3 different places. How many units long is a piece, on average?'),
            [
              [q('30', '30'), q('Số đoạn luôn nhiều hơn số nhát cắt một.', 'There is always one more piece than cuts.'), true],
              [q('40', '40'), q('Cắt sợi dây một nhát thì được mấy đoạn?', 'One cut in a string gives how many pieces?')],
              [q('117', '117'), q('Mỗi nhát cắt có làm mất một mắt xích không?', 'Does a cut destroy a unit?')],
              [q('360', '360'), q('Cắt ra mà sao đoạn lại dài hơn cả mạch?', 'How can a piece be longer than the chain?')]
            ],
            q('Mới vài nhát mà mạch đã ngắn đi nhiều lần. Bởi vậy chút hơi ẩm cũng làm hỏng mẻ nhựa nóng.', 'A few cuts and chains are several times shorter. That is why a little damp ruins a hot batch.'),
            { svg: figP6, alt: q('Một mạch dài.', 'One long chain.') })
        ]
      },
      apply: {
        intro: q('Can nước tẩy trong bếp, mảng Lego của bà, và cái chai trôi trên biển.', 'Cleaner in the kitchen, Grandma’s Lego wall, and a bottle in the sea.'),
        questions: [
          mc('c12pt-a1', 'real-world',
            q('Can nước tẩy rửa trong bếp còn một ít. Nam tính rót vào chai nước suối rỗng cho gọn. Con nói gì?', 'A little cleaning liquid is left in a big can. Nam wants to pour it into an empty water bottle to save space. What do you say?'),
            [
              [q('Đừng, để nguyên can có nhãn, kẻo có người uống nhầm', 'No, leave it in the labelled can, or someone may drink it'), q('Chai nước suối nhìn là muốn uống. Em nhỏ càng dễ lầm.', 'A water bottle looks drinkable, above all to a small child.'), true],
              [q('Được, miễn vặn nắp chặt', 'Fine, if the cap is tight'), q('Nắp chặt thì người khát có mở ra được không?', 'Can a thirsty person open a tight cap?')],
              [q('Được, nhớ cất tủ lạnh', 'Fine, put it in the fridge'), q('Mở tủ lạnh ra, ai cũng tìm gì?', 'What do people open the fridge for?')],
              [q('Được, rồi dán hình mặt cười lên cho chai vui vẻ yêu đời hơn', 'Fine, and stick on a smiley face to cheer the bottle up'), q('Mặt cười có báo nguy hiểm không?', 'Does a smiley warn of danger?')]
            ],
            q('Lỡ có người uống nhầm thì đừng móc họng cho ói. Gọi 115 ngay và mang theo can có nhãn.', 'If someone does drink it, do not make them vomit. Call 115 at once and take the labelled can.'),
            { svg: figA1, alt: q('Chai nước và can chất tẩy.', 'A water bottle and a can of cleaner.') }),
          mc('c12pt-a2', 'connect',
            q('Mảng Lego dính sơn vào từng khe, lau hoài không sạch. Bà tháo rời từng viên, rửa, rồi ráp lại đẹp như mới. Giống điều gì trong bài?', 'Paint has got into every gap of a Lego wall and will not wipe off. Grandma takes it apart, washes each brick and rebuilds it like new. What in the lesson is this like?'),
            [
              [q('Nấu chảy vảy nhựa rồi đúc', 'Melting flakes and moulding'), q('Nấu chảy thì mạch có rời ra từng mảnh không?', 'Does melting take chains to pieces?')],
              [q('Sấy khô vảy nhựa', 'Drying the flakes'), q('Sấy để giữ mạch hay để tháo mạch?', 'Does drying protect chains or undo them?')],
              [q('Kéo nhựa thành sợi', 'Pulling plastic into thread'), q('Kéo sợi có làm nhựa sạch hơn không?', 'Does spinning clean the plastic?')],
              [q('Đưa polymer về các mảnh ban đầu trước khi dựng lại', 'Taking a polymer back to its first pieces before rebuilding'), q('Tháo tới viên nhỏ nhất thì chỗ nào cũng rửa được.', 'Down at the smallest brick, every face can be washed.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: Lego tháo bằng tay, còn mạch PET cần nhiệt, hoá chất hoặc enzyme.', 'The picture breaks at one point: fingers undo Lego, but PET needs heat, chemicals or an enzyme.'),
            { svg: figA2, alt: q('Mảng gạch Lego nhiều màu.', 'A wall of coloured bricks.') }),
          {
            id: 'c12pt-a3', type: 'open', kind: 'explain',
            prompt: q('Đi biển, bạn thả chai xuống nước: “Lo gì, giờ có enzyme ăn nhựa rồi.” Con nói gì?', 'At the beach a friend drops a bottle in the sea: “No worries, there are plastic-eating enzymes now.” What do you say?'),
            figure: { svg: figA3, alt: q('Chai nhựa trôi trên biển.', 'A bottle floating in the sea.') },
            points: [
              q('Enzyme đó làm việc trong bồn nóng ở nhà máy, không có sẵn ngoài biển.', 'That enzyme works in a hot tank at a plant, not out at sea.'),
              q('Chai phải được gom về, phân loại rồi mới cắt được.', 'Bottles must be collected and sorted before anything can cut them.'),
              q('Mang bình theo, dùng lại nhiều lần thì khỏi phải tái chế.', 'Carry a flask and refill it, and there is nothing to recycle.')
            ],
            model: q('Con nói: “Nước biển mát, mà enzyme đó cần bồn thật nóng, vụn nhựa thật nhỏ. Chai này trôi ra kia thì nhiều năm nữa vẫn còn.” Mình nhờ người lớn vớt giùm, đừng tự lội theo, rồi bỏ vào thùng gom chai. Lần sau mình rủ nhau đem bình nước theo.', 'I say, “The sea is cool, and that enzyme needs a hot tank and tiny bits. Out there this bottle will last for years.” Let us ask an adult to fish it out, not wade in ourselves, and put it in the bottle bin. Next time we can both bring flasks.'),
            explain: q('Một phát minh hay vẫn cần người chịu bỏ chai đúng chỗ.', 'A clever invention still needs someone to put the bottle in the right place.')
          }
        ],
        mission: q('Nối kẹp giấy hai màu xen kẽ thành một chuỗi hai mươi cái. Tháo ở ba chỗ bất kỳ rồi đếm mắt xích mỗi đoạn. Sau đó tháo hết, chia theo màu, nối lại. Đoán trước: đoạn dài nhất được mấy cái?', 'Link paper clips of two colours in turn into a chain of twenty. Open it at any three places and count each piece. Then take it all apart, sort by colour and rejoin. Guess first: how long will the longest piece be?')
      },
      review: {
        cards: [
          { id: 'c12pt-r1', front: q('PET nối bằng liên kết gì?', 'Which bond joins PET?'), back: q('Liên kết ester.', 'The ester bond.') },
          { id: 'c12pt-r2', front: q('Vì sao phải sấy vảy nhựa trước khi nấu?', 'Why dry flakes before melting?'), back: q('Nước nóng cắt ester làm mạch ngắn đi.', 'Hot water cuts esters and shortens chains.') },
          { id: 'c12pt-r3', front: q('Tái chế hoá học làm gì với mạch?', 'What does chemical recycling do to chains?'), back: q('Cắt về phân tử nhỏ.', 'Cuts them to small molecules.') },
          { id: 'c12pt-r4', front: q('Vì sao làm lại được chai trong?', 'Why can the new bottle be clear?'), back: q('Phân tử nhỏ lọc sạch được màu.', 'Small molecules can be cleaned of dye.') },
          { id: 'c12pt-r5', front: q('Vì sao polyethylene khó cắt?', 'Why is polyethylene hard to cut?'), back: q('Mạch không có ester.', 'Its chain has no esters.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
